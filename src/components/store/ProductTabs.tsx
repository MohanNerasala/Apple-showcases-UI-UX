"use client";

import { motion } from "framer-motion";
import { StoreDeviceType, storeData } from "@/data/appleStore";

interface Props {
  activeTab: StoreDeviceType;
  onTabChange: (tab: StoreDeviceType) => void;
  className?: string;
}

export default function ProductTabs({ activeTab, onTabChange, className = "" }: Props) {
  const tabs = Object.values(storeData).map((d) => ({
    id: d.id,
    label: d.title,
  }));

  return (
    <div className={`flex ${className}`}>
      <div className="bg-white/90 backdrop-blur-xl p-1.5 rounded-2xl md:rounded-full flex flex-col md:flex-row gap-2 border border-slate-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
              activeTab === tab.id ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="storeActiveTab"
                className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/60"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
