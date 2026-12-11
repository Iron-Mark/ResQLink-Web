import type { CSSProperties } from "react";
import { bodyFont } from "./landing/frame";

export const footerColumnHeadingStyle: CSSProperties = {
  margin: 0,
  fontFamily: bodyFont,
  fontWeight: 700,
  fontSize: 10,
  lineHeight: "normal",
  textTransform: "uppercase",
};

export const footerLinkStyle = (dark: boolean): CSSProperties => ({
  fontFamily: bodyFont,
  fontWeight: 400,
  fontSize: 10,
  lineHeight: "normal",
  color: dark ? "#c5d0e4" : "#191f29",
});