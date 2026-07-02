"use client";

import { motion } from "framer-motion";
import {
  SiPython,
  SiLinux,
  SiDocker,
  SiSplunk,
  SiElastic,
  SiGooglechronicle,
  SiUbuntu,
  SiKubernetes,
  SiCrowdsource,
  SiBugcrowd,
  SiOpenvpn,
  SiOpenssl,
} from "react-icons/si";

const skills = [
  { icon: SiPython, name: "Python", color: "#3776AB" },
  { icon: SiLinux, name: "Linux", color: "#FCC624" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
  { icon: SiSplunk, name: "Splunk", color: "#00C7B7" },
  { icon: SiElastic, name: "Elastic SIEM", color: "#00BFB3" },
  { icon: SiGooglechronicle, name: "Google Chronicle", color: "#4285F4" },
  { icon: SiUbuntu, name: "Ubuntu Security", color: "#E95420" },
  { icon: SiKubernetes, name: "Kubernetes", color: "#326CE5" },
  { icon: SiCrowdsource, name: "MITRE ATT&CK", color: "#FF5A5F" },
  { icon: SiBugcrowd, name: "Bug Bounty", color: "#FF5A5F" },
  { icon: SiOpenvpn, name: "VPN Security", color: "#4F46E5" },
  { icon: SiOpenssl, name: "OpenSSL", color: "#A78BFA" },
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