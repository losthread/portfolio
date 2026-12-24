"use client";

import { createContext, useContext } from "react";

const PreviewPlayContext = createContext<boolean | null>(null);

export function usePreviewPlay() {
  return useContext(PreviewPlayContext);
}
