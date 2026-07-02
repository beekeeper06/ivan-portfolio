"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function RadarPulse({
  position,
}: {
  position: [number, number, number];
}) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const s = 1 + Math.sin(clock.elapsedTime * 3) * 0.4;

    mesh.current.scale.set(s, s, s);

    (
      mesh.current.material as THREE.MeshBasicMaterial
    ).opacity =
      0.4 + Math.sin(clock.elapsedTime * 3) * 0.3;
  });

  return (
    <mesh position={position} ref={mesh}>
      <ringGeometry args={[0.05, 0.08, 32]} />
      <meshBasicMaterial
        color="#ff4000"
        transparent
      />
    </mesh>
  );
}
