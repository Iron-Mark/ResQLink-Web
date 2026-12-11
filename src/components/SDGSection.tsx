import type { CSSProperties, ReactNode } from "react";
import { usePageTheme } from "../context/PageTheme";
import { bodyFont, displayFont } from "./landing/frame";

const goals = [
  {
    number: "11",
    numberSrc: "/landing/sdg-num-11.svg",
    numberWidth: 30,
    tile: "/landing/sdg-11.png",
    tileAlt: "Sustainable Development Goal 11",
    title: (
      <>
        Sustainable Cities
        <br />
        and Communities
      </>
    ),
    body: (
      <>
        ResQLink's AI triage and mesh networking{" "}
        <strong className="sdg-accent">directly reduce casualties</strong> by
        cutting response times and maintaining connectivity when infrastructure fails.
      </>
    ),
    targets: [
      "AI-powered triage reduces average response time by 48%",
      "BLE mesh maintains connectivity with zero infrastructure",
      "Offline-first design reaches the most vulnerable communities",
    ],
    light: {
      card: "#FEFDF5",
      border: "#49462C",
      well: "#FDF8D8",
      ink: "#49462C",
      body: "#191F29",
      accent: "#7D7531",
      rule: "#191F29",
      numberSrc: "/landing/sdg-num-11.svg",
    },
    dark: {
      card: "#17150f",
      border: "#8a8156",
      well: "#2a2614",
      ink: "#FDF8D8",
      body: "#E7E1C8",
      accent: "#E4D48A",
      rule: "#E7E1C8",
      numberSrc: "/landing/sdg-num-11-dark.svg",
    },
  },
  {
    number: "13",
    numberSrc: "/landing/sdg-num-13.svg",
    numberWidth: 37,
    tile: "/landing/sdg-13.png",
    tileAlt: "Sustainable Development Goal 13",
    title: "Climate Action",
    body: (
      <>
        Real-time disaster coordination and predictive analytics{" "}
        <strong className="sdg-accent">strengthen community resilience</strong>{" "}
        across the Philippine archipelago.
      </>
    ),
    targets: [
      "Multi-agency coordination platform for 2,400+ communities",
      "Real-time hazard monitoring with predictive analytics",
      "Self-healing mesh network adapts to infrastructure loss",
    ],
    light: {
      card: "#E8F7ED",
      border: "#1B4720",
      well: "#C8E6CB",
      ink: "#1B4720",
      body: "#191F29",
      accent: "#2E7D32",
      rule: "#191F29",
      numberSrc: "/landing/sdg-num-13.svg",
    },
    dark: {
      card: "#0f1c14",
      border: "#3d8f48",
      well: "#163322",
      ink: "#C8E6CB",
      body: "#D7EBD9",
      accent: "#8FD49A",
      rule: "#D7EBD9",
      numberSrc: "/landing/sdg-num-13-dark.svg",
    },
  },
];

export function SDGSection() {
  const { dark } = usePageTheme();
  return (
    <div
      id="sdg"
      style={{
        background: dark ? "#0e131b" : "linear-gradient(180deg, #F6F7F9 0%, #EBF1FF 27.4%)",
        padding: "72px max(24px, calc((100% - 1152px) / 2))",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1152px] flex-col items-start" style={{ gap: 32 }}>
        <div className="flex w-full flex-col items-center" style={{ gap: 16 }}>
          <h2
            className="flex w-full flex-col items-center gap-0.5 text-center"
            style={{
              margin: 0,
              fontFamily: displayFont,
              fontWeight: 600,
              fontSize: 40,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: dark ? "#97b6f7" : "#0033AD",
            }}
          >
            <span>Measurable Impact,</span>
            <span style={{ fontWeight: 700, fontStyle: "italic", color: dark ? "#ee5f58" : "#E72218" }}>
              Global Resilience
            </span>
          </h2>
          <p
            style={{
              margin: 0,
              width: "min(600px, 100%)",
              fontFamily: bodyFont,
              fontWeight: 400,
              fontSize: 12,
              lineHeight: "18px",
              textAlign: "center",
              color: dark ? "#c5d0e4" : "#191F29",
            }}
          >
            ResQLink directly contributes to achieving the UN's Sustainable Development Goals for
            disaster resilience and climate adaptation. Every feature is measured against real-world
            outcomes.
          </p>
        </div>
        <div className="flex w-full flex-col items-stretch justify-center lg:flex-row lg:items-center" style={{ gap: 24 }}>
          {goals.map((goal) => {
            const tone = dark ? goal.dark : goal.light;
            const copy: CSSProperties = {
              fontFamily: bodyFont,
              fontWeight: 400,
              fontSize: 12,
              lineHeight: "16px",
              color: tone.body,
            };
            return (
            <article
              key={goal.number}
              className="sdg-card box-border flex w-full flex-col items-start lg:min-h-[380px] lg:flex-1"
              style={{
                background: tone.card,
                border: `1px solid ${tone.border}`,
                gap: 24,
                "--sdg-accent": tone.accent,
              } as CSSProperties}
            >
              <div className="flex w-full items-start" style={{ gap: 12 }}>
                <div
                  className="box-border flex shrink-0 items-center justify-center"
                  style={{
                    width: 128,
                    height: 128,
                    boxSizing: "border-box",
                    padding: 4,
                    background: tone.well,
                  }}
                >
                  <img src={goal.tile} alt={goal.tileAlt} width={120} height={120} style={{ objectFit: "cover" }} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col items-start" style={{ gap: 12 }}>
                  <div className="flex w-full items-start" style={{ gap: 12 }}>
                    <img src={tone.numberSrc} alt={goal.number} width={goal.numberWidth} height={32} />
                    <h3
                      style={{
                        margin: 0,
                        flex: 1,
                        fontFamily: displayFont,
                        fontWeight: 700,
                        fontSize: 24,
                        lineHeight: "28px",
                        letterSpacing: "-0.025em",
                        color: tone.ink,
                      }}
                    >
                      {goal.title as ReactNode}
                    </h3>
                  </div>
                  <p style={{ ...copy, lineHeight: "18px", margin: 0 }}>{goal.body}</p>
                </div>
              </div>
              <div aria-hidden style={{ width: "100%", height: 0, borderTop: `1px solid ${tone.border}` }} />
              <div className="flex flex-col items-start" style={{ gap: 16 }}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: bodyFont,
                    fontWeight: 700,
                    fontSize: 12,
                    lineHeight: "16px",
                    textTransform: "uppercase",
                    color: tone.ink,
                  }}
                >
                  Key targets
                </p>
                <ul className="m-0 flex list-none flex-col items-start p-0" style={{ gap: 8 }}>
                  {goal.targets.map((target) => (
                    <li key={target} className="flex items-center" style={{ gap: 8 }}>
                      <span aria-hidden style={{ width: 16, height: 0, borderTop: `1px solid ${tone.rule}` }} />
                      <span style={copy}>{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
