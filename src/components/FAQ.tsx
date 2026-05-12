"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    q: "Preciso saber programar?",
    a: "Nao. Tudo e feito usando ferramentas de IA com interface visual. Voce vai copiar e colar comandos, nao escrever codigo do zero.",
  },
  {
    q: "Nunca vendi nada online. Posso entrar?",
    a: "Pode. O curso vai do basico absoluto — o que e low ticket, como funciona — ate o avancado com 10+ produtos rodando sozinhos.",
  },
  {
    q: "Qual IA voces usam?",
    a: "Principalmente Claude Code, ChatGPT e ferramentas de automacao como n8n. Tudo com tutoriais passo a passo, do zero.",
  },
  {
    q: "O acesso e vitalicio?",
    a: "Sim. Pagou uma vez, acesso pra sempre. Incluindo todas as atualizacoes futuras que eu fizer.",
  },
  {
    q: "Tem suporte?",
    a: "Sim. Voce entra no grupo exclusivo de alunos onde eu respondo duvidas pessoalmente e a galera troca experiencia.",
  },
  {
    q: "E se eu me arrepender?",
    a: "7 dias de garantia incondicional. Nao gostou, devolvemos seu dinheiro sem fazer uma unica pergunta.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="relative py-28 px-6">
      <div className="deco-line absolute top-0 left-0 w-full" />

      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="mb-4 inline-block font-mono text-xs uppercase tracking-widest text-orange-brand">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Pra quem ainda tem duvida.
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="card-dark overflow-hidden rounded-xl transition-all duration-300"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left font-semibold text-white transition-colors hover:text-orange-brand"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform duration-300 ${
                    open === i ? "rotate-180 text-orange-brand" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-white/5 px-6 pb-5 pt-4 text-sm leading-relaxed text-gray-400">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
