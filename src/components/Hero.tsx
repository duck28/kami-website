import { HeroField } from "./HeroField";
import { ArrowRight, Download, Github } from "lucide-react";
import {
  APP_VERSION,
  DOWNLOAD_URL,
  REQUIREMENTS,
  SOURCE_URL,
} from "../config";
import { useCopy } from "../i18n";
import { Showcase } from "./Showcase";
import { KamiMark } from "./Logo";

const COPY = {
  en: {
    pill: `Kami ${APP_VERSION} · first public version`,
    titleTop: "Your notes,",
    titleBottom: "on your Mac.",
    sub: "Pages, tasks, whiteboards and collections in one native Mac app. Your pages are files in a folder you choose, and the AI runs on your own computer.",
    downloadBtn: "Download for Mac",
    githubBtn: "View on GitHub",
    installAnchor: "How to install",
  },
  de: {
    pill: `Kami ${APP_VERSION} · erste öffentliche Version`,
    titleTop: "Deine Notizen,",
    titleBottom: "auf deinem Mac.",
    sub: "Seiten, Aufgaben, Whiteboards und Sammlungen in einer nativen Mac-App. Deine Seiten liegen als Dateien in einem Ordner deiner Wahl, und die KI läuft auf deinem eigenen Computer.",
    downloadBtn: "Für Mac laden",
    githubBtn: "Auf GitHub ansehen",
    installAnchor: "So installierst du Kami",
  },
};

export function Hero() {
  const c = useCopy(COPY);
  const req = useCopy(REQUIREMENTS);

  return (
    <section id="top" className="hero">
      <HeroField />
      <div className="container">
        <div className="hero-copy">
          <div className="hero-logo-wrap">
            <KamiMark size={52} />
          </div>

          <a href="#changelog" className="release-pill">
            <span className="pill-dot" aria-hidden="true" />
            <span>{c.pill}</span>
            <ArrowRight size={13} strokeWidth={1.7} aria-hidden="true" />
          </a>

          <h1 className="hero-title">
            {c.titleTop}
            <span className="hero-title-muted">{c.titleBottom}</span>
          </h1>

          <p className="hero-sub">{c.sub}</p>

          <div className="hero-ctas">
            <a href={DOWNLOAD_URL} className="btn-primary">
              <Download size={16} strokeWidth={1.7} aria-hidden="true" />
              <span>{c.downloadBtn}</span>
            </a>
            <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>{c.githubBtn}</span>
            </a>
          </div>

          <p className="hero-fineprint">
            <span>{req}</span>
            <span aria-hidden="true"> · </span>
            <a href="#install" className="text-link">
              {c.installAnchor}
            </a>
          </p>
        </div>

        <div id="pictures" className="hero-window-wrap" data-nosnippet>
          <Showcase />
        </div>
      </div>
    </section>
  );
}
