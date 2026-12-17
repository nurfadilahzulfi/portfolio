import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { ClickSounds } from "@/components/click-sounds";
import { ForgeSplash } from "@/components/forge-splash";
import { InlineScript } from "@/components/inline-script";
import { OpeningProvider } from "@/components/opening";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { locales } from "@/lib/i18n";
import { splashInitScript } from "@/lib/splash";
import { themeInitScript } from "@/lib/theme";
import { getDictionary, getLocale } from "./dictionaries";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Only ever one italic word per headline on the home page, set as emphasis.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// Pages set their own title and alternates; this supplies the shared suffix.
export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return {
    title: { default: dict.meta.title, template: `%s | ${profile.name}` },
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={themeInitScript} />
        <InlineScript html={splashInitScript} />
      </head>
      <body className="min-h-full flex flex-col">
        {/* The splash holds the page's entrances until it hands over (see components/opening.tsx). */}
        <OpeningProvider>
          <ClickSounds />
          <SiteHeader locale={locale} dict={dict} />
          {children}
          <ForgeSplash name={profile.name} eyebrow={dict.splash.eyebrow} />
        </OpeningProvider>
      </body>
    </html>
  );
}
