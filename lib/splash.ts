// The forging splash (components/forge-splash.tsx): timings and the pre-paint skip check.
import { locales } from "@/lib/i18n";

export const SPLASH = {
  // sessionStorage key: the splash plays once per browser tab session.
  storageKey: "nfz-splash-seen",
  // Narrower screens never see it.
  skipBelow: 1024,
  // Seconds before the first strike, and between strikes.
  firstStrike: 0.3,
  strikeEvery: 0.085,
  // Pause on the finished name before it flies to the header logo, and the flight itself.
  hold: 0.6,
  flight: 0.9,
  // Sparks thrown by each strike.
  sparks: 6,
} as const;

// Only a first landing on the home page (/id or /en) is forged; deep links open straight away.
const homePath = `^/(${locales.join("|")})/?$`;

// Runs in <head> before first paint. Other pages, phones, reduced-motion visitors and repeat
// visits in the same session are marked so CSS hides the splash at once, instead of showing a
// dark screen until the JavaScript loads. The component reads the same mark.
export const splashInitScript = `(function(){try{var h=document.documentElement,s=false;try{s=sessionStorage.getItem("${SPLASH.storageKey}")==="1"}catch(e){}if(s||!new RegExp("${homePath}").test(location.pathname)||matchMedia("(max-width: ${SPLASH.skipBelow - 0.02}px), (prefers-reduced-motion: reduce)").matches)h.setAttribute("data-nosplash","")}catch(e){}})()`;
