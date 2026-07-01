"use client";

import Link from "next/link";
import { motion } from "framer-motion";


const links = [
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Terminal",
  "Contact",
];


export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed top-0 z-50 w-full backdrop-blur-xl bg-black/20 border-b border-white/10"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold text-cyan-400">
          Ivan Kibet
        </h1>

        <div className="hidden gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link}
              href={`#${link.toLowerCase()}`}
              className="transition hover:text-cyan-400"
            >
              {link}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}