'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../[slug]/GuideComponents'

export default function ChatGPT101Content() {
  return (
    <>
      <H2 id="o-que-e-chatgpt">O que é o ChatGPT?</H2>
      <P>
        O ChatGPT é um assistente de inteligência artificial criado pela OpenAI. Funciona como uma conversa:
        tu escreves algo, e ele responde. Pode ajudar-te a escrever emails, explicar conceitos, traduzir textos,
        gerar ideias, resumir documentos e muito mais.
      </P>
      <P>
        Não é magia nem substitui o teu cérebro. Pensa nele como um <B>estagiário muito inteligente</B> que
        sabe um pouco de tudo, trabalha 24/7, mas precisa de instruções claras para fazer um bom trabalho.
      </P>

      <Tip>
        O ChatGPT tem uma versão gratuita (GPT-4o mini) e uma versão paga (ChatGPT Plus com GPT-4o e o1).
        Para começar, a versão gratuita é mais do que suficiente.
      </Tip>

      <Divider />

      <H2 id="criar-conta">Como Criar Conta</H2>
      <Step number={1} title="Vai a chat.openai.com">
        Abre o browser e vai a <B>chat.openai.com</B>. Clica em &quot;Sign up&quot;.
      </Step>
      <Step number={2} title="Cria a tua conta">
        Podes usar o teu email, conta Google ou conta Microsoft. Escolhe o que for mais fácil.
      </Step>
      <Step number={3} title="Verifica o email">
        Se usaste email, vais receber um código de verificação. Insere-o e está feito.
      </Step>
      <Step number={4} title="Começa a conversar">
        Vais ver uma caixa de texto em baixo. Escreve qualquer coisa e carrega Enter. Parabéns, acabaste de usar IA!
      </Step>

      <TryThis>
        Escreve esta primeira mensagem: &quot;Olá! Sou novo aqui. Podes explicar-me em 3 frases simples o que consegues fazer?&quot;
        — vais perceber imediatamente o estilo de resposta do ChatGPT.
      </TryThis>

      <Divider />

      <H2 id="interface">A Interface: O Que Cada Botão Faz</H2>
      <P>
        A interface do ChatGPT é simples, mas tem algumas funcionalidades que vale a pena conhecer:
      </P>
      <UL>
        <LI><B>Nova conversa</B> — Cada conversa é independente. O ChatGPT não se lembra de conversas anteriores (a não ser que uses a funcionalidade de Memória).</LI>
        <LI><B>Histórico lateral</B> — Todas as tuas conversas ficam guardadas no painel esquerdo. Podes voltar a qualquer uma.</LI>
        <LI><B>Modelo</B> — No topo, podes escolher entre GPT-4o mini (grátis, rápido) e GPT-4o (mais capaz, pago).</LI>
        <LI><B>Anexos</B> — Podes arrastar ficheiros (PDFs, imagens, Excel) diretamente para a conversa.</LI>
        <LI><B>Instruções personalizadas</B> — Nas definições, podes dizer ao ChatGPT quem és e como queres que ele responda. Isto aplica-se a todas as conversas.</LI>
      </UL>

      <CommonMistake>
        Muitas pessoas usam uma única conversa para tudo. O problema? O ChatGPT começa a confundir contextos.
        Cria uma nova conversa para cada tema ou tarefa diferente.
      </CommonMistake>

      <Divider />

      <H2 id="primeiros-prompts">Os Teus Primeiros Prompts</H2>
      <P>
        Um &quot;prompt&quot; é simplesmente o texto que escreves ao ChatGPT. A qualidade da resposta
        depende diretamente da qualidade do teu prompt. Aqui ficam exemplos práticos para começar:
      </P>

      <H3 id="resumir-texto">Resumir um texto</H3>
      <PromptBlock label="Prompt">
{`Resume o seguinte texto em 5 pontos-chave, usando linguagem simples:

[cola aqui o teu texto]`}
      </PromptBlock>

      <H3 id="escrever-email">Escrever um email profissional</H3>
      <PromptBlock label="Prompt">
{`Escreve um email profissional mas simpático para o meu chefe,
a pedir para mudar as férias de agosto para setembro.
Tom: educado mas direto. Máximo 5 frases.`}
      </PromptBlock>

      <H3 id="explicar-conceito">Explicar um conceito difícil</H3>
      <PromptBlock label="Prompt">
{`Explica-me o que é a inflação como se eu tivesse 12 anos.
Usa exemplos do dia-a-dia em Portugal.`}
      </PromptBlock>

      <H3 id="brainstorming">Brainstorming de ideias</H3>
      <PromptBlock label="Prompt">
{`Preciso de 10 ideias criativas para o aniversário
da minha mãe. Orçamento: 50€. Ela gosta de jardinagem
e livros de mistério.`}
      </PromptBlock>

      <TryThis>
        Copia um dos prompts acima e testa agora mesmo. Depois, experimenta modificá-lo:
        muda o tom, o número de pontos, ou adiciona mais contexto. Repara como a resposta muda.
      </TryThis>

      <Divider />

      <H2 id="dicas-essenciais">5 Dicas Essenciais Para Iniciantes</H2>
      <OL>
        <LI>
          <B>Sê específico</B> — &quot;Ajuda-me com marketing&quot; dá uma resposta genérica.
          &quot;Dá-me 5 ideias de posts Instagram para uma padaria artesanal no Porto, focados em pão de fermentação lenta&quot;
          dá uma resposta útil.
        </LI>
        <LI>
          <B>Dá contexto</B> — Diz quem és, para quem é, e qual o objetivo. O ChatGPT não adivinha.
        </LI>
        <LI>
          <B>Itera</B> — A primeira resposta raramente é perfeita. Diz &quot;torna mais curto&quot;,
          &quot;muda o tom para informal&quot; ou &quot;dá mais exemplos&quot;.
        </LI>
        <LI>
          <B>Pede formatos específicos</B> — Tabelas, listas numeradas, bullet points, emails, código.
          O ChatGPT adapta-se ao formato que pedires.
        </LI>
        <LI>
          <B>Verifica sempre</B> — O ChatGPT pode inventar informação (chama-se &quot;alucinação&quot;).
          Nunca confies cegamente, especialmente em dados, números e factos.
        </LI>
      </OL>

      <CommonMistake>
        Assumir que o ChatGPT está sempre certo. Ele inventa referências académicas, cita leis que não existem
        e dá estatísticas falsas com total confiança. Verifica sempre informação importante.
      </CommonMistake>

      <Divider />

      <H2 id="o-que-nao-fazer">O Que Não Fazer</H2>
      <UL>
        <LI><B>Não partilhes dados sensíveis</B> — Passwords, NIF, dados bancários ou informação confidencial da empresa. As conversas podem ser usadas para treinar o modelo.</LI>
        <LI><B>Não confies em decisões médicas ou legais</B> — O ChatGPT pode dar informação útil, mas não substitui um médico ou advogado.</LI>
        <LI><B>Não esperes consistência perfeita</B> — Se perguntares a mesma coisa duas vezes, podes receber respostas diferentes. Isto é normal.</LI>
        <LI><B>Não desistas ao primeiro prompt</B> — Se a resposta não foi boa, o problema normalmente está no prompt, não na ferramenta.</LI>
      </UL>

      <Tip>
        Ativa a funcionalidade &quot;Memory&quot; nas definições do ChatGPT. Assim, ele lembra-se das tuas
        preferências entre conversas (ex: &quot;responde sempre em português de Portugal&quot;).
      </Tip>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        Agora que sabes o básico, está na hora de subir de nível. Recomendamos que leias o nosso guia sobre
        <B> A Arte do Prompting</B> para aprenderes técnicas avançadas que vão transformar a qualidade das tuas
        respostas. Se quiseres explorar alternativas ao ChatGPT, lê o nosso guia sobre o <B>Claude</B>.
      </P>
      <P>
        O mais importante? <B>Usa todos os dias.</B> A melhor forma de aprender IA é praticando.
        Começa com tarefas simples do teu dia-a-dia e vai aumentando a complexidade.
      </P>
    </>
  )
}
