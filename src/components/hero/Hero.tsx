"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Scene from "../three/Scene";
import ResumeButton from "../resume/ResumeButton";



export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen items-start justify-start overflow-hidden px-6 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
      <div className="absolute inset-0 opacity-30">
        <Scene />
      </div>

      <div className="relative flex w-full max-w-7xl flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
        <motion.div
          animate={{
            y: [-20, 20, -20],
          }}
          transition={{
            repeat: Infinity,
            duration: 6,
          }}
          className="flex-shrink-0"
        >
          <Image
            src="/images/ivan.png"
            width={250}
            height={350}
            alt="Ivan"
            className="h-auto w-48 rounded-full border-4 border-cyan-400 transition duration-700 hover:scale-105 sm:w-56 lg:w-72"
          />
        </motion.div>

        <div className="max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black leading-tight sm:text-6xl lg:text-7xl"
          >
            Ivan Kibet
          </motion.h1>

          <h2 className="mt-6 text-xl text-purple-400 sm:text-2xl">
            Cybersecurity Researcher
          </h2>

          <p className="mt-6 text-base text-gray-300 sm:text-lg">
            Bug Bounty Hunter • Full Stack Developer • Security Enthusiast
          </p>
          <div className="mt-8 flex gap-4">
  <ResumeButton />
</div>
        </div>
      </div>
    
    </section>
  );
}