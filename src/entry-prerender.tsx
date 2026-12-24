import { renderToString } from "react-dom/server";
import { App, NotFoundApp } from "./App";
import { RELEASES } from "./changelog";
import { APP_VERSION, DOWNLOAD_URL, RELEASE_URL, SITE_URL, SOURCE_URL, SUPPORT_URL } from "./config";

export function renderHome(): string {
  return renderToString(<App />);
}

export function renderNotFound(): string {
  return renderToString(<NotFoundApp />);
}

export function generateMarkdown() {
  const llmsTxt = `# Kami

> Kami (${APP_VERSION}) is a free, open-source notes app for macOS: pages, tasks, whiteboards and collections, saved as files in a folder the user chooses, with AI that runs locally through Ollama. MIT licence.

- Author: [Roland Matuz](https://rollando.ch/) · [Apps](https://rollando.dev/)
- Canonical URL: ${SITE_URL}/
- Download (DMG, macOS 14 or later, Apple silicon and Intel): ${DOWNLOAD_URL}
- Release notes: ${RELEASE_URL}
- Source (Swift, SwiftUI, AppKit): ${SOURCE_URL}
- Full reference: ${SITE_URL}/llms-full.txt
- Markdown edition: ${SITE_URL}/index.md
`;

  const changelogMd = RELEASES.map(
    (rel) =>
      `### v${rel.version} (${rel.date}) — ${rel.summary.en}\n\n${rel.items.en.map((i) => `- ${i}`).join("\n")}`,
  ).join("\n\n");

  const indexMd = `# Kami ${APP_VERSION}

**Notes, tasks, whiteboards and collections in one native Mac app. No account, no server.**

## Download and install

- **macOS 14 or later, Apple silicon and Intel:** [Kami-${APP_VERSION}-mac.dmg](${DOWNLOAD_URL})
- **First start:** Kami is not notarised by Apple. Open **System Settings → Privacy & Security** and choose **Open Anyway**, or run \`xattr -dr com.apple.quarantine /Applications/Kami.app\`.
- **Build from source:** needs the Xcode Command Line Tools; run \`./build.sh\`.

## Features

1. **Pages made of blocks**: text, headings, lists, toggles, tasks, quotes, tables, code, images, files and nested pages. \`/\` opens the block menu, \`[[\` links a page.
2. **Tasks and calendar**: dates, deadlines, reminders, repeats, daily notes, and events from Google Calendar or macOS Calendar.
3. **Whiteboards**: notes, shapes, arrows, drawing, images and page cards.
4. **Collections**: table, board, gallery or list, with sorting and filtering.
5. **Obsidian vaults**: opened in place; only the changed parts of a note are rewritten, and links are updated when a note is renamed. Whiteboards, collections, styles and versions are kept in \`~/Library/Application Support/Kami/Vaults\`.
6. **Styles and export**: eight page styles or your own; PDF, Word, Markdown, TextBundle, PNG and a web page with an optional password.
7. **Version history** for every page.
8. **Local AI through Ollama** (optional): rewriting, translating, summaries, own prompts, reading images, search by meaning, and an assistant that can look through pages and create pages and tasks.

## When Kami goes online

- **Ollama**: contacted at start at the address in Settings, by default the same Mac. With an embedding model installed, all pages are indexed for search by meaning (can be turned off). Ollama's cloud models are marked and used only when chosen; Ollama then sends the text to its own servers.
- **Google Calendar**: only after signing in with an OAuth client of your own.
- **Updates**: off by default; when turned on, asks GitHub up to twice a day for the newest version.

There is no account, no server and no tracking.

## Limits

- An early version: keep a backup of notes that matter.
- Toggles become bullets in Obsidian vaults, because Markdown has no toggles.
- Whiteboards export only as a list of their texts, and not as a web page.
- No sync of its own; a folder in iCloud Drive or a similar service works. With an Obsidian vault, that covers only the notes.

## Changelog

${changelogMd}

## Links

- Website: ${SITE_URL}/
- GitHub: ${SOURCE_URL}
- Release: ${RELEASE_URL}
- Support: ${SUPPORT_URL}
- Developer: https://rollando.ch/ · https://rollando.dev/
`;

  return { llmsTxt, llmsFullTxt: indexMd, indexMd };
}
