/* eslint-disable react/no-unescaped-entities */
// src/components/ContactModal.tsx
"use client";

import { X, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useAppSelector } from "../lib/hooks";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: Props) {
  const { color } = useAppSelector((s) => s.theme);
  const { register, handleSubmit, reset } = useForm<FormData>();

  if (!isOpen) return null;

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    alert("Thank you! I’ll get back to you soon");
    reset();
    onClose();
  };

  const gradientClass = {
    red: "from-red-500 to-pink-600",
    purple: "from-purple-500 to-pink-500",
    green: "from-emerald-400 to-cyan-500",
  }[color];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xl z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass p-8 md:p-10 rounded-3xl max-w-lg w-full relative overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-white transition"
        >
          <X className="w-7 h-7" />
        </button>

        <h2 className="text-4xl font-bold mb-8 text-center">Let's Connect</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <input
              {...register("name", { required: true })}
              placeholder="Your Name"
              className="w-full px-6 py-4 rounded-2xl glass border border-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 transition"
            />
          </div>

          <div>
            <input
              {...register("email", { required: true })}
              type="email"
              placeholder="your@email.com"
              className="w-full px-6 py-4 rounded-2xl glass border border-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 transition"
            />
          </div>

          <div>
            <textarea
              {...register("message", { required: true })}
              rows={6}
              placeholder="Your message..."
              className="w-full px-6 py-4 rounded-2xl glass border border-white/20 focus:outline-none focus:ring-4 focus:ring-white/30 resize-none transition"
            />
          </div>

          <button
            type="submit"
            className={`w-full py-5 rounded-2xl font-bold text-black bg-gradient-to-r ${gradientClass} hover:scale-105 transition transform flex items-center justify-center gap-3`}
          >
            <Send className="w-5 h-5" />
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}
