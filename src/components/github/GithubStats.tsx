import type { GitHubUser } from "@/lib/github";
import type { GitHubRepo } from "@/types/github";

export default function GithubStats({
  user,
  repos,
}: {
  user: GitHubUser;
  repos: GitHubRepo[];
}) {
  const totalStars = repos.reduce(
    (sum, repo) => sum + repo.stargazers_count,
    0
  );

  return (
    <section id="github" className="relative z-10 py-32">
      <h2 className="text-center text-5xl font-bold mb-16">GitHub Dashboard</h2>

      <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        <Card title="Repositories" value={repos.length} />
        <Card title="Followers" value={user.followers} />
        <Card title="Following" value={user.following} />
        <Card title="Stars" value={totalStars} />
      </div>
    </section>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="glass rounded-3xl p-8 text-center">
      <h3 className="text-cyan-400">{title}</h3>
      <p className="mt-4 text-4xl font-bold">{value}</p>
    </div>
  );
}
