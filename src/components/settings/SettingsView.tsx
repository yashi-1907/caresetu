import React, { useState } from 'react';
import { Settings, Shield, Server, Database, Key, CheckCircle2, Code2, Copy, RefreshCw } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

export const SettingsView: React.FC = () => {
  const { currentUser, isLiveUpdating, setIsLiveUpdating, addToast } = useHospital();
  const [activeApiTab, setActiveApiTab] = useState<'dashboard' | 'forecast' | 'optimization' | 'alerts'>('dashboard');

  const API_ENDPOINTS = [
    { id: 'dashboard', path: 'GET /api/dashboard', desc: 'Returns 6 KPI metric cards, resource pressure gauges, and active alert totals.' },
    { id: 'forecast', path: 'GET /api/demand/forecast?horizon=24H', desc: 'Returns DeepAR hourly predicted vs actual patient volume with 95% confidence intervals.' },
    { id: 'optimization', path: 'POST /api/optimization/recommendations/:id/action', desc: 'Dispatches clinical sign-off (APPROVE / MODIFY / REJECT) to rebalance hospital wards.' },
    { id: 'alerts', path: 'GET /api/alerts', desc: 'Retrieves early-warning pressure thresholds across ICU, CT suites, and staff rosters.' },
  ];

  const API_PAYLOADS = {
    dashboard: `{
  "status": "Operational",
  "totalBeds": 400,
  "occupiedBeds": 342,
  "icuOccupancyPercent": 92.5,
  "doctorsScheduled": 86,
  "staffUtilization": 72,
  "activeAlertsCount": 3
}`,
    forecast: `{
  "horizon": "24H",
  "modelType": "DeepAR Probabilistic Recurrent Engine",
  "confidence": 0.98,
  "surgeWindow": "18:00 - 22:00",
  "peakPredictedCount": 148
}`,
    optimization: `{
  "recommendationId": "rec-icu-01",
  "action": "APPROVE",
  "clinician": "Dr. Rajesh Sen (CMO)",
  "reallocations": [
    { "resource": "ICU Beds", "delta": 4 },
    { "resource": "Emergency Doctors", "delta": 2 }
  ]
}`,
    alerts: `{
  "critical": [
    {
      "id": "alt-01",
      "department": "Critical Care Unit",
      "timeToExceed": "3h 45m",
      "recommendedActionId": "rec-icu-01"
    }
  ]
}`,
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    addToast('Payload Copied', 'Endpoint schema copied to clipboard', 'info');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header Banner */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface">
        <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
          System Configuration & Enterprise Integration
        </h2>
        <p className="text-xs text-[#81776F]">
          Hospital telemetry parameters, Flask REST API specifications, and clinical compliance protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 6 cols: Configuration & Compliance */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4">
            <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading flex items-center gap-2">
              <Server className="w-4 h-4 text-[#C39A7A]" />
              Hospital Gateway Parameters
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/5">
                <div>
                  <div className="text-[#F2ECE6] font-medium">Hospital Node Identifier</div>
                  <div className="text-[11px] text-[#81776F] font-mono">{currentUser.hospitalId}</div>
                </div>
                <span className="text-[10px] text-[#7C987D] font-mono bg-[#7C987D]/10 px-2 py-0.5 rounded">Connected</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/5">
                <div>
                  <div className="text-[#F2ECE6] font-medium">Live Telemetry WebSockets</div>
                  <div className="text-[11px] text-[#81776F]">Automatic 6-second state pulses</div>
                </div>
                <button
                  onClick={() => setIsLiveUpdating(!isLiveUpdating)}
                  className={`px-3 py-1 rounded text-[11px] font-mono font-semibold transition-colors ${
                    isLiveUpdating
                      ? 'bg-[#7C987D]/20 text-[#7C987D] border border-[#7C987D]/30'
                      : 'bg-[#C59A62]/20 text-[#C59A62] border border-[#C59A62]/30'
                  }`}
                >
                  {isLiveUpdating ? 'ACTIVE' : 'PAUSED'}
                </button>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/5">
                <div>
                  <div className="text-[#F2ECE6] font-medium">Protected Reserve Compliance Rate</div>
                  <div className="text-[11px] text-[#81776F]">Strict isolation of 5 ICU Beds & 3 Physicians</div>
                </div>
                <span className="text-xs font-mono font-bold text-[#C39A7A]">100% Locked</span>
              </div>
            </div>
          </div>

          <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-3">
            <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#7C987D]" />
              Data Privacy & Audit Logging
            </h3>
            <p className="text-xs text-[#B9AEA4] leading-relaxed">
              CareSetu complies with DISHA (Digital Information Security in Healthcare Act) and HIPAA standards. All AI prescriptive recommendations require authenticated clinician digital signatures before physical reallocations are deployed.
            </p>
          </div>
        </div>

        {/* Right 6 cols: Flask REST API Architecture Inspector */}
        <div className="lg:col-span-6 bg-[#272421] rounded-xl p-5 border border-[#DBD0C5]/15 shadow-elevated space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/10">
            <div>
              <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#C39A7A]" />
                REST API Integration Blueprint
              </h3>
              <p className="text-xs text-[#81776F]">
                Standardized Flask / Fast-API endpoints ready for hospital EHR connection
              </p>
            </div>
          </div>

          {/* Endpoints selector */}
          <div className="grid grid-cols-2 gap-1.5">
            {API_ENDPOINTS.map((ep) => (
              <button
                key={ep.id}
                onClick={() => setActiveApiTab(ep.id as any)}
                className={`p-2 rounded-lg text-left border text-xs font-mono transition-colors ${
                  activeApiTab === ep.id
                    ? 'bg-[#211F1D] border-[#C39A7A]/40 text-[#C39A7A] font-semibold'
                    : 'bg-[#191715] border-[#DBD0C5]/10 text-[#81776F] hover:text-[#F2ECE6]'
                }`}
              >
                <span className="truncate block">{ep.path.split(' ')[0]} {ep.id}</span>
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[11px] font-mono text-[#81776F]">
                {API_ENDPOINTS.find((e) => e.id === activeApiTab)?.path}
              </span>
              <button
                onClick={() => handleCopy(API_PAYLOADS[activeApiTab])}
                className="text-[11px] text-[#C39A7A] hover:underline flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                Copy JSON
              </button>
            </div>
            <pre className="p-3 rounded-lg bg-[#141311] border border-[#DBD0C5]/10 text-[11px] font-mono text-[#DBD0C5] overflow-x-auto max-h-56 leading-relaxed">
              {API_PAYLOADS[activeApiTab]}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
