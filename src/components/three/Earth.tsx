"use client";

import { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export default function Earth() {
  const earthRef = useRef<THREE.Mesh>(null!);
  const cloudsRef = useRef<THREE.Mesh>(null!);

  const colorMap = useLoader(
    THREE.TextureLoader,
    "/textures/earth_day.jpg"
  );

  const normalMap = useLoader(
    THREE.TextureLoader,
    "/textures/earth_normal.jpg"
  );

  const specularMap = useLoader(
    THREE.TextureLoader,
    "/textures/earth_specular.jpg"
  );

  const cloudMap = useLoader(
    THREE.TextureLoader,
    "/textures/earth_clouds.png"
  );

  useFrame(() => {
    earthRef.current.rotation.y += 0.0015;
    cloudsRef.current.rotation.y += 0.002;
  });

  return (
    <>
      <mesh ref={earthRef}>
        <sphereGeometry args={[2, 64, 64]} />

        <meshPhongMaterial
          map={colorMap}
          normalMap={normalMap}
          specularMap={specularMap}
          shininess={25}
        />
      </mesh>

      <mesh ref={cloudsRef}>
        <sphereGeometry args={[2.03, 64, 64]} />

        <meshStandardMaterial
          map={cloudMap}
          transparent
          opacity={0.35}
        />
      </mesh>
    </>
  );
}