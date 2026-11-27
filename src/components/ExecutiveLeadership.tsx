"use client";

import React, { useState } from "react";
import Image from "next/image";
import { EXECUTIVES, Executive } from "@/data/executives";
import { 
  Award, 
  Phone, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  FileText, 
  CheckCircle2, 
  Quote, 
  ExternalLink,
  Users
} from "lucide-react";

interface ExecutiveLeadershipProps {
  onSelectExecutive: (exec: Executive) => void;
}

export default function ExecutiveLeadership({ onSelectExecutive }: ExecutiveLeadershipProps) {
  const [selectedId, setSelectedId] = useState<string>("president");
  const currentExec = EXECUTIVES.find((e) => e.id === selectedId) || EXECUTIVES[0];

  return (
    <section id="leadership" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5 text-amber-700" />
            Executive Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Meet the Principal Officers of POBA
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Distinguished alumni providing visionary leadership, strategic governance, and unwavering dedication 
            to Government College Pankshin and Old Boys nationwide.
          </p>
        </div>

        {/* President's Message Spotlight */}
        <div className="mt-12 bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl border border-emerald-800/40 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Quote className="w-48 h-48 text-amber-400" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="relative w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden border-4 border-amber-400/80 shadow-2xl">
                <Image
                  src="/president.jpg"
                  alt="Tersoo Aga, PhD - National President"
                  fill
                  sizes="(max-width: 640px) 192px, 224px"
                  className="object-cover object-top"
                />
              </div>
              <h3 className="mt-4 text-xl font-bold text-white">Tersoo Aga, PhD</h3>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                National President, POBA
              </p>
              <p className="text-xs text-emerald-200 mt-1 max-w-xs">
                Associate Professor of Economic Geology &amp; Mineral Exploration
              </p>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-block px-3 py-1 rounded-md bg-emerald-800/80 text-amber-300 text-xs font-semibold">
                Presidential Address &amp; Welcome
              </div>
              <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                &ldquo;Rekindling the Torch of Excellence &amp; Service for Government College Pankshin&rdquo;
              </h4>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                &ldquo;Fellow Old Boys, it is a profound honor to serve as National President of POBA. 
                Our alma mater instilled in us the timeless creed that <em>Knowledge is Light</em>. 
                Today, as we navigate our various professional spheres across the continent and around the globe, 
                our primary duty remains giving back to the institution that shaped our lives.&rdquo;
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                &ldquo;Working side-by-side with our dedicated executive officers—our Financial Secretary, 
                Rambon James Nimkwam, and our Treasurer, Japheth Mafeng Pam—we are executing strategic projects 
                ranging from modern laboratory revamping and solar energy installations to student scholarships 
                and mentorship clinics. I urge every Old Boy to reconnect, register, and join hands in this historic journey.&rdquo;
              </p>
              
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() => onSelectExecutive(EXECUTIVES[0])}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 text-emerald-950 font-bold text-xs hover:bg-amber-300 transition-colors shadow-sm cursor-pointer"
                >
                  <span>Read Full Bio of President</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 3-Executive Showcase */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900">
              The Principal Officers
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Select an officer to inspect their detailed biographical record, credentials, and achievements.
            </p>
          </div>

          {/* Officers Selector Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXECUTIVES.map((exec) => {
              const isSelected = exec.id === selectedId;
              return (
                <div
                  key={exec.id}
                  onClick={() => setSelectedId(exec.id)}
                  className={`rounded-2xl border transition-all cursor-pointer overflow-hidden p-5 flex flex-col justify-between ${
                    isSelected
                      ? "bg-emerald-900 text-white border-emerald-700 shadow-xl scale-[1.02]"
                      : "bg-slate-50 hover:bg-white text-slate-800 border-slate-200 hover:border-emerald-300 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 border-2 border-amber-400/80 shadow-md">
                      <Image
                        src={exec.image}
                        alt={exec.name}
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div>
                      <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                        isSelected ? "bg-amber-400 text-emerald-950" : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {exec.role}
                      </span>
                      <h4 className={`text-base font-bold mt-1 ${isSelected ? "text-white" : "text-slate-900"}`}>
                        {exec.name}
                      </h4>
                      <p className={`text-xs ${isSelected ? "text-emerald-200" : "text-slate-500"}`}>
                        {exec.title}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/40 text-xs">
                    {exec.setOrClass && (
                      <span className={`block font-medium ${isSelected ? "text-amber-300" : "text-emerald-800"}`}>
                        {exec.setOrClass}
                      </span>
                    )}
                    <p className={`line-clamp-2 mt-1 ${isSelected ? "text-slate-200" : "text-slate-600"}`}>
                      {exec.shortBio}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Selected Officer Panel */}
          <div className="mt-8 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Photo & Fast Contact Information */}
              <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
                <div className="relative w-full h-72 rounded-xl overflow-hidden shadow-md">
                  <Image
                    src={currentExec.image}
                    alt={currentExec.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 350px"
                    className="object-cover object-top"
                  />
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="block px-3 py-1 bg-emerald-950/90 text-amber-300 text-xs font-bold rounded-lg backdrop-blur-md">
                      {currentExec.role}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-black text-slate-900">{currentExec.name}</h4>
                  <p className="text-xs font-semibold text-emerald-800">{currentExec.title}</p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
                  {currentExec.phone && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                      <a href={`tel:${currentExec.phone}`} className="hover:text-emerald-800 font-mono font-semibold">
                        {currentExec.phone}
                      </a>
                    </div>
                  )}

                  {currentExec.email && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                      <a href={`mailto:${currentExec.email}`} className="hover:text-emerald-800 underline truncate">
                        {currentExec.email}
                      </a>
                    </div>
                  )}

                  {currentExec.location && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{currentExec.location}</span>
                    </div>
                  )}

                  {currentExec.setOrClass && (
                    <div className="flex items-center gap-2 text-slate-700">
                      <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-emerald-900">{currentExec.setOrClass}</span>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onSelectExecutive(currentExec)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  View Full Document &amp; Bio
                </button>
              </div>

              {/* Comprehensive Bio & Narrative */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    Official Executive Dossier
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">
                    {currentExec.name}
                  </h3>
                  <p className="text-sm font-medium text-emerald-800">
                    {currentExec.tagline}
                  </p>
                </div>

                {/* Narrative paragraphs */}
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed bg-white p-6 rounded-2xl border border-slate-200">
                  {currentExec.fullBio.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Specific details for Financial Secretary (Referees & Qualifications) */}
                {currentExec.id === "finsec" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Education */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <GraduationCap className="w-4 h-4" />
                        Qualifications Obtained
                      </h5>
                      <ul className="text-xs space-y-2 text-slate-600">
                        <li className="pb-1.5 border-b border-slate-100">
                          <span className="font-semibold text-slate-800 block">Senior Secondary School Certificate</span>
                          <span>Government College Pankshin (Sept 1992 – June 1998)</span>
                        </li>
                        <li className="pb-1.5 border-b border-slate-100">
                          <span className="font-semibold text-slate-800 block">B.Sc. Economics Education (Eco Edu)</span>
                          <span>University of Jos (Sept 2009 – Sept 2011)</span>
                        </li>
                        <li>
                          <span className="font-semibold text-slate-800 block">Primary School Leaving Certificate</span>
                          <span>Dadin Kowa Primary School Jos (Sept 1986 – July 1992)</span>
                        </li>
                      </ul>
                    </div>

                    {/* Working Experience & Referees */}
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <Briefcase className="w-4 h-4" />
                        Executive Referees
                      </h5>
                      <ul className="text-xs space-y-2 text-slate-600">
                        <li className="pb-1.5 border-b border-slate-100">
                          <span className="font-semibold text-slate-800 block">Chief Nde John G. Gobak</span>
                          <span className="text-[11px] text-slate-500">Former SSG Plateau State | Tel: 08037031564</span>
                        </li>
                        <li className="pb-1.5 border-b border-slate-100">
                          <span className="font-semibold text-slate-800 block">Mr. Sunday Domchak</span>
                          <span className="text-[11px] text-slate-500">ICT Directorate Unijos | Tel: 08035699188</span>
                        </li>
                        <li>
                          <span className="font-semibold text-slate-800 block">Mrs. Kaneng Nyam Helen</span>
                          <span className="text-[11px] text-slate-500">DFS PSSH | Tel: 08037030845</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Specific details for President (Publications & Memberships) */}
                {currentExec.id === "president" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <Award className="w-4 h-4" />
                        Professional Memberships
                      </h5>
                      <ul className="text-xs space-y-1.5 text-slate-600">
                        <li>• Chairperson, Nigerian Mining and Geoscience Society (NMGS) Makurdi Chapter</li>
                        <li>• Member, Council of Mining Engineers and Geoscientists (COMEG)</li>
                        <li>• Member, Nigerian Society of Economic Geologists (NSEG)</li>
                        <li>• Member, Geological Society of Africa (GSAf)</li>
                        <li>• Committee for Gemological Curriculum, AMDC (African Union, Ethiopia)</li>
                      </ul>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <FileText className="w-4 h-4" />
                        Key Appointments &amp; Research
                      </h5>
                      <ul className="text-xs space-y-1.5 text-slate-600">
                        <li>• Lead Partner, Aga Geoscience Consulting</li>
                        <li>• Pioneer Dean of Students Affairs &amp; HoD Geology, UAST Ihugh</li>
                        <li>• Over 50 Publications in scientific books, journals &amp; technical reports</li>
                        <li>• Technical Advisor to Benue Geo-Mining Company</li>
                        <li>• Chair of Master Classes, Lagos Gold &amp; Gemstones Conferences</li>
                      </ul>
                    </div>
                  </div>
                )}

                {/* Specific details for Treasurer (Japheth Mafeng Pam) */}
                {currentExec.id === "treasurer" && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <GraduationCap className="w-4 h-4" />
                        College Leadership &amp; Education
                      </h5>
                      <ul className="text-xs space-y-2 text-slate-600">
                        <li>
                          <span className="font-semibold text-slate-800 block">Head Boy, Govt. College Pankshin</span>
                          <span>POBA Set 2004/2005</span>
                        </li>
                        <li>
                          <span className="font-semibold text-slate-800 block">Forestry Technology</span>
                          <span>Specialized education in environmental &amp; forestry science</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
                      <h5 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-emerald-800">
                        <Briefcase className="w-4 h-4" />
                        Agribusiness &amp; Location
                      </h5>
                      <ul className="text-xs space-y-2 text-slate-600">
                        <li>
                          <span className="font-semibold text-slate-800 block">Agricpreneur</span>
                          <span>Commercial farming, agro-allied enterprise, and food security advocacy</span>
                        </li>
                        <li>
                          <span className="font-semibold text-slate-800 block">Location &amp; Treasury Contact</span>
                          <span>Bukuru, Jos, Plateau State, Nigeria | Tel: 07039593950</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
