"use client";

import { motion } from "framer-motion";
import {
  Megaphone,
  Brush,
  Funnel,
  PackagePlus,
  Search,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Megaphone,
    title: "Campanhas otimizadas",
    desc: "Crie e otimize campanhas no Meta Ads sem precisar mexer no Gerenciador toda hora.",
  },
  {
    icon: Brush,
    title: "Criativos prontos com IA",
    desc: "Gere copys, roteiros e criativos que convertem usando inteligencia artificial.",
  },
  {
    icon: Funnel,
    title: "Funis modelados em segundos",
    desc: "Monte funis de venda completos que rodam sozinhos, do clique ao checkout.",
  },
  {
    icon: PackagePlus,
    title: "Crie produtos nas gateways",
    desc: "Crie e configure produtos direto nas plataformas de pagamento com IA.",
  },
  {
    icon: Search,
    title: "Minere de forma automatica",
    desc: "Encontre nichos e produtos validados usando pesquisa automatizada com IA.",
  },
  {
    icon: Rocket,
    title: "Escale sem equipe",
    desc: "Rode uma operacao completa sozinho, sem precisar contratar ninguem.",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Features() {
  return (
    <section className="relative border-t border-white/5 py-24">
      <div className="absolute inset-0 bg-dots opacity-50" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-orange-brand/20 bg-orange-brand/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-orange-brand">
            O que voce vai aprender
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Tudo que voce precisa pra
            <br />
            <span className="text-gradient">automatizar sua operacao</span>
          </h2>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              variants={item}
              whileHover={{ y: -6, scale: 1.03, transition: { duration: 0.25 } }}
              className="card-dark group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 hover:border-orange-brand/30 hover:shadow-xl hover:shadow-orange-brand/10"
            >
              {/* Corner brackets inner */}
              <div className="card-corners absolute inset-0 rounded-2xl" />

              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-brand/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-orange-brand/20 bg-orange-brand/10 text-orange-brand transition-all duration-300 group-hover:border-orange-brand/40 group-hover:bg-orange-brand group-hover:text-black group-hover:shadow-lg group-hover:shadow-orange-brand/30">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
