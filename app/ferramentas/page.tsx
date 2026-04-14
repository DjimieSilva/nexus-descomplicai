'use client'

import Link from 'next/link'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

const MODEL_COMPARISON = [
  {
    name: 'GPT-4o',
    provider: 'OpenAI',
    color: '#10A37F',
    icon: '🟢',
    speed: { label: '⚡⚡⚡', score: 3 },
    context: '128K',
    cost: '€€',
    bestFor: 'Uso geral, código, análise',
    free: true,
    freeNote: 'ChatGPT (limitado)',
  },
  {
    name: 'Claude 3.5 Sonnet',
    provider: 'Anthropic',
    color: '#D97706',
    icon: '🟠',
    speed: { label: '⚡⚡⚡', score: 3 },
    context: '200K',
    cost: '€€',
    bestFor: 'Escrita, raciocínio, análise longa',
    free: true,
    freeNote: 'Claude.ai (limitado)',
  },
  {
    name: 'Gemini 1.5 Pro',
    provider: 'Google',
    color: '#4285F4',
    icon: '🔵',
    speed: { label: '⚡⚡', score: 2 },
    context: '1M',
    cost: '€€',
    bestFor: 'Documentos longos, multimodal',
    free: true,
    freeNote: 'Gemini.google.com',
  },
  {
    name: 'GPT-4o mini',
    provider: 'OpenAI',
    color: '#10A37F',
    icon: '🟢',
    speed: { label: '⚡⚡⚡⚡', score: 4 },
    context: '128K',
    cost: '€',
    bestFor: 'Tarefas simples, alto volume',
    free: false,
    freeNote: '—',
  },
  {
    name: 'Claude 3 Haiku',
    provider: 'Anthropic',
    color: '#D97706',
    icon: '🟠',
    speed: { label: '⚡⚡⚡⚡⚡', score: 5 },
    context: '200K',
    cost: '€',
    bestFor: 'Velocidade máxima, baixo custo',
    free: false,
    freeNote: '—',
  },
  {
    name: 'Mistral Large 3',
    provider: 'Mistral',
    color: '#FF6B35',
    icon: '🔴',
    speed: { label: '⚡⚡⚡', score: 3 },
    context: '128K',
    cost: '€€',
    bestFor: 'Open-source, privacidade',
    free: true,
    freeNote: 'Mistral.ai (limitado)',
  },
]

const TOOLS = [
  {
    emoji: '⚙️',
    name: 'Prompt Builder',
    description: 'Cria prompts profissionais passo a passo com um guia interativo. Define o papel, o contexto, a tarefa, o formato e as restrições de forma estruturada.',
    features: [
      'Templates por caso de uso',
      'Preview em tempo real',
      'Exportar para clipboard',
      'Biblioteca de exemplos',
    ],
    color: '#10B981',
    href: '/prompts',
    cta: 'Abrir Prompt Builder',
    badge: 'Disponível',
  },
  {
    emoji: '📚',
    name: 'Biblioteca de Templates',
    description: 'Centenas de prompts prontos a usar organizados por categoria. Filtra por uso (negócio, escrita, código, análise) e adapta ao teu contexto.',
    features: [
      '+200 templates verificados',
      'Categorias e tags',
      'Avaliações da comunidade',
      'Copia e adapta com 1 clique',
    ],
    color: '#6366F1',
    href: '/prompts',
    cta: 'Ver Templates',
    badge: 'Disponível',
  },
]

export default function FerramentasPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="🛠️"
        label="Ferramentas"
        description="Tudo o que precisas para trabalhar com IA de forma mais eficiente. Builders, comparadores e bibliotecas."
        color="#10B981"
        count="3 ferramentas"
      />

      <div className="px-6 py-6 md:px-10 flex flex-col gap-8">
        {/* Tool cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TOOLS.map(tool => (
            <GlassCard key={tool.name} className="p-6 flex flex-col gap-5" accent={tool.color} hover>
              <div className="flex items-start gap-4">
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
                  style={{ background: `${tool.color}12`, border: `1px solid ${tool.color}25` }}
                >
                  {tool.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>{tool.name}</h3>
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981', border: '1px solid rgba(16,185,129,0.20)' }}
                    >
                      {tool.badge}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>{tool.description}</p>
                </div>
              </div>

              <ul className="flex flex-col gap-1.5">
                {tool.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-2)' }}>
                    <span style={{ color: tool.color }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={tool.href}
                className="mt-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                style={{
                  background: `${tool.color}14`,
                  border: `1px solid ${tool.color}30`,
                  color: tool.color,
                }}
              >
                {tool.cta} →
              </Link>
            </GlassCard>
          ))}
        </div>

        {/* Model Comparison Table */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: 'rgba(16,185,129,0.10)', border: '1px solid rgba(16,185,129,0.20)' }}
            >
              ⚖️
            </div>
            <div>
              <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Comparador de Modelos</h3>
              <p className="text-sm" style={{ color: 'var(--text-3)' }}>Compara os principais modelos de IA lado a lado</p>
            </div>
          </div>

          <GlassCard className="overflow-hidden" accent="#10B981">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)' }}>
                    {['Modelo', 'Velocidade', 'Contexto', 'Custo', 'Melhor Para', 'Versão Gratuita'].map(col => (
                      <th
                        key={col}
                        className="text-left px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--text-3)' }}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MODEL_COMPARISON.map((model, i) => (
                    <tr
                      key={model.name}
                      className="transition-colors"
                      style={{
                        borderBottom: i < MODEL_COMPARISON.length - 1 ? '1px solid var(--border)' : 'none',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.025)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {/* Model */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <span>{model.icon}</span>
                          <div>
                            <div className="font-semibold text-sm" style={{ color: model.color }}>
                              {model.name}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--text-3)' }}>{model.provider}</div>
                          </div>
                        </div>
                      </td>

                      {/* Speed */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }, (_, j) => (
                            <div
                              key={j}
                              className="w-1.5 h-4 rounded-full"
                              style={{
                                background: j < model.speed.score
                                  ? model.color
                                  : 'rgba(255,255,255,0.08)',
                              }}
                            />
                          ))}
                        </div>
                      </td>

                      {/* Context */}
                      <td className="px-5 py-4">
                        <span
                          className="text-xs font-mono font-semibold px-2.5 py-1 rounded-lg"
                          style={{ background: `${model.color}12`, color: model.color }}
                        >
                          {model.context}
                        </span>
                      </td>

                      {/* Cost */}
                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold" style={{ color: 'var(--text-2)' }}>
                          {model.cost}
                        </span>
                      </td>

                      {/* Best for */}
                      <td className="px-5 py-4">
                        <span className="text-xs" style={{ color: 'var(--text-2)' }}>{model.bestFor}</span>
                      </td>

                      {/* Free */}
                      <td className="px-5 py-4">
                        {model.free ? (
                          <div>
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full"
                              style={{ background: 'rgba(16,185,129,0.10)', color: '#10B981', border: '1px solid rgba(16,185,129,0.20)' }}
                            >
                              ✓ Sim
                            </span>
                            <div className="text-[10px] mt-0.5" style={{ color: 'var(--text-3)' }}>{model.freeNote}</div>
                          </div>
                        ) : (
                          <span className="text-xs" style={{ color: 'var(--text-3)' }}>Apenas API</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="px-5 py-3 flex items-center gap-2 text-xs"
              style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border)', color: 'var(--text-3)' }}
            >
              <span>💡</span>
              <span>Preços e capacidades actualizados a Abril 2026. Verifique sempre os sites oficiais para informação mais recente.</span>
            </div>
          </GlassCard>
        </div>

        {/* Coming soon tool */}
        <GlassCard className="p-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-30 dot-grid" />
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            <div
              className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: 'rgba(249,115,22,0.10)', border: '1px solid rgba(249,115,22,0.20)' }}
            >
              🧪
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-1">
                <h3 className="font-bold" style={{ color: 'var(--text)' }}>Calculadora de ROI da IA</h3>
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: 'rgba(249,115,22,0.10)', color: '#F97316', border: '1px solid rgba(249,115,22,0.20)' }}
                >
                  Em breve
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-2)' }}>
                Calcula o retorno esperado de implementar IA na tua empresa. Preenche dados sobre o teu negócio
                e recebe uma estimativa de poupança de tempo e custo.
              </p>
            </div>
            <button
              disabled
              className="flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold opacity-50 cursor-not-allowed"
              style={{ background: 'var(--surface-hover)', border: '1px solid var(--border)', color: 'var(--text-3)' }}
            >
              Brevemente →
            </button>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
