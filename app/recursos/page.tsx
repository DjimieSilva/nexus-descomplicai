'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import { resources, type Resource, type ResourceType } from '@/lib/data/resources'

const ACCENT = '#06B6D4'
const ACCENT_SUBTLE = 'rgba(6,182,212,0.12)'

const TYPES: ResourceType[] = ['Ferramenta', 'YouTube', 'Podcast', 'Livro', 'Newsletter', 'Comunidade']
const ALL_TYPES = ['Todos', ...TYPES] as const

const TYPE_COLORS: Record<ResourceType, { bg: string; text: string }> = {
  Ferramenta:   { bg: 'rgba(59,130,246,0.12)',  text: '#3B82F6' },
  YouTube:      { bg: 'rgba(239,68,68,0.12)',   text: '#EF4444' },
  Podcast:      { bg: 'rgba(139,92,246,0.12)',  text: '#8B5CF6' },
  Livro:        { bg: 'rgba(245,158,11,0.12)',  text: '#F59E0B' },
  Newsletter:   { bg: 'rgba(16,185,129,0.12)', text: '#10B981' },
  Comunidade:   { bg: 'rgba(249,115,22,0.12)', text: '#F97316' },
}

function TypeBadge({ type }: { type: ResourceType }) {
  const { bg, text } = TYPE_COLORS[type]
  return (
    <span
      className="text-xs font-medium px-2 py-0.5 rounded-md"
      style={{ background: bg, color: text }}
    >
      {type}
    </span>
  )
}

function ResourceCard({ resource, index }: { resource: Resource; index: number }) {
  const typeColor = TYPE_COLORS[resource.type]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden transition-all duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
    >
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-50 group-hover:opacity-100 transition-opacity"
        style={{ background: typeColor.text }}
      />

      <div className="flex-1 p-4">
        {/* Header */}
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
            style={{ background: typeColor.bg }}
          >
            {resource.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-[var(--text)] leading-tight truncate">{resource.name}</h3>
            <div className="flex items-center gap-1.5 mt-1">
              <TypeBadge type={resource.type} />
              <span
                className={[
                  'text-xs font-medium px-1.5 py-0.5 rounded-md',
                  resource.free
                    ? 'bg-[rgba(16,185,129,0.12)] text-[#10B981]'
                    : 'bg-[rgba(245,158,11,0.12)] text-[#F59E0B]',
                ].join(' ')}
              >
                {resource.free ? 'Grátis' : 'Pago'}
              </span>
            </div>
          </div>
        </div>

        <p className="text-sm text-[var(--text-2)] leading-relaxed line-clamp-2">{resource.description}</p>
      </div>

      {/* Link button */}
      {resource.link !== '#' && (
        <div className="px-4 pb-4">
          <a
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-sm font-medium transition-all duration-150"
            style={{
              background: typeColor.bg,
              color: typeColor.text,
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.opacity = '0.8'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.opacity = '1'
            }}
          >
            Visitar
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </motion.div>
  )
}

export default function RecursosPage() {
  const [activeType, setActiveType] = useState<string>('Todos')
  const [freeOnly, setFreeOnly] = useState(false)

  const filtered = useMemo(() => {
    return resources.filter(r => {
      if (activeType !== 'Todos' && r.type !== activeType) return false
      if (freeOnly && !r.free) return false
      return true
    })
  }, [activeType, freeOnly])

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: resources.length }
    for (const r of resources) {
      counts[r.type] = (counts[r.type] ?? 0) + 1
    }
    return counts
  }, [])

  const freeCount = useMemo(() => resources.filter(r => r.free).length, [])

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <ModuleHeader
        emoji="🔗"
        title="Recursos"
        description="Ferramentas, canais YouTube, podcasts, livros, newsletters e comunidades para aprofundares o teu conhecimento em IA."
        color={ACCENT}
        colorSubtle={ACCENT_SUBTLE}
        count={`${resources.length} recursos`}
      >
        {/* Filters */}
        <div className="flex flex-col gap-3">
          {/* Type filter */}
          <div className="flex flex-wrap gap-2">
            {ALL_TYPES.map(type => {
              const active = activeType === type
              const color = type !== 'Todos' ? TYPE_COLORS[type as ResourceType] : null

              return (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={[
                    'flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150',
                    active
                      ? ''
                      : 'text-[var(--text-2)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] hover:text-[var(--text)]',
                  ].join(' ')}
                  style={active ? {
                    background: color ? color.bg : ACCENT_SUBTLE,
                    color: color ? color.text : ACCENT,
                    border: `1px solid ${color ? color.text : ACCENT}30`,
                  } : {}}
                >
                  {type}
                  <span
                    className="text-xs px-1.5 py-0.5 rounded-md"
                    style={{
                      background: active
                        ? `${color ? color.text : ACCENT}20`
                        : 'var(--surface-active)',
                      color: active ? (color ? color.text : ACCENT) : 'var(--text-3)',
                    }}
                  >
                    {typeCounts[type] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Free toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFreeOnly(v => !v)}
              className={[
                'flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 border',
                freeOnly
                  ? 'bg-[rgba(16,185,129,0.12)] text-[#10B981] border-[rgba(16,185,129,0.3)]'
                  : 'bg-[var(--surface)] text-[var(--text-2)] border-[var(--border)] hover:border-[var(--border-hover)]',
              ].join(' ')}
            >
              <span
                className={[
                  'w-3.5 h-3.5 rounded-sm border-2 transition-all flex items-center justify-center',
                  freeOnly ? 'bg-[#10B981] border-[#10B981]' : 'border-[var(--text-3)]',
                ].join(' ')}
              >
                {freeOnly && <span className="text-[8px] text-white font-bold leading-none">✓</span>}
              </span>
              Apenas gratuitos
              <span className="text-xs px-1.5 py-0.5 rounded-md bg-[rgba(16,185,129,0.12)] text-[#10B981]">
                {freeCount}
              </span>
            </button>
            {(activeType !== 'Todos' || freeOnly) && (
              <span className="text-xs text-[var(--text-3)]">
                {filtered.length} resultado{filtered.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        </div>
      </ModuleHeader>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeType}-${freeOnly}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {filtered.length === 0 ? (
              <div className="text-center py-20 text-[var(--text-3)]">
                <p className="text-4xl mb-3">🔍</p>
                <p>Nenhum recurso encontrado com estes filtros.</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((resource, i) => (
                  <ResourceCard key={resource.name} resource={resource} index={i} />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}
