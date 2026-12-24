import { ArrowUpRight, Coffee } from "lucide-react";
import { SUPPORT_URL } from "../config";
import { useCopy } from "../i18n";

const COPY = {
  en: {
    eyebrow: "Independent",
    title: "Made by one developer.",
    body: "Kami is free. If it becomes part of your day, a coffee helps to keep it going.",
    cta: "Buy me a coffee",
  },
  de: {
    eyebrow: "Unabhängig",
    title: "Von einem einzelnen Entwickler.",
    body: "Kami ist kostenlos. Wenn es dir im Alltag hilft, unterstützt ein Kaffee die Weiterentwicklung.",
    cta: "Kaffee spendieren",
  },
};

export function Support() {
  const c = useCopy(COPY);

  return (
    <section className="section support-section">
      <div className="container">
        <div className="support-box">
          <div>
            <div className="eyebrow">{c.eyebrow}</div>
            <h2 className="support-title">{c.title}</h2>
            <p className="cell-body">{c.body}</p>
          </div>
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary support-cta"
          >
            <Coffee size={15} strokeWidth={1.7} aria-hidden="true" />
            <span>{c.cta}</span>
            <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
