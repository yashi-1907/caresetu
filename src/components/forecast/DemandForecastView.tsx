import React, { useState } from 'react';
import {
  TrendingUp,
  CloudRain,
  AlertTriangle,
  Sparkles,
  Calendar,
  Layers,
  ArrowUpRight,
  Shield,
} from 'lucide-react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { FORECAST_24H, FORECAST_7D, FORECAST_30D } from '../../data/mockData';
import { useHospital } from '../../context/HospitalContext';

export const DemandForecastView: React.FC = () => {
  const { departments, setActiveNav } = useHospital();
  const [horizon, setHorizon] = useState<'24H' | '7D' | '30D'>('24H');

  const forecastData =
    horizon === '7D' ? FORECAST_7D : horizon === '30D' ? FORECAST_30D : FORECAST_24H;

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Forecast Horizon Filter */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C39A7A]/15 border border-[#C39A7A]/30 text-[#C39A7A] uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              TEMPORAL FORECAST MODEL
            </span>
            <span className="text-xs text-[#81776F]">Multi-Horizon Probabilistic Recurrent Network</span>
          </div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Patient Ingress & Surge Forecasting
          </h2>
          <p className="text-xs text-[#81776F]">
            Continuous 24-hour neural forecast with weather, monsoon epidemiological, and urban traffic inputs.
          </p>
        </div>

        {/* Horizon Toggle */}
        <div className="flex items-center gap-1 bg-[#191715] p-1 rounded-lg border border-[#DBD0C5]/10">
          {(['24H', '7D', '30D'] as const).map((h) => (
            <button
              key={h}
              onClick={() => setHorizon(h)}
              className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition-subtle ${
                horizon === h
                  ? 'bg-[#C39A7A] text-[#1F1D1B] font-semibold'
                  : 'text-[#81776F] hover:text-[#F2ECE6]'
              }`}
            >
              {h === '24H' ? '24 Hours' : h === '7D' ? '7 Days' : '30 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Big Chart */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/5">
          <div>
            <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
              {horizon === '24H' ? 'Hourly Demand Ingress (24H Horizon)' : horizon === '7D' ? 'Weekly Daily Demand Trend (7D)' : 'Monthly Ingress Cycle (30D)'}
            </h3>
            <p className="text-xs text-[#81776F]">
              Predicted patient volume vs actual recorded admission arrivals with 95% confidence intervals
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="text-[#C39A7A] flex items-center gap-1">
              <span className="w-3 h-0.5 bg-[#C39A7A]" /> Predicted
            </span>
            <span className="text-[#DBD0C5] flex items-center gap-1">
              <span className="w-3 h-0.5 bg-[#DBD0C5]" /> Actual
            </span>
          </div>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="forecastAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C39A7A" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#C39A7A" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(219, 208, 197, 0.05)" vertical={false} />
              <XAxis dataKey="time" stroke="#81776F" fontSize={11} tickLine={false} />
              <YAxis stroke="#81776F" fontSize={11} tickLine={false} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const surge = (payload[0]?.payload as any)?.surgeReason;
                    return (
                      <div className="bg-[#272421] border border-[#DBD0C5]/20 rounded-lg p-3 shadow-elevated text-xs font-mono max-w-xs">
                        <div className="text-[#F2ECE6] font-bold mb-1">{label}</div>
                        {payload.map((entry, idx) => (
                          <div key={idx} className="flex justify-between gap-4 text-[11px]">
                            <span style={{ color: entry.color }}>{entry.name}:</span>
                            <span className="font-semibold text-[#F2ECE6]">
                              {entry.value !== null && entry.value !== undefined ? `${entry.value} pts` : 'Pending'}
                            </span>
                          </div>
                        ))}
                        {surge && (
                          <div className="mt-2 pt-1.5 border-t border-[#DBD0C5]/10 text-[10px] text-[#A9685C] font-sans">
                            ⚠️ {surge}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="predicted" fill="url(#forecastAreaGrad)" stroke="none" />
              <Line type="monotone" dataKey="predicted" name="Predicted Demand" stroke="#C39A7A" strokeWidth={2.2} dot={{ fill: '#C39A7A', r: 3 }} />
              <Line type="monotone" dataKey="actual" name="Actual Demand" stroke="#DBD0C5" strokeWidth={2} dot={{ fill: '#DBD0C5', r: 3 }} connectNulls={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Surge Factors & Department Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Environmental & Surge Contributing Factors */}
        <div className="lg:col-span-6 bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 space-y-3">
          <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading">
            Surge Contributing Factors (External Telemetry)
          </h3>

          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CloudRain className="w-4 h-4 text-[#C39A7A]" />
                <div>
                  <div className="text-[#F2ECE6] font-medium">Monsoon Respiratory Wave</div>
                  <div className="text-[11px] text-[#81776F]">High relative humidity (84%) triggering bronchospasm cases</div>
                </div>
              </div>
              <span className="font-mono text-[#A9685C] font-semibold">+14% Impact</span>
            </div>

            <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 text-[#C59A62]" />
                <div>
                  <div className="text-[#F2ECE6] font-medium">Evening Commute Arterial Congestion</div>
                  <div className="text-[11px] text-[#81776F]">Peak poly-trauma risk window 18:00 - 21:30</div>
                </div>
              </div>
              <span className="font-mono text-[#C59A62] font-semibold">+18% Trauma</span>
            </div>
          </div>
        </div>

        {/* Action link to Optimization */}
        <div className="lg:col-span-6 bg-[#272421] rounded-xl p-5 border border-[#C39A7A]/20 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-[#C39A7A] uppercase tracking-wider block">
              PRESCRIPTIVE ACTION LINK
            </span>
            <h4 className="text-base font-semibold text-[#F2ECE6] font-heading">
              Ready to counter predicted surges with optimal bed/staff reallocation?
            </h4>
            <p className="text-xs text-[#B9AEA4] leading-relaxed">
              CareSetu's optimization solver has already generated clinical allocation proposals to protect the hospital's emergency reserve buffer.
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#DBD0C5]/10">
            <button
              onClick={() => setActiveNav('optimization')}
              className="w-full py-2 bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] text-xs font-semibold rounded-lg transition-subtle flex items-center justify-center gap-2 shadow-surface hover:-translate-y-0.5"
            >
              <span>Open Optimization Engine</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
