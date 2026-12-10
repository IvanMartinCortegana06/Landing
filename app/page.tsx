import { Hero } from "@/components/landing/hero"
import {
  Difference,
  Features,
  HowItWorks,
  Join,
  Persona,
  Problem,
  Rankings,
  Roadmap,
  SiteFooter,
  Support,
} from "@/components/landing/sections"
import { SiteHeader } from "@/components/landing/site-header"
import { jsonLd } from "@/lib/agent-content"

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <Problem />
        <Features />
        <HowItWorks />
        <Rankings />
        <Persona />
        <Difference />
        <Roadmap />
        <Join />
        <Support />
      </main>
      <SiteFooter />
    </>
  )
}
