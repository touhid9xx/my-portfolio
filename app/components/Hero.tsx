// components/Hero.tsx
"use client";

import { motion } from "framer-motion";
import { useAppSelector } from "../lib/hooks";

export default function Hero() {
  const { color } = useAppSelector((s) => s.theme);

  const neonClass = {
    red: "text-red-500 neon-red",
    purple: "text-purple-400 neon-purple",
    green: "text-emerald-400 neon-green",
  }[color];

  return (
    <section className="min-h-screen flex items-center justify-center relative">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-center z-10 px-6"
      >
        <h1
          className={`text-6xl md:text-8xl font-black mb-6 ${neonClass} animate-glow`}
        >
          JOHN DOE
        </h1>
        <p className="text-2xl md:text-4xl text-gray-300 font-light">
          Full-Stack Developer & UI/UX Designer
        </p>

        <motion.div className="mt-12 animate-float">
          <button className="glass px-10 py-5 text-xl font-bold rounded-full hover:scale-110 transition-all neon-purple">
            Hire Me
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
