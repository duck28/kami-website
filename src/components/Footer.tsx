import { APP_VERSION, RELEASES_LIST_URL, SOURCE_URL } from "../config";
import { useCopy } from "../i18n";
import { openCookieSettings } from "../lib/gtm";
import { KamiMark } from "./Logo";

const COPY = {
  en: {
    license: `© ${new Date().getFullYear()} Roland Matuz · MIT License · v${APP_VERSION}`,
    disclaimer:
      "Kami is an independent project. macOS and Apple silicon are trademarks of Apple Inc. Obsidian, Ollama and Google Calendar belong to their owners, who have no part in Kami.",
    repo: "kami-for-mac",
    releases: "Releases",
    llms: "llms.txt",
    apps: "rollando.dev",
    portfolio: "rollando.ch",
  },
  de: {
    license: `© ${new Date().getFullYear()} Roland Matuz · MIT-Lizenz · v${APP_VERSION}`,
    disclaimer:
      "Kami ist ein unabhängiges Projekt. macOS und Apple Silicon sind Marken von Apple Inc. Obsidian, Ollama und Google Kalender gehören ihren Inhabern, die an Kami nicht beteiligt sind.",
    repo: "kami-for-mac",
    releases: "Releases",
    llms: "llms.txt",
    apps: "rollando.dev",
    portfolio: "rollando.ch",
  },
};

const LEGAL_FOOTER_COPY = {
  en: { nav: "Footer", privacy: "Privacy", cookieSettings: "Cookie Settings" },
  de: { nav: "Fusszeile", privacy: "Datenschutz", cookieSettings: "Cookie-Einstellungen" },
};

export function Footer() {
  const c = useCopy(COPY);
  const legal = useCopy(LEGAL_FOOTER_COPY);

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-brand">
            <KamiMark size={20} />
            <span className="mono">{c.license}</span>
          </div>
          <p className="footer-disclaimer">{c.disclaimer}</p>
        </div>

        <nav className="footer-links mono" aria-label={legal.nav}>
          <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">
            {c.repo}
          </a>
          <a href={RELEASES_LIST_URL} target="_blank" rel="noopener noreferrer">
            {c.releases}
          </a>
          <a href="/llms.txt">{c.llms}</a>
          <a href="https://rollando.dev" target="_blank" rel="noopener noreferrer">
            {c.apps}
          </a>
          <a href="https://rollando.ch" target="_blank" rel="noopener noreferrer">
            {c.portfolio}
          </a>
          <a href="https://rollando.ch/legal/privacy" target="_blank" rel="noopener noreferrer">
              {legal.privacy}
            </a>
            <button type="button" className="footer-link-btn" onClick={openCookieSettings}>
              {legal.cookieSettings}
            </button>
          </nav>
      </div>
    </footer>
  );
}
