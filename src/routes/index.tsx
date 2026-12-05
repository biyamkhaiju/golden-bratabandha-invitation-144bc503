import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin, ArrowRight, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { Petals } from "@/components/Petals";
import { Mandala } from "@/components/MandalaBackdrop";

const IMG = {
  hero: "/images/hero_ganesha_boy.jpg",
  portrait: "/images/family_portrait.jpg",
  temples: "/images/family_pagodas.jpg",
  venue: "/images/venue_hall.jpg",
  g1: "/images/gallery_thread.jpg",
  g2: "/images/gallery_tika.jpg",
  g3: "/images/gallery_temple.jpg",
  g4: "/images/gallery_kalash.jpg",
  footer: "/images/footer_temples.jpg",
  floralColumn: "/images/floral_column.jpg",
} as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bratabandha Ceremony — Sharma Family" },
      { name: "description", content: "Join the Sharma family for the sacred Bratabandha ceremony at Everest Party Palace, Kathmandu." },
      { property: "og:title", content: "Bratabandha Ceremony — Sharma Family" },
      { property: "og:description", content: "Sunday, 10th Magh 2081 (Jan 24, 2025) · 10:00 AM · Everest Party Palace, Kathmandu" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Lotus({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 24" className={`h-4 w-7 ${className}`} fill="currentColor" aria-hidden>
      <path d="M20 2c3 4 4 9 0 16-4-7-3-12 0-16Zm-2 17C13 16 9 12 8 7c5 1 9 5 10 12Zm4 0c1-7 5-11 10-12-1 5-5 9-10 12ZM2 13c5-1 11 1 15 7-6 0-12-2-15-7Zm36 0c-3 5-9 7-15 7 4-6 10-8 15-7Z" />
    </svg>
  );
}

function Divider({ lotus = true }: { lotus?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2 text-gold">
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
      <span className="text-[8px]">◆</span>
      {lotus && <Lotus />}
      <span className="text-[8px]">◆</span>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}

function Heading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="hidden h-px w-28 bg-gradient-to-r from-transparent to-gold sm:block" />
      <span className="text-[9px] text-gold">◆</span>
      <h2 className="text-center text-3xl text-gold-light md:text-[2rem]">{children}</h2>
      <span className="text-[9px] text-gold">◆</span>
      <span className="hidden h-px w-28 bg-gradient-to-l from-transparent to-gold sm:block" />
    </div>
  );
}

function VerticalRule() {
  return (
    <div className="hidden flex-col items-center justify-center sm:flex" aria-hidden>
      <span className="text-[7px] leading-none text-gold">◆</span>
      <span className="my-1 w-px flex-1 bg-gradient-to-b from-gold/80 via-gold/50 to-gold/80" />
      <span className="text-[7px] leading-none text-gold">◆</span>
    </div>
  );
}

const nav = [
  ["Our Family", "#family"],
  ["Program", "#program"],
  ["Venue", "#venue"],
  ["Gallery", "#gallery"],
] as const;

function Index() {
  return (
    <div className="relative overflow-x-clip text-cream">
      <Petals />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-40 bg-gradient-to-b from-maroon/75 via-maroon/30 to-transparent">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <a href="#top" className="flex min-w-0 items-center gap-4">
            <span className="text-3xl text-gold">ॐ</span>
            <span className="h-8 w-px bg-gold/60" />
            <span className="truncate text-lg text-gold-light">Sharma Family</span>
          </a>
          <nav className="flex items-center gap-6 text-[15px] text-gold-light">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="hidden transition hover:text-gold md:inline">{l}</a>
            ))}
            <a href="#rsvp" className="bg-gold-gradient glow-gold rounded-full px-4 py-1 font-medium text-maroon transition hover:brightness-110">
              RSVP <span className="ml-0.5 text-xs">✦</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <Mandala className="mandala-slow absolute -left-40 top-12 z-0 h-[440px] w-[440px] opacity-[0.09] md:h-[540px] md:w-[540px]" />
        <img
          src={IMG.floralColumn}
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-0 top-16 z-10 hidden h-[calc(100%-3rem)] w-24 object-cover object-left opacity-90 lg:block xl:w-28"
          style={{
            maskImage: "linear-gradient(to right, black 55%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
        <div className="relative z-20 mx-auto grid max-w-7xl items-center lg:min-h-[670px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:pl-16 xl:pl-20">
          <div className="rise relative z-20 order-2 px-5 pb-14 pt-4 text-center lg:order-1 lg:px-6 lg:pb-24 lg:pt-24">
            <p className="text-sm tracking-[0.2em] text-gold-light">YOU ARE CORDIALLY INVITED TO</p>
            <div className="mt-2.5"><Divider /></div>
            <h1 className="title-glow mt-3">
              <span className="text-gold-gradient block font-script text-7xl leading-[1.12] md:text-8xl">Bratabandha</span>
              <span className="text-gold-gradient -mt-2 block text-4xl tracking-wide md:text-5xl">Ceremony</span>
            </h1>
            <div className="mx-auto mt-3 h-px w-48 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <p className="mx-auto mt-4 max-w-sm text-[17px] leading-relaxed text-cream">
              With the divine blessings of Lord Ganesha, we joyfully invite you to grace the sacred occasion of our beloved son's Bratabandha.
            </p>
            <div className="mt-4"><Divider /></div>
            <div className="bg-gold-gradient glow-gold relative mx-auto mt-5 max-w-md rounded-2xl border-2 border-gold-light p-1 text-maroon">
              <div className="grid grid-cols-3 rounded-xl border border-maroon/25 px-2 py-2.5 text-[13px] leading-snug">
                <div className="flex flex-col items-center justify-center">
                  <span className="font-medium">Sunday</span>
                  <span className="flex items-center gap-1 font-medium"><CalendarDays className="h-3.5 w-3.5 shrink-0" />10th Magh 2081</span>
                  <span>(Jan 24, 2025)</span>
                </div>
                <div className="flex flex-col items-center justify-center border-x border-dashed border-maroon/40 px-1">
                  <Clock className="mb-1 h-4 w-4" />
                  <span className="font-medium">10:00 AM</span>
                  <span>Onwards</span>
                </div>
                <div className="flex flex-col items-center justify-center px-1">
                  <MapPin className="mb-1 h-4 w-4" />
                  <span className="font-medium">Everest Party Palace</span>
                  <span>Kathmandu, Nepal</span>
                </div>
              </div>
            </div>
            <a href="#rsvp" className="mt-6 inline-flex items-center gap-2 rounded-full border border-gold bg-maroon/40 px-6 py-1.5 text-gold-light transition hover:bg-gold/15 hover:shadow-[0_0_20px_var(--gold)]">
              Join Our Celebration <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative order-1 pt-14 lg:order-2 lg:pt-0">
            <img
              src={IMG.hero}
              alt="Lord Ganesha blessing the boy seated in white for his Bratabandha"
              fetchPriority="high"
              className="w-full object-cover"
              style={{
                maskImage: "linear-gradient(to right, transparent 2%, black 22%), linear-gradient(to bottom, black 82%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>
        </div>
      </section>

      {/* Family — full-bleed wavy gold-trimmed cream ribbon */}
      <section id="family" className="relative z-20 -mt-10 md:-mt-14">
        {/* Top sweeping gold-trimmed wave */}
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block h-10 w-full md:h-14" aria-hidden>
          <defs>
            <linearGradient id="ribbonTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.95 0.04 80)" />
              <stop offset="100%" stopColor="oklch(0.92 0.05 76)" />
            </linearGradient>
          </defs>
          <path d="M0,48 C220,4 520,2 820,26 C1080,46 1280,46 1440,18 L1440,72 L0,72 Z" fill="url(#ribbonTopGrad)" />
          <path d="M0,48 C220,4 520,2 820,26 C1080,46 1280,46 1440,18" fill="none" stroke="oklch(0.82 0.12 80)" strokeWidth="4" />
          <path d="M0,55 C220,12 520,10 820,33 C1080,53 1280,53 1440,26" fill="none" stroke="oklch(0.75 0.11 76 / 0.55)" strokeWidth="1.5" />
        </svg>

        <div className="bg-cream-ribbon relative overflow-hidden text-maroon">
          <img
            src={IMG.temples}
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 hidden h-full w-[38%] object-cover object-right-bottom opacity-85 mix-blend-multiply md:block"
            style={{ maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.45) 38%, black 78%)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-4 md:grid-cols-[310px_1fr] md:px-10 md:py-5">
            {/* Ornate scalloped Mughal arch portrait frame */}
            <div className="relative mx-auto w-60 md:w-64">
              <svg viewBox="0 0 260 230" className="w-full drop-shadow-[0_6px_20px_rgba(120,60,20,0.28)]">
                <defs>
                  <clipPath id="mughalArchClip">
                    <path d="M 16,220 L 16,66 Q 16,44 38,40 Q 68,36 92,20 Q 112,8 130,4 Q 148,8 168,20 Q 192,36 222,40 Q 244,44 244,66 L 244,220 Z" />
                  </clipPath>
                </defs>
                <image
                  href={IMG.portrait}
                  x="10"
                  y="0"
                  width="240"
                  height="226"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#mughalArchClip)"
                />
                <path
                  d="M 16,220 L 16,66 Q 16,44 38,40 Q 68,36 92,20 Q 112,8 130,4 Q 148,8 168,20 Q 192,36 222,40 Q 244,44 244,66 L 244,220 Z"
                  fill="none"
                  stroke="oklch(0.76 0.12 78)"
                  strokeWidth="4"
                />
                <path
                  d="M 21,215 L 21,69 Q 21,49 41,45 Q 70,41 94,25 Q 113,13 130,9 Q 147,13 166,25 Q 190,41 219,45 Q 239,49 239,69 L 239,215 Z"
                  fill="none"
                  stroke="oklch(0.92 0.07 85)"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="text-center md:pr-[22%]">
              <Lotus className="mx-auto text-gold" />
              <div className="mt-1 flex items-center justify-center gap-3">
                <span className="h-px w-20 bg-gradient-to-r from-transparent to-maroon/60" />
                <span className="text-[8px] text-gold">◆</span>
                <h2 className="text-4xl italic text-maroon md:text-5xl">Our Family</h2>
                <span className="text-[8px] text-gold">◆</span>
                <span className="h-px w-20 bg-gradient-to-l from-transparent to-maroon/60" />
              </div>
              <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed">
                With immense joy and gratitude, we invite you to be a part of this special moment in our family's life.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom sweeping gold-trimmed wave */}
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="-mt-px block h-10 w-full md:h-14" aria-hidden>
          <defs>
            <linearGradient id="ribbonBottomGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.87 0.06 72)" />
              <stop offset="100%" stopColor="oklch(0.86 0.06 72)" />
            </linearGradient>
          </defs>
          <path d="M0,0 L1440,0 L1440,62 C1220,16 980,8 720,38 C460,64 210,36 0,56 Z" fill="url(#ribbonBottomGrad)" />
          <path d="M0,56 C210,36 460,64 720,38 C980,8 1220,16 1440,62" fill="none" stroke="oklch(0.82 0.12 80)" strokeWidth="4" />
          <path d="M0,49 C210,29 460,57 720,31 C980,2 1220,10 1440,54" fill="none" stroke="oklch(0.75 0.11 76 / 0.55)" strokeWidth="1.5" />
        </svg>
      </section>

      {/* Event details + venue */}
      <section id="program" className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.15fr_1fr]">
        <Mandala className="mandala-slow absolute -right-48 top-1/2 z-0 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.07]" />
        <div className="relative z-10">
          <Heading>Event Details</Heading>
          <div className="mt-8 grid grid-cols-1 gap-6 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-0">
            <div className="flex flex-col items-center px-3">
              <CalendarDays className="h-9 w-9 text-gold" strokeWidth={1.4} />
              <p className="mt-3 text-lg text-gold-light">Date</p>
              <p className="text-[17px]">Sunday, 10th Magh 2081</p>
              <p className="text-[17px]">(Jan 24, 2025)</p>
            </div>
            <VerticalRule />
            <div className="flex flex-col items-center px-3">
              <Clock className="h-9 w-9 text-gold" strokeWidth={1.4} />
              <p className="mt-3 text-lg text-gold-light">Time</p>
              <p className="text-[17px]">10:00 AM Onwards</p>
            </div>
            <VerticalRule />
            <div className="flex flex-col items-center px-3">
              <MapPin className="h-9 w-9 text-gold" strokeWidth={1.4} />
              <p className="mt-3 text-lg text-gold-light">Venue</p>
              <p className="text-[17px]">Everest Party Palace</p>
              <p className="text-[17px]">Kathmandu, Nepal</p>
            </div>
          </div>
        </div>
        <div id="venue" className="relative z-10 grid items-center gap-5 sm:grid-cols-[210px_1fr]">
          <img
            src={IMG.venue}
            alt="The decorated banquet hall at Everest Party Palace"
            loading="lazy"
            className="mx-auto aspect-[6/5] w-full max-w-xs rounded-2xl object-cover drop-shadow-[0_0_20px_color-mix(in_oklab,var(--gold)_38%,transparent)]"
          />
          <div>
            <h3 className="flex items-center gap-2 text-xl text-gold-light">
              About the Venue
              <span className="text-[8px] text-gold">◆</span>
              <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-cream/85">
              Everest Party Palace offers a spacious, elegant, and well-equipped venue to make your special occasions even more memorable.
            </p>
            <a
              href="https://maps.google.com/?q=Everest+Party+Palace+Kathmandu"
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold px-4 py-1 text-sm text-gold-light transition hover:bg-gold/15 hover:shadow-[0_0_16px_var(--gold)]"
            >
              View Location <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="relative z-10 mx-auto max-w-6xl px-5 pb-10">
        <Heading>A Glimpse of Our Celebration</Heading>
        <div className="mt-2"><Divider /></div>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {[
            [IMG.g1, "Sacred janai thread on red velvet"],
            [IMG.g2, "Sindoor and flowers on a puja plate"],
            [IMG.g3, "Traditional Nepali pagoda temple"],
            [IMG.g4, "Brass kalash with fresh flowers"],
          ].map(([img, alt]) => (
            <div key={alt} className="frame-gold group overflow-hidden rounded-xl">
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className="relative overflow-hidden pb-32 pt-10 text-center sm:pb-40 md:pb-52">
        <Mandala className="mandala-slow absolute left-1/2 top-0 z-0 h-[360px] w-[360px] -translate-x-1/2 opacity-[0.08]" />
        <img
          src={IMG.footer}
          alt=""
          aria-hidden
          loading="lazy"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 w-full object-cover object-bottom"
          style={{ maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 25%, black 55%)" }}
        />
        <div className="relative z-10 px-5">
          <Heading><span className="italic">Kindly Confirm Your Presence</span></Heading>
          <p className="mt-2 text-lg italic text-cream/90">Your blessings will make this occasion even more special.</p>
          <a
            href="mailto:sharmafamily@example.com?subject=Bratabandha%20RSVP"
            className="bg-gold-gradient glow-gold mt-6 inline-flex items-center gap-2 rounded-full border-2 border-gold-light px-14 py-2.5 text-xl font-medium text-maroon transition hover:scale-105 hover:shadow-[0_0_34px_var(--gold)]"
          >
            RSVP <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </div>
  );
}
