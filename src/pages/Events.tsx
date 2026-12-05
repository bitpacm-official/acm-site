import PageShell from "../components/PageShell";
import { events } from "../data/content";

const Events = () => (
  <PageShell title="Events">{events.map((e) => {
    const single = e.posters.length === 1;
    return (
      <article key={e.name} className="reveal rounded-3xl border border-line bg-card p-6 md:p-8">
        <h2 className="font-display text-4xl md:text-6xl">{e.name}</h2>
        <p className="mt-1 text-brand">{[e.dates, e.time, e.venue].filter(Boolean).join("  |  ")}</p>
        <div className={single ? "mt-6 grid gap-8 lg:grid-cols-[22rem_1fr]" : "mt-6 space-y-8"}>
          <div className={single ? "" : "grid gap-4 sm:grid-cols-3"}>
            {e.posters.map((src) => <img key={src} src={src} alt={`${e.name} poster`} loading="lazy" className="w-full rounded-xl border border-line" />)}
          </div>
          <div className="space-y-4">
            <p className="text-lg">{e.description}</p>
            <div className="flex flex-wrap gap-2">{e.topics.map((t) => <span key={t} className="rounded-full border border-brand px-3 py-1 text-sm">{t}</span>)}</div>
            {e.speakers.length > 0 && <div><h3 className="font-display text-2xl">Speakers</h3><ul className="mt-1 list-disc pl-5 text-sm">{e.speakers.map((s) => <li key={s}>{s}</li>)}</ul></div>}
            {e.panelists && <div><h3 className="font-display text-2xl">Panelists</h3><ul className="mt-1 list-disc pl-5 text-sm">{e.panelists.map((s) => <li key={s}>{s}</li>)}</ul></div>}
            {e.sessions && <div><h3 className="font-display text-2xl">Sessions</h3><ul className="mt-2 space-y-3">{e.sessions.map((s) => <li key={s.date} className="rounded-xl border border-line p-3 text-sm"><span className="text-brand">{s.date}</span><br /><b>{s.title}</b><br />{s.speaker}</li>)}</ul></div>}
          </div>
        </div>
        {e.photos.length > 0 && <div className="mt-8"><h3 className="font-display text-2xl">Event photos</h3><div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">{e.photos.map((p) => <img key={p} src={p} alt={`${e.name} photo`} loading="lazy" className="aspect-square w-full rounded-xl object-cover" />)}</div></div>}
      </article>
    );
  })}</PageShell>
);

export default Events;