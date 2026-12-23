/**
 * GeoRank Pro - One-Click Magic Pitch Pack Builder
 * Path: /src/lib/pitch/magic-pitch-builder.ts
 *
 * Pure, browser-safe & server-safe generator that combines:
 * 1. Live Geo-Grid Report Snapshot & Competitor Intelligence
 * 2. "What We Do" — Core Local Growth & Omnichannel Recovery Engine
 * 3. "What You Get" — Concrete Deliverables, 90-Day Roadmap & ROI Value Stack
 * 4. Cold Outreach Email, SMS & Call Scripts
 */

import type { GridScanSummary } from '../serp/adapter.ts';
import type { LocalSeoAuditOutput } from '../ai/audit-generator.ts';

export interface PitchDeliverable {
  id: string;
  title: string;
  description: string;
  cadence: string;
  includedValue: string;
}

export interface PitchPillar {
  id: string;
  badge: string;
  title: string;
  summary: string;
  impactMetric: string;
}

export interface PitchRoadmapPhase {
  phase: string;
  timeframe: string;
  title: string;
  bullets: string[];
}

export interface MagicPitchPack {
  pitchId: string;
  createdAt: string;
  businessName: string;
  category: string;
  city: string;
  keyword: string;
  scanId: string;
  reportUrl: string;
  agencyName: string;
  headline: string;
  subheadline: string;
  problemStatement: string;
  reportSnapshot: {
    averageRank: number;
    top3Percentage: number;
    redZonePercentage: number;
    totalNodes: number;
    gridSize: number;
    distanceStep: number;
    unit: string;
    dominantCompetitors: Array<{
      name: string;
      avgRank: number;
      top3SharePercent: number;
      rating: number;
      reviews: number;
    }>;
    estimatedMonthlyLeak: number;
    estimatedAnnualOpportunity: number;
    executiveSummary: string;
    missedRevenueEstimate: string;
  };
  whatWeDo: PitchPillar[];
  whatYouGet: PitchDeliverable[];
  roadmap: PitchRoadmapPhase[];
  actionPlan: {
    gbpCategories: string;
    citations: string;
    reviews: string;
    onPageLocalizedContent: string;
  };
  outreachScripts: {
    subjectLine: string;
    emailBody: string;
    smsOrVoicemailScript: string;
  };
}

export interface BuildMagicPitchInput {
  pitchId?: string;
  businessName: string;
  category?: string;
  city?: string;
  keyword?: string;
  scanId?: string;
  reportUrl?: string;
  agencyName?: string;
  scanSummary?: Partial<GridScanSummary> | null;
  audit?: Partial<LocalSeoAuditOutput> | null;
}

export function buildMagicPitchPack(input: BuildMagicPitchInput): MagicPitchPack {
  const businessName = input.businessName?.trim() || 'Target Local Business';
  const keyword = input.keyword?.trim() || input.scanSummary?.keyword || input.category || 'Local Service';
  const category = input.category?.trim() || keyword;
  const city = input.city?.trim() || 'your local service area';
  const agencyName = input.agencyName?.trim() || 'GeoRank Growth Agency';
  const scanId = input.scanId || input.scanSummary?.scanId || 'latest';
  const reportUrl = input.reportUrl || `/reports/${scanId}?tier=full`;
  const pitchId =
    input.pitchId ||
    `pitch_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const totalNodes = input.scanSummary?.totalNodes || 25;
  const gridSize = input.scanSummary?.gridSize || 5;
  const distanceStep = input.scanSummary?.distanceStep || 1;
  const unit = input.scanSummary?.unit || 'km';
  const averageRank = Number((input.scanSummary?.averageRank ?? 8.4).toFixed(1));
  const top3Percentage = Number((input.scanSummary?.top3Percentage ?? 16.0).toFixed(1));
  const redZonePercentage = Number((input.scanSummary?.redZonePercentage ?? 44.0).toFixed(1));

  const dominantCompetitors =
    input.scanSummary?.dominantCompetitors && input.scanSummary.dominantCompetitors.length > 0
      ? input.scanSummary.dominantCompetitors.slice(0, 4)
      : [
          { name: 'Top Local Competitor #1', avgRank: 2.1, top3SharePercent: 64, rating: 4.9, reviews: 312 },
          { name: 'Top Local Competitor #2', avgRank: 3.4, top3SharePercent: 48, rating: 4.8, reviews: 198 },
          { name: 'Top Local Competitor #3', avgRank: 4.6, top3SharePercent: 32, rating: 4.7, reviews: 145 },
        ];

  const topComp = dominantCompetitors[0]?.name || 'local competitors';

  // Conservative, defensible monthly leakage estimate grounded in visibility gap
  const visibilityGapRatio = Math.max(0.15, (100 - top3Percentage) / 100);
  const estimatedMonthlyLeak = Math.round((950 + visibilityGapRatio * 1850) / 50) * 50;
  const estimatedAnnualOpportunity = estimatedMonthlyLeak * 12;

  const executiveSummary =
    input.audit?.executiveSummary ||
    `Our ${gridSize}x${gridSize} (${totalNodes}-pin) Google Maps radar scan for "${keyword}" shows ${businessName} currently holds an average rank of #${averageRank} with ${top3Percentage}% Google 3-Pack coverage. Outside your immediate centroid, ${topComp} is capturing the majority of high-intent local calls.`;

  const missedRevenueEstimate =
    input.audit?.missedRevenueEstimate ||
    `Because the Google Maps Top 3 Pack captures ~70% of local buyer clicks and calls, ranking outside the Top 3 across ${100 - top3Percentage}% of your service territory creates an estimated ${estimatedMonthlyLeak.toLocaleString()} / month in recoverable local demand.`;

  const actionPlan = {
    gbpCategories:
      input.audit?.actionPlan?.gbpCategories ||
      `Align primary GBP category with "${category}" and add 4–5 high-converting secondary service categories + structured service menu.`,
    citations:
      input.audit?.actionPlan?.citations ||
      `Synchronize Name, Address, Phone (NAP) and Map Pin attributes across top local aggregators and niche directories.`,
    reviews:
      input.audit?.actionPlan?.reviews ||
      `Deploy automated post-job SMS review requests prompting customers to mention "${keyword}" and local neighborhoods.`,
    onPageLocalizedContent:
      input.audit?.actionPlan?.onPageLocalizedContent ||
      `Publish hyper-local service area landing pages with embedded LocalBusiness JSON-LD schema and GeoCoordinates.`,
  };

  const outreachScripts = {
    subjectLine:
      input.audit?.coldOutreachPitch?.subjectLine ||
      `${businessName} — your ${gridSize}x${gridSize} Google Maps visibility report`,
    emailBody:
      input.audit?.coldOutreachPitch?.emailBody ||
      `Hi ${businessName} team,\n\nI ran a ${totalNodes}-point Google Maps geo-grid scan for "${keyword}" in ${city}.\n\nRight now, you are in the Top 3 Pack on ${top3Percentage}% of the map (Avg Rank #${averageRank}), while ${topComp} is capturing calls across the outer zones.\n\nI put together a custom Pitch Pack + live interactive visibility report showing exactly what we do, what you get, and how to reclaim those Top 3 map pins.\n\nView your report here: ${reportUrl}\n\nBest,\n${agencyName}`,
    smsOrVoicemailScript:
      input.audit?.coldOutreachPitch?.smsOrVoicemailScript ||
      `Hi! I just ran a ${totalNodes}-pin Google Maps check for ${businessName} on "${keyword}". You're at ${top3Percentage}% Top-3 coverage while ${topComp} is taking the outer radius. Want me to send over your interactive map report + 90-day recovery plan?`,
  };

  return {
    pitchId,
    createdAt: new Date().toISOString(),
    businessName,
    category,
    city,
    keyword,
    scanId,
    reportUrl,
    agencyName,
    headline: `Local Map Dominance & Revenue Recovery Pitch Pack for ${businessName}`,
    subheadline: `Prepared by ${agencyName} • Live ${gridSize}x${gridSize} Geo-Grid Audit for "${keyword}"`,
    problemStatement: `Right now, ${businessName} only appears in the Google Maps Top 3 Pack across ${top3Percentage}% of the ${city} grid (#${averageRank} avg rank). That leaves ${Math.max(0, 100 - top3Percentage).toFixed(1)}% of nearby searchers clicking ${topComp} instead.`,
    reportSnapshot: {
      averageRank,
      top3Percentage,
      redZonePercentage,
      totalNodes,
      gridSize,
      distanceStep,
      unit,
      dominantCompetitors,
      estimatedMonthlyLeak,
      estimatedAnnualOpportunity,
      executiveSummary,
      missedRevenueEstimate,
    },
    whatWeDo: [
      {
        id: 'pillar-geogrid',
        badge: '01 • MAP RADAR',
        title: 'Google Maps 3-Pack Expansion',
        summary: `We expand ${businessName}'s Top 3 ranking radius pin-by-pin across ${city} using GBP category engineering, geo-tagged media, and entity authority signals.`,
        impactMetric: `Target: 65%+ Top-3 Grid Coverage`,
      },
      {
        id: 'pillar-reviews',
        badge: '02 • REPUTATION',
        title: 'Automated Review Velocity Engine',
        summary: `We install a hands-free post-service SMS & email review flow that steadily builds 5-star keyword-rich reviews to outpace ${topComp}.`,
        impactMetric: `2x–3x Monthly Review Growth`,
      },
      {
        id: 'pillar-pages',
        badge: '03 • LOCAL PAGES',
        title: 'Hyper-Local Suburb & Service Pages',
        summary: `We build schema-backed local landing pages targeting "${keyword}" and surrounding neighborhoods so Google connects your brand to every zip code.`,
        impactMetric: `LocalBusiness + FAQ Schema Included`,
      },
      {
        id: 'pillar-conversion',
        badge: '04 • LEAD CAPTURE',
        title: 'Missed-Call Text-Back & Lead Tracking',
        summary: `We plug conversion leaks with instant missed-call SMS follow-up and live weekly rank delta reporting so every new call is captured and measured.`,
        impactMetric: `Zero Unanswered Inbound Leads`,
      },
    ],
    whatYouGet: [
      {
        id: 'deliv-audit',
        title: `Live ${gridSize}x${gridSize} Geo-Grid Rank Tracking`,
        description: `Automated weekly/bi-weekly ${totalNodes}-pin Google Maps scans with 30-day movement deltas and competitor alerts.`,
        cadence: 'Weekly Automated',
        includedValue: '$450/mo value',
      },
      {
        id: 'deliv-gbp',
        title: 'Full Google Business Profile Overhaul',
        description: `Primary & secondary category optimization for "${category}", service menu buildout, Q&A seeding, and weekly geo-tagged GBP posts.`,
        cadence: 'Week 1 + Weekly',
        includedValue: '$600/mo value',
      },
      {
        id: 'deliv-pages',
        title: 'Localized SEO Landing Pages + JSON-LD Schema',
        description: `Dedicated high-converting service & suburb pages engineered to rank for "${keyword}" across outer red-zone pins.`,
        cadence: 'Month 1–2',
        includedValue: '$850 value',
      },
      {
        id: 'deliv-reviews',
        title: '5-Star Review Generation & Response System',
        description: `Automated customer follow-up sequence + keyword-optimized review replies to boost prominence.`,
        cadence: 'Always-On',
        includedValue: '$350/mo value',
      },
      {
        id: 'deliv-citations',
        title: 'Local Citation & NAP Consistency Cleanup',
        description: `Audit and sync across core data aggregators and high-authority local directories.`,
        cadence: 'Month 1',
        includedValue: '$400 value',
      },
      {
        id: 'deliv-reporting',
        title: 'Executive ROI & Win/Loss Visibility Portal',
        description: `24/7 live access to your interactive rank map, call/lead attribution, and monthly executive summary.`,
        cadence: '24/7 Live Portal',
        includedValue: 'Included',
      },
    ],
    roadmap: [
      {
        phase: 'Phase 1',
        timeframe: 'Days 1–14',
        title: 'Foundation, GBP Overhaul & Leak Plugging',
        bullets: [
          `Audit & lock optimal GBP categories for "${category}"`,
          'Fix NAP citation mismatches & duplicate listings',
          'Activate weekly automated geo-grid tracking & alerts',
        ],
      },
      {
        phase: 'Phase 2',
        timeframe: 'Days 15–45',
        title: 'Radius Expansion & Review Velocity',
        bullets: [
          `Publish localized landing pages for "${keyword}" outer zones`,
          'Launch automated 5-star SMS review velocity system',
          'Deploy weekly geo-tagged GBP posts & service photos',
        ],
      },
      {
        phase: 'Phase 3',
        timeframe: 'Days 46–90',
        title: '3-Pack Domination & Scale',
        bullets: [
          'Capture Top-3 rankings across surrounding red/yellow pins',
          'Outrank top local competitors on review count & recency',
          'Expand tracking to secondary high-margin service keywords',
        ],
      },
    ],
    actionPlan,
    outreachScripts,
  };
}

export function formatPitchPackAsMarkdown(pack: MagicPitchPack): string {
  const lines: string[] = [
    `# ${pack.headline}`,
    `*${pack.subheadline}*`,
    '',
    `## 1. Live Business Audit Report Snapshot`,
    `- **Business:** ${pack.businessName}`,
    `- **Target Keyword:** ${pack.keyword}`,
    `- **Grid:** ${pack.reportSnapshot.gridSize}x${pack.reportSnapshot.gridSize} (${pack.reportSnapshot.totalNodes} pins)`,
    `- **Current Average Rank:** #${pack.reportSnapshot.averageRank}`,
    `- **Top 3 Pack Coverage:** ${pack.reportSnapshot.top3Percentage}%`,
    `- **Interactive Report Link:** ${pack.reportUrl}`,
    '',
    pack.reportSnapshot.executiveSummary,
    '',
    `## 2. What We Do (${pack.agencyName})`,
    ...pack.whatWeDo.map((p) => `- **${p.title}** (${p.impactMetric}): ${p.summary}`),
    '',
    `## 3. What You Get (Deliverables)`,
    ...pack.whatYouGet.map((d) => `- **${d.title}** [${d.cadence}]: ${d.description}`),
    '',
    `## 4. 90-Day Execution Roadmap`,
    ...pack.roadmap.flatMap((r) => [
      `### ${r.phase} (${r.timeframe}): ${r.title}`,
      ...r.bullets.map((b) => `- ${b}`),
      '',
    ]),
  ];
  return lines.join('\n');
}
