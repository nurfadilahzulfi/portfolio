"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIndicatorGroup, NavIndicatorLine, useNavIndicator } from "@/components/nav-indicator";
import { localeCookie, locales, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

// Read by proxy.ts so a returning visitor lands on the language they picked.
function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

type LanguageSwitcherProps = {
  current: Locale;
  label: string;
  names: Record<Locale, string>;
};

export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <NavIndicatorGroup>
      <LanguageLinks {...props} />
    </NavIndicatorGroup>
  );
}

function LanguageLinks({ current, label, names }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const { shownKey, pointed, itemProps, rowProps } = useNavIndicator(current);

  // Swap only the first path segment so /id/projects becomes /en/projects.
  const hrefFor = (locale: Locale) => {
    const rest = pathname.split("/").slice(2).join("/");
    return `/${locale}${rest ? `/${rest}` : ""}`;
  };

  return (
    <nav aria-label={label} className="flex items-center text-sm font-semibold" {...rowProps}>
      {locales.map((locale) => {
        const active = locale === current;
        return (
          <Link
            key={locale}
            href={hrefFor(locale)}
            hrefLang={locale}
            lang={locale}
            title={names[locale]}
            aria-label={names[locale]}
            aria-current={active ? "true" : undefined}
            onClick={() => rememberLocale(locale)}
            className={cn(
              "relative flex min-h-11 min-w-9 items-center justify-center px-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:focus-visible:outline-white",
              active || locale === pointed
                ? "text-gray-900 dark:text-white"
                : "text-stone-600 dark:text-stone-400"
            )}
            {...itemProps(locale)}
          >
            {locale.toUpperCase()}
            {shownKey === locale && <NavIndicatorLine className="inset-x-1.5" />}
          </Link>
        );
      })}
    </nav>
  );
}
