// The forging splash (components/forge-splash.tsx): timings and the pre-paint skip check.
import { locales } from "@/lib/i18n";

export const SPLASH = {
  // Seconds before the first strike, and between strikes.
  firstStrike: 0.3,
  strikeEvery: 0.085,
  // Pause on the finished name before it flies to the header logo, and the flight itself.
  hold: 0.6,
  flight: 0.9,
  // Sparks thrown by each strike.
  sparks: 6,
  // Phones: below Tailwind's sm breakpoint the header shows only the logo symbol, so the name is
  // struck smaller and faster, then fades while the ember flies on to become the symbol's sun.
  compact: {
    below: 640,
    strikeEvery: 0.06,
    hold: 0.4,
    flight: 0.8,
    sparks: 4,
  },
} as const;

// Only a first landing on the home page (/id or /en) is forged; deep links open straight away.
const homePath = `^/(${locales.join("|")})/?$`;

// Runs in <head> before first paint. Other pages and reduced-motion visitors are marked so CSS hides
// the splash at once, instead of showing a dark screen until the JavaScript loads. The component
// reads the same mark. Every full load of the home page, a refresh included, plays it.
export const splashInitScript = `(function(){try{var h=document.documentElement;if(!new RegExp("${homePath}").test(location.pathname)||matchMedia("(prefers-reduced-motion: reduce)").matches)h.setAttribute("data-nosplash","")}catch(e){}})()`;
