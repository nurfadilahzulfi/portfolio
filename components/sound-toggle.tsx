"use client";

import { IconVolume, IconVolumeOff } from "@tabler/icons-react";
import { useSyncExternalStore } from "react";
import { isSoundOn, playSelect, setSoundOn, subscribeSound } from "@/lib/sound";
import { cn } from "@/lib/utils";

// Mutes the click sounds. On phones the same switch lives in the dock's menu.
export function SoundToggle({ label, className }: { label: string; className?: string }) {
  const soundOn = useSyncExternalStore(subscribeSound, isSoundOn, () => true);

  const toggle = () => {
    setSoundOn(!soundOn);
    // The global click listener checked before this flip, so confirm "on" here.
    if (!soundOn) playSelect();
  };

  const Icon = soundOn ? IconVolume : IconVolumeOff;
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={soundOn}
      title={label}
      onClick={toggle}
      className={cn(
        "size-11 items-center justify-center rounded-full border border-stone-200 text-gray-900 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 dark:border-white/15 dark:text-gray-50 dark:hover:bg-white/10 dark:focus-visible:outline-white",
        className
      )}
    >
      <Icon className="size-[18px]" stroke={1.5} aria-hidden="true" />
    </button>
  );
}
