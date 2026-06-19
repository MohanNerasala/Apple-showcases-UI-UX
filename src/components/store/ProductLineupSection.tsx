"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { StoreDeviceType } from "@/data/appleStore";
import ProductShowcasePanel from "./ProductShowcasePanel";
import ProductSpecs from "./ProductSpecs";
import ProductHighlights from "./ProductHighlights";
import CompareDevices from "./CompareDevices";
import AccessoriesSection from "./AccessoriesSection";
import FinalCTA from "./FinalCTA";

export default function ProductLineupSection() {
  const [activeTab, setActiveTab] = useState<StoreDeviceType>("iphone");

  return (
    <div className="bg-[#f8fafc] min-h-screen text-slate-900 selection:bg-slate-200">
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-12">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
          >
            Explore the lineup.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-500 max-w-2xl mx-auto"
          >
            Choose the device that fits the way you work, create, and stay connected.
          </motion.p>
        </div>

        {/* Dynamic Store Content */}
        <ProductShowcasePanel activeTab={activeTab} onTabChange={setActiveTab} />
        <ProductSpecs activeTab={activeTab} />
        
        {/* Static Store Content */}
        <ProductHighlights />
        <CompareDevices />
      </div>

      <AccessoriesSection />
      <FinalCTA />
    </div>
  );
}
