"use client";

import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { Engine, Container } from "@tsparticles/engine";

export default function ParticleBackground() {
  const particlesLoaded = useCallback(async (_container?: Container) => {
    // initialization handled by the component lifecycle for this package version
  }, []);

  return (
    <Particles
      id="tsparticles"
      particlesLoaded={particlesLoaded}
      options={{
        background: {
          color: "#050816",
        },
        fpsLimit: 120,
        particles: {
          color: {
            value: ["#915EFF", "#00FFF5"],
          },
          links: {
            enable: true,
            color: "#915EFF",
            distance: 150,
            opacity: 0.3,
          },
          move: {
            enable: true,
            speed: 1,
          },
          number: {
            value: 80,
          },
          opacity: {
            value: 0.5,
          },
          shape: {
            type: "circle",
          },
          size: {
            value: { min: 1, max: 4 },
          },
        },
        detectRetina: true,
      }}
    />
  );
}