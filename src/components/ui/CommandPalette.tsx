"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };

    document.addEventListener("keydown", down);

    return () => document.removeEventListener("keydown", down);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[9999] flex items-start justify-center pt-32">

      <Command className="glass rounded-3xl w-full max-w-xl overflow-hidden">

        <Command.Input
          placeholder="Search commands..."
          className="w-full bg-transparent p-5 outline-none"
        />

        <Command.List>

          <Command.Item onSelect={() => location.href = "#hero"}>
            🏠 Home
          </Command.Item>

          <Command.Item onSelect={() => location.href = "#about"}>
            👤 About
          </Command.Item>

          <Command.Item onSelect={() => location.href = "#projects"}>
            💻 Projects
          </Command.Item>

          <Command.Item onSelect={() => location.href = "#contact"}>
            📧 Contact
          </Command.Item>

          <Command.Item onSelect={() => window.open("https://github.com/beekeeper06")}>
            🐙 GitHub
          </Command.Item>

        </Command.List>

      </Command>

    </div>
  );
}