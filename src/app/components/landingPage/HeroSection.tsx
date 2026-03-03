import HeroScene from "../../components/three/HeroScene";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full">
      {/* 3D CANVAS */}
      <div className="absolute inset-0">
        <HeroScene />
      </div>

      {/* TEXT OVERLAY */}
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-16 text-right text-white z-10">
        <h1 className="text-3xl md:text-5xl font-bold">
          Future Ready
        </h1>
        <p className="mt-2 text-sm md:text-base opacity-70">
          Real 3D • Three.js • WebGL
        </p>
      </div>
    </section>
  );
}
