"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { BRAND } from "@/data/bunupData";

interface IntroSequenceProps {
  onDone: () => void;
}

export default function IntroSequence({ onDone }: IntroSequenceProps) {
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("bunup_intro_seen_v2") === "1") {
        onDone();
        return;
      }
      sessionStorage.setItem("bunup_intro_seen_v2", "1");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(true);
  }, [onDone]);

  useEffect(() => {
    if (!visible || !rootRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setVisible(false);
        onDone();
      },
    });
    tlRef.current = tl;

    tl.fromTo(
      logoRef.current,
      { scale: 0.76, opacity: 0, y: 24 },
      { scale: 1, opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }
    )
      .fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.35"
      )
      .fromTo(
        taglineRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" },
        "-=0.25"
      )
      .to(
        logoRef.current,
        { scale: 1.06, duration: 0.45, ease: "sine.inOut" },
        "+=0.3"
      )
      .to(
        rootRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 0.85,
          ease: "power4.inOut",
        },
        "-=0.12"
      );

    return () => {
      tl.kill();
    };
  }, [visible, onDone]);

  const handleSkip = () => {
    tlRef.current?.kill();
    setVisible(false);
    onDone();
  };

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-[#141815] text-[#F7E9A0]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(122,139,122,0.34) 0%, rgba(247,233,160,0.08) 34%, rgba(16,20,17,1) 74%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <div ref={logoRef} className="flex flex-col items-center opacity-0">
          <img
            src={BRAND.logos.cream}
            alt="Bunup emblem"
            className="h-28 w-auto drop-shadow-[0_14px_38px_rgba(247,233,160,0.28)] sm:h-36"
          />
          <span className="mt-4 font-display text-5xl tracking-[0.08em] text-[#F7E9A0] sm:text-7xl">
            BUNUP
          </span>
        </div>

        <div
          ref={lineRef}
          className="my-4 h-[2px] w-44 origin-center bg-gradient-to-r from-transparent via-[#F7E9A0] to-transparent opacity-0"
        />

        <p
          ref={taglineRef}
          className="font-accent text-2xl tracking-wide text-[#F7E9A0]/90 opacity-0 sm:text-3xl"
        >
          {BRAND.primaryTagline}
        </p>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-6 bottom-6 z-20 rounded-full border border-[#F7E9A0]/35 bg-white/5 px-4 py-1.5 text-xs font-bold tracking-widest text-[#F7E9A0]/85 uppercase backdrop-blur-md transition hover:border-[#F7E9A0] hover:bg-white/10"
      >
        Skip Intro
      </button>
    </div>
  );
}
