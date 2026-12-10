// Permite ejecutar los tests con `node --test` sin bundler: resuelve el alias
// "@/" y los imports sin extensión (p. ej. "next/server") como hace Next.
import { registerHooks } from "node:module"
import { existsSync } from "node:fs"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = pathToFileURL(fileURLToPath(new URL("..", import.meta.url)) + "/")

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) specifier = new URL(specifier.slice(2), root).href
    try {
      return nextResolve(specifier, context)
    } catch (error) {
      for (const ext of [".ts", ".js"]) {
        const url = new URL(specifier + ext, specifier.startsWith("file:") ? undefined : context.parentURL)
        if (specifier.startsWith(".") || specifier.startsWith("file:")) {
          if (existsSync(url)) return nextResolve(url.href, context)
        } else {
          try {
            return nextResolve(specifier + ext, context)
          } catch {}
        }
      }
      throw error
    }
  },
})
