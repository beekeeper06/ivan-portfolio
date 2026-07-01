"use client";

import AttackArc from "./AttackArc";
import AttackNode from "./AttackNode";
import { cities } from "@/data/cities";
import { latLongToVector3 } from "./GlobeUtilities";

export default function AttackSimulation() {
  const radius = 2;

  const nairobi = latLongToVector3(
    cities[0].lat,
    cities[0].lon,
    radius
  );

  const london = latLongToVector3(
    cities[1].lat,
    cities[1].lon,
    radius
  );

  const newYork = latLongToVector3(
    cities[2].lat,
    cities[2].lon,
    radius
  );

  const tokyo = latLongToVector3(
    cities[3].lat,
    cities[3].lon,
    radius
  );

  return (
    <>
      <AttackNode position={nairobi}
  city="Nairobi"
/>

      <AttackNode
  position={london}
  city="London"
/>

      <AttackNode
  position={newYork}
  city="New York"
/>

      <AttackNode
  position={newYork}
  city="New York"
/>

      <AttackArc
        start={newYork}
        end={nairobi}
      />

      <AttackArc
        start={london}
        end={tokyo}
      />

      <AttackArc
        start={tokyo}
        end={nairobi}
      />
    </>
  );
}