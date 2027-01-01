"use client";

import { useEffect, useRef } from "react";
import type { TransitionStyle } from "@/data/bunupData";

export interface TransitionPayload {
  id: number;
  primaryColor: string;
  secondaryColor: string;
  style: TransitionStyle;
  direction: 1 | -1;
}

interface LiquidTransitionOverlayProps {
  transition: TransitionPayload | null;
  onMidpoint: () => void;
  onComplete: () => void;
}

interface Droplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
  phase: number;
}

export default function LiquidTransitionOverlay({
  transition,
  onMidpoint,
  onComplete,
}: LiquidTransitionOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const midpointRef = useRef(onMidpoint);
  const completeRef = useRef(onComplete);

  useEffect(() => {
    midpointRef.current = onMidpoint;
    completeRef.current = onComplete;
  }, [onMidpoint, onComplete]);

  useEffect(() => {
    if (!transition) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const isEmber = transition.style === "ember";
    const droplets: Droplet[] = Array.from({ length: isEmber ? 46 : 36 }, (_, i) => ({
      x: Math.random() * w,
      y: isEmber ? h + Math.random() * 140 : h * (0.2 + Math.random() * 0.7),
      vx: (Math.random() - 0.5) * (isEmber ? 180 : 320),
      vy: isEmber ? -(280 + Math.random() * 520) : -(180 + Math.random() * 440),
      r: isEmber ? 2.5 + Math.random() * 7 : 6 + Math.random() * 24,
      color: i % 3 === 0 ? transition.secondaryColor : transition.primaryColor,
      alpha: 0.7 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    const duration = 840;
    const start = performance.now();
    let swapped = false;
    let rafId = 0;

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const drawLiquidWave = (
      progress: number,
      fillColor: string,
      waveAmp: number,
      freq: number,
      phaseOffset: number,
      alpha: number
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = fillColor;
      ctx.beginPath();

      // Sweep up to cover (0..0.5), then sweep up & out (0.5..1)
      let topY: number;
      let bottomY: number;

      if (progress <= 0.5) {
        const p = easeInOutCubic(progress / 0.5);
        topY = h * (1.18 - p * 1.45);
        bottomY = h + 80;
      } else {
        const p = easeInOutCubic((progress - 0.5) / 0.5);
        topY = -120;
        bottomY = h * (1.18 - p * 1.45);
      }

      const steps = 28;
      if (progress <= 0.5) {
        ctx.moveTo(0, bottomY);
        ctx.lineTo(0, topY);
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * w;
          const wave =
            Math.sin((i / steps) * Math.PI * freq + phaseOffset + progress * 10) *
              waveAmp +
            Math.cos((i / steps) * Math.PI * (freq * 1.7) - progress * 8) *
              (waveAmp * 0.45);
          ctx.lineTo(x, topY + wave);
        }
        ctx.lineTo(w, bottomY);
      } else {
        ctx.moveTo(0, topY);
        ctx.lineTo(w, topY);
        ctx.lineTo(w, bottomY);
        for (let i = steps; i >= 0; i--) {
          const x = (i / steps) * w;
          const wave =
            Math.sin((i / steps) * Math.PI * freq + phaseOffset + progress * 10) *
              waveAmp +
            Math.cos((i / steps) * Math.PI * (freq * 1.6) - progress * 9) *
              (waveAmp * 0.42);
          ctx.lineTo(x, bottomY + wave);
        }
      }

      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);

      if (!swapped && progress >= 0.46) {
        swapped = true;
        midpointRef.current();
      }

      ctx.clearRect(0, 0, w, h);

      // Layer 1: Secondary rich splash/smoke curtain
      drawLiquidWave(
        Math.min(1, progress * 1.06),
        transition.secondaryColor,
        isEmber ? 58 : 74,
        isEmber ? 3.2 : 2.6,
        0.8,
        isEmber ? 0.88 : 0.92
      );

      // Layer 2: Primary bold fluid/flame curtain
      drawLiquidWave(
        progress,
        transition.primaryColor,
        isEmber ? 46 : 64,
        isEmber ? 2.4 : 2.1,
        2.1,
        0.96
      );

      // Layer 3: Glossy highlight crest or glowing embers
      const dt = elapsed * 0.001;
      for (const d of droplets) {
        const px = d.x + d.vx * dt + Math.sin(dt * 8 + d.phase) * 18;
        const py = d.y + d.vy * dt + (isEmber ? 0 : 280 * dt * dt);
        const fade = Math.sin(progress * Math.PI);

        ctx.save();
        ctx.globalAlpha = Math.max(0, d.alpha * fade);
        if (isEmber) {
          ctx.shadowBlur = 14;
          ctx.shadowColor = transition.secondaryColor;
        }
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(px, py, d.r * (0.6 + fade * 0.5), 0, Math.PI * 2);
        ctx.fill();

        // Specular highlight dot on liquid droplets
        if (!isEmber && d.r > 10) {
          ctx.fillStyle = "rgba(255,255,255,0.45)";
          ctx.beginPath();
          ctx.arc(px - d.r * 0.28, py - d.r * 0.28, d.r * 0.22, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        completeRef.current();
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [transition]);

  if (!transition) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
