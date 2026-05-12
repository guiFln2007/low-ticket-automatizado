"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Play } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const videoRotateX = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20"
    >
      {/* Decorative lines */}
      <div className="deco-line absolute top-[30%] left-0 w-full opacity-40" />
      <div className="deco-line absolute top-[70%] left-0 w-full opacity-20" />
      <div className="deco-line-v absolute left-[15%] top-0 h-full opacity-20 hidden lg:block" />
      <div className="deco-line-v absolute right-[15%] top-0 h-full opacity-20 hidden lg:block" />

      {/* Glow orbs */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.35, 0.15] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-1/2 -translate-x-1/2 h-[400px] w-[600px] rounded-full bg-orange-brand/10 blur-[150px]"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.2, 0.08] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[10%] right-[10%] h-[300px] w-[300px] rounded-full bg-orange-dark/15 blur-[120px]"
      />

      {/* Sliding line */}
      <div className="absolute top-[45%] left-0 w-full h-px overflow-hidden">
        <div className="animate-line-slide w-[200px] h-full bg-gradient-to-r from-transparent via-orange-brand/60 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center" style={{ perspective: "1200px" }}>
        {/* Headline */}
        <motion.div style={{ y: textY }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Sua operacao low ticket
            <br />
            <span className="text-gradient">no piloto automatico.</span>
          </motion.h1>
        </motion.div>

        {/* VSL Video — 3D perspective card */}
        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            y: videoY,
            rotateX: videoRotateX,
            scale: videoScale,
            transformStyle: "preserve-3d",
          }}
          className="mx-auto mt-12 max-w-2xl"
        >
          {/* Card shadow layers for depth */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-b from-orange-brand/30 via-orange-brand/5 to-orange-brand/20 blur-md" />
            <div className="absolute inset-0 rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#08080a]">
              {/* Top reflection */}
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.04] to-transparent" />

              <div className="relative aspect-video w-full">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-brand shadow-[0_0_30px_rgba(255,140,0,0.4)] cursor-pointer"
                  >
                    <Play className="h-7 w-7 text-black ml-0.5" />
                  </motion.div>
                  <span className="text-xs text-gray-500">Assista a aula gratuita</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mx-auto mt-10 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg"
        >
          O treinamento que vai te ensinar a automatizar sua operação low-ticket em 1 semana.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-8"
        >
          <a
            href="#preco"
            className="inline-block rounded-xl bg-orange-brand px-10 py-4 text-base font-bold text-black transition-all duration-300 hover:bg-orange-light hover:scale-105 hover:shadow-[0_10px_40px_rgba(255,140,0,0.3)] sm:text-lg"
          >
            Quero automatizar agora
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mx-auto h-10 w-6 rounded-full border border-white/10 p-1"
          >
            <div className="h-2 w-full rounded-full bg-orange-brand/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
