"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function HorizontalFlow() {
  const targetRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // ADJUSTED: -72% is usually the "sweet spot" for 3 wide images 
  // to end exactly at the right edge.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  
  const springX = useSpring(x, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const images = [
    "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=800",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800",
    "https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800",
  ];

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-zinc-950"> 
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Added 'gap-10' and 'pr-10' to ensure spacing is consistent */}
        <motion.div style={{ x: springX }} className="flex gap-10 px-10">
          {images.map((src, index) => (
            <div
              key={index}
              className="group relative h-[450px] w-[80vw] md:h-[80vh] md:w-[90vw] shrink-0 overflow-hidden rounded-2xl bg-zinc-800"
            >
              <img
                src={src}
                alt={`Project ${index}`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <h3 className="text-2xl font-bold text-white">Project {index + 1}</h3>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}