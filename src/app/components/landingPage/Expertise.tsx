"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Expertise() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const skills = [
    "Web Design", "Mobile App Design", "Expertise", "Visual Identity",
    "Branding", "Product Design", "UI/UX Design", "Interaction Design",
    "Animation Design", "Creative Direction", "Art Direction", "Typography",
  ];

  // We track the scroll progress of the 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /**
   * THE FIX FOR "NO BLACK SPACE":
   * [0, 1] is the scroll progress.
   * ["0%", "-100%"] moves the list from the very top to the very bottom.
   * To prevent the "dead space" at the end, we calculate the movement 
   * so the last item is in view just as the section ends.
   */
  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-80%"]);

  return (
    /* h-[300vh] is the 'track'. The user scrolls this, but only sees 100vh at a time. */
    <section ref={containerRef} className="relative h-[200vh] bg-black">
      
      {/* This Sticky div ensures the user sees exactly ONE section (100vh) at all times */}
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Top/Bottom Fade Gradients to hide text as it enters/leaves */}
        <div className="absolute top-0 left-0 w-full h-1/4 bg-gradient-to-b from-black via-black/90 to-transparent z-20" />
        <div className="absolute bottom-0 left-0 w-full h-1/4 bg-gradient-to-t from-black via-black/90 to-transparent z-20" />

        <motion.div 
          style={{ y }} 
          className="flex flex-col items-center space-y-12 md:space-y-20"
        >
          {skills.map((skill, index) => (
            <h1
              key={index}
              className="text-white text-4xl md:text-8xl font-bold text-center tracking-tighter uppercase"
            >
              {skill}
            </h1>
          ))}
        </motion.div>
      </div>
    </section>
  );
}