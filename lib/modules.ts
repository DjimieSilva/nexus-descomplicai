export interface NexusModule {
  id: string
  slug: string
  label: string
  description: string
  emoji: string
  color: string
  colorSubtle: string
  colorBorder: string
  count?: string
  isNew?: boolean
  // Graph position as percentage of canvas [x, y]
  x: number
  y: number
}

export const MODULES: NexusModule[] = [
  {
    id: 'guias',
    slug: '/guias',
    label: 'Guias AI',
    description: '20 guias práticos do básico ao avançado — ChatGPT, Claude, Gemini, prompting e mais.',
    emoji: '📘',
    color: '#3B82F6',
    colorSubtle: 'rgba(59,130,246,0.12)',
    colorBorder: 'rgba(59,130,246,0.25)',
    count: '20 guias',
    x: 50, y: 14,
  },
  {
    id: 'prompt-lab',
    slug: '/prompt-lab',
    label: 'Prompt Lab',
    description: '49 templates de prompts organizados por categoria. Copia em 1 clique.',
    emoji: '⚡',
    color: '#6366F1',
    colorSubtle: 'rgba(99,102,241,0.12)',
    colorBorder: 'rgba(99,102,241,0.25)',
    count: '49 templates',
    x: 76, y: 26,
  },
  {
    id: 'ferramentas',
    slug: '/ferramentas',
    label: 'Ferramentas',
    description: 'Prompt Builder, Comparador de modelos e Biblioteca de templates interativos.',
    emoji: '🛠️',
    color: '#10B981',
    colorSubtle: 'rgba(16,185,129,0.12)',
    colorBorder: 'rgba(16,185,129,0.25)',
    count: '3 ferramentas',
    x: 84, y: 50,
  },
  {
    id: 'glossario',
    slug: '/glossario',
    label: 'Glossário AI',
    description: '53 termos de AI explicados em português com exemplos reais.',
    emoji: '📖',
    color: '#F59E0B',
    colorSubtle: 'rgba(245,158,11,0.12)',
    colorBorder: 'rgba(245,158,11,0.25)',
    count: '53 termos',
    x: 74, y: 73,
  },
  {
    id: 'faq',
    slug: '/faq',
    label: 'FAQ',
    description: '28 perguntas frequentes sobre AI respondidas de forma clara e direta.',
    emoji: '💬',
    color: '#EF4444',
    colorSubtle: 'rgba(239,68,68,0.12)',
    colorBorder: 'rgba(239,68,68,0.25)',
    count: '28 FAQs',
    x: 50, y: 84,
  },
  {
    id: 'recursos',
    slug: '/recursos',
    label: 'Recursos',
    description: 'Ferramentas, canais YouTube, podcasts, livros e newsletters curados.',
    emoji: '🔗',
    color: '#06B6D4',
    colorSubtle: 'rgba(6,182,212,0.12)',
    colorBorder: 'rgba(6,182,212,0.25)',
    count: '40+ recursos',
    x: 26, y: 73,
  },
  {
    id: 'cursos',
    slug: '/cursos',
    label: 'Cursos',
    description: 'Learning paths estruturados: Iniciantes, Marketing, Escrita e Prompting.',
    emoji: '🎓',
    color: '#EC4899',
    colorSubtle: 'rgba(236,72,153,0.12)',
    colorBorder: 'rgba(236,72,153,0.25)',
    count: '4 percursos',
    x: 16, y: 50,
  },
  {
    id: 'mente',
    slug: '/mente',
    label: 'MENTE',
    description: 'Plataforma de aprendizagem AI: chat, flashcards SM2, quizzes, mind maps.',
    emoji: '🧠',
    color: '#8B5CF6',
    colorSubtle: 'rgba(139,92,246,0.12)',
    colorBorder: 'rgba(139,92,246,0.25)',
    count: '8 módulos',
    x: 24, y: 26,
  },
  {
    id: 'blog',
    slug: '/blog',
    label: 'Blog',
    description: 'Artigos sobre AI aplicada, tutoriais e análises do ecossistema.',
    emoji: '✍️',
    color: '#A78BFA',
    colorSubtle: 'rgba(167,139,250,0.12)',
    colorBorder: 'rgba(167,139,250,0.25)',
    x: 38, y: 10,
  },
  {
    id: 'playground',
    slug: '/playground',
    label: 'Playground',
    description: 'Testa e compara modelos de AI ao vivo — ChatGPT, Claude, Gemini.',
    emoji: '🎮',
    color: '#F97316',
    colorSubtle: 'rgba(249,115,22,0.12)',
    colorBorder: 'rgba(249,115,22,0.25)',
    isNew: true,
    x: 90, y: 34,
  },
  {
    id: 'casos',
    slug: '/casos',
    label: 'Casos de Uso',
    description: 'Exemplos reais de como PMEs portuguesas aplicam AI no dia-a-dia.',
    emoji: '📊',
    color: '#34D399',
    colorSubtle: 'rgba(52,211,153,0.12)',
    colorBorder: 'rgba(52,211,153,0.25)',
    isNew: true,
    x: 62, y: 88,
  },
  {
    id: 'news',
    slug: '/news',
    label: 'AI News',
    description: 'Feed curado com as últimas novidades do mundo AI, filtrado para Portugal.',
    emoji: '📡',
    color: '#22D3EE',
    colorSubtle: 'rgba(34,211,238,0.12)',
    colorBorder: 'rgba(34,211,238,0.25)',
    isNew: true,
    x: 10, y: 38,
  },
]

export const MODULE_MAP = Object.fromEntries(MODULES.map(m => [m.id, m]))

// Center hub position
export const HUB = { x: 50, y: 50 }
