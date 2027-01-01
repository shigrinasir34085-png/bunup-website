"use client";

import { useCallback, useState } from "react";
import { X, BookOpen, ArrowUp, Mail, User, Clock, Car, Utensils } from "lucide-react";
import { BRAND, HERO_ITEMS, type HeroItem, type MenuItem } from "@/data/bunupData";
import IntroSequence from "@/components/IntroSequence";
import RestaurantTourScroll from "@/components/RestaurantTourScroll";
import HeroStage from "@/components/HeroStage";
import MenuShowcase from "@/components/MenuShowcase";
import {
  BagDrawer,
  ItemDrawer,
  parsePrice,
  type BagEntry,
  type CustomizerTarget,
} from "@/components/ItemDrawer";

export default function HomePage() {
  const [activeHeroId, setActiveHeroId] = useState<string>(HERO_ITEMS[0].id);
  const [introDone, setIntroDone] = useState(false);
  const [drawerItem, setDrawerItem] = useState<CustomizerTarget | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [bag, setBag] = useState<BagEntry[]>([]);
  const [menuCardOpen, setMenuCardOpen] = useState(false);

  const handleIntroDone = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handleExploreHero = useCallback((item: HeroItem) => {
    setDrawerItem({
      id: item.id,
      name: item.name,
      category: item.category,
      tagline: item.headline,
      description: item.description,
      price: item.price,
      image: item.image,
      ingredients: item.ingredients,
    });
  }, []);

  const handleSelectMenu = useCallback((item: MenuItem) => {
    setDrawerItem({
      id: item.id,
      name: item.name,
      category: item.category,
      tagline: item.tagline,
      description: item.description,
      price: item.price,
      image: item.image,
      ingredients: item.ingredients,
    });
  }, []);

  const handleJumpToHero = useCallback((heroId: string) => {
    setActiveHeroId(heroId);
    const heroEl = document.getElementById("hero");
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleAddToBag = useCallback((entry: BagEntry) => {
    setBag((prev) => {
      const existing = prev.find((i) => i.key === entry.key);
      if (existing) {
        return prev.map((i) =>
          i.key === entry.key ? { ...i, qty: i.qty + entry.qty } : i
        );
      }
      return [...prev, entry];
    });
  }, []);

  const handleQuickAdd = useCallback(
    (item: MenuItem) => {
      handleAddToBag({
        key: `${item.id}-standard`,
        id: item.id,
        name: item.name,
        priceNum: parsePrice(item.price),
        priceLabel: item.price,
        image: item.image,
        note: item.sauce ? `With ${item.sauce.name}` : "House Standard",
        qty: 1,
      });
      setBagOpen(true);
    },
    [handleAddToBag]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  const bagCount = bag.reduce((acc, item) => acc + item.qty, 0);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      {/* 1. Opening Brand Intro */}
      {!introDone && <IntroSequence onDone={handleIntroDone} />}

      {/* 2. Scroll-Driven Cinematic Restaurant Tour:
             Drone -> Dining Hall & Kitchen -> Stairs up to 2nd Floor -> Drive-Through -> Stop at Exterior */}
      <RestaurantTourScroll
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenMenuCard={() => setMenuCardOpen(true)}
      />

      {/* 3. Interactive Multi-Category WebGL 3D Stage (BBQ -> Burgers -> Drinks) */}
      <HeroStage
        activeHeroId={activeHeroId}
        onSelectHeroId={setActiveHeroId}
        onExploreItem={handleExploreHero}
      />

      {/* 4. Full Craft Menu Showcase (1. BBQ & Steaks -> 2. Menu Items -> 3. Drinks) */}
      <MenuShowcase
        onSelectItem={handleSelectMenu}
        onJumpToHero={handleJumpToHero}
        onQuickAdd={handleQuickAdd}
      />

      {/* 5. Contact & Footer Section (Nasir Ahmed) */}
      <footer
        id="contact"
        className="border-t border-white/10 bg-[#0F1210] py-16 text-[#FAF7EE] sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-4">
                <img
                  src={BRAND.logos.cream}
                  alt="Bunup logo"
                  className="h-16 w-auto"
                />
                <div>
                  <p className="font-display text-3xl tracking-[0.08em] text-[#F7E9A0]">
                    BUNUP
                  </p>
                  <p className="font-accent text-xl text-[#F7E9A0]/80">
                    {BRAND.primaryTagline}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/60 sm:text-sm">
                {BRAND.secondaryTagline} Two stories of open-flame dining,
                rooftop sky terrace seating, and express drive-through.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-xs text-white/75">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#F7E9A0]" /> 11 AM – 2 AM
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  <Utensils className="h-3.5 w-3.5 text-[#F7E9A0]" /> Rooftop Terrace
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                  <Car className="h-3.5 w-3.5 text-[#F7E9A0]" /> Drive-Through
                </span>
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="rounded-3xl border border-[#F7E9A0]/25 bg-white/[0.04] p-6 lg:col-span-4">
              <p className="text-[10px] font-bold tracking-[0.24em] text-[#7A8B7A] uppercase">
                Direct Contact
              </p>
              <h3 className="mt-1 font-display text-2xl tracking-wide text-[#F7E9A0]">
                GET IN TOUCH
              </h3>
              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7A8B7A]/25 text-[#F7E9A0]">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest text-white/50 uppercase">
                      {BRAND.contact.role}
                    </p>
                    <p className="font-display text-lg text-white">
                      {BRAND.contact.name}
                    </p>
                  </div>
                </div>

                <a
                  href={`mailto:${BRAND.contact.email}`}
                  className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-black/30 p-3 transition hover:border-[#F7E9A0]/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F7E9A0] text-[#141815]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] tracking-widest text-white/50 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-bold text-[#F7E9A0] group-hover:underline">
                      {BRAND.contact.email}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-3 lg:items-end">
              <div className="flex flex-wrap gap-3 lg:flex-col lg:items-end">
                <button
                  type="button"
                  onClick={() => setMenuCardOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#F7E9A0]/40 px-5 py-2.5 text-xs font-bold tracking-wider text-[#F7E9A0] uppercase transition hover:bg-[#F7E9A0] hover:text-[#141815]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Official Menu Card
                </button>
                <a
                  href="#tour"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-5 py-2.5 text-xs font-bold tracking-wider text-white/80 uppercase transition hover:border-white/40 hover:text-white"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Replay Tour
                </a>
              </div>

              <p className="text-xs text-white/40">
                © {new Date().getFullYear()} Bunup · {BRAND.contact.name}
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Item Customization Drawer */}
      <ItemDrawer
        item={drawerItem}
        onClose={() => setDrawerItem(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Order Bag Drawer */}
      <BagDrawer
        open={bagOpen}
        items={bag}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => setBag([])}
      />

      {/* Official Three-Column Menu Card Modal */}
      {menuCardOpen && (
        <div
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setMenuCardOpen(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-3xl overflow-auto rounded-3xl border border-white/15 bg-[#141815] p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setMenuCardOpen(false)}
              aria-label="Close menu card"
              className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-[#F7E9A0] backdrop-blur-md transition hover:scale-105"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={BRAND.menuCard}
              alt="Bunup Official Three-Column Menu Card"
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      )}
    </main>
  );
}
