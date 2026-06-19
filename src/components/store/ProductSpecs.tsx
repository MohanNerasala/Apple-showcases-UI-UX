"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { StoreDeviceType, storeData } from "@/data/appleStore";

interface Props {
  activeTab: StoreDeviceType;
}

export default function ProductSpecs({ activeTab }: Props) {
  const data = storeData[activeTab];

  return (
    <div className="mb-24">
      <AnimatePresence mode="wait">
        <motion.div
          key={data.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {data.specs.map((spec, i) => (
            <div 
              key={i} 
              className="bg-white/60 backdrop-blur-md rounded-2xl p-6 border border-slate-200/50 shadow-sm flex flex-col items-center text-center justify-center min-h-[160px]"
            >
              <h4 className="text-slate-500 text-sm font-medium mb-3 uppercase tracking-wider">{spec.label}</h4>
              <p className="text-slate-900 font-semibold text-lg leading-tight">{spec.value}</p>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
