import type { Lang } from "./i18n";

export const APP_VERSION = "0.1.0";
export const SITE_URL = "https://kami.rollando.dev";
export const SUPPORT_URL = "https://buymeacoffee.com/rollando";

export const SOURCE_URL = "https://github.com/duck28/kami-for-mac";
export const RELEASE_URL = `${SOURCE_URL}/releases/tag/v${APP_VERSION}`;
export const RELEASES_LIST_URL = `${SOURCE_URL}/releases`;
export const DOWNLOAD_URL = `${SOURCE_URL}/releases/download/v${APP_VERSION}/Kami-${APP_VERSION}-mac.dmg`;

export const REQUIREMENTS: Record<Lang, string> = {
  en: `v${APP_VERSION} · macOS 14 or later, Apple silicon and Intel · Free, MIT licence`,
  de: `v${APP_VERSION} · ab macOS 14, Apple Silicon und Intel · Kostenlos, MIT-Lizenz`,
};
