"use client"

import * as React from "react"
import { Menu, X } from "lucide-react"

import { Logo } from "@/components/landing/logo"
import { cn } from "@/lib/utils"

const links = [
  { href: "#funciones", label: "Funciones" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#rankings", label: "Rankings" },
  { href: "#hoja-de-ruta", label: "Hoja de ruta" },
  { href: "#apoyar", label: "Apoyar" },
]

function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled || open
          ? "border-border bg-background/85 backdrop-blur-md"
          : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#" aria-label="PIPEROS, volver arriba">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#unete"
            className="hidden h-9 items-center rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/85 sm:inline-flex"
          >
            Únete a la beta
          </a>
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-full text-foreground hover:bg-muted md:hidden"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border px-4 pt-2 pb-4 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-base text-muted-foreground hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#unete"
            onClick={() => setOpen(false)}
            className="mt-2 flex h-11 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
          >
            Únete a la beta
          </a>
        </nav>
      )}
    </header>
  )
}

export { SiteHeader }
