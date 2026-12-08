export type TrainingVideoCategory =
  | "estrutura"
  | "introducao"
  | "desenvolvimento"
  | "repertorio"
  | "gramatica_coesao"
  | "conclusao";

export interface TrainingCategoryMeta {
  id: TrainingVideoCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export const trainingVideoCategories: TrainingCategoryMeta[] = [
  {
    id: "estrutura",
    label: "Estrutura Completa",
    shortLabel: "Estrutura",
    description: "Visão geral dos 4 parágrafos do zero à nota 900+.",
  },
  {
    id: "introducao",
    label: "Introdução",
    shortLabel: "Introdução",
    description: "Contextualização, transição para o tema e tese clara.",
  },
  {
    id: "desenvolvimento",
    label: "Desenvolvimento e C3",
    shortLabel: "Desenv. e C3",
    description: "Tópico frasal, projeto de texto e aprofundamento argumentativo.",
  },
  {
    id: "repertorio",
    label: "Repertórios e Padrão 1000",
    shortLabel: "Repertórios",
    description: "Alusões produtivas e o que as redações nota 1000 têm em comum.",
  },
  {
    id: "gramatica_coesao",
    label: "Gramática e Coesão (C1/C4)",
    shortLabel: "Gramática e C4",
    description: "Norma culta, pontuação, conectivos e progressão textual.",
  },
  {
    id: "conclusao",
    label: "Conclusão e C5",
    shortLabel: "Conclusão / C5",
    description: "Os 5 elementos obrigatórios da proposta de intervenção.",
  },
];

export interface RecommendedChannel {
  id: string;
  name: string;
  handle: string;
  url: string;
  avatarUrl: string;
  specialty: string;
  bestFor: string;
  description: string;
  highlights: string[];
}

export const recommendedChannels: RecommendedChannel[] = [
  {
    id: "profinho",
    name: "Profinho",
    handle: "@Profinho",
    url: "https://www.youtube.com/@Profinho",
    avatarUrl: "https://yt3.googleusercontent.com/onvHKq0OR24ESRG_JLgqwPZssUW7S8Esel4U9THvASnTjpMwGv0zisfD4NjnDRC99Czxk6_4=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Estrutura prática passo a passo",
    bestFor: "Quem quer método direto para destravar introdução e desenvolvimento",
    description:
      "Ensina protocolos claros para cada parágrafo da redação ENEM, conectando repertórios atuais a modelos aplicáveis a qualquer eixo temático.",
    highlights: ["Passo a passo atualizado", "Esqueletos práticos", "Foco em agilidade na prova"],
  },
  {
    id: "luma",
    name: "Luma e ponto",
    handle: "@lumaeponto",
    url: "https://www.youtube.com/@lumaeponto",
    avatarUrl: "https://yt3.googleusercontent.com/MJVgxBLopCVSqi2LFQCXH0SAJgO8N2mdS6gwrUxE642w2fJElsxbgru9XgqQKnbg2xhpQqOQ=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Do zero ao 900+ e argumentação (C3)",
    bestFor: "Quem busca aprofundar o desenvolvimento e evitar textos rasos",
    description:
      "Minicursos gratuitos super organizados que explicam a lógica por trás de cada frase dos parágrafos, com forte foco em argumentação produtiva.",
    highlights: ["Minicursos completos", "Dobras argumentativas", "Rigor nível Medicina"],
  },
  {
    id: "lucas",
    name: "Lucas Felpi",
    handle: "@LucasFelpi",
    url: "https://www.youtube.com/@LucasFelpi",
    avatarUrl: "https://yt3.googleusercontent.com/5Kdzvw4vWDN2v8rJ8vpgdeV1g640Qp32vpcrnQkOjPX18gissZpKPdtwqtpVevnAW-GDP4l4dg=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Repertórios coringa e análise de Nota 1000",
    bestFor: "Quem precisa ampliar repertório sociocultural (filmes, livros, dados)",
    description:
      "Nota 1000 no ENEM, destrincha dezenas de redações oficiais nota máxima e mostra como usar filmes, séries e pensadores sem forçar o tema.",
    highlights: ["Repertórios versáteis", "Análise de redações 1000", "Dicas práticas de aluno"],
  },
  {
    id: "pamba",
    name: "Professora Pamba",
    handle: "@ProfessoraPamba",
    url: "https://www.youtube.com/@ProfessoraPamba",
    avatarUrl: "https://yt3.googleusercontent.com/YN5Y0T-AHJbK0YpfeSetjjtJ_Ucxdm7IU5IwthrIJPbhpdCQzw5NR18XGRNXK38OhBTPYi5u4g=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Redação estruturada e gramática aplicada",
    bestFor: "Quem quer ganhar clareza sintática e evitar desvios na Competência 1",
    description:
      "Combina aulas objetivas de introdução/desenvolvimento com orientações diretas de pontuação, crase e construção de períodos bem articulados.",
    highlights: ["Modelos de introdução", "Gramática para redação", "Didática direta"],
  },
  {
    id: "noslen",
    name: "Professor Noslen",
    handle: "@ProfessorNoslen",
    url: "https://www.youtube.com/@ProfessorNoslen",
    avatarUrl: "https://yt3.googleusercontent.com/12a76Za8ElTlzhyGF2TIYQT99F9XXMe0FVdOaq6-D9-iBiVAgb73XhQVWiiOP1_fcnb-7zmf0A=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Gramática (C1) e Competências do ENEM",
    bestFor: "Quem perde pontos por vírgula, concordância, regência ou falhas de C3",
    description:
      "Referência em Língua Portuguesa no Brasil, explica as competências do INEP de forma leve e resolve as dúvidas gramaticais mais cobradas.",
    highlights: ["Domínio da norma culta", "Explicações didáticas", "Revisão das competências"],
  },
  {
    id: "debora",
    name: "Débora Aladim",
    handle: "@deboraaladim",
    url: "https://www.youtube.com/@deboraaladim",
    avatarUrl: "https://yt3.googleusercontent.com/ytc/AIdro_lFEtf74hQTl0uQmbVMrdocLyjP89VDf8t7L6UH963fYLMm=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Revisões gerais, conclusão e contexto histórico",
    bestFor: "Quem quer revisar toda a redação rápido e amarrar bem a conclusão",
    description:
      "Apresenta revisões panorâmicas fáceis de acompanhar, conectando história, atualidades e um roteiro simples para fechar o texto na Competência 5.",
    highlights: ["Revisões completas", "Alusões históricas", "Fechamento da conclusão"],
  },
  {
    id: "poxalulu",
    name: "Poxalulu",
    handle: "@Poxalulu",
    url: "https://www.youtube.com/@Poxalulu",
    avatarUrl: "https://yt3.googleusercontent.com/mr-R2rvozZLhvIqBI-pmkKWqAJ38YF7vrFnBzoJeV_oTyNxWwTVDxR-tMYQ-HFLyjZSMKlML=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Checklists e padrões das redações 1000",
    bestFor: "Quem quer comparar o próprio texto com padrões recorrentes de nota máxima",
    description:
      "Reúne checklists objetivos e comparações entre redações nota 1000 para ajudar o estudante a identificar o que funciona melhor em cada parágrafo.",
    highlights: ["Checklists de revisão", "Padrões nota 1000", "Dicas de reta final"],
  },
  {
    id: "jana",
    name: "Jana Rabelo",
    handle: "@JanaRabelo",
    url: "https://www.youtube.com/@JanaRabelo",
    avatarUrl: "https://yt3.googleusercontent.com/qawyEEfklg1zjGmqNr6sZRKNAAAz-FU6O9lfAZJdI8efN7EIHafIUCNbJGzi9DOrg0nDGYG6fQ=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Projeto de texto estratégico (Competência 3)",
    bestFor: "Quem tem boas ideias mas sente que os parágrafos ficam desconexos",
    description:
      "Aulas técnicas voltadas para planejamento antes de escrever, seleção de argumentos e progressão lógica entre tese, D1 e D2.",
    highlights: ["Projeto de texto", "Competência 3 na veia", "Planejamento em minutos"],
  },
  {
    id: "curso-enem",
    name: "Curso Enem Gratuito",
    handle: "@CursoEnemGratuito",
    url: "https://www.youtube.com/@CursoEnemGratuito",
    avatarUrl: "https://yt3.googleusercontent.com/6NsrkSmcK-tfZ9rxR-8SAgsfI8rlust9gmfaCMmevxrkMIQicFT68kkzaKhFl-0kegUBk9kE=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Competências 4 e 5 com foco nos critérios do INEP",
    bestFor: "Quem quer dominar conectivos (C4) e os 5 elementos da intervenção (C5)",
    description:
      "Aulas objetivas e estruturadas em cima da matriz oficial do INEP, ótimas para revisar operadores coesivos e proposta de intervenção completa.",
    highlights: ["Tabelas de conectivos", "5 elementos da C5", "Alinhado ao INEP"],
  },
  {
    id: "fagner",
    name: "Prof. Fagner Araújo",
    handle: "@profagneraraujo",
    url: "https://www.youtube.com/@profagneraraujo",
    avatarUrl: "https://yt3.googleusercontent.com/vlPym4lXhac8pQvCvRyrA1kIZbDV1xZ5iqksNrLzpp5JTmNo4dBt-BsbSPUnKoaV5Jg-A26IEg=s900-c-k-c0x00ffffff-no-rj",
    specialty: "Matriz do ENEM competência por competência",
    bestFor: "Quem quer estudar detalhadamente cada critério da grade oficial",
    description:
      "Série organizada por competência com exemplos práticos do que a banca exige para pontuar 200 em cada critério.",
    highlights: ["Estudo por competência", "Exemplos práticos", "Foco na C5"],
  },
];

export interface TrainingVideoLesson {
  id: string;
  videoId: string;
  title: string;
  channelId: string;
  channelName: string;
  category: TrainingVideoCategory;
  competencies: string[];
  level: "Essencial" | "Intermediário" | "Reta Final 900+";
  objective: string;
  keyTakeaways: string[];
  practicePrompt: string;
}

export const trainingVideos: TrainingVideoLesson[] = [
  {
    id: "profinho-passo-2026",
    videoId: "Lsn6T0Zzdbs",
    title: "Como fazer redação passo a passo (atualizado)",
    channelId: "profinho",
    channelName: "Profinho",
    category: "estrutura",
    competencies: ["C2", "C3", "C4", "C5"],
    level: "Essencial",
    objective: "Entender a engenharia completa dos 4 parágrafos do ENEM do rascunho à folha definitiva.",
    keyTakeaways: [
      "Como planejar os dois argumentos antes de começar a escrever.",
      "Distribuição ideal de linhas entre Introdução, D1, D2 e Conclusão.",
      "Como manter unidade temática do início ao fim.",
    ],
    practicePrompt:
      "Após assistir, abra o Laboratório e monte primeiro apenas o esqueleto (tese + ideia do D1 + ideia do D2) antes de redigir as frases completas.",
  },
  {
    id: "luma-cada-parte",
    videoId: "g3D4sWMvydc",
    title: "Como elaborar cada parte da sua redação do ENEM",
    channelId: "luma",
    channelName: "Luma e ponto",
    category: "estrutura",
    competencies: ["C2", "C3", "C5"],
    level: "Essencial",
    objective: "Visualizar o papel exato de cada período dentro dos 4 parágrafos.",
    keyTakeaways: [
      "O que não pode faltar na introdução para guiar a leitura do corretor.",
      "Diferença entre citar uma informação e argumentar de verdade no desenvolvimento.",
      "Como amarrar a conclusão aos problemas levantados na tese.",
    ],
    practicePrompt:
      "Assista e escreva uma redação completa no Laboratório conferindo o tamanho de cada parágrafo no botão 'Ver linhas'.",
  },
  {
    id: "profinho-nota-1000",
    videoId: "m-LyXHcALuA",
    title: "Passo a passo redação ENEM Nota 1000",
    channelId: "profinho",
    channelName: "Profinho",
    category: "estrutura",
    competencies: ["C1", "C2", "C3", "C4", "C5"],
    level: "Reta Final 900+",
    objective: "Refinar a redação para sair da faixa dos 800 pontos rumo aos 920–1000.",
    keyTakeaways: [
      "Como escolher estratégias argumentativas que elevam a nota na C3.",
      "Ajustes finos de vocabulario formal sem parecer artificial.",
      "Conferência final dos elementos obrigatórios.",
    ],
    practicePrompt:
      "Escolha um tema em alta no Laboratório e tente entregar um texto de 24 a 29 linhas aplicando o passo a passo da aula.",
  },
  {
    id: "debora-revisao-geral",
    videoId: "vzl2yMcI0Mo",
    title: "Revisão completa de redação para o ENEM",
    channelId: "debora",
    channelName: "Débora Aladim",
    category: "estrutura",
    competencies: ["C2", "C3", "C5"],
    level: "Reta Final 900+",
    objective: "Revisar todos os pilares da redação em uma aula direta de consolidação.",
    keyTakeaways: [
      "Checklist rápido para não tangenciar a frase temática.",
      "Como usar repertórios seguros com explicação clara.",
      "Erros mais comuns que derrubam notas boas na véspera da prova.",
    ],
    practicePrompt:
      "Antes da sua próxima redação cronometrada, faça um resumo em 4 tópicos do que precisa conferir antes de enviar.",
  },
  {
    id: "pamba-introducao",
    videoId: "WwoFUm-gYhI",
    title: "Como fazer uma introdução da redação do ENEM (modelo-base)",
    channelId: "pamba",
    channelName: "Professora Pamba",
    category: "introducao",
    competencies: ["C2", "C3"],
    level: "Essencial",
    objective: "Acabar com o bloqueio da folha em branco estruturando introduções em 3 frases claras.",
    keyTakeaways: [
      "Frase 1: Contextualização com repertório legitimado.",
      "Frase 2: Ligação crítica entre o repertório e o problema no Brasil.",
      "Frase 3: Apresentação explícita do tema + dois encaminhamentos (D1 e D2).",
    ],
    practicePrompt:
      "Escreva apenas o parágrafo de introdução (5 a 7 linhas) para o tema de hoje no Laboratório usando exatamente a estrutura de 3 períodos.",
  },
  {
    id: "profinho-introducao",
    videoId: "r3v__juSwms",
    title: "Modelo de introdução para o ENEM",
    channelId: "profinho",
    channelName: "Profinho",
    category: "introducao",
    competencies: ["C2", "C3", "C4"],
    level: "Intermediário",
    objective: "Aprender variações seguras de abertura para adaptar a qualquer recorte temático.",
    keyTakeaways: [
      "Como evitar introduções genéricas ou decoradas demais (estilo 'modelo pronto').",
      "Uso de todas as palavras-chave do tema já no primeiro parágrafo.",
      "Transições naturais entre alusão histórica e realidade brasileira.",
    ],
    practicePrompt:
      "Teste abrir uma redação sobre o tema do dia usando um repertório escolhido por você na aba Repertório.",
  },
  {
    id: "luma-desenvolvimento-a3",
    videoId: "21ChrT4kqAM",
    title: "Desenvolvimento Nota 1000 — Minicurso Aula 03",
    channelId: "luma",
    channelName: "Luma e ponto",
    category: "desenvolvimento",
    competencies: ["C2", "C3"],
    level: "Intermediário",
    objective: "Dominar a estrutura interna de D1 e D2 com argumentação profunda e sem lacunas.",
    keyTakeaways: [
      "Tópico frasal objetivo anunciando a causa do parágrafo.",
      "Como provar a tese com repertório + explicação de causa e consequência.",
      "Como evitar parágrafos puramente expositivos que ficam presos em 120 na C3.",
    ],
    practicePrompt:
      "Releia sua última redação (ou escreva o D1 agora) e confira se há pelo menos 2 períodos explicando 'por que' e 'qual a consequência' do problema.",
  },
  {
    id: "luma-desenvolvimento-modelos",
    videoId: "Vmy4IuMxPug",
    title: "Como fazer um desenvolvimento perfeito usando modelos",
    channelId: "luma",
    channelName: "Luma e ponto",
    category: "desenvolvimento",
    competencies: ["C3", "C4"],
    level: "Intermediário",
    objective: "Entender como usar uma estrutura lógica de apoio sem soar artificial ou repetitivo.",
    keyTakeaways: [
      "Diferença entre estrutura lógica saudável e 'modelo enlatado' desconectado.",
      "Como variar argumentos entre D1 (causa estatal/estrutural) e D2 (causa cultural/midiática).",
      "Fechamento crítico que reforça a tese antes da conclusão.",
    ],
    practicePrompt:
      "Escreva D1 e D2 (7 a 10 linhas cada) garantindo causas distintas em cada parágrafo para evitar repetição de ideia.",
  },
  {
    id: "profinho-desenvolvimento",
    videoId: "3o4LDJ70b1Y",
    title: "Modelo de desenvolvimento para redação ENEM",
    channelId: "profinho",
    channelName: "Profinho",
    category: "desenvolvimento",
    competencies: ["C2", "C3"],
    level: "Essencial",
    objective: "Montar parágrafos argumentativos equilibrados com tópico frasal, fundamentação e análise.",
    keyTakeaways: [
      "Sequência prática para não ficar perdido no meio do parágrafo.",
      "Verbos e conectivos que dão força argumentativa e senso crítico.",
      "Como retomar o recorte temático dentro do D1 e D2.",
    ],
    practicePrompt:
      "Pratique transformar um parágrafo curto de 4 linhas em um desenvolvimento completo de 8 linhas adicionando comprovação + consequência social.",
  },
  {
    id: "noslen-c3",
    videoId: "_MbA7VJyPMU",
    title: "Competência 3 da Redação ENEM (Argumentação e Projeto de Texto)",
    channelId: "noslen",
    channelName: "Professor Noslen",
    category: "desenvolvimento",
    competencies: ["C3"],
    level: "Essencial",
    objective: "Entender exatamente o que os corretores avaliam na Competência 3 do INEP.",
    keyTakeaways: [
      "O que significa selecionar, relacionar, organizar e interpretar fatos.",
      "Por que contradições entre introdução e conclusão derrubam a nota.",
      "Como deixar evidente o posicionamento crítico do autor.",
    ],
    practicePrompt:
      "Antes de enviar sua redação no Laboratório, sublinhe mentalmente sua tese e veja se D1, D2 e Conclusão respondem diretamente a ela.",
  },
  {
    id: "jana-projeto-texto",
    videoId: "smB1WwYaRjs",
    title: "Competência III — Projeto de texto estratégico",
    channelId: "jana",
    channelName: "Jana Rabelo",
    category: "desenvolvimento",
    competencies: ["C3"],
    level: "Reta Final 900+",
    objective: "Alcançar 200 pontos na C3 com projeto de texto consistente e zero lacunas argumentativas.",
    keyTakeaways: [
      "Como mapear causa → argumento → repertório → intervenção em 3 minutos.",
      "Técnica de espelhamento: resolver na conclusão exatamente os dois gargalos de D1 e D2.",
      "O que diferencia texto nível 160 do nível 200 na matriz oficial.",
    ],
    practicePrompt:
      "Use a aba Laboratório para fazer um plano rápido no rascunho ligando: Problema 1 (D1) -> Solução 1 (C5) e Problema 2 (D2) -> Solução 2.",
  },
  {
    id: "felpi-repertorios-coringa",
    videoId: "CbOZTpLFz2I",
    title: "Repertórios / alusões coringa para qualquer tema no ENEM",
    channelId: "lucas",
    channelName: "Lucas Felpi",
    category: "repertorio",
    competencies: ["C2"],
    level: "Intermediário",
    objective: "Construir um repertório versátil de filmes, livros e pensadores para aplicar com autenticidade.",
    keyTakeaways: [
      "Por que repertório bom precisa ser legitimado, pertinente e produtivo.",
      "Como adaptar referências de cultura pop, filosofia e história sem forçar.",
      "Cuidado para nunca citar autor/obra de forma solta no início do parágrafo.",
    ],
    practicePrompt:
      "Escolha um repertório na aula, teste-o no Analisador de Repertório da aba 'Repertório' e escreva um parágrafo aplicando-o ao tema do dia.",
  },
  {
    id: "felpi-44-redacoes",
    videoId: "CEdKlyQnY18",
    title: "O que 44 redações Nota 1000 no ENEM têm em comum",
    channelId: "lucas",
    channelName: "Lucas Felpi",
    category: "repertorio",
    competencies: ["C2", "C3", "C4", "C5"],
    level: "Reta Final 900+",
    objective: "Descobrir padrões estatísticos reais observados em dezenas de redações nota máxima.",
    keyTakeaways: [
      "Quantidade média de parágrafos, linhas e repertórios usados nos textos nota 1000.",
      "Tipos de citação mais recorrentes em introdução, D1 e D2.",
      "Como a originalidade na conexão garante destaque frente a modelos batidos.",
    ],
    practicePrompt:
      "Depois do vídeo, leia 2 textos da aba 'Redações Modelo 900+' aqui no Treinamento comparando como os repertórios são articulados.",
  },
  {
    id: "poxalulu-24-redacoes",
    videoId: "epw-SEMSMtA",
    title: "Tudo o que redações Nota 1000 do ENEM têm em comum",
    channelId: "poxalulu",
    channelName: "Poxalulu",
    category: "repertorio",
    competencies: ["C2", "C3", "C4", "C5"],
    level: "Intermediário",
    objective: "Consolidar padrões de organização, conectivos e repertório das provas oficiais nota 1000.",
    keyTakeaways: [
      "Conectivos mais seguros para abertura de D1, D2 e Conclusão.",
      "Como equilibrar repertório da introdução com os desenvolvimentos.",
      "Revisão prática de erros evitáveis antes de passar a limpo.",
    ],
    practicePrompt:
      "Faça um checklist de 5 pontos do vídeo e aplique na sua próxima redação corrigida pelo Laboratório.",
  },
  {
    id: "noslen-c1",
    videoId: "AMbFB_cFYek",
    title: "Competência 1 da Redação ENEM (Norma Culta)",
    channelId: "noslen",
    channelName: "Professor Noslen",
    category: "gramatica_coesao",
    competencies: ["C1"],
    level: "Essencial",
    objective: "Blindar sua nota na Competência 1 dominando os critérios gramaticais da banca.",
    keyTakeaways: [
      "Diferença entre desvios gramaticais e falhas de estrutura sintática.",
      "Principais armadilhas de vírgula entre sujeito e verbo, crase e paralelismo.",
      "Por que frases excessivamente longas aumentam a chance de erro na C1.",
    ],
    practicePrompt:
      "Escreva um texto no Laboratório limitando cada frase a cerca de 2–3 linhas e revise cada vírgula antes de enviar.",
  },
  {
    id: "curso-enem-c4-coesao",
    videoId: "rwLC1mcOAcc",
    title: "Redação Nota Mil: Elementos de Coesão (Conectivos)",
    channelId: "curso-enem",
    channelName: "Curso Enem Gratuito",
    category: "gramatica_coesao",
    competencies: ["C4"],
    level: "Essencial",
    objective: "Garantir 200 pontos na Competência 4 usando conectivos variados dentro e entre parágrafos.",
    keyTakeaways: [
      "Obrigatoriedade de operadores coesivos interparágrafos em pelo menos dois parágrafos.",
      "Como evitar repetição excessiva de palavras e conjunções (substituição por sinônimos/pronomes).",
      "Conectivos ideais para oposição, causa, consequência e conclusão.",
    ],
    practicePrompt:
      "Revise seu último texto no Laboratório observando o alerta de 'Eco lexical' e substitua conectivos repetidos.",
  },
  {
    id: "curso-enem-c5",
    videoId: "-VPsVrUxe9o",
    title: "Competência 5: Como tirar 200 pontos na Proposta de Intervenção",
    channelId: "curso-enem",
    channelName: "Curso Enem Gratuito",
    category: "conclusao",
    competencies: ["C5"],
    level: "Essencial",
    objective: "Decorar e aplicar sem erro os 5 elementos avaliados na conclusão do ENEM.",
    keyTakeaways: [
      "Os 5 elementos: Agente + Ação + Meio/Modo + Finalidade/Efeito + Detalhamento.",
      "Quais agentes são considerados nulos pela banca (evite 'nós', 'todos', 'sociedade' isolados).",
      "Como fazer o detalhamento entre travessões ou vírgulas sem margem para dúvida.",
    ],
    practicePrompt:
      "Escreva uma conclusão completa no Laboratório e envie para ver se o detector de C5 marca os 5/5 elementos como encontrados.",
  },
  {
    id: "debora-conclusao",
    videoId: "tiXKhzhI3K0",
    title: "Como finalizar sua redação do ENEM (Conclusão)",
    channelId: "debora",
    channelName: "Débora Aladim",
    category: "conclusao",
    competencies: ["C5"],
    level: "Intermediário",
    objective: "Construir conclusões claras que retomam a tese da introdução com intervenção viável.",
    keyTakeaways: [
      "Como conectar o último parágrafo à contextualização inicial (efeito cíclico).",
      "Evitando propostas genéricas como apenas 'conscientizar a população'.",
      "Respeito obrigatório aos Direitos Humanos na intervenção.",
    ],
    practicePrompt:
      "Escreva apenas a conclusão do tema atual do Laboratório fechando com uma frase que retoma seu repertório inicial.",
  },
  {
    id: "fagner-c5",
    videoId: "gHGFx4YHNVQ",
    title: "Como fazer a Proposta de Intervenção na Redação (#6 Competência 5)",
    channelId: "fagner",
    channelName: "Prof. Fagner Araújo",
    category: "conclusao",
    competencies: ["C5"],
    level: "Intermediário",
    objective: "Aprofundar cada critério de pontuação (0 a 200) na avaliação da Competência 5.",
    keyTakeaways: [
      "O que diferencia nota 120, 160 e 200 na proposta de intervenção.",
      "Como explicitar claramente o meio/modo ('por meio de...') e a finalidade ('a fim de...').",
      "Exemplos práticos de detalhamento aceito pelo INEP.",
    ],
    practicePrompt:
      "Pratique adicionar um detalhamento do agente ou do meio em sua proposta de intervenção para garantir os últimos 40 pontos da C5.",
  },
];
