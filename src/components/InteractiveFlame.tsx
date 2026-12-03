import React, { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

let sharedAudioCtx: AudioContext | null = null;

/**
 * Sintetiza um som realista e orgânico de chama acendendo + estalo de brasa (Web Audio API),
 * sem depender de arquivos externos nem rede.
 */
export function playFireSound() {
  if (typeof window === "undefined") return;

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    const ctx = sharedAudioCtx;
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;

    // 1. Sopro quente da labareda ("Fwoosh!")
    const duration = 0.44;
    const sampleRate = ctx.sampleRate;
    const bufferSize = Math.floor(sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, sampleRate);
    const output = noiseBuffer.getChannelData(0);

    // Ruído rosa suave (mais encorpado e natural que ruído branco puro)
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.16;
    }

    const whooshSource = ctx.createBufferSource();
    whooshSource.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = "bandpass";
    bandpass.Q.setValueAtTime(1.15, now);
    bandpass.frequency.setValueAtTime(170, now);
    bandpass.frequency.exponentialRampToValueAtTime(760, now + 0.075);
    bandpass.frequency.exponentialRampToValueAtTime(210, now + duration);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.001, now);
    whooshGain.gain.linearRampToValueAtTime(0.55, now + 0.045);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    whooshSource.connect(bandpass);
    bandpass.connect(whooshGain);
    whooshGain.connect(ctx.destination);

    whooshSource.start(now);
    whooshSource.stop(now + duration);

    // 2. Corpo grave da combustão inicial
    const lowOsc = ctx.createOscillator();
    lowOsc.type = "triangle";
    lowOsc.frequency.setValueAtTime(125, now);
    lowOsc.frequency.exponentialRampToValueAtTime(48, now + 0.19);

    const lowGain = ctx.createGain();
    lowGain.gain.setValueAtTime(0.001, now);
    lowGain.gain.linearRampToValueAtTime(0.22, now + 0.02);
    lowGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    lowOsc.connect(lowGain);
    lowGain.connect(ctx.destination);
    lowOsc.start(now);
    lowOsc.stop(now + 0.21);

    // 3. Estalos rápidos de fagulha/lenha ("crackles")
    const crackleTimes = [0.055, 0.125, 0.195, 0.285, 0.355];
    crackleTimes.forEach((offset) => {
      const snapLen = Math.floor(sampleRate * 0.012);
      const snapBuf = ctx.createBuffer(1, snapLen, sampleRate);
      const snapData = snapBuf.getChannelData(0);
      for (let i = 0; i < snapLen; i++) {
        snapData[i] = (Math.random() * 2 - 1) * Math.exp(-i / (snapLen * 0.28));
      }

      const snapSrc = ctx.createBufferSource();
      snapSrc.buffer = snapBuf;

      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(1800 + Math.random() * 1400, now + offset);

      const snapGain = ctx.createGain();
      snapGain.gain.setValueAtTime(0.18 + Math.random() * 0.14, now + offset);
      snapGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.012);

      snapSrc.connect(hp);
      hp.connect(snapGain);
      snapGain.connect(ctx.destination);

      snapSrc.start(now + offset);
      snapSrc.stop(now + offset + 0.014);
    });
  } catch {
    // Ignora silenciosamente se áudio estiver bloqueado pelo dispositivo
  }
}

interface EmberSpark {
  id: number;
  dx: number;
  dy: number;
  color: string;
}

interface InteractiveFlameProps {
  size?: "sm" | "md" | "lg" | undefined;
  active?: boolean | undefined;
  triggerKey?: number | undefined;
  className?: string | undefined;
  onIgnite?: (() => void) | undefined;
}

export function InteractiveFlame({
  size = "sm",
  active = true,
  triggerKey = 0,
  className,
  onIgnite,
}: InteractiveFlameProps) {
  const [bursting, setBursting] = useState(false);
  const [sparks, setSparks] = useState<EmberSpark[]>([]);
  const sparkIdRef = useRef(0);

  const runBurstVisualAndSound = useCallback(() => {
    playFireSound();
    setBursting(false);
    window.requestAnimationFrame(() => {
      setBursting(true);
    });

    const colors = ["#fb923c", "#facc15", "#f97316", "#fde047", "#ef4444"];
    const newSparks: EmberSpark[] = Array.from({ length: 6 }).map((_, idx) => {
      sparkIdRef.current += 1;
      const angleSpread = (idx - 2.5) * 7 + (Math.random() * 6 - 3);
      return {
        id: sparkIdRef.current,
        dx: Math.round(angleSpread),
        dy: -Math.round(16 + Math.random() * 14),
        color: colors[idx % colors.length] ?? "#fb923c",
      };
    });

    setSparks(newSparks);
    onIgnite?.();

    window.setTimeout(() => {
      setBursting(false);
    }, 600);

    window.setTimeout(() => {
      setSparks([]);
    }, 680);
  }, [onIgnite]);

  useEffect(() => {
    if (triggerKey > 0) {
      runBurstVisualAndSound();
    }
  }, [triggerKey, runBurstVisualAndSound]);

  const triggerFire = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      runBurstVisualAndSound();
    },
    [runBurstVisualAndSound]
  );

  const containerSizes = {
    sm: "size-7 rounded-xl",
    md: "size-9 rounded-xl",
    lg: "size-12 rounded-2xl",
  };

  const svgSizes = {
    sm: "size-4",
    md: "size-5",
    lg: "size-7",
  };

  return (
    <button
      type="button"
      onClick={triggerFire}
      title="Clique para atiçar a chama!"
      aria-label="Atiçar chama de sequência"
      className={cn(
        "relative inline-grid shrink-0 place-items-center cursor-pointer select-none transition-all duration-200",
        active || bursting
          ? "bg-gradient-to-br from-amber-500/20 via-orange-500/18 to-red-500/15 ring-1 ring-amber-500/30 shadow-xs shadow-orange-500/20 hover:ring-amber-500/55 hover:shadow-md hover:shadow-orange-500/25"
          : "bg-amber-500/12 ring-1 ring-amber-500/20 hover:bg-amber-500/20",
        containerSizes[size],
        className
      )}
    >
      {/* Brilho pulsante quente ao fundo */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300",
          bursting ? "opacity-100 bg-orange-500/25 blur-[4px]" : "opacity-55"
        )}
      />

      {/* Fagulhas voando ao clicar */}
      {sparks.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          style={
            {
              "--ember-x": `${s.dx}px`,
              "--ember-y": `${s.dy}px`,
              backgroundColor: s.color,
            } as React.CSSProperties
          }
          className="animate-ember-spark pointer-events-none absolute size-1.5 rounded-full shadow-xs"
        />
      ))}

      {/* SVG de chama viva em 3 camadas */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn(
          "relative z-10 overflow-visible",
          svgSizes[size],
          bursting && "animate-flame-burst"
        )}
      >
        {/* Camada externa laranja-avermelhada */}
        <path
          d="M12.4 2.2C12.7 5.3 10.2 7.2 9.8 9.6C9.5 11.1 10.4 12.2 11.4 12.5C11.1 11.1 12.1 9.6 13.5 8.6C15.9 10.5 17.5 13.1 17.1 16.1C16.7 19.3 14.1 21.6 11.1 21.6C7.8 21.6 5.3 19.1 5.3 15.6C5.3 11.9 7.8 9.2 9.4 6.8C10.6 5.1 11.6 3.7 12.4 2.2Z"
          fill="url(#flameOuterGrad)"
          className="animate-flame-outer"
        />
        {/* Camada intermediária âmbar */}
        <path
          d="M11.8 7.8C12.2 9.8 10.6 11.1 10.5 12.8C10.4 13.8 11.1 14.5 11.8 14.7C11.7 13.8 12.3 12.9 13.2 12.3C14.6 13.6 15.3 15.2 15 17C14.7 18.9 13.1 20.3 11.2 20.3C9.2 20.3 7.7 18.8 7.7 16.6C7.7 14.3 9.3 12.5 10.4 10.8C11.1 9.8 11.5 8.8 11.8 7.8Z"
          fill="url(#flameMidGrad)"
          className="animate-flame-inner"
        />
        {/* Núcleo incandescente dourado-claro */}
        <path
          d="M11.4 13.4C12.4 14.5 13.2 15.8 12.9 17.3C12.7 18.5 11.8 19.3 10.8 19.3C9.7 19.3 8.9 18.4 8.9 17.2C8.9 15.7 10.1 14.5 11.4 13.4Z"
          fill="#FEF08A"
          className="animate-flame-inner"
        />
        <defs>
          <linearGradient id="flameOuterGrad" x1="11.2" y1="2.2" x2="11.2" y2="21.6" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FB923C" />
            <stop offset="0.55" stopColor="#F97316" />
            <stop offset="1" stopColor="#DC2626" />
          </linearGradient>
          <linearGradient id="flameMidGrad" x1="11.4" y1="7.8" x2="11.4" y2="20.3" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDE047" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
      </svg>
    </button>
  );
}
