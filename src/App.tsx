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
import { WEB_APP_URL } from "./utils/availability";
import { bodyFont, BrandWordmark } from "./components/landing/frame";

function Landing() {
  const { dark } = usePageTheme();
  return (
    <div
      className={`w-full overflow-x-hidden ${dark ? "bg-[#0e131b] text-[#f6f7f9]" : "bg-[#f4f7fb] text-[#1a1814]"}`}
      style={{ fontFamily: bodyFont }}
    >
        <Navigation />
        <HeroSection />
        <FeaturesShowcase />
        <AITriageFlow />
        <PlatformOverview />
        <DashboardPreview />

        <section id="impact" className={`py-20 ${dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}`}>
          <div className="px-4 sm:px-6">
            <SDGSection />
          </div>
          <div className="mt-16">
            <AchievementSection />
          </div>
          <div className="px-4 sm:px-6">
            <AnswerSection />
          </div>
        </section>

        <AppAvailabilitySection />

        <footer
          id="contact"
          className={`footer-band relative isolate overflow-hidden ${dark ? "bg-[#0e131b]" : "bg-[#f6f7f9]"}`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 w-full"
            style={{
              height: 1080,
              backgroundImage: "url(/landing/footer-dot.svg?v=2)",
              backgroundSize: "9px 9px",
              opacity: dark ? 0.16 : 0.35,
            }}
          />
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: dark ? 0.4 : 1 }}>
            {[
              { x: 54, y: -80, w: 171.73, h: 238.21 },
              { x: 505.73, y: -80, w: 171.73, h: 238.21 },
              { x: 957.46, y: -80, w: 171.73, h: 238.21 },
              { x: 312, y: 96, w: 171.54, h: 238 },
              { x: 763.23, y: 96, w: 171.54, h: 238 },
              { x: 1214.46, y: 96, w: 171.54, h: 238 },
            ].map((glow) => (
              <img
                key={`${glow.x}-${glow.y}`}
                src="/landing/footer-glow.svg"
                alt=""
                width={972}
                height={1038}
                style={{
                  position: "absolute",
                  left: glow.x + glow.w / 2 - 485.865,
                  top: glow.y + glow.h / 2 - 519.104,
                  width: 971.731,
                  height: 1038.21,
                  maxWidth: "none",
                }}
              />
            ))}
          </div>
          <div className="relative z-10 mx-auto flex w-full max-w-[1166px] flex-col items-start justify-between gap-12 lg:flex-row">
            <div className="footer-brand flex w-full max-w-[300px] flex-col items-start" style={{ gap: 24 }}>
              <div className="flex items-center" style={{ gap: 8 }}>
                <div className="flex items-center" style={{ gap: 6 }}>
                  <span
                    className="relative block shrink-0 overflow-hidden"
                    style={{ width: 28, height: 28, borderRadius: 5.587 }}
                  >
                    <img src="/landing/footer-logo-bg.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
                    <img
                      src="/landing/footer-logo-mark.png"
                      alt=""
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
                </div>
                <span
                  style={{
                    border: "0.5px solid",
                    borderColor: dark ? "#c5d0e4" : "#3d495c",
                    borderRadius: 4,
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
              </div>
              <p
                style={{
                  fontFamily: bodyFont,
                  fontWeight: 400,
                  fontSize: 10,
                  lineHeight: "normal",
                  color: dark ? "#c5d0e4" : "#191f29",
                }}
              >
                Developed as an undergraduate thesis under the{" "}
                <a
                  href="https://www.umak.edu.ph/academics/college/ccis/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  College of Computing and Information Sciences
                </a>{" "}
                at the University of Makati, with UMak KALASAG DRRM. For a real emergency, contact 911 or your local responders.
              </p>
            </div>
            <div className="footer-columns flex w-full flex-col gap-8 sm:flex-row lg:w-auto">
              {[
                {
                  title: "Navigation",
                  items: [
                    ["Features", "/#features"],
                    ["Mesh Network", "/#mesh"],
                    ["Platform", "/#platforms"],
                    ["SDG Impact", "/#impact"],
                    ["Web App", WEB_APP_URL],
                  ],
                },
                {
                  title: "Resources",
                  items: [
                    ["Simulated Demo", "/#dashboard"],
                    ["Answers", "/#answers"],
                    ["Availability", "/#availability"],
                    ["Research Paper", "/research/"],
                  ],
                },
                {
                  title: "Legal",
                  items: [
                    ["Archived Beta Terms", "/terms-and-conditions"],
                    ["Copyright notice", "/research/#notice"],
                    ["© 2024-2026 ResQLink", ""],
                  ],
                },
              ].map((column) => (
                <div key={column.title} className="flex flex-col items-start" style={{ gap: 16 }}>
                  <p
                    style={{
                      fontFamily: bodyFont,
                      fontWeight: 700,
                      fontSize: 10,
                      lineHeight: "normal",
                      textTransform: "uppercase",
                      color: dark ? "#f6f7f9" : "#191f29",
                    }}
                  >
                    {column.title}
                  </p>
                  <div className="flex flex-col items-start" style={{ gap: 8 }}>
                    {column.items.map(([label, href]) =>
                      href ? (
                        <a
                          key={label}
                          href={href}
                          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          style={{
                            fontFamily: bodyFont,
                            fontWeight: 400,
                            fontSize: 10,
                            lineHeight: "normal",
                            color: dark ? "#c5d0e4" : "#191f29",
                          }}
                        >
                          {label}
                        </a>
                      ) : (
                        <span
                          key={label}
                          style={{
                            fontFamily: bodyFont,
                            fontWeight: 400,
                            fontSize: 10,
                            lineHeight: "normal",
                            color: dark ? "#c5d0e4" : "#191f29",
                          }}
                        >
                          {label}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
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
