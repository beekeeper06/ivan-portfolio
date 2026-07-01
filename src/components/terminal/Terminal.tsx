"use client";

import { useState } from "react";

const responses: Record<string, string> = {
  help: `
Available Commands:

about
skills
projects
github
resume
contact
clear
`,

  about: `
Ivan Kibet

Cybersecurity Researcher
Bug Bounty Hunter
Full Stack Developer
Founder - Ongoza CyberHub
`,

  skills: `
Python
React
Next.js
Linux
Burp Suite
Docker
Nmap
TypeScript
`,

  projects: `
Recon Toolkit
Portfolio Website
Secure Login System
Bug Bounty Scripts
`,

  github: `
https://github.com/beekeeper06
`,

  resume: `
Click the Download Resume button above.
`,

  contact: `
Email:
ivankibetchirchir@gmail.com
`,
};

export default function Terminal() {
  const [history, setHistory] = useState<string[]>([
    "Welcome to Ivan's Cyber Terminal",
    "Type 'help' to begin.",
  ]);

  const [command, setCommand] = useState("");

  const runCommand = () => {
    if (command === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    const response =
      responses[command.toLowerCase()] ??
      "Unknown command. Type 'help'.";

    setHistory((prev) => [
      ...prev,
      `> ${command}`,
      response,
    ]);

    setCommand("");
  };

  return (
    <section
      className="max-w-5xl mx-auto py-32 px-6"
      id="terminal"
    >
      <div className="rounded-3xl bg-black border border-cyan-500 p-6 font-mono shadow-[0_0_40px_#00FFF5]">

        <div className="h-96 overflow-y-auto whitespace-pre-wrap text-green-400">

          {history.map((line, index) => (
            <div key={index}>{line}</div>
          ))}

        </div>

        <div className="mt-6 flex">

          <span className="text-cyan-400 mr-3">$</span>

          <input
            className="bg-transparent outline-none w-full text-white"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") runCommand();
            }}
            placeholder="Type a command..."
          />

        </div>

      </div>
    </section>
  );
}