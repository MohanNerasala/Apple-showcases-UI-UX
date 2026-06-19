"use client";

import { motion, AnimatePresence } from "framer-motion";
import { DeviceType } from "@/types";
import { devices } from "@/data/careerForge";
import { CheckCircle2 } from "lucide-react";

interface Props {
  activeDevice: DeviceType;
  onDeviceChange: (device: DeviceType) => void;
}

export default function DeviceDataPanel({ activeDevice, onDeviceChange }: Props) {
  const currentDeviceData = devices.find((d) => d.id === activeDevice) || devices[0];

  return (
    <section className="relative w-full py-24 bg-black overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Device Intelligence</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            CareerForge AI adapts to your workflow. Whether you're on the go or deep in preparation, 
            the interface reorganizes to highlight what matters most.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-1.5 rounded-full flex gap-2">
            {devices.map((device) => (
              <button
                key={device.id}
                onClick={() => onDeviceChange(device.id)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  activeDevice === device.id ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {activeDevice === device.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 border border-white/20 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{device.title.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden min-h-[300px]">
          {/* Subtle glow behind content */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/5 blur-[100px] rounded-full" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDeviceData.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative z-10 grid md:grid-cols-2 gap-12 items-center"
            >
              <div>
                <h3 className="text-2xl font-bold mb-2 text-white">{currentDeviceData.title} Features</h3>
                <p className="text-white/60 mb-8">{currentDeviceData.subtitle}</p>
                <ul className="space-y-4">
                  {currentDeviceData.features.map((feature, i) => (
                    <motion.li 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 + 0.2 }}
                      className="flex items-center gap-3 text-white/90 font-medium"
                    >
                      <CheckCircle2 className="w-5 h-5 text-white/60 flex-shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <div className="hidden md:block relative h-full min-h-[250px]">
                 {/* Visual representation of the data panel for this device */}
                 <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/5 overflow-hidden flex items-center justify-center">
                   <img 
                      src={`/images/apple ${activeDevice === "tablet" ? "tab" : activeDevice === "mobile" ? "phone" : "laptop"}/ezgif-frame-001.jpg`} 
                      alt={`${activeDevice} preview`}
                      className="w-full h-full object-cover mix-blend-screen opacity-90 transition-opacity"
                      onError={(e) => {
                        e.currentTarget.style.opacity = '0';
                      }}
                   />
                 </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
