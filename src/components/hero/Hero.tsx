"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Scene from "../three/Scene";


export default function Hero() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />
      <div className="absolute inset-0 opacity-30">
    <Scene />
</div>

      <motion.div
        animate={{
          y:[-20,20,-20]
        }}
        transition={{
          repeat:Infinity,
          duration:6
        }}
        className="relative"
      >
        <Image
          src="/images/ivan.png"
          width={350}
          height={350}
          alt="Ivan"
          className="
  rounded-full
  border-4
  border-cyan-400
  shadow-[0_0_100px_#00FFF5]
  hover:scale-105
  transition
  duration-700 "
  />
      </motion.div>

      <div className="ml-16 max-w-xl">
        

        <motion.h1
        initial={{opacity:0,y:50}}
        animate={{opacity:1,y:0}}
        className="text-7xl font-black"
        >
          Ivan Kibet
        </motion.h1>

        <h2 className="mt-6 text-2xl text-purple-400">
          Cybersecurity Researcher
        </h2>

        <p className="mt-6 text-gray-300">
          Bug Bounty Hunter • Full Stack Developer •
          Security Enthusiast
        </p>

      </div>
      

    </section>
  );
}