import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo, LogoSymbol } from "@/components/logo";
import { SiteDock } from "@/components/site-dock";
import { ThemeToggle } from "@/components/theme-toggle";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";

type SiteHeaderProps = {
  locale: Locale;
  dict: Pick<Dictionary, "language" | "theme" | "nav">;
};

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const { language, theme, nav } = dict;
  return (
    // Named so page transitions leave it in place (see globals.css); relative so
    // the dock's absolute position is measured from here. The name makes the
    // header its own stacking context, which traps the dock's z-index inside it,
    // so the header itself must sit above the page content.
    <header className="relative z-50 px-4 pt-4" style={{ viewTransitionName: "site-header" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        {/* Full logo from sm up; on phones only the symbol, so the language and theme controls still fit. */}
        <Link href={`/${locale}`} className="site-logo shrink-0 text-foreground">
          <LogoSymbol title={profile.name} className="h-8 w-auto sm:hidden" />
          <Logo title={profile.name} className="hidden h-7 w-auto sm:block" />
        </Link>
        {/* Top-center of the page on desktop (scrolls with it); fixed bottom-right on phones. */}
        <SiteDock locale={locale} nav={nav} />
        <div className="flex items-center gap-2">
          <LanguageSwitcher
            current={locale}
            label={language.label}
            names={{ id: language.id, en: language.en }}
          />
          <ThemeToggle label={theme.label} />
        </div>
      </div>
    </header>
  );
}
