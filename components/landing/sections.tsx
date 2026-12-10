import {
  BadgeCheck,
  Check,
  Clock,
  Film,
  Gift,
  GraduationCap,
  Heart,
  Laptop,
  Link2,
  MessagesSquare,
  MonitorPlay,
  Sparkles,
  Star,
  Trophy,
  UserRound,
} from "lucide-react"
import Link from "next/link"

import { DonationPicker } from "@/components/landing/donation-picker"
import { Flows } from "@/components/landing/flows"
import { JoinForm } from "@/components/landing/join-form"
import { Logo } from "@/components/landing/logo"
import { RankingsPreview } from "@/components/landing/rankings-preview"
import { ReviewDemo } from "@/components/landing/review-demo"
import { cn } from "@/lib/utils"

function SectionHeading({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {children && (
        <p className="mt-4 text-lg text-pretty text-muted-foreground">
          {children}
        </p>
      )}
    </div>
  )
}

function Problem() {
  const points = [
    {
      icon: Link2,
      title: "Trabajos dispersos",
      text: "Cortos, videoclips y spots de clase repartidos en enlaces sueltos que nadie vuelve a abrir.",
    },
    {
      icon: MessagesSquare,
      title: "Críticas sin criterio",
      text: "En las plataformas generalistas los comentarios son escasos o poco técnicos.",
    },
    {
      icon: Clock,
      title: "Sin espacio de exhibición",
      text: "El streaming y el contenido rápido han dejado fuera al cine experimental y académico.",
    },
  ]
  return (
    <section id="problema" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="El problema"
          title="El cine estudiantil no tiene dónde lucirse"
        >
          Casi todos los planes de estudios audiovisuales terminan en un corto,
          un videoclip o un spot. Y casi todos se quedan en un disco duro.
        </SectionHeading>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p.icon className="size-6 text-primary" />
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section id="funciones" className="border-y border-border bg-card/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="La solución"
          title="Todo lo que necesita un cineasta que empieza"
        >
          Tres piezas que funcionan juntas: un portafolio que te representa, una
          comunidad que te valora y un reproductor que respeta tu obra.
        </SectionHeading>

        {/* 01 · Portafolio */}
        <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="font-heading text-5xl font-bold text-primary">
              01
            </span>
            <h3 className="mt-2 text-2xl font-bold">
              Tu portafolio, en un solo enlace
            </h3>
            <p className="mt-3 text-muted-foreground">
              Un currículum audiovisual con diseño cuidado para enviar a
              productoras, profesores y festivales. Sube cortos, prácticas o tu
              showreel e indica tu función en cada proyecto.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                "Foto, banner, biografía y CV técnico",
                "Showreel principal destacado",
                "Proyectos filtrables por rol: dirección, fotografía, guion…",
                "Redes y contacto para que la industria te encuentre",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ProfileMock />
        </div>

        {/* 02 · Reseñas */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-2">
          <div className="lg:order-2">
            <span className="font-heading text-5xl font-bold text-primary">
              02
            </span>
            <h3 className="mt-2 text-2xl font-bold">
              Reseñas de gente que habla tu idioma
            </h3>
            <p className="mt-3 text-muted-foreground">
              Valora de 1 a 5 estrellas y escribe críticas sobre guion,
              fotografía o montaje. La nota media se actualiza al momento y los
              mejores trabajos ganan visibilidad de forma orgánica.
            </p>
            <p className="mt-4 rounded-lg border border-dashed border-primary/40 px-4 py-3 text-sm text-muted-foreground">
              <span className="font-semibold text-primary">Pruébalo:</span>{" "}
              deja una reseña en la ficha de al lado y mira cómo cambia la
              nota.
            </p>
          </div>
          <div className="lg:order-1">
            <ReviewDemo />
          </div>
        </div>

        {/* 03 · Reproductor */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="font-heading text-5xl font-bold text-primary">
              03
            </span>
            <h3 className="mt-2 text-2xl font-bold">
              Un reproductor centrado en tu obra
            </h3>
            <p className="mt-3 text-muted-foreground">
              Alta definición, subtítulos, selector de calidad y pantalla
              completa. Sin anuncios ni contenidos ajenos al cine: solo tu
              trabajo, con la ficha técnica y los créditos enlazados a cada
              perfil.
            </p>
          </div>
          <PlayerMock />
        </div>
      </div>
    </section>
  )
}

function ProfileMock() {
  const projects = [
    { title: "El último viaje", role: "Dirección", hue: 28 },
    { title: "Luz de neón", role: "Fotografía", hue: 300 },
    { title: "Los domingos", role: "Guion", hue: 45 },
  ]
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="h-24 bg-[linear-gradient(120deg,oklch(0.45_0.14_28),oklch(0.3_0.1_300),oklch(0.2_0.03_260))]" />
      <div className="px-5 pb-5">
        <div className="-mt-9 flex items-end justify-between gap-3">
          <span className="size-[72px] rounded-full border-4 border-card bg-gradient-to-br from-primary to-orange-500" />
          <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
            + Añadir proyecto
          </span>
        </div>
        <p className="mt-3 font-heading text-lg font-bold">Álex Romero</p>
        <p className="text-sm text-muted-foreground">
          Director · 3.º Comunicación Audiovisual
        </p>
        <div className="mt-4 flex gap-4 border-b border-border text-sm">
          <span className="border-b-2 border-primary pb-2 font-medium">
            Todos
          </span>
          <span className="pb-2 text-muted-foreground">Dirigidos</span>
          <span className="pb-2 text-muted-foreground">Fotografía</span>
          <span className="pb-2 text-muted-foreground">Guion</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {projects.map((p) => (
            <div key={p.title}>
              <div
                className="aspect-video rounded-md ring-1 ring-white/10"
                style={{
                  background: `linear-gradient(135deg, oklch(0.55 0.15 ${p.hue}), oklch(0.2 0.04 ${p.hue}))`,
                }}
              />
              <p className="mt-1.5 truncate text-xs font-medium">{p.title}</p>
              <p className="text-[0.7rem] text-muted-foreground">{p.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function PlayerMock() {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-black">
      <div
        className="relative aspect-video"
        style={{
          background:
            "radial-gradient(60% 80% at 30% 40%, oklch(0.5 0.12 230 / 0.85), transparent 70%), radial-gradient(60% 70% at 80% 70%, oklch(0.42 0.15 20), oklch(0.12 0.02 260) 75%)",
        }}
      >
        <p className="absolute top-4 left-4 font-heading text-sm font-bold tracking-wide text-white uppercase">
          Echoes of Elara
          <span className="block text-[0.65rem] font-normal tracking-normal text-white/60 normal-case">
            2024 · 19 min · Drama / Sci-Fi
          </span>
        </p>
        <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full border-2 border-white/70 bg-white/10 backdrop-blur-sm">
          <MonitorPlay className="size-7 text-white" />
        </span>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-4 pt-8 pb-3">
          <div className="h-1 rounded-full bg-white/25">
            <div className="h-1 w-2/5 rounded-full bg-primary" />
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[0.7rem] text-white/80">
            <span>07:36 / 19:00</span>
            <span className="flex gap-3 font-semibold">
              <span>CC</span>
              <span>1080p</span>
              <span>⛶</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Cómo funciona"
          title="Pensado para que nunca te quedes atascado"
        >
          Cada recorrido tiene un camino de éxito claro y una salida cuando algo
          falla.
        </SectionHeading>
        <div className="mt-10">
          <Flows />
        </div>
      </div>
    </section>
  )
}

function Rankings() {
  return (
    <section id="rankings" className="border-y border-border bg-card/40 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Rankings"
            title="Los mejores trabajos, elegidos por la comunidad"
          >
            Un top 50 semanal y mensual con las obras más valoradas y más
            comentadas, filtrable por género: drama, documental, terror… Así se
            descubre el talento nuevo.
          </SectionHeading>
          <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
            <Trophy className="size-5 text-primary" />
            Próximamente: premios por categoría técnica (fotografía, montaje,
            guion).
          </div>
        </div>
        <RankingsPreview />
      </div>
    </section>
  )
}

function Persona() {
  const needs = [
    "Visibilidad más allá de su círculo cercano",
    "Comentarios técnicos y constructivos",
    "Un portafolio cuidado para pedir prácticas",
  ]
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 rounded-2xl border border-border bg-gradient-to-br from-card to-background p-6 sm:p-10 lg:grid-cols-[auto_1fr]">
          <div className="flex flex-col items-center text-center lg:w-56">
            <span className="flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-orange-500">
              <UserRound className="size-14 text-primary-foreground" />
            </span>
            <p className="mt-4 font-heading text-xl font-bold">Álex, 21 años</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <GraduationCap className="size-4" /> 3.º de Comunicación
              Audiovisual
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
              <Laptop className="size-4" /> Desde su portátil
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Para quién es PIPEROS
            </p>
            <blockquote className="mt-4 font-heading text-2xl leading-snug font-semibold text-balance sm:text-3xl">
              “Acabo de terminar mi corto de fin de curso. Le he dedicado meses
              y quiero que lo vea alguien más que mi clase.”
            </blockquote>
            <p className="mt-4 text-muted-foreground">
              Ve mucho cine, usa Letterboxd a diario y está dirigiendo sus
              primeros cortos. Busca una plataforma sencilla, con un diseño a la
              altura y una comunidad respetuosa donde inspirarse con el trabajo
              de otros estudiantes.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {needs.map((n) => (
                <li
                  key={n}
                  className="rounded-lg border border-border bg-background/50 p-4 text-sm"
                >
                  <Sparkles className="mb-2 size-4 text-primary" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Difference() {
  const rows = [
    { label: "Centrada en cine estudiantil y amateur", us: true, yt: false, mubi: false, lb: false },
    { label: "Aloja y reproduce tus obras", us: true, yt: true, mubi: true, lb: false },
    { label: "Reseñas y rankings de la comunidad", us: true, yt: false, mubi: false, lb: true },
    { label: "Portafolio profesional del creador", us: true, yt: false, mubi: false, lb: false },
    { label: "Gratuita y sin anuncios", us: true, yt: false, mubi: false, lb: false },
  ]
  return (
    <section className="pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Por qué PIPEROS"
          title="Lo mejor de tus plataformas favoritas, para tu nicho"
        >
          Nos inspiramos en el alcance de YouTube y la comunidad de Letterboxd,
          pero somos la única plataforma hecha exclusivamente para el cine de
          estudiantes y amateurs.
        </SectionHeading>
        <div className="mt-10 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-border bg-card text-left">
                <th className="p-4 font-medium text-muted-foreground" />
                <th className="p-4 text-center font-heading font-bold text-primary">
                  PIPEROS
                </th>
                <th className="p-4 text-center font-medium text-muted-foreground">
                  YouTube
                </th>
                <th className="p-4 text-center font-medium text-muted-foreground">
                  MUBI
                </th>
                <th className="p-4 text-center font-medium text-muted-foreground">
                  Letterboxd
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.label} className="border-b border-border last:border-0">
                  <td className="p-4">{row.label}</td>
                  {[row.us, row.yt, row.mubi, row.lb].map((v, i) => (
                    <td
                      key={i}
                      className={cn("p-4 text-center", i === 0 && "bg-primary/5")}
                    >
                      {v ? (
                        <Check
                          className={cn(
                            "mx-auto size-5",
                            i === 0 ? "text-primary" : "text-muted-foreground"
                          )}
                        />
                      ) : (
                        <span className="text-muted-foreground/40">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

function Roadmap() {
  const mvp = [
    { icon: UserRound, text: "Registro, login y recuperación de contraseña" },
    { icon: Film, text: "Inicio / Descubrir con carrusel, categorías y buscador" },
    { icon: Star, text: "Ficha de obra y reproductor con estrellas y reseñas" },
    { icon: BadgeCheck, text: "Mi Perfil / Portafolio y Editar perfil" },
    { icon: Trophy, text: "Subir nuevo proyecto y rankings filtrables" },
  ]
  const next = [
    "Foro / Comunidad: hilos de debate, bolsa de empleo y mensajes directos",
    "Recomendaciones personalizadas y lista de pendientes",
    "Estadísticas de visualización privadas en tu perfil",
    "Premios por categoría técnica en los rankings",
    "Perfiles verificados para escuelas de cine y productoras",
  ]
  return (
    <section id="hoja-de-ruta" className="border-y border-border bg-card/40 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading eyebrow="Hoja de ruta" title="Empezamos por lo esencial" />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border-2 border-primary/60 bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Lanzamiento · v1.0</h3>
              <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
                MVP
              </span>
            </div>
            <ul className="mt-6 space-y-4">
              {mvp.map((item) => (
                <li key={item.text} className="flex gap-3">
                  <item.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Lo que viene · v2.0+</h3>
              <span className="rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                Próximamente
              </span>
            </div>
            <ul className="mt-6 space-y-4 text-muted-foreground">
              {next.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-muted-foreground/60" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Join() {
  return (
    <section id="unete" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <SectionHeading
          eyebrow="Únete"
          title={
            <>
              Tu corto merece algo más que{" "}
              <span className="text-primary">un disco duro</span>
            </>
          }
        >
          Crea tu cuenta, elige tu rol y empieza a construir tu identidad dentro
          de la comunidad. Publica, valora y descubre el talento que viene.
        </SectionHeading>
        <JoinForm />
      </div>
    </section>
  )
}

function Support() {
  return (
    <section id="apoyar" className="pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <Heart className="size-8 fill-primary/20 text-primary" />
            <h2 className="mt-4 text-3xl font-bold tracking-tight">
              Ayuda a mantener el cine independiente
            </h2>
            <p className="mt-4 text-muted-foreground">
              PIPEROS es gratuito y sin ánimo de lucro. Las donaciones cubren
              los servidores que alojan los cortos. Sin ventanas emergentes ni
              muros de pago: solo si quieres y cuando quieras.
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <Gift className="size-4 text-primary" />
              El 100% se destina al mantenimiento de la plataforma.
            </p>
          </div>
          <DonationPicker />
        </div>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Logo className="text-foreground" />
          <p className="mt-2">El escaparate para el talento emergente.</p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/#funciones" className="hover:text-foreground">Funciones</Link>
          <Link href="/#rankings" className="hover:text-foreground">Rankings</Link>
          <Link href="/#hoja-de-ruta" className="hover:text-foreground">Hoja de ruta</Link>
          <Link href="/#apoyar" className="hover:text-foreground">Donaciones</Link>
          <Link href="/about" className="hover:text-foreground">Sobre nosotros</Link>
          <Link href="/contact" className="hover:text-foreground">Contacto</Link>
          <Link href="/privacy" className="hover:text-foreground">Privacidad</Link>
        </nav>
        <p>© 2026 PIPEROS · Iván Martín Cortegana</p>
      </div>
    </footer>
  )
}

export {
  Problem,
  Features,
  HowItWorks,
  Rankings,
  Persona,
  Difference,
  Roadmap,
  Join,
  Support,
  SiteFooter,
}
