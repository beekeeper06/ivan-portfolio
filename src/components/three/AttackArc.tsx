"use client";

import { useMemo } from "react";
import * as THREE from "three";

interface Props {
  start: THREE.Vector3;
  end: THREE.Vector3;
}

export default function AttackArc({
  start,
  end,
}: Props) {
  const curve = new THREE.QuadraticBezierCurve3(
    start,
    start.clone().lerp(end, 0.5).normalize().multiplyScalar(3),
    end
  );

  const points = curve.getPoints(100);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  return (
    <line>
      <bufferGeometry attach="geometry" {...geometry} />
      <lineBasicMaterial attach="material" color="#915EFF" />
    </line>
  );
}