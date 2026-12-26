"use client";

/*
 * Adapted from Bundui's MIT-licensed SnowfallBackground:
 * https://github.com/bundui/components/blob/c07468613dfe7db776f1749a0921a1e5e7bd33d5/components/core/backgrounds/snowfall.tsx
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useTheme } from "next-themes";
import { useIsPhone, useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  opacity: number;
  wind: number;
  amplitude: number;
  frequency: number;
  angle: number;
}

const naturalDistribution = () => {
  const r = Math.random();
  if (r < 0.3) return 0.1 + Math.random() * 0.3;
  if (r < 0.9) return 0.5 + Math.random();
  return 1.6 + Math.random() * 1.4;
};

const subscribeToMount = () => () => {};
const getMountedSnapshot = () => true;
const getServerMountedSnapshot = () => false;

export function DarkModeSnowfall() {
  const { resolvedTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const isPhone = useIsPhone();
  const mounted = useSyncExternalStore(
    subscribeToMount,
    getMountedSnapshot,
    getServerMountedSnapshot,
  );

  if (!mounted || isPhone || resolvedTheme !== "dark" || reduceMotion) return null;
  return <SnowfallBackground />;
}

function SnowfallBackground({
  count = 60,
  minRadius = 1,
  maxRadius = 2.5,
  minSpeed = 0.4,
  maxSpeed = 1.2,
  wind = 0.35,
  className = "",
}: {
  count?: number;
  minRadius?: number;
  maxRadius?: number;
  minSpeed?: number;
  maxSpeed?: number;
  wind?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const snowflakesRef = useRef<Snowflake[]>([]);
  const animationFrameRef = useRef<number>(0);

  const initSnowflakes = useCallback(
    (width: number, height: number) => {
      const isMobile = width < 768;
      const densityCount = Math.min(count, Math.floor((width * height) / 10000));
      const adjustedCount = Math.floor(densityCount * (isMobile ? 0.6 : 1));
      snowflakesRef.current = Array.from({ length: adjustedCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius:
          (minRadius + Math.random() * (maxRadius - minRadius)) *
          (isMobile ? 0.85 : 1),
        speed: minSpeed + Math.random() * (maxSpeed - minSpeed),
        opacity: 0.3 + Math.random() * 0.7,
        wind: (Math.random() - 0.5) * wind * 0.5,
        amplitude: naturalDistribution(),
        frequency: 0.001 + Math.random() * 0.008,
        angle: Math.random() * Math.PI * 2,
      }));
    },
    [count, maxRadius, minRadius, minSpeed, maxSpeed, wind],
  );

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const parent = canvas?.parentElement;
      if (!canvas || !parent) return;

      const { width, height } = parent.getBoundingClientRect();
      setDimensions({ width, height });
      canvas.width = width;
      canvas.height = height;
      initSnowflakes(width, height);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameRef.current);
    };
  }, [initSnowflakes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0 || dimensions.height === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      const snowColor =
        resolvedTheme === "dark" ? "rgba(255, 255, 255," : "rgba(220, 235, 255,";

      snowflakesRef.current.forEach((flake) => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${snowColor} ${flake.opacity})`;
        ctx.fill();

        flake.y += flake.speed;
        flake.angle += flake.frequency;
        flake.x += flake.wind + Math.sin(flake.angle) * flake.amplitude;

        if (flake.y > dimensions.height) {
          flake.y = -flake.radius;
          flake.x = Math.random() * dimensions.width;
          flake.amplitude = naturalDistribution();
          flake.frequency = 0.001 + Math.random() * 0.008;
        }

        if (flake.x > dimensions.width) flake.x = 0;
        else if (flake.x < 0) flake.x = dimensions.width;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [dimensions, resolvedTheme]);

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none fixed inset-0 z-40", className)}
    >
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
    </div>
  );
}
