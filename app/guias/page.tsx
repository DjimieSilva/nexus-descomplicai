'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Search, Clock, BookOpen, Star } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import { guides, guideCategories, guideDifficulties, type Difficulty } from '@/lib/data/guides'

const difficultyColors: Record<string, string> = {
  'Iniciante': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  'Intermédio': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  'Avançado': 'text-red-400 bg-red-500/10 border-red-500/20',
}

export default function GuiasPage() {
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState<'Todos' | Difficulty>('Todos')
  const [category, setCategory] = useState('todos')

  const filtered = useMemo(() => {
    return guides.filter((g) => {
      const matchSearch =
        !search ||
        g.title.toLowerCase().includes(search.toLowerCase()) ||
        g.description.toLowerCase().includes(search.toLowerCase()) ||
        g.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
      const matchDiff = difficulty === 'Todos' || g.difficulty === difficulty
      const matchCat = category === 'todos' || g.category === category
      return matchSearch && matchDiff && matchCat
    })
  }, [search, difficulty, category])

  const featured = filtered.filter((g) => g.featured)
  const regular = filtered.filter((g) => !g.featured)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="📘"
        label="Guias AI"
        description="Aprende a usar IA de forma prática. De iniciante a avançado, guias completos para tirar o máximo das ferramentas."
        color="#3B82F6"
        count={`${guides.length} guias`}
      >
        {/* Search */}
        <div className="relative max-w-md mb-5">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Pesquisar guias..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.06] transition"
          />
        </div>

        {/* Difficulty filters */}
        <div className="flex flex-wrap gap-2 mb-4">
          {guideDifficulties.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d as 'Todos' | Difficulty)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                difficulty === d
                  ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                  : 'bg-white/[0.03] border-white/[0.07] text-white/50 hover:text-white/80 hover:bg-white/[0.06]'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2">
          {guideCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                category === c.id
                  ? 'bg-blue-500/20 border-blue-500/40 text-blue-300'
                  : 'bg-white/[0.03] border-white/[0.07] text-white/50 hover:text-white/80 hover:bg-white/[0.06]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </ModuleHeader>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        {filtered.length === 0 && (
          <div className="text-center py-24 text-white/40">
            <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Nenhum guia encontrado. Tenta outra pesquisa.</p>
          </div>
        )}

        {/* Featured guides */}
        {featured.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-5">
              <Star className="w-4 h-4 text-amber-400" />
              <span className="text-sm font-semibold text-white/60 uppercase tracking-wider">Destaque</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {featured.map((guide, i) => (
                <GuideCard key={guide.slug} guide={guide} index={i} featured />
              ))}
            </div>
          </div>
        )}

        {/* Regular guides */}
        {regular.length > 0 && (
          <div>
            {featured.length > 0 && (
              <div className="flex items-center gap-2 mb-5">
                <BookOpen className="w-4 h-4 text-white/40" />
                <span className="text-sm font-semibold text-white/60 uppercase tracking-wider">Todos os guias</span>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {regular.map((guide, i) => (
                <GuideCard key={guide.slug} guide={guide} index={featured.length + i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function GuideCard({ guide, index, featured = false }: {
  guide: typeof guides[number]
  index: number
  featured?: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/guias/${guide.slug}`} className="group block h-full">
        <div className={`relative h-full rounded-2xl border transition-all duration-200 p-5 flex flex-col ${
          featured
            ? 'bg-white/[0.04] border-blue-500/20 hover:border-blue-500/40 hover:bg-white/[0.06]'
            : 'bg-white/[0.025] border-white/[0.07] hover:border-white/[0.12] hover:bg-white/[0.04]'
        }`}>
          {featured && (
            <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-blue-500/60 to-transparent" />
          )}

          {/* Emoji + title */}
          <div className="flex items-start gap-3 mb-3">
            <span className="text-2xl shrink-0">{guide.emoji}</span>
            <h3 className="text-[15px] font-semibold text-white/90 leading-snug group-hover:text-white transition">
              {guide.title}
            </h3>
          </div>

          {/* Description */}
          <p className="text-[13px] leading-relaxed text-white/50 flex-1 mb-4 line-clamp-2">
            {guide.description}
          </p>

          {/* Meta row */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${difficultyColors[guide.difficulty]}`}>
              {guide.difficulty}
            </span>
            <span className="flex items-center gap-1 text-[11px] text-white/35">
              <Clock className="w-3 h-3" />
              {guide.readTime}
            </span>
            <span className="text-[11px] text-white/30 ml-auto bg-white/[0.04] px-2 py-0.5 rounded-full">
              {guide.categoryLabel}
            </span>
          </div>

          {/* Tags */}
          {guide.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {guide.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.05] px-1.5 py-0.5 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
