"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroScrollShowcase from "@/components/HeroScrollShowcase";
import ProductLineupSection from "@/components/store/ProductLineupSection";
import { DeviceType } from "@/types";

export default function Home() {
  const [activeDevice, setActiveDevice] = useState<DeviceType>("mobile");

  return (
    <div className="relative min-h-screen bg-black text-white font-sans selection:bg-white/30">
      <Navbar activeDevice={activeDevice} />

      <main>
        {/* Pinned Hero Section animating device changes */}
        <HeroScrollShowcase 
          activeDevice={activeDevice} 
          onDeviceChange={setActiveDevice} 
        />

        {/* Premium Apple Store Product Lineup (replaces all dark dashboard UI) */}
        <ProductLineupSection />
      </main>
    </div>
  );
}
