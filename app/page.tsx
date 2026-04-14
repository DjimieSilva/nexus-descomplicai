'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { MODULES, HUB, type NexusModule } from '@/lib/modules'
import TopNav from '@/components/nav/TopNav'

const VB_W = 800
const VB_H = 600

function pct(p: number, max: number) {
  return (p / 100) * max
}

// ─── Hub Node ──────────────────────────────────────────────────────────────────
function HubNode() {
  const cx = pct(HUB.x, VB_W)
  const cy = pct(HUB.y, VB_H)

  return (
    <g>
      {/* Outer pulse rings */}
      {[80, 60, 44].map((r, i) => (
        <circle
          key={r}
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="rgba(139,92,246,0.12)"
          strokeWidth={1}
          style={{
            animation: `pulse-ring ${3 + i * 0.8}s ease-in-out infinite`,
            animationDelay: `${i * 0.6}s`,
          }}
        />
      ))}

      {/* Hub circle */}
      <circle
        cx={cx}
        cy={cy}
        r={36}
        fill="url(#hubGrad)"
        stroke="rgba(139,92,246,0.35)"
        strokeWidth={1.5}
      />

      {/* Brain emoji via foreignObject */}
      <foreignObject x={cx - 20} y={cy - 20} width={40} height={40}>
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '24px',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          🧠
        </div>
      </foreignObject>
    </g>
  )
}

// ─── Edge lines ───────────────────────────────────────────────────────────────
function GraphEdges({ hoveredId }: { hoveredId: string | null }) {
  const hx = pct(HUB.x, VB_W)
  const hy = pct(HUB.y, VB_H)

  return (
    <g>
      {MODULES.map(mod => {
        const nx = pct(mod.x, VB_W)
        const ny = pct(mod.y, VB_H)
        const isHovered = hoveredId === mod.id

        return (
          <line
            key={mod.id}
            x1={hx}
            y1={hy}
            x2={nx}
            y2={ny}
            stroke={mod.color}
            strokeOpacity={isHovered ? 0.5 : 0.15}
            strokeWidth={isHovered ? 1.5 : 1}
            strokeDasharray="6 4"
            className="animate-dash"
            style={{
              transition: 'stroke-opacity 0.2s, stroke-width 0.2s',
            }}
          />
        )
      })}
    </g>
  )
}

// ─── Module Node ──────────────────────────────────────────────────────────────
interface NodeProps {
  mod: NexusModule
  onHover: (id: string | null) => void
  onTooltipPos: (pos: { x: number; y: number; mod: NexusModule } | null) => void
  isHovered: boolean
  svgRef: React.RefObject<SVGSVGElement | null>
}

function ModuleNode({ mod, onHover, onTooltipPos, isHovered, svgRef }: NodeProps) {
  const cx = pct(mod.x, VB_W)
  const cy = pct(mod.y, VB_H)
  const router = useRouter()

  const handleMouseEnter = (e: React.MouseEvent) => {
    onHover(mod.id)
    if (svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect()
      const scaleX = svgRect.width / VB_W
      const scaleY = svgRect.height / VB_H
      onTooltipPos({
        x: cx * scaleX + svgRect.left,
        y: cy * scaleY + svgRect.top,
        mod,
      })
    }
  }

  const handleMouseLeave = () => {
    onHover(null)
    onTooltipPos(null)
  }

  return (
    <g
      className="cursor-pointer"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => router.push(mod.slug)}
      style={{
        transform: `translate(${cx}px, ${cy}px) scale(${isHovered ? 1.15 : 1})`,
        transformOrigin: `${cx}px ${cy}px`,
        transition: 'transform 0.18s cubic-bezier(0.16,1,0.3,1)',
      }}
    >
      {/* Glow when hovered */}
      {isHovered && (
        <circle
          cx={0}
          cy={0}
          r={34}
          fill={mod.color}
          fillOpacity={0.1}
          style={{ transform: `translate(${cx}px, ${cy}px)` }}
        />
      )}

      {/* Main circle */}
      <circle
        cx={cx}
        cy={cy}
        r={26}
        fill={mod.colorSubtle}
        stroke={mod.colorBorder}
        strokeWidth={1}
        style={{
          filter: isHovered ? `drop-shadow(0 0 12px ${mod.color}55)` : 'none',
        }}
      />

      {/* Emoji */}
      <foreignObject x={cx - 12} y={cy - 14} width={24} height={24}>
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          {mod.emoji}
        </div>
      </foreignObject>

      {/* Label below */}
      <text
        x={cx}
        y={cy + 36}
        textAnchor="middle"
        fontSize={8}
        fill="rgba(255,255,255,0.55)"
        fontFamily="-apple-system, Inter, Segoe UI, sans-serif"
        fontWeight="500"
      >
        {mod.label}
      </text>

      {/* "NEW" badge */}
      {mod.isNew && (
        <g>
          <rect
            x={cx + 14}
            y={cy - 26}
            width={18}
            height={9}
            rx={4}
            fill={mod.color}
            fillOpacity={0.9}
          />
          <text
            x={cx + 23}
            y={cy - 19}
            textAnchor="middle"
            fontSize={5.5}
            fill="white"
            fontFamily="-apple-system, Inter, Segoe UI, sans-serif"
            fontWeight="700"
            letterSpacing="0.5"
          >
            NEW
          </text>
        </g>
      )}
    </g>
  )
}

// ─── Tooltip ──────────────────────────────────────────────────────────────────
function NodeTooltip({
  data,
}: {
  data: { x: number; y: number; mod: NexusModule } | null
}) {
  return (
    <AnimatePresence>
      {data && (
        <motion.div
          key={data.mod.id}
          initial={{ opacity: 0, scale: 0.92, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 4 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed z-30"
          style={{
            left: data.x,
            top: data.y - 10,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div
            className="w-52 p-3 rounded-xl"
            style={{
              background: 'rgba(17,24,39,0.96)',
              border: `1px solid ${data.mod.colorBorder}`,
              backdropFilter: 'blur(20px)',
              boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px ${data.mod.color}15`,
            }}
          >
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-base">{data.mod.emoji}</span>
              <span
                className="text-[13px] font-semibold"
                style={{ color: data.mod.color }}
              >
                {data.mod.label}
              </span>
              {data.mod.count && (
                <span
                  className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full"
                  style={{
                    background: `${data.mod.color}18`,
                    color: data.mod.color,
                    border: `1px solid ${data.mod.color}25`,
                  }}
                >
                  {data.mod.count}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[var(--text-3)] leading-relaxed">
              {data.mod.description}
            </p>
            <div
              className="mt-2 pt-2 flex items-center gap-1 text-[10px]"
              style={{
                borderTop: `1px solid rgba(255,255,255,0.06)`,
                color: data.mod.color,
              }}
            >
              <span>Abrir módulo</span>
              <span>→</span>
            </div>
          </div>
          {/* Arrow */}
          <div
            className="absolute left-1/2 -translate-x-1/2 -bottom-[5px] w-2.5 h-2.5 rotate-45"
            style={{
              background: 'rgba(17,24,39,0.96)',
              border: `1px solid ${data.mod.colorBorder}`,
              borderTop: 'none',
              borderLeft: 'none',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// ─── Mobile Module Strip ───────────────────────────────────────────────────────
function MobileStrip() {
  const router = useRouter()
  return (
    <div className="md:hidden pb-6 pt-2">
      <div className="flex gap-3 overflow-x-auto px-4 pb-2 scrollbar-hide" style={{ scrollSnapType: 'x mandatory' }}>
        {MODULES.map(mod => (
          <button
            key={mod.id}
            onClick={() => router.push(mod.slug)}
            className="flex-shrink-0 flex flex-col items-center gap-1.5 w-[72px] scroll-snap-align-start"
          >
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl relative"
              style={{
                background: mod.colorSubtle,
                border: `1px solid ${mod.colorBorder}`,
              }}
            >
              {mod.emoji}
              {mod.isNew && (
                <span
                  className="absolute -top-1 -right-1 text-[8px] font-bold px-1 py-0.5 rounded-full"
                  style={{ background: mod.color, color: 'white' }}
                >
                  NEW
                </span>
              )}
            </div>
            <span className="text-[10px] text-[var(--text-3)] text-center leading-tight">
              {mod.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [tooltipData, setTooltipData] = useState<{
    x: number
    y: number
    mod: NexusModule
  } | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: 'var(--bg)' }}
    >
      {/* Animated keyframes for pulse rings */}
      <style>{`
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 0.6; transform: scale(1.04); }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <TopNav />

      <main className="flex-1 flex flex-col">
        {/* Graph canvas — takes most of the viewport */}
        <div className="relative flex-1 min-h-[calc(100vh-52px)] flex flex-col">

          {/* Ambient background gradients */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute"
              style={{
                width: '60vw',
                height: '60vw',
                top: '-20vw',
                left: '-10vw',
                background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)',
                borderRadius: '50%',
              }}
            />
            <div
              className="absolute"
              style={{
                width: '50vw',
                height: '50vw',
                bottom: '-10vw',
                right: '-10vw',
                background: 'radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 65%)',
                borderRadius: '50%',
              }}
            />
            <div
              className="absolute"
              style={{
                width: '40vw',
                height: '40vw',
                top: '30%',
                left: '50%',
                transform: 'translateX(-50%)',
                background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)',
                borderRadius: '50%',
              }}
            />
          </div>

          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 text-center pt-8 pb-2 px-4 pointer-events-none"
          >
            <h1
              className="text-[42px] md:text-[56px] lg:text-[68px] font-black tracking-[0.2em] leading-none"
              style={{
                background: 'var(--grad-text)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              NEXUS
            </h1>
            <p className="mt-2 text-[14px] md:text-[15px] text-[var(--text-3)] max-w-sm mx-auto leading-relaxed">
              O hub de inteligência artificial em português. Explora os módulos abaixo.
            </p>
          </motion.div>

          {/* SVG Graph — hidden on mobile, shown on md+ */}
          <div className="hidden md:flex flex-1 items-center justify-center px-4 pb-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full max-w-4xl"
              style={{ aspectRatio: `${VB_W} / ${VB_H}` }}
            >
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                className="w-full h-full"
                style={{ overflow: 'visible' }}
              >
                <defs>
                  <radialGradient id="hubGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(99,102,241,0.35)" />
                    <stop offset="100%" stopColor="rgba(139,92,246,0.20)" />
                  </radialGradient>
                </defs>

                {/* Edges first (below nodes) */}
                <GraphEdges hoveredId={hoveredId} />

                {/* Hub */}
                <HubNode />

                {/* Module nodes */}
                {MODULES.map(mod => (
                  <ModuleNode
                    key={mod.id}
                    mod={mod}
                    onHover={setHoveredId}
                    onTooltipPos={setTooltipData}
                    isHovered={hoveredId === mod.id}
                    svgRef={svgRef}
                  />
                ))}
              </svg>
            </motion.div>
          </div>

          {/* Mobile strip */}
          <MobileStrip />
        </div>
      </main>

      {/* Tooltip rendered outside SVG so it can overflow */}
      <NodeTooltip data={tooltipData} />
    </div>
  )
}
