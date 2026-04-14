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
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-blue-400">{label}</span>}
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

export default function GeminiGoogleContent() {
  return (
    <>
      {/* 1. O Que é o Gemini */}
      <motion.section id="o-que-e" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">O Que é o Gemini</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          O Gemini é a família de modelos de inteligência artificial da Google, lançada em dezembro de 2023 como sucessora do Bard.
          Foi construído de raiz para ser <strong className="text-white/90">multimodal</strong> — compreende texto, imagens, áudio, vídeo e código nativamente.
        </p>
        <p className="mb-4 leading-relaxed text-white/70">
          Existem várias versões: <strong className="text-white/90">Gemini Flash</strong> (rápido e leve), <strong className="text-white/90">Gemini Pro</strong> (equilibrado)
          e <strong className="text-white/90">Gemini Ultra</strong> (o mais capaz). O acesso gratuito usa o Flash, enquanto o plano
          Google One AI Premium desbloqueia o Pro e Ultra.
        </p>
        <TipBox>
          O grande diferencial do Gemini é a integração com o ecossistema Google: Gmail, Docs, Sheets, Drive, Maps, YouTube e Search. Se já usas estas ferramentas, o Gemini multiplica a tua produtividade.
        </TipBox>
      </motion.section>

      {/* 2. Gemini no Google Workspace */}
      <motion.section id="workspace" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Gemini no Google Workspace</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A maior vantagem do Gemini é estar integrado diretamente nas ferramentas que milhões de pessoas já usam. Eis como funciona em cada uma:
        </p>
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          {[
            { emoji: '📧', title: 'Gmail', desc: 'Escreve respostas, resume emails longos, sugere tons de voz e cria rascunhos a partir de tópicos.' },
            { emoji: '📄', title: 'Google Docs', desc: 'Gera textos, reformula parágrafos, cria sumários e ajuda com brainstorming diretamente no documento.' },
            { emoji: '📊', title: 'Google Sheets', desc: 'Cria fórmulas a partir de linguagem natural, gera tabelas, analisa dados e cria gráficos.' },
            { emoji: '📑', title: 'Google Slides', desc: 'Gera imagens, sugere layouts, cria apresentações a partir de um briefing e resume conteúdo.' },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xl">{item.emoji}</span>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-white/60">{item.desc}</p>
            </div>
          ))}
        </div>
        <PromptBox label="Exemplo — Gmail" prompt={`Responde a este email de forma profissional mas simpática.
Agradece a proposta, diz que vou analisar internamente
e que respondo com uma decisão até sexta-feira.
Mantém o tom cordial.`} />
        <PromptBox label="Exemplo — Google Sheets" prompt={`Cria uma fórmula que calcule a média de vendas
dos últimos 3 meses para cada vendedor, ignorando
meses com valor zero. Os dados estão em B2:D20.`} />
      </motion.section>

      {/* 3. Capacidades Multimodais */}
      <motion.section id="multimodal" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Capacidades Multimodais</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          O Gemini foi desenhado de raiz para processar múltiplos tipos de informação em simultâneo. Não é um modelo de texto com visão &quot;adicionada&quot; — é nativamente multimodal.
        </p>
        <div className="mb-6 space-y-3">
          {[
            { emoji: '🖼️', title: 'Imagens', desc: 'Analisa fotografias, gráficos, capturas de ecrã. Podes perguntar sobre o conteúdo, pedir descrições ou extrair texto.' },
            { emoji: '🎥', title: 'Vídeo', desc: 'Carrega vídeos do YouTube ou ficheiros e faz perguntas sobre o conteúdo, pede resumos ou transcrições.' },
            { emoji: '🎵', title: 'Áudio', desc: 'Transcreve áudio, analisa podcasts, identifica músicas e resume conversas gravadas.' },
            { emoji: '💻', title: 'Código', desc: 'Gera, explica, debugga e converte código em múltiplas linguagens com contexto visual.' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <span className="text-xl">{item.emoji}</span>
              <div>
                <h3 className="font-semibold text-white/90">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <TryThis>
          <strong>Experimenta:</strong> Abre o Gemini (gemini.google.com), carrega uma foto de um recibo de restaurante e pede: &quot;Analisa este recibo. Quanto gastei em cada categoria? Qual foi a gorjeta em percentagem?&quot;
        </TryThis>
      </motion.section>

      {/* 4. Como Usar na Prática */}
      <motion.section id="como-usar" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Como Usar na Prática</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          O Gemini está disponível em vários pontos de contacto. Escolhe o que faz mais sentido para ti:
        </p>
        <div className="mb-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Acesso</th>
                <th className="p-3 text-left font-semibold text-white/80">Modelo</th>
                <th className="p-3 text-left font-semibold text-white/80">Preço</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              <tr className="border-b border-white/5"><td className="p-3">gemini.google.com</td><td className="p-3">Flash / Pro</td><td className="p-3">Gratuito / AI Premium</td></tr>
              <tr className="border-b border-white/5"><td className="p-3">App Android/iOS</td><td className="p-3">Flash / Pro</td><td className="p-3">Gratuito / AI Premium</td></tr>
              <tr className="border-b border-white/5"><td className="p-3">Google Workspace</td><td className="p-3">Pro</td><td className="p-3">Incluído no AI Premium</td></tr>
              <tr><td className="p-3">API (AI Studio)</td><td className="p-3">Flash / Pro / Ultra</td><td className="p-3">Gratuito (limites) / Pay-as-you-go</td></tr>
            </tbody>
          </table>
        </div>
        <PromptBox label="Exemplo — Pesquisa com contexto" prompt={`@Gmail pesquisa emails do João sobre o projeto Aurora
dos últimos 30 dias e faz um resumo dos pontos principais
e ações pendentes.`} />
        <WarningBox>
          O operador <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">@</code> para referenciar apps do Google só funciona no plano AI Premium e dentro da interface do Gemini. Na versão gratuita, não tens acesso a integrações com Workspace.
        </WarningBox>
      </motion.section>

      {/* 5. Comparação */}
      <motion.section id="comparacao" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Gemini vs ChatGPT vs Claude</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Cada modelo tem forças diferentes. Aqui está uma comparação honesta:
        </p>
        <div className="mb-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Critério</th>
                <th className="p-3 text-left font-semibold text-white/80">Gemini</th>
                <th className="p-3 text-left font-semibold text-white/80">ChatGPT</th>
                <th className="p-3 text-left font-semibold text-white/80">Claude</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                ['Integração ecossistema', 'Google (nativo)', 'Microsoft/Plugins', 'Limitado'],
                ['Multimodal', 'Excelente', 'Muito bom', 'Bom (sem áudio/vídeo)'],
                ['Escrita criativa', 'Bom', 'Muito bom', 'Excelente'],
                ['Raciocínio lógico', 'Muito bom', 'Excelente', 'Excelente'],
                ['Janela de contexto', 'Até 2M tokens', '128K tokens', '200K tokens'],
                ['Plano gratuito', 'Generoso', 'Limitado', 'Moderado'],
                ['Informação atual', 'Sim (Search)', 'Sim (Browse)', 'Não (corte de treino)'],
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
          <strong>Regra prática:</strong> Usa o Gemini quando precisas de integração com Google ou análise multimodal pesada. Usa o ChatGPT para tarefas generalistas e plugins. Usa o Claude para escrita longa, análise de documentos e raciocínio cuidadoso.
        </TipBox>
      </motion.section>

      {/* 6. Dicas */}
      <motion.section id="dicas" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Dicas e Melhores Práticas</h2>
        <div className="space-y-3">
          {[
            'Usa extensões do Google (@Gmail, @Drive, @Docs) para dar contexto real ao Gemini sobre os teus dados.',
            'Combina imagem + texto nos prompts. Ex: foto de um gráfico + \'explica a tendência principal\'.',
            'Para pesquisa, o Gemini tem vantagem porque acede à Google Search em tempo real.',
            'Cria Gems (agentes personalizados) para tarefas que repetes frequentemente.',
            'Nas Sheets, descreve o resultado que queres em vez de tentar explicar a fórmula.',
            'Usa o Google AI Studio para testar prompts antes de os integrar em aplicações.',
          ].map((tip, i) => (
            <div key={i} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-xs font-bold text-blue-400">{i + 1}</span>
              <p className="text-sm leading-relaxed text-white/70">{tip}</p>
            </div>
          ))}
        </div>
        <PromptBox label="Exemplo — Gem personalizado" prompt={`Cria um Gem chamado "Analista de Dados" com esta instrução:

"És um analista de dados sénior. Quando receberes dados
(tabelas, gráficos ou CSVs), faz uma análise completa:
tendências, outliers, correlações e recomendações acionáveis.
Usa linguagem clara e inclui sempre um resumo executivo."`} />
      </motion.section>
    </>
  )
}
