"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function QuemSou() {
  return (
    <section className="relative py-28 px-6">
      {/* Decorative line */}
      <div className="deco-line absolute top-0 left-0 w-full" />

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="mb-8 text-center font-mono text-sm uppercase tracking-widest text-orange-brand">
            Quem sou eu?
          </h3>

          <div className="flex flex-col items-center gap-10 md:flex-row md:items-start">
            <div className="shrink-0">
              <Image
                src="/guilherme-100k.png"
                alt="Guilherme Borba segurando placa de R$100 mil na Kirvano"
                width={420}
                height={525}
                className="rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold leading-snug sm:text-5xl">
                Eu validei <span className="text-gradient">3 ofertas low‑ticket</span> esse mês.
                <br />
                Sozinho. Com I.A.
              </h2>

              <div className="mt-10 space-y-6 text-base leading-relaxed text-gray-400 sm:text-lg">
                <p>
                  Meu nome é Guilherme Borba. Validei e rodo atualmente 3 ofertas
                  low‑ticket nesse mês de maio completamente sozinho. Lucrei{" "}
                  <span className="text-white font-semibold">R$40.000,00</span> com
                  essas 3 operações sem dividir nada.
                </p>

                <p>
                  Não delego criativos, funil de vendas, copy e nem otimização
                  de campanhas. Automatizo tudo com um sistema que eu mesmo desenvolvi
                  após diversas tentativas e falhas.
                </p>

                <p>
                  Esse sistema gira em torno do{" "}
                  <span className="text-orange-brand font-semibold">Claude Code</span>,
                  onde criei um "Cérebro" com toda a trajetória, do início de uma
                  modelagem até a escala, de forma rápida, simples e automática.
                </p>

                <p className="text-white font-medium">
                  Agora eu vou te ensinar exatamente como escalar 40k/mês sem tocar
                  no teclado.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
