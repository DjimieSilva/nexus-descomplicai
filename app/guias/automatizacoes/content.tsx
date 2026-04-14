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
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-emerald-400">{label}</span>}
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

export default function AutomatizacoesContent() {
  return (
    <>
      {/* 1. Porquê Automatizar */}
      <motion.section id="porque-automatizar" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Porquê Automatizar com IA</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Automatização com IA não é sobre substituir pessoas. É sobre <strong className="text-white/90">eliminar trabalho repetitivo</strong> para que possas focar no trabalho que realmente importa. A diferença face à automatização tradicional é que a IA lida com tarefas que exigem &quot;julgamento&quot;.
        </p>
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          {[
            { emoji: '🔄', title: 'Repetitivo', desc: 'Copiar dados entre sistemas, categorizar emails, atualizar spreadsheets' },
            { emoji: '🤖', title: 'Semi-Inteligente', desc: 'Classificar leads, resumir reuniões, gerar respostas personalizadas' },
            { emoji: '⚙️', title: 'Multi-Passo', desc: 'Processos de onboarding, fluxos de aprovação, pipelines de conteúdo' },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-center">
              <span className="text-2xl">{item.emoji}</span>
              <h3 className="mb-1 mt-2 font-semibold text-sm">{item.title}</h3>
              <p className="text-xs leading-relaxed text-white/50">{item.desc}</p>
            </div>
          ))}
        </div>
        <TipBox>
          <strong>Regra dos 3:</strong> Se fazes a mesma tarefa mais de 3 vezes por semana e demoras mais de 3 minutos de cada vez, é candidata a automação. Em 3 semanas, o tempo investido na automação paga-se.
        </TipBox>
      </motion.section>

      {/* 2. Plataformas */}
      <motion.section id="plataformas" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Plataformas: Zapier, Make e n8n</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Existem três grandes plataformas de automação no-code que integram IA. Cada uma tem o seu ponto forte:
        </p>
        <div className="mb-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Critério</th>
                <th className="p-3 text-left font-semibold text-white/80">Zapier</th>
                <th className="p-3 text-left font-semibold text-white/80">Make</th>
                <th className="p-3 text-left font-semibold text-white/80">n8n</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                ['Facilidade', 'Muito fácil', 'Fácil', 'Intermédio'],
                ['Integrações', '7.000+', '1.500+', '800+ (extensível)'],
                ['IA nativa', 'Sim (ChatGPT built-in)', 'Sim (vários modelos)', 'Sim (qualquer API)'],
                ['Preço (start)', 'Gratuito (100 tasks)', 'Gratuito (1.000 ops)', 'Gratuito (self-hosted)'],
                ['Melhor para', 'Automações simples', 'Fluxos visuais complexos', 'Técnicos / self-hosted'],
                ['Open-source', 'Não', 'Não', 'Sim'],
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
        <TipBox>
          Se estás a começar, usa o <strong>Zapier</strong>. É o mais intuitivo. Quando precisares de fluxos mais complexos (condições, loops, branches), migra para o <strong>Make</strong>. Se és técnico e queres controlo total, vai direto para <strong>n8n</strong>.
        </TipBox>
      </motion.section>

      {/* 3. GPTs e Claude Projects */}
      <motion.section id="gpts-projects" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">GPTs e Claude Projects</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Os GPTs personalizados (OpenAI) e os Projects (Anthropic) são formas de criar &quot;agentes especializados&quot; sem programar. São mini-automações conversacionais para tarefas recorrentes.
        </p>
        <PromptBox label="Instrução — GPT de Atendimento ao Cliente" prompt={`Cria um GPT personalizado com estas instruções:

Nome: Assistente de Suporte TechVerde
Descrição: Responde a perguntas frequentes dos clientes

Instruções:
"És o assistente de suporte da TechVerde, uma empresa de
software de faturação. Segue estas regras:

1. Responde APENAS sobre os nossos produtos e serviços
2. Se a pergunta for sobre preços, direciona para vendas@techverde.pt
3. Para problemas técnicos, pede o nº de conta e descreve a solução
4. Se não souberes a resposta, diz honestamente e encaminha
5. Tom: profissional mas amigável, usa o nome do cliente
6. Nunca inventar funcionalidades que não existem

Base de conhecimento: [carregar FAQ e documentação do produto]"`} />
        <PromptBox label="Claude Project — Analista de Propostas" prompt={`Configuração de Claude Project:

Nome: Analista de Propostas
Instruções do projeto:
"Analisa propostas comerciais recebidas e produz um
relatório padronizado com:

1. Resumo executivo (5 linhas)
2. Pontos fortes (bullets)
3. Bandeiras vermelhas (riscos, cláusulas problemáticas)
4. Comparação com o nosso orçamento interno
5. Recomendação: Aceitar / Negociar / Rejeitar
6. Pontos de negociação sugeridos

Contexto: [carregar template de análise e orçamentos internos]
Tom: Analítico, direto, focado em decisão."`} />
      </motion.section>

      {/* 4. 5 Workflows Práticos */}
      <motion.section id="workflows" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">5 Workflows Práticos</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Aqui estão 5 automações concretas que podes implementar hoje. Cada uma poupa pelo menos 2 horas por semana.
        </p>
        <div className="space-y-4">
          {[
            { n: 1, title: 'Email → Resumo no Slack', desc: 'Quando recebes um email importante (filtro por remetente/assunto), a IA resume o conteúdo e envia para um canal do Slack com ação sugerida.', tools: 'Gmail + ChatGPT + Slack (Zapier)', tempo: '~3h/semana poupadas' },
            { n: 2, title: 'Leads → Qualificação Automática', desc: 'Novo lead no formulário → IA analisa os dados, classifica (hot/warm/cold) e cria um card no CRM com score e próximos passos sugeridos.', tools: 'Typeform + ChatGPT + HubSpot (Make)', tempo: '~4h/semana poupadas' },
            { n: 3, title: 'Reunião → Ata + Tarefas', desc: 'Gravação da reunião → transcrição automática → IA gera ata estruturada com decisões, ação items e responsáveis → envia para todos os participantes.', tools: 'Zoom/Meet + Whisper + Claude + Gmail (n8n)', tempo: '~2h/semana poupadas' },
            { n: 4, title: 'Conteúdo → Multi-Plataforma', desc: 'Publicas um blog post → IA gera versões para LinkedIn, Twitter, Instagram e newsletter → agenda publicação em cada plataforma.', tools: 'WordPress + ChatGPT + Buffer (Zapier)', tempo: '~5h/semana poupadas' },
            { n: 5, title: 'Faturas → Contabilidade', desc: 'Fatura recebida por email → IA extrai dados (valor, fornecedor, data, categoria) → cria entrada no Google Sheets → alerta se o valor ultrapassar o orçamento.', tools: 'Gmail + Claude + Google Sheets (Make)', tempo: '~2h/semana poupadas' },
          ].map((wf) => (
            <div key={wf.n} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-xs font-bold text-emerald-400">{wf.n}</span>
                <h3 className="font-semibold text-white/90">{wf.title}</h3>
              </div>
              <p className="mb-2 text-sm text-white/60">{wf.desc}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-emerald-400">{wf.tools}</span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-white/50">{wf.tempo}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. Construir */}
      <motion.section id="construir" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Como Construir a Tua Primeira Automação</h2>
        <p className="mb-4 leading-relaxed text-white/70">Segue estes 5 passos para qualquer automação:</p>
        <div className="space-y-3 mb-4">
          {[
            { step: 'Mapear', desc: 'Escreve o processo manual passo a passo. Cada passo = um nó na automação.' },
            { step: 'Escolher trigger', desc: 'O que inicia o processo? Email recebido? Formulário submetido? Hora do dia?' },
            { step: 'Definir o prompt', desc: 'Escreve e testa o prompt da IA isoladamente antes de o integrar no workflow.' },
            { step: 'Conectar', desc: 'Liga as peças na plataforma: trigger → IA → ação. Testa com dados reais.' },
            { step: 'Monitorizar', desc: 'Verifica os primeiros 10 resultados manualmente. Ajusta o prompt conforme necessário.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-xs font-bold text-emerald-400">{i + 1}</span>
              <div>
                <h3 className="font-semibold text-sm text-white/90">{item.step}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <TryThis>
          <strong>Começa simples:</strong> Escolhe o workflow 1 (Email → Resumo no Slack). Regista-te no Zapier (gratuito), conecta o Gmail e o Slack, e usa o ChatGPT step integrado. Demoras 20 minutos.
        </TryThis>
      </motion.section>

      {/* 6. Erros Comuns */}
      <motion.section id="erros" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Erros Comuns e Como Evitar</h2>
        <div className="space-y-3">
          {[
            { erro: 'Automatizar processos maus', fix: 'Primeiro otimiza o processo manual. Automatizar ineficiência = ineficiência mais rápida.' },
            { erro: 'Não testar o prompt isolado', fix: 'Testa o prompt da IA 20 vezes antes de o colocar num workflow. Verifica edge cases.' },
            { erro: 'Zero monitorização', fix: 'Configura alertas para falhas. Revê resultados semanalmente no primeiro mês.' },
            { erro: 'Dados sensíveis sem cuidado', fix: 'Nunca enviar passwords, dados pessoais ou informação confidencial para APIs de IA sem encriptação.' },
            { erro: 'Automação demasiado complexa', fix: 'Começa com 3-4 passos. Automações com 15+ passos são frágeis e difíceis de debuggar.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 rounded-lg border border-red-500/10 bg-red-500/5 p-3">
              <span className="mt-0.5 text-red-400 text-sm font-bold">✗</span>
              <div>
                <p className="text-sm font-medium text-white/80">{item.erro}</p>
                <p className="text-sm text-white/50">{item.fix}</p>
              </div>
            </div>
          ))}
        </div>
        <WarningBox>
          Automações com IA têm um &quot;custo invisível&quot;: cada chamada à API da OpenAI/Anthropic custa dinheiro. Um workflow que corre 100 vezes por dia pode facilmente custar 30-50 euros por mês. Monitoriza os custos desde o início.
        </WarningBox>
      </motion.section>

      {/* 7. Escalar */}
      <motion.section id="escalar" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Escalar as Tuas Automações</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Depois de teres 3-5 automações a funcionar, podes começar a pensar em escala:
        </p>
        <ul className="space-y-2 text-white/70">
          <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong className="text-white/90">Encadeia automações:</strong> O output de uma alimenta o input de outra</li>
          <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong className="text-white/90">Usa modelos mais baratos</strong> para tarefas simples (GPT-4o-mini em vez de GPT-4o)</li>
          <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong className="text-white/90">Cria fallbacks:</strong> Se a IA falhar, tem um plano B (notificação manual)</li>
          <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong className="text-white/90">Documenta tudo:</strong> Cada automação precisa de um README (o que faz, porquê, como funciona)</li>
          <li className="flex gap-2"><span className="text-emerald-400">•</span> <strong className="text-white/90">Revê mensalmente:</strong> Automações desatualizadas são piores que nenhuma automação</li>
        </ul>
      </motion.section>
    </>
  )
}
