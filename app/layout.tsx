import type { Metadata } from "next"
import { Geist_Mono, Inter, Montserrat } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-display",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "PIPEROS · El escaparate para el talento emergente",
  description:
    "Plataforma gratuita para estudiantes de cine: sube tus cortos, crea tu portafolio y recibe reseñas técnicas de una comunidad que habla tu idioma.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable, montserrat.variable)}
    >
      <body>
        {/* La marca PIPEROS es oscura por diseño: fondo negro y acento amarillo */}
        <ThemeProvider forcedTheme="dark">{children}</ThemeProvider>
      </body>
    </html>
  )
}
