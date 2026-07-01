"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#050816] flex items-center justify-center z-[9999]">

        <div className="font-mono text-green-400 text-lg">

          <p>Initializing Ongoza CyberHub...</p>

          <p>Loading Security Modules...</p>

          <p>Connecting GitHub...</p>

          <p>Loading Three.js...</p>

          <p className="text-cyan-400">
            Access Granted.
          </p>

        </div>

      </div>
    );
  }

  return <>{children}</>;
}