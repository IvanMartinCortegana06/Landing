import { llmsTxt } from "@/lib/agent-content"

export function GET() {
  return new Response(llmsTxt, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  })
}

export const dynamic = "force-static"
