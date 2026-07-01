"use client";

import { Html } from "@react-three/drei";
import { useState, type ComponentPropsWithoutRef } from "react";

interface AttackNodeProps extends ComponentPropsWithoutRef<"mesh"> {
  city: string;
}

export default function AttackNode({
  city,
  ...props
}: AttackNodeProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <mesh
      {...props}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[0.04, 16, 16]} />

      <meshBasicMaterial
        color={hovered ? "#915EFF" : "#00FFF5"}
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
              border-cyan-400/30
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