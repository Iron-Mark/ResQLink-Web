import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "../App";
import { WebAppModalProvider } from "../context/WebAppModalContext";
import { WEB_APP_URL } from "./availability";

describe("portfolio availability", () => {
  const html = renderToStaticMarkup(
    createElement(WebAppModalProvider, null, createElement(App)),
  );

  it("renders the standalone simulated dashboard and Android availability", () => {
    expect(html).toContain('id="faq"');
    expect(html).toContain('id="dashboard"');
    expect(html).toContain("Start Simulated Demo");
    expect(html).toContain("Private Android Release");
    expect(html).toContain("There is currently no public Android release available.");
    expect(html).toContain("The web app is live.");
  });

  it("provides web-app links without offering an APK download", () => {
    expect(html).toContain(`href="${WEB_APP_URL}"`);
    expect(html).not.toMatch(/drive\.google\.com|\.apk(?:["?]|$)|Download App|Download for Android/i);
  });
});
