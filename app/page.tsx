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

export default function Page() {
  return (
    <>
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
