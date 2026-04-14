export interface FAQ {
  question: string
  answer: string
  category: string
}

export const faqs: FAQ[] = [
  // Básico
  {
    question: 'O que é Inteligência Artificial?',
    answer: 'Inteligência Artificial (IA) é a capacidade de computadores realizarem tarefas que normalmente exigiriam inteligência humana — como compreender linguagem, reconhecer padrões, tomar decisões e aprender com a experiência. A IA moderna usa redes neurais treinadas em enormes quantidades de dados para fazer isto de forma surpreendentemente capaz.',
    category: 'Básico',
  },
  {
    question: 'O que é um prompt?',
    answer: 'Um prompt é a mensagem ou instrução que envias a um modelo de IA. É como "falar" com a IA. A qualidade do teu prompt afeta diretamente a qualidade da resposta — um prompt vago dá resultados genéricos, enquanto um prompt detalhado e específico dá resultados muito mais úteis. Há toda uma arte em escrever bons prompts, chamada Prompt Engineering.',
    category: 'Básico',
  },
  {
    question: 'Qual a diferença entre IA, Machine Learning e Deep Learning?',
    answer: 'São conceitos encadeados. IA é o campo mais amplo — qualquer sistema que simula inteligência. Machine Learning é um subconjunto da IA onde sistemas aprendem de dados sem serem explicitamente programados. Deep Learning é um subconjunto do Machine Learning que usa redes neurais com muitas camadas. Os LLMs como o ChatGPT são baseados em Deep Learning.',
    category: 'Básico',
  },
  {
    question: 'O que é um LLM?',
    answer: 'LLM significa Large Language Model (Modelo de Linguagem de Grande Escala). São modelos treinados em enormes quantidades de texto que aprenderam a compreender e gerar linguagem humana. ChatGPT, Claude, Gemini e Llama são todos LLMs. Funcionam prevendo qual o próximo token (pedaço de texto) mais provável dado o contexto anterior.',
    category: 'Básico',
  },
  {
    question: 'O que é um token?',
    answer: 'Token é a unidade básica de texto que os modelos de IA processam. Não é exactamente igual a uma palavra — em português, 1 token equivale aproximadamente a 0.75 palavras. "Inteligência" pode ser 2-3 tokens, enquanto "a" é 1 token. Os modelos têm um limite de tokens que conseguem processar de uma vez (o "contexto"), o que determina quanto texto podem analisar.',
    category: 'Básico',
  },
  {
    question: 'O que é AGI e já existe?',
    answer: 'AGI (Artificial General Intelligence) seria uma IA capaz de fazer qualquer tarefa intelectual que um humano consegue — com o mesmo nível de flexibilidade e raciocínio geral. Ainda não existe. Os modelos actuais são extremamente capazes em muitas áreas, mas são sistemas especializados, não AGI verdadeira. Alguns investigadores acreditam que chegará em 5-10 anos; outros acham que ainda estamos muito longe.',
    category: 'Básico',
  },
  // Ferramentas
  {
    question: 'O ChatGPT é gratuito?',
    answer: 'Sim, o ChatGPT tem uma versão gratuita que usa o modelo GPT-4o mini. A versão Plus custa $20/mês e dá acesso ao GPT-4o completo, geração de imagens com DALL-E, e funcionalidades avançadas. Para uso casual, a versão gratuita é suficiente. Para trabalho intensivo ou acesso aos modelos mais recentes, o Plus vale a pena.',
    category: 'Ferramentas',
  },
  {
    question: 'Qual a diferença entre ChatGPT e Claude?',
    answer: 'Ambos são assistentes de IA muito capazes, mas têm pontos fortes diferentes. O ChatGPT (OpenAI) tem um ecossistema maior, mais plugins, e é melhor para geração de imagens (DALL-E integrado). O Claude (Anthropic) é geralmente considerado superior em escrita de longa extensão, análise de documentos, raciocínio complexo e seguir instruções nuançadas. O Claude também tem uma janela de contexto maior (200K tokens vs 128K).',
    category: 'Ferramentas',
  },
  {
    question: 'Qual o melhor modelo de IA actualmente?',
    answer: 'Depende da tarefa. Para uso geral e programação, o GPT-4o e Claude 3.5 Sonnet são os mais equilibrados. Para raciocínio e matemática, o o3 da OpenAI e Claude 3.7 Sonnet são líderes. Para pesquisa com fontes em tempo real, o Perplexity é excelente. Para geração de imagens, o Midjourney produz os resultados mais artísticos. A verdade é que os modelos top estão muito próximos — experimenta os principais e escolhe o que se adapta ao teu fluxo de trabalho.',
    category: 'Ferramentas',
  },
  {
    question: 'O que é o Perplexity e como difere do ChatGPT?',
    answer: 'O Perplexity é um motor de pesquisa com IA que pesquisa a web em tempo real antes de responder. A maior diferença: o Perplexity cita sempre as fontes e tem acesso a informação actual. O ChatGPT (sem plugins) usa apenas o conhecimento do seu treino, com data de corte. Para perguntas sobre eventos recentes, preços actuais, ou quando precisas de fontes citadas, o Perplexity é superior.',
    category: 'Ferramentas',
  },
  {
    question: 'O que é o Gemini e vale a pena usar?',
    answer: 'O Gemini é a família de modelos de IA da Google DeepMind, integrado nos produtos Google (Gmail, Docs, Search). A versão gratuita (Gemini 1.5 Flash) é muito capaz. O Gemini Advanced (Google One AI Premium, ~€22/mês) usa o modelo Gemini 1.5 Pro. É especialmente forte em tarefas multimodais, integração com o ecossistema Google, e tem uma das janelas de contexto maiores (1M tokens no Pro).',
    category: 'Ferramentas',
  },
  {
    question: 'O que é o Cursor e para que serve?',
    answer: 'O Cursor é um editor de código (baseado no VS Code) com IA profundamente integrada. Podes fazer perguntas sobre o teu código, pedir ao Cursor para escrever ou refactorizar código, fazer revisões automáticas e muito mais. É considerado o futuro do desenvolvimento de software. Tem uma versão gratuita generosa e a versão Pro custa $20/mês. É essencial para qualquer developer que quer aumentar produtividade com IA.',
    category: 'Ferramentas',
  },
  // Segurança
  {
    question: 'Os meus dados estão seguros quando uso IA?',
    answer: 'Depende do serviço e das tuas configurações. Por defeito, o ChatGPT e outros serviços podem usar as tuas conversas para melhorar os modelos. Podes desactivar isto nas definições. Para dados sensíveis (informação de clientes, dados financeiros, segredos comerciais), usa versões de API com configurações de privacidade adequadas ou modelos que correm localmente. Empresas devem consultar os termos de serviço e considerar alternativas empresariais como ChatGPT Enterprise.',
    category: 'Segurança',
  },
  {
    question: 'A IA pode ser usada para criar deepfakes ou desinformação?',
    answer: 'Sim, e é uma preocupação real. A IA generativa pode criar imagens, vídeos e textos falsos muito convincentes. Os principais fornecedores implementam salvaguardas (não gerar conteúdo de pessoas reais sem consentimento, detector de conteúdo gerado por IA, etc.), mas estas protecções não são perfeitas. A literacia digital — aprender a questionar fontes e verificar informação — é cada vez mais essencial.',
    category: 'Segurança',
  },
  {
    question: 'O que é o alinhamento de IA e por que é importante?',
    answer: 'Alinhamento de IA refere-se ao desafio de garantir que sistemas de IA actuam de acordo com os valores e intenções humanas. É importante porque modelos muito capazes podem optimizar para objectivos de formas inesperadas ou prejudiciais. Empresas como a Anthropic (criadora do Claude) focam-se especialmente neste problema, usando técnicas como RLHF e Constitutional AI para tornar os modelos mais seguros e alinhados.',
    category: 'Segurança',
  },
  {
    question: 'Posso confiar nas respostas da IA?',
    answer: 'Com moderação. A IA pode "alucinar" — gerar informação falsa com total confiança. Para factos importantes, verifica sempre com fontes primárias. A IA é mais confiável para tarefas criativas, síntese de informação que já conheces, brainstorming, e código (que podes testar). Para dados específicos, citações, eventos recentes, ou informação médica/legal, verifica sempre. Trata a IA como um assistente inteligente mas falível.',
    category: 'Segurança',
  },
  // Trabalho
  {
    question: 'A IA vai substituir o meu emprego?',
    answer: 'A IA vai mudar quase todos os empregos, mas raramente substituí-los completamente — pelo menos no curto/médio prazo. O mais provável é que profissionais que usam IA substituam profissionais que não usam. Tarefas repetitivas e bem definidas são mais vulneráveis; trabalhos que exigem criatividade, empatia, julgamento complexo e relações humanas são mais resilientes. A melhor estratégia é aprender a usar IA como ferramenta de amplificação.',
    category: 'Trabalho',
  },
  {
    question: 'Como posso usar IA para ser mais produtivo no trabalho?',
    answer: 'Algumas formas práticas: (1) Escrita — usar IA para primeiro rascunho de emails, relatórios, propostas; (2) Pesquisa — resumir documentos longos, sintetizar informação; (3) Código — acelerar desenvolvimento com Cursor ou GitHub Copilot; (4) Análise — analisar dados e identificar padrões; (5) Apresentações — criar slides com Gamma; (6) Brainstorming — gerar ideias e perspectivas. A chave é identificar as tarefas onde gastas mais tempo e experimentar IA nessas áreas.',
    category: 'Trabalho',
  },
  {
    question: 'É ético usar IA para escrever conteúdo profissional?',
    answer: 'Em geral, sim — da mesma forma que é ético usar o Word, calculadoras ou outros ferramentas. O que importa é a qualidade e honestidade do resultado. Usar IA como assistente de escrita (rascunhos, edição, ideias) é amplamente aceite. Em contextos académicos, verifca sempre as políticas da instituição. Para conteúdo publicado, ser transparente sobre o uso de IA é boa prática. O julgamento humano, revisão e responsabilidade são sempre essenciais.',
    category: 'Trabalho',
  },
  {
    question: 'Que profissões têm mais a ganhar com a IA?',
    answer: 'Praticamente todas podem beneficiar, mas algumas têm vantagens especiais: (1) Programadores — multiplicam produtividade com GitHub Copilot e Cursor; (2) Marketers e Content Creators — escrita, ideação e análise muito mais rápidas; (3) Juristas — pesquisa jurídica e revisão de contratos; (4) Médicos e investigadores — análise de literatura e dados; (5) Designers — Midjourney, Adobe Firefly; (6) Professores — criação de conteúdo pedagógico personalizado.',
    category: 'Trabalho',
  },
  {
    question: 'Como devo aprender a usar IA profissionalmente?',
    answer: 'Começa com a ferramenta mais relevante para o teu trabalho e usa-a diariamente. Experimenta o ChatGPT ou Claude para tarefas reais — não tutoriais fictícios. Aprende Prompt Engineering básico (ser específico, dar contexto, definir formato). Segue newsletters como The Batch ou TLDR AI para estar actualizado. Junta-te a comunidades online. O mais importante: pratica consistentemente. A curva de aprendizagem é rápida se tiveres projectos reais.',
    category: 'Trabalho',
  },
  // Técnico
  {
    question: 'O que é o fine-tuning e quando faz sentido usá-lo?',
    answer: 'Fine-tuning é o processo de continuar o treino de um modelo já existente com os teus próprios dados, para o especializar numa tarefa específica. Faz sentido quando: (1) precisas de um estilo de linguagem muito específico; (2) tens uma tarefa muito repetitiva e bem definida; (3) o Prompt Engineering não é suficiente; (4) tens dados de qualidade para treinar. Para a maioria das empresas, RAG (Retrieval-Augmented Generation) é mais prático e mais barato do que fine-tuning.',
    category: 'Técnico',
  },
  {
    question: 'O que é RAG e como funciona?',
    answer: 'RAG (Retrieval-Augmented Generation) combina um sistema de pesquisa com um LLM. Funciona assim: (1) os teus documentos são convertidos em embeddings e guardados numa vector database; (2) quando fazes uma pergunta, o sistema pesquisa os documentos mais relevantes; (3) esses documentos são incluídos no contexto enviado ao LLM; (4) o LLM responde com base nos teus documentos. É a forma mais prática de criar chatbots que respondem com base na tua informação específica.',
    category: 'Técnico',
  },
  {
    question: 'O que são embeddings?',
    answer: 'Embeddings são representações numéricas de texto num espaço matemático de muitas dimensões. Permitem ao computador "entender" relações semânticas — palavras com significados similares ficam próximas neste espaço. Por exemplo, os embeddings de "rei" e "rainha" estão próximos, assim como "cão" e "gato". São fundamentais para sistemas RAG, motores de pesquisa semântica e qualquer aplicação que precise de comparar ou pesquisar texto.',
    category: 'Técnico',
  },
  {
    question: 'Qual a diferença entre modelos open source e closed source?',
    answer: 'Modelos closed source (GPT-4, Claude, Gemini) são desenvolvidos por empresas que não partilham os pesos do modelo — acedes-lhes apenas via API, pagando por utilização. Modelos open source (Llama da Meta, Mistral, Falcon) têm os pesos disponíveis publicamente — podes descarregá-los e correr no teu hardware. Open source oferece privacidade total, sem custos de API e possibilidade de personalização; closed source oferece geralmente maior capacidade e facilidade de uso.',
    category: 'Técnico',
  },
  {
    question: 'O que é a temperature num modelo de IA?',
    answer: 'Temperature é um parâmetro que controla o quão criativo ou determinista o modelo é. Com temperature 0, o modelo escolhe sempre o token mais provável — respostas consistentes e previsíveis. Com temperature alta (0.8-1.0), o modelo é mais "aleatório" e criativo. Para código, facts e análise usa 0-0.3. Para escrita criativa, brainstorming e poesia usa 0.7-1.0. A maioria dos interfaces não expõe este parâmetro directamente, mas afecta o comportamento do modelo.',
    category: 'Técnico',
  },
  {
    question: 'Como funciona o treino de um LLM?',
    answer: 'Em termos simples, um LLM é treinado em três fases principais: (1) Pré-treino — o modelo aprende a prever o próximo token lendo enormes quantidades de texto da internet, livros e código; (2) Fine-tuning supervisionado — humanos criam exemplos de conversas de alta qualidade e o modelo aprende a seguir esse padrão; (3) RLHF — humanos classificam respostas do modelo e ele aprende a preferir as que os humanos preferem. O resultado é um assistente conversacional capaz.',
    category: 'Técnico',
  },
  {
    question: 'O que é o Chain-of-Thought prompting?',
    answer: 'Chain-of-Thought (CoT) é uma técnica onde pedes explicitamente ao modelo para "pensar passo a passo" antes de dar a resposta final. Funciona porque força o modelo a decompor problemas complexos em passos intermédios, reduzindo erros. Em vez de "Qual a resposta para X?", dizes "Pensa passo a passo e depois dá a resposta para X." Para problemas matemáticos, lógicos ou de raciocínio multi-passo, CoT pode melhorar significativamente a precisão.',
    category: 'Técnico',
  },
  {
    question: 'Qual a diferença entre zero-shot, one-shot e few-shot?',
    answer: 'Referem-se ao número de exemplos que forneces ao modelo no prompt. Zero-shot: nenhum exemplo — "Classifica este email como spam ou não." One-shot: um exemplo. Few-shot: alguns exemplos (tipicamente 2-5). Mais exemplos geralmente melhoram a consistência do output, especialmente para formatos específicos ou tarefas nuançadas. Zero-shot é mais rápido; few-shot é mais preciso quando tens exemplos de qualidade para fornecer.',
    category: 'Técnico',
  },
  {
    question: 'Posso correr modelos de IA localmente no meu computador?',
    answer: 'Sim! Com ferramentas como Ollama (a mais fácil de usar), podes correr modelos open source como Llama 3, Mistral e Phi no teu próprio computador — sem internet, sem custos de API e com total privacidade. Para modelos grandes (70B+ parâmetros), precisas de uma GPU potente. Modelos menores (7B-13B) correm em Macs modernos com Apple Silicon ou PCs com GPU dedicada. É excelente para experimentação e dados sensíveis.',
    category: 'Técnico',
  },
]
