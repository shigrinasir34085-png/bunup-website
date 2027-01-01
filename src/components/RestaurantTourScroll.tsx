"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ShoppingBag, BookOpen } from "lucide-react";
import { BRAND, TOUR_STAGES } from "@/data/bunupData";

interface RestaurantTourScrollProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenMenuCard: () => void;
}

export default function RestaurantTourScroll({
  bagCount,
  onOpenBag,
  onOpenMenuCard,
}: RestaurantTourScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const total = TOUR_STAGES.length;
  // Map 0..1 across 0..(total - 1)
  const scaled = progress * (total - 1);
  const activeIndex = Math.min(total - 1, Math.round(scaled));
  const currentStage = TOUR_STAGES[activeIndex];

  const jumpToStage = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY =
      el.offsetTop + (idx / (total - 1)) * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="tour"
      ref={containerRef}
      className="relative h-[430vh] w-full bg-[#0E120F]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden">
        {/* Stacked Architectural Sequence with Cinematic Camera Motion */}
        <div className="absolute inset-0">
          {TOUR_STAGES.map((stage, idx) => {
            // Smooth crossfade window centered on idx
            const dist = scaled - idx;
            const opacity = Math.max(0, 1 - Math.abs(dist) * 1.15);

            // Tailored cinematic camera transform per stage
            let transform = "scale(1.06)";
            if (stage.cameraMotion === "drone-descent") {
              const s = 1.24 - Math.max(-0.5, Math.min(1, dist)) * 0.16;
              const ty = dist * -26;
              transform = `scale(${s.toFixed(3)}) translate3d(0, ${ty.toFixed(1)}px, 0)`;
            } else if (stage.cameraMotion === "hall-push") {
              const s = 1.04 + (dist + 0.5) * 0.14;
              transform = `scale(${Math.max(1.02, s).toFixed(3)}) translate3d(${(dist * -18).toFixed(1)}px, 0, 0)`;
            } else if (stage.cameraMotion === "stairs-up") {
              // Moving UP the stairs to 2nd floor terrace!
              const ty = 44 - (dist + 0.5) * 76;
              const s = 1.12;
              transform = `scale(${s}) translate3d(0, ${ty.toFixed(1)}px, 0)`;
            } else if (stage.cameraMotion === "drive-pan") {
              const tx = (dist + 0.3) * -42;
              transform = `scale(1.14) translate3d(${tx.toFixed(1)}px, 0, 0)`;
            } else if (stage.cameraMotion === "exterior-stop") {
              // Final grand settle onto the two-story exterior sign
              const s = 1.14 - Math.max(0, 1 - Math.abs(dist)) * 0.11;
              transform = `scale(${s.toFixed(3)})`;
            }

            return (
              <div
                key={stage.id}
                style={{ opacity }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-150 will-change-transform"
              >
                <img
                  src={stage.image}
                  alt={stage.title}
                  style={{ transform }}
                  className="h-full w-full object-cover will-change-transform"
                />
              </div>
            );
          })}

          {/* Editorial dark gradients for crisp readability */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-black/85" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/45" />
        </div>

        {/* Sticky Top Bar */}
        <header className="relative z-20 flex w-full items-center justify-between px-4 pt-4 sm:px-10 sm:pt-6">
          <a href="#tour" className="flex items-center gap-2.5">
            <img
              src={BRAND.logos.cream}
              alt="Bunup"
              className="h-9 w-auto sm:h-11"
            />
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl tracking-[0.06em] text-[#F7E9A0] sm:text-2xl">
                BUNUP
              </span>
              <span className="font-accent text-xs tracking-wide text-[#F7E9A0]/80 sm:text-sm">
                {BRAND.primaryTagline}
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-bold tracking-widest text-white/80 uppercase md:flex">
            <a href="#hero" className="transition hover:text-[#F7E9A0]">
              Interactive Stage
            </a>
            <a href="#bbq-section" className="transition hover:text-[#F7E9A0]">
              BBQ &amp; Steaks
            </a>
            <a href="#menu-section" className="transition hover:text-[#F7E9A0]">
              Menu
            </a>
            <a href="#drinks-section" className="transition hover:text-[#F7E9A0]">
              Drinks
            </a>
            <a href="#contact" className="transition hover:text-[#F7E9A0]">
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenMenuCard}
              className="hidden items-center gap-1.5 rounded-full border border-[#F7E9A0]/35 bg-black/40 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#F7E9A0] uppercase backdrop-blur-md transition hover:bg-[#F7E9A0] hover:text-[#141815] sm:inline-flex"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Card
            </button>
            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-full bg-[#F7E9A0] px-4 py-2 text-xs font-extrabold tracking-wider text-[#141815] uppercase shadow-lg transition hover:scale-105"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Order</span>
              {bagCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#7A8B7A] px-1 text-[10px] font-black text-white">
                  {bagCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {/* Bottom Architectural Storytelling Overlay + Right Progress Rail */}
        <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-6 px-5 pb-8 sm:px-10 sm:pb-12 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-[#F7E9A0] px-3 py-1 text-[10px] font-black tracking-widest text-[#141815] uppercase">
                {currentStage.step} / 05
              </span>
              <span className="text-xs font-bold tracking-[0.22em] text-[#F7E9A0] uppercase">
                {currentStage.tag}
              </span>
            </div>

            <h1 className="mt-3 font-display text-4xl leading-[1.02] tracking-wide text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)] sm:text-6xl">
              {currentStage.title}
            </h1>
            <p className="mt-2 font-accent text-xl font-bold tracking-wide text-[#F7E9A0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-2xl">
              {currentStage.subtitle}
            </p>
            <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] sm:text-sm">
              {currentStage.description}
            </p>
          </div>

          {/* Right Sequence Stepper & Skip Control */}
          <div className="flex flex-row items-center justify-between gap-4 md:flex-col md:items-end">
            <div className="flex items-center gap-2 md:flex-col md:items-end">
              {TOUR_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => jumpToStage(idx)}
                    className={`group flex items-center gap-2 rounded-full px-2.5 py-1 text-left transition ${
                      isActive
                        ? "bg-[#F7E9A0]/20 text-[#F7E9A0]"
                        : "text-white/50 hover:text-white/90"
                    }`}
                  >
                    <span className="hidden text-[10px] font-bold tracking-widest uppercase md:inline">
                      {stage.step} · {stage.tag.split("·")[0].trim()}
                    </span>
                    <span
                      className={`h-2.5 rounded-full transition-all ${
                        isActive
                          ? "w-7 bg-[#F7E9A0]"
                          : "w-2.5 bg-white/40 group-hover:bg-white/80"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#hero"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/45 px-4 py-2 text-[11px] font-bold tracking-widest text-[#F7E9A0] uppercase backdrop-blur-md transition hover:border-[#F7E9A0] hover:bg-[#F7E9A0] hover:text-[#141815]"
              >
                <span>
                  {activeIndex === total - 1
                    ? "Enter Menu Stage"
                    : "Skip to Menu"}
                </span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Progress Hairline */}
        <div className="absolute inset-x-0 bottom-0 z-30 h-1 bg-white/15">
          <div
            className="h-full bg-[#F7E9A0] transition-all duration-100"
            style={{ width: `${Math.max(4, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}
