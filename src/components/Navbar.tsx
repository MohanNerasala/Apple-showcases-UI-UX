"use client";

import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Apple } from "lucide-react";
import { DeviceType } from "@/types";
import { getThemeClasses } from "@/utils/theme";

export default function Navbar({ activeDevice }: { activeDevice: DeviceType }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const theme = getThemeClasses(activeDevice);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 1900) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        scrolled 
          ? "opacity-100 translate-y-0 bg-black/80 backdrop-blur-xl border-b py-4 pointer-events-auto" 
          : "opacity-0 -translate-y-full pointer-events-none"
      } ${scrolled ? theme.border : ""}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-white cursor-pointer group">
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 ${theme.bg} ${theme.shadow} group-hover:${theme.glow}`}>
            <Apple className="w-5 h-5 text-black" />
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors duration-500 ${theme.textGradient}`}>Apple</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#features" className={`hover:${theme.text} transition-colors`}>Features</a>
          <a href="#workflow" className={`hover:${theme.text} transition-colors`}>Workflow</a>
          <a href="#pricing" className={`hover:${theme.text} transition-colors`}>Pricing</a>
        </div>

        <button className={`px-5 py-2.5 rounded-full bg-white/10 text-white font-semibold text-sm transition-all duration-300 border border-white/20 hover:${theme.bg} hover:border-transparent hover:text-black hover:${theme.shadow}`}>
          Get Started
        </button>
      </div>
    </motion.nav>
  );
}
