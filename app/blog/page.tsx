import Link from 'next/link'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

type Category = 'Tutoriais' | 'Análise' | 'Ferramentas' | 'Negócio'

interface BlogPost {
  id: number
  title: string
  excerpt: string
  category: Category
  gradient: string
  coverEmoji: string
  author: string
  date: string
  readTime: string
  slug: string
}

const CATEGORY_COLORS: Record<Category, string> = {
  'Tutoriais': '#3B82F6',
  'Análise': '#8B5CF6',
  'Ferramentas': '#10B981',
  'Negócio': '#F59E0B',
}

const POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Como criar um agente de IA para automatizar o teu email em 30 minutos',
    excerpt: 'Um guia passo-a-passo para configurar um agente com n8n e Claude que lê, classifica e responde automaticamente a emails do teu negócio sem escrever uma linha de código.',
    category: 'Tutoriais',
    gradient: 'linear-gradient(135deg, #1e3a5f 0%, #1a2e4a 100%)',
    coverEmoji: '📧',
    author: 'Jaime Silva',
    date: '10 Abr 2026',
    readTime: '8 min',
    slug: 'agente-ia-email-automatico',
  },
  {
    id: 2,
    title: 'GPT-5 vs Claude 4: qual o melhor modelo para o teu negócio em 2026?',
    excerpt: 'Testámos os dois modelos mais avançados do momento em 47 tarefas reais de negócio. Os resultados vão surpreender-te — o vencedor não é quem esperavas.',
    category: 'Análise',
    gradient: 'linear-gradient(135deg, #2d1b5e 0%, #1f1442 100%)',
    coverEmoji: '⚔️',
    author: 'Jaime Silva',
    date: '7 Abr 2026',
    readTime: '12 min',
    slug: 'gpt5-vs-claude4-comparacao-2026',
  },
  {
    id: 3,
    title: 'Os 10 melhores prompts para PMEs portuguesas (com exemplos reais)',
    excerpt: 'Colectámos e testámos os prompts mais úteis para pequenas e médias empresas portuguesas. Da criação de conteúdo à análise financeira, estes prompts vão poupar-te horas por semana.',
    category: 'Ferramentas',
    gradient: 'linear-gradient(135deg, #064e3b 0%, #022c22 100%)',
    coverEmoji: '✨',
    author: 'Jaime Silva',
    date: '4 Abr 2026',
    readTime: '10 min',
    slug: '10-melhores-prompts-pmes-portuguesas',
  },
  {
    id: 4,
    title: 'O impacto real da IA nas PMEs portuguesas: dados de 2026',
    excerpt: 'Analisámos dados de 340 PMEs portuguesas que adoptaram ferramentas de IA em 2025. Quais os sectores com maior ROI? Que ferramentas estão a usar? Os números falam por si.',
    category: 'Negócio',
    gradient: 'linear-gradient(135deg, #451a03 0%, #2d1201 100%)',
    coverEmoji: '📊',
    author: 'Jaime Silva',
    date: '1 Abr 2026',
    readTime: '15 min',
    slug: 'impacto-ia-pmes-portuguesas-2026',
  },
  {
    id: 5,
    title: 'Cursor AI para não-programadores: automatiza o teu negócio com código gerado por IA',
    excerpt: 'O Cursor AI tornou a programação acessível a qualquer pessoa. Neste tutorial mostro como usei o Cursor para criar um sistema de gestão de clientes sem saber programar.',
    category: 'Tutoriais',
    gradient: 'linear-gradient(135deg, #1e3a5f 0%, #0f1f35 100%)',
    coverEmoji: '💻',
    author: 'Jaime Silva',
    date: '28 Mar 2026',
    readTime: '11 min',
    slug: 'cursor-ai-nao-programadores',
  },
  {
    id: 6,
    title: 'O futuro do trabalho em Portugal: o que a IA vai mudar (e o que não vai)',
    excerpt: 'Uma análise honesta do impacto da IA no mercado de trabalho português. Quais as profissões em risco? Que novas oportunidades surgem? Como te preparares para o que vem aí.',
    category: 'Análise',
    gradient: 'linear-gradient(135deg, #2e1065 0%, #1a0a3d 100%)',
    coverEmoji: '🔮',
    author: 'Jaime Silva',
    date: '24 Mar 2026',
    readTime: '9 min',
    slug: 'futuro-trabalho-portugal-ia',
  },
]

export default function BlogPage() {
  const featuredPost = POSTS[0]
  const otherPosts = POSTS.slice(1)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="✍️"
        label="Blog"
        description="Análises, tutoriais e perspectivas sobre IA para profissionais e empresas portuguesas."
        color="#A78BFA"
        count={`${POSTS.length} artigos`}
      />

      <div className="px-6 py-6 md:px-10 flex flex-col gap-6">
        {/* Featured post */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-3)' }}>
            Artigo em Destaque
          </p>
          <Link
            href={`https://descomplicai.pt/blog/${featuredPost.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <GlassCard className="overflow-hidden hover:border-[var(--border-hover)] transition-all duration-200" hover>
              <div className="flex flex-col md:flex-row">
                {/* Cover */}
                <div
                  className="flex-shrink-0 h-48 md:h-auto md:w-64 flex items-center justify-center text-6xl"
                  style={{ background: featuredPost.gradient }}
                >
                  {featuredPost.coverEmoji}
                </div>
                {/* Content */}
                <div className="flex flex-col gap-3 p-6 flex-1">
                  <span
                    className="inline-flex self-start text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: `${CATEGORY_COLORS[featuredPost.category]}14`,
                      border: `1px solid ${CATEGORY_COLORS[featuredPost.category]}25`,
                      color: CATEGORY_COLORS[featuredPost.category],
                    }}
                  >
                    {featuredPost.category}
                  </span>
                  <h3
                    className="text-xl font-bold leading-snug group-hover:text-[#A78BFA] transition-colors"
                    style={{ color: 'var(--text)' }}
                  >
                    {featuredPost.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-2)' }}>
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-3 mt-auto pt-2">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #8B5CF6, #6366F1)' }}
                    >
                      J
                    </div>
                    <span className="text-sm font-medium" style={{ color: 'var(--text-2)' }}>{featuredPost.author}</span>
                    <span style={{ color: 'var(--text-3)' }}>·</span>
                    <span className="text-sm" style={{ color: 'var(--text-3)' }}>{featuredPost.date}</span>
                    <span style={{ color: 'var(--text-3)' }}>·</span>
                    <span className="text-sm" style={{ color: 'var(--text-3)' }}>{featuredPost.readTime} leitura</span>
                  </div>
                </div>
              </div>
            </GlassCard>
          </Link>
        </div>

        {/* Other posts */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-3)' }}>
            Artigos Recentes
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {otherPosts.map(post => (
              <Link
                key={post.id}
                href={`https://descomplicai.pt/blog/${post.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <GlassCard className="flex flex-col h-full overflow-hidden transition-all duration-200 hover:border-[var(--border-hover)]" hover>
                  {/* Cover block */}
                  <div
                    className="h-36 flex items-center justify-center text-5xl"
                    style={{ background: post.gradient }}
                  >
                    {post.coverEmoji}
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-3 p-5 flex-1">
                    <span
                      className="inline-flex self-start text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{
                        background: `${CATEGORY_COLORS[post.category]}14`,
                        border: `1px solid ${CATEGORY_COLORS[post.category]}25`,
                        color: CATEGORY_COLORS[post.category],
                      }}
                    >
                      {post.category}
                    </span>

                    <h3
                      className="font-bold text-sm leading-snug group-hover:text-[#A78BFA] transition-colors"
                      style={{ color: 'var(--text)' }}
                    >
                      {post.title}
                    </h3>

                    <p className="text-xs leading-relaxed line-clamp-3 flex-1" style={{ color: 'var(--text-3)' }}>
                      {post.excerpt}
                    </p>

                    {/* Footer */}
                    <div
                      className="flex items-center justify-between pt-3"
                      style={{ borderTop: '1px solid var(--border)' }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold"
                          style={{ background: 'linear-gradient(135deg, #8B5CF6, #6366F1)' }}
                        >
                          J
                        </div>
                        <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{post.date}</span>
                      </div>
                      <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{post.readTime} leitura</span>
                    </div>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <GlassCard className="p-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left" accent="#A78BFA">
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text)' }}>
              Mais artigos no blog principal
            </h3>
            <p className="text-sm" style={{ color: 'var(--text-2)' }}>
              Novos artigos todas as semanas sobre IA, ferramentas e casos de uso para o mercado português.
              Subscreve para não perderes nenhum.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            <Link
              href="https://descomplicai.pt/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #A78BFA)',
                color: 'white',
                boxShadow: '0 4px 16px rgba(167,139,250,0.25)',
              }}
            >
              Ver todos no blog ↗
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
