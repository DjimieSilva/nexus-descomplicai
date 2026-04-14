import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  accent?: string
}

export default function GlassCard({ children, className, hover = false, accent }: GlassCardProps) {
  return (
    <div
      className={cn(
        'relative rounded-2xl',
        'bg-[var(--surface)] backdrop-blur-[20px]',
        'border border-[var(--border)]',
        hover && 'transition-all duration-200 hover:bg-[var(--surface-hover)] hover:border-[var(--border-hover)]',
        className
      )}
      style={accent ? { '--mod-color': accent } as React.CSSProperties : undefined}
    >
      {accent && (
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl"
          style={{ background: accent }}
        />
      )}
      {children}
    </div>
  )
}
