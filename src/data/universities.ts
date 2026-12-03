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
  AM: "Amazonas",
  AP: "Amapá",
  BA: "Bahia",
  CE: "Ceará",
  DF: "Distrito Federal",
  ES: "Espírito Santo",
  GO: "Goiás",
  MA: "Maranhão",
  MG: "Minas Gerais",
  MS: "Mato Grosso do Sul",
  MT: "Mato Grosso",
  PA: "Pará",
  PB: "Paraíba",
  PE: "Pernambuco",
  PI: "Piauí",
  PR: "Paraná",
  RJ: "Rio de Janeiro",
  RN: "Rio Grande do Norte",
  RO: "Rondônia",
  RR: "Roraima",
  RS: "Rio Grande do Sul",
  SC: "Santa Catarina",
  SE: "Sergipe",
  SP: "São Paulo",
  TO: "Tocantins",
};

// Nota de corte média base por curso (padrão SISU / ampla concorrência)
const COURSE_BASE_SCORES: Record<string, number> = {
  "Administração": 704,
  "Agronomia": 690,
  "Análise e Desenvolvimento de Sistemas": 732,
  "Arquitetura e Urbanismo": 732,
  "Artes Visuais": 686,
  "Biomedicina": 724,
  "Biotecnologia": 718,
  "Ciência da Computação": 758,
  "Ciências Biológicas": 692,
  "Ciências Contábeis": 694,
  "Ciências Econômicas": 738,
  "Ciências Sociais": 684,
  "Cinema e Audiovisual": 722,
  "Design": 718,
  "Direito": 746,
  "Educação Física": 686,
  "Enfermagem": 706,
  "Engenharia Aeroespacial": 768,
  "Engenharia Ambiental": 696,
  "Engenharia Civil": 718,
  "Engenharia da Computação": 756,
  "Engenharia de Produção": 725,
  "Engenharia de Software": 754,
  "Engenharia Elétrica": 730,
  "Engenharia Mecânica": 728,
  "Engenharia Química": 734,
  "Estatística": 702,
  "Farmácia": 712,
  "Filosofia": 674,
  "Física": 688,
  "Fisioterapia": 710,
  "Fonoaudiologia": 702,
  "Geografia": 678,
  "História": 684,
  "Jornalismo": 708,
  "Letras": 678,
  "Marketing": 706,
  "Matemática": 682,
  "Medicina": 804,
  "Medicina Veterinária": 722,
  "Nutrição": 705,
  "Odontologia": 738,
  "Pedagogia": 668,
  "Psicologia": 736,
  "Publicidade e Propaganda": 710,
  "Química": 686,
  "Relações Internacionais": 742,
  "Serviço Social": 676,
  "Sistemas de Informação": 728,
  "Turismo": 672,
  "Zootecnia": 684,
};

export function sortCoursesAZ(courses: string[]): string[] {
  return [...courses].sort((a, b) =>
    a.localeCompare(b, "pt-BR", { sensitivity: "base" })
  );
}

// Lista oficial de cursos estritamente ordenada de A a Z
export const defaultCourses: string[] = sortCoursesAZ(Object.keys(COURSE_BASE_SCORES));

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
  PUCPR: -9,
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
  AC: buildCoursesMap(["UFAC", "Uninorte"]),
  AL: buildCoursesMap(["UFAL", "UNCISAL", "CESMAC"]),
  AM: buildCoursesMap(["UFAM", "UEA", "Nilton Lins"]),
  AP: buildCoursesMap(["UNIFAP", "Fama"]),
  BA: buildCoursesMap(["UFBA", "UEFS", "UESC", "UNEB", "Bahiana"]),
  CE: buildCoursesMap(["UFC", "UECE", "UFCA", "UNIFOR"]),
  DF: buildCoursesMap(["UnB", "ESCS", "IESB", "UCB", "UniCEUB"]),
  ES: buildCoursesMap(["UFES", "UVV", "EMESCAM", "FAESA"]),
  GO: buildCoursesMap(["UFG", "UEG", "PUC Goiás", "UniEVANGÉLICA"]),
  MA: buildCoursesMap(["UFMA", "UEMA", "Ceuma"]),
  MG: buildCoursesMap(["UFMG", "UFU", "UFJF", "UFOP", "UFLA", "UFV", "PUC Minas"]),
  MS: buildCoursesMap(["UFMS", "UFGD", "UEMS", "UCDB"]),
  MT: buildCoursesMap(["UFMT", "UNEMAT", "UNIC"]),
  PA: buildCoursesMap(["UFPA", "UEPA", "UFRA", "CESUPA"]),
  PB: buildCoursesMap(["UFPB", "UFCG", "UEPB", "Unipê"]),
  PE: buildCoursesMap(["UFPE", "UPE", "UFRPE", "UNICAP"]),
  PI: buildCoursesMap(["UFPI", "UESPI", "Uninovafapi"]),
  PR: buildCoursesMap(["UFPR", "UTFPR", "UEL", "UEM", "UEPG", "PUCPR"]),
  RJ: buildCoursesMap(["UFRJ", "UFF", "UERJ", "UNIRIO", "UFRRJ", "PUC-Rio"]),
  RN: buildCoursesMap(["UFRN", "UERN", "UFERSA", "UnP"]),
  RO: buildCoursesMap(["UNIR", "São Lucas", "FIMCA"]),
  RR: buildCoursesMap(["UFRR", "UERR"]),
  RS: buildCoursesMap(["UFRGS", "UFSM", "UFPEL", "FURG", "PUCRS", "Unisinos"]),
  SC: buildCoursesMap(["UFSC", "UDESC", "FURB", "Univali"]),
  SE: buildCoursesMap(["UFS", "Unit"]),
  SP: buildCoursesMap(["USP", "Unicamp", "Unesp", "UNIFESP", "UFSCar", "PUC-SP", "Mackenzie", "FGV"]),
  TO: buildCoursesMap(["UFT", "Unitins", "ITPAC"]),
};

export function getCollegesForState(uf: string): string[] {
  const normalized = uf.trim().toUpperCase();
  const map = universityData[normalized];
  return map ? Object.keys(map) : [];
}

export function getCoursesForCollege(uf: string, college: string): string[] {
  const normalized = uf.trim().toUpperCase();
  const stateColleges = universityData[normalized];
  const raw = stateColleges ? (stateColleges[college] || defaultCourses) : defaultCourses;
  return sortCoursesAZ(raw);
}

export function getCourseScoreInfo(
  state: string,
  college: string,
  course: string
): CourseScoreInfo {
  const cleanCourse = course.trim() || "Direito";
  const cleanCollege = college.trim() || "Universidade";
  const cleanState = state.trim().toUpperCase() || "SP";

  let base = COURSE_BASE_SCORES[cleanCourse];
  if (base === undefined) {
    if (cleanCourse.toLowerCase() === "economia") {
      base = COURSE_BASE_SCORES["Ciências Econômicas"] ?? 738;
    } else {
      const lower = cleanCourse.toLowerCase();
      const matchKey = Object.keys(COURSE_BASE_SCORES).find(
        (k) => k.toLowerCase().includes(lower) || lower.includes(k.toLowerCase())
      );
      base = matchKey ? (COURSE_BASE_SCORES[matchKey] ?? 715) : 715;
    }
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
    return effectiveColleges.slice(0, 6).map((col) => getCourseScoreInfo(uf, col, selectedCourse));
  }

  const targetCollege =
    selectedCollege && selectedCollege.trim() && selectedCollege !== "Outro"
      ? selectedCollege
      : (effectiveColleges[0] ?? "Universidade");

  const featuredCourses = sortCoursesAZ([
    "Administração",
    "Arquitetura e Urbanismo",
    "Ciência da Computação",
    "Direito",
    "Medicina",
    "Psicologia",
  ]);

  return featuredCourses.map((c) => getCourseScoreInfo(uf, targetCollege, c));
}
