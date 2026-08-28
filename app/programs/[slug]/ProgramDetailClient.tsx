'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Program } from '@/lib/db';
import ApplicationModal from '@/components/ApplicationModal';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  DollarSign,
  Award,
  CheckCircle2,
  Calendar,
  BookOpen,
  User,
  Sparkles,
  Layers,
  Compass
} from 'lucide-react';

interface ProgramDetailClientProps {
  program: Program;
}

export default function ProgramDetailClient({ program }: ProgramDetailClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 font-sans text-[#1A1A1A]">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 pb-4 font-mono-tech text-xs">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-[#5A5A5A] hover:text-[#C1440E] transition-colors uppercase font-bold"
          >
            <ArrowLeft className="w-4 h-4 text-[#C1440E]" />
            <span>RETURN TO STUDIO CATALOG</span>
          </Link>
          <div className="text-[#C1440E] font-bold uppercase flex items-center gap-2">
            <Compass className="w-4 h-4" />
            <span>FORMA//STUDIO_DOSSIER_{program.slug.toUpperCase()}</span>
          </div>
        </div>

        {/* HERO BANNER SECTION */}
        <div className="relative bg-[#1A1A1A] text-[#F5F4F0] border-2 border-[#1A1A1A] overflow-hidden shadow-2xl">
          <div className="relative h-80 sm:h-96 w-full">
            <img
              src={program.bg_image_url}
              alt={program.title}
              className="w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/60 to-transparent" />
          </div>

          <div className="absolute inset-0 p-6 sm:p-12 flex flex-col justify-end space-y-4">
            <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs">
              <span className="px-3 py-1 bg-[#C1440E] text-white uppercase font-bold border border-[#C1440E]">
                {program.category}
              </span>
              <span className="px-3 py-1 bg-black/60 text-[#38BDF8] uppercase font-bold border border-[#38BDF8]/40">
                {program.level} ({program.credits} CPD CREDITS)
              </span>
              <span
                className={`px-3 py-1 uppercase font-bold border ${
                  program.status === 'open'
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500'
                    : 'bg-amber-950 text-amber-300 border-amber-500'
                }`}
              >
                {program.status === 'open' ? '● ADMISSIONS OPEN' : '▲ WAITLIST ONLY'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-tight text-white max-w-4xl">
              {program.title}
            </h1>

            <p className="text-sm sm:text-lg text-gray-300 max-w-3xl leading-relaxed font-sans pt-2">
              {program.description}
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 bg-[#C1440E] text-white font-mono-tech text-xs uppercase font-bold tracking-widest hover:bg-white hover:text-[#1A1A1A] transition-all border-2 border-[#C1440E] flex items-center gap-2 shadow-xl"
              >
                <span>APPLY FOR THIS STUDIO COHORT</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* QUICK METRICS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono-tech text-xs">
          <div className="bg-[#EBEBEB] border-2 border-[#1A1A1A] p-5 space-y-1">
            <span className="text-[#5A5A5A] uppercase flex items-center gap-1.5 font-bold">
              <Clock className="w-4 h-4 text-[#C1440E]" /> DURATION
            </span>
            <p className="text-lg font-bold text-[#1A1A1A]">{program.duration_weeks} WEEKS INTENSIVE</p>
          </div>

          <div className="bg-[#EBEBEB] border-2 border-[#1A1A1A] p-5 space-y-1">
            <span className="text-[#5A5A5A] uppercase flex items-center gap-1.5 font-bold">
              <DollarSign className="w-4 h-4 text-[#C1440E]" /> TUITION COST
            </span>
            <p className="text-lg font-bold text-[#C1440E]">${program.price_usd.toLocaleString()} USD</p>
          </div>

          <div className="bg-[#EBEBEB] border-2 border-[#1A1A1A] p-5 space-y-1">
            <span className="text-[#5A5A5A] uppercase flex items-center gap-1.5 font-bold">
              <Award className="w-4 h-4 text-[#C1440E]" /> ACCREDITATION
            </span>
            <p className="text-lg font-bold text-[#1A1A1A]">{program.credits} CPD CREDITS</p>
          </div>

          <div className="bg-[#EBEBEB] border-2 border-[#1A1A1A] p-5 space-y-1">
            <span className="text-[#5A5A5A] uppercase flex items-center gap-1.5 font-bold">
              <User className="w-4 h-4 text-[#C1440E]" /> INSTRUCTOR
            </span>
            <p className="text-sm font-bold text-[#1A1A1A] truncate">{program.instructor_name}</p>
          </div>
        </div>

        {/* MAIN BODY: 2 COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column (2/3): Syllabus & Features */}
          <div className="lg:col-span-2 space-y-10">
            {/* STUDIO SYLLABUS BREAKDOWN */}
            <div className="space-y-6">
              <div className="border-l-4 border-[#C1440E] pl-4">
                <span className="text-xs font-mono-tech text-[#C1440E] font-bold uppercase tracking-widest block">
                  CURRICULUM TIMELINE
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1A1A1A] mt-1">
                  12-WEEK STUDIO SYLLABUS
                </h2>
              </div>

              <div className="space-y-4">
                {program.syllabus.map((syl, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F5F4F0] border-2 border-[#1A1A1A] p-6 relative overflow-hidden flex flex-col sm:flex-row gap-6 items-start"
                  >
                    <div className="px-4 py-2 bg-[#1A1A1A] text-[#F5F4F0] font-mono-tech text-xs uppercase font-bold shrink-0 border border-[#C1440E]">
                      WEEK 0{syl.week}
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="text-lg font-bold uppercase text-[#1A1A1A]">
                        {syl.title}
                      </h3>
                      <p className="text-xs text-[#5A5A5A] leading-relaxed font-sans">
                        {syl.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KEY FEATURES & DELIVERABLES */}
            <div className="space-y-6">
              <div className="border-l-4 border-[#C1440E] pl-4">
                <span className="text-xs font-mono-tech text-[#C1440E] font-bold uppercase tracking-widest block">
                  CORE DELIVERABLES
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#1A1A1A] mt-1">
                  STUDIO HIGHLIGHTS & OUTCOMES
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {program.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="bg-[#EBEBEB] border border-[#1A1A1A]/30 p-5 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#C1440E] shrink-0 mt-0.5" />
                    <span className="text-xs text-[#1A1A1A] font-sans leading-relaxed">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1/3): Prerequisites, Instructor Bio & CTA Sidebar */}
          <div className="space-y-8">
            {/* PREREQUISITES PANEL */}
            <div className="bg-[#1A1A1A] text-[#F5F4F0] border-2 border-[#C1440E] p-6 space-y-4 font-mono-tech text-xs">
              <div className="flex items-center gap-2 text-[#C1440E] font-bold uppercase pb-2 border-b border-white/10">
                <BookOpen className="w-4 h-4" />
                <span>ADMISSION PREREQUISITES</span>
              </div>
              <p className="text-gray-300 leading-relaxed font-sans text-xs">
                {program.prerequisites}
              </p>
            </div>

            {/* INSTRUCTOR CARD SUMMARY */}
            <div className="bg-[#EBEBEB] border-2 border-[#1A1A1A] p-6 space-y-4">
              <span className="text-xs font-mono-tech text-[#C1440E] font-bold uppercase tracking-widest block">
                FACULTY MENTOR
              </span>
              <div>
                <h3 className="text-xl font-bold uppercase text-[#1A1A1A]">
                  {program.instructor_name}
                </h3>
                <p className="text-xs font-mono-tech text-[#C1440E]">
                  {program.instructor_title}
                </p>
              </div>
              <p className="text-xs text-[#5A5A5A] leading-relaxed">
                Direct 1-on-1 desk critiques twice weekly. Final presentation evaluated by international jury board.
              </p>
              <Link
                href="/instructors"
                className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#1A1A1A] font-bold hover:text-[#C1440E] uppercase underline underline-offset-4"
              >
                <span>VIEW FULL FACULTY PROFILE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* QUICK APPLY BOX */}
            <div className="bg-[#C1440E] text-white p-6 space-y-4 border-2 border-[#1A1A1A] text-center">
              <h3 className="text-xl font-extrabold uppercase tracking-tight">
                READY TO DEFEND YOUR THESIS?
              </h3>
              <p className="text-xs leading-relaxed font-sans">
                Submit your dossier to join the 2026 cohort for {program.title}.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 bg-[#1A1A1A] text-[#F5F4F0] font-mono-tech text-xs uppercase font-bold tracking-widest hover:bg-white hover:text-[#1A1A1A] transition-all border border-[#1A1A1A]"
              >
                APPLY FOR THIS STUDIO NOW
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* APPLICATION MODAL */}
      <ApplicationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedProgramId={program.id}
        selectedProgramTitle={program.title}
      />
    </>
  );
}
