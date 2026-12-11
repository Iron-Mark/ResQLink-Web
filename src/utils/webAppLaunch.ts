export const WEB_APP_LAUNCH_STORAGE_KEY = "resqlink.webApp.launch";

export type WebAppLaunchMode = "modal" | "tab";

export function getWebAppLaunchMode(): WebAppLaunchMode {
  try {
    return localStorage.getItem(WEB_APP_LAUNCH_STORAGE_KEY) === "tab" ? "tab" : "modal";
  } catch {
    return "modal";
  }
}

export function setWebAppLaunchMode(mode: WebAppLaunchMode) {
  try {
    localStorage.setItem(WEB_APP_LAUNCH_STORAGE_KEY, mode);
  } catch {
    // ignore private browsing / blocked storage
  }
}