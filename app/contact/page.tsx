import type { Metadata } from "next"
import Link from "next/link"

import { ContentPage } from "@/components/landing/content-page"
import { CONTACT_EMAIL } from "@/lib/agent-content"

export const metadata: Metadata = {
  title: "Contacto · PIPEROS",
  description:
    "Cómo contactar con PIPEROS para dudas, colaboraciones con escuelas de cine, prensa o privacidad.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <ContentPage eyebrow="Contacto" title="Hablemos">
      <p>
        PIPEROS es un proyecto pequeño y todos los mensajes los lee una
        persona. Escríbenos a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> y te
        responderemos en cuanto podamos, normalmente en pocos días.
      </p>
      <h2>Para qué puedes escribirnos</h2>
      <ul>
        <li>
          <strong>Estudiantes y creadores:</strong> dudas sobre la beta, cómo
          subir tus cortos o cómo funcionará tu portafolio.
        </li>
        <li>
          <strong>Escuelas de cine y universidades:</strong> colaboraciones,
          muestras de fin de curso o perfiles verificados para tu centro.
        </li>
        <li>
          <strong>Productoras y festivales:</strong> si quieres descubrir
          talento emergente o proponer una colaboración.
        </li>
        <li>
          <strong>Prensa:</strong> información sobre el proyecto y entrevistas.
        </li>
        <li>
          <strong>Privacidad:</strong> cualquier consulta sobre tus datos;
          consulta también nuestra{" "}
          <Link href="/privacy">política de privacidad</Link>.
        </li>
      </ul>
      <h2>Únete a la beta</h2>
      <p>
        Si lo que quieres es empezar a usar PIPEROS, la forma más rápida es{" "}
        <Link href="/#unete">apuntarte a la beta</Link> desde la página principal. Te
        avisaremos en cuanto puedas subir tu primer proyecto.
      </p>
    </ContentPage>
  )
}
