import { usePageTheme } from "../context/PageTheme";
import { Display, SerifAccent, bodyFont, displayFont } from "./landing/frame";

const hops = [
  ["01", "#e24a4a", "Citizen taps SOS — BLE broadcast begins"],
  ["02", "#5b92f5", "Signal hops through community mesh nodes"],
  ["03", "#5b92f5", "Relay nodes amplify and route to gateway"],
  ["04", "#5b92f5", "Rescue team dispatched — ETA sent back"],
];

const traits = [
  ["Offline Mesh Networking", "BLE creates a device-to-device network — no cell towers or internet required."],
  ["Ultra-Low Power", "BLE 5.0 operates for hours on minimal battery, even during extended outages."],
  ["Self-Healing Network", "Auto-reroutes signals when nodes go offline — resilient by design."],
];

export function PlatformOverview() {
  const { dark } = usePageTheme();

  return (
    <>
      <section id="platforms" className={`px-4 py-20 sm:px-6 ${dark ? "bg-[#0c1016] text-[#e7eefc]" : "bg-[#f4f7fb]"}`}>
        <div className="mx-auto max-w-6xl">
          <Display tone={dark ? "light" : "ink"}>
            Introducing <SerifAccent tone={dark ? "light" : "ink"} italic={false}>ResQPath</SerifAccent>
          </Display>
          <p className={`mt-4 max-w-xl text-sm leading-relaxed ${dark ? "text-[#c5d0e4]" : "text-[#3d4a63]"}`}>
            The route view combines a report pin with local terrain so a
            responder can see a blocked path. On this page it is a product
            screenshot, not a live flood forecast.
          </p>
          <img
            src="/landing/resqpath-map.png"
            alt="ResQPath map preview with a route between two points. Not a live flood forecast."
            className="mt-8 w-full"
          />
        </div>
      </section>

      <section id="mesh" className="bg-[#0c1016] px-4 py-20 text-[#e7eefc] sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <h2
            className="text-4xl leading-[1.05] text-[#f4f7ff] sm:text-5xl"
            style={{ fontFamily: displayFont, fontWeight: 600 }}
          >
            Communication, <SerifAccent tone="light">Without Towers</SerifAccent>
          </h2>
          <p className="text-sm leading-relaxed text-[#c5d0e4]">
            When cellular infrastructure fails, the Android thesis client is
            designed to bridge phones with Bluetooth Low Energy. That build
            stays a private thesis archive. The public web app does not run
            the mesh.
          </p>
        </div>
        <img
          src="/landing/mesh-diagram.png"
          alt="Dark mesh preview. An SOS origin hops through relay phones to a responder gateway."
          className="mx-auto mt-10 w-full max-w-6xl"
        />
        <div className="mx-auto mt-8 grid max-w-6xl lg:grid-cols-2">
          <div className="px-6 py-10 sm:px-12 sm:py-12">
            <h3 className="text-2xl text-white" style={{ fontFamily: displayFont, fontWeight: 700 }}>
              From SOS to Rescue in 4 Hops
            </h3>
            <p className="mt-2 max-w-md text-sm leading-snug text-[#c5d0e4]" style={{ fontFamily: bodyFont }}>
              Each phone relays the signal forward, bypassing destroyed cell towers.
            </p>
            <ol className="mt-6 space-y-3">
              {hops.map(([step, color, label]) => (
                <li key={step} className="flex items-center gap-3">
                  <span
                    className="flex size-6 shrink-0 items-center justify-center rounded-full text-[10px] text-white"
                    style={{ background: color, fontFamily: bodyFont }}
                  >
                    {step}
                  </span>
                  <span className="text-sm text-[#f4f7ff]" style={{ fontFamily: bodyFont }}>
                    {label}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="border-t border-[#2a3348] px-6 py-10 sm:px-12 sm:py-12 lg:border-t-0 lg:border-l">
            <h3 className="text-2xl text-white" style={{ fontFamily: displayFont, fontWeight: 700 }}>
              Infrastructure-Independent Design
            </h3>
            <p className="mt-2 max-w-md text-sm leading-snug text-[#c5d0e4]" style={{ fontFamily: bodyFont }}>
              Purpose-built for Philippine disasters where typhoons destroy cell towers and power grids.
            </p>
            <ul className="mt-6 space-y-4">
              {traits.map(([title, body]) => (
                <li key={title} className="flex items-center gap-4">
                  <span className="size-8 shrink-0 rounded-full bg-[#5b92f5]" aria-hidden />
                  <div>
                    <p className="text-[11px] tracking-[0.14em] text-[#f4f7ff] uppercase" style={{ fontFamily: bodyFont }}>
                      {title}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-[#c5d0e4]" style={{ fontFamily: bodyFont }}>
                      {body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
