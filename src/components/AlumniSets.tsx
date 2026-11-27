"use client";

import React, { useState } from "react";
import { GraduationCap, MapPin, Users, Award, Search, Sparkles } from "lucide-react";

interface AlumniSetsProps {
  onOpenJoinModal: () => void;
}

export default function AlumniSets({ onOpenJoinModal }: AlumniSetsProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const featuredSets = [
    {
      set: "Set 1992 – 1998",
      coordinator: "Rambon James Nimkwam",
      title: "Silver Jubilee Set",
      motto: "Resilience & Industry",
      description: "Graduating class of our National Financial Secretary. Active champions of school sports facilities and mentorship.",
      membersCount: "120+ Old Boys",
      color: "emerald"
    },
    {
      set: "Set 2004 – 2005",
      coordinator: "Japheth Mafeng Pam (Head Boy)",
      title: "Millennium Trailblazers",
      motto: "Service, Character & Innovation",
      description: "Graduating class of our National Treasurer. Energetic cohort driving youth empowerment and agribusiness networks.",
      membersCount: "145+ Old Boys",
      color: "amber"
    },
    {
      set: "Pioneer Sets (1970s – 1980s)",
      coordinator: "Elder Statesmen & Patrons",
      title: "Foundational Pillars",
      motto: "Honor, Wisdom & Tradition",
      description: "Senior statesmen who laid the bedrock of excellence across civil service, academia, military, and governance.",
      membersCount: "350+ Old Boys",
      color: "blue"
    },
    {
      set: "Set 1985 – 1991",
      coordinator: "Convention Steering Committee",
      title: "Distinguished Scholars",
      motto: "Leadership in Enterprise",
      description: "Key sponsors of the College Science and Technology Laboratory renovation project.",
      membersCount: "110+ Old Boys",
      color: "slate"
    },
    {
      set: "Set 1999 – 2003",
      coordinator: "Youth Mobilization Forum",
      title: "Tech & Corporate Leaders",
      motto: "Digital Transformation",
      description: "Leading the College ICT Digitization and Solar energy backup drives.",
      membersCount: "160+ Old Boys",
      color: "purple"
    },
    {
      set: "Set 2006 – Present",
      coordinator: "NextGen Old Boys Guild",
      title: "Emerging Innovators",
      motto: "Future Horizons",
      description: "Young professionals entering technology, medicine, creative arts, and entrepreneurship.",
      membersCount: "220+ Old Boys",
      color: "teal"
    }
  ];

  const chapters = [
    { name: "Pankshin Home Chapter", leader: "College Liaison Directorate", location: "Government College Pankshin Campus" },
    { name: "Jos Central Chapter", leader: "Plateau State Coordinating Council", location: "Jos, Plateau State" },
    { name: "Abuja FCT Chapter", leader: "Federal Capital Old Boys Council", location: "Abuja, Nigeria" },
    { name: "Lagos / South-West Chapter", leader: "Commercial Hub Executives", location: "Victoria Island & Ikeja, Lagos" },
    { name: "Makurdi / North-Central Chapter", leader: "Regional Coordination Wing", location: "Makurdi, Benue State" },
    { name: "Global Diaspora Chapter", leader: "International Old Boys Network", location: "UK, USA, Canada, Europe" },
  ];

  const filteredSets = featuredSets.filter(
    (s) =>
      s.set.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.coordinator.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section id="sets" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            Class Sets &amp; Regional Chapters
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Connecting Sets Across Generations
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Every set from Government College Pankshin represents a chapter in our storied history. 
            Discover your set, connect with your coordinator, or establish your regional branch.
          </p>
        </div>

        {/* Search Input */}
        <div className="mt-8 max-w-md mx-auto relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by Set year, coordinator or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-emerald-600 shadow-xs"
          />
        </div>

        {/* Sets Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSets.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-900 font-bold text-xs">
                    {item.set}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{item.membersCount}</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs font-semibold text-amber-700 italic">
                  &ldquo;{item.motto}&rdquo;
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

                <div className="pt-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold block">
                    Leadership / Notable Coordinator:
                  </span>
                  <span className="font-semibold text-slate-900">{item.coordinator}</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={onOpenJoinModal}
                  className="text-xs font-bold text-emerald-800 hover:text-emerald-950 inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Connect With Set</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Chapters Section */}
        <div className="mt-16 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
          <div className="max-w-2xl mx-auto text-center space-y-2 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              POBA State &amp; Diaspora Chapters
            </div>
            <h3 className="text-2xl font-bold text-slate-900">
              Active Regional Hubs
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Gathering monthly and quarterly to advance alumni welfare and support the college.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {chapters.map((ch, i) => (
              <div key={i} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:bg-emerald-50/50 transition-colors">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-emerald-700" />
                  {ch.name}
                </h4>
                <p className="text-xs text-slate-600 mt-1">{ch.leader}</p>
                <p className="text-[11px] text-emerald-800 font-medium mt-1.5">{ch.location}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
