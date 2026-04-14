'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function EscritaCriativaIAContent() {
  return (
    <>
      <H2 id="ia-como-co-autor">A IA como Co-Autor</H2>
      <P>
        Quando Fernando Pessoa escrevia, inventou heterónimos inteiros para explorar vozes diferentes
        da sua. A IA é, de certa forma, o heterónimo do século XXI — uma voz que podes convocar,
        direcionar e desafiar sem nunca perder a autoria.
      </P>
      <P>
        A distinção mais importante na escrita criativa com IA é esta: a IA como <B>parceiro de
        ideias</B>, não como fantasma que escreve por ti. O melhor uso não é &quot;escreve-me um
        conto&quot; — é &quot;estou a escrever um conto e estou bloqueado aqui, dá-me 5 direções
        possíveis&quot;. Tu decides. A IA sugere.
      </P>
      <P>
        Pensa nela como um <B>sparring partner literário</B> disponível a qualquer hora: critica a
        tua estrutura, sugere diálogos alternativos, ajuda-te a construir um mundo coerente, e desafia
        as tuas escolhas narrativas sem ego ferido.
      </P>

      <Tip>
        A regra de ouro: usa IA para as partes que te bloqueiam ou te custam tempo (pesquisa de
        contexto histórico, nomes de personagens, estrutura de cenas). As partes que fluem naturais
        para ti — escreve-as sem IA. Assim o texto mantém a tua voz onde ela é mais forte.
      </Tip>

      <Divider />

      <H2 id="o-que-ia-faz-bem">O que a IA faz bem na ficção</H2>
      <P>
        A IA não tem o teu talento narrativo, mas tem capacidades específicas que podem amplificá-lo:
      </P>
      <UL>
        <LI><B>Brainstorming de enredos</B> — Gera dezenas de possibilidades para quando estás bloqueado num plot point, reviravolta ou final alternativo.</LI>
        <LI><B>Desenvolvimento de personagens</B> — Cria fichas completas de personagens com backstory, motivações, contradições internas e voz própria.</LI>
        <LI><B>Superar bloqueios criativos</B> — Quando não sabes como continuar uma cena, pede 3 abordagens completamente diferentes. Uma delas vai desbloqueá-te.</LI>
        <LI><B>Atmosferas e descrições</B> — Especialmente útil para ambientes que não conheces diretamente (uma cidade estrangeira, uma época histórica, um mundo fantástico).</LI>
        <LI><B>Diálogos</B> — Pede à IA para escrever a mesma conversa com diferentes dinâmicas de poder, e usa os melhores elementos de cada versão.</LI>
      </UL>

      <Divider />

      <H2 id="tecnicas-avancadas">Técnicas Avançadas</H2>
      <P>
        Estas três técnicas separam os utilizadores casuais dos escritores que realmente tiram partido
        da IA como ferramenta criativa:
      </P>
      <OL>
        <LI>
          <B>Escreve como [autor]</B> — Pede à IA para escrever uma cena com a voz de um autor específico
          que admiras. Não para plagiar, mas para estudar: o que faz a voz do José Saramago soar
          como Saramago? Períodos longos, ausência de diálogos marcados, ironia subtil. Depois, tenta
          aplicar esses elementos ao teu próprio estilo.
        </LI>
        <LI>
          <B>Continua esta cena</B> — Cola o teu texto (1-2 parágrafos) e pede à IA para continuar
          durante mais 2-3 parágrafos, mantendo a mesma voz e ritmo. Depois usa partes do que ela
          gerou como trampolim — raramente vais querer exatamente o que ela escreveu, mas quase sempre
          vai dar-te uma direção que não tinhaste visto.
        </LI>
        <LI>
          <B>Critica como editor</B> — Cola um excerto do teu texto e pede: &quot;Critica este
          texto como um editor literário experiente. O que não está a funcionar? Onde perco o
          leitor? O que é que a voz ainda não tem?&quot; A IA é brutal e específica de uma forma que
          um amigo raramente consegue ser.
        </LI>
      </OL>

      <Divider />

      <H2 id="prompts-criativos">Prompts Criativos Prontos</H2>

      <H3 id="story-starter">Story Starter</H3>
      <PromptBlock label="Prompt — Início de História">
{`Gera o início de uma história curta com estas características:
Género: [realismo mágico / thriller / conto histórico / ficção científica]
Ambientação: Portugal, [cidade ou região específica], [época]
Protagonista: [breve descrição — profissão, idade, situação]
Tom: [melancólico / tenso / irónico / esperançoso]
Começa in medias res — no meio da ação, sem contexto prévio.
Máximo 3 parágrafos. Termina com uma frase que obriga a continuar a ler.`}
      </PromptBlock>

      <H3 id="criacao-personagem">Criação de Personagem</H3>
      <PromptBlock label="Prompt — Personagem Completa">
{`Cria uma personagem completa para uma história passada em Portugal contemporâneo.
Nome: [ou pede à IA para sugerir]
Idade e profissão: [ou deixa em aberto]

Inclui obrigatoriamente:
- Backstory em 3 frases (o que a formou)
- Desejo consciente (o que ela quer)
- Medo central (o que a bloqueia)
- Contradição interna (age contra o que acredita em situações X)
- Voz própria: como fala? 2 exemplos de diálogo característico
- Segredo: algo que esconde de todos

Faz a personagem imperfeita e contraditória — não quero herói nem vilão puro.`}
      </PromptBlock>

      <H3 id="world-building">World Building</H3>
      <PromptBlock label="Prompt — Construção de Mundo">
{`Ajuda-me a construir o mundo de uma história de [GÉNERO].
Ponto de partida: Portugal, 2045, após [EVENTO FICTÍCIO que mudou a sociedade].

Para este mundo, define:
1. Como mudou o dia-a-dia das pessoas comuns (não os heróis — o cidadão médio)
2. O que ainda é igual ao nosso tempo (âncoras de familiaridade)
3. Uma tecnologia ou fenómeno que existe apenas neste mundo, explicado em detalhe
4. Uma tensão social central que os personagens vão navegar
5. Três detalhes sensoriais únicos deste mundo (cheiros, sons, texturas)

Mantém coerência interna — cada elemento deve fazer sentido com os outros.`}
      </PromptBlock>

      <H3 id="writers-block">Desbloqueador de Bloqueio Criativo</H3>
      <PromptBlock label="Prompt — Writer's Block">
{`Estou bloqueado a escrever. Aqui está o que tenho até agora:

[COLA OS ÚLTIMOS 2-3 PARÁGRAFOS OU DESCREVE ONDE ESTÁS NA HISTÓRIA]

O problema é: [não sei como a personagem reage / não sei como avançar o enredo /
a cena não está a funcionar / não consigo o final]

Dá-me 5 possibilidades completamente diferentes para continuar.
Para cada uma: 2 frases a descrever o que acontece e porque é que esta abordagem
seria interessante narrativamente. Não escreves a cena — só a possibilidade.`}
      </PromptBlock>

      <TryThis>
        Pega num texto teu que ficou a meio. Cola os últimos parágrafos e usa o prompt de
        desbloqueio acima. Escolhe a possibilidade mais surpreendente — não a mais óbvia.
        Escreve os próximos 200 palavras tu mesmo, com essa direção como guia.
      </TryThis>

      <Divider />

      <H2 id="poesia-com-ia">Poesia com IA</H2>
      <P>
        A poesia é onde a IA é simultaneamente mais impressionante e mais limitada. Impressionante
        pela facilidade com que domina forma e métrica. Limitada porque poesia genuína requer uma
        experiência vivida que a IA não tem.
      </P>
      <P>
        O uso ideal: usa a IA para <B>explorar formas</B> que não dominas ou para <B>ver o teu tema
        de outro ângulo</B>. Exemplos em PT-PT:
      </P>
      <UL>
        <LI>
          <B>Haiku</B> — &quot;Escreve um haiku em português sobre o rio Douro ao entardecer.
          Segue a estrutura 5-7-5 sílabas. Evita clichés sobre Portugal.&quot;
        </LI>
        <LI>
          <B>Soneto</B> — &quot;Escreve um soneto shakespeariano (três quadras e um dístico) sobre
          a saudade, mas tratando-a como um problema a resolver, não como algo belo.&quot;
        </LI>
        <LI>
          <B>Poema moderno</B> — &quot;Escreve um poema em verso livre sobre trabalhar em open space.
          Tom: absurdo e levemente kafkiano. Sem rima forçada. Máximo 12 versos.&quot;
        </LI>
      </UL>

      <Divider />

      <H2 id="guioes-teatro">Para Guiões e Teatro</H2>
      <P>
        Para escrita dramática, a IA é especialmente útil em dois aspectos:
      </P>
      <UL>
        <LI>
          <B>Estrutura de diálogo</B> — Pede à IA para escrever a mesma cena com diferentes subtextos
          (&quot;eles estão a falar de política mas realmente estão a falar do fim do casamento&quot;).
          O subtext é uma das coisas em que a IA é surpreendentemente capaz.
        </LI>
        <LI>
          <B>Direção de cena</B> — Descreve o que queres que aconteça visualmente e emocionalmente
          numa cena, e pede à IA para sugerir a ação física das personagens (o que fazem com o corpo
          enquanto falam). Muitas vezes revela coisas que o texto sozinho não mostra.
        </LI>
      </UL>

      <Divider />

      <H2 id="linha-etica">A Linha Ética</H2>
      <P>
        A escrita criativa com IA levanta questões genuínas de autoria que vale a pena pensar.
        Não há uma resposta universal — mas há boas práticas:
      </P>

      <Tip>
        A distinção fundamental: a tua <B>visão, perspetiva e decisões criativas</B> são o que
        torna uma obra tua. A IA pode executar partes dessa visão. Se a visão vem inteiramente
        da IA e tu apenas editas superficialmente, a autoria fica em causa.
        Em contextos onde a autoria importa (publicações, concursos literários, trabalhos académicos),
        sê transparente sobre o uso de IA quando relevante. As normas estão ainda a definir-se,
        mas a honestidade é sempre a escolha certa.
      </Tip>

      <P>
        O teste prático: se alguém te perguntar &quot;O que é que tu trouxeste a esta obra?&quot;,
        deves ter uma resposta clara — a ideia central, a voz, as decisões narrativas, o que ficou
        e o que foi descartado. Se não consegues responder, o equilíbrio talvez esteja desajustado.
      </P>
    </>
  )
}
