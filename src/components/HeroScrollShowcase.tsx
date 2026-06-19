import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { DeviceType } from "@/types";


if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Props {
  onDeviceChange: (device: DeviceType) => void;
  activeDevice: DeviceType;
}



export default function HeroScrollShowcase({ onDeviceChange, activeDevice }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [currentFrame, setCurrentFrame] = useState(0);
  
  const getFrameCount = (device: DeviceType) => {
    if (device === "tablet") return 201;
    return 250; // mobile and laptop
  };
  const frameCount = getFrameCount(activeDevice);
  
  const getStartFrame = (device: DeviceType) => {
    if (device === "laptop") return 1;
    return 60; // Skip the first 60 frames (black fade-in) for mobile and tablet
  };
  const startFrame = getStartFrame(activeDevice);

  // Preload images when device changes
  useEffect(() => {
    let deviceFolderName = "apple phone";
    if (activeDevice === "tablet") deviceFolderName = "apple tab";
    if (activeDevice === "laptop") deviceFolderName = "apple laptop";

    const loadedImages: HTMLImageElement[] = [];
    let loaded = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, '0');
      img.src = `/images/${deviceFolderName}/ezgif-frame-${paddedIndex}.jpg`;
      img.onload = () => {
        loaded++;
        // Draw the starting frame immediately if it's the one to load
        if (i === startFrame + 1) {
          drawFrame(img);
        }
      };
      // Add an onerror handler to draw a blank frame or static image if the frame is missing
      img.onerror = () => {
        if (i === startFrame + 1 && activeDevice === "laptop") {
          drawStaticFallback(); // If laptop start frame fails, show fallback
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
    setCurrentFrame(startFrame);
  }, [activeDevice]);

  const activeDeviceRef = useRef(activeDevice);
  useEffect(() => {
    activeDeviceRef.current = activeDevice;
  }, [activeDevice]);

  // Setup GSAP ScrollTrigger to scrub frames
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Pin the section for 2000px and map scroll to frames
    const st = ScrollTrigger.create({
      trigger: container,
      start: "top top",
      end: "+=2000",
      pin: true,
      scrub: 0.5, // add a slight delay for smoother rendering
      onUpdate: (self) => {
        const currentFrameCount = getFrameCount(activeDeviceRef.current);
        const currentStartFrame = getStartFrame(activeDeviceRef.current);
        // Map progress (0-1) to frame index (startFrame to end)
        const frameIndex = Math.min(
          currentFrameCount - 1,
          currentStartFrame + Math.floor(self.progress * (currentFrameCount - currentStartFrame))
        );
        
        setCurrentFrame(frameIndex);
      },
    });

    return () => {
      st.kill();
    };
  }, []); // Empty dependency array! Only run ONCE on mount!

  // Draw current frame to canvas
  useEffect(() => {
    if (images.length > 0 && images[currentFrame] && images[currentFrame].complete) {
      // Check naturalWidth to ensure the image isn't broken
      if (images[currentFrame].naturalWidth > 0) {
        drawFrame(images[currentFrame]);
      }
    }
  }, [currentFrame, images]);

  const drawFrame = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    // Clear and draw image matching original aspect ratio (1280x720)
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  };

  const drawStaticFallback = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    
    const img = new Image();
    img.src = "/apple_laptop.png";
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
  };


  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black flex flex-col items-center justify-center">
      
      {/* Background gradients */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] blur-[120px] rounded-full" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-white/[0.03] blur-[100px] rounded-full" />
      </div>

      {/* Full Screen Canvas Video Frame */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-full transition-opacity duration-700">


             <canvas 
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full object-cover mix-blend-screen"
             />
        </div>
      </div>

      {/* Main Content Overlay (Controls) */}
      <div className="relative z-30 w-full h-full flex flex-col items-center justify-end pb-12 pointer-events-none">
        
        {/* Premium Controls */}
        <div className="w-full flex justify-center px-6 pointer-events-auto">
          <div className="glass-panel rounded-full px-6 py-3 flex items-center gap-8 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <button 
              onClick={() => {
                onDeviceChange("mobile");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex flex-col items-center gap-2 group pointer-events-auto"
            >
              <div className={`w-3 h-3 rounded-full transition-all duration-300 ${activeDevice === "mobile" ? "bg-white scale-125 shadow-[0_0_15px_rgba(255,255,255,0.8)]" : "bg-white/30 group-hover:bg-white/50"}`} />
              <span className={`text-xs font-medium transition-colors ${activeDevice === "mobile" ? "text-white" : "text-white/30 group-hover:text-white/50"}`}>Mobile</span>
            </button>

            {/* Tablet */}
            <button 
              onClick={() => {
                onDeviceChange("tablet");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex flex-col items-center gap-2 group pointer-events-auto"
            >
              <div className={`w-3 h-3 rounded-full transition-all duration-300 ${activeDevice === "tablet" ? "bg-white scale-125 shadow-[0_0_15px_rgba(255,255,255,0.8)]" : "bg-white/30 group-hover:bg-white/50"}`} />
              <span className={`text-xs font-medium transition-colors ${activeDevice === "tablet" ? "text-white" : "text-white/30 group-hover:text-white/50"}`}>Tablet</span>
            </button>

            {/* Laptop */}
            <button 
              onClick={() => {
                onDeviceChange("laptop");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex flex-col items-center gap-2 group pointer-events-auto"
            >
              <div className={`w-3 h-3 rounded-full transition-all duration-300 ${activeDevice === "laptop" ? "bg-white scale-125 shadow-[0_0_15px_rgba(255,255,255,0.8)]" : "bg-white/30 group-hover:bg-white/50"}`} />
              <span className={`text-xs font-medium transition-colors ${activeDevice === "laptop" ? "text-white" : "text-white/30 group-hover:text-white/50"}`}>Laptop</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
