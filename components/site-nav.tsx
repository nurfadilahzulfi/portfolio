"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NavIndicatorGroup, NavIndicatorLine, useNavIndicator } from "@/components/nav-indicator";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type SiteNavProps = {
  locale: Locale;
  nav: Dictionary["nav"];
  className?: string;
};

// The text menu from md up; phones use the dock's menu button instead (see SiteDock).
export function SiteNav(props: SiteNavProps) {
  return (
    <NavIndicatorGroup>
      <SiteNavLinks {...props} />
    </NavIndicatorGroup>
  );
}

function SiteNavLinks({ locale, nav, className }: SiteNavProps) {
  const pathname = usePathname();

  const items = [
    { key: "home", href: `/${locale}`, title: nav.home },
    { key: "profile", href: `/${locale}/profile`, title: nav.profile },
    { key: "projects", href: `/${locale}/projects`, title: nav.projects },
  ];
  // Home only matches itself; /projects stays active on a project's detail page.
  const current =
    items.find(({ key, href }) =>
      key === "home" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)
    )?.key ?? null;

  const { shownKey, pointed, itemProps, rowProps } = useNavIndicator(current);

  const linkClass = (key: string) =>
    cn(
      "relative flex min-h-11 items-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900 dark:focus-visible:outline-white",
      key === current && "font-semibold",
      key === current || key === pointed
        ? "text-gray-900 dark:text-white"
        : "text-stone-600 dark:text-stone-400"
    );

  return (
    <nav aria-label={nav.label} className={cn("items-center gap-7 text-[15px]", className)} {...rowProps}>
      {items.map(({ key, href, title }) => (
        <Link
          key={key}
          href={href}
          aria-current={key === current ? "page" : undefined}
          className={linkClass(key)}
          {...itemProps(key)}
        >
          {title}
          {shownKey === key && <NavIndicatorLine />}
        </Link>
      ))}
      <a href={`mailto:${profile.email}`} className={linkClass("contact")} {...itemProps("contact")}>
        {nav.contact}
        {shownKey === "contact" && <NavIndicatorLine />}
      </a>
    </nav>
  );
}
