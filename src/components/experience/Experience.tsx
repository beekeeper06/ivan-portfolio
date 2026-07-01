"use client";

import { experience } from "@/data/experience";
import TimelineCard from "./TimelineCard";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative z-10 py-32 px-6 max-w-6xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-16">
        Experience
      </h2>

      <div className="space-y-8">
        {experience.map((item, index) => (
          <TimelineCard
            key={`experience-${index}`}
            experience={item as any}
          />
        ))}
      </div>
    </section>
  );
}