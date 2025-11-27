// src/app/ThemeApplier.tsx
"use client";

import { useEffect } from "react";
import { useAppSelector } from "./lib/hooks";

export default function ThemeApplier() {
  const { mode, color } = useAppSelector((state) => state.theme);

  useEffect(() => {
    // Only control dark mode — let Tailwind handle the rest
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  // Dynamic neon background + CSS variable for gradient
  const gradients: Record<string, string> = {
    red: "from-red-500 via-pink-600 to-rose-600",
    purple: "from-purple-500 via-pink-500 to-indigo-600",
    green: "from-emerald-400 via-cyan-500 to-teal-600",
  };

  const currentGradient = gradients[color];

  return (
    <>
      {/* Animated neon background */}
      <div
        className={`pointer-events-none fixed inset-0 -z-10 bg-gradient-to-br ${currentGradient} opacity-40 blur-3xl animate-pulse`}
      />

      {/* Apply gradient as CSS variable for text use */}
      <style jsx global>{`
        :root {
          --theme-gradient: ${currentGradient};
        }
      `}</style>
    </>
  );
}
