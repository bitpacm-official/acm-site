import { Link } from "react-router-dom";
import { site, nav } from "../data/content";
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-card px-6 py-12 backdrop-blur">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div><div className="flex items-center gap-3"><img src={site.logos.acm} alt="ACM" className="h-12" /><img src={site.logos.chapter} alt="BIT Patna ACM Student Chapter" className="h-12" /></div>
          <p className="mt-3 font-display text-2xl">{site.name}</p><p className="text-sm opacity-70">{site.address}</p></div>
        <div className="grid gap-1 text-sm">{nav.map((n) => <Link key={n.to} to={n.to} className="hover:text-brand">{n.label}</Link>)}</div>
        <div className="grid gap-1 text-sm">
          <a href={`mailto:${site.email}`} className="hover:text-brand">{site.email}</a>
          <a href={site.linkedin} className="hover:text-brand">LinkedIn @bitpatna-acm</a>
          <a href={site.instagram} className="hover:text-brand">Instagram @bitp.acm</a>
          {site.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="hover:text-brand">{p}</a>)}
          <a href="https://www.acm.org" className="hover:text-brand">acm.org</a></div>
      </div>
      <p className="mt-8 text-center text-xs opacity-60">© {site.year} {site.name}</p>
    </footer>
  );
}
