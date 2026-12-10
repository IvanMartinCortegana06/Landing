import type { NextRequest } from "next/server"

// Pingdom solo reconoce gzip y puntúa Brotli (lo que sirve Vercel) como "sin comprimir".
// Solo para su bot, devolvemos el mismo recurso comprimido con gzip.
// Los visitantes reales nunca pasan por aquí: el matcher filtra por User-Agent.
const SKIP_HEADER = "x-pingdom-gzip"

export async function proxy(request: NextRequest) {
  const upstream = await fetch(request.url, {
    headers: {
      "user-agent": request.headers.get("user-agent") ?? "",
      "accept-encoding": "identity",
      [SKIP_HEADER]: "1",
    },
  })

  const headers = new Headers(upstream.headers)
  headers.delete("content-length")
  headers.set("content-encoding", "gzip")
  headers.set("vary", "user-agent")

  return new Response(upstream.body?.pipeThrough(new CompressionStream("gzip")), {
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
