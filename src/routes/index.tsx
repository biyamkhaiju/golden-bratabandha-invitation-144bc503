import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Clock, MapPin, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { Petals } from "@/components/Petals";
import { Mandala } from "@/components/MandalaBackdrop";
import hero from "@/assets/hero_ganesha_boy_hd.jpg.asset.json";
import portrait from "@/assets/family_portrait_hd.jpg.asset.json";
import temples from "@/assets/family_pagodas.jpg.asset.json";
import venue from "@/assets/venue_hall_hd.jpg.asset.json";
import g1 from "@/assets/gallery_thread_hd.jpg.asset.json";
import g2 from "@/assets/gallery_tika_clean.jpg.asset.json";
import g3 from "@/assets/gallery_temple_clean.jpg.asset.json";
import g4 from "@/assets/gallery_kalash_clean.jpg.asset.json";
import footer from "@/assets/footer_temples.jpg.asset.json";
import floralColumn from "@/assets/floral_column_hd.jpg.asset.json";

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
      <span className="hidden h-px w-24 bg-gradient-to-r from-transparent to-gold sm:block" />
      <span className="text-[9px] text-gold">◆</span>
      <h2 className="text-center text-3xl text-gold-light md:text-[2rem]">{children}</h2>
      <span className="text-[9px] text-gold">◆</span>
      <span className="hidden h-px w-24 bg-gradient-to-l from-transparent to-gold sm:block" />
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
            <a href="#rsvp" className="bg-gold-gradient glow-gold rounded-full px-4 py-1 text-maroon transition hover:brightness-110">
              RSVP <Sparkles className="inline h-3 w-3" />
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <Mandala className="mandala-slow absolute -left-40 top-12 z-0 h-[440px] w-[440px] opacity-[0.09] md:h-[540px] md:w-[540px]" />
        <img
          src={floralColumn.url}
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-0 top-16 z-10 hidden h-[calc(100%-3rem)] w-24 object-cover object-left opacity-90 lg:block xl:w-28"
          style={{
            maskImage: "linear-gradient(to right, black 55%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskComposite: "intersect",
          }}
        />
        <div className="relative z-20 mx-auto grid max-w-7xl items-center lg:min-h-[680px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:pl-16 xl:pl-20">
          <div className="rise relative z-20 order-2 px-5 pb-14 pt-4 text-center lg:order-1 lg:px-6 lg:pb-20 lg:pt-28">
            <p className="text-sm tracking-[0.2em] text-gold-light">YOU ARE CORDIALLY INVITED TO</p>
            <div className="mt-2.5"><Divider /></div>
            <h1 className="title-glow mt-3">
              <span className="text-gold-gradient block font-script text-7xl leading-[1.12] md:text-8xl">Bratabandha</span>
              <span className="text-gold-gradient -mt-2 block text-4xl tracking-wide md:text-5xl">Ceremony</span>
            </h1>
            <p className="mx-auto mt-5 max-w-sm text-[17px] leading-relaxed text-cream">
              With the divine blessings of Lord Ganesha, we joyfully invite you to grace the sacred occasion of our beloved son's Bratabandha.
            </p>
            <div className="mt-4"><Divider /></div>
            <div className="bg-gold-gradient glow-gold mx-auto mt-5 grid max-w-md grid-cols-3 rounded-2xl border-2 border-gold-light px-2 py-3 text-[13px] leading-snug text-maroon">
              <div className="flex flex-col items-center">
                <span>Sunday</span>
                <span className="flex items-center gap-1"><CalendarDays className="h-4 w-4 shrink-0" />10th Magh 2081</span>
                <span>(Jan 24, 2025)</span>
              </div>
              <div className="flex flex-col items-center border-x border-dashed border-maroon/40">
                <Clock className="mb-1 h-4 w-4" />
                <span>10:00 AM</span>
                <span>Onwards</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="mb-1 h-4 w-4" />
                <span>Everest Party Palace</span>
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
            <a href="#rsvp" className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold px-6 py-1.5 text-gold-light transition hover:bg-gold/15 hover:shadow-[0_0_20px_var(--gold)]">
              Join Our Celebration <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="relative order-1 pt-14 lg:order-2 lg:pt-0">
            <img
              src={hero.url}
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

      {/* Family */}
      <section id="family" className="relative z-20 -mt-8">
        <div className="relative mx-1 overflow-hidden rounded-[2.5rem] border-y-[3px] border-gold bg-cream text-maroon shadow-[0_0_40px_color-mix(in_oklab,var(--gold)_45%,transparent)] md:mx-2 md:rounded-[4rem]">
          <img
            src={temples.url}
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 hidden w-[28%] mix-blend-multiply md:block"
            style={{ maskImage: "linear-gradient(to right, transparent, black 30%)" }}
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-6 px-6 py-8 md:grid-cols-[300px_1fr] md:px-10">
            <div className="mx-auto w-56 overflow-hidden rounded-t-[7rem] rounded-b-lg border-[3px] border-gold shadow-[0_0_24px_var(--gold)] md:w-60">
              <img src={portrait.url} alt="Our beloved son smiling with a red tika" loading="lazy" className="aspect-[9/8] w-full object-cover" />
            </div>
            <div className="text-center md:pr-[22%]">
              <Lotus className="mx-auto text-gold" />
              <div className="flex items-center justify-center gap-3">
                <span className="h-px w-20 bg-gradient-to-r from-transparent to-maroon/60" />
                <h2 className="text-4xl italic text-maroon md:text-5xl">Our Family</h2>
                <span className="h-px w-20 bg-gradient-to-l from-transparent to-maroon/60" />
              </div>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed">
                With immense joy and gratitude, we invite you to be a part of this special moment in our family's life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Event details + venue */}
      <section id="program" className="relative mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1.1fr_1fr]">
        <Mandala className="mandala-slow absolute -right-48 top-1/2 z-0 h-[420px] w-[420px] -translate-y-1/2 opacity-[0.07]" />
        <div className="relative z-10">
          <Heading>Event Details</Heading>
          <div className="mt-8 grid grid-cols-1 gap-6 text-center sm:grid-cols-3 sm:gap-0">
            {[
              [CalendarDays, "Date", ["Sunday, 10th Magh 2081", "(Jan 24, 2025)"]],
              [Clock, "Time", ["10:00 AM Onwards"]],
              [MapPin, "Venue", ["Everest Party Palace", "Kathmandu, Nepal"]],
            ].map(([Icon, t, lines], i) => {
              const I = Icon as typeof Clock;
              return (
                <div key={i} className={`flex flex-col items-center px-3 ${i ? "sm:border-l sm:border-gold/50" : ""}`}>
                  <I className="h-9 w-9 text-gold" strokeWidth={1.4} />
                  <p className="mt-3 text-lg text-gold-light">{t as string}</p>
                  {(lines as string[]).map((l) => <p key={l} className="text-[17px]">{l}</p>)}
                </div>
              );
            })}
          </div>
        </div>
        <div id="venue" className="relative z-10 grid items-center gap-5 sm:grid-cols-[190px_1fr]">
          <img src={venue.url} alt="The decorated banquet hall at Everest Party Palace" loading="lazy" className="frame-gold mx-auto aspect-[6/5] w-full max-w-xs rounded-2xl object-cover" />
          <div>
            <h3 className="flex items-center gap-2 text-xl text-gold-light">
              About the Venue <span className="h-px flex-1 bg-gradient-to-r from-gold to-transparent" />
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
            [g1, "Sacred janai thread on red velvet"],
            [g2, "Sindoor and flowers on a puja plate"],
            [g3, "Traditional Nepali pagoda temple"],
            [g4, "Brass kalash with fresh flowers"],
          ].map(([img, alt]) => (
            <div key={alt as string} className="frame-gold group overflow-hidden rounded-xl">
              <img
                src={(img as typeof g1).url}
                alt={alt as string}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition duration-700 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className="relative overflow-hidden pt-10 text-center">
        <Mandala className="mandala-slow absolute left-1/2 top-4 z-0 h-[360px] w-[360px] -translate-x-1/2 opacity-[0.08]" />
        <div className="relative z-10 px-5 pb-4">
          <Heading><span className="italic">Kindly Confirm Your Presence</span></Heading>
          <p className="mt-2 text-lg italic text-cream/90">Your blessings will make this occasion even more special.</p>
          <a
            href="mailto:sharmafamily@example.com?subject=Bratabandha%20RSVP"
            className="bg-gold-gradient glow-gold mt-7 inline-flex items-center gap-2 rounded-full border-2 border-gold-light px-14 py-3 text-xl text-maroon transition hover:scale-105 hover:shadow-[0_0_34px_var(--gold)]"
          >
            RSVP <ArrowRight className="h-5 w-5" />
          </a>
        </div>
        <img
          src={footer.url}
          alt=""
          aria-hidden
          loading="lazy"
          className="-mt-12 w-full sm:-mt-20 md:-mt-28"
          style={{ maskImage: "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 28%, black 60%)" }}
        />
      </section>
    </div>
  );
}
