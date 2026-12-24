import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";
import { Shot } from "./Shot";

const COPY = {
  en: {
    index: "02",
    eyebrow: "Local AI",
    heading: "An assistant that reads your notes.",
    headingMuted: "On your own Mac.",
    lead: "Kami works with the models you have installed in Ollama, a free app that runs language models on your computer. Without it, everything else in Kami still works.",
    alt: "The Kami assistant lists the open tasks of a page, next to that page",
    points: [
      { label: "Write", detail: "Rewrite, shorten, translate, fix the grammar, summarise, or save prompts of your own." },
      { label: "Ask", detail: "The assistant looks through your pages to answer, and creates pages and tasks when you ask it to." },
      { label: "Find", detail: "Search by meaning finds the bread recipe when you type “how do I make a loaf”." },
      { label: "Fill in", detail: "Suggested titles and tags, text read from images, and collection columns filled for you." },
    ],
  },
  de: {
    index: "02",
    eyebrow: "Lokale KI",
    heading: "Ein Assistent, der deine Notizen kennt.",
    headingMuted: "Auf deinem eigenen Mac.",
    lead: "Kami nutzt die Modelle, die du in Ollama installiert hast, einer kostenlosen App, die Sprachmodelle auf deinem Computer ausführt. Ohne Ollama funktioniert alles andere in Kami trotzdem.",
    alt: "Der Kami-Assistent listet die offenen Aufgaben einer Seite auf, neben dieser Seite",
    points: [
      { label: "Schreiben", detail: "Umformulieren, kürzen, übersetzen, Grammatik korrigieren, zusammenfassen oder eigene Prompts speichern." },
      { label: "Fragen", detail: "Der Assistent durchsucht deine Seiten für die Antwort und legt auf Wunsch Seiten und Aufgaben an." },
      { label: "Finden", detail: "Die Suche nach Bedeutung findet das Brotrezept auch, wenn du «Wie backe ich einen Laib?» eingibst." },
      { label: "Ausfüllen", detail: "Vorschläge für Titel und Tags, Text aus Bildern und automatisch gefüllte Spalten in Sammlungen." },
    ],
  },
};

export function Ai() {
  const c = useCopy(COPY);
  return (
    <section id="ai" className="section">
      <div className="container">
        <SectionHead c={c} sub={c.lead} />
        <div className="ai-shot">
          <Shot name="assistant" alt={c.alt} />
        </div>
        <ol className="numbered-list ai-points">
          {c.points.map((p, i) => (
            <li key={p.label} className="numbered-row">
              <span className="index-num">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <div className="row-title">{p.label}</div>
                <p className="cell-body">{p.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
