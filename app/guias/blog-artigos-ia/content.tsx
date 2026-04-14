'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function BlogArtigosIAContent() {
  return (
    <>
      <H2 id="ia-amplifica">IA amplifica o teu conhecimento, não o substitui</H2>
      <P>
        Existe um equívoco comum: usar IA para escrever artigos significa que a IA escreve e tu
        publicas. O resultado? Conteúdo genérico, sem perspetiva, que o leitor reconhece como
        produzido por máquina ao segundo parágrafo.
      </P>
      <P>
        A abordagem correta é diferente. <B>Tu trazes o conhecimento, a perspetiva, a voz e a
        experiência.</B> A IA trata da estrutura, ajuda a superar bloqueios, sugere ângulos que
        talvez não tivesses considerado, e acelera a parte mecânica da escrita.
      </P>
      <P>
        Um artigo escrito assim é genuinamente teu — apenas produzido 3x mais rápido.
      </P>

      <Tip>
        Antes de usar IA para escrever qualquer artigo, responde por escrito a esta pergunta:
        &quot;O que sei sobre este tema que a maioria das pessoas não sabe?&quot; Essa resposta
        é o coração do artigo. A IA trata do resto.
      </Tip>

      <Divider />

      <H2 id="processo-completo">O Processo Completo</H2>
      <P>
        Escrever um bom artigo com IA não é uma operação de um único prompt. É um processo de
        5 fases onde a IA entra em momentos específicos:
      </P>

      <Step number={1} title="Investigação e ângulo">
        Antes de escrever, usa IA (ou Perplexity) para perceber o que já existe sobre o tema.
        Pede 10 ângulos diferentes para o artigo e escolhe o que melhor se adequa ao teu público.
        Nesta fase, o teu julgamento editorial é insubstituível.
      </Step>
      <Step number={2} title="Rascunho com outline">
        Com o ângulo definido, pede à IA um outline detalhado — secções, subsecções, pontos-chave
        por secção. Revê e ajusta o outline antes de pedir o texto. É mais fácil mudar a estrutura
        antes de ter o artigo completo.
      </Step>
      <Step number={3} title="Escrita e revisão iterativa">
        Usa o outline aprovado para gerar secção por secção (não o artigo inteiro de uma vez).
        Assim tens mais controlo e podes injetar os teus exemplos, dados e perspetivas pessoais
        em cada parte. Revê cada secção antes de avançar.
      </Step>
      <Step number={4} title="SEO e metadados">
        Com o artigo escrito, usa IA para otimizar — título com a keyword principal, meta description,
        headers com variações semânticas, e sugestões de internal linking. O SEO deve ser aplicado
        ao texto final, não antes.
      </Step>
      <Step number={5} title="Revisão final e publicação">
        Lê o artigo completo em voz alta. Ajusta as frases que não soam como tu. Verifica todos os
        factos, dados e referências. Adiciona 1-2 exemplos pessoais que a IA não podia saber.
        Agora está pronto para publicar.
      </Step>

      <Divider />

      <H2 id="prompts-cada-fase">Prompts para Cada Fase</H2>

      <H3 id="angulos-artigo">10 ângulos para o artigo</H3>
      <PromptBlock label="Prompt — Fase 1: Investigação">
{`Vou escrever um artigo sobre [TEMA] para [PÚBLICO-ALVO].
Dá-me 10 ângulos ou abordagens diferentes para tratar este tema.
Para cada ângulo, inclui: título provisório, público específico que beneficia mais,
e porque é que este ângulo é diferente do que já existe online.
Prefiro ângulos contraintuitivos ou com perspetiva única — evita os mais óbvios.`}
      </PromptBlock>

      <H3 id="outline-detalhado">Outline detalhado</H3>
      <PromptBlock label="Prompt — Fase 2: Estrutura">
{`Cria um outline detalhado para um artigo com este ângulo:
[ÂNGULO ESCOLHIDO]

Público: [descreve o leitor ideal — profissão, nível de conhecimento, problema que tem]
Extensão alvo: [500 / 1000 / 2000 palavras]
Objetivo do artigo: [informar / persuadir / ensinar um skill / gerar leads]

Para cada secção do outline, inclui:
- Título da secção (H2)
- 3-4 pontos-chave a cobrir
- Um exemplo ou dado sugerido (marco onde vou inserir o meu próprio conteúdo)`}
      </PromptBlock>

      <H3 id="introducao">Introdução que prende</H3>
      <PromptBlock label="Prompt — Fase 3: Escrita">
{`Escreve uma introdução para o seguinte artigo que prende o leitor desde a primeira frase.
Título: [TÍTULO]
Público: [PÚBLICO]
Ângulo principal: [ÂNGULO]

Técnica: começa com uma estatística surpreendente OU uma pergunta provocadora OU
uma cena concreta do dia-a-dia do leitor. Não começa com "Nos dias de hoje...".
A introdução deve ter 2-3 parágrafos e terminar com uma promessa clara do que o leitor vai aprender.`}
      </PromptBlock>

      <H3 id="titulos-emocao">5 títulos com emoção</H3>
      <PromptBlock label="Prompt — Fase 4: SEO">
{`Gera 5 títulos alternativos para este artigo, cada um com uma emoção ou gatilho diferente:
Tema: [TEMA]
Keyword principal: [KEYWORD]

Cria um título para cada categoria:
1. Curiosidade (o leitor precisa de saber o que está a perder)
2. Urgência (isto é relevante agora)
3. Benefício direto (o que o leitor ganha)
4. Número específico (lista ou estatística no título)
5. Contraintuitivo (vai contra o senso comum)

Para cada título, indica o número aproximado de carateres (ideal: 50-60 para SEO).`}
      </PromptBlock>

      <H3 id="seo-natural">Otimização SEO natural</H3>
      <PromptBlock label="Prompt — Fase 4: SEO">
{`Tenho este artigo escrito e quero otimizá-lo para SEO sem parecer forçado.
Keyword principal: [KEYWORD]
Keywords secundárias: [KEYWORD 2], [KEYWORD 3]

[COLA O ARTIGO AQUI]

Por favor:
1. Sugere onde inserir a keyword principal de forma natural (não mais de 4-5x)
2. Reescreve os headers (H2/H3) para incluir variações semânticas
3. Cria uma meta description de 155 carateres que incentive o clique
4. Identifica 2-3 oportunidades de internal linking (descreve o tipo de artigo que ficaria bem)`}
      </PromptBlock>

      <Divider />

      <H2 id="seo-basico">SEO com IA — O Básico</H2>
      <P>
        SEO moderno não é sobre repetir keywords — é sobre <B>intenção de pesquisa</B>. Quando
        alguém pesquisa &quot;como escrever um artigo de blog&quot;, quer um guia prático, não uma
        definição académica. A IA ajuda-te a perceber e a satisfazer essa intenção.
      </P>
      <UL>
        <LI><B>Intenção de pesquisa</B> — Antes de escrever, pergunta à IA: &quot;Quem pesquisa [keyword], o que está realmente à procura?&quot; A resposta molda todo o artigo.</LI>
        <LI><B>Meta descriptions</B> — Pede sempre à IA para gerar 3 opções de meta description (155 carateres) e escolhe a mais clicável.</LI>
        <LI><B>Headers semânticos</B> — Os teus H2 e H3 devem responder às perguntas que o leitor tem, não apenas descrever o conteúdo.</LI>
      </UL>

      <TryThis>
        Pega num artigo que já escreveste (ou num rascunho). Cola-o no ChatGPT e pede:
        &quot;Analisa este artigo e diz-me: (1) qual parece ser a keyword principal, (2) se a
        estrutura satisfaz a intenção de pesquisa, (3) três melhorias concretas de SEO.&quot;
        Usa o feedback como checklist para o artigo seguinte.
      </TryThis>

      <Divider />

      <H2 id="manter-voz">Manter a tua voz</H2>
      <P>
        O maior risco do conteúdo gerado com IA é a homogeneização — tudo soa igual. A escrita
        perde os &quot;defeitos&quot; que a tornam humana: a frase estranha, a metáfora inesperada,
        a opinião forte.
      </P>

      <CommonMistake>
        Publicar texto que &quot;soa a ChatGPT&quot; — frases como &quot;No mundo atual&quot;,
        &quot;É crucial compreender que&quot;, &quot;Cada vez mais&quot;, transições demasiado
        suaves, conclusões que resumem tudo o que já foi dito. Solução: após gerar o texto,
        faz uma passagem de edição a eliminar clichés e a adicionar a tua perspetiva pessoal.
        Uma opinião genuína no meio do artigo vale mais que 500 palavras perfeitas mas sem alma.
      </CommonMistake>

      <P>
        A regra prática: <B>pelo menos 20% do artigo final deve vir de ti</B> — os teus exemplos,
        as tuas opiniões, as tuas experiências, os teus dados exclusivos. Essa parte é o que nenhuma
        IA pode replicar e o que faz os leitores voltarem.
      </P>

      <Divider />

      <H2 id="ferramentas-complementares">Ferramentas Complementares</H2>
      <P>
        O ChatGPT é poderoso, mas não é a única ferramenta no processo de criação de conteúdo:
      </P>

      <Tip>
        <B>Perplexity.ai</B> para investigação — ao contrário do ChatGPT, o Perplexity pesquisa
        a web em tempo real e cita as fontes. Usa-o para reunir dados, estatísticas e referências
        antes de escrever. <B>Hemingway Editor</B> (hemingwayapp.com) para legibilidade — cola o
        teu artigo final e ele indica frases demasiado complexas, voz passiva excessiva e adjetivos
        desnecessários. Gratuito e sem conta necessária.
      </Tip>

      <UL>
        <LI><B>ChatGPT / Claude</B> — Estrutura, rascunho, SEO, iteração</LI>
        <LI><B>Perplexity</B> — Investigação com fontes verificadas</LI>
        <LI><B>Hemingway Editor</B> — Legibilidade e clareza do texto final</LI>
        <LI><B>Google Search Console</B> — Perceber quais os teus artigos a rankear e para que keywords</LI>
      </UL>
    </>
  )
}
