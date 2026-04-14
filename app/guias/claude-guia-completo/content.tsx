'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, ComparisonTable, Divider,
} from '../[slug]/GuideComponents'

export default function ClaudeGuiaCompletoContent() {
  return (
    <>
      <H2 id="o-que-e-o-claude">O Que é o Claude?</H2>
      <P>
        O Claude é um assistente de IA criado pela Anthropic, uma empresa fundada por ex-investigadores da OpenAI.
        A sua grande diferença? Foi construído com <B>segurança e honestidade</B> como prioridade. Na prática,
        isso significa que o Claude tende a ser mais cuidadoso, admite quando não sabe algo, e recusa pedidos
        que considere problemáticos.
      </P>
      <P>
        Mas não te enganes: ser &quot;seguro&quot; não significa ser limitado. O Claude é extraordinariamente
        capaz em escrita, análise, programação e raciocínio lógico. Muitos profissionais consideram-no
        superior ao ChatGPT em tarefas que exigem nuance e profundidade.
      </P>

      <Tip>
        O Claude tem uma vantagem técnica enorme: consegue processar até <B>200.000 tokens</B> de contexto
        (cerca de 150.000 palavras). Isto significa que podes enviar um livro inteiro ou dezenas de documentos
        numa única conversa.
      </Tip>

      <Divider />

      <H2 id="criar-conta-claude">Como Começar a Usar</H2>
      <Step number={1} title="Vai a claude.ai">
        Abre <B>claude.ai</B> no browser. Clica em &quot;Sign up&quot;.
      </Step>
      <Step number={2} title="Cria conta com email ou Google">
        O processo é semelhante ao ChatGPT. Podes usar email ou conta Google.
      </Step>
      <Step number={3} title="Escolhe o teu plano">
        A versão gratuita dá-te acesso ao Claude Sonnet. O plano Pro (20$/mês) desbloqueia o Claude Opus,
        que é o modelo mais inteligente, e dá-te muito mais mensagens por dia.
      </Step>
      <Step number={4} title="Começa a conversar">
        A interface é minimalista. Uma caixa de texto, e pronto. Escreve o teu primeiro prompt.
      </Step>

      <Divider />

      <H2 id="claude-vs-chatgpt">Claude vs ChatGPT: Diferenças Reais</H2>
      <P>
        Não se trata de qual é &quot;melhor&quot; — são ferramentas diferentes com pontos fortes diferentes.
        Aqui está uma comparação honesta:
      </P>

      <ComparisonTable
        headers={['Aspeto', 'Claude', 'ChatGPT']}
        rows={[
          ['Escrita longa', 'Excelente — mantém qualidade em textos longos', 'Bom, mas tende a perder coerência'],
          ['Análise de documentos', 'Superior — processa 200K tokens', 'Limitado a ~128K tokens'],
          ['Programação', 'Muito bom, especialmente em explicar código', 'Muito bom, especialmente em gerar código'],
          ['Criatividade', 'Mais subtil e literário', 'Mais direto e comercial'],
          ['Honestidade', 'Admite incertezas com frequência', 'Tende a responder com confiança mesmo sem certeza'],
          ['Imagens', 'Analisa imagens, não gera', 'Analisa e gera imagens (DALL-E)'],
          ['Plugins/GPTs', 'Não tem equivalente', 'GPT Store com milhares de opções'],
          ['Preço (Pro)', '20$/mês', '20$/mês'],
        ]}
      />

      <Divider />

      <H2 id="quando-usar-claude">Quando Usar o Claude</H2>
      <P>
        O Claude brilha especialmente nestas situações:
      </P>

      <H3 id="documentos-longos">Análise de documentos longos</H3>
      <P>
        Tens um contrato de 50 páginas, um relatório trimestral ou um manual técnico?
        Envia diretamente ao Claude e faz perguntas específicas.
      </P>
      <PromptBlock label="Prompt">
{`Lê o documento em anexo (contrato de arrendamento) e:
1. Resume as 5 cláusulas mais importantes para o inquilino
2. Identifica possíveis riscos ou cláusulas abusivas
3. Lista prazos e datas que preciso de cumprir`}
      </PromptBlock>

      <H3 id="escrita-qualidade">Escrita de qualidade</H3>
      <P>
        Para artigos, relatórios, propostas ou qualquer texto que precise de nuance e profundidade,
        o Claude tende a produzir resultados mais naturais e menos &quot;robóticos&quot;.
      </P>
      <PromptBlock label="Prompt">
{`Escreve um artigo de opinião (600 palavras) sobre o impacto
da IA na educação em Portugal. Tom: informado mas acessível.
Público: professores do ensino secundário.
Inclui exemplos concretos e evita jargão técnico.`}
      </PromptBlock>

      <H3 id="raciocinio-complexo">Raciocínio complexo</H3>
      <P>
        Problemas de lógica, análise de dados, ou situações que exigem pensar passo a passo.
      </P>
      <PromptBlock label="Prompt">
{`Tenho uma loja online que vende 3 produtos:
- Produto A: margem 40%, 100 vendas/mês
- Produto B: margem 25%, 300 vendas/mês
- Produto C: margem 60%, 20 vendas/mês

Tenho orçamento de publicidade de 500€/mês.
Em qual produto devo investir mais para maximizar o lucro?
Mostra o raciocínio passo a passo.`}
      </PromptBlock>

      <TryThis>
        Pega num documento que tenhas (um PDF, um contrato, umas notas de aula) e envia ao Claude com
        a pergunta: &quot;Resume este documento e identifica os 3 pontos mais importantes para mim.&quot;
      </TryThis>

      <Divider />

      <H2 id="funcionalidades-unicas">Funcionalidades Que Só o Claude Tem</H2>
      <UL>
        <LI>
          <B>Projects</B> — Podes criar &quot;projetos&quot; com instruções fixas e documentos de referência.
          Ideal para trabalhos recorrentes: o Claude lembra-se do contexto sem teres de repetir.
        </LI>
        <LI>
          <B>Artifacts</B> — Quando o Claude gera código, documentos ou diagramas, apresenta-os num
          painel lateral interativo. Podes editar, copiar ou descarregar diretamente.
        </LI>
        <LI>
          <B>Thinking mode</B> — O Claude pode mostrar o seu &quot;raciocínio interno&quot; antes de
          responder, permitindo-te ver como chegou à resposta.
        </LI>
        <LI>
          <B>Styles</B> — Podes escolher entre estilos de resposta (conciso, explicativo, formal)
          ou criar estilos personalizados.
        </LI>
      </UL>

      <CommonMistake>
        Muitas pessoas tentam usar o Claude exatamente como usam o ChatGPT. São ferramentas diferentes.
        O Claude responde melhor quando lhe dás contexto rico e pedes análise profunda, em vez de pedidos
        curtos e genéricos.
      </CommonMistake>

      <Divider />

      <H2 id="dicas-pro">Dicas Para Tirar o Máximo do Claude</H2>
      <OL>
        <LI>
          <B>Usa Projects para trabalho recorrente</B> — Se revisas contratos regularmente, cria um
          projeto com as tuas instruções e critérios. O Claude aplica-os automaticamente.
        </LI>
        <LI>
          <B>Envia documentos completos</B> — Não resumas tu. Envia o documento inteiro e deixa o Claude
          processar. Ele é melhor a encontrar padrões em textos longos do que tu a decidir o que cortar.
        </LI>
        <LI>
          <B>Pede para pensar primeiro</B> — Adiciona &quot;Pensa passo a passo antes de responder&quot;
          ao teu prompt. O Claude ativa o raciocínio mais profundo.
        </LI>
        <LI>
          <B>Combina com ChatGPT</B> — Usa o ChatGPT para tarefas rápidas e geração de imagens.
          Usa o Claude para análise, escrita longa e documentos. São complementares, não rivais.
        </LI>
      </OL>

      <Tip>
        O Claude é particularmente bom a seguir instruções complexas com múltiplos critérios. Não tenhas
        medo de escrever prompts longos e detalhados — quanto mais contexto, melhor o resultado.
      </Tip>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        Agora que conheces o Claude, experimenta-o em paralelo com o ChatGPT durante uma semana. Faz a mesma
        pergunta a ambos e compara as respostas. Vais rapidamente perceber quando usar cada um.
      </P>
      <P>
        Para aprofundar, lê o nosso guia sobre <B>A Arte do Prompting</B> — as técnicas aplicam-se a todos
        os modelos de IA. E se quiseres uma comparação mais detalhada com o Gemini, consulta o guia
        <B> ChatGPT vs Claude vs Gemini</B>.
      </P>
    </>
  )
}
