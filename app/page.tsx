// src/app/page.tsx
"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContactModal from "./components/ContactModal";
import ThemeSwitcher from "./components/ThemeSwitcher";

export default function HomePage() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="pt-20 md:pt-24">
        <Hero />

        {/* Placeholder sections */}
        <section
          id="about"
          className="min-h-screen flex items-center justify-center"
        >
          <h2 className="text-6xl font-bold text-center">About Me</h2>
        </section>

        <section
          id="projects"
          className="min-h-screen flex items-center justify-center bg-black/20"
        >
          <h2 className="text-6xl font-bold text-center">My Projects</h2>
        </section>

        <section
          id="contact"
          className="min-h-screen flex items-center justify-center"
        >
          <h2 className="text-6xl font-bold text-center">Get In Touch</h2>
        </section>
      </main>

      {/* Floating Contact Button */}
      <button
        onClick={() => setIsContactOpen(true)}
        className="fixed bottom-8 right-8 glass p-6 rounded-full z-50 hover:scale-110 transition-all shadow-2xl border border-white/20 animate-pulse"
        aria-label="Open contact form"
      >
        <Mail className="w-8 h-8" />
      </button>

      {/* Theme Switcher - Desktop */}
      <div className="fixed bottom-8 left-8 z-40 hidden lg:block">
        <ThemeSwitcher />
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
