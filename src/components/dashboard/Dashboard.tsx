"use client";

import { dashboard } from "@/data/dashboard";
import { motion } from "framer-motion";

export default function Dashboard() {
  return (
    <section
      id="dashboard"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-center text-5xl font-bold mb-16"
      >
        Cyber Command Center
      </motion.h2>

      <div className="glass rounded-3xl border border-cyan-400/20 p-10">

        {dashboard.map((item) => (

          <div
            key={item.title}
            className="flex justify-between border-b border-white/10 py-5"
          >

            <span className="text-gray-400">
              {item.title}
            </span>

            <span className={`font-bold ${item.color}`}>
              {item.value}
            </span>

          </div>

        ))}
        <div className="glass rounded-3xl mt-10 p-8 font-mono text-green-400">

<p>Initializing Security Modules...</p>

<p>Connecting GitHub...</p>

<p>Fetching Projects...</p>

<p>Threat Scan Complete...</p>

<p>System Online.</p>

</div>

      </div>
    </section>
  );
}