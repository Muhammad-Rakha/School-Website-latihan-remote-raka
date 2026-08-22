"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface PosterModalContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  setOpen: (open: boolean) => void;
}

const PosterModalContext = createContext<PosterModalContextValue | null>(null);

export function PosterModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, open, close, setOpen: setIsOpen }),
    [isOpen, open, close]
  );

  return (
    <PosterModalContext.Provider value={value}>
      {children}
    </PosterModalContext.Provider>
  );
}

export function usePosterModal() {
  const ctx = useContext(PosterModalContext);
  if (!ctx) {
    throw new Error("usePosterModal must be used within a PosterModalProvider");
  }
  return ctx;
}