import { EventItem } from "../data/content";
export default function EventTile({ e }: { e: EventItem }) {
  return (
    <article className="group flex h-[26rem] w-[19rem] shrink-0 overflow-hidden rounded-2xl border border-line bg-card transition-[width] duration-500 hover:w-[37rem]">
      <img src={e.posters[0]} alt={`${e.name} poster`} className="h-full w-[19rem] shrink-0 object-cover object-top" />
      <div className="flex w-[18rem] shrink-0 flex-col justify-center p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
        <h3 className="font-display text-2xl leading-tight">{e.name}</h3><p className="mt-1 text-sm text-brand">{e.dates}</p>
        <p className="mt-3 text-sm">{e.brief}</p><p className="mt-2 text-xs opacity-70">{e.venue}</p>
      </div>
    </article>
  );
}
