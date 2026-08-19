import React from 'react';
import {
  Play,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  Shield,
  Activity,
  Sliders,
  TrendingUp,
  Clock,
  Users,
  Bed,
  FileSpreadsheet,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';
import { StatusBadge } from '../common/StatusBadge';

export const ScenarioSimulationView: React.FC = () => {
  const {
    simulationParams,
    setSimulationParams,
    simulationResult,
    runSimulation,
    isSimulating,
    addToast,
  } = useHospital();

  const handleSliderChange = (key: keyof typeof simulationParams, value: any) => {
    const updated = { ...simulationParams, [key]: value };
    setSimulationParams(updated);
    runSimulation(updated);
  };

  const handleReset = () => {
    const defaultParams = {
      patientDemandPercent: 100,
      emergencyAdmissions: 20,
      availableDoctors: 45,
      availableBeds: 340,
      massCasualtyActive: false,
      fluSurgeActive: false,
      staffAbsencePercent: 5,
    };
    setSimulationParams(defaultParams);
    runSimulation(defaultParams);
    addToast('Simulation Reset', 'Parameters restored to nominal baseline values.', 'info');
  };

  const res = simulationResult;

  return (
    <div className="space-y-6 pb-8">
      {/* Header Banner */}
      <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-[#F2ECE6] font-heading">
            Scenario Simulation & "What-If" Sandbox
          </h2>
          <p className="text-xs text-[#81776F]">
            Test operational shockwaves, mass casualty surges, and staffing shortages without risking real clinical wards.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg bg-[#191715] border border-[#DBD0C5]/10 text-xs text-[#B9AEA4] hover:text-[#F2ECE6] flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Baseline</span>
          </button>
          <button
            onClick={() => runSimulation()}
            disabled={isSimulating}
            className="px-4 py-1.5 rounded-lg bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] font-semibold text-xs transition-subtle flex items-center gap-1.5 shadow-surface hover:-translate-y-0.5"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isSimulating ? 'Simulating...' : 'Run Simulation'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Controls on Left, Results on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 5 cols: Interactive Simulation Sliders & Stress Toggles */}
        <div className="lg:col-span-5 bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface space-y-5">
          <div className="flex items-center justify-between pb-2.5 border-b border-[#DBD0C5]/5">
            <h3 className="text-sm font-semibold text-[#F2ECE6] font-heading flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#C39A7A]" />
              Simulation Stress Controls
            </h3>
            <span className="text-[10px] font-mono text-[#81776F]">Live Recalculation</span>
          </div>

          {/* Slider 1: Patient Demand % */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#B9AEA4] font-medium">Patient Demand Scale</span>
              <span className="font-mono font-semibold text-[#F2ECE6]">
                {simulationParams.patientDemandPercent}%
              </span>
            </div>
            <input
              type="range"
              min="80"
              max="200"
              step="5"
              value={simulationParams.patientDemandPercent}
              onChange={(e) => handleSliderChange('patientDemandPercent', parseInt(e.target.value))}
              className="w-full accent-[#C39A7A] bg-[#191715] h-1.5 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#81776F] font-mono">
              <span>80% (Low)</span>
              <span>100% (Normal)</span>
              <span>200% (Extreme)</span>
            </div>
          </div>

          {/* Slider 2: Emergency Admissions / hr */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#B9AEA4] font-medium">Emergency Influx / Hour</span>
              <span className="font-mono font-semibold text-[#F2ECE6]">
                {simulationParams.emergencyAdmissions} patients
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="60"
              step="2"
              value={simulationParams.emergencyAdmissions}
              onChange={(e) => handleSliderChange('emergencyAdmissions', parseInt(e.target.value))}
              className="w-full accent-[#C39A7A] bg-[#191715] h-1.5 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#81776F] font-mono">
              <span>10 / hr</span>
              <span>25 / hr (Avg)</span>
              <span>60 / hr (Surge)</span>
            </div>
          </div>

          {/* Slider 3: Available Doctors */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#B9AEA4] font-medium">Active Doctors on Duty</span>
              <span className="font-mono font-semibold text-[#F2ECE6]">
                {simulationParams.availableDoctors} physicians
              </span>
            </div>
            <input
              type="range"
              min="15"
              max="80"
              step="1"
              value={simulationParams.availableDoctors}
              onChange={(e) => handleSliderChange('availableDoctors', parseInt(e.target.value))}
              className="w-full accent-[#C39A7A] bg-[#191715] h-1.5 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#81776F] font-mono">
              <span>15 (Shortage)</span>
              <span>45 (Nominal)</span>
              <span>80 (Full Reserve)</span>
            </div>
          </div>

          {/* Slider 4: Available Beds */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#B9AEA4] font-medium">Available Open Beds</span>
              <span className="font-mono font-semibold text-[#F2ECE6]">
                {simulationParams.availableBeds} beds
              </span>
            </div>
            <input
              type="range"
              min="100"
              max="400"
              step="10"
              value={simulationParams.availableBeds}
              onChange={(e) => handleSliderChange('availableBeds', parseInt(e.target.value))}
              className="w-full accent-[#C39A7A] bg-[#191715] h-1.5 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#81776F] font-mono">
              <span>100 (Constrained)</span>
              <span>300 (Standard)</span>
              <span>400 (Max Capacity)</span>
            </div>
          </div>

          {/* Disaster / Shock Scenario Toggles */}
          <div className="pt-2 border-t border-[#DBD0C5]/10 space-y-2">
            <span className="text-[11px] font-semibold text-[#81776F] uppercase tracking-wider block">
              Crisis Scenario Presets
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label
                className={`p-2.5 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-colors ${
                  simulationParams.massCasualtyActive
                    ? 'bg-[#A9685C]/15 border-[#A9685C]/40 text-[#F2ECE6]'
                    : 'bg-[#191715] border-[#DBD0C5]/10 text-[#B9AEA4]'
                }`}
              >
                <div>
                  <span className="font-medium block">Mass Casualty Event</span>
                  <span className="text-[10px] text-[#81776F]">Poly-trauma Code Red</span>
                </div>
                <input
                  type="checkbox"
                  checked={simulationParams.massCasualtyActive}
                  onChange={(e) => handleSliderChange('massCasualtyActive', e.target.checked)}
                  className="accent-[#A9685C]"
                />
              </label>

              <label
                className={`p-2.5 rounded-lg border text-xs flex items-center justify-between cursor-pointer transition-colors ${
                  simulationParams.fluSurgeActive
                    ? 'bg-[#C59A62]/15 border-[#C59A62]/40 text-[#F2ECE6]'
                    : 'bg-[#191715] border-[#DBD0C5]/10 text-[#B9AEA4]'
                }`}
              >
                <div>
                  <span className="font-medium block">Epidemic Outbreak</span>
                  <span className="text-[10px] text-[#81776F]">+40% Respiratory Ingress</span>
                </div>
                <input
                  type="checkbox"
                  checked={simulationParams.fluSurgeActive}
                  onChange={(e) => handleSliderChange('fluSurgeActive', e.target.checked)}
                  className="accent-[#C59A62]"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right 7 cols: Comparative Simulation Results */}
        <div className="lg:col-span-7 space-y-5">
          {/* Comparative Metrics Grid */}
          <div className="bg-[#211F1D] rounded-xl p-5 border border-[#DBD0C5]/10 shadow-surface">
            <div className="flex items-center justify-between pb-3 border-b border-[#DBD0C5]/5 mb-4">
              <div>
                <h3 className="text-base font-semibold text-[#F2ECE6] font-heading">
                  Scenario Result: Current vs. Simulated
                </h3>
                <p className="text-xs text-[#81776F]">
                  Predicted operational response under selected crisis parameters
                </p>
              </div>
              {res && <StatusBadge status={res.emergencyCapacity.status} label={res.emergencyCapacity.status} />}
            </div>

            {res ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {/* Metric 1: Waiting Time */}
                <div className="p-3 rounded-lg bg-[#272421] border border-[#DBD0C5]/10 space-y-1">
                  <span className="text-[11px] text-[#81776F] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#C39A7A]" />
                    Avg Wait Time
                  </span>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-xs text-[#81776F]">{res.waitingTime.current} min</span>
                    <span className="text-[#DBD0C5]/30">→</span>
                    <span
                      className={`text-base font-bold ${
                        res.waitingTime.simulated > 60
                          ? 'text-[#A9685C]'
                          : res.waitingTime.simulated > 40
                          ? 'text-[#C59A62]'
                          : 'text-[#7C987D]'
                      }`}
                    >
                      {res.waitingTime.simulated} min
                    </span>
                  </div>
                  <div className="text-[10px] text-[#81776F]">
                    {res.waitingTime.simulated > res.waitingTime.current ? '↑ Triage strain' : '↓ Improved'}
                  </div>
                </div>

                {/* Metric 2: Bed Utilization */}
                <div className="p-3 rounded-lg bg-[#272421] border border-[#DBD0C5]/10 space-y-1">
                  <span className="text-[11px] text-[#81776F] flex items-center gap-1">
                    <Bed className="w-3.5 h-3.5 text-[#C39A7A]" />
                    Bed Occupancy
                  </span>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-xs text-[#81776F]">{res.bedUtilization.current}%</span>
                    <span className="text-[#DBD0C5]/30">→</span>
                    <span
                      className={`text-base font-bold ${
                        res.bedUtilization.simulated > 92
                          ? 'text-[#A9685C]'
                          : res.bedUtilization.simulated > 85
                          ? 'text-[#C59A62]'
                          : 'text-[#7C987D]'
                      }`}
                    >
                      {res.bedUtilization.simulated}%
                    </span>
                  </div>
                  <div className="text-[10px] text-[#81776F]">
                    {res.bedUtilization.simulated > 90 ? 'Critical threshold' : 'Nominal range'}
                  </div>
                </div>

                {/* Metric 3: Doctor Workload */}
                <div className="p-3 rounded-lg bg-[#272421] border border-[#DBD0C5]/10 space-y-1">
                  <span className="text-[11px] text-[#81776F] flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#C39A7A]" />
                    Doctor Workload
                  </span>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-xs text-[#81776F]">{res.doctorWorkload.current}%</span>
                    <span className="text-[#DBD0C5]/30">→</span>
                    <span
                      className={`text-base font-bold ${
                        res.doctorWorkload.simulated > 88
                          ? 'text-[#A9685C]'
                          : res.doctorWorkload.simulated > 75
                          ? 'text-[#C59A62]'
                          : 'text-[#7C987D]'
                      }`}
                    >
                      {res.doctorWorkload.simulated}%
                    </span>
                  </div>
                  <div className="text-[10px] text-[#81776F]">
                    {res.doctorWorkload.simulated > 85 ? 'Fatigue warning' : 'Safe shift limits'}
                  </div>
                </div>

                {/* Metric 4: Diagnostic Utilization */}
                <div className="p-3 rounded-lg bg-[#272421] border border-[#DBD0C5]/10 space-y-1">
                  <span className="text-[11px] text-[#81776F] flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 text-[#C39A7A]" />
                    Diagnostics Load
                  </span>
                  <div className="flex items-baseline gap-1.5 font-mono">
                    <span className="text-xs text-[#81776F]">{res.diagnosticUtilization.current}%</span>
                    <span className="text-[#DBD0C5]/30">→</span>
                    <span
                      className={`text-base font-bold ${
                        res.diagnosticUtilization.simulated > 90
                          ? 'text-[#A9685C]'
                          : res.diagnosticUtilization.simulated > 80
                          ? 'text-[#C59A62]'
                          : 'text-[#7C987D]'
                      }`}
                    >
                      {res.diagnosticUtilization.simulated}%
                    </span>
                  </div>
                  <div className="text-[10px] text-[#81776F]">CT & MRI imaging bay</div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Identified Bottlenecks & Prescriptive Mitigations */}
          {res && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Bottlenecks Card */}
              <div className="bg-[#211F1D] rounded-xl p-4 border border-[#DBD0C5]/10 space-y-2.5">
                <span className="text-xs font-semibold text-[#A9685C] uppercase tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Identified Triage Bottlenecks
                </span>
                <ul className="space-y-1.5 text-xs text-[#B9AEA4]">
                  {res.triageBottlenecks.map((bot, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#A9685C] font-mono text-[10px]">•</span>
                      <span>{bot}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mitigations Card */}
              <div className="bg-[#211F1D] rounded-xl p-4 border border-[#DBD0C5]/10 space-y-2.5">
                <span className="text-xs font-semibold text-[#7C987D] uppercase tracking-wider flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Recommended Operational Mitigations
                </span>
                <ul className="space-y-1.5 text-xs text-[#B9AEA4]">
                  {res.recommendedMitigations.map((mit, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#7C987D] font-mono text-[10px]">•</span>
                      <span>{mit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
