"use client";

import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

interface Props {
  project: any;
}

export default function ProjectCard({ project }: Props) {
  return (
    <Tilt
      glareEnable
      glareMaxOpacity={0.3}
      scale={1.05}
      className="rounded-3xl"
    >
      <motion.div
        whileHover={{ y: -10 }}
        className="glass rounded-3xl overflow-hidden border border-cyan-400/20"
      >
        <Image
          src={project.image}
          width={600}
          height={400}
          alt={project.title}
          className="w-full h-56 object-cover"
        />

        <div className="p-6">

          <h3 className="text-2xl font-bold">

            {project.title}

          </h3>

          <p className="text-gray-400 mt-4">

            {project.description}

          </p>

          <div className="flex flex-wrap gap-2 mt-6">

            {project.tech.map((item: string) => (

              <span
                key={item}
                className="bg-cyan-500/10 text-cyan-400 px-3 py-1 rounded-full text-sm"
              >
                {item}
              </span>

            ))}

          </div>

          <div className="flex gap-4 mt-8">

            <a href={project.github}>

              <FaGithub />

            </a>

            <a href={project.demo}>

              <ExternalLink />

            </a>

          </div>

        </div>

      </motion.div>
    </Tilt>
  );
}