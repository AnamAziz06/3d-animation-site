"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      // Use clientX/Y for viewport-relative positioning
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-[9999] flex items-center justify-center pointer-events-none"
      style={{ 
        // Use translate3d for better hardware acceleration performance
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: "transform 0.06s ease-out" 
      }}
    >
      {/* CENTER DOT */}
      <div className="h-2 w-2 rounded-full bg-white shadow-[0_0_8px_white]" />

      {/* ORBIT WRAPPER - This rotates around the center */}
      <div className="absolute animate-orbit w-12 h-12 flex items-center justify-center">
        {/* 4 DOTS positioned at the poles of the container */}
        <div className="absolute top-0 h-1.5 w-1.5 rounded-full bg-white/80" />
        <div className="absolute right-0 h-1.5 w-1.5 rounded-full bg-white/80" />
        <div className="absolute bottom-0 h-1.5 w-1.5 rounded-full bg-white/80" />
        <div className="absolute left-0 h-1.5 w-1.5 rounded-full bg-white/80" />
      </div>
    </div>
  );
}