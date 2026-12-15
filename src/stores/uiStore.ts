import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type Theme = "light" | "dark";
export type Lang = "bn" | "en";

/**
 * UI state — theme and language, persisted as `kk-ui`.
 * The pre-paint script in index.html reads the same key, so there is no flash on load.
 */
interface UiState {
  theme: Theme;
  lang: Lang;
  toggleTheme: () => void;
  setLang: (lang: Lang) => void;
}

export const UI_STORAGE_KEY = "kk-ui";

const html = document.documentElement;

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      theme: html.getAttribute("data-theme") === "dark" ? "dark" : "light",
      lang: html.lang === "en" ? "en" : "bn",
      toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
      setLang: (lang) => set({ lang }),
    }),
    { name: UI_STORAGE_KEY, storage: createJSONStorage(() => localStorage) }
  )
);

const apply = (s: Pick<UiState, "theme" | "lang">) => {
  html.setAttribute("data-theme", s.theme);
  html.lang = s.lang;
};

apply(useUiStore.getState());
useUiStore.subscribe(apply);
