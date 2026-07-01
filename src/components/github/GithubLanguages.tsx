import type { GitHubRepo } from "@/types/github";

export default function GithubLanguages({ repos }: { repos: GitHubRepo[] }) {
  const languages = repos.reduce<Record<string, number>>((acc, repo) => {
    if (!repo.language) return acc;
    acc[repo.language] = (acc[repo.language] || 0) + 1;
    return acc;
  }, {});

  const entries = Object.entries(languages).sort((a, b) => b[1] - a[1]);

  return (
    <section className="relative z-10">
      <h3 className="text-3xl font-semibold mb-8 text-center">Top Languages</h3>
      <div className="flex flex-wrap justify-center gap-4">
        {entries.map(([language, count]) => (
          <div key={language} className="glass rounded-2xl px-6 py-4">
            <span className="font-semibold">{language}</span>
            <span className="ml-2 text-cyan-400">{count} repos</span>
          </div>
        ))}
      </div>
    </section>
  );
}
