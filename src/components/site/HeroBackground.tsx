import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { HERO_VIDEOS } from "@/lib/site-content";

const HOLD_MS = 6000; // time before the fade starts
const FADE_MS = 1000;

function shuffle<T>(a: T[]) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j] as T, b[i] as T];
  }
  return b;
}

export function HeroBackground() {
  const [clips, setClips] = useState(HERO_VIDEOS);
  const [rotate, setRotate] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [cur, setCur] = useState(0);
  const [fading, setFading] = useState(false);
  const refs = useRef<Record<number, HTMLVideoElement | null>>({});

  // Decided after mount: the server can't know the screen size, motion setting or random order.
  useEffect(() => {
    setClips(shuffle(HERO_VIDEOS));
    const small = window.matchMedia("(max-width: 767px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setRotate(!small && !reduced && HERO_VIDEOS.length > 1);
  }, []);

  const n = clips.length;
  const next = (cur + 1) % n;
  const active = rotate && playing;

  useEffect(() => {
    if (!active) return;
    if (!fading) {
      const t = setTimeout(() => {
        refs.current[next]?.play().catch(() => {});
        setFading(true);
      }, HOLD_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setCur(next);
      setFading(false);
    }, FADE_MS);
    return () => clearTimeout(t);
  }, [active, fading, next]);

  // Only the current clip and the next one exist in the page.
  const shown = rotate ? [cur, next] : [cur];

  return (
    <>
      {shown.map((i) => {
        const clip = clips[i];
        if (!clip) return null;
        const isCur = i === cur;
        const visible = isCur || fading;
        return (
          <video
            key={`${i}-${clip.src}`}
            ref={(el) => { refs.current[i] = el; }}
            src={clip.src}
            muted
            playsInline
            loop={!rotate}
            autoPlay={isCur}
            preload="auto"
            className="absolute inset-0 h-full w-full object-cover transition-opacity ease-in-out"
            style={{ opacity: visible ? 1 : 0, transitionDuration: `${FADE_MS}ms` }}
          />
        );
      })}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto flex max-w-7xl items-end justify-between px-6 pb-8 md:px-10">
        <span
          key={cur}
          className="text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground animate-in fade-in duration-1000"
          style={{ opacity: fading ? 0 : 1, transition: `opacity ${FADE_MS}ms` }}
        >
          <span className="text-gradient">{clips[cur]?.label}</span>
        </span>
        {rotate && (
          <div className="pointer-events-auto flex items-center gap-3">
            <div className="flex gap-1.5" aria-hidden>
              {clips.map((c, i) => (
                <span key={i} className={`h-0.5 w-5 rounded-full transition-colors duration-700 ${i === cur ? "bg-linear-to-r from-[#A78BFA] to-[#22D3EE]" : "bg-foreground/25"}`} />
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setPlaying((p) => !p);
                setFading(false);
              }}
              aria-label={playing ? "Pause background videos" : "Play background videos"}
              className="text-muted-foreground transition hover:text-foreground"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
