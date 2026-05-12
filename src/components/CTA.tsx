"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Play, Shield, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-t border-white/5 py-24"
    >
      {/* Background glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-brand/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-brand/20 bg-orange-brand/10 px-4 py-2 font-mono text-sm text-orange-brand">
            <Sparkles className="h-4 w-4" />
            Vagas limitadas — Turma 01
          </div>

          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Para de fazer tudo manual.
            <br />
            <span className="text-gradient">Automatiza essa porra.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-lg text-gray-400">
            Assista a aula gratuita, entre no grupo e garanta sua vaga na
            primeira turma do Automatizado.
          </p>

          {/* Price card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-10 max-w-sm overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/50 glow-orange-intense"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-orange-brand to-orange-dark px-6 py-6">
              <p className="text-sm font-medium uppercase tracking-wider text-white/80">Acesso completo</p>
              <div className="mt-2 flex items-baseline justify-center gap-1">
                <span className="text-lg font-medium text-white/60">R$</span>
                <span className="text-6xl font-extrabold tracking-tight text-white">57</span>
              </div>
              <p className="mt-1 text-sm text-white/70">pagamento unico</p>
            </div>

            {/* Benefits */}
            <div className="bg-white/[0.03] backdrop-blur-sm px-6 py-6">
              <ul className="space-y-3 text-left text-sm text-gray-300">
                {[
                  "Acesso vitalicio",
                  "6 modulos completos",
                  "Grupo exclusivo de alunos",
                  "Atualizacoes gratuitas",
                  "Garantia de 7 dias",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-brand/20 text-orange-brand">
                      <Check className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <a
              href="#"
              className="group inline-flex items-center gap-3 rounded-2xl bg-orange-brand px-10 py-5 text-lg font-bold text-black shadow-xl shadow-orange-brand/20 transition-all hover:bg-orange-light hover:scale-105 hover:shadow-2xl hover:shadow-orange-brand/30"
            >
              <Play className="h-5 w-5" />
              Quero assistir a aula gratuita
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
              <Shield className="h-4 w-4" />
              7 dias de garantia incondicional
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
