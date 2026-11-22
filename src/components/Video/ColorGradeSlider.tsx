"use client";

import React, { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Sliders, Sparkles, Code2, BrainCircuit } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";

export const ColorGradeSlider: React.FC = () => {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setSliderPos(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  }, []);

  return <section id="color-grade" className="relative z-20 overflow-hidden border-t border-white/10 bg-[#050505] px-6 py-20 sm:px-12 md:px-20 lg:px-28">
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-12 max-w-2xl space-y-4 text-center"><div className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-brand-orange/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-brand-orange backdrop-blur-md"><Sparkles className="h-3.5 w-3.5" /><span>Profile Focus</span></div><h3 className="text-3xl font-black uppercase tracking-tight text-white font-display sm:text-5xl">Areas of <span className="text-gradient-orange">Focus.</span></h3><p className="text-sm font-light leading-relaxed text-neutral-400">{PORTFOLIO_DATA.colorGradeDemo.description}</p></div>
      <div ref={containerRef} onPointerDown={(event) => { isDraggingRef.current = true; event.currentTarget.setPointerCapture(event.pointerId); handleMove(event.clientX); }} onPointerMove={(event) => { if (isDraggingRef.current) handleMove(event.clientX); }} onPointerUp={() => { isDraggingRef.current = false; }} onPointerCancel={() => { isDraggingRef.current = false; }} role="slider" aria-label="Explore profile focus areas" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(sliderPos)} tabIndex={0} onKeyDown={(event) => { if (event.key === "ArrowLeft") setSliderPos((position) => Math.max(0, position - 5)); if (event.key === "ArrowRight") setSliderPos((position) => Math.min(100, position + 5)); }} className="relative h-[320px] w-full touch-none select-none overflow-hidden rounded-2xl border border-white/15 bg-[radial-gradient(ellipse_at_80%_25%,rgba(0,229,255,.18),transparent_55%),linear-gradient(135deg,#10111a,#080808)] shadow-[0_0_50px_rgba(255,77,0,0.12)] sm:h-[480px] md:h-[540px]">
        <div className="absolute inset-0 flex items-center justify-end overflow-hidden px-6 sm:px-12" style={{ background: "radial-gradient(ellipse at 80% 25%, rgba(0,229,255,.15), transparent 55%)" }}><div className="max-w-sm text-right"><BrainCircuit className="ml-auto mb-4 h-10 w-10 text-cyan-300" /><p className="text-xs font-mono uppercase tracking-[.22em] text-cyan-300">{PORTFOLIO_DATA.colorGradeDemo.afterLabel}</p><h4 className="mt-3 text-3xl font-black text-white sm:text-5xl">AI/ML<br /><span className="text-cyan-300">ENTHUSIAST</span></h4></div></div>
        <div className="absolute inset-y-0 left-0 overflow-hidden border-r border-white/10" style={{ width: `${sliderPos}%` }}><div className="flex h-full min-w-[320px] items-center justify-start bg-[radial-gradient(ellipse_at_20%_25%,rgba(255,77,0,.2),transparent_55%),linear-gradient(135deg,#17100f,#080808)] px-6 sm:min-w-[600px] sm:px-12"><div className="max-w-sm"><Code2 className="mb-4 h-10 w-10 text-brand-orange" /><p className="text-xs font-mono uppercase tracking-[.22em] text-brand-orange">{PORTFOLIO_DATA.colorGradeDemo.beforeLabel}</p><h4 className="mt-3 text-3xl font-black text-white sm:text-5xl">PYTHON<br /><span className="text-gradient-orange">DEVELOPER</span></h4></div></div></div>
        <div className="absolute inset-y-0 w-0.5 bg-gradient-to-b from-transparent via-brand-orange to-transparent" style={{ left: `${sliderPos}%` }}><div className="absolute top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-neutral-900/90 text-white shadow-[0_0_20px_#ff4d00] backdrop-blur-md"><Sliders className="h-4 w-4 rotate-90 text-brand-orange" /></div></div>
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between text-[11px] font-mono text-neutral-300"><span className="rounded border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur-sm">DRAG TO EXPLORE</span><span className="hidden rounded border border-white/10 bg-black/60 px-2.5 py-1 backdrop-blur-sm sm:inline-flex">PYTHON · AI/ML</span></div>
      </div>
    </div>
  </section>;
};
