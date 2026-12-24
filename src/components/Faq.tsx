import { ChevronDown } from "lucide-react";
import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";

const COPY = {
  en: {
    index: "07",
    eyebrow: "FAQ",
    heading: "Common questions.",
    headingMuted: "Straight answers.",
    items: [
      { q: "Is Kami free?", a: "Yes, with every feature. Kami is open source under the MIT licence, and there is no subscription." },
      { q: "Do I need Ollama?", a: "Only for the AI features. Pages, tasks, whiteboards, collections and the ordinary search work without it. How fast the AI answers depends on your Mac and on the model you choose." },
      { q: "Is my Obsidian vault safe?", a: "Kami changes only the parts of a note you edit and puts deleted notes in the Trash. If you rename or move a note, it also updates the links to it in your other notes. Page styles, whiteboards, collections and earlier versions are kept in ~/Library/Application Support/Kami/Vaults, so include that folder in your backup. One limit: toggles become bullets when a note is opened again, because Markdown has no toggles. This is an early version, so keep a backup." },
      { q: "How does Google Calendar work?", a: "You create a free Google sign-in client of your own; Kami lists the steps. It takes a few minutes and means no one else's server is involved. Calendars already in macOS Calendar need only your permission." },
      { q: "Does Kami sync between Macs?", a: "Not by itself. Put the folder in iCloud Drive or a similar service, and Kami picks up changes made elsewhere. With an Obsidian vault this covers the notes, but not whiteboards and collections." },
      { q: "Why does macOS block Kami the first time?", a: "Apple only checks apps from developers in its paid programme, and Kami is not part of it. Open System Settings → Privacy & Security and choose Open Anyway. The source code and the build are public on GitHub." },
    ],
  },
  de: {
    index: "07",
    eyebrow: "FAQ",
    heading: "Häufige Fragen.",
    headingMuted: "Klare Antworten.",
    items: [
      { q: "Ist Kami kostenlos?", a: "Ja, mit allen Funktionen. Kami ist Open Source unter der MIT-Lizenz, ein Abo gibt es nicht." },
      { q: "Brauche ich Ollama?", a: "Nur für die KI-Funktionen. Seiten, Aufgaben, Whiteboards, Sammlungen und die normale Suche funktionieren ohne. Wie schnell die KI antwortet, hängt von deinem Mac und dem gewählten Modell ab." },
      { q: "Ist mein Obsidian-Vault sicher?", a: "Kami ändert nur die Teile einer Notiz, die du bearbeitest, und legt gelöschte Notizen in den Papierkorb. Wenn du eine Notiz umbenennst oder verschiebst, passt es auch die Links darauf in deinen anderen Notizen an. Seitenstile, Whiteboards, Sammlungen und frühere Versionen liegen in ~/Library/Application Support/Kami/Vaults; sichere diesen Ordner mit. Eine Einschränkung: Aufklappbare Abschnitte werden beim nächsten Öffnen zu Aufzählungen, weil Markdown sie nicht kennt. Das ist eine frühe Version, also sichere deine Notizen zusätzlich." },
      { q: "Wie funktioniert Google Kalender?", a: "Du legst einen eigenen, kostenlosen Google-Anmeldeclient an; Kami zeigt die Schritte. Das dauert ein paar Minuten, dafür ist kein fremder Server beteiligt. Kalender aus der macOS-App brauchen nur deine Erlaubnis." },
      { q: "Synchronisiert Kami zwischen Macs?", a: "Nicht selbst. Lege den Ordner in iCloud Drive oder einen ähnlichen Dienst, dann übernimmt Kami Änderungen von anderswo. Bei einem Obsidian-Vault gilt das für die Notizen, aber nicht für Whiteboards und Sammlungen." },
      { q: "Warum blockiert macOS den ersten Start?", a: "Apple prüft nur Apps aus seinem kostenpflichtigen Entwicklerprogramm, und Kami gehört nicht dazu. Öffne Systemeinstellungen → Datenschutz & Sicherheit und wähle «Dennoch öffnen». Quellcode und Build sind auf GitHub öffentlich." },
    ],
  },
};

export function Faq() {
  const c = useCopy(COPY);

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHead c={c} />

        <div className="faq-list">
          {c.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="faq-summary">
                <span>{item.q}</span>
                <ChevronDown size={16} strokeWidth={1.6} className="faq-chevron" aria-hidden="true" />
              </summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
