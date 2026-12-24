import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App, NotFoundApp } from "./App";
import "./styles.css";

const root = document.getElementById("root")!;
// scripts/prerender.mjs marks the 404 page.
const page = <StrictMode>{root.dataset.page === "404" ? <NotFoundApp /> : <App />}</StrictMode>;

// The built pages already hold their HTML; the dev server starts with an empty root.
if (root.hasChildNodes()) hydrateRoot(root, page);
else createRoot(root).render(page);
