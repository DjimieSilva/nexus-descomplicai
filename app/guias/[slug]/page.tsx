import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Clock, BookOpen } from 'lucide-react'
import { guides } from '@/lib/data/guides'
import GuideContent from './GuideContent'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return {}
  return {
    title: `${guide.title} — NEXUS`,
    description: guide.description,
  }
}

const difficultyColors: Record<string, string> = {
  Iniciante: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Intermédio: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  Avançado: 'text-red-400 bg-red-500/10 border-red-500/20',
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) notFound()

  const currentIndex = guides.indexOf(guide)
  const prevGuide = currentIndex > 0 ? guides[currentIndex - 1] : null
  const nextGuide = currentIndex < guides.length - 1 ? guides[currentIndex + 1] : null

  const relatedGuides = guides
    .filter((g) => g.slug !== slug && (g.category === guide.category || g.tags.some((t) => guide.tags.includes(t))))
    .slice(0, 4)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex gap-8 lg:gap-12">

          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-8 space-y-6">
              {/* Back */}
              <Link
                href="/guias"
                className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition group"
              >
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
                Todos os guias
              </Link>

              {/* Guide meta card */}
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{guide.emoji}</span>
                  <div>
                    <p className="text-[11px] text-white/35 uppercase tracking-wider mb-1">{guide.categoryLabel}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${difficultyColors[guide.difficulty]}`}>
                      {guide.difficulty}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{guide.readTime} de leitura</span>
                </div>
                {guide.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {guide.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Related guides in sidebar */}
              {relatedGuides.length > 0 && (
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    Relacionados
                  </h3>
                  <div className="space-y-2.5">
                    {relatedGuides.map((rg) => (
                      <Link
                        key={rg.slug}
                        href={`/guias/${rg.slug}`}
                        className="flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition group"
                      >
                        <span className="text-base shrink-0">{rg.emoji}</span>
                        <span className="truncate leading-snug group-hover:text-white/80">{rg.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Mobile back link */}
            <Link
              href="/guias"
              className="lg:hidden inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition mb-6 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              Todos os guias
            </Link>

            {/* Guide header */}
            <div className="mb-10">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${difficultyColors[guide.difficulty]}`}>
                  {guide.difficulty}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/40">
                  <Clock className="w-3.5 h-3.5" />
                  {guide.readTime}
                </span>
                <span className="text-sm text-white/30">·</span>
                <span className="text-sm text-white/40">{guide.categoryLabel}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-4">
                {guide.title}
              </h1>
              <p className="text-base text-white/55 leading-relaxed max-w-2xl">
                {guide.description}
              </p>
            </div>

            <hr className="border-white/[0.06] mb-10" />

            {/* Dynamic guide content */}
            <GuideContent slug={slug} />

            {/* Mobile related guides */}
            {relatedGuides.length > 0 && (
              <div className="lg:hidden mt-12">
                <h2 className="text-lg font-bold text-white mb-4">Guias Relacionados</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedGuides.map((rg) => (
                    <Link
                      key={rg.slug}
                      href={`/guias/${rg.slug}`}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 hover:border-white/[0.12] hover:bg-white/[0.04] transition group"
                    >
                      <span className="text-xl">{rg.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white/80 group-hover:text-white transition truncate">{rg.title}</p>
                        <p className="text-xs text-white/40">{rg.readTime}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Prev / Next */}
            <div className="mt-12 pt-8 border-t border-white/[0.06] grid grid-cols-2 gap-4">
              {prevGuide ? (
                <Link
                  href={`/guias/${prevGuide.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 hover:border-white/[0.12] hover:bg-white/[0.04] transition group"
                >
                  <ArrowLeft className="w-4 h-4 text-white/40 shrink-0 transition-transform group-hover:-translate-x-0.5" />
                  <div className="text-left min-w-0">
                    <p className="text-[11px] text-white/30 mb-0.5">Anterior</p>
                    <p className="text-sm font-medium text-white/70 group-hover:text-white transition truncate">
                      {prevGuide.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextGuide ? (
                <Link
                  href={`/guias/${nextGuide.slug}`}
                  className="flex items-center justify-end gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 hover:border-white/[0.12] hover:bg-white/[0.04] transition group col-start-2"
                >
                  <div className="text-right min-w-0">
                    <p className="text-[11px] text-white/30 mb-0.5">Próximo</p>
                    <p className="text-sm font-medium text-white/70 group-hover:text-white transition truncate">
                      {nextGuide.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/40 shrink-0 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
