'use client'

import {
  H2, H3, P, B, UL, OL, LI, PromptBlock, TryThis, CommonMistake, Tip, Step, Divider,
} from '../GuideComponents'

export default function AnaliseDadosIAContent() {
  return (
    <>
      <H2 id="nunca-foste-analista">Nunca foste analista? Agora és.</H2>
      <P>
        Durante anos, análise de dados era território exclusivo de pessoas com Excel avançado,
        SQL ou formação em estatística. Precisavas de saber criar tabelas dinâmicas, escrever fórmulas
        complexas ou contratar alguém que soubesse.
      </P>
      <P>
        Isso acabou. Com IA, podes <B>fazer perguntas em português corrente sobre os teus dados</B> e
        receber respostas estruturadas, gráficos e recomendações — sem escrever uma única fórmula.
        Não é simplificação excessiva: é genuinamente assim que funciona hoje.
      </P>
      <P>
        O que a IA não substitui é o teu conhecimento do negócio. Sabes o contexto, conheces os clientes,
        entendes o mercado. A IA trata os números; tu interpretas o que significam.
      </P>

      <Divider />

      <H2 id="o-que-podes-analisar">O que podes analisar com IA hoje</H2>
      <UL>
        <LI>
          <B>Vendas</B> — Quais os produtos mais rentáveis, tendências mensais, sazonalidade,
          comparação entre períodos, clientes de maior valor
        </LI>
        <LI>
          <B>Tráfego do site</B> — Exporta do Google Analytics e analisa quais as páginas mais visitadas,
          de onde vêm os visitantes, onde abandonam o site
        </LI>
        <LI>
          <B>Redes sociais</B> — Exporta os dados de Instagram, Facebook ou LinkedIn e identifica
          que conteúdos têm mais alcance, melhores horários de publicação, crescimento de seguidores
        </LI>
        <LI>
          <B>Financeiro</B> — Extrato bancário exportado como CSV, faturas, despesas por categoria,
          fluxo de caixa mensal
        </LI>
        <LI>
          <B>Clientes</B> — Segmentação por frequência de compra, valor médio, produtos preferidos,
          identificação de clientes em risco de abandono
        </LI>
      </UL>

      <Tip>
        Quase todos os softwares de gestão, plataformas de ecommerce (Shopify, WooCommerce) e ferramentas
        de contabilidade permitem exportar dados em formato CSV ou Excel. Este ficheiro é tudo o que precisas.
      </Tip>

      <Divider />

      <H2 id="passo-a-passo-analise">Passo a Passo: Análise com ChatGPT</H2>
      <Step number={1} title="Exporta os teus dados em CSV">
        Vai à tua ferramenta de gestão (faturação, ecommerce, redes sociais) e exporta os dados
        que queres analisar. Formato CSV ou Excel (.xlsx) funciona. Limpa o ficheiro: remove linhas
        vazias, certifica-te que a primeira linha tem os nomes das colunas.
      </Step>
      <Step number={2} title="Faz upload para o ChatGPT">
        Abre o <B>ChatGPT Plus</B> (necessário para análise de ficheiros — usa GPT-4o). Clica no ícone
        de anexo (clipe de papel) e seleciona o teu ficheiro CSV ou Excel. O ChatGPT processa
        automaticamente os dados e fica pronto para responder a perguntas.
      </Step>
      <Step number={3} title="Faz perguntas em linguagem natural">
        Não precisas de instrução técnica. Pergunta como perguntarias a um colega:
        &quot;Qual foi o mês com mais vendas?&quot;, &quot;Que produtos vendem menos?&quot;,
        &quot;Há alguma tendência nos últimos 3 meses?&quot;. O ChatGPT analisa e responde.
      </Step>
      <Step number={4} title="Pede visualizações e relatórios">
        Depois das perguntas iniciais, pede: &quot;Cria um gráfico de barras das vendas mensais&quot;
        ou &quot;Resume estes dados num relatório executivo de meia página&quot;. O Code Interpreter
        do ChatGPT gera visualizações reais que podes fazer download.
      </Step>

      <TryThis>
        Exporta o extrato bancário do último trimestre como CSV (o teu banco tem esta opção na área
        de internet banking). Carrega no ChatGPT e pergunta: &quot;Categoriza as despesas por tipo
        e diz-me onde estou a gastar mais. Identifica despesas recorrentes que posso otimizar.&quot;
      </TryThis>

      <Divider />

      <H2 id="prompts-analise-negocio">5 Prompts para Análise de Negócio</H2>

      <H3 id="interpretar-vendas">Interpretar dados de vendas</H3>
      <PromptBlock label="Prompt">
{`Analisa o ficheiro de vendas que enviei. Diz-me:
1. Total de vendas por mês
2. Os 5 produtos mais vendidos por receita
3. Os 5 produtos menos vendidos
4. Qual o dia da semana com mais vendas
5. Apresenta um resumo das principais conclusões em 3 pontos`}
      </PromptBlock>

      <H3 id="comparar-periodos">Comparar períodos</H3>
      <PromptBlock label="Prompt">
{`Compara as vendas do primeiro semestre deste ano com o mesmo período do ano passado.
Para cada mês, mostra a variação em percentagem. Identifica os meses com crescimento
significativo e os que regrediram. Qual a explicação mais provável para as variações?`}
      </PromptBlock>

      <H3 id="identificar-tendencias">Identificar tendências</H3>
      <PromptBlock label="Prompt">
{`Olhando para os dados dos últimos 12 meses, identifica:
- Tendências de crescimento ou declínio em categorias de produto
- Padrões sazonais (alturas do ano com mais/menos vendas)
- Produtos que estão a crescer consistentemente
- Produtos que mostram sinais de declínio
Apresenta em formato de bullet points, do mais importante para o menos.`}
      </PromptBlock>

      <H3 id="gerar-insights">Gerar insights acionáveis</H3>
      <PromptBlock label="Prompt">
{`Com base nos dados de clientes que enviei, responde:
1. Qual a percentagem de clientes que só comprou uma vez?
2. Quais os clientes que não compram há mais de 3 meses (em risco de abandono)?
3. Quais os 10% de clientes que geram mais receita?
4. O que têm em comum os clientes que compram regularmente?
Apresenta as conclusões com recomendações práticas para cada ponto.`}
      </PromptBlock>

      <H3 id="relatorio-executivo">Criar relatório executivo</H3>
      <PromptBlock label="Prompt">
{`Com base em todos os dados analisados nesta conversa, cria um relatório executivo
mensal com este formato:
- Resumo executivo (3 frases)
- Performance vs mês anterior (números principais)
- 3 pontos positivos do mês
- 3 áreas a melhorar
- 3 ações recomendadas para o próximo mês
Tom: profissional, direto, baseado em dados.`}
      </PromptBlock>

      <Divider />

      <H2 id="relatorios-automaticos">Criar Relatórios Automáticos</H2>
      <P>
        Uma das aplicações mais práticas é criar um template de prompt para relatório semanal.
        Exportas os dados, carregas no ChatGPT, corres o prompt — tens o relatório em 2 minutos.
      </P>

      <PromptBlock label="Template de relatório semanal">
{`Analisa os dados de vendas desta semana (ficheiro em anexo) e cria o relatório semanal
do negócio. Inclui:

SEMANA DE [data início] a [data fim]

📊 NÚMEROS DA SEMANA
- Faturação total: X€ (vs semana anterior: +/-X%)
- Nº de vendas: X (vs semana anterior: +/-X%)
- Ticket médio: X€

🏆 TOP 3 PRODUTOS
[lista]

⚠️ ATENÇÃO
[produtos sem vendas, stock baixo, anomalias]

📝 RECOMENDAÇÃO DA SEMANA
[1 ação concreta baseada nos dados]

Usa os dados reais do ficheiro para preencher todos os valores.`}
      </PromptBlock>

      <Tip>
        Guarda este template num documento de texto. Todas as semanas, exportas o CSV, carregas no ChatGPT
        e colas o template. Em 60 segundos tens um relatório profissional pronto a partilhar com a equipa.
      </Tip>

      <Divider />

      <H2 id="limitacoes-importantes">Limitações Importantes</H2>
      <P>
        A IA em análise de dados é poderosa mas não infalível. Há duas limitações críticas que precisas
        de conhecer para não tomares decisões erradas:
      </P>

      <Tip>
        <B>Verifica sempre os números manualmente.</B> Para decisões importantes (investimentos, contratações,
        mudanças de estratégia), confirma as somas e cálculos principais diretamente no Excel ou na tua
        ferramenta de gestão. A IA faz cálculos corretos na maior parte do tempo, mas erros acontecem.
        Nunca apresentes dados de IA a stakeholders sem verificação prévia.
      </Tip>

      <CommonMistake>
        <B>Confiar em estatísticas inventadas.</B> Se perguntares ao ChatGPT &quot;qual a taxa média
        de retenção no meu setor?&quot; sem dados reais para analisar, ele pode inventar estatísticas
        plausíveis mas falsas. A IA só é fiável quando analisa <B>os teus dados reais</B>. Para
        benchmarks do setor, usa sempre fontes verificáveis (relatórios de associações, estudos publicados).
      </CommonMistake>

      <Divider />

      <H2 id="proximo-nivel">Próximo Nível</H2>
      <P>
        Quando te sentires confortável com a análise básica via ChatGPT, há dois caminhos para evoluir:
      </P>
      <UL>
        <LI>
          <B>Claude com Artifacts</B> — O Claude da Anthropic gera análises com visualizações interativas
          diretamente no browser, sem necessidade de download. Excelente para dashboards simples.
        </LI>
        <LI>
          <B>Code Interpreter avançado</B> — O ChatGPT Plus com Code Interpreter permite análises estatísticas
          complexas, correlações entre múltiplos datasets, e gráficos personalizados. Para quem quer ir
          mais fundo sem aprender programação.
        </LI>
      </UL>
      <P>
        O objectivo não é tornares-te analista de dados. É <B>deixares de depender de terceiros</B>
        para teres visibilidade sobre o teu próprio negócio. Com IA, isso é possível hoje, para qualquer
        dono de empresa, independentemente do background técnico.
      </P>
    </>
  )
}
