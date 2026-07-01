import { getRepositories } from "@/lib/github";
import ProjectCard from "./ProjectCard";

export default async function GithubProjects() {
  const repos = await getRepositories();

  return (
    <section
      id="github-projects"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        Open Source Projects
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">

        {repos.slice(0, 8).map((repo) => (
          <ProjectCard
            key={repo.id}
            repo={repo}
          />
        ))}

      </div>
    </section>
  );
}