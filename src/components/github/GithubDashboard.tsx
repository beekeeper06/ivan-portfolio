import { getGithubUser, getRepositories } from "@/lib/github";
import GithubStats from "./GithubStats";
import GithubProjects from "./GithubProjects";

export default async function GithubDashboard() {
  const user = await getGithubUser();
  const repos = await getRepositories();

  return (
    <section
      id="github-dashboard"
      className="relative z-10 py-32 px-6 max-w-7xl mx-auto"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        GitHub Intelligence Center
      </h2>

      // @ts-ignore: Props types may be defined elsewhere; ignore for now
      <GithubStats user={user} repos={repos} />

      <div className="mt-16">
        <GithubLanguages repos={repos} />
      </div>

      <div className="mt-16">
        <GithubProjects />
      </div>
    </section>
  );
}