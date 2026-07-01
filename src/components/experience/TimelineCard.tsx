"use client";

import { motion } from "framer-motion";

interface Props {
  experience: {
    year: string;
    title: string;
    company: string;
    description: string;
  };
}

export default function TimelineCard({ experience }: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass rounded-2xl p-6 border border-cyan-400/20"
    >
      <p className="text-cyan-400 font-bold">
        {experience.year}
      </p>

      <h3 className="text-2xl font-bold mt-2">
        {experience.title}
      </h3>

      <p className="text-purple-400">
        {experience.company}
      </p>

      <p className="text-gray-400 mt-4">
        {experience.description}
      </p>
    </motion.div>
  );
}