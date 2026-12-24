import { Moon, Sun } from "lucide-react";
import { useCopy } from "../i18n";
import { useTheme } from "../theme";

const COPY = {
  en: { light: "Switch to light mode", dark: "Switch to dark mode" },
  de: { light: "Zum hellen Design wechseln", dark: "Zum dunklen Design wechseln" },
};

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const c = useCopy(COPY);
  const label = theme === "dark" ? c.light : c.dark;

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
    >
      {theme === "dark" ? (
        <Sun size={15} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon size={15} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
