import { BatteryMedium, Bluetooth, Route } from "lucide-react";
import { usePageTheme } from "../context/PageTheme";
import { MeshHopVisualization } from "./MeshHopVisualization";
import { SerifAccent, bodyFont, displayFont } from "./landing/frame";

const hops = [
  ["01", "#e24a4a", "Citizen taps SOS — BLE broadcast begins"],
  ["02", "#5b92f5", "Signal hops through community mesh nodes"],
  ["03", "#5b92f5", "Relay nodes amplify and route to gateway"],
  ["04", "#5b92f5", "Rescue team dispatched — ETA sent back"],
];

const traits = [
  [Bluetooth, "Offline Mesh Networking", "BLE creates a device-to-device network — no cell towers or internet required."],
  [BatteryMedium, "Ultra-Low Power", "BLE 5.0 operates for hours on minimal battery, even during extended outages."],
  [Route, "Self-Healing Network", "Auto-reroutes signals when nodes go offline — resilient by design."],
];

function MeshColumnHeader({ title, body }: { title: string; body: string }) {
  return (
    <div className="w-full min-w-0">
      <h3
        className="mesh-band-col-title text-2xl leading-tight text-white"
        style={{ fontFamily: displayFont, fontWeight: 700 }}
      >
        {title}
      </h3>
      <p className="mt-2 text-sm leading-snug text-[#c5d0e4]" style={{ fontFamily: bodyFont }}>
        {body}
      </p>
    </div>
  );
}

export function PlatformOverview() {
  const { dark } = usePageTheme();

  return (
    <>
      <section id="platforms" className={`relative scroll-mt-20 overflow-hidden px-4 pt-[10px] pb-[106px] sm:px-6 ${dark ? "bg-[#0c1016] text-[#e7eefc]" : "bg-[#f4f7fb]"}`}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "url(/landing/footer-dot.svg)",
            backgroundSize: "9px 9px",
            opacity: dark ? 0.16 : 1,
          }}
        />
        <div className="relative mx-auto w-full max-w-[1181px]">
          <div className="ml-[5px] flex w-full max-w-[791px] flex-col items-start gap-4">
            <img src="/landing/resqpath-eyebrow.svg" alt="" width={32} height={1} />
            <h2
              className={dark ? "text-[#f4f7ff]" : "text-[#0033ad]"}
              style={{ fontFamily: displayFont, fontWeight: 600, fontSize: 40, letterSpacing: "-1px", lineHeight: "normal" }}
            >
              Introducing <span className={dark ? "text-[#ffe2e0]" : "text-[#e72218]"}>ResQPath</span>
            </h2>
            <p
              className={dark ? "text-[#c5d0e4]" : "text-[#546278]"}
              style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 16, lineHeight: "normal" }}
            >
              The route view combines a report pin with local terrain so a
              responder can see a blocked path. On this page it is a product
              screenshot, not a live flood forecast.
            </p>
          </div>
          <div
            className="relative mt-[44px] w-full"
            style={{ aspectRatio: "1181 / 714", containerType: "inline-size" }}
          >
            <div
              className="absolute top-0 left-0"
              style={{
                width: 1181,
                height: 714,
                padding: 10,
                transform: "scale(calc(100cqi / 1181px))",
                transformOrigin: "top left",
              }}
            >
              <div
                role="img"
                aria-label="ResQPath map preview. A route mark and pin sit on the still, with a Get nearest reports label. Not a live flood forecast."
                className="relative h-[694px] w-[1161px] overflow-hidden bg-white shadow-[0_4px_4px_rgba(0,0,0,0.25)]"
              >
                <div className="pointer-events-none absolute top-0 left-0 h-[694px] w-[1161px] overflow-hidden">
                  <img
                    src="/landing/resqpath-still.png"
                    alt=""
                    className="absolute max-w-none"
                    style={{ height: "105.48%", width: "102.98%", left: "-0.97%", top: "-2.31%" }}
                  />
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute top-0 left-0 h-[694px] w-[1161px]"
                  style={{
                    background:
                      "radial-gradient(ellipse 1354px 893px at 581px 347px, rgba(153,153,153,0) 0%, rgba(204,204,204,0.4) 50%, rgba(255,255,255,0.8) 100%)",
                  }}
                />
                <div aria-hidden className="absolute top-[401px] left-[467px] flex h-[64px] w-[130px] items-center justify-center">
                  <div className="-rotate-90">
                    <div className="relative h-[130px] w-[64px]">
                      <img src="/landing/resqpath-route.svg" alt="" className="absolute top-0 left-1/2 -translate-x-1/2" />
                    </div>
                  </div>
                </div>
                <img src="/landing/resqpath-pin.svg" alt="" className="absolute top-[428px] left-[466px]" />
                <div
                  aria-hidden
                  className="absolute top-[642px] left-[937px] flex w-[209px] items-center justify-center bg-[#0033ad] p-[10px] text-center text-white"
                  style={{ fontFamily: bodyFont, fontWeight: 500, fontSize: 16, letterSpacing: "-1.12px", lineHeight: "normal" }}
                >
                  Get nearest reports
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="mesh" className="bg-[#0c1016] px-4 py-20 text-[#e7eefc] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-4">
          <h2
            className="max-w-3xl text-4xl leading-[1.05] text-[#f4f7ff] sm:text-5xl"
            style={{ fontFamily: displayFont, fontWeight: 600 }}
          >
            Communication, <SerifAccent tone="light">Without Towers</SerifAccent>
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#c5d0e4]">
            When cellular infrastructure fails, the Android thesis client is
            designed to bridge phones with Bluetooth Low Energy. That build
            stays a private thesis archive. The public web app does not run
            the mesh.
          </p>
        </div>
        <MeshHopVisualization />
        <div className="mx-auto mt-8 max-w-6xl border border-[#2a3348] py-12">
          <div className="flex flex-col gap-8 lg:gap-6">
            <div className="mesh-band-headers grid grid-cols-1 items-start gap-8 border-b border-[#2a3348] pb-8 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[#2a3348]">
              <div className="min-w-0 px-8 sm:px-12 lg:pr-10">
                <MeshColumnHeader
                  title="From SOS to Rescue in 4 Hops"
                  body="Each phone relays the signal forward, bypassing destroyed cell towers."
                />
              </div>
              <div className="min-w-0 border-t border-[#2a3348] px-8 sm:px-12 lg:border-t-0 lg:pl-10">
                <MeshColumnHeader
                  title="Infrastructure-Independent Design"
                  body="Purpose-built for Philippine disasters where typhoons destroy cell towers and power grids."
                />
              </div>
            </div>
            <div className="mesh-band-body grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[#2a3348]">
              <div className="min-w-0 px-8 sm:px-12 lg:pr-10">
                <ol className="m-0 flex list-none flex-col gap-4">
                  {hops.map(([step, color, label]) => (
                    <li
                      key={step}
                      className="flex min-h-12 items-center gap-4 sm:min-h-14"
                    >
                      <span
                        className="flex size-12 shrink-0 items-center justify-center text-[11px] text-white sm:size-14"
                        style={{ background: color, fontFamily: bodyFont }}
                      >
                        {step}
                      </span>
                      <span className="text-sm leading-snug text-[#f4f7ff]" style={{ fontFamily: bodyFont }}>
                        {label}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="min-w-0 border-t border-[#2a3348] px-8 sm:px-12 lg:border-t-0 lg:pl-10">
                <ul className="m-0 flex list-none flex-col gap-4">
                  {traits.map(([Icon, title, body]) => (
                    <li key={title} className="flex min-h-12 gap-4 sm:min-h-14">
                      <span
                        className="flex size-12 shrink-0 items-center justify-center self-start bg-[#3d77f5] text-white sm:size-14"
                        aria-hidden
                      >
                        <Icon className="size-5 sm:size-6" strokeWidth={2.25} />
                      </span>
                      <div className="min-w-0 flex-1 self-center">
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
          </div>
        </div>
      </section>
    </>
  );
}
