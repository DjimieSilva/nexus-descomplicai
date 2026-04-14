'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

interface ModuleHeaderProps {
  emoji: string
  /** Primary title prop */
  title?: string
  /** Alias for title — kept for compatibility */
  label?: string
  description: string
  color: string
  colorSubtle?: string
  count?: string
  backHref?: string
  backLabel?: string
  children?: React.ReactNode
}

export default function ModuleHeader({
  emoji,
  title,
  label,
  description,
  color,
  colorSubtle,
  count,
  backHref = '/',
  backLabel = 'NEXUS',
  children,
}: ModuleHeaderProps) {
  const heading = title ?? label ?? ''
  const subtleBg = colorSubtle ?? `${color}1a`
  return (
    <div className="relative overflow-hidden">
      {/* Background glow */}
        <div
          className="absolute inset-0 opacity-[0.06] blur-[80px] pointer-events-none"
          style={{ background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${color}, transparent)` }}
        />


      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-10">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors mb-8 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            {backLabel}
          </Link>
        </motion.div>

        {/* Header content */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-start gap-5"
        >
          {/* Emoji icon */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shrink-0"
            style={{ background: subtleBg, border: `1px solid ${color}30` }}
          >
            {emoji}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">{heading}</h1>
              {count && (
                <span
                  className="text-xs font-medium px-2.5 py-1 rounded-full"
                  style={{ background: subtleBg, color, border: `1px solid ${color}30` }}
                >
                  {count}
                </span>
              )}
            </div>
            <p className="text-[var(--text-2)] text-base leading-relaxed max-w-2xl">{description}</p>
          </div>
        </motion.div>

        {/* Optional children (filters, search, etc.) */}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8"
          >
            {children}
          </motion.div>
        )}
      </div>
    </div>
  )
}
