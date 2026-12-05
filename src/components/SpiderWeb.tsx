import { useEffect, useRef } from "react";
export default function SpiderWeb() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, x = c.getContext("2d")!;
    const mouse = { x: -999, y: -999 };
    let w = 0, h = 0, raf = 0;
    const N = innerWidth < 700 ? 45 : 90, R = 160;
    const pts = Array.from({ length: N }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 }));
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; };
    const move = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    size(); addEventListener("resize", size); addEventListener("mousemove", move);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = () => {
      const rgb = document.documentElement.classList.contains("dark") ? "70,185,255" : "0,110,175";
      x.clearRect(0, 0, w, h); x.lineWidth = 1.2;
      pts.forEach((p, i) => {
        if (!still) { p.x += p.vx; p.y += p.vy; }
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (let j = i + 1; j < N; j++) {
          const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y);
          if (d < R) { x.strokeStyle = `rgba(${rgb},${(1 - d / R) * .65})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(pts[j].x, pts[j].y); x.stroke(); }
        }
        const m = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (m < 220) { x.strokeStyle = `rgba(${rgb},${(1 - m / 220)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(mouse.x, mouse.y); x.stroke(); }
        x.fillStyle = `rgba(${rgb},.9)`; x.beginPath(); x.arc(p.x, p.y, 2, 0, 6.3); x.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); removeEventListener("mousemove", move); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10" aria-hidden />;
}
