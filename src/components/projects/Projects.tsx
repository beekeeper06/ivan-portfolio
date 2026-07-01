"use client";

import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-5xl font-bold text-center mb-20">

        Featured Projects

      </h2>

      <div className="grid lg:grid-cols-3 gap-10">

        {projects.map((project) => (

          <ProjectCard
            key={project.title}
            project={project}
          />

        ))}

      </div>

    </section>
  );
}