import sdg11Logo from "../assets/logos/sdg/E_WEB_11.png";
import sdg13Logo from "../assets/logos/sdg/E_WEB_13.png";
import { usePageTheme } from "../context/PageTheme";
import { Display, SerifAccent, displayFont } from "./landing/frame";

const goals = [
  {
    number: "11",
    title: "Sustainable Cities and Communities",
    logo: sdg11Logo,
    body: "ResQLink's AI triage and offline-first design are built to shorten the path from a report to a responder, including when the network is down.",
    targets: [
      "On-device triage for the reports a citizen files",
      "Mesh is the offline path in the thesis client",
      "The public demo reaches a browser without a store install",
    ],
  },
  {
    number: "13",
    title: "Climate Action",
    logo: sdg13Logo,
    body: "The platform frames flood and storm response for Philippine communities. This page does not claim a live emergency deployment.",
    targets: [
      "Citizen, rescuer, and LGU views of the same incident",
      "A route illustration for blocked paths",
      "The mesh design assumes towers can fail",
    ],
  },
];

export function SDGSection() {
  const { dark } = usePageTheme();
  return (
    <div id="sdg" className="mx-auto max-w-6xl">
      <div className="text-center">
        <Display tone={dark ? "light" : "ink"}>
          Measurable Impact, <SerifAccent tone={dark ? "light" : "ink"}>Global Resilience</SerifAccent>
        </Display>
        <p className={`mx-auto mt-4 max-w-2xl text-sm leading-relaxed ${dark ? "text-[#c5d0e4]" : "text-[#5c574e]"}`}>
          ResQLink sits under SDG 11 and SDG 13. The statements below describe
          the product. They are not a count of lives saved or communities served.
        </p>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {goals.map((goal) => (
          <article
            key={goal.number}
            className={`border p-8 sm:p-12 ${dark ? "border-[#2a3348] bg-[#121826]" : "border-[#191f29]/15 bg-white"}`}
          >
            <div className="flex items-start gap-6">
              <img src={goal.logo} alt="" className="h-24 w-24 shrink-0 object-cover sm:h-32 sm:w-32" />
              <div>
                <h3 className={`text-2xl ${dark ? "text-[#f6f7f9]" : "text-[#191f29]"}`} style={{ fontFamily: displayFont, fontWeight: 700 }}>
                  <span className={`mr-2 ${dark ? "text-[#97b6f7]" : "text-[#0033ad]"}`}>{goal.number}</span>
                  {goal.title}
                </h3>
                <p className={`mt-4 text-sm leading-relaxed ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`}>{goal.body}</p>
              </div>
            </div>
            <div className={`my-8 h-px ${dark ? "bg-[#3d4d6b]" : "bg-[#191f29]"}`} />
            <p className={`text-[11px] font-medium tracking-[0.16em] uppercase ${dark ? "text-[#97a6bf]" : "text-[#546278]"}`}>Key targets</p>
            <ul className="mt-4 space-y-3">
              {goal.targets.map((target) => (
                <li key={target} className={`flex items-center gap-3 text-sm ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`}>
                  <span className={`h-px w-4 shrink-0 ${dark ? "bg-[#97b6f7]" : "bg-[#191f29]"}`} />
                  {target}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
