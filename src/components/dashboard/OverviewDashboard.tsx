import React, { useState } from 'react';
import {
  Brain,
  Shield,
  TrendingUp,
  Sliders,
  ChevronDown,
  ChevronUp,
  Check,
  Edit3,
  X,
  AlertCircle,
  Clock,
  ArrowRight,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Area,
  ComposedChart,
} from 'recharts';
import { useHospital } from '../../context/HospitalContext';
import { MetricCard } from '../common/MetricCard';
import { StatusBadge } from '../common/StatusBadge';
import { FORECAST_24H, FORECAST_7D, FORECAST_30D } from '../../data/mockData';

export const OverviewDashboard: React.FC = () => {
  const {
    metrics,
    resourcePressure,
    departments,
    recommendations,
    protectedCapacity,
    approveRecommendation,
    rejectRecommendation,
    setActiveNav,
    currentUser,
  } = useHospital();

  const [forecastHorizon, setForecastHorizon] = useState<'24H' | '7D' | '30D'>('24H');
  const [expandedExplanationId, setExpandedExplanationId] = useState<string | null>('rec-icu-01');
  const [isApproving, setIsApproving] = useState<string | null>(null);

  const forecastData =
    forecastHorizon === '7D'
      ? FORECAST_7D
      : forecastHorizon === '30D'
      ? FORECAST_30D
      : FORECAST_24H;

  const topRecommendation = recommendations.find((r) => r.status === 'PENDING') || recommendations[0];

  const handleApprove = async (recId: string) => {
    setIsApproving(recId);
    try {
      await approveRecommendation(recId);
    } finally {
      setIsApproving(null);
    }
  };

  const handleReject = async (recId: string) => {
    await rejectRecommendation(recId);
  };

  return (
    <div className="space-y-6 pb-8">
      {/* 6 Top Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 lg:gap-4">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.id}
            data={metric}
            onClick={() => {
              if (metric.id === 'beds') setActiveNav('beds');
              if (metric.id === 'doctors') setActiveNav('doctors');
              if (metric.id === 'diagnostics') setActiveNav('diagnostics');
              if (metric.id === 'appointments') setActiveNav('appointments');
              if (metric.id === 'alerts') setActiveNav('alerts');
            }}
          />
        ))}
      </div>

      {/* Row 2: Resource Pressure Panel & AI Recommendation Engine */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 cols: Resource Pressure Panel */}
        <div className="lg:col-span-7 bg-card rounded-xl p-6 border border-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between pb-4 border-b border-subtle mb-6">
              <div>
                <h3 className="text-sm font-medium text-[#F2ECE6]">
                  Resource Pressure
                </h3>
                <p className="text-xs text-muted">
                  Current utilization across critical resources
                </p>
              </div>
              <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider text-muted font-medium">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-accent"></span>
                  Utilized
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#885E43]"></span>
                  Reserved
                </span>
              </div>
            </div>

            {/* 4 Horizontal Resource Rows */}
            <div className="space-y-6">
              {resourcePressure.map((res) => {
                const isCritical = res.status === 'CRITICAL';
                const isWarning = res.status === 'WARNING';

                const statusColor = isCritical
                  ? 'text-[#A9685C]'
                  : isWarning
                  ? 'text-[#C59A62]'
                  : 'text-[#7C987D]';

                const reservedPercent = Math.round((res.reserved / res.total) * 100);
                const utilizedPercent = Math.max(0, res.utilization - reservedPercent);

                return (
                  <div key={res.id} className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-secondary font-medium">{res.name}</span>
                      <span className={`${statusColor} font-medium font-mono`}>
                        {res.utilization}%
                      </span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-2 bg-[#191715] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-accent transition-all duration-700"
                        style={{ width: `${utilizedPercent}%` }}
                      />
                      <div
                        className="h-full bg-[#885E43] transition-all duration-700"
                        style={{ width: `${reservedPercent}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>{res.available} available</span>
                      <span>{res.reserved} reserved</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick summary note */}
          <div className="mt-6 pt-4 border-t border-subtle flex items-center justify-between text-[10px] text-muted">
            <span className="italic">
              Optimization model is preserving emergency margin for unplanned surge.
            </span>
            <button
              onClick={() => setActiveNav('simulation')}
              className="text-accent hover:text-[#DBD0C5] transition-colors uppercase tracking-wider"
            >
              Simulate Surge →
            </button>
          </div>
        </div>

        {/* Right 5 cols: AI Recommendation Engine Panel */}
        <div className="lg:col-span-5 bg-elevated rounded-xl p-6 border border-[#885E43] relative overflow-hidden flex flex-col justify-between shadow-elevated">
          {/* Top Right AI Insight Badge */}
          <div className="absolute top-0 right-0 p-4">
            <span className="text-[9px] font-bold bg-[#885E43] text-[#F2ECE6] px-2 py-0.5 rounded tracking-widest uppercase">
              AI Insight
            </span>
          </div>

          <div>
            <h3 className="text-sm font-medium text-[#F2ECE6] mb-1">
              Optimization Recommendation
            </h3>
            <p className="text-xs text-muted mb-5">
              Forecast indicates high pressure in ICU within the next 4 hours.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div className="space-y-3">
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider font-medium">
                    Predicted Increase
                  </p>
                  <p className="text-lg font-medium text-accent">
                    {topRecommendation.predictedIncrease} Demand
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-wider font-medium">
                    Recommended Action
                  </p>
                  <p className="text-xs text-[#F2ECE6] leading-relaxed">
                    {topRecommendation.actionSummary}
                  </p>
                </div>
              </div>

              {/* Expected Impact Box */}
              <div className="bg-[#1F1D1B] p-3.5 rounded-lg border border-subtle space-y-2.5 flex flex-col justify-center">
                <p className="text-[10px] text-muted uppercase tracking-wider font-medium">
                  Expected Impact
                </p>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-secondary">Wait Time</span>
                  <span className="text-[#7C987D] font-mono font-medium">↓ 18%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-secondary">Utilization</span>
                  <span className="text-[#7C987D] font-mono font-medium">↑ 11%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-secondary">ICU Reserve</span>
                  <span className="text-accent font-mono font-medium">Protected</span>
                </div>
              </div>
            </div>

            {/* Expandable Explainable AI Rationale */}
            <div className="pt-2 border-t border-subtle">
              <button
                onClick={() =>
                  setExpandedExplanationId(
                    expandedExplanationId === topRecommendation.id ? null : topRecommendation.id
                  )
                }
                className="w-full flex items-center justify-between text-xs text-accent font-medium hover:text-[#DBD0C5] transition-colors py-1"
              >
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Why this recommendation? (Explainable Logic)
                </span>
                {expandedExplanationId === topRecommendation.id ? (
                  <ChevronUp className="w-3.5 h-3.5" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" />
                )}
              </button>

              {expandedExplanationId === topRecommendation.id && (
                <div className="mt-2.5 p-3 rounded-lg bg-[#191715] border border-subtle space-y-1.5 text-xs text-secondary animate-in fade-in">
                  {topRecommendation.explanations.map((exp, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-accent font-mono text-[10px] mt-0.5">0{idx + 1}.</span>
                      <span className="leading-relaxed text-[11px]">{exp}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Action Approval Bar */}
          <div className="mt-6 pt-4 border-t border-subtle flex items-center gap-3">
            {topRecommendation.status === 'PENDING' ? (
              <>
                <button
                  id="btn-approve-rec"
                  disabled={isApproving !== null}
                  onClick={() => handleApprove(topRecommendation.id)}
                  className="flex-1 bg-accent text-[#1F1D1B] text-xs font-bold py-2.5 rounded hover:opacity-90 transition-opacity uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-surface disabled:opacity-50"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isApproving ? 'Executing...' : 'Approve Allocation'}</span>
                </button>

                <button
                  id="btn-modify-rec"
                  onClick={() => setActiveNav('optimization')}
                  className="px-6 border border-subtle text-xs py-2.5 rounded hover:bg-card transition-colors uppercase tracking-wider text-[#F2ECE6] font-medium"
                >
                  Modify
                </button>
              </>
            ) : (
              <div className="w-full flex items-center justify-between p-2.5 rounded-lg bg-[#7C987D]/10 border border-[#7C987D]/30 text-xs text-[#7C987D]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Check className="w-4 h-4" />
                  Allocation Approved by {topRecommendation.approvedBy || currentUser.name}
                </span>
                <button
                  onClick={() => setActiveNav('recommendations')}
                  className="text-[11px] text-accent hover:underline uppercase tracking-wider"
                >
                  View All
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Row 3: Demand Forecast Chart & Department Demand Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 cols: Patient Demand Forecast Chart */}
        <div className="lg:col-span-8 bg-card rounded-xl p-6 border border-subtle flex flex-col justify-between">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-subtle mb-5">
              <div>
                <h3 className="text-sm font-medium text-[#F2ECE6]">
                  Patient Demand Forecast
                </h3>
                <p className="text-xs text-muted">
                  Predicted demand ingress based on historical admission seasonality & weather inputs
                </p>
              </div>

              {/* Forecast Horizon Filters (24H, 7D, 30D) */}
              <div className="flex items-center gap-1 bg-sidebar p-1 rounded border border-subtle">
                {(['24H', '7D', '30D'] as const).map((h) => (
                  <button
                    key={h}
                    onClick={() => setForecastHorizon(h)}
                    className={`px-3 py-1 rounded text-xs font-mono font-medium transition-subtle ${
                      forecastHorizon === h
                        ? 'bg-accent text-[#1F1D1B] font-semibold'
                        : 'text-muted hover:text-[#F2ECE6]'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            {/* Recharts Forecast Graph */}
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="predictedGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C39A7A" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#C39A7A" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(219, 208, 197, 0.05)" vertical={false} />
                  <XAxis
                    dataKey="time"
                    stroke="#81776F"
                    fontSize={11}
                    tickLine={false}
                    axisLine={{ stroke: 'rgba(219, 208, 197, 0.1)' }}
                  />
                  <YAxis
                    stroke="#81776F"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-elevated border border-subtle rounded-lg p-2.5 shadow-elevated text-xs font-mono">
                            <div className="text-[#F2ECE6] font-semibold mb-1">{label}</div>
                            {payload.map((entry, index) => (
                              <div key={index} className="flex items-center justify-between gap-4 text-[11px]">
                                <span style={{ color: entry.color }}>{entry.name}:</span>
                                <span className="font-semibold text-[#F2ECE6]">
                                  {entry.value !== null && entry.value !== undefined ? `${entry.value} patients` : 'Pending'}
                                </span>
                              </div>
                            ))}
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  {/* Predicted area envelope */}
                  <Area
                    type="monotone"
                    dataKey="predicted"
                    fill="url(#predictedGrad)"
                    stroke="none"
                  />
                  {/* Predicted Line */}
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    name="Predicted Demand"
                    stroke="#C39A7A"
                    strokeWidth={2.2}
                    dot={{ fill: '#C39A7A', r: 3 }}
                    activeDot={{ r: 5, fill: '#DBD0C5' }}
                  />
                  {/* Actual Demand Line */}
                  <Line
                    type="monotone"
                    dataKey="actual"
                    name="Actual Demand"
                    stroke="#DBD0C5"
                    strokeWidth={2}
                    dot={{ fill: '#DBD0C5', r: 3 }}
                    connectNulls={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Legend & Confidence Footnote */}
          <div className="mt-3 pt-3 border-t border-subtle flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-accent" />
                <span className="text-secondary text-[11px]">Predicted Demand</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-[#DBD0C5]" />
                <span className="text-secondary text-[11px]">Actual Demand</span>
              </div>
            </div>
            <span className="text-[11px] text-muted font-mono">
              Model: DeepAR Neural Ensemble · 98% Confidence
            </span>
          </div>
        </div>

        {/* Right 4 cols: Demand by Department */}
        <div className="lg:col-span-4 bg-card rounded-xl p-6 border border-subtle flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-subtle mb-5">
              <div>
                <h3 className="text-sm font-medium text-[#F2ECE6]">
                  Demand by Department
                </h3>
                <p className="text-xs text-muted">Active patient load across core wings</p>
              </div>
            </div>

            <div className="space-y-4">
              {departments.map((dept) => {
                let barFill = 'bg-accent';
                if (dept.status === 'CRITICAL') barFill = 'bg-[#A9685C]';
                else if (dept.status === 'WARNING') barFill = 'bg-[#C59A62]';

                return (
                  <div key={dept.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-secondary font-medium">{dept.name}</span>
                      <span className="font-mono text-xs font-semibold text-[#F2ECE6]">
                        {dept.utilization}%
                      </span>
                    </div>

                    <div className="h-1.5 w-full bg-sidebar rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${barFill} transition-all duration-700`}
                        style={{ width: `${dept.utilization}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-muted">
                      <span>{dept.activeDoctors} doctors active</span>
                      <span className="text-secondary">{dept.waitingPatients} in queue</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-subtle">
            <button
              onClick={() => setActiveNav('forecast')}
              className="w-full py-1.5 text-center text-xs text-accent hover:text-[#DBD0C5] transition-colors uppercase tracking-wider font-medium"
            >
              View Detailed Forecast →
            </button>
          </div>
        </div>
      </div>

      {/* Row 4: Emergency Capacity Section */}
      <div className="bg-card rounded-xl p-6 border border-subtle">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-subtle mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-[#A9685C]/15 border border-[#A9685C]/30 flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#A9685C]" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#F2ECE6]">
                Emergency Capacity & Protected Reserves
              </h3>
              <p className="text-xs text-muted">
                Reserved capacity is strictly protected from normal optimization to guarantee sudden emergency and mass-casualty resilience.
              </p>
            </div>
          </div>
          <StatusBadge status="PROTECTED" label="Protected Capacity Active" size="md" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {protectedCapacity.map((prot) => (
            <div
              key={prot.id}
              className="p-4 rounded-xl bg-elevated border border-subtle space-y-2 hover:border-accent/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#F2ECE6]">{prot.resource}</span>
                <span className="text-[10px] font-mono text-[#7C987D] bg-[#7C987D]/10 px-1.5 py-0.5 rounded border border-[#7C987D]/20">
                  {prot.complianceRate}
                </span>
              </div>

              <div className="text-2xl font-medium font-mono text-accent">
                {prot.reservedCount}{' '}
                <span className="text-xs font-normal text-muted">{prot.unit}</span>
              </div>

              <p className="text-[11px] text-muted leading-relaxed">
                {prot.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
