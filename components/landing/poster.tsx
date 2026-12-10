import { Star } from "lucide-react"

import { cn } from "@/lib/utils"

export type Film = {
  title: string
  creator: string
  format: string
  rating: number
  hues: [number, number]
}

// Catálogo ficticio para las maquetas de la landing
export const films: Film[] = [
  { title: "Echoes of Elara", creator: "Lucía Ferrer", format: "Corto · 19 min", rating: 4.6, hues: [230, 20] },
  { title: "El último viaje", creator: "Álex Romero", format: "Corto · 14 min", rating: 4.4, hues: [28, 340] },
  { title: "Marea baja", creator: "Nora Gil", format: "Documental · 22 min", rating: 4.2, hues: [195, 160] },
  { title: "Luz de neón", creator: "Dani Ortega", format: "Videoclip · 4 min", rating: 4.1, hues: [300, 260] },
  { title: "Los domingos", creator: "Marta Vidal", format: "Corto · 11 min", rating: 3.9, hues: [45, 15] },
  { title: "Ruido blanco", creator: "Iker Sanz", format: "Experimental · 7 min", rating: 4.3, hues: [0, 250] },
]

function Poster({
  film,
  className,
  showMeta = true,
}: {
  film: Film
  className?: string
  showMeta?: boolean
}) {
  const [a, b] = film.hues
  return (
    <div
      className={cn(
        "group/poster relative aspect-[2/3] overflow-hidden rounded-lg ring-1 ring-white/10",
        className
      )}
      style={{
        background: `radial-gradient(120% 80% at 20% 10%, oklch(0.62 0.16 ${a} / 0.9), transparent 60%), radial-gradient(100% 90% at 90% 100%, oklch(0.45 0.15 ${b}), oklch(0.16 0.02 ${b}) 70%)`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-2.5">
        <p className="font-heading text-[0.7rem] leading-tight font-bold tracking-wide text-white uppercase sm:text-xs">
          {film.title}
        </p>
        {showMeta && (
          <p className="mt-0.5 flex items-center gap-1 text-[0.65rem] text-white/70">
            <Star className="size-2.5 fill-primary text-primary" />
            {film.rating.toFixed(1)}
          </p>
        )}
      </div>
    </div>
  )
}

export { Poster }
