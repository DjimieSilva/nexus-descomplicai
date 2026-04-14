'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, ComparisonTable, Divider,
} from '../[slug]/GuideComponents'

export default function Prompting101Content() {
  return (
    <>
      <H2 id="porque-importa">Porque é Que o Prompting Importa</H2>
      <P>
        A diferença entre uma resposta inútil e uma resposta brilhante da IA está quase sempre no
        prompt. Não na ferramenta, não no modelo, não no plano que pagas. <B>No que escreves.</B>
      </P>
      <P>
        Um prompt é a instrução que dás à IA. Tal como explicar uma tarefa a um colega novo:
        se fores vago, o resultado é vago. Se fores específico, o resultado surpreende-te.
      </P>
      <P>
        Este guia ensina-te as técnicas que os melhores utilizadores de IA usam diariamente.
        Funcionam com ChatGPT, Claude, Gemini ou qualquer outro modelo.
      </P>

      <Divider />

      <H2 id="framework-core">O Framework CORE</H2>
      <P>
        Criámos um framework simples para te ajudar a estruturar prompts. Chama-se <B>CORE</B>:
      </P>
      <UL>
        <LI><B>C</B>ontexto — Quem és, qual é a situação</LI>
        <LI><B>O</B>bjetivo — O que queres que a IA faça</LI>
        <LI><B>R</B>estrições — Limites de formato, tom, tamanho</LI>
        <LI><B>E</B>xemplo — Mostrar o estilo ou formato desejado</LI>
      </UL>

      <P>Vejamos a diferença entre um prompt sem e com o framework CORE:</P>

      <ComparisonTable
        headers={['Sem CORE', 'Com CORE']}
        rows={[
          [
            'Escreve um post para Instagram',
            'Sou dono de uma cafetaria artesanal no Porto (Contexto). Escreve um post Instagram (Objetivo) com máximo 150 palavras, tom casual e 3-5 hashtags (Restrições). Estilo semelhante a: "O café da manhã não é só café. É o ritual que te prepara para tudo." (Exemplo)',
          ],
        ]}
      />

      <TryThis>
        Pega numa tarefa que costumas pedir à IA e reescreve o prompt usando o framework CORE.
        Compara a qualidade das respostas antes e depois.
      </TryThis>

      <Divider />

      <H2 id="tecnicas-avancadas">Técnicas Avançadas de Prompting</H2>

      <H3 id="role-prompting">Role Prompting — Dar um papel à IA</H3>
      <P>
        Quando dizes à IA <B>quem ser</B>, ela ajusta o vocabulário, o nível de detalhe e a abordagem.
      </P>
      <PromptBlock label="Prompt">
{`És um nutricionista desportivo com 15 anos de experiência.
O teu paciente é um homem de 35 anos, 80kg, que treina
CrossFit 4x por semana e quer perder 5kg de gordura
mantendo a massa muscular.

Cria um plano alimentar semanal realista com:
- 5 refeições por dia
- Calorias e macros por refeição
- Opções acessíveis em supermercados portugueses`}
      </PromptBlock>

      <H3 id="chain-of-thought">Chain-of-Thought — Pedir raciocínio</H3>
      <P>
        Quando pedes à IA para &quot;pensar passo a passo&quot;, ela ativa um raciocínio mais profundo
        e comete menos erros. Isto é especialmente útil para matemática, lógica e decisões complexas.
      </P>
      <PromptBlock label="Prompt">
{`Tenho duas propostas de emprego:
- Empresa A: 2.000€ líquidos, remoto, startup, sem seguro
- Empresa B: 1.700€ líquidos, híbrido (3 dias escritório),
  multinacional, seguro de saúde, subsídio alimentação 7,63€/dia

Analisa passo a passo qual é a melhor opção financeiramente,
considerando custos de deslocação (40€/mês em transportes),
valor real do seguro (~60€/mês) e subsídio alimentação.`}
      </PromptBlock>

      <H3 id="few-shot">Few-Shot — Dar exemplos</H3>
      <P>
        Mostra 2-3 exemplos do resultado que queres e a IA replica o padrão. Esta técnica é
        incrivelmente poderosa para manter consistência.
      </P>
      <PromptBlock label="Prompt">
{`Transforma estas descrições de produto em títulos apelativos
para um e-commerce. Segue o padrão dos exemplos:

Descrição: Mochila impermeável com bolso para portátil 15"
Título: Mochila Urban Pro — À Prova de Chuva, Pronta Para Tudo

Descrição: Garrafa térmica de aço inox, mantém 24h frio
Título: Garrafa IceSteel 24H — O Frio Que Te Acompanha

Agora faz o mesmo para:
Descrição: Caderno A5 com capa de cortiça e papel reciclado
Descrição: Power bank 20.000mAh com carregamento solar
Descrição: Óculos de sol com lentes polarizadas e armação de bambu`}
      </PromptBlock>

      <Tip>
        A técnica few-shot é a mais subestimada do prompting. Dois bons exemplos valem mais do que
        um parágrafo inteiro de instruções.
      </Tip>

      <Divider />

      <H2 id="mega-prompt">O Mega Prompt: Instruções Completas</H2>
      <P>
        Para tarefas complexas, combina tudo num único prompt estruturado. Aqui está um exemplo real:
      </P>
      <PromptBlock label="Mega Prompt — Proposta Comercial">
{`# Papel
És um consultor de negócios especializado em PMEs portuguesas.

# Contexto
Tenho uma empresa de design gráfico com 3 funcionários.
Faturação anual: 180.000€. Quero expandir para branding completo.

# Tarefa
Cria uma proposta comercial para um potencial cliente
(restaurante novo no Chiado, Lisboa) que inclua:

# Estrutura
1. Capa com nome da empresa e do cliente
2. Resumo executivo (máx 100 palavras)
3. 3 pacotes de serviços (Essencial, Profissional, Premium)
4. Tabela de preços com discriminação
5. Timeline de entrega
6. Porquê nós (3 diferenciadores)
7. Próximos passos

# Restrições
- Tom profissional mas acessível
- Preços realistas para o mercado português
- Máximo 2 páginas se fosse impresso
- Usa € (não $)`}
      </PromptBlock>

      <CommonMistake>
        Não tentes meter tudo num só prompt mega-complexo logo à primeira. Começa simples, vê a resposta,
        e depois refina. Prompting é iterativo, não é uma tentativa única.
      </CommonMistake>

      <Divider />

      <H2 id="erros-prompting">5 Erros de Prompting Que Todos Cometem</H2>
      <OL>
        <LI>
          <B>Ser vago</B> — &quot;Faz-me um texto bonito&quot; não funciona. Especifica o tema, tom,
          tamanho e público.
        </LI>
        <LI>
          <B>Esquecer o contexto</B> — A IA não sabe nada sobre ti a menos que lhe digas. Quem és,
          para que é, qual o objetivo.
        </LI>
        <LI>
          <B>Não iterar</B> — A resposta não ficou boa? Não abandones. Diz &quot;torna mais curto&quot;,
          &quot;muda o tom&quot;, &quot;foca mais em X&quot;. A conversa é a ferramenta.
        </LI>
        <LI>
          <B>Pedir tudo de uma vez</B> — Para tarefas complexas, divide em passos. Primeiro pede a
          estrutura, depois o conteúdo, depois a revisão.
        </LI>
        <LI>
          <B>Não dar exemplos</B> — Se tens um estilo ou formato específico em mente, mostra-o.
          A IA é excelente a replicar padrões.
        </LI>
      </OL>

      <Divider />

      <H2 id="templates-prontos">Templates Prontos Para Usar</H2>

      <H3 id="template-resumo">Resumo de reunião</H3>
      <PromptBlock label="Template">
{`Resume esta reunião em formato estruturado:
- Participantes:
- Decisões tomadas:
- Action items (quem, o quê, prazo):
- Temas pendentes:

Notas da reunião:
[cola aqui]`}
      </PromptBlock>

      <H3 id="template-feedback">Dar feedback</H3>
      <PromptBlock label="Template">
{`Preciso de dar feedback construtivo a um colega sobre [situação].
Usa o modelo SBI:
- Situação: quando e onde aconteceu
- Comportamento: o que foi observado (sem julgamentos)
- Impacto: o efeito concreto

Tom: empático mas direto. Objetivo: melhorar, não criticar.`}
      </PromptBlock>

      <H3 id="template-analise">Análise de decisão</H3>
      <PromptBlock label="Template">
{`Ajuda-me a decidir entre [Opção A] e [Opção B].

Para cada opção, analisa:
1. Prós (mínimo 3)
2. Contras (mínimo 3)
3. Riscos ocultos
4. Custo real (incluindo custos escondidos)
5. Melhor cenário e pior cenário

No final, dá a tua recomendação fundamentada.`}
      </PromptBlock>

      <TryThis>
        Guarda estes templates num documento e adapta-os ao teu trabalho. Os melhores utilizadores de IA
        têm uma biblioteca de prompts testados que reutilizam constantemente.
      </TryThis>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        O prompting é uma competência que melhora com a prática. Começa por aplicar o framework CORE
        às tarefas que fazes todos os dias. Em duas semanas, a diferença nos resultados vai ser notória.
      </P>
      <P>
        Para ver estas técnicas em ação no contexto profissional, lê o nosso guia <B>AI no Trabalho</B>.
        E para evitar armadilhas comuns, consulta <B>Os 10 Erros Mais Comuns ao Usar AI</B>.
      </P>
    </>
  )
}
