/**
 * GeoRank Pro - One-Click Magic Pitch Pack Builder & Outreach Studio
 * Path: /src/components/outreach/PitchPackView.tsx
 *
 * Combines:
 * 1. 1-Click Magic Pitch Pack Builder (generates & saves a client-ready proposal URL)
 * 2. Live Business Audit Report Snapshot & Competitor Breakdown
 * 3. "What We Do" (4 Local Growth Pillars) & "What You Get" (Deliverables + 90-Day Roadmap)
 * 4. Copyable Cold Email, SMS/Voicemail & Sales Call Objection Scripts
 */

import React, { useState, useMemo } from 'react';
import { useBranding } from '../../lib/context/BrandingContext.tsx';
import type { LocalSeoAuditOutput } from '../../lib/ai/audit-generator.ts';
import type { GridScanSummary } from '../../lib/serp/adapter.ts';
import {
  buildMagicPitchPack,
  formatPitchPackAsMarkdown,
  type MagicPitchPack,
} from '../../lib/pitch/magic-pitch-builder.ts';
import {
  Mail,
  Copy,
  Check,
  Phone,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  TrendingDown,
  Building,
  Target,
  MessageSquare,
  FileText,
  Printer,
  Compass,
  Wand2,
  CheckCircle2,
  Layers,
  Calendar,
  ArrowRight,
  Share2,
  Loader2,
  Award,
} from 'lucide-react';

export interface PitchPackViewProps {
  audit?: Partial<LocalSeoAuditOutput> | null;
  scanSummary?: Partial<GridScanSummary> | null;
  businessName?: string;
  category?: string;
  city?: string;
  onRegenerateAudit?: () => void;
  isRegenerating?: boolean;
  onOpenClientReport?: () => void;
}

const DEFAULT_AUDIT: LocalSeoAuditOutput = {
  executiveSummary:
    'Geo-grid spatial analysis reveals significant centroid lock-in: visibility drops steeply outside your immediate centroid radius. Across the scanned service area, high-margin searchers are routed almost exclusively to nearby competitors.',
  missedRevenueEstimate:
    'Google Maps Local Pack (Top 3) commands ~70% of high-intent phone calls and direction requests. Ranking outside the 3-pack across most of your territory results in an estimated 45 to 65 missed inbound dispatch calls per month.',
  actionPlan: {
    gbpCategories:
      'Audit primary and secondary GBP categories: Ensure your primary category precisely matches your core specialization and add 3 to 5 targeted secondary service categories.',
    citations:
      'Standardize NAP across core data aggregators (Data Axle, Localeze, Foursquare) and sync hyper-local directory citations to reinforce entity authority.',
    reviews:
      'Launch an automated post-job SMS review flow encouraging verified customers to mention specific suburbs, neighborhoods, and service keywords in their feedback.',
    onPageLocalizedContent:
      'Deploy dedicated suburb landing pages with LocalBusiness GeoCoordinates schema markup linked directly to your GBP CID.',
  },
  coldOutreachPitch: {
    subjectLine: 'Quick question regarding local Google Maps reach',
    emailBody:
      'Hi team,\n\nI was running a geo-grid visibility audit for local service providers in your area and pulled up your live Google Maps rank radius.\n\nWhile you rank well right next to your office, your visibility drops outside your immediate 1-mile radius where competitors are capturing 70%+ of the incoming calls.\n\nI compiled a visual color-coded geo-map showing where calls are dropping off. Mind if I send over the screenshot?\n\nBest regards,\nLocal Growth Team',
    smsOrVoicemailScript:
      "Hey, ran a 25-pin Google Maps radar audit across our area—you're strong within 2 blocks, but beyond 1 mile competitors take 70% of phone calls. Mind if I text over the 1-page visual map breakdown?",
  },
};

export const PitchPackView: React.FC<PitchPackViewProps> = ({
  audit: propAudit,
  scanSummary,
  businessName: propBusinessName,
  category: propCategory,
  city: propCity,
  onRegenerateAudit,
  isRegenerating = false,
  onOpenClientReport,
}) => {
  const { branding } = useBranding();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'magic-pack' | 'scripts'>('magic-pack');
  const [isBuilding, setIsBuilding] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState<string | null>(null);
  const [builtPack, setBuiltPack] = useState<MagicPitchPack | null>(null);

  const safeAudit = {
    ...DEFAULT_AUDIT,
    ...(propAudit || {}),
    coldOutreachPitch: {
      ...DEFAULT_AUDIT.coldOutreachPitch,
      ...(propAudit?.coldOutreachPitch || {}),
    },
  };

  const businessName = propBusinessName || scanSummary?.target?.businessName || 'Target Business';
  const keyword = scanSummary?.keyword || propCategory || 'Local Service';
  const category = propCategory || keyword;
  const city = propCity || 'Local Area';
  const totalNodes = scanSummary?.totalNodes || 25;
  const avgRank = scanSummary?.averageRank ? scanSummary.averageRank.toFixed(1) : '8.4';
  const top3Percentage = scanSummary?.top3Percentage ?? 16.0;

  const comp1 = scanSummary?.dominantCompetitors?.[0]?.name || 'Apex Premier Solutions';
  const comp2 = scanSummary?.dominantCompetitors?.[1]?.name || 'Capital City Express Masters';

  // Live preview of the Magic Pitch Pack synced to the active business
  const activePack = useMemo(() => {
    if (builtPack && builtPack.businessName === businessName && builtPack.keyword === keyword) {
      return builtPack;
    }
    return buildMagicPitchPack({
      businessName,
      category,
      city,
      keyword,
      scanId: scanSummary?.scanId || 'latest',
      agencyName: branding.agencyName || 'GeoRank Growth Agency',
      scanSummary,
      audit: safeAudit,
    });
  }, [builtPack, businessName, category, city, keyword, scanSummary, branding.agencyName]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // One-Click Magic Build: Generates & persists the Pitch Pack + Report link
  const handleMagicBuild = async () => {
    setIsBuilding(true);
    try {
      let resolvedScanId = scanSummary?.scanId || 'latest';

      // Ensure the scan report is saved on the server so the embedded report link works
      if (scanSummary && scanSummary.nodes && scanSummary.nodes.length > 0) {
        try {
          const scanSaveRes = await fetch('/api/scans/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              scanId: scanSummary.scanId,
              businessName,
              keyword,
              center: scanSummary.center || { lat: 30.2672, lng: -97.7431 },
              gridSize: scanSummary.gridSize || 5,
              distanceStep: scanSummary.distanceStep || 1.0,
              unit: scanSummary.unit || 'km',
              scanSummary,
              audit: safeAudit,
            }),
          });
          if (scanSaveRes.ok) {
            const scanData = await scanSaveRes.json();
            if (scanData.scanId) resolvedScanId = scanData.scanId;
          }
        } catch {
          // Proceed with existing scanId fallback
        }
      }

      const freshPack = buildMagicPitchPack({
        businessName,
        category,
        city,
        keyword,
        scanId: resolvedScanId,
        reportUrl: `${window.location.origin}/reports/${resolvedScanId}?tier=full`,
        agencyName: branding.agencyName || 'GeoRank Growth Agency',
        scanSummary,
        audit: safeAudit,
      });

      const res = await fetch('/api/pitch-packs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pitchPack: freshPack }),
      });

      if (res.ok) {
        const data = await res.json();
        setBuiltPack(data.pitchPack || freshPack);
        setPublishedUrl(data.pitchUrl || `${window.location.origin}/pitch/${freshPack.pitchId}`);
      } else {
        setBuiltPack(freshPack);
        setPublishedUrl(`${window.location.origin}/pitch/${freshPack.pitchId}`);
      }
      setActiveTab('magic-pack');
    } catch {
      const fallbackUrl = `${window.location.origin}/pitch/${activePack.pitchId}`;
      setPublishedUrl(fallbackUrl);
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Studio Header with 1-Click Magic Builder */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-5 sm:p-6 rounded-2xl border border-slate-800 shadow-lg text-white flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-2 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
            <Wand2 className="w-3 h-3" />
            <span>1-Click Magic Pitch Pack Builder</span>
          </div>
          <h1 className="text-lg sm:text-xl font-bold tracking-tight">
            Client Pitch Pack &amp; Proposal Showcase for {businessName}
          </h1>
          <p className="text-xs text-slate-300">
            Auto-builds a client-ready deck showcasing <strong>What We Do</strong>, <strong>What You Get</strong>, and the live <strong>Business Geo-Grid Report</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleMagicBuild}
            disabled={isBuilding}
            data-testid="magic-build-pitch-btn"
            className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-extrabold shadow-md shadow-emerald-500/20 transition flex items-center space-x-2 cursor-pointer disabled:opacity-60"
          >
            {isBuilding ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Building Pitch Pack...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Magic Build Pitch Pack</span>
              </>
            )}
          </button>

          {onOpenClientReport && (
            <button
              type="button"
              onClick={onOpenClientReport}
              className="px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer border border-white/15"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open Live Report</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3.5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer border border-white/15"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / PDF</span>
          </button>
        </div>
      </div>

      {/* Published Shareable Link Banner */}
      {publishedUrl && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-200">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Share2 className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-emerald-950">
                Magic Pitch Pack Ready to Share!
              </div>
              <div className="text-[11px] text-emerald-700 font-mono truncate">
                {publishedUrl}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => copyToClipboard(publishedUrl, 'pitch-url')}
              className="px-3 py-1.5 bg-white hover:bg-emerald-100 text-emerald-800 border border-emerald-300 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer"
            >
              {copiedKey === 'pitch-url' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Copied Link</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
            <a
              href={publishedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5"
            >
              <span>Preview Client View</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex bg-slate-100 p-1 rounded-xl border border-slate-200/80">
          <button
            type="button"
            onClick={() => setActiveTab('magic-pack')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'magic-pack'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Magic Pitch Showcase (What We Do &amp; Get)</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('scripts')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center space-x-1.5 ${
              activeTab === 'scripts'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Mail className="w-3.5 h-3.5 text-blue-600" />
            <span>Outreach Scripts &amp; Objections</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => copyToClipboard(formatPitchPackAsMarkdown(activePack), 'md-pack')}
            className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer"
          >
            {copiedKey === 'md-pack' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span>Copied Markdown</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5 text-slate-500" />
                <span>Copy Pitch as Markdown</span>
              </>
            )}
          </button>

          {onRegenerateAudit && (
            <button
              type="button"
              onClick={onRegenerateAudit}
              disabled={isRegenerating}
              className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>{isRegenerating ? 'Refreshing...' : 'Refresh AI Copy'}</span>
            </button>
          )}
        </div>
      </div>

      {/* TAB 1: MAGIC PITCH SHOWCASE */}
      {activeTab === 'magic-pack' && (
        <div className="space-y-6">
          {/* Section 1: Business Audit Report Snapshot */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600">
                  Part 1 • Live Business Visibility Report
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  {activePack.headline}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {activePack.subheadline}
                </p>
              </div>
              {onOpenClientReport && (
                <button
                  type="button"
                  onClick={onOpenClientReport}
                  className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <span>View Full Interactive Report</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Target Keyword</span>
                <span className="font-bold text-slate-900 text-sm truncate block mt-0.5">
                  {activePack.keyword}
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Avg Geo-Grid Rank</span>
                <span className="font-bold text-slate-900 text-sm font-mono block mt-0.5">
                  #{activePack.reportSnapshot.averageRank} ({activePack.reportSnapshot.totalNodes} pins)
                </span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                <span className="text-[10px] text-slate-400 font-mono uppercase block">Google 3-Pack Share</span>
                <span
                  className={`font-bold text-sm font-mono block mt-0.5 ${
                    activePack.reportSnapshot.top3Percentage < 30 ? 'text-rose-600' : 'text-emerald-600'
                  }`}
                >
                  {activePack.reportSnapshot.top3Percentage}% In-Pack
                </span>
              </div>
              <div className="bg-rose-50/70 p-3.5 rounded-xl border border-rose-200/70">
                <span className="text-[10px] text-rose-500 font-mono uppercase block">Recoverable Opportunity</span>
                <span className="font-bold text-rose-700 text-sm font-mono block mt-0.5">
                  ${activePack.reportSnapshot.estimatedMonthlyLeak.toLocaleString()}/mo
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-slate-50/80 border border-slate-200/70 rounded-xl p-4 space-y-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-emerald-600" />
                  <span>Diagnostic Finding</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activePack.problemStatement}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {activePack.reportSnapshot.missedRevenueEstimate}
                </p>
              </div>

              <div className="bg-slate-50/80 border border-slate-200/70 rounded-xl p-4 space-y-2.5">
                <div className="text-xs font-bold text-slate-800">Top Competitors Capturing Calls</div>
                <div className="space-y-2">
                  {activePack.reportSnapshot.dominantCompetitors.slice(0, 3).map((comp, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-xs bg-white px-2.5 py-2 rounded-lg border border-slate-200/60"
                    >
                      <span className="font-semibold text-slate-800 truncate pr-2">
                        #{idx + 1} {comp.name}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-emerald-700 shrink-0">
                        {comp.top3SharePercent}% Pack
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: What We Do */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                Part 2 • What We Do
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                Our 4-Pillar Local Growth &amp; Map Dominance Engine
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Everything we execute behind the scenes to push {businessName} into the Google Maps Top 3 across {city}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePack.whatWeDo.map((pillar) => (
                <div
                  key={pillar.id}
                  className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-emerald-50/30 hover:border-emerald-200 transition space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      {pillar.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      {pillar.impactMetric}
                    </span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{pillar.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{pillar.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: What You Get + 90-Day Roadmap */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Deliverables */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  Part 3 • What You Get
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                  Included Deliverables &amp; Value Stack
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activePack.whatYouGet.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl border border-slate-200/70 bg-slate-50/60 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <h4 className="font-bold text-slate-900 text-xs">{item.title}</h4>
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-relaxed">{item.description}</p>
                    <div className="flex items-center justify-between pt-1 text-[10px] font-mono">
                      <span className="text-slate-500">{item.cadence}</span>
                      <span className="font-bold text-emerald-700">{item.includedValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 90-Day Roadmap */}
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                  Execution Timeline
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-0.5 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>90-Day Rollout</span>
                </h2>
              </div>

              <div className="space-y-3">
                {activePack.roadmap.map((phase) => (
                  <div
                    key={phase.phase}
                    className="p-3.5 rounded-xl border border-slate-200/70 bg-slate-50/60 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-slate-900">{phase.phase}: {phase.title}</span>
                      <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold shrink-0">
                        {phase.timeframe}
                      </span>
                    </div>
                    <ul className="space-y-1 text-[11px] text-slate-600">
                      {phase.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COLD OUTREACH SCRIPTS & OBJECTIONS */}
      {activeTab === 'scripts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Email Pitch Card */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-1.5 bg-blue-50 text-blue-600 rounded-lg">
                    <Mail className="w-4 h-4" />
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm">Personalized Cold Email Hook</h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard(
                      `Subject: ${activePack.outreachScripts.subjectLine}\n\n${activePack.outreachScripts.emailBody}`,
                      'email'
                    )
                  }
                  className="text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/70">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">
                  Subject Line:
                </span>
                <p className="text-xs font-bold text-slate-900">
                  {activePack.outreachScripts.subjectLine}
                </p>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/70 font-sans text-xs text-slate-700 whitespace-pre-wrap leading-relaxed min-h-[180px]">
                {activePack.outreachScripts.emailBody}
              </div>
            </div>

            <div className="text-[11px] text-slate-400 flex items-center space-x-1.5 pt-2 border-t border-slate-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Includes direct link to their live Pitch Pack &amp; Geo-Grid Report.</span>
            </div>
          </div>

          {/* Right Column: SMS/Voicemail + Talking Points */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-1.5 bg-purple-50 text-purple-600 rounded-lg">
                    <Phone className="w-4 h-4" />
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm">30-Second Voicemail &amp; SMS Drop</h3>
                </div>
                <button
                  type="button"
                  onClick={() => copyToClipboard(activePack.outreachScripts.smsOrVoicemailScript, 'sms')}
                  className="text-xs font-semibold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg flex items-center space-x-1 transition cursor-pointer"
                >
                  {copiedKey === 'sms' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Script</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/70 text-xs text-slate-700 leading-relaxed italic">
                &quot;{activePack.outreachScripts.smsOrVoicemailScript}&quot;
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2">
                <span className="p-1.5 bg-emerald-50 text-emerald-700 rounded-lg">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-slate-900 text-sm">Sales Call Objection Handling</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-bold text-slate-800 mb-1">
                    &quot;We already rank #1 when I search on my own phone.&quot;
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    <strong>Rebuttal:</strong> &quot;Google personalizes results around your GPS coordinates. At your shop you rank #1, but {totalNodes > 9 ? '2 miles out' : 'across town'} your average rank drops to #{avgRank} where {comp1} and {comp2} capture the 3-pack.&quot;
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <div className="font-bold text-slate-800 mb-1">
                    &quot;We get all our jobs from word of mouth.&quot;
                  </div>
                  <p className="text-slate-600 leading-relaxed">
                    <strong>Rebuttal:</strong> &quot;Word of mouth is great, and when people refer you, the first thing prospects do is search Google Maps. Right now {comp1} has higher 3-pack visibility across {100 - top3Percentage}% of your area.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
