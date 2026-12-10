import assert from "node:assert/strict"
import { test } from "node:test"
import { NextRequest } from "next/server"

import { GET as indexMd } from "@/app/index.md/route"
import { GET as llms } from "@/app/llms.txt/route"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { CONTACT_EMAIL, jsonLd, prefersMarkdown } from "@/lib/agent-content"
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

test("el sitemap lista las páginas indexables con lastmod", () => {
  const entries = sitemap()
  assert.deepEqual(
    entries.map((e) => new URL(e.url).pathname),
    ["/", "/about", "/contact", "/privacy"]
  )
  for (const e of entries) assert.ok(e.lastModified)
})

test("robots.txt enlaza el sitemap", () => {
  assert.match(String(robots().sitemap), /\/sitemap\.xml$/)
})

test("las páginas del sitemap y los ficheros públicos no dan 404 en Markdown", async () => {
  const paths = [
    ...sitemap().map((e) => new URL(e.url).pathname).filter((p) => p !== "/"),
    "/sitemap.xml",
    "/robots.txt",
    "/opengraph-image",
  ]
  for (const path of paths) {
    const res = await proxy(request(path, { accept: "text/markdown" }))
    assert.equal(res.headers.get("x-middleware-next"), "1", path)
  }
})

test("llms.txt incluye la sección 'When to use' y enlaza las páginas de confianza", async () => {
  const body = await llms().text()
  assert.match(body, /^## When to use PIPEROS$/m)
  for (const path of ["/about", "/contact", "/privacy"]) {
    assert.ok(body.includes(`](${BASE}${path})`), path)
  }
})

test("el JSON-LD incluye un punto de contacto", () => {
  const org = jsonLd["@graph"][0] as Record<string, unknown>
  assert.equal(org.email, CONTACT_EMAIL)
  assert.ok(org.contactPoint)
})
