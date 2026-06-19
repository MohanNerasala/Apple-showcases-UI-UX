"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AccessoriesSection() {
  const accessories = [
    { title: "AirPods Pro", desc: "Magic like you've never heard.", price: "$249" },
    { title: "Apple Pencil", desc: "Pixel-perfect precision and industry-leading low latency.", price: "$129" },
    { title: "Magic Keyboard", desc: "A great typing experience and a trackpad.", price: "$299" },
    { title: "MagSafe Cases", desc: "Colorful protection that snaps right on.", price: "$49" },
    { title: "Fast Chargers", desc: "Power up quickly and safely.", price: "$19" },
    { title: "Laptop Sleeves", desc: "Premium leather and sustainable materials.", price: "$59" }
  ];

  return (
    <section className="mb-24 py-16 bg-slate-50 border-y border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Accessories</h2>
            <p className="text-slate-500">Everything you need to complete your experience.</p>
          </div>
          <button className="text-slate-900 font-medium hover:underline hidden md:flex items-center gap-1">
            Shop all accessories
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessories.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow flex flex-col justify-between min-h-[180px]"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
              <div className="flex justify-between items-center mt-6">
                <span className="font-semibold text-slate-900">{item.price}</span>
                <button className="text-sm font-medium bg-slate-100 text-slate-900 px-4 py-2 rounded-full hover:bg-slate-200 transition-colors">
                  Add
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
