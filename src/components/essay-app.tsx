import { StudentProfile } from "./StudentProfile";
import { Messages } from "./Messages";
import { Notifications } from "./Notifications";
import { SocialFeed } from "./SocialFeed";
import { BrandMark } from "./BrandMark";
import { SafeAvatar } from "./SafeAvatar";
import { SettingsSection, ThemeQuickToggle } from "./SettingsSection";
import { InteractiveFlame } from "./InteractiveFlame";
import {
  STATE_NAMES,
  getCourseScoreInfo,
  getStateComparisonRows,
} from "../data/universities";
import { useMemo, useRef, useState, useEffect } from "react";
import type { LucideIcon } from "lucide-react";
import { useUserPreferences } from "@/context/UserPreferencesContext";
import { isDeveloperAccount, useAuth } from "@/context/AuthContext";
import { useEssays } from "@/context/EssaysContext";
import { useNotifications } from "@/context/NotificationsContext";
import { useTheme } from "@/context/ThemeContext";
import { useServerFn } from "@tanstack/react-start";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  BrainCircuit,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clock3,
  FileCheck2,
  FileText,
  Flame,
  ImagePlus,
  LayoutDashboard,
  Lightbulb,
  Loader2,
  LogOut,
  Menu,
  PenLine,
  Play,
  Quote,
  RefreshCw,
  ScanText,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  UploadCloud,
  Users,
  X,
  User,
  MapPin,
  Calendar,
  Badge,
  Medal,
  Search,
  UserPlus,
  MessageCircle,
  Send,
  GraduationCap,
  Eye,
  ExternalLink,
  Star,
  ChevronRight,
  Pause,
  Copy,
  Check,
  ListChecks,
  Scale,
  Film,
  Tv,
  Video,
  Landmark,
  Music,
  Brain,
  Bookmark,
  ShieldCheck,
  ShieldAlert,
  ShieldBan,
  RotateCcw,
  Settings,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  correctEssay,
  evaluateCompetencyExercise,
  evaluateEssayHeuristically,
  evaluateCompetencyHeuristically,
  analyzeCustomRepertoire,
  analyzeCustomRepertoireLocally,
  REPERTOIRE_SUGGESTIONS,
  extractThemeNuclei,
  transcribeHandwrittenEssay,
  analyzeHandwrittenEssay,
  type CompetencyExerciseResult,
  type CustomRepertoireAnalysis,
  type PhotoTranscriptionResult,
  type WritingTelemetry,
} from "@/lib/essay.functions";
import constituicaoImage from "@/assets/repertorio-constituicao.jpg";
import geografiaImage from "@/assets/repertorio-geografia.jpg";
import cinemaImage from "@/assets/repertorio-cinema.jpg";
import { getThemeMedia, getRepertoryImage } from "@/data/theme-media";
import {
  BOOK_SUBCATEGORY_FILTERS,
  REPERTOIRE_WATCHLIST,
  WATCHLIST_AXIS_FILTERS,
  WATCHLIST_FORMAT_FILTERS,
  type RepertoireWatchItem,
} from "@/data/repertoire-watchlist";
import { BOOK_REPERTOIRE_CATALOG } from "@/data/repertoire-books";

type Section = "dashboard" | "feed" | "mural" | "competencias" | "repertorio" | "laboratorio" | "curso" | "perfil" | "mensagens" | "notificacoes" | "treinamento" | "configuracoes";
type Correction = Awaited<ReturnType<typeof correctEssay>>;

const mainNavItems = [
  { id: "dashboard" as const, label: "Visão geral", icon: LayoutDashboard },
  { id: "feed" as const, label: "Feed da Turma", icon: Users },
  { id: "notificacoes" as const, label: "Notificações", icon: Bell },
  { id: "mensagens" as const, label: "Mensagens", icon: MessageCircle },
  { id: "curso" as const, label: "Seu Curso & Meta", icon: TrendingUp },
  { id: "configuracoes" as const, label: "Configurações", icon: Settings },
];

const sectionHeaderTitles: Record<Section, string> = {
  dashboard: "Visão geral",
  feed: "Feed da Turma",
  notificacoes: "Notificações",
  mensagens: "Mensagens",
  curso: "Curso & Meta",
  treinamento: "Treinamento 900+",
  mural: "Mural Nota Mil",
  repertorio: "Repertório Sociocultural",
  competencias: "Competências do ENEM",
  laboratorio: "Laboratório de Redação",
  perfil: "Perfil do Estudante",
  configuracoes: "Configurações",
};

const studyNavItems = [
  { id: "treinamento" as const, label: "Treinamento 900+", icon: GraduationCap },
  { id: "mural" as const, label: "Mural nota mil", icon: Award },
  { id: "repertorio" as const, label: "Repertório", icon: BookOpen },
  { id: "competencias" as const, label: "Competências", icon: Target },
];

import { dailyThemes } from "../data/themes";
import { trainingEssays, type TrainingEssay } from "../data/training-essays";
import {
  trainingVideos,
  trainingVideoCategories,
  recommendedChannels,
  type TrainingVideoCategory,
  type TrainingVideoLesson,
} from "../data/training-videos";

const competencyTraining: Array<{
  code: string;
  title: string;
  description: string;
  sections: Array<{
    id: string;
    label: string;
    theory: string;
    exercise: (topic: string) => string;
    placeholder: string;
  }>;
}> = [
    {
      code: "C1",
      title: "Domínio da norma culta",
      description: "Gramática, ortografia, pontuação e registro formal em toda a redação.",
      sections: [
        {
          id: "intro", label: "Introdução",
          theory: "Na introdução, a C1 é avaliada desde a primeira linha. Evite coloquialismos, use vírgula corretamente após adjuntos adverbiais e empregue a norma culta do início ao fim.",
          exercise: (t) => `Escreva a primeira frase da sua introdução sobre o tema "${t}" usando a norma culta. Depois, identifique: você usou vírgula depois do adjunto adverbial? Há algum coloquialismo que deva ser trocado?`,
          placeholder: "Escreva sua frase de abertura e depois analise a norma culta usada...",
        },
        {
          id: "des1", label: "Desenvolvimento 1",
          theory: "No primeiro argumento, cuidado com regência verbal (ex: 'assistir AO filme') e concordância nominal. Cada ideia deve estar conectada por uma conjunção adequada.",
          exercise: (t) => `Escreva o tópico frasal (primeira frase) do seu 1º parágrafo sobre "${t}". Depois corrija: você usou regência verbal correta? Há concordância nominal e verbal adequadas?`,
          placeholder: "Escreva o tópico frasal e revise a norma culta...",
        },
        {
          id: "des2", label: "Desenvolvimento 2",
          theory: "No segundo argumento, atenção especial ao uso de pronomes relativos (que, o qual, cujo) e às regras de crase. Isso garante elegância e sofisticação à escrita.",
          exercise: (t) => `Escreva uma frase sobre "${t}" que use corretamente um pronome relativo (que / o qual / cujo) E uma crase. Depois identifique e justifique os dois usos.`,
          placeholder: "Escreva a frase com pronome relativo e crase, e justifique cada escolha...",
        },
        {
          id: "conc", label: "Conclusão",
          theory: "Na conclusão, o domínio da norma culta fecha o texto com autoridade. Atenção à regência do verbo 'propor' (propõe-se que + subjuntivo) e ao ponto final após cada ideia completa.",
          exercise: (t) => `Escreva a proposta de intervenção da conclusão sobre "${t}" usando o verbo 'propor' na estrutura correta: 'Propõe-se que + subjuntivo'. Liste 2 outros erros gramaticais comuns para evitar na conclusão.`,
          placeholder: "Escreva a conclusão com a proposta na norma culta e liste os erros a evitar...",
        },
      ],
    },
    {
      code: "C2",
      title: "Compreensão e repertório",
      description: "Leitura do tema e uso de repertório produtivo, pertinente e legitimado.",
      sections: [
        {
          id: "intro", label: "Introdução",
          theory: "A introdução é o lugar ideal para inserir o repertório! Cite uma lei, obra literária, dado ou fato histórico para contextualizar o problema. A referência deve ser apresentada, relacionada ao tema e interpretada — não apenas citada.",
          exercise: (t) => `Construa uma introdução de 3–4 linhas sobre "${t}" usando UM destes repertórios: (1) Constituição Federal, (2) um dado do IBGE ou ONU, ou (3) uma obra literária/filosófica. Siga a lógica: Apresentar → Relacionar ao tema → Interpretar.`,
          placeholder: "Escreva sua introdução com repertório seguindo Apresentar → Relacionar → Interpretar...",
        },
        {
          id: "des1", label: "Desenvolvimento 1",
          theory: "No 1º desenvolvimento, reforce sua tese com um repertório diferente do da introdução: teoria social (Bourdieu, Foucault), dado estatístico ou episódio histórico. Apresente → Relacione → Interprete.",
          exercise: (t) => `Para o tema "${t}", escreva o 1º parágrafo de desenvolvimento usando um teórico ou dado estatístico como repertório. Use a estrutura: 'Segundo [fonte], _____. Isso evidencia que _____. Assim, _____.'`,
          placeholder: "Escreva o Desenvolvimento 1 com repertório acadêmico/estatístico...",
        },
        {
          id: "des2", label: "Desenvolvimento 2",
          theory: "O 2º desenvolvimento aprofunda uma causa ou consequência. Cite repertório que evidencie EFEITOS concretos: notícia de jornal, relatório de ONG, série de dados históricos.",
          exercise: (t) => `Para o tema "${t}", escreva o 2º parágrafo usando um repertório que mostre CONSEQUÊNCIAS do problema (notícia, relatório, dados históricos). O parágrafo deve começar com 'Ademais' ou 'Outrossim'.`,
          placeholder: "Escreva o Desenvolvimento 2 com repertório de consequências...",
        },
        {
          id: "conc", label: "Conclusão",
          theory: "A conclusão NÃO é lugar de inserir novo repertório — ela deve retomar o argumento principal e propor a solução. Evite citações novas aqui para não dispersar o foco.",
          exercise: (t) => `Escreva uma conclusão de 3 linhas sobre "${t}" SEM nenhuma citação nova. Apenas: retome a tese + sintetize os argumentos + apresente a proposta de intervenção.`,
          placeholder: "Escreva a conclusão sem repertório novo — só retomada da tese e proposta...",
        },
      ],
    },
    {
      code: "C3",
      title: "Projeto de texto",
      description: "Seleção e organização de argumentos para defender uma tese.",
      sections: [
        {
          id: "intro", label: "Introdução",
          theory: "Uma boa introdução de C3 termina com a TESE: a afirmação central que você vai defender. A tese deve ser clara, posicionada e antever os 2 argumentos que você desenvolverá.",
          exercise: (t) => `Escreva uma introdução de 4 linhas sobre "${t}" que: (1) contextualize o problema, (2) apresente o recorte temático e (3) finalize com uma TESE que já anuncie 2 argumentos que você vai desenvolver.`,
          placeholder: "Escreva sua introdução com tese clara que anuncia 2 argumentos...",
        },
        {
          id: "des1", label: "Desenvolvimento 1",
          theory: "O 1º parágrafo defende o PRIMEIRO argumento da tese. Estrutura eficaz: (1) tópico frasal, (2) desenvolvimento, (3) exemplo/dado, (4) interpretação que reforça a tese.",
          exercise: (t) => `Escreva o 1º parágrafo de desenvolvimento sobre "${t}" usando a estrutura: tópico frasal → argumento → exemplo concreto → conclusão parcial que reforça a tese.`,
          placeholder: "Escreva o Desenvolvimento 1 com estrutura: tópico frasal → argumento → exemplo → conclusão parcial...",
        },
        {
          id: "des2", label: "Desenvolvimento 2",
          theory: "O 2º parágrafo traz um argumento DIFERENTE e complementar. Não repita o raciocínio anterior. Conecte com 'Ademais', 'Por outro lado' ou 'A esse cenário soma-se'.",
          exercise: (t) => `Escreva o 2º parágrafo sobre "${t}" com um ângulo DIFERENTE do 1º argumento. Comece com 'Ademais' ou 'A esse cenário soma-se' e explore uma causa ou consequência distinta.`,
          placeholder: "Escreva o Desenvolvimento 2 com argumento diferente do primeiro...",
        },
        {
          id: "conc", label: "Conclusão",
          theory: "A conclusão deve RETOMAR a tese (sem repetir exatamente) e antecipar a proposta. É o 'para tanto' do texto: fecha os argumentos e aponta a saída.",
          exercise: (t) => `Escreva uma conclusão sobre "${t}" que: (1) retome a tese com outras palavras, (2) sintetize os 2 argumentos em 1 frase e (3) introduza a proposta com 'Portanto' ou 'Diante do exposto'.`,
          placeholder: "Escreva a conclusão retomando a tese e introduzindo a proposta...",
        },
      ],
    },
    {
      code: "C4",
      title: "Coesão",
      description: "Conectivos e mecanismos linguísticos que articulam as ideias do texto.",
      sections: [
        {
          id: "intro", label: "Introdução",
          theory: "Na introdução, a coesão garante que o contexto, o recorte e a tese fluam sem interrupções. Evite listar ideias com 'e...e...e'. Prefira: 'Nesse sentido', 'Sob essa ótica', 'Diante disso'.",
          exercise: (t) => `Reescreva esta introdução sobre "${t}" trocando os conectivos fracos por opções sofisticadas: 'O Brasil tem muitos problemas e ${t.toLowerCase()} é um deles e por isso o governo deve agir e resolver isso.'`,
          placeholder: "Reescreva a introdução com conectivos sofisticados...",
        },
        {
          id: "des1", label: "Desenvolvimento 1",
          theory: "O início do 1º parágrafo NUNCA deve começar com 'E'. Use: 'Em primeiro lugar', 'Primeiramente', 'Nesse contexto', 'Sob essa perspectiva'.",
          exercise: (t) => `Escreva as primeiras 2 frases do 1º parágrafo sobre "${t}" usando um conector de abertura sofisticado (não use 'Em primeiro lugar'). Depois justifique por que o conector escolhido é adequado.`,
          placeholder: "Escreva as primeiras frases com conector sofisticado e justifique a escolha...",
        },
        {
          id: "des2", label: "Desenvolvimento 2",
          theory: "Para o 2º argumento, use conectivos de ADIÇÃO sofisticados: 'Outrossim', 'Ademais', 'A esse contexto soma-se', 'Corrobora esse cenário'. Eles mostram que você amplia, não repete.",
          exercise: (t) => `Escreva o tópico frasal (primeira frase) do 2º parágrafo sobre "${t}" usando 'Ademais' ou 'Outrossim'. Depois reescreva a mesma ideia usando 'A esse cenário soma-se'. Compare os dois.`,
          placeholder: "Escreva com 'Ademais' e depois com 'A esse cenário soma-se' e compare...",
        },
        {
          id: "conc", label: "Conclusão",
          theory: "A conclusão tem conectivos próprios de fechamento: 'Portanto', 'Logo', 'Conclui-se que', 'Diante do exposto'. Escolha um e NÃO repita o conector já usado no texto.",
          exercise: (t) => `Escreva a primeira linha de uma conclusão sobre "${t}" usando um conectivo conclusivo diferente de 'Portanto'. Depois escreva mais 2 opções de primeira linha com conectivos diferentes para treinar a variedade.`,
          placeholder: "Escreva 3 opções de primeira frase da conclusão com conectivos diferentes...",
        },
      ],
    },
    {
      code: "C5",
      title: "Proposta de intervenção",
      description: "Ação detalhada, completa e alinhada aos direitos humanos.",
      sections: [
        {
          id: "intro", label: "Introdução",
          theory: "A introdução NÃO é o lugar da proposta. Aqui, você apenas CONTEXTUALIZA o problema que será resolvido na conclusão. Não adiante soluções antes de argumentar.",
          exercise: (t) => `Escreva uma introdução sobre "${t}" SEM incluir nenhuma proposta de solução — apenas contextualize o problema e apresente sua tese. Depois sublinhue mentalmente onde estaria a tentação de adiantar a proposta.`,
          placeholder: "Escreva a introdução apenas contextualizando o problema, sem proposta...",
        },
        {
          id: "des1", label: "Desenvolvimento 1",
          theory: "No desenvolvimento, explore as CAUSAS do problema para embasar a proposta futura. Ex: 'A falta de investimento público... gera como consequência...'. Isso prepara o leitor para a solução.",
          exercise: (t) => `Escreva um parágrafo sobre "${t}" explorando as CAUSAS estruturais do problema. Termine o parágrafo com uma frase que crie urgência para a solução (sem ainda propô-la).`,
          placeholder: "Explore as causas do problema e crie urgência sem ainda propor a solução...",
        },
        {
          id: "des2", label: "Desenvolvimento 2",
          theory: "O 2º desenvolvimento explora as CONSEQUÊNCIAS do problema — o que agrava a situação. Isso cria urgência para a solução que virá. Use 'Esse cenário perpetua... o que aprofunda...'.",
          exercise: (t) => `Escreva um parágrafo sobre "${t}" explorando as CONSEQUÊNCIAS do problema a longo prazo. Comece com 'Ademais' e mostre como o problema se perpetua e se agrava sem intervenção.`,
          placeholder: "Explore as consequências do problema começando com 'Ademais'...",
        },
        {
          id: "conc", label: "Conclusão",
          theory: "A proposta COMPLETA tem 5 elementos obrigatórios: (1) AGENTE — quem age? (2) AÇÃO — o que faz? (3) MEIO — como faz? (4) FINALIDADE — por quê? (5) DETALHAMENTO — com qual recurso/lei? Faltando um, a nota cai.",
          exercise: (t) => `Monte a proposta de intervenção COMPLETA para o tema "${t}". Use o modelo: 'Cabe ao [AGENTE], por meio de [MEIO], [AÇÃO], a fim de [FINALIDADE], com [DETALHAMENTO].' Preencha todos os 5 elementos obrigatórios.`,
          placeholder: "Cabe ao [AGENTE], por meio de [MEIO], [AÇÃO], a fim de [FINALIDADE], com [DETALHAMENTO]...",
        },
      ],
    },
  ];



// Daily Themes are imported from src/data/themes.ts



const repertories = [
  { category: "Leis", title: "Constituição Federal de 1988", author: "Artigo 6º", image: constituicaoImage, body: "Use para sustentar direitos sociais como educação, saúde, moradia e alimentação — sempre conectando o direito à falha de sua efetivação." },
  { category: "Livros", title: "Geografia da Fome", author: "Josué de Castro", image: geografiaImage, body: "Ajuda a argumentar que a fome não é natural: decorre de escolhas políticas e estruturas econômicas excludentes." },
  { category: "Filmes", title: "Nunca Me Sonharam", author: "Cacau Rhoden", image: cinemaImage, body: "Documentário útil em temas sobre ensino médio, desigualdade educacional, juventude e projeto de vida." },
];

const createInitialTelemetry = (): WritingTelemetry => ({
  pasteAttempts: 0,
  pastedChars: 0,
  largeInsertChars: 0,
  typedChars: 0,
  backspaces: 0,
  tabSwitches: 0,
  startedAt: null,
});

function useMountAnimationProgress(
  triggerKey: string,
  disabled: boolean,
  durationMs = 1150,
  delayMs = 90,
): number {
  const [progress, setProgress] = useState(() => (disabled ? 1 : 0));

  useEffect(() => {
    if (disabled) {
      setProgress(1);
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setProgress(1);
      return;
    }

    setProgress(0);
    let rafId = 0;
    let startTs: number | null = null;
    const delayTimer = window.setTimeout(() => {
      const step = (ts: number) => {
        if (startTs === null) startTs = ts;
        const raw = Math.min(1, (ts - startTs) / durationMs);
        // Curva ease-out quartic suave e orgânica
        const eased = 1 - Math.pow(1 - raw, 4);
        setProgress(eased);
        if (raw < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };
      rafId = window.requestAnimationFrame(step);
    }, delayMs);

    return () => {
      window.clearTimeout(delayTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [triggerKey, disabled, durationMs, delayMs]);

  return progress;
}

export function EssayApp() {
  const [section, setSection] = useState<Section>("dashboard");
  const [dashboardVisitKey, setDashboardVisitKey] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedEssay, setSelectedEssay] = useState<any | null>(null);
  const [activeCompetency, setActiveCompetency] = useState(0);
  const [filter, setFilter] = useState("Todos");
  const [labTab, setLabTab] = useState<"digital" | "photo">("digital");
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [photoTranscription, setPhotoTranscription] = useState<PhotoTranscriptionResult | null>(null);
  const [transcribingPhoto, setTranscribingPhoto] = useState(false);
  const [analyzingPhoto, setAnalyzingPhoto] = useState(false);
  const [submittedFromPhoto, setSubmittedFromPhoto] = useState(false);
  const [result, setResult] = useState<Correction | null>(null);
  const [correcting, setCorrecting] = useState(false);
  const [error, setError] = useState("");
  const [timer, setTimer] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0); // cronômetro: segundos decorridos
  const timerIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const telemetryRef = useRef<WritingTelemetry>(createInitialTelemetry());
  const [pasteBlockedCount, setPasteBlockedCount] = useState(0);

  const resetTelemetry = () => {
    telemetryRef.current = createInitialTelemetry();
    setPasteBlockedCount(0);
  };

  // Monitora trocas de aba durante a escrita no laboratório
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && section === "laboratorio" && telemetryRef.current.startedAt) {
        telemetryRef.current.tabSwitches += 1;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [section]);

  const handleLabTextChange = (nextText: string) => {
    const t = telemetryRef.current;
    if (!t.startedAt && nextText.trim().length > 0) {
      t.startedAt = Date.now();
    }
    const delta = nextText.length - text.length;
    if (delta < 0) {
      t.backspaces += 1;
    } else if (delta > 28 && !allowPasteInLab) {
      // Salto grande sem digitação progressiva (possível bypass de cola ou ferramenta externa)
      t.largeInsertChars += delta;
    } else if (delta > 0) {
      t.typedChars += delta;
    }
    setText(nextText);
  };

  const handleLabPasteBlocked = (pastedLength: number) => {
    telemetryRef.current.pasteAttempts += 1;
    telemetryRef.current.pastedChars += pastedLength;
    setPasteBlockedCount(telemetryRef.current.pasteAttempts);
    toast.warning("Colar texto pronto não é permitido", {
      description: "Escreva a redação com suas próprias palavras para garantir uma nota real.",
    });
  };

  const handleLabSmallPaste = (pastedLength: number) => {
    telemetryRef.current.pastedChars += pastedLength;
  };

  useEffect(() => {
    if (timer) {
      timerIntervalRef.current = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    }
    return () => {
      if (timerIntervalRef.current) {
        clearInterval(timerIntervalRef.current);
        timerIntervalRef.current = null;
      }
    };
  }, [timer]);
  const [chatTarget, setChatTarget] = useState<any>(null);
  const [profileTarget, setProfileTarget] = useState<any>(null);
  const getTodayThemeIndex = () => {
    const day = new Date().getDay(); // 0 = Domingo, 1 = Segunda...
    const index = day === 0 ? 6 : day - 1;
    // Garante que o índice não passe do tamanho do array
    return index < dailyThemes.length ? index : 0;
  };

  const [selectedDay, setSelectedDay] = useState(getTodayThemeIndex()); // dia atual dinâmico
  const fileRef = useRef<HTMLInputElement>(null);
  const runCorrection = useServerFn(correctEssay);
  const runPhotoTranscribe = useServerFn(transcribeHandwrittenEssay);
  const runPhotoAnalyze = useServerFn(analyzeHandwrittenEssay);
  const { user, signOut, isLoading } = useAuth();
  const { devMode, devBypassPaste, devBypassAiBlock } = useTheme();
  const devToolsActive = isDeveloperAccount(user) && devMode;
  const allowPasteInLab = devToolsActive && devBypassPaste;
  const bypassAiBlockInLab = devToolsActive && devBypassAiBlock;
  const navigate = useNavigate();
  const { preferences, isLoading: isPrefsLoading } = useUserPreferences();
  const { saveEssay, essays } = useEssays();
  const { unreadCount, refreshNotifications, notifications, sendCustomDeviceNotification } = useNotifications();

  const unreadMessagesCount = useMemo(() => {
    if (!notifications || !Array.isArray(notifications)) return 0;
    return notifications.filter((n) => n?.type === "message" && !n?.isRead).length;
  }, [notifications]);

  const unreadNotifsCount = useMemo(() => {
    if (!notifications || !Array.isArray(notifications)) return 0;
    return notifications.filter((n) => n?.type !== "message" && !n?.isRead).length;
  }, [notifications]);

  const streakDays = useMemo(() => {
    if (!essays || essays.length === 0) return 0;
    const dates = new Set(
      essays.map((e) => new Date(e.created_at).toISOString().split("T")[0])
    );

    let streak = 0;
    const checkDate = new Date();
    const todayStr = checkDate.toISOString().split("T")[0];

    if (!dates.has(todayStr)) {
      checkDate.setDate(checkDate.getDate() - 1);
      const yesterdayStr = checkDate.toISOString().split("T")[0];
      if (!dates.has(yesterdayStr)) {
        return 0;
      }
    }

    while (true) {
      const dStr = checkDate.toISOString().split("T")[0];
      if (dates.has(dStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }, [essays]);

  useEffect(() => {
    if (isLoading || (user && isPrefsLoading)) return;
    if (user === null) {
      navigate({ to: '/login' });
    } else if (user && preferences && !preferences.hasCompletedOnboarding) {
      navigate({ to: '/onboarding' });
    }
  }, [user, preferences, isLoading, isPrefsLoading, navigate]);

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    return { words, chars: text.length, lines: Math.min(30, Math.max(1, Math.ceil(text.length / 78))) };
  }, [text]);
  const activeTheme = (dailyThemes[selectedDay] || dailyThemes[0])!;

  function goTo(next: Section) {
    if (next === "dashboard") {
      setDashboardVisitKey((k) => k + 1);
    }
    setSection(next);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function applyTranscribedTextToLab(nextText: string) {
    setText(nextText);
    telemetryRef.current = {
      ...telemetryRef.current,
      startedAt: telemetryRef.current.startedAt ?? Date.now(),
      pasteAttempts: 0,
      pastedChars: 0,
      largeInsertChars: 0,
      typedChars: nextText.length,
    };
  }

  function handleClearPhoto() {
    setPreview(null);
    setPhotoTranscription(null);
    setSubmittedFromPhoto(false);
    setError("");
  }

  async function handlePhotoTranscribe() {
    if (!preview) {
      toast.error("Tire ou escolha uma foto da folha antes de transcrever.");
      return;
    }
    setTranscribingPhoto(true);
    setError("");
    const currentThemeItem = dailyThemes[selectedDay];
    try {
      let ocrResult: PhotoTranscriptionResult;
      try {
        ocrResult = await runPhotoTranscribe({
          data: {
            imageDataUrl: preview,
            ...(currentThemeItem?.topic ? { topic: currentThemeItem.topic } : {}),
            ...(currentThemeItem?.hint ? { themeHint: currentThemeItem.hint } : {}),
          },
        });
      } catch (err) {
        console.warn("[handlePhotoTranscribe] Erro na chamada de transcrição:", err);
        ocrResult = {
          success: false,
          mode: "unavailable",
          transcribedText: "",
          uncertainWords: [],
          confidence: "baixa",
          detectedParagraphs: 0,
          warningMessage:
            "Verifique se há algum erro na escrita (ortografia, acentuação, pontuação ou palavras lidas de forma diferente da sua letra) antes de finalizar a análise.",
          error:
            "Não foi possível conectar ao serviço de leitura de imagem agora. Você ainda pode digitar seu texto ao lado olhando para a foto e verificar se há erros na escrita.",
        };
      }

      setPhotoTranscription(ocrResult);
      if (ocrResult.success && ocrResult.transcribedText) {
        applyTranscribedTextToLab(ocrResult.transcribedText);
        toast.success("Texto transcrito pela IA!", {
          description: "Verifique se há algum erro na escrita antes de enviar para correção.",
        });
      } else {
        toast.warning(
          ocrResult.mode === "no_text"
            ? "Não foi possível ler texto na foto"
            : "Transcrição automática indisponível",
          {
            description: ocrResult.error || ocrResult.warningMessage,
          },
        );
      }
    } finally {
      setTranscribingPhoto(false);
    }
  }

  async function handlePhotoAnalyzeDirect() {
    if (!preview) {
      toast.error("Tire ou escolha uma foto da folha antes de analisar.");
      return;
    }
    setAnalyzingPhoto(true);
    setCorrecting(true);
    setError("");
    const currentThemeItem = dailyThemes[selectedDay];
    try {
      const response = await runPhotoAnalyze({
        data: {
          imageDataUrl: preview,
          ...(bypassAiBlockInLab ? { bypassAiBlock: true } : {}),
          ...(currentThemeItem?.topic ? { topic: currentThemeItem.topic } : {}),
          ...(currentThemeItem?.hint ? { themeHint: currentThemeItem.hint } : {}),
          ...(preferences?.targetScore ? { targetScore: preferences.targetScore } : {}),
          ...(preferences?.college ? { college: preferences.college } : {}),
          ...(preferences?.course ? { course: preferences.course } : {}),
        },
      });

      setPhotoTranscription(response.transcription);
      if (response.transcription.transcribedText) {
        applyTranscribedTextToLab(response.transcription.transcribedText);
      }

      if (!response.correction) {
        toast.warning("Revise o texto antes de analisar", {
          description:
            response.transcription.error ||
            "Não foi possível concluir a leitura automática da foto. Confira ou digite o texto ao lado.",
        });
        return;
      }

      let correction = response.correction;
      if (bypassAiBlockInLab && correction.aiDetection?.blocked) {
        correction = {
          ...correction,
          aiDetection: {
            ...correction.aiDetection,
            blocked: false,
            verdict: "humano",
          },
        };
      }

      setSubmittedFromPhoto(true);
      setResult(correction);
      window.scrollTo({ top: 0, behavior: "smooth" });

      if (correction.aiDetection?.blocked && !bypassAiBlockInLab) {
        toast.error("Redação zerada (Nota 0) pelo detector de IA", {
          description:
            "Foram detectados mais de 50% de indícios de texto gerado por IA ou cópia. A nota foi zerada.",
        });
        return;
      }

      toast.success("Redação da foto analisada!", {
        description:
          "Verifique na tela de resultado se há algum erro na escrita ou na leitura da foto.",
      });

      if (currentThemeItem) {
        await saveEssay({
          theme_day: currentThemeItem.day,
          theme_topic: currentThemeItem.topic,
          essay_text: response.transcription.transcribedText,
          score: correction.score,
          competencies: correction.competencies,
          strengths: correction.strengths,
          improvements: correction.improvements,
          annotations: correction.annotations,
        });
        await refreshNotifications();
      }
    } catch (caught) {
      const msg =
        caught instanceof Error
          ? caught.message
          : "Não foi possível analisar a foto agora. Tente transcrever ou enviar novamente.";
      setError(msg);
      toast.error(msg);
    } finally {
      setAnalyzingPhoto(false);
      setCorrecting(false);
    }
  }

  async function handleCorrection(overrideText?: string, options?: { fromPhoto?: boolean }) {
    const isFromPhoto = Boolean(options?.fromPhoto);
    const trimmed = (overrideText !== undefined ? overrideText : text).trim();
    if (trimmed.length < 30) {
      const msg = "Escreva pelo menos algumas frases (mínimo de 30 caracteres) antes de solicitar a correção.";
      setError(msg);
      toast.error(msg);
      return;
    }
    setCorrecting(true);
    setError("");
    const now = Date.now();
    const telemetrySnapshot: WritingTelemetry = isFromPhoto
      ? {
          pasteAttempts: 0,
          pastedChars: 0,
          largeInsertChars: 0,
          typedChars: trimmed.length,
          backspaces: 0,
          tabSwitches: 0,
          startedAt: now,
          submittedAt: now,
        }
      : {
          ...telemetryRef.current,
          submittedAt: now,
        };
    const currentThemeItem = dailyThemes[selectedDay];
    try {
      let correction: Correction;
      try {
        // Tenta enviar para o servidor de correção + detector de IA com o tema ativo
        correction = await runCorrection({
          data: {
            essay: trimmed,
            telemetry: telemetrySnapshot,
            ...(bypassAiBlockInLab ? { bypassAiBlock: true } : {}),
            ...(currentThemeItem?.topic ? { topic: currentThemeItem.topic } : {}),
            ...(currentThemeItem?.hint ? { themeHint: currentThemeItem.hint } : {}),
            ...(preferences?.targetScore ? { targetScore: preferences.targetScore } : {}),
            ...(preferences?.college ? { college: preferences.college } : {}),
            ...(preferences?.course ? { course: preferences.course } : {}),
          }
        });
      } catch (networkOrServerErr) {
        console.warn("[handleCorrection] Fallback local ativado para mobile/offline:", networkOrServerErr);
        // Fallback imediato: roda a avaliação oficial + detector de IA diretamente no navegador!
        correction = evaluateEssayHeuristically(trimmed, {
          telemetry: telemetrySnapshot,
          ...(bypassAiBlockInLab ? { bypassAiBlock: true } : {}),
          ...(currentThemeItem?.topic ? { topic: currentThemeItem.topic } : {}),
          ...(currentThemeItem?.hint ? { themeHint: currentThemeItem.hint } : {}),
          ...(preferences?.targetScore ? { targetScore: preferences.targetScore } : {}),
          ...(preferences?.college ? { college: preferences.college } : {}),
          ...(preferences?.course ? { course: preferences.course } : {}),
        });
      }

      if (bypassAiBlockInLab && correction.aiDetection?.blocked) {
        correction = {
          ...correction,
          aiDetection: {
            ...correction.aiDetection,
            blocked: false,
            verdict: "humano",
          },
        };
      }

      setSubmittedFromPhoto(isFromPhoto);
      setResult(correction);
      // Rola a tela para o topo para que o resultado apareça de imediato no celular
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Bloqueio anti-burla: redações com > 50% de indício de IA/cópia são zeradas e não contam na média
      if (correction.aiDetection?.blocked && !bypassAiBlockInLab) {
        toast.error("Redação zerada (Nota 0) pelo detector de IA", {
          description: "Foram detectados mais de 50% de indícios de texto gerado por IA ou cópia. A nota foi zerada.",
        });
        return;
      }

      if (correction.aiDetection?.verdict === "suspeito") {
        toast.warning("Atenção à autenticidade do texto", {
          description: "Alguns trechos pareceram padronizados demais. Veja os detalhes no relatório.",
        });
      }

      if (currentThemeItem) {
        await saveEssay({
          theme_day: currentThemeItem.day,
          theme_topic: currentThemeItem.topic,
          essay_text: trimmed,
          score: correction.score,
          competencies: correction.competencies,
          strengths: correction.strengths,
          improvements: correction.improvements,
          annotations: correction.annotations,
        });
        await refreshNotifications();
      }
    } catch (caught) {
      const msg = caught instanceof Error ? caught.message : "Não foi possível corrigir agora. Tente novamente em instantes.";
      setError(msg);
      toast.error(msg);
    } finally {
      setCorrecting(false);
    }
  }

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="app-shell-root min-h-screen bg-background text-foreground">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[65] bg-black/45 lg:hidden"
        />
      )}
      <aside className={`app-sidebar fixed inset-y-0 left-0 z-[70] w-[272px] max-w-[82vw] overflow-hidden border-r border-sidebar-border bg-sidebar shadow-2xl lg:shadow-none p-3.5 lg:w-68 lg:max-w-none lg:px-4 lg:py-5 transition-transform duration-200 ease-out lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-full flex-col">
          {/* Logo & Marca Aprova Red */}
          <div className="mb-3.5 flex items-center justify-between px-1 lg:mb-5">
            <button
              type="button"
              onClick={() => goTo("dashboard")}
              className="group text-left transition-opacity hover:opacity-90"
              aria-label="Ir para o início do Aprova Red"
            >
              <span className="lg:hidden">
                <BrandMark size="sm" subtitle={null} />
              </span>
              <span className="hidden lg:inline-flex">
                <BrandMark size="md" subtitle="Redação ENEM" />
              </span>
            </button>
            <Button variant="ghost" size="icon" className="lg:hidden size-8 rounded-lg shrink-0" onClick={() => setMobileOpen(false)} aria-label="Fechar menu">
              <X className="size-4.5" />
            </Button>
          </div>

          {/* Ação Principal: Laboratório */}
          <div className="mb-3.5 lg:mb-5">
            <button
              type="button"
              onClick={() => goTo("laboratorio")}
              className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors duration-150 ${section === "laboratorio"
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                  : "bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shadow-primary/20"
                }`}
            >
              <span className="flex items-center gap-2.5">
                <PenLine className="size-4 shrink-0" />
                <span>Escrever redação</span>
              </span>
              <ArrowRight className="size-3.5 opacity-80 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          {/* Navegação Principal em Categorias (simplificada no celular) */}
          <div className="flex-1 space-y-3.5 lg:space-y-5 overflow-y-auto pr-1 -mr-1">
            {/* Seção Principal */}
            <div>
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-muted-foreground/65 lg:pb-1.5">
                Menu
              </p>
              <nav className="space-y-0.5" aria-label="Navegação principal">
                {mainNavItems.map((item) => {
                  const isActive = section === item.id;
                  const hideOnMobile = item.id === "notificacoes" || item.id === "configuracoes";
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={isActive ? "true" : "false"}
                      onClick={() => goTo(item.id)}
                      className={`app-nav-item btn-tactile group relative w-full items-center gap-3 rounded-xl px-3 py-2 lg:py-2.5 text-[13.5px] transition-colors duration-100 ${
                        hideOnMobile ? "hidden lg:flex" : "flex"
                      } ${isActive
                          ? "bg-accent/95 text-accent-foreground font-semibold ring-1 ring-border/75 shadow-2xs"
                          : "text-muted-foreground font-medium hover:bg-secondary/75 hover:text-foreground"
                        }`}
                    >
                      {isActive && (
                        <span className="app-nav-indicator animate-pop-in absolute left-1 top-2 bottom-2 w-1 rounded-full bg-primary" />
                      )}
                      <span className="app-nav-icon-wrap inline-grid shrink-0 place-items-center" data-nav-id={item.id}>
                        <item.icon className={`size-4 shrink-0 transition-transform duration-100 ${isActive ? "text-primary scale-105" : "text-muted-foreground group-hover:text-foreground group-hover:scale-105"}`} />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Seção de Estudo & Prática */}
            <div>
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-muted-foreground/65 lg:pb-1.5">
                Estudos
              </p>
              <nav className="space-y-0.5" aria-label="Navegação de estudos">
                {studyNavItems.map((item) => {
                  const isActive = section === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={isActive ? "true" : "false"}
                      onClick={() => goTo(item.id)}
                      className={`app-nav-item btn-tactile group relative flex w-full items-center gap-3 rounded-xl px-3 py-2 lg:py-2.5 text-[13.5px] transition-colors duration-100 ${isActive
                          ? "bg-accent/95 text-accent-foreground font-semibold ring-1 ring-border/75 shadow-2xs"
                          : "text-muted-foreground font-medium hover:bg-secondary/75 hover:text-foreground"
                        }`}
                    >
                      {isActive && (
                        <span className="app-nav-indicator animate-pop-in absolute left-1 top-2 bottom-2 w-1 rounded-full bg-primary" />
                      )}
                      <span className="app-nav-icon-wrap inline-grid shrink-0 place-items-center" data-nav-id={item.id}>
                        <item.icon className={`size-4 shrink-0 transition-transform duration-100 ${isActive ? "text-primary scale-105" : "text-muted-foreground group-hover:text-foreground group-hover:scale-105"}`} />
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Atalhos Rápidos Compactos (Chat e Notificações) — apenas desktop */}
            <div className="hidden lg:block rounded-2xl border border-border/70 bg-secondary/40 p-2.5">
              <div className="mb-2 flex items-center justify-between px-1">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  Comunidade
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => goTo("mensagens")}
                  className={`flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-all ${section === "mensagens"
                      ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border/60"
                    }`}
                  title="Abrir Mensagens"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <MessageCircle className="size-3.5 shrink-0" />
                    <span>Chat</span>
                  </span>
                  {unreadMessagesCount > 0 && (
                    <span className={`tabular-nums flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${section === "mensagens"
                        ? "bg-primary-foreground text-primary"
                        : "bg-primary text-primary-foreground"
                      }`}>
                      {unreadMessagesCount > 9 ? "9+" : unreadMessagesCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => goTo("notificacoes")}
                  className={`flex items-center justify-between gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-all ${section === "notificacoes"
                      ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                      : "bg-card text-muted-foreground hover:text-foreground border border-border/60"
                    }`}
                  title="Abrir Notificações"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <Bell className="size-3.5 shrink-0" />
                    <span>Avisos</span>
                  </span>
                  {unreadNotifsCount > 0 && (
                    <span className={`tabular-nums flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold ${section === "notificacoes"
                        ? "bg-primary-foreground text-primary"
                        : "bg-primary text-primary-foreground"
                      }`}>
                      {unreadNotifsCount > 9 ? "9+" : unreadNotifsCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Rodapé: Sequência & Logout */}
          <div className="mt-2.5 pt-2.5 lg:mt-4 lg:pt-3 border-t border-border/70 space-y-1.5 lg:space-y-2">
            <div className="rounded-2xl border border-border/75 bg-secondary/35 p-2.5 lg:p-3.5 transition-colors hover:border-border">
              <div className="flex items-center justify-between lg:mb-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground lg:gap-2.5">
                  <InteractiveFlame size="sm" active={streakDays > 0} animated />
                  <span className="tabular-nums">{streakDays} {streakDays === 1 ? "dia" : "dias"}</span>
                  <span className="text-muted-foreground font-normal">seguidos</span>
                </div>
                {streakDays > 0 && (
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                    Ativo
                  </span>
                )}
              </div>
              <Progress value={streakDays > 0 ? Math.min(100, streakDays * 20) : 0} className="hidden lg:block h-1 bg-background" />
              <p className="hidden lg:block mt-2 text-[11px] leading-snug text-muted-foreground">
                {streakDays > 0
                  ? "Ótimo ritmo. Mantenha sua constância semanal."
                  : "Escreva hoje no laboratório para iniciar sua sequência."}
              </p>
            </div>

            <Button
              variant="ghost"
              onClick={async () => { await signOut(); navigate({ to: '/login' }); }}
              className="w-full justify-start rounded-xl px-3 py-2 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
            >
              <LogOut className="mr-2 size-3.5" /> Sair da conta
            </Button>
          </div>
        </div>
      </aside>

      <main className="app-main lg:ml-68">
        <header className="app-header sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-border/70 bg-background/95 px-3 md:h-16 md:px-6 lg:bg-background/85 lg:backdrop-blur-md lg:px-8">
          <div className="flex items-center gap-2 min-w-0 shrink-0 sm:gap-3">
            <Button variant="ghost" size="icon" className="lg:hidden size-9 shrink-0 rounded-xl" onClick={() => setMobileOpen(true)} aria-label="Abrir menu">
              <Menu className="size-5" />
            </Button>
            <div className="lg:hidden shrink-0">
              <BrandMark size="sm" subtitle={null} />
            </div>
            <div key={section} className="animate-tab-in hidden lg:flex items-center gap-2 text-sm min-w-0">
              <span className="font-heading font-bold text-foreground">{sectionHeaderTitles[section]}</span>
              {preferences?.course && (
                <>
                  <span className="text-muted-foreground/40">•</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {preferences.course}{preferences.college ? ` · ${preferences.college}` : ""}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 lg:gap-2.5 shrink-0">
            {section !== "laboratorio" && (
              <Button
                onClick={() => goTo("laboratorio")}
                size="sm"
                className="hidden md:inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-semibold h-9 px-3.5 shadow-xs shadow-primary/20"
              >
                <PenLine className="size-3.5" />
                <span>Nova redação</span>
              </Button>
            )}

            <ThemeQuickToggle className="hidden sm:inline-flex" />

            <Button
              variant="ghost"
              size="icon"
              onClick={() => goTo("configuracoes")}
              className={`group relative size-9 shrink-0 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ${section === "configuracoes" ? "bg-accent text-primary" : ""
                }`}
              title="Configurações"
              aria-label="Abrir configurações"
            >
              <Settings className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => goTo("mensagens")}
              className={`hidden sm:inline-flex relative size-9 shrink-0 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ${section === "mensagens" ? "bg-accent text-primary" : ""
                }`}
              title="Mensagens"
              aria-label="Abrir mensagens"
            >
              <MessageCircle className="size-4" />
              {unreadMessagesCount > 0 && (
                <span className="animate-pop-in tabular-nums absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground shadow-xs">
                  {unreadMessagesCount > 9 ? "9+" : unreadMessagesCount}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => goTo("notificacoes")}
              className={`relative size-9 shrink-0 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors ${section === "notificacoes" ? "bg-accent text-primary" : ""
                }`}
              title="Notificações"
              aria-label="Abrir notificações"
            >
              <Bell className="size-4" />
              {unreadNotifsCount > 0 && (
                <span className="animate-pop-in tabular-nums absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground shadow-xs">
                  {unreadNotifsCount > 9 ? "9+" : unreadNotifsCount}
                </span>
              )}
            </Button>

            <div className="h-5 w-px bg-border mx-1 hidden sm:block" />

            <button
              type="button"
              onClick={() => { setProfileTarget(null); goTo("perfil"); }}
              className="flex shrink-0 items-center gap-2.5 rounded-xl p-0.5 sm:p-1 sm:pr-2 hover:bg-secondary transition-colors text-left"
              aria-label="Ir para meu perfil"
              title="Meu perfil"
            >
              <div className="hidden text-right sm:block">
                <strong className="block text-xs font-semibold leading-tight text-foreground">
                  {preferences?.full_name || user?.email?.split('@')[0] || 'Estudante'}
                </strong>
                <small className="tabular-nums text-[11px] text-muted-foreground">
                  Meta {preferences?.targetScore ? `${preferences.targetScore}` : '900+'}
                </small>
              </div>
              <SafeAvatar
                src={preferences?.avatar_url}
                name={preferences?.full_name || user?.email || "A"}
                className="grid size-8 sm:size-9 place-items-center rounded-full bg-accent text-primary text-xs font-bold ring-1 ring-primary/15 overflow-hidden"
              />
            </button>
          </div>
        </header>

        <div key={section} className={`animate-view-enter mx-auto max-w-7xl ${section === "mensagens" ? "p-0 md:p-6 lg:p-8" : "p-4 md:p-8 lg:p-10"}`}>
          {section === "dashboard" && <Dashboard key={dashboardVisitKey} goTo={goTo} />}
          {section === "feed" && (
            <SocialFeed
              goTo={goTo}
              onOpenEssay={setSelectedEssay}
              onStartChat={(profile) => {
                setChatTarget(profile);
                goTo("mensagens");
              }}
              onOpenProfile={(profile) => {
                setProfileTarget(profile);
                setSection("perfil");
              }}
            />
          )}
          {section === "perfil" && (
            <StudentProfile
              targetProfile={profileTarget}
              onBackToMyProfile={() => setProfileTarget(null)}
              onOpen={setSelectedEssay}
              goTo={(s: string) => {
                if (s === "perfil") setProfileTarget(null);
                goTo(s as Section);
              }}
              onStartChat={(profile) => {
                setChatTarget(profile);
                goTo("mensagens");
              }}
            />
          )}
          {section === "notificacoes" && <Notifications goTo={goTo} onStartChat={(profile) => { setChatTarget(profile); goTo("mensagens"); }} onOpenEssay={(essay) => setSelectedEssay(essay)} />}
          {section === "mensagens" && <Messages initialUser={chatTarget} onClearInitial={() => setChatTarget(null)} />}
          {section === "curso" && <CourseTarget goTo={goTo} />}
          {section === "mural" && <Mural onOpen={setSelectedEssay} currentTheme={activeTheme} />}
          {section === "competencias" && <Competencies active={activeCompetency} setActive={setActiveCompetency} currentTheme={activeTheme} />}
          {section === "repertorio" && (
            <Repertory
              filter={filter}
              setFilter={setFilter}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
              goTo={goTo}
            />
          )}
          {section === "treinamento" && <TrainingSection goTo={goTo} />}
          {section === "configuracoes" && (
            <SettingsSection
              onGoToProfile={() => {
                setProfileTarget(null);
                goTo("perfil");
              }}
              onSignOut={async () => {
                await signOut();
                navigate({ to: "/login" });
              }}
            />
          )}
          {section === "laboratorio" && (
            <Laboratory
              tab={labTab}
              setTab={setLabTab}
              text={text}
              setText={setText}
              onTextChange={handleLabTextChange}
              onPasteBlocked={handleLabPasteBlocked}
              onSmallPaste={handleLabSmallPaste}
              onResetTelemetry={resetTelemetry}
              pasteBlockedCount={pasteBlockedCount}
              stats={stats}
              timer={timer}
              setTimer={setTimer}
              timerSeconds={timerSeconds}
              setTimerSeconds={setTimerSeconds}
              preview={preview}
              fileRef={fileRef}
              setPreview={setPreview}
              photoTranscription={photoTranscription}
              setPhotoTranscription={setPhotoTranscription}
              transcribingPhoto={transcribingPhoto}
              analyzingPhoto={analyzingPhoto}
              submittedFromPhoto={submittedFromPhoto}
              onApplyTranscribedText={applyTranscribedTextToLab}
              onClearPhoto={handleClearPhoto}
              onPhotoTranscribe={handlePhotoTranscribe}
              onPhotoAnalyzeDirect={handlePhotoAnalyzeDirect}
              correcting={correcting}
              error={error}
              handleCorrection={() => handleCorrection()}
              handlePhotoCorrection={() => handleCorrection(text, { fromPhoto: true })}
              result={result}
              setResult={setResult}
              selectedDay={selectedDay}
              setSelectedDay={setSelectedDay}
            />
          )}
        </div>
      </main>

      <Dialog open={Boolean(selectedEssay)} onOpenChange={(open) => !open && setSelectedEssay(null)}>
        <DialogContent className="max-h-[86vh] max-w-3xl overflow-y-auto rounded-xl">
          {selectedEssay && <><DialogHeader><div className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary"><Award className="size-4" /> Redação comentada</div><DialogTitle className="text-2xl">{selectedEssay.title}</DialogTitle><DialogDescription>{selectedEssay.author}</DialogDescription></DialogHeader><div className="space-y-4 leading-7 text-foreground mt-4">{selectedEssay.text.map((p: string, i: number) => {
            const sentences = p.split('. ');
            const firstSentence = sentences[0] + (sentences.length > 1 ? '.' : '');
            const restOfText = sentences.length > 1 ? ' ' + sentences.slice(1).join('. ') : '';

            const highlightColor = i === 0 ? "bg-sky-200/55 text-sky-950 dark:bg-sky-900/40 dark:text-sky-100" : i === 1 ? "bg-emerald-200/55 text-emerald-950 dark:bg-emerald-900/40 dark:text-emerald-100" : "bg-rose-200/55 text-rose-950 dark:bg-rose-900/40 dark:text-rose-100";
            const tipColorClass = i === 0 ? "border-sky-600 bg-sky-50 text-sky-950 dark:bg-sky-900/40 dark:text-sky-50" : i === 1 ? "border-emerald-600 bg-emerald-50 text-emerald-950 dark:bg-emerald-900/40 dark:text-emerald-50" : "border-primary bg-accent text-foreground dark:bg-primary/20 dark:text-rose-50";
            const label = i === 0 ? "Ponto Positivo: Tese clara e repertório bem conectado." : i === 1 ? "Ponto Positivo: Argumentação progressiva, mantendo o recorte temático." : "Ponto Positivo: Intervenção completa (agente, ação, meio e finalidade).";

            return (
              <div key={i} className="relative p-5 rounded-xl border border-border bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.02)_10px,rgba(0,0,0,0.02)_20px)] dark:bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(255,255,255,0.02)_10px,rgba(255,255,255,0.02)_20px)] shadow-sm">
                <p className="text-base relative z-10">
                  <span className={`px-1.5 py-0.5 rounded font-medium ${highlightColor}`}>{firstSentence}</span>
                  {restOfText}
                </p>
                <p className={`mt-4 flex items-center rounded-lg border-l-4 p-3 text-sm font-semibold relative z-10 shadow-sm ${tipColorClass}`}>
                  <Lightbulb className="mr-2 size-4 flex-shrink-0" />
                  {label}
                </p>
              </div>
            );
          })}</div></>}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function PageTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mb-7">
      <p className="mb-1.5 inline-block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
        {eyebrow}
      </p>
      <h1 className="font-heading text-2xl font-extrabold tracking-[-0.032em] text-foreground md:text-[2rem] md:leading-tight">
        {title}
      </h1>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function CourseTarget({ goTo }: { goTo: (section: Section) => void }) {
  const { preferences } = useUserPreferences();
  const { stats: essayStats } = useEssays();
  const targetScoreNum = preferences?.targetScore ? parseInt(preferences.targetScore, 10) : 900;
  const course = preferences?.course || "Medicina";
  const college = preferences?.college || "USP";
  const stateUf = (preferences?.state || "SP").toUpperCase();

  const scoreInfo = getCourseScoreInfo(stateUf, college, course);
  const avgRequired = scoreInfo.avgScore;
  const hoursPerWeek = targetScoreNum > 800 ? 4 : targetScoreNum > 700 ? 3 : 2;
  const currentAvg = essayStats.averageScore;
  const distance = Math.max(0, targetScoreNum - currentAvg);
  const stateRows = getStateComparisonRows(stateUf, course, college);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <PageTitle eyebrow="Seu objetivo" title={`Meta: ${course} na ${college}`} description="Entenda a nota média para passar no seu estado e o ritmo necessário na redação." />
        <Button variant="outline" size="sm" onClick={() => goTo("configuracoes")} className="mb-7 rounded-xl text-xs font-semibold gap-1.5">
          <Settings className="size-3.5" />
          Trocar faculdade ou curso
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <div style={{ "--stagger": 0 } as React.CSSProperties} className="animate-card-rise card-interactive group rounded-2xl border border-border bg-card p-6 hover:border-primary/35">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Sua meta na redação</span>
            <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary transition-all duration-250 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:-rotate-3"><Target className="size-4" /></span>
          </div>
          <p className="animate-number-pop font-heading text-3xl font-extrabold tabular-nums text-foreground">{targetScoreNum}</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Recomendado p/ {course}: <strong className="text-foreground">{scoreInfo.essayRecommended}+ pts</strong> na redação.</p>
        </div>

        <div style={{ "--stagger": 1 } as React.CSSProperties} className="animate-card-rise card-interactive group rounded-2xl border border-border bg-card p-6 hover:border-emerald-500/35">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Nota média p/ passar</span>
            <span className="grid size-9 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-all duration-250 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 group-hover:-rotate-3"><TrendingUp className="size-4" /></span>
          </div>
          <p className="animate-number-pop font-heading text-3xl font-extrabold tabular-nums text-foreground" style={{ "--stagger": 1 } as React.CSSProperties}>{avgRequired} <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">pts</span></p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Média geral (SISU/ENEM) em {college} · Concorrência {scoreInfo.competition.toLowerCase()}.</p>
        </div>

        <div style={{ "--stagger": 2 } as React.CSSProperties} className="animate-card-rise card-interactive group rounded-2xl border border-border bg-card p-6 hover:border-amber-500/35">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">Ritmo sugerido</span>
            <span className="grid size-9 place-items-center rounded-xl bg-amber-500/10 text-amber-600 transition-all duration-250 group-hover:bg-amber-500 group-hover:text-white group-hover:scale-110 group-hover:-rotate-3"><Clock3 className="size-4" /></span>
          </div>
          <p className="animate-number-pop font-heading text-3xl font-extrabold tabular-nums text-foreground" style={{ "--stagger": 2 } as React.CSSProperties}>{hoursPerWeek}h<span className="text-base font-medium text-muted-foreground">/sem</span></p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Tempo dedicado à escrita, leitura de repertório e revisão.</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div style={{ "--stagger": 3 } as React.CSSProperties} className="animate-card-rise rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-xs">
          <h3 className="font-heading text-lg font-bold mb-2">Onde você está vs. onde precisa chegar</h3>
          <p className="mb-6 text-sm text-muted-foreground">
            Sua média atual nas últimas redações é de <strong className="tabular-nums text-foreground">{currentAvg}</strong> pontos. Faltam <strong className="tabular-nums text-foreground">{distance}</strong> pontos para alcançar sua meta.
          </p>
          <Progress value={targetScoreNum > 0 ? Math.min(100, Math.round((currentAvg / targetScoreNum) * 100)) : 0} className="mb-3 h-2.5" />
          <div className="flex justify-between tabular-nums text-xs font-semibold">
            <span className="text-muted-foreground">Atual: {currentAvg}</span>
            <span className="text-primary">Meta: {targetScoreNum}</span>
          </div>

          <div className="mt-7">
            <Button onClick={() => goTo("laboratorio")} className="rounded-xl w-full md:w-auto h-11 px-5 font-semibold">
              Abrir laboratório de redação <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>

        {/* Tabela compacta de notas por universidade no estado */}
        <div style={{ "--stagger": 4 } as React.CSSProperties} className="animate-card-rise overflow-hidden rounded-2xl border border-border bg-card shadow-xs flex flex-col">
          <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-5 py-3.5">
            <div>
              <h3 className="font-heading text-sm font-bold text-foreground">
                Faculdades em {STATE_NAMES[stateUf] || stateUf} ({stateUf})
              </h3>
              <p className="text-[11px] text-muted-foreground">Nota média p/ passar em {course}</p>
            </div>
            <button
              type="button"
              onClick={() => goTo("configuracoes")}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              Alterar
            </button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-border/60 text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2 pl-5 pr-2 font-semibold">Universidade</th>
                  <th className="py-2 px-2 text-right font-semibold">Média p/ passar</th>
                  <th className="py-2 pl-2 pr-5 text-right font-semibold">Redação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {stateRows.map((r) => {
                  const isCurrent = r.college.toLowerCase() === college.toLowerCase();
                  return (
                    <tr key={r.college} className={isCurrent ? "bg-accent/70 font-semibold" : "hover:bg-secondary/40"}>
                      <td className="py-2.5 pl-5 pr-2 font-semibold text-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          {isCurrent && <span className="size-1.5 rounded-full bg-emerald-500" />}
                          {r.college}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-right tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                        {r.avgScore} pts
                      </td>
                      <td className="py-2.5 pl-2 pr-5 text-right tabular-nums font-semibold text-foreground">
                        {r.essayRecommended}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}

function Dashboard({ goTo }: { goTo: (section: Section) => void }) {
  const { preferences } = useUserPreferences();
  const { user } = useAuth();
  const { stats: essayStats, essays } = useEssays();
  const { chartStyle, setChartStyle, showChartGoalLine, reducedMotion, resolvedTheme } = useTheme();
  const isIosTheme = resolvedTheme === "ios";
  const targetScoreNum = preferences?.targetScore ? parseInt(preferences.targetScore, 10) : 900;

  const [replayTick, setReplayTick] = useState(0);
  const [hoveredSlot, setHoveredSlot] = useState<number | null>(null);

  const animProgress = useMountAnimationProgress(
    `${essayStats.totalCompleted}-${essayStats.averageScore}-${chartStyle}-${replayTick}`,
    reducedMotion,
    1200,
    95,
  );

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  const rawName = preferences?.full_name || (user?.user_metadata?.['full_name'] as string | undefined) || user?.email?.split('@')[0] || 'Estudante';
  const firstName = rawName.trim().split(/\s+/)[0] || 'Estudante';

  const dayOfWeek = new Date().getDay();
  const todayIdx = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const featuredTheme = dailyThemes[todayIdx < dailyThemes.length ? todayIdx : 0] || dailyThemes[0]!;

  const progressPct =
    targetScoreNum > 0
      ? Math.min(100, Math.round((essayStats.averageScore / targetScoreNum) * 100))
      : 0;
  const animatedPct = progressPct * animProgress;
  const animatedAverage = Math.round(essayStats.averageScore * animProgress);
  const animatedTotal = Math.round(essayStats.totalCompleted * animProgress);
  const animatedEvo = Math.round(essayStats.evolutionPercent * animProgress);

  const ringRadius = 56;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - animatedPct / 100);
  const tipAngle = (animatedPct / 100) * 2 * Math.PI;
  const tipX = 74 + ringRadius * Math.cos(tipAngle);
  const tipY = 74 + ringRadius * Math.sin(tipAngle);
  const goalReached = essayStats.totalCompleted > 0 && essayStats.averageScore >= targetScoreNum;

  // Monta os 5 slots cronológicos reais das últimas redações para o gráfico
  const chartSlots = useMemo(() => {
    const sorted = [...essays]
      .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      .slice(-5);
    return Array.from({ length: 5 }, (_, idx) => {
      const item = sorted[idx];
      if (!item) {
        return {
          index: idx,
          label: `R${idx + 1}`,
          hasEssay: false,
          score: 0,
          topic: "",
          day: 0,
        };
      }
      return {
        index: idx,
        label: `R${idx + 1}`,
        hasEssay: true,
        score: item.score,
        topic: item.theme_topic,
        day: item.theme_day,
      };
    });
  }, [essays]);

  const filledValues = chartSlots.filter((s) => s.hasEssay).map((s) => s.score);
  const minChartVal = filledValues.length > 0 ? Math.min(...filledValues, targetScoreNum) : 0;
  const yMin = filledValues.length > 0 && minChartVal >= 520 ? 400 : 0;
  const yMax = 1000;
  const yTicks = yMin === 400 ? [1000, 800, 600, 400] : [1000, 750, 500, 250];
  const chartTop = 26;
  const chartBottom = 152;
  const slotXs = [66, 160, 254, 348, 442];

  const scoreToY = (val: number) => {
    const clamped = Math.max(yMin, Math.min(yMax, val));
    const ratio = (clamped - yMin) / (yMax - yMin || 1);
    return chartBottom - ratio * (chartBottom - chartTop);
  };

  const filledNodes = chartSlots
    .filter((s) => s.hasEssay)
    .map((s) => ({
      ...s,
      x: slotXs[s.index]!,
      y: scoreToY(s.score),
    }));

  const linePathD = useMemo(() => {
    if (filledNodes.length === 0) return "";
    return filledNodes
      .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x} ${pt.y}`)
      .join(" ");
  }, [filledNodes]);

  const smoothCurvePathD = useMemo(() => {
    if (filledNodes.length === 0) return "";
    if (filledNodes.length === 1) {
      const p = filledNodes[0]!;
      return `M ${p.x} ${p.y}`;
    }
    let d = `M ${filledNodes[0]!.x} ${filledNodes[0]!.y}`;
    for (let i = 0; i < filledNodes.length - 1; i++) {
      const p0 = filledNodes[i]!;
      const p1 = filledNodes[i + 1]!;
      const cpx1 = p0.x + (p1.x - p0.x) * 0.45;
      const cpx2 = p1.x - (p1.x - p0.x) * 0.45;
      d += ` C ${cpx1} ${p0.y}, ${cpx2} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  }, [filledNodes]);

  const smoothAreaPathD = useMemo(() => {
    if (filledNodes.length < 2) return "";
    const first = filledNodes[0]!;
    const last = filledNodes[filledNodes.length - 1]!;
    return `${smoothCurvePathD} L ${last.x} ${chartBottom} L ${first.x} ${chartBottom} Z`;
  }, [filledNodes, smoothCurvePathD]);

  const activeHoveredEssay =
    hoveredSlot !== null && chartSlots[hoveredSlot]?.hasEssay
      ? chartSlots[hoveredSlot]!
      : null;

  const dashboardStats: Array<{ value: string; label: string; meta: string; Icon: LucideIcon }> = [
    {
      value: animatedTotal.toString(),
      label: "Redações corrigidas",
      meta: "Histórico",
      Icon: FileText,
    },
    {
      value: essayStats.totalCompleted > 0 ? animatedAverage.toString() : "—",
      label: "Média atual",
      meta: `Meta ${targetScoreNum}`,
      Icon: TrendingUp,
    },
    {
      value:
        essayStats.totalCompleted > 1
          ? `${animatedEvo >= 0 ? "+" : ""}${animatedEvo}%`
          : essayStats.totalCompleted === 1
          ? "1ª nota"
          : "—",
      label: "Evolução recente",
      meta: "Comparativo",
      Icon: Award,
    },
  ];

  return (
    <>
      <PageTitle
        eyebrow="Aprova Red"
        title={`${greeting}, ${firstName}`}
        description={
          preferences?.course
            ? `Seu objetivo: ${preferences.course}${preferences.college ? ` na ${preferences.college}` : ""}.`
            : "Continue praticando para construir uma nota consistente."
        }
      />

      {/* Proposta do Dia — Banner Preto Editorial Moderno (vidro azul/índigo no Apple Glass) */}
      <section
        className={`dashboard-hero-banner animate-card-rise relative overflow-hidden rounded-3xl border text-white p-6 sm:p-8 md:p-9 transition-shadow duration-300 ${
          isIosTheme
            ? "border-white/50 shadow-[0_20px_44px_-20px_rgba(0,82,180,0.40)]"
            : "border-white/10 bg-gradient-to-br from-[#18181b] via-[#111113] to-[#09090b] shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/30"
        }`}
        style={
          isIosTheme
            ? {
                backgroundColor: "#0071e3",
                backgroundImage:
                  "radial-gradient(110% 130% at 92% 6%, rgba(164, 214, 255, 0.44) 0%, transparent 52%), radial-gradient(85% 120% at 8% 96%, rgba(152, 146, 255, 0.38) 0%, transparent 56%), linear-gradient(135deg, rgba(0, 113, 227, 0.94) 0%, rgba(32, 122, 244, 0.89) 46%, rgba(88, 86, 214, 0.92) 100%)",
              }
            : undefined
        }
      >
        <div className="pointer-events-none absolute inset-0 editorial-dots opacity-45" />
        <div
          className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full opacity-25"
          style={{
            background: isIosTheme
              ? "radial-gradient(circle, rgba(255,255,255,0.68) 0%, transparent 70%)"
              : "radial-gradient(circle, #e4e4e7 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/10">
                <span className="size-1.5 rounded-full bg-amber-400" />
                Tema do dia · #{String(featuredTheme.day).padStart(2, "0")}
              </span>
              <span className="text-xs text-white/75">
                30 linhas · Padrão ENEM
              </span>
            </div>
            <h2 className="font-heading text-2xl font-extrabold leading-[1.18] tracking-[-0.025em] text-white sm:text-3xl">
              {featuredTheme.topic}
            </h2>
            <p className="text-sm leading-relaxed text-white/80 max-w-xl">
              {featuredTheme.hint}
            </p>
          </div>

          <div className="shrink-0">
            <Button
              onClick={() => goTo("laboratorio")}
              className={`dashboard-hero-cta group h-11 font-semibold px-5 gap-2 shadow-sm hover:shadow-md ${
                isIosTheme
                  ? "rounded-full bg-white text-[#0055b8] hover:bg-white border border-white/90"
                  : "rounded-xl bg-white text-zinc-950 hover:bg-zinc-100"
              }`}
              style={
                isIosTheme
                  ? {
                      backgroundColor: "rgba(255, 255, 255, 0.96)",
                      color: "#0055b8",
                      borderRadius: "9999px",
                    }
                  : undefined
              }
            >
              <PenLine className="size-4 transition-transform duration-200 group-hover:-rotate-6" />
              Começar redação
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Métricas Limpas */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        {dashboardStats.map(({ value, label, meta, Icon }, idx) => (
          <div
            key={label}
            style={{ "--stagger": idx + 1 } as React.CSSProperties}
            className="animate-card-rise card-interactive group rounded-2xl border border-border bg-card p-5 hover:border-primary/30"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground">
                {meta}
              </span>
              <span className="grid size-9 place-items-center rounded-xl bg-accent text-primary transition-all duration-250 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 group-hover:-rotate-3">
                <Icon className="size-4" />
              </span>
            </div>
            <strong className="font-heading block text-3xl font-extrabold tracking-tight tabular-nums text-foreground">
              {value}
            </strong>
            <p className="mt-1 text-sm text-muted-foreground">{label}</p>
          </div>
        ))}
      </section>

      {/* Acesso Rápido */}
      <section className="mt-8">
        <h3 className="font-heading text-base font-bold text-foreground mb-3.5">Acesso rápido</h3>
        <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { id: "laboratorio" as const, title: "Laboratório", sub: "Escrever e corrigir", Icon: PenLine },
            { id: "competencias" as const, title: "Competências", sub: "Treino C1 a C5", Icon: Target },
            { id: "repertorio" as const, title: "Repertórios", sub: "Leis, obras e dados", Icon: BookOpen },
            { id: "mural" as const, title: "Mural Nota 1000", sub: "Textos comentados", Icon: Award },
            { id: "treinamento" as const, title: "Treinamento 900+", sub: "Videoaulas e modelos", Icon: GraduationCap },
          ].map(({ id, title, sub, Icon }, idx) => (
            <button
              key={id}
              type="button"
              onClick={() => goTo(id)}
              style={{ "--stagger": idx + 2 } as React.CSSProperties}
              className="animate-card-rise card-interactive btn-tactile group flex items-center gap-3 rounded-2xl border border-border bg-card p-3.5 text-left hover:border-primary/40"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-200 group-hover:scale-105">
                <Icon className="size-4" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{title}</span>
                <span className="block truncate text-xs text-muted-foreground">{sub}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Evolução Personalizável (Linha / Área / Colunas) + Meta com Anel Animado */}
      <section className="mt-7 grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        <div
          style={{ "--stagger": 6 } as React.CSSProperties}
          className="animate-card-rise card-interactive rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
        >
          <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">Sua evolução</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {activeHoveredEssay
                  ? `${activeHoveredEssay.label} · Dia #${String(activeHoveredEssay.day).padStart(2, "0")}: ${activeHoveredEssay.topic}`
                  : "Últimas cinco redações avaliadas"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div
                className="inline-flex items-center rounded-full border border-border bg-secondary/45 p-0.5 text-[11px] font-semibold"
                role="group"
                aria-label="Estilo do gráfico de evolução"
              >
                {(
                  [
                    { id: "line", label: "Linha" },
                    { id: "area", label: "Curva" },
                    { id: "bar", label: "Colunas" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setChartStyle(opt.id)}
                    className={`rounded-full px-2.5 py-0.5 transition-colors cursor-pointer ${
                      chartStyle === opt.id
                        ? "bg-primary text-primary-foreground shadow-2xs"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <span className="tabular-nums rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                {essayStats.totalCompleted > 1
                  ? `${essayStats.evolutionPercent >= 0 ? "+" : ""}${essayStats.evolutionPercent}%`
                  : `${essayStats.totalCompleted} concluída(s)`}
              </span>
            </div>
          </div>

          <div className="relative w-full pt-1">
            <svg
              viewBox="0 0 490 186"
              className="w-full h-52 overflow-visible select-none"
              onMouseLeave={() => setHoveredSlot(null)}
            >
              <defs>
                <clipPath id="dashboardChartReveal">
                  <rect x="0" y="-32" width={490 * animProgress} height="236" />
                </clipPath>
                <linearGradient id="dashboardEvoAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="dashboardEvoLineTint" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Linhas horizontais de referência do eixo Y */}
              {yTicks.map((tick) => {
                const y = scoreToY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1="34"
                      y1={y}
                      x2="472"
                      y2={y}
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-border/75"
                    />
                    <text
                      x="26"
                      y={y + 3.5}
                      textAnchor="end"
                      className="fill-muted-foreground/70 text-[9.5px] font-medium tabular-nums"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Linha tracejada da Meta (personalizável nas Configurações) */}
              {showChartGoalLine && targetScoreNum >= yMin && targetScoreNum <= yMax && (() => {
                const goalY = scoreToY(targetScoreNum);
                return (
                  <g>
                    <line
                      x1="34"
                      y1={goalY}
                      x2="472"
                      y2={goalY}
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeDasharray="4 4"
                      className="text-primary/45"
                    />
                    <rect
                      x="420"
                      y={goalY - 9}
                      width="54"
                      height="17"
                      rx="6"
                      className="fill-card stroke-border"
                      strokeWidth="1"
                    />
                    <text
                      x="447"
                      y={goalY + 2.5}
                      textAnchor="middle"
                      className="fill-primary text-[9.5px] font-bold tabular-nums"
                    >
                      meta {targetScoreNum}
                    </text>
                  </g>
                );
              })()}

              {/* MODO COLUNAS ("bar") */}
              {chartStyle === "bar" &&
                chartSlots.map((slot) => {
                  const cx = slotXs[slot.index]!;
                  const barW = 36;
                  const targetY = slot.hasEssay ? scoreToY(slot.score) : chartBottom - 6;
                  const rawH = Math.max(6, chartBottom - targetY);
                  const currentH = slot.hasEssay ? rawH * animProgress : 6;
                  const currentY = chartBottom - currentH;
                  const hitGoal = slot.hasEssay && slot.score >= targetScoreNum;
                  const isHovered = hoveredSlot === slot.index;

                  return (
                    <g
                      key={slot.index}
                      onMouseEnter={() => setHoveredSlot(slot.index)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={cx - 28}
                        y={chartTop - 16}
                        width="56"
                        height={chartBottom - chartTop + 36}
                        fill="transparent"
                      />
                      <rect
                        x={cx - barW / 2}
                        y={currentY}
                        width={barW}
                        height={currentH}
                        rx="9"
                        className={
                          !slot.hasEssay
                            ? "fill-secondary"
                            : hitGoal
                            ? "fill-emerald-500 transition-opacity duration-150"
                            : isHovered
                            ? "fill-primary"
                            : "fill-primary/85"
                        }
                      />
                      <text
                        x={cx}
                        y={currentY - 8}
                        textAnchor="middle"
                        className={`text-[11px] font-extrabold tabular-nums ${
                          hitGoal ? "fill-emerald-500" : "fill-foreground"
                        }`}
                      >
                        {slot.hasEssay ? Math.round(slot.score * animProgress) : "—"}
                      </text>
                    </g>
                  );
                })}

              {/* MODO LINHA ("line") OU CURVA COM ÁREA ("area") */}
              {chartStyle !== "bar" && (
                <>
                  {/* Área preenchida sob a linha / curva */}
                  {chartStyle === "area" && smoothAreaPathD && (
                    <path
                      d={smoothAreaPathD}
                      fill="url(#dashboardEvoAreaGrad)"
                      clipPath="url(#dashboardChartReveal)"
                      className="text-primary"
                    />
                  )}
                  {chartStyle === "line" && filledNodes.length >= 2 && (
                    <path
                      d={`${linePathD} L ${filledNodes[filledNodes.length - 1]!.x} ${chartBottom} L ${filledNodes[0]!.x} ${chartBottom} Z`}
                      fill="url(#dashboardEvoLineTint)"
                      clipPath="url(#dashboardChartReveal)"
                      className="text-primary"
                    />
                  )}

                  {/* Traçado animado da linha / curva */}
                  {filledNodes.length >= 2 && (
                    <g clipPath="url(#dashboardChartReveal)">
                      <path
                        d={chartStyle === "area" ? smoothCurvePathD : linePathD}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary/15"
                      />
                      <path
                        d={chartStyle === "area" ? smoothCurvePathD : linePathD}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-primary"
                      />
                    </g>
                  )}

                  {/* Pontos interativos e rótulos de cada slot R1..R5 */}
                  {chartSlots.map((slot) => {
                    const cx = slotXs[slot.index]!;
                    const cy = slot.hasEssay ? scoreToY(slot.score) : chartBottom;
                    const hitGoal = slot.hasEssay && slot.score >= targetScoreNum;
                    const isHovered = hoveredSlot === slot.index;
                    const pointThreshold = (cx / 490) * 0.85;
                    const pointScale = reducedMotion
                      ? 1
                      : Math.max(0, Math.min(1, (animProgress - pointThreshold) / 0.15));

                    return (
                      <g
                        key={slot.index}
                        onMouseEnter={() => setHoveredSlot(slot.index)}
                        className="cursor-pointer"
                      >
                        {/* Área clicável/hover invisível ampla */}
                        <rect
                          x={cx - 32}
                          y={chartTop - 18}
                          width="64"
                          height={chartBottom - chartTop + 40}
                          fill="transparent"
                        />

                        {isHovered && slot.hasEssay && (
                          <line
                            x1={cx}
                            y1={cy + 6}
                            x2={cx}
                            y2={chartBottom}
                            stroke="currentColor"
                            strokeDasharray="2 3"
                            strokeWidth="1.2"
                            className="text-primary/40"
                          />
                        )}

                        {slot.hasEssay ? (
                          <g
                            transform={`translate(${cx}, ${cy}) scale(${0.5 + 0.5 * pointScale})`}
                            style={{ opacity: pointScale }}
                          >
                            {(isHovered || slot.index === filledNodes.length - 1) && (
                              <circle
                                cx={0}
                                cy={0}
                                r={isHovered ? 11 : 9}
                                className={
                                  hitGoal ? "fill-emerald-500/20" : "fill-primary/18"
                                }
                              />
                            )}
                            <circle
                              cx={0}
                              cy={0}
                              r={isHovered ? 6 : 4.8}
                              strokeWidth="2.5"
                              className={
                                hitGoal
                                  ? "fill-emerald-500 stroke-card"
                                  : "fill-primary stroke-card"
                              }
                            />
                            <text
                              x={0}
                              y={-12}
                              textAnchor="middle"
                              className={`text-[11px] font-extrabold tabular-nums ${
                                hitGoal ? "fill-emerald-500" : "fill-foreground"
                              }`}
                            >
                              {Math.round(slot.score * animProgress)}
                            </text>
                          </g>
                        ) : (
                          <g>
                            <circle
                              cx={cx}
                              cy={chartBottom}
                              r="3.8"
                              strokeWidth="1.5"
                              strokeDasharray="2 2"
                              className="fill-card stroke-muted-foreground/45"
                            />
                            <text
                              x={cx}
                              y={chartBottom - 10}
                              textAnchor="middle"
                              className="fill-muted-foreground/60 text-[11px] font-bold"
                            >
                              —
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </>
              )}

              {/* Rótulos do eixo X: R1 a R5 */}
              {chartSlots.map((slot) => (
                <text
                  key={`lbl-${slot.index}`}
                  x={slotXs[slot.index]}
                  y="175"
                  textAnchor="middle"
                  className={`text-[11px] font-semibold tabular-nums transition-colors ${
                    hoveredSlot === slot.index
                      ? "fill-primary font-bold"
                      : "fill-muted-foreground"
                  }`}
                >
                  {slot.label}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Card Distância da Meta com Anel Circular Vivo em Toda Visita */}
        <div
          style={{ "--stagger": 7 } as React.CSSProperties}
          className="animate-card-rise card-interactive rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-heading text-base font-bold text-foreground">Distância da meta</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">Objetivo: {targetScoreNum} pontos</p>
            </div>
            <span
              className={`tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                goalReached
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              {Math.round(animatedPct)}%
            </span>
          </div>

          <div className="my-5 grid place-items-center">
            <button
              type="button"
              onClick={() => setReplayTick((t) => t + 1)}
              title="Clique para repetir a animação da meta"
              className="group relative grid size-40 place-items-center rounded-full outline-none cursor-pointer"
            >
              {/* Halo suave pulsante de fundo */}
              <span
                className={`animate-ring-glow pointer-events-none absolute inset-4 rounded-full blur-xl ${
                  goalReached ? "bg-emerald-500/18" : "bg-primary/14"
                }`}
              />

              <svg className="size-full -rotate-90 overflow-visible" viewBox="0 0 148 148">
                {/* Anel pontilhado externo decorativo */}
                <circle
                  cx="74"
                  cy="74"
                  r="66"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="2 6"
                  className="text-border transition-transform duration-500 group-hover:scale-[1.02] origin-center"
                />
                {/* Trilha de fundo */}
                <circle
                  cx="74"
                  cy="74"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10.5"
                  className="text-secondary"
                />
                {/* Arco animado da meta */}
                <circle
                  cx="74"
                  cy="74"
                  r={ringRadius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className={goalReached ? "text-emerald-500" : "text-primary"}
                />
                {/* Ponto luminoso viajando na ponta do arco */}
                {animatedPct > 1.5 && (
                  <g>
                    <circle
                      cx={tipX}
                      cy={tipY}
                      r="8"
                      className={goalReached ? "fill-emerald-500/25" : "fill-primary/25"}
                    />
                    <circle
                      cx={tipX}
                      cy={tipY}
                      r="3.2"
                      className="fill-card"
                    />
                  </g>
                )}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <strong className="font-heading text-3xl font-extrabold tabular-nums text-foreground transition-transform duration-200 group-hover:scale-105">
                  {essayStats.totalCompleted > 0 ? animatedAverage : 0}
                </strong>
                <small className="tabular-nums text-[11px] text-muted-foreground">
                  de {targetScoreNum}
                </small>
              </div>
            </button>
          </div>

          <div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className={`progress-sheen h-full rounded-full ${
                  goalReached ? "bg-emerald-500" : "bg-primary"
                }`}
                style={{ width: `${Math.max(0, Math.min(100, animatedPct))}%` }}
              />
            </div>
            <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
              {essayStats.totalCompleted === 0
                ? "Envie sua primeira redação para acompanhar sua distância da meta."
                : goalReached
                ? "Meta superada! Continue praticando para manter o ritmo."
                : `Você está a ${Math.max(0, targetScoreNum - essayStats.averageScore)} pontos da meta.`}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Mural({ onOpen, currentTheme }: { onOpen: (essay: any) => void; currentTheme: typeof dailyThemes[number] }) {
  const themeEssays = currentTheme.essays || [];
  return (
    <>
      <PageTitle
        eyebrow="Acervo exemplar"
        title="Mural nota mil"
        description={`Leia textos de referência sobre o tema selecionado: ${currentTheme.topic}`}
      />
      <div className="grid gap-5 md:grid-cols-3">
        {themeEssays.map((essay, i) => (
          <article
            key={essay.title}
            onClick={() => onOpen(essay)}
            style={{ "--stagger": i } as React.CSSProperties}
            className="animate-card-rise card-interactive group cursor-pointer rounded-2xl border border-border bg-card p-6 hover:border-primary/40"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
                Nota 1000
              </span>
              <span className="font-heading text-3xl font-extrabold text-primary/15 transition-colors duration-200 group-hover:text-primary/30">0{i + 1}</span>
            </div>
            <h2 className="font-heading text-lg font-bold leading-snug group-hover:text-primary transition-colors">
              {essay.title}
            </h2>
            <p className="mt-1.5 text-xs font-medium text-muted-foreground">{essay.author}</p>
            <p className="mt-4 line-clamp-4 text-sm leading-6 text-muted-foreground">{essay.intro}</p>
            <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-primary">
              Ler e analisar <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

function Competencies({ active, setActive, currentTheme }: {
  active: number;
  setActive: (value: number) => void;
  currentTheme: typeof dailyThemes[number];
}) {
  const [activeSection, setActiveSection] = useState<Record<number, string>>({});
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [evaluating, setEvaluating] = useState<Record<string, boolean>>({});
  const [evalResults, setEvalResults] = useState<Record<string, CompetencyExerciseResult>>({});

  const sectionLabels: Record<string, { short: string; color: string }> = {
    intro: { short: "Introdução", color: "bg-sky-500/10 text-sky-700 border-sky-500/30 dark:text-sky-300" },
    des1: { short: "Dev. 1", color: "bg-emerald-500/10 text-emerald-700 border-emerald-500/30 dark:text-emerald-300" },
    des2: { short: "Dev. 2", color: "bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-300" },
    conc: { short: "Conclusão", color: "bg-primary/10 text-primary border-primary/30" },
  };

  const handleVerifyExercise = async (
    compCode: "C1" | "C2" | "C3" | "C4" | "C5",
    sectionId: "intro" | "des1" | "des2" | "conc",
    key: string,
  ) => {
    const text = (answers[key] ?? "").trim();
    if (text.length < 15) {
      toast.error("Escreva pelo menos uma frase completa (15+ caracteres) antes de verificar.");
      return;
    }

    setEvaluating(prev => ({ ...prev, [key]: true }));
    try {
      let res: CompetencyExerciseResult;
      try {
        res = await evaluateCompetencyExercise({
          data: {
            competencyCode: compCode,
            sectionId,
            topic: currentTheme.topic,
            exerciseText: text,
          },
        });
      } catch (networkErr) {
        console.warn("[handleVerifyExercise] Usando motor local no mobile/offline:", networkErr);
        res = evaluateCompetencyHeuristically(compCode, sectionId, currentTheme.topic, text);
      }
      setEvalResults(prev => ({ ...prev, [key]: res }));
      toast.success("Exercício avaliado!");
    } catch (err) {
      console.error(err);
      toast.error("Não foi possível verificar agora. Tente novamente.");
    } finally {
      setEvaluating(prev => ({ ...prev, [key]: false }));
    }
  };

  return <><PageTitle eyebrow="Teoria em prática" title="Domine as competências" description="Para cada competência, pratique especificamente em cada parte da redação: Introdução, Desenvolvimento 1 e 2, e Conclusão." />

    {/* Tema ativo do Laboratório */}
    <div className={`mb-6 flex items-center gap-3 rounded-xl p-4 ${currentTheme.hot ? 'border border-orange-400/30 bg-orange-500/8' : 'border border-border bg-accent/40'}`}>
      <div className={`grid size-10 shrink-0 place-items-center rounded-lg text-white ${currentTheme.hot ? 'bg-orange-500' : 'bg-primary'}`}>
        {currentTheme.hot ? <span className="text-lg">🔥</span> : <FileText className="size-5" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className={`text-xs font-bold uppercase tracking-wide ${currentTheme.hot ? 'text-orange-600' : 'text-primary'}`}>Tema do laboratório — Dia {currentTheme.day}</p>
        <p className="truncate font-semibold text-sm">{currentTheme.topic}</p>
      </div>
      <span className="shrink-0 rounded-full border border-border bg-background px-2 py-1 text-[10px] font-bold text-muted-foreground">Treino ativo</span>
    </div>
    <div className="space-y-4">
      {competencyTraining.map((comp, i) => {
        const currentSection = (activeSection[i] ?? 'intro') as "intro" | "des1" | "des2" | "conc";
        const currentSectionData = comp.sections.find(s => s.id === currentSection)!;
        const answerKey = `${i}-${currentSection}`;
        const isEvaluatingThis = !!evaluating[answerKey];
        const currentEval = evalResults[answerKey];

        return (
          <div
            key={comp.code}
            style={{ "--stagger": i } as React.CSSProperties}
            className="animate-card-rise overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-primary/30 hover:shadow-sm"
          >
            {/* Header */}
            <button type="button" onClick={() => setActive(active === i ? -1 : i)} className="group flex w-full items-center gap-4 p-5 text-left transition-colors hover:bg-secondary/35">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent font-bold text-primary transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">{comp.code}</span>
              <span className="flex-1">
                <strong className="block">{comp.title}</strong>
                <small className="text-muted-foreground">0 a 200 pontos</small>
              </span>
              <ChevronDown className={`size-5 transition-transform duration-300 ease-out ${active === i ? 'rotate-180 text-primary' : ''}`} />
            </button>

            {/* Expanded Content */}
            {active === i && (
              <div className="animate-tab-in border-t border-border">
                {/* Section Tabs */}
                <div className="flex gap-2 overflow-x-auto border-b border-border bg-muted/30 px-5 py-3">
                  {comp.sections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => setActiveSection(prev => ({ ...prev, [i]: section.id }))}
                      className={`shrink-0 rounded-lg border px-4 py-1.5 text-sm font-semibold transition-all ${currentSection === section.id
                          ? (sectionLabels[section.id]?.color || '') + ' shadow-sm'
                          : 'border-transparent text-muted-foreground hover:bg-accent'
                        }`}
                    >
                      {sectionLabels[section.id]?.short || section.label}
                    </button>
                  ))}
                </div>

                {/* Theory + Exercise */}
                <div className="px-5 py-6 md:px-8">
                  <div className="mb-4 flex items-start gap-3 rounded-xl bg-accent/60 p-4">
                    <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-primary mb-1">{currentSectionData.label} — teoria</p>
                      <p className="text-sm leading-6 text-foreground">{currentSectionData.theory}</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-5">
                    <strong className="flex items-center gap-2 text-sm text-foreground">
                      <Play className="size-4 text-primary" />
                      Exercício — {currentSectionData.label}
                    </strong>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{currentSectionData.exercise(currentTheme.topic)}</p>
                    <textarea
                      value={answers[answerKey] ?? ''}
                      onChange={(e) => setAnswers(prev => ({ ...prev, [answerKey]: e.target.value }))}
                      placeholder={currentSectionData.placeholder}
                      rows={4}
                      className="mt-4 w-full resize-none rounded-lg border border-input bg-background p-3 text-sm leading-6 outline-none transition-all focus:ring-2 focus:ring-primary"
                    />
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <span className="text-xs text-muted-foreground">{(answers[answerKey] ?? '').length} caracteres</span>
                      <Button
                        size="sm"
                        className="rounded-lg gap-1.5 font-semibold"
                        disabled={isEvaluatingThis}
                        onClick={() => handleVerifyExercise(comp.code as "C1" | "C2" | "C3" | "C4" | "C5", currentSection, answerKey)}
                      >
                        <FileCheck2 className="size-3.5" />
                        {isEvaluatingThis ? "Avaliando..." : "Avaliar resposta"}
                      </Button>
                    </div>

                    {/* Feedback da IA para o Exercício */}
                    {currentEval && (
                      <div className="mt-4 rounded-xl border border-border bg-card p-4 text-xs sm:text-sm space-y-3 shadow-sm animate-in fade-in-50 duration-200">
                        <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                          <span className="font-bold text-foreground flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-primary" /> Avaliação da Competência
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full font-extrabold text-xs ${currentEval.score >= 160 ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/30" :
                              currentEval.score >= 120 ? "bg-blue-500/10 text-blue-600 border border-blue-500/30" :
                                "bg-amber-500/10 text-amber-600 border border-amber-500/30"
                            }`}>
                            {currentEval.score} / 200 pts
                          </span>
                        </div>

                        <p className="text-foreground leading-relaxed font-medium">
                          {currentEval.feedback}
                        </p>

                        {currentEval.strengths.length > 0 && (
                          <div className="space-y-1">
                            <strong className="block text-[11px] uppercase tracking-wide text-success font-bold">Acertos:</strong>
                            <ul className="space-y-1">
                              {currentEval.strengths.map((s, idx) => (
                                <li key={idx} className="text-muted-foreground flex items-start gap-1.5">
                                  <span className="text-success font-bold">✓</span> {s}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {currentEval.tips.length > 0 && (
                          <div className="space-y-1">
                            <strong className="block text-[11px] uppercase tracking-wide text-primary font-bold">Dica para os 200 pontos:</strong>
                            <ul className="space-y-1">
                              {currentEval.tips.map((t, idx) => (
                                <li key={idx} className="text-muted-foreground flex items-start gap-1.5">
                                  <span className="text-primary font-bold">💡</span> {t}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  </>;
}

const normalizeRepertoireText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const THEME_AXIS_FILTERS = [
  "Todos",
  "Saúde",
  "Tecnologia & IA",
  "Educação & Cultura",
  "Cidadania & Direitos",
  "Meio Ambiente",
  "Política & Economia",
] as const;

const THEME_AXIS_PATTERNS: Record<string, RegExp> = {
  "Saúde": /ansiedad|depress|saude|obesidad|alimentar|envelhec|mental|psic|sus|aposta|vicio|medic/,
  "Tecnologia & IA": /tecnolog|\bia\b|inteligencia artificial|algoritmo|digital|influenciador|internet|redes|dados|ciber|aposta/,
  "Educação & Cultura": /leitura|educa|escola|cultur|lazer|livro|midia|influenciador|juventud|jovem|conhecimento|cinema/,
  "Cidadania & Direitos": /inclus|pcd|defici|trabalho|moradia|rua|carcer|ressocializa|cidadan|direit|minoria|envelhec|alimentar|cuidado|tradicion/,
  "Meio Ambiente": /carbono|ambient|clim|desmat|sustent|ecolog|cidades|residuo|agua|enchente|evento/,
  "Política & Economia": /corrup|impun|estado|politic|econom|previdenc|aposta|consumo|mobilidad|urbana|moradia|carcer|regulacao/,
};

const matchesThemeAxis = (topic: string, tag: string, axis: string) => {
  if (axis === "Todos") return true;
  const pattern = THEME_AXIS_PATTERNS[axis];
  return pattern ? pattern.test(normalizeRepertoireText(`${topic} ${tag}`)) : true;
};

const EXTRA_ENEM_THEMES = [
  {
    key: "extra-heranca",
    label: "ENEM 2024 · Herança africana",
    tag: "Cultura & Raça",
    topic: "Desafios para a valorização da herança africana no Brasil",
    hint: "Racismo estrutural, apagamento histórico, Lei 10.639/03 e identidade cultural afro-brasileira.",
  },
  {
    key: "extra-cuidado",
    label: "ENEM 2023 · Trabalho de cuidado da mulher",
    tag: "Gênero & Trabalho",
    topic: "Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil",
    hint: "Desigualdade de gênero, dupla jornada, economia do cuidado e déficit de políticas públicas de creche e assistência.",
  },
  {
    key: "extra-povos",
    label: "ENEM 2022 · Comunidades tradicionais",
    tag: "Cidadania & Meio Ambiente",
    topic: "Desafios para a valorização de comunidades e povos tradicionais no Brasil",
    hint: "Demarcação territorial, preservação ambiental e linguística, combate à grilagem e respeito ao saber ancestral.",
  },
  {
    key: "extra-registro",
    label: "ENEM 2021 · Registro civil e cidadania",
    tag: "Direitos & Documentação",
    topic: "Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil",
    hint: "Sub-registro, burocracia estatal, exclusão de grupos vulneráveis e acesso efetivo a direitos básicos.",
  },
  {
    key: "extra-estigma",
    label: "ENEM 2020 · Estigma das doenças mentais",
    tag: "Saúde Mental",
    topic: "O estigma associado às doenças mentais na sociedade brasileira",
    hint: "Preconceito social, silenciamento no trabalho/escola, fortalecimento dos CAPS/RAPS e saúde emocional.",
  },
  {
    key: "extra-cinema",
    label: "ENEM 2019 · Democratização do cinema",
    tag: "Cultura & Cidade",
    topic: "Democratização do acesso ao cinema no Brasil",
    hint: "Elitização dos espaços culturais, concentração de salas em shoppings de capitais e direito constitucional à cultura.",
  },
];

const SUGGESTION_CATEGORY_TABS = [
  "Todos",
  "Filosofia",
  "Sociologia",
  "Cinema/Série",
  "Literatura",
  "Legislação",
  "História/Música",
] as const;

const matchesSuggestionTab = (category: string, tab: string) => {
  if (tab === "Todos") return true;
  const c = normalizeRepertoireText(category);
  switch (tab) {
    case "Filosofia":
      return /filosof|pensador/.test(c);
    case "Sociologia":
      return /sociolog|geograf|econom|conceit/.test(c);
    case "Cinema/Série":
      return /film|cine|seri|document|anima/.test(c);
    case "Literatura":
      return /litera|livro|roman|ensaio/.test(c);
    case "Legislação":
      return /lei|constitui|estatut|acordo|declarac|pacto/.test(c);
    case "História/Música":
      return /histor|music|canc|fato/.test(c);
    default:
      return true;
  }
};

function MediaCoverArtwork({
  src,
  fallback,
  alt,
  className = "",
  imgClassName = "",
}: {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <div
      className={`media-cover-frame relative overflow-hidden bg-zinc-950/90 border border-border/80 shadow-md ${className}`}
    >
      <img
        src={src}
        alt=""
        aria-hidden="true"
        onError={(e) => {
          e.currentTarget.src = fallback;
        }}
        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-md"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
      <img
        src={src}
        alt={alt}
        onError={(e) => {
          e.currentTarget.src = fallback;
        }}
        className={`relative z-10 h-full w-full object-contain transition-transform duration-500 ${imgClassName}`}
        loading="lazy"
      />
    </div>
  );
}

function Repertory({
  filter,
  setFilter,
  selectedDay,
  setSelectedDay,
  goTo,
}: {
  filter: string;
  setFilter: (value: string) => void;
  selectedDay: number;
  setSelectedDay: (value: number) => void;
  goTo: (section: Section) => void;
}) {
  const currentTheme = dailyThemes[selectedDay] || dailyThemes[0]!;
  const themeMedia = getThemeMedia(currentTheme.day);
  const [selectedItem, setSelectedItem] = useState<typeof currentTheme.repertories[number] | null>(null);
  const [copied, setCopied] = useState(false);

  const [repertoryTab, setRepertoryTab] = useState<"themes" | "watchlist">("themes");
  const [watchFormat, setWatchFormat] = useState<string>("Todos");
  const [watchBookSubcategory, setWatchBookSubcategory] = useState<string>("Todos");
  const [watchAxis, setWatchAxis] = useState<string>("Todos");
  const [watchSearch, setWatchSearch] = useState("");
  const [watchStatusFilter, setWatchStatusFilter] = useState<"all" | "saved" | "watched">("all");
  const [selectedWatchItem, setSelectedWatchItem] = useState<RepertoireWatchItem | null>(null);
  const [watchedIds, setWatchedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem("redamil_watched_repertoires_v1");
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [savedWatchIds, setSavedWatchIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem("redamil_saved_repertoires_v1");
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Precisão na escolha do tema (Trilha superior)
  const [themeSearch, setThemeSearch] = useState("");
  const [themeAxisFilter, setThemeAxisFilter] = useState<string>("Todos");

  // Pesquisador inteligente + Estúdio de introdução
  const [customRepInput, setCustomRepInput] = useState("");
  const [autocompleteOpen, setAutocompleteOpen] = useState(false);
  const [suggestionCategory, setSuggestionCategory] = useState<string>("Todos");
  const [suggestionPage, setSuggestionPage] = useState(0);
  const [targetThemeMode, setTargetThemeMode] = useState<"trail" | "catalog" | "custom">("trail");
  const [selectedCatalogKey, setSelectedCatalogKey] = useState<string>(`day-${currentTheme.day}`);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [customTopicOverride, setCustomTopicOverride] = useState("");
  const [analyzingRep, setAnalyzingRep] = useState(false);
  const [repAnalysis, setRepAnalysis] = useState<CustomRepertoireAnalysis | null>(null);
  const [selectedIntroIdx, setSelectedIntroIdx] = useState(0);
  const [compareAllIntros, setCompareAllIntros] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [repertoireCardSearch, setRepertoireCardSearch] = useState("");
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const analyzerCardRef = useRef<HTMLDivElement | null>(null);

  const filteredTrailThemes = useMemo(() => {
    const q = normalizeRepertoireText(themeSearch);
    return dailyThemes
      .map((theme, idx) => ({ theme, idx, media: getThemeMedia(theme.day) }))
      .filter(({ theme, media }) => {
        if (!matchesThemeAxis(theme.topic, media.themeTag, themeAxisFilter)) return false;
        if (!q) return true;
        const haystack = normalizeRepertoireText(
          `dia ${theme.day} ${theme.topic} ${theme.hint} ${media.themeTag}`
        );
        return haystack.includes(q);
      });
  }, [themeSearch, themeAxisFilter]);

  const allTargetThemes = useMemo(
    () => [
      ...dailyThemes.map((t, idx) => ({
        key: `day-${t.day}`,
        label: `Tema #${t.day} · ${getThemeMedia(t.day).themeTag}`,
        tag: getThemeMedia(t.day).themeTag,
        topic: t.topic,
        hint: t.hint,
        dayIndex: idx,
      })),
      ...EXTRA_ENEM_THEMES.map((t) => ({
        key: t.key,
        label: t.label,
        tag: t.tag,
        topic: t.topic,
        hint: t.hint,
        dayIndex: null as number | null,
      })),
    ],
    []
  );

  const filteredCatalogThemes = useMemo(() => {
    const q = normalizeRepertoireText(catalogSearch);
    if (!q) return allTargetThemes;
    return allTargetThemes.filter((item) =>
      normalizeRepertoireText(`${item.label} ${item.topic} ${item.tag} ${item.hint}`).includes(q)
    );
  }, [allTargetThemes, catalogSearch]);

  const activeTargetTheme = useMemo(() => {
    if (targetThemeMode === "trail") {
      return {
        key: `day-${currentTheme.day}`,
        label: `Tema da trilha (#${currentTheme.day})`,
        topic: currentTheme.topic,
        hint: currentTheme.hint as string | undefined,
        dayIndex: selectedDay as number | null,
      };
    }
    if (targetThemeMode === "catalog") {
      const picked =
        allTargetThemes.find((t) => t.key === selectedCatalogKey) || allTargetThemes[0]!;
      return picked;
    }
    const trimmed = customTopicOverride.trim();
    const fallbackTopic = currentTheme.topic;
    const matched = trimmed
      ? allTargetThemes.find(
          (t) => normalizeRepertoireText(t.topic) === normalizeRepertoireText(trimmed)
        )
      : undefined;
    return {
      key: matched?.key ?? "custom",
      label: trimmed ? "Tema personalizado" : `Tema padrão (#${currentTheme.day})`,
      topic: trimmed || fallbackTopic,
      hint: trimmed ? matched?.hint : currentTheme.hint,
      dayIndex: matched?.dayIndex ?? null,
    };
  }, [targetThemeMode, currentTheme, selectedDay, selectedCatalogKey, customTopicOverride, allTargetThemes]);

  const activeThemeNuclei = useMemo(
    () => extractThemeNuclei(activeTargetTheme.topic, activeTargetTheme.hint),
    [activeTargetTheme.topic, activeTargetTheme.hint]
  );

  const repertoireCatalog = useMemo(() => {
    const seen = new Set<string>();
    const items: Array<{ label: string; category: string; query: string; source: string; dayIndex?: number }> = [];

    for (const s of REPERTOIRE_SUGGESTIONS) {
      const key = normalizeRepertoireText(s.label);
      if (seen.has(key)) continue;
      seen.add(key);
      items.push({ ...s, source: "Catálogo ENEM" });
    }

    dailyThemes.forEach((theme, idx) => {
      for (const rep of theme.repertories) {
        const key = normalizeRepertoireText(rep.title);
        if (seen.has(key)) continue;
        seen.add(key);
        items.push({
          label: rep.title,
          category: rep.category,
          query: rep.title,
          source: `Tema #${theme.day}`,
          dayIndex: idx,
        });
      }
    });

    return items;
  }, []);

  const autocompleteMatches = useMemo(() => {
    const q = normalizeRepertoireText(customRepInput);
    if (!q) return repertoireCatalog.slice(0, 7);
    const startsWith: typeof repertoireCatalog = [];
    const contains: typeof repertoireCatalog = [];
    for (const item of repertoireCatalog) {
      const hay = normalizeRepertoireText(`${item.label} ${item.category} ${item.query}`);
      if (normalizeRepertoireText(item.label).startsWith(q)) {
        startsWith.push(item);
      } else if (hay.includes(q)) {
        contains.push(item);
      }
    }
    return [...startsWith, ...contains].slice(0, 8);
  }, [customRepInput, repertoireCatalog]);

  const visibleSuggestions = useMemo(() => {
    const filtered = repertoireCatalog.filter((item) =>
      matchesSuggestionTab(item.category, suggestionCategory)
    );
    const pageSize = 8;
    if (filtered.length <= pageSize) return filtered;
    const start = (suggestionPage * pageSize) % filtered.length;
    return Array.from({ length: pageSize }, (_, i) => filtered[(start + i) % filtered.length]!);
  }, [repertoireCatalog, suggestionCategory, suggestionPage]);

  useEffect(() => {
    const onOutsideClick = (event: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(event.target as Node)) {
        setAutocompleteOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const triggerCopyFeedback = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    toast.success("Texto copiado para a área de transferência!");
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const runRepertoireAnalysis = async (
    overrideRep?: string,
    overrideTopic?: string,
    overrideHint?: string
  ) => {
    const query = (overrideRep ?? customRepInput).trim();
    if (query.length < 2) {
      toast.error("Digite o nome de um filósofo, livro, filme, série, lei ou conceito.");
      return;
    }
    if (overrideRep !== undefined) {
      setCustomRepInput(overrideRep);
    }
    const targetTopic = (overrideTopic ?? activeTargetTheme.topic).trim();
    const targetHint =
      overrideTopic !== undefined
        ? overrideHint ??
          allTargetThemes.find(
            (t) => normalizeRepertoireText(t.topic) === normalizeRepertoireText(overrideTopic)
          )?.hint
        : activeTargetTheme.hint;

    setAutocompleteOpen(false);
    setAnalyzingRep(true);
    try {
      let res: CustomRepertoireAnalysis;
      try {
        res = await analyzeCustomRepertoire({
          data: {
            repertoire: query,
            topic: targetTopic,
            themeHint: targetHint,
          },
        });
      } catch {
        res = analyzeCustomRepertoireLocally(query, targetTopic, targetHint);
      }
      setRepAnalysis(res);
      setSelectedIntroIdx(0);
      setCopiedKey(null);
      toast.success("Análise concluída com variações de introdução!");
    } finally {
      setAnalyzingRep(false);
    }
  };

  const handleAnalyzeCustomRep = (e: React.FormEvent) => {
    e.preventDefault();
    void runRepertoireAnalysis();
  };

  const filters = ["Todos", "Leis", "Livros", "Filmes", "Séries", "Documentários", "Fatos Históricos", "Citações", "Músicas", "Conceitos"];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Leis": return Scale;
      case "Livros": return BookOpen;
      case "Filmes": return Film;
      case "Séries": return Tv;
      case "Documentários": return Video;
      case "Fatos Históricos": return Landmark;
      case "Citações": return Quote;
      case "Músicas": return Music;
      case "Conceitos": return Brain;
      default: return Sparkles;
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleWatchStatus = (id: string, kind: "watched" | "saved") => {
    const updater = (prev: string[], storageKey: string, addedMsg: string, removedMsg: string) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      toast.success(exists ? removedMsg : addedMsg);
      return next;
    };

    if (kind === "watched") {
      setWatchedIds((prev) =>
        updater(prev, "redamil_watched_repertoires_v1", "Marcado como já assistido!", "Removido de já assistidos.")
      );
      return;
    }
    setSavedWatchIds((prev) =>
      updater(prev, "redamil_saved_repertoires_v1", "Salvo na sua lista para assistir!", "Removido da sua lista para assistir.")
    );
  };

  const useWatchItemInAnalyzer = (item: RepertoireWatchItem) => {
    setSelectedWatchItem(null);
    setRepertoryTab("themes");
    void runRepertoireAnalysis(item.analyzerQuery);
    setTimeout(() => {
      analyzerCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const fullMediaAndBookLibrary = useMemo(
    () => [...REPERTOIRE_WATCHLIST, ...BOOK_REPERTOIRE_CATALOG],
    []
  );

  const themeWatchRecommendations = useMemo(() => {
    const books = BOOK_REPERTOIRE_CATALOG.filter((item) =>
      item.dayMatches.includes(currentTheme.day)
    );
    const media = REPERTOIRE_WATCHLIST.filter((item) =>
      item.dayMatches.includes(currentTheme.day)
    );
    const mixed = [...books.slice(0, 2), ...media.slice(0, 2)];
    if (mixed.length >= 4) return mixed;
    const fallback = fullMediaAndBookLibrary.filter(
      (item) => !mixed.some((existing) => existing.id === item.id)
    );
    return [...mixed, ...fallback].slice(0, 4);
  }, [currentTheme.day, fullMediaAndBookLibrary]);

  const formatToWatchSingular: Record<string, string> = {
    Livros: "Livro",
    Filmes: "Filme",
    Séries: "Série",
    Documentários: "Documentário",
    Animações: "Animação",
  };

  const filteredWatchlist = useMemo(() => {
    const q = normalizeRepertoireText(watchSearch);
    return fullMediaAndBookLibrary.filter((item) => {
      if (watchFormat !== "Todos" && item.format !== formatToWatchSingular[watchFormat]) {
        return false;
      }
      if (
        watchFormat === "Livros" &&
        watchBookSubcategory !== "Todos" &&
        item.bookCategory !== watchBookSubcategory
      ) {
        return false;
      }
      if (watchAxis !== "Todos" && !item.axes.includes(watchAxis)) {
        return false;
      }
      if (watchStatusFilter === "watched" && !watchedIds.includes(item.id)) {
        return false;
      }
      if (watchStatusFilter === "saved" && !savedWatchIds.includes(item.id)) {
        return false;
      }
      if (!q) return true;
      return normalizeRepertoireText(
        `${item.title} ${item.creator} ${item.genre} ${item.bookCategory ?? ""} ${item.country} ${item.whyWatch} ${item.keyMomentToCite} ${item.bestThemes.join(" ")} ${item.axes.join(" ")}`
      ).includes(q);
    });
  }, [fullMediaAndBookLibrary, watchFormat, watchBookSubcategory, watchAxis, watchSearch, watchStatusFilter, watchedIds, savedWatchIds]);

  const filteredRepertories = useMemo(() => {
    const q = normalizeRepertoireText(repertoireCardSearch);
    return currentTheme.repertories.filter((item) => {
      if (filter !== "Todos" && item.category !== filter) return false;
      if (!q) return true;
      return normalizeRepertoireText(
        `${item.title} ${item.author} ${item.category} ${item.body}`
      ).includes(q);
    });
  }, [currentTheme.repertories, filter, repertoireCardSearch]);

  return (
    <>
      <PageTitle
        eyebrow="Banco de ideias nota 1000"
        title="Repertório Sociocultural por Tema"
        description="Busque repertórios, explore recomendações curadas de filmes, séries e livros e gere 4 estratégias de introdução para as Competências 2 e 3."
      />

      {/* Navegação interna da aba Repertórios */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-2 shadow-xs">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setRepertoryTab("themes")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              repertoryTab === "themes"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            <Search className="size-4" />
            <span>Buscador & Repertórios por Tema</span>
          </button>
          <button
            type="button"
            onClick={() => setRepertoryTab("watchlist")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
              repertoryTab === "watchlist"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
            }`}
          >
            <BookOpen className="size-4" />
            <span>Filmes, Séries & Livros</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                repertoryTab === "watchlist"
                  ? "bg-primary-foreground/20 text-primary-foreground"
                  : "bg-secondary text-foreground"
              }`}
            >
              {fullMediaAndBookLibrary.length}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 px-2 text-[11px] font-semibold text-muted-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-secondary/70 px-2.5 py-1 text-foreground">
            <CheckCircle2 className="size-3.5 text-emerald-500" />
            Concluídos: {watchedIds.length}/{fullMediaAndBookLibrary.length}
          </span>
          {savedWatchIds.length > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary/70 px-2.5 py-1 text-foreground">
              <Bookmark className="size-3.5 text-primary" />
              Lista: {savedWatchIds.length}
            </span>
          )}
        </div>
      </div>

      {repertoryTab === "watchlist" ? (
        <div className="animate-tab-in space-y-6">
          {/* Painel introdutório do Guia Cine, Séries & Livros */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <BookOpen className="size-5" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-extrabold text-foreground">
                    Cine, Séries & Livros para Assistir, Ler e Citar no ENEM
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 max-w-2xl">
                    Acervo profundo com {BOOK_REPERTOIRE_CATALOG.length} livros indispensáveis e {REPERTOIRE_WATCHLIST.length} filmes, séries e documentários. Veja o conceito ou cena exata para citar sem tangenciar e gere 4 introduções prontas.
                  </p>
                </div>
              </div>

              <div className="w-full lg:w-64 space-y-1.5 rounded-xl border border-border bg-secondary/30 p-3">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Acervo concluído</span>
                  <span className="text-foreground">
                    {watchedIds.length} / {fullMediaAndBookLibrary.length}
                  </span>
                </div>
                <Progress
                  value={(watchedIds.length / fullMediaAndBookLibrary.length) * 100}
                  className="h-2"
                />
              </div>
            </div>

            {/* Busca + Status pessoal */}
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                <Input
                  value={watchSearch}
                  onChange={(e) => setWatchSearch(e.target.value)}
                  placeholder="Buscar por livro, filme, série, autor ou tema (ex: Torto Arado, IA, saúde)..."
                  className="h-10 rounded-xl bg-background pl-9 pr-9 text-xs sm:text-sm"
                />
                {watchSearch && (
                  <button
                    type="button"
                    onClick={() => setWatchSearch("")}
                    aria-label="Limpar busca do acervo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { id: "all" as const, label: `Todas (${fullMediaAndBookLibrary.length})` },
                  { id: "saved" as const, label: `Minha lista (${savedWatchIds.length})` },
                  { id: "watched" as const, label: `Já li / assisti (${watchedIds.length})` },
                ].map((status) => (
                  <button
                    key={status.id}
                    type="button"
                    onClick={() => setWatchStatusFilter(status.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      watchStatusFilter === status.id
                        ? "bg-foreground text-background shadow-xs"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {status.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Filtros por formato + subgênero de livros + eixo temático */}
            <div className="space-y-2.5 border-t border-border/60 pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                  Formato:
                </span>
                {WATCHLIST_FORMAT_FILTERS.map((fmt) => {
                  const count =
                    fmt === "Todos"
                      ? fullMediaAndBookLibrary.length
                      : fullMediaAndBookLibrary.filter((i) => i.format === formatToWatchSingular[fmt]).length;
                  const active = watchFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => {
                        setWatchFormat(fmt);
                        if (fmt !== "Livros") setWatchBookSubcategory("Todos");
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "border border-border bg-background text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span>{fmt}</span>
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          active ? "bg-primary-foreground/20" : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {watchFormat === "Livros" && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                    Área dos Livros:
                  </span>
                  {BOOK_SUBCATEGORY_FILTERS.map((sub) => {
                    const subCount =
                      sub === "Todos"
                        ? BOOK_REPERTOIRE_CATALOG.length
                        : BOOK_REPERTOIRE_CATALOG.filter((b) => b.bookCategory === sub).length;
                    const active = watchBookSubcategory === sub;
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => setWatchBookSubcategory(sub)}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? "bg-foreground text-background shadow-xs"
                            : "border border-border bg-background text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <span>{sub}</span>
                        <span className="text-[10px] opacity-75">({subCount})</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">
                  Eixo ENEM:
                </span>
                {WATCHLIST_AXIS_FILTERS.map((axis) => (
                  <button
                    key={axis}
                    type="button"
                    onClick={() => setWatchAxis(axis)}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      watchAxis === axis
                        ? "bg-accent text-primary border border-primary/40"
                        : "border border-border bg-background text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {axis}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Grid de recomendações de Livros, Séries e Filmes */}
          {filteredWatchlist.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-foreground">
                Nenhuma obra encontrada com esses filtros.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setWatchFormat("Todos");
                  setWatchBookSubcategory("Todos");
                  setWatchAxis("Todos");
                  setWatchStatusFilter("all");
                  setWatchSearch("");
                }}
                className="rounded-xl text-xs"
              >
                Limpar todos os filtros
              </Button>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredWatchlist.map((item, idx) => {
                const isWatched = watchedIds.includes(item.id);
                const isSaved = savedWatchIds.includes(item.id);
                const isBook = item.format === "Livro";
                const FormatIcon = isBook
                  ? BookOpen
                  : item.format === "Série"
                  ? Tv
                  : item.format === "Documentário"
                  ? Video
                  : item.format === "Animação"
                  ? Sparkles
                  : Film;

                return (
                  <article
                    key={item.id}
                    onClick={() => setSelectedWatchItem(item)}
                    style={{ "--stagger": Math.min(idx, 8) } as React.CSSProperties}
                    className="animate-card-rise card-interactive group overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 cursor-pointer flex flex-col"
                  >
                    <div className="flex gap-4 p-4 sm:p-5 bg-gradient-to-b from-secondary/35 to-card border-b border-border/60">
                      <MediaCoverArtwork
                        src={item.image}
                        fallback={item.fallbackImage}
                        alt={`Capa de ${item.title}`}
                        className="w-24 sm:w-28 aspect-[2/3] shrink-0 rounded-xl"
                        imgClassName="group-hover:scale-[1.03]"
                      />

                      <div className="min-w-0 flex-1 flex flex-col justify-between gap-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="inline-flex items-center gap-1 rounded-lg bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground border border-border">
                              <FormatIcon className="size-3 text-primary" />
                              {item.format}
                            </span>
                            {item.country === "Brasil" && (
                              <span className="rounded-lg bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                                Brasil
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleWatchStatus(item.id, "saved");
                              }}
                              title={
                                isSaved
                                  ? isBook
                                    ? "Remover da lista de leitura"
                                    : "Remover da lista para assistir"
                                  : isBook
                                  ? "Salvar para ler depois"
                                  : "Salvar para assistir depois"
                              }
                              aria-label={isBook ? "Salvar na lista de leitura" : "Salvar na lista para assistir"}
                              className={`grid size-7 place-items-center rounded-lg border transition-colors cursor-pointer ${
                                isSaved
                                  ? "bg-primary text-primary-foreground border-primary"
                                  : "bg-background text-muted-foreground border-border hover:text-foreground"
                              }`}
                            >
                              <Bookmark className="size-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleWatchStatus(item.id, "watched");
                              }}
                              title={
                                isWatched
                                  ? isBook
                                    ? "Já li / estudei (clique para desmarcar)"
                                    : "Já assisti (clique para desmarcar)"
                                  : isBook
                                  ? "Marcar como já lido"
                                  : "Marcar como já assisti"
                              }
                              aria-label={isBook ? "Marcar como lido" : "Marcar como assistido"}
                              className={`grid size-7 place-items-center rounded-lg border transition-colors cursor-pointer ${
                                isWatched
                                  ? "bg-emerald-500 text-white border-emerald-500"
                                  : "bg-background text-muted-foreground border-border hover:text-foreground"
                              }`}
                            >
                              <Check className="size-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <h3 className="text-base sm:text-lg font-extrabold leading-snug line-clamp-2 text-foreground group-hover:text-primary transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs font-semibold text-muted-foreground truncate">
                            {item.creator}
                          </p>
                        </div>

                        <div className="space-y-1">
                          {item.bookCategory && (
                            <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-bold text-primary">
                              {item.bookCategory}
                            </span>
                          )}
                          <p className="text-[11px] text-muted-foreground truncate">
                            {item.year} • {item.durationOrEpisodes}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1">
                          {item.axes.slice(0, 3).map((axis) => (
                            <span
                              key={axis}
                              className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground"
                            >
                              {axis}
                            </span>
                          ))}
                        </div>

                        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                          {item.whyWatch}
                        </p>

                        <div className="rounded-xl border border-border/80 bg-secondary/25 p-2.5 space-y-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
                            Gancho para citar na redação
                          </p>
                          <p className="text-xs leading-snug text-foreground/90 line-clamp-2">
                            {item.keyMomentToCite}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedWatchItem(item);
                          }}
                          className="h-9 rounded-xl text-xs font-semibold"
                        >
                          Como citar
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            useWatchItemInAnalyzer(item);
                          }}
                          className="h-9 rounded-xl text-xs font-semibold gap-1"
                        >
                          <Sparkles className="size-3.5" />
                          Gerar introdução
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <>

      {/* Trilha de Temas com Busca e Filtro por Eixo */}
      <div className="mb-8 rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid size-7 place-items-center rounded-lg bg-secondary text-primary">
              <Bookmark className="size-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                Selecione o Tema da Redação ({filteredTrailThemes.length} de {dailyThemes.length} temas)
              </h3>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Filtre por eixo temático ou palavra-chave para encontrar exatamente o recorte que deseja treinar
              </p>
            </div>
          </div>
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
            Tema {currentTheme.day} de {dailyThemes.length}
          </span>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
            <Input
              value={themeSearch}
              onChange={(e) => setThemeSearch(e.target.value)}
              placeholder="Buscar tema por assunto (ex: IA, saúde, cidades)..."
              className="h-9 rounded-xl bg-background pl-8 pr-8 text-xs"
            />
            {themeSearch && (
              <button
                type="button"
                onClick={() => setThemeSearch("")}
                aria-label="Limpar busca de temas"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {THEME_AXIS_FILTERS.map((axis) => {
              const active = themeAxisFilter === axis;
              return (
                <button
                  key={axis}
                  type="button"
                  onClick={() => setThemeAxisFilter(axis)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "border border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {axis}
                </button>
              );
            })}
          </div>
        </div>

        {filteredTrailThemes.length === 0 ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-dashed border-border bg-secondary/20 px-4 py-3 text-xs text-muted-foreground">
            <span>Nenhum tema encontrado com "{themeSearch || themeAxisFilter}".</span>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setThemeSearch("");
                setThemeAxisFilter("Todos");
              }}
              className="h-7 rounded-lg text-xs"
            >
              Limpar filtros
            </Button>
          </div>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 pt-1">
            {filteredTrailThemes.map(({ theme, idx, media }) => {
              const isSelected = selectedDay === idx;
              return (
                <button
                  key={theme.day}
                  type="button"
                  onClick={() => {
                    setSelectedDay(idx);
                    setFilter("Todos");
                    setRepertoireCardSearch("");
                    if (targetThemeMode === "trail") {
                      setSelectedCatalogKey(`day-${theme.day}`);
                    }
                  }}
                  className={`group relative flex-shrink-0 w-48 overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary ring-2 ring-primary/50 shadow-md scale-[1.02] bg-accent/40"
                      : "border-border hover:border-primary/50 bg-card opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="relative h-20 w-full overflow-hidden">
                    <img
                      src={media.themeImage}
                      alt={theme.topic}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = constituicaoImage;
                      }}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                    <span className="absolute top-1.5 left-1.5 rounded-md bg-black/68 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Dia {theme.day}
                    </span>
                    {theme.hot && (
                      <span className="absolute top-1.5 right-1.5 rounded-md bg-amber-500 px-1.5 py-0.5 text-[9px] font-bold text-white shadow-xs">
                        🔥 Quente
                      </span>
                    )}
                    <span className="absolute bottom-1.5 left-1.5 right-1.5 text-[10px] font-bold text-white truncate">
                      {media.themeTag}
                    </span>
                  </div>
                  <div className="p-2.5">
                    <p className="text-[11px] font-semibold line-clamp-2 leading-snug text-foreground">
                      {theme.topic}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Hero Banner do Tema Selecionado com Imagem de Destaque */}
      <div className="relative mb-8 overflow-hidden rounded-2xl border border-border shadow-lg">
        <div className="relative min-h-[240px] md:min-h-[280px] w-full">
          <img
            src={themeMedia.themeImage}
            alt={currentTheme.topic}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = constituicaoImage;
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/35 md:from-black/90 md:via-black/60 md:to-black/30" />

          <div className="relative z-10 flex h-full flex-col justify-between p-6 md:p-8 text-white">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-xs">
                Tema {currentTheme.day} de {dailyThemes.length}
              </span>
              <span className="rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white">
                {themeMedia.themeTag}
              </span>
              {currentTheme.hot && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white">
                  <Flame className="size-3.5 text-amber-300" />
                  Alta relevância ENEM
                </span>
              )}
            </div>

            <div className="my-4 space-y-3">
              <h2 className="text-xl font-extrabold sm:text-2xl md:text-3xl leading-tight max-w-4xl text-white drop-shadow-sm">
                "{currentTheme.topic}"
              </h2>
              <div className="flex items-start gap-2.5 max-w-3xl rounded-xl bg-white/10 backdrop-blur-md p-3.5 border border-white/15">
                <Lightbulb className="size-4 shrink-0 text-amber-300 mt-0.5" />
                <p className="text-xs md:text-sm text-white/95 leading-relaxed">
                  <strong className="text-white font-semibold">Dica de abordagem:</strong> {currentTheme.hint}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/20">
              <div className="flex items-center gap-3 text-xs font-medium text-white/80">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="size-3.5" />
                  {currentTheme.repertories.length} referências catalogadas
                </span>
                <span>•</span>
                <span>Ilustradas e comentadas</span>
              </div>
              <Button
                onClick={() => goTo("laboratorio")}
                size="sm"
                className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md flex items-center gap-1.5"
              >
                <PenLine className="size-4" />
                Escrever redação deste tema
                <ArrowRight className="size-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Analisador, Pesquisador Inteligente e Estúdio de Introdução */}
      <div ref={analyzerCardRef} className="mb-7 rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-xs space-y-5 scroll-mt-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <Search className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Testar e pesquisar um repertório seu
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Pesquise no catálogo inteligente ou digite qualquer pensador, obra, série, música ou lei. Geramos análise crítica e 4 variações de introdução nota 900+.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-semibold text-foreground">
              {activeTargetTheme.label}
            </span>
          </div>
        </div>

        {/* Seletor preciso do modo de tema alvo */}
        <div className="rounded-xl border border-border/80 bg-secondary/20 p-3 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Target className="size-3.5 text-primary" />
              Modo de escolha do tema alvo
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: "trail" as const, label: `Tema da trilha (#${currentTheme.day})` },
                { id: "catalog" as const, label: `Catálogo completo (${allTargetThemes.length} temas)` },
                { id: "custom" as const, label: "Digitar tema livre" },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setTargetThemeMode(mode.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    targetThemeMode === mode.id
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "border border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          {targetThemeMode === "catalog" && (
            <div className="space-y-2 pt-1">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                  <Input
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Filtrar entre os 14 temas da trilha + 6 temas oficiais do ENEM..."
                    className="h-9 rounded-xl bg-background pl-8 pr-8 text-xs"
                  />
                  {catalogSearch && (
                    <button
                      type="button"
                      onClick={() => setCatalogSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
                {activeTargetTheme.dayIndex !== null &&
                  activeTargetTheme.dayIndex !== selectedDay && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedDay(activeTargetTheme.dayIndex!);
                        setFilter("Todos");
                      }}
                      className="h-9 rounded-xl text-xs shrink-0"
                    >
                      Sincronizar com a trilha acima
                    </Button>
                  )}
              </div>

              <div className="grid max-h-44 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
                {filteredCatalogThemes.map((item) => {
                  const selected = activeTargetTheme.key === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSelectedCatalogKey(item.key)}
                      className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-primary bg-primary/10 shadow-xs"
                          : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {item.label}
                        </span>
                        {selected && <CheckCircle2 className="size-3.5 text-primary shrink-0" />}
                      </div>
                      <p className="mt-1 text-xs font-medium text-foreground line-clamp-2">
                        {item.topic}
                      </p>
                    </button>
                  );
                })}
                {filteredCatalogThemes.length === 0 && (
                  <p className="col-span-full py-2 text-center text-xs text-muted-foreground">
                    Nenhum tema do catálogo corresponde à busca. Use "Digitar tema livre" se preferir um enunciado inédito.
                  </p>
                )}
              </div>
            </div>
          )}

          {targetThemeMode === "custom" && (
            <div className="space-y-1.5 pt-1">
              <Input
                value={customTopicOverride}
                onChange={(e) => setCustomTopicOverride(e.target.value)}
                placeholder="Cole ou digite exatamente o recorte temático (ex: Desafios para a segurança alimentar nas periferias do Brasil)"
                className="h-10 rounded-xl bg-background text-xs sm:text-sm"
              />
              <p className="text-[11px] text-muted-foreground">
                Dica de precisão: inclua o recorte completo (ex: "desafios", "no Brasil", grupo social) para evitar análise genérica.
              </p>
            </div>
          )}

          {/* Tema selecionado e núcleos obrigatórios */}
          <div className="flex flex-col gap-1.5 border-t border-border/60 pt-2.5 text-xs">
            <p className="font-semibold text-foreground leading-snug">
              Tema em análise:{" "}
              <span className="font-normal text-muted-foreground">“{activeTargetTheme.topic}”</span>
            </p>
            {activeThemeNuclei.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-muted-foreground">
                  Palavras-chave obrigatórias (evite tangenciar):
                </span>
                {activeThemeNuclei.map((nuc) => (
                  <span
                    key={nuc}
                    className="rounded-md border border-primary/25 bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary"
                  >
                    {nuc}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Barra de busca do repertório com autocomplete inteligente */}
        <form onSubmit={handleAnalyzeCustomRep} className="grid gap-3 md:grid-cols-[1fr_auto]">
          <div ref={searchBoxRef} className="relative">
            <Input
              value={customRepInput}
              onFocus={() => setAutocompleteOpen(true)}
              onChange={(e) => {
                setCustomRepInput(e.target.value);
                setAutocompleteOpen(true);
              }}
              placeholder="Pesquise filósofo, filme, livro, série, lei ou conceito (ex: Simone de Beauvoir, Show de Truman, ECA...)"
              className="h-11 rounded-xl bg-background pr-9"
            />
            {customRepInput && (
              <button
                type="button"
                onClick={() => {
                  setCustomRepInput("");
                  setAutocompleteOpen(true);
                }}
                aria-label="Limpar busca de repertório"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-4" />
              </button>
            )}

            {autocompleteOpen && autocompleteMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-72 overflow-y-auto rounded-xl border border-border bg-card p-1.5 shadow-xl">
                <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  {customRepInput.trim()
                    ? `Correspondências encontradas (${autocompleteMatches.length})`
                    : "Repertórios populares do catálogo ENEM"}
                </div>
                {autocompleteMatches.map((item) => (
                  <button
                    key={`${item.label}-${item.source}`}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      void runRepertoireAnalysis(item.query);
                    }}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left text-xs hover:bg-secondary cursor-pointer"
                  >
                    <span className="font-semibold text-foreground truncate">{item.label}</span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <span className="rounded-md bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-primary font-semibold">{item.source}</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <Button type="submit" disabled={analyzingRep} className="h-11 rounded-xl px-5 font-semibold gap-2">
            <Sparkles className="size-4" />
            {analyzingRep ? "Analisando..." : "Analisar repertório"}
          </Button>
        </form>

        {/* Sugestões rápidas categorizadas + rotação */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-muted-foreground font-semibold mr-1">Explorar base ({repertoireCatalog.length} referências):</span>
              {SUGGESTION_CATEGORY_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setSuggestionCategory(tab);
                    setSuggestionPage(0);
                  }}
                  className={`rounded-full px-2 py-0.5 font-semibold transition-colors cursor-pointer ${
                    suggestionCategory === tab
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSuggestionPage((prev) => prev + 1)}
              className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2.5 py-0.5 font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <RefreshCw className="size-3" />
              Mais opções
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            {visibleSuggestions.map((item) => (
              <button
                key={`${item.label}-${item.source}`}
                type="button"
                onClick={() => void runRepertoireAnalysis(item.query)}
                className="btn-tactile inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 font-medium text-muted-foreground hover:border-primary/40 hover:text-foreground cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="text-[9px] text-primary/80 font-bold">{item.category}</span>
              </button>
            ))}
          </div>
        </div>

        {repAnalysis && (
          <div className="animate-tab-in rounded-2xl border border-border/90 bg-secondary/25 p-5 space-y-5">
            {/* Cabeçalho e veredito honesto */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 pb-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                  {repAnalysis.category}
                </span>
                <h3 className="font-heading text-lg font-extrabold text-foreground">
                  {repAnalysis.recognizedName}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-foreground/85 max-w-3xl">
                  {repAnalysis.contextSummary}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0 min-w-[180px]">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    repAnalysis.fitVerdict === "Excelente encaixe"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : repAnalysis.fitVerdict === "Encaixe estratégico"
                      ? "bg-sky-500/15 text-sky-700 dark:text-sky-300"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {repAnalysis.fitVerdict === "Cuidado com tangenciamento" ? (
                    <AlertTriangle className="size-3.5" />
                  ) : (
                    <CheckCircle2 className="size-3.5" />
                  )}
                  {repAnalysis.fitVerdict} · {repAnalysis.fitScore}%
                </span>
                <Progress value={repAnalysis.fitScore} className="h-1.5 w-full" />
              </div>
            </div>

            {/* Precisão temática + Eixos sugeridos */}
            {(repAnalysis.themeNuclei?.length || repAnalysis.suggestedAxes?.length) ? (
              <div className="grid gap-3 md:grid-cols-2">
                {repAnalysis.themeNuclei && repAnalysis.themeNuclei.length > 0 && (
                  <div className="rounded-xl border border-border bg-card p-3.5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Núcleos obrigatórios do recorte
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {repAnalysis.themeNuclei.map((n) => (
                        <span
                          key={n}
                          className="rounded-md border border-border bg-secondary/50 px-2 py-0.5 text-[11px] font-semibold text-foreground"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {repAnalysis.suggestedAxes && repAnalysis.suggestedAxes.length > 0 && (
                  <div className="rounded-xl border border-border bg-card p-3.5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                      Eixos argumentativos (D1 e D2)
                    </p>
                    <ul className="space-y-1 text-xs text-foreground/90">
                      {repAnalysis.suggestedAxes.map((axis, idx) => (
                        <li key={idx} className="leading-snug">
                          • {axis}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : null}

            {/* Estúdio de Introdução: 4 estratégias diferentes */}
            {repAnalysis.introductionVariations && repAnalysis.introductionVariations.length > 0 && (
              <div className="rounded-2xl border border-primary/25 bg-card p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-primary flex items-center gap-1.5">
                      <PenLine className="size-3.5" />
                      Estúdio de Introdução · {repAnalysis.introductionVariations.length} variações nota 900+
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Alterne entre diferentes aberturas (contraste, analogia, 2º período ou problematização) para variar sua escrita e evitar textos engessados.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setCompareAllIntros((v) => !v)}
                    className="h-8 rounded-lg text-xs"
                  >
                    {compareAllIntros ? "Ver em abas" : "Comparar todas (4)"}
                  </Button>
                </div>

                {!compareAllIntros ? (
                  <>
                    <div className="flex flex-wrap gap-1.5">
                      {repAnalysis.introductionVariations.map((variation, idx) => {
                        const isActive = selectedIntroIdx === idx;
                        return (
                          <button
                            key={variation.style}
                            type="button"
                            onClick={() => setSelectedIntroIdx(idx)}
                            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                              isActive
                                ? "bg-primary text-primary-foreground shadow-xs"
                                : "border border-border bg-secondary/40 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {idx + 1}. {variation.style}
                          </button>
                        );
                      })}
                    </div>

                    {(() => {
                      const activeVar =
                        repAnalysis.introductionVariations[selectedIntroIdx] ||
                        repAnalysis.introductionVariations[0]!;
                      return (
                        <div className="rounded-xl border border-border bg-secondary/20 p-4 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <span className="text-xs font-bold text-foreground">
                                {activeVar.style}
                              </span>
                              <p className="text-[11px] text-muted-foreground">
                                {activeVar.technique}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => triggerCopyFeedback(`intro-${selectedIntroIdx}`, activeVar.text)}
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary cursor-pointer"
                            >
                              {copiedKey === `intro-${selectedIntroIdx}` ? (
                                <Check className="size-3 text-emerald-500" />
                              ) : (
                                <Copy className="size-3" />
                              )}
                              {copiedKey === `intro-${selectedIntroIdx}` ? "Copiada!" : "Copiar introdução"}
                            </button>
                          </div>

                          <p className="text-xs sm:text-sm leading-relaxed text-foreground italic">
                            “{activeVar.text}”
                          </p>

                          <div className="rounded-lg border border-primary/20 bg-primary/5 px-3 py-2 text-[11px] text-foreground/90">
                            <strong className="text-primary">Gancho para D1 e D2:</strong> {activeVar.thesisHook}
                          </div>
                        </div>
                      );
                    })()}
                  </>
                ) : (
                  <div className="grid gap-3 md:grid-cols-2">
                    {repAnalysis.introductionVariations.map((variation, idx) => (
                      <div
                        key={variation.style}
                        className="rounded-xl border border-border bg-secondary/20 p-3.5 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-xs font-bold text-foreground">
                                {idx + 1}. {variation.style}
                              </p>
                              <p className="text-[11px] text-muted-foreground">
                                {variation.technique}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => triggerCopyFeedback(`intro-${idx}`, variation.text)}
                              className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-semibold text-foreground hover:bg-secondary shrink-0 cursor-pointer"
                            >
                              {copiedKey === `intro-${idx}` ? (
                                <Check className="size-3 text-emerald-500" />
                              ) : (
                                <Copy className="size-3" />
                              )}
                              {copiedKey === `intro-${idx}` ? "Copiada!" : "Copiar"}
                            </button>
                          </div>
                          <p className="text-xs leading-relaxed text-foreground/90 italic">
                            “{variation.text}”
                          </p>
                        </div>
                        <p className="border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
                          <strong className="text-foreground">Gancho de tese:</strong> {variation.thesisHook}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Target className="size-3.5 text-primary" />
                  Por que encaixa com o tema
                </p>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {repAnalysis.fitExplanation}
                </p>
                <p className="text-[11px] font-semibold text-primary pt-1">
                  Onde usar: <span className="font-normal text-foreground">{repAnalysis.whereToUse}</span>
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 space-y-2">
                <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                  <Lightbulb className="size-3.5 text-amber-500" />
                  Como dissertar passo a passo
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                  {repAnalysis.howToConnect.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-foreground">
                  Exemplo pronto no Desenvolvimento (D1 ou D2)
                </span>
                <button
                  type="button"
                  onClick={() => triggerCopyFeedback("dev", repAnalysis.exampleParagraph)}
                  className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary cursor-pointer"
                >
                  {copiedKey === "dev" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                  {copiedKey === "dev" ? "Copiado!" : "Copiar desenvolvimento"}
                </button>
              </div>
              <p className="text-xs sm:text-sm italic leading-relaxed text-foreground/90">
                “{repAnalysis.exampleParagraph}”
              </p>
              <p className="pt-1 text-[11px] text-amber-700 dark:text-amber-400">
                <strong>Atenção ao recorte:</strong> {repAnalysis.avoidPitfalls}
              </p>
            </div>

            {repAnalysis.recommendedThemeMatches && repAnalysis.recommendedThemeMatches.length > 0 && (
              <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
                <p className="text-xs font-bold text-foreground">
                  Outros temas em que “{repAnalysis.recognizedName}” encaixa muito bem
                </p>
                <div className="grid gap-2 md:grid-cols-3">
                  {repAnalysis.recommendedThemeMatches.map((match) => {
                    const matchedEntry = allTargetThemes.find(
                      (t) => normalizeRepertoireText(t.topic) === normalizeRepertoireText(match.topic)
                    );
                    return (
                      <button
                        key={match.topic}
                        type="button"
                        onClick={() => {
                          if (matchedEntry) {
                            setTargetThemeMode("catalog");
                            setSelectedCatalogKey(matchedEntry.key);
                          } else {
                            setTargetThemeMode("custom");
                            setCustomTopicOverride(match.topic);
                          }
                          void runRepertoireAnalysis(
                            repAnalysis.recognizedName,
                            match.topic,
                            matchedEntry?.hint
                          );
                        }}
                        className="rounded-xl border border-border bg-secondary/25 p-3 text-left transition-colors hover:border-primary/50 hover:bg-secondary/50 cursor-pointer flex flex-col justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-semibold text-foreground line-clamp-2">
                            {match.topic}
                          </p>
                          <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2">
                            {match.reason}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-primary">
                          Testar neste tema
                          <ChevronRight className="size-3" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Vitrine rápida: Livros, Séries e Filmes recomendados para este tema */}
      <div className="mb-7 rounded-2xl border border-border bg-card p-4 sm:p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-primary/10 text-primary">
              <BookOpen className="size-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-foreground">
                Livros, Filmes & Séries recomendados para o Tema #{currentTheme.day}
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Leituras e produções audiovisuais curadas com gancho real de argumentação no ENEM
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setRepertoryTab("watchlist")}
            className="h-8 rounded-xl text-xs font-semibold gap-1"
          >
            Ver acervo completo ({fullMediaAndBookLibrary.length} obras)
            <ChevronRight className="size-3.5" />
          </Button>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {themeWatchRecommendations.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedWatchItem(item)}
              className="group rounded-xl border border-border bg-secondary/20 p-3 hover:border-primary/50 hover:bg-secondary/40 transition-all cursor-pointer flex flex-col justify-between gap-2.5"
            >
              <div className="flex items-start gap-3">
                <MediaCoverArtwork
                  src={item.image}
                  fallback={item.fallbackImage}
                  alt={`Capa de ${item.title}`}
                  className="w-12 aspect-[2/3] shrink-0 rounded-lg"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span>{item.format}</span>
                    <span>•</span>
                    <span>{item.year}</span>
                  </div>
                  <p className="text-xs font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-2 leading-snug">
                    {item.keyMomentToCite}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-2">
                <span className="text-[10px] font-medium text-muted-foreground truncate">
                  {item.durationOrEpisodes}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    useWatchItemInAnalyzer(item);
                  }}
                  className="text-[11px] font-bold text-primary hover:underline shrink-0 cursor-pointer"
                >
                  Usar no tema →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filtros de Categorias + Busca rápida nos cards do tema */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-muted-foreground mr-1 uppercase tracking-wider">
            Filtrar:
          </span>
          {filters.map((cat) => {
            const count = cat === "Todos"
              ? currentTheme.repertories.length
              : currentTheme.repertories.filter((r) => r.category === cat).length;
            if (cat !== "Todos" && count === 0) return null;
            const Icon = getCategoryIcon(cat);
            return (
              <Button
                key={cat}
                variant={filter === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(cat)}
                className="rounded-full text-xs flex items-center gap-1.5 h-8 px-3"
              >
                <Icon className="size-3.5" />
                {cat}
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    filter === cat
                      ? "bg-primary-foreground/25 text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </Button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-64 shrink-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={repertoireCardSearch}
            onChange={(e) => setRepertoireCardSearch(e.target.value)}
            placeholder="Filtrar repertórios deste tema..."
            className="h-9 rounded-xl bg-background pl-8 pr-8 text-xs"
          />
          {repertoireCardSearch && (
            <button
              type="button"
              onClick={() => setRepertoireCardSearch("")}
              aria-label="Limpar busca de cards"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Grid de Cards de Repertório com Imagens Reais */}
      {filteredRepertories.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-foreground">
            Nenhum card do Tema #{currentTheme.day} corresponde a "{repertoireCardSearch || filter}".
          </p>
          <p className="text-xs text-muted-foreground">
            Experimente limpar os filtros ou pesquisar o repertório no buscador inteligente acima.
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setFilter("Todos");
              setRepertoireCardSearch("");
            }}
            className="mt-2 rounded-xl text-xs"
          >
            Mostrar todos do tema
          </Button>
        </div>
      ) : (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredRepertories.map((item, idx) => {
          const itemImage = getRepertoryImage(currentTheme.day, item.title, item.category);
          const isRealCover = itemImage.startsWith("/covers/");
          const CategoryIcon = getCategoryIcon(item.category);
          return (
            <article
              key={item.title}
              onClick={() => setSelectedItem(item)}
              style={{ "--stagger": Math.min(idx, 8) } as React.CSSProperties}
              className="animate-card-rise card-interactive group overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 cursor-pointer flex flex-col"
            >
              {isRealCover ? (
                <div className="flex gap-3.5 p-4 bg-gradient-to-b from-secondary/35 to-card border-b border-border/60">
                  <MediaCoverArtwork
                    src={itemImage}
                    fallback={cinemaImage}
                    alt={`Capa de ${item.title}`}
                    className="w-20 aspect-[2/3] shrink-0 rounded-xl"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="min-w-0 flex-1 flex flex-col justify-between gap-2">
                    <span className="inline-flex w-fit items-center gap-1 rounded-lg bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground border border-border">
                      <CategoryIcon className="size-3 text-primary" />
                      {item.category}
                    </span>
                    <div className="space-y-0.5">
                      <h2 className="text-base font-extrabold group-hover:text-primary transition-colors line-clamp-2 text-foreground leading-snug">
                        {item.title}
                      </h2>
                      <p className="text-xs font-medium text-muted-foreground truncate">
                        Por <strong className="text-foreground/90">{item.author}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <img
                  src={itemImage}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-black/68 px-2.5 py-1 text-xs font-bold text-white border border-white/20 shadow-xs">
                    <CategoryIcon className="size-3 text-primary" />
                    {item.category}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-medium text-white/95 truncate">
                    Por <strong className="text-white">{item.author}</strong>
                  </p>
                </div>
              </div>
              )}

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {!isRealCover && (
                    <h2 className="text-lg font-bold group-hover:text-primary transition-colors line-clamp-1 text-foreground">
                      {item.title}
                    </h2>
                  )}
                  <p className={`${isRealCover ? "" : "mt-2 "}text-xs leading-relaxed text-muted-foreground line-clamp-3`}>
                    {item.body}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-semibold text-primary">
                  <span className="flex items-center gap-1.5">
                    <Bookmark className="size-3.5" />
                    Ver como citar na redação
                  </span>
                  <ChevronRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
      )}
        </>
      )}

      {/* Modal de Detalhes: Filme ou Série recomendada */}
      <Dialog open={!!selectedWatchItem} onOpenChange={(open) => !open && setSelectedWatchItem(null)}>
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto p-0">
          {selectedWatchItem && (
            <div>
              <div className="media-modal-hero relative overflow-hidden bg-zinc-950 p-5 sm:p-6">
                <img
                  src={selectedWatchItem.image}
                  alt=""
                  aria-hidden="true"
                  onError={(e) => {
                    e.currentTarget.src = selectedWatchItem.fallbackImage;
                  }}
                  className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-xl"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/55" />

                <div className="relative z-10 flex items-end gap-4 sm:gap-5 text-white">
                  <MediaCoverArtwork
                    src={selectedWatchItem.image}
                    fallback={selectedWatchItem.fallbackImage}
                    alt={`Capa de ${selectedWatchItem.title}`}
                    className="w-24 sm:w-28 aspect-[2/3] shrink-0 rounded-xl border-white/20 shadow-2xl"
                  />

                  <div className="min-w-0 flex-1 space-y-2 pb-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                        {selectedWatchItem.format}
                      </span>
                      <span className="rounded-md bg-white/15 backdrop-blur-md px-2 py-0.5 text-[11px] font-medium">
                        {selectedWatchItem.year}
                      </span>
                      <span className="rounded-md bg-white/15 backdrop-blur-md px-2 py-0.5 text-[11px] font-medium">
                        {selectedWatchItem.country}
                      </span>
                    </div>
                    <DialogTitle className="text-lg sm:text-2xl font-extrabold text-white leading-tight">
                      {selectedWatchItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-white/85">
                      {selectedWatchItem.creator} · {selectedWatchItem.genre}
                    </DialogDescription>
                    <p className="text-[11px] text-white/75">
                      {selectedWatchItem.durationOrEpisodes}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
                    {selectedWatchItem.format === "Livro"
                      ? "Por que vale ler ou estudar pensando no ENEM"
                      : "Por que vale assistir pensando no ENEM"}
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedWatchItem.whyWatch}
                  </p>
                </div>

                <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                    {selectedWatchItem.format === "Livro" ? (
                      <BookOpen className="size-3.5" />
                    ) : (
                      <Film className="size-3.5" />
                    )}
                    {selectedWatchItem.format === "Livro"
                      ? "Conceito, trecho ou episódio da obra para citar"
                      : "Cena ou elemento concreto para citar"}
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-foreground/95">
                    {selectedWatchItem.keyMomentToCite}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-secondary/25 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Lightbulb className="size-3.5 text-amber-500" />
                    Como conectar na argumentação (C2 e C3)
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {selectedWatchItem.howToApply}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    Temas onde esta obra brilha
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedWatchItem.bestThemes.map((theme) => (
                      <span
                        key={theme}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {theme}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => toggleWatchStatus(selectedWatchItem.id, "saved")}
                    className="rounded-xl gap-1.5 text-xs"
                  >
                    <Bookmark className="size-3.5" />
                    {savedWatchIds.includes(selectedWatchItem.id)
                      ? "Na minha lista"
                      : selectedWatchItem.format === "Livro"
                      ? "Quero ler"
                      : "Quero assistir"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => toggleWatchStatus(selectedWatchItem.id, "watched")}
                    className="rounded-xl gap-1.5 text-xs"
                  >
                    <Check className="size-3.5" />
                    {watchedIds.includes(selectedWatchItem.id)
                      ? selectedWatchItem.format === "Livro"
                        ? "Já li ✓"
                        : "Já assisti ✓"
                      : selectedWatchItem.format === "Livro"
                      ? "Marcar como lido"
                      : "Marcar assistido"}
                  </Button>
                  <Button
                    type="button"
                    onClick={() => useWatchItemInAnalyzer(selectedWatchItem)}
                    className="flex-1 rounded-xl gap-1.5 text-xs font-semibold shadow-sm"
                  >
                    <Sparkles className="size-3.5" />
                    Gerar 4 introduções com esta obra
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Modal de Detalhes do Repertório */}
      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="sm:max-w-xl max-h-[90vh] overflow-y-auto p-0">
          {selectedItem && (
            <div>
              {/* Header com Imagem */}
              {(() => {
                const modalImage = getRepertoryImage(currentTheme.day, selectedItem.title, selectedItem.category);
                if (modalImage.startsWith("/covers/")) {
                  return (
                    <div className="media-modal-hero relative overflow-hidden bg-zinc-950 p-5 sm:p-6">
                      <img
                        src={modalImage}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-35 blur-xl"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/55" />
                      <div className="relative z-10 flex items-end gap-4 text-white">
                        <MediaCoverArtwork
                          src={modalImage}
                          fallback={cinemaImage}
                          alt={`Capa de ${selectedItem.title}`}
                          className="w-24 aspect-[2/3] shrink-0 rounded-xl border-white/20 shadow-2xl"
                        />
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                              {selectedItem.category}
                            </span>
                            <span className="rounded-md bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-xs font-medium text-white">
                              {selectedItem.author}
                            </span>
                          </div>
                          <DialogTitle className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                            {selectedItem.title}
                          </DialogTitle>
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <div className="relative h-56 w-full overflow-hidden bg-muted">
                    <img
                      src={modalImage}
                      alt={selectedItem.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="rounded-md bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
                          {selectedItem.category}
                        </span>
                        <span className="rounded-md bg-white/20 backdrop-blur-md px-2.5 py-0.5 text-xs font-medium text-white">
                          {selectedItem.author}
                        </span>
                      </div>
                      <DialogTitle className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {selectedItem.title}
                      </DialogTitle>
                    </div>
                  </div>
                );
              })()}

              <div className="p-6 space-y-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
                    Fundamentação e Justificativa
                  </h4>
                  <p className="text-sm leading-relaxed text-foreground">
                    {selectedItem.body}
                  </p>
                </div>

                {/* Guia Prático: Como Aplicar na Redação */}
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-wider">
                    <Award className="size-4" />
                    Como aplicar no texto (Estrutura Nota 1000)
                  </div>
                  <div className="space-y-2 text-xs text-foreground/90">
                    <div className="flex gap-2">
                      <span className="font-bold text-primary shrink-0">1. Apresentar:</span>
                      <span>Introduza a obra ou lei com precisão contextual, citando o autor ou órgão responsável.</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-bold text-primary shrink-0">2. Relacionar:</span>
                      <span>Faça o elo explícito com a frase temática: <em>"{currentTheme.topic}"</em>.</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="font-bold text-primary shrink-0">3. Interpretar:</span>
                      <span>Mostre que a realidade brasileira contrasta com o ideal da referência, sustentando sua tese crítica.</span>
                    </div>
                  </div>
                </div>

                {/* Botões de Ação */}
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    variant="outline"
                    onClick={() => handleCopy(`${selectedItem.title} (${selectedItem.author}): ${selectedItem.body}`)}
                    className="flex-1 rounded-xl flex items-center justify-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="size-4 text-emerald-500" />
                        <span className="text-emerald-500 font-semibold">Copiado!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" />
                        <span>Copiar Repertório</span>
                      </>
                    )}
                  </Button>
                  <Button
                    onClick={() => {
                      setSelectedItem(null);
                      goTo("laboratorio");
                    }}
                    className="flex-1 rounded-xl flex items-center justify-center gap-2 bg-primary text-primary-foreground font-semibold shadow-md"
                  >
                    <PenLine className="size-4" />
                    <span>Treinar no Laboratório</span>
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

const MAX_PHOTO_DIMENSION = 1600;

function drawScaledToJpegDataUrl(
  source: CanvasImageSource,
  srcWidth: number,
  srcHeight: number,
): string {
  const scale = Math.min(1, MAX_PHOTO_DIMENSION / Math.max(srcWidth, srcHeight, 1));
  const width = Math.max(1, Math.round(srcWidth * scale));
  const height = Math.max(1, Math.round(srcHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Não foi possível processar a imagem no navegador.");
  }
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(source, 0, 0, width, height);
  return canvas.toDataURL("image/jpeg", 0.86);
}

async function compressPhotoFileToDataUrl(file: File): Promise<string> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Arquivo de imagem inválido ou corrompido."));
      image.src = objectUrl;
    });
    return drawScaledToJpegDataUrl(
      img,
      img.naturalWidth || img.width,
      img.naturalHeight || img.height,
    );
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

function Laboratory(props: {
  tab: "digital" | "photo";
  setTab: (v: "digital" | "photo") => void;
  text: string;
  setText: (v: string) => void;
  onTextChange: (v: string) => void;
  onPasteBlocked: (len: number) => void;
  onSmallPaste: (len: number) => void;
  onResetTelemetry: () => void;
  pasteBlockedCount: number;
  stats: { words: number; chars: number; lines: number };
  timer: boolean;
  setTimer: (v: boolean) => void;
  timerSeconds: number;
  setTimerSeconds: (v: number) => void;
  preview: string | null;
  fileRef: React.RefObject<HTMLInputElement | null>;
  setPreview: (v: string | null) => void;
  photoTranscription: PhotoTranscriptionResult | null;
  setPhotoTranscription: (v: PhotoTranscriptionResult | null) => void;
  transcribingPhoto: boolean;
  analyzingPhoto: boolean;
  submittedFromPhoto: boolean;
  onApplyTranscribedText: (v: string) => void;
  onClearPhoto: () => void;
  onPhotoTranscribe: () => Promise<void>;
  onPhotoAnalyzeDirect: () => Promise<void>;
  correcting: boolean;
  error: string;
  handleCorrection: () => void;
  handlePhotoCorrection: () => void;
  result: Correction | null;
  setResult: (v: Correction | null) => void;
  selectedDay: number;
  setSelectedDay: (v: number) => void;
}) {
  const { preferences } = useUserPreferences();
  const { getEssayForTheme, essays } = useEssays();
  const { user } = useAuth();
  const { ruledPaper, editorFontSize, devMode, devBypassPaste } = useTheme();
  const devToolsActive = isDeveloperAccount(user) && devMode;
  const allowPasteInLab = devToolsActive && devBypassPaste;
  const elapsed = props.timerSeconds;
  const clockStarted = props.timer || elapsed > 0;
  const clockLevel: "ok" | "warn" | "over" = elapsed >= 5400 ? "over" : elapsed >= 3600 ? "warn" : "ok";
  const clockText = `${String(Math.floor(elapsed / 3600)).padStart(2, "0")}:${String(Math.floor((elapsed % 3600) / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  const sheetTone = "border-border bg-card";
  const headerTone = "border-border bg-secondary/40";
  const [showLines, setShowLines] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [cameraModalOpen, setCameraModalOpen] = useState(false);
  const [cameraFacingMode, setCameraFacingMode] = useState<"environment" | "user">("environment");
  const [cameraError, setCameraError] = useState("");
  const [processingPhotoFile, setProcessingPhotoFile] = useState(false);
  const [manualPhotoReview, setManualPhotoReview] = useState(false);

  const stopCameraStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    if (!cameraModalOpen) {
      stopCameraStream();
      return;
    }
    let cancelled = false;
    setCameraError("");

    async function startStream() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError("Câmera ao vivo não suportada neste navegador. Use a câmera do aparelho abaixo.");
        return;
      }
      try {
        stopCameraStream();
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: cameraFacingMode },
            width: { ideal: 1920 },
            height: { ideal: 1080 },
          },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
      } catch (err) {
        if (!cancelled) {
          setCameraError(
            err instanceof Error && err.name === "NotAllowedError"
              ? "Permissão da câmera negada. Libere o acesso no navegador ou abra a câmera nativa do aparelho."
              : "Não foi possível iniciar a câmera ao vivo neste dispositivo. Tente abrir a câmera nativa ou escolher uma imagem.",
          );
        }
      }
    }

    startStream();
    return () => {
      cancelled = true;
      stopCameraStream();
    };
  }, [cameraModalOpen, cameraFacingMode]);

  const handleOpenCamera = () => {
    if (typeof navigator !== "undefined" && typeof navigator.mediaDevices?.getUserMedia === "function") {
      setCameraModalOpen(true);
    } else {
      cameraInputRef.current?.click();
    }
  };

  const handleCaptureCameraFrame = () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) {
      toast.error("Aguarde a imagem da câmera carregar antes de capturar.");
      return;
    }
    try {
      const dataUrl = drawScaledToJpegDataUrl(video, video.videoWidth, video.videoHeight);
      props.setPreview(dataUrl);
      props.setPhotoTranscription(null);
      setManualPhotoReview(false);
      setCameraModalOpen(false);
      toast.success("Foto capturada!", {
        description: "Agora escolha mandar direto para analisar ou pedir para a IA transcrever em texto.",
      });
    } catch {
      toast.error("Não foi possível capturar a foto da câmera.");
    }
  };

  const handleSelectPhotoFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem válido (JPG, PNG ou WEBP).");
      return;
    }
    setProcessingPhotoFile(true);
    try {
      const dataUrl = await compressPhotoFileToDataUrl(file);
      props.setPreview(dataUrl);
      props.setPhotoTranscription(null);
      setManualPhotoReview(false);
      toast.success("Foto carregada!", {
        description: "Escolha mandar para analisar ou pedir para a IA transcrever em texto.",
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Erro ao processar a foto selecionada.");
    } finally {
      setProcessingPhotoFile(false);
    }
  };
  const paragraphReport = (() => {
    const paras = props.text.split(/\n+/).map((p) => p.trim()).filter(Boolean);
    const n = paras.length;
    return paras.map((p, i) => {
      let label = "Introdução";
      let max = 7;
      if (n >= 2 && i === n - 1) {
        label = "Conclusão";
        max = 8;
      } else if (i > 0) {
        label = `Desenvolvimento ${i}`;
        max = 11;
      }
      const lines = Math.max(1, Math.ceil(p.length / 78));
      return { label, lines, max, tooLong: lines > max };
    });
  })();
  const totalReportLines = paragraphReport.reduce((s, p) => s + p.lines, 0);
  const hasLongParagraph = paragraphReport.some((p) => p.tooLong);
  const currentTheme = dailyThemes[props.selectedDay] ?? dailyThemes[0]!;

  const handleSelectDay = (idx: number) => {
    props.setSelectedDay(idx);
    props.onResetTelemetry();
    const targetTheme = dailyThemes[idx];
    if (targetTheme) {
      const existing = getEssayForTheme(targetTheme.day);
      if (existing) {
        props.setText(existing.essay_text);
        return;
      }
    }
    props.setText('');
  };

  if (props.result) {
    return (
      <Feedback
        result={props.result}
        text={props.text}
        topic={currentTheme.topic}
        targetScore={preferences?.targetScore ? parseInt(preferences.targetScore, 10) : 900}
        fromPhoto={props.submittedFromPhoto}
        uncertainWords={props.photoTranscription?.uncertainWords}
        onBack={() => props.setResult(null)}
        onRewriteClean={() => {
          props.setResult(null);
          props.setText("");
          props.onResetTelemetry();
        }}
      />
    );
  }

  return <>
    <PageTitle eyebrow="Folha oficial de treino" title="Laboratório de redação" description={`Banca calibrada para o rigor exigido em ${preferences?.course || 'seu curso'}. Escolha um tema abaixo e comece a escrever.`} />

    {/* Daily Themes Strip */}
    <div className="mb-6 rounded-2xl border border-border bg-card p-4">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-bold text-foreground">Trilha de temas — 14 dias</p>
        <span className="tabular-nums rounded-full bg-accent px-3 py-0.5 text-xs font-semibold text-primary">{dailyThemes.filter(d => !!getEssayForTheme(d.day)).length}/{dailyThemes.length} concluídos</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {dailyThemes.map((theme, idx) => {
          const isCourseHot = !!preferences?.course && theme.courseHot.some(
            c => preferences.course.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(preferences.course.toLowerCase())
          );
          const isHot = theme.hot || isCourseHot;
          const completedEssay = getEssayForTheme(theme.day);
          const isDone = Boolean(completedEssay);
          const score = completedEssay?.score;
          const isSelected = props.selectedDay === idx;
          return (
            <button
              key={theme.day}
              type="button"
              onClick={() => handleSelectDay(idx)}
              className={`btn-tactile relative flex min-w-[74px] shrink-0 flex-col items-center justify-center gap-1.5 rounded-2xl border p-3 text-center transition-all duration-200 ${isSelected
                  ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                  : isDone
                    ? 'border-success/35 bg-success/5 text-foreground hover:bg-success/10'
                    : isHot
                      ? 'border-amber-500/30 bg-amber-500/[0.04] text-foreground hover:border-amber-500/50'
                      : 'border-border bg-background text-muted-foreground hover:border-primary/30 hover:bg-accent/60'
                }`}
            >
              {isHot && !isDone && (
                <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full border border-amber-500/25 bg-card text-amber-500 shadow-2xs">
                  <Flame className="size-3" />
                </span>
              )}

              <span className={`text-[11px] font-extrabold uppercase tracking-widest ${isSelected ? 'text-primary-foreground/80' : isDone ? 'text-success' : 'opacity-70'}`}>
                {theme.label}
              </span>
              <span className="text-2xl font-black leading-none">{String(theme.day).padStart(2, '0')}</span>

              {isDone ? (
                <div className={`mt-1 flex items-center justify-center rounded-full px-2 py-0.5 text-[10px] font-bold ${isSelected ? 'bg-primary-foreground text-primary' : 'bg-success/20 text-success'}`}>
                  <CheckCircle2 className="mr-1 size-3" /> {score}
                </div>
              ) : (
                <div className="mt-1 h-4 w-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Theme Card */}
      {(() => {
        const isCourseHot = !!preferences?.course && currentTheme.courseHot.some(
          c => preferences.course.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(preferences.course.toLowerCase())
        );
        const isHot = currentTheme.hot || isCourseHot;
        const currentCompleted = getEssayForTheme(currentTheme.day);
        return (
          <div className={`mt-3 rounded-xl p-4 ${isHot ? 'border border-orange-400/30 bg-orange-500/8' : 'bg-accent/60'}`}>
            <div className="flex items-start gap-3">
              <div className={`grid size-10 shrink-0 place-items-center rounded-lg text-primary-foreground ${isHot ? 'bg-orange-500' : 'bg-primary'}`}>
                {isHot ? <span className="text-xl leading-none">🔥</span> : <FileText className="size-5" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className={`text-xs font-bold uppercase tracking-wide ${isHot ? 'text-orange-600' : 'text-primary'}`}>
                    Tema do Dia {currentTheme.day}
                  </p>
                  {isHot && (
                    <span className="rounded-full bg-orange-500/15 px-2 py-0.5 text-[10px] font-bold text-orange-600">
                      {isCourseHot && currentTheme.hot
                        ? `Alta chance no ENEM e para ${preferences?.course}`
                        : isCourseHot
                          ? `Alta chance para ${preferences?.course}`
                          : 'Alta chance no ENEM'}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 font-semibold leading-snug">{currentTheme.topic}</p>
                <p className="mt-1 text-sm text-muted-foreground">{currentTheme.hint}</p>
              </div>
              <Button size="sm" variant="outline" className={`shrink-0 rounded-lg ${isHot ? 'border-orange-400/40 hover:bg-orange-500/10' : ''}`} onClick={() => { props.setText(''); props.onResetTelemetry(); }}>
                {currentCompleted ? "Reescrever" : "Começar"}
              </Button>
            </div>
            {isHot && currentTheme.hotReason && (
              <div className="mt-3 flex items-start gap-2 rounded-lg bg-orange-500/10 px-3 py-2">
                <span className="text-sm">📊</span>
                <p className="text-xs leading-5 text-orange-700">{currentTheme.hotReason}</p>
              </div>
            )}
            {currentCompleted && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-200">
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                  <span>
                    Redação concluída neste tema! Nota: <strong>{currentCompleted.score}/1000</strong>
                  </span>
                </div>
                {currentCompleted.competencies && currentCompleted.competencies.length > 0 && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 rounded-md border-emerald-600/30 bg-card text-xs text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/40"
                    onClick={() => {
                      props.setResult({
                        score: currentCompleted.score,
                        competencies: currentCompleted.competencies as any,
                        strengths: currentCompleted.strengths || [],
                        improvements: currentCompleted.improvements || [],
                        annotations: (currentCompleted.annotations || []) as any,
                        c5Elements: (currentCompleted as any).c5Elements || [],
                      });
                      if (currentCompleted.essay_text) {
                        props.setText(currentCompleted.essay_text);
                      }
                    }}
                  >
                    Ver correção anterior
                  </Button>
                )}
              </div>
            )}
          </div>
        );
      })()}
    </div>

    <div className="mb-5 inline-flex rounded-xl border border-border bg-secondary/70 p-1">
      <Button variant={props.tab === "digital" ? "default" : "ghost"} onClick={() => props.setTab("digital")} className="rounded-lg"><PenLine /> Redação digital</Button>
      <Button variant={props.tab === "photo" ? "default" : "ghost"} onClick={() => props.setTab("photo")} className="rounded-lg"><Camera /> Redação manuscrita</Button>
    </div>
    {props.tab === "digital" ? (
      <div key="tab-digital" className={`animate-tab-in overflow-hidden rounded-2xl border shadow-sm transition-colors duration-700 ${sheetTone}`}>
        <div className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 transition-colors duration-700 ${headerTone}`}>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 tabular-nums text-xs font-semibold text-muted-foreground">
            <span>{props.stats.words} palavras</span>
            <span>{props.stats.chars} caracteres</span>
            <span className={props.stats.lines >= 28 ? "text-primary font-bold" : ""}>{props.stats.lines}/30 linhas</span>
            <button
              type="button"
              onClick={() => setShowLines((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold cursor-pointer transition-colors ${showLines ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-accent"}`}
            >
              <Eye className="size-3.5" />
              Ver linhas
            </button>
            {allowPasteInLab ? (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300"
                title="Modo Desenvolvedor ativo: copiar e colar liberados nesta redação"
              >
                <Code2 className="size-3.5" />
                DEV · Colar liberado
              </span>
            ) : props.pasteBlockedCount > 0 ? (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400"
                title="Tentativas de colar texto pronto foram bloqueadas e registradas na análise de autoria"
              >
                <ShieldAlert className="size-3.5" />
                {props.pasteBlockedCount} {props.pasteBlockedCount === 1 ? "colagem bloqueada" : "colagens bloqueadas"}
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400"
                title="Detector de IA e proteção anti-cola ativos nesta redação"
              >
                <ShieldCheck className="size-3.5" />
                Modo autoral ativo
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {(props.timer || props.timerSeconds > 0) && (
              <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); props.setTimer(false); props.setTimerSeconds(0); }} className="rounded-lg text-xs px-2 text-destructive hover:text-destructive hover:bg-destructive/10">Zerar</Button>
            )}
            {(props.timer || props.timerSeconds > 0) && (
              <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); props.setTimer(!props.timer); }} className="rounded-lg text-xs px-2 text-primary hover:text-primary hover:bg-primary/10">
                {props.timer ? <><Pause className="size-3.5 mr-1" />Pausar</> : <><Play className="size-3.5 mr-1" />Retomar</>}
              </Button>
            )}
            <Button variant="outline" size="sm" onClick={() => props.setTimer(!props.timer)} className={`rounded-lg tabular-nums font-semibold transition-colors duration-500 ${clockLevel === "over" ? "border-red-500 bg-red-500/10 text-red-600 dark:text-red-400" : clockLevel === "warn" ? "border-amber-500 bg-amber-400/20 text-amber-700 dark:text-amber-400" : props.timer ? "border-primary text-primary" : ""}`}>
              <Clock3 /> {clockStarted ? clockText : "Iniciar cronômetro"}
            </Button>
          </div>
        </div>
        {devToolsActive && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-500/25 bg-amber-500/[0.06] px-5 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-300">
              <Code2 className="size-3.5" />
              Modo Desenvolvedor
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  const sample = [
                    `Na contemporaneidade, o debate acerca de "${currentTheme.topic}" evidencia desafios estruturais que demandam atenção urgente do Estado e da sociedade civil. Nesse sentido, torna-se fundamental analisar como a omissão institucional e a desinformação contribuem para a persistência desse cenário.`,
                    `Em primeira análise, cabe destacar que a ausência de políticas públicas contínuas agrava a vulnerabilidade dos grupos mais afetados. Conforme aponta o filósofo John Rawls em "Uma Teoria da Justiça", uma sociedade justa deve assegurar equidade de oportunidades a todos os cidadãos, princípio frequentemente negligenciado na prática brasileira.`,
                    `Ademais, a naturalização do problema no cotidiano social dificulta avanços concretos e reduz o engajamento coletivo. Quando o debate público carece de dados confiáveis e de educação crítica, soluções superficiais prevalecem sobre medidas estruturantes de longo prazo.`,
                    `Portanto, medidas urgentes são necessárias para reverter esse quadro. Cabe ao Ministério da Educação, em parceria com os estados e municípios, promover campanhas educativas e ampliar projetos de conscientização nas escolas e mídias públicas, por meio de investimentos direcionados e acompanhamento anual, a fim de garantir cidadania plena e transformação social efetiva.`,
                  ].join("\n\n");
                  props.setText(sample);
                  toast.success("Redação de teste preenchida!");
                }}
                className="rounded-lg border border-amber-500/30 bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-amber-500/10 cursor-pointer"
              >
                Preencher redação teste
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!props.text.trim()) {
                    toast.info("Nada para copiar ainda.");
                    return;
                  }
                  navigator.clipboard.writeText(props.text);
                  toast.success("Texto copiado!");
                }}
                className="rounded-lg border border-border bg-card px-2.5 py-1 text-[11px] font-semibold text-foreground hover:bg-secondary cursor-pointer"
              >
                Copiar texto
              </button>
              <button
                type="button"
                onClick={() => props.setTimerSeconds(props.timerSeconds + 900)}
                className="rounded-lg border border-border bg-card px-2 py-1 text-[11px] font-semibold tabular-nums text-foreground hover:bg-secondary cursor-pointer"
                title="Avançar cronômetro em 15 minutos"
              >
                +15m
              </button>
              <button
                type="button"
                onClick={() => props.setTimerSeconds(3600)}
                className="rounded-lg border border-amber-500/40 bg-amber-400/15 px-2 py-1 text-[11px] font-semibold tabular-nums text-amber-700 dark:text-amber-300 hover:bg-amber-400/25 cursor-pointer"
                title="Simular 1 hora no cronômetro"
              >
                1h
              </button>
              <button
                type="button"
                onClick={() => props.setTimerSeconds(5400)}
                className="rounded-lg border border-red-500/40 bg-red-500/10 px-2 py-1 text-[11px] font-semibold tabular-nums text-red-600 dark:text-red-400 hover:bg-red-500/20 cursor-pointer"
                title="Simular 1h30 no cronômetro"
              >
                1h30
              </button>
            </div>
          </div>
        )}
        {showLines && (
          <div className="animate-tab-in border-b border-border bg-secondary/25 px-5 py-4">
            {paragraphReport.length === 0 ? (
              <p className="text-xs text-muted-foreground">Escreva sua redação separando os parágrafos com Enter para ver as linhas de cada um.</p>
            ) : (
              <>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-foreground">Linhas por parágrafo</p>
                  <span className={`tabular-nums text-xs font-semibold ${totalReportLines > 30 ? "text-red-600 dark:text-red-400" : "text-muted-foreground"}`}>
                    Total: {totalReportLines}/30 linhas
                  </span>
                </div>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {paragraphReport.map((p, i) => (
                    <div key={i} className={`rounded-xl border p-3 ${p.tooLong ? "border-amber-500/50 bg-amber-400/10" : "border-border bg-card"}`}>
                      <p className="text-[11px] font-semibold text-muted-foreground">{p.label}</p>
                      <p className="mt-0.5 tabular-nums text-lg font-extrabold text-foreground">{p.lines} <span className="text-xs font-medium text-muted-foreground">linhas</span></p>
                      <p className={`mt-1 text-[11px] font-medium ${p.tooLong ? "text-amber-700 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                        {p.tooLong ? `Muito longo (ideal até ${p.max})` : `Tamanho bom (até ${p.max})`}
                      </p>
                    </div>
                  ))}
                </div>
                {hasLongParagraph && (
                  <p className="mt-3 text-xs text-amber-700 dark:text-amber-400">Resuma os parágrafos marcados para manter a redação equilibrada dentro das 30 linhas.</p>
                )}
              </>
            )}
          </div>
        )}
        <div className="relative">
          <textarea
            value={props.text}
            onChange={(e) => props.onTextChange(e.target.value)}
            onPaste={(e) => {
              if (allowPasteInLab) return;
              const pasted = e.clipboardData.getData("text") || "";
              const cleanLen = pasted.trim().length;
              if (cleanLen > 30) {
                e.preventDefault();
                props.onPasteBlocked(cleanLen);
              } else if (cleanLen > 0) {
                props.onSmallPaste(cleanLen);
              }
            }}
            onDrop={(e) => {
              if (allowPasteInLab) return;
              const dropped = e.dataTransfer.getData("text") || "";
              if (dropped.trim().length > 30) {
                e.preventDefault();
                props.onPasteBlocked(dropped.trim().length);
              }
            }}
            placeholder={`Tema: "${currentTheme.topic}"\n\nComece pela sua tese. O que você defende sobre este tema?`}
            className={`min-h-[480px] w-full resize-none bg-transparent p-6 outline-none md:p-10 ${
              editorFontSize === "sm"
                ? "text-sm leading-7"
                : editorFontSize === "lg"
                ? "text-lg leading-9"
                : "text-base leading-8"
            } ${ruledPaper ? "paper-ruled" : ""}`}
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-border bg-secondary/25 px-5 py-4">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4 shrink-0 text-primary" />
            <span>Detector de IA e verificação anti-cola ativos ao enviar.</span>
          </p>
          <div className="flex flex-col items-end gap-1.5">
            <Button size="lg" onClick={props.handleCorrection} disabled={props.correcting} className="h-11 rounded-xl px-6 font-semibold gap-2 shadow-xs shadow-primary/20">
              <FileCheck2 className="size-4" />
              {props.correcting ? "Verificando autoria e corrigindo..." : "Enviar para correção"}
            </Button>
            {props.error && <p className="text-sm text-destructive">{props.error}</p>}
          </div>
        </div>
      </div>
    ) : (
      <div key="tab-photo" className="animate-tab-in space-y-5">
        {/* Inputs ocultos: galeria e câmera nativa de celular */}
        <input
          ref={props.fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            void handleSelectPhotoFile(file);
          }}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            void handleSelectPhotoFile(file);
          }}
        />

        {!props.preview ? (
          <div className="rounded-2xl border-2 border-dashed border-border bg-card p-8 text-center md:p-14">
            <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-accent text-primary">
              <UploadCloud className="size-7" />
            </span>
            <h2 className="font-heading mt-5 text-xl font-bold">Tire uma foto ou envie sua folha manuscrita</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground">
              Enquadre a folha inteira em local bem iluminado, evitando sombras. Depois da foto, você poderá{" "}
              <strong className="text-foreground">mandar direto para analisar</strong> ou pedir para a{" "}
              <strong className="text-foreground">IA transcrever para texto</strong> e conferir se há erros na escrita.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button
                className="rounded-xl font-semibold gap-2"
                onClick={handleOpenCamera}
                disabled={processingPhotoFile}
              >
                <Camera className="size-4" />
                {processingPhotoFile ? "Carregando foto..." : "Tirar foto (Câmera)"}
              </Button>
              <Button
                variant="outline"
                className="rounded-xl font-semibold gap-2"
                onClick={() => props.fileRef.current?.click()}
                disabled={processingPhotoFile}
              >
                <ImagePlus className="size-4" />
                Escolher imagem
              </Button>
            </div>
          </div>
        ) : (
          <div
            className={`grid gap-6 ${
              props.photoTranscription || props.transcribingPhoto || manualPhotoReview
                ? "lg:grid-cols-[0.95fr_1.05fr] items-start"
                : "max-w-3xl mx-auto"
            }`}
          >
            {/* Card da Foto Capturada + Ações principais */}
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-primary">Foto da redação</p>
                  <p className="text-xs text-muted-foreground">Escolha abaixo como deseja prosseguir</p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleOpenCamera}
                    className="h-8 rounded-lg text-xs gap-1.5"
                    disabled={props.transcribingPhoto || props.analyzingPhoto}
                  >
                    <Camera className="size-3.5" /> Tirar outra
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => props.fileRef.current?.click()}
                    className="h-8 rounded-lg text-xs gap-1.5"
                    disabled={props.transcribingPhoto || props.analyzingPhoto}
                  >
                    <ImagePlus className="size-3.5" /> Trocar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      props.onClearPhoto();
                      setManualPhotoReview(false);
                    }}
                    className="h-8 rounded-lg text-xs text-destructive hover:text-destructive hover:bg-destructive/10 gap-1"
                    disabled={props.transcribingPhoto || props.analyzingPhoto}
                  >
                    <Trash2 className="size-3.5" /> Remover
                  </Button>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-secondary/20 p-2">
                <img
                  src={props.preview}
                  alt="Prévia da redação manuscrita"
                  className="mx-auto max-h-[480px] w-full rounded-lg object-contain"
                />
              </div>

              {/* Dois caminhos principais: Mandar para analisar OR IA transcrever para texto */}
              <div className="grid gap-3 sm:grid-cols-2 pt-1">
                <Button
                  type="button"
                  size="lg"
                  onClick={() => void props.onPhotoAnalyzeDirect()}
                  disabled={props.analyzingPhoto || props.transcribingPhoto || props.correcting}
                  className="h-auto min-h-12 rounded-xl px-4 py-3 font-semibold flex flex-col items-start gap-0.5 text-left shadow-xs shadow-primary/20"
                >
                  <span className="flex items-center gap-2 text-sm">
                    {props.analyzingPhoto ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : (
                      <FileCheck2 className="size-4" />
                    )}
                    {props.analyzingPhoto ? "Lendo e analisando..." : "Mandar para analisar"}
                  </span>
                  <span className="text-[11px] font-normal opacity-85">
                    IA lê a foto e gera a nota ENEM direto
                  </span>
                </Button>

                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    setManualPhotoReview(true);
                    void props.onPhotoTranscribe();
                  }}
                  disabled={props.transcribingPhoto || props.analyzingPhoto || props.correcting}
                  className="h-auto min-h-12 rounded-xl border-primary/35 bg-accent/40 hover:bg-accent px-4 py-3 font-semibold flex flex-col items-start gap-0.5 text-left"
                >
                  <span className="flex items-center gap-2 text-sm text-foreground">
                    {props.transcribingPhoto ? (
                      <Loader2 className="size-4 animate-spin text-primary" />
                    ) : (
                      <ScanText className="size-4 text-primary" />
                    )}
                    {props.transcribingPhoto ? "Transcrevendo letra..." : "IA transcrever para texto"}
                  </span>
                  <span className="text-[11px] font-normal text-muted-foreground">
                    Converte em texto para você revisar antes
                  </span>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/8 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="size-4 shrink-0" />
                  <span>
                    Lembre-se de <strong>verificar se há algum erro na escrita</strong> ou na leitura da letra após a transcrição.
                  </span>
                </div>
                {!props.photoTranscription && !manualPhotoReview && (
                  <button
                    type="button"
                    onClick={() => setManualPhotoReview(true)}
                    className="font-semibold text-primary underline-offset-2 hover:underline cursor-pointer shrink-0"
                  >
                    Digitar / revisar texto ao lado
                  </button>
                )}
              </div>
            </div>

            {/* Painel de Transcrição + Mensagem de Verificação de Escrita */}
            {(props.photoTranscription || props.transcribingPhoto || manualPhotoReview) && (
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Sparkles className="size-4" />
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-foreground">
                        Texto transcrito da foto
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        Edite qualquer trecho antes de enviar para a correção oficial
                      </p>
                    </div>
                  </div>
                  {props.photoTranscription?.mode === "gemini" && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                        props.photoTranscription.confidence === "alta"
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : props.photoTranscription.confidence === "media"
                          ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                          : "bg-destructive/15 text-destructive"
                      }`}
                    >
                      Leitura: confiança {props.photoTranscription.confidence}
                    </span>
                  )}
                </div>

                {/* Mensagem obrigatória de verificação de erros na escrita */}
                <div className="rounded-xl border border-amber-500/45 bg-amber-500/10 p-4 space-y-2">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="size-5 shrink-0 text-amber-600 dark:text-amber-400 mt-0.5" />
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="text-sm font-bold text-amber-900 dark:text-amber-200">
                        Verifique se há algum erro na escrita antes de finalizar!
                      </p>
                      <p className="text-amber-900/85 dark:text-amber-100/85">
                        {props.photoTranscription?.warningMessage ||
                          "Confira palavra por palavra abaixo (ortografia, acentuação, pontuação e separação dos parágrafos). Caso alguma palavra manuscrita tenha sido lida diferente pela IA ou haja algum erro de escrita, corrija manualmente antes de enviar para análise."}
                      </p>
                    </div>
                  </div>

                  {props.photoTranscription && props.photoTranscription.uncertainWords.length > 0 && (
                    <div className="pt-2 border-t border-amber-500/25">
                      <p className="text-[11px] font-bold text-amber-900 dark:text-amber-200 mb-1.5">
                        Trechos manuscritos para conferir com mais atenção:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {props.photoTranscription.uncertainWords.map((word, idx) => (
                          <span
                            key={idx}
                            className="rounded-md border border-amber-500/35 bg-card px-2 py-0.5 text-[11px] font-semibold text-foreground"
                          >
                            “{word}”
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {props.photoTranscription?.error && (
                  <div className="rounded-xl border border-destructive/30 bg-destructive/8 px-3.5 py-2.5 text-xs text-destructive flex items-start gap-2">
                    <AlertCircle className="size-4 shrink-0 mt-0.5" />
                    <span>{props.photoTranscription.error}</span>
                  </div>
                )}

                {props.transcribingPhoto ? (
                  <div className="min-h-[300px] rounded-xl border border-border bg-secondary/20 grid place-items-center p-6 text-center">
                    <div className="space-y-2">
                      <Loader2 className="mx-auto size-7 animate-spin text-primary" />
                      <p className="text-sm font-semibold text-foreground">
                        A IA está lendo sua redação manuscrita...
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Preservando parágrafos e a escrita original para sua revisão.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <textarea
                      value={props.text}
                      onChange={(e) => props.onApplyTranscribedText(e.target.value)}
                      placeholder="O texto transcrito pela IA aparecerá aqui. Você também pode digitar ou ajustar qualquer palavra olhando para a foto ao lado..."
                      className={`min-h-[340px] w-full resize-y rounded-xl border border-border bg-background p-4 outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/15 ${
                        editorFontSize === "sm"
                          ? "text-sm leading-7"
                          : editorFontSize === "lg"
                          ? "text-lg leading-9"
                          : "text-base leading-8"
                      } ${ruledPaper ? "paper-ruled" : ""}`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground tabular-nums">
                      <span>
                        {props.stats.words} palavras · ~{props.stats.lines}/30 linhas
                      </span>
                      <span>Separe os parágrafos com Enter</span>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-border">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => props.setTab("digital")}
                    className="rounded-xl font-semibold gap-1.5"
                    disabled={props.transcribingPhoto || props.correcting}
                  >
                    <PenLine className="size-4" />
                    Editar na folha digital
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    onClick={props.handlePhotoCorrection}
                    disabled={props.transcribingPhoto || props.correcting}
                    className="rounded-xl font-semibold gap-2 shadow-xs shadow-primary/20"
                  >
                    <FileCheck2 className="size-4" />
                    {props.correcting ? "Analisando redação..." : "Enviar texto verificado para analisar"}
                  </Button>
                </div>
                {props.error && <p className="text-xs text-destructive">{props.error}</p>}
              </div>
            )}
          </div>
        )}

        {/* Modal de Câmera ao Vivo para Tirar Foto */}
        <Dialog open={cameraModalOpen} onOpenChange={(open) => setCameraModalOpen(open)}>
          <DialogContent className="max-w-2xl rounded-2xl p-4 sm:p-6">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Camera className="size-5 text-primary" />
                Tirar foto da redação
              </DialogTitle>
              <DialogDescription>
                Enquadre a folha inteira em local iluminado e clique em Capturar foto.
              </DialogDescription>
            </DialogHeader>

            <div className="relative overflow-hidden rounded-xl border border-border bg-black aspect-[4/3] max-h-[60vh] flex items-center justify-center">
              {cameraError ? (
                <div className="p-6 text-center space-y-3 text-white/90">
                  <AlertCircle className="mx-auto size-8 text-amber-400" />
                  <p className="text-sm leading-relaxed">{cameraError}</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => {
                        setCameraModalOpen(false);
                        cameraInputRef.current?.click();
                      }}
                      className="rounded-lg gap-1.5"
                    >
                      <Camera className="size-4" /> Abrir câmera do aparelho
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setCameraModalOpen(false);
                        props.fileRef.current?.click();
                      }}
                      className="rounded-lg gap-1.5"
                    >
                      <ImagePlus className="size-4" /> Escolher imagem
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="h-full w-full object-cover"
                  />
                  {/* Guia visual de enquadramento da folha */}
                  <div className="pointer-events-none absolute inset-4 rounded-lg border-2 border-dashed border-white/60" />
                </>
              )}
            </div>

            {!cameraError && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setCameraFacingMode((m) => (m === "environment" ? "user" : "environment"))
                    }
                    className="rounded-xl gap-1.5"
                  >
                    <RefreshCw className="size-3.5" /> Alternar câmera
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setCameraModalOpen(false);
                      cameraInputRef.current?.click();
                    }}
                    className="rounded-xl text-xs"
                  >
                    Usar câmera do aparelho
                  </Button>
                </div>
                <Button
                  type="button"
                  size="lg"
                  onClick={handleCaptureCameraFrame}
                  className="rounded-xl font-semibold gap-2"
                >
                  <Camera className="size-4" /> Capturar foto
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    )}
  </>;
}

function HighlightedText({
  text,
  annotations,
  activeExcerpt,
  onSelectExcerpt,
}: {
  text: string;
  annotations: Correction['annotations'];
  activeExcerpt?: string | null;
  onSelectExcerpt?: (excerpt: string) => void;
}) {
  if (!annotations || annotations.length === 0) {
    return <div className="whitespace-pre-wrap leading-7">{text}</div>;
  }

  const lowerText = text.toLowerCase();
  const matches: Array<{
    start: number;
    end: number;
    type: 'acerto' | 'erro';
    excerpt: string;
    suggestion: string;
    competency?: string | undefined;
  }> = [];

  annotations.forEach((ann) => {
    const cleanNeedle = (ann.excerpt || "").replace(/^[…."“]+|[…."”]+$/g, "").trim();
    if (cleanNeedle.length < 3) return;
    const lowerNeedle = cleanNeedle.toLowerCase();
    const index = lowerText.indexOf(lowerNeedle);
    if (index !== -1) {
      matches.push({
        start: index,
        end: index + cleanNeedle.length,
        type: ann.type || 'erro',
        excerpt: ann.excerpt,
        suggestion: ann.suggestion,
        competency: ann.competency,
      });
    }
  });

  matches.sort((a, b) => a.start - b.start);
  const validMatches: typeof matches = [];
  let lastEnd = 0;
  for (const match of matches) {
    if (match.start >= lastEnd) {
      validMatches.push(match);
      lastEnd = match.end;
    }
  }

  const nodes = [];
  let currentIndex = 0;
  validMatches.forEach((match, i) => {
    if (match.start > currentIndex) {
      nodes.push(<span key={`text-${i}`}>{text.substring(currentIndex, match.start)}</span>);
    }
    const isActive = activeExcerpt === match.excerpt;
    const colorClass =
      match.type === 'acerto'
        ? isActive
          ? 'bg-emerald-500/30 text-foreground border-b-2 border-emerald-600 ring-2 ring-emerald-500/30'
          : 'bg-emerald-500/15 text-foreground border-b-2 border-emerald-500/70 hover:bg-emerald-500/25'
        : isActive
        ? 'bg-amber-500/30 text-foreground border-b-2 border-amber-600 ring-2 ring-amber-500/30'
        : 'bg-amber-500/18 text-foreground border-b-2 border-amber-500/80 hover:bg-amber-500/28';
    const tooltip = `${match.competency ? `[${match.competency}] ` : ""}${match.suggestion}`;
    nodes.push(
      <button
        key={`match-${i}`}
        type="button"
        onClick={() => onSelectExcerpt?.(match.excerpt)}
        className={`inline cursor-pointer rounded-sm px-1 py-0.5 text-left font-medium transition-colors ${colorClass}`}
        title={tooltip}
      >
        {text.substring(match.start, match.end)}
      </button>,
    );
    currentIndex = match.end;
  });

  if (currentIndex < text.length) {
    nodes.push(<span key="text-end">{text.substring(currentIndex)}</span>);
  }

  return <div className="whitespace-pre-wrap leading-7">{nodes}</div>;
}

function ForensicAuditDetails({ ai }: { ai: NonNullable<Correction["aiDetection"]> }) {
  const axes = [
    { label: "Previsibilidade Lexical (LLM)", val: ai.axisScores.lexicalPredictability },
    { label: "Repertório / Modelos Prontos", val: ai.axisScores.repertoireAuthenticity },
    { label: "Superficialidade Polida", val: ai.axisScores.argumentativeDepth },
    { label: "Proposta Genérica (C5)", val: ai.axisScores.interventionSpecificity },
    { label: "Rastreio de Humanizador", val: ai.axisScores.humanizerTrace },
  ];

  return (
    <div className="space-y-4">
      {/* Veredito Geral em números */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-3">
          <span className="text-[11px] font-medium text-muted-foreground">Probabilidade de IA</span>
          <p className="font-heading text-xl font-extrabold tabular-nums text-foreground mt-0.5">
            {ai.aiProbability}%
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3">
          <span className="text-[11px] font-medium text-muted-foreground">Modelo Pronto / Plágio</span>
          <p className="font-heading text-xl font-extrabold tabular-nums text-foreground mt-0.5">
            {ai.templateProbability}%
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-3">
          <span className="text-[11px] font-medium text-muted-foreground">Classificação Forense</span>
          <p className="text-xs font-bold text-primary mt-1.5">{ai.classification}</p>
        </div>
      </div>

      {/* Pontuação por Eixo (0 a 10) */}
      <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
        <p className="text-xs font-bold text-foreground">Critérios de Auditoria (0 a 10 por eixo)</p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {axes.map((ax) => (
            <div key={ax.label} className="space-y-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground font-medium">{ax.label}</span>
                <span className="font-bold tabular-nums text-foreground">{ax.val}/10</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    ax.val >= 7 ? "bg-destructive" : ax.val >= 4 ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${Math.min(100, ax.val * 10)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Análise Técnica */}
      <div className="rounded-xl border border-border bg-card p-4 space-y-2 text-xs">
        <p className="font-bold text-foreground">Análise Técnica por Eixo</p>
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Ritmo e Variabilidade (Burstiness):</strong> {ai.technicalAnalysis.burstiness}
        </p>
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Padrões Lexicais de LLM:</strong> {ai.technicalAnalysis.lexicalPatterns}
        </p>
        <p className="text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Autenticidade do Repertório:</strong> {ai.technicalAnalysis.repertoireAuthenticity}
        </p>
      </div>

      {/* Evidências Encontradas */}
      {ai.evidences.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
          <p className="text-xs font-bold text-foreground">Evidências Encontradas (Trechos Exatos)</p>
          <div className="space-y-2">
            {ai.evidences.map((ev, i) => (
              <div key={i} className="rounded-lg border border-border/75 bg-secondary/30 p-3 text-xs space-y-1">
                <p className="italic text-foreground font-medium">“{ev.excerpt}”</p>
                <p className="text-muted-foreground leading-relaxed">{ev.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Perguntas de Verificação (Prova Oral) */}
      {ai.verificationQuestions.length > 0 && (
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
          <p className="text-xs font-bold text-foreground">Perguntas de Verificação (Prova Oral / Auditoria)</p>
          <ul className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
            {ai.verificationQuestions.map((q, i) => (
              <li key={i}>
                <strong className="text-foreground">{i + 1}.</strong> {q}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function Feedback({
  result,
  text,
  topic,
  targetScore = 900,
  fromPhoto = false,
  uncertainWords,
  onBack,
  onRewriteClean,
}: {
  result: Correction;
  text: string;
  topic?: string;
  targetScore?: number;
  fromPhoto?: boolean;
  uncertainWords?: string[] | undefined;
  onBack: () => void;
  onRewriteClean?: () => void;
}) {
  const score = Math.max(0, Math.min(1000, Math.round(result.score)));
  const ai = result.aiDetection;
  const [showAiDetails, setShowAiDetails] = useState(ai?.verdict !== "humano");
  const [expandedComps, setExpandedComps] = useState<Record<number, boolean>>(() => {
    const init: Record<number, boolean> = {};
    (result.competencies || []).forEach((c, idx) => {
      if (c.score < 200) init[idx] = true;
    });
    if (Object.keys(init).length === 0) init[0] = true;
    return init;
  });
  const [annotationFilter, setAnnotationFilter] = useState<"todos" | "erro" | "acerto">("todos");
  const [activeExcerpt, setActiveExcerpt] = useState<string | null>(null);
  const { reducedMotion } = useTheme();
  const feedbackAnim = useMountAnimationProgress(`feedback-${score}`, reducedMotion, 1100, 80);
  const animatedFeedbackScore = Math.round(score * feedbackAnim);

  const toggleComp = (idx: number) =>
    setExpandedComps((prev) => ({ ...prev, [idx]: !prev[idx] }));

  // ── TELA DE BLOQUEIO ANTI-BURLA (QUANDO DETECTADA ALTA PROBABILIDADE DE IA / COLA) ──
  if (ai?.blocked) {
    return (
      <>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <PageTitle
            eyebrow="Detector de IA · Integridade"
            title="Redação não validada"
            description="Para proteger seu aprendizado real para o ENEM, textos com forte indício de geração por IA ou cópia não recebem nota oficial."
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={onBack} className="rounded-xl">
              Editar texto atual
            </Button>
            {onRewriteClean && (
              <Button onClick={onRewriteClean} className="rounded-xl gap-2">
                <RotateCcw className="size-4" /> Começar do zero
              </Button>
            )}
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          {/* Painel Principal de Bloqueio */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-destructive/15">
                <div className="flex items-start gap-3.5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-destructive text-destructive-foreground shadow-sm">
                    <ShieldBan className="size-6" />
                  </span>
                  <div>
                    <span className="inline-flex items-center rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-bold text-destructive">
                      Nota 0 · Bloqueio anti-IA (&gt; 50%)
                    </span>
                    <h2 className="font-heading mt-1.5 text-xl font-extrabold text-foreground">
                      Redação zerada por indício de IA ou cópia
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="rounded-2xl bg-destructive text-destructive-foreground px-4 py-3 text-center min-w-[90px]">
                    <span className="block font-heading text-3xl font-extrabold tabular-nums leading-none">
                      0
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold opacity-90">
                      nota final
                    </span>
                  </div>
                  <div className="rounded-2xl bg-card border border-destructive/20 px-4 py-3 text-center min-w-[100px]">
                    <span className="block font-heading text-3xl font-extrabold text-destructive tabular-nums leading-none">
                      {ai.aiProbability}%
                    </span>
                    <span className="mt-1 block text-[11px] font-semibold text-muted-foreground">
                      índice de IA
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                {ai.summary}
              </p>

              {/* Barra visual de risco */}
              <div className="mt-5 space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-muted-foreground">Autenticidade autoral estimada</span>
                  <span className="text-destructive tabular-nums">{100 - ai.aiProbability}% humano · {ai.aiProbability}% IA</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-destructive transition-all duration-500"
                    style={{ width: `${ai.aiProbability}%` }}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
                <span className="text-xs font-semibold text-muted-foreground">
                  Classificação: <strong className="text-foreground">{ai.classification}</strong>
                </span>
                <span className="text-xs font-semibold text-muted-foreground tabular-nums">
                  Modelo Pronto / Plágio: <strong className="text-foreground">{ai.templateProbability}%</strong>
                </span>
              </div>

              {/* Aviso claro de não contabilização */}
              <div className="mt-4 rounded-xl border border-border bg-card px-4 py-3 text-xs text-muted-foreground flex items-center gap-2.5">
                <AlertCircle className="size-4 shrink-0 text-destructive" />
                <span>
                  Esta tentativa <strong className="text-foreground">não foi salva no seu histórico</strong> e não alterou sua média nem sua sequência de estudos.
                </span>
              </div>
            </div>

            <ForensicAuditDetails ai={ai} />

            {/* Sinais detectados */}
            {ai.signals.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-base font-bold text-foreground mb-4">
                  O que o detector identificou
                </h3>
                <div className="space-y-3">
                  {ai.signals.map((sig, idx) => (
                    <div key={idx} className="flex items-start gap-3 rounded-xl border border-border/80 bg-secondary/35 p-3.5">
                      <span
                        className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          sig.severity === "alto"
                            ? "bg-destructive/15 text-destructive"
                            : sig.severity === "medio"
                            ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {sig.severity}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">{sig.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{sig.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Trechos suspeitos */}
            {ai.flaggedExcerpts.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-heading text-base font-bold text-foreground mb-3">
                  Trechos com padrão artificial
                </h3>
                <div className="space-y-2.5">
                  {ai.flaggedExcerpts.map((snippet, idx) => (
                    <p
                      key={idx}
                      className="rounded-xl border-l-4 border-destructive bg-destructive/5 px-4 py-2.5 text-xs sm:text-sm italic text-foreground/90"
                    >
                      “{snippet}”
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Coluna direita: Texto submetido + orientações */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-heading text-base font-bold mb-3">Texto enviado</h3>
              <div className="max-h-[420px] overflow-y-auto rounded-xl border border-border/70 bg-secondary/30 p-4 text-sm leading-7 whitespace-pre-wrap text-foreground/85">
                {text}
              </div>
            </div>

            <div className="rounded-2xl border border-primary/20 bg-accent/40 p-5 space-y-2.5">
              <h3 className="font-heading text-sm font-bold text-primary">Como passar na verificação autoral</h3>
              <ul className="space-y-1.5 text-xs leading-relaxed text-foreground/85">
                <li>• Digite o texto diretamente na folha do Laboratório sem colar blocos prontos.</li>
                <li>• Desenvolva seus argumentos com sua própria linguagem e repertório pessoal.</li>
                <li>• Evite copiar textos gerados por ChatGPT, Gemini ou outros assistentes.</li>
              </ul>
              <div className="pt-2">
                <Button onClick={onRewriteClean || onBack} className="w-full rounded-xl font-semibold gap-2">
                  <PenLine className="size-4" /> Reescrever com minhas palavras
                </Button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  const adherenceConfig = (() => {
    const st = result.topicAdherence?.status;
    if (st === "fuga") {
      return {
        label: "Fuga ao tema",
        cls: "bg-destructive/15 text-destructive border-destructive/30",
      };
    }
    if (st === "tangenciamento") {
      return {
        label: "Tangenciamento",
        cls: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35",
      };
    }
    if (st === "parcial") {
      return {
        label: "Abordagem parcial",
        cls: "bg-blue-500/12 text-blue-700 dark:text-blue-300 border-blue-500/30",
      };
    }
    return {
      label: "Aderência completa ao tema",
      cls: "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 border-emerald-500/30",
    };
  })();

  const scoreTone =
    score >= 880
      ? "text-emerald-600 dark:text-emerald-400"
      : score >= 680
      ? "text-primary"
      : score >= 440
      ? "text-amber-600 dark:text-amber-400"
      : "text-destructive";

  const filteredAnnotations = (result.annotations || []).filter((a) =>
    annotationFilter === "todos" ? true : a.type === annotationFilter,
  );
  const errorAnnCount = (result.annotations || []).filter((a) => a.type === "erro").length;
  const hitAnnCount = (result.annotations || []).filter((a) => a.type === "acerto").length;
  const c5FoundCount = (result.c5Elements || []).filter((e) => e.found).length;
  const diffToTarget = score - targetScore;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <PageTitle
          eyebrow="Parecer oficial · Matriz ENEM (INEP)"
          title="Relatório detalhado da redação"
          description={topic ? `Tema avaliado: ${topic}` : "Veja sua nota por competência, diagnóstico por parágrafo e intervenções diretas no texto."}
        />
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onBack} className="rounded-xl">
            <PenLine className="mr-1.5 size-4" /> Editar e reenviar
          </Button>
        </div>
      </div>

      {/* ── ALERTA DE VERIFICAÇÃO PARA REDAÇÃO ENVIADA POR FOTO ── */}
      {fromPhoto && (
        <div className="mb-6 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-amber-500/20 text-amber-700 dark:text-amber-300">
              <AlertTriangle className="size-5" />
            </span>
            <div className="space-y-1">
              <p className="text-sm font-bold text-amber-950 dark:text-amber-100">
                Redação transcrita da foto — verifique se há algum erro na escrita
              </p>
              <p className="text-xs leading-relaxed text-amber-900/85 dark:text-amber-200/85">
                Confira o texto na seção <strong>“Sua redação grifada”</strong> abaixo para verificar se alguma palavra manuscrita foi lida de forma diferente ou possui erro de escrita. Se precisar ajustar, clique em <strong>Editar e reenviar</strong>.
              </p>
              {uncertainWords && uncertainWords.length > 0 && (
                <p className="text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                  Trechos com leitura incerta na foto: {uncertainWords.map((w) => `“${w}”`).join(", ")}
                </p>
              )}
            </div>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={onBack} className="rounded-xl shrink-0 border-amber-500/40 bg-card hover:bg-amber-500/15 text-xs font-semibold">
            <PenLine className="mr-1.5 size-3.5" /> Revisar texto
          </Button>
        </div>
      )}

      {/* ── ALERTA DE NOTA ZERO OFICIAL (QUANDO APLICÁVEL) ── */}
      {result.zeroReason && (
        <div className="mb-6 rounded-2xl border border-destructive/35 bg-destructive/8 p-5 flex items-start gap-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-destructive text-destructive-foreground">
            <AlertCircle className="size-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-destructive">Critério eliminatório da banca ENEM (Nota 0)</p>
            <p className="mt-1 text-sm leading-relaxed text-foreground/90">{result.zeroReason}</p>
          </div>
        </div>
      )}

      {/* ── FAIXA DE VERIFICAÇÃO AUTORAL / DETECTOR DE IA ── */}
      {ai && (
        <div
          className={`mb-6 rounded-2xl border p-4 sm:p-5 transition-all ${
            ai.verdict === "suspeito"
              ? "border-amber-500/35 bg-amber-500/8"
              : "border-emerald-500/25 bg-emerald-500/6"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                  ai.verdict === "suspeito"
                    ? "bg-amber-500/15 text-amber-700 dark:text-amber-400"
                    : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                }`}
              >
                {ai.verdict === "suspeito" ? <ShieldAlert className="size-5" /> : <ShieldCheck className="size-5" />}
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-sm font-bold text-foreground">
                    {ai.verdict === "suspeito"
                      ? "Atenção: padrões moderados de escrita automatizada"
                      : "Texto autoral verificado"}
                  </strong>
                  <span
                    className={`tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      ai.verdict === "suspeito"
                        ? "bg-amber-500/20 text-amber-800 dark:text-amber-300"
                        : "bg-emerald-500/20 text-emerald-800 dark:text-emerald-300"
                    }`}
                  >
                    {ai.classification} · {ai.aiProbability}% IA · {ai.templateProbability}% Modelo
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">{ai.summary}</p>
              </div>
            </div>

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowAiDetails((v) => !v)}
              className="rounded-lg text-xs font-semibold shrink-0"
            >
              {showAiDetails ? "Ocultar auditoria" : "Ver auditoria forense"}
              <ChevronDown className={`ml-1 size-3.5 transition-transform ${showAiDetails ? "rotate-180" : ""}`} />
            </Button>
          </div>

          {showAiDetails && (
            <div className="mt-4 pt-4 border-t border-border/60 space-y-4">
              {ai.telemetrySummary && (
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg bg-card border border-border px-2.5 py-1 text-muted-foreground tabular-nums">
                    Ritmo: <strong className="text-foreground">{ai.telemetrySummary.wordsPerMinute || "—"} pal/min</strong>
                  </span>
                  <span className="rounded-lg bg-card border border-border px-2.5 py-1 text-muted-foreground tabular-nums">
                    Colagens bloqueadas: <strong className="text-foreground">{ai.telemetrySummary.pasteAttempts}</strong>
                  </span>
                  <span className="rounded-lg bg-card border border-border px-2.5 py-1 text-muted-foreground tabular-nums">
                    Inserção em bloco: <strong className="text-foreground">{ai.telemetrySummary.largeInsertPercent}%</strong>
                  </span>
                </div>
              )}

              <ForensicAuditDetails ai={ai} />

              {ai.signals.length > 0 && (
                <ul className="space-y-1.5 text-xs text-foreground/85">
                  {ai.signals.map((s, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1 size-1.5 rounded-full bg-amber-600 shrink-0" />
                      <span>
                        <strong>{s.label}:</strong> {s.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}

      {/* ── RESUMO EXECUTIVO: NOTA + PARECER GERAL + ADERÊNCIA AO TEMA ── */}
      <div className="mb-6 grid gap-5 lg:grid-cols-[260px_1fr]">
        <div className="rounded-2xl border border-border bg-card p-6 text-center flex flex-col items-center justify-center">
          <div className="relative mx-auto grid size-36 place-items-center">
            <svg className="size-full -rotate-90" viewBox="0 0 140 140">
              <circle cx="70" cy="70" r="58" fill="none" stroke="currentColor" strokeWidth="11" className="text-secondary" />
              <circle
                cx="70"
                cy="70"
                r="58"
                fill="none"
                stroke="currentColor"
                strokeWidth="11"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 58}
                strokeDashoffset={2 * Math.PI * 58 * (1 - (score * feedbackAnim) / 1000)}
                className={scoreTone}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <strong className={`font-heading text-4xl font-extrabold tabular-nums ${scoreTone}`}>
                {animatedFeedbackScore}
              </strong>
              <span className="tabular-nums text-xs text-muted-foreground">de 1000</span>
            </div>
          </div>
          <h2 className="font-heading mt-4 text-base font-bold text-foreground">
            {score >= 920
              ? "Nível Nota Mil"
              : score >= 800
              ? "Excelente desempenho"
              : score >= 640
              ? "Bom caminho"
              : score > 0
              ? "Em evolução"
              : "Redação anulada"}
          </h2>
          <p className="mt-1 text-xs text-muted-foreground tabular-nums">
            {diffToTarget >= 0
              ? `Meta (${targetScore}) atingida (+${diffToTarget} pts)`
              : `Faltam ${Math.abs(diffToTarget)} pts para sua meta (${targetScore})`}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wide text-primary">
                Parecer geral da banca
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {result.topicAdherence && (
                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${adherenceConfig.cls}`}>
                    {adherenceConfig.label}
                  </span>
                )}
                {result.evaluationMode && (
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                    {result.evaluationMode === "gemini" ? "Banca IA + Matriz INEP" : "Matriz Oficial INEP"}
                  </span>
                )}
              </div>
            </div>

            <p className="text-sm leading-relaxed text-foreground">
              {result.overallSummary ||
                "Confira abaixo o detalhamento por competência, os elementos da proposta de intervenção e os trechos destacados diretamente no seu texto."}
            </p>

            {result.topicAdherence && (
              <p className="rounded-xl bg-secondary/45 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Recorte temático:</strong> {result.topicAdherence.comment}
              </p>
            )}
          </div>

          {result.textMetrics && (
            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/70 text-xs">
              <span className="rounded-lg bg-secondary/60 px-2.5 py-1 text-muted-foreground tabular-nums">
                <strong className="text-foreground">{result.textMetrics.wordCount}</strong> palavras
              </span>
              <span className="rounded-lg bg-secondary/60 px-2.5 py-1 text-muted-foreground tabular-nums">
                <strong className="text-foreground">~{result.textMetrics.estimatedLines}</strong> linhas
              </span>
              <span className="rounded-lg bg-secondary/60 px-2.5 py-1 text-muted-foreground tabular-nums">
                <strong className="text-foreground">{result.textMetrics.paragraphCount}</strong> parágrafos
              </span>
              <span className="rounded-lg bg-secondary/60 px-2.5 py-1 text-muted-foreground tabular-nums">
                Média <strong className="text-foreground">{result.textMetrics.avgWordsPerSentence}</strong> pal/frase
              </span>
              {result.textMetrics.repeatedWords.length > 0 && (
                <span className="rounded-lg bg-amber-500/12 border border-amber-500/25 px-2.5 py-1 text-amber-800 dark:text-amber-300">
                  Eco lexical:{" "}
                  <strong>
                    {result.textMetrics.repeatedWords
                      .slice(0, 3)
                      .map((w) => `"${w.word}" (${w.count}x)`)
                      .join(", ")}
                  </strong>
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── CORPO PRINCIPAL EM 2 COLUNAS: TEXTO GRIFADO + ANÁLISE TÉCNICA ── */}
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        {/* Lado Esquerdo: Texto Grifado Interativo + Raio-X por Parágrafo */}
        <div className="order-2 xl:order-1 space-y-6 xl:sticky xl:top-20 xl:self-start">
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading text-base font-bold text-foreground">Sua redação grifada</h2>
              <div className="flex items-center gap-3 text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                  <span className="size-2.5 rounded-full bg-emerald-500" /> Acertos ({hitAnnCount})
                </span>
                <span className="flex items-center gap-1.5 text-amber-700 dark:text-amber-400">
                  <span className="size-2.5 rounded-full bg-amber-500" /> Ajustes ({errorAnnCount})
                </span>
              </div>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              Clique em qualquer trecho grifado para destacar o comentário correspondente.
            </p>
            <div className="rounded-xl border border-border/70 bg-secondary/25 p-4 sm:p-5 text-sm sm:text-[15px] text-foreground/95 max-h-[54vh] overflow-y-auto">
              <HighlightedText
                text={text}
                annotations={result.annotations}
                activeExcerpt={activeExcerpt}
                onSelectExcerpt={(ex) => setActiveExcerpt((prev) => (prev === ex ? null : ex))}
              />
            </div>
          </div>

          {/* Raio-X por Parágrafo */}
          {result.paragraphFeedback && result.paragraphFeedback.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h2 className="font-heading text-base font-bold text-foreground mb-4">
                Raio-X por parágrafo
              </h2>
              <div className="space-y-3">
                {result.paragraphFeedback.map((pf) => {
                  const pill =
                    pf.status === "forte"
                      ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                      : pf.status === "atencao"
                      ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                      : "bg-destructive/12 text-destructive";
                  const label =
                    pf.status === "forte" ? "Bem estruturado" : pf.status === "atencao" ? "Pode melhorar" : "Incompleto";
                  return (
                    <div
                      key={pf.index}
                      className="rounded-xl border border-border/80 bg-secondary/25 p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-bold text-foreground">{pf.role}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] text-muted-foreground tabular-nums">
                            {pf.wordCount} palavras
                          </span>
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${pill}`}>
                            {label}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-muted-foreground">{pf.comment}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Lado Direito: Competências Detalhadas, Checklist C5, Forças/Melhorias e Intervenções */}
        <div className="order-1 xl:order-2 space-y-6">
          {/* ── 5 COMPETÊNCIAS COM PARECER TÉCNICO + NÍVEL INEP + PRÓXIMO PASSO ── */}
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="font-heading text-base font-bold text-foreground">
                  Avaliação por Competência (C1 a C5)
                </h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Toque em qualquer competência para ler o parecer técnico e o critério oficial do INEP.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {result.competencies.slice(0, 5).map((item, i) => {
                const isOpen = !!expandedComps[i];
                const compScore = Math.round(item.score);
                const level = typeof item.level === "number" ? item.level : Math.round(compScore / 40);
                const badgeCls =
                  compScore >= 200
                    ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                    : compScore >= 160
                    ? "bg-primary/12 text-primary"
                    : compScore >= 120
                    ? "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                    : "bg-destructive/12 text-destructive";

                return (
                  <div
                    key={`${item.name}-${i}`}
                    className="overflow-hidden rounded-xl border border-border/80 bg-secondary/20 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleComp(i)}
                      className="w-full p-4 text-left hover:bg-secondary/45 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <div className="min-w-0 flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground truncate">{item.name}</span>
                          <span className="hidden sm:inline-flex rounded-md bg-card border border-border px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                            Nível {level}/5
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`tabular-nums rounded-full px-2.5 py-0.5 text-xs font-extrabold ${badgeCls}`}>
                            {compScore}/200
                          </span>
                          <ChevronDown
                            className={`size-4 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        </div>
                      </div>
                      <Progress value={Math.max(0, Math.min(100, compScore / 2))} className="h-2" />
                    </button>

                    {isOpen && (
                      <div className="border-t border-border/70 bg-card px-4 py-3.5 space-y-2.5 text-xs sm:text-[13px]">
                        {item.feedback && (
                          <p className="leading-relaxed text-foreground">
                            <strong className="text-foreground">Parecer:</strong> {item.feedback}
                          </p>
                        )}
                        {item.nextStep && (
                          <div className="rounded-lg bg-accent/60 border border-primary/15 px-3 py-2 text-xs text-foreground flex items-start gap-2">
                            <Target className="size-3.5 shrink-0 text-primary mt-0.5" />
                            <span>
                              <strong className="text-primary">Como evoluir:</strong> {item.nextStep}
                            </span>
                          </div>
                        )}
                        {item.descriptor && (
                          <p className="text-[11px] leading-relaxed text-muted-foreground border-t border-border/50 pt-2">
                            <strong>Matriz INEP (Nível {level}):</strong> {item.descriptor}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── CHECKLIST VISUAL DA C5 (5 ELEMENTOS DA PROPOSTA DE INTERVENÇÃO) ── */}
          {result.c5Elements && result.c5Elements.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-heading text-base font-bold text-foreground">
                    Checklist da Proposta de Intervenção (C5)
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Cada elemento válido vale exatamente 40 pontos na banca do ENEM.
                  </p>
                </div>
                <span
                  className={`tabular-nums rounded-full px-3 py-1 text-xs font-extrabold ${
                    c5FoundCount === 5
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                      : c5FoundCount >= 3
                      ? "bg-primary/12 text-primary"
                      : "bg-amber-500/15 text-amber-800 dark:text-amber-300"
                  }`}
                >
                  {c5FoundCount}/5 elementos · {c5FoundCount * 40} pts
                </span>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                {result.c5Elements.map((el, idx) => (
                  <div
                    key={`${el.name}-${idx}`}
                    className={`rounded-xl border p-3.5 ${
                      el.found
                        ? "border-emerald-500/25 bg-emerald-500/5"
                        : "border-amber-500/30 bg-amber-500/5"
                    } ${idx === 4 ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-xs font-bold text-foreground">
                        {el.found ? (
                          <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                        ) : (
                          <AlertCircle className="size-4 shrink-0 text-amber-600" />
                        )}
                        {el.name}
                      </span>
                      <span
                        className={`text-[10px] font-bold uppercase ${
                          el.found ? "text-emerald-700 dark:text-emerald-400" : "text-amber-700 dark:text-amber-400"
                        }`}
                      >
                        {el.found ? "+40 pts" : "Faltando"}
                      </span>
                    </div>
                    {el.found && el.evidence ? (
                      <p className="mt-1.5 text-xs italic text-foreground/85">
                        Encontrado: “{el.evidence}”
                      </p>
                    ) : (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                        {el.detail}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── PONTOS FORTES E PRIORIDADES DE MELHORIA ── */}
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-heading text-sm font-bold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="size-4" /> Pontos fortes
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {result.strengths.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm leading-relaxed text-foreground/90">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="flex items-center gap-2 font-heading text-sm font-bold text-amber-700 dark:text-amber-400">
                <AlertCircle className="size-4" /> Prioridades para subir a nota
              </h2>
              <ul className="mt-3.5 space-y-2.5">
                {result.improvements.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-xs sm:text-sm leading-relaxed text-foreground/90">
                    <AlertCircle className="mt-0.5 size-3.5 shrink-0 text-amber-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ── INTERVENÇÕES NO TEXTO COM FILTRO E SUGESTÃO DE REESCRITA ── */}
          {result.annotations.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-base font-bold text-foreground">
                  Comentários e sugestões no texto
                </h2>
                <div className="inline-flex rounded-lg bg-secondary/70 p-0.5 text-xs font-semibold">
                  {(
                    [
                      { id: "todos", label: `Todos (${result.annotations.length})` },
                      { id: "erro", label: `Ajustes (${errorAnnCount})` },
                      { id: "acerto", label: `Acertos (${hitAnnCount})` },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAnnotationFilter(tab.id)}
                      className={`rounded-md px-2.5 py-1 transition-colors ${
                        annotationFilter === tab.id
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                {filteredAnnotations.map((item, idx) => {
                  const isSelected = activeExcerpt === item.excerpt;
                  return (
                    <button
                      key={`${item.excerpt}-${idx}`}
                      type="button"
                      onClick={() =>
                        setActiveExcerpt((prev) => (prev === item.excerpt ? null : item.excerpt))
                      }
                      className={`w-full text-left rounded-xl border-l-4 p-4 transition-all ${
                        item.type === "acerto"
                          ? "border-emerald-500 bg-emerald-500/8 hover:bg-emerald-500/12"
                          : "border-amber-500 bg-amber-500/8 hover:bg-amber-500/12"
                      } ${isSelected ? "ring-2 ring-primary/40" : ""}`}
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        {item.competency && (
                          <span className="rounded-md bg-card border border-border px-1.5 py-0.5 text-[10px] font-extrabold text-primary">
                            {item.competency}
                          </span>
                        )}
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            item.type === "acerto"
                              ? "text-emerald-700 dark:text-emerald-400"
                              : "text-amber-800 dark:text-amber-300"
                          }`}
                        >
                          {item.type === "acerto" ? "Ponto forte" : "Ajuste sugerido"}
                        </span>
                      </div>
                      <p className="font-medium text-xs sm:text-sm italic text-foreground">
                        “{item.excerpt}”
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-foreground/85">
                        {item.suggestion}
                      </p>
                      {item.rewrite && (
                        <div className="mt-2.5 rounded-lg bg-card border border-border/80 px-3 py-2 text-xs text-foreground">
                          <span className="font-bold text-primary">Sugestão de ajuste: </span>
                          {item.rewrite}
                        </div>
                      )}
                    </button>
                  );
                })}
                {filteredAnnotations.length === 0 && (
                  <p className="py-4 text-center text-xs text-muted-foreground">
                    Nenhum comentário nesta categoria.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}



const WATCHED_VIDEOS_STORAGE_KEY = "aprova_red_watched_training_videos_v1";

function ChannelAvatar({
  name,
  avatarUrl,
  size = "md",
}: {
  name: string;
  avatarUrl?: string | undefined;
  size?: "sm" | "md";
}) {
  const [failed, setFailed] = useState(false);
  const dim = size === "sm" ? "size-7 rounded-full" : "size-12 rounded-full";
  if (!avatarUrl || failed) {
    return (
      <span
        className={`grid shrink-0 place-items-center bg-rose-500/12 text-rose-600 dark:text-rose-400 font-heading font-extrabold border border-rose-500/20 ${dim} ${
          size === "sm" ? "text-[10px]" : "text-base"
        }`}
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      src={avatarUrl}
      alt={`Foto do canal ${name}`}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`shrink-0 object-cover border border-border shadow-2xs bg-muted ${dim}`}
    />
  );
}

function TrainingSection({ goTo }: { goTo: (section: Section) => void }) {
  const [trainingTab, setTrainingTab] = useState<"videos" | "channels" | "essays">("videos");
  const [openEssay, setOpenEssay] = useState<TrainingEssay | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [videoSearch, setVideoSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"todos" | TrainingVideoCategory>("todos");
  const [selectedChannelId, setSelectedChannelId] = useState<string>("todos");
  const [activeVideoId, setActiveVideoId] = useState<string>(trainingVideos[0]?.id ?? "");
  const [watchedIds, setWatchedIds] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(WATCHED_VIDEOS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
    } catch {
      return [];
    }
  });
  const playerSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(WATCHED_VIDEOS_STORAGE_KEY, JSON.stringify(watchedIds));
    } catch {
      // ignora erro de quota
    }
  }, [watchedIds]);

  const toggleWatched = (lessonId: string) => {
    setWatchedIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId],
    );
  };

  const filteredVideos = useMemo(() => {
    const q = videoSearch.trim().toLowerCase();
    return trainingVideos.filter((v) => {
      if (selectedCategory !== "todos" && v.category !== selectedCategory) return false;
      if (selectedChannelId !== "todos" && v.channelId !== selectedChannelId) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channelName.toLowerCase().includes(q) ||
        v.objective.toLowerCase().includes(q) ||
        v.competencies.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [videoSearch, selectedCategory, selectedChannelId]);

  const activeVideo: TrainingVideoLesson =
    trainingVideos.find((v) => v.id === activeVideoId) ??
    filteredVideos[0] ??
    trainingVideos[0]!;

  const activeVideoWatched = watchedIds.includes(activeVideo.id);
  const activeCategoryMeta = trainingVideoCategories.find((c) => c.id === activeVideo.category);
  const activeChannelMeta = recommendedChannels.find((ch) => ch.id === activeVideo.channelId);

  const handleSelectVideo = (video: TrainingVideoLesson) => {
    setActiveVideoId(video.id);
    setTrainingTab("videos");
    requestAnimationFrame(() => {
      playerSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const handleNextVideo = () => {
    const pool = filteredVideos.length > 0 ? filteredVideos : trainingVideos;
    const currentIndex = pool.findIndex((v) => v.id === activeVideo.id);
    const next = pool[(currentIndex + 1) % pool.length];
    if (next) {
      setActiveVideoId(next.id);
    }
  };

  const handleViewChannelLessons = (channelId: string) => {
    setSelectedCategory("todos");
    setVideoSearch("");
    setSelectedChannelId(channelId);
    const firstFromChannel = trainingVideos.find((v) => v.channelId === channelId);
    if (firstFromChannel) {
      setActiveVideoId(firstFromChannel.id);
    }
    setTrainingTab("videos");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredEssays = trainingEssays.filter(
    (e) =>
      !searchTerm ||
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.theme.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const scoreColor = (score: number) => {
    if (score >= 960) return "text-emerald-600 bg-emerald-500/10 border-emerald-500/30";
    if (score >= 940) return "text-blue-600 bg-blue-500/10 border-blue-500/30";
    return "text-amber-600 bg-amber-500/10 border-amber-500/30";
  };

  const levelBadgeTone = (level: TrainingVideoLesson["level"]) => {
    if (level === "Reta Final 900+") return "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/25";
    if (level === "Intermediário") return "bg-amber-500/12 text-amber-800 dark:text-amber-300 border-amber-500/25";
    return "bg-primary/10 text-primary border-primary/20";
  };

  const paragraphColors = [
    { bg: "bg-sky-50/70 dark:bg-sky-950/25", border: "border-sky-200/80 dark:border-sky-900", badge: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200", label: "Introdução" },
    { bg: "bg-emerald-50/70 dark:bg-emerald-950/25", border: "border-emerald-200/80 dark:border-emerald-900", badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200", label: "Desenvolvimento 1" },
    { bg: "bg-amber-50/70 dark:bg-amber-950/25", border: "border-amber-200/80 dark:border-amber-900", badge: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200", label: "Desenvolvimento 2" },
    { bg: "bg-rose-50/70 dark:bg-rose-950/25", border: "border-rose-200/80 dark:border-rose-900", badge: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200", label: "Conclusão" },
  ];

  if (openEssay) {
    return (
      <>
        <div className="mb-6">
          <button
            type="button"
            onClick={() => setOpenEssay(null)}
            className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline cursor-pointer"
          >
            <ArrowRight className="size-4 rotate-180" /> Voltar ao Treinamento
          </button>
        </div>

        {/* Header da redação */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3 mb-3">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">Redação Modelo</span>
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${scoreColor(openEssay.score)}`}>
                  <Star className="mr-1 inline size-3" /> {openEssay.score} pontos
                </span>
              </div>
              <h1 className="text-2xl font-bold md:text-3xl">{openEssay.title}</h1>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{openEssay.theme}</p>
            </div>
          </div>

          {/* Competências */}
          <div className="mt-6 grid grid-cols-5 gap-3">
            {Object.entries(openEssay.competencies).map(([key, value]) => (
              <div key={key} className="rounded-xl bg-accent p-3 text-center">
                <span className="block text-xs font-bold uppercase text-muted-foreground">{key.toUpperCase()}</span>
                <span className="block text-lg font-black text-primary">{value}</span>
                <Progress value={value / 2} className="mt-1 h-1.5" />
              </div>
            ))}
          </div>
        </div>

        {/* Parágrafos da redação */}
        <div className="space-y-5">
          {openEssay.paragraphs.map((paragraph, i) => {
            const color = paragraphColors[i] ?? paragraphColors[0]!;
            const highlight = openEssay.highlights.find((h) => h.paragraph === i);
            return (
              <div key={i} className={`rounded-xl border ${color.border} ${color.bg} p-5 md:p-6 shadow-sm`}>
                <span className={`mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold ${color.badge}`}>
                  {color.label}
                </span>
                <p className="text-base leading-8 text-foreground">{paragraph}</p>
                {highlight && (
                  <div className="mt-4 flex items-start gap-2 rounded-lg border border-border bg-background/60 p-3">
                    <Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <span className="text-xs font-bold text-primary">{highlight.label}</span>
                      <p className="mt-0.5 text-sm text-muted-foreground">{highlight.tip}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA para escrever */}
        <div className="mt-8 rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
          <GraduationCap className="mx-auto mb-3 size-10 text-primary" />
          <h3 className="text-lg font-bold">Agora é sua vez!</h3>
          <p className="mt-1 text-sm text-muted-foreground">Inspirou-se nesta redação? Vá ao Laboratório e escreva a sua baseando-se na estrutura e repertórios estudados.</p>
          <Button onClick={() => goTo("laboratorio")} className="mt-4 rounded-xl">
            Escrever minha redação <ArrowRight className="ml-2 size-4" />
          </Button>
        </div>
      </>
    );
  }

  const watchedPercent = Math.round((watchedIds.length / Math.max(1, trainingVideos.length)) * 100);

  return (
    <>
      <PageTitle
        eyebrow="Videoaulas, canais e redações 900+"
        title="Treinamento de Redação"
        description="Assista a videoaulas selecionadas sobre cada parte da redação, conheça os melhores canais do YouTube para estudar, pratique com exercícios guiados e analise redações nota 900+."
      />

      {/* Cards de resumo do treinamento */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div
          style={{ "--stagger": 0 } as React.CSSProperties}
          onClick={() => setTrainingTab("videos")}
          className="animate-card-rise card-interactive cursor-pointer group rounded-2xl border border-border bg-card p-5 hover:border-primary/35"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-200 group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105">
              <Video className="size-5" />
            </span>
            <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-bold tabular-nums text-muted-foreground">
              {watchedPercent}% concluído
            </span>
          </div>
          <strong className="animate-number-pop block text-2xl font-extrabold tabular-nums">
            {watchedIds.length}/{trainingVideos.length}
          </strong>
          <p className="mt-1 text-sm text-muted-foreground">Videoaulas assistidas para evoluir</p>
          <Progress value={watchedPercent} className="mt-3 h-1.5" />
        </div>

        <div
          style={{ "--stagger": 1 } as React.CSSProperties}
          onClick={() => setTrainingTab("channels")}
          className="animate-card-rise card-interactive cursor-pointer group rounded-2xl border border-border bg-card p-5 hover:border-rose-500/35"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 transition-all duration-200 group-hover:bg-rose-600 group-hover:text-white group-hover:scale-105">
              <Tv className="size-5" />
            </span>
            <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-bold text-rose-600 dark:text-rose-400">
              YouTube curado
            </span>
          </div>
          <strong className="animate-number-pop block text-2xl font-extrabold tabular-nums">
            {recommendedChannels.length} canais
          </strong>
          <p className="mt-1 text-sm text-muted-foreground">Professores referência em redação ENEM</p>
        </div>

        <div
          style={{ "--stagger": 2 } as React.CSSProperties}
          onClick={() => setTrainingTab("essays")}
          className="animate-card-rise card-interactive cursor-pointer group rounded-2xl border border-border bg-card p-5 sm:col-span-2 lg:col-span-1 hover:border-emerald-500/35"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-all duration-200 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-105">
              <Award className="size-5" />
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              Média {Math.round(trainingEssays.reduce((s, e) => s + e.score, 0) / (trainingEssays.length || 1))}
            </span>
          </div>
          <strong className="animate-number-pop block text-2xl font-extrabold tabular-nums">
            {trainingEssays.length} redações 900+
          </strong>
          <p className="mt-1 text-sm text-muted-foreground">Textos comentados parágrafo a parágrafo</p>
        </div>
      </div>

      {/* Navegação por abas do Treinamento */}
      <div className="mb-6 flex flex-wrap gap-2 rounded-2xl border border-border bg-secondary/50 p-1.5 w-fit">
        <Button
          type="button"
          variant={trainingTab === "videos" ? "default" : "ghost"}
          onClick={() => setTrainingTab("videos")}
          className="rounded-xl gap-2 font-semibold"
        >
          <Video className="size-4" /> Videoaulas & Prática
        </Button>
        <Button
          type="button"
          variant={trainingTab === "channels" ? "default" : "ghost"}
          onClick={() => setTrainingTab("channels")}
          className="rounded-xl gap-2 font-semibold"
        >
          <Tv className="size-4" /> Canais recomendados
        </Button>
        <Button
          type="button"
          variant={trainingTab === "essays" ? "default" : "ghost"}
          onClick={() => setTrainingTab("essays")}
          className="rounded-xl gap-2 font-semibold"
        >
          <FileText className="size-4" /> Redações modelo 900+
        </Button>
      </div>

      {/* ── ABA 1: VIDEOAULAS & TREINO GUIADO ── */}
      {trainingTab === "videos" && (
        <div key="tab-videos" className="animate-tab-in space-y-8">
          {/* Player + Painel Prático de Treinamento */}
          <div
            ref={playerSectionRef}
            className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm grid xl:grid-cols-[1.35fr_0.95fr]"
          >
            {/* Coluna Esquerda: Player YouTube */}
            <div className="bg-black/95 flex flex-col">
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  key={activeVideo.videoId}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-card px-5 py-4 border-t border-border">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    {activeCategoryMeta && (
                      <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-bold text-primary">
                        {activeCategoryMeta.label}
                      </span>
                    )}
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${levelBadgeTone(activeVideo.level)}`}>
                      {activeVideo.level}
                    </span>
                    {activeVideo.competencies.map((comp) => (
                      <span
                        key={comp}
                        className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-bold text-foreground"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-heading text-base sm:text-lg font-bold text-foreground leading-snug">
                    {activeVideo.title}
                  </h2>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <ChannelAvatar name={activeVideo.channelName} avatarUrl={activeChannelMeta?.avatarUrl} size="sm" />
                    <span>
                      Canal: <strong className="text-foreground">{activeVideo.channelName}</strong>
                      {activeChannelMeta ? ` · ${activeChannelMeta.handle}` : ""}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    size="sm"
                    variant={activeVideoWatched ? "secondary" : "default"}
                    onClick={() => toggleWatched(activeVideo.id)}
                    className="rounded-xl gap-1.5 font-semibold"
                  >
                    <CheckCircle2 className={`size-4 ${activeVideoWatched ? "text-emerald-600 dark:text-emerald-400" : ""}`} />
                    {activeVideoWatched ? "Assistida" : "Marcar assistida"}
                  </Button>
                  <a
                    href={`https://www.youtube.com/watch?v=${activeVideo.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                  >
                    Abrir no YouTube <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Coluna Direita: Roteiro de Treino Prático */}
            <div className="p-5 sm:p-6 flex flex-col justify-between gap-5 border-t xl:border-t-0 xl:border-l border-border bg-secondary/15">
              <div className="space-y-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                    <ListChecks className="size-4" /> Roteiro de aula e treino
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                    {activeVideo.objective}
                  </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    O que observar para melhorar sua escrita
                  </p>
                  <ul className="space-y-2">
                    {activeVideo.keyTakeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-foreground/90">
                        <CheckCircle2 className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-primary/25 bg-primary/5 p-4 space-y-1.5">
                  <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
                    <Target className="size-4" /> Desafio prático após o vídeo
                  </p>
                  <p className="text-xs sm:text-sm leading-relaxed text-foreground/90">
                    {activeVideo.practicePrompt}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border">
                <Button
                  type="button"
                  onClick={() => goTo("laboratorio")}
                  className="flex-1 rounded-xl font-semibold gap-2"
                >
                  <PenLine className="size-4" /> Treinar no Laboratório
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleNextVideo}
                  className="rounded-xl font-semibold gap-1.5"
                >
                  Próxima aula <ChevronRight className="size-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Barra de busca + Filtros por trilha */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Buscar aula por tema, parte do texto, C1-C5 ou canal..."
                  value={videoSearch}
                  onChange={(e) => setVideoSearch(e.target.value)}
                  className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {selectedChannelId !== "todos" && (
                  <button
                    type="button"
                    onClick={() => setSelectedChannelId("todos")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary cursor-pointer"
                  >
                    Canal: {recommendedChannels.find((c) => c.id === selectedChannelId)?.name}
                    <X className="size-3.5" />
                  </button>
                )}
                {(videoSearch || selectedCategory !== "todos" || selectedChannelId !== "todos") && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setVideoSearch("");
                      setSelectedCategory("todos");
                      setSelectedChannelId("todos");
                    }}
                  >
                    Limpar filtros
                  </Button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("todos")}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === "todos"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-secondary"
                }`}
              >
                Todas ({trainingVideos.length})
              </button>
              {trainingVideoCategories.map((cat) => {
                const count = trainingVideos.filter((v) => v.category === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:bg-secondary"
                    }`}
                  >
                    {cat.shortLabel} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Lista de Videoaulas */}
          {filteredVideos.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-10 text-center">
              <Video className="mx-auto size-10 text-muted-foreground/40" />
              <p className="mt-3 text-sm font-semibold text-foreground">Nenhuma videoaula encontrada com esses filtros.</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3 rounded-xl"
                onClick={() => {
                  setVideoSearch("");
                  setSelectedCategory("todos");
                  setSelectedChannelId("todos");
                }}
              >
                Mostrar todas as aulas
              </Button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredVideos.map((video, idx) => {
                const isSelected = video.id === activeVideo.id;
                const isWatched = watchedIds.includes(video.id);
                const catMeta = trainingVideoCategories.find((c) => c.id === video.category);
                return (
                  <article
                    key={video.id}
                    onClick={() => handleSelectVideo(video)}
                    style={{ "--stagger": Math.min(idx, 8) } as React.CSSProperties}
                    className={`animate-card-rise card-interactive group cursor-pointer overflow-hidden rounded-2xl border bg-card flex flex-col justify-between transition-all ${
                      isSelected
                        ? "border-primary ring-2 ring-primary/15"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    <div>
                      <div className="relative aspect-video w-full overflow-hidden bg-muted">
                        <img
                          src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-black/72 px-2.5 py-0.5 text-[10px] font-bold text-white">
                          {catMeta?.shortLabel}
                        </span>
                        {isWatched && (
                          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                            <CheckCircle2 className="size-3" /> Assistida
                          </span>
                        )}
                        <span className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-primary/90 text-primary-foreground shadow-lg transition-transform duration-200 group-hover:scale-110">
                          <Play className="size-5 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="p-4 sm:p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-xs font-bold text-primary">{video.channelName}</span>
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${levelBadgeTone(video.level)}`}>
                            {video.level}
                          </span>
                        </div>
                        <h3 className="font-heading text-sm sm:text-base font-bold leading-snug text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {video.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2">
                          {video.objective}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-border/60 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1">
                        {video.competencies.map((c) => (
                          <span key={c} className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-bold text-muted-foreground">
                            {c}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-bold text-primary inline-flex items-center gap-1">
                        {isSelected ? "Reproduzindo" : "Assistir aula"}
                        <ChevronRight className="size-3.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── ABA 2: CANAIS RECOMENDADOS NO YOUTUBE ── */}
      {trainingTab === "channels" && (
        <div key="tab-channels" className="animate-tab-in space-y-6">
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">Curadoria verificada para o ENEM</p>
              <h2 className="font-heading text-lg font-bold text-foreground">
                Melhores canais do YouTube para estudar Redação
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
                Siga os professores alinhados ao seu momento de estudo: clique em <strong>“Ver aulas no app”</strong> para assistir aqui mesmo com desafio prático, ou abra o canal oficial no YouTube.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => goTo("laboratorio")}
              className="rounded-xl font-semibold gap-2 shrink-0"
            >
              <PenLine className="size-4" /> Ir escrever no Laboratório
            </Button>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {recommendedChannels.map((channel, idx) => {
              const lessonCount = trainingVideos.filter((v) => v.channelId === channel.id).length;
              return (
                <article
                  key={channel.id}
                  style={{ "--stagger": Math.min(idx, 8) } as React.CSSProperties}
                  className="animate-card-rise card-interactive rounded-2xl border border-border bg-card p-6 flex flex-col justify-between gap-4 hover:border-primary/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ChannelAvatar name={channel.name} avatarUrl={channel.avatarUrl} size="md" />
                        <div className="min-w-0">
                          <h3 className="font-heading text-lg font-bold text-foreground truncate">{channel.name}</h3>
                          <p className="text-xs font-medium text-muted-foreground">{channel.handle}</p>
                        </div>
                      </div>
                      <span className="rounded-full bg-secondary px-2.5 py-1 text-[11px] font-bold text-foreground shrink-0">
                        {lessonCount} {lessonCount === 1 ? "aula no app" : "aulas no app"}
                      </span>
                    </div>

                    <div className="rounded-xl bg-accent/60 px-3 py-2">
                      <p className="text-[11px] font-bold uppercase tracking-wide text-primary">{channel.specialty}</p>
                      <p className="mt-0.5 text-xs text-foreground/90">
                        <strong>Indicado para:</strong> {channel.bestFor}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-muted-foreground">{channel.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {channel.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-secondary/40 px-2.5 py-0.5 text-[11px] font-semibold text-foreground/85"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleViewChannelLessons(channel.id)}
                      className="rounded-xl font-semibold gap-1.5"
                    >
                      <Play className="size-3.5" /> Ver aulas no app
                    </Button>
                    <a
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground hover:bg-secondary transition-colors"
                    >
                      Abrir canal no YouTube <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ── ABA 3: REDAÇÕES MODELO 900+ ── */}
      {trainingTab === "essays" && (
        <div key="tab-essays" className="animate-tab-in">
          {/* Barra de pesquisa */}
          <div className="mb-6 flex max-w-md items-center gap-2">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar redação por tema ou palavra-chave..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            {searchTerm && (
              <Button variant="ghost" size="sm" onClick={() => setSearchTerm("")}>
                Limpar
              </Button>
            )}
          </div>

          {/* Lista de redações */}
          <div className="grid gap-5 md:grid-cols-2">
            {filteredEssays.map((essay, idx) => (
              <article
                key={essay.id}
                onClick={() => setOpenEssay(essay)}
                style={{ "--stagger": Math.min(idx, 8) } as React.CSSProperties}
                className="animate-card-rise card-interactive group cursor-pointer rounded-2xl border border-border bg-card p-6 hover:border-primary/35"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">Redação Modelo</span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold ${scoreColor(essay.score)}`}>
                    {essay.score} pts
                  </span>
                </div>
                <h2 className="text-lg font-bold leading-snug group-hover:text-primary transition-colors">{essay.title}</h2>
                <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{essay.theme}</p>

                <div className="mt-4 flex items-center gap-3">
                  {Object.entries(essay.competencies).map(([key, value]) => (
                    <span key={key} className="text-xs font-semibold text-muted-foreground">
                      <span className="uppercase">{key}</span>:{" "}
                      <span className={value >= 200 ? "text-emerald-600" : value >= 180 ? "text-blue-600" : "text-amber-600"}>
                        {value}
                      </span>
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2 text-sm font-bold text-primary">
                  <Eye className="size-4" /> Ler e estudar <ChevronRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </article>
            ))}
          </div>

          {filteredEssays.length === 0 && (
            <div className="mt-12 text-center">
              <FileText className="mx-auto size-12 text-muted-foreground/30" />
              <p className="mt-3 text-muted-foreground">Nenhuma redação encontrada para essa pesquisa.</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
