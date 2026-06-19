"use client";

import React from "react";
import { motion } from "framer-motion";
import { pricing } from "@/data/careerForge";
import { Check } from "lucide-react";

export default function PricingSection() {
  return (
    <section id="pricing" className="py-32 bg-black relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gradient"
          >
            Invest in Your Trajectory
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            Simple, transparent pricing. Choose the plan that aligns with your ambition.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {pricing.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative glass-panel rounded-3xl p-8 flex flex-col ${
                tier.highlight 
                  ? "border-orange-500/50 shadow-[0_0_40px_rgba(255,94,0,0.15)] md:-translate-y-4" 
                  : "border-white/10"
              }`}
            >
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-gradient-to-r from-orange-500 to-cyan-400 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  {tier.price !== "$0" && <span className="text-white/50">/month</span>}
                </div>
                <p className="text-sm text-white/60">{tier.description}</p>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {tier.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <Check className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                    <span className="text-white/80">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 ${
                  tier.highlight 
                    ? "bg-white text-black hover:bg-gray-200" 
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                {tier.price === "$0" ? "Start Free" : "Get Started"}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
