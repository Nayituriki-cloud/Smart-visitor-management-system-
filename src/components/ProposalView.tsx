import React, { useState } from 'react';
import { Download, FileText, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';
import {
  FOUNDER_INFO,
  PROPOSAL_CHAPTERS,
} from '../data/proposalData';
import { generateProjectProposalPdf } from '../utils/pdfGenerator';

interface ProposalViewProps {
  onNavigateTab: (tab: 'proposal' | 'register' | 'operations' | 'hardware' | 'security' | 'financials') => void;
}

export const ProposalView: React.FC<ProposalViewProps> = ({ onNavigateTab }) => {
  const [activeChapter, setActiveChapter] = useState<string>('all');
  const [pdfSuccess, setPdfSuccess] = useState(false);
  const [lobbyImgError, setLobbyImgError] = useState(false);
  const [founderImgError, setFounderImgError] = useState(false);

  const handleDownloadPdf = () => {
    generateProjectProposalPdf();
    setPdfSuccess(true);
    setTimeout(() => setPdfSuccess(false), 4000);
  };

  const visibleChapters =
    activeChapter === 'all'
      ? PROPOSAL_CHAPTERS
      : PROPOSAL_CHAPTERS.filter((c) => c.number === activeChapter);

  return (
    <div className="space-y-8">
      {/* Executive Cover Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="lg:col-span-7 p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span>{FOUNDER_INFO.edition}</span>
              <span aria-hidden="true">·</span>
              <span>{FOUNDER_INFO.documentDate}</span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-medium">PDF Ready</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 max-w-2xl [text-wrap:balance]">
              Smart Visitor Management System
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {FOUNDER_INFO.tagline}. A complete enterprise software, QR credentialing, and
              hardware access-control architecture eliminating manual lobby logbooks across
              commercial offices, ministries, hospitals, and industrial campuses.
            </p>
          </div>

          {/* Founder Attribution Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-slate-200">
            <div className="flex items-center gap-3.5">
              {!founderImgError ? (
                <img
                  src="/src/assets/images/founder_portrait_1797547955647.jpg"
                  alt="Nayituriki Emmanuel — Project Founder"
                  referrerPolicy="no-referrer"
                  onError={() => setFounderImgError(true)}
                  className="w-12 h-12 rounded-lg object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-12 h-12 rounded-lg bg-slate-900 text-white flex items-center justify-center font-display font-semibold text-sm shrink-0">
                  NE
                </div>
              )}
              <div>
                <div className="text-xs text-slate-500">Project Founder</div>
                <div className="text-sm font-semibold text-slate-900">{FOUNDER_INFO.name}</div>
                <div className="text-xs text-slate-500">{FOUNDER_INFO.email}</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F4C81] hover:bg-[#0B3B66] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C81] focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download Smart Visitor Management Project PDF</span>
              </button>
            </div>
          </div>

          {pdfSuccess && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>
                PDF compiled and downloaded: Smart_Visitor_Management_System_Proposal_Nayituriki_Emmanuel.pdf
              </span>
            </div>
          )}
        </div>

        {/* Right Architectural Lobby Visual */}
        <div className="lg:col-span-5 relative min-h-[260px] bg-slate-900">
          {!lobbyImgError ? (
            <img
              src="/src/assets/images/smart_turnstile_lobby_1797547955782.jpg"
              alt="Modern corporate lobby equipped with smart speed-gate turnstiles and visitor check-in kiosk"
              referrerPolicy="no-referrer"
              onError={() => setLobbyImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-300 bg-slate-900">
              <Building2 className="w-10 h-10 mb-3 text-slate-400" />
              <div className="text-sm font-medium text-white">Smart Lobby Access Architecture</div>
              <div className="text-xs text-slate-400 mt-1">Optical Speed-Gates · QR Kiosk · Thermal Badging</div>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-5">
            <div className="text-xs text-slate-300">Physical & Digital Perimeter</div>
            <div className="text-sm font-semibold text-white mt-0.5">
              QR Kiosk Check-In & Optical Turnstile Orchestration
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Executive KPI Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs text-slate-500">Lobby Check-In Latency</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
            &lt; 18 sec
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Down from 5.2 min paper ledger</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs text-slate-500">Initial Startup Capital</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
            $24,500
          </div>
          <div className="text-xs text-slate-500 mt-1.5">Covers R&amp;D, 5 pilot kits &amp; audits</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs text-slate-500">Projected Break-Even</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
            Month 11
          </div>
          <div className="text-xs text-slate-500 mt-1.5">32 active buildings · 84% SaaS margin</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-5">
          <div className="text-xs text-slate-500">Security &amp; Compliance</div>
          <div className="text-2xl font-bold text-slate-900 font-mono tabular-nums mt-1">
            AES-256
          </div>
          <div className="text-xs text-slate-500 mt-1.5">GDPR &amp; Law 058/2021 aligned</div>
        </div>
      </section>

      {/* Interactive Module Shortcuts */}
      <section className="bg-white border border-slate-200 rounded-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Explore Live Platform Modules Alongside the Proposal
            </h2>
            <p className="text-sm text-slate-600 mt-0.5">
              Every chapter in the downloadable PDF corresponds to a working operational module in this workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('register')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Test QR Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('operations')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Open Guard &amp; Desk Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('financials')}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>View Budget &amp; Roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Chapter Filter Bar */}
        <div className="pt-5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveChapter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeChapter === 'all'
                ? 'bg-[#0F4C81] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            All 8 Proposal Chapters
          </button>
          {PROPOSAL_CHAPTERS.map((chap) => (
            <button
              key={chap.number}
              type="button"
              onClick={() => setActiveChapter(chap.number)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 font-mono ${
                activeChapter === chap.number
                  ? 'bg-[#0F4C81] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {chap.number}
            </button>
          ))}
        </div>
      </section>

      {/* Complete Proposal Chapters */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleChapters.map((chapter) => (
          <article
            key={chapter.number}
            className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                <span className="font-mono font-semibold text-[#0F4C81]">
                  Chapter {chapter.number}
                </span>
                <span>Proposal Specification</span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                {chapter.title}
              </h3>

              <p className="text-sm font-medium text-slate-700">
                {chapter.subtitle}
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                {chapter.summary}
              </p>

              <ul className="space-y-2 pt-2 border-t border-slate-100">
                {chapter.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0F4C81] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200">
              {chapter.metrics.map((m) => (
                <div key={m.label}>
                  <div className="text-xs text-slate-500 truncate">{m.label}</div>
                  <div className="text-sm font-semibold font-mono tabular-nums text-slate-900 mt-0.5 truncate">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* Bottom PDF Export Callout */}
      <section className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <FileText className="w-5 h-5 text-[#0F4C81] mt-0.5 shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Ready for Stakeholder Review &amp; Investor Distribution
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">
              Includes cover sheet, architectural specifications, budget table, SaaS pricing tiers, and 12-month roadmap.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>Download Project PDF</span>
        </button>
      </section>
    </div>
  );
};
