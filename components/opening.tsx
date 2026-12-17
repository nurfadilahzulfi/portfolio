"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

type Opening = {
  // False while the splash is forging the name; page entrances wait until it turns true.
  opened: boolean;
  open: () => void;
};

// Without a provider (or once the splash is done) everything counts as opened.
const OpeningContext = createContext<Opening>({ opened: true, open: () => {} });

// The splash and the page content it uncovers live in different parts of the tree; this is the
// one flag they share. It starts closed on every full page load: the splash opens it straight
// away when it is skipped (phones, reduced motion, repeat visits).
export function OpeningProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false);
  const open = useCallback(() => setOpened(true), []);
  const value = useMemo(() => ({ opened, open }), [opened, open]);
  return <OpeningContext.Provider value={value}>{children}</OpeningContext.Provider>;
}

export const useOpening = () => useContext(OpeningContext);
