"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString("pt-BR")}
      {suffix}
    </span>
  );
}

const metrics = [
  { value: 8000, suffix: "+", label: "Views no ultimo reel", sub: "sobre automacao" },
  { value: 350, suffix: "+", label: "Comentarios", sub: "pedindo mais conteudo" },
  { value: 32, suffix: "", label: "Votos na caixinha", sub: "querendo aula completa" },
  { value: 6, suffix: "", label: "Modulos completos", sub: "do zero a escala" },
];

export default function Metrics() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-orange-brand/20 bg-orange-brand/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-orange-brand">
            Prova social
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            A galera ja ta <span className="text-gradient">pedindo</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -4, transition: { duration: 0.25 } }}
              className="card-dark group relative overflow-hidden rounded-2xl p-8 text-center transition-all duration-300 hover:border-orange-brand/30 hover:shadow-xl hover:shadow-orange-brand/10"
            >
              {/* Top glow bar */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-brand/60 to-transparent" />

              <div className="text-4xl font-bold text-gradient sm:text-5xl">
                <AnimatedNumber target={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-3 font-semibold text-white">{m.label}</div>
              <div className="mt-1 text-sm text-gray-500">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
