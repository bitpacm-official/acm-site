import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { site, nav } from "../data/content";

const Sun = ({ c }: { c: string }) => (
  <svg viewBox="0 0 24 24" className={`relative z-10 h-4 w-4 ${c}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
);
const Moon = ({ c }: { c: string }) => (
  <svg viewBox="0 0 24 24" className={`relative z-10 h-4 w-4 ${c}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
);

export default function Navbar() {
  const [solid, setSolid] = useState(false), [dark, setDark] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(scrollY > 40); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);
  return (
    <header className={`fixed left-1/2 top-4 z-50 flex -translate-x-1/2 items-center gap-4 rounded-full border border-line px-4 backdrop-blur-xl transition-all duration-500 ${solid ? "w-[min(94vw,62rem)] bg-card py-1.5 shadow-lg" : "w-[min(96vw,72rem)] bg-transparent py-3"}`}>
      <Link to="/" className="flex shrink-0 items-center" aria-label="Home">
        <img src={site.logos.chapter} alt="BIT Patna ACM Student Chapter" className="h-10" />
      </Link>
      <nav className={`${open ? "flex" : "hidden"} absolute left-0 top-full mt-2 w-full flex-col rounded-2xl border border-line bg-bg p-3 lg:static lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:border-0 lg:bg-transparent lg:p-0`}>
        {nav.map((n) => <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-full px-3 py-1.5 text-sm ${isActive ? "bg-brand text-white" : "hover:text-brand"}`}>{n.label}</NavLink>)}
      </nav>
      <div className="ml-auto flex items-center gap-3 text-sm">
        <button role="switch" aria-checked={dark} aria-label="Toggle dark mode" onClick={() => setDark(!dark)} className="relative flex h-8 w-[3.75rem] shrink-0 items-center justify-between rounded-full border border-line bg-card px-2">
          <span className={`absolute left-1 top-1 h-6 w-6 rounded-full bg-brand transition-transform duration-300 ${dark ? "translate-x-[1.75rem]" : ""}`} />
          <Sun c={dark ? "opacity-60" : "text-white"} /><Moon c={dark ? "text-white" : "opacity-60"} />
        </button>
        <Link to="/contact" className="rounded-full bg-brand px-4 py-1.5 font-semibold text-white">Join</Link>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>Menu</button>
        <img src={site.logos.bit} alt="BIT Mesra" className="h-10 shrink-0" />
      </div>
    </header>
  );
}
