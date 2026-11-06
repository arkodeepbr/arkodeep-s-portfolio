import { createContext, useContext } from "react";

import type { SlideId } from "@/data/portfolio";

type DeckContextValue = {
  index: number;
  goTo: (id: SlideId) => void;
};

export const DeckContext = createContext<DeckContextValue | null>(null);

export function useDeck() {
  const ctx = useContext(DeckContext);
  if (!ctx) throw new Error("useDeck must be used inside <SlideDeck>");
  return ctx;
}
