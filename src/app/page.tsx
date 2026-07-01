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
import GithubDashboard from "@/components/github/GithubDashboard";
import CommandPalette from "@/components/ui/CommandPalette";
import { languageColors } from "@/lib/languageColors";
import { formatDistanceToNow } from "date-fns";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import AttackSimulation from "@/components/three/AttackSimulation";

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
      <GithubDashboard />
      <CommandPalette />
      <AttackSimulation />


    </>
  );
}
