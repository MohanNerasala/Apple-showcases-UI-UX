"use client";

import React from "react";
import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="py-24 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
            Find the Apple device that fits your day.
          </h2>
          <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
            Experience the power, elegance, and seamless integration of the world's most advanced ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-medium text-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20">
              Shop now
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-medium text-lg border border-slate-200 hover:bg-slate-50 transition-colors shadow-sm">
              Compare all devices
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
