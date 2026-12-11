import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { FeaturesShowcase } from "./components/FeaturesShowcase";
import { AITriageFlow } from "./components/AITriageFlow";
import { PlatformOverview } from "./components/PlatformOverview";
import { SDGSection } from "./components/SDGSection";
import { AppAvailabilitySection } from "./components/AppAvailabilitySection";
import { AnswerSection } from "./components/AnswerSection";
import { DashboardPreview } from "./components/DashboardPreview";
import AchievementSection from "./components/Achievements";
import { useEffect } from "react";
import { updateSEO, DEFAULT_SEO } from "./utils/seo";
import { DemoModeProvider } from "./context/DemoModeContext";
import { PageThemeProvider, usePageTheme } from "./context/PageTheme";
import { WebAppLink } from "./components/WebAppLink";
import { APP_AUTHORS } from "./content/app-authors";
import { FOOTER_DISCOVER_LINKS, FOOTER_LEGAL_LINKS, FOOTER_NAV_COLUMNS } from "./content/footer-nav";
import { SITE_ORIGIN } from "./content/discoverability";
import { FooterAuthorLink } from "./components/FooterAuthorLink";
import { FaqStructuredData } from "./components/FaqStructuredData";
import { FooterStructuredData } from "./components/FooterStructuredData";
import { FooterThesisBlurb } from "./components/FooterThesisBlurb";
import { footerColumnHeadingStyle, footerLinkStyle } from "./components/footer-styles";
import { WEB_APP_URL } from "./utils/availability";
import { BookOpen, Facebook, Linkedin, type LucideIcon } from "lucide-react";
import { bodyFont, BrandWordmark } from "./components/landing/frame";

function footerDiscoverIcon(label: string): LucideIcon {
  if (label.startsWith("Facebook")) return Facebook;
  if (label.startsWith("LinkedIn")) return Linkedin;
  return BookOpen;
}

function Landing() {
  const { dark } = usePageTheme();
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const frame = requestAnimationFrame(scrollToHash);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <div
      className={`w-full overflow-x-hidden transition-[background-color,color] duration-300 ease-out ${dark ? "bg-[#0e131b] text-[#f6f7f9]" : "bg-[#f4f7fb] text-[#1a1814]"}`}
      style={{ fontFamily: bodyFont }}
    >
        <FaqStructuredData />
        <Navigation />
        <HeroSection />
        <FeaturesShowcase />
        <AITriageFlow />
        <PlatformOverview />
        <DashboardPreview />

        <section
          id="impact"
          className={`transition-[background-color] duration-300 ease-out ${dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}`}
        >
          <SDGSection />
          <AchievementSection />
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
            <AnswerSection />
          </div>
        </section>

        <AppAvailabilitySection />

        <footer
          id="contact"
          role="contentinfo"
          className={`footer-band relative isolate overflow-hidden transition-[background-color] duration-300 ease-out ${dark ? "bg-[#0e131b]" : "bg-[#f6f7f9]"}`}
        >
          <FooterStructuredData />
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 w-full"
            style={{
              height: 1080,
              backgroundImage: "url(/landing/footer-dot.svg?v=2)",
              backgroundSize: "9px 9px",
              opacity: dark ? 0.16 : 0.6,
            }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: dark ? 0.4 : 0.7 }}>
            {[
              { x: 54, y: -80, w: 171.73069763183594, h: 238.20892333984375, src: "/landing/footer-glow.svg", svgW: 971.731, svgH: 1038.21, cx: 485.865, cy: 519.104 },
              { x: 505.730712890625, y: -80, w: 171.73069763183594, h: 238.20892333984375, src: "/landing/footer-glow.svg", svgW: 971.731, svgH: 1038.21, cx: 485.865, cy: 519.104 },
              { x: 957.46142578125, y: -80, w: 171.73069763183594, h: 238.20892333984375, src: "/landing/footer-glow.svg", svgW: 971.731, svgH: 1038.21, cx: 485.865, cy: 519.104 },
              { x: 312, y: 96, w: 171.54029846191406, h: 238, src: "/landing/footer-glow-red.svg", svgW: 971.54, svgH: 1038, cx: 485.77, cy: 519 },
              { x: 763.2298583984375, y: 96, w: 171.54029846191406, h: 238, src: "/landing/footer-glow-red.svg", svgW: 971.54, svgH: 1038, cx: 485.77, cy: 519 },
              { x: 1214.459716796875, y: 96, w: 171.54029846191406, h: 238, src: "/landing/footer-glow-red.svg", svgW: 971.54, svgH: 1038, cx: 485.77, cy: 519 },
            ].map((glow) => (
              <img
                key={`${glow.x}-${glow.y}`}
                src={glow.src}
                alt=""
                width={glow.svgW}
                height={glow.svgH}
                style={{
                  position: "absolute",
                  left: glow.x + glow.w / 2 - glow.cx,
                  top: glow.y + glow.h / 2 - glow.cy,
                  width: glow.svgW,
                  height: glow.svgH,
                  maxWidth: "none",
                }}
              />
            ))}
          </div>
          <div className="relative z-10 mx-auto flex w-full max-w-[1166px] flex-col gap-2">
            <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:gap-12">
            <div
              className="footer-brand flex w-full max-w-[300px] flex-col items-start gap-4"
              itemScope
              itemType="https://schema.org/Organization"
            >
              <meta itemProp="name" content="ResQLink" />
              <link itemProp="url" href={SITE_ORIGIN} />
              <a href="/" className="flex items-center no-underline" style={{ gap: 8 }} aria-label="ResQLink">
                <span className="flex items-center" style={{ gap: 6 }}>
                  <span
                    className="relative block shrink-0 overflow-hidden"
                    style={{ width: 28, height: 28 }}
                  >
                    <img src="/landing/footer-logo-bg.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <img
                      src="/landing/footer-logo-mark.png"
                      alt="ResQLink"
                      style={{
                        position: "absolute",
                        width: 22.213,
                        height: 23.517,
                        left: 2.894,
                        top: 1.271,
                        objectFit: "contain",
                      }}
                    />
                  </span>
                  <BrandWordmark size={20} dark={dark} />
                </span>
                <span
                  style={{
                    border: "0.5px solid",
                    borderColor: dark ? "#c5d0e4" : "#3d495c",
                    padding: 4,
                    fontFamily: bodyFont,
                    fontWeight: 300,
                    fontSize: 10,
                    letterSpacing: "-0.5px",
                    lineHeight: "normal",
                    color: dark ? "#c5d0e4" : "#3d495c",
                  }}
                >
                  BETA
                </span>
              </a>
              <FooterThesisBlurb dark={dark} />
            </div>
            <div className="footer-columns flex w-full min-w-0 flex-col gap-6 sm:flex-row sm:flex-wrap sm:gap-8 lg:flex-1 lg:flex-nowrap lg:justify-between lg:gap-6">
              {FOOTER_NAV_COLUMNS.map((column) => (
                <nav
                  key={column.title}
                  aria-label={column.title}
                  className="flex flex-col items-start gap-2.5"
                >
                  <h2
                    className={dark ? "text-[#f6f7f9]" : "text-[#191f29]"}
                    style={footerColumnHeadingStyle}
                  >
                    {column.title}
                  </h2>
                  <ul className="m-0 flex list-none flex-col items-start gap-1.5 p-0">
                    {column.items.map(({ label, href }) => (
                      <li key={label}>
                        {href === WEB_APP_URL ? (
                          <WebAppLink
                            className="cursor-pointer hover:underline"
                            style={footerLinkStyle(dark)}
                          >
                            {label}
                          </WebAppLink>
                        ) : (
                          <a
                            href={href}
                            {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="cursor-pointer hover:underline"
                            style={footerLinkStyle(dark)}
                          >
                            {label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
              <nav aria-label="Discover" className="flex flex-col items-start gap-2.5">
                <h2
                  className={dark ? "text-[#f6f7f9]" : "text-[#191f29]"}
                  style={footerColumnHeadingStyle}
                >
                  Discover
                </h2>
                <ul className="m-0 flex list-none flex-col items-start gap-1.5 p-0">
                  {FOOTER_DISCOVER_LINKS.map(({ label, href }) => {
                    const Icon = footerDiscoverIcon(label);
                    const rel = label.startsWith("Facebook") || label.startsWith("LinkedIn")
                      ? "me noopener noreferrer"
                      : "noopener noreferrer";
                    return (
                      <li key={label}>
                        <a
                          href={href}
                          target="_blank"
                          rel={rel}
                          className="inline-flex cursor-pointer items-center gap-1.5 hover:underline"
                          style={footerLinkStyle(dark)}
                        >
                          <Icon className="size-3 shrink-0" aria-hidden />
                          {label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <nav aria-label="ResQLink Authors" className="flex flex-col items-start gap-2.5">
                <h2
                  className={dark ? "text-[#f6f7f9]" : "text-[#191f29]"}
                  style={footerColumnHeadingStyle}
                >
                  ResQLink Authors
                </h2>
                <ul className="m-0 flex list-none flex-col items-start gap-1.5 p-0">
                  {APP_AUTHORS.map((author) => (
                    <li key={author.surname} itemScope itemType="https://schema.org/Person">
                      <meta itemProp="name" content={author.surname} />
                      <meta itemProp="jobTitle" content={author.role} />
                      <FooterAuthorLink author={author} dark={dark} />
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            </div>
            <nav
              aria-label="Legal"
              className={`flex w-full flex-row flex-wrap items-center justify-center gap-x-3 gap-y-0.5 border-t pt-2 text-center ${
                dark ? "border-[#2a3348]" : "border-[#d5deea]"
              }`}
            >
              <ul className="m-0 flex list-none flex-row flex-wrap items-center justify-center gap-x-3 gap-y-0.5 p-0">
                {FOOTER_LEGAL_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className="cursor-pointer hover:underline" style={footerLinkStyle(dark)}>
                      {label}
                    </a>
                  </li>
                ))}
                <li>
                  <small className="text-[10px]" style={{ ...footerLinkStyle(dark), color: dark ? "#9aabc4" : "#5c6b84" }}>
                    © 2024-2026 ResQLink
                  </small>
                </li>
              </ul>
            </nav>
          </div>
        </footer>
      </div>
  );
}

export default function App() {
  useEffect(() => {
    updateSEO(DEFAULT_SEO.home);
  }, []);
  return (
    <DemoModeProvider>
      <PageThemeProvider>
        <Landing />
      </PageThemeProvider>
    </DemoModeProvider>
  );
}
