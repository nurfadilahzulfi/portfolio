import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import { ClosingSection, FeaturedProjects, JourneySection, ProofSection } from "@/components/home/sections";
import { PageTransition } from "@/components/page-transition";
import { localizedAlternates } from "@/lib/i18n";
import { getDictionary, getLocale } from "./dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  return {
    title: { absolute: dict.meta.title },
    alternates: localizedAlternates(locale),
  };
}

export default async function Home() {
  const [locale, dict] = await Promise.all([getLocale(), getDictionary()]);
  const t = dict.home;

  return (
    <PageTransition>
      <main className="flex flex-1 flex-col">
        <HomeHero t={t} />

        {/* No hard edge under the hero: the near black of everything below rises into it.
            In the dark theme the hero is already near black, so the hand-over is short. */}
        <div
          aria-hidden="true"
          className="mt-10 h-40 bg-linear-to-b from-ink/0 via-ink/55 to-ink sm:h-56 dark:h-6 sm:dark:h-10"
        />

        {/* Clipped so the glow behind the closing invitation ends with the page. */}
        <div className="flex-1 overflow-hidden bg-ink text-stone-100">
          <ProofSection t={t} locale={locale} />
          <FeaturedProjects t={t} locale={locale} />
          <JourneySection t={t} locale={locale} />
          <ClosingSection t={t} />
        </div>

        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-40" />
      </main>
    </PageTransition>
  );
}
