import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

type PageMode = "light" | "dark";

const THEME_TRANSITION_MS = 420;

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

interface PageThemeValue {
  mode: PageMode;
  dark: boolean;
  toggle: () => void;
}

const PageThemeContext = createContext<PageThemeValue | null>(null);

export function PageThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<PageMode>("light");
  const [transitioning, setTransitioning] = useState(false);

  const toggle = useCallback(() => {
    const apply = () => setMode((current) => (current === "dark" ? "light" : "dark"));

    setTransitioning(true);
    const endTransition = () => {
      window.setTimeout(() => setTransitioning(false), THEME_TRANSITION_MS);
    };

    const doc = document as DocumentWithViewTransition;
    if (typeof doc.startViewTransition === "function") {
      void doc.startViewTransition(apply).finished.finally(endTransition);
      return;
    }

    apply();
    endTransition();
  }, []);

  return (
    <PageThemeContext.Provider value={{ mode, dark: mode === "dark", toggle }}>
      <div
        data-page-theme={mode}
        className={
          transitioning
            ? "page-theme-root page-theme-root--transitioning min-h-full w-full"
            : "page-theme-root min-h-full w-full"
        }
      >
        {children}
      </div>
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