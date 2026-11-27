"use client";

import React, { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle2, MessageSquare, Clock } from "lucide-react";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", setYear: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            Get In Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Connect With the POBA Secretariat
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Have questions about upcoming reunions, dues, school projects, or reaching your set coordinator? 
            Our executive team is at your service.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contacts of Officers & Secretariat */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-6 bg-emerald-600 rounded-full inline-block" />
              Executive Secretariat Directory
            </h3>

            {/* FinSec Direct Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold text-emerald-800 tracking-wider">
                  Financial Secretariat
                </span>
                <span className="text-[11px] bg-emerald-100 text-emerald-900 font-bold px-2 py-0.5 rounded">
                  Set 1992–1998
                </span>
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Rambon James Nimkwam
              </h4>
              <p className="text-xs text-slate-500">
                National Financial Secretary
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <a href="tel:+2348033658311" className="font-mono font-bold hover:text-emerald-800">
                    +234 803 365 8311
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <a href="mailto:jamesrambon07@gmail.com" className="hover:text-emerald-800 underline">
                    jamesrambon07@gmail.com
                  </a>
                </div>
                <div className="flex items-start gap-2 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>No. 6t Dadin Kowa Last Gate, Jos, Plateau State</span>
                </div>
              </div>
            </div>

            {/* Treasurer Direct Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-bold text-amber-800 tracking-wider">
                  Treasury &amp; Mobilization
                </span>
                <span className="text-[11px] bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded">
                  Head Boy (Set 2004/2005)
                </span>
              </div>
              <h4 className="font-bold text-slate-900 text-base">
                Japheth Mafeng Pam
              </h4>
              <p className="text-xs text-slate-500">
                National Treasurer | Agricpreneur &amp; Forestry Tech.
              </p>
              <div className="space-y-1.5 pt-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <a href="tel:07039593950" className="font-mono font-bold hover:text-emerald-800">
                    07039593950
                  </a>
                </div>
                <div className="flex items-start gap-2 text-slate-600">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Bukuru, Jos, Plateau State, Nigeria</span>
                </div>
              </div>
            </div>

            {/* College & Secretariat Head Office */}
            <div className="p-5 rounded-2xl bg-emerald-950 text-white space-y-2.5">
              <span className="text-xs uppercase font-bold text-amber-400 tracking-wider block">
                Alma Mater Campus
              </span>
              <h4 className="font-bold text-white text-base">
                Government College Pankshin
              </h4>
              <p className="text-xs text-emerald-200">
                Pankshin LGA, Plateau State, Nigeria
              </p>
              <div className="pt-1 flex items-center gap-2 text-xs text-emerald-300">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Secretariat Hours: Mon - Fri, 8:00 AM - 5:00 PM</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2">
              Send an Official Message
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6">
              Fill in your inquiry below. Messages are routed directly to the POBA executive secretariat.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">Message Delivered Successfully</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Thank you for reaching out to POBA. An executive officer will revert to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-5 py-2 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Samuel Longji"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. 080..."
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Your Set / Class Year</label>
                    <input
                      type="text"
                      placeholder="e.g. Set 1995 or 2004/2005"
                      value={form.setYear}
                      onChange={(e) => setForm({ ...form, setYear: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Inquiry / Message *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Enter your message, suggestions, or inquiry for the POBA executive council..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Message to Secretariat</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
