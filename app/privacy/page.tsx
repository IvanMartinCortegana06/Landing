import type { Metadata } from "next"

import { ContentPage } from "@/components/landing/content-page"
import { CONTACT_EMAIL } from "@/lib/agent-content"

export const metadata: Metadata = {
  title: "Política de privacidad · PIPEROS",
  description:
    "Qué datos trata la web de PIPEROS, para qué y cómo ejercer tus derechos.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  return (
    <ContentPage eyebrow="Privacidad" title="Política de privacidad">
      <p>Última actualización: 10 de diciembre de 2026.</p>
      <p>
        Esta política explica qué datos personales trata la web de PIPEROS
        mientras la plataforma está en fase de presentación. El responsable es
        Iván Martín Cortegana, a quien puedes escribir en{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <h2>Qué datos tratamos</h2>
      <ul>
        <li>
          <strong>Datos técnicos de navegación:</strong> nuestro proveedor de
          alojamiento, Vercel, registra datos como la dirección IP, el
          navegador y las páginas solicitadas para servir la web y protegerla
          frente a abusos.
        </li>
        <li>
          <strong>Formulario de la beta:</strong> por ahora el formulario no
          envía ni guarda tu nombre ni tu correo en ningún servidor. Si esto
          cambia, actualizaremos esta política antes de empezar a recoger
          datos.
        </li>
        <li>
          <strong>Correos que nos envías:</strong> si nos escribes, usaremos tu
          dirección y tu mensaje solo para responderte.
        </li>
      </ul>
      <h2>Cookies y analítica</h2>
      <p>
        La web no usa cookies propias, publicidad ni herramientas de analítica
        o seguimiento. Las fuentes tipográficas se sirven desde nuestro propio
        dominio, sin conexiones a terceros.
      </p>
      <h2>Con quién compartimos datos</h2>
      <p>
        No vendemos ni cedemos datos personales. Solo intervienen los
        proveedores necesarios para que el servicio funcione: Vercel
        (alojamiento) y el proveedor de correo con el que respondemos a tus
        mensajes.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceso, rectificación o supresión de tus datos, así como
        oponerte a su tratamiento, escribiendo a{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Si crees que no
        hemos atendido tu solicitud correctamente, puedes reclamar ante la
        Agencia Española de Protección de Datos (aepd.es).
      </p>
    </ContentPage>
  )
}
