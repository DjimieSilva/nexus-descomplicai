'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function EmailsProfissionaisIAContent() {
  return (
    <>
      <H2 id="o-problema-dos-emails">O Problema dos Emails no Trabalho</H2>
      <P>
        Segundo estudos da McKinsey, os trabalhadores gastam em média <B>2,6 horas por dia</B> a ler
        e a responder emails — quase um terço da jornada de trabalho. E ainda assim, muitos emails
        ficam por escrever, são enviados com o tom errado, ou custam-nos muito tempo por causa da
        diplomacia necessária.
      </P>
      <P>
        Pedir um aumento, reclamar sem parecer difícil, dar más notícias com tato — são situações
        em que toda a gente hesita. É exatamente aqui que a IA brilha. Não para substituir a tua
        inteligência emocional, mas para <B>dar-te um rascunho sólido em segundos</B> que depois
        podes afinar.
      </P>

      <Tip>
        A IA é especialmente útil nos emails que procrastinames — aqueles onde não sabes bem como
        começar ou tens medo de usar o tom errado. Para esses, começa sempre com IA.
      </Tip>

      <Divider />

      <H2 id="o-que-a-ia-faz-bem">O que a IA faz bem em emails</H2>
      <P>
        A IA não é apenas um corretor ortográfico sofisticado. Para emails profissionais, consegue:
      </P>
      <UL>
        <LI><B>Tom e registo</B> — Adapta a linguagem entre formal, semiformal e informal conforme o contexto e o destinatário.</LI>
        <LI><B>Estrutura clara</B> — Organiza a mensagem com abertura, desenvolvimento e fecho sem te deixar perder no meio do texto.</LI>
        <LI><B>Diplomacia</B> — Transforma frases agressivas ou passivo-agressivas em comunicação assertiva e profissional.</LI>
        <LI><B>Concisão</B> — Reduz emails longos ao essencial, respeitando o tempo do destinatário.</LI>
        <LI><B>Situações delicadas</B> — Sabe como abordar temas sensíveis (conflitos, recusas, reclamações) com o equilíbrio certo.</LI>
        <LI><B>Follow-up estratégico</B> — Cria mensagens de acompanhamento que mantêm o assunto vivo sem incomodar.</LI>
      </UL>

      <Divider />

      <H2 id="prompts-situacoes-reais">Prompts para Situações Reais</H2>

      <H3 id="pedir-aumento">Pedir um aumento</H3>
      <PromptBlock label="Prompt">
{`Escreve um email profissional para o meu chefe a pedir um aumento salarial.
Contexto: trabalho nesta empresa há 3 anos, fui promovido há 1 ano, os meus resultados
este ano superaram os objetivos em 20%. O mercado está a pagar mais por funções similares.
Tom: confiante mas respeitoso, sem pareceres arrogante.
Inclui uma abertura que valorize a relação de trabalho antes do pedido.`}
      </PromptBlock>

      <H3 id="reclamar-profissionalmente">Reclamar profissionalmente</H3>
      <PromptBlock label="Prompt">
{`Preciso de escrever um email de reclamação a um fornecedor.
Contexto: o pedido chegou com 2 semanas de atraso sem aviso prévio, o que me causou
problemas com um cliente. Quero que resolvam o problema e que não volte a acontecer.
Tom: firme mas profissional — sem agressividade, mas sem ficar por baixo.
Inclui o que espero como resolução: desconto na próxima fatura e explicação do que correu mal.`}
      </PromptBlock>

      <H3 id="dar-mas-noticias">Dar más notícias</H3>
      <PromptBlock label="Prompt">
{`Ajuda-me a escrever um email a dar más notícias a um cliente.
Situação: o projeto vai ter um atraso de 3 semanas por razões técnicas fora do nosso controlo.
O cliente já esperou mais do que o previsto e pode ficar irritado.
Tom: empático, honesto, profissional. Não devo desculpar-me excessivamente nem
minimizar o problema. Quero propor uma solução concreta para compensar o atraso.`}
      </PromptBlock>

      <H3 id="follow-up">Follow-up sem parecer chato</H3>
      <PromptBlock label="Prompt">
{`Preciso de fazer follow-up a um email que enviei há 10 dias sem resposta.
Era sobre: aprovação de uma proposta comercial que precisamos para avançar com o projeto.
Tom: simpático, sem pressão, mas que deixe claro que precisamos de resposta esta semana.
Mantém curto — máximo 4 frases. Inclui um call-to-action claro no final.`}
      </PromptBlock>

      <H3 id="apresentar-novo-cliente">Apresentar-se a um novo cliente</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de apresentação para um novo cliente potencial.
Sobre mim: sou consultor de marketing digital, especializado em e-commerce para marcas
portuguesas. Trabalhei com marcas como [X] e [Y] com resultados concretos.
Sobre o cliente: empresa de moda portuguesa com presença online, mas sem grande estratégia digital.
Objetivo: marcar uma reunião de 30 minutos para conhecer as necessidades deles.
Tom: caloroso, competente, sem ser de vendas. Que pareça genuíno.`}
      </PromptBlock>

      <H3 id="responder-feedback-negativo">Responder a feedback negativo</H3>
      <PromptBlock label="Prompt">
{`Ajuda-me a responder a um feedback negativo que recebi de um colega por email.
O feedback dele diz que o meu trabalho no projeto X "ficou abaixo do esperado" e que
"causou atrasos para a equipa".
Discordo parcialmente — houve fatores externos que não foram mencionados.
Tom: profissional e aberto, sem defensividade excessiva. Quero reconhecer o que há de
válido, clarificar os factos, e mostrar vontade de melhorar. Não quero iniciar um conflito.`}
      </PromptBlock>

      <TryThis>
        Escolhe um email que tens atrasado na tua lista de tarefas. Usa um dos prompts acima
        como base, adapta ao teu contexto específico, e envia-o hoje. Nota quanto tempo poupaste.
      </TryThis>

      <Divider />

      <H2 id="tecnica-da-voz">A Técnica da Voz</H2>
      <P>
        O problema mais comum com emails escritos por IA é soarem... como emails escritos por IA.
        Linguagem demasiado formal, frases que nunca usarias, uma voz que não é a tua.
      </P>
      <P>
        A solução é simples: <B>dá à IA exemplos da tua própria escrita</B> para ela aprender o
        teu estilo antes de escrever.
      </P>

      <Tip>
        Copia 2-3 emails que já escreveste e que gostas do resultado. Cola-os no início do teu
        prompt com a instrução: &quot;Aqui estão exemplos do meu estilo de escrita. Escreve o email
        seguinte com o mesmo tom e vocabulário.&quot; — a diferença é notável.
      </Tip>

      <P>
        Este método funciona porque a IA é muito boa a imitar padrões linguísticos. Depois de leres
        os teus exemplos, ela vai usar o mesmo nível de formalidade, o mesmo comprimento de frases,
        e até as tuas expressões favoritas.
      </P>

      <Divider />

      <H2 id="erros-comuns">3 Erros Comuns</H2>

      <CommonMistake>
        <B>Demasiado formal.</B> A IA tende para o registo formal por defeito. Se trabalhas numa
        empresa com cultura descontraída ou tens uma relação próxima com o destinatário, especifica
        sempre: &quot;tom informal, como se estivesse a falar com um colega de confiança&quot;. Sem
        essa instrução, o email vai soar a carta do século XIX.
      </CommonMistake>

      <CommonMistake>
        <B>Perder a tua voz.</B> Enviar o email diretamente sem ler é o maior erro. A IA dá-te um
        rascunho excelente — cabe-te a ti ajustar 2 ou 3 frases para soar como tu. Lê sempre em
        voz alta. Se tropeçares numa frase, muda-a.
      </CommonMistake>

      <CommonMistake>
        <B>Não reler o conteúdo.</B> A IA escreve bem, mas não sabe os factos concretos do teu
        contexto — datas, valores, nomes, números. Ela pode inventar detalhes plausíveis mas errados.
        Verifica sempre todos os factos antes de enviar.
      </CommonMistake>

      <Divider />

      <H2 id="template-mestre">Template Mestre para Qualquer Email</H2>
      <P>
        Guarda este prompt universal. Funciona para praticamente qualquer situação — basta preencher
        os campos em maiúsculas com o teu contexto específico.
      </P>

      <PromptBlock label="Template Universal">
{`Escreve um email profissional com as seguintes características:

DESTINATÁRIO: [quem vai receber — chefe, cliente, colega, desconhecido]
OBJETIVO: [o que quero que aconteça depois de lerem — resposta, reunião, aprovação, etc.]
CONTEXTO: [o essencial que a pessoa precisa de saber para entender o pedido]
TOM: [formal / semiformal / informal] + [confiante / empático / direto / diplomático]
EXTENSÃO: [curto (até 5 frases) / médio (1-2 parágrafos) / longo (quando necessário)]
EVITAR: [o que não quero — agressividade, servilismo, clichés corporativos, etc.]

Estilo de escrita: próximo do meu — direto, sem floreados, frases curtas.`}
      </PromptBlock>

      <P>
        Após receberes o rascunho, podes sempre pedir ajustes: &quot;torna o segundo parágrafo mais
        direto&quot;, &quot;o início está demasiado formal, simplifica&quot;, ou &quot;adiciona uma
        frase de abertura mais calorosa&quot;. A IA está lá para iterar contigo.
      </P>
    </>
  )
}
