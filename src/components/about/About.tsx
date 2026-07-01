"use client";

import { motion } from "framer-motion";
import { Shield, Code2, Bug } from "lucide-react";

const cards = [
  {
    title: "Cybersecurity",
    icon: Shield,
    text: "Passionate about penetration testing, vulnerability research, and web application security.",
  },
  {
    title: "Development",
    icon: Code2,
    text: "Building secure, scalable web applications with React, Next.js, Node.js, and TypeScript.",
  },
  {
    title: "Bug Bounty",
    icon: Bug,
    text: "Finding security vulnerabilities, automating recon, and continuously improving security skills.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className = " py-32 px-6 max-w-7xl mx-auto"
      >
            <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-5xl font-bold text-center"
      >
        About Me
      </motion.h2>

      <p className="text-center text-gray-400 max-w-3xl mx-auto mt-8 text-lg">
        I am <span className="text-cyan-400 font-semibold">Ivan Kibet</span>, a
        Cybersecurity Researcher, Bug Bounty Hunter, and Full Stack Developer
        passionate about building secure systems and solving challenging
        security problems through Ongoza CyberHub.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-20">
        {cards.map(({ title, icon: Icon, text }) => (
          <motion.div
            key={title}
            whileHover={{
              scale: 1.05,
              rotateX: 8,
              rotateY: -8,
            }}
            className="glass rounded-3xl p-8 border border-white/10"
          >
            <Icon className="w-12 h-12 text-cyan-400 mb-6" />

            <h3 className="text-2xl font-bold mb-4">
              {title}
            </h3>

            <p className="text-gray-400">
              {text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}