import { createContext, useContext, useState, type ReactNode } from "react";

type PageMode = "light" | "dark";

interface PageThemeValue {
  mode: PageMode;
  dark: boolean;
  toggle: () => void;
}

const PageThemeContext = createContext<PageThemeValue | null>(null);

export function PageThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<PageMode>("light");
  const toggle = () => setMode((current) => (current === "dark" ? "light" : "dark"));

  return (
    <PageThemeContext.Provider value={{ mode, dark: mode === "dark", toggle }}>
      {children}
    </PageThemeContext.Provider>
  );
}

export function usePageTheme(): PageThemeValue {
  const value = useContext(PageThemeContext);
  if (!value) {
    throw new Error("usePageTheme must be used inside <PageThemeProvider>");
  }
  return value;
}
