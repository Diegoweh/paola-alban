import Image from "next/image";
import Countdown from "./_components/Countdown";
import MobileCta from "./_components/MobileCta";
import Reveal from "./_components/Reveal";
import Testimonials, { type Testimonial } from "./_components/Testimonials";
import {
  CHECKOUT_GENERAL_URL,
  CHECKOUT_VIP_URL,
  EVENT_DATE_ISO,
  EVENT_DATE_LABEL,
  EVENT_TIME_LABEL,
  PRICE_GENERAL,
  PRICE_VIP,
  SEO_DESCRIPTION,
  SITE_URL,
  SOCIAL,
  VSL_VIDEO_URL,
} from "./config";

const MEDIA = [
  { src: "/images/Vision-Latina_2024-150x150.png", alt: "Visión Latina" },
  { src: "/images/HOY-DIA-2-150x150.webp", alt: "Hoy Día" },
  { src: "/images/universal-copia-150x150.png", alt: "Despierta América" },
  { src: "/images/Mega-Tv-y-Arroz-copiaZ-150x150.png", alt: "Mega TV" },
  { src: "/images/TELEMUNDO-2-150x150.webp", alt: "Telemundo" },
  { src: "/images/Univision-150x150.webp", alt: "Univision" },
  { src: "/images/Caracol-TV-150x150.png", alt: "Caracol Televisión" },
  { src: "/images/America_Noticias_2003_2-150x150.png", alt: "América Noticias" },
  { src: "/images/La-Voz-de-la-Manana-logo-150x150.png", alt: "La Voz de la Mañana" },
];

const WHY = [
  {
    t: "Entiende cómo mover tu dinero",
    d: "Aprende en vivo, paso a paso y en español, qué revisar antes de comprometer tu capital.",
  },
  {
    t: "Explora cómo empezar",
    d: "Conoce estrategias y opciones de financiamiento para evaluar caminos según tus recursos y objetivos.",
  },
  {
    t: "Descubre dónde está el potencial",
    d: "Aprende a reconocer oportunidades y analizar si los números permiten generar una ganancia.",
  },
  {
    t: "Aprende de quien ya lo hizo",
    d: "Aprovecha la experiencia de Paola para entender cómo se construye patrimonio con bienes raíces y qué errores evitar.",
  },
];

const MODULES = [
  {
    t: "Tax Lien & Tax Deed",
    d: "Explora cómo empezar desde $1,000 o $2,000 comprando deuda de impuestos atrasados de propiedades a cambio de intereses y, en ciertos casos, la posibilidad de quedarte con la propiedad mediante un proceso legal.",
  },
  { t: "Rehab Loan", d: "Descubre préstamos que pueden financiar hasta el 100 % de la compra y remodelación de una propiedad." },
  {
    t: "Shadow Inventory & Remates",
    d: "Encuentra propiedades fuera del mercado tradicional con potencial de comprarlas muy por debajo de su valor real.",
  },
  {
    t: "Sección 8",
    d: "Conoce cómo obtener financiamiento para comprar propiedades y rentarlas mediante Sección 8, donde el gobierno ayuda a pagar el alquiler.",
  },
  {
    t: "Fix & Flip + Método BRRRR",
    d: "Aprende el proceso completo para comprar en subasta, remodelar y vender buscando una ganancia.",
  },
  {
    t: "Financiamiento con SSN o ITIN",
    d: "Identifica opciones para financiar propiedades de inversión con Seguro Social o ITIN, Tax ID, W7 y qué necesitas para calificar.",
  },
  {
    t: "Regla del 70 %",
    d: "Calcula una oferta inicial que deje espacio para reparaciones, gastos y asegure una ganancia.",
  },
  { t: "Desarrollo de terrenos", d: "Reconoce el potencial de un terreno para dividirlo en lotes o construir propiedades para vender." },
  {
    t: "Crowdfunding inmobiliario",
    d: "Cómo invertir junto con otras personas en proyectos y compartir las posibles ganancias.",
  },
];

const STATS = [
  { n: "+80,000", l: "Operaciones de compra, venta e inversión" },
  { n: "+22", l: "Años en el mercado inmobiliario" },
  { n: "+15B", l: "En volumen acumulado (USD)" },
];

const TESTIMONIALS: Testimonial[] = [
  { name: "Gloria", img: "/images/testimonios/gloria.jpg", quote: "Transformé mis ahorros en propiedades de remate y multipliqué mi dinero con la asesoría correcta." },
  { name: "Javier", img: "/images/testimonios/javier.jpg", quote: "Lo único que puedo decirles es que confíen, que la contacten, porque me ha dado muchísimos consejos y muy buenos." },
  { name: "John", img: "/images/testimonios/john.jpg", quote: "Tu masterclass me abrió los ojos a nuevos caminos para empezar a invertir con poco dinero." },
  { name: "Robin", img: "/images/testimonios/robin.jpg", quote: "Me animé, confié y hoy mis ahorros se duplicaron; mi dinero por fin trabaja para mí." },
  { name: "Sandra", img: "/images/testimonios/sandra.jpg", quote: "Ahora compro, renuevo y vendo propiedades rentables con estrategia, gracias Paola." },
  { name: "William", img: "/images/testimonios/william.jpg", quote: "Gracias a una asesoría contigo, invertir en bienes raíces con éxito ha estado a mi alcance." },
];

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 size-5 shrink-0 text-gold-400" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PAOLA = {
  "@type": "Person",
  "@id": `${SITE_URL}/#paola-alban`,
  name: "Paola Albán",
  url: "https://www.paolaalban.com",
  image: `${SITE_URL}/images/paola-2.png`,
  jobTitle: "Inversionista y mentora en bienes raíces",
  sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.x],
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    PAOLA,
    {
      "@type": "EducationEvent",
      name: "Masterclass Invierte, Transforma y Gana",
      description: SEO_DESCRIPTION,
      url: SITE_URL,
      inLanguage: "es",
      startDate: EVENT_DATE_ISO,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
      location: { "@type": "VirtualLocation", url: SITE_URL },
      image: [`${SITE_URL}/images/paola-2.png`, `${SITE_URL}/images/paola-reviews.png`],
      organizer: { "@id": `${SITE_URL}/#paola-alban` },
      performer: { "@id": `${SITE_URL}/#paola-alban` },
      offers: [
        { name: "Masterclass General", price: PRICE_GENERAL },
        { name: "Masterclass VIP", price: PRICE_VIP },
      ].map((o) => ({
        "@type": "Offer",
        ...o,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/#planes`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Reveal />
      <MobileCta />

      {/* ───────── Barra superior ───────── */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5">
          <a href="#inicio" aria-label="Paola Albán — inicio">
            <Image src="/images/logo.webp" alt="Paola Albán" width={709} height={241} className="h-9 w-auto" preload />
          </a>
          <div className="hidden items-center gap-3 md:flex">
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/50">Comienza en</span>
            <Countdown target={EVENT_DATE_ISO} variant="compact" />
          </div>
          <a href="#planes" className="btn-gold !px-5 !py-2.5 !text-sm">
            Reservar mi lugar
          </a>
        </div>
      </header>

      <main>
        {/* ───────── Hero ───────── */}
        <section id="inicio" className="relative isolate overflow-hidden pt-16">
          <Image
            src="/images/Recurso-1.png"
            alt=""
            fill
            sizes="100vw"
            className="-z-20 object-cover object-bottom opacity-60"
            preload
          />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_40%,rgba(232,187,78,.22),transparent_55%),linear-gradient(90deg,#070605_15%,rgba(7,6,5,.55)_55%,rgba(7,6,5,.2))]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

          <div className="mx-auto grid max-w-7xl items-end gap-6 px-5 pt-10 lg:grid-cols-[1.1fr_.9fr] lg:pt-16">
            <div className="relative z-10 pb-10 text-center lg:pb-24 lg:text-left">
              <p className="eyebrow">Masterclass en vivo</p>
              <h1 className="mt-5 font-display uppercase leading-[0.88]">
                <span className="text-gold-gradient block text-[clamp(4.25rem,14vw,10rem)] drop-shadow-[0_6px_30px_rgba(232,187,78,.25)]">
                  Invierte
                </span>
                <span className="block text-[clamp(2.1rem,6.6vw,4.75rem)] text-white">
                  Transforma <span className="font-serif text-[0.9em] normal-case italic text-gold-200">y</span> Gana
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/75 sm:text-xl lg:mx-0">
                Aprende a convertir oportunidades inmobiliarias en{" "}
                <span className="font-semibold text-white">fuentes de ingreso.</span>
              </p>

              <dl className="mx-auto mt-8 grid max-w-xl grid-cols-2 divide-x divide-white/10 rounded-2xl border border-white/10 bg-black/40 backdrop-blur lg:mx-0">
                <div className="p-4 text-left sm:p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-300">Fecha y hora</dt>
                  <dd className="mt-1 font-display text-xl uppercase sm:text-2xl">
                    {EVENT_DATE_LABEL} · {EVENT_TIME_LABEL}
                  </dd>
                </div>
                <div className="p-4 text-left sm:p-5">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-300">Modalidad</dt>
                  <dd className="mt-1 font-display text-xl uppercase sm:text-2xl">100% online · Zoom</dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:justify-start sm:justify-center">
                <a href="#planes" className="btn-gold">
                  Reservar mi lugar <Arrow />
                </a>
                <a href="#temario" className="btn-ghost">
                  Ver temario
                </a>
              </div>
            </div>

            <div className="relative mx-auto -mt-4 w-full max-w-[520px] lg:mt-0">
              <div className="absolute inset-x-8 bottom-10 top-20 -z-10 rounded-full bg-gold-400/25 blur-[90px]" />
              <Image
                src="/images/paola-2.png"
                alt="Paola Albán, inversionista y mentora en bienes raíces"
                width={766}
                height={1073}
                sizes="(min-width: 1024px) 520px, 90vw"
                className="h-auto w-full [mask-image:linear-gradient(to_bottom,#000_80%,transparent)]"
                preload
              />
              <Image
                src="/images/logo.webp"
                alt=""
                width={709}
                height={241}
                className="absolute bottom-16 left-0 w-40 -rotate-6 opacity-90 drop-shadow-[0_4px_20px_rgba(0,0,0,.8)] sm:w-52"
              />
            </div>
          </div>
        </section>

        {/* ───────── Countdown ───────── */}
        <section className="relative border-y border-gold-400/20 bg-ink-2 py-14">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <p className="eyebrow">La masterclass comienza en</p>
            <div className="mt-8">
              <Countdown target={EVENT_DATE_ISO} />
            </div>
            <p className="mt-8 font-display text-sm uppercase tracking-[0.5em] text-gold-400/80">
              Invierte · Transforma · Gana
            </p>
          </div>
        </section>

        {/* ───────── Medios ───────── */}
        <section className="py-16" aria-labelledby="medios">
          <h2 id="medios" className="text-center text-xs font-semibold uppercase tracking-[0.4em] text-white/50">
            Reconocida en los principales medios
          </h2>
          <div className="relative mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-16 pr-16">
              {[...MEDIA, ...MEDIA].map((m, i) => (
                <Image
                  key={i}
                  src={m.src}
                  alt={i < MEDIA.length ? m.alt : ""}
                  aria-hidden={i >= MEDIA.length}
                  width={150}
                  height={150}
                  className="h-20 w-auto opacity-60 transition-opacity hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </section>

        {/* ───────── ¿Por qué Paola? ───────── */}
        <section className="relative overflow-hidden py-24">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(232,187,78,.12),transparent_50%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[.85fr_1.15fr]">
            <div data-reveal className="relative mx-auto w-full max-w-[260px] sm:max-w-md">
              <div className="absolute inset-6 -z-10 rounded-full bg-gold-400/20 blur-[80px]" />
              <Image
                src="/images/Paola-Alban-Hero-IMG.png"
                alt="Paola Albán"
                width={966}
                height={961}
                sizes="(min-width: 1024px) 450px, 90vw"
                className="h-auto w-full -scale-x-100 [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
              />
            </div>
            <div>
              <div data-reveal className="text-center lg:text-left">
                <p className="eyebrow">Tu mentora</p>
                <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] sm:text-6xl">
                  <span className="text-gold-gradient">¿Por qué aprender</span>
                  <br />
                  con Paola Albán?
                </h2>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {WHY.map((w, i) => (
                  <article
                    key={w.t}
                    data-reveal
                    style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-gold-400/50"
                  >
                    <div className="absolute -right-10 -top-10 size-32 rounded-full bg-gold-400/0 blur-2xl transition group-hover:bg-gold-400/20" />
                    <span className="font-display text-sm text-gold-400">0{i + 1}</span>
                    <h3 className="mt-2 font-display text-2xl uppercase leading-tight">{w.t}</h3>
                    <p className="mt-3 text-white/65">{w.d}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── No necesitas ser rico (video) ───────── */}
        <section className="relative isolate overflow-hidden py-24">
          <Image src="/images/para-inversionistas.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-50" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink" />
          <div className="mx-auto max-w-4xl px-5 text-center">
            <h2 data-reveal className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
              <span className="text-gold-gradient">No necesitas ser rico</span>
              <br />
              para empezar a invertir
            </h2>

            <div
              data-reveal
              className="relative mx-auto mt-12 aspect-video overflow-hidden rounded-2xl border border-gold-400/40 bg-black shadow-[0_30px_120px_-30px_rgba(232,187,78,.55)]"
            >
              {VSL_VIDEO_URL ? (
                <iframe
                  src={VSL_VIDEO_URL}
                  title="No necesitas ser rico para empezar a invertir — Paola Albán"
                  className="absolute inset-0 size-full"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <>
                  <Image src="/images/paola-avion.jpg" alt="" fill sizes="(min-width: 896px) 896px, 100vw" className="object-cover opacity-70" />
                  <div className="absolute inset-0 grid place-items-center bg-black/30">
                    <span className="relative grid size-20 place-items-center rounded-full bg-gold-400 text-black shadow-[0_0_0_12px_rgba(232,187,78,.2)] sm:size-24">
                      <span className="absolute inset-0 animate-ping rounded-full bg-gold-400/40" />
                      <svg viewBox="0 0 24 24" className="relative ml-1 size-8" fill="currentColor" aria-hidden>
                        <path d="M8 5v14l11-7z" />
                      </svg>
                      <span className="sr-only">Reproducir video</span>
                    </span>
                  </div>
                </>
              )}
            </div>

            <div data-reveal className="mx-auto mt-12 max-w-3xl space-y-6 text-lg leading-relaxed text-white/75">
              <p>
                <span className="font-semibold text-white">Pero sí necesitas entender dónde están las oportunidades y cómo evaluarlas.</span>{" "}
                En <em className="font-serif text-xl text-gold-200">Invierte, transforma y gana</em>, Paola Albán te enseña en vivo
                estrategias y métodos para empezar a invertir en bienes raíces en Estados Unidos, aunque hoy inicies desde cero.
                Aprende a encontrar oportunidades que otros pasan por alto, analizar números y explorar opciones de financiamiento para
                identificar qué camino tiene sentido según tus recursos y objetivos.
              </p>
              <p className="font-serif text-2xl italic text-gold-100 sm:text-3xl">
                Trabajas duro todos los días para sostener tu presente. Ahora aprende a invertir para construir el futuro que sueñas.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── Autoridad / stats ───────── */}
        <section className="relative isolate overflow-hidden border-y border-gold-400/15 bg-ink-2">
          <Image src="/images/Banner-Proximo-paso.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-70" />
          <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 pt-20 lg:grid-cols-2">
            <div className="pb-16 lg:pb-24">
              <h2 data-reveal className="font-display text-5xl uppercase leading-[0.95] sm:text-6xl">
                Aprende de
                <br />
                <span className="text-gold-gradient">quien ya lo hizo</span>
              </h2>
              <dl className="mt-10 space-y-4">
                {STATS.map((s, i) => (
                  <div
                    key={s.n}
                    data-reveal
                    style={{ "--d": `${i * 120}ms` } as React.CSSProperties}
                    className="flex items-center gap-5 rounded-2xl border border-gold-400/25 bg-black/50 px-6 py-5 backdrop-blur"
                  >
                    <dd className="text-gold-gradient w-40 shrink-0 font-display text-5xl leading-none sm:w-56 sm:text-6xl">{s.n}</dd>
                    <dt className="font-display text-lg uppercase leading-tight text-white/90 sm:text-xl">{s.l}</dt>
                  </div>
                ))}
              </dl>
              <a data-reveal href="#planes" className="btn-gold mt-10">
                Reservar mi lugar <Arrow />
              </a>
            </div>
            <div className="relative mx-auto w-full max-w-[560px]">
              <div className="absolute inset-10 -z-10 rounded-full bg-gold-400/25 blur-[90px]" />
              <Image
                src="/images/paola-reviews.png"
                alt="Paola Albán celebrando resultados"
                width={955}
                height={825}
                sizes="(min-width: 1024px) 560px, 90vw"
                className="animate-float h-auto w-full"
              />
            </div>
          </div>
        </section>

        {/* ───────── Temario ───────── */}
        <section id="temario" className="relative py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
              <div data-reveal>
                <p className="eyebrow">Temario</p>
                <h2 className="mt-4 font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
                  En la masterclass
                  <br />
                  <span className="text-gold-gradient">aprenderás</span>
                </h2>
              </div>
              <p data-reveal className="max-w-sm text-white/60 lg:text-right">
                9 estrategias concretas para invertir en bienes raíces en Estados Unidos, más un bonus exclusivo.
              </p>
            </div>

            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {MODULES.map((m, i) => (
                <li
                  key={m.t}
                  data-reveal
                  style={{ "--d": `${(i % 3) * 90}ms` } as React.CSSProperties}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-7 transition hover:border-gold-400/50"
                >
                  <span className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] leading-none text-white/[0.04] transition group-hover:text-gold-400/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-sm tracking-widest text-gold-400">MÓDULO {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-2xl uppercase leading-tight">{m.t}</h3>
                  <p className="mt-3 text-white/65">{m.d}</p>
                </li>
              ))}
            </ol>

            <div
              data-reveal
              className="relative mt-4 overflow-hidden rounded-2xl border border-gold-400/50 bg-gradient-to-r from-gold-500/25 via-gold-400/10 to-transparent p-8 sm:flex sm:items-center sm:gap-8"
            >
              <span className="inline-block rounded-full bg-gold-400 px-4 py-1 font-display text-sm uppercase tracking-widest text-black">
                Bonus
              </span>
              <p className="mt-4 text-lg text-white/85 sm:mt-0">
                Obtendrás acceso a <strong className="text-white">bancos con programas exclusivos</strong>,{" "}
                <strong className="text-white">protección de patrimonio</strong> y <strong className="text-white">estructuración de LLC</strong>.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── Planes ───────── */}
        <section id="planes" className="relative isolate overflow-hidden py-24">
          <Image src="/images/1mch8NrIcU5A-LMuXMN7w5tEkALlDaGaknp5x1D6up0BcgyKjMs8ceAyFYAS_nRn1uOgfOoLXPFYrYbuQDW3DwSKfB81sAm3Mi0q97pKTLLnfSBOnwysVCyy_4qWoF6bS4yAPVnM-Wpb647nvPb4eh44cldl_53OUK0Me4jdcYqx4Q-AfXntC273_59krus.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover object-bottom opacity-40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/80 to-ink" />
          <div className="mx-auto max-w-5xl px-5">
            <div data-reveal className="text-center">
              <p className="eyebrow">{EVENT_DATE_LABEL} · {EVENT_TIME_LABEL} · En vivo por Zoom</p>
              <h2 className="mt-4 font-display text-5xl uppercase sm:text-7xl">
                Empieza <span className="text-gold-gradient">hoy mismo</span>
              </h2>
              <p className="mt-4 text-white/65">100% online. Conéctate desde donde estés.</p>
            </div>

            <div className="mt-14 grid items-stretch gap-6 md:grid-cols-2">
              {/* General */}
              <article data-reveal className="flex flex-col rounded-3xl border border-white/15 bg-white/[0.04] p-8 backdrop-blur sm:p-10">
                <h3 className="font-display text-3xl uppercase">Masterclass General</h3>
                <p className="mt-2 text-white/60">Acceso a la masterclass en línea mediante Zoom.</p>
                <div className="mt-6 flex items-start font-display leading-none">
                  <span className="mt-2 text-3xl">$</span>
                  <span className="text-8xl">99</span>
                  <span className="mt-2 text-3xl">.00</span>
                  <span className="mb-2 ml-2 self-end font-sans text-sm text-white/50">USD</span>
                </div>
                <ul className="mt-8 flex-1 space-y-4 border-t border-white/10 pt-8 text-white/85">
                  <li className="flex gap-3"><Check /> Acceso a toda la Masterclass</li>
                  <li className="flex gap-3"><Check /> Contenido 100% en español</li>
                  <li className="flex gap-3"><Check /> Aprende a tu propio ritmo</li>
                </ul>
                <a href={CHECKOUT_GENERAL_URL} className="btn-ghost mt-10 w-full">
                  Reservar mi lugar
                </a>
              </article>

              {/* VIP */}
              <article
                data-reveal
                style={{ "--d": "120ms" } as React.CSSProperties}
                className="relative flex flex-col rounded-3xl border border-gold-400/70 bg-gradient-to-b from-gold-500/20 via-black/80 to-black p-8 shadow-[0_0_80px_-20px_rgba(232,187,78,.6)] sm:p-10"
              >
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-gold-200 to-gold-400 px-5 py-1.5 font-display text-sm uppercase tracking-widest text-black">
                  Más completo
                </span>
                <h3 className="text-gold-gradient font-display text-3xl uppercase">Masterclass VIP</h3>
                <p className="mt-2 text-white/70">Todo lo que incluye el ticket general más estos beneficios:</p>
                <div className="mt-6 flex items-start font-display leading-none">
                  <span className="mt-2 text-3xl text-gold-200">$</span>
                  <span className="text-gold-gradient text-8xl">399</span>
                  <span className="mt-2 text-3xl text-gold-200">.00</span>
                  <span className="mb-2 ml-2 self-end font-sans text-sm text-white/50">USD</span>
                </div>
                <ul className="mt-8 flex-1 space-y-4 border-t border-gold-400/25 pt-8 text-white/90">
                  <li className="flex gap-3"><Check /> La masterclass grabada por 30 días</li>
                  <li className="flex gap-3"><Check /> Sesión uno a uno con Paola Albán para crear tu plan de acción personalizado</li>
                  <li className="flex gap-3"><Check /> Libro “Creando fortuna en Bienes Raíces”</li>
                  <li className="flex gap-3"><Check /> Acceso a un grupo privado y exclusivo de WhatsApp</li>
                </ul>
                <a href={CHECKOUT_VIP_URL} className="btn-gold mt-10 w-full whitespace-nowrap !px-4 !text-lg sm:!text-xl">
                  Reservar mi lugar VIP <Arrow />
                </a>
              </article>
            </div>

            <div data-reveal className="mx-auto mt-14 max-w-2xl">
              <Countdown target={EVENT_DATE_ISO} />
            </div>
          </div>
        </section>

        {/* ───────── Testimonios ───────── */}
        <section id="testimonios" className="border-t border-white/5 bg-ink-2 py-24">
          <div className="mx-auto max-w-7xl px-5">
            <div data-reveal className="text-center">
              <p className="eyebrow">Resultados reales</p>
              <h2 className="mt-4 font-display text-5xl uppercase sm:text-7xl">
                Testimonios de <span className="text-gold-gradient">estudiantes</span>
              </h2>
            </div>
            <div data-reveal className="mt-14">
              <Testimonials items={TESTIMONIALS} />
            </div>
          </div>
        </section>

        {/* ───────── CTA final ───────── */}
        <section className="relative isolate overflow-hidden py-24">
          <Image src="/images/fondo-1-paola-alban.png" alt="" fill sizes="100vw" className="-z-20 object-cover opacity-60" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink" />
          <div data-reveal className="mx-auto max-w-3xl px-5 text-center">
            <Image src="/images/logo.webp" alt="" width={709} height={241} className="mx-auto h-16 w-auto opacity-90" />
            <h2 className="mt-6 font-display text-5xl uppercase leading-[0.95] sm:text-7xl">
              Tu futuro financiero
              <br />
              <span className="text-gold-gradient">empieza con una decisión</span>
            </h2>
            <p className="mt-6 text-lg text-white/70">
              {EVENT_DATE_LABEL} · {EVENT_TIME_LABEL} · 100% online por Zoom
            </p>
            <a href="#planes" className="btn-gold mt-10 !px-12 !py-5 !text-2xl">
              Reservar mi lugar <Arrow />
            </a>
          </div>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="border-t border-white/10 bg-black pb-24 pt-14 md:pb-10">
        <div className="mx-auto max-w-7xl px-5">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <Image src="/images/logo.png" alt="Paola Albán" width={259} height={107} className="h-12 w-auto" />
            <nav aria-label="Legal">
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60">
                {/* TODO: enlazar a las páginas legales reales */}
                <li><a className="hover:text-gold-300" href="#">Condiciones de Usuario</a></li>
                <li><a className="hover:text-gold-300" href="#">Política de Cookies</a></li>
                <li><a className="hover:text-gold-300" href="#">Política de Devoluciones</a></li>
                <li><a className="hover:text-gold-300" href="#">Política de Privacidad</a></li>
              </ul>
            </nav>
            <div className="flex gap-3">
              {(
                [
                  ["Facebook", SOCIAL.facebook, "M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z"],
                  ["Instagram", SOCIAL.instagram, "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5a1 1 0 100 2 1 1 0 000-2z"],
                  ["X", SOCIAL.x, "M4 4l7.2 9.6L4.3 20H6l6-5.5 4.2 5.5H20l-7.5-10L19 4h-1.7l-5.5 5-3.8-5z"],
                ] as const
              ).map(([label, href, d]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-gold-400 hover:text-gold-300"
                >
                  <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                    <path d={d} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div className="gold-line my-8" />
          <p className="text-center text-xs text-white/40">Copyright © 2026 paolaalban.com · Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
