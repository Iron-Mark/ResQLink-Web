import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import resqLinkLogo from "../assets/logos/resqlink-android-icon-adaptive.png";
import { usePageTheme } from "../context/PageTheme";
import { bodyFont, BrandWordmark } from "./landing/frame";
import { WebAppLink } from "./WebAppLink";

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
      className={`inline-flex cursor-pointer items-center gap-2 border px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-[background-color,border-color,color] duration-300 ease-out ${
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
  const [scrolled, setScrolled] = useState(false);
  const { dark } = usePageTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const showBar = scrolled || isMenuOpen;
  const bar = showBar
    ? dark
      ? "border-[#2a3348] bg-[#0e131b]/90 text-[#f6f7f9] backdrop-blur-md"
      : "border-[#d5deea] bg-[#f4f7fb]/90 text-[#1a1814] backdrop-blur-md"
    : dark
      ? "border-transparent bg-transparent text-[#f6f7f9]"
      : "border-transparent bg-transparent text-[#1a1814]";
  const link = dark ? "text-[#c5d0e4]" : "text-[#3d3a34]";
  const cta = dark
    ? "border-[#c5d0e4] text-[#f6f7f9]"
    : "border-[#1a1814] text-[#1a1814]";

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 border-b transition-[background-color,border-color,color] duration-300 ease-out ${bar}`}
    >
      <div className="px-4 sm:px-6">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between">
          <a href="/#hero" className="flex items-center gap-2">
            <img src={resqLinkLogo} alt="" className="h-8 w-8" />
            <BrandWordmark size={18} dark={dark} />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((linkItem) => (
              <a
                key={linkItem.href}
                href={linkItem.href}
                className={`cursor-pointer text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors hover:text-[#0033ad] ${link}`}
              >
                {linkItem.label}
              </a>
            ))}
            <ThemeToggle />
            <WebAppLink
              className={`cursor-pointer border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors hover:bg-[#0033ad] hover:text-white ${cta}`}
            >
              Open Web App
            </WebAppLink>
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
      </div>

      {isMenuOpen && (
        <div className={`border-t px-4 py-4 sm:px-6 md:hidden ${bar}`}>
          <div className="mx-auto w-full max-w-6xl">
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
            <WebAppLink
              className={`mt-2 inline-flex border px-4 py-2 text-xs tracking-[0.14em] uppercase ${cta}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Open Web App
            </WebAppLink>
          </div>
        </div>
      )}
    </nav>
  );
}
