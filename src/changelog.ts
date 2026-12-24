import type { Lang } from "./i18n";

export interface ChangelogRelease {
  version: string;
  date: string;
  summary: Record<Lang, string>;
  items: Record<Lang, string[]>;
}

export const RELEASES: ChangelogRelease[] = [
  {
    version: "0.1.0",
    date: "2026-12-24",
    summary: { en: "First public version", de: "Erste öffentliche Version" },
    items: {
      en: [
        "Pages made of blocks, nested pages, folders, tags, templates and version history.",
        "Tasks, daily notes, collections and whiteboards.",
        "Obsidian vaults opened in place, with only the changed parts of a note rewritten.",
        "Local AI through Ollama: rewriting, summaries, search by meaning and an assistant.",
        "Events from Google Calendar and macOS Calendar.",
        "An early version: keep a backup of notes that matter.",
      ],
      de: [
        "Seiten aus Blöcken, Unterseiten, Ordner, Tags, Vorlagen und Versionsverlauf.",
        "Aufgaben, Tagesnotizen, Sammlungen und Whiteboards.",
        "Obsidian-Vaults direkt öffnen; neu geschrieben werden nur die geänderten Teile einer Notiz.",
        "Lokale KI über Ollama: Umschreiben, Zusammenfassen, Suche nach Bedeutung und ein Assistent.",
        "Termine aus Google Kalender und dem macOS-Kalender.",
        "Eine frühe Version: Sichere wichtige Notizen zusätzlich.",
      ],
    },
  },
];
