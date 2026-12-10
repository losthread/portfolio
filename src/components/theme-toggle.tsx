"use client"

import { useRef, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const reduceMotion = useReducedMotion()

  if (!mounted) return <div className="w-9 h-9 lg:w-10 lg:h-10" />

  const isDark = theme === "dark"

  const handleToggle = () => {
    const next = isDark ? "light" : "dark"
    const button = buttonRef.current

    if (button) {
      const rect = button.getBoundingClientRect()
      document.documentElement.style.setProperty("--splash-x", `${Math.round(rect.left + rect.width / 2)}px`)
      document.documentElement.style.setProperty("--splash-y", `${Math.round(rect.top + rect.height / 2)}px`)
    }

    if (!document.startViewTransition) {
      setTheme(next)
      return
    }

    document.startViewTransition(() => setTheme(next))
  }

  return (
    <button
      ref={buttonRef}
      id="theme-toggle"
      type="button"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      onClick={handleToggle}
      className="
        relative w-9 h-9 lg:w-10 lg:h-10 rounded-full flex items-center justify-center
        border border-foreground/5 bg-background
        shadow-[3px_3px_7px_rgba(0,0,0,0.12),-3px_-3px_7px_rgba(255,255,255,0.65)]
        transition-all duration-200 cursor-pointer
        hover:border-foreground/10
        hover:shadow-[4px_4px_9px_rgba(0,0,0,0.14),-4px_-4px_9px_rgba(255,255,255,0.7)]
        active:shadow-inner
        dark:shadow-[2px_3px_8px_rgba(0,0,0,0.32),-2px_-2px_7px_rgba(255,255,255,0.03),inset_0_1px_1px_rgba(255,255,255,0.045)]
        dark:hover:shadow-[3px_4px_10px_rgba(0,0,0,0.38),-2px_-2px_8px_rgba(255,255,255,0.04),inset_0_1px_1px_rgba(255,255,255,0.06)]
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        className="lg:size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          position: "absolute",
          transition: reduceMotion ? "none" : "opacity 150ms, transform 250ms",
          opacity: isDark ? 0 : 1,
          transform: isDark ? "rotate(90deg) scale(0.4)" : "rotate(0deg) scale(1)",
        }}
      >
        <circle cx="12" cy="12" r="4" />
        <line x1="12" y1="2" x2="12" y2="6" />
        <line x1="12" y1="18" x2="12" y2="22" />
        <line x1="4.22" y1="4.22" x2="7.05" y2="7.05" />
        <line x1="16.95" y1="16.95" x2="19.78" y2="19.78" />
        <line x1="2" y1="12" x2="6" y2="12" />
        <line x1="18" y1="12" x2="22" y2="12" />
        <line x1="4.22" y1="19.78" x2="7.05" y2="16.95" />
        <line x1="16.95" y1="7.05" x2="19.78" y2="4.22" />
      </svg>

      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        className="lg:size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          position: "absolute",
          transition: reduceMotion ? "none" : "opacity 150ms, transform 250ms",
          opacity: isDark ? 1 : 0,
          transform: isDark ? "rotate(0deg) scale(1)" : "rotate(-90deg) scale(0.4)",
        }}
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  )
}
