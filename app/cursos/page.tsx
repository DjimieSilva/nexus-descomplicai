'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock, BarChart2, BookOpen } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'

interface CourseModule {
  title: string
  description: string
}

interface Course {
  id: string
  title: string
  subtitle: string
  description: string
  difficulty: 'Iniciante' | 'Intermédio' | 'Avançado'
  duration: string
  emoji: string
  color: string
  gradientFrom: string
  gradientTo: string
  modules: CourseModule[]
  ctaLabel: string
  tag: string
  guideSlugs: string[]
}

const courses: Course[] = [
  {
    id: 'iniciantes',
    title: 'Começa Aqui',
    subtitle: 'IA para Iniciantes',
    description: 'O ponto de partida para quem nunca usou IA. Aprende os conceitos base, as ferramentas principais e como integrar a IA no teu dia a dia sem qualquer conhecimento técnico.',
    difficulty: 'Iniciante',
    duration: '3-4 horas',
    emoji: '🚀',
    color: '#10B981',
    gradientFrom: 'from-emerald-500/10',
    gradientTo: 'to-teal-500/5',
    tag: 'Recomendado para começar',
    ctaLabel: 'Começar Agora',
    guideSlugs: ['chatgpt-101', 'gemini-google', 'claude-guia-completo', 'prompting-101', 'comparacao-modelos', 'erros-comuns', 'ia-no-trabalho'],
    modules: [
      {
        title: 'O que é a IA e como funciona',
        description: 'Desmistifica os conceitos básicos. O que são LLMs, como "pensam" e por que importa.',
      },
      {
        title: 'As 3 ferramentas essenciais',
        description: 'ChatGPT, Claude e Gemini. Quando usar cada uma e como tirar o máximo proveito.',
      },
      {
        title: 'Os teus primeiros prompts',
        description: 'Aprende a comunicar com a IA de forma eficaz. Estrutura básica de um bom prompt.',
      },
      {
        title: 'Erros que toda a gente comete',
        description: 'Os erros mais comuns ao usar IA e como os evitar desde o início.',
      },
      {
        title: 'IA no trabalho do dia a dia',
        description: 'Emails, resumos, pesquisa, organização. Como a IA pode poupar 2h por dia.',
      },
    ],
  },
  {
    id: 'marketing-ia',
    title: 'Marketing com IA',
    subtitle: 'Escala o teu marketing com IA',
    description: 'Para marketeers, empreendedores e criadores de conteúdo. Aprende a usar IA para criar copy que converte, conteúdo para redes sociais, campanhas de email e estratégias de crescimento.',
    difficulty: 'Intermédio',
    duration: '5-6 horas',
    emoji: '📣',
    color: '#F97316',
    gradientFrom: 'from-orange-500/10',
    gradientTo: 'to-amber-500/5',
    tag: 'Popular entre empreendedores',
    ctaLabel: 'Iniciar Percurso',
    guideSlugs: ['ia-para-marketing', 'copywriting-ia', 'email-marketing-ia', 'ia-para-imagens', 'blog-artigos-ia'],
    modules: [
      {
        title: 'Estratégia de conteúdo com IA',
        description: 'Cria calendários editoriais, ideias de conteúdo e pilares de marca em minutos.',
      },
      {
        title: 'Copywriting que converte',
        description: 'Anúncios, landing pages, headlines. Usa frameworks como PAS e AIDA com IA.',
      },
      {
        title: 'Email marketing automatizado',
        description: 'Sequências de nurturing, newsletters e automações com conteúdo gerado por IA.',
      },
      {
        title: 'Conteúdo visual com IA',
        description: 'Midjourney, DALL-E e Stable Diffusion para criar imagens de marca únicas.',
      },
      {
        title: 'SEO e blog com IA',
        description: 'Artigos otimizados para SEO, clusters de conteúdo e estratégia orgânica.',
      },
      {
        title: 'Análise e otimização',
        description: 'Usa IA para interpretar dados de campanhas e otimizar continuamente.',
      },
    ],
  },
  {
    id: 'escrita-ia',
    title: 'Escrita com IA',
    subtitle: 'Escreve melhor, mais rápido',
    description: 'Para escritores, profissionais e qualquer pessoa que comunique por escrito. Aprende a usar IA como parceiro de escrita — não para substituir a tua voz, mas para amplificá-la.',
    difficulty: 'Iniciante',
    duration: '4-5 horas',
    emoji: '✍️',
    color: '#8B5CF6',
    gradientFrom: 'from-violet-500/10',
    gradientTo: 'to-purple-500/5',
    tag: 'Para todos os tipos de escrita',
    ctaLabel: 'Iniciar Percurso',
    guideSlugs: ['ia-para-escrita', 'emails-profissionais-ia', 'blog-artigos-ia', 'escrita-criativa-ia', 'revisao-textos-ia'],
    modules: [
      {
        title: 'A IA como parceiro de escrita',
        description: 'Como colaborar com IA mantendo a tua voz. Evitar textos genéricos e sem alma.',
      },
      {
        title: 'Emails profissionais perfeitos',
        description: 'Comunicação clara, assertiva e eficaz para qualquer contexto profissional.',
      },
      {
        title: 'Artigos e posts de blog',
        description: 'Estruturar, redigir e editar artigos longos com qualidade consistente.',
      },
      {
        title: 'Escrita criativa e storytelling',
        description: 'IA como ferramenta para brainstorming, worldbuilding e superar bloqueios criativos.',
      },
      {
        title: 'Revisão e edição com IA',
        description: 'Gramática, clareza, coesão. Torna qualquer texto 2x melhor em minutos.',
      },
    ],
  },
  {
    id: 'prompting-avancado',
    title: 'Prompting Avançado',
    subtitle: 'Domina a arte do prompting',
    description: 'Para utilizadores experientes que querem extrair o máximo dos modelos de IA. Técnicas avançadas como Chain of Thought, Few-Shot Learning, RAG e sistemas multi-agente.',
    difficulty: 'Avançado',
    duration: '6-8 horas',
    emoji: '⚡',
    color: '#3B82F6',
    gradientFrom: 'from-blue-500/10',
    gradientTo: 'to-indigo-500/5',
    tag: 'Para utilizadores experientes',
    ctaLabel: 'Iniciar Percurso',
    guideSlugs: ['prompting-avancado', 'analise-dados-ia', 'automatizacoes', 'ia-etica-seguranca'],
    modules: [
      {
        title: 'Arquitetura de prompts complexos',
        description: 'System prompts, personas, contexto e instruções multi-camada.',
      },
      {
        title: 'Chain of Thought e raciocínio',
        description: 'Faz a IA "pensar em voz alta" para resolver problemas complexos com maior precisão.',
      },
      {
        title: 'Few-Shot e exemplos',
        description: 'Usa exemplos estratégicos para guiar o comportamento do modelo com consistência.',
      },
      {
        title: 'Automações e workflows',
        description: 'Constrói sistemas onde a IA executa tarefas complexas de forma autónoma.',
      },
      {
        title: 'Análise de dados avançada',
        description: 'Usa IA para analisar datasets, criar insights e automatizar relatórios.',
      },
      {
        title: 'Ética, segurança e limites',
        description: 'Usa IA de forma responsável. Jailbreaking, desinformação e privacidade.',
      },
      {
        title: 'Sistemas multi-agente',
        description: 'Orquestra múltiplos agentes de IA para workflows complexos e autónomos.',
      },
    ],
  },
]

const difficultyColors: Record<string, string> = {
  Iniciante: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  Intermédio: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  Avançado: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
}

function CourseCard({ course, index }: { course: Course; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-3xl border border-white/[0.07] bg-gradient-to-br ${course.gradientFrom} ${course.gradientTo} bg-white/[0.02] overflow-hidden group hover:border-white/[0.12] transition-all duration-300`}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] opacity-60"
        style={{ background: `linear-gradient(to right, ${course.color}80, transparent)` }}
      />

      <div className="p-7 lg:p-8">
        {/* Tag */}
        <div className="mb-5">
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full border"
            style={{
              color: course.color,
              background: `${course.color}15`,
              borderColor: `${course.color}30`,
            }}
          >
            {course.tag}
          </span>
        </div>

        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div
            className="flex items-center justify-center w-14 h-14 rounded-2xl text-3xl shrink-0"
            style={{ background: `${course.color}15` }}
          >
            {course.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-white/40 uppercase tracking-wider mb-1">{course.subtitle}</p>
            <h2 className="text-xl font-bold text-white/95 leading-tight group-hover:text-white transition">
              {course.title}
            </h2>
          </div>
        </div>

        {/* Description */}
        <p className="text-[14px] text-white/50 leading-relaxed mb-6">
          {course.description}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-3 flex-wrap mb-7">
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${difficultyColors[course.difficulty]}`}>
            {course.difficulty}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-white/40">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1.5 text-sm text-white/40">
            <BookOpen className="w-3.5 h-3.5" />
            {course.modules.length} módulos
          </span>
        </div>

        {/* Modules */}
        <div className="space-y-3 mb-8">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/30 flex items-center gap-1.5">
            <BarChart2 className="w-3.5 h-3.5" />
            Módulos do percurso
          </h3>
          <div className="space-y-2">
            {course.modules.map((mod, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl p-3 bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition"
              >
                <div
                  className="flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 mt-0.5"
                  style={{ background: `${course.color}25`, color: course.color }}
                >
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-white/80 mb-0.5 leading-snug">{mod.title}</p>
                  <p className="text-[12px] text-white/40 leading-relaxed">{mod.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <button
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 group/btn"
          style={{
            background: `${course.color}20`,
            color: course.color,
            border: `1px solid ${course.color}30`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = `${course.color}30`
            e.currentTarget.style.borderColor = `${course.color}50`
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = `${course.color}20`
            e.currentTarget.style.borderColor = `${course.color}30`
          }}
        >
          {course.ctaLabel}
          <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
        </button>
      </div>
    </motion.div>
  )
}

export default function CursosPage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="🎓"
        label="Cursos"
        description="Percursos de aprendizagem estruturados. Do zero ao avançado — segue os módulos na ordem certa e aprende IA de forma sólida e progressiva."
        color="#EC4899"
        count={`${courses.length} percursos`}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {courses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
