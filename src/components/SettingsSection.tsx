import React, { useEffect, useState } from "react";
import {
  Bell,
  Check,
  FileText,
  GraduationCap,
  LogOut,
  Monitor,
  Moon,
  Palette,
  Save,
  Sparkles,
  Sun,
  Type,
  User,
} from "lucide-react";
import { useTheme, type EditorFontSize, type ThemeMode } from "@/context/ThemeContext";
import { useUserPreferences } from "@/context/UserPreferencesContext";
import { useNotifications } from "@/context/NotificationsContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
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

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      title={isDark ? "Mudar para tema branco (Claro)" : "Mudar para tema preto (Escuro)"}
      aria-label={isDark ? "Mudar para tema branco" : "Mudar para tema preto"}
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
            isDark ? "scale-0 -rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100"
          )}
        />
        <Moon
          className={cn(
            "absolute size-4 text-foreground transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
            isDark ? "scale-100 rotate-0 opacity-100" : "scale-0 rotate-90 opacity-0"
          )}
        />
      </span>
      {showLabel && (
        <span className="truncate">
          {isDark ? "Tema Preto" : "Tema Branco"}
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
  } = useTheme();

  const { preferences, savePreferences } = useUserPreferences();
  const { user } = useAuth();
  const {
    devicePermission,
    isDeviceSupported,
    requestDevicePermission,
    testDeviceNotification,
  } = useNotifications();

  const [fullName, setFullName] = useState(preferences?.full_name || "");
  const [targetScore, setTargetScore] = useState(preferences?.targetScore || "900");
  const [course, setCourse] = useState(preferences?.course || "");
  const [college, setCollege] = useState(preferences?.college || "");
  const [stateUf, setStateUf] = useState(preferences?.state || "");
  const [saving, setSaving] = useState(false);
  const [testingPush, setTestingPush] = useState(false);

  useEffect(() => {
    if (preferences) {
      setFullName(preferences.full_name || "");
      setTargetScore(preferences.targetScore || "900");
      setCourse(preferences.course || "");
      setCollege(preferences.college || "");
      setStateUf(preferences.state || "");
    }
  }, [preferences]);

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
            Alterne o tema entre branco e preto com transição suave, ajuste sua folha de redação e mantenha suas metas em dia.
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
              resolvedTheme === "dark" ? "bg-emerald-400" : "bg-amber-500"
            )}
          />
          <span>
            Modo atual: <strong>{resolvedTheme === "dark" ? "Preto (Escuro)" : "Branco (Claro)"}</strong>
          </span>
          <span className="rounded-lg bg-secondary px-2 py-0.5 text-[11px] font-bold text-foreground">
            Trocar agora
          </span>
        </button>
      </div>

      {/* 1. APARÊNCIA & TEMA (BRANCO <-> PRETO) */}
      <section
        style={{ "--stagger": 0 } as React.CSSProperties}
        className="animate-card-rise rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-xs"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-primary">
              {resolvedTheme === "dark" ? <Moon className="size-5" /> : <Sun className="size-5 text-amber-500" />}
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

        <div className="grid gap-4 md:grid-cols-3">
          {themeOptions.map((opt) => {
            const isSelected = theme === opt.id;
            const Icon = opt.icon;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={(e) => setTheme(opt.id, e)}
                className={cn(
                  "card-interactive group relative flex flex-col rounded-2xl border-2 p-4 text-left cursor-pointer",
                  isSelected
                    ? "border-primary bg-accent/45 shadow-sm"
                    : "border-border bg-background/60 hover:border-primary/35"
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

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-xs font-semibold text-foreground">Curso</label>
                <Input
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  placeholder="Ex: Medicina"
                  className="h-10 rounded-xl bg-background"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-xs font-semibold text-foreground">Universidade</label>
                <Input
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="Ex: USP, UFMG"
                  className="h-10 rounded-xl bg-background"
                />
              </div>
              <div className="space-y-1.5 sm:col-span-1">
                <label className="block text-xs font-semibold text-foreground">Estado (UF)</label>
                <Input
                  value={stateUf}
                  maxLength={2}
                  onChange={(e) => setStateUf(e.target.value)}
                  placeholder="SP"
                  className="h-10 rounded-xl bg-background uppercase"
                />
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
    </div>
  );
}
