"use client";


import { motion, AnimatePresence } from "framer-motion";
import { deviceFeatures } from "@/data/careerForge";
import { DeviceType } from "@/types";
import { getThemeClasses } from "@/utils/theme";
import * as Icons from "lucide-react";

export default function FeatureGrid({ activeDevice }: { activeDevice: DeviceType }) {
  const features = deviceFeatures[activeDevice] || deviceFeatures.mobile;
  const theme = getThemeClasses(activeDevice);

  return (
    <section id="features" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-3xl md:text-5xl font-bold mb-6 ${theme.textGradient}`}
          >
            Powerful Features
          </motion.h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Everything you need to accelerate your career, perfectly optimized for your device.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {features.map((feature, i) => {
              const Icon = (Icons as any)[feature.icon] || Icons.Sparkles;
              return (
                <motion.div
                  key={`${activeDevice}-${feature.title}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className={`glass-panel p-6 rounded-2xl border border-white/5 transition-all duration-300 ${theme.border} group`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${theme.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/60 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
