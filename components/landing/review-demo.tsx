"use client"

import * as React from "react"
import { Star } from "lucide-react"

import { cn } from "@/lib/utils"

type Review = { author: string; role: string; rating: number; text: string }

const initialReviews: Review[] = [
  {
    author: "Nora Gil",
    role: "Directora de fotografía",
    rating: 5,
    text: "La paleta fría en los exteriores contrasta genial con los interiores cálidos. El plano secuencia del final es lo mejor del corto.",
  },
  {
    author: "Iker Sanz",
    role: "Montador",
    rating: 4,
    text: "Ritmo muy sólido. Recortaría unos segundos del segundo acto, pero el diseño sonoro lo compensa.",
  },
]

function Stars({
  value,
  onChange,
  size = "size-4",
}: {
  value: number
  onChange?: (v: number) => void
  size?: string
}) {
  const [hover, setHover] = React.useState(0)
  const shown = hover || value
  return (
    <div className="flex gap-0.5" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => {
        const icon = (
          <Star
            className={cn(
              size,
              n <= shown
                ? "fill-primary text-primary"
                : "fill-transparent text-white/25"
            )}
          />
        )
        return onChange ? (
          <button
            key={n}
            type="button"
            aria-label={`${n} estrella${n > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            className="rounded p-0.5 transition hover:scale-110"
          >
            {icon}
          </button>
        ) : (
          <span key={n}>{icon}</span>
        )
      })}
    </div>
  )
}

function ReviewDemo() {
  const [reviews, setReviews] = React.useState(initialReviews)
  const [rating, setRating] = React.useState(0)
  const [text, setText] = React.useState("")
  const [error, setError] = React.useState("")

  const average =
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  function publish(event: React.FormEvent) {
    event.preventDefault()
    if (!rating) {
      setError("Selecciona de 1 a 5 estrellas.")
      return
    }
    if (!text.trim()) {
      setError("Por favor, escribe un comentario para acompañar tu nota.")
      return
    }
    setReviews((prev) => [
      { author: "Tú", role: "Comunidad PIPEROS", rating, text: text.trim() },
      ...prev,
    ])
    setRating(0)
    setText("")
    setError("")
  }

  return (
    <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-heading text-lg font-bold uppercase">
            El último viaje
          </p>
          <p className="text-sm text-muted-foreground">
            Álex Romero · Corto · 14 min
          </p>
        </div>
        <div className="text-right">
          <p className="font-heading text-3xl font-bold text-primary">
            {average.toFixed(1)}
          </p>
          <p className="text-xs text-muted-foreground">
            {reviews.length} reseñas
          </p>
        </div>
      </div>

      <form onSubmit={publish} className="mt-5 rounded-lg bg-muted/60 p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium">Valora esta obra</span>
          <Stars value={rating} onChange={setRating} size="size-5" />
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
          placeholder="Escribe tu feedback técnico: guion, fotografía, montaje…"
          aria-invalid={!!error}
          className="mt-3 w-full resize-none rounded-md border border-input bg-background/60 px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-ring aria-invalid:border-destructive"
        />
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-xs text-destructive" role="alert">
            {error}
          </p>
          <button
            type="submit"
            className="h-9 shrink-0 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-primary/85"
          >
            Publicar
          </button>
        </div>
      </form>

      <ul className="mt-5 max-h-64 space-y-4 overflow-y-auto pr-1">
        {reviews.map((review, i) => (
          <li
            key={`${review.author}-${i}`}
            className="border-b border-border pb-4 last:border-0 last:pb-0"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm">
                <span className="font-semibold">{review.author}</span>
                <span className="text-muted-foreground"> · {review.role}</span>
              </p>
              <Stars value={review.rating} size="size-3" />
            </div>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {review.text}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { ReviewDemo, Stars }
