"use client";

import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setColor, toggleMode } from "../store/themeSlice";
import type { RootState } from "../store/store";

const colors = [
  { name: "red" as const, hex: "#ff006e" },
  { name: "purple" as const, hex: "#a855f7" },
  { name: "green" as const, hex: "#10b981" },
];

export default function ThemeSwitcher() {
  const dispatch = useDispatch();
  const { color, mode } = useSelector((state: RootState) => state.theme);

  return (
    <div className="glass p-4 rounded-full flex items-center gap-5">
      <button onClick={() => dispatch(toggleMode())}>
        {mode === "dark" ? (
          <Sun className="w-6 h-6" />
        ) : (
          <Moon className="w-6 h-6" />
        )}
      </button>

      <div className="flex gap-3">
        {colors.map((c) => (
          <button
            key={c.name}
            onClick={() => dispatch(setColor(c.name))}
            className={`w-9 h-9 rounded-full transition-all ${
              color === c.name
                ? "ring-4 ring-white/60 scale-125 animate-glow"
                : ""
            }`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
    </div>
  );
}
