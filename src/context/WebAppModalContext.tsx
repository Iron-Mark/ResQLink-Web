import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import { WebAppModal } from "../components/WebAppModal";
import { WEB_APP_URL } from "../utils/availability";
import { getWebAppLaunchMode } from "../utils/webAppLaunch";

type WebAppModalContextValue = {
  launchWebApp: (event?: MouseEvent<HTMLAnchorElement>) => void;
};

const WebAppModalContext = createContext<WebAppModalContextValue | null>(null);

export function WebAppModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const launchWebApp = useCallback((event?: MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    if (getWebAppLaunchMode() === "tab") {
      window.open(WEB_APP_URL, "_blank", "noopener,noreferrer");
      return;
    }
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ launchWebApp }), [launchWebApp]);

  return (
    <WebAppModalContext.Provider value={value}>
      {children}
      <WebAppModal open={open} onClose={() => setOpen(false)} />
    </WebAppModalContext.Provider>
  );
}

export function useWebAppModal(): WebAppModalContextValue {
  const ctx = useContext(WebAppModalContext);
  if (!ctx) {
    throw new Error("useWebAppModal must be used inside <WebAppModalProvider>");
  }
  return ctx;
}