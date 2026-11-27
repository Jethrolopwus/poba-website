"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import ExecutiveLeadership from "@/components/ExecutiveLeadership";
import AlumniSets from "@/components/AlumniSets";
import ProjectsImpact from "@/components/ProjectsImpact";
import EventsNews from "@/components/EventsNews";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ExecutiveModal from "@/components/ExecutiveModal";
import JoinModal from "@/components/JoinModal";
import { Executive } from "@/data/executives";

export default function Home() {
  const [selectedExecutive, setSelectedExecutive] = useState<Executive | null>(null);
  const [modalType, setModalType] = useState<"join" | "donate" | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-amber-300 selection:text-emerald-950">
      {/* Top Navbar */}
      <Navbar
        onOpenJoinModal={() => setModalType("join")}
        onOpenDonateModal={() => setModalType("donate")}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenJoinModal={() => setModalType("join")}
        />

        {/* About Us Section (Includes History, Values, and Executive Details) */}
        <AboutUs
          onSelectExecutive={(exec) => setSelectedExecutive(exec)}
        />

        {/* Executive Leadership Showcase */}
        <ExecutiveLeadership
          onSelectExecutive={(exec) => setSelectedExecutive(exec)}
        />

        {/* Alumni Sets & Regional Chapters */}
        <AlumniSets
          onOpenJoinModal={() => setModalType("join")}
        />

        {/* Giving Back & College Projects */}
        <ProjectsImpact
          onOpenDonateModal={() => setModalType("donate")}
        />

        {/* Reunions, AGM & News */}
        <EventsNews
          onOpenJoinModal={() => setModalType("join")}
        />

        {/* Contact Secretariat Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ExecutiveModal
        executive={selectedExecutive}
        onClose={() => setSelectedExecutive(null)}
      />

      <JoinModal
        isOpen={modalType !== null}
        type={modalType || "join"}
        onClose={() => setModalType(null)}
      />
    </div>
  );
}
