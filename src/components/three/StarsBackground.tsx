"use client";

import { Stars } from "@react-three/drei";

export default function StarsBackground() {
  return (
    <Stars
      radius={100}
      depth={50}
      count={6000}
      factor={6}
      saturation={0}
      fade
      speed={1}
    />
  );
}