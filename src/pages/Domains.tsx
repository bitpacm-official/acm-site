import { domains } from "../data/content";
import DomainArt from "../components/DomainArt";

const Domains = () => (
  <div className="snap-y snap-proximity">
    {domains.map((d, i) => (
      <section key={d.name} className="relative grid min-h-screen snap-start items-center justify-items-center overflow-hidden px-6" style={{ background: `linear-gradient(135deg, rgba(0,133,202,${0.08 + i * 0.07}), transparent)` }}>
        <DomainArt id={d.id} />
        <div className="reveal relative z-10 w-full max-w-5xl"><h2 className="font-display text-6xl font-black md:text-8xl">{d.name}</h2></div>
      </section>
    ))}
  </div>
);

export default Domains;