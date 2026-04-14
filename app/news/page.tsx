'use client'

import { useState } from 'react'
import Link from 'next/link'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

type Category = 'Tudo' | 'Modelos' | 'Ferramentas' | 'Investigação' | 'Portugal'

interface NewsItem {
  id: number
  title: string
  summary: string
  source: string
  sourceColor: string
  category: Category
  date: string
  readTime: string
  url: string
  isNew?: boolean
}

const NEWS: NewsItem[] = [
  {
    id: 1,
    title: 'OpenAI lança GPT-5 com raciocínio multi-etapa nativo',
    summary: 'O novo modelo da OpenAI integra chain-of-thought de forma transparente, permitindo raciocínio complexo sem prompts especiais. Melhorias significativas em matemática avançada e programação.',
    source: 'OpenAI',
    sourceColor: '#10A37F',
    category: 'Modelos',
    date: '12 Abr 2026',
    readTime: '4 min',
    url: 'https://openai.com',
    isNew: true,
  },
  {
    id: 2,
    title: 'Anthropic anuncia Claude 4 com janela de contexto de 5M tokens',
    summary: 'A nova versão do Claude consegue processar livros inteiros, bases de código completas e repositórios de documentos numa única chamada. Disponível via API a partir de maio.',
    source: 'Anthropic',
    sourceColor: '#D97706',
    category: 'Modelos',
    date: '10 Abr 2026',
    readTime: '3 min',
    url: 'https://anthropic.com',
    isNew: true,
  },
  {
    id: 3,
    title: 'Google DeepMind apresenta AlphaFold 3 para moléculas orgânicas complexas',
    summary: 'A terceira versão do AlphaFold expande a previsão de estruturas proteicas para incluir moléculas orgânicas pequenas, abrindo novas possibilidades para a descoberta de fármacos.',
    source: 'Google',
    sourceColor: '#4285F4',
    category: 'Investigação',
    date: '9 Abr 2026',
    readTime: '5 min',
    url: 'https://deepmind.google',
  },
  {
    id: 4,
    title: 'Portugal lança estratégia nacional de IA 2026–2030 com €400M',
    summary: 'O governo português apresentou o plano nacional de inteligência artificial, com foco em PMEs, saúde pública e administração digital. O financiamento inclui verbas europeias do PRR.',
    source: 'Gov PT',
    sourceColor: '#EF4444',
    category: 'Portugal',
    date: '8 Abr 2026',
    readTime: '6 min',
    url: 'https://portugal.gov.pt',
  },
  {
    id: 5,
    title: 'Cursor AI ultrapassa 2M de utilizadores activos com agentes de código',
    summary: 'O IDE baseado em IA atingiu um novo marco. A funcionalidade de agentes autónomos permite que o modelo escreva, teste e corrija código sem intervenção humana em ciclos completos.',
    source: 'Cursor',
    sourceColor: '#8B5CF6',
    category: 'Ferramentas',
    date: '7 Abr 2026',
    readTime: '3 min',
    url: 'https://cursor.sh',
  },
  {
    id: 6,
    title: 'Mistral AI levanta €600M e lança modelo open-source Mistral Large 3',
    summary: 'A startup francesa continua a apostar no open-source como diferencial competitivo. O Mistral Large 3 rivaliza com GPT-4o em benchmarks de raciocínio com apenas 70B parâmetros.',
    source: 'Mistral',
    sourceColor: '#FF6B35',
    category: 'Modelos',
    date: '6 Abr 2026',
    readTime: '4 min',
    url: 'https://mistral.ai',
  },
  {
    id: 7,
    title: 'Startup portuguesa Unbabel integra IA generativa em pipeline de tradução',
    summary: 'A empresa lisboeta combina LLMs com tradutores humanos para oferecer traduções de qualidade editorial a custos 60% menores. Parceria com 3 grandes grupos de media europeus anunciada.',
    source: 'Unbabel',
    sourceColor: '#06B6D4',
    category: 'Portugal',
    date: '5 Abr 2026',
    readTime: '3 min',
    url: 'https://unbabel.com',
  },
  {
    id: 8,
    title: 'Meta lança Llama 4 com capacidades multimodais nativas',
    summary: 'O novo modelo open-source da Meta integra visão, áudio e texto num único modelo unificado. O Llama 4 Scout, versão menor, pode correr em hardware consumer-grade com aceleração MPS.',
    source: 'Meta',
    sourceColor: '#0668E1',
    category: 'Modelos',
    date: '4 Abr 2026',
    readTime: '5 min',
    url: 'https://ai.meta.com',
  },
  {
    id: 9,
    title: 'Perplexity AI lança modo "Deep Research" para análises de mercado',
    summary: 'O motor de pesquisa baseado em IA apresenta capacidade de investigação autónoma que compila relatórios de 20+ páginas em menos de 3 minutos, citando fontes primárias verificadas.',
    source: 'Perplexity',
    sourceColor: '#20B2AA',
    category: 'Ferramentas',
    date: '3 Abr 2026',
    readTime: '3 min',
    url: 'https://perplexity.ai',
  },
  {
    id: 10,
    title: 'Investigadores do INESC-ID publicam paper sobre IA para diagnóstico precoce de cancro',
    summary: 'Equipa portuguesa demonstra modelo com 94% de precisão na detecção precoce de 8 tipos de cancro a partir de análises de sangue. Estudo publicado na Nature Medicine.',
    source: 'INESC-ID',
    sourceColor: '#22C55E',
    category: 'Portugal',
    date: '2 Abr 2026',
    readTime: '7 min',
    url: 'https://inesc-id.pt',
  },
  {
    id: 11,
    title: 'Stability AI lança Stable Diffusion 4 com controlo editorial avançado',
    summary: 'A nova versão permite controlo granular sobre composição, iluminação e estilo através de linguagem natural. Inclui modo "inpainting inteligente" que preserva o contexto visual original.',
    source: 'Stability AI',
    sourceColor: '#A855F7',
    category: 'Ferramentas',
    date: '1 Abr 2026',
    readTime: '4 min',
    url: 'https://stability.ai',
  },
  {
    id: 12,
    title: 'FCUL e Técnico lançam programa conjunto de Doutoramento em IA Responsável',
    summary: 'As duas universidades lisboetas unem-se para criar um programa interdisciplinar focado em ética, regulação e impacto social da inteligência artificial. 20 bolsas disponíveis.',
    source: 'Técnico Lisboa',
    sourceColor: '#EF4444',
    category: 'Portugal',
    date: '31 Mar 2026',
    readTime: '4 min',
    url: 'https://tecnico.ulisboa.pt',
  },
  {
    id: 13,
    title: 'Microsoft integra Copilot directamente no Windows 11 kernel',
    summary: 'A integração profunda permite que o Copilot gerencie processos do sistema, optimize performance em tempo real e automatize tarefas repetitivas ao nível do sistema operativo.',
    source: 'Microsoft',
    sourceColor: '#0078D4',
    category: 'Ferramentas',
    date: '30 Mar 2026',
    readTime: '5 min',
    url: 'https://microsoft.com',
  },
  {
    id: 14,
    title: 'DeepMind publica pesquisa sobre AGI "quasi-geral" com auto-modificação controlada',
    summary: 'Paper controverso demonstra sistema capaz de modificar os próprios pesos em runtime para adaptar-se a novas tarefas sem re-treino. Debate intenso na comunidade científica sobre implicações.',
    source: 'DeepMind',
    sourceColor: '#4285F4',
    category: 'Investigação',
    date: '28 Mar 2026',
    readTime: '8 min',
    url: 'https://deepmind.google',
  },
  {
    id: 15,
    title: 'Hugging Face lança plataforma de fine-tuning sem código para empresas',
    summary: 'A nova interface permite que equipas sem experiência técnica façam fine-tuning de LLMs nos seus próprios dados em menos de uma hora. Suporte nativo a dados em Português europeu.',
    source: 'Hugging Face',
    sourceColor: '#FF9900',
    category: 'Ferramentas',
    date: '26 Mar 2026',
    readTime: '3 min',
    url: 'https://huggingface.co',
  },
]

const CATEGORIES: Category[] = ['Tudo', 'Modelos', 'Ferramentas', 'Investigação', 'Portugal']

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('Tudo')

  const filtered = activeCategory === 'Tudo'
    ? NEWS
    : NEWS.filter(n => n.category === activeCategory)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="📡"
        label="AI News"
        description="As últimas novidades do mundo da inteligência artificial, curadas e contextualizadas para o mercado português."
        color="#22D3EE"
        count="Novo"
      />

      <div className="px-6 py-6 md:px-10">
        {/* Coming soon banner */}
        <div
          className="rounded-xl px-4 py-3 flex items-center gap-3 text-sm mb-6"
          style={{
            background: 'rgba(34,211,238,0.06)',
            border: '1px solid rgba(34,211,238,0.15)',
          }}
        >
          <span className="text-lg">⚡</span>
          <span style={{ color: 'rgba(34,211,238,0.85)' }}>
            <strong>Em breve — feed automático</strong> com artigos actualizados diariamente via RSS e curação por IA.
          </span>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map(cat => {
            const active = cat === activeCategory
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: active ? 'rgba(34,211,238,0.12)' : 'var(--surface)',
                  border: `1px solid ${active ? 'rgba(34,211,238,0.30)' : 'var(--border)'}`,
                  color: active ? '#22D3EE' : 'var(--text-2)',
                }}
              >
                {cat}
                <span
                  className="ml-1.5 text-[11px] px-1.5 py-0.5 rounded-full"
                  style={{
                    background: active ? 'rgba(34,211,238,0.15)' : 'rgba(255,255,255,0.06)',
                    color: active ? '#22D3EE' : 'var(--text-3)',
                  }}
                >
                  {cat === 'Tudo' ? NEWS.length : NEWS.filter(n => n.category === cat).length}
                </span>
              </button>
            )
          })}
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(item => (
            <GlassCard key={item.id} className="p-5 flex flex-col gap-3 group" hover>
              {/* Source + Category */}
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${item.sourceColor}14`,
                    border: `1px solid ${item.sourceColor}25`,
                    color: item.sourceColor,
                  }}
                >
                  {item.source}
                </span>
                <div className="flex items-center gap-2">
                  {item.isNew && (
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(34,211,238,0.12)', color: '#22D3EE', border: '1px solid rgba(34,211,238,0.20)' }}
                    >
                      NOVO
                    </span>
                  )}
                  <span
                    className="text-[11px] px-2 py-0.5 rounded-full"
                    style={{ background: 'var(--surface-hover)', color: 'var(--text-3)' }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-semibold text-sm leading-snug" style={{ color: 'var(--text)' }}>
                {item.title}
              </h3>

              {/* Summary */}
              <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-3)' }}>
                {item.summary}
              </p>

              {/* Footer */}
              <div
                className="flex items-center justify-between pt-3 mt-auto"
                style={{ borderTop: '1px solid var(--border)' }}
              >
                <div className="flex items-center gap-3">
                  <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>{item.date}</span>
                  <span className="text-[11px]" style={{ color: 'var(--text-3)' }}>· {item.readTime} leitura</span>
                </div>
                <Link
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-medium flex items-center gap-1 transition-all duration-150 hover:gap-2"
                  style={{ color: '#22D3EE' }}
                >
                  Ler ↗
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  )
}
