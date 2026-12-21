import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "light" | "dark" | "ios" | "system";
export type ResolvedTheme = "light" | "dark" | "ios";
export type EditorFontSize = "sm" | "md" | "lg";
export type EvolutionChartStyle = "line" | "area" | "bar";

interface ThemeOrigin {
  clientX?: number | undefined;
  clientY?: number | undefined;
}

interface ThemeContextValue {
  theme: ThemeMode;
  resolvedTheme: ResolvedTheme;
  setTheme: (next: ThemeMode, origin?: ThemeOrigin | React.MouseEvent) => void;
  toggleTheme: (origin?: ThemeOrigin | React.MouseEvent) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  ruledPaper: boolean;
  setRuledPaper: (val: boolean) => void;
  editorFontSize: EditorFontSize;
  setEditorFontSize: (val: EditorFontSize) => void;
  chartStyle: EvolutionChartStyle;
  setChartStyle: (val: EvolutionChartStyle) => void;
  showChartGoalLine: boolean;
  setShowChartGoalLine: (val: boolean) => void;
  devMode: boolean;
  setDevMode: (val: boolean) => void;
  devBypassPaste: boolean;
  setDevBypassPaste: (val: boolean) => void;
  devBypassAiBlock: boolean;
  setDevBypassAiBlock: (val: boolean) => void;
}

const THEME_STORAGE_KEY = "aprova_red_theme";
const REDUCED_MOTION_KEY = "aprova_red_reduced_motion";
const RULED_PAPER_KEY = "aprova_red_ruled_paper";
const EDITOR_FONT_KEY = "aprova_red_editor_font";
const CHART_STYLE_KEY = "aprova_red_chart_style";
const CHART_GOAL_LINE_KEY = "aprova_red_chart_goal_line";
const DEV_MODE_KEY = "aprova_red_dev_mode";
const DEV_BYPASS_PASTE_KEY = "aprova_red_dev_bypass_paste";
const DEV_BYPASS_AI_BLOCK_KEY = "aprova_red_dev_bypass_ai_block";

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyDomTheme(resolved: ResolvedTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.classList.remove("dark", "theme-ios");
  if (resolved === "dark") {
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else if (resolved === "ios") {
    root.classList.add("theme-ios");
    root.style.colorScheme = "light";
  } else {
    root.style.colorScheme = "light";
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark" || saved === "ios" || saved === "system") return saved;
    return "light";
  });

  const [systemTheme, setSystemTheme] = useState<"light" | "dark">(() => getSystemTheme());

  const [reducedMotion, setReducedMotionState] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(REDUCED_MOTION_KEY) === "true";
  });

  const [ruledPaper, setRuledPaperState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem(RULED_PAPER_KEY);
    return saved === null ? true : saved === "true";
  });

  const [editorFontSize, setEditorFontSizeState] = useState<EditorFontSize>(() => {
    if (typeof window === "undefined") return "md";
    const saved = localStorage.getItem(EDITOR_FONT_KEY);
    if (saved === "sm" || saved === "md" || saved === "lg") return saved;
    return "md";
  });

  const [chartStyle, setChartStyleState] = useState<EvolutionChartStyle>(() => {
    if (typeof window === "undefined") return "line";
    const saved = localStorage.getItem(CHART_STYLE_KEY);
    if (saved === "line" || saved === "area" || saved === "bar") return saved;
    return "line";
  });

  const [showChartGoalLine, setShowChartGoalLineState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem(CHART_GOAL_LINE_KEY);
    return saved === null ? true : saved === "true";
  });

  const [devMode, setDevModeState] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return localStorage.getItem(DEV_MODE_KEY) === "true";
  });

  const [devBypassPaste, setDevBypassPasteState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem(DEV_BYPASS_PASTE_KEY);
    return saved === null ? true : saved === "true";
  });

  const [devBypassAiBlock, setDevBypassAiBlockState] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem(DEV_BYPASS_AI_BLOCK_KEY);
    return saved === null ? true : saved === "true";
  });

  const resolvedTheme: ResolvedTheme = theme === "system" ? systemTheme : theme;

  // Escuta mudanças no tema do sistema operacional
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? "dark" : "light");
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  // Sincroniza classe .dark inicial e quando o sistema muda
  useEffect(() => {
    applyDomTheme(resolvedTheme);
  }, [resolvedTheme]);

  // Sincroniza preferência de movimento reduzido no HTML
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (reducedMotion) {
      document.documentElement.setAttribute("data-reduced-motion", "true");
    } else {
      document.documentElement.removeAttribute("data-reduced-motion");
    }
  }, [reducedMotion]);

  const setTheme = useCallback(
    (next: ThemeMode, origin?: ThemeOrigin | React.MouseEvent) => {
      const nextResolved: ResolvedTheme = next === "system" ? getSystemTheme() : next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {}

      if (typeof document === "undefined") {
        setThemeState(next);
        return;
      }

      // Se o tema visual efetivo não muda, apenas atualiza a preferência
      if (nextResolved === resolvedTheme) {
        setThemeState(next);
        applyDomTheme(nextResolved);
        return;
      }

      const prefersReduced =
        reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const docAny = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
      };

      const x =
        origin && typeof origin.clientX === "number" && origin.clientX > 0
          ? origin.clientX
          : window.innerWidth - 48;
      const y =
        origin && typeof origin.clientY === "number" && origin.clientY > 0
          ? origin.clientY
          : 32;

      if (!prefersReduced && typeof docAny.startViewTransition === "function") {
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        document.documentElement.classList.add("vt-theme-active");

        const transition = docAny.startViewTransition(() => {
          flushSync(() => {
            setThemeState(next);
          });
          applyDomTheme(nextResolved);
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 520,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});

        transition.finished
          .finally(() => {
            document.documentElement.classList.remove("vt-theme-active");
          })
          .catch(() => {});
      } else {
        // Fallback suave de interpolação de cores
        document.documentElement.classList.add("theme-transitioning");
        setThemeState(next);
        applyDomTheme(nextResolved);
        window.setTimeout(() => {
          document.documentElement.classList.remove("theme-transitioning");
        }, 420);
      }
    },
    [resolvedTheme, reducedMotion]
  );

  const toggleTheme = useCallback(
    (origin?: ThemeOrigin | React.MouseEvent) => {
      const next: ThemeMode =
        resolvedTheme === "light" ? "dark" : resolvedTheme === "dark" ? "ios" : "light";
      setTheme(next, origin);
    },
    [resolvedTheme, setTheme]
  );

  const setReducedMotion = useCallback((val: boolean) => {
    setReducedMotionState(val);
    try {
      localStorage.setItem(REDUCED_MOTION_KEY, String(val));
    } catch {}
  }, []);

  const setRuledPaper = useCallback((val: boolean) => {
    setRuledPaperState(val);
    try {
      localStorage.setItem(RULED_PAPER_KEY, String(val));
    } catch {}
  }, []);

  const setEditorFontSize = useCallback((val: EditorFontSize) => {
    setEditorFontSizeState(val);
    try {
      localStorage.setItem(EDITOR_FONT_KEY, val);
    } catch {}
  }, []);

  const setChartStyle = useCallback((val: EvolutionChartStyle) => {
    setChartStyleState(val);
    try {
      localStorage.setItem(CHART_STYLE_KEY, val);
    } catch {}
  }, []);

  const setShowChartGoalLine = useCallback((val: boolean) => {
    setShowChartGoalLineState(val);
    try {
      localStorage.setItem(CHART_GOAL_LINE_KEY, String(val));
    } catch {}
  }, []);

  const setDevMode = useCallback((val: boolean) => {
    setDevModeState(val);
    try {
      localStorage.setItem(DEV_MODE_KEY, String(val));
    } catch {}
  }, []);

  const setDevBypassPaste = useCallback((val: boolean) => {
    setDevBypassPasteState(val);
    try {
      localStorage.setItem(DEV_BYPASS_PASTE_KEY, String(val));
    } catch {}
  }, []);

  const setDevBypassAiBlock = useCallback((val: boolean) => {
    setDevBypassAiBlockState(val);
    try {
      localStorage.setItem(DEV_BYPASS_AI_BLOCK_KEY, String(val));
    } catch {}
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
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
    }),
    [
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
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}
