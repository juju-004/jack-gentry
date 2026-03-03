"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function VipCardWithModal() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(true);
  const [modalText, setModalText] = useState(
    "Welcome to the VIP experience. You can edit this text to say anything you like.",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-100 dark:bg-neutral-950 transition-colors duration-500 p-6">
      {/* Ambient Glow */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-3xl" />

      {/* VIP Card (Longer with Inner Border) */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        onClick={() => setOpen(true)}
        className="relative z-10 w-full max-w-4xl py-14 cursor-pointer"
      >
        <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 p-[3px] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.4)]">
          <div className="relative rounded-3xl bg-black/30 backdrop-blur-xl px-14 py-40 flex flex-col items-center justify-between text-center min-h-[320px]">
            {/* Inner VIP Border */}
            <div className="absolute inset-6 rounded-2xl border border-white/20 pointer-events-none" />

            {/* Avatar */}
            <div className="relative z-10">
              <img
                src="/img2.jpeg"
                className="h-36 w-36 rounded-full object-cover border-4 border-white/40"
              />
            </div>

            {/* Bottom Text */}
            <div className="relative z-10 mt-20">
              <h2 className="text-4xl font-bold text-white tracking-widest">
                VIP CARD
              </h2>
              <p className="text-white/70 text-2xl mt-3">Jack Gentry</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full fx max-w-lg rounded-2xl bg-white dark:bg-neutral-900 shadow-2xl p-8 space-y-6"
            >
              {/* Edi table Text */}
              <h2 className="text-3xl text-center font-bold">$700</h2>
              <p className="text-center text-lg px-4">
                You will be required to pay this amount to activate your VIP
                Membership. Please contact JacK Management for payment details
              </p>

              {/* Close Button */}
              <button
                onClick={() => setOpen(false)}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium hover:opacity-90 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
