"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";

const responses: Record<string, string> = {
  hello: "Hello! I'm Ivan's AI assistant 👋",
  about:
    "Ivan Kibet is a Cybersecurity Researcher, Bug Bounty Hunter and Full Stack Developer.",
  github:
    "GitHub: https://github.com/beekeeper06",
  contact:
    "Email: ivankibetchirchir@gmail.com",
  projects:
    "Check the Featured Projects section to explore Ivan's work.",
};

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Ask me anything about Ivan.",
    },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;

    const question = input.toLowerCase();

    const answer =
      responses[question] ??
      "I don't know that yet. More knowledge coming soon.";

    setMessages((prev) => [
      ...prev,
      { role: "user", text: input },
      { role: "assistant", text: answer },
    ]);

    setInput("");
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 z-50 rounded-full bg-cyan-500 p-4 shadow-[0_0_30px_#00FFF5]"
      >
        {open ? <X /> : <Bot />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-8 w-96 rounded-3xl glass border border-cyan-400/20 z-50 overflow-hidden">

          <div className="bg-cyan-500/10 p-4 font-bold">
            AI Assistant
          </div>

          <div className="h-80 overflow-y-auto p-4 space-y-4">

            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "assistant"
                    ? "text-cyan-300"
                    : "text-white text-right"
                }
              >
                {m.text}
              </div>
            ))}

          </div>

          <div className="flex border-t border-white/10">

            <input
              className="flex-1 bg-transparent p-4 outline-none"
              value={input}
              placeholder="Ask me..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") send();
              }}
            />

            <button
              onClick={send}
              className="p-4"
            >
              <Send />
            </button>

          </div>

        </div>
      )}
    </>
  );
}