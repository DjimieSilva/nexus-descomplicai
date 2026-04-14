'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
}

function PromptBox({ prompt, label }: { prompt: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt) } catch { /* noop */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="relative my-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-orange-400">{label}</span>}
      <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-white/75">{prompt}</pre>
      <button onClick={copy} className="absolute right-3 top-3 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white/50 transition hover:bg-white/10 hover:text-white/80">
        {copied ? 'Copiado!' : 'Copiar'}
      </button>
    </div>
  )
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
      <span className="mt-0.5 text-lg">💡</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
      <span className="mt-0.5 text-lg">⚠️</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

function TryThis({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
      <span className="mt-0.5 text-lg">🧪</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

export default function IAParaMarketingContent() {
  return (
    <>
      {/* 1. Copy */}
      <motion.section id="copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Copy Persuasivo com IA</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A IA não substitui um bom copywriter, mas é um <strong className="text-white/90">acelerador brutal</strong>. O segredo está em dar contexto suficiente: público-alvo, tom de voz, objetivo e formato.
        </p>
        <PromptBox label="Prompt — Landing page copy" prompt={`Escreve o copy para a hero section de uma landing page.

Produto: Software de faturação para freelancers portugueses
Público: Freelancers e consultores independentes, 25-45 anos
Tom: Profissional mas descontraído, sem jargão corporativo
Objetivo: Levar o utilizador a iniciar o trial gratuito

Preciso de:
1. Headline (máx 8 palavras, com benefício claro)
2. Subheadline (1-2 frases que expandam a promessa)
3. CTA principal (texto do botão)
4. CTA secundário (link alternativo)
5. 3 bullet points com benefícios-chave

Dá 3 variações para A/B testing.`} />
        <TipBox>
          Pede sempre múltiplas variações. A IA é excelente a gerar opções. Tu és melhor a escolher a que funciona. Este é o workflow ideal: IA gera, humano seleciona e refina.
        </TipBox>
      </motion.section>

      {/* 2. Social Media */}
      <motion.section id="social-media" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Redes Sociais</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Criar conteúdo consistente para redes sociais é exaustivo. A IA pode gerar ideias, adaptar formatos e manter a voz da marca em múltiplas plataformas.
        </p>
        <PromptBox label="Prompt — Série de posts LinkedIn" prompt={`Cria uma série de 5 posts para LinkedIn sobre
"tendências de IA para PMEs em 2026".

Para cada post:
- Hook forte na primeira linha (parar o scroll)
- 3-4 parágrafos curtos (máx 3 linhas cada)
- Um insight prático e acionável
- CTA suave no final
- 3-5 hashtags relevantes

Tom: Especialista mas acessível. Sem buzzwords vazios.
Inclui dados ou estatísticas quando possível.
Formato: texto puro (sem emojis excessivos, máx 2 por post).`} />
        <PromptBox label="Prompt — Adaptar conteúdo cross-platform" prompt={`Adapta este post de blog para 4 formatos diferentes:

[Cola o post aqui]

1. LinkedIn (post profissional, 150-200 palavras)
2. Instagram (caption engaging, com CTA para link na bio)
3. Twitter/X (thread de 5 tweets, cada um com valor standalone)
4. Newsletter (resumo de 3 parágrafos com tom pessoal)

Mantém a mensagem central mas adapta o tom a cada plataforma.`} />
        <WarningBox>
          Nunca publiques copy da IA sem revisão. Verifica factos, adapta referências culturais ao público português e garante que a voz da marca está consistente. A IA é o rascunho, não o produto final.
        </WarningBox>
      </motion.section>

      {/* 3. Email Marketing */}
      <motion.section id="email-marketing" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Email Marketing</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Emails são uma das áreas onde a IA tem mais impacto direto. Desde subject lines a sequências automatizadas, cada elemento pode ser otimizado.
        </p>
        <PromptBox label="Prompt — Sequência de onboarding" prompt={`Cria uma sequência de 5 emails de onboarding para novos
utilizadores de uma app de gestão de tarefas.

Contexto:
- O utilizador acabou de se registar (trial de 14 dias)
- Objetivo: ativar o utilizador e converter em pago
- Tom: Simpático, útil, sem pressão

Para cada email define:
- Dia de envio (ex: Dia 0, Dia 2...)
- Subject line (2 opções para A/B test)
- Preview text
- Corpo (3-5 parágrafos curtos)
- CTA principal
- P.S. (opcional, se fizer sentido)

Email 1: Boas-vindas + quick win
Email 2: Feature principal + caso de uso
Email 3: Social proof + dica avançada
Email 4: Última semana de trial
Email 5: Dia final + oferta especial`} />
        <TipBox>
          Para subject lines, pede sempre 10+ variações e testa as melhores. Uma boa subject line pode duplicar a taxa de abertura. Pede variações com curiosidade, urgência, personalização e benefício direto.
        </TipBox>
      </motion.section>

      {/* 4. SEO */}
      <motion.section id="seo" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">SEO e Conteúdo</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A IA é poderosa para pesquisa de keywords, criação de outlines otimizados e geração de conteúdo SEO. Mas atenção: o Google valoriza conteúdo útil e original, não texto gerado em massa.
        </p>
        <PromptBox label="Prompt — Outline de artigo SEO" prompt={`Cria um outline detalhado para um artigo de blog otimizado para SEO.

Keyword principal: "como automatizar faturação"
Keywords secundárias: "software faturação automática",
"automatizar recibos", "faturação digital Portugal"

O outline deve incluir:
1. Meta title (máx 60 caracteres)
2. Meta description (máx 155 caracteres)
3. H1 (headline do artigo)
4. Introdução (o que cobrir, 100 palavras)
5. H2s e H3s com indicação do que abordar em cada secção
6. Pontos de inserção de CTA
7. FAQ section (5 perguntas que as pessoas pesquisam)
8. Internal linking suggestions

Formato: artigo de 1500-2000 palavras
Público: pequenos empresários portugueses`} />
        <WarningBox>
          Nunca uses IA para gerar centenas de artigos sem supervisão humana. O Google penaliza conteúdo de baixa qualidade e repetitivo. Usa a IA para acelerar a pesquisa e o rascunho, mas adiciona sempre experiência real e dados originais.
        </WarningBox>
      </motion.section>

      {/* 5. Analytics */}
      <motion.section id="analytics" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Análise de Dados</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Uma das utilizações mais subestimadas da IA em marketing é a análise de dados. Podes colar relatórios, CSVs ou tabelas e pedir análises que demorariam horas.
        </p>
        <PromptBox label="Prompt — Análise de campanha" prompt={`Analisa os dados desta campanha de Facebook Ads e dá recomendações:

Campanha A (Imagem estática):
- Spend: 500€ | Impressões: 45.000 | Cliques: 890
- CTR: 1.98% | CPC: 0.56€ | Conversões: 23 | CPA: 21.74€

Campanha B (Vídeo 15s):
- Spend: 500€ | Impressões: 62.000 | Cliques: 1.240
- CTR: 2.00% | CPC: 0.40€ | Conversões: 18 | CPA: 27.78€

Quero:
1. Qual campanha teve melhor desempenho e porquê
2. O que explica a diferença entre cliques e conversões
3. 3 recomendações concretas para a próxima iteração
4. Budget split sugerido para os próximos 1.000€`} />
        <TryThis>
          <strong>Experimenta:</strong> Exporta os dados do Google Analytics do teu site em CSV, cola na IA e pede: &quot;Identifica os 3 padrões mais importantes nestes dados e sugere ações concretas para cada um.&quot;
        </TryThis>
      </motion.section>

      {/* 6. Calendário */}
      <motion.section id="calendario" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Calendário de Conteúdo</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Planear conteúdo para um mês inteiro é uma das tarefas que mais beneficia da IA. Em 15 minutos consegues o que normalmente demoraria uma tarde.
        </p>
        <PromptBox label="Prompt — Calendário mensal" prompt={`Cria um calendário de conteúdo para abril 2026.

Marca: Loja online de produtos sustentáveis
Plataformas: Instagram (4x/semana) + LinkedIn (2x/semana)
Pilares de conteúdo: Educação, Produto, Behind-the-scenes, Social Proof

Para cada post define:
- Data e plataforma
- Pilar de conteúdo
- Tema/Tópico
- Formato (carrossel, reel, story, texto, imagem)
- Hook (primeira linha)
- CTA

Inclui:
- Datas relevantes (Dia da Terra 22/4, Dia do Livro 23/4)
- Mix equilibrado de formatos
- Progressão temática (não repetir temas seguidos)

Formato: tabela organizada por semana.`} />
      </motion.section>

      {/* 7. Ferramentas */}
      <motion.section id="ferramentas" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Ferramentas Recomendadas</h2>
        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Tarefa</th>
                <th className="p-3 text-left font-semibold text-white/80">Ferramenta</th>
                <th className="p-3 text-left font-semibold text-white/80">Preço</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                ['Copy & Conteúdo', 'ChatGPT / Claude', 'Gratuito - 20€/mês'],
                ['Imagens', 'Midjourney / DALL-E', '10-30€/mês'],
                ['Vídeo curto', 'Runway / Kling', '12-35€/mês'],
                ['SEO', 'Surfer SEO + IA', '49€/mês'],
                ['Email', 'Beehiiv / Mailchimp AI', 'Gratuito - 30€/mês'],
                ['Social Media', 'Buffer AI / Taplio', '6-50€/mês'],
                ['Analytics', 'ChatGPT Advanced Data Analysis', '20€/mês'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5">
                  {row.map((cell, j) => (
                    <td key={j} className={`p-3 ${j === 0 ? 'font-medium text-white/80' : ''}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>
    </>
  )
}
