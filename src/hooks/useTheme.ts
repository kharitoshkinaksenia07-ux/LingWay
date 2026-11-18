import { useCallback, useSyncExternalStore } from "react";

type Theme = "light" | "dark";
const eventName = "lingway:theme";

function readTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0c161c" : "#f6f7fb");
  window.dispatchEvent(new Event(eventName));
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = (event: StorageEvent) => {
    if (event.key !== "theme" && event.key !== null) return;
    applyTheme(
      event.newValue === "light" || event.newValue === "dark"
        ? event.newValue
        : media.matches
          ? "dark"
          : "light",
    );
  };
  const onSystemChange = () => {
    try {
      if (localStorage.getItem("theme")) return;
    } catch {
      /* Системная тема работает и без хранилища. */
    }
    applyTheme(media.matches ? "dark" : "light");
  };
  window.addEventListener(eventName, onChange);
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onSystemChange);
  return () => {
    window.removeEventListener(eventName, onChange);
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSystemChange);
  };
}

/** Одна тема на всех страницах; выбор сохраняется между посещениями. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light" as Theme);
  const toggle = useCallback(() => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* Выбор действует до перезагрузки. */
    }
    applyTheme(next);
  }, []);
  return { theme, toggle };
}
