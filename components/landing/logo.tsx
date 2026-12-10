import { Play } from "lucide-react"

import { cn } from "@/lib/utils"

function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="inline-flex size-6 items-center justify-center rounded-[5px] bg-primary">
        <Play className="size-3.5 translate-x-px fill-primary-foreground text-primary-foreground" />
      </span>
      <span className="font-heading text-lg font-bold tracking-wide">
        PIPEROS
      </span>
    </span>
  )
}

export { Logo }
