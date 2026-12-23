/**
 * GeoRank Pro - Industry & Business Personalization Engine for Public Reports
 * Path: /src/lib/reports/industry-personalization.ts
 */

export interface IndustryTheme {
  id: 'healthcare' | 'tech' | 'beauty' | 'home_services' | 'legal' | 'general';
  label: string;
  reportTitlePrefix: string;
  audienceTerm: string;
  heroGradient: string;
  badgeClasses: string;
  accentText: string;
  accentBg: string;
  accentBorder: string;
  ctaLabel: string;
}

export function getIndustryPersonalization(
  businessName: string,
  keyword: string,
  category?: string
): IndustryTheme {
  const hay = `${businessName} ${keyword} ${category || ''}`.toLowerCase();

  if (
    hay.includes('chiropract') ||
    hay.includes('spine') ||
    hay.includes('wellness') ||
    hay.includes('dent') ||
    hay.includes('clinic') ||
    hay.includes('physio') ||
    hay.includes('medical') ||
    hay.includes('therapy')
  ) {
    return {
      id: 'healthcare',
      label: 'Healthcare & Patient Growth Audit',
      reportTitlePrefix: 'Local Patient Discovery & Map Dominance Report',
      audienceTerm: 'new patients',
      heroGradient: 'from-slate-950 via-teal-950 to-cyan-950',
      badgeClasses: 'bg-teal-500/20 border-teal-400/30 text-teal-200',
      accentText: 'text-teal-600',
      accentBg: 'bg-teal-50',
      accentBorder: 'border-teal-200',
      ctaLabel: 'Book Your Patient Growth Strategy Call',
    };
  }

  if (
    hay.includes('phone') ||
    hay.includes('gadget') ||
    hay.includes('iphone') ||
    hay.includes('screen') ||
    hay.includes('computer') ||
    hay.includes('tech') ||
    hay.includes('laptop')
  ) {
    return {
      id: 'tech',
      label: 'Device Repair & Local Walk-In Audit',
      reportTitlePrefix: 'Local Walk-In Demand & Map Visibility Report',
      audienceTerm: 'walk-in repair customers',
      heroGradient: 'from-slate-950 via-indigo-950 to-slate-900',
      badgeClasses: 'bg-indigo-500/20 border-indigo-400/30 text-indigo-200',
      accentText: 'text-indigo-600',
      accentBg: 'bg-indigo-50',
      accentBorder: 'border-indigo-200',
      ctaLabel: 'Claim Your Local Repair Growth Plan',
    };
  }

  if (
    hay.includes('hair') ||
    hay.includes('salon') ||
    hay.includes('spa') ||
    hay.includes('beauty') ||
    hay.includes('barber') ||
    hay.includes('balayage') ||
    hay.includes('nails')
  ) {
    return {
      id: 'beauty',
      label: 'Salon & Studio Booking Audit',
      reportTitlePrefix: 'Local Booking Visibility & Client Acquisition Report',
      audienceTerm: 'high-value booking clients',
      heroGradient: 'from-slate-950 via-rose-950 to-slate-900',
      badgeClasses: 'bg-rose-500/20 border-rose-400/30 text-rose-200',
      accentText: 'text-rose-600',
      accentBg: 'bg-rose-50',
      accentBorder: 'border-rose-200',
      ctaLabel: 'Grow Your Studio Bookings',
    };
  }

  if (
    hay.includes('plumb') ||
    hay.includes('drain') ||
    hay.includes('hvac') ||
    hay.includes('roof') ||
    hay.includes('electric') ||
    hay.includes('locksmith') ||
    hay.includes('auto') ||
    hay.includes('repair')
  ) {
    return {
      id: 'home_services',
      label: 'Local Trade & Dispatch Visibility Audit',
      reportTitlePrefix: 'Emergency Dispatch & 3-Pack Territory Report',
      audienceTerm: 'inbound service calls',
      heroGradient: 'from-slate-950 via-slate-900 to-emerald-950',
      badgeClasses: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200',
      accentText: 'text-emerald-600',
      accentBg: 'bg-emerald-50',
      accentBorder: 'border-emerald-200',
      ctaLabel: 'Reclaim Your Service Territory',
    };
  }

  if (hay.includes('law') || hay.includes('attorney') || hay.includes('legal') || hay.includes('cpa')) {
    return {
      id: 'legal',
      label: 'Professional Services Authority Audit',
      reportTitlePrefix: 'Local Authority & Client Inquiry Report',
      audienceTerm: 'qualified client consultations',
      heroGradient: 'from-slate-950 via-blue-950 to-slate-900',
      badgeClasses: 'bg-blue-500/20 border-blue-400/30 text-blue-200',
      accentText: 'text-blue-600',
      accentBg: 'bg-blue-50',
      accentBorder: 'border-blue-200',
      ctaLabel: 'Schedule Your Authority Briefing',
    };
  }

  return {
    id: 'general',
    label: 'Local Market & Google Maps Audit',
    reportTitlePrefix: 'Local Search Visibility & Growth Opportunity Report',
    audienceTerm: 'local buyers',
    heroGradient: 'from-slate-950 via-slate-900 to-emerald-950',
    badgeClasses: 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200',
    accentText: 'text-emerald-600',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-200',
    ctaLabel: 'Activate Your Local Growth Plan',
  };
}
