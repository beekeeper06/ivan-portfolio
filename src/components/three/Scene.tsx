"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import Earth from "./Earth";
import AttackSimulation from "./AttackSimulation";

export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      className="absolute inset-0"
    >
      {/* Lighting */}
      <ambientLight intensity={1.2} />

      <directionalLight
        position={[2, 3, 2]}
        intensity={3}
      />

      <pointLight
        position={[-3, -2, 3]}
        intensity={1.5}
        color="#00FFF5"
      />

      {/* Background */}
      <Stars
        radius={120}
        depth={50}
        count={5000}
        factor={4}
        fade
      />

      {/* Globe */}
      <Earth />

      {/* Cyber Attack Simulation */}
      <AttackSimulation />

      {/* Controls */}
      <OrbitControls
        enableZoom={false}
        autoRotate
        autoRotateSpeed={2}
      />
    </Canvas>
  );
}