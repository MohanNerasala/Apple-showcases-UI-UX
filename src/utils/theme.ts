import { DeviceType } from "@/types";

export const getThemeClasses = (device: DeviceType) => {
  return {
    text: "text-white",
    bg: "bg-white",
    border: "border-white/10 hover:border-white/30",
    shadow: "shadow-[0_0_15px_rgba(255,255,255,0.1)]",
    glow: "shadow-[0_0_40px_rgba(255,255,255,0.15)]",
    gradient: "from-white/5 to-transparent",
    textGradient: "bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent",
    iconBg: "bg-white/5 text-white border border-white/10"
  };
};
