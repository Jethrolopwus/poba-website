"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, Users, ShieldCheck, HeartHandshake } from "lucide-react";

interface NavbarProps {
  onOpenJoinModal: () => void;
  onOpenDonateModal: () => void;
}

export default function Navbar({ onOpenJoinModal, onOpenDonateModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "About POBA", href: "#about" },
    { name: "Executive Team", href: "#leadership" },
    { name: "Alumni Sets", href: "#sets" },
    { name: "Projects & Impact", href: "#projects" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-emerald-900/10 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-emerald-950 text-emerald-100 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-amber-400">Pankshin Old Boys Association (POBA)</span>
            <span className="text-emerald-400">|</span>
            <span className="italic">Motto: &quot;Knowledge is Light&quot;</span>
          </div>
          <div className="flex items-center gap-5 text-xs text-emerald-200">
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              Secretariat: +234 803 365 8311 / 07039593950
            </span>
            <span className="bg-emerald-900 px-2 py-0.5 rounded text-[11px] text-amber-300 font-medium">
              Plateau State, Nigeria
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Association Name */}
          <Link href="#hero" className="flex items-center gap-3.5 group">
            <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-emerald-700 shadow-md group-hover:scale-105 transition-transform bg-emerald-50">
              <Image
                src="/poba-logo.jpg"
                alt="Pankshin Old Boys Association (POBA) Logo"
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-emerald-900 leading-none">
                P.O.B.A
              </span>
              <span className="text-xs sm:text-sm font-bold text-emerald-700 tracking-wide">
                Pankshin Old Boys Association
              </span>
              <span className="text-[10px] text-amber-600 font-semibold uppercase tracking-wider">
                Government College Pankshin
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenJoinModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-emerald-900 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-xs hover:shadow transition-all"
            >
              <Users className="w-3.5 h-3.5" />
              Join Alumni Directory
            </button>
            <button
              onClick={onOpenDonateModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg shadow-xs hover:shadow transition-all"
            >
              <HeartHandshake className="w-3.5 h-3.5" />
              Give Back / Dues
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenJoinModal}
              className="px-3 py-1.5 text-xs font-semibold text-emerald-950 bg-amber-400 rounded-lg sm:hidden"
            >
              Register
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-emerald-900 hover:bg-emerald-50 focus:outline-hidden"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-900"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJoinModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-emerald-950 bg-amber-400 hover:bg-amber-300 rounded-lg"
            >
              <Users className="w-4 h-4" />
              Join Alumni Directory
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDonateModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg"
            >
              <ShieldCheck className="w-4 h-4" />
              Pay Alumni Dues / Donate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
