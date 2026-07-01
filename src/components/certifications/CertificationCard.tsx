"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";

interface Props {
  certification: {
    title: string;
    issuer: string;
    date: string;
    verify: string;
    status: string;
  };
}

export default function CertificationCard({
  certification,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        rotateX: 4,
        rotateY: -4,
      }}
      className="glass rounded-3xl border border-cyan-400/20 p-6"
    >
      <Award
        className="text-cyan-400 mb-5"
        size={42}
      />

      <h3 className="text-xl font-bold">
        {certification.title}
      </h3>

      <p className="text-purple-400 mt-2">
        {certification.issuer}
      </p>

      <p className="text-gray-400 mt-4">
        {certification.date}
      </p>

      <span className="inline-block mt-4 rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
        {certification.status}
      </span>

      <a
        href={certification.verify}
        target="_blank"
        className="mt-6 flex items-center gap-2 text-cyan-400 hover:text-cyan-300"
      >
        Verify Certificate
        <ExternalLink size={18} />
      </a>
    </motion.div>
  );
}