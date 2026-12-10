"use client"

import * as React from "react"
import { CircleAlert, CircleCheck, MessageSquareText, Search, Upload } from "lucide-react"

import { cn } from "@/lib/utils"

const flows = [
  {
    id: "subir",
    icon: Upload,
    tab: "Subir un corto",
    who: "Creador registrado",
    steps: [
      "Desde el menú superior, entra en Mi Perfil / Portafolio.",
      "Pulsa «Añadir proyecto».",
      "Rellena título, sinopsis, año, tu función en el rodaje y el equipo.",
      "Adjunta el vídeo (MP4/MOV o enlace de Vimeo/YouTube) y el póster.",
    ],
    error:
      "¿Falta un campo obligatorio o el archivo no es válido? Se marca en rojo con una explicación, y no pierdes nada de lo que ya habías escrito.",
    success:
      "«¡Proyecto publicado con éxito!»: la portada de tu corto aparece al instante en tu portafolio.",
  },
  {
    id: "resenar",
    icon: MessageSquareText,
    tab: "Descubrir y reseñar",
    who: "Visitante o registrado",
    steps: [
      "Recorre las filas de Inicio y elige una carátula de «Mejor valorados esta semana».",
      "Abre la ficha y dale al Play, sin anuncios ni distracciones.",
      "Al terminar, baja a las reseñas, elige tus estrellas y escribe tu crítica técnica.",
    ],
    error:
      "¿Sin sesión? Te pedimos que inicies sesión y luego te devolvemos a la ficha con tu reseña intacta.",
    success:
      "Tu reseña aparece la primera y la nota media del corto se recalcula al instante.",
  },
  {
    id: "buscar",
    icon: Search,
    tab: "Buscar un proyecto",
    who: "Visitante o registrado",
    steps: [
      "Haz clic en el buscador del menú superior.",
      "Escribe el título de un corto (p. ej. «El último viaje») o el nombre de un director.",
      "Pulsa Enter y elige la carátula en la cuadrícula de resultados.",
    ],
    error:
      "¿Sin resultados? Nunca te quedas en un callejón sin salida: con «Limpiar filtros y ver todo» vuelves al catálogo.",
    success: "Llegas directo a la ficha del corto, listo para reproducir.",
  },
]

function Flows() {
  const [active, setActive] = React.useState(flows[0].id)
  const flow = flows.find((f) => f.id === active) ?? flows[0]

  return (
    <div>
      <div
        role="tablist"
        aria-label="Flujos de usuario"
        className="flex gap-2 overflow-x-auto pb-1"
      >
        {flows.map((f) => (
          <button
            key={f.id}
            role="tab"
            type="button"
            aria-selected={f.id === active}
            onClick={() => setActive(f.id)}
            className={cn(
              "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition",
              f.id === active
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            )}
          >
            <f.icon className="size-4" />
            {f.tab}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        className="mt-6 grid gap-6 rounded-xl border border-border bg-card p-5 sm:p-8 lg:grid-cols-[1.3fr_1fr]"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            {flow.who}
          </p>
          <ol className="mt-5 space-y-4">
            {flow.steps.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-heading text-2xl leading-none font-bold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-0.5 text-pretty">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-3">
          <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-destructive">
              <CircleAlert className="size-4" /> Si algo falla
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">{flow.error}</p>
          </div>
          <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-400">
              <CircleCheck className="size-4" /> Resultado
            </p>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {flow.success}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export { Flows }
