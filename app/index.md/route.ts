import { homeMarkdown, MARKDOWN_HEADERS } from "@/lib/agent-content"

export function GET() {
  return new Response(homeMarkdown, { headers: MARKDOWN_HEADERS })
}

export const dynamic = "force-static"
