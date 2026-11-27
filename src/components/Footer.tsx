"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, Heart, ShieldCheck, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-emerald-950">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 bg-white">
                <Image
                  src="/poba-logo.jpg"
                  alt="POBA Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">P.O.B.A</h3>
                <p className="text-xs text-amber-400 font-bold uppercase tracking-wider">
                  Pankshin Old Boys Association
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Uniting alumni of Government College Pankshin, Plateau State, Nigeria. 
              Committed to lifelong fraternity, leadership excellence, and the continuous enhancement of our alma mater.
            </p>

            <div className="pt-2 text-xs text-emerald-300 font-semibold italic">
              &ldquo;Knowledge is Light&rdquo;
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-amber-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors">About POBA</a>
              </li>
              <li>
                <a href="#leadership" className="hover:text-amber-400 transition-colors">Executive Team</a>
              </li>
              <li>
                <a href="#sets" className="hover:text-amber-400 transition-colors">Alumni Sets</a>
              </li>
              <li>
                <a href="#projects" className="hover:text-amber-400 transition-colors">Projects &amp; Impact</a>
              </li>
              <li>
                <a href="#events" className="hover:text-amber-400 transition-colors">Events &amp; Reunions</a>
              </li>
            </ul>
          </div>

          {/* Executive Leadership Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Executive Directory
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="border-b border-slate-900 pb-2">
                <span className="font-semibold text-slate-200 block">Tersoo Aga, PhD</span>
                <span className="text-[11px] text-amber-400">National President</span>
              </li>
              <li className="border-b border-slate-900 pb-2">
                <span className="font-semibold text-slate-200 block">Rambon James Nimkwam</span>
                <span className="text-[11px] text-emerald-400 block">Financial Secretary (Set 1992-1998)</span>
                <span className="font-mono text-[11px] text-slate-300 block">Tel: 08033658311</span>
                <span className="text-[10px] text-slate-400">No. 6t Dadin Kowa Last Gate, Jos</span>
              </li>
              <li>
                <span className="font-semibold text-slate-200 block">Japheth Mafeng Pam</span>
                <span className="text-[11px] text-emerald-400 block">Treasurer (Set 2004/2005 Head Boy)</span>
                <span className="font-mono text-[11px] text-slate-300 block">Tel: 07039593950</span>
                <span className="text-[10px] text-slate-400">Bukuru, Jos, Plateau State</span>
              </li>
            </ul>
          </div>

          {/* Secretariat & College */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              National Secretariat
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Government College Pankshin, Plateau State, Nigeria</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Jos Liaison Secretariat: Dadin Kowa / Bukuru, Jos</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">08033658311 / 07039593950</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="font-mono">jamesrambon07@gmail.com</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs text-slate-300 border border-slate-800 transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>
            &copy; 2026 Pankshin Old Boys Association (POBA). All rights reserved.
          </p>
          <p className="flex items-center justify-center gap-1">
            Government College Pankshin &bull; <span className="text-amber-400 font-semibold italic">&ldquo;Knowledge is Light&rdquo;</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
