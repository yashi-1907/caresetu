import React from 'react';
import { Activity, Clock, Shield, AlertTriangle, CheckCircle2, Wrench } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';

export const DiagnosticsView: React.FC = () => {
  const { diagnostics, setActiveNav } = useHospital();

  return (
    <div className="space-y-6 pb-8">
      {/* Header Summary */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Diagnostics, Imaging Suites & Cath Labs
          </h2>
          <p className="text-xs text-[#81776F]">
            CT scanner throughput, emergency stroke buffer queues, and scheduled maintenance buffers.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Overall Utilization: </span>
            <span className="text-[#C59A62] font-bold">78%</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Emergency Slots: </span>
            <span className="text-[#C39A7A] font-bold">12 Slots / hr</span>
          </div>
        </div>
      </div>

      {/* Diagnostic Suites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {diagnostics.map((unit) => {
          let utilColor = 'bg-[#C39A7A]';
          if (unit.utilization > 90) utilColor = 'bg-[#A9685C]';
          else if (unit.utilization > 80) utilColor = 'bg-[#C59A62]';

          return (
            <div
              key={unit.id}
              className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4 flex flex-col justify-between hover:border-[#C39A7A]/30 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#DBD0C5]/5">
                  <div>
                    <h4 className="text-xs font-semibold text-[#F2ECE6]">{unit.name}</h4>
                    <span className="text-[10px] text-[#C39A7A] font-mono">{unit.type} Suite</span>
                  </div>
                  <StatusBadge status={unit.status} size="sm" />
                </div>

                <div className="mt-3 space-y-3">
                  {/* Utilization Bar */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#81776F] font-sans">Utilization:</span>
                      <span className="font-semibold text-[#F2ECE6]">{unit.utilization}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#191715] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${utilColor}`}
                        style={{ width: `${unit.utilization}%` }}
                      />
                    </div>
                  </div>

                  {/* Operational Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                    <div className="p-2 rounded bg-[#191715] border border-[#DBD0C5]/5 space-y-0.5">
                      <span className="text-[10px] text-[#81776F]">Active Queue</span>
                      <div className="font-mono font-semibold text-[#F2ECE6]">
                        {unit.queueCount} patients
                      </div>
                    </div>
                    <div className="p-2 rounded bg-[#191715] border border-[#DBD0C5]/5 space-y-0.5">
                      <span className="text-[10px] text-[#81776F]">Est. Wait</span>
                      <div className="font-mono font-semibold text-[#F2ECE6]">
                        {unit.estimatedWaitMinutes} mins
                      </div>
                    </div>
                    <div className="p-2 rounded bg-[#191715] border border-[#DBD0C5]/5 space-y-0.5">
                      <span className="text-[10px] text-[#81776F]">Scheduled Today</span>
                      <div className="font-mono font-semibold text-[#F2ECE6]">
                        {unit.scheduledToday} scans
                      </div>
                    </div>
                    <div className="p-2 rounded bg-[#191715] border border-[#DBD0C5]/5 space-y-0.5">
                      <span className="text-[10px] text-[#7C987D]">Emergency Reserved</span>
                      <div className="font-mono font-semibold text-[#7C987D]">
                        {unit.emergencyReservedSlots} slots / hr
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#DBD0C5]/5 flex items-center justify-between text-[11px] text-[#81776F]">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#7C987D]" />
                  {unit.maintenanceStatus}
                </span>
                <button
                  onClick={() => setActiveNav('optimization')}
                  className="text-[#C39A7A] hover:underline"
                >
                  Rebalance Queue
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
