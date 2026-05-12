"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Garantia() {
  return (
    <section className="relative py-24 px-6">
      <div className="deco-line absolute top-0 left-0 w-full" />

      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card-dark flex flex-col items-center gap-8 rounded-2xl p-10 text-center sm:flex-row sm:text-left"
        >
          <Image
            src="/garantia-7dias.png"
            alt="Garantia incondicional de 7 dias"
            width={160}
            height={160}
            className="shrink-0"
          />

          <div>
            <h2 className="mb-4 text-2xl font-bold sm:text-3xl">
              Garantia incondicional de <span className="text-gradient">7 dias</span>
            </h2>
            <p className="text-base leading-relaxed text-gray-400">
              Se por qualquer motivo voce sentir que o curso nao é pra voce,
              basta pedir o reembolso em ate 7 dias e devolvemos 100% do seu
              dinheiro. Sem perguntas, sem burocracia.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
