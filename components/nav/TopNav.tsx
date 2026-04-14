'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, ExternalLink } from 'lucide-react'
import CommandPalette from './CommandPalette'

export default function TopNav() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  return (
    <>
      <header
        className="sticky top-0 z-50 h-[52px] flex items-center px-4 md:px-6"
        style={{
          background: 'rgba(11,17,32,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="flex items-center justify-between w-full max-w-7xl mx-auto gap-3">
          {/* Left: Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <span
              className="text-lg font-bold tracking-widest"
              style={{
                background: 'var(--grad-text)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              NEXUS
            </span>
            <span className="hidden sm:block text-[11px] text-[var(--text-3)] font-medium">
              by Descomplicai
            </span>
          </Link>

          {/* Center: Search trigger */}
          <button
            onClick={() => setPaletteOpen(true)}
            className="flex items-center gap-2 h-8 px-3 rounded-lg flex-1 max-w-xs md:max-w-sm transition-colors group"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
            }}
            onMouseEnter={e => {
              ;(e.currentTarget as HTMLButtonElement).style.borderColor =
                'var(--border-hover)'
            }}
            onMouseLeave={e => {
              ;(e.currentTarget as HTMLButtonElement).style.borderColor =
                'var(--border)'
            }}
          >
            <Search size={13} className="text-[var(--text-3)]" />
            <span className="text-[13px] text-[var(--text-3)] flex-1 text-left">
              Pesquisar...
            </span>
            <kbd className="hidden sm:flex items-center gap-0.5 text-[10px] text-[var(--text-3)] font-mono">
              <span>⌘K</span>
            </kbd>
          </button>

          {/* Right: External link */}
          <a
            href="https://descomplicai.pt"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[13px] text-[var(--text-3)] hover:text-[var(--text-2)] transition-colors flex-shrink-0"
          >
            <span className="hidden sm:block">descomplicai.pt</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
