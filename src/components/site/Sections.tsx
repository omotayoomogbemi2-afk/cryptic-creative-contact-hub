import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, Play, X, Lightbulb, BookOpen, ScanEye, Sparkles, Wand2, Instagram } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, CONTACT, NAV, PROCESS, SERVICES, SHOWREEL, WHY, WORKS } from "@/lib/site-content";
import { Reveal } from "./Reveal";
import { HeroBackground } from "./HeroBackground";
import { TikTokIcon } from "./icons";

const btnPrimary =
  "inline-flex items-center gap-2 rounded-full btn-brand px-6 py-3 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const btnGhost =
  "inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-6 text-xs font-medium uppercase tracking-[0.3em]"><span className="text-gradient">{children}</span></p>;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all ${scrolled ? "nav-gradient-border bg-background/70 backdrop-blur-xl" : ""}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" className="font-display text-sm font-bold tracking-[0.25em]">CRYPTIC AI STUDIO</a>
        <div className="hidden items-center gap-4 md:flex">
          <div className="glass-panel flex items-center gap-1 rounded-full px-3 py-3">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="rounded-full px-3 py-1 text-sm text-foreground/90 transition hover:text-foreground">{n.label}</a>
            ))}
          </div>
          <a href="#contact" className={btnPrimary}>Let's Work Together</a>
        </div>
        <button className="md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}><Menu /></button>
      </nav>
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background px-6 py-5 md:hidden">
          <div className="flex justify-end"><button aria-label="Close menu" onClick={() => setOpen(false)}><X /></button></div>
          <div className="mt-16 flex flex-col gap-6">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display text-4xl">{n.label}</a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className={`${btnPrimary} mt-6 self-start`}>Let's Work Together</a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Hero({ onShowreel }: { onShowreel: () => void }) {
  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden">
      <HeroBackground />
      <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-background/30" />
      <div aria-hidden className="glow-orb glow-orb-violet -left-40 -top-40 h-[36rem] w-[36rem]" />
      <div aria-hidden className="glow-orb glow-orb-cyan -right-40 top-1/3 h-[32rem] w-[32rem]" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-24 md:px-10 md:pb-32">
        <Reveal><Eyebrow>AI Video Production Studio</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h1 className="max-w-5xl font-display text-5xl font-bold leading-[1.02] md:text-8xl">Turning Ideas into <span className="text-gradient">Visual Experiences.</span></h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground">We create cinematic AI-generated video ads that capture attention and make brands unforgettable.</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex w-full flex-col gap-4 sm:flex-row">
          <a href="#contact" className={`${btnPrimary} flex-1 justify-center`}>Let's Work Together <ArrowUpRight className="h-4 w-4" /></a>
          <button onClick={onShowreel} className={`${btnGhost} flex-1 justify-center`}><Play className="h-4 w-4" /> Watch Showreel</button>
        </Reveal>
      </div>
      <a href="#about" aria-label="Scroll down" className="absolute bottom-8 left-1/2 z-30 -translate-x-1/2 animate-bounce text-muted-foreground"><ArrowDown /></a>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="section-plain">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 py-32 md:grid-cols-2 md:px-10">
      <div>
        <Reveal><Eyebrow>About</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl font-bold leading-tight md:text-5xl">Where storytelling meets artificial intelligence.</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 text-lg text-muted-foreground">Cryptic AI Studio blends creative direction, narrative craft and cutting-edge AI to produce video ads that feel like films. We move at the speed of ideas, without losing the soul of great storytelling.</p>
        </Reveal>
        <Reveal delay={0.3} className="relative mt-12 grid grid-cols-3 gap-6 pt-8">
          <div className="divider-gradient absolute inset-x-0 top-0" />
          {[["50+", "Ads Created"], ["30+", "Brands"], ["100%", "Custom"]].map(([n, l]) => (
            <div key={l}><p className="font-display text-3xl font-bold md:text-4xl"><span className="text-gradient">{n}</span></p><p className="mt-1 text-sm text-muted-foreground">{l}</p></div>
          ))}
        </Reveal>
      </div>
      <Reveal delay={0.2} className="overflow-hidden rounded-lg border border-border">
                <video
          className="aspect-[4/5] h-full w-full object-cover"
          src={WORKS[1].video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedMetadata={(e) => {
            e.currentTarget.currentTime = 0.5;
          }}
          onTimeUpdate={(e) => {
            if (e.currentTarget.currentTime < 0.5) {
              e.currentTarget.currentTime = 0.5;
            }
          }}
        />
      </Reveal>
      </div>
    </section>
  );
}

function WorkCard({ w, onOpen }: { w: (typeof WORKS)[number]; onOpen: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const previewStart = w.title === "Monster Energy" ? 0.5 : 0;

  return (
    <button
      onClick={onOpen}
      onMouseEnter={() => {
        const v = ref.current;
        if (!v) return;
        if (previewStart > 0 && v.currentTime < previewStart) {
          v.currentTime = previewStart;
        }
        void v.play().catch(() => {});
      }}
      onMouseLeave={() => {
        const v = ref.current;
        if (!v) return;
        v.pause();
        if (previewStart > 0) {
          v.currentTime = previewStart;
        }
      }}
      className={`group card-glow cursor-pointer overflow-hidden rounded-lg border border-border bg-card text-left ${w.size === "lg" ? "md:col-span-2 md:row-span-2" : ""}`}
    >
      <video
        ref={ref}
        src={w.video}
        muted
        loop
        playsInline
        preload="metadata"
        onLoadedMetadata={(e) => {
          if (previewStart > 0) {
            e.currentTarget.currentTime = previewStart;
          }
        }}
        className="h-full min-h-64 w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-background/90 via-transparent to-transparent" />
      <span className="pointer-events-none absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 scale-75 items-center justify-center rounded-full bg-primary text-xs font-medium uppercase tracking-widest text-primary-foreground opacity-0 transition group-hover:scale-100 group-hover:opacity-100">Play</span>
      <div className="absolute bottom-0 flex w-full items-end justify-between p-5">
        <div><p className="text-xs uppercase tracking-widest"><span className="text-gradient">{w.category}</span></p><p className="mt-1 font-display text-xl font-semibold">{w.title}</p></div>
        <Play className="h-5 w-5" />
      </div>
    </button>
  );
}

export function Works({ onOpen }: { onOpen: (src: string, title: string) => void }) {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const list = WORKS.filter((w) => cat === "All" || w.category === cat);
  return (
    <section id="work" className="section-glow-tr py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal><Eyebrow>Selected Works</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="font-display text-4xl font-bold md:text-6xl">Films that move brands.</h2></Reveal>
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-2 text-sm transition ${cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-10 grid auto-rows-[16rem] grid-cols-1 gap-4 md:grid-cols-3">
          {list.map((w) => <WorkCard key={w.title} w={w} onOpen={() => onOpen(w.video, w.title)} />)}
        </div>
      </div>
    </section>
  );
}

export function VideoLightbox({ video, onClose }: { video: { src: string; title: string } | null; onClose: () => void }) {
  return (
    <Dialog open={!!video} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-5xl border-border bg-background p-0">
        <DialogTitle className="sr-only">{video?.title ?? "Video"}</DialogTitle>
        {video && <video src={video.src} controls autoPlay className="aspect-video w-full rounded-lg" />}
      </DialogContent>
    </Dialog>
  );
}

export function Services() {
  return (
    <section id="services" className="section-plain"><div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <Reveal><Eyebrow>Services</Eyebrow></Reveal>
      <Reveal delay={0.1}><h2 className="font-display text-4xl font-bold md:text-6xl">What we create.</h2></Reveal>
      <div className="mt-14"><div className="divider-gradient" />
        {SERVICES.map(([t, d], i) => (
          <Reveal key={t} delay={i * 0.05}>
            <a href="#contact" className="group card-glow grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-4 rounded-lg px-3 py-8 transition hover:pl-6">
              <span className="text-sm font-medium"><span className="text-gradient">0{i + 1}</span></span>
              <div className="min-w-0"><p className="font-display text-2xl font-semibold md:text-3xl">{t}</p><p className="mt-2 text-muted-foreground">{d}</p></div>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-muted-foreground transition group-hover:rotate-45 group-hover:text-foreground" />
            </a>
            <div className="divider-gradient" />
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="section-glow-bl py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal><Eyebrow>Creative Process</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="font-display text-4xl font-bold md:text-6xl">From brief to final cut.</h2></Reveal>
        <div className="mt-16 grid gap-10 md:grid-cols-5">
          {PROCESS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="relative pt-6">
              <div className="divider-gradient absolute inset-x-0 top-0" /><p className="font-display text-4xl font-bold"><span className="text-gradient">0{i + 1}</span></p>
              <p className="mt-4 font-display text-lg font-semibold">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHY_ICONS = [Lightbulb, BookOpen, ScanEye, Sparkles, Wand2];
export function Why() {
  return (
    <section className="section-plain"><div className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <Reveal><Eyebrow>Why Work With Us</Eyebrow></Reveal>
      <Reveal delay={0.1}><h2 className="font-display text-4xl font-bold md:text-6xl">Built different.</h2></Reveal>
      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
        {WHY.map(([t, d], i) => {
          const Icon = WHY_ICONS[i] ?? Sparkles;
          return (
            <Reveal key={t} delay={i * 0.06} className="h-full bg-background p-8 transition hover:bg-card">
              <Icon className="h-6 w-6" strokeWidth={1.25} />
              <p className="mt-6 font-display text-lg font-semibold">{t}</p>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </Reveal>
          );
        })}
      </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="section-plain"><div className="divider-gradient" />
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.25em]">CRYPTIC AI STUDIO</p>
          <p className="mt-3 text-sm text-muted-foreground">Turning Ideas into Visual Experiences.</p>
        </div>
        <div className="flex flex-col gap-2">
          {NAV.map((n) => <a key={n.href} href={n.href} className="text-sm text-muted-foreground hover:text-foreground">{n.label}</a>)}
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a href={`mailto:${CONTACT.email}`} className="text-sm text-muted-foreground hover:text-foreground">{CONTACT.email}</a>
          <div className="flex items-center gap-3">
            <a href={CONTACT.tiktokUrl} target="_blank" rel="noopener noreferrer" aria-label="Cryptic AI Studio on TikTok" className="social-icon flex h-10 w-10 items-center justify-center rounded-full border border-border">
              <TikTokIcon className="h-4 w-4" />
            </a>
            <a href={CONTACT.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Cryptic AI Studio on Instagram" className="social-icon flex h-10 w-10 items-center justify-center rounded-full border border-border">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="divider-gradient" /><p className="py-6 text-center text-xs text-muted-foreground">© 2026 Cryptic AI Studio. All rights reserved.</p>
    </footer>
  );
}
