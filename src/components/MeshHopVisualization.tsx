import { useEffect, useId, useMemo, useState } from "react";
import { bodyFont, numberFont } from "./landing/frame";

type NodeKind = "sos" | "mesh" | "relay" | "gateway";

type MeshNode = {
  id: string;
  x: number;
  y: number;
  kind: NodeKind;
  label?: string;
};

/** ViewBox matches the old 1440×500 recording still. */
const VB_W = 1440;
const VB_H = 500;

const PATH_IDS = ["sos", "r1", "m1", "r2", "m2", "gw"] as const;

const NODES: MeshNode[] = [
  { id: "sos", x: 168, y: 268, kind: "sos", label: "SOS ORIGIN" },
  { id: "r1", x: 372, y: 188, kind: "relay", label: "RELAY 1" },
  { id: "idle-a", x: 298, y: 356, kind: "mesh" },
  { id: "idle-b", x: 456, y: 312, kind: "mesh" },
  { id: "m1", x: 548, y: 236, kind: "mesh" },
  { id: "idle-c", x: 620, y: 148, kind: "mesh" },
  { id: "idle-d", x: 688, y: 340, kind: "mesh" },
  { id: "r2", x: 760, y: 210, kind: "relay", label: "RELAY 2" },
  { id: "idle-e", x: 842, y: 292, kind: "mesh" },
  { id: "m2", x: 948, y: 248, kind: "mesh" },
  { id: "idle-f", x: 1020, y: 168, kind: "mesh" },
  { id: "idle-g", x: 1088, y: 330, kind: "mesh" },
  { id: "gw", x: 1228, y: 248, kind: "gateway", label: "RESPONDER GATEWAY" },
];

const LEGEND: { kind: NodeKind | "path"; label: string }[] = [
  { kind: "sos", label: "SOS ORIGIN" },
  { kind: "mesh", label: "MESH NODE (PHONE)" },
  { kind: "relay", label: "RELAY NODE" },
  { kind: "gateway", label: "RESPONDER GATEWAY" },
  { kind: "path", label: "SIGNAL PATH" },
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function pathPoints() {
  return PATH_IDS.map((id) => {
    const n = nodeById(id);
    return `${n.x},${n.y}`;
  }).join(" ");
}

function hopSegments() {
  const pts = PATH_IDS.map((id) => nodeById(id));
  return pts.slice(0, -1).map((from, i) => ({
    from,
    to: pts[i + 1],
    index: i,
  }));
}

export function MeshHopVisualization() {
  const uid = useId().replace(/:/g, "");
  const gridId = `mesh-grid-${uid}`;
  const glowId = `mesh-glow-${uid}`;
  const [activeHop, setActiveHop] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const segments = useMemo(() => hopSegments(), []);
  const poly = useMemo(() => pathPoints(), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setActiveHop(segments.length);
      return;
    }
    setActiveHop(0);
    const id = window.setInterval(() => {
      setActiveHop((hop) => (hop >= segments.length ? 0 : hop + 1));
    }, 900);
    return () => window.clearInterval(id);
  }, [reduceMotion, segments.length]);

  const litThrough = reduceMotion ? segments.length : activeHop;
  const pulseAt =
    litThrough <= 0
      ? nodeById("sos")
      : litThrough >= segments.length
        ? nodeById("gw")
        : segments[litThrough - 1].to;

  return (
    <figure
      className="-mx-4 mt-10 block w-[calc(100%+2rem)] max-w-none sm:-mx-6 sm:w-[calc(100%+3rem)]"
      aria-label="Animated BLE mesh preview. An SOS origin hops through relay phones to a responder gateway. Illustration only — the public web app does not run the mesh."
    >
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="block h-auto w-full bg-[#0a0e14]"
        role="img"
        aria-hidden
      >
        <defs>
          <pattern id={gridId} width="48" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="rgba(151,182,247,0.08)"
              strokeWidth="1"
            />
          </pattern>
          <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width={VB_W} height={VB_H} fill={`url(#${gridId})`} />

        <text
          x="48"
          y="42"
          fill="rgba(197,208,228,0.45)"
          style={{ fontFamily: numberFont, fontSize: 12, letterSpacing: "0.08em" }}
        >
          [THESIS ARCHIVE] // BAYANIHAN PROTOCOL v2.0
        </text>
        <text
          x="48"
          y="62"
          fill="rgba(197,208,228,0.35)"
          style={{ fontFamily: numberFont, fontSize: 11 }}
        >
          HOPS {Math.min(litThrough, segments.length)} / {segments.length} · BLE MESH ILLUSTRATION
        </text>

        {/* Idle mesh edges */}
        <g stroke="rgba(90,110,140,0.35)" strokeWidth="1.25" fill="none">
          <line x1={298} y1={356} x2={372} y2={188} />
          <line x1={456} y1={312} x2={548} y2={236} />
          <line x1={620} y1={148} x2={760} y2={210} />
          <line x1={688} y1={340} x2={760} y2={210} />
          <line x1={842} y1={292} x2={948} y2={248} />
          <line x1={1020} y1={168} x2={1228} y2={248} />
          <line x1={1088} y1={330} x2={1228} y2={248} />
        </g>

        {/* Full path (dim) */}
        <polyline
          points={poly}
          fill="none"
          stroke="rgba(226,74,74,0.22)"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Lit path segments */}
        {segments.map((seg, i) => {
          const on = i < litThrough;
          return (
            <line
              key={`${seg.from.id}-${seg.to.id}`}
              x1={seg.from.x}
              y1={seg.from.y}
              x2={seg.to.x}
              y2={seg.to.y}
              stroke={on ? "#e24a4a" : "transparent"}
              strokeWidth="3.5"
              strokeLinecap="round"
              filter={on ? `url(#${glowId})` : undefined}
              style={{
                transition: reduceMotion ? undefined : "stroke 0.35s ease",
              }}
            />
          );
        })}

        {/* Traveling packet */}
        {!reduceMotion && litThrough > 0 && litThrough <= segments.length && (
          <circle
            cx={pulseAt.x}
            cy={pulseAt.y}
            r="7"
            fill="#ff7a6e"
            filter={`url(#${glowId})`}
          >
            <animate
              attributeName="r"
              values="5;9;5"
              dur="0.9s"
              repeatCount="indefinite"
            />
          </circle>
        )}

        {NODES.map((node) => {
          const onPath = PATH_IDS.includes(node.id as (typeof PATH_IDS)[number]);
          const pathIndex = PATH_IDS.indexOf(node.id as (typeof PATH_IDS)[number]);
          const lit = onPath && pathIndex <= litThrough;
          return (
            <g key={node.id}>
              {node.kind === "sos" && (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="34"
                    fill="rgba(226,74,74,0.12)"
                    stroke="#e24a4a"
                    strokeWidth="2"
                    filter={`url(#${glowId})`}
                  />
                  <circle cx={node.x} cy={node.y} r="22" fill="#e24a4a" />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fill="#fff"
                    style={{ fontFamily: bodyFont, fontSize: 13, fontWeight: 700 }}
                  >
                    SOS
                  </text>
                </>
              )}
              {node.kind === "gateway" && (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r="34"
                    fill="rgba(52,211,153,0.12)"
                    stroke="#34d399"
                    strokeWidth="2"
                    filter={lit ? `url(#${glowId})` : undefined}
                  />
                  <circle cx={node.x} cy={node.y} r="22" fill="#059669" />
                  <text
                    x={node.x}
                    y={node.y + 5}
                    textAnchor="middle"
                    fill="#ecfdf5"
                    style={{ fontFamily: bodyFont, fontSize: 13, fontWeight: 700 }}
                  >
                    GW
                  </text>
                </>
              )}
              {(node.kind === "mesh" || node.kind === "relay") && (
                <>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.kind === "relay" ? 14 : 10}
                    fill={lit ? "rgba(226,74,74,0.2)" : "rgba(20,28,40,0.9)"}
                    stroke={lit ? "#e24a4a" : "rgba(151,182,247,0.45)"}
                    strokeWidth={node.kind === "relay" ? 2 : 1.5}
                  />
                  {node.kind === "relay" && (
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r="4"
                      fill={lit ? "#ff7a6e" : "rgba(197,208,228,0.55)"}
                    />
                  )}
                </>
              )}
              {node.label && (
                <text
                  x={node.x}
                  y={node.y + (node.kind === "mesh" ? 28 : 52)}
                  textAnchor="middle"
                  fill={
                    node.kind === "sos"
                      ? "#e24a4a"
                      : node.kind === "gateway"
                        ? "#34d399"
                        : "rgba(197,208,228,0.55)"
                  }
                  style={{ fontFamily: numberFont, fontSize: 11, letterSpacing: "0.06em" }}
                >
                  {node.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <g transform="translate(1088, 28)">
          <rect
            width="304"
            height="148"
            fill="rgba(10,14,20,0.88)"
            stroke="rgba(61,77,107,0.9)"
            strokeWidth="1"
          />
          {LEGEND.map((item, i) => {
            const y = 28 + i * 24;
            return (
              <g key={item.label} transform={`translate(18, ${y})`}>
                {item.kind === "sos" && (
                  <circle cx="8" cy="0" r="7" fill="#e24a4a" />
                )}
                {item.kind === "mesh" && (
                  <circle
                    cx="8"
                    cy="0"
                    r="6"
                    fill="rgba(20,28,40,0.9)"
                    stroke="rgba(151,182,247,0.55)"
                    strokeWidth="1.5"
                  />
                )}
                {item.kind === "relay" && (
                  <>
                    <circle
                      cx="8"
                      cy="0"
                      r="7"
                      fill="rgba(20,28,40,0.9)"
                      stroke="rgba(151,182,247,0.55)"
                      strokeWidth="1.5"
                    />
                    <circle cx="8" cy="0" r="2.5" fill="rgba(197,208,228,0.7)" />
                  </>
                )}
                {item.kind === "gateway" && (
                  <circle cx="8" cy="0" r="7" fill="#059669" stroke="#34d399" strokeWidth="1.5" />
                )}
                {item.kind === "path" && (
                  <line
                    x1="0"
                    y1="0"
                    x2="16"
                    y2="0"
                    stroke="#e24a4a"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                )}
                <text
                  x="28"
                  y="4"
                  fill="rgba(244,247,255,0.85)"
                  style={{ fontFamily: numberFont, fontSize: 11, letterSpacing: "0.04em" }}
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
      <figcaption className="sr-only">
        Illustration of a four-hop BLE mesh: SOS origin, community relays, and a responder gateway.
        The public web app does not run this mesh radio.
      </figcaption>
    </figure>
  );
}
