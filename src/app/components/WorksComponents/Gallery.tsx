"use client";
import { motion, useScroll, useTransform, useSpring, useReducedMotion } from "framer-motion";
import { useRef, useMemo } from "react";
import Image from "next/image"; // For optimized loading

// 1. Move data to a separate object for better maintenance
const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800", alt: "UI Design Interface" },
  { id: 2, src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800", alt: "Coding Workspace" },
  { id: 3, src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800", alt: "Programming Logic" },
  { id: 4, src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800", alt: "Digital Art" },
  { id: 5, src: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800", alt: "React Component Art" },
  { id: 6, src: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800", alt: "Vintage Tech" },
];

export default function InfiniteGallery() {
  const container = useRef<HTMLElement>(null);
  
  // Accessibility: Some people get dizzy from parallax. This turns it off for them automatically.
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001 // Performance: tells the animation to stop calculating when tiny
  });

  // Calculate transforms. If 'shouldReduceMotion' is true, we stay at 0 (static).
  const y1 = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : -300]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : 300]);
  const y3 = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : -500]);
  const y4 = useTransform(smoothProgress, [0, 1], [0, shouldReduceMotion ? 0 : 400]);

  // Extract sources for cleaner mapping
  const imgs = GALLERY_IMAGES.map(img => img.src);

  return (
    <section ref={container} className="relative bg-black py-20 overflow-hidden min-h-screen">
      <div className="max-w-[1600px] mx-auto h-[140vh] flex gap-3 px-2">
        <Column images={[imgs[0], imgs[1], imgs[2], imgs[3]]} y={y1} />
        <Column images={[imgs[4], imgs[5], imgs[0], imgs[1]]} y={y2} shift />
        <Column images={[imgs[2], imgs[3], imgs[4], imgs[5]]} y={y3} />
        <Column images={[imgs[1], imgs[0], imgs[5], imgs[4]]} y={y4} shift />
        <Column images={[imgs[3], imgs[2], imgs[1], imgs[0]]} y={y1} />
      </div>
      
      {/* Overlays remain the same for that cinematic fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
}

interface ColumnProps {
  images: string[];
  y: any;
  shift?: boolean;
}

function Column({ images, y, shift = false }: ColumnProps) {
  return (
    <motion.div 
      style={{ y }} 
      // added 'will-change-transform' to help the GPU render smoothly
      className={`flex flex-col gap-3 w-1/5 will-change-transform ${shift ? "mt-[-150px]" : "mt-0"}`}
    >
      {images.map((src, i) => (
        <div 
          key={`${src}-${i}`} 
          className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900 group"
        >
          <img
            src={src}
            alt="Portfolio Work"
            loading="lazy" // Performance: Only loads images when they get close to the screen
            className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100 group-hover:scale-105"
          />
        </div>
      ))}
    </motion.div>
  );
}