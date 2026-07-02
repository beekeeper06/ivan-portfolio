"use client";

import { useMemo } from "react";
import AttackArc from "./AttackArc";
import AttackNode from "./AttackNode";
import { cities } from "@/data/cities";
import { latLongToVector3 } from "./GlobeUtilities";

const nodeColors = [
  "#ff4d4d",
  "#ff8c42",
  "#ffd166",
  "#06d6a0",
  "#118ab2",
  "#7b61ff",
  "#ff5d8f",
  "#00f5d4",
  "#8ecae6",
  "#fb8500",
  "#9b5de5",
  "#f15bb5",
  "#4cc9f0",
  "#00bbf9",
  "#8d99ae",
  "#f77f00",
  "#2a9d8f",
  "#e63946",
  "#6a4c93",
  "#43aa8b",
  "#a3a380",
  "#f4a261",
  "#264653",
  "#005f73",
  "#ef476f",
  "#1d4ed8",
  "#ca6702",
  "#3a86ff",
  "#9d4edd",
];

export default function AttackSimulation() {
  const radius = 2;

  const cityPositions = useMemo(
    () => cities.map((city) => latLongToVector3(city.lat, city.lon, radius)),
    []
  );

  const arcs = useMemo(
    () =>
      cities.map((_, index) => {
        const start = cityPositions[index];
        const end = cityPositions[(index + 1) % cityPositions.length];

        return { start, end };
      }),
    [cityPositions]
  );

  return (
    <>
      {cities.map((city, index) => (
        <AttackNode
          key={city.name}
          position={cityPositions[index]}
          city={city.name}
          color={nodeColors[index % nodeColors.length]}
        />
      ))}

      {arcs.map((arc, index) => (
        <AttackArc
          key={`${cities[index].name}-${cities[(index + 1) % cities.length].name}`}
          start={arc.start}
          end={arc.end}
        />
      ))}
    </>
  );
}