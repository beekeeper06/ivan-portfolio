"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";

export default function Education() {
  return (
    <section
      id="education"
      className="relative z-10 py-32 px-6 max-w-6xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-5xl font-bold mb-16"
      >
        Education
      </motion.h2>

      {education.map((item) => (
        <motion.div
          key={item.institution}
          whileHover={{ scale: 1.02 }}
          className="glass rounded-3xl p-8 border border-cyan-500/20"
        >
          <div className="flex items-center gap-4 mb-6">
            <GraduationCap className="text-cyan-400" size={40} />

            <div>
              <h3 className="text-2xl font-bold">
                {item.institution}
              </h3>

              <p className="text-purple-400">
                {item.program}
              </p>
            </div>
          </div>

          <p className="text-gray-400 mb-4">
            {item.period}
          </p>

          <p className="text-gray-300">
            {item.description}
          </p>
        </motion.div>
      ))}
    </section>
  );
}