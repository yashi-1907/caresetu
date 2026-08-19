import React from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, ArrowRight, PlaySquare, Brain } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';

export const AlertsCenterView: React.FC = () => {
  const { alerts, acknowledgeAlert, setActiveNav } = useHospital();

  const criticalAlerts = alerts.filter((a) => a.level === 'CRITICAL');
  const warningAlerts = alerts.filter((a) => a.level === 'WARNING');
  const normalAlerts = alerts.filter((a) => a.level === 'NORMAL');

  return (
    <div className="space-y-6 pb-8">
      {/* Header Summary */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Alerts & Resource Pressure Early-Warning Center
          </h2>
          <p className="text-xs text-[#81776F]">
            Proactive threshold monitoring designed to alert clinical leads before bottlenecks cause emergency diversions.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="px-3 py-1.5 rounded-lg bg-[#A9685C]/15 border border-[#A9685C]/30 text-[#A9685C] font-semibold">
            {criticalAlerts.length} Critical
          </span>
          <span className="px-3 py-1.5 rounded-lg bg-[#C59A62]/15 border border-[#C59A62]/30 text-[#C59A62] font-semibold">
            {warningAlerts.length} Warning
          </span>
        </div>
      </div>

      {/* Critical Alerts Section */}
      <div className="space-y-3">
        <h3 className="text-xs font-semibold text-[#A9685C] uppercase tracking-wider flex items-center gap-1.5">
          <AlertTriangle className="w-4 h-4" />
          Critical Alerts ({criticalAlerts.length})
        </h3>

        <div className="space-y-3">
          {criticalAlerts.map((alert) => (
            <div
              key={alert.id}
              className="bg-[#211F1D] rounded-xl p-5 border border-[#A9685C]/35 shadow-surface space-y-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2">
                  <StatusBadge status="CRITICAL" size="sm" />
                  <span className="text-xs font-mono text-[#81776F]">{alert.sourceDepartment}</span>
                  <span className="text-[11px] text-[#81776F]">· {alert.timestamp}</span>
                </div>
                <h4 className="text-sm font-semibold text-[#F2ECE6]">{alert.title}</h4>
                <p className="text-xs text-[#B9AEA4] leading-relaxed">{alert.description}</p>
                {alert.projectedTimeToExceed && (
                  <div className="text-[11px] font-mono text-[#A9685C]">
                    ⏱ Projected to exceed safe threshold in: <strong>{alert.projectedTimeToExceed}</strong>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setActiveNav('optimization')}
                  className="px-3 py-1.5 rounded-lg bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] font-semibold text-xs transition-subtle flex items-center gap-1.5 shadow-surface"
                >
                  <Brain className="w-3.5 h-3.5" />
                  <span>View Recommendation</span>
                </button>
                <button
                  onClick={() => setActiveNav('simulation')}
                  className="px-3 py-1.5 rounded-lg bg-[#272421] hover:bg-[#2D2925] border border-[#DBD0C5]/10 text-xs text-[#F2ECE6] transition-colors flex items-center gap-1.5"
                >
                  <PlaySquare className="w-3.5 h-3.5 text-[#C39A7A]" />
                  <span>Simulate</span>
                </button>
                {!alert.acknowledged && (
                  <button
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="p-1.5 text-[#81776F] hover:text-[#7C987D] transition-colors"
                    title="Acknowledge alert"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Warning & Normal Alerts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2">
        {/* Warning Alerts */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[#C59A62] uppercase tracking-wider flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            Warning Threshold Alerts
          </h3>
          <div className="space-y-3">
            {warningAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-[#211F1D] rounded-xl p-4 border border-[#C59A62]/30 shadow-surface space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <StatusBadge status="WARNING" size="sm" />
                  <span className="text-[10px] text-[#81776F] font-mono">{alert.timestamp}</span>
                </div>
                <h4 className="text-xs font-semibold text-[#F2ECE6]">{alert.title}</h4>
                <p className="text-[11px] text-[#B9AEA4] leading-relaxed">{alert.description}</p>
                <div className="pt-2 border-t border-[#DBD0C5]/5 flex items-center justify-between">
                  <button
                    onClick={() => setActiveNav('simulation')}
                    className="text-xs text-[#C39A7A] hover:underline flex items-center gap-1"
                  >
                    <span>Test Mitigation Scenario</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  {!alert.acknowledged && (
                    <button
                      onClick={() => acknowledgeAlert(alert.id)}
                      className="text-[11px] text-[#81776F] hover:text-[#7C987D]"
                    >
                      Acknowledge
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Nominal Telemetries */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[#7C987D] uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Nominal Systems & Verified Telemetries
          </h3>
          <div className="space-y-3">
            {normalAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-[#211F1D] rounded-xl p-4 border border-[#DBD0C5]/10 shadow-surface space-y-2"
              >
                <div className="flex items-center justify-between">
                  <StatusBadge status="NORMAL" size="sm" />
                  <span className="text-[10px] text-[#81776F] font-mono">{alert.timestamp}</span>
                </div>
                <h4 className="text-xs font-semibold text-[#F2ECE6]">{alert.title}</h4>
                <p className="text-[11px] text-[#81776F] leading-relaxed">{alert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
