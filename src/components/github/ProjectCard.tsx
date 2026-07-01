import { GitHubRepo } from "@/types/github";
import { Star, GitFork, ExternalLink } from "lucide-react";

interface Props {
  repo: GitHubRepo;
}

export default function ProjectCard({ repo }: Props) {
  return (
    <div className="glass rounded-3xl border border-cyan-400/20 p-6 hover:border-cyan-400 transition">

      <h3 className="text-2xl font-bold">
        {repo.name}
      </h3>

      <p className="mt-4 text-gray-400">
        {repo.description || "No description provided."}
      </p>

      <div className="flex gap-6 mt-6">

        <span className="flex items-center gap-2">
          <Star size={18}/>
          {repo.stargazers_count}
        </span>

        <span className="flex items-center gap-2">
          <GitFork size={18}/>
          {repo.forks_count}
        </span>

        {repo.language && (
          <span className="text-cyan-400">
            {repo.language}
          </span>
        )}

      </div>

      <div className="mt-8 flex gap-4">

        <a
          href={repo.html_url}
          target="_blank"
          className="glass px-5 py-3 rounded-xl"
        >
          <ExternalLink size={18}/>
        </a>

        {repo.homepage && (
          <a
            href={repo.homepage}
            target="_blank"
            className="glass px-5 py-3 rounded-xl"
          >
            Live Demo
          </a>
        )}

      </div>

    </div>
  );
}