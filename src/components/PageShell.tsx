import { ReactNode } from "react";
const PageShell = ({ title, children }: { title: string; children: ReactNode }) => (
  <main className="mx-auto max-w-6xl px-6 pt-32"><h1 className="font-display text-6xl font-black md:text-8xl">{title}</h1><div className="mt-10 space-y-10">{children}</div></main>
);
export default PageShell;
