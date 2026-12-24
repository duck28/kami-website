import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";

const COPY = {
  en: {
    index: "03",
    eyebrow: "Shortcuts",
    heading: "Hands on the keyboard.",
    headingMuted: "Thoughts on the page.",
    goTitle: "Create and find",
    writeTitle: "Write",
    go: [
      { label: "New page", keys: ["⌘", "N"] },
      { label: "Today's note", keys: ["⌘", "T"] },
      { label: "New whiteboard", keys: ["⌥", "⌘", "N"] },
      { label: "Search everything", keys: ["⌘", "K"] },
      { label: "Open the assistant", keys: ["⇧", "⌘", "A"] },
      { label: "Focus mode", keys: ["⇧", "⌘", "F"] },
    ],
    write: [
      { label: "Insert a block", keys: ["/"] },
      { label: "Link a page", keys: ["[["] },
      { label: "Ask AI about the text", keys: ["⌘", "J"] },
      { label: "Bold, italic, code", keys: ["⌘", "B I E"] },
      { label: "Highlight", keys: ["⇧", "⌘", "H"] },
      { label: "Undo", keys: ["⌘", "Z"] },
    ],
  },
  de: {
    index: "03",
    eyebrow: "Kurzbefehle",
    heading: "Hände auf der Tastatur.",
    headingMuted: "Gedanken auf der Seite.",
    goTitle: "Anlegen und finden",
    writeTitle: "Schreiben",
    go: [
      { label: "Neue Seite", keys: ["⌘", "N"] },
      { label: "Notiz von heute", keys: ["⌘", "T"] },
      { label: "Neues Whiteboard", keys: ["⌥", "⌘", "N"] },
      { label: "Alles durchsuchen", keys: ["⌘", "K"] },
      { label: "Assistent öffnen", keys: ["⇧", "⌘", "A"] },
      { label: "Fokusmodus", keys: ["⇧", "⌘", "F"] },
    ],
    write: [
      { label: "Block einfügen", keys: ["/"] },
      { label: "Seite verlinken", keys: ["[["] },
      { label: "KI zum Text fragen", keys: ["⌘", "J"] },
      { label: "Fett, kursiv, Code", keys: ["⌘", "B I E"] },
      { label: "Markieren", keys: ["⇧", "⌘", "H"] },
      { label: "Rückgängig", keys: ["⌘", "Z"] },
    ],
  },
};

export function Shortcuts() {
  const c = useCopy(COPY);

  return (
    <section id="shortcuts" className="section">
      <div className="container">
        <SectionHead c={c} />

        <div className="hairline-grid cols-2">
          <div className="grouped-card">
            <div className="grouped-card-head">
              <span className="index-num">01</span>
              <span className="eyebrow">{c.goTitle}</span>
            </div>
            <ul className="grouped-list">
              {c.go.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="keycaps">
                    {row.keys.map((k) => (
                      <kbd key={k} className="kbd">
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grouped-card">
            <div className="grouped-card-head">
              <span className="index-num">02</span>
              <span className="eyebrow">{c.writeTitle}</span>
            </div>
            <ul className="grouped-list">
              {c.write.map((row) => (
                <li key={row.label}>
                  <span>{row.label}</span>
                  <span className="keycaps">
                    {row.keys.map((k) => (
                      <kbd key={k} className="kbd">
                        {k}
                      </kbd>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
