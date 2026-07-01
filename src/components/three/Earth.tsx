"use client";

import { Float, Sphere, MeshDistortMaterial } from "@react-three/drei";

export default function Earth() {
  return (
    <Float
      speed={2}
      rotationIntensity={1}
      floatIntensity={2}
    >
      <Sphere args={[1.5, 64, 64]}>
        <MeshDistortMaterial
          color="#00FFF5"
          distort={0.25}
          speed={2}
          roughness={0}
        />
      </Sphere>
    </Float>
  );
}