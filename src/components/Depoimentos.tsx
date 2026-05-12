"use client";

import { motion } from "framer-motion";

const depoimentos = [
  {
    nome: "Lucas M.",
    texto: "Comecei do zero, nunca tinha vendido nada online. Em 2 semanas já tinha meu primeiro produto rodando no automático.",
  },
  {
    nome: "Rafael S.",
    texto: "Eu gastava 4h por dia otimizando campanha. Hoje eu olho o dashboard 10 minutos e tá tudo rodando.",
  },
  {
    nome: "Ana P.",
    texto: "O sistema de criativos com IA mudou meu jogo. Criei 30 variações em uma tarde, antes eu fazia 2 por semana.",
  },
  {
    nome: "Diego R.",
    texto: "Achei que era papo de vendedor, mas o método realmente funciona. 3 produtos validados no primeiro mês.",
  },
  {
    nome: "Camila F.",
    texto: "O grupo é absurdo. O Guilherme responde tudo e a galera se ajuda muito. Melhor investimento que fiz.",
  },
  {
    nome: "Thiago L.",
    texto: "Já tinha tentado low ticket antes e desisti. Com o curso entendi onde eu errava. Hoje rodo 5 produtos.",
  },
];

export default function Depoimentos() {
  return (
    <section className="relative py-24 px-6">
      <div className="deco-line absolute top-0 left-0 w-full" />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-brand" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-orange-brand">
              Depoimentos
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-brand" />
          </div>
          <h2 className="text-[clamp(30px,4.5vw,54px)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            Quem já entrou, <span className="text-gradient">já automatizou</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {depoimentos.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-dark rounded-2xl p-7"
            >
              <p className="mb-5 text-sm leading-relaxed text-gray-300">
                &ldquo;{d.texto}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-brand/15 text-sm font-bold text-orange-brand">
                  {d.nome.charAt(0)}
                </div>
                <span className="text-sm font-semibold text-white">{d.nome}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
