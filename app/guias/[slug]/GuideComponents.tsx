'use client'

import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

export function H2({ children, id }: { children: ReactNode; id: string }) {
  return (
    <h2 id={id} className="mb-4 mt-14 scroll-mt-24 text-[1.4rem] font-bold tracking-tight text-white/95 first:mt-0">
      {children}
    </h2>
  )
}

export function H3({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <h3 id={id} className="mb-3 mt-8 scroll-mt-24 text-lg font-semibold text-white/90">
      {children}
    </h3>
  )
}

export function P({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-[15px] leading-[1.75] text-white/55">{children}</p>
}

export function UL({ children }: { children: ReactNode }) {
  return <ul className="mb-4 ml-5 list-disc space-y-2 text-[15px] leading-[1.75] text-white/55 marker:text-white/20">{children}</ul>
}

export function OL({ children }: { children: ReactNode }) {
  return <ol className="mb-4 ml-5 list-decimal space-y-2 text-[15px] leading-[1.75] text-white/55 marker:text-white/25">{children}</ol>
}

export function LI({ children }: { children: ReactNode }) {
  return <li>{children}</li>
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white/85">{children}</strong>
}

export function PromptBlock({ label, children }: { label?: string; children: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(children) } catch { /* fallback */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
      {label && (
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2">
          <span className="text-xs font-semibold text-white/50">{label}</span>
        </div>
      )}
      <div className="relative">
        <pre className="overflow-x-auto p-4 font-mono text-sm leading-relaxed text-white/65 whitespace-pre-wrap">{children}</pre>
        <button onClick={handleCopy} className="absolute right-3 top-3 rounded-lg border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-white/40 opacity-0 transition-all hover:bg-white/[0.08] hover:text-white/70 group-hover:opacity-100">
          {copied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
    </div>
  )
}

export function TryThis({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="my-6 rounded-xl border border-emerald-500/15 bg-emerald-500/[0.06] p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-sm">🧪</span>
        <span className="text-sm font-bold text-emerald-400">Experimenta isto</span>
      </div>
      <div className="text-sm leading-relaxed text-emerald-300/70">{children}</div>
    </motion.div>
  )
}

export function CommonMistake({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="my-6 rounded-xl border border-amber-500/15 bg-amber-500/[0.06] p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-sm">⚠️</span>
        <span className="text-sm font-bold text-amber-400">Erro comum</span>
      </div>
      <div className="text-sm leading-relaxed text-amber-300/70">{children}</div>
    </motion.div>
  )
}

export function Tip({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="my-6 rounded-xl border border-blue-500/15 bg-blue-500/[0.06] p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/15 text-sm">💡</span>
        <span className="text-sm font-bold text-blue-400">Dica</span>
      </div>
      <div className="text-sm leading-relaxed text-blue-300/70">{children}</div>
    </motion.div>
  )
}

export function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div className="mb-6 flex gap-4">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/20">{number}</div>
      <div className="flex-1 pt-0.5">
        <h4 className="mb-1 text-[15px] font-semibold text-white/85">{title}</h4>
        <div className="text-sm leading-relaxed text-white/50">{children}</div>
      </div>
    </div>
  )
}

export function ComparisonTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/[0.06]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.06] bg-white/[0.03]">
            {headers.map((h, i) => <th key={i} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white/60">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri} className="border-b border-white/[0.04] last:border-0">
              {row.map((cell, ci) => <td key={ci} className={`px-4 py-3 text-[13px] leading-relaxed ${ci === 0 ? 'font-medium text-white/70' : 'text-white/45'}`}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Divider() {
  return <hr className="my-10 border-white/[0.06]" />
}
