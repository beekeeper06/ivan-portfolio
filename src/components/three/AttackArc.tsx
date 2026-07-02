"use client";

import { useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  start: THREE.Vector3;
  end: THREE.Vector3;
}

export default function AttackArc({ start, end }: Props) {
  const material = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: "#ff4d4d",
        linewidth: 4,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      }),
    []
  );

  const geometry = useMemo(() => {
    const curve = new THREE.QuadraticBezierCurve3(
      start,
      start.clone().lerp(end, 0.5).normalize().multiplyScalar(3),
      end
    );

    const points = curve.getPoints(100);
    const geometryInstance = new THREE.BufferGeometry();
    geometryInstance.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        points.flatMap((point) => [point.x, point.y, point.z]),
        3
      )
    );

    return geometryInstance;
  }, [start, end]);

  const line = useMemo(() => new THREE.Line(geometry, material), [geometry, material]);

  useFrame(({ clock }) => {
    const pulse = 0.55 + 0.45 * Math.sin(clock.elapsedTime * 5);
    material.opacity = 0.4 + pulse * 0.6;
  });

  return <primitive object={line} />;
}