'use client'

import {
  H2, H3, P, B, UL, LI, PromptBlock, TryThis, CommonMistake, Tip, ComparisonTable, Divider,
} from '../[slug]/GuideComponents'

export default function ComparacaoModelosContent() {
  return (
    <>
      <H2 id="visao-geral">Os 3 Gigantes da IA em 2026</H2>
      <P>
        ChatGPT (OpenAI), Claude (Anthropic) e Gemini (Google) são as três principais ferramentas de IA
        generativa disponíveis hoje. Cada uma tem a sua personalidade, os seus pontos fortes e os seus
        limites. Este guia ajuda-te a escolher <B>a ferramenta certa para cada tarefa</B>.
      </P>
      <P>
        Spoiler: não há um vencedor absoluto. A melhor estratégia é usar os três de forma complementar.
        Mas se só quiseres um, vamos ajudar-te a decidir.
      </P>

      <Divider />

      <H2 id="tabela-comparativa">Comparação Geral</H2>

      <ComparisonTable
        headers={['Critério', 'ChatGPT', 'Claude', 'Gemini']}
        rows={[
          ['Empresa', 'OpenAI', 'Anthropic', 'Google'],
          ['Modelo principal', 'GPT-4o / o1', 'Claude Opus / Sonnet', 'Gemini 2.5 Pro'],
          ['Versão grátis', 'Sim (GPT-4o mini)', 'Sim (Sonnet)', 'Sim (Flash)'],
          ['Preço Pro', '20$/mês', '20$/mês', '21,99€/mês'],
          ['Contexto máx.', '128K tokens', '200K tokens', '1M tokens'],
          ['Gera imagens', 'Sim (DALL-E + GPT-4o)', 'Não', 'Sim (Imagen 3)'],
          ['Pesquisa web', 'Sim', 'Limitado', 'Sim (nativo)'],
          ['Upload ficheiros', 'Sim', 'Sim', 'Sim'],
          ['App mobile', 'iOS + Android', 'iOS + Android', 'iOS + Android'],
          ['API disponível', 'Sim', 'Sim', 'Sim'],
        ]}
      />

      <Divider />

      <H2 id="chatgpt-detalhes">ChatGPT: O Canivete Suíço</H2>
      <H3 id="chatgpt-pontos-fortes">Pontos fortes</H3>
      <UL>
        <LI><B>Ecossistema mais completo</B> — GPT Store com milhares de GPTs especializados, plugins, DALL-E integrado, navegação web, Code Interpreter.</LI>
        <LI><B>Melhor para tarefas rápidas</B> — Respostas imediatas, interface intuitiva, bom para perguntas simples.</LI>
        <LI><B>Geração de imagens</B> — O único dos três com geração de imagens realmente integrada na conversa.</LI>
        <LI><B>Maior comunidade</B> — Mais tutoriais, mais exemplos, mais prompts partilhados online.</LI>
      </UL>

      <H3 id="chatgpt-limitacoes">Limitações</H3>
      <UL>
        <LI>Tende a &quot;alucinar&quot; com mais frequência (inventa informação)</LI>
        <LI>Respostas podem ser superficiais quando o prompt é complexo</LI>
        <LI>Qualidade inconsistente — mesma pergunta, respostas diferentes</LI>
      </UL>

      <H3 id="chatgpt-ideal">Ideal para</H3>
      <P>
        Tarefas rápidas, brainstorming, geração de imagens, código simples, perguntas gerais,
        utilizadores que querem uma só ferramenta para tudo.
      </P>

      <Divider />

      <H2 id="claude-detalhes">Claude: O Escritor Pensador</H2>
      <H3 id="claude-pontos-fortes">Pontos fortes</H3>
      <UL>
        <LI><B>Melhor escrita</B> — Textos mais naturais, menos &quot;robóticos&quot;. Excelente para artigos, relatórios e comunicação profissional.</LI>
        <LI><B>Raciocínio superior</B> — Melhor em análise complexa, lógica e tarefas que exigem pensar passo a passo.</LI>
        <LI><B>Contexto enorme</B> — 200K tokens significa que podes enviar documentos inteiros, livros ou conjuntos de dados grandes.</LI>
        <LI><B>Mais honesto</B> — Admite quando não sabe, corrige-se com mais frequência, menos &quot;alucinações&quot;.</LI>
        <LI><B>Projects</B> — Sistema de projetos com instruções persistentes e documentos de referência.</LI>
      </UL>

      <H3 id="claude-limitacoes">Limitações</H3>
      <UL>
        <LI>Não gera imagens</LI>
        <LI>Pesquisa web limitada comparado com ChatGPT e Gemini</LI>
        <LI>Pode ser &quot;demasiado cauteloso&quot; — recusa pedidos que outros aceitam</LI>
        <LI>Menor ecossistema de extensões e integrações</LI>
      </UL>

      <H3 id="claude-ideal">Ideal para</H3>
      <P>
        Escrita profissional, análise de documentos longos, raciocínio complexo, trabalho com dados sensíveis,
        utilizadores que valorizam qualidade sobre quantidade.
      </P>

      <Divider />

      <H2 id="gemini-detalhes">Gemini: O Integrador Google</H2>
      <H3 id="gemini-pontos-fortes">Pontos fortes</H3>
      <UL>
        <LI><B>Integração Google</B> — Conecta-se nativamente ao Gmail, Drive, Docs, Calendar. Pode pesquisar nos teus emails e documentos.</LI>
        <LI><B>Pesquisa web nativa</B> — Acesso a informação em tempo real, com fontes citadas. O melhor dos três para perguntas sobre atualidade.</LI>
        <LI><B>Janela de contexto gigante</B> — 1 milhão de tokens no Gemini 2.5 Pro. Podes enviar horas de vídeo ou milhares de páginas.</LI>
        <LI><B>Gratuito com Google Workspace</B> — Se já pagas Google Workspace, tens acesso a funcionalidades avançadas.</LI>
        <LI><B>Multimodal forte</B> — Entende texto, imagem, vídeo e áudio nativamente.</LI>
      </UL>

      <H3 id="gemini-limitacoes">Limitações</H3>
      <UL>
        <LI>Escrita menos refinada que Claude e ChatGPT</LI>
        <LI>Interface menos intuitiva</LI>
        <LI>Disponibilidade de funcionalidades varia por país</LI>
        <LI>Historial de erros em respostas factuais</LI>
      </UL>

      <H3 id="gemini-ideal">Ideal para</H3>
      <P>
        Utilizadores deep no ecossistema Google, pesquisa de informação atualizada, análise de vídeo
        e áudio, quem precisa de processar quantidades enormes de dados.
      </P>

      <Divider />

      <H2 id="comparacao-pratica">Teste Prático: O Mesmo Prompt nos 3</H2>
      <P>
        Para mostrar as diferenças na prática, enviámos o mesmo prompt aos três:
      </P>
      <PromptBlock label="Prompt de teste">
{`Sou dono de uma pequena empresa de vinhos no Douro.
Quero começar a vender online para o mercado europeu.
Cria um plano de ação com os primeiros 5 passos,
incluindo estimativa de custos e timeline.`}
      </PromptBlock>

      <ComparisonTable
        headers={['Aspeto', 'ChatGPT', 'Claude', 'Gemini']}
        rows={[
          ['Estrutura', 'Lista limpa com emojis', 'Análise profunda com nuances', 'Integra dados recentes de mercado'],
          ['Custos', 'Estimativas genéricas', 'Faixas realistas com justificação', 'Preços reais de ferramentas'],
          ['Tom', 'Entusiasta, motivacional', 'Consultivo, ponderado', 'Informativo, factual'],
          ['Diferencial', 'GPTs de e-commerce sugeridos', 'Riscos e contingências incluídos', 'Links para regulamentação EU'],
          ['Comprimento', 'Médio (~400 palavras)', 'Longo (~700 palavras)', 'Médio (~500 palavras)'],
        ]}
      />

      <Tip>
        Para decisões importantes, envia o mesmo prompt aos três e compara. Leva 5 minutos extra
        e dá-te uma perspetiva muito mais completa.
      </Tip>

      <Divider />

      <H2 id="qual-escolher">Então, Qual Escolher?</H2>

      <H3 id="se-so-um">Se só puderes usar um:</H3>
      <UL>
        <LI><B>Para uso geral e versatilidade</B> → ChatGPT. É o mais completo e tem a maior comunidade.</LI>
        <LI><B>Para trabalho profissional de qualidade</B> → Claude. Escrita e análise superiores.</LI>
        <LI><B>Se vives no ecossistema Google</B> → Gemini. A integração nativa é imbatível.</LI>
      </UL>

      <H3 id="combinacao-ideal">A combinação ideal (o que recomendamos):</H3>
      <UL>
        <LI><B>ChatGPT grátis</B> — Para perguntas rápidas, brainstorming e imagens</LI>
        <LI><B>Claude Pro</B> — Para trabalho sério: escrita, análise, documentos</LI>
        <LI><B>Gemini grátis</B> — Para pesquisa, atualidade e interação com o Google Workspace</LI>
      </UL>
      <P>
        Total: 20$/mês. Tens acesso ao melhor de cada mundo.
      </P>

      <CommonMistake>
        Escolher uma ferramenta só porque &quot;toda a gente usa&quot;. O ChatGPT é o mais popular,
        mas isso não significa que seja o melhor para ti. Experimenta os três durante uma semana
        e decide com base na tua experiência.
      </CommonMistake>

      <Divider />

      <H2 id="futuro">O Que Vem a Seguir</H2>
      <P>
        Este mercado evolui a uma velocidade brutal. Modelos novos saem a cada poucos meses. O importante
        não é decorar qual é melhor em quê — é desenvolver a <B>competência de usar IA</B> de forma eficaz.
        As ferramentas mudam, mas a capacidade de dar boas instruções, verificar respostas e iterar
        é permanente.
      </P>

      <TryThis>
        Esta semana, faz este exercício: pega numa tarefa real do teu trabalho e envia o mesmo prompt
        ao ChatGPT, Claude e Gemini. Compara as respostas. Em 30 minutos, vais ter uma opinião informada
        sobre qual funciona melhor para ti.
      </TryThis>

      <Divider />

      <H2 id="proximos-passos">Próximos Passos</H2>
      <P>
        Agora que conheces as diferenças, aprofunda cada ferramenta. Lê o nosso guia
        <B> ChatGPT 101</B> para dominar o mais popular, ou <B>Claude: Guia Completo</B> se
        decidiste investir na ferramenta da Anthropic. Para melhorar os resultados em qualquer
        uma delas, o guia <B>A Arte do Prompting</B> é leitura obrigatória.
      </P>
    </>
  )
}
