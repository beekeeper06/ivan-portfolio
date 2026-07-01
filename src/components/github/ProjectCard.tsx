"use client";

import { GitHubRepo } from "@/types/github";
import { Star, GitFork, ExternalLink, Globe } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import CountUp from "react-countup";
import { languageColors } from "@/lib/languageColors";
import { motion } from "framer-motion";

interface Props {
  repo: GitHubRepo;
}

export default function ProjectCard({ repo }: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className="
        glass
        rounded-3xl
        border
        border-cyan-400/20
        p-6
        hover:border-cyan-400
        hover:shadow-[0_0_35px_rgba(0,255,245,0.25)]
        transition-all
        duration-300
      "
    >
      {/* Repository Name */}
      <h3 className="text-2xl font-bold text-white">
        {repo.name}
      </h3>

      {/* Description */}
      <p className="mt-4 text-gray-400 min-h-[60px]">
        {repo.description || "No description provided."}
      </p>

      {/* Topics */}
      {repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-5">
          {repo.topics.map((topic) => (
            <span
              key={topic}
              className="
                px-3
                py-1
                rounded-full
                bg-cyan-500/10
                text-cyan-300
                text-xs
                border
                border-cyan-500/20
              "
            >
              #{topic}
            </span>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="flex flex-wrap items-center gap-6 mt-6">

        <span className="flex items-center gap-2 text-yellow-400">
          <Star size={18} />

          <CountUp
            end={repo.stargazers_count}
            duration={1.5}
          />
        </span>

        <span className="flex items-center gap-2 text-purple-400">
          <GitFork size={18} />

          <CountUp
            end={repo.forks_count}
            duration={1.5}
          />
        </span>

        <div className="flex items-center gap-2 text-gray-300">

          <div
            className="w-3 h-3 rounded-full"
            style={{
              background:
                languageColors[repo.language ?? ""] ?? "#999",
            }}
          />

          <span>
            {repo.language ?? "Unknown"}
          </span>

        </div>

      </div>

      {/* Last Updated */}
      <p className="mt-5 text-sm text-gray-500">
        Updated{" "}
        {formatDistanceToNow(
          new Date(repo.updated_at),
          {
            addSuffix: true,
          }
        )}
      </p>

      {/* Buttons */}
      <div className="flex gap-4 mt-8">

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex
            items-center
            gap-2
            rounded-xl
            glass
            px-5
            py-3
            hover:bg-cyan-500/20
            transition
          "
        >
          <ExternalLink size={18} />
          GitHub
        </a>

        {repo.homepage && (
          <a
            href={repo.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              items-center
              gap-2
              rounded-xl
              bg-cyan-500
              text-black
              px-5
              py-3
              font-semibold
              hover:scale-105
              transition
            "
          >
            <Globe size={18} />
            Live Demo
          </a>
        )}

      </div>
    </motion.div>
  );
}