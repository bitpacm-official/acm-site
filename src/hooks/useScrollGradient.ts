import { useEffect } from "react";
export function useScrollGradient() {
  useEffect(() => {
    const f = () => {
      const max = document.body.scrollHeight - innerHeight || 1;
      document.documentElement.style.setProperty("--p", String(Math.round((scrollY / max) * 35)));
    };
    f(); addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
}
