import {
  IconArrowUpRight,
  IconBox,
  IconFolder,
  IconTruck,
  IconUsers,
  type Icon,
} from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import type { Locale } from "@/lib/i18n";
import { HeadlineText } from "./emphasis";

type SectionProps = { t: Dictionary["home"]; locale: Locale };

const kicker = "font-mono text-xs tracking-[0.08em] text-stone-400 uppercase";
const rule = "border-stone-800";

// One plain sign per project, for the line above its title.
const projectIcons: Record<string, Icon> = {
  hris: IconUsers,
  "it-inventory": IconBox,
  weighbridge: IconTruck,
};

export function ProofSection({ t, locale }: SectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10 pb-24 text-center sm:pb-32">
      <Reveal as="p" className={`${kicker} mb-6 text-[13px] tracking-[0.1em]`}>
        {t.proof.kicker}
      </Reveal>
      <Reveal
        as="h2"
        index={1}
        className="mx-auto max-w-4xl text-[2.5rem] leading-[1.04] font-medium tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]"
      >
        <HeadlineText headline={t.proof.headline} />
      </Reveal>
      <Reveal as="p" index={2} className="mx-auto mt-6 max-w-xl leading-relaxed text-stone-400">
        {t.proof.body}
      </Reveal>
      <Reveal index={3} className="mt-8">
        <Link
          href={`/${locale}/projects/hris`}
          className="inline-flex min-h-11 items-center gap-2 text-[15px] text-stone-100 underline decoration-stone-600 underline-offset-4 transition-colors hover:decoration-dawn"
        >
          {t.proof.link}
          <IconArrowUpRight className="size-4" stroke={1.5} aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

export function FeaturedProjects({ t, locale }: SectionProps) {
  const featured = projects.filter((project) => project.featured);
  if (featured.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:pb-32">
      <div className={`mb-12 flex flex-wrap items-end justify-between gap-4 border-b ${rule} pb-6`}>
        <Reveal as="h2" className="text-4xl leading-[1.05] font-medium tracking-[-0.03em] sm:text-5xl">
          <HeadlineText headline={t.projects.headline} />
        </Reveal>
        <Reveal index={1}>
          <Link
            href={`/${locale}/projects`}
            className="inline-flex min-h-11 items-center gap-2 text-[15px] text-stone-100 transition-colors hover:text-dawn-soft"
          >
            {t.projects.all}
            <IconArrowUpRight className="size-4" stroke={1.5} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>

      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => {
          const { featured: card } = project;
          if (!card) return null;
          const ProjectIcon = projectIcons[project.slug] ?? IconFolder;
          return (
            <Reveal as="li" index={i} key={project.slug}>
              <Link href={`/${locale}/projects/${project.slug}`} className="group flex flex-col gap-3.5" prefetch>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-stone-900">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-left-top opacity-90 transition-[opacity,scale] duration-500 group-hover:opacity-100 motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
                <p className={`${kicker} mt-1.5 flex items-center gap-2 tracking-[0.06em]`}>
                  <ProjectIcon className="size-[15px] text-dawn-soft" stroke={1.5} aria-hidden="true" />
                  {card.kind[locale]} · {project.year}
                </p>
                <h3 className="text-[1.375rem] leading-snug font-medium tracking-[-0.015em] text-stone-100 transition-colors group-hover:text-dawn-soft">
                  {project.title[locale]}
                </h3>
                <p className="text-[15px] leading-relaxed text-stone-400">{card.summary[locale]}</p>
                <p className="font-mono text-xs leading-relaxed text-stone-300">{card.tech.join(" · ")}</p>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}

export function JourneySection({ t, locale }: SectionProps) {
  const row = `grid gap-1 border-t ${rule} py-[18px] sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-5`;
  const period = "font-mono text-[13px] text-stone-400 uppercase";

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-16 px-4 pb-24 sm:pb-32 lg:flex-row">
      <div className="min-w-0 flex-[1_1_480px]">
        <Reveal as="h2" className="mb-7 text-4xl font-medium tracking-[-0.025em]">
          <HeadlineText headline={t.journey.headline} />
        </Reveal>
        <ol className={`border-b ${rule}`}>
          {profile.experience.map((job, i) => (
            <Reveal as="li" index={i} key={`${job.company}-${job.position}`} className={row}>
              <span className={period}>{job.period[locale]}</span>
              <span>
                <span className="font-medium text-stone-100">
                  {job.position}
                  {job.type && <span className="text-stone-400"> ({job.type[locale].toLowerCase()})</span>}
                </span>
                <br />
                <span className="text-[15px] text-stone-400">{job.company}</span>
              </span>
            </Reveal>
          ))}
          {profile.education.map((item, i) => (
            <Reveal as="li" index={profile.experience.length + i} key={item.school} className={row}>
              <span className={period}>{item.period}</span>
              <span>
                <span className="font-medium text-stone-100">
                  {item.program[locale]}
                  {item.gpa && ` · ${item.gpa[locale]}`}
                </span>
                <br />
                <span className="text-[15px] text-stone-400">{item.school}</span>
              </span>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="min-w-0 flex-[1_1_360px]">
        <Reveal as="h2" className="mb-7 text-4xl font-medium tracking-[-0.025em]">
          <HeadlineText headline={t.tools.headline} />
        </Reveal>
        <dl>
          {profile.stack.map((group, i) => (
            <Reveal index={i} key={group.label.en} className={`border-t ${rule} py-4`}>
              <dt className={`${kicker} mb-1.5`}>{group.label[locale]}</dt>
              <dd className="leading-relaxed text-stone-100">{group.items.join(", ")}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function ClosingSection({ t }: { t: Dictionary["home"] }) {
  return (
    <>
      <section className={`relative mx-auto max-w-6xl border-t ${rule} px-4 pt-24 pb-20 text-center`}>
        {/* The last of the dawn, low behind the invitation. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-260px] left-1/2 h-[520px] w-[min(760px,100%)] -translate-x-1/2 rounded-full"
          style={{ background: "radial-gradient(closest-side, rgba(228,87,46,0.32), rgba(228,87,46,0))" }}
        />
        <Reveal
          as="h2"
          className="relative mx-auto max-w-[820px] text-[2.6rem] leading-[1.02] font-medium tracking-[-0.035em] sm:text-6xl lg:text-7xl"
        >
          <HeadlineText headline={t.closing.headline} />
        </Reveal>
        <Reveal as="p" index={1} className="relative mx-auto mt-5 max-w-[480px] text-[17px] leading-relaxed text-stone-400">
          {t.closing.body}
        </Reveal>
        <Reveal index={2} className="relative mt-9">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-stone-100 py-1.5 pr-1.5 pl-7 font-semibold text-ink transition-colors hover:bg-white"
          >
            {t.closing.cta}
            <span className="flex size-[42px] items-center justify-center rounded-full bg-dawn text-[#1c0d07] transition-transform duration-300 group-hover:rotate-45">
              <IconArrowUpRight className="size-4" stroke={2} aria-hidden="true" />
            </span>
          </a>
        </Reveal>
      </section>

      {/* Bottom padding on phones clears the dock fixed in the corner. */}
      <footer className="relative mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 pt-6 pb-28 text-sm text-stone-400 sm:pb-10">
        <span>© {profile.name}</span>
        <span className="flex gap-6">
          {profile.socials.map((social) => (
            <a key={social.label} href={social.href} className="transition-colors hover:text-stone-100">
              {social.label}
            </a>
          ))}
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-stone-100">
            Email
          </a>
        </span>
      </footer>
    </>
  );
}
