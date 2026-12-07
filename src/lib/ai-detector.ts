export interface WritingTelemetry {
  pasteAttempts: number;
  pastedChars: number;
  largeInsertChars: number;
  typedChars: number;
  backspaces: number;
  tabSwitches: number;
  startedAt: number | null;
  submittedAt?: number | undefined;
}

export interface AiDetectionSignal {
  label: string;
  severity: "alto" | "medio" | "baixo";
  detail: string;
}

export type ForensicClassification =
  | "Humano Autoral"
  | "Humano com Modelo Pronto"
  | "Híbrido (IA + Edição Humana)"
  | "Forte Indício de IA";

export interface ForensicEvidence {
  excerpt: string;
  explanation: string;
  type: "ia" | "modelo_pronto" | "humano";
}

export interface ForensicAxisScores {
  lexicalPredictability: number; // 0 a 10 (quanto maior, mais previsível / cara de LLM)
  repertoireAuthenticity: number; // 0 a 10 (quanto maior, mais genérico/enlatado)
  argumentativeDepth: number; // 0 a 10 (quanto maior, mais superficialidade polida)
  interventionSpecificity: number; // 0 a 10 (quanto maior, mais genérica/simétrica na C5)
  humanizerTrace: number; // 0 a 10 (quanto maior, mais sinais de parafraseador/humanizador)
}

export interface ForensicTechnicalAnalysis {
  burstiness: string;
  lexicalPatterns: string;
  repertoireAuthenticity: string;
}

export interface AiDetectionReport {
  aiProbability: number; // 0 a 100
  templateProbability: number; // 0 a 100 (Modelo Pronto / Plágio)
  classification: ForensicClassification;
  verdict: "humano" | "suspeito" | "provavel_ia";
  blocked: boolean;
  summary: string;
  signals: AiDetectionSignal[];
  flaggedExcerpts: string[];
  axisScores: ForensicAxisScores;
  evidences: ForensicEvidence[];
  technicalAnalysis: ForensicTechnicalAnalysis;
  verificationQuestions: string[];
  telemetrySummary?: {
    pasteAttempts: number;
    largeInsertPercent: number;
    writingSeconds: number;
    wordsPerMinute: number;
  };
}

// ─── 1. ARTEFATOS EXPLÍCITOS DE CHAT DE IA ───────────────────────────────────

const CHAT_ARTIFACT_PATTERNS: Array<{ rgx: RegExp; label: string }> = [
  {
    rgx: /\b(claro!?\s+aqui\s+est[áa]|certamente!?\s+segue|com\s+certeza,?\s+posso|espero\s+que\s+(esta|essa)\s+reda[çc][ãa]o|se\s+precisar\s+de\s+ajustes)\b/i,
    label: "Saudação/encerramento típico de chat de IA",
  },
  { rgx: /\*\*[^*\n]{3,60}\*\*/, label: "Formatação Markdown (**negrito**) de chat de IA" },
  { rgx: /^#{1,3}\s+\S/m, label: "Cabeçalho Markdown (#) típico de saída de IA" },
  { rgx: /^\s*[-•*]\s+\*\*[^*\n]+\*\*:/m, label: "Lista estruturada em tópicos no padrão de IA" },
  {
    rgx: /\b(t[íi]tulo\s+sugerido|introdu[çc][ãa]o:|desenvolvimento\s*[12]:|conclus[ãa]o:)\b/i,
    label: "Rótulos estruturais explícitos de modelo gerado por IA",
  },
];

// ─── 2. PADRÕES LEXICAIS DE LLM EM PORTUGUÊS (EIXO 1) ─────────────────────────
// Obs.: Conectivos padrão do ENEM ("Ademais", "Portanto", "Sob essa ótica") NÃO são penalizados sozinhos.

const AI_PHRASE_PATTERNS: Array<{ rgx: RegExp; weight: number; phrase: string }> = [
  { rgx: /\bcen[áa]rio\s+(contempor[âa]neo|atual|multifacetado|complexo)\b/gi, weight: 8, phrase: "cenário contemporâneo/multifacetado" },
  { rgx: /\bno\s+cen[áa]rio\s+contempor[âa]neo\b/gi, weight: 9, phrase: "no cenário contemporâneo" },
  { rgx: /\bquest[ãa]o\s+(complexa|multifacetada|intr[íi]nseca)\b/gi, weight: 8, phrase: "questão complexa/multifacetada" },
  { rgx: /\bdesempenha[rm]?\s+um\s+papel\s+(fundamental|crucial|essencial|vital)\b/gi, weight: 10, phrase: "desempenha um papel fundamental/crucial" },
  { rgx: /\bpilar\s+fundamental\b/gi, weight: 9, phrase: "pilar fundamental" },
  { rgx: /\btecido\s+social\b/gi, weight: 8, phrase: "tecido social" },
  { rgx: /\b[ée]\s+(imperativo|imprescind[íi]vel|indispens[áa]vel)\s+(destacar|ressaltar|que)\b/gi, weight: 7, phrase: "é imperativo/imprescindível destacar/que" },
  { rgx: /\bmitigar\s+(os\s+)?(impactos|efeitos|danos|desafios|problemas)\b/gi, weight: 9, phrase: "mitigar os impactos/efeitos" },
  { rgx: /\bfomentar\s+(a\s+|o\s+)?(conscientiza[çc][ãa]o|debate|di[áa]logo|inclus[ãa]o|educa[çc][ãa]o)\b/gi, weight: 8, phrase: "fomentar a conscientização/inclusão" },
  { rgx: /\bsociedade\s+mais\s+(justa|igualit[áa]ria|equitativa|inclusiva|sustent[áa]vel)\s+e\s+(justa|igualit[áa]ria|equitativa|inclusiva|sustent[áa]vel|pr[óo]spera|harm[ôo]nica)\b/gi, weight: 12, phrase: "sociedade mais justa e igualitária/equitativa" },
  { rgx: /\bfuturo\s+mais\s+(justo|sustent[áa]vel|promissor|inclusivo|equitativo|pr[óo]spero)\b/gi, weight: 11, phrase: "futuro mais justo/promissor" },
  { rgx: /\bem\s+suma,\s*[ée]\s*(imperativo|evidente|crucial|necess[áa]rio|fundamental)\b/gi, weight: 9, phrase: "em suma, é imperativo/evidente" },
  { rgx: /\bem\s+[úu]ltima\s+an[áa]lise\b/gi, weight: 7, phrase: "em última análise" },
  { rgx: /\bpor\s+fim,?\s+mas\s+n[ãa]o\s+menos\s+importante\b/gi, weight: 14, phrase: "por fim, mas não menos importante" },
  { rgx: /\bnesse\s+contexto,\s*[ée]\s+(crucial|fundamental|imperativo|indispens[áa]vel)\b/gi, weight: 9, phrase: "nesse contexto, é crucial/imperativo" },
  { rgx: /\babordagem\s+(hol[íi]stica|multifacetada|abrangente|integrada)\b/gi, weight: 12, phrase: "abordagem holística/multifacetada" },
  { rgx: /\b(multifacetad[ao]s?|intr[íi]nsec[ao]s?|catalisador(a|es)?|paradigma|hol[íi]stic[ao]|equitativ[ao]s?)\b/gi, weight: 6, phrase: "vocabulário típico de LLMs" },
  { rgx: /\bn[ãa]o\s+(apenas|somente|s[óo])[^.!?]{5,65}\bmas\s+tamb[ée]m\b/gi, weight: 6, phrase: "estrutura simétrica 'não apenas..., mas também'" },
  { rgx: /\b(exacerba|perpetua|reverbera|delineia|corrobora|evidencia-se|torna-se\s+imperativo|faz-se\s+mister|urge\s+que)\b/gi, weight: 5, phrase: "verbos recorrentes em textos sintéticos" },
  { rgx: /\b(esfor[çc]o\s+conjunto|a[çc][ãa]o\s+conjunta|sinergia\s+entre)\b/gi, weight: 8, phrase: "esforço conjunto / sinergia entre" },
  { rgx: /\bsomente\s+assim\s+(ser[áa]\s+poss[íi]vel|poderemos|conseguiremos)\b/gi, weight: 8, phrase: "somente assim será possível" },
  { rgx: /\bconstruir\s+um\s+(pa[íi]s|mundo|futuro|brasil)\s+mais\b/gi, weight: 8, phrase: "construir um futuro/país mais..." },
];

// ─── 3. MODELOS PRONTOS / ESQUELETOS CORINGA DE INTERNET (EIXO 2) ─────────────

const TEMPLATE_SKELETON_PATTERNS: Array<{ rgx: RegExp; weight: number; label: string }> = [
  { rgx: /\bcidad[ãa]o\s+de\s+papel\b/i, weight: 18, label: "Repertório coringa clássico ('Cidadão de Papel', de Gilberto Dimenstein)" },
  { rgx: /\butopia\b[^.!?]{0,60}\bthomas\s+more\b|\bthomas\s+more\b[^.!?]{0,60}\butopia\b/i, weight: 20, label: "Esqueleto pronto com 'Utopia', de Thomas More" },
  { rgx: /\bmodernidade\s+l[íi]quida\b|\bzygmunt\s+bauman\b/i, weight: 14, label: "Uso genérico de 'Modernidade Líquida' / Zygmunt Bauman" },
  { rgx: /\bconstitui[çc][ãa]o\s+federal\s+de\s+1988\b[^.!?]{0,80}\b(na\s+pr[áa]tica|lacuna|teoria|garantida\s+no\s+papel|n[ãa]o\s+se\s+efetiva)\b/i, weight: 16, label: "Fórmula pronta de contraste 'Constituição na teoria vs. prática'" },
  { rgx: /\bhistoricamente,\s*o\s+brasil\s+enfrenta\s+dificuldades\b/i, weight: 18, label: "Abertura coringa genérica ('Historicamente, o Brasil enfrenta dificuldades...')" },
  { rgx: /\b(neglig[êe]ncia\s+(governamental|estatal)|inoper[âa]ncia\s+do\s+estado|silenciamento\s+midi[áa]tico|apatia\s+(social|coletiva))\b/i, weight: 10, label: "Tese binária padrão de modelo pronto (Estado omisso + apatia/mídia)" },
  { rgx: /\bdiante\s+(disso|desse\s+cen[áa]rio),\s*[ée]\s+(imperativo|fundamental|necess[áa]rio)\s+analisar\s+(as\s+ra[íi]zes|os\s+fatores|os\s+entraves)\b/i, weight: 14, label: "Fechamento coringa de introdução de modelo pronto" },
  { rgx: /\b(escola\s+de\s+frankfurt|adorno\s+e\s+horkheimer|ind[úu]stria\s+cultural)\b[^.!?]{0,60}\bmassa\b/i, weight: 10, label: "Citação coringa de Indústria Cultural" },
  { rgx: /\bmarginaliza[çc][ãa]o\b[^.!?]{0,50}\bvisibilidade\b/i, weight: 8, label: "Eixo discursivo genérico de 'invisibilidade e marginalização'" },
  { rgx: /\b(o\s+estado\s+tem\s+o\s+dever|cabe\s+ao\s+governo\s+federal,?\s+por\s+meio\s+do\s+minist[ée]rio)\b/i, weight: 8, label: "Fórmula padrão de fechamento interventivo" },
];

// ─── 4. PROPOSTA DE INTERVENÇÃO GENÉRICA (EIXO 4) ────────────────────────────

const VAGUE_C5_PATTERNS: Array<{ rgx: RegExp; weight: number; label: string }> = [
  { rgx: /\bimplementar\s+pol[íi]ticas\s+p[úu]blicas\s+(eficazes|efetivas|abrangentes)\b/gi, weight: 12, label: "Fórmula vaga: 'implementar políticas públicas eficazes'" },
  { rgx: /\bconscientizar\s+a\s+popula[çc][ãa]o\s+(por\s+meio\s+de|atrav[ée]s\s+de)\s+campanhas\b/gi, weight: 11, label: "Meio genérico de C5: 'conscientizar por meio de campanhas'" },
  { rgx: /\bpor\s+meio\s+de\s+investimentos\s+(massivos|direcionados|em\s+educa[çc][ãa]o)\b/gi, weight: 8, label: "Meio genérico sem detalhamento operacional" },
  { rgx: /\bpara\s+que\s+o\s+brasil\s+(possa|consiga)\s+alcan[çc]ar\b/gi, weight: 7, label: "Finalidade vaga sem impacto concreto no problema" },
  { rgx: /\bgarantir\s+a\s+(cidadania\s+plena|dignidade\s+humana|harmonia\s+social)\b/gi, weight: 8, label: "Finalidade clichê recorrente em LLMs/modelos prontos" },
];

// ─── 5. RASTREIO DE HUMANIZADORES / PARAFRASEADORES (EIXO 5) ─────────────────

const HUMANIZER_RARE_SYNONYMS: Array<{ rgx: RegExp; weight: number; label: string }> = [
  { rgx: /\bsubstancialmente\b/gi, weight: 7, label: "Advérbio típico de parafraseador ('substancialmente')" },
  { rgx: /\bhodiernamente\b/gi, weight: 8, label: "Rebuscamento artificial comum em parafraseadores ('hodiernamente')" },
  { rgx: /\bmormente\b/gi, weight: 8, label: "Troca lexical artificial ('mormente')" },
  { rgx: /\bsobremaneira\b/gi, weight: 8, label: "Uso rebuscado de parafraseador ('sobremaneira')" },
  { rgx: /\bconsubstancia(-se)?\b/gi, weight: 9, label: "Verbo rebuscado típico de humanizador ('consubstancia')" },
  { rgx: /\bdepreende-se\b/gi, weight: 5, label: "Expressão formalizada em excesso ('depreende-se')" },
  { rgx: /\bdestarte\b/gi, weight: 6, label: "Conector arcaico frequente em reescritores ('destarte')" },
  { rgx: /\boutrossim\b/gi, weight: 5, label: "Uso repetitivo/deslocado de 'outrossim'" },
  { rgx: /\bprec[íi]puo\b/gi, weight: 7, label: "Adjetivo raro usado para burlar detectores ('precípuo')" },
  { rgx: /\binexor[áa]vel\b/gi, weight: 7, label: "Vocabulário hiperbólico típico de reescrita ('inexorável')" },
];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function extractSnippet(text: string, index: number, length: number): string {
  const start = Math.max(0, index - 24);
  const end = Math.min(text.length, index + length + 36);
  let snippet = text.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) snippet = "…" + snippet;
  if (end < text.length) snippet = snippet + "…";
  return snippet;
}

function getSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.split(/\s+/).filter(Boolean).length >= 4);
}

function getParagraphs(text: string): string[] {
  return text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.split(/\s+/).filter(Boolean).length >= 12);
}

function stdDev(values: number[]): number {
  if (values.length < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values.reduce((acc, v) => acc + (v - mean) ** 2, 0) / values.length;
  return Math.sqrt(variance);
}

function clamp10(v: number): number {
  return Math.max(0, Math.min(10, Math.round(v)));
}

function detectReferencedRepertoires(text: string): string[] {
  const catalog: Array<{ rgx: RegExp; name: string }> = [
    { rgx: /\bbauman\b|\bmodernidade\s+l[íi]quida\b/i, name: "Zygmunt Bauman / Modernidade Líquida" },
    { rgx: /\bconstitui[çc][ãa]o\s+federal\b|\bcarta\s+magna\b|\b1988\b/i, name: "Constituição Federal de 1988" },
    { rgx: /\bdimenstein\b|\bcidad[ãa]o\s+de\s+papel\b/i, name: "Gilberto Dimenstein (Cidadão de Papel)" },
    { rgx: /\bbyung-chul\s+han\b|\bsociedade\s+do\s+cansa[çc]o\b/i, name: "Byung-Chul Han (Sociedade do Cansaço)" },
    { rgx: /\bfoucault\b|\bvigiar\s+e\s+punir\b|\bmicrof[íi]sica\b/i, name: "Michel Foucault" },
    { rgx: /\bdurkheim\b|\bfato\s+social\b|\banomia\b/i, name: "Émile Durkheim" },
    { rgx: /\bhannah\s+arendt\b|\bbanalidade\s+do\s+mal\b/i, name: "Hannah Arendt" },
    { rgx: /\bpaulo\s+freire\b|\bpedagogia\b/i, name: "Paulo Freire" },
    { rgx: /\bthomas\s+more\b|\butopia\b/i, name: "Thomas More (Utopia)" },
    { rgx: /\barist[óo]teles\b/i, name: "Aristóteles" },
    { rgx: /\bkant\b/i, name: "Immanuel Kant" },
    { rgx: /\brawls\b/i, name: "John Rawls" },
    { rgx: /\bhobbes\b|\bleviat[ãa]\b/i, name: "Thomas Hobbes" },
    { rgx: /\brousseau\b|\bcontrato\s+social\b/i, name: "Jean-Jacques Rousseau" },
    { rgx: /\bbourdieu\b|\bviol[êe]ncia\s+simb[óo]lica\b/i, name: "Pierre Bourdieu" },
    { rgx: /\b1984\b|\bgeorge\s+orwell\b/i, name: "George Orwell (1984)" },
    { rgx: /\brevolu[çc][ãa]o\s+industrial\b/i, name: "Revolução Industrial" },
    { rgx: /\brevolu[çc][ãa]o\s+francesa\b/i, name: "Revolução Francesa" },
    { rgx: /\bibge\b|\bipea\b|\boms\b|\bonu\b|\bunicef\b/i, name: "dados institucionais (IBGE/ONU/OMS)" },
  ];

  return catalog.filter((c) => c.rgx.test(text)).map((c) => c.name);
}

function buildVerificationQuestions(text: string, repertoires: string[], paragraphs: string[]): string[] {
  const questions: string[] = [];

  if (repertoires.length > 0) {
    questions.push(
      `Você citou ${repertoires[0]} no texto: qual é exatamente a relação entre esse conceito/obra e o recorte específico do tema desta redação?`,
    );
  } else {
    questions.push(
      "Qual foi a fonte ou o fato concreto do cotidiano brasileiro que embasou o argumento do seu Desenvolvimento 1?",
    );
  }

  const lastPara = paragraphs[paragraphs.length - 1] || text.slice(-260);
  const agentMatch = lastPara.match(/\b(minist[ée]rio\s+[a-záéíóúâêôãõç\s]{3,35}|governo\s+federal|poder\s+(legislativo|executivo)|escolas?|estado)\b/i);
  if (agentMatch) {
    questions.push(
      `Na conclusão você apontou "${agentMatch[0].trim()}" como agente: como essa ação funcionaria na prática no dia a dia sem depender apenas de campanhas genéricas?`,
    );
  } else {
    questions.push(
      "Explique com suas próprias palavras, em uma frase direta, a tese central que você defendeu entre o primeiro e o segundo desenvolvimento.",
    );
  }

  return questions.slice(0, 2);
}

/**
 * Auditor Forense Linguístico para redações ENEM (INEP).
 * Aplica rigorosamente a Regra Anti-Falso Positivo: formalidade, conectivos padrão
 * ("Portanto", "Ademais", "Sob essa ótica") e 4 parágrafos NÃO penalizam o aluno.
 */
export function analyzeAiAuthorship(
  essayText: string,
  telemetry?: WritingTelemetry | null,
): AiDetectionReport {
  const text = essayText.trim();
  const words = text.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const charCount = text.length;

  const signals: AiDetectionSignal[] = [];
  const evidences: ForensicEvidence[] = [];
  const flaggedExcerpts: string[] = [];

  let aiScore = 0;
  let templateScore = 0;

  // Eixos 0–10
  let lexicalAxis = 0;
  let repertoireAxis = 0;
  let depthAxis = 0;
  let c5Axis = 0;
  let humanizerAxis = 0;

  // ── 1. ARTEFATOS EXPLÍCITOS DE CHAT DE IA ──
  for (const rule of CHAT_ARTIFACT_PATTERNS) {
    const m = text.match(rule.rgx);
    if (m && m.index !== undefined) {
      aiScore += 55;
      lexicalAxis += 6;
      const snippet = extractSnippet(text, m.index, m[0].length);
      signals.push({
        label: rule.label,
        severity: "alto",
        detail: "O texto contém marcas diretas de resposta copiada de assistente de IA.",
      });
      flaggedExcerpts.push(snippet);
      evidences.push({
        excerpt: snippet,
        explanation: `Artefato direto de interface de chat/LLM (${rule.label.toLowerCase()}), incompatível com escrita manual em folha de redação.`,
        type: "ia",
      });
    }
  }

  const zeroWidthMatches = (text.match(/[\u200B-\u200D\uFEFF]/g) || []).length;
  if (zeroWidthMatches >= 2) {
    aiScore += 30;
    humanizerAxis += 4;
    signals.push({
      label: "Caracteres invisíveis de cópia digital",
      severity: "alto",
      detail: `Foram detectados ${zeroWidthMatches} caracteres invisíveis frequentemente inseridos ao copiar texto externo.`,
    });
  }

  const emDashCount = (text.match(/—/g) || []).length;
  if (emDashCount >= 4) {
    aiScore += Math.min(18, emDashCount * 4);
    lexicalAxis += 2;
    signals.push({
      label: "Uso incomum de travessões tipográficos (—)",
      severity: "medio",
      detail: `Foram encontrados ${emDashCount} travessões longos, marca frequente em textos gerados automaticamente.`,
    });
  }

  // ── 2. TELEMETRIA COMPORTAMENTAL DE ESCRITA ──
  let telemetrySummary: AiDetectionReport["telemetrySummary"];

  if (telemetry && charCount >= 60) {
    const now = telemetry.submittedAt || Date.now();
    const writingSeconds = telemetry.startedAt
      ? Math.max(1, Math.round((now - telemetry.startedAt) / 1000))
      : 0;
    const wordsPerMinute = writingSeconds > 0 ? Math.round((wordCount / writingSeconds) * 60) : 0;
    const largeInsertPercent = Math.min(
      100,
      Math.round(((telemetry.largeInsertChars + telemetry.pastedChars) / Math.max(1, charCount)) * 100),
    );

    telemetrySummary = {
      pasteAttempts: telemetry.pasteAttempts,
      largeInsertPercent,
      writingSeconds,
      wordsPerMinute,
    };

    if (largeInsertPercent >= 45 && charCount >= 140) {
      aiScore += 62;
      templateScore += 42;
      signals.push({
        label: "Texto inserido em bloco (não digitado)",
        severity: "alto",
        detail: `${largeInsertPercent}% do texto entrou de uma só vez, sem digitação progressiva no laboratório.`,
      });
    } else if (largeInsertPercent >= 20 && charCount >= 140) {
      aiScore += 28;
      templateScore += 22;
      signals.push({
        label: "Trechos inseridos em bloco",
        severity: "medio",
        detail: `${largeInsertPercent}% da redação foi inserida em saltos grandes em vez de digitada normalmente.`,
      });
    }

    if (telemetry.pasteAttempts >= 2) {
      aiScore += Math.min(32, telemetry.pasteAttempts * 11);
      templateScore += Math.min(30, telemetry.pasteAttempts * 10);
      signals.push({
        label: "Tentativas de colagem registradas",
        severity: telemetry.pasteAttempts >= 3 ? "alto" : "medio",
        detail: `Foram bloqueadas ${telemetry.pasteAttempts} tentativas de colar texto externo durante esta redação.`,
      });
    }

    if (wordCount >= 90 && writingSeconds > 0 && wordsPerMinute >= 145) {
      aiScore += 48;
      signals.push({
        label: "Velocidade incompatível com redação autoral",
        severity: "alto",
        detail: `${wordCount} palavras produzidas em ${writingSeconds}s (~${wordsPerMinute} pal/min), muito acima da escrita humana espontânea.`,
      });
    } else if (wordCount >= 120 && writingSeconds > 0 && wordsPerMinute >= 105 && telemetry.backspaces <= 2) {
      aiScore += 22;
      signals.push({
        label: "Digitação muito rápida sem revisões",
        severity: "medio",
        detail: `Velocidade de ~${wordsPerMinute} palavras/min com quase nenhuma correção durante a escrita.`,
      });
    }

    if (charCount >= 400 && telemetry.typedChars >= 300 && telemetry.backspaces <= 2) {
      aiScore += 16;
      signals.push({
        label: "Ausência de pausas e reescritas humanas",
        severity: "medio",
        detail: "Redações autorais longas costumam ter reescritas e apagamentos ao longo do raciocínio.",
      });
    }

    if (telemetry.tabSwitches >= 3 && charCount >= 250) {
      aiScore += Math.min(10, telemetry.tabSwitches * 3);
      signals.push({
        label: "Trocas frequentes de aba durante a escrita",
        severity: "baixo",
        detail: `O editor perdeu foco ${telemetry.tabSwitches} vezes enquanto o texto era redigido.`,
      });
    }
  }

  // ── 3. EIXO 1: PERPLEXIDADE & PREVISIBILIDADE LEXICAL (CLICHÊS DE LLM) ──
  const matchedPhrases: string[] = [];
  let phraseScore = 0;

  for (const rule of AI_PHRASE_PATTERNS) {
    const matches = [...text.matchAll(new RegExp(rule.rgx.source, "gi"))];
    if (matches.length > 0) {
      matchedPhrases.push(rule.phrase);
      phraseScore += rule.weight * Math.min(2, matches.length);
      const first = matches[0];
      if (first && first.index !== undefined) {
        const snippet = extractSnippet(text, first.index, first[0].length);
        if (flaggedExcerpts.length < 5) flaggedExcerpts.push(snippet);
        if (evidences.length < 5) {
          evidences.push({
            excerpt: snippet,
            explanation: `Assinatura lexical recorrente de LLM (${rule.phrase}), típica de geração probabilística polida.`,
            type: "ia",
          });
        }
      }
    }
  }

  const uniquePhraseHits = matchedPhrases.length;
  lexicalAxis += Math.min(7, uniquePhraseHits * 1.15);

  if (uniquePhraseHits >= 8 || phraseScore >= 65) {
    aiScore += Math.min(68, Math.round(phraseScore * 0.82));
    signals.push({
      label: "Alta densidade de clichês típicos de LLM",
      severity: "alto",
      detail: `Foram identificados ${uniquePhraseHits} padrões lexicais de IA acumulados (${matchedPhrases.slice(0, 3).join(", ")}).`,
    });
  } else if (uniquePhraseHits >= 5 || phraseScore >= 40) {
    aiScore += Math.min(50, Math.round(phraseScore * 0.75));
    signals.push({
      label: "Padrão fraseológico sintético",
      severity: "alto",
      detail: `Acúmulo de ${uniquePhraseHits} fórmulas típicas de modelos generativos (${matchedPhrases.slice(0, 3).join(", ")}).`,
    });
  } else if (uniquePhraseHits >= 3 || phraseScore >= 24) {
    aiScore += Math.min(26, Math.round(phraseScore * 0.58));
    signals.push({
      label: "Expressões comuns em escrita automatizada",
      severity: "medio",
      detail: `Combinação de expressões previsíveis (${matchedPhrases.slice(0, 3).join(", ")}).`,
    });
  } else if (uniquePhraseHits >= 2 && phraseScore >= 16) {
    aiScore += 6;
  }

  // ── 4. BURSTINESS (RITMO E VARIABILIDADE DE FRASES E PARÁGRAFOS) ──
  const sentences = getSentences(text);
  let burstinessNote = "Variação natural entre períodos curtos e longos, compatível com ritmo humano.";

  if (sentences.length >= 6 && wordCount >= 140) {
    const sentLengths = sentences.map((s) => s.split(/\s+/).filter(Boolean).length);
    const avgLen = sentLengths.reduce((a, b) => a + b, 0) / sentLengths.length;
    const sd = stdDev(sentLengths);
    const cv = avgLen > 0 ? sd / avgLen : 1;

    if (cv < 0.22 && avgLen >= 16) {
      aiScore += 18;
      lexicalAxis += 2.5;
      burstinessNote = `Baixa variabilidade (CV=${cv.toFixed(2)}, média ${Math.round(avgLen)} pal/frase): períodos artificialmente uniformes em todo o texto.`;
      signals.push({
        label: "Ritmo de frases artificialmente uniforme (baixo burstiness)",
        severity: "medio",
        detail: "Quase todas as frases possuem exatamente a mesma extensão, padrão frequente em gerações automáticas.",
      });
    } else if (cv < 0.28 && avgLen >= 18 && uniquePhraseHits >= 3) {
      aiScore += 10;
      lexicalAxis += 1.5;
      burstinessNote = `Cadência bastante regular (CV=${cv.toFixed(2)}, média ${Math.round(avgLen)} pal/frase), próxima à simetria de LLMs.`;
    } else {
      burstinessNote = `Boa variabilidade sintática (CV=${cv.toFixed(2)}, média ${Math.round(avgLen)} pal/frase), com assimetrias naturais de escrita autoral.`;
    }
  }

  const paragraphs = getParagraphs(text);
  if (paragraphs.length >= 4 && wordCount >= 200) {
    const pLens = paragraphs.map((p) => p.split(/\s+/).filter(Boolean).length);
    const pAvg = pLens.reduce((a, b) => a + b, 0) / pLens.length;
    const pCv = pAvg > 0 ? stdDev(pLens) / pAvg : 1;

    const formulaOpenings = paragraphs.filter((p) =>
      /^(na\s+contemporaneidade|no\s+cen[áa]rio|em\s+primeiro\s+lugar|primeiramente|em\s+segundo\s+lugar|em\s+suma|diante\s+do\s+exposto)/i.test(p),
    ).length;

    if (pCv < 0.14 && formulaOpenings >= 3 && uniquePhraseHits >= 3) {
      aiScore += 14;
      depthAxis += 2;
      signals.push({
        label: "Simetria artificial entre parágrafos",
        severity: "medio",
        detail: "Todos os parágrafos têm extensão quase idêntica e aberturas mecânicas.",
      });
    } else if (pCv >= 0.22) {
      // Assimetria real entre parágrafos favorece autoria humana
      aiScore = Math.max(0, aiScore - 5);
    }
  }

  // Tríades retóricas repetitivas ("X, Y e Z")
  const triadMatches = text.match(/\b[a-záéíóúâêôãõç]{4,},\s+[a-záéíóúâêôãõç]{4,}\s+e\s+[a-záéíóúâêôãõç]{4,}\b/gi) || [];
  if (triadMatches.length >= 4 && wordCount <= 480) {
    aiScore += 10;
    lexicalAxis += 1.5;
    signals.push({
      label: "Repetição de listas triplas ('X, Y e Z')",
      severity: "baixo",
      detail: `Foram detectadas ${triadMatches.length} enumerações triplas simétricas, tique estilístico muito comum em LLMs.`,
    });
  }

  // ── 5. EIXO 2: MODELOS PRONTOS / REPERTÓRIO ENLATADO ──
  const matchedTemplates: string[] = [];
  for (const rule of TEMPLATE_SKELETON_PATTERNS) {
    const m = text.match(rule.rgx);
    if (m && m.index !== undefined) {
      matchedTemplates.push(rule.label);
      templateScore += rule.weight;
      repertoireAxis += 1.8;
      if (evidences.length < 5) {
        evidences.push({
          excerpt: extractSnippet(text, m.index, m[0].length),
          explanation: `${rule.label}: estrutura altamente replicada em redações-modelo prontas da internet.`,
          type: "modelo_pronto",
        });
      }
    }
  }

  if (matchedTemplates.length >= 3 || templateScore >= 40) {
    signals.push({
      label: "Indício de esqueleto coringa / modelo pronto",
      severity: templateScore >= 55 ? "alto" : "medio",
      detail: `Combinação de fórmulas típicas de modelos prontos (${matchedTemplates.slice(0, 2).join("; ")}).`,
    });
  }

  // ── 6. EIXO 3: PROFUNDIDADE ARGUMENTATIVA VS. SUPERFICIALIDADE POLIDA ──
  const concreteBrazilianMarkers =
    (text.match(/\b(sus|ibge|ipea|enem|prouni|fies|mec|cras|caps|estatuto\s+d[oa]|lei\s+n[º°]|constitui[çc][ãa]o|favela|periferia|escola\s+p[úu]blica|transporte\s+p[úu]blico|saneamento|sistema\s+carcer[áa]rio|redes?\s+sociais?|internet|trabalhador|fam[íi]lia)\b/gi) || []).length;

  if (wordCount >= 180 && concreteBrazilianMarkers <= 1 && uniquePhraseHits >= 3) {
    depthAxis += 6;
    aiScore += 10;
    signals.push({
      label: "Abstração excessiva e baixa concretude",
      severity: "medio",
      detail: "O texto explica o problema de forma polida, mas genérica, sem exemplos ou instituições concretas da realidade brasileira.",
    });
  } else if (concreteBrazilianMarkers >= 4) {
    depthAxis = Math.max(1, 3 - Math.min(2, Math.floor(concreteBrazilianMarkers / 3)));
  } else {
    depthAxis += 3.5;
  }

  // ── 7. EIXO 4: PROPOSTA DE INTERVENÇÃO GENÉRICA (C5) ──
  const lastParagraph = paragraphs[paragraphs.length - 1] || text.slice(-360);
  let vagueC5Hits = 0;
  for (const rule of VAGUE_C5_PATTERNS) {
    const m = lastParagraph.match(new RegExp(rule.rgx.source, "gi"));
    if (m && m.length > 0) {
      vagueC5Hits += m.length;
      c5Axis += 3;
      aiScore += Math.min(10, Math.round(rule.weight * 0.6));
      templateScore += Math.min(10, Math.round(rule.weight * 0.5));
      if (evidences.length < 5) {
        const idx = lastParagraph.search(new RegExp(rule.rgx.source, "i"));
        if (idx >= 0) {
          evidences.push({
            excerpt: extractSnippet(lastParagraph, idx, 28),
            explanation: `${rule.label}: intervenção simétrica porém vaga em operacionalização e detalhamento.`,
            type: "ia",
          });
        }
      }
    }
  }
  if (vagueC5Hits >= 2) {
    signals.push({
      label: "Proposta de intervenção genérica e simétrica",
      severity: "baixo",
      detail: "A conclusão usa expressões amplas ('políticas públicas eficazes', 'campanhas') sem detalhamento concreto.",
    });
  }

  // ── 8. EIXO 5: RASTREIO DE HUMANIZADORES / PARAFRASEADORES ──
  let humanizerHits = 0;
  for (const rule of HUMANIZER_RARE_SYNONYMS) {
    const matches = [...text.matchAll(new RegExp(rule.rgx.source, "gi"))];
    if (matches.length > 0) {
      humanizerHits += matches.length;
      humanizerAxis += 2.5 * matches.length;
      aiScore += rule.weight;
      if (evidences.length < 5 && matches[0]?.index !== undefined) {
        evidences.push({
          excerpt: extractSnippet(text, matches[0].index, matches[0][0].length),
          explanation: `${rule.label}: substituição lexical incomum em redações de estudantes, comum em ferramentas de paráfrase.`,
          type: "ia",
        });
      }
    }
  }
  if (humanizerHits >= 2) {
    signals.push({
      label: "Possível uso de parafraseador / humanizador",
      severity: humanizerHits >= 3 ? "alto" : "medio",
      detail: `Detectadas ${humanizerHits} substituições lexicais rebuscadas/artificiais típicas de ferramentas de reescrita.`,
    });
  }

  // ── 9. REGRA ANTI-FALSO POSITIVO E SINAIS DE AUTENTICIDADE HUMANA ──
  if (
    telemetry &&
    telemetrySummary &&
    telemetry.pasteAttempts === 0 &&
    telemetrySummary.largeInsertPercent < 8 &&
    telemetrySummary.writingSeconds >= 90 &&
    telemetrySummary.wordsPerMinute > 0 &&
    telemetrySummary.wordsPerMinute <= 75 &&
    telemetry.backspaces >= 12 &&
    !signals.some((s) => s.label.includes("chat de IA") || s.label.includes("Markdown"))
  ) {
    aiScore = Math.max(0, aiScore - 16);
  }

  // Se não houve evidência negativa suficiente e há marcas humanas claras, adiciona ao menos uma evidência de autenticidade
  const referencedRepertoires = detectReferencedRepertoires(text);
  if (evidences.length < 3 && sentences.length > 0) {
    const sampleSentence = sentences[Math.min(1, sentences.length - 1)] || sentences[0]!;
    evidences.push({
      excerpt: sampleSentence.slice(0, 110) + (sampleSentence.length > 110 ? "…" : ""),
      explanation:
        aiScore < 45
          ? "Estrutura frasal compatível com escrita estudantil real; formalidade padrão ENEM não indica geração sintética."
          : "Encadeamento argumentativo que merece contraste com o ritmo de escrita observado.",
      type: aiScore < 45 ? "humano" : "ia",
    });
  }

  const aiProbability = Math.max(0, Math.min(99, Math.round(aiScore)));
  const templateProbability = Math.max(0, Math.min(99, Math.round(templateScore)));

  let classification: ForensicClassification;
  if (aiProbability >= 70) {
    classification = "Forte Indício de IA";
  } else if (aiProbability >= 45) {
    classification = "Híbrido (IA + Edição Humana)";
  } else if (templateProbability >= 45) {
    classification = "Humano com Modelo Pronto";
  } else {
    classification = "Humano Autoral";
  }

  const verdict: AiDetectionReport["verdict"] =
    aiProbability >= 70 ? "provavel_ia" : aiProbability >= 45 ? "suspeito" : "humano";
  const blocked = aiProbability >= 70;

  const summary = blocked
    ? "Detectamos fortes indícios de texto gerado por inteligência artificial ou inserido sem escrita autoral. Para manter seu treino real e justo, esta redação não foi contabilizada na sua média."
    : verdict === "suspeito"
    ? "Alguns trechos apresentam padrões semelhantes aos de textos gerados ou editados por IA. A correção foi exibida, mas recomendamos reforçar sua voz autoral."
    : classification === "Humano com Modelo Pronto"
    ? "A escrita é humana, mas apoia-se em estruturas e repertórios prontos populares. Tente personalizar ainda mais a argumentação para o tema."
    : "A escrita apresenta características naturais e compatíveis com produção autoral no padrão ENEM.";

  const lexicalPatternsNote =
    uniquePhraseHits >= 5
      ? `Alta incidência de clichês probabilísticos (${matchedPhrases.slice(0, 3).join(", ")}).`
      : uniquePhraseHits >= 2
      ? `Alguns marcadores formais recorrentes (${matchedPhrases.slice(0, 2).join(", ")}), mas dentro do limite aceitável se o texto for autoral.`
      : "Sem acúmulo suspeito de fraseologia típica de LLMs; conectivos formais do ENEM preservados sem falso positivo.";

  const repertoireNote =
    matchedTemplates.length >= 2
      ? `Presença de fórmulas coringa (${matchedTemplates.slice(0, 2).join("; ")}). Verifique se o repertório está realmente articulado ao recorte temático.`
      : referencedRepertoires.length > 0
      ? `Repertórios identificados (${referencedRepertoires.slice(0, 2).join(", ")}) sem indício forte de colagem mecânica.`
      : "Argumentação sem dependência de esqueletos coringa famosos da internet.";

  return {
    aiProbability,
    templateProbability,
    classification,
    verdict,
    blocked,
    summary,
    signals: signals.slice(0, 6),
    flaggedExcerpts: Array.from(new Set(flaggedExcerpts)).slice(0, 5),
    axisScores: {
      lexicalPredictability: clamp10(lexicalAxis),
      repertoireAuthenticity: clamp10(repertoireAxis),
      argumentativeDepth: clamp10(depthAxis),
      interventionSpecificity: clamp10(c5Axis),
      humanizerTrace: clamp10(humanizerAxis),
    },
    evidences: evidences.slice(0, 5),
    technicalAnalysis: {
      burstiness: burstinessNote,
      lexicalPatterns: lexicalPatternsNote,
      repertoireAuthenticity: repertoireNote,
    },
    verificationQuestions: buildVerificationQuestions(text, referencedRepertoires, paragraphs),
    ...(telemetrySummary ? { telemetrySummary } : {}),
  };
}

/**
 * Combina o parecer estilométrico/comportamental local com a auditoria forense do modelo no servidor.
 */
export function mergeServerAiAssessment(
  localReport: AiDetectionReport,
  serverAssessment?: {
    aiProbability: number;
    templateProbability?: number | undefined;
    classification?: ForensicClassification | undefined;
    reasons: string[];
    flaggedExcerpts: string[];
    evidences?: ForensicEvidence[] | undefined;
    technicalAnalysis?: Partial<ForensicTechnicalAnalysis> | undefined;
    verificationQuestions?: string[] | undefined;
    axisScores?: Partial<ForensicAxisScores> | undefined;
  } | null,
): AiDetectionReport {
  if (!serverAssessment) return localReport;

  const serverProb = Math.max(0, Math.min(100, Math.round(serverAssessment.aiProbability)));
  const combinedProb =
    localReport.aiProbability >= 75
      ? Math.max(localReport.aiProbability, Math.round(localReport.aiProbability * 0.7 + serverProb * 0.3))
      : Math.max(
          Math.round(localReport.aiProbability * 0.55 + serverProb * 0.45),
          serverProb >= 85 ? Math.round(serverProb * 0.85) : 0,
        );

  const combinedTemplateProb =
    typeof serverAssessment.templateProbability === "number"
      ? Math.max(
          0,
          Math.min(
            99,
            Math.round(localReport.templateProbability * 0.45 + serverAssessment.templateProbability * 0.55),
          ),
        )
      : localReport.templateProbability;

  const mergedSignals: AiDetectionSignal[] = [...localReport.signals];
  for (const reason of serverAssessment.reasons || []) {
    if (reason && mergedSignals.length < 6 && !mergedSignals.some((s) => s.detail === reason)) {
      mergedSignals.push({
        label: "Auditoria forense de autoria",
        severity: serverProb >= 70 ? "alto" : "medio",
        detail: reason,
      });
    }
  }

  const mergedExcerpts = Array.from(
    new Set([...localReport.flaggedExcerpts, ...(serverAssessment.flaggedExcerpts || [])]),
  ).slice(0, 5);

  const mergedEvidences = [
    ...(serverAssessment.evidences || []),
    ...localReport.evidences,
  ]
    .filter((ev, idx, arr) => ev?.excerpt && arr.findIndex((x) => x.excerpt === ev.excerpt) === idx)
    .slice(0, 5);

  const verdict: AiDetectionReport["verdict"] =
    combinedProb >= 70 ? "provavel_ia" : combinedProb >= 45 ? "suspeito" : "humano";
  const blocked = combinedProb >= 70;

  let classification: ForensicClassification =
    serverAssessment.classification || localReport.classification;
  if (combinedProb >= 70) {
    classification = "Forte Indício de IA";
  } else if (combinedProb >= 45) {
    classification = "Híbrido (IA + Edição Humana)";
  } else if (combinedTemplateProb >= 45) {
    classification = "Humano com Modelo Pronto";
  } else {
    classification = "Humano Autoral";
  }

  const summary = blocked
    ? "Detectamos fortes indícios de texto gerado por inteligência artificial ou inserido sem escrita autoral. Para manter seu treino real e justo, esta redação não foi contabilizada na sua média."
    : verdict === "suspeito"
    ? "Alguns trechos apresentam padrões semelhantes aos de textos gerados ou editados por IA. A correção foi exibida, mas recomendamos reforçar sua voz autoral."
    : classification === "Humano com Modelo Pronto"
    ? "A escrita é humana, mas apoia-se em estruturas e repertórios prontos populares. Tente personalizar ainda mais a argumentação para o tema."
    : "A escrita apresenta características naturais e compatíveis com produção autoral no padrão ENEM.";

  return {
    ...localReport,
    aiProbability: Math.max(0, Math.min(99, combinedProb)),
    templateProbability: combinedTemplateProb,
    classification,
    verdict,
    blocked,
    summary,
    signals: mergedSignals,
    flaggedExcerpts: mergedExcerpts,
    axisScores: {
      lexicalPredictability: clamp10(
        serverAssessment.axisScores?.lexicalPredictability ?? localReport.axisScores.lexicalPredictability,
      ),
      repertoireAuthenticity: clamp10(
        serverAssessment.axisScores?.repertoireAuthenticity ?? localReport.axisScores.repertoireAuthenticity,
      ),
      argumentativeDepth: clamp10(
        serverAssessment.axisScores?.argumentativeDepth ?? localReport.axisScores.argumentativeDepth,
      ),
      interventionSpecificity: clamp10(
        serverAssessment.axisScores?.interventionSpecificity ?? localReport.axisScores.interventionSpecificity,
      ),
      humanizerTrace: clamp10(
        serverAssessment.axisScores?.humanizerTrace ?? localReport.axisScores.humanizerTrace,
      ),
    },
    evidences: mergedEvidences,
    technicalAnalysis: {
      burstiness: serverAssessment.technicalAnalysis?.burstiness || localReport.technicalAnalysis.burstiness,
      lexicalPatterns:
        serverAssessment.technicalAnalysis?.lexicalPatterns || localReport.technicalAnalysis.lexicalPatterns,
      repertoireAuthenticity:
        serverAssessment.technicalAnalysis?.repertoireAuthenticity ||
        localReport.technicalAnalysis.repertoireAuthenticity,
    },
    verificationQuestions:
      serverAssessment.verificationQuestions && serverAssessment.verificationQuestions.length > 0
        ? serverAssessment.verificationQuestions.slice(0, 2)
        : localReport.verificationQuestions,
  };
}
