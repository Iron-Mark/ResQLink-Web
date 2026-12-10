import { ArrowUpRight, FlaskConical, Shield } from "lucide-react";
import { AVAILABILITY, WEB_APP_URL } from "../utils/availability";
import { bodyFont, displayFont } from "./landing/frame";

function FlutterMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M14.314 0 2.3 12 6 15.7 21.684.013h-7.37zm.014 11.072L7.856 17.53l6.837 6.829h6.852l-6.852-6.829 6.852-6.829h-6.852z"
      />
    </svg>
  );
}

function AndroidMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85a.637.637 0 0 0-.83.22l-1.88 3.24a11.46 11.46 0 0 0-8.94 0L5.65 5.67a.643.643 0 0 0-.87-.2c-.28.18-.37.54-.22.83L6.4 9.48A10.78 10.78 0 0 0 1 18h22a10.78 10.78 0 0 0-5.4-8.52M7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5m10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5"
      />
    </svg>
  );
}

const notes = [
  [FlutterMark, "Web app", "Sign in for response, or open Demo for Citizen, Rescuer, and LGU."],
  [FlaskConical, "Demo", "Demo stays on the device and does not send a live SOS."],
  [AndroidMark, "Android", `The thesis client is private. ${AVAILABILITY.androidDetail}`],
  [Shield, "Emergency", "Contact 911 or your local responders. ResQLink is not a substitute."],
] as const;

export function AppAvailabilitySection() {
  return (
    <section id="availability" className="cta-band relative isolate overflow-hidden bg-[#0e131b] text-[#f6f7f9]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          style={{
            position: "absolute",
            width: 200,
            height: 200,
            right: -40,
            top: -13,
            background: "#EB433A",
            filter: "blur(222px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 171.73,
            height: 238.21,
            left: 24,
            top: 295.9,
            background: "#1A8FFF",
            filter: "blur(200px)",
          }}
        />
        <img
          src="/landing/cta-pins.png"
          alt=""
          style={{
            position: "absolute",
            width: 1148,
            height: 1122,
            left: 468,
            top: -404,
            opacity: 0.15,
            transform: "scaleX(-1)",
            objectFit: "cover",
          }}
        />
      </div>

      <div className="cta-row relative z-10 mx-auto flex w-full max-w-[1152px] flex-col items-start gap-12">
        <div className="flex w-full max-w-[558px] flex-col items-start" style={{ gap: 36 }}>
          <span className="block h-px w-8 bg-[#97b6f7]" />
          <h2
            className="cta-title"
            style={{
              margin: 0,
              fontFamily: displayFont,
              fontStyle: "normal",
              fontWeight: 700,
              fontSize: 40,
              lineHeight: "53px",
              letterSpacing: "-0.025em",
              color: "#E0EAFF",
            }}
          >
            Ready to Transform Disaster Response?
          </h2>
          <p
            style={{
              fontFamily: bodyFont,
              fontWeight: 400,
              fontSize: 16,
              lineHeight: "21px",
              color: "#F6F7F9",
            }}
          >
            {AVAILABILITY.online} {AVAILABILITY.demo}
          </p>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <a
              href={WEB_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#0033ad]"
              style={{
                gap: 8,
                padding: "16px 24px",
                minHeight: 56,
                fontFamily: bodyFont,
                fontWeight: 500,
                fontSize: 16,
                lineHeight: "21px",
                letterSpacing: "-0.05em",
                color: "#F6F7F9",
                textTransform: "uppercase",
              }}
            >
              Explore the Platform
              <ArrowUpRight className="size-6" aria-hidden />
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center justify-center border border-[#f6f7f9]"
              style={{
                padding: "16px 24px",
                minHeight: 48,
                fontFamily: bodyFont,
                fontWeight: 500,
                fontSize: 12,
                lineHeight: "16px",
                letterSpacing: "-0.05em",
                color: "#F6F7F9",
                textTransform: "uppercase",
              }}
            >
              Explore Simulated Demo
            </a>
          </div>
        </div>

        <ul className="flex w-full max-w-[400px] flex-col" style={{ gap: 24 }}>
          <li
            style={{
              fontFamily: bodyFont,
              fontWeight: 500,
              fontSize: 10,
              lineHeight: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "#FFE2E0",
            }}
          >
            {AVAILABILITY.android}
          </li>
          {notes.map(([Icon, title, body]) => (
            <li key={title} className="flex items-center" style={{ gap: 12 }}>
              <span className="flex size-9 shrink-0 items-center justify-center border border-[#e0eaff] bg-[#041125] text-[#97b6f7]">
                <Icon className="size-6" />
              </span>
              <span className="min-w-0" style={{ width: 270 }}>
                <p
                  style={{
                    fontFamily: bodyFont,
                    fontWeight: 500,
                    fontSize: 12,
                    lineHeight: "16px",
                    textTransform: "uppercase",
                    color: "#F6F7F9",
                  }}
                >
                  {title}
                </p>
                <p
                  style={{
                    marginTop: 4,
                    fontFamily: bodyFont,
                    fontWeight: 400,
                    fontSize: 10,
                    lineHeight: "13px",
                    color: "#E1E5EA",
                  }}
                >
                  {body}
                </p>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
