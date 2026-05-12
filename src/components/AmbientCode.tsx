"use client";

import { useEffect, useState } from "react";

const codeSnippets = [
  "claude > criando campanha meta ads...",
  "const roi = await optimizeCampaign()",
  "npm run deploy --funil-vendas",
  "claude > gerando 12 criativos...",
  "await scrapeAdLibrary(competitor)",
  "claude > otimizando orcamento...",
  "if (cpa < target) scale(200%)",
  "claude > montando landing page...",
  "const leads = await captureForm()",
  "claude > analisando metricas...",
  "await generateCopy({ angle: 'dor' })",
  "claude > publicando produto...",
  "webhook.on('sale', notifySlack)",
  "claude > 47 vendas hoje. escalando.",
  "await createCheckout({ bump: true })",
  "claude > testando 8 headlines...",
  "n8n.trigger('novo_lead', pipeline)",
  "claude > funil convertendo 4.2%",
  "for (const ad of campaigns) optimize(ad)",
  "claude > gerando copy variacao B...",
  "await deployFunnel({ upsell: true })",
  "claude > CTR 3.1% acima da media",
  "const profit = revenue - adSpend",
  "claude > pausando ads com CPA > 12",
  "await scaleAdset(adset, budget * 1.5)",
  "claude > criando lookalike 1%...",
  "export async function autoScale()",
  "claude > 200+ vendas essa semana",
  "if (roas > 3) await duplicateAdset()",
  "claude > pixel disparando corretamente",
  "await generateLanding({ niche: 'taro' })",
  "claude > split test A/B iniciado",
  "const winner = await abTest(variants)",
  "claude > removendo publicos frios...",
  "schedule.cron('0 8 * * *', optimize)",
  "claude > relatorio diario gerado ✓",
];

interface CodeLine {
  id: number;
  text: string;
  left: number;
  duration: number;
  delay: number;
  opacity: number;
}

export default function AmbientCode() {
  const [lines, setLines] = useState<CodeLine[]>([]);

  useEffect(() => {
    const generated: CodeLine[] = Array.from({ length: 28 }, (_, i) => ({
      id: i,
      text: codeSnippets[i % codeSnippets.length],
      left: 2 + Math.random() * 90,
      duration: 20 + Math.random() * 30,
      delay: Math.random() * 25,
      opacity: 0.04 + Math.random() * 0.06,
    }));
    setLines(generated);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Static faint grid of code in the background */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 39px,
            rgba(255, 140, 0, 0.15) 39px,
            rgba(255, 140, 0, 0.15) 40px
          )`,
        }}
      />

      {/* Floating code lines */}
      {lines.map((line) => (
        <div
          key={line.id}
          className="code-rain-line"
          style={{
            left: `${line.left}%`,
            animationDuration: `${line.duration}s`,
            animationDelay: `${line.delay}s`,
            opacity: line.opacity,
          }}
        >
          {line.text}
        </div>
      ))}
    </div>
  );
}
