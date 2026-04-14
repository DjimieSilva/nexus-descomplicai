'use client'

import { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import { glossaryTerms, type GlossaryTerm } from '@/lib/data/glossary'

const ACCENT = '#F59E0B'
const ACCENT_SUBTLE = 'rgba(245,158,11,0.12)'

function TermCard({ term, index }: { term: GlossaryTerm; index: number }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-xl bg-[var(--surface)] border border-[var(--border)] overflow-hidden transition-all duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]"
    >
      {/* top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: ACCENT, opacity: 0.6 }} />

      <div className="p-4">
        {/* Term name row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span className="font-semibold text-[var(--text)] text-base">{term.term}</span>
            {term.termEn && (
              <span className="ml-2 text-xs text-[var(--text-3)] font-normal">{term.termEn}</span>
            )}
          </div>
          <button
            onClick={() => setExpanded(v => !v)}
            className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[var(--text-3)] hover:text-[var(--text-2)] hover:bg-[var(--surface-active)] transition-all"
            aria-label={expanded ? 'Colapsar' : 'Expandir exemplo'}
          >
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="text-xs leading-none select-none"
            >
              ▾
            </motion.span>
          </button>
        </div>

        {/* Definition */}
        <p className="text-sm text-[var(--text-2)] leading-relaxed">{term.definition}</p>

        {/* Collapsible example */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div
                className="rounded-lg p-3 text-sm text-[var(--text-2)] leading-relaxed"
                style={{ background: ACCENT_SUBTLE, borderLeft: `2px solid ${ACCENT}` }}
              >
                <span className="text-xs font-medium uppercase tracking-wider" style={{ color: ACCENT }}>
                  Exemplo
                </span>
                <p className="mt-1">{term.example}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function GlossarioPage() {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const filtered = useMemo(() => {
    if (!query.trim()) return glossaryTerms
    const q = query.toLowerCase()
    return glossaryTerms.filter(
      t =>
        t.term.toLowerCase().includes(q) ||
        (t.termEn?.toLowerCase().includes(q) ?? false) ||
        t.definition.toLowerCase().includes(q)
    )
  }, [query])

  // Group by first letter
  const grouped = useMemo(() => {
    const map: Record<string, GlossaryTerm[]> = {}
    for (const term of filtered) {
      const letter = term.term[0].toUpperCase()
      if (!map[letter]) map[letter] = []
      map[letter].push(term)
    }
    return Object.entries(map).sort(([a], [b]) => a.localeCompare(b))
  }, [filtered])

  const letters = useMemo(() => grouped.map(([l]) => l), [grouped])

  const allLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

  function scrollToLetter(letter: string) {
    const el = document.getElementById(`letter-${letter}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <ModuleHeader
        emoji="📖"
        title="Glossário AI"
        description="53 termos de Inteligência Artificial explicados em português com exemplos reais. Clica em qualquer termo para ver o exemplo."
        color={ACCENT}
        colorSubtle={ACCENT_SUBTLE}
        count={`${glossaryTerms.length} termos`}
      >
        {/* Search */}
        <div className="relative max-w-lg">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-3)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Pesquisar termos..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text)] placeholder-[var(--text-3)] focus:outline-none focus:border-[var(--border-hover)] focus:bg-[var(--surface-hover)] transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Limpar pesquisa"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </ModuleHeader>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-24">
        {/* A-Z Alphabet nav — sticky */}
        {!query && (
          <div className="sticky top-0 z-10 bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--border)] py-3 mb-8 -mx-4 sm:-mx-6 px-4 sm:px-6">
            <div className="flex flex-wrap gap-1">
              {allLetters.map(letter => {
                const active = letters.includes(letter)
                return (
                  <button
                    key={letter}
                    onClick={() => active && scrollToLetter(letter)}
                    disabled={!active}
                    className={[
                      'w-7 h-7 rounded-lg text-xs font-medium transition-all',
                      active
                        ? 'text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] cursor-pointer'
                        : 'text-[var(--text-3)] opacity-30 cursor-default',
                    ].join(' ')}
                    style={active ? { color: ACCENT } : {}}
                  >
                    {letter}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Results count when searching */}
        {query && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm text-[var(--text-3)] mb-6"
          >
            {filtered.length === 0
              ? 'Nenhum termo encontrado'
              : `${filtered.length} termo${filtered.length !== 1 ? 's' : ''} encontrado${filtered.length !== 1 ? 's' : ''}`}
          </motion.p>
        )}

        {/* Grouped terms */}
        {grouped.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-[var(--text-3)]"
          >
            <p className="text-4xl mb-3">🔍</p>
            <p>Nenhum termo corresponde a &ldquo;{query}&rdquo;</p>
          </motion.div>
        ) : (
          <div className="space-y-10">
            {grouped.map(([letter, terms]) => (
              <section key={letter} id={`letter-${letter}`} className="scroll-mt-20">
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="text-2xl font-bold w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ color: ACCENT, background: ACCENT_SUBTLE }}
                  >
                    {letter}
                  </span>
                  <div className="flex-1 h-px bg-[var(--border)]" />
                  <span className="text-xs text-[var(--text-3)]">{terms.length}</span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {terms.map((term, i) => (
                    <TermCard key={term.term} term={term} index={i} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
