"use client";

import { useState, type FormEvent } from "react";
import { Md } from "@/components/site/markdown";
import content from "@/content/contact.json";
import { siteConfig as config } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";
import { SiteChrome } from "@/components/site/SiteChrome";
import { HeroTool, Section } from "@/components/Layout";

export default function ContactPage() {
  const ui = uiStringsFor(config.language);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    setBusy(true);
    setStatus(ui["contact.status.sending"]);
    try {
      const res = await fetch("/api/_site/contact", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}) as Record<string, unknown>);
      if (!res.ok) throw new Error(String(json?.error ?? res.status));
      form.reset();
      setStatus(ui["contact.status.sent"]);
    } catch {
      setStatus(ui["contact.status.failed"]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteChrome>
      <HeroTool id="contact" title={content.h1} className="ss-contact">
        <div className="contact-grid">
        <form className="contact-form" data-shipsite-contact onSubmit={submit} aria-busy={busy}>
          <label>
            <span>{ui["contact.subject"]}</span>
            <select name="subject" defaultValue={"wrong-price"}>
              {["wrong-price","missing-service","broken-page","data"].map((v, i) => (
                <option key={v} value={v}>{ui["contact.s" + (i + 1)]}</option>
              ))}
            </select>
          </label>
          <label>
            <span>{ui["contact.email"]}</span>
            <input type="email" name="email" required autoComplete="email" />
          </label>
          <label>
            <span>{ui["contact.message"]}</span>
            <textarea name="message" rows={7} required maxLength={5000} />
          </label>
          <button type="submit" className="ss-primary" aria-disabled={busy}>{busy ? ui["contact.sending"] : ui["contact.send"]}</button>
          <p data-shipsite-status role="status" aria-live="polite">{status}</p>
        </form>
        <div className="contact-aside"><Md text={content.heroText} /></div>
        </div>
      </HeroTool>
      {content.sections.map((s) => (
        <Section key={s.id} id={s.id} title={s.title} lead={s.body}>
          {s.items?.length ? <ul>{s.items.map((it, i) => <li key={i}><strong>{it.title}</strong> {it.body}</li>)}</ul> : null}
        </Section>
      ))}
    </SiteChrome>
  );
}
