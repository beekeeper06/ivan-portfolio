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
        <meshPhongMaterial color="#110201" shininess={25} />
      </mesh>

      <mesh>
        <sphereGeometry args={[2.01, 64, 64]} />
        <meshBasicMaterial color="#0622f0" wireframe transparent opacity={0.35} />
      </mesh>

      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.05, 64, 64]} />
        <meshPhongMaterial color="#ffffff" transparent opacity={0.18} />
      </mesh>
    </>
  );
}