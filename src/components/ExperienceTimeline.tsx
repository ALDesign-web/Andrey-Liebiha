"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { EXPERIENCE_TIMELINE, TOOLS_MATRIX, CV_METADATA } from "@/data/portfolioData";
import { downloadCvDocx } from "@/lib/generateCvDocx";

const EDUCATION_FOUNDATIONS = ["Ergonomics", "Tactile Craft", "Hierarchy"];

export function ExperienceTimeline() {
  const [viewMode, setViewMode] = useState<"executive" | "detailed">("executive");

  const getRoleSpanClass = (idx: number) => {
    if (idx === 0) return "lg:col-span-7";
    if (idx === 1) return "lg:col-span-5";
    return "lg:col-span-6";
  };

  return (
    <section
      id="experience"
      className="py-16 sm:py-28 bg-[#08090a] border-b border-white/[0.06] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Single-Line Section Header + Utility Toolbar */}
        <div className="mb-10 sm:mb-12 space-y-6">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#ff7235] mb-3">
              Background &amp; Track Record
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3.1rem] font-semibold tracking-tight text-[#f2f5f1] leading-[1.08] lg:whitespace-nowrap">
              Experience across mobile apps, commerce &amp; SaaS.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Concise vs Full Toggle */}
            <div
              role="group"
              aria-label="Experience detail level"
              className="inline-flex rounded-xl p-1 bg-[#121316] border border-white/[0.08]"
            >
              <button
                type="button"
                onClick={() => setViewMode("executive")}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === "executive"
                    ? "bg-[#ff7235] text-[#08090a] font-semibold"
                    : "text-[#adb3b7] hover:text-[#f2f5f1]"
                }`}
              >
                Summary
              </button>
              <button
                type="button"
                onClick={() => setViewMode("detailed")}
                className={`min-h-[40px] px-3.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  viewMode === "detailed"
                    ? "bg-[#ff7235] text-[#08090a] font-semibold"
                    : "text-[#adb3b7] hover:text-[#f2f5f1]"
                }`}
              >
                Detailed
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => downloadCvDocx()}
                className="tm-press min-h-[44px] px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 text-xs font-mono text-[#f2f5f1] inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
                .DOCX Resume
              </button>

              <Link
                href="/cv"
                className="tm-press min-h-[44px] px-4 rounded-xl bg-[#ff7235] hover:bg-[#ff834d] text-[#08090a] text-xs font-mono font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Printable CV
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Hierarchical Role Bento (7+5 flagship roles on top, 6+6 earlier foundation below) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-10 sm:mb-12">
          {EXPERIENCE_TIMELINE.map((exp, idx) => {
            const isCurrent = idx === 0;
            return (
              <article
                key={`${exp.company}-${exp.period}`}
                className={`${getRoleSpanClass(idx)} relative rounded-3xl bg-[#121316] border p-6 sm:p-7 flex flex-col justify-between gap-5 overflow-hidden ${
                  isCurrent ? "border-[#ff7235]/30" : "border-white/[0.08]"
                }`}
              >
                {isCurrent && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-16 w-60 h-60 rounded-full bg-[radial-gradient(circle,rgba(255,114,53,0.12)_0%,transparent_70%)] blur-2xl"
                  />
                )}

                <div className="relative z-10 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-4 border-b border-white/[0.07]">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-mono text-[#adb3b7] tabular-nums">
                          {exp.period} · {exp.location}
                        </span>
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/25 text-[10px] font-mono text-emerald-300">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#f2f5f1] tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#ff8547] mt-1">
                        <Briefcase className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{exp.company}</span>
                      </div>
                    </div>
                  </div>

                  {viewMode === "executive" ? (
                    <div className="space-y-3.5">
                      <p className="text-sm text-[#e7ece5] leading-relaxed">
                        {exp.executiveSummary ?? exp.description}
                      </p>
                      {exp.mobileHighlights && exp.mobileHighlights.length > 0 && (
                        <div className="flex flex-col gap-2">
                          {exp.mobileHighlights.map((m) => (
                            <span
                              key={m}
                              className="inline-flex items-start gap-2 px-3 py-2 rounded-xl bg-[#0a0b0e] border border-white/[0.07] text-xs text-[#adb3b7] leading-snug"
                            >
                              <Smartphone
                                className="w-3.5 h-3.5 text-[#ff7235] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{m}</span>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3.5">
                      <p className="text-sm text-[#adb3b7] leading-relaxed">
                        {exp.description}
                      </p>
                      <ul className="space-y-2">
                        {exp.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#e7ece5] leading-relaxed"
                          >
                            <span className="text-[#ff7235] font-mono mt-0.5" aria-hidden="true">
                              /
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                  {exp.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded-lg bg-[#08090a] border border-white/[0.08] text-[11px] font-mono text-[#adb3b7]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* 5-Module Asymmetric Bento Grid: Toolset (7+5) + Code / Education / Languages (5+4+3) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Bento 1 (7 cols): Mobile & UI Systems Stack */}
          <div className="md:col-span-12 lg:col-span-7 rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-5 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-14 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(255,114,53,0.1)_0%,transparent_72%)] blur-2xl"
            />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                  <Layers className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#ff8547] block">
                    Core Toolset
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#f2f5f1]">
                    Mobile &amp; UI Systems
                  </h3>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#0a0b0e] border border-white/[0.08] text-[10px] font-mono text-[#adb3b7]">
                iOS HIG · Material 3 · 8pt Grid
              </span>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {TOOLS_MATRIX.design.map((item, idx) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#0a0b0e] border border-white/[0.07] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="text-sm font-medium text-[#f2f5f1] leading-snug">
                    {item.name}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-mono ${
                        idx === 0
                          ? "bg-[#ff7235]/15 text-[#ff8547] border border-[#ff7235]/30"
                          : "bg-white/[0.04] text-[#adb3b7] border border-white/[0.07]"
                      }`}
                    >
                      {item.level}
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff7235]/70" aria-hidden="true" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bento 2 (5 cols): Motion, Rive & 3D Craft */}
          <div className="md:col-span-12 lg:col-span-5 rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#adb3b7] block">
                    Interactive Pipeline
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#f2f5f1]">
                    Motion &amp; 3D Craft
                  </h3>
                </div>
              </div>
              <span className="text-[10px] font-mono text-[#ff8547] tabular-nums">
                60fps · .riv
              </span>
            </div>

            <ul className="space-y-2.5">
              {TOOLS_MATRIX.motionAndMedia.map((item) => (
                <li
                  key={item.name}
                  className="rounded-2xl bg-[#0a0b0e] border border-white/[0.07] px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="text-xs sm:text-sm text-[#e7ece5] leading-snug">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#ff8547] shrink-0">
                    {item.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Bento 3 (5 cols): Code & Prototyping */}
          <div className="md:col-span-12 lg:col-span-5 rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-white/[0.06] border border-white/[0.1] flex items-center justify-center">
                  <Code2 className="w-4 h-4 text-[#ff7235]" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#adb3b7] block">
                    Design Engineering
                  </span>
                  <h3 className="text-base sm:text-lg font-semibold text-[#f2f5f1]">
                    Code &amp; Prototyping
                  </h3>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-md bg-[#0a0b0e] border border-white/[0.08] text-[10px] font-mono text-[#adb3b7]">
                TSX · CSS · PY
              </span>
            </div>

            <div className="rounded-2xl bg-[#0a0b0e] border border-white/[0.07] divide-y divide-white/[0.06]">
              {TOOLS_MATRIX.engineeringAndAI.map((item) => (
                <div
                  key={item.name}
                  className="px-3.5 py-2.5 flex items-center justify-between gap-3"
                >
                  <span className="text-xs sm:text-sm text-[#e7ece5] leading-snug">
                    {item.name}
                  </span>
                  <span className="text-[10px] font-mono text-[#adb3b7] shrink-0">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento 4 (4 cols): Standalone Education Module */}
          <div className="md:col-span-7 lg:col-span-4 rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff7235]">
                  <span className="w-7 h-7 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                    <GraduationCap className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
                  </span>
                  Education
                </div>
                <span className="px-2 py-0.5 rounded-md bg-[#0a0b0e] border border-white/[0.08] text-[10px] font-mono text-[#adb3b7]">
                  Formal Degree
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-[#f2f5f1] tracking-tight leading-snug">
                {CV_METADATA.education.degree}
              </h3>
              <p className="text-xs font-mono text-[#ff8547] mt-1.5">
                {CV_METADATA.education.field}
              </p>
              <p className="text-xs sm:text-sm text-[#adb3b7] leading-relaxed mt-3">
                {CV_METADATA.education.details}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.07]">
              {EDUCATION_FOUNDATIONS.map((pillar) => (
                <span
                  key={pillar}
                  className="px-2.5 py-1 rounded-lg bg-[#0a0b0e] border border-white/[0.08] text-[11px] font-mono text-[#e7ece5]"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Bento 5 (3 cols): Standalone Languages Module */}
          <div className="md:col-span-5 lg:col-span-3 rounded-3xl bg-[#121316] border border-white/[0.09] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#ff7235]">
                <span className="w-7 h-7 rounded-lg bg-[#ff7235]/12 border border-[#ff7235]/30 flex items-center justify-center">
                  <Globe className="w-3.5 h-3.5 text-[#ff7235]" aria-hidden="true" />
                </span>
                Languages
              </div>

              <div className="space-y-2.5">
                {CV_METADATA.languages.map((lang) => {
                  const isNative = lang.level.toLowerCase().includes("native");
                  const code = lang.language.slice(0, 2).toUpperCase();
                  const filledSegments = isNative ? 5 : 4;
                  return (
                    <div
                      key={lang.language}
                      className="rounded-2xl bg-[#0a0b0e] border border-white/[0.07] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#f2f5f1]">
                          {lang.language}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-[#adb3b7]">
                          {code}
                        </span>
                      </div>
                      <div
                        className="grid grid-cols-5 gap-1"
                        aria-hidden="true"
                      >
                        {[0, 1, 2, 3, 4].map((seg) => (
                          <span
                            key={seg}
                            className={`h-1 rounded-full ${
                              seg < filledSegments ? "bg-[#ff7235]" : "bg-white/[0.14]"
                            }`}
                          />
                        ))}
                      </div>
                      <div className="text-[11px] font-mono text-[#adb3b7] leading-tight">
                        {lang.level}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex items-center gap-1.5 text-[11px] font-mono text-[#adb3b7]">
              <MapPin className="w-3.5 h-3.5 text-[#ff7235] shrink-0" aria-hidden="true" />
              <span className="truncate">{CV_METADATA.location}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
