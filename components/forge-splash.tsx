"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { LOGO_GEOMETRY, SYMBOL_GEOMETRY } from "@/components/logo";
import { useOpening } from "@/components/opening";
import { SPLASH } from "@/lib/splash";

/**
 * The opening splash, adapted from the "Forge" hero: the name is struck letter by letter on an anvil
 * in the page's own background (light or dark, so the hand-off never flashes), sparks fly, the metal cools from white-hot through the Fajar orange, a molten ember drops
 * last, then the name flies into the header and lands exactly on the logo's wordmark while the ember
 * becomes its sun. On phones, where the header shows only the logo symbol, the name is struck
 * smaller and faster, then fades while the ember flies on to become the symbol's sun.
 * It plays on every full load of the home page (a refresh included; moving between pages inside the
 * site does not replay it); any key, click or tap skips it.
 */

type Stage = "dark" | "forge" | "handoff" | "skip" | "done";

// A strike lasts this long; its hammer blow lands a third of the way in.
const STRIKE = 0.42;
// The ember falls after the last letter.
const DOT_DROP = 0.48;
// Metal cooling, per theme. Dark: white-hot, orange, Fajar, then the light ink the name holds on the
// dark anvil. Light: white-hot would vanish on a light page, so the metal starts at a soft orange,
// deepens through Fajar, and settles in the page's ink; its glow is a faint warm halo.
const FORGE = {
  dark: {
    cooling: ["#FFF6DD", "#FFC285", "#E4572E", "#EDEDED"],
    glow: [
      "0 0 34px rgba(255,190,120,0.95)",
      "0 0 22px rgba(228,87,46,0.6)",
      "0 0 8px rgba(228,87,46,0.2)",
      "0 0 0 rgba(228,87,46,0)",
    ],
  },
  light: {
    cooling: ["#F0805F", "#E4572E", "#B5401C", "#171717"],
    glow: [
      "0 0 18px rgba(228,87,46,0.35)",
      "0 0 10px rgba(228,87,46,0.2)",
      "0 0 4px rgba(228,87,46,0.08)",
      "0 0 0 rgba(228,87,46,0)",
    ],
  },
};
const FLIGHT_EASE = [0.7, 0, 0.2, 1] as const;

// Phones get the compact pace: quicker strikes, a shorter hold and flight, and fewer sparks.
const paceFor = (compact: boolean) => (compact ? SPLASH.compact : SPLASH);

const timings = (letters: string[], compact: boolean) => {
  const pace = paceFor(compact);
  const strikeAt = (index: number) => SPLASH.firstStrike + index * pace.strikeEvery;
  const impactAt = (index: number) => strikeAt(index) + STRIKE * 0.35;
  const dotAt = strikeAt(letters.length) + 0.06;
  const dotImpact = dotAt + DOT_DROP;
  return { strikeAt, impactAt, dotAt, dotImpact, handoffAt: dotImpact + pace.hold, flight: pace.flight, sparks: pace.sparks };
};

// Same sparks on every load: a seeded hash instead of Math.random, which would break hydration.
const rand = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const round = (value: number) => Math.round(value * 10) / 10;
const sparksFor = (seed: number, count: number) =>
  Array.from({ length: count }, (_, i) => {
    const angle = -Math.PI * (0.1 + 0.8 * rand(seed * 31 + i));
    const speed = 50 + 90 * rand(seed * 17 + i * 3);
    return {
      x: round(Math.cos(angle) * speed),
      y: round(Math.sin(angle) * speed),
      fall: round(30 + 50 * rand(seed * 7 + i * 11)),
      size: round(2 + 2.5 * rand(seed * 5 + i)),
      duration: round(0.55 + 0.35 * rand(seed * 13 + i * 5)),
    };
  });
type SparkShape = ReturnType<typeof sparksFor>[number];

// One spark: a single compositor animation, held invisible until its strike lands.
function Spark({ spark, at, go }: { spark: SparkShape; at: number; go: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animation = useRef<Animation | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!go || !node || animation.current) return;
    const easing = "ease-out";
    animation.current = node.animate(
      [
        { opacity: 0, transform: "translate(0px, 0px)", offset: 0, easing },
        { opacity: 1, transform: "translate(0px, 0px)", offset: 0.02, easing },
        { opacity: 1, transform: `translate(${spark.x * 0.6}px, ${spark.y * 0.6}px)`, offset: 0.4, easing },
        { opacity: 0, transform: `translate(${spark.x}px, ${spark.y + spark.fall}px)`, offset: 1 },
      ],
      { duration: spark.duration * 1000, delay: at * 1000, fill: "both" },
    );
  }, [go, spark, at]);

  useEffect(
    () => () => {
      animation.current?.cancel();
      animation.current = null;
    },
    [],
  );

  return (
    <span
      ref={ref}
      style={{ opacity: 0, width: spark.size, height: spark.size }}
      className="forge-spark absolute rounded-full"
    />
  );
}

function Sparks({ seed, count, at, go }: { seed: number; count: number; at: number; go: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute bottom-[0.1em] left-1/2 size-0">
      {sparksFor(seed, count).map((spark, index) => (
        <Spark key={index} spark={spark} at={at} go={go} />
      ))}
    </span>
  );
}

type ForgeSplashProps = {
  // The name that is forged; it must match the logo's wordmark.
  name: string;
  // Small line under the name while it is struck.
  eyebrow: string;
};

export function ForgeSplash({ name, eyebrow }: ForgeSplashProps) {
  const [stage, setStage] = useState<Stage>("dark");
  // The ink the name cools to as it lands: the header logo's colour in the current theme.
  const [ink, setInk] = useState<string | null>(null);
  // Phone layout: set before the first strike, from the same breakpoint that swaps the header logo.
  const [compact, setCompact] = useState(false);
  // The theme the metal is forged for, read from the .dark class the theme script sets before paint.
  const [palette, setPalette] = useState(FORGE.dark);

  const wordRef = useRef<HTMLDivElement>(null);
  const baselineRef = useRef<HTMLSpanElement>(null);
  const emberRef = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const openedRef = useRef(false);
  const shakeX = useMotionValue(0);

  const reduceMotion = useReducedMotion();
  const { open: openPage } = useOpening();

  const letters = name.split("");
  const { strikeAt, impactAt, dotAt, dotImpact, handoffAt, flight, sparks } = timings(letters, compact);
  const go = stage === "forge" || stage === "handoff";

  useEffect(() => {
    // Once the page has been handed over, the splash never starts again.
    if (openedRef.current) return;

    const html = document.documentElement;
    const timers: number[] = [];
    const later = (seconds: number, run: () => void) => timers.push(window.setTimeout(run, seconds * 1000));
    let cancelled = false;

    const open = () => {
      if (openedRef.current) return;
      openedRef.current = true;
      openPage();
    };
    const finish = () => {
      html.removeAttribute("data-splash");
      setStage("done");
    };
    // On landing the header logo fades in under the name and ember, which sit exactly on top of it,
    // so only the parts the splash does not draw (the arch) appear; then the splash goes.
    const land = () => {
      html.setAttribute("data-splash", "land");
      later(0.3, finish);
    };

    if (reduceMotion || html.hasAttribute("data-nosplash")) {
      later(0, () => {
        open();
        finish();
      });
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }

    const isCompact = window.matchMedia(`(max-width: ${SPLASH.compact.below - 0.02}px)`).matches;
    const plan = timings(letters, isCompact);

    // Hides the header logo while the forged name flies in to take its place.
    html.setAttribute("data-splash", "on");
    let handed = false;

    const handoff = () => {
      if (handed) return;
      handed = true;

      const word = wordRef.current;
      const baseline = baselineRef.current;
      const ember = emberRef.current;
      const logo = document.querySelector<SVGSVGElement>(
        isCompact ? '[data-splash-target="symbol"]' : '[data-splash-target="logo"]',
      );
      const target = logo?.getBoundingClientRect();
      const options = { duration: plan.flight, ease: FLIGHT_EASE };

      setInk(logo ? getComputedStyle(logo).color : null);
      setStage("handoff");
      open();

      if (!word || !baseline || !ember || !logo || !target || target.width === 0) {
        later(0.4, finish);
        return;
      }

      // Phones: the name stays where it is and fades (see the letters below); the ember flies alone
      // to the symbol's sun, and its lower half is clipped away to leave the half disc.
      if (isCompact) {
        const S = SYMBOL_GEOMETRY;
        const k = target.height / S.viewBox.height;
        const e = ember.getBoundingClientRect();
        const sunX = target.left + (S.sun.cx - S.viewBox.x) * k;
        const sunY = target.top + (S.sun.cy - S.viewBox.y) * k;
        animate(
          ember,
          {
            x: sunX - (e.left + e.width / 2),
            y: sunY - (e.top + e.height / 2),
            scale: (2 * S.sun.r * k) / e.width,
            clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 50% 0%)"],
          },
          options,
        ).then(land);
        return;
      }

      // Scale and move the name so its pen origin and baseline land on the wordmark's.
      const G = LOGO_GEOMETRY;
      const k = target.height / G.viewBox.height;
      const from = word.getBoundingClientRect();
      const scale = (G.wordmark.fontSize * k) / parseFloat(getComputedStyle(word).fontSize);
      const penX = target.left + (G.wordmark.x - G.viewBox.x) * k;
      const penY = target.top + (G.wordmark.baseline - G.viewBox.y) * k;
      const base = baseline.getBoundingClientRect().top;
      const x = penX - from.left;
      const y = penY - from.top - scale * (base - from.top);

      animate(word, { x: [0, x], y: [0, y], scale: [1, scale] }, options).then(land);

      // The ember flies to the sun: it moves inside the scaling name, so its own move is in the
      // name's local units. On landing its lower half is clipped away, leaving the half-disc sun.
      const e = ember.getBoundingClientRect();
      const cx = e.left + e.width / 2;
      const cy = e.top + e.height / 2;
      const landX = from.left + x + scale * (cx - from.left);
      const landY = from.top + y + scale * (cy - from.top);
      const sunX = target.left + (G.sun.cx - G.viewBox.x) * k;
      const sunY = target.top + (G.sun.cy - G.viewBox.y) * k;
      animate(
        ember,
        {
          x: (sunX - landX) / scale,
          y: (sunY - landY) / scale,
          scale: (2 * G.sun.r * k) / (e.width * scale),
          clipPath: ["inset(0% 0% 0% 0%)", "inset(0% 0% 50% 0%)"],
        },
        options,
      );
    };

    // A hammer blow jolts the whole frame by a couple of pixels.
    const jolt = (strength: number) => {
      animate(shakeX, [0, -strength, strength * 0.6, 0], { duration: 0.16 });
    };

    const begin = () => {
      setCompact(isCompact);
      setPalette(html.classList.contains("dark") ? FORGE.dark : FORGE.light);
      setStage("forge");
      letters.forEach((letter, index) => {
        if (letter !== " ") later(plan.impactAt(index), () => jolt(2));
      });
      later(plan.dotImpact, () => jolt(3.5));
      later(plan.handoffAt, handoff);
    };

    // Wait for Geist, so the letters are struck in the logo's font rather than swapped mid-strike.
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      begin();
    };
    document.fonts.ready.then(() => !cancelled && start());
    later(0.7, start);

    // Any key, click or tap skips: the splash simply fades, since a half-struck name should not fly.
    const skip = () => {
      if (handed) return;
      handed = true;
      started = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.length = 0;
      setStage("skip");
      open();
      later(0.35, finish);
    };
    skipRef.current = skip;
    window.addEventListener("keydown", skip, { once: true });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("keydown", skip);
      html.removeAttribute("data-splash");
    };
    // The splash runs once per page load; its inputs are fixed for that load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduceMotion]);

  if (stage === "done") return null;

  const leaving = stage === "handoff" || stage === "skip";

  return (
    <div
      aria-hidden
      onPointerDown={() => skipRef.current()}
      className="forge-splash fixed inset-0 z-[100] grid cursor-pointer place-items-center"
    >
      {/* The anvil's ground, in the page's own background, lifts as the name leaves, uncovering the page
          already opening underneath. */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: leaving ? 0 : 1 }}
        transition={{ duration: stage === "skip" ? 0.3 : flight * 0.85, ease: "easeInOut" }}
        className="absolute inset-0 bg-background"
      />

      {/* Heat that builds with every strike and dies with the hand-off. */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: stage === "forge" ? 1 : 0, scale: stage === "forge" ? 1 : 1.2 }}
        transition={{ duration: stage === "forge" ? handoffAt : 0.5, ease: "easeOut" }}
        className="forge-splash-heat absolute size-[70vmin] rounded-full"
      />

      <motion.div
        style={{ x: shakeX }}
        animate={{ opacity: stage === "skip" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
        className="relative flex flex-col items-center"
      >
        <div
          ref={wordRef}
          className="forge-splash-word relative flex origin-top-left items-baseline font-sans font-semibold leading-none tracking-[-0.015em] text-foreground"
        >
          {/* The anvil: a faint line the letters are struck against. */}
          <motion.span
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: stage === "forge" ? 1 : 0, scaleX: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-x-[-6%] bottom-[0.02em] h-px bg-black/10 dark:bg-white/15"
          />

          {letters.map((letter, index) => (
            <span key={index} className="relative inline-block">
              <motion.span
                initial={{ opacity: 0 }}
                animate={
                  stage === "handoff" && ink
                    ? {
                        // Phones: the name lifts away and fades; elsewhere it cools to the logo's ink as it lands.
                        opacity: compact ? 0 : 1,
                        y: compact ? "-0.18em" : "0em",
                        scaleX: 1,
                        scaleY: 1,
                        color: ink,
                        textShadow: palette.glow[3],
                      }
                    : go
                      ? {
                          opacity: 1,
                          y: ["-0.32em", "0em", "0em"],
                          scaleY: [1.1, 0.82, 1],
                          scaleX: [0.94, 1.14, 1],
                          color: palette.cooling,
                          textShadow: palette.glow,
                        }
                      : { opacity: 0 }
                }
                transition={
                  stage === "handoff"
                    ? compact
                      ? { duration: flight * 0.6, ease: "easeOut", delay: index * 0.015 }
                      : { duration: flight, ease: FLIGHT_EASE }
                    : {
                        opacity: { duration: 0.05, delay: strikeAt(index) },
                        y: { duration: STRIKE, delay: strikeAt(index), times: [0, 0.35, 1], ease: "easeOut" },
                        scaleY: { duration: STRIKE, delay: strikeAt(index), times: [0, 0.35, 1] },
                        scaleX: { duration: STRIKE, delay: strikeAt(index), times: [0, 0.35, 1] },
                        color: { duration: 1.3, delay: strikeAt(index) + 0.1, times: [0, 0.2, 0.55, 1] },
                        textShadow: { duration: 1.3, delay: strikeAt(index) + 0.1, times: [0, 0.2, 0.55, 1] },
                      }
                }
                className="inline-block origin-bottom"
              >
                {letter === " " ? " " : letter}
              </motion.span>

              {letter !== " " && (
                <>
                  {/* A flash on the anvil where the blow lands. */}
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={go ? { opacity: [0, 1, 0] } : { opacity: 0 }}
                    transition={{ duration: 0.5, delay: impactAt(index), times: [0, 0.15, 1] }}
                    className="forge-splash-flash absolute inset-x-[-25%] bottom-[-0.08em] h-[0.16em]"
                  />
                  <Sparks seed={index + 1} count={sparks} at={impactAt(index)} go={go} />
                </>
              )}
            </span>
          ))}

          {/* Zero-height marker whose top is the baseline, used to land the name on the wordmark's. */}
          <span ref={baselineRef} className="inline-block h-0 w-0 self-baseline" />

          {/* The ember falls last, molten, and flies on to become the logo's sun. */}
          <span className="relative ml-[0.12em] inline-flex items-end self-baseline">
            <motion.span
              initial={{ opacity: 0 }}
              animate={go ? { opacity: 1, y: ["-1.6em", "0em", "-0.06em", "0em"] } : { opacity: 0 }}
              transition={{
                opacity: { duration: 0.05, delay: dotAt },
                y: { duration: DOT_DROP + 0.2, delay: dotAt, times: [0, 0.7, 0.85, 1], ease: "easeIn" },
              }}
              className="inline-block"
            >
              <span ref={emberRef} className="forge-ember block size-[0.22em] rounded-full" />
            </motion.span>
            <Sparks seed={99} count={sparks * 2} at={dotImpact} go={go} />
          </span>
        </div>

        <motion.p
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{
            opacity: stage === "forge" ? 1 : 0,
            letterSpacing: stage === "forge" ? "0.32em" : "0.5em",
          }}
          transition={{ duration: stage === "forge" ? 0.9 : 0.25, delay: stage === "forge" ? dotImpact - 0.1 : 0 }}
          className="absolute top-[calc(100%+28px)] whitespace-nowrap font-mono text-[11px] uppercase text-stone-500 dark:text-[#A3A3A3]"
        >
          {eyebrow}
        </motion.p>
      </motion.div>
    </div>
  );
}
