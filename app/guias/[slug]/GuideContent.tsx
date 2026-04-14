'use client'

import dynamic from 'next/dynamic'

const contentMap: Record<string, React.ComponentType> = {
  'chatgpt-101': dynamic(() => import('../chatgpt-101/content')),
  'claude-guia-completo': dynamic(() => import('../claude-guia-completo/content')),
  'gemini-google': dynamic(() => import('../gemini-google/content')),
  'prompting-101': dynamic(() => import('../prompting-101/content')),
  'prompting-avancado': dynamic(() => import('../prompting-avancado/content')),
  'ia-no-trabalho': dynamic(() => import('../ia-no-trabalho/content')),
  'ia-para-marketing': dynamic(() => import('../ia-para-marketing/content')),
  'ia-para-escrita': dynamic(() => import('../ia-para-escrita/content')),
  'automatizacoes': dynamic(() => import('../automatizacoes/content')),
  'ia-etica-seguranca': dynamic(() => import('../ia-etica-seguranca/content')),
  'erros-comuns': dynamic(() => import('../erros-comuns/content')),
  'comparacao-modelos': dynamic(() => import('../comparacao-modelos/content')),
  'copywriting-ia': dynamic(() => import('../copywriting-ia/content')),
  'ia-para-imagens': dynamic(() => import('../ia-para-imagens/content')),
  'email-marketing-ia': dynamic(() => import('../email-marketing-ia/content')),
  'analise-dados-ia': dynamic(() => import('../analise-dados-ia/content')),
  'emails-profissionais-ia': dynamic(() => import('../emails-profissionais-ia/content')),
  'blog-artigos-ia': dynamic(() => import('../blog-artigos-ia/content')),
  'escrita-criativa-ia': dynamic(() => import('../escrita-criativa-ia/content')),
  'revisao-textos-ia': dynamic(() => import('../revisao-textos-ia/content')),
}

export default function GuideContent({ slug }: { slug: string }) {
  const Component = contentMap[slug]
  if (!Component) return <p className="text-white/50">Conteúdo não encontrado.</p>
  return <Component />
}
