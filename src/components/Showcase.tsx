import { useRef, useState, type KeyboardEvent } from "react";
import { useCopy } from "../i18n";
import { Shot } from "./Shot";

const COPY = {
  en: {
    label: "Pictures of Kami",
    tabs: [
      { id: "page", name: "Pages", alt: "A Kami page with a cover, dated tasks and a budget table" },
      { id: "board", name: "Whiteboards", alt: "A Kami whiteboard with notes and shapes joined by arrows" },
      { id: "collection", name: "Collections", alt: "A Kami collection shown as a board with three columns" },
      { id: "calendar", name: "Calendar", alt: "The Kami calendar with the tasks of the chosen day" },
      { id: "library", name: "Library", alt: "The Kami library with page cards in different styles" },
    ],
  },
  de: {
    label: "Bilder von Kami",
    tabs: [
      { id: "page", name: "Seiten", alt: "Eine Kami-Seite mit Titelbild, datierten Aufgaben und einer Budgettabelle" },
      { id: "board", name: "Whiteboards", alt: "Ein Kami-Whiteboard mit Notizen und Formen, verbunden durch Pfeile" },
      { id: "collection", name: "Sammlungen", alt: "Eine Kami-Sammlung als Board mit drei Spalten" },
      { id: "calendar", name: "Kalender", alt: "Der Kami-Kalender mit den Aufgaben des gewählten Tages" },
      { id: "library", name: "Bibliothek", alt: "Die Kami-Bibliothek mit Seitenkarten in verschiedenen Stilen" },
    ],
  },
};

export function Showcase() {
  const c = useCopy(COPY);
  const [on, setOn] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (on + step + c.tabs.length) % c.tabs.length;
    setOn(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="showcase">
      <div className="showcase-tabs" role="tablist" aria-label={c.label} onKeyDown={onKey}>
        {c.tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === on}
            aria-controls={`panel-${t.id}`}
            tabIndex={i === on ? 0 : -1}
            onClick={() => setOn(i)}
          >
            {t.name}
          </button>
        ))}
      </div>
      {c.tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== on} className="showcase-panel">
          <Shot name={t.id} alt={t.alt} />
        </div>
      ))}
    </div>
  );
}
