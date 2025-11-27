// src/components/Navbar.tsx
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeSwitcher from "./ThemeSwitcher";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="text-3xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent"
          >
            JD
          </a>

          {/* Desktop Menu - Desktop */}
          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg hover:text-white transition duration-300"
              >
                {link.name}
              </a>
            ))}
            <ThemeSwitcher />
          </div>

          {/* Hamburger - Mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-3xl"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="fixed inset-x-4 top-20 z-50 glass rounded-3xl p-8 animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-medium hover:text-white transition"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-6 border-t border-white/20">
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
