"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, BookOpen, Award, Users, MapPin, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenJoinModal: () => void;
}

export default function Hero({ onOpenJoinModal }: HeroProps) {
  return (
    <section id="hero" className="relative overflow-hidden bg-radial from-emerald-900 via-emerald-950 to-slate-950 text-white pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Decorative background grid and blurs */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#052e16_1px,transparent_1px),linear-gradient(to_bottom,#052e16_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-24 -left-20 w-80 h-80 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-800/60 border border-emerald-500/30 text-amber-300 text-xs sm:text-sm font-medium backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Official Portal of Pankshin Old Boys Association</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-tight text-white">
              Uniting Generations of{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-200">
                Excellence &amp; Brotherhood
              </span>
            </h1>

            <div className="inline-block bg-emerald-900/40 border-l-4 border-amber-400 pl-4 py-2 text-left">
              <p className="text-lg sm:text-xl font-semibold italic text-emerald-200">
                &ldquo;Knowledge is Light&rdquo;
              </p>
              <p className="text-xs uppercase tracking-widest text-amber-400/90 font-medium">
                The Everlasting Creed of Government College Pankshin
              </p>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Welcome to the digital home of alumni from Government College Pankshin. From seasoned industry 
              titans and distinguished academicians to visionary agricpreneurs and public servants, POBA keeps the 
              flame of camaraderie alive while driving landmark interventions for our cherished alma mater.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={onOpenJoinModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all cursor-pointer"
              >
                <Users className="w-4 h-4" />
                Join Alumni Directory
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-emerald-900/80 hover:bg-emerald-800 text-white border border-emerald-700/60 transition-all"
              >
                <BookOpen className="w-4 h-4 text-emerald-300" />
                About Us &amp; History
              </a>

              <a
                href="#leadership"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all"
              >
                <Award className="w-4 h-4 text-amber-400" />
                Executive Team
              </a>
            </div>

            {/* Micro badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                <span>Pankshin &amp; Jos, Plateau State</span>
              </div>
              <span className="text-slate-600">•</span>
              <span>All Graduating Sets Welcome</span>
              <span className="text-slate-600">•</span>
              <span>Global Chapters (Abuja, Lagos, Diaspora)</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md bg-gradient-to-b from-emerald-800/40 via-emerald-900/50 to-emerald-950/80 p-6 sm:p-8 rounded-3xl border border-emerald-600/30 shadow-2xl backdrop-blur-md">
              
              {/* Emblem presentation */}
              <div className="relative mx-auto w-40 h-40 sm:w-48 sm:h-48 rounded-full p-2 bg-gradient-to-tr from-amber-400 via-emerald-600 to-amber-300 shadow-xl">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-white border-4 border-emerald-900">
                  <Image
                    src="/poba-logo.jpg"
                    alt="POBA Official Emblem"
                    fill
                    sizes="(max-width: 640px) 160px, 192px"
                    className="object-contain p-2"
                    priority
                  />
                </div>
              </div>

              <div className="text-center mt-6 space-y-2">
                <h3 className="text-xl font-bold text-white tracking-wide">
                  Pankshin Old Boys Association
                </h3>
                <p className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
                  Motto: Knowledge is Light
                </p>
                <p className="text-xs text-emerald-200/90 leading-relaxed pt-1">
                  Connecting generations of students who passed through the venerable halls of Government College Pankshin.
                </p>
              </div>

              {/* Fast Statistics in Card */}
              <div className="mt-6 grid grid-cols-3 gap-2.5 pt-6 border-t border-emerald-800/60 text-center">
                <div className="bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-700/30">
                  <span className="block text-xl font-black text-amber-400">50+</span>
                  <span className="text-[10px] text-emerald-200">Years Legacy</span>
                </div>
                <div className="bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-700/30">
                  <span className="block text-xl font-black text-amber-400">10k+</span>
                  <span className="text-[10px] text-emerald-200">Old Boys</span>
                </div>
                <div className="bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-700/30">
                  <span className="block text-xl font-black text-amber-400">100%</span>
                  <span className="text-[10px] text-emerald-200">Committed</span>
                </div>
              </div>

              {/* Verified badge */}
              <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-amber-300/90">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Executive Council Duly Constituted</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
