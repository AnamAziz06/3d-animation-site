"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ProcessPage() {
  const containerRef = useRef(null);
  
  // Track scroll for the whole page
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Section 1: Hero Text Scrubbing
  const xLeft = useTransform(scrollYProgress, [0, 0.2], ["0%", "-20%"]);
  const xRight = useTransform(scrollYProgress, [0, 0.2], ["0%", "20%"]);

  return (
    <main ref={containerRef} className="bg-[#0a0a0a] text-white">
      
      {/* SECTION 1: THE HERO SCRUB */}
      <section className="h-screen flex flex-col justify-center overflow-hidden border-b border-white/5">
        <motion.div style={{ x: xLeft }} className="text-[12vw] font-black opacity-10 whitespace-nowrap leading-none">
          GEOMETRY • TOPOLOGY • VERTICES • MESH
        </motion.div>
        
        <div className="px-10 md:px-20 -mt-10 z-10">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter max-w-4xl">
            From Math <br /> 
            <span className="text-zinc-500 italic">to Magic.</span>
          </h1>
          <p className="mt-6 text-xl text-zinc-400 max-w-md">
            The journey of a 3D pixel, from raw coordinates to cinematic reality.
          </p>
        </div>

        <motion.div style={{ x: xRight }} className="text-[12vw] font-black opacity-10 whitespace-nowrap leading-none">
          SHADERS • LIGHTING • PHYSICS • RENDERING
        </motion.div>
      </section>

      {/* SECTION 2: THE MULTI-LAYER REVEAL (The Core Animation) */}
      <StickyRevealSection scrollYProgress={scrollYProgress} />

      {/* SECTION 3: THE TECHNICAL BREAKDOWN */}
      <section className="min-h-screen py-32 px-10 md:px-20 grid grid-cols-1 md:grid-cols-2 gap-20">
        <div className="sticky top-40 h-fit">
          <h2 className="text-5xl font-bold tracking-tighter">Technical Mastery.</h2>
          <p className="mt-4 text-zinc-500 text-lg">We don't just "animate." We simulate reality using high-end physics and light transport algorithms.</p>
        </div>
        <div className="space-y-40">
          <FeaturePoint step="01" title="Optimization" desc="Reducing polygon counts for real-time performance without losing visual fidelity." />
          <FeaturePoint step="02" title="Texturing" desc="Physically Based Rendering (PBR) materials that react to light exactly like real-world surfaces." />
          <FeaturePoint step="03" title="Simulations" desc="Complex fluid, hair, and cloth dynamics to add that final layer of life." />
        </div>
      </section>

      {/* SECTION 4: CALL TO ACTION */}
      <section className="h-[80vh] flex flex-col items-center justify-center text-center px-10">
        <h2 className="text-7xl md:text-9xl font-bold tracking-tighter mb-10">READY TO BUILD?</h2>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-12 py-5 bg-white text-black rounded-full font-bold text-lg uppercase tracking-widest"
        >
          Initiate Project
        </motion.button>
      </section>
    </main>
  );
}

// --- SUB-COMPONENTS ---

function StickyRevealSection({ scrollYProgress }: any) {
  // We map specific parts of the scroll to the opacity of layers
  const wireframeOpacity = useTransform(scrollYProgress, [0.2, 0.35, 0.5], [1, 1, 0]);
  const clayOpacity = useTransform(scrollYProgress, [0.4, 0.55, 0.7], [0, 1, 0]);
  const finalOpacity = useTransform(scrollYProgress, [0.65, 0.8], [0, 1]);

  return (
    <section className="relative h-[300vh]">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* The Image Stack */}
        <div className="relative w-[80vw] aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          {/* Layer 1: Wireframe */}
          <motion.div style={{ opacity: wireframeOpacity }} className="absolute inset-0 z-30">
            <div className="absolute top-6 left-6 bg-black/50 backdrop-blur px-3 py-1 rounded text-xs font-mono uppercase tracking-widest border border-white/20">Layer 01: Wireframe</div>
            <img src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2000" className="w-full h-full object-cover grayscale invert" alt="Wireframe" />
          </motion.div>

          {/* Layer 2: Clay */}
          <motion.div style={{ opacity: clayOpacity }} className="absolute inset-0 z-20">
             <div className="absolute top-6 left-6 bg-black/50 backdrop-blur px-3 py-1 rounded text-xs font-mono uppercase tracking-widest border border-white/20">Layer 02: Clay Render</div>
            <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000" className="w-full h-full object-cover grayscale" alt="Clay" />
          </motion.div>

          {/* Layer 3: Final */}
          <motion.div style={{ opacity: finalOpacity }} className="absolute inset-0 z-10">
             <div className="absolute top-6 left-6 bg-black/50 backdrop-blur px-3 py-1 rounded text-xs font-mono uppercase tracking-widest border border-white/20">Layer 03: Final Texture</div>
            <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000" className="w-full h-full object-cover" alt="Final" />
          </motion.div>
        </div>

        {/* Dynamic Captions */}
        <div className="mt-10 text-center max-w-md">
          <motion.p style={{ opacity: wireframeOpacity }} className="absolute translate-y-0">The mathematical foundation. Every vertex placed with precision.</motion.p>
          <motion.p style={{ opacity: clayOpacity }} className="absolute translate-y-0 text-zinc-400">Defining volume and silhouette. Lighting without the distraction of color.</motion.p>
          <motion.p style={{ opacity: finalOpacity }} className="text-white font-bold uppercase tracking-widest">The Soul. Life, light, and hyper-realism.</motion.p>
        </div>

      </div>
    </section>
  );
}

function FeaturePoint({ step, title, desc }: any) {
  return (
    <div className="group border-l border-white/10 pl-8 transition-colors hover:border-white">
      <span className="text-sm font-mono text-zinc-600 tracking-widest uppercase">{step}</span>
      <h4 className="text-3xl font-bold mt-2">{title}</h4>
      <p className="mt-4 text-zinc-500 leading-relaxed">{desc}</p>
    </div>
  );
}