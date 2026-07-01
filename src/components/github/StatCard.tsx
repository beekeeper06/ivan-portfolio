"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  title: string;
  value: number;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="
        glass
        rounded-3xl
        p-6
        border
        border-cyan-500/20
        hover:border-cyan-400
        transition-all
      "
    >
      <div className="flex justify-between items-center">
        <h3 className="text-gray-400">{title}</h3>
        {icon}
      </div>

      <div className="text-4xl font-bold mt-4">
        <CountUp end={value} duration={2} />
      </div>
    </motion.div>
  );
}