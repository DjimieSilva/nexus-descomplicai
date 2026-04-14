'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import { faqs, type FAQ } from '@/lib/data/faq'

const ACCENT = '#EF4444'
const ACCENT_SUBTLE = 'rgba(239,68,68,0.12)'

const ALL_CATEGORIES = ['Todos', 'Básico', 'Ferramentas', 'Segurança', 'Trabalho', 'Técnico'] as const

function AccordionItem({ faq, index, isOpen, onToggle }: {
  faq: FAQ
  index: number
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className={[
        'relative rounded-xl border overflow-hidden transition-all duration-200',
        isOpen
          ? 'bg-[var(--surface-hover)] border-[var(--border-hover)]'
          : 'bg-[var(--surface)] border-[var(--border)] hover:border-[var(--border-hover)] hover:bg-[var(--surface-hover)]',
      ].join(' ')}
    >
      {/* Left accent when open */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[2px] transition-opacity duration-200"
        style={{ background: ACCENT, opacity: isOpen ? 1 : 0 }}
      />

      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 p-5 text-left pl-6"
        aria-expanded={isOpen ? 'true' : 'false'}
      >
        <span
          className="text-xs font-bold px-2 py-0.5 rounded-md mt-0.5 shrink-0"
          style={{ background: ACCENT_SUBTLE, color: ACCENT }}
        >
          {faq.category}
        </span>
        <span className="flex-1 font-medium text-[var(--text)] leading-snug">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="shrink-0 mt-0.5"
        >
          <ChevronDown className="w-4 h-4 text-[var(--text-3)]" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pl-6 ml-[calc(2rem+1rem)]">
              <p className="text-sm text-[var(--text-2)] leading-relaxed">{faq.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FaqPage() {
  const [activeCategory, setActiveCategory] = useState<string>('Todos')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filtered = useMemo(() => {
    if (activeCategory === 'Todos') return faqs
    return faqs.filter(f => f.category === activeCategory)
  }, [activeCategory])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: faqs.length }
    for (const faq of faqs) {
      counts[faq.category] = (counts[faq.category] ?? 0) + 1
    }
    return counts
  }, [])

  function handleToggle(i: number) {
    setOpenIndex(prev => (prev === i ? null : i))
  }

  function handleCategoryChange(cat: string) {
    setActiveCategory(cat)
    setOpenIndex(null)
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <ModuleHeader
        emoji="💬"
        title="FAQ"
        description="28 perguntas frequentes sobre Inteligência Artificial respondidas de forma clara e directa em português."
        color={ACCENT}
        colorSubtle={ACCENT_SUBTLE}
        count={`${faqs.length} perguntas`}
      >
        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map(cat => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={[
                  'flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-150',
                  active
                    ? 'text-white'
                    : 'text-[var(--text-2)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hover)] hover:text-[var(--text)]',
                ].join(' ')}
                style={active ? { background: ACCENT } : {}}
              >
                {cat}
                <span
                  className={[
                    'text-xs px-1.5 py-0.5 rounded-md',
                    active ? 'bg-white/20 text-white' : 'bg-[var(--surface-active)] text-[var(--text-3)]',
                  ].join(' ')}
                >
                  {categoryCounts[cat] ?? 0}
                </span>
              </button>
            )
          })}
        </div>
      </ModuleHeader>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="space-y-3"
          >
            {filtered.map((faq, i) => (
              <AccordionItem
                key={`${faq.question}-${i}`}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => handleToggle(i)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}
