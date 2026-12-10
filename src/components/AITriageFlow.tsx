import { usePageTheme } from "../context/PageTheme";
import { Display, PhoneShot, SerifAccent, displayFont } from "./landing/frame";

const pillars = [
  ["/landing/icon-mesh.png", "h-[120px] w-[120px]", "BLE Mesh Network", "Device-to-device comms without infrastructure"],
  ["/landing/icon-triage.png", "h-[120px] w-[144px]", "AI Triage Engine", "On-device priority ranking for reports"],
  ["/landing/icon-matching.png", "h-[120px] w-[155px]", "Smart Matching", "Rescuer-to-incident assignment in the demo"],
];

const steps = [
  ["01", "/landing/screen-report.png", "Report Submission", "One-tap reporting captures GPS, photos, and severity. Demo reports stay on the device."],
  ["02", "/landing/screen-summary.png", "AI Summarization", "The on-device model turns a report into a short briefing with a severity class."],
  ["03", "/landing/screen-rerank.png", "Smart Reranking", "The demo orders incidents by severity and proximity. It does not dispatch a live team."],
];

export function AITriageFlow() {
  const { dark } = usePageTheme();

  return (
    <section className={dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}>
      <div className="bg-[#0e131b] px-4 py-[88px] text-[#f6f7f9] sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-12 lg:flex-row lg:items-center">
          <div className="flex w-full max-w-[558px] shrink-0 flex-col gap-6">
            <p className="flex items-center gap-4 text-base font-medium tracking-[-0.8px]">
              <span className="h-px w-8 bg-[#97b6f7]" />
              <span className="bg-gradient-to-r from-[#97b6f7] to-[#fdd4d2] bg-clip-text text-transparent uppercase">
                Powerful features
              </span>
            </p>
            <Display tone="light" className="text-[40px] tracking-[-1px]">
              Smart, Resilient, <SerifAccent tone="light">and Reliable</SerifAccent>
            </Display>
            <p className="text-base leading-normal text-[#f6f7f9]">
              Built for resilience with mesh networking and on-device decision
              making. When towers fall and grids fail, the thesis client is
              designed to keep a report moving.
            </p>
          </div>
          <div className="grid w-full flex-1 grid-cols-3 gap-9">
            {pillars.map(([image, size, title, body]) => (
              <article key={title} className="flex flex-col gap-4 text-center">
                <div className="flex flex-col items-center gap-3">
                  <img src={image} alt="" className={`${size} object-contain`} />
                  <h3 className="text-xs font-medium text-[#f6a6a2]">{title}</h3>
                  <p className="-mt-2 text-[10px] leading-normal text-[#c3cad5]">{body}</p>
                </div>
                <div className="h-px w-full bg-[#3d4d6b]" />
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className={`px-4 py-20 sm:px-6 ${dark ? "bg-[#0e131b] text-[#f6f7f9]" : "bg-[#f4f7fb] text-[#191f29]"}`}>
        <div className="mx-auto max-w-6xl">
          <Display tone={dark ? "light" : "ink"}>
            Actionable <SerifAccent tone={dark ? "light" : "ink"}>Intelligence</SerifAccent>
          </Display>
          <p className={`mt-4 max-w-2xl text-sm leading-relaxed ${dark ? "text-[#c5d0e4]" : "text-[#3d4a63]"}`}>
            Product screenshots from the design frame. The public web app runs
            this as Demo on the device. It does not file a live emergency.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-16 lg:flex-row lg:items-start lg:gap-20">
            {steps.map(([step, image, title, body]) => (
              <figure key={title} className="flex w-[250px] flex-col items-center gap-12">
                <span className="rounded-full border border-[#97b6f7] bg-[#e0eaff] px-4 py-2 text-xs text-[#191f29]">
                  STEP {step}
                </span>
                <PhoneShot
                  screen={image}
                  alt={`${title} phone preview. Simulated product screen.`}
                  className="w-[185px]"
                />
                <figcaption className="text-center">
                  <p className="text-xl tracking-[-0.5px]" style={{ fontFamily: displayFont, fontWeight: 700 }}>
                    {title}
                  </p>
                  <p className={`mt-2 text-xs leading-normal ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`}>
                    {body}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
