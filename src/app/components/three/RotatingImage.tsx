"use client";

import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import { useRef } from "react";
import * as THREE from "three";

export default function RotatingImage() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useLoader(TextureLoader, "/hands.png");

  useFrame(() => {
    meshRef.current.rotation.y += 0.003; // 360° rotation
    meshRef.current.rotation.x += 0.001;
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[3, 4]} />
      <meshStandardMaterial
        map={texture}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
