"use client";

import React from "react";
import Image from "next/image";
import { Executive } from "@/data/executives";
import { 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Award, 
  FileCheck,
  CheckCircle2,
  BookOpen
} from "lucide-react";

interface ExecutiveModalProps {
  executive: Executive | null;
  onClose: () => void;
}

export default function ExecutiveModal({ executive, onClose }: ExecutiveModalProps) {
  if (!executive) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-emerald-950 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-md bg-amber-400 text-emerald-950 text-xs font-bold uppercase tracking-wider">
              {executive.role}
            </span>
            <span className="text-xs text-emerald-200 hidden sm:inline">
              Pankshin Old Boys Association (POBA)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-emerald-850 text-emerald-200 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Profile Hero Inside Modal */}
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left border-b border-slate-100 pb-6">
            <div className="relative w-36 h-36 rounded-2xl overflow-hidden border-4 border-amber-400 shadow-lg shrink-0 bg-slate-900">
              <Image
                src={executive.image}
                alt={executive.name}
                fill
                sizes="144px"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-black text-slate-900">{executive.name}</h3>
              <p className="text-sm font-bold text-emerald-800">{executive.title}</p>
              <p className="text-xs text-slate-500 italic max-w-lg">{executive.tagline}</p>

              {/* Fast Badges */}
              <div className="flex flex-wrap gap-2 pt-1 justify-center sm:justify-start">
                {executive.setOrClass && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-semibold">
                    <GraduationCap className="w-3.5 h-3.5" />
                    {executive.setOrClass}
                  </span>
                )}
                {executive.location && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {executive.location}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Contact Strip */}
          {(executive.phone || executive.email) && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-wrap gap-4 items-center justify-between text-xs">
              {executive.phone && (
                <div className="flex items-center gap-2 text-slate-800">
                  <Phone className="w-4 h-4 text-emerald-700" />
                  <span className="font-semibold text-slate-600">Telephone:</span>
                  <a href={`tel:${executive.phone}`} className="font-mono font-bold text-emerald-900 hover:underline">
                    {executive.phone}
                  </a>
                </div>
              )}
              {executive.email && (
                <div className="flex items-center gap-2 text-slate-800">
                  <Mail className="w-4 h-4 text-emerald-700" />
                  <span className="font-semibold text-slate-600">Email:</span>
                  <a href={`mailto:${executive.email}`} className="font-medium text-emerald-900 hover:underline">
                    {executive.email}
                  </a>
                </div>
              )}
            </div>
          )}

          {/* Detailed Biography Content */}
          <div className="space-y-3">
            <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-emerald-700" />
              Biographical Profile &amp; Background
            </h4>
            <div className="space-y-3 text-sm text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-200">
              {executive.fullBio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Specific sections: Qualifications for FinSec */}
          {executive.qualifications && (
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-emerald-700" />
                Qualifications Obtained with Dates
              </h4>
              <div className="grid grid-cols-1 gap-2.5">
                {executive.qualifications.map((q, idx) => (
                  <div key={idx} className="p-3.5 bg-white border border-slate-200 rounded-xl flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900 text-sm block">{q.qualification}</span>
                      <span className="text-xs text-emerald-800 font-semibold">{q.institution}</span>
                      <span className="text-xs text-slate-500 block">{q.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Experiences */}
          {executive.experiences && (
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-700" />
                Professional Working Experience
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {executive.experiences.map((exp, idx) => (
                  <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{exp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Referees */}
          {executive.referees && (
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-700" />
                Referees &amp; Endorsements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {executive.referees.map((ref, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                    <span className="font-bold text-slate-900 block">{ref.name}</span>
                    <span className="text-slate-600 block">{ref.title}</span>
                    <span className="font-mono text-emerald-800 font-bold block pt-1">{ref.phone}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Attributes or Achievements */}
          {executive.achievements && (
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-700" />
                Honours, Memberships &amp; Achievements
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {executive.achievements.map((item, idx) => (
                  <div key={idx} className="p-2.5 bg-amber-50 text-slate-900 rounded-xl text-xs font-semibold flex items-center gap-2 border border-amber-200">
                    <Award className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {executive.keyAttributes && (
            <div className="space-y-3">
              <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Key Leadership Attributes &amp; Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {executive.keyAttributes.map((attr, idx) => (
                  <div key={idx} className="p-2.5 bg-emerald-50 text-emerald-950 rounded-xl text-xs font-semibold flex items-center gap-2 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                    <span>{attr}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}
