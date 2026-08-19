import React, { useState } from 'react';
import { Calendar, Clock, Filter, AlertCircle, CheckCircle2, User, Search } from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';
import { AppointmentItem } from '../../types';

export const AppointmentsView: React.FC = () => {
  const { appointments, updateAppointmentStatus, globalSearch } = useHospital();
  const [selectedDept, setSelectedDept] = useState<string>('ALL');

  const departments = ['ALL', 'Cardiology', 'Neurology', 'Orthopedics', 'Pulmonology', 'Nephrology', 'Emergency & Triage', 'Gastroenterology', 'Endocrinology'];

  const filteredAppointments = appointments.filter((apt) => {
    const matchesDept = selectedDept === 'ALL' || apt.department === selectedDept;
    const matchesSearch =
      !globalSearch ||
      apt.patientName.toLowerCase().includes(globalSearch.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(globalSearch.toLowerCase()) ||
      apt.department.toLowerCase().includes(globalSearch.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-8">
      {/* Header & Top 4 Metrics */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#DBD0C5]/5">
          <div>
            <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
              Outpatient & Clinical Appointment Triage
            </h2>
            <p className="text-xs text-[#81776F]">
              Live outpatient schedule tracking, triage priority routing, and doctor queue synchronization.
            </p>
          </div>
          <div className="text-xs text-[#B9AEA4] font-mono bg-[#191715] px-3 py-1.5 rounded-lg border border-[#DBD0C5]/10">
            Thursday, 20 August 2026
          </div>
        </div>

        {/* 4 Metrics from Section 18 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[11px] text-[#81776F]">Today's Appointments</span>
            <div className="text-lg font-bold font-mono text-[#F2ECE6] mt-0.5">1,248</div>
          </div>
          <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[11px] text-[#81776F]">Waiting in Queue</span>
            <div className="text-lg font-bold font-mono text-[#C39A7A] mt-0.5">78</div>
          </div>
          <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[11px] text-[#81776F]">Delayed (&gt;15 min)</span>
            <div className="text-lg font-bold font-mono text-[#A9685C] mt-0.5">14</div>
          </div>
          <div className="p-3 rounded-lg bg-[#191715] border border-[#DBD0C5]/10">
            <span className="text-[11px] text-[#81776F]">Available Open Slots</span>
            <div className="text-lg font-bold font-mono text-[#7C987D] mt-0.5">42</div>
          </div>
        </div>
      </div>

      {/* Department Filter Tabs */}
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

      {/* Clean Appointments Table */}
      <div className="bg-[#211F1D] rounded-xl border border-[#DBD0C5]/10 shadow-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#DBD0C5]/10 bg-[#191715] text-[#81776F] font-medium text-[11px] uppercase tracking-wider">
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Patient</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">Doctor</th>
                <th className="py-3 px-4 text-center">Priority</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DBD0C5]/5">
              {filteredAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-[#272421]/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#F2ECE6]">
                    {apt.time}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-medium text-[#F2ECE6]">{apt.patientName}</div>
                    <div className="text-[10px] text-[#81776F]">{apt.patientAge} yrs · {apt.notes}</div>
                  </td>
                  <td className="py-3.5 px-4 text-[#B9AEA4]">
                    {apt.department}
                  </td>
                  <td className="py-3.5 px-4 text-[#F2ECE6] font-medium">
                    {apt.doctor}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono">
                    <span
                      className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                        apt.triagePriority === 'P1'
                          ? 'bg-[#A9685C]/20 text-[#A9685C] border border-[#A9685C]/30'
                          : apt.triagePriority === 'P2'
                          ? 'bg-[#C59A62]/20 text-[#C59A62] border border-[#C59A62]/30'
                          : 'bg-[#272421] text-[#81776F]'
                      }`}
                    >
                      {apt.triagePriority}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <StatusBadge status={apt.status} size="sm" />
                    {apt.delayMinutes && (
                      <span className="block text-[10px] text-[#A9685C] font-mono mt-0.5">
                        +{apt.delayMinutes}m delay
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <select
                      value={apt.status}
                      onChange={(e) =>
                        updateAppointmentStatus(apt.id, e.target.value as AppointmentItem['status'])
                      }
                      className="bg-[#191715] border border-[#DBD0C5]/10 text-xs text-[#F2ECE6] rounded px-2 py-1 focus:outline-none"
                    >
                      <option value="WAITING">Waiting</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="COMPLETED">Completed</option>
                      <option value="DELAYED">Delayed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
