"use client";

import { SakuraRain } from "sakura-rain/react";
import { useTheme } from "next-themes";
import { useIsPhone } from "@/hooks/use-reduced-motion";

export function LightModeSakuraRain() {
  const { resolvedTheme } = useTheme();
  const isPhone = useIsPhone();

  if (isPhone || resolvedTheme !== "light") return null;

  return (
    <SakuraRain
      count={60}
      speed={0.8}
      wind={0.1}
      size={[14, 17]}
      opacity={[0.4, 0.8]}
      colors={["#ff6b9d", "#ff8fbd", "#ffc0d9"]}
      zIndex={0}
      interactive={false}
      respectReducedMotion
    />
  );
}
