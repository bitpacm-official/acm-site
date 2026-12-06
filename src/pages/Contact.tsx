import { FormEvent, useState } from "react";
import PageShell from "../components/PageShell";
import { site } from "../data/content";

export default function Contact() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = e.currentTarget; setState("sending");
    try {
      const r = await fetch(`${import.meta.env.VITE_API_URL ?? ""}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(f))) });
      if (!r.ok) throw new Error();
      f.reset(); setState("ok");
    } catch { setState("err"); }
  };
  return (
    <PageShell title="Contact"><div className="grid gap-10 md:grid-cols-2">
      <form onSubmit={send} className="space-y-3">
        <input name="name" required placeholder="Name" className="field" /><input name="email" type="email" required placeholder="Email" className="field" />
        <textarea name="message" required minLength={5} rows={5} placeholder="Message" className="field" />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button disabled={state === "sending"} className="rounded-full bg-brand px-8 py-2 font-semibold text-white disabled:opacity-60">{state === "sending" ? "Sending..." : "Send message"}</button>
        <p role="status" className="text-sm">{state === "ok" && "Message sent. We will reply soon."}{state === "err" && `Could not send. Please email ${site.email} directly.`}</p>
      </form>
      <div className="space-y-2"><div className="mb-4 flex items-center gap-4"><img src={site.logos.acm} alt="ACM" className="h-20" /><img src={site.logos.chapter} alt="BIT Patna ACM Student Chapter" className="h-20" /></div>
        <p>{site.address}</p><p><a className="text-brand" href={`mailto:${site.email}`}>{site.email}</a></p>{site.phones.map((p) => <p key={p}>{p}</p>)}<a className="text-brand" href={site.instagram}>@bitp.acm on Instagram</a><br></br><a className="text-brand" href={site.linkedin}>bitpatna-acm on LinkedIn</a></div>
    </div></PageShell>
  );
}
