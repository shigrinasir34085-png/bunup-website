"use client";

import { useState } from "react";
import { X, Plus, Minus, ShoppingBag, Check, Flame, Sparkles } from "lucide-react";
import type { CategoryKey } from "@/data/bunupData";

export interface CustomizerTarget {
  id: string;
  name: string;
  category: CategoryKey;
  tagline: string;
  description: string;
  price: string;
  image?: string;
  ingredients: string[];
}

export interface BagEntry {
  key: string;
  id: string;
  name: string;
  priceNum: number;
  priceLabel: string;
  image?: string;
  note: string;
  qty: number;
}

interface ItemDrawerProps {
  item: CustomizerTarget | null;
  onClose: () => void;
  onAddToBag: (entry: BagEntry) => void;
}

export function parsePrice(price: string): number {
  const n = parseFloat(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export function ItemDrawer({ item, onClose, onAddToBag }: ItemDrawerProps) {
  const [optionA, setOptionA] = useState(0);
  const [optionB, setOptionB] = useState(0);
  const [qty, setQty] = useState(1);

  if (!item) return null;

  const isDrink = item.category === "drinks";
  const isSteak = item.category === "steaks";

  const groupALabel = isDrink
    ? "Ice Level"
    : isSteak
      ? "Steak Temperature"
      : "Heat Level";
  const groupAOptions = isDrink
    ? ["Regular Ice", "Light Ice", "Extra Crushed Ice"]
    : isSteak
      ? ["Medium Rare", "Medium", "Medium Well"]
      : ["House Classic", "Extra Fiery", "Mild"];

  const groupBLabel = isDrink
    ? "Sweetness"
    : isSteak
      ? "Finishing Butter / Sauce"
      : "House Dip";
  const groupBOptions = isDrink
    ? ["Balanced", "Less Sweet", "Extra Drizzle"]
    : isSteak
      ? ["Garlic-Herb Butter", "Peppercorn Sauce", "Mushroom Demi-Glace"]
      : ["Smoky Pepper Mayo", "Chipotle Aioli", "Garlic Ranch"];

  const handleAdd = () => {
    const note = `${groupAOptions[optionA]} · ${groupBOptions[optionB]}`;
    onAddToBag({
      key: `${item.id}-${note}`,
      id: item.id,
      name: item.name,
      priceNum: parsePrice(item.price),
      priceLabel: item.price,
      image: item.image,
      note,
      qty,
    });
    setQty(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-black/55 backdrop-blur-sm">
      <div
        className="flex h-full w-full max-w-md flex-col justify-between overflow-y-auto bg-[#FAF8F2] p-6 text-[#1A1F1B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7A8B7A]/15 px-3 py-1 text-[10px] font-bold tracking-widest text-[#4D5E4D] uppercase">
              {isDrink ? (
                <Sparkles className="h-3 w-3" />
              ) : (
                <Flame className="h-3 w-3" />
              )}
              Customize Your Order
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close drawer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 transition hover:bg-black/5"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {item.image && (
            <div className="mt-5 flex h-56 items-center justify-center rounded-3xl bg-[#F0ECE0] p-4">
              <img
                src={item.image}
                alt={item.name}
                className="max-h-48 w-auto object-contain drop-shadow-[0_18px_24px_rgba(0,0,0,0.22)]"
              />
            </div>
          )}

          <div className="mt-5 flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#7A8B7A] uppercase">
                {item.tagline}
              </p>
              <h3 className="mt-1 font-display text-2xl font-black text-[#1A1F1B]">
                {item.name}
              </h3>
            </div>
            <span className="font-display text-2xl font-black text-[#1A1F1B]">
              {item.price}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[#1A1F1B]/70">
            {item.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.ingredients.map((ing) => (
              <span
                key={ing}
                className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-[10px] font-semibold text-[#1A1F1B]/80"
              >
                {ing}
              </span>
            ))}
          </div>

          {/* Option Group A */}
          <div className="mt-6">
            <p className="text-xs font-bold tracking-wider text-[#1A1F1B]/75 uppercase">
              {groupALabel}
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {groupAOptions.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setOptionA(idx)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    optionA === idx
                      ? "border-[#1A1F1B] bg-[#1A1F1B] text-[#F7E9A0]"
                      : "border-black/10 bg-white text-[#1A1F1B] hover:border-black/30"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Option Group B */}
          <div className="mt-5">
            <p className="text-xs font-bold tracking-wider text-[#1A1F1B]/75 uppercase">
              {groupBLabel}
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {groupBOptions.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setOptionB(idx)}
                  className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition ${
                    optionB === idx
                      ? "border-[#7A8B7A] bg-[#7A8B7A] text-white"
                      : "border-black/10 bg-white text-[#1A1F1B] hover:border-black/30"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-8 flex items-center gap-3 border-t border-black/10 pt-5">
          <div className="flex items-center gap-2 rounded-full border border-black/12 bg-white px-3 py-2">
            <button
              type="button"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="p-0.5 text-[#1A1F1B]"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-6 text-center text-sm font-black">{qty}</span>
            <button
              type="button"
              onClick={() => setQty((q) => q + 1)}
              className="p-0.5 text-[#1A1F1B]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1A1F1B] px-5 py-3 text-xs font-extrabold tracking-widest text-[#F7E9A0] uppercase transition hover:bg-[#2E3830]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              Add · ${(parsePrice(item.price) * qty).toFixed(2)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface BagDrawerProps {
  open: boolean;
  items: BagEntry[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onClear: () => void;
}

export function BagDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onClear,
}: BagDrawerProps) {
  const [placed, setPlaced] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.priceNum * i.qty, 0);

  const handleCheckout = () => {
    setPlaced(true);
    setTimeout(() => {
      onClear();
      setPlaced(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-[60] flex justify-end bg-black/55 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF8F2] p-6 text-[#1A1F1B] shadow-2xl">
        <div className="flex items-center justify-between border-b border-black/10 pb-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-[#7A8B7A]" />
            <h3 className="font-display text-xl font-black uppercase">
              Your Bunup Bag
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 hover:bg-black/5"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="my-4 flex-1 overflow-y-auto">
          {placed ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#7A8B7A] text-white">
                <Check className="h-8 w-8" />
              </div>
              <h4 className="mt-4 font-display text-2xl font-black">
                Order Sent to the Grill!
              </h4>
              <p className="mt-1 text-sm text-[#1A1F1B]/65">
                Stacking your buns &amp; pouring your chillers fresh.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-lg font-bold text-[#1A1F1B]/70">
                Your bag is empty
              </p>
              <p className="mt-1 text-xs text-[#1A1F1B]/50">
                Explore our signature drinks, flame burgers, or steaks to add
                them here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((entry) => (
                <div
                  key={entry.key}
                  className="flex items-center gap-3 rounded-2xl border border-black/8 bg-white p-3"
                >
                  {entry.image && (
                    <img
                      src={entry.image}
                      alt={entry.name}
                      className="h-14 w-14 shrink-0 rounded-xl bg-[#F4F1E8] object-contain p-1"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate font-display text-sm font-black">
                      {entry.name}
                    </h4>
                    <p className="truncate text-[11px] text-[#1A1F1B]/55">
                      {entry.note}
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-[#7A8B7A]">
                      ${(entry.priceNum * entry.qty).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border border-black/10 px-2 py-1">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.key, -1)}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold">
                      {entry.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(entry.key, 1)}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !placed && (
          <div className="border-t border-black/10 pt-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-[#1A1F1B]/60 uppercase">
                Subtotal
              </span>
              <span className="font-display text-2xl font-black">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-full bg-[#1A1F1B] py-3.5 text-xs font-extrabold tracking-widest text-[#F7E9A0] uppercase transition hover:bg-[#2F3A31]"
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
