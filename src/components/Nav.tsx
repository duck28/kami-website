import { Coffee, Download } from "lucide-react";
import { DOWNLOAD_URL, SUPPORT_URL } from "../config";
import { useCopy } from "../i18n";
import { KamiMark } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const COPY = {
  en: {
    nav: "Main navigation",
    features: "Features",
    ai: "Local AI",
    shortcuts: "Shortcuts",
    privacy: "Privacy",
    install: "Install",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Support Kami",
  },
  de: {
    nav: "Hauptnavigation",
    features: "Funktionen",
    ai: "Lokale KI",
    shortcuts: "Kurzbefehle",
    privacy: "Datenschutz",
    install: "Installation",
    changelog: "Changelog",
    faq: "FAQ",
    download: "Download",
    support: "Kami unterstützen",
  },
};

/** `home` is the path of the page that holds the sections, when that is another page. */
export function Nav({ home = "" }: { home?: string }) {
  const c = useCopy(COPY);

  return (
    <header className="nav-wrap">
      <div className="nav-inner">
        <a href={`${home}#top`} className="nav-brand">
          <KamiMark size={24} />
          <span>Kami</span>
        </a>

        <nav className="nav-links" aria-label={c.nav}>
          <a href={`${home}#features`}>{c.features}</a>
          <a href={`${home}#ai`}>{c.ai}</a>
          <a href={`${home}#shortcuts`}>{c.shortcuts}</a>
          <a href={`${home}#privacy`}>{c.privacy}</a>
          <a href={`${home}#install`}>{c.install}</a>
          <a href={`${home}#changelog`}>{c.changelog}</a>
          <a href={`${home}#faq`}>{c.faq}</a>
        </nav>

        <div className="nav-actions">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={SUPPORT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-btn"
            aria-label={c.support}
            title={c.support}
          >
            <Coffee size={15} strokeWidth={1.6} aria-hidden="true" />
          </a>
          <a href={DOWNLOAD_URL} className="nav-cta" aria-label={c.download}>
            <Download size={13} strokeWidth={1.8} aria-hidden="true" />
            <span>{c.download}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
