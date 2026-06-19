"use client";

import { motion } from "framer-motion";
import { storeData } from "@/data/appleStore";

export default function CompareDevices() {
  const devices = Object.values(storeData);

  return (
    <section className="mb-24">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Which Apple device is right for you?</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Compare features and performance to find your perfect match.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {devices.map((device, i) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="flex flex-col items-center text-center"
          >
            <div className="w-full aspect-square bg-slate-50 rounded-3xl mb-8 flex items-center justify-center p-8 border border-slate-200/50">
              <img 
                src={`/images/${device.imageFolder}/ezgif-frame-${device.id === 'ipad' ? '150' : '001'}.jpg`} 
                alt={`${device.title} comparison`}
                className="w-full h-full object-contain mix-blend-multiply"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{device.title}</h3>
            <p className="text-slate-500 mb-6 px-4 h-12">{device.description.substring(0, 50)}...</p>
            <p className="text-lg font-semibold text-slate-900 mb-8">{device.price}</p>
            
            <div className="w-full space-y-4 pt-8 border-t border-slate-200/60">
              {device.specs.slice(0, 3).map((spec, j) => (
                <div key={j} className="text-sm">
                  <span className="block text-slate-900 font-bold mb-1">{spec.label}</span>
                  <span className="block text-slate-500">{spec.value}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <button className="text-slate-900 font-medium hover:underline text-sm flex items-center gap-1">
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
