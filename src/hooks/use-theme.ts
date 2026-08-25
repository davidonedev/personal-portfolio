/**
 * @copyright 2025 David Alves
 * @license Apache-2.0
 */

import { useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "portfolio-theme";

let theme: Theme = document.documentElement.classList.contains("dark")
  ? "dark"
  : "light";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return theme;
}

function applyTheme(next: Theme) {
  theme = next;
  document.documentElement.classList.toggle("dark", next === "dark");

  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // localStorage unavailable (e.g. private browsing) — theme still applies for this session
  }

  listeners.forEach((listener) => listener());
}

export const useTheme = () => {
  const current = useSyncExternalStore(subscribe, getSnapshot);

  return {
    theme: current,
    setTheme: applyTheme,
    toggleTheme: () => applyTheme(current === "dark" ? "light" : "dark"),
  };
};
