export type ResourceType = 'Ferramenta' | 'YouTube' | 'Podcast' | 'Livro' | 'Newsletter' | 'Comunidade'

export interface Resource {
  name: string
  description: string
  link: string
  type: ResourceType
  free: boolean
  emoji: string
}

export const resources: Resource[] = [
  // Ferramentas
  { name: 'ChatGPT', description: 'O chatbot da OpenAI que popularizou a IA generativa. Versao gratuita com GPT-4o mini.', link: 'https://chat.openai.com', type: 'Ferramenta', free: true, emoji: '🤖' },
  { name: 'Claude', description: 'O assistente da Anthropic. Excelente para analise, escrita e raciocinio longo.', link: 'https://claude.ai', type: 'Ferramenta', free: true, emoji: '🧠' },
  { name: 'Gemini', description: 'A IA da Google. Integrada com o ecossistema Google e forte em multimodal.', link: 'https://gemini.google.com', type: 'Ferramenta', free: true, emoji: '💎' },
  { name: 'Perplexity', description: 'Motor de pesquisa com IA. Respostas com fontes citadas em tempo real.', link: 'https://perplexity.ai', type: 'Ferramenta', free: true, emoji: '🔍' },
  { name: 'Hugging Face', description: 'A plataforma open source para modelos de IA. Milhares de modelos gratuitos.', link: 'https://huggingface.co', type: 'Ferramenta', free: true, emoji: '🤗' },
  { name: 'Midjourney', description: 'Gerador de imagens por IA de qualidade profissional via Discord.', link: 'https://midjourney.com', type: 'Ferramenta', free: false, emoji: '🎨' },
  { name: 'DALL-E', description: 'Gerador de imagens da OpenAI. Integrado no ChatGPT Plus.', link: 'https://openai.com/dall-e', type: 'Ferramenta', free: false, emoji: '🖼️' },
  { name: 'Gamma', description: 'Cria apresentacoes, documentos e websites com IA em segundos.', link: 'https://gamma.app', type: 'Ferramenta', free: true, emoji: '📊' },
  { name: 'v0 by Vercel', description: 'Gera interfaces web com IA. Descreve o que queres e ele cria o codigo.', link: 'https://v0.dev', type: 'Ferramenta', free: true, emoji: '⚡' },
  { name: 'Cursor', description: 'Editor de codigo com IA integrada. O futuro do desenvolvimento.', link: 'https://cursor.com', type: 'Ferramenta', free: true, emoji: '💻' },
  { name: 'Notion AI', description: 'IA integrada no Notion para escrita, resumos e organizacao.', link: 'https://notion.so', type: 'Ferramenta', free: false, emoji: '📝' },
  { name: 'Runway', description: 'Edicao de video com IA. Remove fundos, gera cenas e muito mais.', link: 'https://runwayml.com', type: 'Ferramenta', free: false, emoji: '🎬' },
  // YouTube
  { name: 'Matt Wolfe', description: 'Reviews semanais das melhores ferramentas e noticias de IA.', link: 'https://youtube.com/@mreflow', type: 'YouTube', free: true, emoji: '📺' },
  { name: 'AI Explained', description: 'Analises profundas e acessiveis sobre papers e avancos em IA.', link: 'https://youtube.com/@aiexplained-official', type: 'YouTube', free: true, emoji: '📺' },
  { name: 'Two Minute Papers', description: 'Papers de IA explicados em videos curtos e entusiastas.', link: 'https://youtube.com/@TwoMinutePapers', type: 'YouTube', free: true, emoji: '📺' },
  { name: 'Fireship', description: 'Noticias tech e IA em videos rapidos e bem produzidos.', link: 'https://youtube.com/@Fireship', type: 'YouTube', free: true, emoji: '🔥' },
  { name: 'Andrej Karpathy', description: 'Ex-diretor de IA da Tesla. Tutoriais tecnicos de excelencia.', link: 'https://youtube.com/@AndrejKarpathy', type: 'YouTube', free: true, emoji: '📺' },
  { name: '3Blue1Brown', description: 'Visualizacoes matematicas brilhantes. Serie sobre redes neurais.', link: 'https://youtube.com/@3blue1brown', type: 'YouTube', free: true, emoji: '📐' },
  // Podcasts
  { name: 'Lex Fridman Podcast', description: 'Conversas longas com lideres de IA, ciencia e tecnologia.', link: 'https://lexfridman.com/podcast', type: 'Podcast', free: true, emoji: '🎙️' },
  { name: 'Latent Space', description: 'Podcast tecnico sobre engenharia de IA e LLMs.', link: 'https://latent.space', type: 'Podcast', free: true, emoji: '🎙️' },
  { name: 'Practical AI', description: 'IA aplicada a problemas reais. Episodios focados em implementacao.', link: 'https://changelog.com/practicalai', type: 'Podcast', free: true, emoji: '🎙️' },
  { name: 'Hard Fork', description: 'NYT podcast sobre tech com forte cobertura de IA.', link: 'https://nytimes.com/column/hard-fork', type: 'Podcast', free: true, emoji: '🎙️' },
  // Livros
  { name: 'AI Superpowers', description: 'Kai-Fu Lee sobre a corrida da IA entre EUA e China. Perspetiva global.', link: '#', type: 'Livro', free: false, emoji: '📚' },
  { name: 'The Alignment Problem', description: 'Brian Christian explora o desafio de alinhar IA com valores humanos.', link: '#', type: 'Livro', free: false, emoji: '📚' },
  { name: 'Life 3.0', description: 'Max Tegmark sobre o futuro da IA e o que significa para a humanidade.', link: '#', type: 'Livro', free: false, emoji: '📚' },
  { name: 'Co-Intelligence', description: 'Ethan Mollick sobre como trabalhar com IA no dia-a-dia.', link: '#', type: 'Livro', free: false, emoji: '📚' },
  // Newsletters
  { name: 'The Batch', description: 'Newsletter semanal de Andrew Ng. Curada e acessivel.', link: 'https://deeplearning.ai/thebatch', type: 'Newsletter', free: true, emoji: '📧' },
  { name: 'TLDR AI', description: 'Resumo diario das noticias mais importantes de IA em 5 min.', link: 'https://tldr.tech/ai', type: 'Newsletter', free: true, emoji: '📧' },
  { name: "Ben's Bites", description: 'Newsletter diaria sobre IA com curadoria e opiniao.', link: 'https://bensbites.co', type: 'Newsletter', free: true, emoji: '📧' },
  { name: 'Superhuman AI', description: 'Dicas semanais para usar IA de forma produtiva.', link: 'https://superhuman.ai', type: 'Newsletter', free: true, emoji: '📧' },
  // Comunidades
  { name: 'r/artificial', description: 'Subreddit ativo com noticias e discussoes sobre IA.', link: 'https://reddit.com/r/artificial', type: 'Comunidade', free: true, emoji: '👥' },
  { name: 'Hugging Face Community', description: 'Forum e Discord da maior comunidade open source de IA.', link: 'https://huggingface.co/community', type: 'Comunidade', free: true, emoji: '🤗' },
  { name: 'r/MachineLearning', description: 'Subreddit tecnico para papers, projetos e discussoes de ML.', link: 'https://reddit.com/r/MachineLearning', type: 'Comunidade', free: true, emoji: '👥' },
]
