import PageShell from "../components/PageShell";
import { about } from "../data/content";

const About = () => (
  <PageShell title="About">
    <p className="reveal max-w-3xl text-lg">{about.whatIsAcm}</p><p className="reveal max-w-3xl text-lg">{about.chapter}</p>
    <div className="grid gap-4 md:grid-cols-4">{about.objectives.map((o) => <div key={o.title} className="reveal rounded-2xl border border-line bg-card p-5"><h3 className="font-display text-2xl">{o.title}</h3><p className="mt-2 text-sm">{o.body}</p></div>)}</div>
    <div className="grid gap-8 md:grid-cols-2">
      <div className="reveal"><h2 className="font-display text-4xl">Member benefits</h2><ul className="mt-3 list-disc space-y-1 pl-5">{about.benefits.map((b) => <li key={b}>{b}</li>)}</ul></div>
      <div className="reveal"><h2 className="font-display text-4xl">How to join</h2><ol className="mt-3 list-decimal space-y-1 pl-5">{about.membership.map((b) => <li key={b}>{b}</li>)}</ol></div>
    </div>
  </PageShell>
);

export default About;
