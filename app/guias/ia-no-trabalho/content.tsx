'use client'

import {
  H2, H3, P, B, UL, LI, PromptBlock, TryThis, CommonMistake, Tip, ComparisonTable, Divider,
} from '../[slug]/GuideComponents'

export default function IANoTrabalhoContent() {
  return (
    <>
      <H2 id="introducao">A IA Já Está no Teu Escritório</H2>
      <P>
        Não estamos a falar do futuro. A IA já é usada por milhões de profissionais diariamente
        para poupar horas de trabalho repetitivo. A questão não é <B>se</B> vais usar IA no trabalho,
        mas <B>quando</B> — e quem começa mais cedo tem vantagem.
      </P>
      <P>
        Este guia mostra-te como aplicar IA em tarefas reais do dia-a-dia, com prompts prontos a copiar.
        Não precisas de ser técnico. Se sabes escrever um email, sabes usar IA no trabalho.
      </P>

      <Tip>
        Segundo um estudo da Harvard Business School (2023), consultores que usaram IA completaram tarefas
        <B> 25% mais rápido</B> e com <B>40% mais qualidade</B>. A chave é saber onde e como aplicá-la.
      </Tip>

      <Divider />

      <H2 id="emails">Emails: Escrever Melhor em Menos Tempo</H2>
      <P>
        O email é provavelmente a tarefa onde a IA tem mais impacto imediato. Não para te substituir,
        mas para te dar um primeiro rascunho que depois personalizas.
      </P>

      <H3 id="email-resposta">Responder a um email difícil</H3>
      <PromptBlock label="Prompt">
{`Um cliente enviou-me este email a reclamar (cola abaixo).
Escreve uma resposta que:
- Reconheça o problema sem admitir culpa legal
- Proponha uma solução concreta
- Mantenha tom profissional e empático
- Máximo 8 frases

Email do cliente:
[cola aqui]`}
      </PromptBlock>

      <H3 id="email-follow-up">Follow-up educado</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de follow-up para um potencial cliente
que não respondeu à minha proposta enviada há 10 dias.
Tom: amigável, sem pressão, mas que mostre disponibilidade.
Incluir uma pergunta aberta para reativar a conversa.
Máximo 5 frases.`}
      </PromptBlock>

      <CommonMistake>
        Enviar o texto da IA sem editar. A IA escreve o esqueleto — tu adicionas os detalhes pessoais,
        o contexto específico e o teu estilo. O objetivo é poupar 80% do tempo, não 100%.
      </CommonMistake>

      <Divider />

      <H2 id="reunioes">Reuniões: Antes, Durante e Depois</H2>

      <H3 id="preparar-reuniao">Preparar uma reunião</H3>
      <PromptBlock label="Prompt">
{`Vou ter uma reunião com um potencial parceiro de negócio
(empresa de logística em Portugal). É a primeira reunião.

Prepara:
1. Agenda sugerida (30 minutos)
2. 5 perguntas estratégicas para fazer
3. 3 possíveis objeções e como responder
4. Pontos-chave a transmitir sobre a minha empresa
   (somos uma agência de marketing digital com 8 clientes)`}
      </PromptBlock>

      <H3 id="resumo-reuniao">Resumir notas de reunião</H3>
      <PromptBlock label="Prompt">
{`Transforma estas notas desorganizadas da reunião num
resumo executivo com:
- Decisões tomadas
- Tarefas atribuídas (quem, o quê, quando)
- Próximos passos
- Questões pendentes

Notas:
[cola aqui as tuas notas rápidas]`}
      </PromptBlock>

      <TryThis>
        Na tua próxima reunião, tira notas rápidas no telemóvel (mesmo desorganizadas). Depois,
        envia ao ChatGPT ou Claude com o prompt acima. Em 30 segundos tens um resumo profissional.
      </TryThis>

      <Divider />

      <H2 id="documentos">Documentos e Relatórios</H2>

      <H3 id="relatorio">Criar um relatório</H3>
      <PromptBlock label="Prompt">
{`Cria a estrutura de um relatório mensal de marketing digital:

Dados do mês:
- Investimento em ads: 2.500€
- Leads gerados: 87
- Custo por lead: 28,74€
- Taxa de conversão: 3,2%
- Vendas atribuídas: 12.400€

Quero:
1. Resumo executivo (3 frases)
2. Métricas com análise (acima/abaixo da média do setor)
3. O que funcionou e o que não funcionou
4. Recomendações para o próximo mês
5. Gráfico descritivo (tabela com comparação mês anterior)

Tom: profissional, orientado a resultados. Para apresentar à direção.`}
      </PromptBlock>

      <H3 id="revisao-texto">Rever e melhorar um texto</H3>
      <PromptBlock label="Prompt">
{`Revê este texto e melhora-o mantendo a minha voz:
- Corrige erros gramaticais
- Melhora a clareza das frases
- Remove redundâncias
- Sugere uma frase alternativa quando a original é fraca
- Mantém o tom [formal/informal/técnico]

Texto:
[cola aqui]`}
      </PromptBlock>

      <Tip>
        A IA é extraordinária como <B>revisor</B>. Mesmo que escrevas tudo do zero, usa-a para uma
        segunda opinião. Pede &quot;identifica os 3 pontos mais fracos deste texto e sugere melhorias&quot;.
      </Tip>

      <Divider />

      <H2 id="por-profissao">AI Por Profissão: Casos de Uso</H2>

      <ComparisonTable
        headers={['Profissão', 'Caso de uso', 'Tempo poupado']}
        rows={[
          ['Marketing', 'Gerar ideias de conteúdo, copywriting, análise de concorrência', '5-10h/semana'],
          ['Vendas', 'Emails de prospecção, preparação de reuniões, propostas', '3-5h/semana'],
          ['RH', 'Descrições de funções, triagem de CVs, templates de feedback', '4-8h/semana'],
          ['Finanças', 'Análise de dados, relatórios, explicar métricas', '3-6h/semana'],
          ['Jurídico', 'Revisão de contratos, pesquisa legal, resumo de legislação', '5-10h/semana'],
          ['Educação', 'Planos de aula, exercícios, feedback personalizado', '4-7h/semana'],
          ['Gestão', 'Resumos de reunião, planeamento, comunicação interna', '3-5h/semana'],
        ]}
      />

      <Divider />

      <H2 id="dados-analise">Análise de Dados Para Não-Técnicos</H2>
      <P>
        Tens um ficheiro Excel com dados de vendas? A IA pode analisá-los sem precisares de saber fórmulas.
      </P>
      <PromptBlock label="Prompt">
{`Analisa este ficheiro de vendas (em anexo) e diz-me:
1. Qual o produto mais vendido e qual o menos vendido?
2. Qual o mês com melhor performance?
3. Há alguma tendência visível (crescimento, declínio)?
4. 3 insights que não são óbvios à primeira vista
5. Recomendações baseadas nos dados

Apresenta os resultados numa tabela quando possível.`}
      </PromptBlock>

      <CommonMistake>
        Enviar ficheiros com dados confidenciais de clientes ou financeiros da empresa para a IA.
        Verifica as políticas de privacidade da tua empresa e usa a versão Enterprise se possível
        (ChatGPT Team/Enterprise ou Claude for Business).
      </CommonMistake>

      <Divider />

      <H2 id="automatizar">Como Automatizar Tarefas Repetitivas</H2>
      <P>
        Se fazes a mesma tarefa todas as semanas, cria um <B>template de prompt</B> que podes reutilizar:
      </P>
      <UL>
        <LI><B>Relatório semanal</B> — Mesmo prompt, diferentes dados. Só mudas os números.</LI>
        <LI><B>Newsletter</B> — Mesmo formato, diferentes temas. O tom e a estrutura ficam consistentes.</LI>
        <LI><B>Respostas a clientes</B> — Templates por tipo de pergunta que personalizas em segundos.</LI>
        <LI><B>Análise de concorrência</B> — Mesmo framework de análise, diferentes empresas.</LI>
      </UL>

      <TryThis>
        Identifica as 3 tarefas que mais tempo te roubam por semana. Para cada uma, escreve um prompt
        template. Guarda-os nas Instruções Personalizadas do ChatGPT ou num Project do Claude.
      </TryThis>

      <Divider />

      <H2 id="regras-ouro">5 Regras de Ouro da IA no Trabalho</H2>
      <UL>
        <LI><B>A IA é o primeiro rascunho, nunca o produto final</B> — Revê sempre antes de enviar.</LI>
        <LI><B>Não envies dados confidenciais</B> — Nomes de clientes, dados financeiros, passwords.</LI>
        <LI><B>Poupa tempo no repetitivo, investe tempo no criativo</B> — Usa IA para tarefas mecânicas, liberta-te para estratégia.</LI>
        <LI><B>Aprende a iterar</B> — O primeiro resultado raramente é perfeito. Refina em 2-3 trocas.</LI>
        <LI><B>Documenta o que funciona</B> — Guarda prompts que deram bons resultados. É o teu capital.</LI>
      </UL>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        Começa por aplicar IA numa única tarefa esta semana. O email é o ponto de partida ideal.
        Quando ganhares confiança, expande para relatórios e reuniões.
      </P>
      <P>
        Para dominar a técnica por trás dos prompts, lê <B>A Arte do Prompting</B>. E para evitar
        erros que podem ser embaraçosos no contexto profissional, consulta
        <B> Os 10 Erros Mais Comuns ao Usar AI</B>.
      </P>
    </>
  )
}
