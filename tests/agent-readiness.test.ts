import assert from "node:assert/strict"
import { test } from "node:test"
import { NextRequest } from "next/server"

import { GET as indexMd } from "@/app/index.md/route"
import { GET as llms } from "@/app/llms.txt/route"
import { jsonLd, prefersMarkdown } from "@/lib/agent-content"
import { proxy } from "@/proxy"

const BASE = "https://landing-three-chi-80.vercel.app"

function request(path: string, headers: Record<string, string> = {}) {
  return new NextRequest(new URL(path, BASE), { headers })
}

test("prefersMarkdown respeta los valores q de Accept", () => {
  assert.equal(prefersMarkdown("text/markdown"), true)
  assert.equal(prefersMarkdown("text/markdown, text/html;q=0.9"), true)
  assert.equal(prefersMarkdown("text/html, text/markdown;q=0.5"), false)
  assert.equal(prefersMarkdown("text/html,application/xhtml+xml,*/*;q=0.8"), false)
  assert.equal(prefersMarkdown("text/markdown;q=0"), false)
  assert.equal(prefersMarkdown(null), false)
})

test("la portada devuelve Markdown con Vary: Accept", async () => {
  const res = await proxy(request("/", { accept: "text/markdown" }))
  assert.equal(res.status, 200)
  assert.match(res.headers.get("content-type")!, /^text\/markdown/)
  assert.equal(res.headers.get("vary"), "Accept")
  assert.match(await res.text(), /^# PIPEROS/)
})

test("la portada sigue pasando a HTML para navegadores", async () => {
  const res = await proxy(request("/", { accept: "text/html" }))
  assert.equal(res.headers.get("x-middleware-next"), "1")
})

test("rutas inexistentes devuelven 404 en Markdown con enlace a llms.txt", async () => {
  const res = await proxy(request("/no-existe", { accept: "text/markdown" }))
  assert.equal(res.status, 404)
  assert.match(res.headers.get("content-type")!, /^text\/markdown/)
  const body = await res.text()
  assert.ok(body.length >= 20)
  assert.match(body, /\/llms\.txt/)
})

test("las rutas conocidas no se interceptan en Markdown", async () => {
  for (const path of ["/llms.txt", "/index.md"]) {
    const res = await proxy(request(path, { accept: "text/markdown" }))
    assert.equal(res.headers.get("x-middleware-next"), "1", path)
  }
})

test("llms.txt sigue el formato y explica cuándo usar PIPEROS", async () => {
  const body = await llms().text()
  assert.match(body, /^# PIPEROS\n\n> /)
  assert.match(body, /^## Cuándo usar PIPEROS$/m)
  assert.match(body, /^- \[.+\]\(https:\/\/.+\): .+$/m)
})

test("/index.md sirve Markdown", async () => {
  const res = indexMd()
  assert.match(res.headers.get("content-type")!, /^text\/markdown/)
  assert.match(await res.text(), /^# PIPEROS/)
})

test("JSON-LD describe la organización y la aplicación", () => {
  const types = jsonLd["@graph"].map((node) => node["@type"])
  assert.deepEqual(types, ["Organization", "WebApplication"])
  for (const node of jsonLd["@graph"]) {
    assert.ok(node.name && node.description && node.url)
  }
})
