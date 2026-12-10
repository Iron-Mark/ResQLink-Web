import type { CSSProperties, ReactNode } from "react";

export const displayFont = "'Playfair Display', Georgia, serif";
export const bodyFont = "'JetBrains Mono', ui-monospace, monospace";
export const numberFont = "'Space Mono', ui-monospace, monospace";
export const brandFont = "'Atkinson Hyperlegible', 'Segoe UI', sans-serif";
export const brandQFont = "'IBM Plex Sans', 'Segoe UI', sans-serif";

export function BrandWordmark({ size = 18, dark = false }: { size?: number; dark?: boolean }) {
  const red = dark ? "#ee5f58" : "#c21414";
  const blue = dark ? "#97b6f7" : "#00299a";
  const letter: CSSProperties = {
    fontWeight: 500,
    fontSize: size,
    letterSpacing: "-1px",
    lineHeight: "normal",
  };
  return (
    <span style={letter}>
      <span style={{ fontFamily: brandFont, color: red }}>Res</span>
      <span style={{ fontFamily: brandQFont, color: red }}>Q</span>
      <span style={{ fontFamily: brandFont, color: blue }}>Link</span>
    </span>
  );
}

export function DotGrid({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage: dark
          ? "radial-gradient(circle, rgba(151, 182, 247, 0.22) 1px, transparent 1.15px)"
          : "radial-gradient(circle, rgba(0, 41, 154, 0.16) 1px, transparent 1.15px)",
        backgroundSize: "16px 16px",
      }}
    />
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#e72218] uppercase">
      <span className="h-px w-8 bg-[#e72218]" />
      {children}
    </p>
  );
}

export function Display({
  children,
  className = "",
  tone = "ink",
}: {
  children: ReactNode;
  className?: string;
  tone?: "ink" | "light";
}) {
  return (
    <h2
      className={`text-4xl leading-[1.05] sm:text-5xl ${tone === "light" ? "text-[#f4f7ff]" : "text-[#0033ad]"} ${className}`}
      style={{ fontFamily: displayFont, fontWeight: 600 }}
    >
      {children}
    </h2>
  );
}

export function SerifAccent({
  children,
  tone = "ink",
  italic = true,
}: {
  children: ReactNode;
  tone?: "ink" | "light";
  italic?: boolean;
}) {
  return (
    <span
      className={`${tone === "light" ? "text-[#ffe2e0]" : "text-[#e72218]"} ${italic ? "italic" : ""}`}
      style={{ fontFamily: displayFont, fontWeight: 700 }}
    >
      {children}
    </span>
  );
}

export function PhoneShot({
  screen,
  alt,
  className = "",
  style,
  bezel,
}: {
  screen: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  bezel?: CSSProperties;
}) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "185 / 400.833", ...style }}>
      <img src={screen} alt={alt} className="absolute inset-0 h-full w-full object-cover" />
      <img
        src="/landing/phone-bezel.png"
        alt=""
        className="pointer-events-none absolute z-10 max-w-none"
        style={{ left: "-9.74%", top: "-3.32%", width: "119.65%", height: "106.64%", ...bezel }}
      />
    </div>
  );
}

