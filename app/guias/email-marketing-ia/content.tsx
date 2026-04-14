'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function EmailMarketingIAContent() {
  return (
    <>
      <H2 id="email-domina-2025">Porquê o Email Marketing ainda domina em 2025</H2>
      <P>
        As redes sociais mudam os algoritmos constantemente. O email não. A lista de emails que
        construíste é tua — nenhuma plataforma te pode cortar o acesso aos teus clientes.
      </P>
      <P>
        Os números falam por si: o email marketing gera em média <B>42€ de retorno por cada 1€ investido</B> —
        o ROI mais alto de qualquer canal de marketing digital. A taxa média de abertura em Portugal ronda
        os 20-25%, muito acima do alcance orgânico típico nas redes sociais (2-5%).
      </P>
      <P>
        O problema é que escrever emails bons demora tempo. É aqui que a IA transforma completamente o processo.
      </P>

      <Tip>
        Uma lista de 1.000 emails de clientes reais vale mais do que 10.000 seguidores no Instagram.
        Começa a construir a tua lista hoje, mesmo que seja pequena.
      </Tip>

      <Divider />

      <H2 id="tipos-email-ia">5 Tipos de Email que a IA Escreve Bem</H2>
      <UL>
        <LI>
          <B>Sequência de boas-vindas</B> — Os primeiros 3-5 emails após subscrição. Apresentam a marca,
          estabelecem expectativas e entregam valor imediato. São os emails com maior taxa de abertura (40-60%).
        </LI>
        <LI>
          <B>Newsletter regular</B> — Conteúdo de valor, novidades do negócio, dicas do setor.
          A IA ajuda a estruturar e a manter consistência de tom entre edições.
        </LI>
        <LI>
          <B>Carrinho abandonado</B> — Sequência de 2-3 emails para recuperar compras não concluídas.
          Podem recuperar 5-15% dos carrinhos abandonados.
        </LI>
        <LI>
          <B>Follow-up de vendas</B> — Após reunião, proposta enviada ou demonstração de produto.
          A IA mantém o tom profissional sem soar robotizado.
        </LI>
        <LI>
          <B>Reativação de clientes inativos</B> — Para clientes que não abrem emails há 90+ dias.
          Sequência de último recurso antes de limpar a lista.
        </LI>
      </UL>

      <Divider />

      <H2 id="processo-briefing">O Processo: Briefing → IA Rascunha → Tu Refinas</H2>
      <Step number={1} title="Prepara o briefing antes de abrir o ChatGPT">
        Define: para quem é o email, qual o objetivo (vender, informar, reativar), que ação queres
        que o leitor tome, e o tom da tua marca. Sem isto, o resultado será genérico.
      </Step>
      <Step number={2} title="IA gera o rascunho">
        Usa um dos prompts prontos abaixo, adaptando com o contexto do teu negócio.
        Pede sempre pelo menos 2-3 versões com abordagens diferentes — especialmente para a subject line.
      </Step>
      <Step number={3} title="Tu refinas e personalizas">
        Adiciona detalhes específicos que só tu conheces: uma história real, um resultado de cliente,
        uma referência local. Isto é o que faz a diferença entre um email médio e um que as pessoas leem.
        Verifica sempre o tom antes de enviar.
      </Step>

      <Divider />

      <H2 id="prompts-email">Prompts para Cada Tipo de Email</H2>

      <H3 id="prompt-boas-vindas">Email de boas-vindas</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de boas-vindas para novos subscritores de uma loja online portuguesa
de produtos de bem-estar e yoga. O email deve: agradecer a subscrição, apresentar
brevemente a marca (fundada em Cascais, foco em produtos naturais e sustentáveis),
entregar o desconto prometido de 10% (código: BEM10), e definir o que vão receber
nas próximas semanas. Tom: caloroso, próximo, inspirador. Máximo 200 palavras.`}
      </PromptBlock>

      <H3 id="prompt-newsletter">Newsletter mensal</H3>
      <PromptBlock label="Prompt">
{`Escreve uma newsletter mensal para clientes de uma contabilidade portuguesa em Lisboa.
Conteúdo do mês: prazo de entrega do IRS a 30 de junho, nova lei de faturação eletrónica
obrigatória a partir de julho, dica para organizar recibos digitalmente. Tom: profissional
mas acessível, sem jargão técnico desnecessário. Inclui subject line. Máximo 250 palavras.`}
      </PromptBlock>

      <H3 id="prompt-carrinho">Carrinho abandonado</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de carrinho abandonado para uma loja online de calçado artesanal
português. O cliente deixou um par de botas de couro (95€) no carrinho há 24 horas.
Abordagem: lembrar sem pressionar, destacar o artesanato e qualidade do produto,
mencionar que o stock é limitado. Inclui subject line e CTA claro. Tom: próximo
e autêntico. Máximo 150 palavras.`}
      </PromptBlock>

      <H3 id="prompt-follow-up">Follow-up de proposta comercial</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de follow-up para enviar 3 dias após enviar uma proposta comercial.
Contexto: empresa de design gráfico do Porto, proposta de identidade visual para
restaurante, valor 1.800€. O email não deve pressionar, mas verificar se há dúvidas
e reforçar o valor. Máximo 100 palavras. Tom: profissional e confiante.`}
      </PromptBlock>

      <H3 id="prompt-reativacao">Reativação de clientes inativos</H3>
      <PromptBlock label="Prompt">
{`Escreve um email de reativação para clientes que não compram há 6 meses numa
academia de fitness em Lisboa. Oferecemos 1 mês a 50% para voltarem. O email deve
ser honesto sobre o tempo que passou, criar nostalgia positiva sobre os resultados
que alcançaram, e apresentar a oferta de forma clara. Inclui subject line.
Tom: humano e direto. Máximo 180 palavras.`}
      </PromptBlock>

      <TryThis>
        Pega num email que já enviaste ao passado que teve boa resposta. Envia-o ao ChatGPT e diz:
        &quot;Analisa este email de marketing. O que funciona bem? O que melhorarias? Escreve uma
        versão melhorada mantendo o meu tom.&quot; Aprende com o teu próprio histórico.
      </TryThis>

      <Divider />

      <H2 id="personalizacao-escala">Personalização em Escala</H2>
      <P>
        A personalização é o maior diferencial do email marketing. Com IA, podes criar emails que
        parecem escritos individualmente, mesmo para listas de milhares de pessoas.
      </P>
      <P>
        A técnica mais simples é usar variáveis dinâmicas nos teus templates. A maioria das
        plataformas de email (Mailchimp, Brevo, ActiveCampaign) suporta estas substituições automáticas:
      </P>
      <UL>
        <LI><B>[nome]</B> — Personaliza a saudação: &quot;Olá [nome],&quot;</LI>
        <LI><B>[empresa]</B> — Para emails B2B: &quot;A equipa da [empresa] vai adorar isto&quot;</LI>
        <LI><B>[produto]</B> — Referência ao último produto comprado ou visualizado</LI>
        <LI><B>[cidade]</B> — &quot;Os nossos clientes do [cidade] adoram esta novidade&quot;</LI>
      </UL>

      <PromptBlock label="Prompt para email personalizado">
{`Escreve um email de upselling para [nome] que comprou recentemente [produto].
Sugere produtos complementares. Tom: como uma recomendação de um amigo, não de vendas.
Usa o nome do cliente na abertura e referencia o produto que compraram.
Máximo 120 palavras.`}
      </PromptBlock>

      <Divider />

      <H2 id="metricas-importantes">Métricas que Importam</H2>
      <P>
        Não precisas de acompanhar tudo, mas estas três métricas dizem-te o essencial:
      </P>
      <UL>
        <LI>
          <B>Taxa de abertura (open rate)</B> — Média PT: 20-25%. Abaixo de 15% indica problemas
          com subject lines, horário de envio, ou limpeza da lista. A IA pode gerar dezenas de
          variações de subject line para testar.
        </LI>
        <LI>
          <B>Taxa de clique (click rate)</B> — Média PT: 2-3%. Mede se o conteúdo motivou ação.
          A IA ajuda a escrever CTAs mais claros e a estruturar emails que guiam o leitor.
        </LI>
        <LI>
          <B>Taxa de conversão</B> — A métrica que realmente importa. Quantos cliques resultaram
          em compras ou leads? O email é só o primeiro passo — a landing page também precisa de trabalho.
        </LI>
      </UL>

      <Tip>
        Faz sempre A/B testing de subject lines. Envia versão A para 20% da lista, versão B para
        outros 20%, e a vencedora para os restantes 60%. A maioria das plataformas faz isto automaticamente.
        A IA pode gerar 10 subject lines em segundos para escolheres as 2 melhores para testar.
      </Tip>

      <Divider />

      <H2 id="erros-email-ia">Erros a Evitar</H2>

      <CommonMistake>
        <B>Automatizar em excesso e perder o toque humano.</B> Há uma linha ténue entre eficiência
        e frieza. Se os teus emails soam claramente gerados por IA — frases demasiado perfeitas,
        sem personalidade, sem imperfeições — os leitores sentem-no. Adiciona sempre uma frase
        pessoal, uma referência atual ou uma anedota real. Os melhores emails de automação parecem
        ter sido escritos especificamente para aquele momento.
      </CommonMistake>

      <CommonMistake>
        <B>Enviar sem rever a personalização.</B> Emails que chegam com &quot;Olá [nome],&quot;
        em vez do nome real destroem a confiança instantaneamente. Antes de ativar qualquer sequência
        automática, envia sempre um email de teste para ti próprio para confirmar que as variáveis
        funcionam corretamente na tua plataforma.
      </CommonMistake>
    </>
  )
}
