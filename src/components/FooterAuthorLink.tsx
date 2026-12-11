import { Globe, Linkedin } from "lucide-react";
import { type AppAuthor, appAuthorHref } from "../content/app-authors";
import { bodyFont } from "./landing/frame";

export function FooterAuthorLink({ author, dark }: { author: AppAuthor; dark: boolean }) {
  const href = appAuthorHref(author);
  const portfolioLink = Boolean(author.portfolioUrl && href === author.portfolioUrl);
  const iconClass = `size-3 shrink-0 ${dark ? "text-[#97b6f7]" : "text-[#0033ad]"}`;

  return (
    <a
      href={href}
      target="_blank"
      rel={author.portfolioUrl ? "me noopener noreferrer" : "noopener noreferrer"}
      itemProp="url"
      className="inline-flex cursor-pointer items-center gap-1.5 hover:underline"
      style={{
        fontFamily: bodyFont,
        fontWeight: 400,
        fontSize: 10,
        lineHeight: "normal",
        color: dark ? "#c5d0e4" : "#191f29",
      }}
    >
      {portfolioLink ? (
        <Globe className={iconClass} aria-hidden />
      ) : (
        <Linkedin className={`${iconClass} opacity-90`} aria-hidden />
      )}
      {author.surname} — {author.role}
    </a>
  );
}