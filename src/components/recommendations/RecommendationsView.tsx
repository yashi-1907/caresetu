import React, { useState } from 'react';
import { Brain, Check, Edit3, X, Sparkles, ChevronDown, ChevronUp, Clock, UserCheck, Shield } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';

export const RecommendationsView: React.FC = () => {
  const { recommendations, approveRecommendation, rejectRecommendation, currentUser, auditLogs } = useHospital();
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'MODIFIED' | 'REJECTED'>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>('rec-icu-01');

  const filteredRecs = recommendations.filter((r) => {
    if (filter === 'ALL') return true;
    return r.status === filter;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header Banner */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C39A7A]/15 border border-[#C39A7A]/30 text-[#C39A7A] uppercase tracking-wider flex items-center gap-1">
              <Brain className="w-3 h-3" />
              EXPLAINABLE CLINICAL INTERVENTIONS
            </span>
            <span className="text-xs text-[#81776F]">Human Approval Enforced</span>
          </div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            AI Optimization Recommendations
          </h2>
          <p className="text-xs text-[#81776F]">
            Transparent algorithmic proposals for bed reallocation, physician shift extensions, and scanner buffering.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-[#191715] p-1 rounded-lg border border-[#DBD0C5]/10">
          {(['ALL', 'PENDING', 'APPROVED'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded text-xs font-mono font-medium transition-subtle ${
                filter === f
                  ? 'bg-[#C39A7A] text-[#1F1D1B] font-semibold'
                  : 'text-[#81776F] hover:text-[#F2ECE6]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-4">
        {filteredRecs.map((rec) => {
          const isPending = rec.status === 'PENDING';
          const isApproved = rec.status === 'APPROVED';

          return (
            <div
              key={rec.id}
              className={`bg-[#272421] rounded-xl p-5 border shadow-elevated transition-colors ${
                isPending
                  ? 'border-[#C39A7A]/30 hover:border-[#C39A7A]/50'
                  : 'border-[#DBD0C5]/10'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#DBD0C5]/10">
                <div className="flex items-center gap-2.5">
                  <StatusBadge status={rec.priority} size="sm" />
                  <span className="text-xs font-mono text-[#81776F]">{rec.id}</span>
                  <span className="text-xs text-[#81776F]">· {rec.timestamp}</span>
                </div>
                <StatusBadge status={rec.status} size="sm" />
              </div>

              <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Left 8 cols: Title, Action, and Expected Impact */}
                <div className="lg:col-span-8 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
                      {rec.title}
                    </h3>
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-[#A9685C]/20 border border-[#A9685C]/30 text-[#A9685C]">
                      {rec.predictedIncrease}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/10 text-xs text-[#F2ECE6] leading-relaxed">
                    <span className="text-[#C39A7A] font-semibold block mb-0.5">Proposed Action:</span>
                    {rec.actionSummary}
                  </div>

                  {/* Impact metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {rec.impactMetrics.map((imp, idx) => (
                      <div key={idx} className="p-2.5 rounded bg-[#211F1D] border border-[#DBD0C5]/5 text-center">
                        <div className="text-[10px] text-[#81776F] truncate">{imp.label}</div>
                        <div className="text-xs font-bold text-[#F2ECE6] font-mono mt-0.5">{imp.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Explainable accordion */}
                  <div className="pt-2">
                    <button
                      onClick={() => setExpandedId(expandedId === rec.id ? null : rec.id)}
                      className="text-xs text-[#C39A7A] hover:underline flex items-center gap-1 font-medium"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{expandedId === rec.id ? 'Hide Rationale' : 'View Explainable Rationale (5 Steps)'}</span>
                      {expandedId === rec.id ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>

                    {expandedId === rec.id && (
                      <div className="mt-2 p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 space-y-1 text-xs text-[#B9AEA4] animate-in fade-in">
                        {rec.explanations.map((exp, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-[#C39A7A] font-mono text-[10px] mt-0.5">0{idx + 1}.</span>
                            <span>{exp}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right 4 cols: Suggested Allocations & Actions */}
                <div className="lg:col-span-4 bg-[#211F1D] p-3.5 rounded-xl border border-[#DBD0C5]/10 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-[11px] font-semibold text-[#81776F] uppercase tracking-wider block mb-2">
                      Suggested Reallocations
                    </span>
                    <div className="space-y-1.5 text-xs font-mono">
                      {rec.suggestedAllocations.map((alloc, i) => (
                        <div key={i} className="flex items-center justify-between p-1.5 rounded bg-[#191715]">
                          <span className="text-[#F2ECE6] font-sans text-[11px] truncate max-w-[130px]">
                            {alloc.resource}
                          </span>
                          <span className="text-[#7C987D] font-bold">
                            {alloc.delta > 0 ? `+${alloc.delta}` : alloc.delta}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Approve / Reject Buttons */}
                  <div className="pt-3 border-t border-[#DBD0C5]/10">
                    {isPending ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => approveRecommendation(rec.id)}
                          className="flex-1 py-2 px-3 bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] font-semibold text-xs rounded-lg transition-subtle flex items-center justify-center gap-1.5 shadow-surface hover:-translate-y-0.5"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button
                          onClick={() => rejectRecommendation(rec.id)}
                          className="py-2 px-3 bg-transparent hover:bg-[#191715] border border-[#DBD0C5]/20 text-[#81776F] hover:text-[#A9685C] text-xs rounded-lg transition-colors"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <div className="text-center py-1.5 text-xs text-[#7C987D] font-medium bg-[#7C987D]/10 rounded border border-[#7C987D]/20">
                        ✓ Approved by {rec.approvedBy || currentUser.name}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
