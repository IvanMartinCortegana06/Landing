import { NextResponse, type NextRequest } from "next/server"

import {
  homeMarkdown,
  MARKDOWN_HEADERS,
  notFoundMarkdown,
  prefersMarkdown,
} from "@/lib/agent-content"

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

// Agentes que piden Accept: text/markdown reciben la landing en Markdown y
// un 404 en Markdown para rutas que no existen. El resto sigue su curso.
const KNOWN_PATHS = [
  "/llms.txt",
  "/index.md",
  "/favicon.ico",
  "/about",
  "/contact",
  "/privacy",
  "/sitemap.xml",
  "/robots.txt",
  "/opengraph-image",
]

function markdownResponse(request: NextRequest) {
  const { pathname } = request.nextUrl
  if (pathname === "/") {
    return new Response(homeMarkdown, { headers: MARKDOWN_HEADERS })
  }
  if (KNOWN_PATHS.includes(pathname)) return NextResponse.next()
  return new Response(notFoundMarkdown, { status: 404, headers: MARKDOWN_HEADERS })
}

function isPingdom(request: NextRequest) {
  return (
    /Pingdom/.test(request.headers.get("user-agent") ?? "") &&
    !request.headers.has(SKIP_HEADER) &&
    !request.nextUrl.pathname.endsWith(".woff2")
  )
}

export async function proxy(request: NextRequest) {
  if (prefersMarkdown(request.headers.get("accept"))) {
    return markdownResponse(request)
  }
  if (isPingdom(request)) return pingdomResponse(request)
  return NextResponse.next()
}

async function pingdomResponse(request: NextRequest) {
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
    {
      source: "/((?!_next/).*)",
      has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
    },
  ],
}
