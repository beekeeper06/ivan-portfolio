"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function Contact() {
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      alert("Transmission Successful ✔");
      setLoading(false);
    }, 2500);
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-32 px-6"
    >
      <h2 className="text-center text-5xl font-bold mb-16">
        Secure Contact Terminal
      </h2>

      <form
        onSubmit={sendMessage}
        className="glass max-w-3xl mx-auto rounded-3xl border border-cyan-400/20 p-10"
      >
        <input
          placeholder="Name"
          className="w-full mb-6 rounded-xl bg-black/40 p-4 outline-none"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-6 rounded-xl bg-black/40 p-4 outline-none"
        />

        <textarea
          rows={6}
          placeholder="Encrypted Message..."
          className="w-full rounded-xl bg-black/40 p-4 outline-none"
        />

        <button
          className="mt-8 flex items-center gap-3 rounded-xl bg-cyan-500 px-8 py-4 font-bold text-black transition hover:scale-105"
        >
          {loading ? "Encrypting..." : "Transmit"}

          <Send />
        </button>
      </form>
    </section>
  );
}