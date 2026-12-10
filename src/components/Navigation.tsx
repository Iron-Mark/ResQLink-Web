import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import resqLinkLogo from "../assets/logos/resqlink-android-icon-adaptive.png";
import { usePageTheme } from "../context/PageTheme";
import { WEB_APP_URL } from "../utils/availability";
import { bodyFont, BrandWordmark } from "./landing/frame";

const links = [
  { href: "/#features", label: "Features" },
  { href: "/#mesh", label: "Mesh" },
  { href: "/#platforms", label: "Platforms" },
  { href: "/#impact", label: "Impact" },
];

function ThemeToggle() {
  const { dark, toggle } = usePageTheme();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light page" : "Switch to dark page"}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase ${
        dark ? "border-[#3d4d6b] text-[#f6f7f9]" : "border-[#1a1814] text-[#1a1814]"
      }`}
    >
      {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      {dark ? "Light" : "Dark"}
    </button>
  );
}

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { dark } = usePageTheme();
  const bar = dark
    ? "border-[#2a3348] bg-[#0e131b]/90 text-[#f6f7f9]"
    : "border-[#d5deea] bg-[#f4f7fb]/90 text-[#1a1814]";
  const link = dark ? "text-[#c5d0e4]" : "text-[#3d3a34]";
  const cta = dark
    ? "border-[#c5d0e4] text-[#f6f7f9]"
    : "border-[#1a1814] text-[#1a1814]";

  return (
    <nav className={`fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md ${bar}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/#hero" className="flex items-center gap-2">
          <img src={resqLinkLogo} alt="" className="h-8 w-8 rounded-lg" />
          <BrandWordmark size={18} dark={dark} />
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((linkItem) => (
            <a
              key={linkItem.href}
              href={linkItem.href}
              className={`text-[11px] font-semibold tracking-[0.18em] uppercase ${link}`}
            >
              {linkItem.label}
            </a>
          ))}
          <ThemeToggle />
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase ${cta}`}
          >
            Open Web App
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className={`border-t px-4 py-4 md:hidden ${bar}`}>
          {links.map((linkItem) => (
            <a
              key={linkItem.href}
              href={linkItem.href}
              className={`block py-2 text-sm tracking-[0.14em] uppercase ${dark ? "text-[#f6f7f9]" : "text-[#1a1814]"}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {linkItem.label}
            </a>
          ))}
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-2 inline-flex rounded-full border px-4 py-2 text-xs tracking-[0.14em] uppercase ${cta}`}
          >
            Open Web App
          </a>
        </div>
      )}
    </nav>
  );
}
