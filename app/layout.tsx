import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: {
    default: 'NEXUS — Hub de Conhecimento AI | Descomplicai',
    template: '%s | NEXUS by Descomplicai',
  },
  description:
    'O hub completo de inteligência artificial em português. 20 guias, 53 termos, 49 prompt templates, ferramentas interativas, plataforma MENTE e muito mais.',
  metadataBase: new URL('https://nexus.descomplicai.pt'),
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    siteName: 'NEXUS by Descomplicai',
  },
  keywords: ['inteligência artificial', 'AI', 'ChatGPT', 'Claude', 'Gemini', 'prompt', 'aprender IA', 'Portugal'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt" className={inter.variable}>
      <body className="bg-[var(--bg)] text-[var(--text)] antialiased">
        {children}
      </body>
    </html>
  )
}
