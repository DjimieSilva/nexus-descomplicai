'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Copy, Check, Zap } from 'lucide-react'
import ModuleHeader from '@/components/shared/ModuleHeader'

interface PromptTemplate {
  id: string
  title: string
  description: string
  category: string
  prompt: string
  tags: string[]
}

const categories = [
  { id: 'todos', label: 'Todos' },
  { id: 'trabalho', label: '💼 Trabalho' },
  { id: 'marketing', label: '📣 Marketing' },
  { id: 'escrita', label: '✍️ Escrita' },
  { id: 'codigo', label: '💻 Código' },
  { id: 'analise', label: '📊 Análise' },
  { id: 'pessoal', label: '🌱 Pessoal' },
  { id: 'educacao', label: '🎓 Educação' },
]

const categoryColors: Record<string, string> = {
  trabalho: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  marketing: 'text-orange-400 bg-orange-500/10 border-orange-500/20',
  escrita: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  codigo: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  analise: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  pessoal: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  educacao: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
}

const templates: PromptTemplate[] = [
  // Trabalho
  {
    id: '1',
    title: 'Resumo de Reunião',
    description: 'Transforma notas brutas de uma reunião num resumo executivo organizado.',
    category: 'trabalho',
    prompt: `Tens as seguintes notas de uma reunião:\n[COLAR NOTAS AQUI]\n\nCria um resumo executivo com:\n1. Decisões tomadas (lista com bullet points)\n2. Próximos passos com responsáveis e prazos\n3. Pontos em aberto que precisam de seguimento\n4. Resumo executivo de 3 linhas\n\nFormato: claro, profissional, direto ao ponto.`,
    tags: ['reunião', 'produtividade', 'resumo'],
  },
  {
    id: '2',
    title: 'Email Profissional Difícil',
    description: 'Redige emails delicados com o tom certo — recusa, feedback negativo, pedido.',
    category: 'trabalho',
    prompt: `Preciso enviar um email profissional sobre o seguinte:\nSituação: [DESCREVE A SITUAÇÃO]\nDestinatário: [CARGO/RELAÇÃO]\nObjetivo: [O QUE QUERES CONSEGUIR]\nTom desejado: profissional mas empático\n\nEscreve o email completo. Inclui assunto, saudação, corpo e fecho. Máximo 150 palavras.`,
    tags: ['email', 'comunicação', 'profissional'],
  },
  {
    id: '3',
    title: 'Proposta de Projeto',
    description: 'Estrutura uma proposta de projeto convincente para apresentar à chefia.',
    category: 'trabalho',
    prompt: `Ajuda-me a estruturar uma proposta de projeto.\n\nContexto do projeto: [DESCREVE O PROJETO]\nProblema que resolve: [QUAL É O PROBLEMA ATUAL]\nBenefícios esperados: [RESULTADOS ANTECIPADOS]\nRecursos necessários: [EQUIPA, TEMPO, ORÇAMENTO]\n\nCria uma proposta com: Sumário Executivo, Problema, Solução Proposta, Implementação (fases), Métricas de Sucesso, Próximos Passos.`,
    tags: ['projeto', 'proposta', 'gestão'],
  },
  {
    id: '4',
    title: 'Análise SWOT Rápida',
    description: 'Gera uma análise SWOT estruturada para qualquer produto, empresa ou ideia.',
    category: 'trabalho',
    prompt: `Faz uma análise SWOT detalhada para:\n[PRODUTO/EMPRESA/IDEIA]\n\nContexto adicional: [SECTOR, MERCADO, FASE]\n\nPara cada quadrante (Forças, Fraquezas, Oportunidades, Ameaças), lista 5 pontos específicos e relevantes. No final, sugere 3 estratégias prioritárias baseadas na análise.`,
    tags: ['swot', 'estratégia', 'análise'],
  },
  {
    id: '5',
    title: 'Avaliação de Desempenho',
    description: 'Redige uma avaliação de desempenho justa, construtiva e baseada em evidências.',
    category: 'trabalho',
    prompt: `Ajuda-me a escrever uma avaliação de desempenho para:\nColaborador: [FUNÇÃO/PAPEL]\nPeríodo: [TEMPO]\nPontos fortes observados: [LISTA]\nÁreas de melhoria: [LISTA]\nExemplos concretos: [SITUAÇÕES ESPECÍFICAS]\n\nEscreve uma avaliação equilibrada, construtiva e motivadora. Tom: honesto, encorajador, orientado para crescimento.`,
    tags: ['rh', 'avaliação', 'feedback'],
  },

  // Marketing
  {
    id: '6',
    title: 'Copy para Anúncio Meta Ads',
    description: 'Cria copy persuasivo para anúncios no Facebook e Instagram.',
    category: 'marketing',
    prompt: `Cria copy para um anúncio no Meta Ads.\n\nProduto/Serviço: [DESCREVE]\nPúblico-alvo: [QUEM É]\nPrincipal benefício: [O QUE RESOLVE]\nOferta especial (se houver): [DESCONTO/BÓNUS]\n\nGera 3 variações de copy:\n1. Versão emocional (foca na dor/desejo)\n2. Versão racional (foca em benefícios/provas)\n3. Versão curiosidade (hook inesperado)\n\nCada versão: headline, texto principal (max 125 chars), CTA.`,
    tags: ['ads', 'facebook', 'copy'],
  },
  {
    id: '7',
    title: 'Estratégia de Conteúdo para Instagram',
    description: 'Cria um plano de conteúdo mensal para Instagram com ideias de posts.',
    category: 'marketing',
    prompt: `Cria uma estratégia de conteúdo para Instagram.\n\nNegócio/Marca: [DESCREVE]\nNicho: [ÁREA DE ATUAÇÃO]\nPúblico: [PERFIL DO SEGUIDOR IDEAL]\nObjetivo: [VENDAS / AWARENESS / COMUNIDADE]\n\nGera:\n- 20 ideias de posts (mix: educativo, entretenimento, venda, bastidores)\n- 5 ideias para Reels\n- 3 ideias para Stories interativos\n- Sugestão de frequência de publicação\n- 10 hashtags relevantes por categoria`,
    tags: ['instagram', 'conteúdo', 'social media'],
  },
  {
    id: '8',
    title: 'Email de Lançamento de Produto',
    description: 'Sequência de 3 emails para lançar um produto ou serviço à tua lista.',
    category: 'marketing',
    prompt: `Cria uma sequência de 3 emails de lançamento.\n\nProduto: [DESCREVE O PRODUTO]\nPreço: [VALOR E OFERTA]\nPúblico da lista: [QUEM SÃO]\nData de abertura do carrinho: [DATA]\n\nEmail 1 (D-3): Preparação e curiosidade\nEmail 2 (D-1): Benefícios + prova social\nEmail 3 (Dia de abertura): Urgência + oferta\n\nCada email com: assunto irresistível, introdução que prende, corpo persuasivo, CTA claro. Tom: caloroso, autêntico, não manipulador.`,
    tags: ['email marketing', 'lançamento', 'sequência'],
  },
  {
    id: '9',
    title: 'Descrição de Produto para E-commerce',
    description: 'Escreve descrições de produto que vendem, com SEO integrado.',
    category: 'marketing',
    prompt: `Escreve uma descrição de produto para e-commerce.\n\nProduto: [NOME DO PRODUTO]\nCaracterísticas principais: [LISTA]\nBenefícios para o cliente: [O QUE RESOLVE]\nPúblico-alvo: [QUEM COMPRA]\nKeywords SEO: [PALAVRAS-CHAVE]\n\nInclui:\n- Título otimizado para SEO\n- Descrição curta (50 palavras) para preview\n- Descrição longa (200 palavras) com storytelling\n- 5 bullet points com benefícios\n- Meta description (160 chars)`,
    tags: ['e-commerce', 'seo', 'produto'],
  },

  // Escrita
  {
    id: '10',
    title: 'Artigo de Blog Completo',
    description: 'Gera um artigo de blog longo, bem estruturado e otimizado para SEO.',
    category: 'escrita',
    prompt: `Escreve um artigo de blog completo sobre:\nTema: [TEMA DO ARTIGO]\nKeyword principal: [PALAVRA-CHAVE]\nPúblico: [QUEM VAI LER]\nTom de voz: [EX: INFORMATIVO, CONVERSACIONAL]\nExtensão desejada: 1200-1500 palavras\n\nEstrutura:\n- Título SEO otimizado\n- Introdução que prende (hook)\n- 4-5 secções com H2 e H3\n- Exemplos práticos em cada secção\n- FAQ (3 perguntas)\n- Conclusão com CTA\n- Meta description`,
    tags: ['blog', 'seo', 'artigo'],
  },
  {
    id: '11',
    title: 'Thread para Twitter/X',
    description: 'Cria uma thread viral com informação valiosa sobre qualquer tema.',
    category: 'escrita',
    prompt: `Cria uma thread para Twitter/X sobre:\nTema: [TEMA]\nÂngulo: [ÂNGULO ÚNICO DA PERSPETIVA]\nTom: [EDUCATIVO / OPINATIVO / NARRATIVO]\n\nEstrutura:\n- Tweet 1: Hook irresistível (problema, stat chocante ou promessa)\n- Tweets 2-8: Um ponto por tweet, claro e acionável\n- Tweet 9: Resumo dos pontos chave\n- Tweet 10: CTA + pergunta para engagement\n\nRegras: máx 280 chars por tweet, linguagem direta, sem jargão.`,
    tags: ['twitter', 'thread', 'viral'],
  },
  {
    id: '12',
    title: 'Reescrever e Melhorar Texto',
    description: 'Melhora a clareza, fluxo e impacto de qualquer texto existente.',
    category: 'escrita',
    prompt: `Reescreve e melhora o seguinte texto:\n\n[COLAR TEXTO AQUI]\n\nObjetivos:\n1. Melhorar clareza e fluidez\n2. Tornar mais conciso (reduz 20% sem perder substância)\n3. Aumentar o impacto das frases de abertura e fecho\n4. Manter o tom original mas tornar mais envolvente\n\nApresenta: versão melhorada + lista das 5 principais alterações feitas e porquê.`,
    tags: ['revisão', 'copywriting', 'melhoria'],
  },
  {
    id: '13',
    title: 'Bio Profissional para LinkedIn',
    description: 'Escreve um "About" no LinkedIn que se destaca e atrai as oportunidades certas.',
    category: 'escrita',
    prompt: `Escreve uma bio profissional para LinkedIn.\n\nFunção atual: [CARGO/EMPRESA]\nExperiência relevante: [RESUMO]\nEspecialidades: [3-5 COMPETÊNCIAS CHAVE]\nConquistas notáveis: [RESULTADOS MENSURÁVEIS]\nObjetivo profissional: [ONDE QUERES CHEGAR]\nTom desejado: [FORMAL / CONVERSACIONAL / HÍBRIDO]\n\nCria:\n- Versão longa (400-600 chars) para o "Sobre"\n- Headline otimizado (120 chars)\n- Frase de abertura que prende`,
    tags: ['linkedin', 'personal branding', 'bio'],
  },

  // Código
  {
    id: '14',
    title: 'Code Review Detalhado',
    description: 'Analisa código em detalhe e sugere melhorias de qualidade e performance.',
    category: 'codigo',
    prompt: `Faz um code review do seguinte código:\n\n\`\`\`[LINGUAGEM]\n[COLAR CÓDIGO AQUI]\n\`\`\`\n\nAnalisa e reporta:\n1. Bugs ou erros potenciais\n2. Problemas de performance\n3. Questões de segurança\n4. Code smells e anti-patterns\n5. Legibilidade e manutenibilidade\n6. Sugestões de refactoring\n\nPara cada problema: explica o porquê e mostra versão melhorada.`,
    tags: ['code review', 'qualidade', 'refactor'],
  },
  {
    id: '15',
    title: 'Documentação de API',
    description: 'Gera documentação técnica completa para endpoints de uma API.',
    category: 'codigo',
    prompt: `Gera documentação técnica para a seguinte API:\n\n[DESCREVE OS ENDPOINTS OU COLA O CÓDIGO]\n\nPara cada endpoint inclui:\n- Descrição e propósito\n- Método HTTP e URL\n- Parâmetros (path, query, body) com tipos e obrigatoriedade\n- Headers necessários\n- Exemplos de request e response (JSON)\n- Códigos de erro possíveis\n- Notas de autenticação\n\nFormato: Markdown limpo, pronto para README ou Notion.`,
    tags: ['api', 'documentação', 'backend'],
  },
  {
    id: '16',
    title: 'Converter Pseudocódigo em Código',
    description: 'Transforma lógica escrita em linguagem natural em código real e funcional.',
    category: 'codigo',
    prompt: `Converte o seguinte pseudocódigo/lógica em código:\n\nLinguagem de destino: [LINGUAGEM]\nDescrição da lógica:\n[DESCREVE O QUE DEVE FAZER]\n\nRequisitos:\n- Código limpo e comentado\n- Tratamento de erros\n- Boas práticas da linguagem\n- Exemplos de uso\n- Testes unitários básicos (se aplicável)\n\nSe houver ambiguidades, lista as assunções que fizeste.`,
    tags: ['programação', 'pseudocódigo', 'desenvolvimento'],
  },

  // Análise
  {
    id: '17',
    title: 'Análise de Dados com Interpretação',
    description: 'Interpreta dados brutos e extrai insights acionáveis e conclusões.',
    category: 'analise',
    prompt: `Analisa os seguintes dados e extrai insights:\n\n[COLAR DADOS, TABELA OU DESCRIÇÃO]\n\nContexto: [QUAL É O NEGÓCIO/CONTEXTO]\nObjetivo da análise: [O QUE QUERES SABER]\n\nEntrega:\n1. Sumário executivo (3 linhas)\n2. 5 insights principais (com dados concretos)\n3. Padrões ou anomalias identificados\n4. 3 recomendações acionáveis\n5. Limitações da análise\n6. Próximas perguntas a investigar`,
    tags: ['dados', 'análise', 'insights'],
  },
  {
    id: '18',
    title: 'Comparação de Opções/Alternativas',
    description: 'Compara opções de forma estruturada para facilitar decisões complexas.',
    category: 'analise',
    prompt: `Ajuda-me a comparar as seguintes opções:\n\nOpções: [LISTA AS OPÇÕES]\nContexto da decisão: [QUAL É O CENÁRIO]\nCritérios importantes para mim: [LISTA CRITÉRIOS]\nConstraints: [ORÇAMENTO, TEMPO, ETC]\n\nCria:\n1. Tabela comparativa com pontuação por critério\n2. Prós e contras de cada opção\n3. Recomendação fundamentada\n4. Cenários onde cada opção seria a melhor escolha\n5. Perguntas que ainda precisas de responder antes de decidir`,
    tags: ['decisão', 'comparação', 'matriz'],
  },

  // Pessoal
  {
    id: '19',
    title: 'Plano de Desenvolvimento Pessoal',
    description: 'Cria um roadmap personalizado para atingir os teus objetivos pessoais ou profissionais.',
    category: 'pessoal',
    prompt: `Cria um plano de desenvolvimento pessoal.\n\nObjetivo principal: [O QUE QUERES ALCANÇAR]\nPrazo: [EM QUANTO TEMPO]\nSituação atual: [ONDE ESTÁS AGORA]\nRecursos disponíveis: [TEMPO POR SEMANA, ORÇAMENTO]\nPrincipais obstáculos: [O QUE TE IMPEDE ATUALMENTE]\n\nGera:\n- Roadmap com milestones mensais\n- 3 hábitos diários prioritários\n- Recursos recomendados (livros, cursos, comunidades)\n- Métricas para medir progresso\n- Plano de contingência para obstáculos`,
    tags: ['desenvolvimento', 'objetivos', 'hábitos'],
  },

  // Educação
  {
    id: '20',
    title: 'Explicar Conceito Complexo de Forma Simples',
    description: 'Torna qualquer conceito difícil acessível para diferentes públicos.',
    category: 'educacao',
    prompt: `Explica o seguinte conceito de forma simples:\nConceito: [TEMA COMPLEXO]\nPúblico: [QUEM VAI LER — EX: CRIANÇA DE 10 ANOS / EXECUTIVO SEM BACKGROUND TÉCNICO]\n\nUsa a técnica Feynman:\n1. Explicação simples em 3 frases (sem jargão)\n2. Analogia do dia-a-dia que qualquer pessoa entende\n3. Exemplo prático e concreto\n4. Por que é que isto importa na vida real\n5. Os 3 erros de compreensão mais comuns\n6. Como aprofundar (próximos passos para quem quer saber mais)`,
    tags: ['educação', 'explicação', 'feynman'],
  },
  {
    id: '21',
    title: 'Criar Quiz de Aprendizagem',
    description: 'Gera um quiz com perguntas e respostas para consolidar conhecimento sobre qualquer tema.',
    category: 'educacao',
    prompt: `Cria um quiz de aprendizagem sobre:\nTema: [TEMA]\nNível: [INICIANTE / INTERMÉDIO / AVANÇADO]\nNúmero de perguntas: 10\n\nFormato para cada pergunta:\n- Pergunta clara e objetiva\n- 4 opções (A, B, C, D)\n- Resposta correta identificada\n- Explicação curta (2-3 linhas) de porquê a resposta é correta e porquê as outras são erradas\n\nVaria os tipos: múltipla escolha, verdadeiro/falso, completar frase.`,
    tags: ['quiz', 'aprendizagem', 'avaliação'],
  },
  {
    id: '22',
    title: 'Resumo de Livro ou Artigo',
    description: 'Resume qualquer livro, artigo ou documento com os pontos mais importantes.',
    category: 'educacao',
    prompt: `Resume o seguinte [livro/artigo/documento]:\n[TÍTULO E AUTOR]\n\nContexto: [SE TIVERES TRECHO OU DESCRIÇÃO, COLA AQUI]\n\nEntrega:\n1. Tese central em 1 parágrafo\n2. 5-7 ideias principais (cada uma com explicação de 3 linhas)\n3. Citações ou conceitos mais memoráveis\n4. Aplicação prática: como usar este conhecimento hoje\n5. Crítica construtiva: o que poderia ser mais desenvolvido\n6. Para quem é este livro/artigo ideal`,
    tags: ['livro', 'resumo', 'aprendizagem'],
  },
  {
    id: '23',
    title: 'Plano de Estudo Semanal',
    description: 'Cria um plano de estudo estruturado e realista para aprender qualquer competência.',
    category: 'educacao',
    prompt: `Cria um plano de estudo para aprender:\nCompetência/Tema: [O QUE QUERES APRENDER]\nNível atual: [ZERO / BÁSICO / INTERMÉDIO]\nObjetivo final: [O QUE QUERES CONSEGUIR FAZER]\nTempo disponível: [HORAS POR SEMANA]\nPrazo: [EM QUANTAS SEMANAS]\n\nGera:\n- Semana a semana com tópicos específicos\n- Recursos gratuitos e pagos recomendados\n- Projetos práticos para cada fase\n- Como avaliar o teu progresso\n- Marcos de validação (quando sabes que passaste de nível)`,
    tags: ['estudo', 'aprendizagem', 'plano'],
  },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-all ${
        copied
          ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
          : 'text-white/40 bg-white/[0.04] border-white/[0.06] hover:text-white/70 hover:bg-white/[0.07] hover:border-white/[0.1]'
      }`}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" />
          Copiado!
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          Copiar
        </>
      )}
    </button>
  )
}

function TemplateCard({ template, index }: { template: PromptTemplate; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const colorClass = categoryColors[template.category] ?? 'text-white/50 bg-white/[0.05] border-white/[0.1]'
  const cat = categories.find((c) => c.id === template.category)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.3, delay: index * 0.035, ease: [0.16, 1, 0.3, 1] }}
      layout
      className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 flex flex-col gap-3 hover:border-white/[0.1] hover:bg-white/[0.035] transition group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-[15px] font-semibold text-white/90 mb-1 leading-snug group-hover:text-white transition">
            {template.title}
          </h3>
          <p className="text-[13px] text-white/45 leading-relaxed">{template.description}</p>
        </div>
        <span className={`shrink-0 text-[11px] font-medium px-2 py-0.5 rounded-full border ${colorClass}`}>
          {cat?.label ?? template.category}
        </span>
      </div>

      {/* Prompt preview */}
      <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
        <pre
          className={`text-[12px] font-mono text-white/50 p-3.5 leading-relaxed whitespace-pre-wrap overflow-hidden transition-all ${
            expanded ? 'max-h-none' : 'max-h-28'
          }`}
        >
          {template.prompt}
        </pre>
        {!expanded && (
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#0d1526] to-transparent pointer-events-none" />
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <CopyButton text={template.prompt} />
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-xs text-white/35 hover:text-white/60 transition px-2 py-1.5"
        >
          {expanded ? 'Ver menos' : 'Ver completo'}
        </button>
        <div className="flex flex-wrap gap-1 ml-auto">
          {template.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-[10px] text-white/25 bg-white/[0.03] border border-white/[0.04] px-1.5 py-0.5 rounded-full">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function PromptLabPage() {
  const [activeCategory, setActiveCategory] = useState('todos')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return templates.filter((t) => {
      const matchCat = activeCategory === 'todos' || t.category === activeCategory
      const q = search.toLowerCase()
      const matchSearch =
        !search ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      return matchCat && matchSearch
    })
  }, [activeCategory, search])

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)' }}>
      <ModuleHeader
        emoji="⚡"
        label="Prompt Lab"
        description="Biblioteca de prompts prontos a usar. Copia, adapta e aplica — de trabalho a código, marketing e educação."
        color="#6366F1"
        count={`${templates.length} templates`}
      >
        {/* Search */}
        <div className="relative max-w-md mb-5">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            placeholder="Pesquisar templates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.07] text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition"
          />
        </div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition ${
                activeCategory === cat.id
                  ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300'
                  : 'bg-white/[0.03] border-white/[0.07] text-white/50 hover:text-white/80 hover:bg-white/[0.06]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </ModuleHeader>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        {filtered.length === 0 && (
          <div className="text-center py-24 text-white/40">
            <Zap className="w-10 h-10 mx-auto mb-3 opacity-40" />
            <p className="text-sm">Nenhum template encontrado. Tenta outra pesquisa.</p>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((template, i) => (
              <TemplateCard key={template.id} template={template} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
