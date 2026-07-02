"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Earth from "./Earth";
import StarsBackground from "./StarsBackground";

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={0.4} />

      <directionalLight
        position={[5, 3, 5]}
        intensity={3}
      />

      <pointLight
        position={[-5, -5, 5]}
        intensity={1}
        color="#ff0000"
      />

      <Earth />

      <StarsBackground />

      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.4}
      />
    </Canvas>
  );
}