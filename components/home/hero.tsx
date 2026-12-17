"use client";

import { IconBriefcase, IconSchool, IconStack2 } from "@tabler/icons-react";
import { motion, useReducedMotion, type Transition, type Variants } from "motion/react";
import Image from "next/image";
import { Fragment } from "react";
import { useOpening } from "@/components/opening";
import { profile } from "@/content/profile";
import type { Dictionary } from "@/app/[lang]/dictionaries";
import { Emphasis } from "./emphasis";

const ease = [0.22, 1, 0.36, 1] as const;

export function HomeHero({ t }: { t: Dictionary["home"] }) {
  // Everything here waits for the opening splash to hand over the name.
  const { opened } = useOpening();
  const reduceMotion = useReducedMotion();
  const timing = (duration: number): Transition => (reduceMotion ? { duration: 0 } : { duration, ease });

  const sequence: Variants = {
    hidden: {},
    visible: { transition: reduceMotion ? {} : { staggerChildren: 0.12 } },
  };
  const rise: Variants = {
    hidden: { opacity: 0, y: 18, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: timing(0.6) },
  };
  // The headline arrives a word at a time, inside the same sequence.
  const words: Variants = {
    hidden: {},
    visible: { transition: reduceMotion ? {} : { staggerChildren: 0.05 } },
  };
  const word: Variants = {
    hidden: { opacity: 0, y: "0.35em", filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: timing(0.7) },
  };

  const facts = [
    { Icon: IconBriefcase, label: t.facts.now, value: `${profile.position}, ${profile.company}` },
    { Icon: IconStack2, label: t.facts.field.label, value: t.facts.field.value },
    { Icon: IconSchool, label: t.facts.education.label, value: t.facts.education.value },
  ];

  return (
    <motion.section
      className="relative mx-auto max-w-6xl px-4 pt-14 sm:pt-20"
      variants={sequence}
      initial="hidden"
      animate={opened ? "visible" : "hidden"}
    >
      <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:gap-14">
        <div className="min-w-0 flex-1">
          <motion.p
            variants={rise}
            className="mb-7 font-mono text-xs tracking-[0.1em] text-stone-600 uppercase sm:text-[13px] dark:text-stone-400"
          >
            {t.eyebrow}
          </motion.p>
          {/* Parallel sentences, each on its own line, each ending on its italic word. */}
          <motion.h1
            variants={words}
            className="text-[2.25rem] leading-[1.05] font-medium tracking-[-0.03em] text-gray-900 sm:text-5xl lg:text-[4rem] dark:text-gray-50"
          >
            {t.headline.map((sentence, s) => (
              <Fragment key={s}>
                {s > 0 && " "}
                <span className="block">
                  {sentence.lead.split(" ").map((w, i) => (
                    <Fragment key={i}>
                      <motion.span variants={word} className="inline-block">
                        {w}
                      </motion.span>{" "}
                    </Fragment>
                  ))}
                  <motion.span variants={word} className="inline-block">
                    <Emphasis>{sentence.emphasis}</Emphasis>
                  </motion.span>
                </span>
              </Fragment>
            ))}
          </motion.h1>
          {/* No button here: the invitation waits at the end of the page, and Kontak is in the header. */}
          <motion.p
            variants={rise}
            className="mt-9 max-w-[560px] text-[17px] leading-relaxed text-stone-600 dark:text-stone-400"
          >
            {t.intro}
          </motion.p>
        </div>

        <motion.figure variants={rise} className="w-full max-w-[340px] shrink-0 lg:w-[340px]">
          {/* An arch, after the gate in the logo. */}
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-2xl bg-stone-200 dark:bg-stone-800">
            <Image
              src={profile.avatar}
              alt={t.photoAlt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="340px"
              className="object-cover object-[center_22%]"
            />
          </div>
          <figcaption className="mt-3 font-mono text-xs tracking-[0.06em] text-stone-600 uppercase dark:text-stone-400">
            {t.photoCaption}
          </figcaption>
        </motion.figure>
      </div>

      <motion.ul
        variants={rise}
        className="mt-16 grid gap-6 border-t border-stone-300 pt-7 sm:grid-cols-3 lg:mt-18 dark:border-white/15"
      >
        {facts.map(({ Icon, label, value }) => (
          <li key={label} className="flex items-start gap-3.5">
            <Icon className="size-[22px] shrink-0 text-dawn-deep dark:text-dawn-soft" stroke={1.5} aria-hidden="true" />
            <div>
              <p className="text-[13px] text-stone-600 dark:text-stone-400">{label}</p>
              <p className="font-medium text-gray-900 dark:text-gray-50">{value}</p>
            </div>
          </li>
        ))}
      </motion.ul>
    </motion.section>
  );
}
