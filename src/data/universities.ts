export type CoursesMap = Record<string, string[]>;
export type StateMap = Record<string, CoursesMap>;

export interface CourseScoreInfo {
  college: string;
  course: string;
  state: string;
  avgScore: number; // Média ENEM / nota de corte aproximada p/ passar
  essayRecommended: number; // Nota segura recomendada na Redação
  competition: "Muito alta" | "Alta" | "Moderada";
}

export const STATE_NAMES: Record<string, string> = {
  AC: "Acre",
  AL: "Alagoas",
  AP: "Amapá",
  AM: "Amazonas",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MT: "Mato Grosso",
  MS: "Mato Grosso do Sul",
  MG: "Minas Gerais",
  PA: "Pará",
  PB: "Paraíba",
  PR: "Paraná",
  PE: "Pernambuco",
  PI: "Piauí",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RS: "Rio Grande do Sul",
  RO: "Rondônia",
  RR: "Roraima",
  SC: "Santa Catarina",
  SP: "São Paulo",
  SE: "Sergipe",
  TO: "Tocantins",
};

export const defaultCourses = [
  "Medicina",
  "Direito",
  "Ciência da Computação",
  "Psicologia",
  "Engenharia de Software",
  "Engenharia Civil",
  "Engenharia de Produção",
  "Arquitetura e Urbanismo",
  "Relações Internacionais",
  "Economia",
  "Odontologia",
  "Biomedicina",
  "Enfermagem",
  "Administração",
  "Sistemas de Informação",
  "Farmácia",
  "Fisioterapia",
  "Nutrição",
  "Medicina Veterinária",
  "Ciências Contábeis",
  "Jornalismo",
  "Publicidade e Propaganda",
  "Ciências Biológicas",
  "Educação Física",
  "Letras",
  "História",
  "Matemática",
  "Pedagogia",
];

// Nota de corte média base por curso (padrão SISU / ampla concorrência)
const COURSE_BASE_SCORES: Record<string, number> = {
  Medicina: 804,
  "Ciência da Computação": 758,
  "Engenharia de Software": 754,
  Direito: 746,
  "Relações Internacionais": 742,
  Economia: 738,
  Psicologia: 736,
  Odontologia: 738,
  "Arquitetura e Urbanismo": 732,
  Biomedicina: 724,
  "Sistemas de Informação": 728,
  "Medicina Veterinária": 722,
  "Engenharia de Produção": 725,
  "Engenharia Civil": 718,
  Farmácia: 712,
  Fisioterapia: 710,
  Enfermagem: 706,
  Nutrição: 705,
  Jornalismo: 708,
  "Publicidade e Propaganda": 710,
  Administração: 704,
  "Ciências Contábeis": 694,
  "Ciências Biológicas": 692,
  "Educação Física": 686,
  Matemática: 682,
  História: 684,
  Letras: 678,
  Pedagogia: 668,
};

// Ajuste de concorrência por universidade/faculdade
const COLLEGE_MODIFIERS: Record<string, number> = {
  USP: 26,
  Unicamp: 23,
  UFRJ: 20,
  UFMG: 20,
  UnB: 18,
  UNIFESP: 18,
  UFRGS: 16,
  UFSC: 16,
  UFPR: 15,
  UFPE: 15,
  UFC: 14,
  Unesp: 14,
  UFSCar: 13,
  FGV: 18,
  Insper: 17,
  UFF: 11,
  UERJ: 12,
  UFBA: 11,
  UFG: 10,
  UFES: 10,
  UFRN: 10,
  UFPB: 8,
  UFPA: 9,
  UFU: 9,
  UFJF: 8,
  UEL: 9,
  UEM: 8,
  UTFPR: 9,
  "PUC-SP": -8,
  "PUC-Rio": -6,
  "PUC Minas": -10,
  PUCRS: -8,
  "PUCPR": -9,
  Mackenzie: -8,
  UCB: -12,
  UNIFOR: -10,
};

function buildCoursesMap(colleges: string[]): CoursesMap {
  const map: CoursesMap = {};
  for (const col of colleges) {
    map[col] = defaultCourses;
  }
  return map;
}

export const universityData: StateMap = {
  SP: buildCoursesMap(["USP", "Unicamp", "Unesp", "UNIFESP", "UFSCar", "PUC-SP", "Mackenzie", "FGV"]),
  RJ: buildCoursesMap(["UFRJ", "UFF", "UERJ", "UNIRIO", "UFRRJ", "PUC-Rio"]),
  MG: buildCoursesMap(["UFMG", "UFU", "UFJF", "UFOP", "UFLA", "UFV", "PUC Minas"]),
  RS: buildCoursesMap(["UFRGS", "UFSM", "UFPEL", "FURG", "PUCRS", "Unisinos"]),
  PR: buildCoursesMap(["UFPR", "UTFPR", "UEL", "UEM", "UEPG", "PUCPR"]),
  SC: buildCoursesMap(["UFSC", "UDESC", "FURB", "Univali"]),
  BA: buildCoursesMap(["UFBA", "UEFS", "UESC", "UNEB", "Bahiana"]),
  PE: buildCoursesMap(["UFPE", "UPE", "UFRPE", "UNICAP"]),
  CE: buildCoursesMap(["UFC", "UECE", "UFCA", "UNIFOR"]),
  DF: buildCoursesMap(["UnB", "ESCS", "IESB", "UCB", "UniCEUB"]),
  GO: buildCoursesMap(["UFG", "UEG", "PUC Goiás", "UniEVANGÉLICA"]),
  ES: buildCoursesMap(["UFES", "UVV", "EMESCAM", "FAESA"]),
  PA: buildCoursesMap(["UFPA", "UEPA", "UFRA", "CESUPA"]),
  AM: buildCoursesMap(["UFAM", "UEA", "Nilton Lins"]),
  RN: buildCoursesMap(["UFRN", "UERN", "UFERSA", "UnP"]),
  PB: buildCoursesMap(["UFPB", "UFCG", "UEPB", "Unipê"]),
  MA: buildCoursesMap(["UFMA", "UEMA", "Ceuma"]),
  AL: buildCoursesMap(["UFAL", "UNCISAL", "CESMAC"]),
  SE: buildCoursesMap(["UFS", "Unit"]),
  PI: buildCoursesMap(["UFPI", "UESPI", "Uninovafapi"]),
  MT: buildCoursesMap(["UFMT", "UNEMAT", "UNIC"]),
  MS: buildCoursesMap(["UFMS", "UFGD", "UEMS", "UCDB"]),
  TO: buildCoursesMap(["UFT", "Unitins", "ITPAC"]),
  RO: buildCoursesMap(["UNIR", " São Lucas"]),
  AC: buildCoursesMap(["UFAC", "Uninorte"]),
  AP: buildCoursesMap(["UNIFAP", "Fama"]),
  RR: buildCoursesMap(["UFRR", "UERR"]),
};

// Corrige eventual espaço em nome
universityData["RO"] = buildCoursesMap(["UNIR", "São Lucas", "FIMCA"]);

export function getCollegesForState(uf: string): string[] {
  const normalized = uf.trim().toUpperCase();
  const map = universityData[normalized];
  return map ? Object.keys(map) : [];
}

export function getCoursesForCollege(uf: string, college: string): string[] {
  const normalized = uf.trim().toUpperCase();
  const stateColleges = universityData[normalized];
  if (!stateColleges) return defaultCourses;
  return stateColleges[college] || defaultCourses;
}

export function getCourseScoreInfo(
  state: string,
  college: string,
  course: string
): CourseScoreInfo {
  const cleanCourse = course.trim() || "Direito";
  const cleanCollege = college.trim() || "Universidade";
  const cleanState = state.trim().toUpperCase() || "SP";

  // Procura correspondência exata ou parcial do curso
  let base = COURSE_BASE_SCORES[cleanCourse];
  if (base === undefined) {
    const lower = cleanCourse.toLowerCase();
    const matchKey = Object.keys(COURSE_BASE_SCORES).find(
      (k) => k.toLowerCase().includes(lower) || lower.includes(k.toLowerCase())
    );
    base = matchKey ? (COURSE_BASE_SCORES[matchKey] ?? 715) : 715;
  }

  let mod = COLLEGE_MODIFIERS[cleanCollege];
  if (mod === undefined) {
    const upperCol = cleanCollege.toUpperCase();
    if (upperCol.startsWith("UF") || upperCol.startsWith("UNIF")) mod = 6;
    else if (upperCol.startsWith("UE")) mod = 4;
    else if (upperCol.includes("PUC")) mod = -8;
    else mod = 0;
  }

  const avgScore = Math.min(845, Math.max(630, Math.round(base + mod)));

  // Meta recomendada na redação (sempre múltipla de 20 como na matriz ENEM)
  let essayRecommended = 840;
  if (avgScore >= 805) essayRecommended = 960;
  else if (avgScore >= 770) essayRecommended = 940;
  else if (avgScore >= 740) essayRecommended = 920;
  else if (avgScore >= 715) essayRecommended = 900;
  else if (avgScore >= 690) essayRecommended = 880;
  else essayRecommended = 840;

  const competition: CourseScoreInfo["competition"] =
    avgScore >= 775 ? "Muito alta" : avgScore >= 720 ? "Alta" : "Moderada";

  return {
    college: cleanCollege,
    course: cleanCourse,
    state: cleanState,
    avgScore,
    essayRecommended,
    competition,
  };
}

export function getStateComparisonRows(
  state: string,
  selectedCourse?: string | undefined,
  selectedCollege?: string | undefined
): CourseScoreInfo[] {
  const uf = state.trim().toUpperCase() || "SP";
  const colleges = getCollegesForState(uf);
  const effectiveColleges = colleges.length > 0 ? colleges : ["USP", "UFRJ", "UFMG", "UnB", "UFPR"];

  const hasCourse = Boolean(selectedCourse && selectedCourse.trim() && selectedCourse !== "Outro");

  if (hasCourse && selectedCourse) {
    // Compara o mesmo curso nas universidades do estado selecionado
    return effectiveColleges.slice(0, 6).map((col) => getCourseScoreInfo(uf, col, selectedCourse));
  }

  // Caso ainda não tenha escolhido o curso, mostra os cursos mais buscados na faculdade selecionada (ou principal do estado)
  const targetCollege =
    selectedCollege && selectedCollege.trim() && selectedCollege !== "Outro"
      ? selectedCollege
      : (effectiveColleges[0] ?? "Universidade");

  const featuredCourses = [
    "Medicina",
    "Direito",
    "Ciência da Computação",
    "Psicologia",
    "Arquitetura e Urbanismo",
    "Administração",
  ];

  return featuredCourses.map((c) => getCourseScoreInfo(uf, targetCollege, c));
}
