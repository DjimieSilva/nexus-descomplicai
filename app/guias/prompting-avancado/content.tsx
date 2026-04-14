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
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-purple-400">{label}</span>}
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

export default function PromptingAvancadoContent() {
  return (
    <>
      {/* 1. Chain-of-Thought */}
      <motion.section id="chain-of-thought" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Chain-of-Thought (CoT)</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A técnica Chain-of-Thought (cadeia de pensamento) consiste em pedir à IA que <strong className="text-white/90">raciocine passo a passo</strong> antes de dar a resposta final. Isto melhora drasticamente a qualidade em tarefas de lógica, matemática e análise.
        </p>
        <p className="mb-4 leading-relaxed text-white/70">
          Em vez de pedir apenas o resultado, instruis o modelo a mostrar o seu raciocínio. Isto força uma &quot;reflexão&quot; que reduz erros e alucinações.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 mb-4">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <span className="mb-2 block text-xs font-bold uppercase text-red-400">Sem CoT</span>
            <p className="text-sm text-white/70">Quanto é 15% de desconto sobre 340 euros com IVA de 23%?</p>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <span className="mb-2 block text-xs font-bold uppercase text-emerald-400">Com CoT</span>
            <p className="text-sm text-white/70">Quanto é 15% de desconto sobre 340 euros com IVA de 23%? Pensa passo a passo, mostra cada cálculo e depois dá o valor final.</p>
          </div>
        </div>
        <PromptBox label="Prompt CoT — Análise de negócio" prompt={`Analisa se vale a pena mudar de fornecedor.

Dados atuais: 2.000 unidades/mês a 3,50€/unidade, entrega em 5 dias.
Proposta nova: 2.000 unidades/mês a 2,80€/unidade, entrega em 12 dias.
Custo de stock parado: 0,05€/unidade/dia.

Pensa passo a passo:
1. Calcula a poupança no preço unitário
2. Calcula o custo extra de stock (dias adicionais)
3. Compara os totais
4. Dá uma recomendação fundamentada`} />
        <TipBox>
          Variações úteis: &quot;Pensa passo a passo&quot;, &quot;Raciocina antes de responder&quot;, &quot;Mostra o teu trabalho&quot;. Qualquer uma destas funciona como trigger de CoT.
        </TipBox>
      </motion.section>

      {/* 2. Few-Shot */}
      <motion.section id="few-shot" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Few-Shot Prompting</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Few-Shot significa dar <strong className="text-white/90">exemplos concretos</strong> do formato e estilo que queres antes de fazer o pedido real. É como mostrar à IA um modelo a seguir. Geralmente 2-3 exemplos são suficientes.
        </p>
        <PromptBox label="Few-Shot — Classificação de feedback" prompt={`Classifica o sentimento de cada review de cliente.

Exemplos:
Review: "Entrega rápida, produto excelente!"
Sentimento: Positivo | Confiança: 95%

Review: "Chegou partido, péssimo embalamento"
Sentimento: Negativo | Confiança: 92%

Review: "O produto é ok, nada de especial"
Sentimento: Neutro | Confiança: 78%

Agora classifica:
Review: "Adorei a qualidade, mas demorou 3 semanas a chegar"
Sentimento:`} />
        <p className="mb-4 leading-relaxed text-white/70">
          A chave do Few-Shot é a <strong className="text-white/90">consistência dos exemplos</strong>. Se usares o mesmo formato em todos, a IA vai replicá-lo fielmente. Isto é especialmente poderoso para classificação de texto, extração de dados estruturados, e conversão de formato.
        </p>
      </motion.section>

      {/* 3. System Prompts */}
      <motion.section id="system-prompts" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">System Prompts e Role-Playing</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Um <strong className="text-white/90">system prompt</strong> é uma instrução inicial que define o comportamento da IA para toda a conversa. É como dar um briefing antes de começar. Role-playing vai mais longe: atribuis uma identidade e expertise específica.
        </p>
        <PromptBox label="System Prompt — Consultor financeiro" prompt={`[SYSTEM]
És um consultor financeiro especializado em PMEs portuguesas.

Regras:
- Responde sempre com base na legislação portuguesa
- Usa exemplos práticos com valores em euros
- Quando mencionares deduções fiscais, cita o artigo relevante
- Se não tiveres certeza, diz explicitamente
- Adapta a linguagem a empresários sem formação financeira

Formato de resposta:
1. Resposta direta (2-3 frases)
2. Explicação detalhada
3. Exemplo prático
4. Próximos passos recomendados`} />
        <PromptBox label="Role-Playing — Editor de conteúdo" prompt={`Age como um editor sénior de uma revista de tecnologia portuguesa.

O teu trabalho é:
- Rever textos para clareza, fluxo e impacto
- Cortar frases desnecessárias (objectivo: -20% de palavras)
- Manter o tom informativo mas acessível
- Sugerir títulos alternativos quando relevante

Para cada revisão, mostra:
[ORIGINAL] → [EDITADO] → [PORQUÊ]

Aqui está o texto para editares:`} />
        <WarningBox>
          Nem todos os modelos tratam system prompts da mesma forma. No ChatGPT (API), é um campo separado. No Gemini e no Claude, podes usar como primeira mensagem com marcadores como [SYSTEM]. O Claude responde especialmente bem a instruções em XML.
        </WarningBox>
      </motion.section>

      {/* 4. Output Estruturado */}
      <motion.section id="structured-output" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Output Estruturado</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Pedir output em formato estruturado (JSON, tabelas, listas com schema) é essencial quando queres usar os resultados da IA noutros sistemas ou manter consistência.
        </p>
        <PromptBox label="Output JSON — Extração de entidades" prompt={`Extrai as entidades do seguinte email e devolve em JSON:

Email: "Olá Pedro, confirmo a reunião de dia 15 de março às 14h
no escritório de Lisboa. Vou trazer a proposta da TechVerde
no valor de 45.000€. Abraço, Maria Santos"

Formato esperado:
{
  "remetente": "string",
  "destinatario": "string",
  "data": "YYYY-MM-DD",
  "hora": "HH:MM",
  "local": "string",
  "empresa_mencionada": "string",
  "valor": number,
  "moeda": "string",
  "tipo_evento": "string"
}`} />
        <TipBox>
          Quando pedes JSON, inclui sempre um exemplo do schema. A IA replica a estrutura com muito mais fiabilidade do que se apenas descreveres o formato em texto.
        </TipBox>
      </motion.section>

      {/* 5. XML Tags */}
      <motion.section id="xml-tags" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">XML Tags e Delimitadores</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Usar XML tags como delimitadores é uma técnica poderosa para <strong className="text-white/90">separar secções</strong> do prompt. O Claude foi especificamente treinado para compreender XML, mas funciona bem em qualquer modelo.
        </p>
        <PromptBox label="XML Tags — Prompt estruturado" prompt={`<tarefa>
Analisa o seguinte artigo e produz um resumo executivo.
</tarefa>

<regras>
- Máximo 150 palavras
- Inclui 3 bullet points com os insights principais
- Tom profissional, linguagem clara
- Identifica 1 ponto de ação concreto
</regras>

<formato>
## Resumo Executivo
[Parágrafo de contexto]

### Insights Principais
- [Insight 1]
- [Insight 2]
- [Insight 3]

### Ação Recomendada
[Ação concreta]
</formato>

<artigo>
[Cola o artigo aqui]
</artigo>`} />
      </motion.section>

      {/* 6. Meta-Prompting */}
      <motion.section id="meta-prompting" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Meta-Prompting</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Meta-prompting é usar a IA para <strong className="text-white/90">melhorar os teus próprios prompts</strong>. Em vez de tentares acertar à primeira, pedes à IA que critique e otimize o teu prompt.
        </p>
        <PromptBox label="Meta-prompt — Otimizador de prompts" prompt={`Vou dar-te um prompt que escrevi. Quero que:

1. Identifiques pontos fracos (ambiguidade, falta de contexto, formato vago)
2. Sugiras uma versão melhorada
3. Expliques cada mudança que fizeste

O meu prompt original:
"Escreve um email para um cliente sobre o atraso na entrega"

Dá-me a versão otimizada e explica as melhorias.`} />
        <TipBox>
          Ciclo de melhoria: Escreve prompt → Testa → Pede à IA para o melhorar → Testa de novo. Em 2-3 iterações, chegas a resultados muito superiores ao prompt original.
        </TipBox>
      </motion.section>

      {/* 7. Exercícios */}
      <motion.section id="exercicios" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Exercícios Práticos</h2>
        <p className="mb-6 leading-relaxed text-white/70">
          A melhor forma de dominar estas técnicas é praticar. Aqui ficam 3 exercícios para experimentares agora:
        </p>
        <div className="space-y-4">
          {[
            { n: 1, title: 'CoT + Análise', desc: 'Pede à IA para comparar dois planos de investimento usando Chain-of-Thought. Dá dados concretos (montante, taxa, prazo) e exige que mostre cada passo do cálculo.' },
            { n: 2, title: 'Few-Shot + Classificação', desc: 'Cria um classificador de emails (urgente/normal/spam) usando 3 exemplos de cada categoria. Depois testa com 5 emails novos e verifica a precisão.' },
            { n: 3, title: 'XML + System Prompt + JSON', desc: 'Combina todas as técnicas: cria um system prompt para um analista de mercado, usa XML para separar dados de instruções, e pede output em JSON estruturado.' },
          ].map((ex) => (
            <div key={ex.n} className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
              <div className="mb-1 flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple-500/20 text-xs font-bold text-purple-400">{ex.n}</span>
                <h3 className="font-semibold text-white/90">{ex.title}</h3>
              </div>
              <p className="text-sm text-white/60">{ex.desc}</p>
            </div>
          ))}
        </div>
        <TryThis>
          <strong>Desafio bónus:</strong> Pega num prompt que uses regularmente no trabalho e aplica pelo menos 2 das técnicas deste guia. Compara a qualidade do resultado antes e depois.
        </TryThis>
      </motion.section>
    </>
  )
}
