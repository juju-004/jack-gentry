"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, User, Mail, Phone, MapPin, Upload } from "lucide-react";
import Link from "next/link";

export default function PremiumProfileForm() {
  const [dark, setDark] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-100 dark:bg-neutral-950 transition-colors duration-500 p-6">
      {/* Ambient Background Glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="rounded-3xl bg-white/70 dark:bg-neutral-900/70 backdrop-blur-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.3)] border border-white/30 dark:border-neutral-800 p-10 space-y-8">
          {/* Header */}
          <div className="flex flex-col items-center space-y-4">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 blur-md opacity-70" />
              <img
                src="/img1.jpeg"
                className="relative h-24 w-24 rounded-full object-cover border-4 border-white dark:border-neutral-900"
              />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-neutral-800 dark:text-white tracking-tight">
                Jack Gentry
              </h2>
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Membership Card Form
              </p>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6">
            {[
              { label: "Full Name", icon: User, type: "text" },
              { label: "Email", icon: Mail, type: "email" },
              { label: "Address", icon: MapPin, type: "text" },
              { label: "Phone", icon: Phone, type: "tel" },
            ].map((field) => (
              <div key={field.label} className="space-y-2">
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                  {field.label}
                </label>
                <div className="relative group">
                  <field.icon
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-purple-500 transition"
                  />
                  <input
                    type={field.type}
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/80 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 outline-none transition-all duration-300"
                  />
                </div>
              </div>
            ))}

            {/* File Upload */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                Upload File
              </label>

              <div className="flex items-center gap-3">
                {/* Glass Display Area */}
                <div className="flex-1 px-4 py-3 rounded-xl bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl border border-neutral-200 dark:border-neutral-700 text-sm text-neutral-600 dark:text-neutral-300 truncate">
                  {fileName || "No file selected"}
                </div>

                {/* Simple Accent Button */}
                <label className="px-5 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium cursor-pointer transition shadow-md active:scale-95">
                  Choose
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) =>
                      setFileName(e.target.files?.[0]?.name || null)
                    }
                  />
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <Link href={"/vip"}>
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium tracking-wide shadow-xl hover:shadow-2xl transition-all duration-300"
              >
                Generate QR Code
              </motion.button>
            </Link>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
