import React, { useState } from 'react';
import {
  Sliders,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileDown,
  RefreshCw,
  Info,
  Shield,
  Layers,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';

export const OptimizationView: React.FC = () => {
  const {
    allocations,
    applyOptimizedAllocations,
    currentUser,
    auditLogs,
  } = useHospital();

  const [isApplying, setIsApplying] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const handleApply = async () => {
    setIsApplying(true);
    try {
      await applyOptimizedAllocations();
      setHasApplied(true);
    } finally {
      setIsApplying(false);
    }
  };

  const REASONING_STEPS = [
    {
      num: '01',
      title: 'Temporal Surge Forecast',
      desc: 'Emergency admissions are forecast to increase by +28% between 18:00 and 22:00 due to evening traffic and acute referrals.',
    },
    {
      num: '02',
      title: 'Critical Occupancy Ceiling',
      desc: 'Current ICU utilization has reached 92.5% with only 3 non-reserved beds available. Unmitigated ingress would trigger diversion protocol.',
    },
    {
      num: '03',
      title: 'Protected Reserve Constraint',
      desc: 'Five ICU beds and three trauma physicians must remain strictly protected for sudden code-blue and Level-1 poly-trauma.',
    },
    {
      num: '04',
      title: 'Staff Availability Balancing',
      desc: 'Two emergency physicians and five critical care nurses are finishing elective rosters and can be safely redeployed without compromising outpatient safety.',
    },
    {
      num: '05',
      title: 'Prescriptive Rebalancing',
      desc: 'Optimization algorithm rebalances beds from HDU flex wing and adjusts OPD physician distribution to keep door-to-doctor time under 34 mins.',
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Top Banner & Current Situation Summary */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#DBD0C5]/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C39A7A]/15 border border-[#C39A7A]/30 text-[#C39A7A] uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                MILP OPTIMIZATION ENGINE v4.2
              </span>
              <span className="text-xs text-[#81776F]">Mixed-Integer Linear Programming</span>
            </div>
            <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading mt-1">
              Resource Optimization Engine
            </h2>
            <p className="text-xs text-[#81776F]">
              Match predicted patient demand with available hospital physical capacity and staffing constraints.
            </p>
          </div>

          {/* Current Situation 3 Metrics */}
          <div className="grid grid-cols-3 gap-3 bg-[#191715] p-2.5 rounded-xl border border-[#DBD0C5]/10">
            <div className="px-2">
              <span className="text-[10px] text-[#81776F] uppercase block">Predicted Demand</span>
              <span className="text-sm font-semibold font-mono text-[#A9685C]">+18% Peak Ingress</span>
            </div>
            <div className="px-2 border-l border-[#DBD0C5]/10">
              <span className="text-[10px] text-[#81776F] uppercase block">Available Capacity</span>
              <span className="text-sm font-semibold font-mono text-[#7C987D]">82% Total Ready</span>
            </div>
            <div className="px-2 border-l border-[#DBD0C5]/10">
              <span className="text-[10px] text-[#81776F] uppercase block">Resource Pressure</span>
              <span className="text-sm font-semibold font-mono text-[#C59A62]">HIGH (ICU 92%)</span>
            </div>
          </div>
        </div>

        {/* Quick Action Trigger */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#B9AEA4]">
            <Shield className="w-4 h-4 text-[#7C987D]" />
            <span>All proposed reallocations honor minimum nurse-patient ratio (1:2) and physician shift limits.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleApply}
              disabled={isApplying || hasApplied}
              className={`py-2 px-4 rounded-lg font-semibold text-xs transition-subtle flex items-center gap-2 shadow-surface ${
                hasApplied
                  ? 'bg-[#7C987D]/20 text-[#7C987D] border border-[#7C987D]/30'
                  : 'bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] hover:-translate-y-0.5'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isApplying ? 'Deploying...' : hasApplied ? 'Allocations Active' : 'Apply Optimal Allocation'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Allocation Table + Explainable Decision Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 7 cols: Recommended Allocation Table */}
        <div className="lg:col-span-7 bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/5 mb-3">
              <div>
                <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
                  Recommended Resource Allocation
                </h3>
                <p className="text-xs text-[#81776F]">
                  Comparative breakdown of baseline vs algorithmically optimized allocation
                </p>
              </div>
              <span className="text-[11px] font-mono text-[#81776F]">6 Asset Adjustments</span>
            </div>

            {/* Clean Enterprise Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#DBD0C5]/10 text-[#81776F] font-medium text-[11px] uppercase tracking-wider">
                    <th className="py-2.5 px-2">Resource</th>
                    <th className="py-2.5 px-2 text-center">Category</th>
                    <th className="py-2.5 px-2 text-right">Current</th>
                    <th className="py-2.5 px-2 text-right">Recommended</th>
                    <th className="py-2.5 px-2 text-right">Change</th>
                    <th className="py-2.5 px-2 text-center">Utilization</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DBD0C5]/5 font-mono">
                  {allocations.map((item) => {
                    const isPositive = item.change > 0;
                    const isNegative = item.change < 0;

                    return (
                      <tr
                        key={item.id}
                        className="hover:bg-[#272421]/60 transition-colors group"
                      >
                        <td className="py-3 px-2">
                          <span className="text-[#F2ECE6] font-medium font-sans block">
                            {item.resource}
                          </span>
                          <span className="text-[10px] text-[#81776F] font-sans truncate max-w-xs block">
                            {item.rationale}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-center">
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#191715] text-[#B9AEA4] border border-[#DBD0C5]/10">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right text-[#B9AEA4] font-medium">
                          {item.current}
                        </td>
                        <td className="py-3 px-2 text-right text-[#F2ECE6] font-bold">
                          {item.recommended}
                        </td>
                        <td className="py-3 px-2 text-right">
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded font-semibold text-[11px] ${
                              isPositive
                                ? 'bg-[#7C987D]/15 text-[#7C987D]'
                                : isNegative
                                ? 'bg-[#C59A62]/15 text-[#C59A62]'
                                : 'text-[#81776F]'
                            }`}
                          >
                            {isPositive ? `+${item.change}` : item.change}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-center text-[11px]">
                          <span className="text-[#81776F]">{item.utilizationCurrent}%</span>
                          <span className="mx-1 text-[#DBD0C5]/30">→</span>
                          <span className="text-[#7C987D] font-bold">{item.utilizationOptimized}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Expected Outcome Metrics Comparison */}
          <div className="mt-5 pt-4 border-t border-[#DBD0C5]/10">
            <h4 className="text-xs font-semibold text-[#81776F] uppercase tracking-wider mb-2.5">
              Projected System Outcome Diff
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 space-y-1">
                <span className="text-[11px] text-[#81776F]">Avg Triage Waiting Time</span>
                <div className="text-sm font-semibold font-mono text-[#7C987D] flex items-center gap-1.5">
                  <ArrowDownRight className="w-4 h-4 text-[#7C987D]" />
                  42 min → 34 min (-19%)
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 space-y-1">
                <span className="text-[11px] text-[#81776F]">Hospital Resource Utilization</span>
                <div className="text-sm font-semibold font-mono text-[#C39A7A] flex items-center gap-1.5">
                  <ArrowUpRight className="w-4 h-4 text-[#C39A7A]" />
                  82% → 89% (Optimal)
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 space-y-1">
                <span className="text-[11px] text-[#81776F]">Emergency Reserve Protocol</span>
                <div className="text-sm font-semibold font-mono text-[#7C987D] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#7C987D]" />
                  100% Protected
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Explainable Decision Panel (01 to 05) */}
        <div className="lg:col-span-5 bg-[#272421] rounded-xl p-5 border border-[#DBD0C5]/15 shadow-elevated flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/10 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[#F2ECE6] font-heading flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C39A7A]" />
                  Why this allocation?
                </h3>
                <p className="text-xs text-[#81776F]">
                  Stepwise transparent reasoning generated by the clinical constraints solver
                </p>
              </div>
            </div>

            {/* 01 - 05 Step Sequence */}
            <div className="space-y-3.5">
              {REASONING_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="p-3 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/10 space-y-1 hover:border-[#C39A7A]/30 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-[#C39A7A] bg-[#191715] px-1.5 py-0.5 rounded border border-[#C39A7A]/20">
                      {step.num}
                    </span>
                    <span className="text-xs font-semibold text-[#F2ECE6]">{step.title}</span>
                  </div>
                  <p className="text-[11px] text-[#B9AEA4] leading-relaxed pl-7">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[#DBD0C5]/10 text-xs text-[#81776F] flex items-center justify-between">
            <span>Clinician Sign-off: Required</span>
            <span className="font-mono text-[11px] text-[#C39A7A]">Human-in-the-Loop Enforced</span>
          </div>
        </div>
      </div>
    </div>
  );
};
