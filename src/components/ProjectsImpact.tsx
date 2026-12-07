"use client";

import React from "react";
import { HeartHandshake, Zap, BookOpen, GraduationCap, Building2, Landmark } from "lucide-react";
import { POBA_BANK_ACCOUNTS } from "@/data/executives";

interface ProjectsImpactProps {
  onOpenDonateModal: () => void;
}

export default function ProjectsImpact({ onOpenDonateModal }: ProjectsImpactProps) {
  const projects = [
    {
      title: "Solar Power Mini-Grid for ICT & Science Labs",
      status: "In Progress",
      completion: 75,
      budget: "₦8,500,000",
      description: "Installation of a 15kVA hybrid solar inverter system to provide 24/7 electricity to the computer center and physics/chemistry laboratories.",
      icon: Zap,
      badge: "Priority Project"
    },
    {
      title: "POBA Annual Merit & Indigent Students Scholarship Scheme",
      status: "Ongoing (Annually)",
      completion: 100,
      budget: "₦4,000,000 / yr",
      description: "Covering tuition, WAEC/NECO examination fees, and textbook stipends for 30 outstanding and underprivileged students across JSS1 to SS3.",
      icon: GraduationCap,
      badge: "Welfare & Education"
    },
    {
      title: "College Library Digitization & Textbook Endowment",
      status: "Phase 1 Complete",
      completion: 60,
      budget: "₦5,200,000",
      description: "Furnishing the school central library with 50 e-reader tablets, high-speed fiber internet, and 1,500 modern STEM and humanities textbooks.",
      icon: BookOpen,
      badge: "Academics"
    },
    {
      title: "Hostel & Dormitory Sanitary Facilities Renovation",
      status: "Planning & Mobilization",
      completion: 35,
      budget: "₦12,000,000",
      description: "Comprehensive overhaul of borehole water reticulation, modern bathroom fittings, and roofing insulation across senior dormitories.",
      icon: Building2,
      badge: "Infrastructure"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-amber-700" />
            Giving Back to Alma Mater
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Key Interventions &amp; Transformative Projects
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Transparently driven by the POBA Executive Council under Dr. Tersoo Aga, our Financial Secretary 
            Rambon James Nimkwam, and our Treasurer Japheth Mafeng Pam.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj, idx) => {
            const Icon = proj.icon;
            return (
              <div
                key={idx}
                className="bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="p-3 rounded-2xl bg-emerald-800 text-white shadow-md">
                      <Icon className="w-6 h-6" />
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                      {proj.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 leading-snug">
                    {proj.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="space-y-2 pt-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-500">Execution Progress</span>
                      <span className="text-emerald-800">{proj.completion}% ({proj.status})</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 rounded-full"
                        style={{ width: `${proj.completion}%` }}
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs border-t border-slate-200/80">
                    <span className="text-slate-500">Project Target Budget:</span>
                    <span className="font-mono font-bold text-slate-900">{proj.budget}</span>
                  </div>
                </div>

                <div className="mt-6 pt-4">
                  <button
                    onClick={onOpenDonateModal}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-900 font-bold text-xs border border-emerald-300 transition-colors shadow-xs cursor-pointer"
                  >
                    <span>Support This Project</span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Accountability Banner */}
        <div className="mt-14 bg-gradient-to-r from-emerald-900 via-emerald-950 to-slate-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h4 className="text-xl font-bold text-white">
                Absolute Financial Transparency &amp; Official First Bank Accounts
              </h4>
              <p className="text-xs sm:text-sm text-emerald-200 max-w-2xl">
                All contributions and project disbursements are audited and managed under the strict joint supervision 
                of the Financial Secretary and Treasurer with quarterly bank statement reconciliations published to the alumni.
              </p>
            </div>
            <button
              onClick={onOpenDonateModal}
              className="shrink-0 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-emerald-950 font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Donate / Pay Annual Dues
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-emerald-800/60">
            {POBA_BANK_ACCOUNTS.map((acct) => (
              <div
                key={acct.id}
                className="bg-emerald-900/50 border border-emerald-700/50 rounded-2xl p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    <Landmark className="w-3.5 h-3.5" />
                    {acct.bankName}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-400 text-emerald-950 text-[10px] font-bold">
                    {acct.currency}
                  </span>
                </div>
                <div className="text-sm font-bold text-white">{acct.accountName}</div>
                <div className="font-mono text-base font-black text-amber-300 tracking-wide">
                  {acct.accountNumber}
                </div>
                <p className="text-[11px] text-emerald-200 leading-relaxed">{acct.purpose}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
