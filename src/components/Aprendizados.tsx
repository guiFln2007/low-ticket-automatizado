"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { MouseEvent } from "react";

const cards = [
  {
    tag: "META ADS",
    command: "claude --optimize campaign_032",
    title: "Como criar e otimizar campanhas com IA",
    desc: "Setup de campanha, regras automaticas, otimizacao de orcamento — tudo sem ficar grudado no Gerenciador de Anuncios. A IA analisa, sugere e executa.",
    output: "CPA caiu 38% · ROAS subiu pra 4.1x",
  },
  {
    tag: "CRIATIVOS",
    command: "claude --generate creatives --qty 12",
    title: "Como gerar criativos que convertem sem designer",
    desc: "Copys, roteiros de video, imagens e carrosseis gerados por IA. Voce nunca mais vai travar por falta de criativo. Escala sem equipe criativa.",
    output: "12 criativos prontos em 3 min",
  },
  {
    tag: "FUNIS",
    command: "claude --build funnel --type low-ticket",
    title: "Como montar funis completos em minutos",
    desc: "Landing page, checkout, order bump, upsell — tudo modelado com IA. Do clique ao pagamento, sem precisar contratar dev ou designer.",
    output: "Funil completo deployed",
  },
  {
    tag: "ESCALA",
    command: "claude --scale products --auto",
    title: "Como escalar 10+ produtos rodando sozinho",
    desc: "Automacoes com n8n, dashboards automaticos, mineracao de nichos com IA. A operacao inteira no piloto automatico enquanto voce so decide o que escalar.",
    output: "25 produtos ativos · 0 funcionarios",
  },
];

function TiltCard({ children, i }: { children: React.ReactNode; i: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-150, 150], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-6, 6]), { stiffness: 300, damping: 30 });

  function handleMouse(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: i * 0.12 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative"
    >
      {/* Shadow underneath for depth */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-b from-white/[0.06] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 rounded-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] transition-shadow duration-300 group-hover:shadow-[0_25px_70px_-15px_rgba(255,140,0,0.12)]" />

      <div className="relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0a0a0c] transition-all duration-300 group-hover:border-orange-brand/20">
        {/* Inner top reflection */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/[0.03] to-transparent" />

        {children}
      </div>
    </motion.div>
  );
}

export default function Aprendizados() {
  return (
    <section className="relative py-28 px-6">
      <div className="deco-line absolute top-0 left-0 w-full" />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-xs uppercase tracking-widest text-orange-brand">
            O que voce vai aprender
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Tudo que voce precisa pra{" "}
            <span className="text-gradient">parar de fazer tudo na mao</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2" style={{ perspective: "1000px" }}>
          {cards.map((card, i) => (
            <TiltCard key={i} i={i}>
              {/* Terminal header */}
              <div className="flex items-center gap-1.5 border-b border-white/5 px-5 py-2.5">
                <div className="h-2 w-2 rounded-full bg-red-500/60" />
                <div className="h-2 w-2 rounded-full bg-yellow-500/60" />
                <div className="h-2 w-2 rounded-full bg-green-500/60" />
                <span className="ml-2 font-mono text-[10px] text-orange-brand/60">{card.tag}</span>
              </div>

              {/* Command */}
              <div className="border-b border-white/5 px-5 py-3 font-mono text-[11px]">
                <span className="text-gray-500">$</span>{" "}
                <span className="text-orange-brand/80">{card.command}</span>
              </div>

              {/* Content — pushed forward in 3D */}
              <div className="px-5 py-6" style={{ transform: "translateZ(20px)" }}>
                <h3 className="mb-3 text-lg font-bold text-white leading-snug">{card.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{card.desc}</p>
              </div>

              {/* Output */}
              <div className="border-t border-white/5 px-5 py-3 font-mono text-[11px] text-green-400/70">
                <span className="text-gray-600">output:</span> {card.output}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
