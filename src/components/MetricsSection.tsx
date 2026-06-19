"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { deviceMetrics } from "@/data/careerForge";
import { DeviceType } from "@/types";
import { getThemeClasses } from "@/utils/theme";

export default function MetricsSection({ activeDevice }: { activeDevice: DeviceType }) {
  const metrics = deviceMetrics[activeDevice] || deviceMetrics.mobile;
  const theme = getThemeClasses(activeDevice);

  return (
    <section className="py-24 bg-black relative border-y border-white/5 overflow-hidden">
      <div className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${theme.gradient} pointer-events-none opacity-50`} />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
          <AnimatePresence mode="popLayout">
            {metrics.map((metric, i) => (
              <motion.div
                key={`${activeDevice}-${metric.label}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center"
              >
                <div className={`text-4xl md:text-6xl font-bold mb-4 ${theme.textGradient}`}>
                  {metric.value}
                </div>
                <div className="text-sm md:text-base text-white/60 font-medium">
                  {metric.label}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
