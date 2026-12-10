import { ImageResponse } from "next/og"

export const alt = "PIPEROS · Plataforma audiovisual para cine estudiantil"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Colores de la marca (globals.css, tema oscuro) en hex: Satori no entiende oklch
const background = "#0f0f12"
const primary = "#f2c12e"
const muted = "#a9a9b3"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: `radial-gradient(60% 60% at 50% 0%, rgba(242,193,46,0.18), ${background})`,
          color: "white",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: primary,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="30" height="34" viewBox="0 0 30 34" style={{ marginLeft: 6 }}>
              <path d="M0 0 L30 17 L0 34 Z" fill={background} />
            </svg>
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: 2 }}>
            PIPEROS
          </div>
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 76,
            fontWeight: 700,
            lineHeight: 1.05,
            textTransform: "uppercase",
          }}
        >
          El escaparate para el talento emergente
        </div>
        <div style={{ marginTop: 32, fontSize: 32, color: muted }}>
          Plataforma audiovisual para cine estudiantil · Gratuita y sin anuncios
        </div>
      </div>
    ),
    size
  )
}
