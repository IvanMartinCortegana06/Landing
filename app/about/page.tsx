import type { Metadata } from "next"
import Link from "next/link"

import { ContentPage } from "@/components/landing/content-page"

export const metadata: Metadata = {
  title: "Sobre PIPEROS · Plataforma audiovisual para cine estudiantil",
  description:
    "Quiénes somos y por qué creamos PIPEROS, la plataforma gratuita y sin ánimo de lucro para el cine de estudiantes y creadores amateurs.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <ContentPage eyebrow="Sobre nosotros" title="Por qué existe PIPEROS">
      <p>
        PIPEROS es una plataforma audiovisual y comunidad pensada para
        estudiantes de cine, comunicación audiovisual y creadores amateurs. Su
        objetivo es sencillo: que los cortos, videoclips y spots que se hacen
        en clase no terminen olvidados en un disco duro, sino en un escaparate
        donde otras personas puedan verlos, valorarlos y descubrir a quienes
        los han hecho.
      </p>
      <h2>El problema que queremos resolver</h2>
      <p>
        Casi todos los planes de estudios audiovisuales terminan en un
        proyecto práctico. Sin embargo, las plataformas generalistas no están
        pensadas para el cine estudiantil: los trabajos se pierden entre
        contenido rápido, los comentarios son escasos o poco técnicos y no hay
        una forma cuidada de presentar lo que cada persona ha hecho en un
        rodaje.
      </p>
      <h2>Qué ofrece PIPEROS</h2>
      <ul>
        <li>
          <strong>Portafolio audiovisual:</strong> un perfil con biografía, CV
          técnico, showreel y proyectos filtrables por rol.
        </li>
        <li>
          <strong>Reseñas técnicas:</strong> valoraciones de 1 a 5 estrellas y
          críticas sobre guion, fotografía o montaje.
        </li>
        <li>
          <strong>Rankings de la comunidad:</strong> un top semanal y mensual
          para que el talento nuevo gane visibilidad.
        </li>
        <li>
          <strong>Reproductor sin anuncios:</strong> la obra, su ficha técnica
          y los créditos enlazados a cada perfil.
        </li>
      </ul>
      <h2>Cómo nos financiamos</h2>
      <p>
        PIPEROS es gratuito, sin anuncios y sin ánimo de lucro. Los costes de
        servidores se cubren con donaciones voluntarias, que se destinan
        íntegramente al mantenimiento de la plataforma.
      </p>
      <h2>Quién está detrás</h2>
      <p>
        El proyecto lo impulsa Iván Martín Cortegana. Ahora mismo estamos
        preparando el lanzamiento de la primera versión (MVP); puedes{" "}
        <Link href="/#unete">apuntarte a la beta</Link> o{" "}
        <Link href="/contact">escribirnos</Link> si quieres colaborar.
      </p>
    </ContentPage>
  )
}
