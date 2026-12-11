import resqLinkLogo from "../assets/logos/resqlink-android-icon-adaptive.png";
import { usePageTheme } from "../context/PageTheme";
import { Display, PhoneShot, SerifAccent, displayFont, numberFont } from "./landing/frame";

const features = [
  {
    number: "01",
    title: "Instant SOS Reporting",
    body: "One-tap emergency reporting with GPS location and AI severity assessment.",
    image: "/landing/screen-feature-1.png",
  },
  {
    number: "02",
    title: "Grab-Style SOS Matching",
    body: "Citizens broadcast their location while nearby rescuers self-assign in the demo.",
    image: "/landing/screen-feature-2.png",
  },
  {
    number: "03",
    title: "Smart Resource Allocation",
    body: "AI-driven assignment of teams and supplies based on proximity and availability.",
    image: "/landing/screen-feature-3.png",
  },
  {
    number: "04",
    title: "Multi-Agency Coordination",
    body: "Unified dashboard for collaboration between fire, police, medical, and LGUs.",
    image: "/landing/screen-feature-4.png",
  },
];

const featureBezel = {
  left: "-11.27%",
  top: "-4.37%",
  width: "119.66%",
  height: "106.64%",
};

export function FeaturesShowcase() {
  const { dark } = usePageTheme();
  const ink = dark ? "text-[#f6f7f9]" : "text-[#191f29]";
  return (
    <section id="features" className={dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}>
      <div
        className="px-4 py-12 sm:px-6 lg:py-16"
        style={{
          background: dark
            ? "linear-gradient(180deg, #0e131b 0%, #121a2e 27.4%)"
            : "linear-gradient(180deg, #F6F7F9 0%, #EBF1FF 27.4%)",
        }}
      >
        <div className="relative isolate mx-auto max-w-6xl">
          <div className="flex max-w-[641px] flex-col items-start gap-4">
            <Display tone={dark ? "light" : "ink"} className="feature-display tracking-[-0.025em]">
              Every Feature Designed <SerifAccent tone={dark ? "light" : "ink"}>to Save Lives</SerifAccent>
            </Display>
            <p className={`text-xs leading-4 ${ink}`}>
              Smart, resilient, and reliable — built with mesh networking and
              AI-powered decision making.
            </p>
          </div>
          <div className="relative mt-8 overflow-visible pb-8 lg:pb-24">
            <div className="pointer-events-none absolute inset-0 z-0 hidden lg:block" aria-hidden>
              {features.map((feature, index) => (
                <div
                  key={feature.number}
                  data-feature-phone
                  className="absolute flex items-center justify-center"
                  style={{
                    left: ["11.979%", "35.711%", "59.445%", "83.178%"][index],
                    top: 44,
                    width: "20.868%",
                    aspectRatio: "240.401 / 370.302",
                  }}
                >
                  <PhoneShot
                    screen={feature.image}
                    alt=""
                    bezel={featureBezel}
                    className="opacity-25"
                    style={{ width: "65.507%", aspectRatio: "157.46 / 341.17", transform: "rotate(15deg)" }}
                  />
                </div>
              ))}
            </div>
            <div className={`feature-cards relative z-10 grid bg-gradient-to-r sm:grid-cols-2 ${dark ? "from-[#1a274480] to-transparent" : "from-[#e0eaffb3] to-[#e0eaff00]"}`}>
              {features.map((feature) => (
                <article key={feature.number} className={`relative flex min-h-[324px] flex-col gap-5 overflow-hidden border p-8 ${dark ? "border-[#3d4d6b]" : "border-[#191f29]"}`}>
                  <PhoneShot
                    screen={feature.image}
                    alt=""
                    bezel={featureBezel}
                    className="pointer-events-none absolute z-0 opacity-25 lg:hidden"
                    style={{ top: 72, right: "-10%", width: "42%", aspectRatio: "157.46 / 341.17", transform: "rotate(15deg)" }}
                  />
                  <div className="relative z-10 flex h-[59px] items-center justify-between">
                    <img src={resqLinkLogo} alt="" className="h-8 w-8" />
                    <span className={`text-[40px] leading-[59px] ${ink}`} style={{ fontFamily: numberFont }}>
                      {feature.number}
                    </span>
                  </div>
                  <h3
                    className={`relative z-10 text-[20px] leading-[27px] tracking-[-0.025em] ${ink}`}
                    style={{ fontFamily: displayFont, fontWeight: 700 }}
                  >
                    {feature.title}
                  </h3>
                  <p className={`relative z-10 text-[10px] leading-[13px] ${ink}`}>{feature.body}</p>
                  <div className={`relative z-10 h-px w-full ${dark ? "bg-[#3d4d6b]" : "bg-[#546278]"}`} />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
