"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowLeft, ArrowRight, Flame, Sparkles } from "lucide-react";
import {
  HERO_ITEMS,
  type CategoryKey,
  type HeroItem,
} from "@/data/bunupData";
import WebGLBackdrop from "./WebGLBackdrop";
import LiquidTransitionOverlay, {
  type TransitionPayload,
} from "./LiquidTransitionOverlay";

interface HeroStageProps {
  activeHeroId: string;
  onSelectHeroId: (id: string) => void;
  onExploreItem: (item: HeroItem) => void;
}

type FilterKey = "all" | CategoryKey;

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Signature" },
  { key: "steaks", label: "BBQ & Steaks" },
  { key: "burgers", label: "Menu Items" },
  { key: "drinks", label: "Drinks" },
];

export default function HeroStage({
  activeHeroId,
  onSelectHeroId,
  onExploreItem,
}: HeroStageProps) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [transition, setTransition] = useState<TransitionPayload | null>(null);
  const pendingIdRef = useRef<string | null>(null);
  const transitionIdRef = useRef(0);

  const productRef = useRef<HTMLDivElement | null>(null);
  const bgWordRef = useRef<HTMLDivElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === "all") return HERO_ITEMS;
    return HERO_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  const activeItem = useMemo(() => {
    return (
      HERO_ITEMS.find((item) => item.id === activeHeroId) || HERO_ITEMS[0]
    );
  }, [activeHeroId]);

  const currentIdx = useMemo(() => {
    const idx = visibleItems.findIndex((item) => item.id === activeItem.id);
    return idx >= 0 ? idx : 0;
  }, [visibleItems, activeItem.id]);

  const triggerSwap = useCallback(
    (targetItem: HeroItem, direction: 1 | -1 = 1) => {
      if (targetItem.id === activeItem.id || transition) return;
      pendingIdRef.current = targetItem.id;
      transitionIdRef.current += 1;
      setTransition({
        id: transitionIdRef.current,
        primaryColor: targetItem.ui.splashPrimary,
        secondaryColor: targetItem.ui.splashSecondary,
        style: targetItem.transitionStyle,
        direction,
      });
    },
    [activeItem.id, transition]
  );

  const handleMidpoint = useCallback(() => {
    if (pendingIdRef.current) {
      onSelectHeroId(pendingIdRef.current);
      pendingIdRef.current = null;
    }
  }, [onSelectHeroId]);

  const handleTransitionComplete = useCallback(() => {
    setTransition(null);
  }, []);

  const handleStep = useCallback(
    (dir: 1 | -1) => {
      if (visibleItems.length === 0) return;
      const nextIdx =
        (currentIdx + dir + visibleItems.length) % visibleItems.length;
      triggerSwap(visibleItems[nextIdx], dir);
    },
    [currentIdx, visibleItems, triggerSwap]
  );

  const handleFilterChange = (nextFilter: FilterKey) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === "all"
        ? HERO_ITEMS
        : HERO_ITEMS.filter((item) => item.category === nextFilter);
    if (nextList.length > 0 && !nextList.some((i) => i.id === activeItem.id)) {
      triggerSwap(nextList[0], 1);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleStep(1);
      if (e.key === "ArrowLeft") handleStep(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleStep]);

  // Clean GSAP entrance on item swap
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (productRef.current) {
        gsap.fromTo(
          productRef.current,
          { scale: 0.88, y: 24, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.72, ease: "power3.out" }
        );
      }
      if (bgWordRef.current) {
        gsap.fromTo(
          bgWordRef.current,
          { scale: 1.08, opacity: 0, y: 18 },
          { scale: 1, opacity: 1, y: 0, duration: 0.76, ease: "power3.out" }
        );
      }
      if (leftPanelRef.current) {
        gsap.fromTo(
          leftPanelRef.current.children,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.055,
            ease: "power2.out",
          }
        );
      }
    });
    return () => ctx.revert();
  }, [activeItem.id]);

  // Subtle ambient mouse parallax
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const nx = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      const ny = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
      if (productRef.current) {
        gsap.to(productRef.current, {
          x: nx * -20,
          y: ny * -12,
          rotateZ: nx * 3,
          duration: 0.8,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (bgWordRef.current) {
        gsap.to(bgWordRef.current, {
          x: nx * 24,
          y: ny * 10,
          duration: 1.0,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const isDark = activeItem.isDark;
  const textPrimary = isDark ? "text-[#FAF7EE]" : "text-[#1A1F1B]";
  const textMuted = isDark ? "text-[#FAF7EE]/85" : "text-[#1A1F1B]/80";
  const pillStyle = isDark
    ? "border-white/25 bg-black/30 text-[#FAF7EE]"
    : "border-black/15 bg-white/75 text-[#1A1F1B]";

  const particleOffsets = useMemo(() => {
    return Array.from({ length: activeItem.particles.count }, (_, idx) => {
      const angle = (idx / activeItem.particles.count) * Math.PI * 2 + 0.4;
      const radiusX = 24 + (idx % 3) * 11;
      const radiusY = 18 + ((idx + 1) % 3) * 10;
      const size =
        activeItem.particles.shape === "ember"
          ? 5 + (idx % 4) * 3
          : 8 + (idx % 4) * 5;
      return {
        left: `${50 + Math.cos(angle) * radiusX}%`,
        top: `${48 + Math.sin(angle) * radiusY}%`,
        size,
        delay: `${(idx * 0.42).toFixed(2)}s`,
        duration: `${3.6 + (idx % 4) * 0.9}s`,
      };
    });
  }, [activeItem.particles.count, activeItem.particles.shape]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden py-8 select-none sm:py-10"
    >
      <WebGLBackdrop item={activeItem} />

      <LiquidTransitionOverlay
        transition={transition}
        onMidpoint={handleMidpoint}
        onComplete={handleTransitionComplete}
      />

      {/* Category Switcher Bar */}
      <div className="relative z-30 flex flex-col items-center justify-center gap-2 px-4">
        <p
          className={`font-accent text-base font-bold tracking-wide sm:text-lg ${textPrimary}`}
        >
          Signature Showcase — BBQ, Burgers &amp; Ice-Cold Pours
        </p>
        <div
          className={`inline-flex flex-wrap items-center justify-center gap-1 rounded-full border p-1 backdrop-blur-md ${
            isDark
              ? "border-white/15 bg-black/35"
              : "border-black/10 bg-white/65"
          }`}
        >
          {FILTER_TABS.map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleFilterChange(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase transition-all sm:px-4 ${
                  selected
                    ? isDark
                      ? "bg-[#F7E9A0] text-[#141815] shadow-sm"
                      : "bg-[#1A1F1B] text-[#F7E9A0] shadow-sm"
                    : textMuted
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Stage */}
      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-4 sm:px-10">
        {/* Giant Background Word */}
        <div
          ref={bgWordRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden text-center"
        >
          <span
            className="block font-display text-[22vw] leading-[0.86] tracking-[0.02em] uppercase whitespace-nowrap sm:text-[18vw]"
            style={{ color: activeItem.ui.bgWordColor }}
          >
            {activeItem.bgWord}
          </span>
        </div>

        {/* Floating Atmospheric Particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {particleOffsets.map((p, idx) => (
            <span
              key={`${activeItem.id}-p-${idx}`}
              className="hero-float-particle absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                background:
                  activeItem.particles.shape === "ice"
                    ? "linear-gradient(135deg, rgba(255,255,255,0.85), rgba(14,165,233,0.35))"
                    : activeItem.particles.color,
                borderRadius:
                  activeItem.particles.shape === "ice"
                    ? "3px"
                    : activeItem.particles.shape === "leaf"
                      ? "70% 0 70% 0"
                      : "9999px",
                opacity: activeItem.particles.shape === "ember" ? 0.72 : 0.45,
                filter:
                  activeItem.particles.shape === "ember"
                    ? `blur(0.5px) drop-shadow(0 0 8px ${activeItem.particles.color})`
                    : "blur(0.3px)",
                animationDelay: p.delay,
                animationDuration: p.duration,
              }}
            />
          ))}
        </div>

        {/* Centerpiece Photorealistic Product Cutout (Clean Original Presentation) */}
        <div className="relative z-20 flex items-center justify-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[300px] w-[300px] rounded-full blur-3xl sm:h-[440px] sm:w-[440px]"
            style={{ background: activeItem.ui.glowColor }}
          />
          <div
            ref={productRef}
            className="relative flex items-center justify-center will-change-transform"
          >
            <img
              src={activeItem.image}
              alt={activeItem.name}
              draggable={false}
              className={`hero-levitate object-contain drop-shadow-[0_32px_45px_rgba(0,0,0,0.38)] transition-all duration-300 ${
                activeItem.category === "drinks"
                  ? "h-[44vh] max-h-[580px] w-auto sm:h-[62vh] lg:h-[72vh]"
                  : activeItem.category === "steaks"
                    ? "h-[36vh] max-h-[520px] w-auto sm:h-[52vh] lg:h-[60vh]"
                    : "h-[36vh] max-h-[500px] w-auto sm:h-[50vh] lg:h-[58vh]"
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 h-7 w-44 rounded-full bg-black/35 blur-xl sm:w-64"
            />
          </div>
        </div>

        {/* Left Editorial Info Panel */}
        <div
          ref={leftPanelRef}
          className="relative z-30 mt-5 flex w-full max-w-md flex-col items-start lg:absolute lg:bottom-8 lg:left-10 lg:mt-0 lg:max-w-[365px]"
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-bold tracking-[0.18em] uppercase backdrop-blur-md ${pillStyle}`}
            >
              {activeItem.transitionStyle === "ember" ? (
                <Flame className="h-3 w-3" />
              ) : (
                <Sparkles className="h-3 w-3" />
              )}
              {activeItem.categoryLabel}
            </span>
            <span className={`font-display text-xl ${textPrimary}`}>
              {activeItem.price}
            </span>
          </div>

          <h2
            className={`mt-2.5 font-display text-3xl leading-[1.06] tracking-wide sm:text-4xl ${textPrimary}`}
          >
            {activeItem.name}
          </h2>

          {/* Crystal-clear Times New Roman Subheading */}
          <p
            className={`mt-1.5 font-accent text-base font-bold tracking-wide sm:text-lg ${
              isDark ? "text-[#F7E9A0]" : "text-[#1A1F1B]"
            }`}
          >
            {activeItem.headline}
          </p>

          <p className={`mt-2 text-xs leading-relaxed sm:text-sm ${textMuted}`}>
            {activeItem.description}
          </p>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {activeItem.ingredients.map((ing) => (
              <span
                key={ing}
                className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide backdrop-blur-sm ${pillStyle}`}
              >
                {ing}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onExploreItem(activeItem)}
              className={`rounded-full px-6 py-2.5 text-xs font-extrabold tracking-widest uppercase shadow-lg transition hover:scale-105 ${
                isDark
                  ? "bg-[#F7E9A0] text-[#141815]"
                  : "bg-[#1A1F1B] text-[#F7E9A0]"
              }`}
            >
              Explore &amp; Order
            </button>
            <span className={`text-[11px] font-semibold ${textMuted}`}>
              {activeItem.heatOrChill} · {activeItem.calories}
            </span>
          </div>
        </div>

        {/* Right Vertical Thumbnail Rail & Controls */}
        <div className="relative z-30 mt-6 flex w-full items-center justify-between lg:absolute lg:right-10 lg:bottom-8 lg:mt-0 lg:w-auto lg:flex-col lg:items-end lg:gap-4">
          <div className="no-scrollbar flex max-w-[66vw] items-center gap-2 overflow-x-auto py-1 lg:max-h-[42vh] lg:max-w-none lg:flex-col lg:overflow-y-auto lg:px-1">
            {visibleItems.map((item) => {
              const isSelected = item.id === activeItem.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => triggerSwap(item, 1)}
                  title={item.name}
                  className={`group relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 ${
                    isSelected
                      ? isDark
                        ? "scale-110 border-[#F7E9A0] bg-[#F7E9A0]/20 shadow-[0_0_20px_rgba(247,233,160,0.35)]"
                        : "scale-110 border-[#1A1F1B] bg-white/85 shadow-md"
                      : isDark
                        ? "border-white/15 bg-white/5 opacity-70 hover:opacity-100"
                        : "border-black/10 bg-white/40 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-8 w-8 object-contain transition-transform group-hover:scale-110"
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 lg:flex-col lg:items-end">
            <div className="flex items-baseline gap-1">
              <span
                className={`font-display text-3xl leading-none sm:text-4xl ${textPrimary}`}
              >
                {String(currentIdx + 1).padStart(2, "0")}
              </span>
              <span className={`text-xs font-semibold ${textMuted}`}>
                / {String(visibleItems.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous item"
                onClick={() => handleStep(-1)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${pillStyle}`}
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next item"
                onClick={() => handleStep(1)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-105 ${pillStyle}`}
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
