"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Sparkles, ArrowUpRight, Plus } from "lucide-react";
import { FULL_MENU_ITEMS, type MenuItem } from "@/data/bunupData";

gsap.registerPlugin(ScrollTrigger);

interface MenuShowcaseProps {
  onSelectItem: (item: MenuItem) => void;
  onJumpToHero: (heroId: string) => void;
  onQuickAdd: (item: MenuItem) => void;
}

/**
 * Clean Original Card Presentation in Reshuffled Order:
 * 1. BBQ & Steaks (#bbq-section)
 * 2. Menu Items — Burgers, Wraps & Wings (#menu-section)
 * 3. Signature Drinks (#drinks-section)
 * Subheadings styled clearly in Times New Roman (`font-accent`).
 */
export default function MenuShowcase({
  onSelectItem,
  onJumpToHero,
  onQuickAdd,
}: MenuShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const steaks = FULL_MENU_ITEMS.filter((i) => i.category === "steaks");
  const burgersVisual = FULL_MENU_ITEMS.filter(
    (i) => i.category === "burgers" && i.image
  );
  const burgersSides = FULL_MENU_ITEMS.filter(
    (i) => i.category === "burgers" && !i.image
  );
  const drinks = FULL_MENU_ITEMS.filter((i) => i.category === "drinks");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".menu-reveal-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative bg-[#FAF8F2] py-16 text-[#1A1F1B] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-10">
        {/* Giant Editorial Intro Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-black/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-accent text-xl font-bold text-[#3D4F3D] sm:text-2xl">
              Full Craft Menu — Fire-Kissed &amp; Ice-Cold
            </p>
            <h2 className="mt-1 font-display text-6xl tracking-wide text-[#1A1F1B] sm:text-8xl">
              BUNUP<span className="text-[#7A8B7A]">.</span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#1A1F1B]/75 sm:text-sm">
            Bold buns, fire-kissed steaks, and ice-cold pours crafted fresh to
            order. Click any item to customize or preview it on our full-screen
            stage.
          </p>
        </div>

        {/* ============================================================ */}
        {/* 1. GRILL & BBQ STEAKS                                        */}
        {/* ============================================================ */}
        <div
          id="bbq-section"
          className="mt-14 scroll-mt-24 overflow-hidden rounded-[2rem] bg-[#141815] p-5 text-[#FAF7EE] shadow-2xl sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-7 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 font-accent text-sm font-bold tracking-wider text-[#F7E9A0] uppercase">
                <Flame className="h-3.5 w-3.5" />
                01 · Open-Flame Pitmaster Cuts
              </span>
              <h3 className="mt-1.5 font-display text-4xl tracking-wide text-white uppercase sm:text-5xl">
                GRILL &amp; BBQ STEAKS
              </h3>
            </div>
            <p className="max-w-md font-accent text-lg font-semibold text-[#F7E9A0] sm:text-xl">
              Seared over live hickory flames and plated with steakhouse sides.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {steaks.map((steak) => (
              <article
                key={steak.id}
                className="menu-reveal-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 transition hover:border-[#F7E9A0]/45 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#F7E9A0]/40 bg-[#F7E9A0]/15 px-3 py-1 text-[10px] font-bold tracking-widest text-[#F7E9A0] uppercase">
                    {steak.badge}
                  </span>
                  <span className="font-display text-2xl text-[#F7E9A0]">
                    {steak.price}
                  </span>
                </div>

                <div className="relative my-6 flex h-60 items-center justify-center sm:h-68">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#F7E9A0]/10 blur-3xl transition group-hover:bg-[#EA580C]/20"
                  />
                  {steak.image && (
                    <img
                      src={steak.image}
                      alt={steak.name}
                      loading="lazy"
                      className="relative z-10 max-h-60 w-auto object-contain drop-shadow-[0_24px_34px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                <div>
                  <p className="font-accent text-base font-bold text-[#F7E9A0]">
                    {steak.tagline}
                  </p>
                  <h4 className="mt-1 font-display text-2xl tracking-wide text-white sm:text-3xl">
                    {steak.name}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                    {steak.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {steak.ingredients.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-white/85"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectItem(steak)}
                      className="rounded-full bg-[#F7E9A0] px-5 py-2.5 text-xs font-extrabold tracking-widest text-[#141815] uppercase transition hover:scale-105"
                    >
                      Customize Cut
                    </button>
                    {steak.heroId && (
                      <button
                        type="button"
                        onClick={() => onJumpToHero(steak.heroId!)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:border-[#F7E9A0] hover:text-[#F7E9A0]"
                      >
                        <span>View on Stage</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onQuickAdd(steak)}
                      className="inline-flex items-center gap-1 rounded-full border border-white/25 px-3.5 py-2.5 text-xs font-bold text-[#F7E9A0] transition hover:bg-[#7A8B7A] hover:text-white"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. MENU ITEMS — BURGERS, WRAPS & WINGS                       */}
        {/* ============================================================ */}
        <div id="menu-section" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-accent text-sm font-bold tracking-wider text-[#3D4F3D] uppercase">
                02 · Smashed, Stacked &amp; Crispy
              </span>
              <div className="mt-1 flex items-center gap-3">
                <h3 className="font-display text-3xl tracking-wide uppercase sm:text-5xl">
                  BURGERS, WRAPS &amp; WINGS
                </h3>
                <span className="rounded-full bg-[#7A8B7A]/20 px-3 py-1 text-xs font-bold text-[#2F3E2F]">
                  14 Items
                </span>
              </div>
            </div>
            <span className="font-accent text-base font-bold text-[#3D4F3D] sm:text-lg">
              Toasted Brioche, Crispy Chicken &amp; Smoky Glazes
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {burgersVisual.map((item) => (
              <article
                key={item.id}
                className="menu-reveal-card group flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_8px_28px_rgba(20,24,21,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,24,21,0.1)]"
              >
                <div
                  className="relative flex h-56 items-center justify-center overflow-hidden p-5"
                  style={{ backgroundColor: item.accentBg }}
                >
                  {item.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#7A8B7A] px-3 py-1 text-[10px] font-bold tracking-wider text-white uppercase">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-white/90 px-2.5 py-1 font-display text-sm text-[#1A1F1B] backdrop-blur-sm">
                    {item.price}
                  </span>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-44 w-auto object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.2)] transition-transform duration-500 group-hover:scale-110"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-accent text-sm font-bold text-[#3D4F3D]">
                      {item.tagline}
                    </p>
                    <h4 className="mt-1 font-display text-xl tracking-wide text-[#1A1F1B]">
                      {item.name}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#1A1F1B]/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="flex-1 rounded-full bg-[#1A1F1B] px-4 py-2 text-xs font-bold tracking-wider text-[#F7E9A0] uppercase transition hover:bg-[#2F3A31]"
                    >
                      Explore
                    </button>
                    {item.heroId && (
                      <button
                        type="button"
                        title="View on Stage"
                        onClick={() => onJumpToHero(item.heroId!)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-[#1A1F1B] transition hover:bg-[#F7E9A0]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Quick add to order"
                      onClick={() => onQuickAdd(item)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-[#1A1F1B] transition hover:bg-[#7A8B7A] hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Sides & More Cravings (Items #11 - #14) */}
          <div className="mt-10 rounded-3xl border border-black/8 bg-[#F2EFE5] p-5 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#3D4F3D]" />
              <h4 className="font-display text-xl tracking-wide uppercase">
                More House Cravings &amp; Crispy Sides
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {burgersSides.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-black/6 bg-white/85 p-4 transition hover:bg-white"
                >
                  <div>
                    <p className="font-accent text-xs font-bold text-[#3D4F3D]">
                      {item.tagline}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <h5 className="font-display text-lg text-[#1A1F1B]">
                        {item.name}
                      </h5>
                      {item.badge && (
                        <span className="rounded-full bg-[#F7E9A0] px-2 py-0.5 text-[10px] font-bold text-[#1A1F1B] uppercase">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#1A1F1B]/70">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <span className="font-display text-lg text-[#1A1F1B]">
                      {item.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="rounded-full bg-[#1A1F1B] px-3.5 py-1.5 text-[10px] font-bold tracking-wider text-[#F7E9A0] uppercase transition hover:bg-[#7A8B7A] hover:text-white"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. SIGNATURE DRINKS                                          */}
        {/* ============================================================ */}
        <div id="drinks-section" className="mt-20 scroll-mt-24">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-accent text-sm font-bold tracking-wider text-[#3D4F3D] uppercase">
                03 · Ice-Cold Handcrafted Blends
              </span>
              <div className="mt-1 flex items-center gap-3">
                <h3 className="font-display text-3xl tracking-wide uppercase sm:text-5xl">
                  SIGNATURE DRINKS
                </h3>
                <span className="rounded-full bg-[#7A8B7A]/20 px-3 py-1 text-xs font-bold text-[#2F3E2F]">
                  7 Blends
                </span>
              </div>
            </div>
            <span className="font-accent text-base font-bold text-[#3D4F3D] sm:text-lg">
              Sparkling Coolers, Slushes &amp; Velvet Cold Brew
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {drinks.map((item) => (
              <article
                key={item.id}
                className="menu-reveal-card group flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_8px_28px_rgba(20,24,21,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,24,21,0.1)]"
              >
                <div
                  className="relative flex h-64 items-center justify-center overflow-hidden p-5"
                  style={{ backgroundColor: item.accentBg }}
                >
                  {item.badge && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1A1F1B] px-3 py-1 text-[10px] font-bold tracking-wider text-[#F7E9A0] uppercase">
                      {item.badge}
                    </span>
                  )}
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-white/90 px-2.5 py-1 font-display text-sm text-[#1A1F1B] backdrop-blur-sm">
                    {item.price}
                  </span>
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-52 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.18)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-2"
                    />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-accent text-sm font-bold text-[#3D4F3D]">
                      {item.tagline}
                    </p>
                    <h4 className="mt-1 font-display text-xl tracking-wide text-[#1A1F1B]">
                      {item.name}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#1A1F1B]/70">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item)}
                      className="flex-1 rounded-full bg-[#1A1F1B] px-4 py-2 text-xs font-bold tracking-wider text-[#F7E9A0] uppercase transition hover:bg-[#2F3A31]"
                    >
                      Explore
                    </button>
                    {item.heroId && (
                      <button
                        type="button"
                        title="View on Stage"
                        onClick={() => onJumpToHero(item.heroId!)}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-[#1A1F1B] transition hover:bg-[#F7E9A0]"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    )}
                    <button
                      type="button"
                      title="Quick add to order"
                      onClick={() => onQuickAdd(item)}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-[#1A1F1B] transition hover:bg-[#7A8B7A] hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
