'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function RevisaoTextosIAContent() {
  return (
    <>
      <H2 id="revisao-que-nunca-fizemos">A revisão que nunca fizemos tempo para fazer</H2>
      <P>
        Toda a gente sabe que deveria rever os textos com mais cuidado. Reler em voz alta, deixar
        &quot;arrefecer&quot; 24 horas, pedir a alguém de confiança para ler. Na prática? Enviamos
        o email logo após escrevê-lo, publicamos o artigo com a primeira versão, entregamos o relatório
        às 23h59.
      </P>
      <P>
        A IA não elimina a preguiça humana, mas <B>baixa a barreira da revisão para quase zero</B>.
        Em vez de precisares de um editor, de um colega disponível, ou de uma cabeça fresca no dia
        seguinte — tens um revisor disponível em segundos, a qualquer hora, para qualquer tipo de texto.
      </P>
      <P>
        E ao contrário de um revisor humano, a IA não se ofende quando dizes &quot;não gostei,
        tenta outra vez&quot;.
      </P>

      <Divider />

      <H2 id="5-niveis-revisao">5 Níveis de Revisão com IA</H2>
      <P>
        Nem toda a revisão é igual. Consoante o que o texto precisa, escolhes o nível certo — ou
        pedes vários em sequência:
      </P>

      <H3 id="nivel-1">Nível 1: Correcção de erros</H3>
      <P>
        O mais básico: ortografia, gramática, pontuação, concordância. Útil para qualquer texto
        antes de enviar. A IA é mais fiável do que o corrector automático do Word porque entende
        contexto — &quot;a sua&quot; vs &quot;à sua&quot; num contexto ambíguo, por exemplo.
      </P>

      <H3 id="nivel-2">Nível 2: Clareza e simplicidade</H3>
      <P>
        O texto está correto mas difícil de ler. Frases longas demais, jargão desnecessário,
        construções passivas. Este nível transforma texto tecnicamente correto em texto que as pessoas
        realmente leem até ao fim.
      </P>

      <H3 id="nivel-3">Nível 3: Tom e formalidade</H3>
      <P>
        O conteúdo está certo mas o registo não. Um email demasiado formal para um cliente próximo,
        um relatório demasiado casual para a administração, um post nas redes sociais que parece
        comunicado de imprensa. Este nível ajusta sem mudar o conteúdo.
      </P>

      <H3 id="nivel-4">Nível 4: Estrutura e fluxo</H3>
      <P>
        Cada frase é boa mas o todo não flui. Ideias fora de ordem, transições abruptas, repetições,
        parágrafos que não se ligam. Este nível reorganiza e reestrutura — é o mais transformador
        para textos longos.
      </P>

      <H3 id="nivel-5">Nível 5: Impacto e persuasão</H3>
      <P>
        O texto mais ambicioso: não basta estar correto e claro — tem de convencer, emocionar, ou
        motivar à ação. Este nível aplica princípios de retórica e copywriting. Ideal para propostas
        comerciais, discursos, páginas de venda, apresentações.
      </P>

      <Divider />

      <H2 id="prompts-revisao">Prompts de Revisão Prontos</H2>

      <H3 id="corrige-estilo">Corrige mantendo o estilo</H3>
      <PromptBlock label="Prompt — Nível 1">
{`Corrige os erros ortográficos, gramaticais e de pontuação do seguinte texto.
Mantém exatamente o meu estilo de escrita — não mudes o vocabulário, o tom nem a estrutura.
Apenas corrige erros, não melhores o texto. Se encontrares algo ambíguo, assinala
em vez de decidires tu.

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <H3 id="simplifica">Simplifica para clareza máxima</H3>
      <PromptBlock label="Prompt — Nível 2">
{`Reescreve o seguinte texto para que uma criança de 12 anos inteligente o entenda.
Regras:
- Frases curtas (máximo 20 palavras)
- Uma ideia por frase
- Substitui jargão técnico por linguagem comum (ou explica o termo quando for mesmo necessário)
- Elimina todas as redundâncias
- Mantém todas as informações importantes — não podes perder conteúdo, só simplificar a forma

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <H3 id="reduz-30">Reduz 30% sem perder o essencial</H3>
      <PromptBlock label="Prompt — Nível 2">
{`Reduz o seguinte texto em aproximadamente 30%, sem perder nenhuma informação essencial.
Elimina por esta ordem de prioridade:
1. Redundâncias e repetições
2. Qualificadores desnecessários ("muito", "bastante", "de alguma forma")
3. Frases introdutórias que não acrescentam nada ("É importante referir que...")
4. Exemplos excessivos (guarda o mais forte, elimina os outros)
Mantém o tom e a voz originais.

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <H3 id="ajusta-tom">Torna mais formal ou informal</H3>
      <PromptBlock label="Prompt — Nível 3">
{`Ajusta o tom do seguinte texto para [MAIS FORMAL / MAIS INFORMAL].
Contexto: este texto é [EMAIL / ARTIGO / RELATÓRIO / POST] destinado a [PÚBLICO].
Relação com o destinatário: [formal / colega / cliente próximo / desconhecido]

Regras:
- Não mudes o conteúdo nem os argumentos
- Apenas ajusta o registo linguístico
- Se tornares mais formal: trata por "você", elimina coloquialismos, estrutura frases
- Se tornares mais informal: trata por "tu", usa contrações, admite personalidade

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <H3 id="onde-esta-fraco">Onde está fraco? Melhorias concretas</H3>
      <PromptBlock label="Prompt — Nível 4 e 5">
{`Analisa o seguinte texto e diz-me honestamente onde está fraco.
Não me digas o que está bem — foca-te nos problemas.

Para cada problema que identificas:
1. Cita a frase ou secção específica
2. Explica porque não está a funcionar
3. Dá uma versão melhorada concreta

Avalia nas seguintes dimensões: clareza, estrutura, fluxo, impacto, coerência de tom.
Sê direto — prefiro crítica honesta a elogios que não me ajudam.

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <H3 id="ptbr-ptpt">Adapta PT-BR para PT-PT</H3>
      <PromptBlock label="Prompt — Localização">
{`Adapta o seguinte texto de português do Brasil para português de Portugal.
Substitui sistematicamente:
- "usuário" → "utilizador"
- "tela" → "ecrã"
- "você" → "tu" (contexto informal) ou mantém "você" (contexto formal)
- "celular" → "telemóvel"
- "arquivo" → "ficheiro"
- "clique" em vez de "click"
- Verbos: "você pode fazer" → "podes fazer" / "pode fazer"
- Elimina expressões tipicamente brasileiras sem equivalente direto
Mantém a estrutura e o conteúdo intactos.

[COLA O TEXTO AQUI]`}
      </PromptBlock>

      <TryThis>
        Pega num texto que escreveste recentemente e aplica o Nível 5 (prompt &quot;onde está
        fraco&quot;). A maioria das pessoas nunca recebeu feedback editorial honesto sobre a sua
        escrita. A IA dá-o sem papas na língua. Experimenta — pode ser surpreendente.
      </TryThis>

      <Divider />

      <H2 id="ptbr-vs-ptpt">PT-BR vs PT-PT</H2>
      <P>
        Se tens conteúdo escrito (ou gerado) em português do Brasil, a adaptação para Portugal
        não é opcional — é essencial. Os leitores portugueses notam imediatamente e o texto perde
        credibilidade e proximidade.
      </P>

      <Tip>
        Quando gerares qualquer texto com IA, começa sempre o prompt com: &quot;Escreve em português
        europeu (Portugal). Usa &quot;tu&quot; em vez de &quot;você&quot; quando o contexto é informal,
        &quot;ecrã&quot; em vez de &quot;tela&quot;, &quot;utilizador&quot; em vez de &quot;usuário&quot;.&quot;
        Isto evita ter de adaptar depois. As principais diferenças a saber:
        <B> vocabulário</B> (telemóvel/celular, autocarro/ônibus, frigorífico/geladeira),
        <B> conjugação</B> (PT-PT usa mais o infinitivo pessoal),
        <B> tratamento</B> (PT-PT usa mais &quot;tu&quot; informalmente).
      </Tip>

      <Divider />

      <H2 id="quando-nao-usar">Quando NÃO usar IA para Revisão</H2>

      <CommonMistake>
        <B>Documentos legais e contratos.</B> A IA pode sugerir alterações que mudam o significado
        jurídico de cláusulas. Qualquer documento com implicações legais deve ser revisto por um
        advogado. Usa IA apenas para clareza de linguagem, nunca para decidir sobre conteúdo legal.
      </CommonMistake>

      <CommonMistake>
        <B>Declarações pessoais e cartas de motivação.</B> A IA tende a tornar estes textos genéricos
        e a eliminar exatamente o que os torna eficazes: as tuas imperfeições, a tua voz única, as
        tuas histórias específicas. Uma carta de motivação que soa a IA é pior do que uma imperfeita
        mas genuína.
      </CommonMistake>

      <CommonMistake>
        <B>CV sem revisão humana posterior.</B> A IA pode melhorar o fluxo e eliminar erros, mas
        não sabe o que é realmente importante na tua carreira. Pode suavizar uma conquista que devia
        ser destacada, ou formalizar uma frase que mostrava personalidade. Usa IA como primeiro passe,
        mas sempre com revisão tua no final.
      </CommonMistake>

      <Divider />

      <H2 id="guia-estilo-pessoal">Construir o teu Guia de Estilo Pessoal</H2>
      <P>
        O nível mais avançado da revisão com IA é criar um prompt de estilo reutilizável — um
        documento que descreve como escreves, o que evitas, e o que valorizas na escrita. Uma vez
        criado, usas-o em todos os prompts de revisão e geração.
      </P>

      <TryThis>
        Cria o teu guia de estilo pessoal em 3 passos:
        <br /><br />
        <B>Passo 1:</B> Cola 3 textos teus que gostas genuinamente (emails, artigos, mensagens longas).
        Pede à IA: &quot;Analisa estes 3 textos e extrai as características do meu estilo de escrita —
        tom, vocabulário preferido, comprimento de frases, o que evito, como estruturo ideias.&quot;
        <br /><br />
        <B>Passo 2:</B> Revê e ajusta a análise. Acrescenta preferências que a IA não captou.
        Remove o que não é correto.
        <br /><br />
        <B>Passo 3:</B> Guarda o resultado como um bloco de texto que colocas no início de qualquer
        prompt de revisão ou escrita: &quot;Guia de estilo: [o texto que geraste].&quot;
        <br /><br />
        Isto é o que separa o uso ocasional do uso profissional da IA para escrita.
      </TryThis>

      <P>
        Com o guia de estilo criado, cada texto que geras ou revises com IA vai soar mais como tu
        — e menos como um documento genérico produzido por máquina.
      </P>
    </>
  )
}
