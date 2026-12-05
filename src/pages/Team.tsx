import PageShell from "../components/PageShell";
import Avatar from "../components/Avatar";
import { mentor, core, members } from "../data/content";

const Team = () => (
  <PageShell title="Team">
    <div className="reveal flex flex-col items-center gap-6 rounded-2xl border border-line bg-card p-8 md:flex-row">
      <Avatar big src={mentor.photo} name={mentor.name} /><div><p className="text-brand">{mentor.role}</p><h2 className="font-display text-5xl">{mentor.name}</h2><p className="mt-2 text-lg">{mentor.designation}</p></div></div>
    <div className="grid grid-cols-2 gap-8 md:grid-cols-3">{core.map((p) => <div key={p.name} className="reveal flex flex-col items-center text-center"><Avatar src={p.photo} name={p.name} /><h3 className="mt-3 font-display text-2xl">{p.name}</h3><p className="text-sm text-brand">{p.role}</p></div>)}</div>
    <div className="reveal"><h2 className="font-display text-4xl">Members</h2><p className="mt-2 columns-2 md:columns-4">{members.map((m) => <span key={m} className="block">{m}</span>)}</p></div>
  </PageShell>
);

export default Team;