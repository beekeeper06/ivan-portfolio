"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

interface Props {
  curve: THREE.Curve<THREE.Vector3>;
}

export default function AttackParticle({
  curve,
}: Props) {
  const mesh = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = (clock.elapsedTime * 0.2) % 1;

    mesh.current.position.copy(
      curve.getPoint(t)
    );
  });

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[0.03, 16, 16]} />

      <meshBasicMaterial color="#915EFF" />
    </mesh>
  );
}