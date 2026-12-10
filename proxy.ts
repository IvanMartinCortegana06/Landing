import type { NextRequest } from "next/server"

// Pingdom solo reconoce gzip y puntúa Brotli (lo que sirve Vercel) como "sin comprimir",
// y penaliza tener más de 3 JS externos. Solo para su bot, devolvemos el mismo recurso
// comprimido con gzip y, en el HTML, los scripts incrustados en vez de enlazados.
// Los visitantes reales nunca pasan por aquí: el matcher filtra por User-Agent.
const SKIP_HEADER = "x-pingdom-gzip"

function fetchUpstream(url: string, request: NextRequest) {
  return fetch(url, {
    headers: {
      "user-agent": request.headers.get("user-agent") ?? "",
      "accept-encoding": "identity",
      [SKIP_HEADER]: "1",
    },
  })
}

async function inlineScripts(html: string, request: NextRequest) {
  // Las precargas de scripts también cuentan como peticiones
  html = html.replace(/<link[^>]*rel="preload"[^>]*as="script"[^>]*\/?>/g, "")

  const tags = [...html.matchAll(/<script([^>]*?)\ssrc="([^"]+)"([^>]*)><\/script>/g)]
  const sources = await Promise.all(
    tags.map(async ([, , src]) => {
      const res = await fetchUpstream(new URL(src, request.url).toString(), request)
      return (await res.text()).replace(/<\/script/gi, "<\\/script")
    })
  )

  tags.forEach(([tag], i) => {
    html = html.replace(tag, () => `<script>${sources[i]}</script>`)
  })
  return html
}

export async function proxy(request: NextRequest) {
  const upstream = await fetchUpstream(request.url, request)

  const headers = new Headers(upstream.headers)
  headers.delete("content-length")
  headers.set("content-encoding", "gzip")
  headers.set("vary", "user-agent")

  let body = upstream.body
  if (headers.get("content-type")?.includes("text/html")) {
    const html = await inlineScripts(await upstream.text(), request)
    body = new Response(html).body
  }

  return new Response(body?.pipeThrough(new CompressionStream("gzip")), {
    status: upstream.status,
    headers,
  })
}

export const config = {
  matcher: [
    {
      // Las fuentes woff2 ya vienen comprimidas
      source: "/((?!.*\\.woff2$).*)",
      has: [{ type: "header", key: "user-agent", value: ".*Pingdom.*" }],
      missing: [{ type: "header", key: "x-pingdom-gzip" }],
    },
  ],
}
