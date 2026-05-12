"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const discordLogo = (
  <svg viewBox="0 0 127.14 96.36" fill="#5865F2" style={{ width: 44, height: 44 }}>
    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
  </svg>
);

const bonuses = [
  {
    logo: discordLogo,
    title: "Grupo exclusivo no Discord",
    desc: "Acesso ao grupo onde eu respondo duvidas pessoalmente e a galera troca experiencia em tempo real.",
    glow: "rgba(88,101,242,.25)",
    border: "rgba(88,101,242,.3)",
  },
  {
    logo: (
      <Image
        src="/mentor.png"
        alt="Guilherme Borba"
        width={160}
        height={160}
        className="object-cover"
        style={{ width: "100%", height: "100%", borderRadius: 0 }}
      />
    ),
    title: "Calls semanais com o mentor",
    desc: "Toda semana uma call ao vivo comigo pra tirar duvidas, analisar campanhas e acelerar seus resultados.",
    glow: "rgba(255,140,0,.25)",
    border: "rgba(255,140,0,.3)",
  },
  {
    logo: (
      <Image
        src="/logo-ratoads.png"
        alt="RatoAds"
        width={160}
        height={160}
        className="rounded-xl object-contain"
        style={{ width: "70%", height: "70%" }}
      />
    ),
    title: "Minerador Automatico",
    desc: "Acesso a ferramenta que minera ofertas validadas, analisa concorrentes e rastreia tudo automaticamente.",
    glow: "rgba(255,140,0,.25)",
    border: "rgba(255,140,0,.3)",
  },
  {
    logo: (
      <Image
        src="/logo-unlovable.png"
        alt="Unlovable"
        width={160}
        height={160}
        className="rounded-xl object-contain"
        style={{ width: "70%", height: "70%" }}
      />
    ),
    title: "Lovable Ilimitado",
    desc: "Use a Lovable sem limite de creditos pra criar seus funis, landing pages e sistemas sem precisar programar.",
    glow: "rgba(168,85,247,.25)",
    border: "rgba(168,85,247,.3)",
  },
];

export default function Bonus() {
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
              Bonus
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-brand" />
          </div>
          <h2 className="text-[clamp(30px,4.5vw,54px)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            Bonus <span className="text-gradient">exclusivos</span>
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2">
          {bonuses.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl p-8 transition-all duration-300"
              style={{
                background: "#06080f",
                border: `1px solid ${b.border}`,
              }}
            >
              {/* Glow on hover */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${b.glow}, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div
                  className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,.04)",
                    border: `1px solid ${b.border}`,
                    boxShadow: `0 0 20px ${b.glow}`,
                  }}
                >
                  {b.logo}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-white">{b.title}</h3>
                <p className="text-sm leading-relaxed text-gray-400">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
