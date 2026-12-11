import { ExternalLink, X } from "lucide-react";
import { useEffect } from "react";
import { WEB_APP_URL } from "../utils/availability";
import { setWebAppLaunchMode } from "../utils/webAppLaunch";
import { bodyFont } from "./landing/frame";

type WebAppModalProps = {
  open: boolean;
  onClose: () => void;
};

export function WebAppModal({ open, onClose }: WebAppModalProps) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const openInNewTab = () => {
    window.open(WEB_APP_URL, "_blank", "noopener,noreferrer");
  };

  const skipEmbeddedPreview = () => {
    setWebAppLaunchMode("tab");
    onClose();
    openInNewTab();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="web-app-modal-title"
      className="fixed inset-0 z-[110] flex h-dvh w-full flex-col bg-[#0e131b]"
    >
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#e0eaff]/15 px-4 py-3 sm:px-6">
        <h2
          id="web-app-modal-title"
          className="text-sm font-medium text-[#f6f7f9] sm:text-base"
          style={{ fontFamily: bodyFont }}
        >
          ResQLink Web App
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openInNewTab}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#97b6f7]/50 px-3 py-2 text-[10px] font-medium uppercase tracking-wide text-[#e0eaff] transition-colors hover:bg-[#e0eaff]/10 sm:text-xs"
            style={{ fontFamily: bodyFont }}
          >
            <ExternalLink className="size-3.5 shrink-0" aria-hidden />
            Open in new tab
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 border border-[#e0eaff]/25 px-3 py-2 text-[10px] font-medium uppercase tracking-wide text-[#f6f7f9] transition-colors hover:bg-[#e0eaff]/10 sm:text-xs"
            style={{ fontFamily: bodyFont }}
          >
            <X className="size-3.5 shrink-0" aria-hidden />
            Close
          </button>
        </div>
      </header>

      <iframe
        title="ResQLink web app"
        src={WEB_APP_URL}
        className="min-h-0 w-full flex-1 border-0 bg-[#f4f7fb]"
        allow="clipboard-read; clipboard-write; geolocation"
      />

      <footer
        className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#e0eaff]/15 bg-[#121a2e] px-4 py-3 sm:px-6"
        style={{ fontFamily: bodyFont }}
      >
        <p className="text-[10px] leading-snug text-[#c5d0e4] sm:text-xs">
          Embedded preview on resqlink.org. Sign-in and Demo run on the app host.
        </p>
        <button
          type="button"
          onClick={skipEmbeddedPreview}
          className="cursor-pointer text-left text-[10px] font-medium uppercase tracking-wide text-[#97b6f7] underline-offset-2 hover:underline sm:text-xs"
        >
          Always open in a new tab instead
        </button>
      </footer>
    </div>
  );
}