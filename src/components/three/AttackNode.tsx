"use client";

import type { ComponentPropsWithoutRef } from "react";

type AttackNodeProps = ComponentPropsWithoutRef<"mesh">;

export default function AttackNode(props: AttackNodeProps) {
  return (
    <mesh {...props}>
      <sphereGeometry args={[0.04, 16, 16]} />

      <meshBasicMaterial color="#00FFF5" />
    </mesh>
  );
}