import { ShieldCheck } from "lucide-react";
import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";
import { openCookieSettings } from "../lib/gtm";

const COPY = {
  en: {
    index: "04",
    eyebrow: "Privacy",
    heading: "Your files stay yours.",
    headingMuted: "Here is when Kami goes online.",
    lead: "Kami has no account, no server and no tracking. Pages are saved in a folder you pick during setup. Google Calendar and the update check go online only after you turn them on. Ollama normally runs on your own Mac.",
    trustNote: "Open source, MIT licence · Written in Swift",
    points: [
      { label: "Your folder", detail: "One file per page, with images and earlier versions next to it. In an Obsidian vault, notes stay Markdown files; whiteboards, collections and earlier versions are kept in Kami's folder in your Library." },
      { label: "Ollama", detail: "Kami looks for Ollama on your Mac, or at the address you set. If a model for search by meaning is installed, it reads all your pages to build an index; Settings can turn that off. Ollama's cloud models are marked and used only if you choose one. Ollama then sends the text to its own servers." },
      { label: "Google Calendar", detail: "Only if you sign in. Kami then talks to Google directly to show and change your events. The sign-in is kept in the macOS Keychain." },
      { label: "Updates", detail: "Off until you turn it on. Kami then asks GitHub up to twice a day which version is the newest, and sends nothing about you or your notes." },
    ],
  },
  de: {
    index: "04",
    eyebrow: "Datenschutz",
    heading: "Deine Dateien bleiben deine.",
    headingMuted: "Hier steht, wann Kami online geht.",
    lead: "Kami hat kein Konto, keinen Server und kein Tracking. Seiten liegen in einem Ordner, den du bei der Einrichtung wählst. Google Kalender und die Update-Prüfung gehen erst online, wenn du sie einschaltest. Ollama läuft normalerweise auf deinem eigenen Mac.",
    trustNote: "Open Source, MIT-Lizenz · In Swift geschrieben",
    points: [
      { label: "Dein Ordner", detail: "Eine Datei pro Seite, Bilder und frühere Versionen liegen daneben. In einem Obsidian-Vault bleiben Notizen Markdown-Dateien; Whiteboards, Sammlungen und frühere Versionen liegen in Kamis Ordner in deiner Library." },
      { label: "Ollama", detail: "Kami sucht Ollama auf deinem Mac oder unter der Adresse, die du einträgst. Ist ein Modell für die Suche nach Bedeutung installiert, liest es alle Seiten für einen Index; das lässt sich in den Einstellungen ausschalten. Cloud-Modelle von Ollama sind markiert und werden nur genutzt, wenn du eines wählst. Ollama sendet den Text dann an eigene Server." },
      { label: "Google Kalender", detail: "Nur wenn du dich anmeldest. Kami spricht dann direkt mit Google, um Termine zu zeigen und zu ändern. Die Anmeldung liegt im macOS-Schlüsselbund." },
      { label: "Updates", detail: "Aus, bis du es einschaltest. Kami fragt dann höchstens zweimal täglich bei GitHub nach der neusten Version und sendet nichts über dich oder deine Notizen." },
    ],
  },
};

const WEBSITE_ANALYTICS_COPY = {
  en: {
    text: "Website analytics (optional): This website uses Google Analytics 4 via Google Tag Manager (GTM-W796X2WD) only if you opt in via the cookie banner. The desktop app itself never tracks you.",
    settings: "Cookie Settings",
    policy: "Full Privacy Policy",
  },
  de: {
    text: "Website-Analyse (optional): Diese Website nutzt Google Analytics 4 über Google Tag Manager (GTM-W796X2WD) nur nach deiner Einwilligung im Cookie-Banner. Die Desktop-App selbst erfasst keine Daten.",
    settings: "Cookie-Einstellungen",
    policy: "Datenschutzerklärung",
  },
};

export function Privacy() {
  const c = useCopy(COPY);
  const wa = useCopy(WEBSITE_ANALYTICS_COPY);

  return (
    <section id="privacy" className="section">
      <div className="container">
        <SectionHead c={c} />

        <div className="editorial-split">
          <div className="editorial-lead-col">
            <p className="lead">{c.lead}</p>
            <div className="trust-note mono">
              <ShieldCheck size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.trustNote}</span>
            </div>
            <div className="website-analytics-note">
              <p style={{ margin: 0 }}>{wa.text}</p>
              <div className="website-analytics-actions mono">
                <button type="button" className="text-link footer-link-btn" onClick={openCookieSettings}>
                  {wa.settings}
                </button>
                <a href="https://rollando.ch/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-link">
                  {wa.policy}
                </a>
              </div>
            </div>
          </div>

          <ol className="numbered-list">
            {c.points.map((pt, idx) => (
              <li key={pt.label} className="numbered-row">
                <span className="index-num">{String(idx + 1).padStart(2, "0")}</span>
                <div>
                  <div className="row-title">{pt.label}</div>
                  <p className="cell-body">{pt.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
