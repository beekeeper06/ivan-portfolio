"use client";

import { certifications } from "@/data/certifications";
import CertificationCard from "./CertificationCard";

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-center text-5xl font-bold mb-20">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {certifications.map((certification) => (
          <CertificationCard
            key={certification.title}
            certification={certification}
          />
        ))}
      </div>
    </section>
  );
}