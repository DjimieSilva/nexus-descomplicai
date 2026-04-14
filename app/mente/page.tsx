import Link from 'next/link'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

const FEATURES = [
  {
    emoji: '💬',
    name: 'Chat AI',
    description: 'Conversa com IA para explorar conceitos, tirar dúvidas e aprofundar qualquer tema de estudo.',
    status: 'Disponível' as const,
    color: '#8B5CF6',
  },
  {
    emoji: '🃏',
    name: 'Flashcards SM2',
    description: 'Sistema de repetição espaçada com algoritmo SM2 para maximizar a retenção a longo prazo.',
    status: 'Disponível' as const,
    color: '#3B82F6',
  },
  {
    emoji: '🧩',
    name: 'Quizzes',
    description: 'Testes adaptativos gerados por IA com base no teu nível e nas áreas onde tens mais dificuldade.',
    status: 'Disponível' as const,
    color: '#10B981',
  },
  {
    emoji: '🗺️',
    name: 'Mind Maps',
    description: 'Mapas mentais gerados automaticamente que visualizam as conexões entre conceitos de forma clara.',
    status: 'Disponível' as const,
    color: '#F59E0B',
  },
  {
    emoji: '🔬',
    name: 'Técnica Feynman',
    description: 'Explica conceitos com as tuas palavras e recebe feedback da IA sobre lacunas no teu entendimento.',
    status: 'Disponível' as const,
    color: '#EF4444',
  },
  {
    emoji: '🎙️',
    name: 'Podcasts',
    description: 'Gera podcasts de aprendizagem com dois locutores IA que discutem o teu material de estudo.',
    status: 'Disponível' as const,
    color: '#EC4899',
  },
  {
    emoji: '🛣️',
    name: 'Percursos',
    description: 'Planos de aprendizagem personalizados que adaptam o ritmo e conteúdo ao teu progresso.',
    status: 'Em breve' as const,
    color: '#06B6D4',
  },
  {
    emoji: '🎯',
    name: 'Foco',
    description: 'Sessões Pomodoro integradas com análise de produtividade e sugestões de otimização.',
    status: 'Em breve' as const,
    color: '#6366F1',
  },
]

const STATS = [
  { value: '8', label: 'Funcionalidades', icon: '⚡' },
  { value: '10k+', label: 'Utilizadores', icon: '👥' },
  { value: 'PT', label: 'Em Português', icon: '🇵🇹' },
  { value: 'Free', label: 'Plano gratuito', icon: '🎁' },
]

export default function MentePage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="🧠"
        label="MENTE"
        description="Plataforma de aprendizagem potenciada por IA. Estuda de forma mais inteligente, não mais dura."
        color="#8B5CF6"
      />

      <div className="px-6 py-6 md:px-10">
        {/* Hero section */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          {/* BG gradient */}
          <div
            className="absolute inset-0 -z-10"
            style={{
              background: 'linear-gradient(135deg, rgba(139,92,246,0.12) 0%, rgba(99,102,241,0.08) 50%, rgba(59,130,246,0.06) 100%)',
              border: '1px solid rgba(139,92,246,0.15)',
              borderRadius: '1rem',
            }}
          />
          <div className="p-8 md:p-12">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.25)', color: '#8B5CF6' }}
                >
                  Parte do ecossistema Descomplicai
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight" style={{ color: 'var(--text)' }}>
                Aprende{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #6366F1, #3B82F6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  mais rápido
                </span>{' '}
                com IA
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'var(--text-2)' }}>
                O MENTE é a plataforma de estudo inteligente do Descomplicai. Combina as melhores técnicas de aprendizagem
                — repetição espaçada, técnica Feynman, mapas mentais — com o poder da IA generativa para criar
                uma experiência de estudo verdadeiramente personalizada.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                {STATS.map(stat => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-4 text-center"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <div className="text-xl mb-1">{stat.icon}</div>
                    <div className="text-2xl font-bold" style={{ color: '#8B5CF6' }}>{stat.value}</div>
                    <div className="text-[11px]" style={{ color: 'var(--text-3)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="https://descomplicai.pt/mente"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
                  style={{
                    background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
                    color: 'white',
                    boxShadow: '0 4px 24px rgba(139,92,246,0.35)',
                  }}
                >
                  🧠 Aceder ao MENTE
                  <span className="text-white/60">↗</span>
                </Link>
                <Link
                  href="https://descomplicai.pt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
                  style={{
                    background: 'var(--surface-hover)',
                    border: '1px solid var(--border-hover)',
                    color: 'var(--text-2)',
                  }}
                >
                  Ver Descomplicai.pt →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="mb-6">
          <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text)' }}>Funcionalidades</h3>
          <p className="text-sm mb-5" style={{ color: 'var(--text-3)' }}>
            Todas as ferramentas que precisas para estudar de forma mais eficaz
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {FEATURES.map(feature => (
            <GlassCard
              key={feature.name}
              className="p-5 flex flex-col gap-3 group hover:scale-[1.01] transition-transform duration-200"
              hover
              accent={feature.color}
            >
              {/* Status badge */}
              <div className="flex items-center justify-between">
                <span className="text-2xl">{feature.emoji}</span>
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={
                    feature.status === 'Disponível'
                      ? { background: 'rgba(16,185,129,0.12)', color: '#10B981', border: '1px solid rgba(16,185,129,0.20)' }
                      : { background: 'rgba(249,115,22,0.10)', color: '#F97316', border: '1px solid rgba(249,115,22,0.18)' }
                  }
                >
                  {feature.status}
                </span>
              </div>

              <div>
                <h4 className="font-semibold text-sm mb-1.5" style={{ color: feature.color }}>
                  {feature.name}
                </h4>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-3)' }}>
                  {feature.description}
                </p>
              </div>

              {feature.status === 'Disponível' && (
                <Link
                  href="https://descomplicai.pt/mente"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto text-xs font-medium transition-colors"
                  style={{ color: feature.color }}
                >
                  Explorar →
                </Link>
              )}
            </GlassCard>
          ))}
        </div>

        {/* Bottom CTA */}
        <GlassCard className="p-8 text-center" accent="#8B5CF6">
          <div className="text-4xl mb-4">🧠</div>
          <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>
            Disponível no Descomplicai
          </h3>
          <p className="text-sm max-w-md mx-auto mb-6" style={{ color: 'var(--text-2)' }}>
            O MENTE está integrado na plataforma principal do Descomplicai. Cria a tua conta gratuita
            e começa a estudar de forma mais inteligente hoje mesmo.
          </p>
          <Link
            href="https://descomplicai.pt/mente"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #8B5CF6, #6366F1)',
              color: 'white',
              boxShadow: '0 4px 24px rgba(139,92,246,0.30)',
            }}
          >
            Começar Grátis no MENTE ↗
          </Link>
        </GlassCard>
      </div>
    </div>
  )
}
