import type { ReactNode } from "react";
const symbols: Record<string, string[]> = {
  fullstack: ["</>", "{ }", "API", "SQL"], app: ["UI", "APK", "iOS", "tap"], ai: ["f(x)", "∇", "Σ", "0 1"], research: ["π", "∫", "DOI", "H₀"],
};
const pos = [["6%", "12%"], ["52%", "6%"], ["40%", "80%"], ["90%", "62%"]];
function art(id: string): ReactNode {
  if (id === "fullstack") return (<>
    <rect x="30" y="50" width="250" height="170" rx="12" /><path d="M30 85h250M100 130l-30 25 30 25M210 130l30 25-30 25M170 120l-20 70" />
    <circle cx="52" cy="68" r="5" /><circle cx="72" cy="68" r="5" /><circle cx="92" cy="68" r="5" />
    {[240, 290, 340].map((y) => <g key={y}><rect x="220" y={y} width="150" height="40" rx="8" /><circle cx="240" cy={y + 20} r="5" /></g>)}
    <path d="M150 220v60h70" /></>);
  if (id === "app") return (<>
    <rect x="110" y="20" width="180" height="360" rx="30" /><path d="M175 42h50" />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={140 + c * 45} y={90 + r * 45} width="32" height="32" rx="8" />))}
    <rect x="140" y="250" width="120" height="40" rx="12" /><path d="M170 340h60" /></>);
  if (id === "ai") {
    const L = [3, 4, 4, 2], xs = [50, 150, 250, 350];
    const P = L.map((n, i) => Array.from({ length: n }, (_, j) => [xs[i], 200 + (j - (n - 1) / 2) * 70]));
    return (<>
      {P.slice(0, -1).flatMap((a, i) => a.flatMap((p, j) => P[i + 1].map((q, k) => <line key={`${i}${j}${k}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} strokeWidth="1" />)))}
      {P.flat().map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="10" fill="currentColor" fillOpacity=".35" />)}</>);
  }
  return (<>
    <rect x="60" y="30" width="200" height="270" rx="10" /><path d="M90 70h140M90 100h140M90 130h100" />
    <text x="95" y="215" fontSize="70" fill="currentColor" stroke="none">Σ</text>
    {[0, 1, 2, 3].map((i) => <rect key={i} x={230 + i * 30} y={330 - [60, 110, 80, 150][i]} width="20" height={[60, 110, 80, 150][i]} />)}
    <path d="M220 340h130" /></>);
}
export default function DomainArt({ id }: { id: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 text-brand">
      {(symbols[id] ?? []).map((s, i) => <span key={s} className="float absolute font-display text-6xl opacity-20 md:text-8xl" style={{ left: pos[i][0], top: pos[i][1], animationDelay: `${i * 1.5}s` }}>{s}</span>)}
      <div className="absolute right-[-4rem] top-1/2 h-[75vh] -translate-y-1/2 opacity-25 md:right-[3%]">
        <svg viewBox="0 0 400 400" fill="none" stroke="currentColor" strokeWidth={2} className="float h-full w-auto">{art(id)}</svg>
      </div>
    </div>
  );
}
