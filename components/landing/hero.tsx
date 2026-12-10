import { ArrowRight, Play, Search, Star } from "lucide-react"

import { Logo } from "@/components/landing/logo"
import { Poster, films } from "@/components/landing/poster"

function Hero() {
  const featured = films[0]
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[640px] bg-[radial-gradient(60%_50%_at_50%_0%,oklch(0.84_0.165_88/0.16),transparent_70%)]"
      />
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Plataforma audiovisual y comunidad
        </p>
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.05] font-bold tracking-tight text-balance uppercase sm:text-6xl lg:text-7xl">
          El escaparate para el talento emergente
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground sm:text-xl">
          Ayudamos a estudiantes y creadores del sector audiovisual a{" "}
          <span className="font-semibold text-primary">ganar visibilidad</span>{" "}
          y{" "}
          <span className="font-semibold text-primary">crear comunidad</span>{" "}
          con una plataforma que es a la vez escaparate y portafolio de sus
          proyectos.
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#unete"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground transition hover:bg-primary/85"
          >
            Sube tu primer corto
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#funciones"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-7 font-semibold transition hover:bg-muted"
          >
            <Play className="size-4 fill-current" />
            Explorar el catálogo
          </a>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          100% gratuita · Sin anuncios · Sin ánimo de lucro
        </p>
      </div>

      {/* Maqueta de la pantalla Home / Descubrir */}
      <div className="mx-auto mt-16 max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/60">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="mx-auto rounded-md bg-muted px-3 py-0.5 text-[0.7rem] text-muted-foreground">
              piperos.app
            </span>
          </div>

          <div className="flex items-center gap-4 border-b border-border px-4 py-3 sm:px-5">
            <Logo className="scale-90" />
            <div className="hidden flex-1 items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground sm:flex">
              <Search className="size-3.5" />
              Buscar películas, cortos o directores…
            </div>
            <div className="ml-auto hidden gap-4 text-xs text-muted-foreground lg:flex">
              <span className="text-foreground">Inicio</span>
              <span>Rankings</span>
              <span>Subir obra</span>
              <span>Donaciones</span>
            </div>
            <span className="ml-auto size-7 rounded-full bg-gradient-to-br from-primary to-orange-500 lg:ml-0" />
          </div>

          <div className="p-4 text-left sm:p-5">
            <div className="relative overflow-hidden rounded-lg">
              <div
                className="aspect-[21/9] w-full sm:aspect-[3/1]"
                style={{
                  background:
                    "radial-gradient(80% 120% at 75% 30%, oklch(0.55 0.13 230 / 0.9), transparent 60%), radial-gradient(70% 100% at 100% 100%, oklch(0.45 0.16 20), oklch(0.14 0.02 260) 70%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
              <div className="absolute inset-y-0 left-0 flex max-w-sm flex-col justify-center p-4 sm:p-7">
                <p className="text-[0.6rem] font-semibold tracking-[0.2em] text-primary uppercase sm:text-xs">
                  Obra destacada de la semana
                </p>
                <p className="mt-1.5 font-heading text-lg font-bold text-white uppercase sm:text-3xl">
                  {featured.title}
                </p>
                <p className="mt-1 hidden text-xs text-white/70 sm:block">
                  {featured.creator} · {featured.format}
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[0.7rem] font-semibold text-primary-foreground sm:text-xs">
                    <Play className="size-3 fill-current" /> Ver ahora
                  </span>
                  <span className="flex items-center gap-1 text-xs text-white/80">
                    <Star className="size-3 fill-primary text-primary" />
                    {featured.rating}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Formato", "Género", "Universidad", "Año"].map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-border px-2.5 py-1 text-[0.7rem] text-muted-foreground"
                >
                  {f} ▾
                </span>
              ))}
              <span className="rounded-full bg-primary/15 px-2.5 py-1 text-[0.7rem] text-primary">
                ★ Mejor valoradas
              </span>
            </div>

            <p className="mt-5 mb-2.5 text-sm font-semibold">
              Estrenos independientes
            </p>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
              {films.map((film, i) => (
                <Poster
                  key={film.title}
                  film={film}
                  className={i > 2 ? "hidden sm:block" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Hero }
