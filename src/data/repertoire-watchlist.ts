import cinemaImage from "@/assets/repertorio-cinema.jpg";
import estacaoCarandiruImage from "@/assets/repertorio-estacao-carandiru.jpg";
import geografiaImage from "@/assets/repertorio-geografia.jpg";
import massacreCarandiruImage from "@/assets/repertorio-massacre-carandiru.jpg";

export type WatchlistFormat = "Filme" | "Série" | "Documentário" | "Animação" | "Livro";

export type BookSubcategory =
  | "Literatura Brasileira"
  | "Distopias & Clássicos"
  | "Sociologia & Brasil"
  | "Filosofia & Política"
  | "Tecnologia, Saúde & Ciência";

export interface RepertoireWatchItem {
  id: string;
  title: string;
  format: WatchlistFormat;
  bookCategory?: BookSubcategory | undefined;
  year: string;
  creator: string;
  durationOrEpisodes: string;
  genre: string;
  country: string;
  axes: string[];
  dayMatches: number[];
  whyWatch: string;
  keyMomentToCite: string;
  howToApply: string;
  bestThemes: string[];
  analyzerQuery: string;
  image: string;
  fallbackImage: string;
}

export const WATCHLIST_FORMAT_FILTERS = [
  "Todos",
  "Livros",
  "Filmes",
  "Séries",
  "Documentários",
  "Animações",
] as const;

export const BOOK_SUBCATEGORY_FILTERS = [
  "Todos",
  "Literatura Brasileira",
  "Distopias & Clássicos",
  "Sociologia & Brasil",
  "Filosofia & Política",
  "Tecnologia, Saúde & Ciência",
] as const;

export const WATCHLIST_AXIS_FILTERS = [
  "Todos",
  "Tecnologia & IA",
  "Saúde Mental",
  "Cidadania & Direitos",
  "Educação & Cultura",
  "Meio Ambiente",
  "Política & Economia",
  "Sistema Penal",
] as const;

export const REPERTOIRE_WATCHLIST: RepertoireWatchItem[] = [
  {
    id: "black-mirror",
    title: "Black Mirror",
    format: "Série",
    year: "2011–",
    creator: "Charlie Brooker",
    durationOrEpisodes: "Antologia · Episódios independentes",
    genre: "Ficção Científica · Distopia Digital",
    country: "Reino Unido",
    axes: ["Tecnologia & IA", "Saúde Mental", "Política & Economia"],
    dayMatches: [1, 2, 8, 11],
    whyWatch:
      "Cada episódio conta uma história fechada sobre o impacto extremo de algoritmos, redes sociais, telas e inteligência artificial nas relações e emoções humanas.",
    keyMomentToCite:
      "Episódio 'Queda Livre' (nota social em tempo real definindo emprego e moradia) ou 'Quinze Milhões de Méritos' (vida aprisionada em telas e busca por fama).",
    howToApply:
      "Cite um episódio específico para fugir da citação genérica e conecte à falta de regulação algorítmica ou ao esgotamento emocional causado por validação digital.",
    bestThemes: [
      "Regulação da Inteligência Artificial",
      "Influenciadores e consumo juvenil",
      "Ansiedade e redes sociais",
      "Apostas esportivas online",
    ],
    analyzerQuery: "Black Mirror",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "parasita",
    title: "Parasita (Gisaengchung)",
    format: "Filme",
    year: "2019",
    creator: "Bong Joon-ho",
    durationOrEpisodes: "2h 12min",
    genre: "Drama Social · Suspense",
    country: "Coreia do Sul",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [5, 12, 14],
    whyWatch:
      "Vencedor de 4 Oscars, ilustra com precisão visual o abismo entre uma família rica no alto da cidade e outra trabalhadora vivendo em um porão vulnerável.",
    keyMomentToCite:
      "A chuva torrencial que para os ricos é apenas 'um clima agradável', mas alaga por completo a casa da família pobre no subsolo.",
    howToApply:
      "Brilha como contraste inicial em temas de direito à moradia, segregação socioespacial, mobilidade urbana e injustiça climática frente a chuvas extremas.",
    bestThemes: [
      "Moradia digna e população em situação de rua",
      "Adaptação das cidades a eventos climáticos",
      "Mobilidade urbana e segregação",
    ],
    analyzerQuery: "Filme Parasita",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "ruptura-severance",
    title: "Ruptura (Severance)",
    format: "Série",
    year: "2022–",
    creator: "Dan Erickson",
    durationOrEpisodes: "Temporadas · ~50min/ep",
    genre: "Suspense Corporativo · Ficção",
    country: "EUA",
    axes: ["Saúde Mental", "Tecnologia & IA", "Política & Economia"],
    dayMatches: [1, 2, 3],
    whyWatch:
      "Funcionários passam por cirurgia cerebral para separar totalmente memórias pessoais e profissionais, expondo a desumanização corporativa e o esgotamento mental.",
    keyMomentToCite:
      "O procedimento de 'ruptura' transforma o trabalhador em peça produtiva sem identidade, impedido de reconhecer a própria exaustão.",
    howToApply:
      "Excelente para dialogar com Byung-Chul Han ou Karl Marx em redações sobre burnout, saúde mental de jovens adultos e substituição ou controle humano por metas rígidas.",
    bestThemes: [
      "Ansiedade e esgotamento na juventude",
      "Relações de trabalho e tecnologia",
      "Inclusão e saúde mental",
    ],
    analyzerQuery: "Ruptura Severance",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "show-de-truman",
    title: "O Show de Truman",
    format: "Filme",
    year: "1998",
    creator: "Peter Weir",
    durationOrEpisodes: "1h 43min",
    genre: "Drama · Sátira Midiática",
    country: "EUA",
    axes: ["Tecnologia & IA", "Educação & Cultura", "Saúde Mental"],
    dayMatches: [2, 8, 11],
    whyWatch:
      "Truman vive desde bebê em um estúdio gigante sem saber que toda sua vida, seus amigos e até conversas cotidianas são anúncios patrocinados.",
    keyMomentToCite:
      "Os personagens próximos interrompem conversas espontâneas para olhar para a câmera e fazer propaganda disfarçada de amizade.",
    howToApply:
      "Analogia certeira para publicidade velada de influenciadores digitais, perda de privacidade na internet, manipulação algorítmica e consumismo juvenil.",
    bestThemes: [
      "Papel dos influenciadores digitais no consumo",
      "Regulação de dados e privacidade",
      "Apostas esportivas e publicidade digital",
    ],
    analyzerQuery: "O Show de Truman",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "years-and-years",
    title: "Years and Years",
    format: "Série",
    year: "2019",
    creator: "Russell T. Davies",
    durationOrEpisodes: "Minissérie · 6 episódios",
    genre: "Drama Político · Ficção Próxima",
    country: "Reino Unido",
    axes: ["Política & Economia", "Tecnologia & IA", "Meio Ambiente"],
    dayMatches: [2, 4, 10, 14],
    whyWatch:
      "Curta e intensa, acompanha uma família comum ao longo de 15 anos enfrentando populismo, crise bancária, colapso climático, fake news e fusão digital.",
    keyMomentToCite:
      "A ascensão da líder populista Vivienne Rook mostra como discursos simplistas e polarização midiática corroem políticas públicas e direitos.",
    howToApply:
      "Ideal para introduções sobre desinformação política, irresponsabilidade estatal frente à emergência climática ou avanços tecnológicos sem ética.",
    bestThemes: [
      "Combate à corrupção e impunidade política",
      "Adaptação climática e baixo carbono",
      "Regulação da Inteligência Artificial",
    ],
    analyzerQuery: "Years and Years",
    image:
      "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "que-horas-ela-volta",
    title: "Que Horas Ela Volta?",
    format: "Filme",
    year: "2015",
    creator: "Anna Muylaert",
    durationOrEpisodes: "1h 52min",
    genre: "Drama Brasileiro",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Política & Economia"],
    dayMatches: [5, 7, 12],
    whyWatch:
      "Obra-prima do cinema nacional que expõe a naturalização do trabalho doméstico mal remunerado e as barreiras invisíveis de classe no Brasil.",
    keyMomentToCite:
      "Jéssica, filha da empregada Val, rompe a regra implícita de 'não entrar na piscina' nem circular livremente, e decide prestar vestibular para arquitetura.",
    howToApply:
      "Repertório nacional poderoso para desigualdade educacional, invisibilidade do trabalho de cuidado realizado pela mulher, elitização urbana e mobilidade social.",
    bestThemes: [
      "Invisibilidade do trabalho de cuidado da mulher",
      "Educação crítica e acesso ao ensino",
      "Direito à moradia e segregação social",
    ],
    analyzerQuery: "Que Horas Ela Volta",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "divertida-mente",
    title: "Divertida Mente 1 & 2",
    format: "Animação",
    year: "2015 / 2024",
    creator: "Pete Docter / Kelsey Mann (Pixar)",
    durationOrEpisodes: "1h 35min / 1h 36min",
    genre: "Animação · Psicologia Emocional",
    country: "EUA",
    axes: ["Saúde Mental", "Educação & Cultura"],
    dayMatches: [1, 7, 8],
    whyWatch:
      "Explica de forma visual e precisa por que reprimir a Tristeza gera colapso emocional (1º filme) e como a Ansiedade domina a adolescência sob pressão por aceitação (2º filme).",
    keyMomentToCite:
      "Na continuação, a emoção Ansiedade assume o controle do painel mental de Riley diante da cobrança por desempenho e medo de rejeição.",
    howToApply:
      "Excelente abertura para temas de saúde mental juvenil, positividade tóxica, bullying digital e necessidade de acolhimento psicossocial nas escolas e no SUS.",
    bestThemes: [
      "Ansiedade e depressão na juventude brasileira",
      "Estigma das doenças mentais",
      "Pressão das redes sociais em adolescentes",
    ],
    analyzerQuery: "Divertida Mente",
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "olhos-que-condenam",
    title: "Olhos que Condenam",
    format: "Série",
    year: "2019",
    creator: "Ava DuVernay",
    durationOrEpisodes: "Minissérie · 4 episódios",
    genre: "Drama Biográfico · Justiça Criminal",
    country: "EUA",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [6, 5, 10],
    whyWatch:
      "Baseada no caso real dos 'Cinco do Central Park', mostra cinco adolescentes negros e latinos condenados injustamente por coação policial e julgamento midiático.",
    keyMomentToCite:
      "Os interrogatórios sem advogados nem responsáveis levam jovens inocentes a confissões forçadas, destruindo sua juventude na prisão.",
    howToApply:
      "Repertório contundente para discutir seletividade penal, racismo estrutural, papel punitivista da mídia, falhas do sistema carcerário e ressocialização.",
    bestThemes: [
      "Sistema carcerário e ressocialização",
      "Valorização da herança africana e combate ao racismo",
      "Cidadania e direitos humanos",
    ],
    analyzerQuery: "Olhos que Condenam",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=900&q=80",
    fallbackImage: estacaoCarandiruImage,
  },
  {
    id: "dilema-das-redes",
    title: "O Dilema das Redes",
    format: "Documentário",
    year: "2020",
    creator: "Jeff Orlowski",
    durationOrEpisodes: "1h 34min",
    genre: "Documentário · Tecnologia",
    country: "EUA",
    axes: ["Tecnologia & IA", "Saúde Mental", "Política & Economia"],
    dayMatches: [1, 2, 8, 11],
    whyWatch:
      "Reúne ex-designers e engenheiros de grandes redes sociais explicando por dentro como algoritmos foram desenhados para capturar atenção e monetizar comportamentos.",
    keyMomentToCite:
      "Os ex-executivos comparam os mecanismos de notificação e rolagem infinita a caça-níqueis digitais desenhados para explorar dopamina e inseguranças.",
    howToApply:
      "Repertório direto ao ponto para regulação de IA e big techs, vício em apostas online, consumismo induzido e depressão em jovens.",
    bestThemes: [
      "Regulação da Inteligência Artificial no Brasil",
      "Impactos das apostas esportivas online",
      "Influenciadores e consumo digital",
    ],
    analyzerQuery: "Dilema das Redes",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "a-13a-emenda",
    title: "A 13ª Emenda (13th)",
    format: "Documentário",
    year: "2016",
    creator: "Ava DuVernay",
    durationOrEpisodes: "1h 40min",
    genre: "Documentário Histórico · Justiça",
    country: "EUA",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [6, 5],
    whyWatch:
      "Analisa com historiadores e juristas como o sistema prisional passou a funcionar como mecanismo de criminalização da pobreza e manutenção de desigualdades.",
    keyMomentToCite:
      "Demonstra como políticas de 'guerra às drogas' e encarceramento em massa substituíram a reabilitação pelo punitivismo lucrativo.",
    howToApply:
      "Excelente base documental para criticar o superencarceramento, a falta de políticas de ressocialização e a seletividade do sistema penal no Brasil.",
    bestThemes: [
      "Sistema carcerário brasileiro e ressocialização",
      "Desigualdade social e cidadania",
      "Herança africana e racismo estrutural",
    ],
    analyzerQuery: "A 13ª Emenda",
    image: massacreCarandiruImage,
    fallbackImage: estacaoCarandiruImage,
  },
  {
    id: "wall-e",
    title: "WALL-E",
    format: "Animação",
    year: "2008",
    creator: "Andrew Stanton (Pixar)",
    durationOrEpisodes: "1h 38min",
    genre: "Animação · Ficção Ambiental",
    country: "EUA",
    axes: ["Meio Ambiente", "Tecnologia & IA", "Saúde Mental"],
    dayMatches: [4, 8, 9, 14],
    whyWatch:
      "Em menos de 40 minutos iniciais quase sem diálogos, retrata uma Terra soterrada em lixo enquanto humanos vivem sedentários diante de telas e alimentos artificiais.",
    keyMomentToCite:
      "Na nave Axiom, os humanos sequer caminham ou conversam olho no olho: consomem líquidos industrializados e obedecem a anúncios em telas flutuantes.",
    howToApply:
      "Serve tanto para economia de baixo carbono e resíduos sólidos quanto para sedentarismo, obesidade por ultraprocessados e alienação tecnológica.",
    bestThemes: [
      "Economia de baixo carbono e consumo",
      "Obesidade e segurança alimentar",
      "Eventos climáticos extremos",
    ],
    analyzerQuery: "WALL-E",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "intocaveis",
    title: "Intocáveis",
    format: "Filme",
    year: "2011",
    creator: "Éric Toledano e Olivier Nakache",
    durationOrEpisodes: "1h 52min",
    genre: "Drama · Comédia Baseada em Fatos Reais",
    country: "França",
    axes: ["Cidadania & Direitos", "Saúde Mental"],
    dayMatches: [3, 13],
    whyWatch:
      "Inspirado em história real, rompe o olhar de piedade sobre pessoas com deficiência ao focar na autonomia, no humor e na troca humana entre Philippe e Driss.",
    keyMomentToCite:
      "Philippe contrata Driss justamente porque ele o trata como um cidadão pleno com direitos e desejos, e não com infantilização capacitista.",
    howToApply:
      "Ótimo para combater o capacitismo, reforçar a Lei Brasileira de Inclusão (LBI) e defender adaptações reais no mercado de trabalho para PCDs e idosos.",
    bestThemes: [
      "Inclusão de pessoas com deficiência no mercado de trabalho",
      "Envelhecimento populacional e cuidado digno",
      "Combate ao preconceito atitudinal",
    ],
    analyzerQuery: "Intocáveis",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "coda",
    title: "CODA — No Ritmo do Coração",
    format: "Filme",
    year: "2021",
    creator: "Sian Heder",
    durationOrEpisodes: "1h 51min",
    genre: "Drama Familiar · Inclusão",
    country: "EUA",
    axes: ["Cidadania & Direitos", "Educação & Cultura"],
    dayMatches: [3, 7],
    whyWatch:
      "Vencedor do Oscar de Melhor Filme, acompanha Ruby, única ouvinte em uma família surda, expondo como serviços públicos e mercados ignoram a acessibilidade comunicacional.",
    keyMomentToCite:
      "Os pais dependem da filha até em consultas médicas e reuniões de trabalho porque instituições não dispõem de intérpretes em língua de sinais.",
    howToApply:
      "Excelente repertório para temas de inclusão de PCDs no trabalho, acessibilidade em Libras e democratização de serviços públicos e culturais.",
    bestThemes: [
      "Inclusão de PCDs no mercado de trabalho",
      "Desafios para inclusão de pessoas surdas",
      "Educação inclusiva e cidadania",
    ],
    analyzerQuery: "CODA",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "bacurau",
    title: "Bacurau",
    format: "Filme",
    year: "2019",
    creator: "Kleber Mendonça Filho e Juliano Dornelles",
    durationOrEpisodes: "2h 11min",
    genre: "Drama · Ficção Brasileira",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [4, 5, 10, 14],
    whyWatch:
      "Cinema brasileiro premiado em Cannes que transforma o desaparecimento de um vilarejo sertanejo dos mapas digitais em metáfora sobre abandono estatal e resistência comunitária.",
    keyMomentToCite:
      "O povoado é apagado dos mapas digitais e sofre bloqueio no abastecimento de água enquanto um político local joga livros didáticos na rua em vez de investir na escola.",
    howToApply:
      "Forte para valorização de comunidades e povos tradicionais, invisibilidade de periferias e regiões rurais, acesso à educação e defesa da soberania cidadã.",
    bestThemes: [
      "Valorização de comunidades e povos tradicionais",
      "Invisibilidade e cidadania no Brasil",
      "Corrupção e negligência estatal",
    ],
    analyzerQuery: "Bacurau",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
    fallbackImage: geografiaImage,
  },
  {
    id: "central-do-brasil",
    title: "Central do Brasil",
    format: "Filme",
    year: "1998",
    creator: "Walter Salles",
    durationOrEpisodes: "1h 53min",
    genre: "Drama Brasileiro",
    country: "Brasil",
    axes: ["Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [5, 7],
    whyWatch:
      "Clássico brasileiro indicado ao Oscar que revela o Brasil invisibilizado pelo analfabetismo funcional, pela falta de documentos e pelo abandono do interior.",
    keyMomentToCite:
      "Dora ganha a vida escrevendo cartas na estação ferroviária para cidadãos analfabetos que não conseguem se comunicar nem exercer direitos básicos por escrito.",
    howToApply:
      "Repertório nacional certeiro para letramento e leitura na juventude, combate ao sub-registro civil, invisibilidade social e desigualdade regional.",
    bestThemes: [
      "Importância da leitura na juventude",
      "Invisibilidade e registro civil",
      "Acesso à educação e cidadania",
    ],
    analyzerQuery: "Central do Brasil",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "ilha-das-flores",
    title: "Ilha das Flores",
    format: "Documentário",
    year: "1989",
    creator: "Jorge Furtado",
    durationOrEpisodes: "Curta-metragem · 13 min",
    genre: "Documentário Ensaístico Brasileiro",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Meio Ambiente", "Política & Economia"],
    dayMatches: [4, 5, 9],
    whyWatch:
      "Com apenas 13 minutos (fácil de assistir hoje mesmo!), cria uma crítica ácida inesquecível sobre dinheiro, consumo, desperdício alimentar e extrema pobreza.",
    keyMomentToCite:
      "No lixão, pessoas sem dinheiro ou acesso a direitos básicos ficam abaixo até dos porcos na prioridade pelo alimento descartado.",
    howToApply:
      "Ideal para discutir insegurança alimentar e fome, desigualdade econômica, gestão de resíduos sólidos e exclusão da população em situação de rua.",
    bestThemes: [
      "Combate à fome e segurança alimentar",
      "Moradia digna e população em situação de rua",
      "Economia sustentável e descarte de resíduos",
    ],
    analyzerQuery: "Ilha das Flores",
    image: geografiaImage,
    fallbackImage: cinemaImage,
  },
  {
    id: "muito-alem-do-peso",
    title: "Muito Além do Peso",
    format: "Documentário",
    year: "2012",
    creator: "Estela Renner",
    durationOrEpisodes: "1h 24min",
    genre: "Documentário Brasileiro · Saúde Pública",
    country: "Brasil",
    axes: ["Saúde Mental", "Política & Economia", "Cidadania & Direitos"],
    dayMatches: [9, 8],
    whyWatch:
      "Investiga no Brasil como a publicidade infantil agressiva e a presença de ultraprocessados baratos nas escolas alimentam a epidemia de obesidade e desnutrição.",
    keyMomentToCite:
      "Crianças reconhecem imediatamente personagens de salgadinhos e refrigerantes, mas não conseguem identificar frutas ou legumes básicos.",
    howToApply:
      "Repertório cirúrgico para obesidade e segurança alimentar, rotulagem nutricional, regulação de publicidade infantil e proteção prevista no ECA.",
    bestThemes: [
      "Combate à obesidade e segurança alimentar",
      "Influência do marketing no consumo jovem",
      "Saúde preventiva no SUS",
    ],
    analyzerQuery: "Muito Além do Peso",
    image:
      "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=900&q=80",
    fallbackImage: geografiaImage,
  },
  {
    id: "meu-pai",
    title: "Meu Pai (The Father)",
    format: "Filme",
    year: "2020",
    creator: "Florian Zeller",
    durationOrEpisodes: "1h 37min",
    genre: "Drama Psicológico",
    country: "Reino Unido / França",
    axes: ["Saúde Mental", "Cidadania & Direitos"],
    dayMatches: [13, 1],
    whyWatch:
      "Coloca o espectador dentro da percepção fragmentada de um idoso com demência, mostrando o desgaste silencioso tanto do paciente quanto da filha cuidadora.",
    keyMomentToCite:
      "A filha Anne precisa equilibrar o emprego e a própria vida afetiva enquanto ampara sozinha o pai idoso diante da ausência de rede pública de cuidado.",
    howToApply:
      "Excelente para redações sobre envelhecimento populacional, políticas públicas de saúde geriátrica, Estatuto da Pessoa Idosa e trabalho de cuidado feminino.",
    bestThemes: [
      "Envelhecimento populacional e saúde pública",
      "Invisibilidade do trabalho de cuidado da mulher",
      "Saúde mental e rede de apoio familiar",
    ],
    analyzerQuery: "Meu Pai",
    image:
      "https://images.unsplash.com/photo-1581579438747-1dc8d17bbce4?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "13-reasons-why",
    title: "13 Reasons Why",
    format: "Série",
    year: "2017–2020",
    creator: "Brian Yorkey",
    durationOrEpisodes: "Drama Escolar · 4 temporadas",
    genre: "Drama Juvenil",
    country: "EUA",
    axes: ["Saúde Mental", "Educação & Cultura"],
    dayMatches: [1, 7, 8],
    whyWatch:
      "Ilustra como o cyberbullying, boatos digitais e a omissão de gestores escolares transformam a escola em espaço de sofrimento psicológico juvenil.",
    keyMomentToCite:
      "Quando a protagonista busca ajuda institucional na escola, encontra despreparo burocrático e ausência de suporte psicológico adequado.",
    howToApply:
      "Use para criticar a falta de psicólogos escolares (Lei 13.935/2019) e o impacto da violência virtual na saúde mental adolescente.",
    bestThemes: [
      "Ansiedade e depressão na juventude",
      "Violência virtual e cyberbullying",
      "Acolhimento psicológico nas escolas",
    ],
    analyzerQuery: "13 Reasons Why",
    image:
      "https://images.unsplash.com/photo-1541199249251-f713e6145474?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "anne-with-an-e",
    title: "Anne with an E",
    format: "Série",
    year: "2017–2019",
    creator: "Moira Walley-Beckett",
    durationOrEpisodes: "3 temporadas · 27 episódios",
    genre: "Drama Histórico · Formação",
    country: "Canadá",
    axes: ["Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [7, 3],
    whyWatch:
      "Mostra a leitura e a liberdade intelectual como ferramentas de superação de traumas, preconceitos contra meninas, racismo e padrões sociais rígidos.",
    keyMomentToCite:
      "A personagem Anne conquista voz própria e inspira sua turma por meio do acesso aos livros e da escuta ativa de uma professora incentivadora.",
    howToApply:
      "Perfeita para introduções positivas por contraste em temas sobre democratização da leitura, papel da escola crítica e inclusão de minorias.",
    bestThemes: [
      "Importância da leitura na juventude",
      "Educação emancipadora e inclusão",
      "Igualdade de gênero no ensino",
    ],
    analyzerQuery: "Anne with an E",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "serie-3-porcento",
    title: "3% (Série Brasileira)",
    format: "Série",
    year: "2016–2020",
    creator: "Pedro Aguilera",
    durationOrEpisodes: "4 temporadas · 33 episódios",
    genre: "Ficção Científica Distópica",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Educação & Cultura"],
    dayMatches: [5, 7, 12],
    whyWatch:
      "Primeira série brasileira original de alcance global na web, questiona o discurso da 'meritocracia neutra' quando jovens partem de realidades profundamente desiguais.",
    keyMomentToCite:
      "O 'Processo' submete jovens empobrecidos a provas extremas pela chance de deixar a escassez rumo ao 'Maralto', legitimando a exclusão dos 97%.",
    howToApply:
      "Repertório nacional criativo para criticar concentração de renda, acesso desigual à universidade e segregação entre periferias e áreas privilegiadas.",
    bestThemes: [
      "Desigualdade social e acesso ao ensino",
      "Mobilidade urbana e direito à cidade",
      "Moradia digna e exclusão",
    ],
    analyzerQuery: "Série 3%",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "escritores-da-liberdade",
    title: "Escritores da Liberdade",
    format: "Filme",
    year: "2007",
    creator: "Richard LaGravenese",
    durationOrEpisodes: "2h 03min",
    genre: "Drama Educacional · Baseado em Fatos Reais",
    country: "EUA",
    axes: ["Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [7, 1, 6],
    whyWatch:
      "Uma professora transforma estudantes estigmatizados pela violência urbana por meio da leitura do Diário de Anne Frank e da escrita autobiográfica em diários.",
    keyMomentToCite:
      "Jovens desacreditados pelo próprio sistema escolar descobrem voz e senso crítico quando recebem livros conectados à sua vivência.",
    howToApply:
      "Ótima para defender investimentos em bibliotecas escolares, formação docente e leitura como antídoto à evasão escolar e à marginalização.",
    bestThemes: [
      "Importância da leitura na juventude",
      "Educação pública e cidadania",
      "Prevenção à violência e inclusão",
    ],
    analyzerQuery: "Escritores da Liberdade",
    image:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
  {
    id: "carcereiros",
    title: "Carcereiros",
    format: "Série",
    year: "2017–2021",
    creator: "Baseada na obra de Drauzio Varella",
    durationOrEpisodes: "3 temporadas · Drama Nacional",
    genre: "Drama Policial · Sistema Prisional",
    country: "Brasil",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Saúde Mental"],
    dayMatches: [6],
    whyWatch:
      "Retrata o colapso do sistema penitenciário brasileiro sob o olhar dos agentes e detentos: superlotação, falta de assistência básica e adoecimento psicológico.",
    keyMomentToCite:
      "Mostra celas improvisadas sem estrutura sanitária nem oficinas de trabalho/educação, tornando a ressocialização praticamente inviável.",
    howToApply:
      "Combina diretamente com a Lei de Execução Penal (LEP) para mostrar o abismo entre o texto legal e a realidade dos presídios brasileiros.",
    bestThemes: [
      "Sistema carcerário brasileiro e ressocialização",
      "Segurança pública e direitos humanos",
      "Saúde mental de trabalhadores públicos",
    ],
    analyzerQuery: "Carcereiros",
    image: estacaoCarandiruImage,
    fallbackImage: cinemaImage,
  },
  {
    id: "coringa",
    title: "Coringa (Joker)",
    format: "Filme",
    year: "2019",
    creator: "Todd Phillips",
    durationOrEpisodes: "2h 02min",
    genre: "Drama Psicológico · Social",
    country: "EUA",
    axes: ["Saúde Mental", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [1, 5, 6],
    whyWatch:
      "Embora ficcional e sombrio, retrata de forma potente o impacto do corte de financiamento em saúde mental pública e da indiferença urbana sobre indivíduos vulneráveis.",
    keyMomentToCite:
      "O encerramento do programa estatal que fornecia psicoterapia e medicação gratuita a Arthur Fleck marca a ruptura definitiva de seu amparo social.",
    howToApply:
      "Use como analogia para cobrar fortalecimento da Rede de Atenção Psicossocial (RAPS/CAPS) e políticas públicas contra o estigma a transtornos mentais.",
    bestThemes: [
      "Ansiedade, depressão e saúde mental no SUS",
      "Estigma das doenças mentais",
      "Negligência estatal e exclusão urbana",
    ],
    analyzerQuery: "Coringa",
    image:
      "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80",
    fallbackImage: cinemaImage,
  },
];
