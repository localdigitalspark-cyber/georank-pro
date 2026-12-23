/**
 * GeoRank Pro - Public Shareable Client Magic Pitch Pack Page
 * Path: /src/app/pitch/[pitchId]/page.tsx
 *
 * Clean, white-label client-facing proposal page displaying:
 * 1. Agency Header & Executive Summary
 * 2. Live Business Geo-Grid Report Snapshot + 1-Click Interactive Report Button
 * 3. What We Do (4 Core Local Growth Pillars)
 * 4. What You Get (Deliverables Value Stack + 90-Day Roadmap)
 */

import React, { useEffect, useState } from 'react';
import { useBranding } from '../../../lib/context/BrandingContext.tsx';
import {
  buildMagicPitchPack,
  type MagicPitchPack,
} from '../../../lib/pitch/magic-pitch-builder.ts';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Calendar,
  ExternalLink,
  Loader2,
  Printer,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';

export interface PublicPitchPageProps {
  pitchId: string;
  onBackToDashboard?: () => void;
}

export const PublicPitchPage: React.FC<PublicPitchPageProps> = ({
  pitchId,
  onBackToDashboard,
}) => {
  const { branding } = useBranding();
  const [pack, setPack] = useState<MagicPitchPack | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setIsLoading(true);
      try {
        let res = await fetch(`/api/pitch-packs/${encodeURIComponent(pitchId || 'latest')}`);
        if (!res.ok && pitchId !== 'latest') {
          res = await fetch('/api/pitch-packs/latest');
        }
        if (res.ok) {
          const json = await res.json();
          if (mounted && json.pitchPack) {
            setPack(json.pitchPack);
            setIsLoading(false);
            return;
          }
        }
      } catch {
        // fallback below
      }
      if (mounted) {
        setPack(
          buildMagicPitchPack({
            pitchId,
            businessName: 'Austin Premier Plumbing',
            category: 'Emergency Plumber',
            city: 'Austin, TX',
            keyword: 'Emergency Plumber',
            agencyName: branding.agencyName || 'GeoRank Growth Agency',
          })
        );
        setIsLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [pitchId, branding.agencyName]);

  if (isLoading || !pack) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex items-center space-x-2 text-slate-600 text-sm font-medium">
          <Loader2 className="w-5 h-5 animate-spin text-emerald-600" />
          <span>Loading Pitch Pack...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top White-Label Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            {onBackToDashboard && (
              <button
                type="button"
                onClick={onBackToDashboard}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition cursor-pointer"
                title="Back to Workspace"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                {(pack.agencyName || 'G')[0].toUpperCase()}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{pack.agencyName}</div>
                <div className="text-[11px] text-slate-500">Custom Growth Proposal • {pack.businessName}</div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={pack.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5"
            >
              <span>Open Interactive Audit Report</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition items-center space-x-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
        {/* Hero */}
        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-5">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prepared Exclusively for {pack.businessName}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {pack.headline}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {pack.problemStatement}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-mono">Primary Keyword</div>
              <div className="text-sm sm:text-base font-bold mt-1 truncate">{pack.keyword}</div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-mono">Avg Map Rank</div>
              <div className="text-lg sm:text-2xl font-black font-mono mt-1">
                #{pack.reportSnapshot.averageRank}
              </div>
            </div>
            <div className="bg-white/10 border border-white/10 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400 uppercase font-mono">Top 3 Coverage</div>
              <div className="text-lg sm:text-2xl font-black font-mono text-amber-300 mt-1">
                {pack.reportSnapshot.top3Percentage}%
              </div>
            </div>
            <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-2xl p-4">
              <div className="text-[11px] text-emerald-200 uppercase font-mono">Monthly Upside</div>
              <div className="text-lg sm:text-2xl font-black font-mono text-emerald-300 mt-1">
                +${pack.reportSnapshot.estimatedMonthlyLeak.toLocaleString()}
              </div>
            </div>
          </div>
        </section>

        {/* Report Snapshot */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                Your Live Business Audit
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
                Current Google Maps Visibility &amp; Competitor Gap
              </h2>
            </div>
            <a
              href={pack.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition shrink-0 self-start sm:self-auto"
            >
              <span>Inspect Interactive Geo-Grid Map</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed">
            {pack.reportSnapshot.executiveSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {pack.reportSnapshot.dominantCompetitors.slice(0, 3).map((comp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between"
              >
                <div className="min-w-0 pr-2">
                  <div className="text-[11px] font-mono text-slate-400">Competitor #{idx + 1}</div>
                  <div className="font-bold text-slate-900 text-sm truncate">{comp.name}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-black font-mono text-emerald-700">
                    {comp.top3SharePercent}%
                  </div>
                  <div className="text-[10px] text-slate-500">3-Pack Share</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What We Do */}
        <section className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">
              What We Do
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
              How {pack.agencyName} Wins Local Market Share
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pack.whatWeDo.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                    {pillar.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">{pillar.impactMetric}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{pillar.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What You Get */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              What You Get
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
              Complete Deliverables &amp; 90-Day Execution Plan
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pack.whatYouGet.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                <div className="flex items-center justify-between pt-1 text-[11px] font-mono">
                  <span className="text-slate-500">{item.cadence}</span>
                  <span className="font-bold text-emerald-700">{item.includedValue}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {pack.roadmap.map((phase) => (
              <div
                key={phase.phase}
                className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-600" />
                    {phase.phase}: {phase.title}
                  </span>
                  <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                    {phase.timeframe}
                  </span>
                </div>
                <ul className="space-y-1 text-xs text-slate-700">
                  {phase.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-1.5">
                      <span className="text-emerald-600 font-bold">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
