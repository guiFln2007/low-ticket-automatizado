"use client";

import { motion } from "framer-motion";

const anchors = [
  { label: "6 modulos completos do zero a escala", value: "R$497" },
  { label: "Minerador Automatico de ofertas", value: "R$57/mes" },
  { label: "Lovable Ilimitado", value: "R$57/mes" },
  { label: "Calls semanais com mentor", value: "R$297/mes" },
  { label: "Grupo exclusivo no Discord", value: "R$47/mes" },
  { label: "Templates de campanhas prontos", value: "R$97" },
  { label: "Prompts de IA que eu uso no dia a dia", value: "R$47" },
];

const features = [
  "Acesso vitalicio a todos os modulos",
  "6 modulos completos do zero a escala",
  "Minerador Automatico de ofertas",
  "Lovable Ilimitado",
  "Calls semanais com mentor",
  "Grupo exclusivo no Discord",
  "Templates de campanhas prontos",
  "Prompts de IA que eu uso no dia a dia",
  "Atualizacoes gratuitas pra sempre",
  "Garantia incondicional de 7 dias",
];

export default function Pricing() {
  return (
    <section id="preco" className="relative py-24 px-6" style={{ zIndex: 1 }}>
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
              Investimento
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-orange-brand" />
          </div>
          <h2 className="text-[clamp(30px,4.5vw,54px)] font-extrabold leading-[1.08] tracking-[-0.04em]">
            GARANTA SEU <span className="text-gradient">ACESSO</span>
          </h2>
        </motion.div>

        {/* Ancoragem de preco */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[480px] mb-8"
        >
          <div className="anchor-card">
            <div className="anchor-top-line" />
            <div className="anchor-header">
              <span className="anchor-header-icon">&#9830;</span>
              Veja o que voce esta levando
            </div>
            {anchors.map((a, i) => (
              <motion.div
                className="anchor-row"
                key={a.label}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <div className="anchor-label">
                  <span className="anchor-check">&#10003;</span>
                  {a.label}
                </div>
                <span className="anchor-value">{a.value}</span>
              </motion.div>
            ))}
            <div className="anchor-divider" />
            <div className="anchor-total">
              <span>Valor total se comprar separado</span>
              <span className="anchor-total-value">R$1.099+</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto max-w-[480px] mb-8 text-center py-6"
        >
          <p className="text-lg text-gray-400">
            Mas voce <span className="not-pay">NAO</span> vai pagar tudo isso.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto max-w-[480px]"
        >
          <div className="price-card">
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22, flexWrap: "wrap", gap: 12 }}>
              <div>
                <div className="pack-title">ACESSO COMPLETO</div>
                <div className="price-row">
                  <span className="price-old">R$197</span>
                  <div className="price-amount">
                    R$57<span className="price-cents">,00</span>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: "#444", marginTop: 5, fontWeight: 400 }}>
                  pagamento unico <span style={{ color: "#10B981", fontWeight: 600 }}>(acesso vitalicio)</span>
                </div>
              </div>
              <span className="plan-badge">&#9733; Turma 01</span>
            </div>

            {/* Features */}
            {features.map((f) => (
              <div className="pf" key={f}>
                <span className="pf-icon">&#10022;</span>
                <span>{f}</span>
              </div>
            ))}

            {/* CTA */}
            <a href="#" className="price-cta">
              Garantir minha vaga &#8594;
            </a>
            <p style={{ textAlign: "center", fontSize: 11.5, color: "#2a2a2a", marginTop: 12 }}>
              Acesso imediato · Garantia de 7 dias
            </p>
          </div>
        </motion.div>
      </div>

      <style>{`
        /* Anchor card */
        .anchor-card {
          background: linear-gradient(170deg, rgba(255,140,0,.04) 0%, #06080f 40%, #06080f 100%);
          border: 1px solid rgba(255,140,0,.15);
          border-radius: 20px;
          padding: 40px 40px 32px;
          position: relative;
          overflow: hidden;
        }
        .anchor-top-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent 10%, rgba(255,140,0,.5) 50%, transparent 90%);
        }
        .anchor-card::before {
          content: '';
          position: absolute;
          top: -100px;
          left: -100px;
          width: 250px;
          height: 250px;
          background: radial-gradient(circle, rgba(255,140,0,.08) 0%, transparent 70%);
          pointer-events: none;
        }
        .anchor-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .06em;
          color: rgba(255,255,255,.7);
          margin-bottom: 24px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255,255,255,.06);
          position: relative;
        }
        .anchor-header-icon {
          color: #FF8C00;
          font-size: 10px;
        }
        .anchor-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 13px 0;
          border-bottom: 1px solid rgba(255,255,255,.04);
          position: relative;
        }
        .anchor-row:last-of-type {
          border-bottom: none;
        }
        .anchor-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 14.5px;
          color: rgba(255,255,255,.75);
          font-weight: 400;
        }
        .anchor-check {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 6px;
          background: rgba(255,140,0,.12);
          color: #FF8C00;
          font-size: 11px;
          flex-shrink: 0;
        }
        .anchor-value {
          font-size: 14px;
          font-weight: 600;
          color: rgba(255,255,255,.3);
          text-decoration: line-through;
          text-decoration-color: rgba(239,68,68,.5);
          text-decoration-thickness: 1.5px;
          flex-shrink: 0;
          margin-left: 12px;
        }
        .anchor-divider {
          height: 1px;
          margin: 8px 0;
          background: linear-gradient(90deg, transparent, rgba(255,140,0,.2), transparent);
        }
        .anchor-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 14px 0 0;
          font-size: 14px;
          font-weight: 500;
          color: rgba(255,255,255,.45);
          position: relative;
        }
        .anchor-total-value {
          font-size: 22px;
          font-weight: 800;
          color: rgba(255,255,255,.3);
          text-decoration: line-through;
          text-decoration-color: rgba(239,68,68,.6);
          text-decoration-thickness: 2px;
        }
        .not-pay {
          font-weight: 800;
          color: #ef4444;
          text-transform: uppercase;
        }

        /* Price card */
        .price-card {
          background: linear-gradient(180deg, rgba(255,140,0,.06), rgba(255,255,255,.02));
          border: 2px solid #FFB347;
          border-radius: 20px;
          padding: 56px 48px;
          position: relative;
          overflow: hidden;
          backdrop-filter: blur(14px);
          display: flex;
          flex-direction: column;
          min-height: 680px;
          transition: transform .4s cubic-bezier(.16,1,.3,1), box-shadow .4s ease, border-color .4s ease;
          box-shadow:
            0 0 0 1px rgba(255,228,181,.6),
            0 0 18px rgba(255,140,0,.7),
            0 0 48px rgba(255,140,0,.45),
            0 0 90px rgba(255,140,0,.25),
            inset 0 0 24px rgba(255,140,0,.08),
            0 24px 80px rgba(0,0,0,.5);
        }
        .price-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, #FF8C00, transparent);
        }
        .price-card::after {
          content: '';
          position: absolute;
          top: -80px;
          right: -80px;
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(255,140,0,.14) 0%, transparent 70%);
          pointer-events: none;
        }
        .price-card:hover {
          transform: translateY(-4px);
          box-shadow:
            0 0 0 1px rgba(255,228,181,.8),
            0 0 24px rgba(255,140,0,.85),
            0 0 64px rgba(255,140,0,.6),
            0 0 110px rgba(255,140,0,.35),
            inset 0 0 28px rgba(255,140,0,.12),
            0 28px 90px rgba(0,0,0,.6);
        }

        .pack-title {
          font-size: 20px;
          font-weight: 800;
          letter-spacing: .04em;
          text-transform: uppercase;
          margin-bottom: 8px;
          line-height: 1;
          background: linear-gradient(110deg, #FF8C00 10%, #FFE4B5 25%, #FFB347 40%, #FF8C00 60%, #FFE4B5 75%, #FF8C00 90%);
          background-size: 300% 100%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          color: transparent;
          animation: shine-slide 3.5s linear infinite;
          filter: drop-shadow(0 0 12px rgba(255,180,80,.4));
        }
        @keyframes shine-slide {
          0% { background-position: 200% 0; }
          100% { background-position: -100% 0; }
        }

        .price-row {
          display: flex;
          align-items: baseline;
          gap: 14px;
        }
        .price-old {
          font-size: 24px;
          font-weight: 600;
          color: rgba(255,255,255,.3);
          text-decoration: line-through;
          text-decoration-color: rgba(255,80,80,.6);
        }
        .price-amount {
          font-size: 72px;
          font-weight: 800;
          letter-spacing: -.05em;
          line-height: 1;
          background: linear-gradient(135deg, #fff, #aaa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .price-cents {
          font-size: 32px;
          font-weight: 700;
          letter-spacing: 0;
        }

        .plan-badge {
          font-size: 10px;
          font-weight: 800;
          padding: 5px 12px;
          border-radius: 6px;
          letter-spacing: .08em;
          text-transform: uppercase;
          white-space: nowrap;
          flex-shrink: 0;
          background: linear-gradient(135deg, #FF8C00, #FF6B00);
          color: #fff;
          border: none;
          box-shadow: 0 4px 14px rgba(255,107,0,.35);
        }

        .pf {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255,255,255,.04);
          font-size: 15.5px;
          font-weight: 400;
        }
        .pf:last-of-type {
          border-bottom: none;
          flex: 0;
        }
        .pf-icon {
          color: #FF8C00;
          font-size: 12px;
          flex-shrink: 0;
        }

        .price-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          margin-top: 28px;
          padding: 20px 32px;
          font-size: 16.5px;
          font-weight: 700;
          font-family: 'Sora', sans-serif;
          background: linear-gradient(135deg, #FF8C00, #FF6B00);
          color: #fff;
          border-radius: 10px;
          border: none;
          text-decoration: none;
          position: relative;
          overflow: hidden;
          transition: all .25s cubic-bezier(.16,1,.3,1);
          cursor: pointer;
          animation: glow-pulse 3s ease-in-out infinite;
        }
        .price-cta::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,.1) 50%, transparent 60%);
          transform: translateX(-100%);
          transition: transform .55s ease;
        }
        .price-cta:hover::after {
          transform: translateX(100%);
        }
        .price-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 56px rgba(255,140,0,.45);
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(255,140,0,0); }
          50% { box-shadow: 0 0 40px 10px rgba(255,140,0,.22); }
        }

        @media (max-width: 560px) {
          .anchor-card {
            padding: 24px 20px 20px;
          }
          .anchor-header { font-size: 12px; margin-bottom: 16px; padding-bottom: 12px; }
          .anchor-label { font-size: 12.5px; }
          .anchor-value { font-size: 12px; }
          .anchor-total-value { font-size: 18px; }
          .anchor-row { padding: 10px 0; }
          .anchor-check { width: 16px; height: 16px; font-size: 9px; border-radius: 4px; }
          .price-card {
            padding: 24px 20px;
            border-radius: 16px;
            min-height: auto;
          }
          .price-amount { font-size: 42px; }
          .price-cents { font-size: 20px; }
          .price-old { font-size: 18px; }
          .pack-title { font-size: 15px; }
          .plan-badge { font-size: 9px; padding: 4px 8px; }
          .pf { font-size: 12.5px; padding: 9px 0; gap: 8px; }
        }
      `}</style>
    </section>
  );
}
