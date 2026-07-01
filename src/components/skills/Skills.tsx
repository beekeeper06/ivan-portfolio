"use client";

import { motion } from "framer-motion";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiDocker,
  SiLinux,
  SiGit,
  SiMongodb,
  SiNodedotjs,
  SiMysql,
} from "react-icons/si";

const skills = [
  { icon: SiPython, name: "Python", color: "#3776AB" },
  { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { icon: SiReact, name: "React", color: "#61DAFB" },
  { icon: SiNextdotjs, name: "Next.js", color: "#ffffff" },
  { icon: SiTailwindcss, name: "Tailwind", color: "#38BDF8" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
  { icon: SiLinux, name: "Linux", color: "#FCC624" },
  { icon: SiGit, name: "Git", color: "#F05032" },
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { icon: SiMysql, name: "MySQL", color: "#4479A1" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-5xl font-bold mb-20"
      >
        Skills
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <motion.div
              key={skill.name}
              whileHover={{
                scale: 1.08,
                rotateY: 10,
              }}
              className="glass rounded-3xl p-8 flex flex-col items-center justify-center border border-cyan-500/20 hover:border-cyan-400 transition-all"
            >
              <Icon
                size={70}
                color={skill.color}
              />

              <h3 className="mt-6 text-xl font-semibold">
                {skill.name}
              </h3>
            </motion.div>
          );
        })}

      </div>
    </section>
  );
}