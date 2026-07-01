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


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Projects/>
      <Terminal /> 
      <ParticleBackground />
      <Skills />
      <Dashboard />
      <AIAssistant />


    </>
  );
}