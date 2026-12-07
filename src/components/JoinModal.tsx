"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Users, HeartHandshake, Copy, Check } from "lucide-react";
import { POBA_BANK_ACCOUNTS } from "@/data/executives";

interface JoinModalProps {
  isOpen: boolean;
  type: "join" | "donate";
  onClose: () => void;
}

export default function JoinModal({ isOpen, type, onClose }: JoinModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    graduatingSet: "",
    currentCity: "",
    occupation: "",
    chapter: "Jos Chapter"
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-emerald-950 text-white px-6 py-4 flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2.5">
            {type === "join" ? (
              <Users className="w-5 h-5 text-amber-400" />
            ) : (
              <HeartHandshake className="w-5 h-5 text-amber-400" />
            )}
            <h3 className="text-base font-bold text-white">
              {type === "join" ? "POBA Alumni Directory Registration" : "Support POBA / Pay Annual Dues"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {type === "join" ? (
            submitted ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-xl font-bold text-slate-900">Welcome Home, Old Boy!</h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Your registration details have been received by the POBA Secretariat. 
                  Our Secretariat team led by the Financial Secretary will verify and add you to your class set roll.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                    className="px-6 py-2.5 bg-emerald-850 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Return to Website
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-slate-600">
                  Please furnish your details to be officially cataloged in the National Alumni Directory of Government College Pankshin.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. John Nanle Pam"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Phone Number *</label>
                    <input
                      required
                      type="tel"
                      placeholder="e.g. 0803... or +234..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="oldboy@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Graduating Set / Class *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Set 1998 or Set 2004/2005"
                      value={formData.graduatingSet}
                      onChange={(e) => setFormData({ ...formData, graduatingSet: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Current City / State</label>
                    <input
                      type="text"
                      placeholder="e.g. Jos, Abuja, Lagos, UK"
                      value={formData.currentCity}
                      onChange={(e) => setFormData({ ...formData, currentCity: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Profession / Occupation</label>
                    <input
                      type="text"
                      placeholder="e.g. Geologist, Engineer, Agricpreneur"
                      value={formData.occupation}
                      onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Preferred Chapter</label>
                  <select
                    value={formData.chapter}
                    onChange={(e) => setFormData({ ...formData, chapter: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-emerald-600"
                  >
                    <option value="Jos Chapter">Jos Chapter (Plateau State)</option>
                    <option value="Pankshin Chapter">Pankshin Home Chapter</option>
                    <option value="Abuja Chapter">Abuja FCT Chapter</option>
                    <option value="Lagos Chapter">Lagos / South-West Chapter</option>
                    <option value="Makurdi Chapter">Makurdi / Benue Chapter</option>
                    <option value="Diaspora Chapter">Diaspora (UK, USA, Europe, Canada)</option>
                  </select>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
                  >
                    Submit Alumni Registration
                  </button>
                </div>
              </form>
            )
          ) : (
            /* Donate / Dues Modal */
            <div className="space-y-6">
              <div className="bg-emerald-900 text-white p-5 rounded-2xl space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Official POBA Accounts — First Bank Nigeria Limited
                </span>
                <h4 className="text-lg font-bold">Empowering Government College Pankshin</h4>
                <p className="text-xs text-emerald-200 leading-relaxed">
                  Choose the appropriate First Bank Nigeria Limited account below for set dues, USD domiciliary 
                  remittances, or campus endowment projects.
                </p>
              </div>

              <div className="space-y-3">
                {POBA_BANK_ACCOUNTS.map((acct, index) => (
                  <div key={acct.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                        {index + 1}. {acct.bankName}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
                        {acct.currency}
                      </span>
                    </div>
                    <div className="flex justify-between items-center gap-2 text-xs">
                      <span className="text-slate-500 font-medium">Account Name:</span>
                      <span className="font-bold text-slate-900 text-right">{acct.accountName}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs pt-1 border-t border-slate-200">
                      <span className="text-slate-500 font-medium">Account Number:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-sm text-emerald-900">{acct.accountNumber}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(acct.id, acct.accountNumber)}
                          className="p-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 transition-colors cursor-pointer"
                          title={`Copy ${acct.accountName} account number`}
                        >
                          {copiedId === acct.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 pt-0.5">
                      <span className="font-semibold text-slate-700">Purpose:</span> {acct.purpose}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs text-slate-600 bg-amber-50 p-4 rounded-xl border border-amber-200">
                <span className="font-bold text-amber-900 block">Payment Confirmation:</span>
                <p>
                  After payment, kindly send proof of transfer (receipt/narration) via WhatsApp or SMS to:
                </p>
                <div className="pt-1 font-mono font-bold text-slate-800 space-y-1">
                  <div>• Financial Secretary (Rambon James Nimkwam): 08033658511</div>
                  <div>• Treasurer (Japheth Mafeng Pam): 07039593950</div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
