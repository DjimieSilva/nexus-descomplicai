'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } },
}

function PromptBox({ prompt, label }: { prompt: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt) } catch { /* noop */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="relative my-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-teal-400">{label}</span>}
      <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-white/75">{prompt}</pre>
      <button onClick={copy} className="absolute right-3 top-3 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs text-white/50 transition hover:bg-white/10 hover:text-white/80">
        {copied ? 'Copiado!' : 'Copiar'}
      </button>
    </div>
  )
}

function TipBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
      <span className="mt-0.5 text-lg">💡</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

function WarningBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
      <span className="mt-0.5 text-lg">⚠️</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

function TryThis({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-6 flex gap-3 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
      <span className="mt-0.5 text-lg">🧪</span>
      <div className="text-sm leading-relaxed text-white/75">{children}</div>
    </div>
  )
}

export default function IAParaEscritaContent() {
  return (
    <>
      {/* 1. Brainstorming */}
      <motion.section id="brainstorm" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Brainstorming e Ideação</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          O momento mais difícil da escrita é quase sempre o início: a página em branco. A IA é extraordinária para ultrapassar este bloqueio porque gera ideias sem julgamento e sem cansaço.
        </p>
        <p className="mb-4 leading-relaxed text-white/70">
          O truque não é pedir &quot;dá-me ideias&quot;. É dar <strong className="text-white/90">contexto, restrições e um ângulo</strong>. Quanto mais específico o pedido, mais originais as sugestões.
        </p>
        <PromptBox label="Prompt — Brainstorm para blog" prompt={`Preciso de ideias para artigos de blog.

Nicho: Produtividade para trabalhadores remotos
Público: Profissionais de 28-40 anos que trabalham a partir de casa
Tom da marca: Prático, sem fluff, baseado em evidência

Gera 10 ideias de artigos que:
- Resolvam um problema concreto (não genéricos)
- Tenham potencial de pesquisa (SEO)
- Não sejam os tópicos óbvios que toda a gente cobre

Para cada ideia inclui:
- Título proposto
- Ângulo diferenciador (o que torna este artigo único)
- 3 subtópicos a cobrir`} />
        <TipBox>
          Depois de receberes as ideias, pede à IA para as <strong>combinar e cruzar</strong>: &quot;Combina a ideia 3 com a 7. Como ficaria um artigo que abordasse ambas?&quot; É aqui que surgem ângulos verdadeiramente originais.
        </TipBox>
      </motion.section>

      {/* 2. Blog Posts */}
      <motion.section id="blog-posts" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Blog Posts e Artigos</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          O workflow mais eficaz não é pedir o artigo inteiro de uma vez. É trabalhar em <strong className="text-white/90">fases</strong>: outline primeiro, depois secção a secção, e finalmente revisão global. Isto dá-te controlo sobre a direção e qualidade.
        </p>
        <PromptBox label="Prompt — Outline detalhado" prompt={`Cria um outline detalhado para o seguinte artigo:

Título: "5 Sistemas de Produtividade Que Realmente Funcionam
Para Quem Trabalha Remoto"

Estrutura pretendida:
- Introdução com hook pessoal (porque este tema importa)
- 5 sistemas (1 secção cada, com prós/contras e para quem serve)
- Comparação rápida (tabela)
- Conclusão com recomendação personalizada

Para cada secção do outline, indica:
- Ponto principal a transmitir
- Exemplo concreto a incluir
- Dados ou estudos relevantes (se existirem)
- Extensão sugerida (nº de palavras)`} />
        <PromptBox label="Prompt — Expandir uma secção" prompt={`Expande a secção 2 do outline: "Time Blocking".

Contexto: Este é o segundo sistema dos 5 no artigo.
O leitor já leu sobre Pomodoro e pode estar céptico.

Escreve:
- 250-300 palavras
- Começa com um cenário relatable ("Imagina que...")
- Explica o método em 3 passos simples
- Inclui um exemplo prático de um dia organizado com time blocking
- Termina com a limitação principal do método
- Tom: conversacional, como se estivesses a explicar a um amigo`} />
        <WarningBox>
          Artigos escritos 100% por IA tendem a soar genéricos. O segredo é adicionar <strong>experiência pessoal</strong>, <strong>opinião própria</strong> e <strong>dados originais</strong>. Usa a IA para a estrutura e rascunho, mas injeta a tua voz no produto final.
        </WarningBox>
      </motion.section>

      {/* 3. Propostas */}
      <motion.section id="propostas" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Propostas e Documentos Profissionais</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Propostas comerciais, relatórios e documentos internos consomem horas. A IA pode gerar estruturas profissionais e adaptar o tom ao contexto.
        </p>
        <PromptBox label="Prompt — Proposta comercial" prompt={`Escreve uma proposta comercial para um serviço de consultoria.

Dados:
- Empresa: Agência digital com 5 anos de mercado
- Cliente: Cadeia de restaurantes (8 localizações)
- Serviço: Redesign do website + gestão de redes sociais 6 meses
- Valor: 12.000€ (pagamento em 3 fases)
- Diferencial: Foco em SEO local e integração com Google Business

Estrutura da proposta:
1. Capa (título profissional)
2. Sobre nós (2 parágrafos, com prova social)
3. Compreensão do desafio (mostra que entendemos o problema)
4. Solução proposta (com deliverables claros)
5. Timeline (marcos por mês)
6. Investimento (breakdown por fase)
7. Porquê nós (3 razões diferenciadora)
8. Próximos passos

Tom: Profissional, confiante, orientado a resultados.`} />
      </motion.section>

      {/* 4. Emails */}
      <motion.section id="emails" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Emails Eficazes</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Emails são a forma de comunicação profissional mais comum. A IA ajuda a encontrar o tom certo, ser conciso e comunicar com clareza, quer seja um email difícil ou uma mensagem de rotina.
        </p>
        <PromptBox label="Prompt — Email difícil" prompt={`Ajuda-me a escrever um email delicado.

Situação: Preciso de dizer a um cliente que o projeto vai
atrasar 2 semanas. A culpa é parcialmente nossa (subestimámos
a complexidade) e parcialmente do cliente (atrasou-se no
feedback por 10 dias).

Objetivos:
- Informar sobre o atraso sem culpar diretamente o cliente
- Assumir a nossa parte de responsabilidade
- Propor uma nova timeline realista
- Manter a relação positiva
- Oferecer algo como compensação (sugestão bem-vinda)

Tom: Profissional, transparente, orientado a soluções.
Máx: 200 palavras (emails longos não são lidos).`} />
        <TipBox>
          Para emails, dá sempre o <strong>contexto emocional</strong> e o <strong>objetivo</strong>. &quot;Preciso de recusar sem fechar a porta&quot; é mais útil do que &quot;escreve um email de recusa&quot;.
        </TipBox>
        <TryThis>
          <strong>Experimenta:</strong> Pega num email que escreveste recentemente e pede à IA: &quot;Reescreve este email com metade das palavras, mantendo toda a informação essencial.&quot; Vais ficar surpreendido com o resultado.
        </TryThis>
      </motion.section>

      {/* 5. Escrita Criativa */}
      <motion.section id="criativa" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Escrita Criativa</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A IA não vai escrever o próximo romance premiado por ti. Mas é um <strong className="text-white/90">sparring partner criativo</strong> fantástico: gera ideias, desenvolve personagens, sugere reviravoltas e ajuda a ultrapassar bloqueios.
        </p>
        <PromptBox label="Prompt — Desenvolvimento de personagem" prompt={`Ajuda-me a desenvolver uma personagem para um conto.

Ponto de partida: Uma arquiteta de 38 anos que descobriu
que o edifício mais famoso que projetou tem uma falha
estrutural grave.

Desenvolve:
- Background (família, formação, 1 evento formativo do passado)
- Motivação principal e medo central
- Como fala (padrões de discurso, expressões típicas)
- Conflito interno face à descoberta
- 3 possíveis reações/decisões que poderia tomar
- Um detalhe físico ou hábito que a torna memorável

Não resolvas o dilema — quero explorar isso eu próprio.`} />
        <p className="mb-4 leading-relaxed text-white/70">
          Para escrita criativa, o Claude tende a ser o melhor modelo. Tem um estilo mais literário e respeita melhor as nuances narrativas. O ChatGPT é bom para brainstorming rápido de ideias e worldbuilding.
        </p>
      </motion.section>

      {/* 6. Edição */}
      <motion.section id="edicao" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Edição e Revisão</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Onde a IA realmente brilha na escrita é na <strong className="text-white/90">edição</strong>. Podes pedir feedback específico sobre estrutura, clareza, ritmo, redundâncias e até verificar se mantiveste o tom ao longo do texto.
        </p>
        <PromptBox label="Prompt — Revisão profunda" prompt={`Revê este texto como um editor profissional.

Foca-te em:
1. CLAREZA: frases confusas ou ambíguas
2. CONCISÃO: palavras/frases desnecessárias (cortar 20%)
3. FLUXO: transições entre parágrafos
4. TOM: consistência ao longo do texto
5. IMPACTO: o início capta atenção? O final é memorável?

Formato da revisão:
- Para cada problema, mostra [ORIGINAL] → [SUGESTÃO]
- Dá uma nota de 1-10 para cada critério
- Termina com 3 sugestões prioritárias

Texto:
[Cola o teu texto aqui]`} />
        <div className="mb-6 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Tipo de Revisão</th>
                <th className="p-3 text-left font-semibold text-white/80">Melhor Modelo</th>
                <th className="p-3 text-left font-semibold text-white/80">Porquê</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                ['Gramática e ortografia', 'ChatGPT', 'Excelente em PT-PT'],
                ['Estilo e tom', 'Claude', 'Melhor sensibilidade literária'],
                ['Estrutura e lógica', 'Claude / ChatGPT', 'Ambos fortes em análise'],
                ['SEO e legibilidade', 'ChatGPT', 'Mais orientado a métricas'],
                ['Feedback criativo', 'Claude', 'Respostas mais nuançadas'],
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5">
                  {row.map((cell, j) => (
                    <td key={j} className={`p-3 ${j === 0 ? 'font-medium text-white/80' : ''}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* 7. Tradução */}
      <motion.section id="traducao" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Tradução e Localização</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A IA ultrapassou largamente ferramentas de tradução tradicionais como o Google Translate. Mas o verdadeiro poder está na <strong className="text-white/90">localização</strong> — adaptar o conteúdo culturalmente, não apenas linguisticamente.
        </p>
        <PromptBox label="Prompt — Localização (não tradução)" prompt={`Traduz e localiza este texto de marketing de EN para PT-PT.

Não quero uma tradução literal. Quero:
- Adaptação cultural para o mercado português
- Expressões naturais em PT-PT (não PT-BR)
- Referências e exemplos relevantes para Portugal
- Manter o impacto emocional do original
- Adaptar unidades, moeda e formatos (€, dd/mm/aaaa)

Se alguma expressão não tiver equivalente natural em português,
sugere uma alternativa e explica porquê.

Texto original:
[Cola o texto aqui]`} />
        <WarningBox>
          Para textos legais, médicos ou técnicos, usa sempre a IA como rascunho e valida com um profissional. A tradução de IA é excelente para marketing e comunicação geral, mas em contextos de alto risco precisa de revisão humana.
        </WarningBox>
      </motion.section>
    </>
  )
}
