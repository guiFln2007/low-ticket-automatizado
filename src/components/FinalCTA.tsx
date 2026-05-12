"use client";

import { motion } from "framer-motion";

export default function FinalCTA() {
  return (
    <section className="relative py-28 px-6">
      <div className="deco-line absolute top-0 left-0 w-full" />

      {/* Glow */}
      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-brand/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold leading-snug sm:text-4xl md:text-5xl">
            Voce chegou ate aqui.
            <br />
            <span className="text-gradient">Agora tem duas escolhas.</span>
          </h2>

          <div className="mx-auto mt-10 max-w-xl space-y-6 text-base leading-relaxed text-gray-400 sm:text-lg">
            <p>
              <span className="text-white font-semibold">A primeira:</span> fechar essa pagina,
              continuar fazendo tudo na mao, criando campanha por campanha,
              criativo por criativo, funil por funil. Gastando horas no que a IA
              faz em minutos.
            </p>

            <p>
              <span className="text-white font-semibold">A segunda:</span> entrar agora,
              aprender como automatizar tudo, e comecar a rodar sua operacao
              no automatico — como eu faco com 25+ produtos.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12"
          >
            <a
              href="#preco"
              className="inline-block rounded-xl bg-orange-brand px-10 py-4 text-base font-bold text-black transition-all duration-300 hover:bg-orange-light hover:scale-105 hover:shadow-xl hover:shadow-orange-brand/20 sm:text-lg"
            >
              Escolher a segunda opcao
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
