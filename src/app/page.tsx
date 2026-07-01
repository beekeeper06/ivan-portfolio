import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Stats from "@/components/about/Stats";
import ParticleBackground from "@/components/particles/ParticleBackground";
import Terminal from "@/components/terminal/Terminal";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import Dashboard from "@/components/dashboard/Dashboard";
import AIAssistant from "@/components/assistant/AIAssistant";
import Experience from "@/components/experience/Experience";
import Education from "@/components/education/Education";
import Certifications from "@/components/certifications/Certifications";
import Contact from "@/components/contact/Contact";
import GithubStats from "@/components/github/GithubStats";
import CommandPalette from "@/components/ui/CommandPalette";
import GithubProjects from "@/components/github/GithubProjects";
import { languageColors } from "@/lib/languageColors";
import { formatDistanceToNow } from "date-fns";
import { EffectComposer, Bloom } from "@react-three/postprocessing";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Projects/>
      <Terminal /> 
       <Experience />
      <ParticleBackground />
      <Skills />
      <Dashboard />
      <AIAssistant />
      <Education />
      <Certifications />
      <Contact />
      <GithubStats />
      <CommandPalette />
      <GithubProjects />

    </>
  );
}
