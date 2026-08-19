import React, { useState } from 'react';
import { Stethoscope, Users, Clock, Phone, AlertTriangle, CheckCircle2, Shield } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';
import { DoctorItem } from '../../types';

export const StaffRosterView: React.FC = () => {
  const { doctors, updateDoctorStatus, globalSearch } = useHospital();
  const [selectedDept, setSelectedDept] = useState<string>('ALL');

  const departments = ['ALL', 'ICU', 'Emergency', 'Cardiology', 'Orthopedics', 'Neurology', 'OPD', 'Operation Theatres'];

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = selectedDept === 'ALL' || doc.department === selectedDept;
    const matchesSearch =
      !globalSearch ||
      doc.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(globalSearch.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header Summary */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Doctors & Clinical Staff Roster
          </h2>
          <p className="text-xs text-[#81776F]">
            Shift allocations, clinical fatigue monitoring, and active patient-to-physician ratios.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Total Roster: </span>
            <span className="text-[#F2ECE6] font-bold">94</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Active On-Duty: </span>
            <span className="text-[#7C987D] font-bold">86 (91%)</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[#81776F]">Trauma Standby: </span>
            <span className="text-[#C39A7A] font-bold">8</span>
          </div>
        </div>
      </div>

      {/* Department Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {departments.map((dept) => (
          <button
            key={dept}
            onClick={() => setSelectedDept(dept)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-subtle ${
              selectedDept === dept
                ? 'bg-[#C39A7A] text-[#1F1D1B] font-semibold shadow-surface'
                : 'bg-[#211F1D] text-[#B9AEA4] hover:text-[#F2ECE6] border border-[#DBD0C5]/5'
            }`}
          >
            {dept === 'ALL' ? 'All Departments' : dept}
          </button>
        ))}
      </div>

      {/* Staff Roster Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredDoctors.map((doc) => {
          let fatigueColor = 'text-[#7C987D]';
          if (doc.fatigueIndex === 'Moderate') fatigueColor = 'text-[#C59A62]';
          if (doc.fatigueIndex === 'Elevated') fatigueColor = 'text-[#A9685C]';

          return (
            <div
              key={doc.id}
              className="bg-[#211F1D] rounded-xl p-4 border border-[#DBD0C5]/10 shadow-surface space-y-3 flex flex-col justify-between hover:border-[#C39A7A]/30 transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#DBD0C5]/5">
                  <div>
                    <h4 className="text-xs font-semibold text-[#F2ECE6] truncate">{doc.name}</h4>
                    <p className="text-[10px] text-[#C39A7A]">{doc.specialty}</p>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#191715] text-[#81776F] font-mono">
                    {doc.department}
                  </span>
                </div>

                <div className="mt-2.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-[#81776F]">
                    <span>Status:</span>
                    <span className="text-[#F2ECE6] font-medium">{doc.status}</span>
                  </div>

                  <div className="flex items-center justify-between text-[#81776F]">
                    <span>Active Patients:</span>
                    <span className="font-mono text-[#F2ECE6] font-semibold">{doc.activePatients} pts</span>
                  </div>

                  <div className="flex items-center justify-between text-[#81776F]">
                    <span>Shift Remaining:</span>
                    <span className="font-mono text-[#B9AEA4]">{doc.shiftHoursRemaining} hrs</span>
                  </div>

                  <div className="flex items-center justify-between text-[#81776F]">
                    <span>Fatigue Index:</span>
                    <span className={`font-mono text-xs font-semibold ${fatigueColor}`}>
                      {doc.fatigueIndex}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 border-t border-[#DBD0C5]/5 flex items-center justify-between text-[11px]">
                <span className="text-[#81776F] font-mono flex items-center gap-1">
                  <Phone className="w-3 h-3 text-[#C39A7A]" />
                  {doc.phoneExtension}
                </span>
                <select
                  value={doc.status}
                  onChange={(e) => updateDoctorStatus(doc.id, e.target.value as DoctorItem['status'])}
                  className="bg-[#191715] border border-[#DBD0C5]/10 text-xs text-[#F2ECE6] rounded px-1.5 py-0.5 focus:outline-none"
                >
                  <option value="Available">Available</option>
                  <option value="In Surgery">In Surgery</option>
                  <option value="On Round">On Round</option>
                  <option value="On Call">On Call</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
