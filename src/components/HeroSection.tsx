import { ArrowUpRight } from "lucide-react";
import { usePageTheme } from "../context/PageTheme";
import { WEB_APP_URL } from "../utils/availability";
import { DotGrid, SerifAccent, displayFont } from "./landing/frame";

export function HeroSection() {
  const { dark } = usePageTheme();
  return (
    <section id="hero" className={`relative overflow-hidden pt-16 ${dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}`}>
      <DotGrid dark={dark} />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-28">
        <div>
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
            <a
              href="#dashboard"
              className="inline-flex items-center justify-center gap-2 bg-[#0033ad] px-6 py-3 text-sm font-medium text-white"
            >
              Explore Simulated Demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className={`inline-flex items-center justify-center border px-6 py-3 text-sm ${dark ? "border-[#3d4d6b] text-[#f6f7f9]" : "border-[#c5d0e4] bg-white text-[#1a1814]"}`}
            >
              See How It Works
            </a>
          </div>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-4 inline-flex text-sm underline-offset-4 hover:underline ${dark ? "text-[#c5d0e4]" : "text-[#3d4a63]"}`}
          >
            Open Web App
          </a>
        </div>

        <aside>
          <img
            src="/landing/hero-plan.png"
            alt="Simulated risk-plan card from the product frame. It does not check a live location or send an SOS."
            className="w-full"
          />
          <p className={`mt-3 text-xs leading-relaxed ${dark ? "text-[#97a6bf]" : "text-[#5c6b84]"}`}>
            Simulated preview. This card does not check a live location and it
            does not send an SOS.
          </p>
        </aside>
      </div>
    </section>
  );
}
