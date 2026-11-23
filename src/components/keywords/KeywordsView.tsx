/**
 * GeoRank Pro - Dedicated Keywords Tracking Metrics Table & Sub-View
 * Path: /src/components/keywords/KeywordsView.tsx
 *
 * Implements a comprehensive keyword tracking table displaying:
 * - Keyword search terms with inline Edit (Pencil) and Delete (Trash) controls
 * - Tracking frequency (Weekly, Daily, etc.)
 * - Current SERP Rank (#4.2, #5.4)
 * - 30-Day Movement delta badges (▲ +1.8, ▼ -1.6, ● 0.0)
 * - Top 3 In-Pack coverage % with visual meter
 * - Last Checked scan timestamp
 * - Actions: Immediate Re-scan, Rename/Edit, Delete, and Tracking Configuration
 */

import React, { useState } from 'react';
import {
  Tag,
  Clock,
  RotateCw,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  AlertCircle,
} from 'lucide-react';
import type { KeywordChip } from '../map/ProfitMapsView.tsx';
import type { KeywordDelta } from '../../lib/types.ts';

export interface KeywordsViewProps {
  businessName: string;
  category?: string;
  keywords: KeywordChip[];
  keywordDeltas?: Record<string, KeywordDelta>;
  trackingFrequency?: string;
  activeKeyword: string;
  onSelectKeyword?: (keyword: string) => void;
  onRescanKeyword?: (keyword: string) => void;
  onOpenTrackingModal?: () => void;
  onOpenAddKeyword?: () => void;
  onOpenDiscovery?: () => void;
  onDeleteKeyword?: (keyword: string) => void;
  onEditKeyword?: (oldKeyword: string, newKeyword: string) => void;
  onAddKeyword?: (newKeyword: string) => void;
}

export const KeywordsView: React.FC<KeywordsViewProps> = ({
  businessName,
  keywords,
  keywordDeltas = {},
  trackingFrequency = 'weekly',
  activeKeyword,
  onSelectKeyword,
  onRescanKeyword,
  onOpenTrackingModal,
  onOpenAddKeyword,
  onOpenDiscovery,
  onDeleteKeyword,
  onEditKeyword,
  onAddKeyword,
}) => {
  // Inline editing state for existing keywords
  const [editingKeyword, setEditingKeyword] = useState<string | null>(null);
  const [editInputValue, setEditInputValue] = useState<string>('');

  // Inline quick-add state
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddValue, setQuickAddValue] = useState('');

  // Start editing a keyword
  const startEditing = (kw: string) => {
    setEditingKeyword(kw);
    setEditInputValue(kw);
  };

  // Commit editing a keyword
  const commitEdit = (oldKw: string) => {
    const trimmed = editInputValue.trim();
    if (trimmed && trimmed.toLowerCase() !== oldKw.toLowerCase() && onEditKeyword) {
      onEditKeyword(oldKw, trimmed);
    }
    setEditingKeyword(null);
    setEditInputValue('');
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingKeyword(null);
    setEditInputValue('');
  };

  // Submit quick add keyword
  const handleQuickAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickAddValue.trim();
    if (!trimmed) return;
    if (onAddKeyword) {
      onAddKeyword(trimmed);
    } else if (onOpenAddKeyword) {
      onOpenAddKeyword();
    }
    setQuickAddValue('');
    setIsQuickAddOpen(false);
  };

  return (
    <div
      data-testid="keywords-metrics-table-container"
      className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-4 w-full overflow-hidden"
    >
      {/* Table Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-100">
        <div>
          <div className="flex items-center space-x-2">
            <Tag className="w-4 h-4 text-emerald-600" />
            <h3 className="font-bold text-slate-900 text-sm sm:text-base">
              Keyword Tracking &amp; Volatility Metrics
            </h3>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              {keywords.length} Tracked
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Real-time SERP deltas and automated tracking performance for <strong className="text-slate-800">{businessName}</strong>
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-auto flex-wrap gap-y-2">
          {onOpenDiscovery && (
            <button
              type="button"
              onClick={onOpenDiscovery}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold transition cursor-pointer"
              title="Automatically discover keywords matching this business"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Discover Keywords</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (onAddKeyword) {
                setIsQuickAddOpen(!isQuickAddOpen);
              } else if (onOpenAddKeyword) {
                onOpenAddKeyword();
              }
            }}
            className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Keyword</span>
          </button>
        </div>
      </div>

      {/* Quick Add Inline Form */}
      {isQuickAddOpen && (
        <form
          onSubmit={handleQuickAddSubmit}
          className="flex items-center gap-2 p-3 bg-emerald-50/60 border border-emerald-200/80 rounded-xl animate-in fade-in duration-150"
        >
          <Tag className="w-4 h-4 text-emerald-600 shrink-0 ml-1" />
          <input
            type="text"
            autoFocus
            value={quickAddValue}
            onChange={(e) => setQuickAddValue(e.target.value)}
            placeholder="Type a new keyword for this business (e.g. Phone Repair, iPhone Screen Repair)..."
            className="flex-1 bg-white border border-emerald-300 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 font-medium"
          />
          <button
            type="submit"
            disabled={!quickAddValue.trim()}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-lg text-xs font-bold transition cursor-pointer shrink-0"
          >
            Add &amp; Scan
          </button>
          <button
            type="button"
            onClick={() => {
              setIsQuickAddOpen(false);
              setQuickAddValue('');
            }}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg transition cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </form>
      )}

      {/* Responsive Table Wrapper */}
      <div className="overflow-x-auto -mx-5 sm:mx-0">
        <table className="w-full text-left border-collapse min-w-[760px]" data-testid="keywords-table">
          <thead>
            <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/60">
              <th className="py-2.5 px-4 rounded-l-xl">Keyword</th>
              <th className="py-2.5 px-3">Frequency</th>
              <th className="py-2.5 px-3">Current Rank</th>
              <th className="py-2.5 px-3">30-Day Movement</th>
              <th className="py-2.5 px-3">Top 3 In-Pack</th>
              <th className="py-2.5 px-3">Last Checked</th>
              <th className="py-2.5 px-4 text-right rounded-r-xl">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs">
            {keywords.map((chip) => {
              const kw = chip.keyword;
              const isSelected = activeKeyword.toLowerCase() === kw.toLowerCase();
              const isEditing = editingKeyword === kw;

              const delta = keywordDeltas[kw] || (chip.delta ? {
                keyword: kw,
                avgSerpDelta: chip.delta.avgSerpDelta,
                inPackDelta: 0,
                currentAvgSerp: chip.averageRank,
                badgeText: chip.delta.shortText,
                isPositive: chip.delta.isPositive,
                isNegative: chip.delta.isNegative,
                status: chip.delta.isPositive ? 'improved' : chip.delta.isNegative ? 'dropped' : 'stable',
              } : null);

              const deltaText = delta?.badgeText || (chip.delta?.shortText ?? '● 0.0');
              const isPos = delta ? delta.isPositive : (chip.delta?.isPositive ?? false);
              const isNeg = delta ? delta.isNegative : (chip.delta?.isNegative ?? false);

              const rankNum = delta?.currentAvgSerp || chip.averageRank;
              const formattedRank = typeof rankNum === 'number' ? `#${rankNum.toFixed(1)}` : '#—';
              const lastCheckedText = delta?.lastScannedAt
                ? new Date(delta.lastScannedAt).toLocaleDateString([], { month: 'short', day: 'numeric' })
                : 'Today';

              return (
                <tr
                  key={chip.id}
                  data-testid={`keyword-row-${chip.id}`}
                  onClick={() => !isEditing && onSelectKeyword && onSelectKeyword(kw)}
                  className={`transition group ${
                    isEditing
                      ? 'bg-amber-50/30'
                      : isSelected
                      ? 'bg-emerald-50/40 font-medium cursor-pointer'
                      : 'hover:bg-slate-50/80 cursor-pointer'
                  }`}
                >
                  {/* Column 1: Keyword with Inline Edit */}
                  <td className="py-3 px-4">
                    {isEditing ? (
                      <div className="flex items-center space-x-1.5" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="text"
                          autoFocus
                          value={editInputValue}
                          onChange={(e) => setEditInputValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitEdit(kw);
                            if (e.key === 'Escape') cancelEdit();
                          }}
                          className="bg-white border border-emerald-400 rounded-lg px-2 py-1 text-xs font-semibold text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/20 max-w-[220px]"
                        />
                        <button
                          type="button"
                          onClick={() => commitEdit(kw)}
                          className="p-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md cursor-pointer transition"
                          title="Save keyword name"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="p-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-md cursor-pointer transition"
                          title="Cancel edit"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <Tag className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                        <span className="font-semibold text-slate-900 group-hover:text-emerald-700 transition">
                          {kw}
                        </span>
                        {isSelected && (
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-100 text-emerald-800">
                            Active Map
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* Column 2: Frequency */}
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200 capitalize">
                      <Clock className="w-2.5 h-2.5 text-slate-500" />
                      <span>{trackingFrequency || 'Weekly'}</span>
                    </span>
                  </td>

                  {/* Column 3: Current Rank */}
                  <td className="py-3 px-3">
                    <span
                      className={`font-mono font-bold text-xs px-2 py-0.5 rounded-md ${
                        rankNum <= 3
                          ? 'bg-emerald-100 text-emerald-800'
                          : rankNum <= 10
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {formattedRank}
                    </span>
                  </td>

                  {/* Column 4: 30-Day Movement Delta Badge */}
                  <td className="py-3 px-3">
                    <span
                      data-testid={`keyword-table-delta-${chip.id}`}
                      className={`inline-flex items-center gap-1 font-mono font-bold text-xs px-2 py-0.5 rounded-md border ${
                        isPos
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : isNeg
                          ? 'bg-rose-50 text-rose-700 border-rose-200'
                          : 'bg-slate-50 text-slate-600 border-slate-200'
                      }`}
                    >
                      {deltaText}
                    </span>
                  </td>

                  {/* Column 5: Top 3 In-Pack */}
                  <td className="py-3 px-3">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono text-xs font-semibold text-slate-800">
                        {chip.top3Percentage}%
                      </span>
                      <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden hidden sm:block">
                        <div
                          className={`h-full rounded-full ${
                            chip.top3Percentage >= 30
                              ? 'bg-emerald-600'
                              : chip.top3Percentage >= 10
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${Math.min(100, chip.top3Percentage)}%` }}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Column 6: Last Checked */}
                  <td className="py-3 px-3 text-slate-500 text-[11px]">
                    <span>{lastCheckedText}</span>
                  </td>

                  {/* Column 7: Actions (Re-scan, Edit, Delete, Track) */}
                  <td className="py-3 px-4 text-right">
                    <div className="inline-flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
                      {/* Re-scan */}
                      {onRescanKeyword && (
                        <button
                          type="button"
                          onClick={() => onRescanKeyword(kw)}
                          className="p-1.5 text-slate-400 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition cursor-pointer"
                          title={`Run immediate scan for "${kw}"`}
                        >
                          <RotateCw className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Edit / Rename */}
                      {onEditKeyword && !isEditing && (
                        <button
                          type="button"
                          onClick={() => startEditing(kw)}
                          className="p-1.5 text-slate-400 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition cursor-pointer"
                          title={`Edit/Rename keyword "${kw}"`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Delete */}
                      {onDeleteKeyword && (
                        <button
                          type="button"
                          onClick={() => {
                            if (keywords.length <= 1) {
                              alert('At least one keyword is required to maintain rank tracking.');
                              return;
                            }
                            if (window.confirm(`Remove keyword "${kw}" from this business?`)) {
                              onDeleteKeyword(kw);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                          title={`Delete keyword "${kw}"`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Track Configuration */}
                      {onOpenTrackingModal && (
                        <button
                          type="button"
                          onClick={onOpenTrackingModal}
                          className="inline-flex items-center space-x-1 px-2 py-1 text-[11px] font-semibold text-slate-600 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 rounded-lg transition cursor-pointer ml-1"
                          title="Configure tracking & alerts"
                        >
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span>Track</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {keywords.length === 0 && (
        <div className="py-8 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
          <AlertCircle className="w-6 h-6 text-slate-300" />
          <span>No tracked keywords configured for this business yet.</span>
          {onOpenDiscovery && (
            <button
              type="button"
              onClick={onOpenDiscovery}
              className="mt-1 px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-semibold hover:bg-emerald-700 transition cursor-pointer"
            >
              Discover Keywords for {businessName}
            </button>
          )}
        </div>
      )}
    </div>
  );
};
