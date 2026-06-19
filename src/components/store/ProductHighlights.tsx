"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Camera, Battery, Headphones, Sparkles, RefreshCcw } from "lucide-react";

export default function ProductHighlights() {
  const highlights = [
    { title: "Performance", desc: "Industry-leading chips that power through any task.", icon: Cpu },
    { title: "Camera & Display", desc: "Vibrant visuals and pro-level photography systems.", icon: Camera },
    { title: "Battery Life", desc: "All-day power to keep up with your busy schedule.", icon: Battery },
    { title: "Accessories", desc: "Seamless integration with the entire ecosystem.", icon: Headphones },
    { title: "Apple Intelligence", desc: "Smart, secure, and built into the core experience.", icon: Sparkles },
    { title: "Trade-in & Financing", desc: "Flexible options to make upgrading easier than ever.", icon: RefreshCcw }
  ];

  return (
    <section className="mb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why choose Apple</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          The hardware, software, and services work together seamlessly to deliver an unparalleled experience.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {highlights.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 text-slate-900 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
