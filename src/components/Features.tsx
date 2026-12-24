import { CalendarDays, FileText, FolderOpen, Palette, PenTool, Table2 } from "lucide-react";
import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";

const COPY = {
  en: {
    index: "01",
    eyebrow: "Features",
    heading: "Everything in one place.",
    headingMuted: "None of it in the cloud.",
    items: [
      { Icon: FileText, title: "Pages made of blocks", body: "Text, tasks, toggles, tables, code, images and pages inside pages. Type / for the block menu and [[ to link a page." },
      { Icon: CalendarDays, title: "Tasks and calendar", body: "Dates, deadlines, reminders and repeats, a note for every day, and your events from Google Calendar or macOS Calendar." },
      { Icon: PenTool, title: "Whiteboards", body: "Notes, shapes, arrows that follow what they connect, drawing, images and cards of your pages." },
      { Icon: Table2, title: "Collections", body: "Lists with your own columns, shown as a table, board, gallery or list, sorted and filtered as you like." },
      { Icon: FolderOpen, title: "Obsidian vaults", body: "Open a vault as it is. Kami edits the Markdown files in place and rewrites only what you change." },
      { Icon: Palette, title: "Styles and export", body: "Eight page styles or your own. Export to PDF, Word, Markdown, an image or a web page with a password." },
    ],
  },
  de: {
    index: "01",
    eyebrow: "Funktionen",
    heading: "Alles an einem Ort.",
    headingMuted: "Nichts davon in der Cloud.",
    items: [
      { Icon: FileText, title: "Seiten aus Blöcken", body: "Text, Aufgaben, aufklappbare Abschnitte, Tabellen, Code, Bilder und Seiten in Seiten. / öffnet das Blockmenü, [[ verlinkt eine Seite." },
      { Icon: CalendarDays, title: "Aufgaben und Kalender", body: "Termine, Fristen, Erinnerungen und Wiederholungen, eine Notiz für jeden Tag und deine Termine aus Google Kalender oder dem macOS-Kalender." },
      { Icon: PenTool, title: "Whiteboards", body: "Notizzettel, Formen, Pfeile, die ihren Formen folgen, Zeichnungen, Bilder und Karten deiner Seiten." },
      { Icon: Table2, title: "Sammlungen", body: "Listen mit eigenen Spalten, als Tabelle, Board, Galerie oder Liste, sortiert und gefiltert, wie du willst." },
      { Icon: FolderOpen, title: "Obsidian-Vaults", body: "Öffne einen Vault, wie er ist. Kami bearbeitet die Markdown-Dateien direkt und schreibt nur neu, was du änderst." },
      { Icon: Palette, title: "Stile und Export", body: "Acht Seitenstile oder deine eigenen. Export als PDF, Word, Markdown, Bild oder Webseite mit Passwort." },
    ],
  },
};

export function Features() {
  const c = useCopy(COPY);

  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHead c={c} />

        <div className="hairline-grid cols-3">
          {c.items.map(({ Icon, title, body }, idx) => (
            <article key={title} className="hairline-cell">
              <div className="cell-top">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <Icon size={16} strokeWidth={1.6} className="cell-icon" aria-hidden="true" />
              </div>
              <h3 className="cell-title">{title}</h3>
              <p className="cell-body">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
