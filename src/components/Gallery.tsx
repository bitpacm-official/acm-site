import { useEffect, useRef, useState } from "react";
import type { TouchEvent as RT } from "react";
import { gallery, GalleryItem } from "../data/content";

const SIZE: Record<NonNullable<GalleryItem["size"]>, string> = {
  wide: "w-[320px] sm:w-[420px] aspect-[4/3]", tall: "w-[220px] sm:w-[260px] aspect-[3/4]", square: "w-[260px] sm:w-[300px] aspect-square",
};

function Tile({ item, onOpen }: { item: GalleryItem; onOpen: () => void }) {
  const [bad, setBad] = useState(false);
  return (
    <button onClick={onOpen} className={`relative shrink-0 overflow-hidden rounded-xl border border-line text-left transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl ${SIZE[item.size ?? "square"]}`}>
      {bad ? (
        <div className="absolute inset-0 grid place-items-center bg-card text-xs opacity-70">add a photo here</div>
      ) : (
        <>
          <img src={item.image} alt={item.caption} loading="lazy" onError={() => setBad(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
          <p className="absolute bottom-0 left-0 max-w-[220px] p-4 text-sm leading-snug text-white">{item.caption}</p>
        </>
      )}
    </button>
  );
}

function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (d: number) => void }) {
  const item = gallery[index], startX = useRef<number | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); if (e.key === "ArrowLeft") onNav(-1); if (e.key === "ArrowRight") onNav(1); };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [onClose, onNav]);
  const end = (e: RT) => { if (startX.current === null) return; const d = e.changedTouches[0].clientX - startX.current; if (Math.abs(d) > 50) onNav(d > 0 ? -1 : 1); startX.current = null; };
  const btn = "absolute p-4 text-3xl text-white/80 hover:text-white";
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4" onClick={onClose} onTouchStart={(e) => (startX.current = e.touches[0].clientX)} onTouchEnd={end}>
      <button aria-label="Close" onClick={onClose} className={`${btn} right-3 top-3`}>×</button>
      <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); onNav(-1); }} className={`${btn} left-2 top-1/2 -translate-y-1/2`}>‹</button>
      <button aria-label="Next" onClick={(e) => { e.stopPropagation(); onNav(1); }} className={`${btn} right-2 top-1/2 -translate-y-1/2`}>›</button>
      <div className="w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
        <img src={item.image} alt={item.caption} className="max-h-[75vh] w-full rounded-xl object-contain" />
        <p className="mt-3 text-sm text-white">{item.caption}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const reps = Math.max(1, Math.ceil(8 / Math.max(gallery.length, 1)));
  const half = Array.from({ length: reps }, () => gallery).flat();
  useEffect(() => {
    const el = rail.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let px = 0, paused = false, last = performance.now(), raf = 0;
    const tick = (t: number) => {
      const dt = (t - last) / 1000; last = t;
      if (!paused) { px -= 90 * dt; const w = el.scrollWidth / 2; if (-px >= w) px += w; el.style.transform = `translate3d(${px}px,0,0)`; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const stop = () => (paused = true), go = () => (paused = false);
    el.addEventListener("mouseenter", stop); el.addEventListener("mouseleave", go);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("mouseenter", stop); el.removeEventListener("mouseleave", go); };
  }, []);
  if (!gallery.length) return null;
  const nav = (d: number) => open !== null && setOpen((open + d + gallery.length) % gallery.length);
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="font-display text-5xl">Gallery</h2>
      <p className="mb-6 mt-2 text-sm opacity-80">Moments from our events. Hover to pause, click to enlarge.</p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-bg to-transparent" />
        <div ref={rail} className="flex w-max select-none gap-6 will-change-transform">
          {[...half, ...half].map((item, i) => <Tile key={i} item={item} onOpen={() => setOpen(i % gallery.length)} />)}
        </div>
      </div>
      {open !== null && <Lightbox index={open} onClose={() => setOpen(null)} onNav={nav} />}
    </section>
  );
}
