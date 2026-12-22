import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Bell,
  Check,
  Code2,
  FileText,
  GraduationCap,
  Laptop,
  LogOut,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Save,
  Sparkles,
  Sun,
  TrendingUp,
  Type,
  User,
} from "lucide-react";
import { toast } from "sonner";
import {
  useTheme,
  type EditorFontSize,
  type EvolutionChartStyle,
  type ThemeMode,
} from "@/context/ThemeContext";
import { useUserPreferences } from "@/context/UserPreferencesContext";
import { useNotifications } from "@/context/NotificationsContext";
import { isDeveloperAccount, useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  STATE_NAMES,
  getCollegesForState,
  getCoursesForCollege,
  getCourseScoreInfo,
  getStateComparisonRows,
  sortCoursesAZ,
} from "@/data/universities";
import { cn } from "@/lib/utils";

export function ThemeQuickToggle({
  showLabel = false,
  className,
}: {
  showLabel?: boolean | undefined;
  className?: string | undefined;
}) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const isIos = resolvedTheme === "ios";
  const nextLabel = isDark
    ? "Mudar para tema Apple Glass (macOS/iOS)"
    : isIos
    ? "Mudar para tema branco (Claro)"
    : "Mudar para tema preto (Escuro)";

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      title={nextLabel}
      aria-label={nextLabel}
      className={cn(
        "btn-tactile group relative inline-flex items-center justify-center gap-2 rounded-xl border border-border/80 bg-card px-2.5 h-9 text-xs font-semibold text-foreground shadow-2xs hover:border-primary/35 hover:bg-secondary/80 cursor-pointer",
        !showLabel && "w-9 px-0",
        className
      )}
    >
      <span className="relative grid size-4 place-items-center">
        <Sun
          className={cn(
            "absolute size-4 text-amber-500 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            !isDark && !isIos ? "scale-100 rotate-0 opacity-100" : "scale-0 -rotate-90 opacity-0"
          )}
        />
        <Moon
          className={cn(
            "absolute size-4 text-foreground transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 rotate-90 opacity-0"
          )}
        />
        <Laptop
          className={cn(
            "absolute size-4 text-[#007aff] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isIos ? "scale-100 rotate-0 opacity-100" : "scale-0 rotate-90 opacity-0"
          )}
        />
      </span>
      {showLabel && (
        <span className="truncate">
          {isDark ? "Tema Preto" : isIos ? "Tema Glass" : "Tema Branco"}
        </span>
      )}
    </button>
  );
}

interface SettingsSectionProps {
  onGoToProfile: () => void;
  onSignOut: () => Promise<void>;
}

export function SettingsSection({ onGoToProfile, onSignOut }: SettingsSectionProps) {
  const {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
    reducedMotion,
    setReducedMotion,
    ruledPaper,
    setRuledPaper,
    editorFontSize,
    setEditorFontSize,
    chartStyle,
    setChartStyle,
    showChartGoalLine,
    setShowChartGoalLine,
    devMode,
    setDevMode,
    devBypassPaste,
    setDevBypassPaste,
    devBypassAiBlock,
    setDevBypassAiBlock,
  } = useTheme();

  const { preferences, savePreferences } = useUserPreferences();
  const { user } = useAuth();
  const canUseDevMode = isDeveloperAccount(user);
  const {
    devicePermission,
    isDeviceSupported,
    requestDevicePermission,
    testDeviceNotification,
  } = useNotifications();

  const [fullName, setFullName] = useState(preferences?.full_name || "");
  const [targetScore, setTargetScore] = useState(preferences?.targetScore || "900");
  const [course, setCourse] = useState(preferences?.course || "Medicina");
  const [college, setCollege] = useState(preferences?.college || "USP");
  const [stateUf, setStateUf] = useState(preferences?.state || "SP");
  const [customCollegeMode, setCustomCollegeMode] = useState(false);
  const [customCourseMode, setCustomCourseMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [testingPush, setTestingPush] = useState(false);

  useEffect(() => {
    if (preferences) {
      setFullName(preferences.full_name || "");
      setTargetScore(preferences.targetScore || "900");
      setCourse(preferences.course || "Medicina");
      setCollege(preferences.college || "USP");
      setStateUf((preferences.state || "SP").toUpperCase());
    }
  }, [preferences]);

  const effectiveState = (stateUf || "SP").trim().toUpperCase();
  const stateColleges = getCollegesForState(effectiveState);
  const collegeOptions =
    college && !stateColleges.includes(college)
      ? [college, ...stateColleges]
      : stateColleges;
  const courseOptions = getCoursesForCollege(effectiveState, college || collegeOptions[0] || "USP");
  const allCourseOptions = sortCoursesAZ(
    course && !courseOptions.includes(course)
      ? [course, ...courseOptions]
      : courseOptions
  );

  const activeScoreInfo = getCourseScoreInfo(
    effectiveState,
    college || collegeOptions[0] || "USP",
    course || "Medicina"
  );
  const comparisonRows = getStateComparisonRows(effectiveState, course, college);

  const handleSaveStudyPrefs = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await savePreferences({
        full_name: fullName.trim() || undefined,
        targetScore: targetScore.trim() || "900",
        course: course.trim(),
        college: college.trim(),
        state: stateUf.trim().toUpperCase() || undefined,
        age: preferences?.age,
        gender: preferences?.gender,
      });
    } finally {
      setSaving(false);
    }
  };

  const handleTestNotif = async () => {
    setTestingPush(true);
    try {
      await testDeviceNotification();
    } finally {
      setTestingPush(false);
    }
  };

  const themeOptions: Array<{
    id: ThemeMode;
    title: string;
    subtitle: string;
    icon: typeof Sun;
  }> = [
    {
      id: "light",
      title: "Branco (Claro)",
      subtitle: "Papel claro com contraste limpo para leitura diurna",
      icon: Sun,
    },
    {
      id: "dark",
      title: "Preto (Escuro)",
      subtitle: "Fundo preto profundo para foco intenso e conforto à noite",
      icon: Moon,
    },
    {
      id: "ios",
      title: "Apple Glass (macOS/iOS)",
      subtitle: "Vidro líquido translúcido estilo MacBook/iOS com wallpaper, ícones coloridos e barra flutuante",
      icon: Laptop,
    },
    {
      id: "system",
      title: "Automático",
      subtitle: "Acompanha o modo claro ou escuro do seu dispositivo",
      icon: Monitor,
    },
  ];

  const fontOptions: Array<{ id: EditorFontSize; label: string; sample: string }> = [
    { id: "sm", label: "Compacto", sample: "14px" },
    { id: "md", label: "Padrão", sample: "16px" },
    { id: "lg", label: "Confortável", sample: "18px" },
  ];

  const chartOptions: Array<{
    id: EvolutionChartStyle;
    title: string;
    subtitle: string;
  }> = [
    {
      id: "line",
      title: "Linha (Padrão)",
      subtitle: "Traçado direto com pontos destacados de cada redação",
    },
    {
      id: "area",
      title: "Curva & Área",
      subtitle: "Curva suave com preenchimento degradê sob a evolução",
    },
    {
      id: "bar",
      title: "Colunas",
      subtitle: "Barras verticais comparativas por redação avaliada",
    },
  ];

  const scorePresets = ["800", "880", "920", "960", "1000"];

  return (
    <div className="space-y-7 pb-10">
      {/* Cabeçalho */}
      <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="animate-pop-in mb-1 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
            <Palette className="size-3.5" />
            Preferências do sistema
          </p>
          <h1 className="font-heading text-2xl font-extrabold tracking-[-0.03em] text-foreground md:text-[2rem] md:leading-tight">
            Configurações
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Alterne entre os temas Branco, Preto e Apple Glass (macOS/iOS) com transição suave, ajuste sua folha de redação e mantenha suas metas em dia.
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => toggleTheme(e)}
          className="btn-tactile inline-flex items-center gap-2.5 rounded-2xl border border-border bg-card px-4 py-2.5 text-xs font-semibold text-foreground shadow-xs hover:border-primary/40 cursor-pointer"
        >
          <span
            className={cn(
              "size-2.5 rounded-full transition-colors",
              resolvedTheme === "dark"
                ? "bg-emerald-400"
                : resolvedTheme === "ios"
                ? "bg-[#007aff]"
                : "bg-amber-500"
            )}
          />
          <span>
            Modo atual:{" "}
            <strong>
              {resolvedTheme === "dark"
                ? "Preto (Escuro)"
                : resolvedTheme === "ios"
                ? "Apple Glass (macOS/iOS)"
                : "Branco (Claro)"}
            </strong>
          </span>
          <span className="rounded-lg bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground">
            Trocar agora
          </span>
        </button>
      </div>

      {/* 1. APARÊNCIA & TEMA (BRANCO <-> PRETO <-> iOS) */}
      <section
        style={{ "--stagger": 0 } as React.CSSProperties}
        className="animate-card-rise rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-xs"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
              {resolvedTheme === "dark" ? (
                <Moon className="size-5" />
              ) : resolvedTheme === "ios" ? (
                <Laptop className="size-5 text-[#007aff]" />
              ) : (
                <Sun className="size-5 text-amber-500" />
              )}
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Tema da interface
              </h2>
              <p className="text-xs text-muted-foreground">
                Clique em um estilo para aplicar a transição imediata em todo o site
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {themeOptions.map((opt) => {
            const isSelected = theme === opt.id;
            const Icon = opt.icon;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={(e) => setTheme(opt.id, e)}
                className={cn(
                  "card-interactive group relative flex flex-col rounded-2xl border p-4 text-left cursor-pointer",
                  isSelected
                    ? "border-primary ring-1 ring-primary/20 bg-accent/35 shadow-xs"
                    : "border-border/85 bg-background/50 hover:border-primary/30"
                )}
              >
                {/* Miniatura visual do tema */}
                <div className="mb-4 h-28 w-full overflow-hidden rounded-xl border border-border/80 shadow-2xs">
                  {opt.id === "light" && (
                    <div className="flex h-full flex-col bg-[#fafaf8] p-2.5 text-[#141417]">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full bg-[#18181b]" />
                          <span className="h-2 w-14 rounded-full bg-[#18181b]/80" />
                        </div>
                        <span className="h-4 w-10 rounded-md bg-[#18181b] text-[8px] font-bold text-white grid place-items-center">
                          960
                        </span>
                      </div>
                      <div className="grid flex-1 grid-cols-2 gap-2">
                        <div className="rounded-lg border border-black/10 bg-white p-2 shadow-2xs">
                          <div className="h-1.5 w-10 rounded-full bg-amber-500/80 mb-1.5" />
                          <div className="h-2 w-14 rounded-full bg-black/75 mb-1" />
                          <div className="h-1.5 w-11 rounded-full bg-black/25" />
                        </div>
                        <div className="rounded-lg border border-black/10 bg-white p-2 shadow-2xs">
                          <div className="h-1.5 w-8 rounded-full bg-emerald-500/80 mb-1.5" />
                          <div className="h-2 w-12 rounded-full bg-black/75 mb-1" />
                          <div className="h-1.5 w-10 rounded-full bg-black/25" />
                        </div>
                      </div>
                    </div>
                  )}

                  {opt.id === "dark" && (
                    <div className="flex h-full flex-col bg-[#0c0c0f] p-2.5 text-white">
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="size-2.5 rounded-full bg-white" />
                          <span className="h-2 w-14 rounded-full bg-white/85" />
                        </div>
                        <span className="h-4 w-10 rounded-md bg-white text-[8px] font-bold text-black grid place-items-center">
                          960
                        </span>
                      </div>
                      <div className="grid flex-1 grid-cols-2 gap-2">
                        <div className="rounded-lg border border-white/12 bg-[#17171c] p-2">
                          <div className="h-1.5 w-10 rounded-full bg-amber-400 mb-1.5" />
                          <div className="h-2 w-14 rounded-full bg-white/85 mb-1" />
                          <div className="h-1.5 w-11 rounded-full bg-white/30" />
                        </div>
                        <div className="rounded-lg border border-white/12 bg-[#17171c] p-2">
                          <div className="h-1.5 w-8 rounded-full bg-emerald-400 mb-1.5" />
                          <div className="h-2 w-12 rounded-full bg-white/85 mb-1" />
                          <div className="h-1.5 w-10 rounded-full bg-white/30" />
                        </div>
                      </div>
                    </div>
                  )}

                  {opt.id === "ios" && (
                    <div
                      className="relative flex h-full gap-1.5 overflow-hidden bg-cover bg-center p-2 text-[#102030]"
                      style={{ backgroundImage: 'url("/wallpapers/macos-tahoe.jpg")' }}
                    >
                      <div className="flex h-full w-16 shrink-0 flex-col gap-1.5 rounded-lg border border-white/65 bg-white/42 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md">
                        <div className="h-2.5 w-full rounded-full bg-white/95 shadow-2xs" />
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 rounded bg-white/55 px-0.5 py-0.5">
                            <span className="size-2 shrink-0 rounded-[3px] bg-gradient-to-b from-[#3395ff] to-[#0071e3]" />
                            <span className="h-1 flex-1 rounded-full bg-[#0d1f30]/75" />
                          </div>
                          <div className="flex items-center gap-1 px-0.5">
                            <span className="size-2 shrink-0 rounded-[3px] bg-gradient-to-b from-[#5ce077] to-[#26b847]" />
                            <span className="h-1 flex-1 rounded-full bg-[#0d1f30]/55" />
                          </div>
                          <div className="flex items-center gap-1 px-0.5">
                            <span className="size-2 shrink-0 rounded-[3px] bg-gradient-to-b from-[#ffab40] to-[#ff7a00]" />
                            <span className="h-1 w-7 rounded-full bg-[#0d1f30]/55" />
                          </div>
                          <div className="flex items-center gap-1 px-0.5">
                            <span className="size-2 shrink-0 rounded-[3px] bg-gradient-to-b from-[#a77dff] to-[#6e4aff]" />
                            <span className="h-1 w-6 rounded-full bg-[#0d1f30]/55" />
                          </div>
                        </div>
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <div className="flex items-center justify-end gap-1 rounded-full border border-white/60 bg-white/35 px-1.5 py-0.5 backdrop-blur-md">
                          <span className="size-1.5 rounded-full bg-[#34c759]" />
                          <span className="h-1 w-6 rounded-full bg-[#0d1f30]/60" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between rounded-lg border border-white/60 bg-[#dbeeff]/52 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-md">
                          <div className="grid grid-cols-2 gap-1">
                            <div className="rounded-md bg-[#486884]/45 p-1 backdrop-blur-sm">
                              <div className="mb-0.5 h-1 w-6 rounded-full bg-white/90" />
                              <div className="h-1 w-4 rounded-full bg-white/55" />
                            </div>
                            <div className="rounded-md bg-[#486884]/45 p-1 backdrop-blur-sm">
                              <div className="mb-0.5 h-1 w-5 rounded-full bg-white/90" />
                              <div className="h-1 w-6 rounded-full bg-white/55" />
                            </div>
                          </div>
                          <div className="flex items-center justify-between pt-1">
                            <span className="h-2.5 w-6 rounded-full bg-[#34c759] p-0.5 flex items-center justify-end">
                              <span className="size-1.5 rounded-full bg-white" />
                            </span>
                            <span className="rounded-full bg-gradient-to-b from-[#2f8fff] to-[#0066ff] px-2 py-0.5 text-[7px] font-bold leading-none text-white shadow-[0_1px_4px_rgba(0,113,227,0.5),inset_0_1px_0_rgba(255,255,255,0.45)]">
                              OK
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {opt.id === "system" && (
                    <div className="grid h-full grid-cols-2">
                      <div className="flex flex-col justify-between bg-[#fafaf8] p-2.5 border-r border-black/10">
                        <div className="flex items-center gap-1">
                          <Sun className="size-3 text-amber-500" />
                          <span className="h-1.5 w-8 rounded-full bg-black/70" />
                        </div>
                        <div className="rounded-lg border border-black/10 bg-white p-2">
                          <div className="h-2 w-10 rounded-full bg-black/75 mb-1" />
                          <div className="h-1.5 w-7 rounded-full bg-black/30" />
                        </div>
                      </div>
                      <div className="flex flex-col justify-between bg-[#0c0c0f] p-2.5">
                        <div className="flex items-center justify-end gap-1">
                          <span className="h-1.5 w-8 rounded-full bg-white/75" />
                          <Moon className="size-3 text-white/80" />
                        </div>
                        <div className="rounded-lg border border-white/12 bg-[#17171c] p-2">
                          <div className="h-2 w-10 rounded-full bg-white/85 mb-1" />
                          <div className="h-1.5 w-7 rounded-full bg-white/35" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-foreground">
                    <Icon className="size-4 text-primary" />
                    {opt.title}
                  </span>
                  {isSelected && (
                    <span className="animate-pop-in grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {opt.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 1.5 PERSONALIZAÇÃO DO GRÁFICO DE EVOLUÇÃO */}
      <section
        style={{ "--stagger": 1 } as React.CSSProperties}
        className="animate-card-rise rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
              <TrendingUp className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Gráfico de evolução (Visão geral)
              </h2>
              <p className="text-xs text-muted-foreground">
                Escolha o formato do gráfico das suas últimas redações no painel inicial
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 rounded-2xl border border-border/80 bg-background/60 px-3.5 py-2">
            <span className="text-xs font-semibold text-foreground">Linha da meta</span>
            <Switch checked={showChartGoalLine} onCheckedChange={setShowChartGoalLine} />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {chartOptions.map((opt) => {
            const isSelected = chartStyle === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setChartStyle(opt.id);
                  toast.success(`Gráfico alterado para ${opt.title}`);
                }}
                className={cn(
                  "card-interactive group relative flex flex-col rounded-2xl border p-4 text-left cursor-pointer",
                  isSelected
                    ? "border-primary ring-1 ring-primary/20 bg-accent/35 shadow-xs"
                    : "border-border/85 bg-background/50 hover:border-primary/30"
                )}
              >
                {/* Miniatura SVG interativa do estilo de gráfico */}
                <div className="mb-3.5 h-24 w-full overflow-hidden rounded-xl border border-border/80 bg-card p-2.5 flex items-center justify-center">
                  {opt.id === "line" && (
                    <svg viewBox="0 0 180 72" className="w-full h-full overflow-visible">
                      {showChartGoalLine && (
                        <line
                          x1="8"
                          y1="18"
                          x2="172"
                          y2="18"
                          stroke="currentColor"
                          strokeDasharray="4 3"
                          className="text-primary/35"
                          strokeWidth="1.2"
                        />
                      )}
                      <polyline
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        points="16,54 56,42 96,16 136,28 164,14"
                        className="text-primary"
                      />
                      {[
                        [16, 54],
                        [56, 42],
                        [96, 16],
                        [136, 28],
                        [164, 14],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r="3.6"
                          className={idx === 2 || idx === 4 ? "fill-emerald-500" : "fill-primary"}
                        />
                      ))}
                    </svg>
                  )}

                  {opt.id === "area" && (
                    <svg viewBox="0 0 180 72" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="previewAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="currentColor" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="currentColor" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      {showChartGoalLine && (
                        <line
                          x1="8"
                          y1="18"
                          x2="172"
                          y2="18"
                          stroke="currentColor"
                          strokeDasharray="4 3"
                          className="text-primary/35"
                          strokeWidth="1.2"
                        />
                      )}
                      <path
                        d="M16,54 C36,50 42,45 56,42 C72,38 82,16 96,16 C110,16 122,28 136,28 C148,28 154,16 164,14 L164,64 L16,64 Z"
                        fill="url(#previewAreaGrad)"
                        className="text-primary"
                      />
                      <path
                        d="M16,54 C36,50 42,45 56,42 C72,38 82,16 96,16 C110,16 122,28 136,28 C148,28 154,16 164,14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        className="text-primary"
                      />
                      {[
                        [16, 54],
                        [56, 42],
                        [96, 16],
                        [136, 28],
                        [164, 14],
                      ].map(([cx, cy], idx) => (
                        <circle
                          key={idx}
                          cx={cx}
                          cy={cy}
                          r="3.4"
                          className={idx === 2 || idx === 4 ? "fill-emerald-500" : "fill-primary"}
                        />
                      ))}
                    </svg>
                  )}

                  {opt.id === "bar" && (
                    <svg viewBox="0 0 180 72" className="w-full h-full">
                      {showChartGoalLine && (
                        <line
                          x1="8"
                          y1="18"
                          x2="172"
                          y2="18"
                          stroke="currentColor"
                          strokeDasharray="4 3"
                          className="text-primary/35"
                          strokeWidth="1.2"
                        />
                      )}
                      {[
                        { x: 16, h: 20, hit: false },
                        { x: 50, h: 30, hit: false },
                        { x: 84, h: 50, hit: true },
                        { x: 118, h: 38, hit: false },
                        { x: 152, h: 52, hit: true },
                      ].map((b, idx) => (
                        <rect
                          key={idx}
                          x={b.x - 9}
                          y={64 - b.h}
                          width="18"
                          height={b.h}
                          rx="5"
                          className={b.hit ? "fill-emerald-500" : "fill-primary/85"}
                        />
                      ))}
                    </svg>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-bold text-foreground">
                    {opt.id === "bar" ? (
                      <BarChart3 className="size-4 text-primary" />
                    ) : (
                      <TrendingUp className="size-4 text-primary" />
                    )}
                    {opt.title}
                  </span>
                  {isSelected && (
                    <span className="animate-pop-in grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                      <Check className="size-3 stroke-[3]" />
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {opt.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. EXPERIÊNCIA DO EDITOR & MOVIMENTO */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          style={{ "--stagger": 1 } as React.CSSProperties}
          className="animate-card-rise rounded-3xl border border-border bg-card p-6 shadow-xs space-y-5"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
              <FileText className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Editor & Interações
              </h2>
              <p className="text-xs text-muted-foreground">
                Personalize a folha de redação e o comportamento visual
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-1">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/50 p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">Folha pautada no Laboratório</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Exibe linhas guias horizontais estilo caderno de redação oficial
                </p>
              </div>
              <Switch checked={ruledPaper} onCheckedChange={setRuledPaper} />
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/70 bg-background/50 p-4">
              <div>
                <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                  <Sparkles className="size-3.5 text-amber-500" />
                  Reduzir animações
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Diminui efeitos de movimento e transições caso prefira navegação estática
                </p>
              </div>
              <Switch checked={reducedMotion} onCheckedChange={setReducedMotion} />
            </div>

            <div className="rounded-2xl border border-border/70 bg-background/50 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                  <Type className="size-4 text-primary" />
                  Tamanho da fonte na redação
                </p>
                <span className="text-xs font-medium text-muted-foreground">
                  {fontOptions.find((f) => f.id === editorFontSize)?.sample}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {fontOptions.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setEditorFontSize(f.id)}
                    className={cn(
                      "btn-tactile rounded-xl border py-2 px-3 text-xs font-semibold cursor-pointer",
                      editorFontSize === f.id
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border bg-card text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. METAS & CURSO DO ENEM */}
        <section
          style={{ "--stagger": 2 } as React.CSSProperties}
          className="animate-card-rise rounded-3xl border border-border bg-card p-6 shadow-xs"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <GraduationCap className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Meta ENEM & Curso
              </h2>
              <p className="text-xs text-muted-foreground">
                Dados usados para calibrar gráficos, metas e foco da correção
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveStudyPrefs} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">Seu nome</label>
                <Input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Como quer ser chamado"
                  className="h-10 rounded-xl bg-background"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">Nota alvo (0–1000)</label>
                <Input
                  type="number"
                  min={400}
                  max={1000}
                  step={20}
                  value={targetScore}
                  onChange={(e) => setTargetScore(e.target.value)}
                  className="h-10 rounded-xl bg-background tabular-nums"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-medium text-muted-foreground mr-1">Metas rápidas:</span>
              {scorePresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTargetScore(preset)}
                  className={cn(
                    "btn-tactile rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums cursor-pointer",
                    targetScore === preset
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Seleção encadeada: Estado -> Universidade -> Curso com nota média */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">Estado (UF)</label>
                <Select
                  value={STATE_NAMES[effectiveState] ? effectiveState : "SP"}
                  onValueChange={(nextUf) => {
                    setStateUf(nextUf);
                    setCustomCollegeMode(false);
                    const nextCols = getCollegesForState(nextUf);
                    if (nextCols.length > 0 && !nextCols.includes(college)) {
                      setCollege(nextCols[0] ?? "");
                    }
                  }}
                >
                  <SelectTrigger className="h-10 rounded-xl bg-background text-xs font-medium">
                    <SelectValue placeholder="UF" />
                  </SelectTrigger>
                  <SelectContent className="max-h-64">
                    {Object.entries(STATE_NAMES).map(([uf, name]) => (
                      <SelectItem key={uf} value={uf}>
                        {uf} — {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-foreground">Universidade / Faculdade</label>
                {!customCollegeMode ? (
                  <Select
                    value={college || (collegeOptions[0] ?? "")}
                    onValueChange={(val) => {
                      if (val === "__custom__") {
                        setCustomCollegeMode(true);
                        setCollege("");
                      } else {
                        setCollege(val);
                      }
                    }}
                  >
                    <SelectTrigger className="h-10 rounded-xl bg-background text-xs font-medium">
                      <SelectValue placeholder="Escolha a faculdade" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      {collegeOptions.map((col) => (
                        <SelectItem key={col} value={col}>
                          {col}
                        </SelectItem>
                      ))}
                      <SelectItem value="__custom__">Outra instituição...</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex gap-1.5">
                    <Input
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      placeholder="Digite a faculdade"
                      className="h-10 rounded-xl bg-background text-xs"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setCustomCollegeMode(false);
                        setCollege(collegeOptions[0] ?? "USP");
                      }}
                      className="h-10 px-2 text-xs"
                    >
                      Lista
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-semibold text-foreground">Curso (A–Z)</label>
                </div>
                {!customCourseMode ? (
                  <Select
                    value={course || (allCourseOptions[0] ?? "Medicina")}
                    onValueChange={(val) => {
                      if (val === "__custom__") {
                        setCustomCourseMode(true);
                        setCourse("");
                      } else {
                        setCourse(val);
                        const info = getCourseScoreInfo(effectiveState, college || "USP", val);
                        setTargetScore(String(info.essayRecommended));
                      }
                    }}
                  >
                    <SelectTrigger className="h-10 rounded-xl bg-background text-xs font-medium">
                      <SelectValue placeholder="Escolha o curso" />
                    </SelectTrigger>
                    <SelectContent className="max-h-72">
                      {allCourseOptions.map((c) => {
                        const info = getCourseScoreInfo(effectiveState, college || "USP", c);
                        return (
                          <SelectItem key={c} value={c}>
                            {c} — {info.avgScore} pts
                          </SelectItem>
                        );
                      })}
                      <SelectItem value="__custom__">Outro curso...</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex gap-1.5">
                    <Input
                      value={course}
                      onChange={(e) => setCourse(e.target.value)}
                      placeholder="Digite o curso"
                      className="h-10 rounded-xl bg-background text-xs"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setCustomCourseMode(false);
                        setCourse("Medicina");
                      }}
                      className="h-10 px-2 text-xs"
                    >
                      Lista
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Resumo da nota média necessária do curso escolhido */}
            {course.trim() && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/8 px-3.5 py-2.5">
                <div className="text-xs">
                  <span className="text-muted-foreground">Nota média p/ passar em </span>
                  <strong className="text-foreground">
                    {activeScoreInfo.course} ({activeScoreInfo.college})
                  </strong>
                  <span className="text-muted-foreground">: </span>
                  <strong className="tabular-nums text-emerald-600 dark:text-emerald-400">
                    {activeScoreInfo.avgScore} pts
                  </strong>
                  <span className="text-muted-foreground"> · Redação ideal: </span>
                  <strong className="tabular-nums text-foreground">
                    {activeScoreInfo.essayRecommended}+
                  </strong>
                </div>
                {targetScore !== String(activeScoreInfo.essayRecommended) && (
                  <button
                    type="button"
                    onClick={() => setTargetScore(String(activeScoreInfo.essayRecommended))}
                    className="btn-tactile rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    Aplicar meta {activeScoreInfo.essayRecommended}
                  </button>
                )}
              </div>
            )}

            {/* Tabela pequena interativa de faculdades e notas no estado selecionado */}
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-background/60">
              <div className="flex items-center justify-between border-b border-border/70 bg-secondary/45 px-3.5 py-2">
                <span className="text-[11px] font-bold text-foreground">
                  Faculdades em {STATE_NAMES[effectiveState] || effectiveState} ({effectiveState})
                </span>
                <span className="text-[10px] font-medium text-muted-foreground">
                  Clique para selecionar
                </span>
              </div>
              <div className="max-h-48 overflow-y-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/60 text-[10px] uppercase tracking-wider text-muted-foreground">
                      <th className="py-1.5 pl-3.5 pr-2 font-semibold">Universidade</th>
                      <th className="py-1.5 px-2 font-semibold">Curso</th>
                      <th className="py-1.5 px-2 text-right font-semibold">Média p/ passar</th>
                      <th className="py-1.5 pl-2 pr-3.5 text-right font-semibold">Redação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    {comparisonRows.map((row) => {
                      const isRowSelected =
                        row.college.toLowerCase() === college.trim().toLowerCase() &&
                        row.course.toLowerCase() === course.trim().toLowerCase();
                      return (
                        <tr
                          key={`${row.college}-${row.course}`}
                          onClick={() => {
                            setCustomCollegeMode(false);
                            setCustomCourseMode(false);
                            setCollege(row.college);
                            setCourse(row.course);
                            setTargetScore(String(row.essayRecommended));
                          }}
                          className={cn(
                            "cursor-pointer transition-colors",
                            isRowSelected
                              ? "bg-accent font-semibold text-foreground"
                              : "hover:bg-secondary/60 text-muted-foreground hover:text-foreground"
                          )}
                        >
                          <td className="py-2 pl-3.5 pr-2 font-semibold text-foreground whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5">
                              {isRowSelected && (
                                <span className="size-1.5 rounded-full bg-emerald-500" />
                              )}
                              {row.college}
                            </span>
                          </td>
                          <td className="py-2 px-2 truncate max-w-[130px]">{row.course}</td>
                          <td className="py-2 px-2 text-right tabular-nums font-bold text-emerald-600 dark:text-emerald-400">
                            {row.avgScore} pts
                          </td>
                          <td className="py-2 pl-2 pr-3.5 text-right tabular-nums font-semibold text-foreground">
                            {row.essayRecommended}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-1 flex justify-end">
              <Button type="submit" disabled={saving} className="rounded-xl h-10 px-5 font-semibold gap-2">
                <Save className="size-4" />
                {saving ? "Salvando..." : "Salvar preferências"}
              </Button>
            </div>
          </form>
        </section>
      </div>

      {/* 4. NOTIFICAÇÕES & CONTA */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section
          style={{ "--stagger": 3 } as React.CSSProperties}
          className="animate-card-rise rounded-3xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-500/12 text-sky-600 dark:text-sky-400">
              <Bell className="size-5" />
            </span>
            <div>
              <h2 className="font-heading text-base font-bold text-foreground">
                Alertas no dispositivo
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                {!isDeviceSupported
                  ? "Seu navegador atual não suporta notificações nativas."
                  : devicePermission === "granted"
                  ? "Notificações ativadas neste navegador para avisos de correção, curtidas e mensagens."
                  : "Ative os alertas do navegador para saber quando receber mensagens ou interações."}
              </p>
            </div>
          </div>

          {isDeviceSupported && (
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {devicePermission !== "granted" ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => requestDevicePermission()}
                  className="rounded-xl h-9 text-xs font-semibold"
                >
                  Permitir notificações
                </Button>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  disabled={testingPush}
                  onClick={handleTestNotif}
                  className="rounded-xl h-9 text-xs font-semibold"
                >
                  {testingPush ? "Enviando teste..." : "Enviar notificação de teste"}
                </Button>
              )}
            </div>
          )}
        </section>

        <section
          style={{ "--stagger": 4 } as React.CSSProperties}
          className="animate-card-rise rounded-3xl border border-border bg-card p-6 shadow-xs flex flex-col justify-between gap-4"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-primary">
              <User className="size-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-heading text-base font-bold text-foreground">
                Conta conectada
              </h2>
              <p className="text-xs text-muted-foreground truncate mt-0.5">
                {user?.email || "Sessão local ativa"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={onGoToProfile}
              className="rounded-xl h-9 text-xs font-semibold"
            >
              Abrir meu perfil público
            </Button>

            <Button
              type="button"
              variant="ghost"
              onClick={onSignOut}
              className="rounded-xl h-9 text-xs font-semibold text-destructive hover:bg-destructive/10 hover:text-destructive gap-1.5"
            >
              <LogOut className="size-3.5" />
              Sair da conta
            </Button>
          </div>
        </section>
      </div>

      {/* 5. MODO DESENVOLVEDOR (RESTRITO À CONTA DEV LOCAL) */}
      {canUseDevMode && (
        <section
          style={{ "--stagger": 5 } as React.CSSProperties}
          className="animate-card-rise rounded-3xl border border-amber-500/35 bg-card p-6 sm:p-7 shadow-xs space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
                <Code2 className="size-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-base font-bold text-foreground">
                    Modo Desenvolvedor
                  </h2>
                  <span className="rounded-full border border-amber-500/30 bg-amber-500/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                    Dev Local
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Ferramentas de teste exclusivas para sua conta local ({user?.email})
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-muted-foreground">
                {devMode ? "Ativado" : "Desativado"}
              </span>
              <Switch
                checked={devMode}
                onCheckedChange={(checked) => {
                  setDevMode(checked);
                  toast.success(
                    checked
                      ? "Modo Desenvolvedor ativado!"
                      : "Modo Desenvolvedor desativado."
                  );
                }}
              />
            </div>
          </div>

          {devMode && (
            <div className="animate-tab-in space-y-3 pt-1">
              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/75 bg-background/60 p-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Liberar copiar e colar na redação
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Permite colar e arrastar qualquer texto no Laboratório sem bloqueio anti-cola
                    </p>
                  </div>
                  <Switch checked={devBypassPaste} onCheckedChange={setDevBypassPaste} />
                </div>

                <div className="flex items-center justify-between gap-4 rounded-2xl border border-border/75 bg-background/60 p-4">
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      Ignorar bloqueio anti-IA na correção
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Permite avaliar e salvar textos colados para testes mesmo se o detector marcar suspeita
                    </p>
                  </div>
                  <Switch checked={devBypassAiBlock} onCheckedChange={setDevBypassAiBlock} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/70 bg-secondary/35 px-4 py-3 text-xs">
                <div className="text-muted-foreground">
                  <strong className="text-foreground">Barra DEV ativa no Laboratório:</strong> preenchimento rápido de redação modelo, avanço do cronômetro (+15m / 1h / 1h30) e cópia rápida.
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    try {
                      localStorage.removeItem("local_dev_preferences");
                      toast.success("Cache local de preferências limpo. Recarregue se desejar restaurar o padrão.");
                    } catch {
                      toast.error("Não foi possível limpar o cache local.");
                    }
                  }}
                  className="rounded-xl h-8 text-xs font-semibold gap-1.5"
                >
                  <RotateCcw className="size-3.5" />
                  Limpar cache de teste
                </Button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
