export interface GitHubUser {
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;
}

export async function getGithubUser() {
  const res = await fetch(
    "https://api.github.com/users/beekeeper06",
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!res.ok) {
    throw new Error("GitHub API Error");
  }

  return res.json() as Promise<GitHubUser>;
}

import { GitHubRepo } from "@/types/github";

export async function getRepositories(): Promise<GitHubRepo[]> {
  const res = await fetch(
    "https://api.github.com/users/beekeeper06/repos?sort=updated&per_page=100",
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Unable to fetch repositories.");
  }

  const repos = (await res.json()) as (GitHubRepo & { fork?: boolean })[];

  return repos
    .filter((repo) => !repo.fork)
    .sort((a, b) => b.stargazers_count - a.stargazers_count);
}