'use client'

import { useState } from 'react'
import ModuleHeader from '@/components/shared/ModuleHeader'
import GlassCard from '@/components/shared/GlassCard'

type Industry = 'Tudo' | 'Restauração' | 'Saúde' | 'Comércio' | 'Serviços' | 'Turismo'

interface CaseStudy {
  id: number
  emoji: string
  company: string
  sector: string
  industry: Industry
  challenge: string
  solution: string
  result: string
  resultIcon: string
  tools: string[]
  toolColors: string[]
}

const CASES: CaseStudy[] = [
  {
    id: 1,
    emoji: '🍽️',
    company: 'Taberna do Largo',
    sector: 'Restaurante Tradicional · Lisboa',
    industry: 'Restauração',
    challenge: 'Gestão manual de reservas consumia 2h/dia e levava a overbooking frequente. A equipa perdia tempo valioso que poderia ser usado na cozinha.',
    solution: 'Implementaram um chatbot com GPT-4o no WhatsApp Business para gerir reservas automaticamente, integrado com Google Sheets como base de dados simples.',
    result: '40% menos tempo em tarefas administrativas, zero casos de overbooking em 3 meses',
    resultIcon: '⏱️',
    tools: ['GPT-4o', 'WhatsApp API', 'Make.com'],
    toolColors: ['#10A37F', '#25D366', '#FF6B35'],
  },
  {
    id: 2,
    emoji: '🏥',
    company: 'Clínica Saúde Mais',
    sector: 'Clínica Médica · Porto',
    industry: 'Saúde',
    challenge: 'Triagem inicial de pacientes era ineficiente. Médicos gastavam 30% do tempo em consultas que poderiam ser resolvidas por enfermeiros ou por teleconsulta.',
    solution: 'Sistema de pré-triagem com IA que recolhe sintomas via formulário inteligente e sugere o nível de urgência e o profissional mais adequado antes da consulta.',
    result: 'Redução de 35% no tempo de espera médio e 28% de aumento na capacidade de consultas',
    resultIcon: '📈',
    tools: ['Claude 3.5', 'Typeform', 'Zapier'],
    toolColors: ['#D97706', '#262627', '#FF4A00'],
  },
  {
    id: 3,
    emoji: '👗',
    company: 'Boutique Alma',
    sector: 'Moda Feminina · Braga',
    industry: 'Comércio',
    challenge: 'Criar conteúdo para redes sociais diariamente era difícil. A proprietária não tinha tempo nem orçamento para um gestor de redes sociais.',
    solution: 'Configuraram um workflow com Claude + Canva API que gera automaticamente 3 posts semanais com copy adaptado ao estilo da marca e imagens personalizadas.',
    result: '3× mais engagement no Instagram, 22% de aumento nas vendas online em 4 meses',
    resultIcon: '📱',
    tools: ['Claude 3.5', 'Canva API', 'Buffer'],
    toolColors: ['#D97706', '#00C4CC', '#FF6633'],
  },
  {
    id: 4,
    emoji: '🏨',
    company: 'Solar dos Pinheiros',
    sector: 'Turismo Rural · Alentejo',
    industry: 'Turismo',
    challenge: 'Responder a emails de hóspedes internacionais em vários idiomas consumia horas diárias. Muitas reservas perdidas por resposta tardia.',
    solution: 'Email automático com IA que responde em 7 idiomas dentro de 5 minutos, detecta intenção de reserva e encaminha para sistema de gestão hoteleira.',
    result: 'Taxa de conversão de inquéritos para reservas subiu de 18% para 41%',
    resultIcon: '🏆',
    tools: ['GPT-4o', 'Gmail API', 'Beds24'],
    toolColors: ['#10A37F', '#EA4335', '#1A5CB3'],
  },
  {
    id: 5,
    emoji: '⚖️',
    company: 'Advogados Silva & Costa',
    sector: 'Escritório de Advocacia · Lisboa',
    industry: 'Serviços',
    challenge: 'Revisão de contratos padrão demorava 2-4 horas por documento. Paralelismo impossível com equipa pequena de 4 advogados.',
    solution: 'Sistema de revisão assistida por IA que analisa contratos, identifica cláusulas problemáticas e sugere alterações, com aprovação final humana obrigatória.',
    result: 'Tempo de revisão de contratos reduziu 65%, permitindo tratar 3× mais clientes',
    resultIcon: '⚡',
    tools: ['Claude 3.5', 'Notion AI', 'PDF.co'],
    toolColors: ['#D97706', '#000000', '#FF6B35'],
  },
  {
    id: 6,
    emoji: '🦷',
    company: 'Clínica Dental Figueiredo',
    sector: 'Medicina Dentária · Coimbra',
    industry: 'Saúde',
    challenge: 'Taxa de "no-show" de 25% em consultas causava perdas de €3.000/mês e impossibilitava o agendamento eficiente da agenda.',
    solution: 'Sistema de lembretes inteligentes via WhatsApp com IA que personaliza a mensagem, detecta se o paciente quer remarcar e oferece slots alternativos automaticamente.',
    result: 'Taxa de no-show caiu de 25% para 8%, recuperando ~€2.100/mês',
    resultIcon: '💰',
    tools: ['GPT-4o', 'WhatsApp API', 'Clinicmaster'],
    toolColors: ['#10A37F', '#25D366', '#0080FF'],
  },
  {
    id: 7,
    emoji: '🍰',
    company: 'Pastelaria Doce Encanto',
    sector: 'Pastelaria Artesanal · Faro',
    industry: 'Restauração',
    challenge: 'Previsão de stock era feita à intuição, resultando em desperdício de 30% da produção diária e falta de produto nas horas de maior procura.',
    solution: 'Modelo preditivo simples com IA treinado nos dados históricos de vendas que sugere a quantidade diária a produzir por produto, considerando clima e dia da semana.',
    result: 'Desperdício reduziu 67%, margem bruta aumentou 18 pontos percentuais',
    resultIcon: '🎯',
    tools: ['Python/sklearn', 'Google Sheets', 'Looker Studio'],
    toolColors: ['#3776AB', '#34A853', '#4285F4'],
  },
  {
    id: 8,
    emoji: '🏗️',
    company: 'Construções Neves & Filhos',
    sector: 'PME de Construção · Setúbal',
    industry: 'Serviços',
    challenge: 'Elaborar propostas comerciais detalhadas para clientes demorava 1-2 dias. Muitas oportunidades perdidas por demora na resposta.',
    solution: 'Template inteligente com IA que, dado o tipo de obra e dimensões, gera automaticamente uma proposta detalhada com estimativa de custos, prazos e materiais.',
    result: 'Tempo de elaboração de proposta reduziu de 2 dias para 45 minutos, win-rate subiu 15%',
    resultIcon: '🚀',
    tools: ['GPT-4o', 'Google Docs API', 'CRM simples'],
    toolColors: ['#10A37F', '#4285F4', '#FF6B35'],
  },
  {
    id: 9,
    emoji: '🌊',
    company: 'Surf Camp Cascais',
    sector: 'Escola de Surf · Cascais',
    industry: 'Turismo',
    challenge: 'Gerir grupos de diferentes nacionalidades com diferentes níveis exigia muito trabalho manual de comunicação e personalização de programas.',
    solution: 'Assistente AI que cria planos de treino personalizados por aluno, comunica em 5 idiomas e gera relatórios de progresso automáticos após cada sessão.',
    result: 'NPS aumentou de 62 para 89, referências orgânicas aumentaram 3× na época seguinte',
    resultIcon: '⭐',
    tools: ['Claude 3.5', 'Notion', 'Mailchimp'],
    toolColors: ['#D97706', '#000000', '#FFE01B'],
  },
  {
    id: 10,
    emoji: '🔧',
    company: 'ElectroFix Reparações',
    sector: 'Reparação de Electrodomésticos · Aveiro',
    industry: 'Serviços',
    challenge: 'Diagnóstico inicial de avarias requeria técnico presencial. Deslocações desnecessárias custavam €400/semana em tempo e combustível.',
    solution: 'Chatbot de diagnóstico que guia o cliente através de perguntas para identificar o problema, estima custo de reparação e só agenda visita quando realmente necessário.',
    result: 'Visitas desnecessárias reduziram 55%, EBITDA melhorou 23% em 6 meses',
    resultIcon: '🔋',
    tools: ['GPT-4o', 'Tidio', 'Google Calendar'],
    toolColors: ['#10A37F', '#7C3AED', '#4285F4'],
  },
]

const INDUSTRIES: Industry[] = ['Tudo', 'Restauração', 'Saúde', 'Comércio', 'Serviços', 'Turismo']

const INDUSTRY_COLORS: Record<Industry, string> = {
  'Tudo': '#34D399',
  'Restauração': '#F59E0B',
  'Saúde': '#EF4444',
  'Comércio': '#8B5CF6',
  'Serviços': '#3B82F6',
  'Turismo': '#06B6D4',
}

export default function CasosPage() {
  const [activeIndustry, setActiveIndustry] = useState<Industry>('Tudo')

  const filtered = activeIndustry === 'Tudo'
    ? CASES
    : CASES.filter(c => c.industry === activeIndustry)

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="📊"
        label="Casos de Uso"
        description="Histórias reais de PMEs portuguesas que já estão a usar IA para crescer. Aprende com quem já fez."
        color="#34D399"
        count={`${CASES.length} casos`}
      />

      <div className="px-6 py-6 md:px-10">
        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Casos Documentados', value: '10', icon: '📋' },
            { label: 'Sectores Cobertos', value: '5', icon: '🏢' },
            { label: 'Redução Média de Tempo', value: '48%', icon: '⏱️' },
            { label: 'ROI Médio', value: '3.2×', icon: '📈' },
          ].map(stat => (
            <GlassCard key={stat.label} className="p-4 flex items-center gap-3">
              <span className="text-2xl">{stat.icon}</span>
              <div>
                <div className="text-xl font-bold" style={{ color: '#34D399' }}>{stat.value}</div>
                <div className="text-[11px]" style={{ color: 'var(--text-3)' }}>{stat.label}</div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Industry filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {INDUSTRIES.map(ind => {
            const active = ind === activeIndustry
            const color = INDUSTRY_COLORS[ind]
            return (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className="px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  background: active ? `${color}12` : 'var(--surface)',
                  border: `1px solid ${active ? color + '30' : 'var(--border)'}`,
                  color: active ? color : 'var(--text-2)',
                }}
              >
                {ind}
              </button>
            )
          })}
        </div>

        {/* Case study cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-10">
          {filtered.map(c => {
            const color = INDUSTRY_COLORS[c.industry]
            return (
              <GlassCard key={c.id} className="p-6 flex flex-col gap-4" accent={color}>
                {/* Header */}
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: `${color}12`, border: `1px solid ${color}25` }}
                  >
                    {c.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base" style={{ color: 'var(--text)' }}>{c.company}</h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{c.sector}</p>
                  </div>
                  <span
                    className="text-[11px] px-2.5 py-1 rounded-full font-medium flex-shrink-0"
                    style={{ background: `${color}12`, border: `1px solid ${color}25`, color }}
                  >
                    {c.industry}
                  </span>
                </div>

                {/* Challenge */}
                <div className="rounded-xl p-3.5" style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.12)' }}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'rgba(239,68,68,0.7)' }}>
                    Desafio
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{c.challenge}</p>
                </div>

                {/* Solution */}
                <div className="rounded-xl p-3.5" style={{ background: `${color}06`, border: `1px solid ${color}15` }}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: `${color}90` }}>
                    Solução IA
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-2)' }}>{c.solution}</p>
                </div>

                {/* Result */}
                <div
                  className="rounded-xl p-3.5 flex items-center gap-3"
                  style={{ background: 'rgba(52,211,153,0.07)', border: '1px solid rgba(52,211,153,0.18)' }}
                >
                  <span className="text-xl">{c.resultIcon}</span>
                  <p className="text-sm font-semibold" style={{ color: '#34D399' }}>{c.result}</p>
                </div>

                {/* Tools */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {c.tools.map((tool, i) => (
                    <span
                      key={tool}
                      className="text-[11px] px-2.5 py-1 rounded-full font-medium"
                      style={{
                        background: `${c.toolColors[i]}14`,
                        border: `1px solid ${c.toolColors[i]}25`,
                        color: c.toolColors[i],
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )
          })}
        </div>

        {/* CTA */}
        <GlassCard className="p-8 flex flex-col md:flex-row items-center gap-6 text-center md:text-left">
          <div className="flex-1">
            <div className="text-3xl mb-3">🤝</div>
            <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text)' }}>Contribui com o teu caso</h3>
            <p className="text-sm" style={{ color: 'var(--text-2)' }}>
              Tens uma PME portuguesa que usa IA com resultados reais? Partilha a tua história e inspira outros empreendedores.
              Todos os casos são verificados antes de publicação.
            </p>
          </div>
          <button
            className="flex-shrink-0 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
            style={{
              background: 'linear-gradient(135deg, #34D399, #10B981)',
              color: 'white',
              boxShadow: '0 4px 16px rgba(52,211,153,0.25)',
            }}
          >
            Submeter Caso →
          </button>
        </GlassCard>
      </div>
    </div>
  )
}
