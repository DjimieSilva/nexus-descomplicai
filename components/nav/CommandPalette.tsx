'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import Fuse from 'fuse.js'
import { Search, ArrowRight, Hash, BookOpen } from 'lucide-react'
import { MODULES } from '@/lib/modules'
import { guides } from '@/lib/data/guides'

interface SearchResult {
  type: 'module' | 'guide'
  id: string
  slug: string
  title: string
  subtitle: string
  emoji: string
  color?: string
  tags?: string[]
}

const allItems: SearchResult[] = [
  ...MODULES.map(m => ({
    type: 'module' as const,
    id: `module-${m.id}`,
    slug: m.slug,
    title: m.label,
    subtitle: m.description,
    emoji: m.emoji,
    color: m.color,
  })),
  ...guides.map(g => ({
    type: 'guide' as const,
    id: `guide-${g.slug}`,
    slug: g.slug,
    title: g.title,
    subtitle: g.description,
    emoji: g.emoji,
    tags: g.tags,
  })),
]

const fuse = new Fuse(allItems, {
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'subtitle', weight: 0.3 },
    { name: 'tags', weight: 0.2 },
  ],
  threshold: 0.4,
  includeScore: true,
})

interface Props {
  open: boolean
  onClose: () => void
}

export default function CommandPalette({ open, onClose }: Props) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  // Open with Cmd+K / Ctrl+K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        if (open) {
          onClose()
        } else {
          // trigger open from parent via the TopNav button
          // here we just ensure it closes when already open
        }
      }
      if (e.key === 'Escape' && open) {
        onClose()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  // Update results when query changes
  useEffect(() => {
    if (!query.trim()) {
      setResults(allItems.slice(0, 8))
    } else {
      const found = fuse.search(query).map(r => r.item)
      setResults(found.slice(0, 10))
    }
    setActiveIndex(0)
  }, [query])

  const navigate = useCallback(
    (slug: string) => {
      router.push(slug)
      onClose()
    },
    [router, onClose]
  )

  // Keyboard navigation
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex(i => Math.min(i + 1, results.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex(i => Math.max(i - 1, 0))
      } else if (e.key === 'Enter' && results[activeIndex]) {
        navigate(results[activeIndex].slug)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, results, activeIndex, navigate])

  // Scroll active item into view
  useEffect(() => {
    const el = listRef.current?.children[activeIndex] as HTMLElement | undefined
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const modules = results.filter(r => r.type === 'module')
  const guideResults = results.filter(r => r.type === 'guide')

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[60]"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[10vh] z-[70] w-full max-w-xl -translate-x-1/2"
            style={{ padding: '0 16px' }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: '#111827',
                border: '1px solid rgba(255,255,255,0.10)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.7)',
              }}
            >
              {/* Search input */}
              <div
                className="flex items-center gap-3 px-4 py-3.5"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
              >
                <Search size={16} className="text-[var(--text-3)] flex-shrink-0" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Pesquisar módulos, guias, conceitos..."
                  className="flex-1 bg-transparent text-[var(--text)] placeholder:text-[var(--text-3)] text-[15px] outline-none"
                />
                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="text-[11px] text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors px-1.5 py-0.5 rounded"
                    style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    esc
                  </button>
                )}
              </div>

              {/* Results */}
              <div ref={listRef} className="max-h-[60vh] overflow-y-auto py-2">
                {results.length === 0 && (
                  <p className="text-center text-[13px] text-[var(--text-3)] py-8">
                    Nenhum resultado para &ldquo;{query}&rdquo;
                  </p>
                )}

                {!query && (
                  <p className="text-[11px] text-[var(--text-3)] uppercase tracking-widest font-medium px-4 pb-1 pt-1">
                    Módulos
                  </p>
                )}

                {query && modules.length > 0 && (
                  <p className="text-[11px] text-[var(--text-3)] uppercase tracking-widest font-medium px-4 pb-1 pt-1">
                    Módulos
                  </p>
                )}

                {modules.map(item => {
                  const globalIdx = results.indexOf(item)
                  return (
                    <ResultRow
                      key={item.id}
                      item={item}
                      isActive={globalIdx === activeIndex}
                      onHover={() => setActiveIndex(globalIdx)}
                      onClick={() => navigate(item.slug)}
                    />
                  )
                })}

                {guideResults.length > 0 && (
                  <p className="text-[11px] text-[var(--text-3)] uppercase tracking-widest font-medium px-4 pb-1 pt-3">
                    Guias
                  </p>
                )}

                {guideResults.map(item => {
                  const globalIdx = results.indexOf(item)
                  return (
                    <ResultRow
                      key={item.id}
                      item={item}
                      isActive={globalIdx === activeIndex}
                      onHover={() => setActiveIndex(globalIdx)}
                      onClick={() => navigate(item.slug)}
                    />
                  )
                })}
              </div>

              {/* Footer */}
              <div
                className="flex items-center justify-between px-4 py-2.5"
                style={{
                  borderTop: '1px solid rgba(255,255,255,0.06)',
                  background: 'rgba(0,0,0,0.2)',
                }}
              >
                <div className="flex items-center gap-3 text-[11px] text-[var(--text-3)]">
                  <span className="flex items-center gap-1">
                    <BookOpen size={10} /> Guias
                  </span>
                  <span className="flex items-center gap-1">
                    <Hash size={10} /> Módulos
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-[var(--text-3)]">
                  <kbd className="px-1 py-0.5 rounded text-[10px]" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>↑↓</kbd>
                  <span>navegar</span>
                  <kbd className="px-1 py-0.5 rounded text-[10px]" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>↵</kbd>
                  <span>abrir</span>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function ResultRow({
  item,
  isActive,
  onHover,
  onClick,
}: {
  item: SearchResult
  isActive: boolean
  onHover: () => void
  onClick: () => void
}) {
  return (
    <button
      className="w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors"
      style={{
        background: isActive ? 'rgba(255,255,255,0.06)' : 'transparent',
      }}
      onMouseEnter={onHover}
      onClick={onClick}
    >
      <span
        className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-base"
        style={{
          background: item.color
            ? `${item.color}18`
            : 'rgba(255,255,255,0.06)',
          border: `1px solid ${item.color ? `${item.color}25` : 'rgba(255,255,255,0.08)'}`,
        }}
      >
        {item.emoji}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[14px] text-[var(--text)] font-medium truncate">
          {item.title}
        </div>
        <div className="text-[12px] text-[var(--text-3)] truncate mt-0.5">
          {item.subtitle}
        </div>
      </div>
      {isActive && (
        <ArrowRight size={14} className="flex-shrink-0 text-[var(--text-3)]" />
      )}
    </button>
  )
}
