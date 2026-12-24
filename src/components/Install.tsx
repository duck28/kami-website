import { useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import { APP_VERSION, DOWNLOAD_URL, RELEASES_LIST_URL, RELEASE_URL, SOURCE_URL } from "../config";
import { useCopy } from "../i18n";
import { SectionHead } from "./SectionHead";

const QUARANTINE_CMD = "xattr -dr com.apple.quarantine /Applications/Kami.app";

const COPY = {
  en: {
    index: "05",
    eyebrow: "Install",
    heading: `Kami ${APP_VERSION} for Mac.`,
    headingMuted: "Ready in a few minutes.",
    macTitle: "Disk image",
    macReq: "macOS 14 or later, on Apple silicon or Intel.",
    macBtn: `Download Kami-${APP_VERSION}-mac.dmg`,
    macNote:
      "Kami is not notarised by Apple, so macOS blocks it the first time. Click Done, open System Settings → Privacy & Security and choose Open Anyway. Or run this once in Terminal:",
    setupTitle: "Three steps",
    setupReq: "A short guide opens the first time you start Kami.",
    steps: [
      { num: "01", title: "Drag Kami to Applications", body: "Open the disk image, drag Kami into the Applications folder and start it." },
      { num: "02", title: "Pick a folder or a vault", body: "Your pages are saved there. In an Obsidian vault, notes stay where they are, and whiteboards and collections go into a folder of Kami's own." },
      { num: "03", title: "Add AI, if you want it", body: "Install Ollama and choose a model in the guide, or skip this and do it later in Settings." },
    ],
    releaseNotes: "Release notes",
    allReleases: "All versions",
    source: "Source code",
    copy: "Copy",
    copied: "Copied",
  },
  de: {
    index: "05",
    eyebrow: "Installation",
    heading: `Kami ${APP_VERSION} für den Mac.`,
    headingMuted: "In wenigen Minuten bereit.",
    macTitle: "Disk-Image",
    macReq: "Ab macOS 14, für Apple Silicon und Intel.",
    macBtn: `Kami-${APP_VERSION}-mac.dmg laden`,
    macNote:
      "Kami ist nicht von Apple notarisiert, deshalb blockiert macOS den ersten Start. Klicke auf «Fertig», öffne Systemeinstellungen → Datenschutz & Sicherheit und wähle «Dennoch öffnen». Oder führe das einmal im Terminal aus:",
    setupTitle: "Drei Schritte",
    setupReq: "Beim ersten Start führt dich Kami kurz durch die Einrichtung.",
    steps: [
      { num: "01", title: "Kami in Programme ziehen", body: "Öffne das Disk-Image, ziehe Kami in den Ordner «Programme» und starte die App." },
      { num: "02", title: "Ordner oder Vault wählen", body: "Dort liegen deine Seiten. In einem Obsidian-Vault bleiben Notizen, wo sie sind; Whiteboards und Sammlungen kommen in einen eigenen Ordner von Kami." },
      { num: "03", title: "KI einrichten, wenn du willst", body: "Installiere Ollama und wähle ein Modell, oder überspringe das und hole es später in den Einstellungen nach." },
    ],
    releaseNotes: "Versionshinweise",
    allReleases: "Alle Versionen",
    source: "Quellcode",
    copy: "Kopieren",
    copied: "Kopiert",
  },
};

export function Install() {
  const c = useCopy(COPY);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(QUARANTINE_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts.
    }
  };

  return (
    <section id="install" className="section">
      <div className="container">
        <SectionHead c={c} />

        <div className="hairline-grid cols-2">
          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">MACOS</span>
              <span className="index-num">v{APP_VERSION}</span>
            </div>
            <h3 className="install-title">{c.macTitle}</h3>
            <p className="cell-body">{c.macReq}</p>

            <a href={DOWNLOAD_URL} className="btn-primary install-btn">
              <Download size={15} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.macBtn}</span>
            </a>

            <p className="install-note">{c.macNote}</p>

            <div className="cmd-box">
              <code className="mono">{QUARANTINE_CMD}</code>
              <button type="button" onClick={handleCopy} className="cmd-copy-btn">
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={1.8} aria-hidden="true" />
                    <span>{c.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={1.6} aria-hidden="true" />
                    <span>{c.copy}</span>
                  </>
                )}
              </button>
            </div>

            <div className="install-links mono">
              <a href={RELEASE_URL} target="_blank" rel="noopener noreferrer">
                {c.releaseNotes} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={RELEASES_LIST_URL} target="_blank" rel="noopener noreferrer">
                {c.allReleases} <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
                {c.source} <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="hairline-cell install-cell">
            <div className="cell-top">
              <span className="index-num">SETUP</span>
              <span className="index-num">01–03</span>
            </div>
            <h3 className="install-title">{c.setupTitle}</h3>
            <p className="cell-body">{c.setupReq}</p>

            <ol className="numbered-list install-steps">
              {c.steps.map((step) => (
                <li key={step.num} className="numbered-row">
                  <span className="index-num">{step.num}</span>
                  <div>
                    <div className="row-title">{step.title}</div>
                    <p className="cell-body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </article>
        </div>
      </div>
    </section>
  );
}
