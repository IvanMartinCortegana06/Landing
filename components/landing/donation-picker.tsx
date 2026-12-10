"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const amounts = ["2 €", "5 €", "10 €", "Otra"]

function DonationPicker() {
  const [amount, setAmount] = React.useState("5 €")
  const [monthly, setMonthly] = React.useState(false)

  return (
    <div className="rounded-xl border border-border bg-background/50 p-5">
      <div className="grid grid-cols-4 gap-2">
        {amounts.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={amount === a}
            onClick={() => setAmount(a)}
            className={cn(
              "h-11 rounded-lg border text-sm font-semibold transition",
              amount === a
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border hover:bg-muted"
            )}
          >
            {a}
          </button>
        ))}
      </div>
      <label className="mt-4 flex items-center gap-2.5 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={monthly}
          onChange={(e) => setMonthly(e.target.checked)}
          className="size-4 accent-[var(--primary)]"
        />
        Hacer donación mensual
      </label>
      <button
        type="button"
        className="mt-4 h-11 w-full rounded-full border border-primary font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
      >
        Confirmar donación{amount !== "Otra" && ` de ${amount}`}
        {monthly && " al mes"}
      </button>
      <p className="mt-2.5 text-center text-xs text-muted-foreground">
        Te llevaremos a una pasarela de pago externa y segura.
      </p>
    </div>
  )
}

export { DonationPicker }
