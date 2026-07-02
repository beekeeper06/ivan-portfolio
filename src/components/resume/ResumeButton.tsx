"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, FolderLock } from "lucide-react";

export default function ResumeButton() {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);

    setTimeout(() => {
      window.location.href = "/resume/Ivan_Kibet_Resume.pdf";
      setLoading(false);
    }, 2500);
  };

  return (
    <>
      <motion.button
        whileHover={{
          scale: 1.05,
          boxShadow: "0 0 35px rgba(0,255,245,.4)",
        }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className="
          glass
          rounded-xl
          px-8
          py-4
          flex
          items-center
          gap-4
          border
          border-cyan-400/20
          hover:border-cyan-300
          transition-all
          duration-300
        "
      >
        <FolderLock size={22} />

        <span className="font-semibold">
          OPEN DOSSIER
        </span>

        <Download size={20} />
      </motion.button>

      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              z-[999]
              bg-black/90
              flex
              items-center
              justify-center
            "
          >
            <motion.div
              initial={{ scale: .8 }}
              animate={{ scale: 1 }}
              className="
                glass
                rounded-3xl
                border
                border-cyan-400/20
                p-10
                max-w-lg
                w-full
              "
            >
              <h2 className="text-3xl font-bold text-cyan-400 mb-8">
                ACCESSING PERSONNEL FILE
              </h2>

              <div className="space-y-3 font-mono text-green-400">

                <p>Decrypting Resume...</p>

                <p>Validating Clearance...</p>

                <p>Authenticating User...</p>

                <p>Preparing Secure Download...</p>

              </div>

              <motion.div
                className="h-2 bg-cyan-500 rounded-full mt-8"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{
                  duration: 5,
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}