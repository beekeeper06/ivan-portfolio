"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth() {
  const earthRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);

  useFrame(() => {
    earthRef.current.rotation.y += 0.0015;
    cloudsRef.current.rotation.y += 0.002;
  });

  return (
    <>
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial color="#4f46e5" shininess={25} />
      </mesh>

      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.05, 64, 64]} />
        <meshPhongMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>
    </>
  );
}