"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const features = [
  {
    title: "Design",
    desc: "Crafting visually stunning and functional interfaces.",
    bullets: ["User Experience", "Visual Strategy", "Prototyping"],
    img: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Development",
    desc: "Building scalable, high-performance web applications.",
    bullets: ["React & Next.js", "Backend Systems", "API Integration"],
    img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Brand Identity",
    desc: "Defining unique personalities for modern businesses.",
    bullets: ["Logo Design", "Typography", "Color Theory"],
    img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "3D & Motion",
    desc: "Bringing static designs to life with fluid movement.",
    bullets: ["Keyframe Animation", "3D Modeling", "Lottie Files"],
    img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
  },
];

export default function AboutUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="relative bg-black text-white w-full">
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto px-6">
        <div className="w-full md:w-[40%]">
          {features.map((item, index) => (
            <ContentBlock 
              key={index} 
              item={item} 
              index={index} 
              setActiveIndex={setActiveIndex} 
            />
          ))}
        </div>

        {/* RIGHT SIDE: IMAGES (STICKY) */}
        <div className="hidden md:flex w-[60%] h-screen sticky top-0 items-center justify-center overflow-hidden">
          <div className="relative w-[100%] aspect-square">
            {features.map((item, index) => (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: activeIndex === index ? 1 : 0,
                  scale: activeIndex === index ? 1 : 0.9,
                  zIndex: activeIndex === index ? 10 : 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }} >
                <div className="w-full h-full rounded-3xl overflow-hidden border border-zinc-800">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContentBlock({ item, index, setActiveIndex }: any) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });
 useEffect(() => {
    if (isInView) {
      setActiveIndex(index); }
  }, [isInView, index, setActiveIndex]);
  return (
    <div ref={ref} className="min-h-screen flex items-center py-20">
      <div className={`transition-all duration-700 ${isInView ? "opacity-100 blur-0 translate-x-0" : "opacity-20 blur-md -translate-x-10"}`}>
        <h2 className="text-6xl font-bold mb-6 tracking-tighter">{item.title}</h2>
        <p className="text-xl text-gray-400 max-w-sm mb-8">{item.desc}</p>
        <div className="flex flex-wrap gap-3">
          {item.bullets.map((bullet: string, i: number) => (
            <span 
              key={i} 
              className="px-4 py-2 border border-white  text-sm font-medium whitespace-nowrap uppercase tracking-widest" >
              {bullet}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}