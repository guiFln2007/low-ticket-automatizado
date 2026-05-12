"use client";

import { motion } from "framer-motion";

const modules = [
  {
    n: "01",
    title: "Introducao ao Low-Ticket Automatico",
    desc: "Entenda o modelo, configure suas ferramentas de IA e prepare tudo pra rodar no automatico.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <rect x="6" y="8" width="36" height="28" rx="4" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <polyline points="16,22 22,18 22,28" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <line x1="28" y1="18" x2="28" y2="28" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round"/>
        <line x1="32" y1="18" x2="32" y2="28" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="14" y1="40" x2="34" y2="40" stroke="#FF8C00" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "02",
    title: "Mineracao em 1 clique",
    desc: "A morte da biblioteca de anuncios. Minere diversas ofertas escaladas com 1 clique.",
    icon: (
      <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <path d="M3 13 Q16 3 24 6 Q32 3 45 13 Q32 9 24 11 Q16 9 3 13 Z" fill="#FF8C00"/>
        <rect x="22" y="10" width="4" height="32" rx="1.4" fill="#FF8C00"/>
        <rect x="20.5" y="40" width="7" height="4" rx="1.5" fill="#FF8C00"/>
      </svg>
    ),
  },
  {
    n: "03",
    title: "Modelagem de funil",
    desc: "Modele qualquer funil reutilizando imagens e videos do concorrente, melhorando os pontos fracos.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <rect x="4" y="4" width="22" height="22" rx="3" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <rect x="22" y="22" width="22" height="22" rx="3" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <path d="M26 10L32 16L26 22" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="16" y1="16" x2="30" y2="16" stroke="#FFB347" strokeWidth="2" strokeLinecap="round"/>
        <path d="M22 38L16 32L22 26" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="32" y1="32" x2="18" y2="32" stroke="#FFB347" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "04",
    title: "Criativos Automatizados",
    desc: "Crie um sistema de geracao e edicao de videos para gerar criativos que escalam.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <rect x="4" y="8" width="28" height="20" rx="3" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <polygon points="37,14 44,18 37,22" fill="#FF8C00"/>
        <line x1="10" y1="34" x2="26" y2="34" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="10" y1="38" x2="20" y2="38" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" opacity=".5"/>
        <circle cx="40" cy="34" r="6" stroke="#FF8C00" strokeWidth="2.5" fill="rgba(255,140,0,.08)"/>
        <path d="M38 34L40 32L42 34" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="40" y1="32" x2="40" y2="37" stroke="#FFB347" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "05",
    title: "Cadastre Produtos sem tocar no mouse",
    desc: "Cadastre seus produtos na gateway que voce usa, e implemente upsell e order bump sem tocar no mouse.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <rect x="6" y="6" width="36" height="36" rx="4" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <path d="M18 24L22 28L30 20" stroke="#FF8C00" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="14" y1="12" x2="34" y2="12" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" opacity=".4"/>
        <circle cx="38" cy="38" r="8" fill="#06080f" stroke="#FF8C00" strokeWidth="2.5"/>
        <line x1="38" y1="34" x2="38" y2="42" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="34" y1="38" x2="42" y2="38" stroke="#FFB347" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "06",
    title: "Otimizacao de campanhas",
    desc: "Automatize sua otimizacao de campanhas. Escale sem ter que acordar 7h da manha pra otimizar campanha.",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width:36,height:36}}>
        <circle cx="24" cy="24" r="18" stroke="#FF8C00" strokeWidth="3" fill="rgba(255,140,0,.08)"/>
        <polyline points="12,30 18,22 24,26 30,16 36,18" stroke="#FF8C00" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <polyline points="30,16 36,18" stroke="#FFB347" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="36" cy="18" r="3" fill="#FF8C00"/>
        <polyline points="34,12 38,10 40,14" stroke="#FFB347" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    ),
  },
];

export default function Modules() {
  return (
    <section id="modulos" className="relative py-24 px-6" style={{ zIndex: 1 }}>
      <div className="mx-auto max-w-[900px]">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-orange-brand" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-orange-brand">
              Processo
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-brand" />
          </div>

          <h2 className="text-[clamp(30px,4.5vw,54px)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            Do zero ao automatico
            <br />
            <span className="text-gradient">em 6 passos</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="step-card group"
            >
              <div className="mb-3.5 font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-orange-brand/50">
                Passo {mod.n}
              </div>

              <div className="mx-auto mb-2.5 h-2 w-2 rounded-full bg-orange-brand shadow-[0_0_10px_rgba(255,140,0,0.5)]" />

              <div className="step-icon-wrap mx-auto mb-7">
                {mod.icon}
              </div>

              <div className="mb-3.5 text-[17px] font-bold leading-[1.25] tracking-[-0.02em] min-h-[calc(2*1.25*17px)] flex items-center justify-center">
                {mod.title}
              </div>

              <div className="text-[13px] text-gray-500 leading-[1.75] font-light max-w-[260px] mx-auto">
                {mod.desc}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-14 text-center"
        >
          <a
            href="#preco"
            className="inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-r from-orange-brand to-orange-dark px-8 py-4 text-[15px] font-bold text-white transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_10px_40px_rgba(255,140,0,0.4)]"
          >
            Quero acesso a tudo isso
          </a>
        </motion.div>
      </div>

      <style>{`
        .step-card {
          background: #06080f;
          border: 1px solid rgba(255,140,0,.12);
          border-radius: 18px;
          padding: 38px 26px 32px;
          text-align: center;
          position: relative;
          z-index: 1;
          overflow: hidden;
          transition: transform .4s cubic-bezier(.16,1,.3,1), border-color .35s, box-shadow .35s, background .35s;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        .step-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(circle, rgba(255,255,255,.035) 1px, transparent 1px);
          background-size: 22px 22px;
          pointer-events: none;
          z-index: 0;
        }
        .step-card > * {
          position: relative;
          z-index: 1;
        }
        .step-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255,140,0,.32);
          background: #080b15;
          box-shadow: 0 28px 70px rgba(0,0,0,.7), 0 0 0 1px rgba(255,140,0,.18);
        }

        .step-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1px solid rgba(255,140,0,.3);
          background: rgba(255,140,0,.06);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: border-color .3s, box-shadow .3s, background .3s;
        }
        .step-card:hover .step-icon-wrap {
          border-color: rgba(255,140,0,.6);
          box-shadow: 0 0 28px rgba(255,140,0,.2);
          background: rgba(255,140,0,.1);
        }
        .step-icon-wrap::before {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 1.5px solid transparent;
          border-top-color: rgba(255,140,0,.6);
          border-right-color: rgba(255,140,0,.15);
          animation: arc-spin 4s linear infinite;
        }
        @keyframes arc-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
