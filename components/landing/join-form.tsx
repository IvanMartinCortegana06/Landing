"use client"

import * as React from "react"
import { Camera, CircleCheck, Clapperboard, PenLine, Theater } from "lucide-react"

import { cn } from "@/lib/utils"

const roles = [
  { id: "director", label: "Director/a", icon: Clapperboard },
  { id: "actor", label: "Actor / Actriz", icon: Theater },
  { id: "tecnico", label: "Técnico/a", icon: Camera },
  { id: "guionista", label: "Guionista", icon: PenLine },
]

function JoinForm() {
  const [role, setRole] = React.useState("director")
  const [sent, setSent] = React.useState(false)

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-border bg-card p-8 text-center">
        <CircleCheck className="size-10 text-primary" />
        <p className="mt-4 font-heading text-xl font-bold">¡Estás dentro!</p>
        <p className="mt-2 max-w-xs text-sm text-muted-foreground">
          Te escribiremos en cuanto abramos la beta para que subas tu primer
          proyecto.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
      className="rounded-xl border border-border bg-card p-5 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Nombre
          <input
            required
            name="nombre"
            autoComplete="name"
            className="mt-1.5 h-11 w-full rounded-md border border-input bg-background/60 px-3 font-normal outline-none focus:border-ring"
          />
        </label>
        <label className="text-sm font-medium">
          Correo
          <input
            required
            type="email"
            name="correo"
            autoComplete="email"
            className="mt-1.5 h-11 w-full rounded-md border border-input bg-background/60 px-3 font-normal outline-none focus:border-ring"
          />
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium">Tu rol principal</legend>
        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              aria-pressed={role === r.id}
              onClick={() => setRole(r.id)}
              className={cn(
                "flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-xs font-medium transition",
                role === r.id
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              )}
            >
              <r.icon className="size-5" />
              {r.label}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-6 h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground transition hover:bg-primary/85"
      >
        Crear mi portafolio gratis
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Sin cuenta también puedes explorar y ver todos los cortos.
      </p>
    </form>
  )
}

export { JoinForm }
