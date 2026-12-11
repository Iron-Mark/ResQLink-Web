import { CCIS_ACADEMIC_URL, THESIS_PARTNER_FACEBOOK } from "../content/partners";
import { bodyFont } from "./landing/frame";

const linkClass = (dark: boolean) =>
  [
    "cursor-pointer underline decoration-current/40 underline-offset-[3px]",
    "transition-colors duration-150",
    dark
      ? "hover:text-[#e0eaff] hover:decoration-[#97b6f7] active:text-[#c5d0e4]"
      : "hover:text-[#0033ad] hover:decoration-[#0033ad] active:text-[#00268a]",
  ].join(" ");

export function FooterThesisBlurb({ dark }: { dark: boolean }) {
  const className = linkClass(dark);
  return (
    <p
      itemProp="description"
      style={{
        fontFamily: bodyFont,
        fontWeight: 400,
        fontSize: 10,
        lineHeight: "normal",
        color: dark ? "#c5d0e4" : "#191f29",
      }}
    >
      Developed as an undergraduate thesis under the{" "}
      <a
        href={CCIS_ACADEMIC_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        College of Computing and Information Sciences
      </a>{" "}
      at the University of Makati, with{" "}
      <a href={THESIS_PARTNER_FACEBOOK.kalasag} target="_blank" rel="noopener noreferrer" className={className}>
        UMak KALASAG DRRM
      </a>{" "}
      and{" "}
      <a href={THESIS_PARTNER_FACEBOOK.paterosDrrmo} target="_blank" rel="noopener noreferrer" className={className}>
        Pateros
      </a>
      ,{" "}
      <a href={THESIS_PARTNER_FACEBOOK.pasigDrrmo} target="_blank" rel="noopener noreferrer" className={className}>
        Pasig
      </a>
      , and{" "}
      <a href={THESIS_PARTNER_FACEBOOK.makatiDrrmo} target="_blank" rel="noopener noreferrer" className={className}>
        Makati
      </a>{" "}
      DRRMO.
    </p>
  );
}