import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("connectStrangers-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("connectStrangers-theme", theme);
    set({ theme });
  },
}));