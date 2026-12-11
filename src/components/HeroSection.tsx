import { ArrowUpRight } from "lucide-react";
import { usePageTheme } from "../context/PageTheme";
import { DotGrid, SerifAccent, displayFont } from "./landing/frame";
import { WebAppLink } from "./WebAppLink";

const HERO_DEMO_VIDEO_ID = "q4hs91DaIyA";

export function HeroSection() {
  const { dark } = usePageTheme();
  return (
    <section id="hero" className={`relative overflow-hidden pt-16 ${dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}`}>
      <DotGrid dark={dark} />
      <div className="relative z-10 mx-auto grid max-w-6xl items-stretch gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:py-28">
        <div className="flex flex-col justify-center">
          <h1
            className={`max-w-xl text-5xl leading-[0.95] sm:text-6xl ${dark ? "text-[#f4f7ff]" : "text-[#0033ad]"}`}
            style={{ fontFamily: displayFont, fontWeight: 600 }}
          >
            Actionable Intelligence
            <br />
            <SerifAccent tone={dark ? "light" : "ink"}>When Lives Depend on It</SerifAccent>
          </h1>
          <p className={`mt-6 max-w-md text-sm leading-relaxed ${dark ? "text-[#c5d0e4]" : "text-[#3d4a63]"}`}>
            ResQLink transforms disaster response with AI-powered coordination,
            real-time intelligence, and seamless multi-agency collaboration —
            built for the communities that need it most.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WebAppLink className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#0033ad] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#00268a]">
              Open Web App
              <ArrowUpRight className="h-4 w-4" />
            </WebAppLink>
            <a
              href="#features"
              className={`inline-flex cursor-pointer items-center justify-center border px-6 py-3 text-sm transition-colors ${dark ? "border-[#3d4d6b] text-[#f6f7f9] hover:bg-[#1a2436]" : "border-[#c5d0e4] bg-white text-[#1a1814] hover:bg-[#e0eaff]"}`}
            >
              See How It Works
            </a>
          </div>
        </div>

        <aside className="relative w-full min-w-0 min-h-[14rem] lg:min-h-0">
          <div
            className={`relative aspect-video w-full overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.12)] lg:absolute lg:inset-0 lg:aspect-auto ${
              dark ? "ring-1 ring-[#2a3348]" : "ring-1 ring-[#d5deea]"
            }`}
          >
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${HERO_DEMO_VIDEO_ID}?rel=0`}
              title="ResQLink demo walkthrough"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </aside>
      </div>
    </section>
  );
}
