"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-3 flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 font-mono text-xs text-gray-400">
            <Terminal className="h-3 w-3 text-orange-brand" />
            automatizado.com.br
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 rounded-full bg-orange-brand/10 px-3 py-1 font-mono text-xs text-orange-brand">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-brand" />
            </span>
            v1.0 · TURMA 01
          </span>
          <a
            href="#cta"
            className="rounded-lg bg-orange-brand px-4 py-1.5 font-mono text-xs font-bold text-black transition-all hover:bg-orange-light hover:scale-105 hover:shadow-lg hover:shadow-orange-brand/25"
          >
            ACESSAR AULA
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
