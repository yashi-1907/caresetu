import React, { useState } from 'react';
import { Bed, Shield, AlertTriangle, Check, RefreshCw, Filter, Wind } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';
import { BedItem } from '../../types';

export const BedsManagementView: React.FC = () => {
  const { beds, updateBedStatus, globalSearch } = useHospital();
  const [selectedWard, setSelectedWard] = useState<string>('ALL');

  const wards = ['ALL', 'ICU', 'HDU', 'General Medical', 'Emergency Triage', 'Isolation / Negative Pressure'];

  const filteredBeds = beds.filter((b) => {
    const matchesWard = selectedWard === 'ALL' || b.ward === selectedWard;
    const matchesSearch =
      !globalSearch ||
      b.bedNumber.toLowerCase().includes(globalSearch.toLowerCase()) ||
      (b.patientName && b.patientName.toLowerCase().includes(globalSearch.toLowerCase()));
    return matchesWard && matchesSearch;
  });

  const occupiedCount = beds.filter((b) => b.status === 'Occupied').length;
  const availableCount = beds.filter((b) => b.status === 'Available').length;
  const reservedCount = beds.filter((b) => b.status === 'Reserved').length;

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Metric Highlights */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Bed Census & Triage Ward Management
          </h2>
          <p className="text-xs text-[#81776F]">
            Real-time census tracking with oxygen, ventilator, and emergency reservation controls.
          </p>
        </div>

        {/* 3 Status Summaries */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Occupied: </span>
            <span className="text-[#F2ECE6] font-bold">342 (85.5%)</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Available: </span>
            <span className="text-[#7C987D] font-bold">58</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Reserved: </span>
            <span className="text-[#C39A7A] font-bold">17</span>
          </div>
        </div>
      </div>

      {/* Ward Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {wards.map((ward) => (
          <button
            key={ward}
            onClick={() => setSelectedWard(ward)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-subtle ${
              selectedWard === ward
                ? 'bg-[#C39A7A] text-[#1F1D1B] font-semibold shadow-surface'
                : 'bg-[#211F1D] text-[#B9AEA4] hover:text-[#F2ECE6] border border-[#DBD0C5]/5'
            }`}
          >
            {ward === 'ALL' ? 'All Wards' : ward}
          </button>
        ))}
      </div>

      {/* Bed Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
        {filteredBeds.map((bed) => {
          let statusStyle = 'border-[#7C987D]/30';
          let statusDot = 'bg-[#7C987D]';

          if (bed.status === 'Occupied') {
            statusStyle = 'border-[#DBD0C5]/15';
            statusDot = 'bg-[#B9AEA4]';
          } else if (bed.status === 'Reserved') {
            statusStyle = 'border-[#C39A7A]/40';
            statusDot = 'bg-[#C39A7A]';
          } else if (bed.status === 'Sanitizing' || bed.status === 'Maintenance') {
            statusStyle = 'border-[#C59A62]/30';
            statusDot = 'bg-[#C59A62]';
          }

          return (
            <div
              key={bed.id}
              className={`bg-[#211F1D] rounded-xl p-4 border ${statusStyle} shadow-surface space-y-3 flex flex-col justify-between hover:-translate-y-0.5 transition-subtle`}
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-[#DBD0C5]/5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-bold text-[#F2ECE6]">
                      {bed.bedNumber}
                    </span>
                    <span className="text-[10px] text-[#81776F] px-1.5 py-0.2 bg-[#191715] rounded">
                      {bed.ward}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDot}`} />
                    <span className="text-[11px] font-medium text-[#F2ECE6]">{bed.status}</span>
                  </div>
                </div>

                <div className="mt-2.5 space-y-1 text-xs">
                  {bed.patientName ? (
                    <div>
                      <div className="text-[10px] text-[#81776F]">Patient ID: {bed.patientId}</div>
                      <div className="font-medium text-[#F2ECE6] truncate">{bed.patientName}</div>
                      <div className="text-[10px] text-[#81776F] mt-0.5 font-mono">
                        Discharge: {bed.projectedDischarge || 'TBD'}
                      </div>
                    </div>
                  ) : (
                    <div className="text-xs text-[#81776F] italic py-2">
                      {bed.status === 'Reserved'
                        ? 'Protected for Emergency Admission'
                        : 'Bed ready for immediate intake'}
                    </div>
                  )}

                  {/* Capabilities Tags */}
                  <div className="pt-2 flex items-center gap-1.5 flex-wrap">
                    {bed.oxygenEquipped && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#272421] text-[#C39A7A] border border-[#C39A7A]/20 flex items-center gap-1">
                        <Wind className="w-2.5 h-2.5" /> O₂ Line
                      </span>
                    )}
                    {bed.ventilatorActive && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#A9685C]/20 text-[#A9685C] border border-[#A9685C]/30">
                        Ventilator Active
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Status Action Switcher */}
              <div className="pt-2 border-t border-[#DBD0C5]/5 flex items-center justify-between text-[11px]">
                <span className="text-[#81776F]">Change Status:</span>
                <select
                  value={bed.status}
                  onChange={(e) => updateBedStatus(bed.id, e.target.value as BedItem['status'])}
                  className="bg-[#191715] border border-[#DBD0C5]/10 text-xs text-[#F2ECE6] rounded px-1.5 py-0.5 focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Sanitizing">Sanitizing</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
