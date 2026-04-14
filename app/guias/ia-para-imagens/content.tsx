'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function IaParaImagensContent() {
  return (
    <>
      <H2 id="ferramentas-geracao-imagem">Ferramentas de Geração de Imagem</H2>
      <P>
        Existem três ferramentas dominantes no mercado, cada uma com pontos fortes distintos:
      </P>
      <UL>
        <LI>
          <B>Midjourney</B> — A melhor qualidade artística e fotorrealismo. Ideal para imagens de marca
          premium, fotografias de produto e conteúdo aspiracional. Requer conta Discord, plano pago a partir
          de ~10$/mês. Curva de aprendizagem moderada.
        </LI>
        <LI>
          <B>DALL-E 3</B> — Integrado diretamente no ChatGPT Plus. O mais fácil de usar: descreves em
          linguagem natural e obténs resultado. Excelente para mockups rápidos, posts de redes sociais e
          thumbnails. Incluído no plano ChatGPT Plus (20$/mês).
        </LI>
        <LI>
          <B>Ideogram</B> — O melhor a incorporar texto em imagens (um problema histórico na IA).
          Perfeito para criar banners, capas e posts com texto integrado. Tem plano gratuito generoso.
          Acesso via ideogram.ai.
        </LI>
      </UL>

      <Tip>
        Para começar, usa o DALL-E 3 via ChatGPT Plus — já tens acesso se usas o plano pago.
        Quando precisares de imagens com texto visível, experimenta o Ideogram.
      </Tip>

      <Divider />

      <H2 id="anatomia-prompt-imagem">Anatomia de um Prompt de Imagem</H2>
      <P>
        Um bom prompt de imagem tem quatro componentes. Quanto mais preciso fores em cada um,
        mais próximo do resultado que imaginas:
      </P>
      <OL>
        <LI>
          <B>Sujeito</B> — O que é a imagem? &quot;Uma xícara de café sobre uma mesa de madeira rústica,
          ao lado de um portátil aberto&quot;
        </LI>
        <LI>
          <B>Estilo</B> — Qual o look? Fotografia realista, ilustração plana, aquarela, estilo editorial,
          minimalista, vintage, etc.
        </LI>
        <LI>
          <B>Atmosfera</B> — Que emoção transmite? Quente e aconchegante, profissional e limpo,
          energético e vibrante, calmo e sereno
        </LI>
        <LI>
          <B>Técnico</B> — Iluminação (luz natural, estúdio, golden hour), proporção (16:9 para YouTube,
          1:1 para Instagram, 9:16 para Stories/Reels), resolução, ângulo da câmara
        </LI>
      </OL>

      <PromptBlock label="Exemplo de prompt completo">
{`Fotografia profissional de um prato de bacalhau à brás, apresentação moderna de restaurante,
iluminação de estúdio suave, fundo escuro neutro, ângulo ligeiramente superior (45 graus),
estilo editorial gastronómico, alta resolução, proporção 1:1`}
      </PromptBlock>

      <Divider />

      <H2 id="dall-e-3-chatgpt">Como Usar DALL-E 3 no ChatGPT</H2>
      <P>
        Se tens o ChatGPT Plus, já tens acesso ao DALL-E 3 sem custo adicional. Aqui está o processo:
      </P>
      <Step number={1} title="Abre uma nova conversa no ChatGPT">
        Vai a <B>chat.openai.com</B> e inicia uma nova conversa. Certifica-te que estás a usar o modelo
        GPT-4o (não o mini) — é o que tem o DALL-E 3 integrado.
      </Step>
      <Step number={2} title="Descreve a imagem que queres">
        Simplesmente descreve em linguagem natural. Não precisas de formatação especial.
        O ChatGPT vai interpretar o teu pedido e otimizar automaticamente o prompt para o DALL-E 3.
      </Step>
      <Step number={3} title="Itera com feedback">
        A primeira imagem raramente é perfeita. Usa instruções como: &quot;torna mais luminoso&quot;,
        &quot;remove o texto da imagem&quot;, &quot;mantém tudo mas muda para fundo branco&quot;,
        ou &quot;gera 4 variações desta imagem&quot;.
      </Step>
      <Step number={4} title="Faz download e usa">
        Clica na imagem para ampliar e depois faz o download com o botão de seta. As imagens geradas
        têm resolução 1024x1024 pixels — suficiente para redes sociais, mas não para impressão de grande formato.
      </Step>

      <TryThis>
        Testa agora: abre o ChatGPT e escreve &quot;Gera uma fotografia de produto de um saco de café
        torrado artesanal português, sobre uma superfície de madeira, luz natural da janela,
        estilo editorial, formato quadrado.&quot; Experimenta pedir variações.
      </TryThis>

      <Divider />

      <H2 id="prompts-por-tipo">Prompts por Tipo de Conteúdo</H2>
      <UL>
        <LI><B>Foto de produto</B> — Descreve o produto, superfície, fundo, iluminação e ângulo. Evita backgrounds complexos que distraiam.</LI>
        <LI><B>Post para redes sociais</B> — Define o tema, paleta de cores da tua marca, e estilo visual. Menciona que queres proporção 1:1.</LI>
        <LI><B>Thumbnail de YouTube</B> — Fundo contrastante, espaço para texto no lado direito (o rosto fica à esquerda), cores vibrantes. Proporção 16:9.</LI>
        <LI><B>Banner de anúncio</B> — Composição simples, espaço livre para sobrepor texto depois, paleta limitada a 2-3 cores.</LI>
      </UL>

      <Divider />

      <H2 id="prompts-prontos-imagem">5 Prompts de Imagem Prontos</H2>

      <H3 id="prompt-produto">Produto em contexto</H3>
      <PromptBlock label="Prompt">
{`Fotografia de produto flat lay de cosméticos naturais portugueses (creme hidratante,
sérum, óleo facial), dispostos artisticamente sobre linho bege, flores secas como
decoração, luz natural difusa, tons neutros e terra, proporção 1:1, estilo editorial
de revista de lifestyle`}
      </PromptBlock>

      <H3 id="prompt-lifestyle">Lifestyle para serviço</H3>
      <PromptBlock label="Prompt">
{`Fotografia lifestyle de uma consultora de negócios portuguesa a trabalhar num café
moderno de Lisboa, portátil aberto, caderno e café, luz natural da janela, estilo
editorial profissional mas descontraído, tons quentes, sem rostos reconhecíveis,
proporção 16:9`}
      </PromptBlock>

      <H3 id="prompt-comida">Fotografia gastronómica</H3>
      <PromptBlock label="Prompt">
{`Fotografia gastronómica profissional de pastel de nata tradicional português numa
pastelaria vintage, iluminação de estúdio suave com destaque, fundo desfocado,
close-up detalhado mostrando a textura do creme e a massa folhada, tons dourados
e creme, proporção 4:5`}
      </PromptBlock>

      <H3 id="prompt-banner">Banner minimalista</H3>
      <PromptBlock label="Prompt">
{`Banner digital minimalista para empresa de tecnologia portuguesa, gradiente suave
de azul escuro para azul elétrico, formas geométricas abstratas flutuantes, estilo
corporativo moderno, espaço limpo no centro para texto, sem texto na imagem,
proporção 16:9`}
      </PromptBlock>

      <H3 id="prompt-instagram">Post Instagram motivacional</H3>
      <PromptBlock label="Prompt">
{`Ilustração digital para post de Instagram, estilo flat design moderno, tema de
crescimento pessoal e empreendedorismo, tons de verde-salva e dourado, composição
centrada com espaço no terço inferior para citação, linhas limpas, proporção 1:1`}
      </PromptBlock>

      <Divider />

      <H2 id="direitos-autor">Direitos de Autor e Uso Comercial</H2>
      <P>
        Esta é uma área em evolução legal, mas aqui estão as regras práticas atuais para cada ferramenta:
      </P>

      <Tip>
        <B>DALL-E 3 / ChatGPT:</B> A OpenAI cede os direitos das imagens geradas ao utilizador para uso
        comercial — podes usar em publicidade, produtos e materiais de marketing. <B>Midjourney:</B> Plano pago
        inclui uso comercial. <B>Ideogram:</B> Imagens geradas no plano gratuito estão sob licença Creative
        Commons (podes usar com atribuição). Plano pago dá uso comercial total. Guarda sempre o prompt
        que usaste — é a tua prova de criação.
      </Tip>

      <Divider />

      <H2 id="limitacoes-atuais">Limitações Atuais</H2>

      <CommonMistake>
        <B>Mãos e dedos</B> — A IA ainda tem dificuldade com mãos realistas. Frequentemente aparecem
        dedos a mais, posições impossíveis ou distorções. Se a imagem mostrar mãos em destaque,
        pede versões até sair uma aceitável, ou edita manualmente no Photoshop.
      </CommonMistake>

      <CommonMistake>
        <B>Texto dentro das imagens</B> — Com exceção do Ideogram, as outras ferramentas geram texto
        ilegível ou incorreto. Se precisas de texto numa imagem, gera a imagem sem texto e adiciona-o
        depois no Canva, Photoshop ou outra ferramenta de design.
      </CommonMistake>

      <CommonMistake>
        <B>Pessoas reais e marcas</B> — Não tentes gerar imagens de pessoas reais identificáveis (políticos,
        celebridades) nem usar logótipos e marcas registadas. Além das implicações legais, a maioria
        das ferramentas bloqueia estes pedidos ativamente.
      </CommonMistake>
    </>
  )
}
