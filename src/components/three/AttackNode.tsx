"use client";

import { Html } from "@react-three/drei";
import { useState, type ComponentPropsWithoutRef } from "react";

interface AttackNodeProps extends ComponentPropsWithoutRef<"mesh"> {
  city: string;
  color?: string;
}

export default function AttackNode({
  city,
  color = "#ff4d4d",
  ...props
}: AttackNodeProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      {...props}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[0.08,32,32]} />

      <meshStandardMaterial
        emissive={color}
        emissiveIntensity={5}
        color={color}
      />

      {hovered && (
        <Html
          center
          distanceFactor={8}
        >
          <div
            className="
              glass
              px-3
              py-2
              rounded-xl
              border
              border-red-400/30
              text-white
              text-xs
              whitespace-nowrap
              shadow-lg
            "
          >
            📍 {city}
          </div>
        </Html>
      )}
    </mesh>
  );
}