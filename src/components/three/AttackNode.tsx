"use client";

import { MeshProps } from "@react-three/fiber";

export default function AttackNode(props: MeshProps) {
  return (
    <mesh {...props}>
      <sphereGeometry args={[0.04, 16, 16]} />

      <meshBasicMaterial color="#00FFF5" />
    </mesh>
  );
}