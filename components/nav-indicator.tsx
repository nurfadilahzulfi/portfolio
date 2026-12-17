"use client";

import { LayoutGroup, motion, MotionConfig } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const spring = { type: "spring", stiffness: 520, damping: 42, mass: 0.6 } as const;

// One orange line shared by a row of links: it rests under the current item and
// slides to whichever item the pointer (or keyboard focus) is on.
export function useNavIndicator(currentKey: string | null) {
  const [pointed, setPointed] = useState<string | null>(null);
  const shownKey = pointed ?? currentKey;

  // Spread on each item. Leaving one item doesn't clear the line, so it glides
  // straight across the gaps; leaving the whole row (see rowProps) sends it home.
  const itemProps = (key: string) => ({
    onPointerEnter: () => setPointed(key),
    onFocus: () => setPointed(key),
    onBlur: () => setPointed(null),
  });
  const rowProps = { onPointerLeave: () => setPointed(null) };

  return { shownKey, pointed, itemProps, rowProps };
}

export function NavIndicatorGroup({ children }: { children: ReactNode }) {
  // Scopes the shared layoutId, so the menu's line and the language line never meet.
  const id = useId();
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={id}>{children}</LayoutGroup>
    </MotionConfig>
  );
}

// Render inside the shown item (which must be position: relative). Items with side
// padding pass a matching inset so the line spans the letters, not the padding.
export function NavIndicatorLine({ className }: { className?: string }) {
  return (
    <motion.span
      layoutId="nav-indicator"
      transition={spring}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-x-0 bottom-2 h-0.5 rounded-full bg-dawn", className)}
    />
  );
}
