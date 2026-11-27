"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COLLEGE_INFO, EXECUTIVES, Executive } from "@/data/executives";
import { 
  BookOpen, 
  Target, 
  Eye, 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Users, 
  Sparkles,
  Phone,
  Mail,
  GraduationCap,
  MapPin,
  ExternalLink
} from "lucide-react";

interface AboutUsProps {
  onSelectExecutive: (exec: Executive) => void;
}

export default function AboutUs({ onSelectExecutive }: AboutUsProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "leadership" | "values" | "anthem">("overview");

  return (
    <section id="about" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            About Our Association
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Pankshin Old Boys Association (POBA)
          </h2>
          <p className="text-lg text-emerald-800 font-semibold italic">
            &ldquo;Knowledge is Light&rdquo;
          </p>
          <p className="text-slate-600 text-base leading-relaxed">
            Founded on the ideals of scholastic excellence, moral fortitude, and lifelong brotherhood, 
            POBA brings together all generations of Old Boys from Government College Pankshin, Plateau State, Nigeria.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-10 flex flex-wrap justify-center gap-2 border-b border-slate-200 pb-4">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "overview"
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-800/20"
                : "bg-white text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 border border-slate-200"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            History &amp; Overview
          </button>

          <button
            onClick={() => setActiveTab("leadership")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "leadership"
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-800/20"
                : "bg-white text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 border border-slate-200"
            }`}
          >
            <Users className="w-4 h-4" />
            Executive Leadership Details
          </button>

          <button
            onClick={() => setActiveTab("values")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "values"
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-800/20"
                : "bg-white text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 border border-slate-200"
            }`}
          >
            <Target className="w-4 h-4" />
            Mission, Vision &amp; Values
          </button>

          <button
            onClick={() => setActiveTab("anthem")}
            className={`px-5 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === "anthem"
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-800/20"
                : "bg-white text-slate-600 hover:text-emerald-800 hover:bg-emerald-50 border border-slate-200"
            }`}
          >
            <Award className="w-4 h-4" />
            The College Creed &amp; Anthem
          </button>
        </div>

        {/* Tab 1: Overview & History */}
        {activeTab === "overview" && (
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 text-slate-700 leading-relaxed">
              <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-2.5 h-6 bg-emerald-600 rounded-full inline-block" />
                The Pride of Government College Pankshin
              </h3>
              <p>
                Perched amidst the scenic hills and tranquil climate of Pankshin in Plateau State, 
                <strong> Government College Pankshin</strong> was established as a premier citadel of learning. 
                For decades, it has stood as a beacon of academic brilliance, nurturing disciplined minds that have gone 
                on to hold commanding roles in sciences, technology, arts, government, academia, military, and commerce.
              </p>
              <p>
                The <strong>Pankshin Old Boys Association (POBA)</strong> was founded with a singular, noble purpose: 
                to preserve the treasured camaraderie forged during our secondary school years, to safeguard the legacy 
                of our beloved alma mater, and to actively invest in its infrastructural revitalization and academic advancement.
              </p>
              
              <div className="bg-emerald-900 text-white p-5 rounded-2xl shadow-lg space-y-2 border-l-4 border-amber-400">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm uppercase tracking-wide">
                  <Sparkles className="w-4 h-4" />
                  Our Guiding Credo
                </div>
                <p className="text-xl font-bold italic">
                  &ldquo;Knowledge is Light&rdquo;
                </p>
                <p className="text-xs text-emerald-200">
                  Reflected upon our iconic shield with the red pillar of strength and the open book of eternal wisdom, 
                  this motto continues to illuminate the paths of old boys worldwide.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Global Alumni Footprint
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Graduating sets spanning from early decades to the contemporary 2000s sets organized in dynamic chapters.
                  </p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Impactful Giving Back
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Renovations of science labs, provision of solar systems, scholarship grants, and career mentorship for students.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm bg-white p-6 rounded-3xl border border-slate-200 shadow-xl text-center space-y-4">
                <div className="relative w-44 h-44 mx-auto rounded-full overflow-hidden border-4 border-emerald-700 shadow-lg bg-emerald-50">
                  <Image
                    src="/poba-logo.jpg"
                    alt="POBA Logo - Knowledge is Light"
                    fill
                    sizes="176px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900">POBA Crest &amp; Insignia</h4>
                  <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider">
                    Pankshin Old Boys Association
                  </p>
                  <p className="text-xs text-slate-500 mt-2">
                    Featuring the golden shield of honor, the open book of knowledge, the two guiding stars, 
                    and the royal green perimeter.
                  </p>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700 text-left space-y-1.5">
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-500">Institution:</span>
                    <span className="font-bold text-slate-800">Govt. College Pankshin</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-500">Motto:</span>
                    <span className="font-bold text-emerald-700 italic">Knowledge is Light</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium text-slate-500">State:</span>
                    <span className="font-bold text-slate-800">Plateau State, Nigeria</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Executive Leadership Details (Comprehensive details requested) */}
        {activeTab === "leadership" && (
          <div className="mt-10 space-y-8">
            <div className="bg-emerald-900 text-white p-6 rounded-2xl border-l-4 border-amber-400">
              <h3 className="text-xl font-bold">Executive Council Profiles &amp; Details</h3>
              <p className="text-sm text-emerald-200 mt-1">
                Meet the visionary leaders steering the affairs of the Pankshin Old Boys Association (POBA). 
                Click on any executive below to review their full professional profile, achievements, and contact details.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {EXECUTIVES.map((exec) => (
                <div
                  key={exec.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all overflow-hidden flex flex-col"
                >
                  {/* Photo Header */}
                  <div className="relative h-64 w-full bg-slate-900">
                    <Image
                      src={exec.image}
                      alt={exec.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-amber-400 text-emerald-950 font-bold text-xs uppercase tracking-wider">
                        {exec.role}
                      </span>
                      <h4 className="text-lg font-bold text-white mt-1 leading-snug">
                        {exec.name}
                      </h4>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wide">
                        {exec.title}
                      </p>
                      
                      {exec.setOrClass && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200">
                          <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{exec.setOrClass}</span>
                        </div>
                      )}

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {exec.shortBio}
                      </p>

                      {/* Key highlights pill */}
                      {exec.phone && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <Phone className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <span className="font-mono font-semibold">{exec.phone}</span>
                        </div>
                      )}

                      {exec.location && (
                        <div className="flex items-center gap-1.5 text-xs text-slate-600">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{exec.location}</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => onSelectExecutive(exec)}
                      className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Read Complete Bio &amp; Record</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* In-depth details table for fast reading */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <h4 className="text-lg font-bold text-slate-900 border-b pb-3">
                Executive Officers Summary &amp; Portfolios
              </h4>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* President Summary */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Tersoo Aga, PhD</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">President</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-1.5 pt-1">
                    <li>• Lead Partner, Aga Geoscience Consulting</li>
                    <li>• Assoc. Professor, University of Jos</li>
                    <li>• Pioneer Dean of Students Affairs, UAST Ihugh</li>
                    <li>• Chair, NMGS Makurdi Chapter; Member NSEG, COMEG, GSAf</li>
                    <li>• 50+ publications, books, and lead conference papers</li>
                  </ul>
                </div>

                {/* FinSec Summary */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Rambon James Nimkwam</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Financial Secretary</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-1.5 pt-1">
                    <li>• <strong>Set:</strong> 1992 – 1998 Senior Secondary School</li>
                    <li>• <strong>Education:</strong> B.Sc. Eco Edu, University of Jos (2009–2011)</li>
                    <li>• <strong>Primary:</strong> Dadin Kowa Primary School (1986–1992)</li>
                    <li>• <strong>Experience:</strong> CEO Jahnan Venture; Plateau State Coop; Highland Bottling</li>
                    <li>• <strong>Contact:</strong> 08033658311 | jamesrambon07@gmail.com</li>
                    <li>• <strong>Location:</strong> Dadin Kowa Last Gate, Jos (Langtang North LGA)</li>
                  </ul>
                </div>

                {/* Treasurer Summary */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm">Japheth Mafeng Pam</span>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Treasurer</span>
                  </div>
                  <ul className="text-xs text-slate-600 space-y-1.5 pt-1">
                    <li>• <strong>Set:</strong> POBA Set 2004/2005 (Head Boy)</li>
                    <li>• <strong>Discipline:</strong> Studied Forestry Technology</li>
                    <li>• <strong>Profession:</strong> Agricpreneur &amp; Agribusiness Leader</li>
                    <li>• <strong>Phone:</strong> 07039593950</li>
                    <li>• <strong>Location:</strong> Bukuru, Jos, Plateau State, Nigeria</li>
                    <li>• <strong>Role:</strong> Prudent financial management and alumni fund custodian</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Mission, Vision & Values */}
        {activeTab === "values" && (
          <div className="mt-10 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Mission */}
              <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 text-white p-8 rounded-3xl shadow-lg space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-emerald-950 flex items-center justify-center font-bold">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white">Our Mission</h3>
                <p className="text-emerald-100 leading-relaxed text-sm sm:text-base">
                  {COLLEGE_INFO.mission}
                </p>
              </div>

              {/* Vision */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white p-8 rounded-3xl shadow-lg space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white">Our Vision</h3>
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                  {COLLEGE_INFO.vision}
                </p>
              </div>
            </div>

            {/* Core Values Grid */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-6">
                Our Core Pillars &amp; Values
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {COLLEGE_INFO.coreValues.map((val, idx) => (
                  <div
                    key={idx}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow space-y-2.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm">
                      0{idx + 1}
                    </div>
                    <h4 className="text-base font-bold text-slate-900">{val.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: College Anthem & Creed */}
        {activeTab === "anthem" && (
          <div className="mt-10 max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl space-y-6">
            <div className="text-center space-y-2 border-b pb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                School Anthem &amp; Traditions
              </span>
              <h3 className="text-2xl font-black text-slate-900">
                The Song of Government College Pankshin
              </h3>
              <p className="text-emerald-800 font-semibold italic">
                &ldquo;Knowledge is Light&rdquo;
              </p>
            </div>

            <div className="space-y-6 text-center text-slate-700 italic leading-loose text-base">
              <p>
                From the rocky heights of Pankshin town,<br />
                Where disciplined minds are raised and crowned,<br />
                We hoist our banner of green and gold,<br />
                With valiant hearts, courageous and bold.
              </p>
              <p className="font-semibold text-emerald-900">
                Chorus:<br />
                Pankshin College, shine thy light,<br />
                Banish dark and make it bright!<br />
                In truth and wisdom we unite,<br />
                For Knowledge is our Light!
              </p>
              <p>
                Wherever duty calls us near or far,<br />
                Guided by the bright and morning star,<br />
                We stand as brothers proud and true,<br />
                Old Boys forever honoring you!
              </p>
            </div>

            <div className="pt-4 border-t text-center text-xs text-slate-500">
              Sung with pride at all Annual General Meetings, Homecoming Reunions, and Assembly gatherings.
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
