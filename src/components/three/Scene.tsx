"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import Earth from "./Earth";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      className="absolute inset-0"
    >
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[2, 3, 2]}
        intensity={3}
      />

      <Stars
        radius={120}
        depth={50}
        count={5000}
        factor={4}
        fade
      />

      <Earth />

      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </Canvas>
  );
}