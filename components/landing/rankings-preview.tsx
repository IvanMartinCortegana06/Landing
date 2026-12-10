"use client"

import * as React from "react"
import { MessageSquare, Star } from "lucide-react"

import { Poster, films } from "@/components/landing/poster"
import { cn } from "@/lib/utils"

// Valores de ejemplo por filtro: [nota media, nº de reseñas]
const scores: Record<string, Record<string, [number, number]>> = {
  semanal: {
    "Echoes of Elara": [4.6, 38], "El último viaje": [4.4, 52], "Marea baja": [4.2, 21],
    "Luz de neón": [4.1, 17], "Los domingos": [3.9, 12], "Ruido blanco": [4.3, 29],
  },
  mensual: {
    "Echoes of Elara": [4.5, 141], "El último viaje": [4.6, 188], "Marea baja": [4.4, 96],
    "Luz de neón": [3.8, 64], "Los domingos": [4.1, 72], "Ruido blanco": [4.2, 110],
  },
}

const filters = [
  { id: "semanal", label: "Top semanal" },
  { id: "mensual", label: "Top mensual" },
  { id: "comentadas", label: "Más comentadas" },
]

function RankingsPreview() {
  const [filter, setFilter] = React.useState("semanal")
  const source = scores[filter === "comentadas" ? "mensual" : filter]
  const ranked = [...films]
    .map((film) => ({ film, rating: source[film.title][0], reviews: source[film.title][1] }))
    .sort((a, b) =>
      filter === "comentadas" ? b.reviews - a.reviews : b.rating - a.rating
    )
    .slice(0, 5)

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              "h-8 rounded-full px-3.5 text-xs font-semibold transition",
              filter === f.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <ol className="mt-5 space-y-2">
        {ranked.map(({ film, rating, reviews }, i) => (
          <li
            key={film.title}
            className="flex items-center gap-4 rounded-lg p-2 transition hover:bg-muted/60"
          >
            <span
              className={cn(
                "w-7 text-center font-heading text-xl font-bold",
                i === 0 ? "text-primary" : "text-muted-foreground"
              )}
            >
              {i + 1}
            </span>
            <Poster film={film} showMeta={false} className="w-11 shrink-0 rounded-md [&_p]:hidden" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{film.title}</p>
              <p className="truncate text-sm text-muted-foreground">
                {film.creator}
              </p>
            </div>
            <div className="text-right text-sm">
              <p className="flex items-center justify-end gap-1 font-semibold">
                <Star className="size-3.5 fill-primary text-primary" />
                {rating.toFixed(1)}
              </p>
              <p className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                <MessageSquare className="size-3" />
                {reviews}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export { RankingsPreview }
