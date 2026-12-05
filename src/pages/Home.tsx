import { Link } from "react-router-dom";
import EventTile from "../components/EventTile";
import Gallery from "../components/Gallery";
import { site, quote, events } from "../data/content";

export default function Home() {
  const half = Array.from({ length: 3 }, () => events).flat();
  const all = [...half, ...half];
  return (
    <>
      <section className="flex min-h-screen items-center justify-center px-6 pb-16 pt-32 text-center" style={{ background: "var(--hero)" }}>
        <div className="mx-auto max-w-5xl">
          <img src={site.logos.chapter} alt="BIT Patna ACM Student Chapter" className="mx-auto mb-6 h-24 md:h-28" />
          <h1 className="font-display text-5xl font-black leading-[0.95] sm:text-7xl lg:text-8xl">{site.name}</h1>
          <p className="mx-auto mt-6 max-w-xl text-lg opacity-90">{site.tagline}</p>
          <Link to="/contact" className="mt-8 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-white shadow-lg">Join the chapter</Link>
        </div>
      </section>
      <section className="py-16"><h2 className="mb-6 px-6 font-display text-5xl">Our Events</h2>
        <div className="overflow-hidden"><div className="track flex gap-5 px-3">{all.map((e, i) => <EventTile key={i} e={e} />)}</div></div></section>
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-[22rem_1fr]">
          <div className="reveal relative mx-auto w-full max-w-sm pb-5 pr-5">
            <div aria-hidden className="absolute bottom-0 left-5 right-0 top-5 rounded-2xl border-2 border-dotted border-brand" />
            <img src={quote.image} alt={quote.author} className="relative aspect-[4/5] w-full rounded-2xl border border-line object-cover object-top shadow-xl" />
          </div>
          <blockquote className="reveal">
            <span aria-hidden className="font-display text-8xl leading-none text-brand">“</span>
            <p className="-mt-6 font-display text-4xl leading-tight md:text-5xl">{quote.text}</p>
            <footer className="mt-6 flex items-center gap-3 text-brand"><span className="h-px w-12 bg-brand" />{quote.author}</footer>
          </blockquote>
        </div>
      </section>
      <Gallery />
    </>
  );
}
