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
      {label && <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-indigo-400">{label}</span>}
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

export default function IAEticaSegurancaContent() {
  return (
    <>
      {/* 1. Privacidade */}
      <motion.section id="privacidade" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Privacidade e Dados Pessoais</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Quando usas o ChatGPT, Claude ou Gemini, estás a enviar informação para servidores externos. Tudo o que escreves no chat <strong className="text-white/90">pode ser usado para treinar o modelo</strong> (dependendo do plano e das configurações).
        </p>
        <div className="mb-6 space-y-3">
          {[
            { dot: '🔴', title: 'Nunca partilhar', items: 'Passwords, tokens API, chaves privadas, dados bancários, números de cartão de crédito' },
            { dot: '🟡', title: 'Partilhar com cuidado', items: 'Dados de clientes (anonimizar primeiro), emails internos, documentos com informação sensível' },
            { dot: '🟢', title: 'Seguro partilhar', items: 'Informação pública, textos genéricos, código open-source, perguntas gerais' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <span className="text-xl">{item.dot}</span>
              <div>
                <h3 className="font-semibold text-white/90">{item.title}</h3>
                <p className="text-sm text-white/60">{item.items}</p>
              </div>
            </div>
          ))}
        </div>
        <WarningBox>
          <strong>Samsung, Amazon e Apple</strong> proibiram internamente o uso de ChatGPT depois de funcionários terem colado código proprietário e dados confidenciais no chat. Se trabalhas com informação sensível, usa planos empresariais (que não treinam nos teus dados) ou soluções self-hosted.
        </WarningBox>
        <div className="mb-4 overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.03]">
                <th className="p-3 text-left font-semibold text-white/80">Plataforma</th>
                <th className="p-3 text-left font-semibold text-white/80">Treina nos dados?</th>
                <th className="p-3 text-left font-semibold text-white/80">Opt-out possível?</th>
              </tr>
            </thead>
            <tbody className="text-white/60">
              {[
                ['ChatGPT Free', 'Sim, por defeito', 'Sim (Settings → Data Controls)'],
                ['ChatGPT Plus/Team', 'Não por defeito', 'N/A'],
                ['ChatGPT Enterprise', 'Nunca', 'N/A'],
                ['Claude Free', 'Pode usar', 'Sim (Settings)'],
                ['Claude Pro/Team', 'Não por defeito', 'N/A'],
                ['Gemini Free', 'Sim, por defeito', 'Sim (Activity Controls)'],
                ['Gemini Advanced', 'Não por defeito', 'N/A'],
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
        <TipBox>
          Regra simples: antes de colar algo no chat, pergunta-te &quot;ficaria confortável se isto aparecesse num email público?&quot; Se não, anonimiza os dados ou usa um plano enterprise.
        </TipBox>
      </motion.section>

      {/* 2. Alucinações */}
      <motion.section id="alucinacoes" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Alucinações: Quando a IA Mente</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Alucinações acontecem quando a IA gera informação que <strong className="text-white/90">parece verdadeira mas é completamente inventada</strong>. Estudos, estatísticas, citações, nomes de pessoas, eventos — a IA pode fabricar tudo isto com confiança total.
        </p>
        <p className="mb-4 leading-relaxed text-white/70">
          Isto acontece porque modelos de linguagem são, na essência, máquinas de prever a próxima palavra. Não &quot;sabem&quot; coisas — calculam o que é estatisticamente provável. E por vezes, o provável não é o verdadeiro.
        </p>
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
            <h3 className="mb-2 font-semibold text-red-400">Áreas de alto risco</h3>
            <ul className="space-y-1 text-sm text-white/60">
              <li>- Factos históricos e datas</li>
              <li>- Estatísticas e estudos científicos</li>
              <li>- Informação legal e regulatória</li>
              <li>- Citações e referências bibliográficas</li>
              <li>- Informação médica e de saúde</li>
            </ul>
          </div>
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <h3 className="mb-2 font-semibold text-emerald-400">Como mitigar</h3>
            <ul className="space-y-1 text-sm text-white/60">
              <li>- Pede fontes e verifica-as</li>
              <li>- Usa web browsing quando disponível</li>
              <li>- Cruza informação com 2+ fontes</li>
              <li>- Pergunta: &quot;Tens certeza? Confirma.&quot;</li>
              <li>- Para dados críticos, usa ferramentas de fact-checking</li>
            </ul>
          </div>
        </div>
        <PromptBox label="Prompt — Forçar honestidade" prompt={`Responde à seguinte pergunta.

REGRAS IMPORTANTES:
- Se não tiveres a certeza, diz "não tenho certeza"
- Se estiveres a inferir (vs factos confirmados), indica claramente
- Distingue entre factos verificáveis e a tua interpretação
- Se mencionares estudos ou dados, indica a fonte
- Prefere dizer "não sei" a inventar

Pergunta: [A tua pergunta aqui]`} />
      </motion.section>

      {/* 3. Viés */}
      <motion.section id="vies" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Viés e Discriminação</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Os modelos de IA são treinados com dados da internet. A internet tem viéses. Logo, os modelos herdam esses viéses. Isto manifesta-se de formas subtis mas impactantes:
        </p>
        <ul className="mb-4 space-y-2 text-white/70">
          <li className="flex gap-2"><span className="text-indigo-400">•</span> <strong className="text-white/90">Viés de género:</strong> Associar certas profissões a géneros (enfermeira = mulher, engenheiro = homem)</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> <strong className="text-white/90">Viés cultural:</strong> Perspetiva anglo-saxónica como padrão. Referências predominantemente americanas</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> <strong className="text-white/90">Viés socioeconómico:</strong> Soluções que assumem acesso a recursos que nem todos têm</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> <strong className="text-white/90">Viés linguístico:</strong> Melhor desempenho em inglês do que em português ou outras línguas</li>
        </ul>
        <PromptBox label="Prompt — Verificar viés" prompt={`Revê o seguinte texto para potenciais viéses:

[Cola o texto aqui]

Verifica:
1. Linguagem inclusiva (género, idade, origem)
2. Assunções implícitas sobre o leitor
3. Perspetivas culturais que possam excluir alguém
4. Estereótipos subtis na escolha de exemplos
5. Acessibilidade da linguagem

Para cada problema encontrado, sugere uma alternativa.`} />
        <TipBox>
          Quando usas IA para contratação, avaliação de candidatos ou decisões que afetam pessoas, o viés pode ter consequências legais. Na Europa, o AI Act classifica estas utilizações como &quot;alto risco&quot; com requisitos específicos de transparência.
        </TipBox>
      </motion.section>

      {/* 4. Quando NÃO usar */}
      <motion.section id="quando-nao-usar" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Quando NÃO Usar IA</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          A IA é uma ferramenta poderosa, mas não é a ferramenta certa para tudo. Aqui estão situações em que <strong className="text-white/90">não deves confiar na IA sem supervisão humana rigorosa</strong>:
        </p>
        <div className="space-y-3 mb-4">
          {[
            { title: 'Decisões médicas', desc: 'Nunca uses IA para diagnóstico ou tratamento. Pode servir para pesquisa preliminar, mas a decisão é sempre do profissional de saúde.' },
            { title: 'Aconselhamento jurídico', desc: 'A IA pode ajudar a entender conceitos legais, mas não substitui um advogado. Leis variam por jurisdição e contexto.' },
            { title: 'Decisões financeiras de alto valor', desc: 'Investimentos, contratos, obrigações fiscais — usa a IA para análise, mas a decisão final exige validação profissional.' },
            { title: 'Textos que precisam de 100% de precisão', desc: 'Relatórios regulatórios, documentos legais, publicações científicas — a IA pode alucinar dados e citações.' },
            { title: 'Quando afeta pessoas vulneráveis', desc: 'Decisões sobre benefícios sociais, acesso a serviços, avaliações de crédito — o viés algorítmico pode causar dano real.' },
            { title: 'Quando a privacidade é crítica', desc: 'Dados de saúde, informação de menores, segredos comerciais — o risco de fuga de dados supera o benefício.' },
          ].map((item, i) => (
            <div key={i} className="flex gap-3 rounded-lg border border-red-500/10 bg-red-500/5 p-3">
              <span className="mt-0.5 text-red-400">🚫</span>
              <div>
                <h3 className="font-semibold text-sm text-white/80">{item.title}</h3>
                <p className="text-sm text-white/50">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 5. Práticas Responsáveis */}
      <motion.section id="praticas" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Práticas Responsáveis</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Usar IA de forma responsável não é complicado. Segue estes princípios:
        </p>
        <div className="space-y-3">
          {[
            { n: 1, title: 'Transparência', desc: 'Se o conteúdo foi gerado ou assistido por IA, diz. Não faz de ti menos competente — faz de ti mais honesto.' },
            { n: 2, title: 'Verificação', desc: 'A IA gera, tu verificas. Nunca publiques ou envies nada sem rever. \'Confiar mas verificar\' é a regra de ouro.' },
            { n: 3, title: 'Anonimização', desc: 'Antes de colar dados no chat, remove nomes, emails, números de telefone e qualquer informação identificável.' },
            { n: 4, title: 'Pensamento crítico', desc: 'Questiona sempre. Se a IA diz algo surpreendente, verifica. Se concorda demasiado contigo, desconfia.' },
            { n: 5, title: 'Complementaridade', desc: 'Usa a IA para potenciar as tuas capacidades, não para as substituir. O melhor trabalho combina humano + IA.' },
            { n: 6, title: 'Atualização constante', desc: 'As regras e capacidades mudam rapidamente. O que é verdade hoje pode não ser amanhã. Mantém-te informado.' },
          ].map((item) => (
            <div key={item.n} className="flex gap-3 rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500/10 text-xs font-bold text-indigo-400">{item.n}</span>
              <div>
                <h3 className="font-semibold text-sm text-white/90">{item.title}</h3>
                <p className="text-sm text-white/60">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 6. RGPD */}
      <motion.section id="rgpd" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">RGPD e Enquadramento Legal</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Na Europa, o uso de IA está regulado pelo <strong className="text-white/90">RGPD</strong> (proteção de dados) e pelo novo <strong className="text-white/90">AI Act</strong> (regulamento europeu de IA). Pontos essenciais:
        </p>
        <ul className="mb-4 space-y-2 text-white/70">
          <li className="flex gap-2"><span className="text-indigo-400">•</span> Dados pessoais de cidadãos europeus estão protegidos pelo RGPD, mesmo quando processados por IA americana</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> O AI Act classifica sistemas de IA em 4 níveis de risco: inaceitável, alto, limitado e mínimo</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> IA usada para recrutamento, crédito ou serviços públicos é classificada como &quot;alto risco&quot;</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> A transparência é obrigatória: se um chatbot interage com pessoas, deve identificar-se como IA</li>
          <li className="flex gap-2"><span className="text-indigo-400">•</span> Deepfakes devem ser obrigatoriamente sinalizados</li>
        </ul>
        <WarningBox>
          Se a tua empresa usa IA para processar dados de clientes europeus, tens obrigações legais. Consulta o DPO (Data Protection Officer) da tua organização ou um advogado especializado em proteção de dados antes de implementar soluções com IA.
        </WarningBox>
      </motion.section>

      {/* 7. Checklist */}
      <motion.section id="checklist" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="mb-12">
        <h2 className="mb-4 text-2xl font-bold">Checklist de Uso Ético</h2>
        <p className="mb-4 leading-relaxed text-white/70">
          Antes de usar IA numa tarefa, passa por esta checklist rápida:
        </p>
        <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-5">
          <div className="space-y-3">
            {[
              'Os dados que vou partilhar são seguros para uso externo?',
              'Anonimizei toda a informação pessoal identificável?',
              'O output será verificado por um humano antes de ser usado?',
              'Estou a usar o plano/ferramenta adequado ao nível de sensibilidade?',
              'Se o resultado for publicado, vou indicar que foi assistido por IA?',
              'Verifiquei se há viés no output que possa prejudicar alguém?',
              'A tarefa é adequada para IA ou requer julgamento humano exclusivo?',
              'Tenho um plano B se a IA falhar ou gerar resultados incorretos?',
            ].map((item, i) => (
              <label key={i} className="flex items-start gap-3 cursor-pointer group">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5 accent-indigo-500" />
                <span className="text-sm text-white/70 group-hover:text-white/90 transition">{item}</span>
              </label>
            ))}
          </div>
        </div>
        <TryThis>
          <strong>Exercício:</strong> Pensa na última vez que usaste IA no trabalho. Passa a tarefa por esta checklist. Havia algum ponto que podias ter feito melhor? Usa isso como aprendizagem para a próxima vez.
        </TryThis>
      </motion.section>
    </>
  )
}
