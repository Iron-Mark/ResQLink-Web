import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import {
  AlertTriangle,
  MapPin,
  Clock,
  Users,
  Activity,
  CheckCircle,
  AlertCircle,
  FlaskConical,
  X,
  ShieldAlert,
  TrendingUp,
  Megaphone,
  Radio,
  UserCheck,
  Building2,
} from "lucide-react";
import { useDemoMode } from "../context/DemoModeContext";
import { usePageTheme } from "../context/PageTheme";
import { WEB_APP_URL } from "../utils/availability";
import { bodyFont, displayFont, numberFont } from "./landing/frame";
import { WebAppLink } from "./WebAppLink";
import {
  useScenarioPlayback,
  formatAgeLabel,
  type IncidentSeverity,
  type IncidentStatus,
} from "../hooks/useScenarioPlayback";

type ActiveTab = "command" | "team" | "alerts";

// ── Static mock data ──────────────────────────────────────────────────────────

const MOCK_RESPONDERS = [
  { id: "R-001", name: "Dela Cruz, J.", role: "Rescue", status: "On Mission", assignment: "INC-001" },
  { id: "R-002", name: "Santos, M.",    role: "Medical", status: "Available",  assignment: null },
  { id: "R-003", name: "Reyes, A.",     role: "Rescue", status: "On Mission", assignment: "INC-002" },
  { id: "R-004", name: "Garcia, L.",    role: "Rescue", status: "On Break",   assignment: null },
  { id: "R-005", name: "Bautista, C.", role: "Medical", status: "On Mission", assignment: "INC-006" },
  { id: "R-006", name: "Torres, R.",    role: "Rescue", status: "Available",  assignment: null },
  { id: "R-007", name: "Flores, P.",    role: "Rescue", status: "Off Duty",   assignment: null },
  { id: "R-008", name: "Mendoza, E.",  role: "Medical", status: "Available",  assignment: null },
  { id: "R-009", name: "Ramos, B.",     role: "Rescue", status: "On Mission", assignment: "INC-004" },
  { id: "R-010", name: "Cruz, V.",      role: "Rescue", status: "Available",  assignment: null },
  { id: "R-011", name: "Villanueva, K.", role: "Medical", status: "On Break", assignment: null },
  { id: "R-012", name: "Aquino, D.",    role: "Rescue", status: "On Mission", assignment: "INC-009" },
];

const MOCK_BROADCASTS = [
  {
    id: "BC-001",
    title: "Typhoon Preparedness Alert",
    message: "All LGU units on full standby. Typhoon Signal No. 2 raised in Metro Manila. Avoid low-lying areas near riverbanks and esteros.",
    urgency: "Critical",
    sentAt: "14:30",
    recipients: 847,
    safe: 412,
    sentBy: "UMak KALASAG DRRM",
  },
  {
    id: "BC-002",
    title: "Mandatory Evacuation — Barangay 104",
    message: "Mandatory evacuation for all flood-prone zones in Bgry. 104 and 105. Proceed to the nearest designated evacuation center.",
    urgency: "High",
    sentAt: "13:15",
    recipients: 312,
    safe: 201,
    sentBy: "City Mayor's Office",
  },
  {
    id: "BC-003",
    title: "Medical Team Deployment Notice",
    message: "All medical personnel report to Rizal Park Evacuation Center by 16:00 for deployment briefing.",
    urgency: "Normal",
    sentAt: "12:00",
    recipients: 24,
    safe: 24,
    sentBy: "Health Department",
  },
];

const MOCK_EVAC_CENTERS = [
  { name: "Rizal Park Gymnasium",  capacity: 500, current: 342, status: "Open"      },
  { name: "Barangay 109 Hall",     capacity: 200, current: 198, status: "Near Full"  },
  { name: "UMak Main Gymnasium",   capacity: 800, current: 120, status: "Open"       },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function SimulatedDemoCta({
  dark,
  onStart,
}: {
  dark: boolean;
  onStart: () => void;
}) {
  const disclaimerId = "simulated-demo-disclaimer";

  return (
    <div
      className={`mx-auto mt-12 flex max-w-6xl flex-col gap-6 border px-6 py-8 sm:px-10 sm:py-9 lg:flex-row lg:items-center lg:justify-between lg:gap-10 ${
        dark ? "border-[#3d4d6b] bg-[#121a2e]" : "border-[#191f29] bg-[#e8efff]"
      }`}
      style={{ borderLeftWidth: 4, borderLeftColor: dark ? "#d4a84b" : "#c98512" }}
    >
      <div className="min-w-0 flex-1 text-left">
        <p
          className={`mb-3 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.14em] uppercase ${
            dark ? "text-[#f3dfa8]" : "text-[#6b4a0a]"
          }`}
          style={{ fontFamily: bodyFont }}
        >
          <FlaskConical className="size-3.5 shrink-0" aria-hidden />
          Simulation · LGU command board
        </p>
        <h3
          className={`text-2xl leading-tight tracking-[-0.02em] sm:text-[28px] ${
            dark ? "text-[#f4f7ff]" : "text-[#0033ad]"
          }`}
          style={{ fontFamily: displayFont, fontWeight: 700 }}
        >
          Simulated LGU command board
        </h3>
        <p
          id={disclaimerId}
          className={`mt-2 max-w-xl text-sm leading-relaxed ${
            dark ? "text-[#c5d0e4]" : "text-[#191f29]"
          }`}
          style={{ fontFamily: bodyFont }}
        >
          Scenario data only, no live dispatch. Replay a typhoon-response scenario
          on a full-screen dashboard — fictitious incidents for education, not
          operational emergency traffic.
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-start lg:items-stretch">
        <button
          type="button"
          onClick={onStart}
          aria-describedby={disclaimerId}
          className={`inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-medium uppercase tracking-wide transition-colors ${
            dark
              ? "border border-[#97b6f7] bg-[#0033ad] text-[#f6f7f9] hover:bg-[#00268a]"
              : "border border-[#00268a] bg-[#0033ad] text-white hover:bg-[#00268a]"
          }`}
          style={{ fontFamily: bodyFont }}
        >
          <FlaskConical className="size-4 shrink-0" aria-hidden />
          Start Simulated Demo
        </button>
        <p
          className={`text-[10px] tracking-wide uppercase ${
            dark ? "text-[#6b7a94]" : "text-[#5c6b82]"
          }`}
          style={{ fontFamily: bodyFont }}
        >
          Full-screen preview · Esc to exit
        </p>
      </div>
    </div>
  );
}

/** Status shape indicator matching the real app's WCAG 1.4.1 shape system */
const StatusShape = ({ status }: { status: string }) => {
  if (status === "Available")
    return <div className="w-2.5 h-2.5 rounded-full bg-green-400 shrink-0" />;
  if (status === "On Mission")
    return (
      <div
        className="w-2.5 h-2.5 bg-blue-400 shrink-0"
        style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
      />
    );
  if (status === "On Break")
    return (
      <div
        className="w-2.5 h-2.5 bg-amber-400 shrink-0"
        style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
      />
    );
  // Off Duty — square
  return <div className="w-2.5 h-2.5 bg-[#e0eaff]/25 shrink-0" />;
};

const getSeverityColor = (severity: IncidentSeverity | string) => {
  switch (severity) {
    case "Critical": return "bg-red-500/20 text-red-400 border-red-500/30";
    case "High":     return "bg-orange-500/20 text-orange-400 border-orange-500/30";
    case "Medium":   return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    default:         return "bg-[#e0eaff]/10 text-[#e0eaff]/50 border-[#e0eaff]/20";
  }
};

const getUrgencyColor = (urgency: string) => {
  switch (urgency) {
    case "Critical": return "bg-red-500/20 text-red-400 border-red-500/30";
    case "High":     return "bg-orange-500/20 text-orange-400 border-orange-500/30";
    default:         return "bg-blue-500/20 text-blue-400 border-blue-500/30";
  }
};

const getStatusIcon = (status: IncidentStatus | string) => {
  switch (status) {
    case "Active":     return <AlertTriangle className="h-4 w-4 text-red-400" />;
    case "Responding": return <Activity className="h-4 w-4 text-orange-400" />;
    case "Contained":  return <CheckCircle className="h-4 w-4 text-green-400" />;
    case "Resolved":   return <CheckCircle className="h-4 w-4 text-blue-400" />;
    default:           return <AlertCircle className="h-4 w-4 text-[#e0eaff]/40" />;
  }
};

// ── Main component ──────────────────────────────────────────────────────────────

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("command");
  const [expandedIncidentId, setExpandedIncidentId] = useState<string | null>(null);
  const [boardOpen, setBoardOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { isDemoActive, toggleDemo, activateDemo, deactivateDemo } = useDemoMode();
  const { dark } = usePageTheme();

  const openBoard = (options?: { startDemo?: boolean }) => {
    setBoardOpen(true);
    setActiveTab("command");
    if (options?.startDemo) {
      activateDemo();
    }
    if (window.location.hash !== "#dashboard-board") {
      window.history.replaceState(null, "", "#dashboard-board");
    }
  };

  const closeBoard = () => {
    setBoardOpen(false);
    deactivateDemo();
    if (window.location.hash === "#dashboard-board") {
      window.history.replaceState(null, "", "#dashboard");
    }
  };

  useEffect(() => {
    const syncFromHash = () => {
      setBoardOpen(window.location.hash === "#dashboard-board");
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  useEffect(() => {
    if (!boardOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBoard();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [boardOpen]);

  useEffect(() => {
    if (isDemoActive) setActiveTab("command");
  }, [isDemoActive]);
  const { incidents, kpis, elapsedSeconds } = useScenarioPlayback(isDemoActive);

  const criticalCount = incidents.filter(
    (i) => i.severity === "Critical" && i.status !== "Resolved"
  ).length;

  // Sort by severity then age (mirrors the real app's AI triage reranking)
  const severityOrder: Record<string, number> = { Critical: 0, High: 1, Medium: 2, Low: 3 };
  const visibleIncidents = [...incidents]
    .filter((i) => i.status !== "Resolved")
    .sort((a, b) => {
      const sd = (severityOrder[a.severity] ?? 3) - (severityOrder[b.severity] ?? 3);
      return sd !== 0 ? sd : a.ageSeconds - b.ageSeconds;
    })
    .slice(0, 5);

  const progressSeconds = isDemoActive ? elapsedSeconds % 300 : 0;

  const responderCounts = {
    available: MOCK_RESPONDERS.filter((r) => r.status === "Available").length,
    onMission: MOCK_RESPONDERS.filter((r) => r.status === "On Mission").length,
    onBreak:   MOCK_RESPONDERS.filter((r) => r.status === "On Break").length,
    offDuty:   MOCK_RESPONDERS.filter((r) => r.status === "Off Duty").length,
  };

  const tabs = [
    { id: "command" as const, label: "Command", icon: ShieldAlert },
    { id: "team"    as const, label: "Team",    icon: Users },
    { id: "alerts"  as const, label: "Alerts",  icon: Megaphone },
  ];

  const roles = [
    {
      number: "01",
      kicker: "COMMUNITY",
      title: "Citizen Portal",
      body: "One-tap reporting with offline tracking — know when help is coming, even off-grid.",
      mark: "/landing/stakeholder-citizen.png",
      markOpacity: 1,
      crop: true,
      listHeight: 180,
      surface: "#f5f8ff",
      border: "#051439",
      ink: "#00299a",
      titleInk: "#00299a",
      pill: "#e0eaff",
      pillBorder: "#032277",
      darkSurface: "#121a2e",
      darkBorder: "#3d5a9a",
      darkInk: "#9eb6ff",
      darkTitle: "#d6e2ff",
      darkPill: "#1a2744",
      darkPillBorder: "#6b8cff",
      points: [
        ["One-Tap Emergency Reporting", "GPS auto-location with AI severity assessment"],
        ["Offline Status Tracking", "Progress updates without internet"],
        ["Community Alert Feed", "Nearby incidents and evacuation notices"],
        ["Preparedness Resources", "Go-bag checklists and evacuation routes"],
      ],
      href: WEB_APP_URL,
      label: "Explore Citizen Portal",
    },
    {
      number: "02",
      kicker: "FIRST RESPONDERS",
      title: "Rescuer Dashboard",
      body: "Self-assign missions, view GPS heatmaps, and accept incidents by expertise.",
      mark: "/landing/stakeholder-rescuer.png",
      markOpacity: 0.5,
      crop: false,
      listHeight: 193,
      surface: "#fff5f5",
      border: "#61130f",
      ink: "#c62828",
      titleInk: "#c21414",
      pill: "#ffe2e0",
      pillBorder: "#661717",
      darkSurface: "#241416",
      darkBorder: "#8a3a36",
      darkInk: "#ffb4ae",
      darkTitle: "#ffd0cb",
      darkPill: "#3a1c1c",
      darkPillBorder: "#e07a72",
      points: [
        ["Self-Assignment System", "Accept incidents by skill — Boat, Fire, Medical, or SAR"],
        ["Real-Time GPS Heatmaps", "Live density maps for priority zones"],
        ["Secure Team Comms", "Encrypted multi-team channels"],
        ["AI Triage Briefings", "1-sentence summaries with severity scores"],
      ],
      href: WEB_APP_URL,
      label: "Explore rescuer tools",
    },
    {
      number: "03",
      kicker: "GOVERNMENT",
      title: "LGU Command Center",
      body: "Coordinate multi-agency assets and track resources in real time.",
      mark: "/landing/stakeholder-lgu.png",
      markOpacity: 0.6,
      crop: false,
      listHeight: 206,
      surface: "#fefdf5",
      border: "#373525",
      ink: "#49462c",
      titleInk: "#49462c",
      pill: "#fefcec",
      pillBorder: "#49462c",
      darkSurface: "#1c1b16",
      darkBorder: "#6b6550",
      darkInk: "#e6d7a8",
      darkTitle: "#f3e6c0",
      darkPill: "#2a281c",
      darkPillBorder: "#c4b27a",
      points: [
        ["Multi-Agency Coordination", "Unified command for PNP, BFP, Medical, LGU, and NGOs"],
        ["Resource Tracking", "Real-time inventory of boats, supplies, and vehicles"],
        ["Analytics & Reporting", "Response metrics and post-disaster data"],
        ["Role-Based Access", "Secure permissions across agencies"],
      ],
      href: "#dashboard-board",
      label: "explore command center",
    },
  ];

  return (
    <section
      id="dashboard"
      ref={sectionRef}
      className={`px-4 py-20 sm:px-6 ${dark ? "bg-[#0e131b]" : "bg-[#f4f7fb]"}`}
    >
      <div className="mx-auto mb-16 max-w-6xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-[480px] flex-col gap-8">
            <div className={`h-px w-8 ${dark ? "bg-[#97b6f7]" : "bg-[#0033ad]"}`} />
            <h2
              className={`text-[clamp(32px,5vw,40px)] leading-tight tracking-[-1px] ${dark ? "text-[#f4f7ff]" : "text-[#0033ad]"}`}
              style={{ fontFamily: displayFont, fontWeight: 600 }}
            >
              One Application,
              <span className="mt-1 block italic text-[#e72218]" style={{ fontWeight: 700 }}>
                Multiple Stakeholders
              </span>
            </h2>
            <p className={`text-xs leading-normal ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`} style={{ fontFamily: bodyFont }}>
              Tailored interfaces and tools designed for citizens, rescue teams,
              and government agencies — each optimized for their unique role in
              disaster response.
            </p>
          </div>
          <div className="flex items-end gap-6 sm:gap-12" aria-hidden>
            <div className="flex w-14 flex-col items-center gap-2">
              <div className="relative aspect-[90/144] w-full overflow-hidden bg-[#e1e5ea]">
                <div className="absolute top-1/2 left-1/2 h-14 w-9 -translate-x-1/2 -translate-y-1/2 bg-[#97b6f7]" />
              </div>
              <p className={`text-xs uppercase ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`} style={{ fontFamily: bodyFont }}>Mobile</p>
            </div>
            <div className="flex w-20 flex-col items-center gap-2">
              <div className="relative h-[90px] w-full overflow-hidden bg-[#e1e5ea]">
                <div className="absolute top-1/2 left-1/2 size-14 -translate-x-1/2 -translate-y-1/2 bg-[#97b6f7]" />
              </div>
              <p className={`text-xs uppercase ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`} style={{ fontFamily: bodyFont }}>Tablet</p>
            </div>
            <div className="flex w-20 flex-col items-center gap-4">
              <div className="flex w-full flex-col items-center gap-2">
                <div className="relative h-14 w-full overflow-hidden bg-[#e1e5ea]">
                  <div className="absolute top-1/2 left-1/2 h-9 w-14 -translate-x-1/2 -translate-y-1/2 bg-[#97b6f7]" />
                </div>
                <div className="flex w-12 flex-col items-center gap-1">
                  <div className="h-2 w-5 bg-[#e1e5ea]" />
                  <div className="h-1 w-full bg-[#e1e5ea]" />
                </div>
              </div>
              <p className={`text-xs uppercase ${dark ? "text-[#c5d0e4]" : "text-[#191f29]"}`} style={{ fontFamily: bodyFont }}>Desktop</p>
            </div>
          </div>
        </div>
        <div className="stakeholder-cards mt-10 grid gap-8 md:grid-cols-2">
          {roles.map((role) => (
            <article
              key={role.title}
              className="relative flex min-h-[548px] flex-col justify-between gap-6 overflow-hidden border p-8"
              style={{
                background: dark ? role.darkSurface : role.surface,
                borderColor: dark ? role.darkBorder : role.border,
              }}
            >
              <div
                className="pointer-events-none absolute h-[251px] w-[253px] overflow-hidden"
                style={{
                  left: "calc(50% + 55.33px)",
                  top: "calc(50% - 148.5px)",
                  transform: "translate(-50%, -50%)",
                  opacity: role.markOpacity,
                }}
              >
                <img
                  src={role.mark}
                  alt=""
                  className={role.crop ? "absolute max-w-none" : "absolute inset-0 h-full w-full object-fill"}
                  style={
                    role.crop
                      ? { top: "-47.76%", left: "-18.87%", height: "208.98%", width: "138.01%" }
                      : { objectPosition: "bottom" }
                  }
                />
              </div>
              <div className="relative flex h-[59px] items-center justify-between">
                <span className="text-[40px] leading-[59px]" style={{ fontFamily: numberFont, color: dark ? role.darkInk : role.ink }}>
                  {role.number}
                </span>
                <span
                  className="border px-[9px] py-2 text-[10px] leading-[13px]"
                  style={{
                    fontFamily: bodyFont,
                    fontWeight: 500,
                    color: dark ? role.darkInk : role.ink,
                    background: dark ? role.darkPill : role.pill,
                    borderColor: dark ? role.darkPillBorder : role.pillBorder,
                  }}
                >
                  {role.kicker}
                </span>
              </div>
              <h3
                className="relative text-2xl leading-8 tracking-[-0.025em]"
                style={{ fontFamily: displayFont, fontWeight: 700, color: dark ? role.darkTitle : role.titleInk }}
              >
                {role.title}
              </h3>
              <p className="relative text-xs leading-4" style={{ fontFamily: bodyFont, color: dark ? "#c5d0e4" : "#191f29" }}>
                {role.body}
              </p>
              <div className={`relative h-px w-full ${dark ? "bg-[#3d4d6b]" : "bg-[#3d495c]"}`} />
              <ul
                className="relative flex w-full max-w-[297px] shrink-0 flex-col items-start gap-4"
                style={{ minHeight: role.listHeight }}
              >
                {role.points.map(([title, detail]) => (
                  <li
                    key={title}
                    className="flex w-full shrink-0 grow-0 items-center self-stretch"
                    style={{ gap: 6, minHeight: 33 }}
                  >
                    <span
                      aria-hidden
                      className="box-border size-[22px] shrink-0 grow-0 bg-cover bg-center"
                      style={{ backgroundImage: "url(/landing/stakeholder-mark.png)" }}
                    />
                    <div className="flex min-h-[33px] w-[270px] shrink-0 grow-0 flex-col items-start gap-1">
                      <p
                        className="h-4 w-[270px] shrink-0 grow-0 self-stretch text-xs leading-4 font-bold"
                        style={{ fontFamily: bodyFont, color: dark ? "#d6e2ff" : "#032277" }}
                      >
                        {title}
                      </p>
                      <p
                        className="w-[270px] shrink-0 grow-0 text-[10px] leading-[13px] font-normal"
                        style={{ fontFamily: bodyFont, minHeight: 13, color: dark ? "#9aabc4" : "#191f29" }}
                      >
                        {detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className={`relative h-px w-full ${dark ? "bg-[#3d4d6b]" : "bg-[#3d495c]"}`} />
              {role.href === WEB_APP_URL ? (
                <WebAppLink
                  className="group inline-flex w-fit cursor-pointer items-center gap-4 text-xs uppercase underline-offset-4 transition-[color,transform,opacity] duration-200 hover:underline active:translate-x-0.5 active:opacity-80"
                  style={{ fontFamily: bodyFont, color: dark ? role.darkInk : role.ink }}
                >
                  {role.label}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </WebAppLink>
              ) : (
                <a
                  href={role.href}
                  className="group inline-flex w-fit cursor-pointer items-center gap-4 text-xs uppercase underline-offset-4 transition-[color,transform,opacity] duration-200 hover:underline active:translate-x-0.5 active:opacity-80"
                  style={{ fontFamily: bodyFont, color: dark ? role.darkInk : role.ink }}
                  onClick={
                    role.href === "#dashboard-board"
                      ? (event) => {
                          event.preventDefault();
                          openBoard();
                        }
                      : undefined
                  }
                >
                  {role.label}
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1 group-active:translate-x-1.5"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>

      <SimulatedDemoCta dark={dark} onStart={() => openBoard({ startDemo: true })} />

      {boardOpen && (
        <div
          id="dashboard-board"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dashboard-board-title"
          className="fixed inset-0 z-[100] flex h-dvh w-full flex-col overflow-hidden bg-[#12141c]"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[#e0eaff]/15 bg-[#0e131b] px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2 text-sm text-[#e0eaff]/80" style={{ fontFamily: bodyFont }}>
              <ShieldAlert className="h-4 w-4 shrink-0 text-red-400" aria-hidden />
              <span className="truncate">Dark preview · LGU Command Center</span>
            </div>
            <button
              type="button"
              onClick={closeBoard}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#e0eaff]/25 px-4 py-2 text-xs font-medium uppercase tracking-wide text-[#f6f7f9] transition-colors hover:bg-[#e0eaff]/10"
              style={{ fontFamily: bodyFont }}
            >
              <X className="size-4" aria-hidden />
              Exit
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

        {/* ── Section header ── */}
        <div className="mb-10 text-center">
          <p
            className="mb-3 text-[10px] font-medium tracking-[0.14em] text-[#f3dfa8] uppercase"
            style={{ fontFamily: bodyFont }}
          >
            Scenario data only · no live dispatch
          </p>
          <h2
            id="dashboard-board-title"
            className="mb-4 text-[clamp(28px,4.5vw,44px)] tracking-tight text-[#f4f7ff]"
            style={{ fontFamily: displayFont, fontWeight: 600 }}
          >
            Unified Command Dashboard
          </h2>
          <p
            className="mx-auto max-w-2xl text-sm leading-relaxed text-[#e0eaff]/70 sm:text-base"
            style={{ fontFamily: bodyFont }}
          >
            Simulated LGU board — fictitious incidents for education. Nothing here
            requests assistance or dispatches real responders.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={toggleDemo}
              className={`inline-flex cursor-pointer items-center gap-2 border px-5 py-2.5 text-sm font-medium uppercase tracking-wide transition-colors ${
                isDemoActive
                  ? "border-green-400/60 bg-green-400/10 text-green-300 hover:bg-green-400/20"
                  : "border-[#97b6f7]/50 bg-[#0033ad] text-[#f6f7f9] hover:bg-[#00268a]"
              }`}
              style={{ fontFamily: bodyFont }}
            >
              <FlaskConical className="size-4 shrink-0" aria-hidden />
              {isDemoActive ? "Exit Demo Simulation" : "Start Simulated Demo"}
            </button>
          </div>
        </div>

        {/* ── Demo mode banner ── */}
        {isDemoActive && (
          <div className="mb-6 relative overflow-hidden border border-green-400/30 bg-green-400/5 backdrop-blur-md px-5 py-3 flex items-center justify-between">
            {/* Scan-line progress */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div
                className="absolute top-0 h-full bg-green-400/25"
                style={{
                  left: `${(progressSeconds / 300) * 100}%`,
                  width: "2px",
                  transition: "left 1s linear",
                }}
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-lg shadow-green-400/50" />
              <span className="text-green-300 font-semibold text-sm tracking-wide uppercase">
                Demo Mode Active
              </span>
              <span className="text-[#e0eaff]/40 text-xs hidden sm:inline">
                — Typhoon Luzon Response Simulation
              </span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-[#e0eaff]/40 text-xs tabular-nums">
                T+{Math.floor(progressSeconds / 60).toString().padStart(2, "0")}:
                {(progressSeconds % 60).toString().padStart(2, "0")}
              </span>
              <button
                onClick={toggleDemo}
                className="text-[#e0eaff]/40 hover:text-[#e0eaff]/80 transition-colors cursor-pointer"
                aria-label="Exit demo mode"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* ── KPI strip — always visible, highlights when live ── */}
        <div className={`mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 transition-all duration-500 ${isDemoActive ? "p-2 bg-green-400/5 ring-1 ring-green-400/20" : ""}`}>
          {[
            { label: "Ongoing Missions",  value: kpis.ongoingMissions,  icon: <ShieldAlert className="h-4 w-4 text-orange-400" />, color: "text-orange-400" },
            { label: "Active Responders", value: kpis.activeResponders, icon: <Users className="h-4 w-4 text-blue-400" />,        color: "text-blue-400"   },
            { label: "Pending Cases",     value: kpis.pendingCases,     icon: <AlertTriangle className="h-4 w-4 text-red-400" />, color: "text-red-400"    },
            { label: "Resolved Today",    value: kpis.resolvedToday,    icon: <TrendingUp className="h-4 w-4 text-green-400" />, color: "text-green-400"  },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className={`backdrop-blur-md border px-4 py-3 flex items-center gap-3 transition-all duration-500 ${
                isDemoActive
                  ? "bg-[#161613]/90 border-green-400/20"
                  : "bg-[#161613]/80 border-[#e0eaff]/10"
              }`}
            >
              {kpi.icon}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <div className={`text-2xl font-bold tabular-nums ${kpi.color}`}>
                    {kpi.value}
                  </div>
                  {isDemoActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shrink-0" />
                  )}
                </div>
                <div className="text-[#e0eaff]/40 text-xs">{kpi.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Tab bar ── */}
        <div className="mb-6 flex gap-1 bg-[#0a0a08]/60 border border-[#e0eaff]/10 p-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeTab === tab.id
                  ? "bg-[#161613] text-[#fefdf5] shadow-sm border border-[#e0eaff]/10"
                  : "text-[#e0eaff]/50 hover:text-[#e0eaff]/70"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* ══════════════════════════════════════════════════════════════════════
            COMMAND TAB
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "command" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Priority Feed */}
            <div className="lg:col-span-2">
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-[#fefdf5] flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-red-400" />
                      Priority Feed
                      {isDemoActive && (
                        <span className="ml-2 inline-flex items-center gap-1 text-xs font-normal text-green-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          LIVE
                        </span>
                      )}
                    </CardTitle>
                    <Badge className="rounded-none bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg border-0">
                      {criticalCount} Critical
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  {visibleIncidents.length === 0 && isDemoActive ? (
                    <div className="text-center py-8 text-[#e0eaff]/30 text-sm">
                      Scenario starting… first incidents spawn at T+0:30
                    </div>
                  ) : (
                    visibleIncidents.map((incident, idx) => {
                      const isExpanded = expandedIncidentId === incident.id;
                      return (
                        <div
                          key={incident.id}
                          className="bg-[#0a0a08]/60 backdrop-blur-sm border border-[#e0eaff]/10 p-4 hover:border-[#e0eaff]/25 hover:bg-[#0a0a08]/80 transition-all duration-300 cursor-pointer select-none"
                          style={{
                            animation:
                              incident.ageSeconds < 2 && isDemoActive
                                ? "fadeInDown 0.4s ease"
                                : undefined,
                          }}
                          onClick={() =>
                            setExpandedIncidentId(isExpanded ? null : incident.id)
                          }
                        >
                          {/* Header row */}
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-3 min-w-0">
                              {getStatusIcon(incident.status)}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                  <span className="text-[#fefdf5] font-semibold text-sm font-mono">
                                    {incident.id}
                                  </span>
                                  <Badge className={`rounded-none ${getSeverityColor(incident.severity)} text-xs border`}>
                                    {incident.severity}
                                  </Badge>
                                  {idx === 0 && (
                                    <span className="text-[10px] text-purple-400 font-semibold uppercase tracking-wider">
                                      AI: Top Priority
                                    </span>
                                  )}
                                </div>
                                <p className="text-[#e0eaff]/80 text-sm font-medium">
                                  {incident.type}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 ml-2">
                              <Badge
                                variant="outline"
                                className="rounded-none text-[#e0eaff]/70 border-[#e0eaff]/25 bg-[#e0eaff]/5 text-xs"
                              >
                                {incident.status}
                              </Badge>
                              <span className="text-[#e0eaff]/25 text-xs">
                                {isExpanded ? "▲" : "▼"}
                              </span>
                            </div>
                          </div>

                          {/* Location / time / responders */}
                          <div className="flex items-center justify-between text-xs text-[#e0eaff]/50">
                            <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {incident.location}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {isDemoActive
                                  ? formatAgeLabel(incident.ageSeconds)
                                  : "recently"}
                              </span>
                            </div>
                            <span
                              className={`flex items-center gap-1 ${
                                incident.responders > 0
                                  ? "text-green-400"
                                  : "text-red-400/70"
                              }`}
                            >
                              <Users className="h-3 w-3" />
                              {incident.responders > 0
                                ? `${incident.responders} deployed`
                                : "Unassigned"}
                            </span>
                          </div>

                          {/* Expanded detail */}
                          {isExpanded && (
                            <div className="mt-3 pt-3 border-t border-[#e0eaff]/10 space-y-3">
                              {/* AI summary preview */}
                              <div className="bg-purple-500/5 border border-purple-500/20 p-3">
                                <div className="flex items-center gap-1.5 mb-1.5">
                                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                  <span className="text-purple-400 text-[10px] font-semibold uppercase tracking-wider">
                                    AI Triage Summary
                                  </span>
                                </div>
                                <p className="text-[#e0eaff]/60 text-xs leading-relaxed">
                                  {incident.severity === "Critical"
                                    ? `High-priority ${incident.type.toLowerCase()} incident. Immediate response required. ${incident.responders > 0 ? `${incident.responders} responders currently deployed.` : "Awaiting responder assignment."}`
                                    : `${incident.type} reported at ${incident.location}. ${incident.status === "Responding" ? "Response team en route." : "Awaiting field assessment."}`}
                                </p>
                              </div>

                              <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="bg-[#e0eaff]/5 px-3 py-2">
                                  <div className="text-[#e0eaff]/40 mb-0.5">Priority Score</div>
                                  <div
                                    className={`font-bold ${
                                      incident.severity === "Critical"
                                        ? "text-red-400"
                                        : incident.severity === "High"
                                        ? "text-orange-400"
                                        : "text-yellow-400"
                                    }`}
                                  >
                                    {incident.severity === "Critical"
                                      ? "9.8 / 10"
                                      : incident.severity === "High"
                                      ? "7.2 / 10"
                                      : "4.5 / 10"}
                                  </div>
                                </div>
                                <div className="bg-[#e0eaff]/5 px-3 py-2">
                                  <div className="text-[#e0eaff]/40 mb-0.5">Assigned</div>
                                  <div
                                    className={
                                      incident.responders > 0
                                        ? "text-green-400 font-bold"
                                        : "text-red-400/70"
                                    }
                                  >
                                    {incident.responders > 0
                                      ? `${incident.responders} responders`
                                      : "None yet"}
                                  </div>
                                </div>
                              </div>

                              <div className="flex gap-2">
                                <button
                                  className="flex-1 py-1.5 bg-[#e0eaff]/5 border border-[#e0eaff]/15 text-[#e0eaff]/50 hover:bg-[#e0eaff]/10 hover:text-[#e0eaff]/80 transition-colors text-xs cursor-pointer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  View on Map
                                </button>
                                <button
                                  className="flex-1 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-400 hover:bg-blue-500/20 transition-colors text-xs cursor-pointer"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  Assign Responder
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  <Button className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white mt-2 shadow-lg hover:shadow-xl transition-all duration-300 rounded-none">
                    View All Reports
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right column: Responder Status + Evacuation Centers */}
            <div className="space-y-6">

              {/* Responder Status */}
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-[#fefdf5] flex items-center gap-2 text-base">
                    <Users className="h-5 w-5 text-blue-400" />
                    Responder Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { label: "Available",  count: responderCounts.available,  color: "text-green-400"       },
                    { label: "On Mission", count: responderCounts.onMission,  color: "text-blue-400"        },
                    { label: "On Break",   count: responderCounts.onBreak,    color: "text-amber-400"       },
                    { label: "Off Duty",   count: responderCounts.offDuty,    color: "text-[#e0eaff]/30"    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <StatusShape status={item.label} />
                        <span className="text-[#e0eaff]/70 text-sm">{item.label}</span>
                      </div>
                      <span className={`font-bold tabular-nums ${item.color}`}>
                        {item.count}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-[#e0eaff]/10 flex justify-between text-xs text-[#e0eaff]/40">
                    <span>Total Roster</span>
                    <span className="text-[#fefdf5] font-semibold">{MOCK_RESPONDERS.length}</span>
                  </div>
                  <button
                    onClick={() => setActiveTab("team")}
                    className="w-full py-2 bg-[#e0eaff]/5 border border-[#e0eaff]/15 text-[#e0eaff]/50 hover:bg-[#e0eaff]/10 hover:text-[#e0eaff]/80 transition-colors text-xs cursor-pointer"
                  >
                    View Full Roster →
                  </button>
                </CardContent>
              </Card>

              {/* Evacuation Centers */}
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-[#fefdf5] flex items-center gap-2 text-base">
                    <Building2 className="h-5 w-5 text-purple-400" />
                    Evacuation Centers
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {MOCK_EVAC_CENTERS.map((center) => {
                    const pct = Math.round((center.current / center.capacity) * 100);
                    return (
                      <div key={center.name} className="space-y-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-[#fefdf5] font-medium truncate max-w-[60%]">
                            {center.name}
                          </span>
                          <span
                            className={`font-semibold tabular-nums ${
                              pct >= 90
                                ? "text-red-400"
                                : pct >= 70
                                ? "text-amber-400"
                                : "text-green-400"
                            }`}
                          >
                            {center.current}/{center.capacity}
                          </span>
                        </div>
                        <Progress value={pct} className="h-1.5 bg-[#0a0a08]/60" />
                        <div className="flex justify-between text-[10px] text-[#e0eaff]/40">
                          <span>{pct}% capacity</span>
                          <span
                            className={
                              pct >= 90
                                ? "text-red-400"
                                : pct >= 70
                                ? "text-amber-400"
                                : "text-green-400"
                            }
                          >
                            {center.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            TEAM TAB
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "team" && (
          <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
            <CardHeader className="pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="text-[#fefdf5] flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-400" />
                  Field Responders
                </CardTitle>
                {/* Shape legend */}
                <div className="flex items-center gap-4 text-xs text-[#e0eaff]/40">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-400" />
                    Available
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 bg-blue-400"
                      style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
                    />
                    On Mission
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-2 h-2 bg-amber-400"
                      style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
                    />
                    On Break
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 bg-[#e0eaff]/25" />
                    Off Duty
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {MOCK_RESPONDERS.map((r) => (
                  <div
                    key={r.id}
                    className="bg-[#0a0a08]/60 border border-[#e0eaff]/10 p-4 hover:border-[#e0eaff]/25 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2.5">
                        <StatusShape status={r.status} />
                        <div>
                          <div className="text-[#fefdf5] font-semibold text-sm">
                            {r.name}
                          </div>
                          <div className="text-[#e0eaff]/30 text-xs font-mono">{r.id}</div>
                        </div>
                      </div>
                      <Badge
                        className={`rounded-none text-[10px] border ${
                          r.role === "Rescue"
                            ? "bg-red-500/15 text-red-400 border-red-500/25"
                            : "bg-blue-500/15 text-blue-400 border-blue-500/25"
                        }`}
                      >
                        {r.role}
                      </Badge>
                    </div>

                    <div
                      className={`text-xs px-2.5 py-1.5 ${
                        r.status === "Available"
                          ? "bg-green-400/5 text-green-400/80 border border-green-400/15"
                          : r.status === "On Mission"
                          ? "bg-blue-400/5 text-blue-400/80 border border-blue-400/15"
                          : r.status === "On Break"
                          ? "bg-amber-400/5 text-amber-400/80 border border-amber-400/15"
                          : "bg-[#e0eaff]/5 text-[#e0eaff]/30 border border-[#e0eaff]/10"
                      }`}
                    >
                      {r.status === "On Mission" && r.assignment
                        ? `Mission: ${r.assignment}`
                        : r.status}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* ══════════════════════════════════════════════════════════════════════
            ALERTS TAB
        ══════════════════════════════════════════════════════════════════════ */}
        {activeTab === "alerts" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Broadcast list */}
            <div className="lg:col-span-2">
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-4">
                  <CardTitle className="text-[#fefdf5] flex items-center gap-2">
                    <Megaphone className="h-5 w-5 text-orange-400" />
                    LGU Broadcasts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {MOCK_BROADCASTS.map((b) => (
                    <div
                      key={b.id}
                      className="bg-[#0a0a08]/60 border border-[#e0eaff]/10 p-4 hover:border-[#e0eaff]/25 transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2 flex-wrap min-w-0">
                          <span className="text-[#fefdf5] font-semibold text-sm">
                            {b.title}
                          </span>
                          <Badge
                            className={`rounded-none text-xs border shrink-0 ${getUrgencyColor(b.urgency)}`}
                          >
                            {b.urgency}
                          </Badge>
                        </div>
                        <span className="text-[#e0eaff]/30 text-xs shrink-0 ml-3">
                          {b.sentAt}
                        </span>
                      </div>

                      <p className="text-[#e0eaff]/60 text-xs leading-relaxed mb-3">
                        {b.message}
                      </p>

                      <div className="flex items-center justify-between text-xs text-[#e0eaff]/40 mb-3">
                        <span>
                          Sent by:{" "}
                          <span className="text-[#e0eaff]/60">{b.sentBy}</span>
                        </span>
                        <div className="flex items-center gap-3">
                          <span>{b.recipients.toLocaleString()} recipients</span>
                          <span className="text-green-400 font-medium">
                            ✓ {b.safe} safe
                          </span>
                        </div>
                      </div>

                      {/* I Am Safe response bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] text-[#e0eaff]/30">
                          <span>I Am Safe responses</span>
                          <span>
                            {Math.round((b.safe / b.recipients) * 100)}%
                          </span>
                        </div>
                        <Progress
                          value={(b.safe / b.recipients) * 100}
                          className="h-1 bg-[#0a0a08]/60"
                        />
                      </div>
                    </div>
                  ))}

                  <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white mt-2 shadow-lg hover:shadow-xl transition-all duration-300 rounded-none">
                    Send New Broadcast
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Right column: I Am Safe pulse + Broadcast stats */}
            <div className="space-y-6">

              {/* I Am Safe Pulse */}
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-[#fefdf5] flex items-center gap-2 text-base">
                    <UserCheck className="h-5 w-5 text-green-400" />
                    I Am Safe Pulse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center mb-4">
                    <div className="text-4xl font-bold text-green-400 tabular-nums">
                      {MOCK_BROADCASTS[0].safe}
                    </div>
                    <div className="text-[#e0eaff]/40 text-xs mt-1">
                      of {MOCK_BROADCASTS[0].recipients} confirmed safe
                    </div>
                    <div className="text-[#e0eaff]/25 text-[10px] mt-0.5 truncate px-2">
                      {MOCK_BROADCASTS[0].title}
                    </div>
                  </div>
                  <Progress
                    value={
                      (MOCK_BROADCASTS[0].safe / MOCK_BROADCASTS[0].recipients) * 100
                    }
                    className="h-2 bg-[#0a0a08]/60 mb-4"
                  />
                  <div className="space-y-2 text-xs text-[#e0eaff]/50">
                    <div className="flex justify-between">
                      <span>Responded safe</span>
                      <span className="text-green-400 font-medium">
                        {MOCK_BROADCASTS[0].safe}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>No response yet</span>
                      <span className="text-amber-400">
                        {MOCK_BROADCASTS[0].recipients - MOCK_BROADCASTS[0].safe}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total recipients</span>
                      <span className="text-[#e0eaff]/70">
                        {MOCK_BROADCASTS[0].recipients}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Broadcast Stats */}
              <Card className="bg-[#161613]/80 backdrop-blur-md border border-[#e0eaff]/20 shadow-2xl rounded-none">
                <CardHeader className="pb-3">
                  <CardTitle className="text-[#fefdf5] flex items-center gap-2 text-base">
                    <Radio className="h-5 w-5 text-blue-400" />
                    Broadcast Stats
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between text-[#e0eaff]/60">
                    <span>Total Today</span>
                    <span className="text-[#fefdf5] font-bold">
                      {MOCK_BROADCASTS.length}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#e0eaff]/60">
                    <span>Total Recipients</span>
                    <span className="text-[#fefdf5] font-bold">
                      {MOCK_BROADCASTS.reduce(
                        (s, b) => s + b.recipients,
                        0
                      ).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#e0eaff]/60">
                    <span>Safe Confirmations</span>
                    <span className="text-green-400 font-bold">
                      {MOCK_BROADCASTS.reduce((s, b) => s + b.safe, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#e0eaff]/60">
                    <span>Critical Alerts</span>
                    <span className="text-red-400 font-bold">
                      {MOCK_BROADCASTS.filter((b) => b.urgency === "Critical").length}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
