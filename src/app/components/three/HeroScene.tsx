"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import RotatingImage from "./RotatingImage";

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      style={{ background: "black" }}
    >
      <ambientLight intensity={1} />
      <directionalLight position={[5, 5, 5]} />
      <RotatingImage />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
