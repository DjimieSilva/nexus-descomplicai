'use client'

import { useState } from 'react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

const MODELS = [
  {
    id: 'gpt4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    color: '#10A37F',
    icon: '🟢',
    badge: 'OpenAI',
    latency: '1.2s',
    response: `Claro! Aqui está uma análise detalhada do que foi solicitado.\n\nEste modelo é otimizado para raciocínio multimodal e segue as instruções com alta precisão. A resposta é estruturada para ser clara, útil e concisa.\n\n**Pontos principais:**\n- Capacidade de análise de contexto longo\n- Suporte a múltiplos idiomas incluindo Português\n- Raciocínio step-by-step activado por padrão\n\nNecessitas de mais detalhes sobre algum ponto específico?`,
  },
  {
    id: 'claude35',
    name: 'Claude 3.5',
    provider: 'Anthropic',
    color: '#D97706',
    icon: '🟠',
    badge: 'Anthropic',
    latency: '0.9s',
    response: `Excelente questão! Deixa-me explorar isso contigo.\n\nA minha abordagem é analisar o problema a partir de múltiplos ângulos antes de apresentar uma conclusão. Isso permite respostas mais nuançadas e contextualmente relevantes.\n\n**Análise:**\n- Perspectiva 1: Considerar o contexto cultural e linguístico\n- Perspectiva 2: Avaliar trade-offs e implicações práticas\n- Perspectiva 3: Sugerir abordagens alternativas quando relevante\n\nEspero que esta resposta seja útil para o teu caso de uso específico.`,
  },
  {
    id: 'gemini15',
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    color: '#4285F4',
    icon: '🔵',
    badge: 'Google',
    latency: '1.5s',
    response: `Olá! Processando a tua solicitação com a janela de contexto expandida do Gemini 1.5 Pro.\n\nEste modelo destaca-se em tarefas que requerem análise de documentos longos, código complexo e raciocínio multimodal integrado.\n\n**Capacidades relevantes:**\n- Contexto de até 1M tokens\n- Integração com Google Search em tempo real\n- Análise de vídeo, áudio e imagens nativa\n\nPosso ajudar com análises mais aprofundadas se forneceres contexto adicional.`,
  },
]

export default function PlaygroundPage() {
  const [prompt, setPrompt] = useState('')
  const [selectedModels, setSelectedModels] = useState<string[]>(['gpt4o', 'claude35'])
  const [temperature, setTemperature] = useState(0.7)
  const [maxTokens, setMaxTokens] = useState(512)
  const [hasRun, setHasRun] = useState(false)
  const [isRunning, setIsRunning] = useState(false)

  const toggleModel = (id: string) => {
    setSelectedModels(prev =>
      prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]
    )
  }

  const handleRun = async () => {
    if (!prompt.trim() || selectedModels.length === 0) return
    setIsRunning(true)
    await new Promise(r => setTimeout(r, 1200))
    setIsRunning(false)
    setHasRun(true)
  }

  const activeModels = MODELS.filter(m => selectedModels.includes(m.id))

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="🎮"
        label="Playground"
        description="Compara respostas de diferentes modelos de IA lado a lado. Experimenta prompts e ajusta parâmetros em tempo real."
        color="#F97316"
        count="Demo"
      />

      {/* Demo Banner */}
      <div className="mx-6 mt-4 md:mx-10">
        <div
          className="rounded-xl px-4 py-3 flex items-center gap-3 text-sm"
          style={{
            background: 'rgba(249,115,22,0.08)',
            border: '1px solid rgba(249,115,22,0.20)',
          }}
        >
          <span className="text-lg">🧪</span>
          <span style={{ color: 'rgba(249,115,22,0.9)' }}>
            <strong>Modo Demo</strong> — Em breve com respostas reais via API. Por agora as respostas são simuladas.
          </span>
        </div>
      </div>

      <div className="px-6 py-6 md:px-10 flex flex-col xl:flex-row gap-6">
        {/* ── Left Panel ── */}
        <div className="xl:w-[380px] flex-shrink-0 flex flex-col gap-4">
          {/* Model Selector */}
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-3)' }}>
              Modelos
            </p>
            <div className="flex flex-col gap-2">
              {MODELS.map(model => {
                const active = selectedModels.includes(model.id)
                return (
                  <button
                    key={model.id}
                    onClick={() => toggleModel(model.id)}
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-left transition-all duration-200"
                    style={{
                      background: active ? `${model.color}12` : 'transparent',
                      border: `1px solid ${active ? model.color + '35' : 'var(--border)'}`,
                    }}
                  >
                    <span className="text-lg">{model.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold" style={{ color: active ? model.color : 'var(--text)' }}>
                          {model.name}
                        </span>
                        <span
                          className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                          style={{ background: `${model.color}18`, color: model.color }}
                        >
                          {model.badge}
                        </span>
                      </div>
                    </div>
                    <div
                      className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all"
                      style={{
                        borderColor: active ? model.color : 'var(--border-hover)',
                        background: active ? model.color : 'transparent',
                      }}
                    >
                      {active && <span className="text-[8px] text-white">✓</span>}
                    </div>
                  </button>
                )
              })}
            </div>
          </GlassCard>

          {/* Settings */}
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider mb-4" style={{ color: 'var(--text-3)' }}>
              Parâmetros
            </p>

            <div className="flex flex-col gap-5">
              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm" style={{ color: 'var(--text-2)' }}>Temperatura</label>
                  <span className="text-sm font-mono font-semibold" style={{ color: '#F97316' }}>{temperature.toFixed(1)}</span>
                </div>
                <input
                  type="range" min="0" max="2" step="0.1"
                  value={temperature}
                  onChange={e => setTemperature(parseFloat(e.target.value))}
                  aria-label="Temperatura"
                  title="Temperatura"
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#F97316' }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>Determinístico</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>Criativo</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="text-sm" style={{ color: 'var(--text-2)' }}>Max Tokens</label>
                  <span className="text-sm font-mono font-semibold" style={{ color: '#F97316' }}>{maxTokens}</span>
                </div>
                <input
                  type="range" min="64" max="4096" step="64"
                  value={maxTokens}
                  onChange={e => setMaxTokens(parseInt(e.target.value))}
                  aria-label="Máximo de tokens"
                  title="Máximo de tokens"
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                  style={{ accentColor: '#F97316' }}
                />
                <div className="flex justify-between mt-1">
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>64</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-3)' }}>4096</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Quick Prompts */}
          <GlassCard className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-3)' }}>
              Prompts de exemplo
            </p>
            <div className="flex flex-col gap-2">
              {[
                'Explica o que é machine learning em 3 parágrafos simples',
                'Escreve um email profissional a pedir uma reunião',
                'Cria um plano de negócios para uma cafetaria em Lisboa',
                'Analisa os prós e contras da IA generativa para PMEs',
              ].map((p, i) => (
                <button
                  key={i}
                  onClick={() => setPrompt(p)}
                  className="text-left text-xs px-3 py-2.5 rounded-lg transition-all duration-150 glass-hover"
                  style={{ color: 'var(--text-2)', border: '1px solid var(--border)' }}
                >
                  {p}
                </button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* ── Right Panel ── */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Prompt Input */}
          <GlassCard className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-3)' }}>
                Prompt
              </p>
              {prompt && (
                <button
                  onClick={() => { setPrompt(''); setHasRun(false) }}
                  className="text-xs px-2 py-1 rounded-md transition-colors"
                  style={{ color: 'var(--text-3)', background: 'var(--surface-hover)' }}
                >
                  Limpar
                </button>
              )}
            </div>
            <textarea
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              placeholder="Escreve o teu prompt aqui… (ex: Explica a diferença entre GPT-4 e Claude 3)"
              rows={5}
              className="w-full bg-transparent resize-none text-sm outline-none placeholder:text-[var(--text-3)] leading-relaxed"
              style={{ color: 'var(--text)', caretColor: '#F97316' }}
            />
            <div className="flex items-center justify-between mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
              <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                {selectedModels.length} modelo{selectedModels.length !== 1 ? 's' : ''} selecionado{selectedModels.length !== 1 ? 's' : ''}
              </span>
              <button
                onClick={handleRun}
                disabled={!prompt.trim() || selectedModels.length === 0 || isRunning}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #F97316, #EA580C)',
                  color: 'white',
                  boxShadow: prompt.trim() ? '0 4px 16px rgba(249,115,22,0.30)' : 'none',
                }}
              >
                {isRunning ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    A processar…
                  </>
                ) : (
                  <>▶ Executar</>
                )}
              </button>
            </div>
          </GlassCard>

          {/* Response Cards */}
          {hasRun && (
            <div
              className={`grid gap-4 ${activeModels.length === 1 ? 'grid-cols-1' : activeModels.length === 2 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 lg:grid-cols-3'}`}
            >
              {activeModels.map(model => (
                <GlassCard key={model.id} className="p-5 flex flex-col gap-4" accent={model.color}>
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span>{model.icon}</span>
                      <span className="font-semibold text-sm" style={{ color: model.color }}>{model.name}</span>
                      <span
                        className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                        style={{ background: `${model.color}18`, color: model.color }}
                      >
                        {model.badge}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: model.color }} />
                      <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{model.latency}</span>
                    </div>
                  </div>

                  {/* Response */}
                  <div className="flex-1 text-sm leading-relaxed whitespace-pre-line" style={{ color: 'var(--text-2)' }}>
                    {model.response}
                  </div>

                  {/* Footer */}
                  <div
                    className="flex items-center justify-between pt-3 text-[11px]"
                    style={{ borderTop: '1px solid var(--border)', color: 'var(--text-3)' }}
                  >
                    <span>~{Math.floor(Math.random() * 200 + 150)} tokens</span>
                    <button className="hover:text-[var(--text-2)] transition-colors">Copiar</button>
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!hasRun && (
            <GlassCard className="p-12 flex flex-col items-center justify-center text-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                style={{ background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.15)' }}
              >
                🎮
              </div>
              <div>
                <p className="font-semibold mb-1" style={{ color: 'var(--text)' }}>Pronto para comparar</p>
                <p className="text-sm" style={{ color: 'var(--text-3)' }}>
                  Escreve um prompt, seleciona os modelos e clica em Executar
                </p>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  )
}
