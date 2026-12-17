import Link from "next/link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo, LogoSymbol } from "@/components/logo";
import { SiteDock } from "@/components/site-dock";
import { SiteNav } from "@/components/site-nav";
import { SoundToggle } from "@/components/sound-toggle";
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
    // Named so page transitions leave it in place (see globals.css). The name makes the
    // header its own stacking context, which traps the phone dock's z-index inside it,
    // so the header itself must sit above the page content.
    <header className="relative z-50 px-4 pt-4" style={{ viewTransitionName: "site-header" }}>
      {/* Three columns from md up, so the menu sits at the true center whatever the sides measure. */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 md:grid md:grid-cols-[1fr_auto_1fr]">
        {/* Full logo from sm up; on phones only the symbol, so the language and theme controls still fit. */}
        <Link href={`/${locale}`} className="site-logo shrink-0 justify-self-start text-foreground">
          <LogoSymbol title={profile.name} className="h-8 w-auto sm:hidden" />
          {/* The wordmark sits low in its box (room for the arch above); lift it so its
              letters line up with the menu. The splash measures it where it ends up. */}
          <Logo title={profile.name} className="hidden h-7 w-auto -translate-y-1.5 sm:block" />
        </Link>
        <SiteNav locale={locale} nav={nav} className="hidden md:flex" />
        {/* Fixed bottom-right on phones, with the menu, socials and sound switch. */}
        <SiteDock locale={locale} nav={nav} />
        <div className="flex items-center gap-2 justify-self-end">
          <LanguageSwitcher
            current={locale}
            label={language.label}
            names={{ id: language.id, en: language.en }}
          />
          <SoundToggle label={nav.sound} className="hidden md:flex" />
          <ThemeToggle label={theme.label} />
        </div>
      </div>
    </header>
  );
}
