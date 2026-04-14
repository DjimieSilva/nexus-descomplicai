'use client'

import {
  H2, P, B, UL, LI, PromptBlock, TryThis, CommonMistake, Tip, ComparisonTable, Divider,
} from '../[slug]/GuideComponents'

export default function ErrosComunsContent() {
  return (
    <>
      <H2 id="introducao">Porque É Que a IA Nem Sempre Funciona</H2>
      <P>
        Já experimentaste pedir algo ao ChatGPT ou Claude e o resultado foi... decepcionante?
        Na maioria dos casos, o problema não é a ferramenta. <B>É como a estamos a usar.</B>
      </P>
      <P>
        Depois de analisar milhares de interações com IA, identificámos os 10 erros mais comuns.
        Cada um inclui o problema, um exemplo real e a solução. Corrige estes erros e os teus
        resultados melhoram drasticamente.
      </P>

      <Divider />

      <H2 id="erro-1">Erro #1: Prompts Vagos</H2>
      <P>
        O erro mais universal. Quanto mais vago o pedido, mais genérica a resposta.
      </P>

      <ComparisonTable
        headers={['Mau prompt', 'Bom prompt']}
        rows={[
          [
            'Escreve-me um texto sobre marketing.',
            'Escreve um post de LinkedIn (máx. 200 palavras) sobre 3 tendências de marketing digital para PMEs portuguesas em 2026. Tom: informativo mas acessível. Inclui um CTA no final.',
          ],
        ]}
      />

      <P>
        <B>Solução:</B> Especifica sempre o formato, o tamanho, o tom, o público e o objetivo.
        Se conseguires responder a &quot;para quem é?&quot; e &quot;para que serve?&quot;, o prompt está no caminho certo.
      </P>

      <Divider />

      <H2 id="erro-2">Erro #2: Confiar Cegamente nas Respostas</H2>
      <P>
        A IA inventa informação com total confiança. Chama-se <B>alucinação</B>. Cita estudos que não existem,
        inventa estatísticas e referencia leis que nunca foram publicadas.
      </P>

      <CommonMistake>
        Um utilizador pediu ao ChatGPT para citar artigos científicos sobre produtividade. Recebeu 5
        referências com autores, anos e títulos. Nenhuma existia. O ChatGPT inventou tudo, incluindo
        os nomes dos investigadores.
      </CommonMistake>

      <P>
        <B>Solução:</B> Verifica sempre factos, dados e referências. Usa a IA para gerar rascunhos
        e ideias, nunca como fonte de verdade. Para dados concretos, cruza com fontes fiáveis.
      </P>

      <Divider />

      <H2 id="erro-3">Erro #3: Uma Conversa Para Tudo</H2>
      <P>
        Usar uma única conversa para pedir ajuda com emails, depois código, depois receitas de cozinha.
        A IA mistura contextos e a qualidade degrada-se.
      </P>
      <P>
        <B>Solução:</B> Uma conversa por tema ou projeto. Se estás a trabalhar numa proposta comercial,
        usa uma conversa dedicada. Se depois precisas de ajuda com outra coisa, abre uma nova.
      </P>

      <Tip>
        Tanto no ChatGPT como no Claude, podes organizar conversas em pastas ou usar Projects.
        Trata isto como organizas ficheiros no computador.
      </Tip>

      <Divider />

      <H2 id="erro-4">Erro #4: Não Dar Contexto Suficiente</H2>
      <P>
        A IA não te conhece. Não sabe onde trabalhas, qual é o teu público, nem o que já tentaste.
        Sem contexto, dá respostas genéricas que servem para toda a gente — e por isso não servem para ninguém.
      </P>
      <PromptBlock label="Mau prompt">
{`Ajuda-me a melhorar o meu LinkedIn.`}
      </PromptBlock>
      <PromptBlock label="Bom prompt">
{`Sou product manager com 5 anos de experiência em fintech.
Quero começar a publicar no LinkedIn para atrair recrutadores
de empresas como Revolut, Wise ou N26.

Revê o meu perfil (abaixo) e sugere:
1. Um headline melhor (máx 120 caracteres)
2. Melhorias no About (máx 300 palavras)
3. 5 temas para posts regulares

Perfil atual:
[cola aqui]`}
      </PromptBlock>

      <Divider />

      <H2 id="erro-5">Erro #5: Desistir à Primeira Resposta</H2>
      <P>
        O prompt não é um pedido único. É o início de uma conversa. Se a primeira resposta não é boa,
        <B> isso é normal</B>. O poder da IA está na iteração.
      </P>
      <UL>
        <LI>&quot;Torna mais curto&quot;</LI>
        <LI>&quot;Muda o tom para mais informal&quot;</LI>
        <LI>&quot;Foca mais na parte de custos&quot;</LI>
        <LI>&quot;Dá exemplos concretos em vez de pontos genéricos&quot;</LI>
        <LI>&quot;Reescreve como se fosse para o meu chefe ver&quot;</LI>
      </UL>
      <P>
        <B>Solução:</B> Trata a conversa com a IA como tratarias um colega. Dá feedback, redireciona,
        pede ajustes. Em 2-3 iterações, o resultado melhora enormemente.
      </P>

      <Divider />

      <H2 id="erro-6">Erro #6: Partilhar Dados Sensíveis</H2>
      <P>
        Enviar passwords, dados de clientes, informação financeira confidencial ou segredos comerciais
        para a IA. Mesmo que &quot;só para esta conversa&quot;.
      </P>
      <P>
        <B>Solução:</B> Anonimiza dados antes de os enviar. Em vez de &quot;O cliente João Silva da empresa
        ABC faturou 50.000€&quot;, escreve &quot;O cliente X faturou Y€&quot;. Usa versões empresariais
        (ChatGPT Enterprise, Claude for Business) que garantem que os dados não são usados para treino.
      </P>

      <CommonMistake>
        Empregados da Samsung enviaram código-fonte confidencial para o ChatGPT em 2023.
        A informação ficou exposta nos dados de treino. Samsung baniu o uso de IA generativa internamente.
        Não sejas esse caso.
      </CommonMistake>

      <Divider />

      <H2 id="erro-7">Erro #7: Usar Só Uma Ferramenta</H2>
      <P>
        ChatGPT, Claude e Gemini são todos bons — mas em coisas diferentes. Usar só um é como
        ter uma caixa de ferramentas com só um martelo.
      </P>
      <UL>
        <LI><B>ChatGPT</B> — Melhor para tarefas rápidas, imagens e plugins</LI>
        <LI><B>Claude</B> — Melhor para textos longos, análise de documentos e raciocínio</LI>
        <LI><B>Gemini</B> — Melhor para pesquisa, integração Google e dados recentes</LI>
      </UL>
      <P>
        <B>Solução:</B> Experimenta os três. Usa cada um para o que faz melhor. Lê o nosso guia
        de comparação para saberes quando usar cada um.
      </P>

      <Divider />

      <H2 id="erro-8">Erro #8: Esperar Perfeição na Primeira Tentativa</H2>
      <P>
        Muitas pessoas ficam frustradas porque o resultado não é &quot;perfeito&quot;. Mas a IA não é
        um produto final — é uma ferramenta de aceleração. Se te dá 80% do trabalho em 10% do tempo,
        é uma vitória enorme.
      </P>
      <P>
        <B>Solução:</B> Pensa na IA como um primeiro rascunho. Tu és o editor. A combinação IA + humano
        é sempre melhor do que qualquer um dos dois sozinho.
      </P>

      <Divider />

      <H2 id="erro-9">Erro #9: Não Guardar Bons Prompts</H2>
      <P>
        Escreveste um prompt incrível que deu um resultado perfeito. Mas não o guardaste. Na semana
        seguinte, não te lembras como o fizeste.
      </P>
      <P>
        <B>Solução:</B> Cria um documento com os teus melhores prompts, organizados por categoria
        (emails, relatórios, criativo, análise). É o teu &quot;livro de receitas IA&quot;.
      </P>

      <TryThis>
        Abre agora um documento (Google Docs, Notion, ou mesmo um ficheiro .txt) e cria estas categorias:
        Emails, Reuniões, Escrita, Análise, Criativo. Cada vez que um prompt funcionar bem, guarda-o aqui.
      </TryThis>

      <Divider />

      <H2 id="erro-10">Erro #10: Ter Medo de Experimentar</H2>
      <P>
        O pior erro de todos? Não usar IA porque &quot;não percebo nada disso&quot;, &quot;tenho medo
        de fazer asneira&quot; ou &quot;isso é só para técnicos&quot;.
      </P>
      <P>
        A IA não morde. Não há botão errado. Não vais estragar nada. O pior que pode acontecer é
        receberes uma resposta inútil — e aí é só tentar de novo.
      </P>
      <P>
        <B>Solução:</B> Começa hoje. Literalmente. Abre o ChatGPT, escreve &quot;Ajuda-me a melhorar
        este email&quot; e cola um email que tenhas. O primeiro passo é o mais difícil, e acabaste de o dar.
      </P>

      <Tip>
        A curva de aprendizagem da IA é muito mais curta do que imaginas. A maioria das pessoas
        sente-se confortável em 2-3 dias de uso regular. Em duas semanas, já não consegues imaginar
        trabalhar sem ela.
      </Tip>

      <Divider />

      <H2 id="checklist">Checklist: Antes de Enviar um Prompt</H2>
      <UL>
        <LI>Defini o formato de resposta que quero?</LI>
        <LI>Dei contexto sobre quem sou e o que preciso?</LI>
        <LI>Especifiquei o tom e o público?</LI>
        <LI>Estou a usar uma conversa dedicada a este tema?</LI>
        <LI>Não estou a enviar dados sensíveis?</LI>
        <LI>Vou verificar a resposta antes de usar?</LI>
      </UL>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        Agora que conheces os erros, volta a ler o guia <B>A Arte do Prompting</B> com olhos novos.
        As técnicas vão fazer muito mais sentido. E para ver a IA em ação num contexto prático,
        lê <B>AI no Trabalho: Casos Práticos do Dia-a-Dia</B>.
      </P>
    </>
  )
}
