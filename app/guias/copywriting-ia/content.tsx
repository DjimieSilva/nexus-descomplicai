'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function CopywritingIAContent() {
  return (
    <>
      <H2 id="o-que-e-copywriting-ia">O que é copywriting com IA?</H2>
      <P>
        Copywriting com IA não é carregar num botão e receber textos perfeitos. É uma parceria:
        <B> tu defines o objetivo, o público e o tom</B>, e a IA faz o trabalho pesado de rascunhar,
        reformular e testar variações. Sem a tua direção, o resultado é copy genérico que não converte.
      </P>
      <P>
        Pensa assim: a IA é um copywriter júnior muito rápido. Escreve bem, nunca se cansa, mas precisa
        de briefings claros. O teu papel é ser o diretor criativo — dar contexto, avaliar e refinar.
      </P>

      <Tip>
        Quanto mais específico fores no briefing (público-alvo, proposta de valor, tom, comprimento),
        melhor o resultado. Um prompt vago gera copy vago.
      </Tip>

      <Divider />

      <H2 id="estrutura-aida">A Estrutura AIDA com IA</H2>
      <P>
        AIDA é o framework mais testado em copywriting: <B>Atenção → Interesse → Desejo → Ação</B>.
        Funciona em anúncios, emails, páginas de vendas e redes sociais. Usa um prompt para cada fase:
      </P>

      <H3 id="atencao">Atenção</H3>
      <PromptBlock label="Prompt — Atenção">
{`Escreve 5 headlines para captar a atenção de donos de pequenas empresas portuguesas
que têm dificuldade em encontrar clientes online. Cada headline deve criar curiosidade
ou urgência, máximo 10 palavras.`}
      </PromptBlock>

      <H3 id="interesse">Interesse</H3>
      <PromptBlock label="Prompt — Interesse">
{`Escreve um parágrafo de abertura (máximo 3 frases) que mantém o interesse de um
dono de restaurante no Porto depois de ler o headline "Como triplicar reservas sem
pagar publicidade". Foca-te num problema real que ele reconhece.`}
      </PromptBlock>

      <H3 id="desejo">Desejo</H3>
      <PromptBlock label="Prompt — Desejo">
{`Transforma estas características do produto em benefícios emocionais:
- Software de gestão de stocks
- Sincroniza com o POS automaticamente
- Relatórios semanais automáticos
Público: donos de lojas de roupa em Portugal.`}
      </PromptBlock>

      <H3 id="acao">Ação</H3>
      <PromptBlock label="Prompt — Ação">
{`Escreve 5 CTAs (call-to-action) para o botão de uma landing page de um curso online
de fotografia para telemóvel. CTAs devem ser ativos, específicos e criar urgência.
Exemplos do que NÃO quero: "Saber mais", "Clique aqui".`}
      </PromptBlock>

      <Divider />

      <H2 id="tipos-de-copy">8 Tipos de Copy que a IA Escreve Bem</H2>
      <UL>
        <LI><B>Anúncios para redes sociais</B> — Facebook Ads, Instagram Ads com texto curto e impactante</LI>
        <LI><B>Descrições de produto</B> — para loja online, destacando benefícios não características</LI>
        <LI><B>Headlines</B> — títulos para artigos, landing pages e anúncios</LI>
        <LI><B>CTAs</B> — chamadas à ação específicas e persuasivas</LI>
        <LI><B>Bio para redes sociais</B> — Instagram, LinkedIn em 150 caracteres com impacto</LI>
        <LI><B>Subject lines de email</B> — linhas de assunto que aumentam a taxa de abertura</LI>
        <LI><B>Scripts de vídeo</B> — guiões para Reels, TikTok ou vídeos de apresentação</LI>
        <LI><B>Google Ads</B> — anúncios de pesquisa com os limites de caracteres corretos</LI>
      </UL>

      <Divider />

      <H2 id="prompts-prontos">Prompts Prontos a Usar</H2>

      <H3 id="descricao-produto">Descrição de produto</H3>
      <PromptBlock label="Prompt">
{`Escreve uma descrição de produto para uma loja online portuguesa. Produto: Azeite
biológico da Alentejo, 500ml, pressão a frio, DOP. Público: pessoas entre 30-50 anos
preocupadas com alimentação saudável. Tom: premium mas acessível. Máximo 80 palavras.
Foca nos benefícios, não nas características técnicas.`}
      </PromptBlock>

      <H3 id="anuncio-facebook">Anúncio Facebook</H3>
      <PromptBlock label="Prompt">
{`Escreve um anúncio para Facebook Ads para um ginásio em Lisboa que oferece
aulas de pilates. Formato: headline (máximo 40 chars) + texto principal (máximo 125 chars)
+ CTA. Público: mulheres 35-55 anos com dores nas costas. Oferta: aula experimental grátis.`}
      </PromptBlock>

      <H3 id="subject-line">Subject lines de email</H3>
      <PromptBlock label="Prompt">
{`Cria 10 subject lines para um email de promoção de Black Friday de uma loja de
artigos para casa portuguesa. Metade deve criar urgência, metade deve criar curiosidade.
Comprimento: máximo 45 caracteres. Sem emojis em excesso.`}
      </PromptBlock>

      <H3 id="script-video">Script de vídeo curto</H3>
      <PromptBlock label="Prompt">
{`Escreve um script de 30 segundos para um Reel de Instagram de uma clínica de
estética em Braga. Serviço: tratamento anti-celulite. Estrutura: gancho nos primeiros
3 segundos + problema + solução + CTA. Tom: profissional mas próximo.`}
      </PromptBlock>

      <H3 id="bio-instagram">Bio para Instagram</H3>
      <PromptBlock label="Prompt">
{`Escreve 3 versões de bio para Instagram de uma advogada especializada em direito
de família em Lisboa. Inclui o que ela faz, para quem, e o diferencial. Máximo
150 caracteres cada. Adiciona 1 emoji relevante em cada versão.`}
      </PromptBlock>

      <TryThis>
        Pega numa descrição de produto que já tens no teu negócio. Copia-a para o ChatGPT e diz:
        &quot;Reescreve esta descrição focando-te nos benefícios para o cliente, não nas características técnicas.
        Tom: caloroso e direto. Máximo 80 palavras.&quot; Compara as duas versões.
      </TryThis>

      <Divider />

      <H2 id="erros-copy-ia">3 Erros que Destroem o teu Copy com IA</H2>

      <CommonMistake>
        <B>Erro 1: Usar o output direto sem editar.</B> A IA gera texto correto mas muitas vezes genérico.
        Sem a tua voz, o teu copy vai soar igual ao de toda a gente. Usa o output como rascunho, não como
        produto final. Sempre que possível, adiciona um pormenor específico do teu negócio.
      </CommonMistake>

      <CommonMistake>
        <B>Erro 2: Não dar contexto suficiente.</B> &quot;Escreve um anúncio para a minha empresa&quot;
        produz copy inútil. A IA não sabe quem é o teu público, qual o teu diferencial, ou que problema
        resolves. Quanto mais contexto deres, melhor o resultado.
      </CommonMistake>

      <CommonMistake>
        <B>Erro 3: Aceitar as primeiras 3 versões.</B> Pede sempre variações — pelo menos 5 a 10 opções.
        As melhores headlines raramente são as primeiras. Diz &quot;dá-me 10 versões diferentes,
        experimenta abordagens completamente distintas&quot;.
      </CommonMistake>

      <Divider />

      <H2 id="regra-de-ouro">A Regra de Ouro: Escreves + IA Melhora</H2>
      <P>
        O fluxo mais eficaz não é &quot;pedir à IA para escrever tudo do zero&quot;. É:
        <B> tu escreves um rascunho imperfeito</B>, e depois pedes à IA para melhorar, encurtar,
        tornar mais persuasivo ou adaptar para outro formato.
      </P>
      <P>
        O teu rascunho traz a autenticidade e o conhecimento do negócio. A IA traz a polish,
        a estrutura e as variações. Juntos, o resultado é copy que parece humano mas escrito
        em minutos, não horas.
      </P>

      <Tip>
        Experimenta este fluxo: escreve 3 frases sobre o teu produto como se estivesses a explicar
        a um amigo. Depois diz à IA: &quot;Pega neste texto e transforma-o num anúncio de Instagram
        de 2 frases + CTA.&quot; O resultado vai surpreender-te.
      </Tip>
    </>
  )
}
