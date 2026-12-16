import constituicaoImage from "@/assets/repertorio-constituicao.jpg";
import estacaoCarandiruImage from "@/assets/repertorio-estacao-carandiru.jpg";
import geografiaImage from "@/assets/repertorio-geografia.jpg";
import type { RepertoireWatchItem } from "./repertoire-watchlist";

const BOOK_IMG_SHELF =
  "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_PAGES =
  "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_STUDY =
  "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_OPEN =
  "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_WRITING =
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_STACK =
  "https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_MIND =
  "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_TECH =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_GREEN =
  "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80";
const BOOK_IMG_CITY =
  "https://images.unsplash.com/photo-1477959858617-67f30bc75b82?auto=format&fit=crop&w=900&q=80";

export const BOOK_REPERTOIRE_CATALOG: RepertoireWatchItem[] = [
  // =========================================================================
  // 1. LITERATURA BRASILEIRA
  // =========================================================================
  {
    id: "book-quarto-de-despejo",
    title: "Quarto de Despejo: Diário de uma Favelada",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1960",
    creator: "Carolina Maria de Jesus",
    durationOrEpisodes: "~200 páginas · Diário",
    genre: "Literatura Brasileira · Memorialismo",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Educação & Cultura"],
    dayMatches: [5, 9, 12],
    whyWatch:
      "Um dos livros mais citados em redações nota 1000 do ENEM. Escrito por uma catadora de papel negra na favela do Canindé (SP), expõe com crueza a fome, a falta de moradia e a invisibilidade urbana.",
    keyMomentToCite:
      "A autora compara a favela ao 'quarto de despejo' da cidade — o lugar para onde a sociedade empurra o que não quer enxergar, em contraste com a 'sala de visitas' do centro.",
    howToApply:
      "Excelente para abrir introduções sobre população em situação de rua, insegurança alimentar, déficit habitacional, saneamento e segregação socioespacial.",
    bestThemes: [
      "Moradia digna e população em situação de rua",
      "Segurança alimentar e combate à fome",
      "Desigualdade urbana e mobilidade",
    ],
    analyzerQuery: "Quarto de Despejo",
    image: BOOK_IMG_OPEN,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-vidas-secas",
    title: "Vidas Secas",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1938",
    creator: "Graciliano Ramos",
    durationOrEpisodes: "~176 páginas · Romance",
    genre: "Literatura Brasileira · Modernismo (2ª fase)",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Meio Ambiente"],
    dayMatches: [4, 5, 7, 14],
    whyWatch:
      "Retrata a família de retirantes de Fabiano lutando pela sobrevivência diante da seca, da exploração patronal e da negação do letramento.",
    keyMomentToCite:
      "Fabiano tem dificuldade extrema de articular palavras e compreender contas injustas do patrão, simbolizando a 'mudez' imposta pela falta de educação e cidadania.",
    howToApply:
      "Ótimo para discutir analfabetismo e leitura, vulnerabilidade climática no Brasil, trabalho precário e exclusão de comunidades periféricas e rurais.",
    bestThemes: [
      "Importância da leitura na juventude",
      "Eventos climáticos extremos e vulnerabilidade",
      "Invisibilidade social e trabalho precário",
    ],
    analyzerQuery: "Vidas Secas",
    image: BOOK_IMG_PAGES,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-torto-arado",
    title: "Torto Arado",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "2019",
    creator: "Itamar Vieira Junior",
    durationOrEpisodes: "~264 páginas · Romance",
    genre: "Literatura Brasileira Contemporânea",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [3, 5, 10],
    whyWatch:
      "Vencedor dos prêmios Jabuti e Oceanos, retrata comunidades quilombolas no sertão baiano ainda submetidas a relações de trabalho análogas à escravidão e à negação do direito à terra.",
    keyMomentToCite:
      "As irmãs Bibiana e Belonísia vivem sob regime de morada sem pagamento monetário nem título de posse na Fazenda Água Negra, herança direta do passado escravista.",
    howToApply:
      "Repertório contemporâneo de altíssimo prestígio para valorização de comunidades tradicionais, herança africana, combate ao trabalho análogo à escravidão e reforma agrária.",
    bestThemes: [
      "Valorização de comunidades e povos tradicionais",
      "Herança africana e racismo estrutural",
      "Direitos trabalhistas e cidadania rural",
    ],
    analyzerQuery: "Torto Arado",
    image: BOOK_IMG_GREEN,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-capitaes-da-areia",
    title: "Capitães da Areia",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1937",
    creator: "Jorge Amado",
    durationOrEpisodes: "~280 páginas · Romance",
    genre: "Literatura Brasileira · Romance Social",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Sistema Penal"],
    dayMatches: [5, 6, 7],
    whyWatch:
      "Conta a história de meninos abandonados nas ruas de Salvador que sobrevivem de pequenos furtos diante do abandono estatal e do tratamento exclusivamente repressivo.",
    keyMomentToCite:
      "Em vez de receberem escola e proteção prevista para a infância, Pedro Bala e o grupo enfrentam o reformatório violento e o estigma social.",
    howToApply:
      "Excelente para contrastar ficção e realidade em temas envolvendo ECA, população em situação de rua, redução ou falhas na ressocialização juvenil e evasão escolar.",
    bestThemes: [
      "Moradia digna e população em situação de rua",
      "Sistema carcerário e ressocialização",
      "Proteção à infância e educação básica",
    ],
    analyzerQuery: "Capitães da Areia",
    image: BOOK_IMG_CITY,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-cortico",
    title: "O Cortiço",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1890",
    creator: "Aluísio Azevedo",
    durationOrEpisodes: "~240 páginas · Romance",
    genre: "Literatura Brasileira · Naturalismo",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [5, 12, 14],
    whyWatch:
      "Clássico do Naturalismo que mostra como a especulação de João Romão empurra trabalhadores pobres para habitações insalubres sem saneamento nem planejamento urbano.",
    keyMomentToCite:
      "O crescimento desenfreado das casinhas sem ventilação nem esgoto mostra como o lucro imobiliário histórico moldou a precarização das moradias populares.",
    howToApply:
      "Perfeito para discutir urbanização desordenada, déficit habitacional, saneamento básico, mobilidade urbana e vulnerabilidade a enchentes.",
    bestThemes: [
      "Moradia digna no Brasil",
      "Mobilidade urbana e segregação espacial",
      "Adaptação das cidades a eventos climáticos",
    ],
    analyzerQuery: "O Cortiço",
    image: BOOK_IMG_CITY,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-memorias-postumas",
    title: "Memórias Póstumas de Brás Cubas",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1881",
    creator: "Machado de Assis",
    durationOrEpisodes: "~224 páginas · Romance",
    genre: "Literatura Brasileira · Realismo",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia"],
    dayMatches: [10, 5, 6],
    whyWatch:
      "Com ironia cirúrgica, Machado desmascara o elitismo, o nepotismo, a ociosidade privilegiada e a brutalidade cotidiana da sociedade escravocrata brasileira.",
    keyMomentToCite:
      "Na infância, Brás Cubas montava sobre o menino escravizado Prudêncio como cavalo; adulto, Prudêncio compra outro escravizado e reproduz a violência aprendida.",
    howToApply:
      "Versátil para heranças históricas da desigualdade, elitismo político, racismo estrutural, trabalho de cuidado invisibilizado e ciclos de violência social.",
    bestThemes: [
      "Valorização da herança africana e racismo",
      "Corrupção, favoritismo e elite política",
      "Desigualdade estrutural no Brasil",
    ],
    analyzerQuery: "Memórias Póstumas de Brás Cubas",
    image: BOOK_IMG_SHELF,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-hora-da-estrela",
    title: "A Hora da Estrela",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1977",
    creator: "Clarice Lispector",
    durationOrEpisodes: "~88 páginas · Leitura rápida",
    genre: "Literatura Brasileira · Romance / Novela",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Saúde Mental", "Educação & Cultura"],
    dayMatches: [1, 5, 7, 12],
    whyWatch:
      "Curto e marcante (~90 páginas), narra a invisibilidade de Macabéa, nordestina pobre no Rio de Janeiro sem instrução, rede de apoio nem voz social.",
    keyMomentToCite:
      "Macabéa quase não percebe os próprios direitos nem possui vocabulário para contestar injustiças, simbolizando cidadãos apagados pelas metrópoles.",
    howToApply:
      "Ótimo para invisibilidade social, registro civil, desigualdade regional, letramento, precarização do trabalho feminino e solidão urbana.",
    bestThemes: [
      "Invisibilidade e registro civil no Brasil",
      "Importância da leitura e formação crítica",
      "Desafios da mobilidade e acolhimento urbano",
    ],
    analyzerQuery: "A Hora da Estrela",
    image: BOOK_IMG_OPEN,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-avesso-da-pele",
    title: "O Avesso da Pele",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "2020",
    creator: "Jeferson Tenório",
    durationOrEpisodes: "~192 páginas · Romance",
    genre: "Literatura Brasileira Contemporânea",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Sistema Penal", "Educação & Cultura"],
    dayMatches: [6, 7],
    whyWatch:
      "Vencedor do Prêmio Jabuti, acompanha a memória de Henrique, professor negro de escola pública vítima de abordagem policial letal em Porto Alegre.",
    keyMomentToCite:
      "Mesmo dedicado à educação e à literatura como emancipação de jovens periféricos, o protagonista enfrenta a desconfiança e a violência racial institucional.",
    howToApply:
      "Repertório atualíssimo para segurança pública, violência institucional, racismo estrutural, valorização do professor e direito à cidadania plena.",
    bestThemes: [
      "Herança africana e combate ao racismo",
      "Sistema penal e violência institucional",
      "Papel emancipador da escola pública",
    ],
    analyzerQuery: "O Avesso da Pele",
    image: BOOK_IMG_PAGES,
    fallbackImage: estacaoCarandiruImage,
  },
  {
    id: "book-olhos-dagua",
    title: "Olhos d'Água (e o conceito de Escrevivência)",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "2014",
    creator: "Conceição Evaristo",
    durationOrEpisodes: "~116 páginas · Contos",
    genre: "Literatura Brasileira Contemporânea",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Política & Economia"],
    dayMatches: [5, 7, 13],
    whyWatch:
      "Coletânea de contos que materializa a 'escrevivência' — a escrita nascida da vivência de mulheres negras periféricas diante da pobreza, da maternidade solo e da resistência.",
    keyMomentToCite:
      "Em contos como 'Ana Davenga' e 'Maria', pequenas trabalhadoras enfrentam a criminalização da pobreza, a invisibilidade do cuidado e a violência urbana.",
    howToApply:
      "Excelente para trabalho de cuidado realizado pela mulher, desigualdade racial e de gênero, valorização da literatura periférica e direitos humanos.",
    bestThemes: [
      "Invisibilidade do trabalho de cuidado da mulher",
      "Herança africana e protagonismo negro",
      "Leitura e representatividade cultural",
    ],
    analyzerQuery: "Conceição Evaristo",
    image: BOOK_IMG_WRITING,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-ursula",
    title: "Úrsula",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1859",
    creator: "Maria Firmina dos Reis",
    durationOrEpisodes: "~220 páginas · Romance",
    genre: "Literatura Brasileira · Romantismo Abolicionista",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura"],
    dayMatches: [7, 3, 5],
    whyWatch:
      "Reconhecido como o primeiro romance abolicionista da língua portuguesa e o primeiro publicado por uma mulher negra no Brasil — deu humanidade e memória própria às pessoas escravizadas.",
    keyMomentToCite:
      "Na voz de Preta Susana e Túlio, a obra rompe o apagamento histórico e denuncia a desumanização do tráfico negreiro antes da maioria dos autores masculinos da época.",
    howToApply:
      "Diferencial absoluto em temas sobre herança africana, Lei 10.639/03, valorização de mulheres na literatura/ciência e apagamento cultural.",
    bestThemes: [
      "Valorização da herança africana no Brasil",
      "Democratização da leitura e memória cultural",
      "Direitos humanos e igualdade racial",
    ],
    analyzerQuery: "Maria Firmina dos Reis",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-policarpo-quaresma",
    title: "Triste Fim de Policarpo Quaresma",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1915",
    creator: "Lima Barreto",
    durationOrEpisodes: "~240 páginas · Romance",
    genre: "Literatura Brasileira · Pré-Modernismo",
    country: "Brasil",
    axes: ["Política & Economia", "Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [10, 7, 1],
    whyWatch:
      "Lima Barreto satiriza o ufanismo ingênuo, a burocracia estatal inoperante, o clientelismo político e a exclusão psiquiátrica no início da República.",
    keyMomentToCite:
      "Major Quaresma propõe o tupi como língua oficial e tenta reformar a agricultura nacional, mas é ridicularizado pela burocracia e internado em um hospício.",
    howToApply:
      "Forte para corrupção e burocracia política, valorização das línguas e saberes nacionais, além de saúde mental e internação manicomial.",
    bestThemes: [
      "Corrupção e ineficiência das instituições",
      "Valorização de línguas e comunidades tradicionais",
      "Estigma das doenças mentais",
    ],
    analyzerQuery: "Policarpo Quaresma",
    image: BOOK_IMG_SHELF,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-estacao-carandiru",
    title: "Estação Carandiru",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1999",
    creator: "Drauzio Varella",
    durationOrEpisodes: "~300 páginas · Livro-reportagem",
    genre: "Não Ficção · Jornalismo Literário",
    country: "Brasil",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Saúde Mental"],
    dayMatches: [6],
    whyWatch:
      "Relato médico real dentro do maior complexo penitenciário da América Latina, mostrando superlotação, doenças infecciosas, facções e completa ausência do Estado.",
    keyMomentToCite:
      "Os detentos viviam em celas para poucos ocupantes divididas por dezenas de presos, sem atendimento médico regular nem programas reais de ressocialização.",
    howToApply:
      "Repertório número 1 para sistema carcerário, falência da Lei de Execução Penal, direitos humanos e saúde pública prisional.",
    bestThemes: [
      "Sistema carcerário brasileiro e ressocialização",
      "Direitos humanos e segurança pública",
      "Saúde pública em populações vulneráveis",
    ],
    analyzerQuery: "Estação Carandiru",
    image: estacaoCarandiruImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-quinze",
    title: "O Quinze",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1930",
    creator: "Rachel de Queiroz",
    durationOrEpisodes: "~160 páginas · Romance",
    genre: "Literatura Brasileira · Romance Regionalista",
    country: "Brasil",
    axes: ["Meio Ambiente", "Cidadania & Direitos", "Saúde Mental"],
    dayMatches: [4, 5, 14],
    whyWatch:
      "Escrito por Rachel de Queiroz aos 19 anos, retrata a grande seca de 1915 no Ceará, os campos de concentração de retirantes e a falta de políticas preventivas.",
    keyMomentToCite:
      "A família de Chico Bento perde o emprego e caminha centenas de quilômetros até Fortaleza em busca de água e alimento diante da omissão estatal.",
    howToApply:
      "Excelente para desastres e eventos climáticos extremos, migração forçada, segurança hídrica/alimentar e desigualdade regional.",
    bestThemes: [
      "Eventos climáticos extremos e prevenção",
      "Segurança alimentar e fome no Brasil",
      "Desigualdade regional e moradia",
    ],
    analyzerQuery: "O Quinze",
    image: BOOK_IMG_GREEN,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-grande-sertao",
    title: "Grande Sertão: Veredas",
    format: "Livro",
    bookCategory: "Literatura Brasileira",
    year: "1956",
    creator: "João Guimarães Rosa",
    durationOrEpisodes: "~600 páginas · Clássico",
    genre: "Literatura Brasileira · Modernismo (3ª fase)",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Sistema Penal"],
    dayMatches: [6, 10, 5],
    whyWatch:
      "Obra-prima brasileira que retrata o interior profundo onde o Estado não chega, gerando ciclos de violência armada, justiça privada (jagunçagem) e dilemas morais.",
    keyMomentToCite:
      "Em um sertão desprovido de instituições republicanas efetivas, a força armada dos coronéis e bandos substitui a lei e perpetua conflitos sociais.",
    howToApply:
      "Pode fundamentar redações sobre presença desigual do Estado no território, segurança pública, milícias/violência armada e cidadania no interior.",
    bestThemes: [
      "Segurança pública e violência urbana/rural",
      "Desigualdade territorial e presença do Estado",
      "Valorização da cultura e língua brasileira",
    ],
    analyzerQuery: "Grande Sertão: Veredas",
    image: BOOK_IMG_PAGES,
    fallbackImage: geografiaImage,
  },

  // =========================================================================
  // 2. DISTOPIAS & CLÁSSICOS INTERNACIONAIS
  // =========================================================================
  {
    id: "book-1984",
    title: "1984",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1949",
    creator: "George Orwell",
    durationOrEpisodes: "~336 páginas · Distopia",
    genre: "Ficção Distópica",
    country: "Reino Unido",
    axes: ["Tecnologia & IA", "Política & Economia"],
    dayMatches: [2, 8, 10],
    whyWatch:
      "Base mundial para debater vigilância massiva ('O Grande Irmão está de olho em você'), manipulação histórica, censura linguística ('Novilíngua') e controle de dados.",
    keyMomentToCite:
      "As 'teletelas' vigiam e coletam comportamentos ininterruptamente, enquanto o Ministério da Verdade reescreve fatos convenientes ao poder.",
    howToApply:
      "Certeiro para proteção de dados pessoais (LGPD), regulação da IA, reconhecimento facial irrestrito, fake news e ameaças à democracia.",
    bestThemes: [
      "Regulação da Inteligência Artificial no Brasil",
      "Vigilância digital e privacidade",
      "Desinformação e manipulação política",
    ],
    analyzerQuery: "1984",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-admiravel-mundo-novo",
    title: "Admirável Mundo Novo",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1932",
    creator: "Aldous Huxley",
    durationOrEpisodes: "~312 páginas · Distopia",
    genre: "Ficção Distópica",
    country: "Reino Unido",
    axes: ["Tecnologia & IA", "Saúde Mental", "Educação & Cultura"],
    dayMatches: [1, 7, 8, 11],
    whyWatch:
      "Diferente de 1984, aqui as pessoas não são controladas pela dor, mas pelo excesso de prazer artificial ('soma'), consumismo compulsivo e aversão aos livros.",
    keyMomentToCite:
      "Cidadãos são condicionados desde a infância a rejeitar literatura e reflexão crítica, mantendo-se dóceis por meio de estímulos sensoriais constantes.",
    howToApply:
      "Brilha em temas sobre vício em redes sociais e apostas online, medicalização excessiva, consumismo juvenil e desvalorização da leitura crítica.",
    bestThemes: [
      "Impactos das apostas esportivas e jogos online",
      "Consumo digital e influenciadores",
      "Importância da leitura na juventude",
    ],
    analyzerQuery: "Admirável Mundo Novo",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-fahrenheit-451",
    title: "Fahrenheit 451",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1953",
    creator: "Ray Bradbury",
    durationOrEpisodes: "~216 páginas · Distopia",
    genre: "Ficção Distópica",
    country: "EUA",
    axes: ["Educação & Cultura", "Tecnologia & IA", "Política & Economia"],
    dayMatches: [7, 2, 8],
    whyWatch:
      "Retrata um mundo em que bombeiros queimam livros para impedir o senso crítico, substituído por paredes inteiras de telas com entretenimento vazio e instantâneo.",
    keyMomentToCite:
      "Mildred passa o dia hipnotizada pelas 'paredes televisivas' e fones ('conchas'), incapaz de manter diálogo profundo ou empatia.",
    howToApply:
      "Um dos melhores livros do mundo para redações sobre incentivo à leitura, educação midiática, excesso de telas e superficialidade informacional.",
    bestThemes: [
      "A importância da leitura na juventude",
      "Influência das telas e redes sociais",
      "Educação crítica e combate à desinformação",
    ],
    analyzerQuery: "Fahrenheit 451",
    image: BOOK_IMG_OPEN,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-revolucao-dos-bichos",
    title: "A Revolução dos Bichos",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1945",
    creator: "George Orwell",
    durationOrEpisodes: "~152 páginas · Leitura rápida",
    genre: "Fábula Política · Sátira",
    country: "Reino Unido",
    axes: ["Política & Economia", "Cidadania & Direitos", "Educação & Cultura"],
    dayMatches: [10, 7],
    whyWatch:
      "Curto (~150 páginas) e incisivo, mostra como uma liderança corrupta trai princípios igualitários manipulando leis e usando a desinformação contra uma população sem instrução.",
    keyMomentToCite:
      "Os mandamentos escritos no muro vão sendo alterados às escondidas ('todos os animais são iguais, mas alguns são mais iguais que outros') sem que a maioria analfabeta perceba.",
    howToApply:
      "Excelente para corrupção política, impunidade, manipulação de massas por desinformação e importância da educação cidadã para fiscalizar o poder.",
    bestThemes: [
      "Combate à corrupção e impunidade política",
      "Leitura e formação política da juventude",
      "Transparência pública e democracia",
    ],
    analyzerQuery: "Revolução dos Bichos",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-ensaio-sobre-a-cegueira",
    title: "Ensaio sobre a Cegueira",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1995",
    creator: "José Saramago",
    durationOrEpisodes: "~312 páginas · Romance",
    genre: "Romance Alegórico",
    country: "Portugal",
    axes: ["Cidadania & Direitos", "Saúde Mental", "Sistema Penal"],
    dayMatches: [3, 5, 6, 13],
    whyWatch:
      "A metáfora da 'cegueira branca' expõe a perda de empatia coletiva, o confinamento violento de vulneráveis e a omissão do Estado em momentos de crise.",
    keyMomentToCite:
      "O governo tranca os primeiros infectados em um manicômio abandonado sem cuidados básicos, tratando o sofrimento humano apenas como problema de contenção.",
    howToApply:
      "Poderoso para inclusão de PCDs ('cegueira moral' da sociedade diante da acessibilidade), descaso com idosos, moradores de rua e estigma a doenças.",
    bestThemes: [
      "Inclusão de pessoas com deficiência",
      "Estigma das doenças e saúde pública",
      "Solidariedade e direitos humanos",
    ],
    analyzerQuery: "Ensaio sobre a Cegueira",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-a-metamorfose",
    title: "A Metamorfose",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1915",
    creator: "Franz Kafka",
    durationOrEpisodes: "~96 páginas · Leitura rápida",
    genre: "Novela Expressionista",
    country: "Áustria-Hungria (Tchéquia)",
    axes: ["Saúde Mental", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [1, 3, 13],
    whyWatch:
      "Em menos de 100 páginas, mostra como Gregor Samsa é descartado e isolado pela própria família e empresa no exato instante em que adoece e deixa de gerar renda.",
    keyMomentToCite:
      "Mesmo transformado e debilitado, a primeira preocupação de Gregor — e do gerente que bate à porta — é não perder o trem para trabalhar.",
    howToApply:
      "Brilhante para saúde mental e burnout no trabalho, descarte social de pessoas idosas ou com deficiência (etarismo e capacitismo) e utilitarismo econômico.",
    bestThemes: [
      "Envelhecimento e descarte produtivo (etarismo)",
      "Ansiedade, depressão e saúde mental",
      "Inclusão de pessoas com deficiência",
    ],
    analyzerQuery: "A Metamorfose",
    image: BOOK_IMG_PAGES,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-jogador",
    title: "O Jogador",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1867",
    creator: "Fiódor Dostoiévski",
    durationOrEpisodes: "~208 páginas · Romance",
    genre: "Romance Psicológico",
    country: "Rússia",
    axes: ["Saúde Mental", "Política & Economia"],
    dayMatches: [11, 1],
    whyWatch:
      "Escrito por Dostoiévski enquanto enfrentava dívidas reais de roleta, retrata por dentro a psicologia compulsiva do vício em jogos e apostas (ludopatia).",
    keyMomentToCite:
      "O protagonista Aleksei acredita a cada derrota que basta mais uma única rodada para recuperar tudo, afundando-se em ruína emocional e financeira.",
    howToApply:
      "Obra literária de ouro e específica para o tema das apostas esportivas online ('bets'), superendividamento familiar e vícios digitais.",
    bestThemes: [
      "Impactos das apostas esportivas e jogos online",
      "Endividamento financeiro e consumo",
      "Saúde mental e compulsões comportamentais",
    ],
    analyzerQuery: "O Jogador",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-frankenstein",
    title: "Frankenstein",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1818",
    creator: "Mary Shelley",
    durationOrEpisodes: "~240 páginas · Clássico",
    genre: "Ficção Científica · Romance Gótico",
    country: "Reino Unido",
    axes: ["Tecnologia & IA", "Cidadania & Direitos"],
    dayMatches: [2, 4],
    whyWatch:
      "Considerada a primeira obra de ficção científica, alerta sobre os perigos de criar tecnologias/vida artificial avançadas movidas por ambição, mas sem responsabilidade ética pelo impacto gerado.",
    keyMomentToCite:
      "Victor Frankenstein abandona sua criação assim que ela ganha consciência, desencadeando tragédias pela falta de planejamento ético e acolhimento.",
    howToApply:
      "Repertório original e sofisticado para regulação da Inteligência Artificial, ética científica e responsabilidade corporativa por avanços tecnológicos.",
    bestThemes: [
      "Desafios para a regulação da Inteligência Artificial",
      "Ética na ciência e biotecnologia",
      "Responsabilidade social das empresas de tecnologia",
    ],
    analyzerQuery: "Frankenstein",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-os-miseraveis",
    title: "Os Miseráveis",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1862",
    creator: "Victor Hugo",
    durationOrEpisodes: "Clássico Universal · Romance Social",
    genre: "Romance Social · Realismo",
    country: "França",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [6, 5, 9],
    whyWatch:
      "Denuncia como a pobreza criminalizada e um sistema punitivo sem ressocialização condenam ex-detentos ao estigma eterno, em contraste com o poder transformador da compaixão e educação.",
    keyMomentToCite:
      "Jean Valjean é condenado a anos de trabalhos forçados por furtar um pão para a família com fome e, ao sair, recebe um passaporte amarelo que o impede de conseguir emprego.",
    howToApply:
      "Excelente para sistema carcerário e ressocialização, estigma ao egresso do sistema prisional, insegurança alimentar e direitos humanos.",
    bestThemes: [
      "Sistema carcerário brasileiro e ressocialização",
      "Fome e criminalização da pobreza",
      "Direitos humanos e justiça social",
    ],
    analyzerQuery: "Os Miseráveis",
    image: estacaoCarandiruImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-utopia",
    title: "Utopia",
    format: "Livro",
    bookCategory: "Distopias & Clássicos",
    year: "1516",
    creator: "Thomas More",
    durationOrEpisodes: "~160 páginas · Clássico",
    genre: "Filosofia · Ficção Política",
    country: "Inglaterra",
    axes: ["Cidadania & Direitos", "Política & Economia", "Educação & Cultura"],
    dayMatches: [3, 5, 10, 12],
    whyWatch:
      "O clássico 'coringa' para introduções por contraste: descreve uma ilha ideal harmoniosa, livre de miséria e exclusão — que serve de espelho crítico quando aplicada com precisão ao recorte do tema.",
    keyMomentToCite:
      "Na ilha fictícia descrita por More, saúde, moradia e educação pertencem a toda a coletividade sem privilégios excludentes.",
    howToApply:
      "Cuidado para não usar de forma mecânica: cite Utopia e imediatamente contraste com um núcleo específico e concreto do problema brasileiro atual.",
    bestThemes: [
      "Direito à moradia e cidades inclusivas",
      "Acesso universal à saúde e educação",
      "Inclusão social e cidadania",
    ],
    analyzerQuery: "Thomas More",
    image: BOOK_IMG_SHELF,
    fallbackImage: constituicaoImage,
  },

  // =========================================================================
  // 3. SOCIOLOGIA & PENSAMENTO BRASILEIRO
  // =========================================================================
  {
    id: "book-cidadao-de-papel",
    title: "O Cidadão de Papel",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1993",
    creator: "Gilberto Dimenstein",
    durationOrEpisodes: "~176 páginas · Jornalismo / Ensaio",
    genre: "Sociologia Brasileira · Direitos Humanos",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Política & Economia"],
    dayMatches: [1, 3, 5, 6, 12, 13],
    whyWatch:
      "Explica por que o Brasil possui leis avançadas (Constituição de 1988, ECA, LBI) que garantem direitos no papel, mas falham na prática para milhões de pessoas.",
    keyMomentToCite:
      "O conceito de 'cidadania de papel': direitos existem formalmente nos códigos jurídicos, mas não se concretizam em hospitais, escolas, moradias ou empregos.",
    howToApply:
      "Funciona perfeitamente em D1 sempre que existir uma boa lei brasileira (SUS, LBI, LEP, Lei Mobilidade, Estatuto do Idoso) que não está sendo cumprida.",
    bestThemes: [
      "Inclusão de PCDs e Lei Brasileira de Inclusão",
      "Moradia digna e Constituição Federal",
      "Sistema prisional e Lei de Execução Penal",
    ],
    analyzerQuery: "Gilberto Dimenstein",
    image: constituicaoImage,
    fallbackImage: BOOK_IMG_STUDY,
  },
  {
    id: "book-o-povo-brasileiro",
    title: "O Povo Brasileiro",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1995",
    creator: "Darcy Ribeiro",
    durationOrEpisodes: "~480 páginas · Antropologia",
    genre: "Antropologia · Formação do Brasil",
    country: "Brasil",
    axes: ["Educação & Cultura", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [7, 5, 10],
    whyWatch:
      "Investiga a formação plural do Brasil (matrizes indígena, africana e europeia) e as raízes históricas do abismo entre a elite dirigente e a maioria trabalhadora.",
    keyMomentToCite:
      "Dialoga também com a célebre tese do autor de que 'a crise na educação no Brasil não é uma crise; é um projeto', denunciando o subinvestimento histórico.",
    howToApply:
      "Imbatível para educação pública, leitura, valorização de povos indígenas e cultura afro-brasileira, e desigualdade histórica.",
    bestThemes: [
      "Valorização de comunidades tradicionais e herança africana",
      "Educação crítica e leitura na juventude",
      "Desigualdade estrutural no Brasil",
    ],
    analyzerQuery: "Darcy Ribeiro",
    image: geografiaImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-raizes-do-brasil",
    title: "Raízes do Brasil",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1936",
    creator: "Sérgio Buarque de Holanda",
    durationOrEpisodes: "~224 páginas · Sociologia",
    genre: "Sociologia Política · História",
    country: "Brasil",
    axes: ["Política & Economia", "Cidadania & Direitos"],
    dayMatches: [10, 5, 6],
    whyWatch:
      "Obra fundadora para entender o patrimonialismo e o 'homem cordial' — o traço cultural de misturar interesses privados/afetivos com a esfera pública estatal.",
    keyMomentToCite:
      "O 'homem cordial' não significa apenas gentileza, mas agir pelo coração/laço pessoal em detrimento da impessoalidade republicana da lei.",
    howToApply:
      "Repertório clássico do INEP para corrupção política, nepotismo, privilégios estatais, 'jeitinho brasileiro' e impunidade.",
    bestThemes: [
      "Caminhos para combater a corrupção e a impunidade",
      "Ética política e administração pública",
      "Cultura patrimonialista no Brasil",
    ],
    analyzerQuery: "Raízes do Brasil",
    image: constituicaoImage,
    fallbackImage: BOOK_IMG_STACK,
  },
  {
    id: "book-pedagogia-do-oprimido",
    title: "Pedagogia do Oprimido",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1968",
    creator: "Paulo Freire",
    durationOrEpisodes: "~256 páginas · Educação",
    genre: "Educação · Filosofia Brasileira",
    country: "Brasil",
    axes: ["Educação & Cultura", "Cidadania & Direitos", "Tecnologia & IA"],
    dayMatches: [7, 2, 3, 8],
    whyWatch:
      "Obra brasileira mais traduzida e reconhecida mundialmente em educação: critica a 'educação bancária' (decoreba passiva) e propõe uma educação libertadora e crítica.",
    keyMomentToCite:
      "A distinção entre 'educação bancária' (que apenas deposita conteúdos sem reflexão) e 'educação problematizadora' (que forma cidadãos autônomos para transformar a realidade).",
    howToApply:
      "Serve tanto para D1 (explicando escolas que não formam leitores críticos) quanto para Proposta de Intervenção em educação midiática e cidadã.",
    bestThemes: [
      "Importância da leitura na juventude",
      "Educação midiática frente a IA e influenciadores",
      "Inclusão educacional e cidadania",
    ],
    analyzerQuery: "Pedagogia do Oprimido",
    image: BOOK_IMG_STUDY,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-pequeno-manual-antirracista",
    title: "Pequeno Manual Antirracista",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2019",
    creator: "Djamila Ribeiro",
    durationOrEpisodes: "~136 páginas · Leitura rápida",
    genre: "Filosofia Contemporânea · Sociologia",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Sistema Penal"],
    dayMatches: [3, 5, 6, 7],
    whyWatch:
      "Curto, didático e profundo (~130 páginas), sistematiza em 11 capítulos como o racismo estrutura oportunidades, moradia, violência policial e apagamento cultural no Brasil.",
    keyMomentToCite:
      "A autora diferencia preconceito pontual de racismo estrutural e mostra como reconhecer privilégios e investir em educação antirracista transforma instituições.",
    howToApply:
      "Ideal para herança africana, violência seletiva, desigualdade no mercado de trabalho e invisibilidade de grupos vulneráveis.",
    bestThemes: [
      "Valorização da herança africana no Brasil",
      "Desigualdade racial no trabalho e educação",
      "Seletividade penal e direitos humanos",
    ],
    analyzerQuery: "Pequeno Manual Antirracista",
    image: BOOK_IMG_WRITING,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-racismo-sexismo-sueli",
    title: "Racismo, Sexismo e Desigualdade no Brasil",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2011",
    creator: "Sueli Carneiro",
    durationOrEpisodes: "~192 páginas · Ensaios",
    genre: "Sociologia · Feminismo Negro Brasileiro",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Saúde Mental"],
    dayMatches: [3, 5, 13],
    whyWatch:
      "Reúne ensaios fundamentais de uma das maiores pensadoras brasileiras sobre como raça, gênero e classe se combinam para precarizar mulheres negras.",
    keyMomentToCite:
      "Sueli Carneiro mostra o conceito de 'epistemicídio' (apagamento dos saberes negros) e como mulheres negras concentram os trabalhos mais precários e mal remunerados.",
    howToApply:
      "Imprescindível para invisibilidade do trabalho de cuidado da mulher, saúde pública desigual, moradia, racismo institucional e educação.",
    bestThemes: [
      "Invisibilidade do trabalho de cuidado realizado pela mulher",
      "Herança africana e combate ao racismo",
      "Mercado de trabalho e inclusão social",
    ],
    analyzerQuery: "Sueli Carneiro",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-geografia-da-fome",
    title: "Geografia da Fome",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1946",
    creator: "Josué de Castro",
    durationOrEpisodes: "~320 páginas · Clássico",
    genre: "Geografia · Saúde Pública",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Saúde Mental"],
    dayMatches: [9, 5, 4],
    whyWatch:
      "Médico e geógrafo brasileiro indicado ao Nobel da Paz, provou que a fome não é causada pela 'falta de terras ou chuvas', mas por estruturas políticas e econômicas.",
    keyMomentToCite:
      "Distinguindo 'fome total' de 'fome oculta' (carência de nutrientes por dietas pobres), demonstrou que um país exportador de alimentos pode manter milhões malnutridos.",
    howToApply:
      "Obra mais importante do Brasil para segurança alimentar, obesidade associada à má nutrição por ultraprocessados, pobreza e políticas agrícolas.",
    bestThemes: [
      "Combate à obesidade e segurança alimentar no Brasil",
      "Combate à fome e desigualdade social",
      "Economia sustentável e produção de alimentos",
    ],
    analyzerQuery: "Geografia da Fome",
    image: geografiaImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-ideias-adiar-fim-mundo",
    title: "Ideias para Adiar o Fim do Mundo",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2019",
    creator: "Ailton Krenak",
    durationOrEpisodes: "~85 páginas · Leitura rápida",
    genre: "Pensamento Indígena · Ecologia",
    country: "Brasil",
    axes: ["Meio Ambiente", "Cidadania & Direitos", "Educação & Cultura"],
    dayMatches: [4, 14],
    whyWatch:
      "Livro pequeno (~85 páginas) do líder indígena e imortal da ABL Ailton Krenak criticando a separação entre humanidade e natureza e o consumismo predatório.",
    keyMomentToCite:
      "Krenak questiona a ilusão da 'humanidade desconectada da Terra', alertando que tratar rios e florestas apenas como mercadoria destrói a própria vida.",
    howToApply:
      "Ouro puro para mudanças climáticas, economia de baixo carbono, preservação de comunidades tradicionais e eventos climáticos extremos.",
    bestThemes: [
      "Transição para economia de baixo carbono",
      "Valorização de comunidades e povos tradicionais",
      "Adaptação das cidades frente a eventos climáticos",
    ],
    analyzerQuery: "Ailton Krenak",
    image: BOOK_IMG_GREEN,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-a-queda-do-ceu",
    title: "A Queda do Céu: Palavras de um Xamã Yanomami",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2010",
    creator: "Davi Kopenawa e Bruce Albert",
    durationOrEpisodes: "~760 páginas · Antropologia",
    genre: "Antropologia · Ecologia & Direitos Indígenas",
    country: "Brasil",
    axes: ["Meio Ambiente", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [4, 14, 10],
    whyWatch:
      "Relato histórico de Davi Kopenawa denunciando como o garimpo ilegal e o modelo predatório dos 'povos da mercadoria' ameaçam a Amazônia e o equilíbrio climático global.",
    keyMomentToCite:
      "Kopenawa chama a sociedade industrial de 'povo da mercadoria', cega pelo acúmulo material e indiferente aos ciclos vitais da floresta.",
    howToApply:
      "Poderoso para crise ambiental, demarcação de terras indígenas, saúde ambiental (mercúrio/desmatamento) e combate ao consumismo predatório.",
    bestThemes: [
      "Economia de baixo carbono e preservação ambiental",
      "Valorização dos povos originários e tradicionais",
      "Crise climática e consumismo",
    ],
    analyzerQuery: "A Queda do Céu",
    image: BOOK_IMG_GREEN,
    fallbackImage: geografiaImage,
  },

  // =========================================================================
  // 4. FILOSOFIA & POLÍTICA
  // =========================================================================
  {
    id: "book-sociedade-do-cansaco",
    title: "A Sociedade do Cansaço",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "2010",
    creator: "Byung-Chul Han",
    durationOrEpisodes: "~128 páginas · Leitura rápida",
    genre: "Filosofia Contemporânea",
    country: "Alemanha / Coreia do Sul",
    axes: ["Saúde Mental", "Tecnologia & IA", "Educação & Cultura"],
    dayMatches: [1, 8, 11],
    whyWatch:
      "Um dos ensaios filosóficos mais curtos (~128 páginas) e úteis para o ENEM atual: explica a epidemia de ansiedade, burnout e depressão na era do excesso de positividade.",
    keyMomentToCite:
      "Passamos da 'sociedade disciplinar' para a 'sociedade do desempenho', na qual o próprio sujeito vira algoz de si mesmo buscando produtividade sem pausa.",
    howToApply:
      "O melhor livro para abrir ou sustentar temas sobre ansiedade e depressão juvenil, excesso de redes sociais, metas abusivas e esgotamento mental.",
    bestThemes: [
      "Impacto da ansiedade e depressão na juventude",
      "Influenciadores digitais e comparação constante",
      "Saúde mental e cobrança produtivista",
    ],
    analyzerQuery: "Byung-Chul Han",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-modernidade-liquida",
    title: "Modernidade Líquida",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "2000",
    creator: "Zygmunt Bauman",
    durationOrEpisodes: "~260 páginas · Sociologia",
    genre: "Sociologia Contemporânea",
    country: "Polônia / Reino Unido",
    axes: ["Tecnologia & IA", "Saúde Mental", "Política & Economia"],
    dayMatches: [1, 8, 11, 13],
    whyWatch:
      "Explica por que vínculos afetivos, carreiras, hábitos de consumo e até direitos viraram 'líquidos' (instáveis, descartáveis e acelerados) na contemporaneidade.",
    keyMomentToCite:
      "O conceito de 'modernidade líquida' e a substituição da cidadania sólida pela lógica do consumidor que busca prazer rápido e descarta relações duradouras.",
    howToApply:
      "Muito eficiente para consumismo estimulado por influenciadores, apostas imediatistas, solidão jovem ou descartabilidade do idoso (quando conectado ao tema).",
    bestThemes: [
      "Influenciadores digitais e consumo",
      "Ansiedade e fragilidade dos vínculos",
      "Apostas online e imediatismo",
    ],
    analyzerQuery: "Modernidade Líquida",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-vigiar-e-punir",
    title: "Vigiar e Punir",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1975",
    creator: "Michel Foucault",
    durationOrEpisodes: "~290 páginas · Filosofia",
    genre: "Filosofia Política · História Institucional",
    country: "França",
    axes: ["Sistema Penal", "Tecnologia & IA", "Cidadania & Direitos"],
    dayMatches: [6, 2, 1],
    whyWatch:
      "Investiga como prisões, escolas e hospitais evoluíram para vigiar e disciplinar corpos — e traz o famoso conceito do 'Panóptico' aplicado hoje até a dados digitais.",
    keyMomentToCite:
      "Foucault demonstra que o sistema prisional falha intencionalmente em 'corrigir', perpetuando a reincidência e gerindo a marginalidade, além do modelo de vigilância panóptica.",
    howToApply:
      "Excelente tanto para sistema carcerário e ressocialização quanto para vigilância de dados por IA e disciplina escolar excludente.",
    bestThemes: [
      "Sistema carcerário brasileiro e ressocialização",
      "Regulação da IA e vigilância algorítmica",
      "Normalização e exclusão institucional",
    ],
    analyzerQuery: "Vigiar e Punir",
    image: estacaoCarandiruImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-contrato-social",
    title: "Do Contrato Social",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1762",
    creator: "Jean-Jacques Rousseau",
    durationOrEpisodes: "~160 páginas · Filosofia Política",
    genre: "Filosofia Iluminista",
    country: "Suíça / França",
    axes: ["Política & Economia", "Cidadania & Direitos", "Educação & Cultura"],
    dayMatches: [5, 10, 12, 13],
    whyWatch:
      "Base teórica para responsabilizar o Estado na redação: o poder público só é legítimo quando garante igualdade de direitos e o interesse coletivo ('vontade geral').",
    keyMomentToCite:
      "Quando o Estado falha em assegurar saúde, segurança, moradia ou previdência digna, ocorre uma ruptura do próprio pacto social.",
    howToApply:
      "Fundamental para D1 institucional sempre que o tema envolver negligência estatal, corrupção ou precarização de políticas públicas essenciais.",
    bestThemes: [
      "Combate à corrupção e bem comum",
      "Direito à moradia e mobilidade urbana",
      "Saúde pública e previdência social",
    ],
    analyzerQuery: "Rousseau",
    image: constituicaoImage,
    fallbackImage: BOOK_IMG_SHELF,
  },
  {
    id: "book-o-segundo-sexo",
    title: "O Segundo Sexo (e A Velhice)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1949 / 1970",
    creator: "Simone de Beauvoir",
    durationOrEpisodes: "Obras Filosóficas",
    genre: "Filosofia Existencialista · Sociologia",
    country: "França",
    axes: ["Cidadania & Direitos", "Política & Economia", "Saúde Mental"],
    dayMatches: [13, 3, 5],
    whyWatch:
      "Em *O Segundo Sexo*, mostra como papéis subalternos e o cuidado não remunerado foram naturalizados contra as mulheres; em *A Velhice*, denuncia o descarte social do idoso.",
    keyMomentToCite:
      "'Não se nasce mulher: torna-se mulher' — e, em *A Velhice*, critica como a sociedade capitalista transforma o idoso em 'objeto descartado' ao perder vigor produtivo.",
    howToApply:
      "Obra dupla indispensável para trabalho de cuidado feminino, igualdade de gênero, envelhecimento populacional e previdência/saúde pública.",
    bestThemes: [
      "Invisibilidade do trabalho de cuidado da mulher",
      "Envelhecimento populacional brasileiro e etarismo",
      "Desigualdade de gênero e direitos",
    ],
    analyzerQuery: "Simone de Beauvoir",
    image: BOOK_IMG_WRITING,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-eichmann-banalidade-do-mal",
    title: "Eichmann em Jerusalém (e Banalidade do Mal)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1963",
    creator: "Hannah Arendt",
    durationOrEpisodes: "~336 páginas · Reportagem Filosófica",
    genre: "Filosofia Política · Direitos Humanos",
    country: "Alemanha / EUA",
    axes: ["Cidadania & Direitos", "Política & Economia", "Sistema Penal"],
    dayMatches: [5, 6, 10, 14],
    whyWatch:
      "Explica como pessoas comuns passam a aceitar ou reproduzir violações graves de direitos simplesmente por não exercerem o pensamento crítico ('banalidade do mal').",
    keyMomentToCite:
      "Combinado com *As Origens do Totalitarismo* ('direito a ter direitos'), mostra que a apatia cidadã naturaliza miséria, corrupção e desamparo de minorias.",
    howToApply:
      "Excelente para explicar por que a população naturaliza moradores de rua, violência prisional, corrupção cotidiana ou discursos de ódio digitais.",
    bestThemes: [
      "Corrupção e tolerância social à impunidade",
      "Moradia digna e apatia urbana",
      "Invisibilidade civil e garantia de direitos",
    ],
    analyzerQuery: "Hannah Arendt",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-desenvolvimento-como-liberdade",
    title: "Desenvolvimento como Liberdade",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1999",
    creator: "Amartya Sen (Nobel de Economia)",
    durationOrEpisodes: "~464 páginas · Economia / Filosofia",
    genre: "Economia Política · Direitos Humanos",
    country: "Índia / Reino Unido",
    axes: ["Política & Economia", "Cidadania & Direitos", "Saúde Mental"],
    dayMatches: [3, 4, 5, 9, 12, 13],
    whyWatch:
      "Revoluciona o conceito de desenvolvimento: um país não é rico apenas pelo PIB, mas quando remove privações de saúde, educação, saneamento e oportunidades reais.",
    keyMomentToCite:
      "Sen define pobreza como 'privação de capacidades básicas': sem transporte acessível, comida saudável ou inclusão laboral, não há liberdade real.",
    howToApply:
      "Perfeito para mobilidade urbana, segurança alimentar, inclusão de PCDs, economia verde justa e previdência social.",
    bestThemes: [
      "Mobilidade urbana e acesso à cidade",
      "Segurança alimentar e desigualdade",
      "Economia sustentável com justiça social",
    ],
    analyzerQuery: "Amartya Sen",
    image: geografiaImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-estarao-as-prisoes-obsoletas",
    title: "Estarão as Prisões Obsoletas?",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "2003",
    creator: "Angela Davis",
    durationOrEpisodes: "~144 páginas · Leitura rápida",
    genre: "Sociologia · Filosofia Política",
    country: "EUA",
    axes: ["Sistema Penal", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [6],
    whyWatch:
      "Curto e impactante, questiona por que o Estado investe mais em encarceramento em massa do que em educação, moradia, saúde mental e ressocialização.",
    keyMomentToCite:
      "Davis mostra como o complexo industrial-prisional transforma crises sociais (pobreza, desemprego, racismo) em demanda punitiva sem resolver suas causas.",
    howToApply:
      "Excelente repertório teórico para tema prisional, redução da reincidência criminal, educação dentro dos presídios e combate ao punitivismo vazio.",
    bestThemes: [
      "O sistema carcerário brasileiro e a ressocialização",
      "Segurança pública e prevenção social",
      "Herança racial e seletividade penal",
    ],
    analyzerQuery: "Angela Davis",
    image: estacaoCarandiruImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-ensinando-a-transgredir",
    title: "Ensinando a Transgredir: A Educação como Prática da Liberdade",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1994",
    creator: "bell hooks",
    durationOrEpisodes: "~288 páginas · Educação / Filosofia",
    genre: "Educação Crítica · Estudos Culturais",
    country: "EUA",
    axes: ["Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [7, 3],
    whyWatch:
      "Inspirada por Paulo Freire, bell hooks defende que a escola não deve apenas treinar mão de obra obediente, mas criar espaços de diálogo crítico, leitura e inclusão.",
    keyMomentToCite:
      "A sala de aula deve ser um lugar de entusiasmo e escuta mútua, rompendo barreiras de classe, gênero, raça e capacitismo.",
    howToApply:
      "Ótima para valorização da leitura, ensino inclusivo (PCDs, surdos, minorias), papel transformador dos professores e democratização cultural.",
    bestThemes: [
      "Importância da leitura na formação crítica",
      "Inclusão educacional de grupos vulneráveis",
      "Valorização docente e escola pública",
    ],
    analyzerQuery: "bell hooks",
    image: BOOK_IMG_STUDY,
    fallbackImage: constituicaoImage,
  },

  // =========================================================================
  // 5. TECNOLOGIA, SAÚDE, URBANISMO & CIÊNCIA
  // =========================================================================
  {
    id: "book-capitalismo-de-vigilancia",
    title: "A Era do Capitalismo de Vigilância",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2018",
    creator: "Shoshana Zuboff",
    durationOrEpisodes: "~800 páginas · Sociologia Digital",
    genre: "Tecnologia · Economia Política",
    country: "EUA",
    axes: ["Tecnologia & IA", "Política & Economia", "Saúde Mental"],
    dayMatches: [2, 8, 11],
    whyWatch:
      "Obra referência mundial que explica o modelo de negócios das Big Techs: capturar nossa experiência humana como dados gratuitos para prever e induzir comportamentos.",
    keyMomentToCite:
      "O termo 'capitalismo de vigilância' descreve a conversão de buscas, cliques e emoções em 'produtos de predição' vendidos a anunciantes sem controle público.",
    howToApply:
      "Repertório de ponta (nível 960–1000) para regulação da Inteligência Artificial, publicidade de influenciadores, bets online e proteção da LGPD.",
    bestThemes: [
      "Regulação da Inteligência Artificial no Brasil",
      "Influenciadores digitais e hábitos de consumo",
      "Apostas esportivas online e algoritmos",
    ],
    analyzerQuery: "Shoshana Zuboff",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-armas-destruicao-matematica",
    title: "Armas de Destruição Matemática",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2016",
    creator: "Cathy O'Neil",
    durationOrEpisodes: "~350 páginas · Ciência de Dados",
    genre: "Tecnologia · Ética em Algoritmos",
    country: "EUA",
    axes: ["Tecnologia & IA", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [2, 3, 11],
    whyWatch:
      "Escrito por uma matemática e cientista de dados, prova que algoritmos não são 'neutros': sistemas opacos amplificam racismo, machismo e desigualdade em crédito e empregos.",
    keyMomentToCite:
      "O'Neil define como 'Armas de Destruição Matemática' (ADMs) os algoritmos opacos, em larga escala e prejudiciais que decidem vidas sem auditoria nem direito de defesa.",
    howToApply:
      "Argumento técnico imbatível para defender auditoria algorítmica e marco regulatório da Inteligência Artificial no Brasil.",
    bestThemes: [
      "Regulação da Inteligência Artificial no Brasil",
      "Viés algorítmico e inclusão no trabalho",
      "Transparência digital e cidadania",
    ],
    analyzerQuery: "Armas de Destruição Matemática",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-cultura-da-convergencia",
    title: "Cultura da Convergência",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2006",
    creator: "Henry Jenkins",
    durationOrEpisodes: "~432 páginas · Mídia & Comunicação",
    genre: "Comunicação · Cultura Digital",
    country: "EUA",
    axes: ["Tecnologia & IA", "Educação & Cultura"],
    dayMatches: [2, 7, 8],
    whyWatch:
      "Analisa como antigas e novas mídias se cruzam na era da internet, transformando cidadãos em produtores ativos — mas exigindo alfabetização midiática crítica.",
    keyMomentToCite:
      "Jenkins destaca o 'fosso participativo': nem todos possuem ferramentas críticas para distinguir informação de qualidade de manipulação nas redes.",
    howToApply:
      "Excelente para leitura crítica juvenil, fake news, poder dos criadores digitais e inclusão educacional midiática nas escolas.",
    bestThemes: [
      "Papel dos influenciadores digitais no consumo",
      "Leitura crítica na juventude digital",
      "Educação midiática e democracia",
    ],
    analyzerQuery: "Cultura da Convergência",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-a-geracao-ansiosa",
    title: "A Geração Ansiosa",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2024",
    creator: "Jonathan Haidt",
    durationOrEpisodes: "~416 páginas · Psicologia Social",
    genre: "Psicologia · Tecnologia & Juventude",
    country: "EUA",
    axes: ["Saúde Mental", "Tecnologia & IA", "Educação & Cultura"],
    dayMatches: [1, 7, 8, 11],
    whyWatch:
      "Sucesso recente sobre saúde mental juvenil: analisa dados da transição da infância 'baseada no brincar' para a adolescência 'baseada no celular' a partir da década de 2010.",
    keyMomentToCite:
      "Haidt aponta quatro grandes danos do uso precoce de smartphones e redes sociais: privação do sono, fragmentação da atenção, vício social e perfeccionismo ansioso.",
    howToApply:
      "Repertório atualíssimo para ansiedade e depressão jovem, impacto de influenciadores digitais, educação sem celulares nas escolas e proteção infantil.",
    bestThemes: [
      "O impacto da ansiedade e depressão na juventude",
      "Influência das redes e influenciadores em jovens",
      "Regulação de plataformas digitais e infância",
    ],
    analyzerQuery: "A Geração Ansiosa",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-cidades-rebeldes",
    title: "Cidades Rebeldes: Do Direito à Cidade à Revolução Urbana",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2012",
    creator: "David Harvey (e Henri Lefebvre)",
    durationOrEpisodes: "~294 páginas · Geografia Urbana",
    genre: "Urbanismo · Geografia Crítica",
    country: "Reino Unido / França",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [5, 12, 14],
    whyWatch:
      "Inspirado em Henri Lefebvre (*O Direito à Cidade*), David Harvey explica como a especulação imobiliária privatiza o espaço urbano e expulsa trabalhadores para periferias sem transporte nem infraestrutura.",
    keyMomentToCite:
      "O 'direito à cidade' significa mais do que morar em um bairro distante: é o direito coletivo de moldar e usufruir da cidade com transporte digno, lazer e segurança.",
    howToApply:
      "Fundamental para mobilidade urbana, gentrificação, população em situação de rua e exposição das periferias a enchentes e eventos climáticos.",
    bestThemes: [
      "Desafios da mobilidade urbana no Brasil",
      "Direito à moradia digna e população de rua",
      "Cidades resilientes frente a eventos climáticos",
    ],
    analyzerQuery: "Direito à Cidade",
    image: BOOK_IMG_CITY,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-primavera-silenciosa",
    title: "Primavera Silenciosa",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "1962",
    creator: "Rachel Carson",
    durationOrEpisodes: "~328 páginas · Ciência Ambiental",
    genre: "Ecologia · Divulgação Científica",
    country: "EUA",
    axes: ["Meio Ambiente", "Saúde Mental", "Política & Economia"],
    dayMatches: [4, 9, 14],
    whyWatch:
      "Livro que fundou o movimento ambientalista moderno ao provar com rigor científico os danos de pesticidas industriais à biodiversidade, ao solo e à saúde humana.",
    keyMomentToCite:
      "Carson imagina uma 'primavera silenciosa' sem canto de pássaros caso o modelo produtivo continue ignorando limites ecológicos em nome do lucro imediato.",
    howToApply:
      "Excelente para economia de baixo carbono, eventos climáticos extremos, agrotóxicos/segurança alimentar e responsabilidade socioambiental.",
    bestThemes: [
      "Transição para uma economia de baixo carbono",
      "Segurança alimentar e modelo produtivo",
      "Adaptação climática e proteção ambiental",
    ],
    analyzerQuery: "Primavera Silenciosa",
    image: BOOK_IMG_GREEN,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-capitalismo-manipulatorio",
    title: "Capitalismo Manipulatório (Phishing for Phools)",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2015",
    creator: "George Akerlof e Robert Shiller (Prêmios Nobel)",
    durationOrEpisodes: "~288 páginas · Economia Comportamental",
    genre: "Economia · Psicologia do Consumo",
    country: "EUA",
    axes: ["Política & Economia", "Tecnologia & IA", "Saúde Mental"],
    dayMatches: [11, 8, 9],
    whyWatch:
      "Escrito por dois ganhadores do Nobel de Economia, desmonta a ideia de mercado perfeitamente racional mostrando como empresas exploram vieses emocionais e vícios.",
    keyMomentToCite:
      "Quando deixados sem regulação ética, mercados lucram explorando fraquezas psicológicas ('phishing') — como apostas compulsivas, ultraprocessados e crédito predatório.",
    howToApply:
      "Argumento econômico poderoso para regulação das apostas esportivas ('bets'), publicidade de ultraprocessados/obesidade e influência digital no consumo.",
    bestThemes: [
      "Apostas esportivas e jogos de azar online",
      "Obesidade e indústria alimentícia",
      "Consumo juvenil e marketing digital",
    ],
    analyzerQuery: "Capitalismo Manipulatório",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-por-uma-outra-globalizacao",
    title: "Por uma Outra Globalização (e A Urbanização Brasileira)",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2000",
    creator: "Milton Santos",
    durationOrEpisodes: "~174 páginas · Geografia Humana",
    genre: "Geografia · Pensamento Brasileiro",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Política & Economia", "Meio Ambiente"],
    dayMatches: [5, 12, 14, 2],
    whyWatch:
      "O maior geógrafo brasileiro explica a globalização como fábula, como perversidade ('cidadanias mutiladas') e como possibilidade solidária de cidades mais justas.",
    keyMomentToCite:
      "Para Milton Santos, o Brasil produziu 'cidadanias mutiladas': milhões têm obrigações na cidade, mas não acessam transporte, saneamento, tecnologia nem direitos básicos.",
    howToApply:
      "Versátil e muito bem visto pelo INEP para mobilidade urbana, moradia, exclusão digital/IA, desigualdade regional e eventos climáticos em áreas vulneráveis.",
    bestThemes: [
      "Mobilidade urbana e acesso à cidade",
      "Moradia digna e periferias brasileiras",
      "Desigualdade tecnológica e climática",
    ],
    analyzerQuery: "Milton Santos",
    image: geografiaImage,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-sobre-o-autoritarismo-brasileiro",
    title: "Sobre o Autoritarismo Brasileiro",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "2019",
    creator: "Lilia Moritz Schwarcz",
    durationOrEpisodes: "~288 páginas · História / Antropologia",
    genre: "História do Brasil · Sociologia",
    country: "Brasil",
    axes: ["Política & Economia", "Cidadania & Direitos", "Sistema Penal"],
    dayMatches: [10, 6, 5],
    whyWatch:
      "Analisa as raízes históricas brasileiras do racismo, do mandonismo político, da corrupção institucionalizada, da intolerância e da violência de Estado.",
    keyMomentToCite:
      "Schwarcz demonstra como o passado escravocrata e patrimonialista segue moldando privilégios ('você sabe com quem está falando?') e exclusão cidadã.",
    howToApply:
      "Excelente para corrupção e impunidade, violência policial/sistema penal, racismo estrutural e cultura democrática.",
    bestThemes: [
      "Combate à corrupção e privilégios públicos",
      "Herança africana e desigualdade histórica",
      "Sistema penal e direitos humanos",
    ],
    analyzerQuery: "Lilia Schwarcz",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-a-extincao-dos-dinossauros-cuidado-nao-usar",
    title: "A Distinção (e O Poder Simbólico / Capital Cultural)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1979 / 1989",
    creator: "Pierre Bourdieu",
    durationOrEpisodes: "Clássico Sociológico",
    genre: "Sociologia",
    country: "França",
    axes: ["Educação & Cultura", "Cidadania & Direitos", "Política & Economia"],
    dayMatches: [7, 3, 5],
    whyWatch:
      "Define 'capital cultural' e 'violência simbólica', mostrando como a escola e a cultura legitimam desigualdades de classe quando tratam privilégios herdados como 'mérito natural'.",
    keyMomentToCite:
      "Quem não herda acesso precoce a livros, cinema e linguagem culta enfrenta uma barreira invisível ('violência simbólica') mascarada de igualdade de oportunidades.",
    howToApply:
      "Imprescindível para leitura na juventude, democratização da cultura/cinema, acesso à universidade e inclusão de minorias.",
    bestThemes: [
      "Importância da leitura na formação crítica",
      "Democratização do acesso à cultura e ao cinema",
      "Desigualdade educacional e inclusão",
    ],
    analyzerQuery: "Pierre Bourdieu",
    image: BOOK_IMG_SHELF,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-genocidio-negro-abdias",
    title: "O Genocídio do Negro Brasileiro",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1978",
    creator: "Abdias do Nascimento",
    durationOrEpisodes: "~224 páginas · Sociologia / História",
    genre: "Pensamento Negro Brasileiro",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Sistema Penal", "Educação & Cultura"],
    dayMatches: [6, 7, 5],
    whyWatch:
      "Obra histórica do ativista e intelectual Abdias do Nascimento desmontando o mito da 'democracia racial' e denunciando o apagamento da cultura africana no Brasil.",
    keyMomentToCite:
      "Critica a falsa ideia de harmonia racial pós-abolição, revelando como políticas de embranquecimento, exclusão escolar e violência policial mantiveram desigualdades.",
    howToApply:
      "Repertório de alto rigor acadêmico para herança africana no Brasil, racismo estrutural, sistema carcerário e valorização das religiões e culturas afro-brasileiras.",
    bestThemes: [
      "Desafios para a valorização da herança africana",
      "Sistema carcerário e seletividade penal",
      "Combate ao racismo institucional",
    ],
    analyzerQuery: "Abdias do Nascimento",
    image: BOOK_IMG_OPEN,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-cidades-para-pessoas",
    title: "Cidades para Pessoas",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2010",
    creator: "Jan Gehl",
    durationOrEpisodes: "~280 páginas · Urbanismo",
    genre: "Arquitetura & Urbanismo",
    country: "Dinamarca",
    axes: ["Cidadania & Direitos", "Meio Ambiente", "Saúde Mental"],
    dayMatches: [12, 13, 14, 3],
    whyWatch:
      "Base prática para propostas de intervenção urbana: defende cidades projetadas para a escala humana (calçadas acessíveis, ciclovias, praças e transporte ativo), não só carros.",
    keyMomentToCite:
      "Gehl mostra como calçadas largas, áreas verdes e transporte público integrado reduzem emissões de carbono e promovem saúde física e convívio de idosos e PCDs.",
    howToApply:
      "Perfeito tanto em D2 quanto na Proposta de Intervenção (C5) de mobilidade urbana, economia verde, acessibilidade e envelhecimento ativo.",
    bestThemes: [
      "Desafios da mobilidade urbana no Brasil",
      "Acessibilidade para PCDs e população idosa",
      "Economia de baixo carbono nas cidades",
    ],
    analyzerQuery: "Jan Gehl",
    image: BOOK_IMG_CITY,
    fallbackImage: geografiaImage,
  },
  {
    id: "book-o-suicidio-durkheim",
    title: "O Suicídio (e Da Divisão do Trabalho Social)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1897",
    creator: "Émile Durkheim",
    durationOrEpisodes: "Clássico Sociológico",
    genre: "Sociologia Clássica",
    country: "França",
    axes: ["Saúde Mental", "Política & Economia", "Cidadania & Direitos"],
    dayMatches: [1, 10, 11, 6],
    whyWatch:
      "Prova sociológica de que fenômenos tidos como puramente individuais têm causas sociais profundas ('fato social' e 'anomia' — ausência de coesão e regulação social).",
    keyMomentToCite:
      "O conceito de 'anomia social': quando instituições perdem capacidade de integrar cidadãos e impor normas claras, cresce a desorientação coletiva e o adoecimento.",
    howToApply:
      "Forte para ansiedade/depressão juvenil, anomia das redes e apostas online, corrupção política (enfraquecimento de normas) e reincidência criminal.",
    bestThemes: [
      "Ansiedade e depressão na juventude brasileira",
      "Corrupção e crise normativa institucional",
      "Impacto das apostas online e falta de regulação",
    ],
    analyzerQuery: "Émile Durkheim",
    image: BOOK_IMG_SHELF,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-discurso-sobre-a-desigualdade",
    title: "A República (e Ética a Nicômaco — Justiça & Bem Comum)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "Antiguidade Clássica",
    creator: "Platão / Aristóteles",
    durationOrEpisodes: "Clássicos da Filosofia Grega",
    genre: "Filosofia Política Clássica",
    country: "Grécia Antiga",
    axes: ["Política & Economia", "Educação & Cultura", "Cidadania & Direitos"],
    dayMatches: [10, 7, 9, 12],
    whyWatch:
      "Funda a reflexão ocidental sobre política orientada ao bem comum: Aristóteles define a política como busca pela justiça distributiva e vida digna na pólis.",
    keyMomentToCite:
      "Em *Ética a Nicômaco*, a verdadeira justiça consiste em dar a cada cidadão o necessário à dignidade coletiva, evitando excessos e faltas ('justa medida').",
    howToApply:
      "Excelente contraste inicial para ética na política, desigualdade de renda, mobilidade/acesso à pólis e equilíbrio entre consumo e saúde.",
    bestThemes: [
      "Combate à corrupção na política brasileira",
      "Acesso equânime à cidade e cidadania",
      "Equilíbrio alimentar e consumo consciente",
    ],
    analyzerQuery: "Aristóteles",
    image: BOOK_IMG_STACK,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-sobre-o-trabalho-e-capital-marx",
    title: "O Capital (Alienação e Fetichismo da Mercadoria)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1867",
    creator: "Karl Marx",
    durationOrEpisodes: "Clássico Econômico-Filosófico",
    genre: "Economia Política · Sociologia",
    country: "Alemanha",
    axes: ["Política & Economia", "Tecnologia & IA", "Cidadania & Direitos"],
    dayMatches: [2, 8, 11, 5],
    whyWatch:
      "Introduz dois conceitos muito valorizados em análises socioeconômicas: 'fetichismo da mercadoria' (relações humanas substituídas por consumo) e 'alienação do trabalho'.",
    keyMomentToCite:
      "Quando moradia, saúde ou atenção humana nas redes sociais viram meras mercadorias lucrativas, direitos fundamentais são subordinados ao capital.",
    howToApply:
      "Preciso para consumismo induzido por influenciadores, precarização do trabalho pela automação/IA, especulação imobiliária e mercado de apostas.",
    bestThemes: [
      "Consumismo juvenil e influenciadores digitais",
      "Apostas online e exploração econômica",
      "Automação por IA e precarização laboral",
    ],
    analyzerQuery: "Karl Marx",
    image: BOOK_IMG_STUDY,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-racismo-estrutural-silvio-ou-lelia",
    title: "Por um Feminismo Afro-Latino-Americano",
    format: "Livro",
    bookCategory: "Sociologia & Brasil",
    year: "1979–1994 (coletânea 2020)",
    creator: "Lélia Gonzalez",
    durationOrEpisodes: "~376 páginas · Ensaios",
    genre: "Antropologia · Sociologia Brasileira",
    country: "Brasil",
    axes: ["Cidadania & Direitos", "Educação & Cultura", "Política & Economia"],
    dayMatches: [5, 7, 13],
    whyWatch:
      "Lélia Gonzalez cunhou conceitos geniais como 'pretuguês' (influência africana no português do Brasil) e analisou a invisibilidade da trabalhadora doméstica e cuidadora negra.",
    keyMomentToCite:
      "Denuncia como a herança da 'mucama' colonial permanece naturalizada na sobrecarga não reconhecida de mulheres negras no trabalho de cuidado.",
    howToApply:
      "Obra brasileira fortíssima para valorização da herança africana, língua/cultura nacional e trabalho invisível de cuidado feminino.",
    bestThemes: [
      "Invisibilidade do trabalho de cuidado da mulher",
      "Valorização da herança africana e cultural",
      "Desigualdade racial e cidadania",
    ],
    analyzerQuery: "Lélia Gonzalez",
    image: BOOK_IMG_WRITING,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-o-mundo-assombrado-pelos-demonios",
    title: "O Mundo Assombrado pelos Demônios",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "1995",
    creator: "Carl Sagan",
    durationOrEpisodes: "~512 páginas · Divulgação Científica",
    genre: "Ciência · Pensamento Crítico",
    country: "EUA",
    axes: ["Educação & Cultura", "Tecnologia & IA", "Meio Ambiente"],
    dayMatches: [2, 4, 7, 14],
    whyWatch:
      "Clássico mundial sobre a importância do pensamento científico frente a pseudociências, negacionismo climático, desinformação e falta de educação crítica.",
    keyMomentToCite:
      "Sagan alerta para o perigo de uma sociedade altamente dependente de tecnologia e ciência em que quase ninguém entende como ciência e tecnologia funcionam.",
    howToApply:
      "Excelente para negacionismo ambiental, alfabetização científica e leitura na escola, combate a deepfakes/fake news e saúde pública.",
    bestThemes: [
      "Adaptação climática e combate ao negacionismo",
      "Importância da leitura e educação científica",
      "Regulação de IA e desinformação digital",
    ],
    analyzerQuery: "Carl Sagan",
    image: BOOK_IMG_STUDY,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-teoria-da-justica-rawls",
    title: "Uma Teoria da Justiça (Véu da Ignorância)",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1971",
    creator: "John Rawls",
    durationOrEpisodes: "~600 páginas · Filosofia Política",
    genre: "Filosofia Jurídica e Política",
    country: "EUA",
    axes: ["Política & Economia", "Cidadania & Direitos"],
    dayMatches: [3, 5, 10, 12, 13],
    whyWatch:
      "Introduz o famoso experimento mental do 'Véu da Ignorância': regras sociais só são justas se aceitas por quem não sabe em qual posição social vai nascer.",
    keyMomentToCite:
      "Sob o 'véu da ignorância', qualquer pessoa exigiria políticas firmes de inclusão para PCDs, moradia digna, previdência segura e combate à corrupção.",
    howToApply:
      "Repertório refinado para sustentar equidade (tratar desigualmente os desiguais para compensar desvantagens) e justiça social.",
    bestThemes: [
      "Inclusão de pessoas com deficiência",
      "Previdência, moradia e proteção aos vulneráveis",
      "Ética pública e justiça distributiva",
    ],
    analyzerQuery: "John Rawls",
    image: constituicaoImage,
    fallbackImage: BOOK_IMG_SHELF,
  },
  {
    id: "book-a-fome-na-era-do-excesso-ou-hobbes-locke",
    title: "Segundo Tratado sobre o Governo Civil",
    format: "Livro",
    bookCategory: "Filosofia & Política",
    year: "1689",
    creator: "John Locke",
    durationOrEpisodes: "~180 páginas · Filosofia Política",
    genre: "Filosofia Contratualista",
    country: "Inglaterra",
    axes: ["Política & Economia", "Cidadania & Direitos"],
    dayMatches: [5, 10, 12, 14],
    whyWatch:
      "Define o papel mínimo e obrigatório do Estado no pacto contratualista: proteger direitos fundamentais (vida, segurança, dignidade) mediante leis legítimas.",
    keyMomentToCite:
      "Locke estabelece que os cidadãos cedem parte de sua liberdade ao Estado em troca da tutela efetiva dos direitos naturais e da segurança coletiva.",
    howToApply:
      "Citação precisa e concisa para cobrança de responsabilidade governamental em saúde, moradia, segurança pública e prevenção de desastres.",
    bestThemes: [
      "Dever estatal frente a eventos climáticos e moradia",
      "Corrupção como violação da confiança civil",
      "Segurança e garantias constitucionais",
    ],
    analyzerQuery: "John Locke",
    image: constituicaoImage,
    fallbackImage: BOOK_IMG_SHELF,
  },
  {
    id: "book-o-livro-das-emoes-nise",
    title: "Imagens do Inconsciente (e o legado de Nise da Silveira)",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "1981",
    creator: "Nise da Silveira",
    durationOrEpisodes: "~340 páginas · Psiquiatria Humanizada",
    genre: "Saúde Mental · Ciência Brasileira",
    country: "Brasil",
    axes: ["Saúde Mental", "Cidadania & Direitos"],
    dayMatches: [1, 13],
    whyWatch:
      "A psiquiatra alagoana Nise da Silveira revolucionou a saúde mental brasileira ao rejeitar eletrochoques e lobotomia, defendendo arte, afeto e acolhimento humanizado.",
    keyMomentToCite:
      "No hospital do Engenho de Dentro (RJ), provou que o vínculo afetivo e a expressão artística reintegram pacientes antes isolados por manicômios.",
    howToApply:
      "Repertório nacional emocionante e legítimo para reforma psiquiátrica, fortalecimento dos CAPS/RAPS e fim do estigma às doenças mentais.",
    bestThemes: [
      "Estigma associado às doenças mentais",
      "Ansiedade, depressão e saúde mental no SUS",
      "Acolhimento humanizado na saúde pública",
    ],
    analyzerQuery: "Nise da Silveira",
    image: BOOK_IMG_MIND,
    fallbackImage: constituicaoImage,
  },
  {
    id: "book-21-licoes-harari",
    title: "21 Lições para o Século 21",
    format: "Livro",
    bookCategory: "Tecnologia, Saúde & Ciência",
    year: "2018",
    creator: "Yuval Noah Harari",
    durationOrEpisodes: "~432 páginas · Ensaio Contemporâneo",
    genre: "História · Tecnologia & Futuro",
    country: "Israel",
    axes: ["Tecnologia & IA", "Meio Ambiente", "Educação & Cultura"],
    dayMatches: [2, 4, 7, 8],
    whyWatch:
      "Sintetiza os grandes dilemas da nossa década: disrupção tecnológica da IA no emprego, colapso ecológico, epidemia de fake news e crise de sentido.",
    keyMomentToCite:
      "Harari alerta sobre o risco de a automação por Inteligência Artificial criar uma 'classe inútil' de trabalhadores sem requalificação educacional.",
    howToApply:
      "Ótimo para regulação de IA, transformação do mercado de trabalho, pós-verdade/desinformação e cooperação global contra mudanças climáticas.",
    bestThemes: [
      "Regulação da Inteligência Artificial no Brasil",
      "Futuro da educação e leitura crítica",
      "Economia de baixo carbono e crise climática",
    ],
    analyzerQuery: "Yuval Noah Harari",
    image: BOOK_IMG_TECH,
    fallbackImage: constituicaoImage,
  },
];
