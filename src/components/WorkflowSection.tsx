"use client";


import { motion, AnimatePresence } from "framer-motion";
import { deviceWorkflows } from "@/data/careerForge";
import { DeviceType } from "@/types";
import { getThemeClasses } from "@/utils/theme";
import * as Icons from "lucide-react";

export default function WorkflowSection({ activeDevice }: { activeDevice: DeviceType }) {
  const steps = deviceWorkflows[activeDevice] || deviceWorkflows.mobile;
  const theme = getThemeClasses(activeDevice);

  return (
    <section className="py-24 bg-[#020202] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`text-3xl md:text-5xl font-bold mb-6 ${theme.textGradient}`}
          >
            How It Works
          </motion.h2>
          <p className="text-white/60 text-lg">Four simple steps to your next career breakthrough.</p>
        </div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {steps.map((step, i) => {
                const Icon = (Icons as any)[step.icon] || Icons.Circle;
                return (
                  <motion.div
                    key={`${activeDevice}-${step.title}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="relative flex flex-col items-center text-center group"
                  >
                    <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 relative z-10 bg-black border transition-all duration-300 ${theme.border} group-hover:${theme.glow}`}>
                      <Icon className={`w-10 h-10 ${theme.text}`} />
                    </div>
                    
                    <div className={`text-xl font-bold mb-3 transition-colors ${theme.textGradient}`}>{step.title}</div>
                    <p className="text-white/50 text-sm leading-relaxed max-w-[200px]">
                      {step.desc}
                    </p>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
