"use client";

import { motion, AnimatePresence } from "framer-motion";
import { StoreDeviceType, storeData } from "@/data/appleStore";
import { Check } from "lucide-react";
import ProductTabs from "./ProductTabs";

interface Props {
  activeTab: StoreDeviceType;
  onTabChange: (tab: StoreDeviceType) => void;
}

export default function ProductShowcasePanel({ activeTab, onTabChange }: Props) {
  const data = storeData[activeTab];

  return (
    <div className="bg-white rounded-3xl p-8 md:p-14 relative overflow-hidden shadow-sm border border-slate-200/60 mb-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={data.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side: Content */}
          <div className="flex flex-col">
            <h3 className="text-4xl md:text-5xl font-bold mb-4 text-slate-900 tracking-tight">
              {data.title}
            </h3>
            <p className="text-slate-500 text-lg md:text-xl mb-8 leading-relaxed max-w-md">
              {data.description}
            </p>
            
            <ul className="space-y-4 mb-10">
              {data.features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="flex items-start gap-3 text-slate-700 font-medium"
                >
                  <div className="mt-1 bg-slate-100 rounded-full p-1 flex-shrink-0">
                    <Check className="w-4 h-4 text-slate-800" />
                  </div>
                  <span className="leading-snug">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mb-8">
              <p className="text-xl font-semibold text-slate-900">{data.price}</p>
            </div>

            <div className="flex flex-wrap gap-4">
              {data.buttons.map((btn, i) => (
                <button 
                  key={i}
                  className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                    btn.primary 
                      ? "bg-slate-900 text-white hover:bg-slate-800 shadow-md" 
                      : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  {btn.text}
                </button>
              ))}
            </div>
          </div>
          
          {/* Right Side: Image */}
          <div className="relative h-full min-h-[350px] md:min-h-[500px] flex items-center justify-center">
             <div className="absolute inset-0 bg-gradient-to-tr from-slate-50 to-transparent rounded-2xl opacity-50 pointer-events-none" />
             <motion.div
                initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
                animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative z-10 w-full h-full flex items-center justify-center"
             >
               <img 
                  src={`/images/${data.imageFolder}/ezgif-frame-${data.id === 'ipad' ? '150' : '001'}.jpg`} 
                  alt={`${data.title} preview`}
                  className="w-full max-w-lg object-contain drop-shadow-2xl mix-blend-multiply"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
               />
               
               {/* Floating Tabs badge to hide the baked-in image stars */}
               <motion.div 
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.8 }}
                 className="absolute bottom-4 right-4 z-20"
               >
                 <ProductTabs activeTab={activeTab} onTabChange={onTabChange} />
               </motion.div>
             </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
