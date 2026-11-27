"use client";

import React from "react";
import { Calendar, MapPin, Clock, ArrowRight, BellRing, Sparkles } from "lucide-react";

interface EventsNewsProps {
  onOpenJoinModal: () => void;
}

export default function EventsNews({ onOpenJoinModal }: EventsNewsProps) {
  const events = [
    {
      title: "POBA National Annual General Meeting (AGM) & Grand Reunion",
      date: "Saturday, 12th December, 2026",
      time: "10:00 AM WAT",
      location: "Main Auditorium, Government College Pankshin, Plateau State",
      category: "National Convention",
      description: "Gathering of all sets and chapters. Presentation of the annual presidential scorecards, financial reports by FinSec and Treasurer, and project commissioning.",
      badge: "Flagship Event"
    },
    {
      title: "Inter-Set Unity Football Cup & Gala Night",
      date: "Friday, 11th December, 2026",
      time: "2:00 PM WAT",
      location: "College Sports Pavilion, Pankshin",
      category: "Recreation & Bonding",
      description: "Annual soccer tournament featuring Set 1992-1998, Set 2004/2005, and fellow cohorts competing for the coveted President's Trophy.",
      badge: "Sports & Fun"
    },
    {
      title: "Annual Student Career & Mentorship Summit",
      date: "Wednesday, 20th January, 2027",
      time: "9:00 AM WAT",
      location: "Assembly Hall, Govt. College Pankshin",
      category: "Mentorship",
      description: "Old Boys across medical, geological, agricultural, technological, and legal professions conduct interactive mentorship with current SS2 and SS3 students.",
      badge: "Student Impact"
    }
  ];

  return (
    <section id="events" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5" />
            Events &amp; Reunions
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Upcoming Gatherings &amp; Announcements
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Mark your calendar and reconnect with lifelong brothers at our upcoming national and regional gatherings.
          </p>
        </div>

        {/* Events Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {events.map((evt, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold">
                    {evt.category}
                  </span>
                  <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {evt.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 leading-snug">
                  {evt.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {evt.description}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-700">
                  <div className="flex items-center gap-2 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{evt.time}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-tight">{evt.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={onOpenJoinModal}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-bold text-emerald-900 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition-colors cursor-pointer"
                >
                  <span>RSVP / Register Attendance</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
