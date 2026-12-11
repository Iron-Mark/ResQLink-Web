import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useWebAppModal } from "../context/WebAppModalContext";
import { WEB_APP_URL } from "../utils/availability";

type WebAppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  children: ReactNode;
};

export function WebAppLink({ children, onClick, ...props }: WebAppLinkProps) {
  const { launchWebApp } = useWebAppModal();

  return (
    <a
      href={WEB_APP_URL}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) launchWebApp(event);
      }}
    >
      {children}
    </a>
  );
}