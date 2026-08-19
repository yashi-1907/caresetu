import React, { useState } from 'react';
import { Shield, ArrowRight, Lock, Building2, User, Sparkles, CheckCircle2 } from 'lucide-react';
import { CareSetuLogo } from '../common/CareSetuLogo';
import { useHospital } from '../../context/HospitalContext';
import { UserProfile } from '../../types';

export const LoginScreen: React.FC = () => {
  const { login, availableProfiles } = useHospital();
  const [hospitalId, setHospitalId] = useState('HOSP-IN-DEL-409');
  const [email, setEmail] = useState('rajesh.sen@apexmetro.org');
  const [password, setPassword] = useState('••••••••••••');
  const [selectedProfile, setSelectedProfile] = useState<UserProfile>(availableProfiles[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedProfile);
  };

  const handleSelectDemoUser = (prof: UserProfile) => {
    setSelectedProfile(prof);
    setEmail(`${prof.name.toLowerCase().replace(/[^a-z]/g, '.')}@apexmetro.org`);
  };

  return (
    <div className="min-h-screen w-full bg-[#141311] flex items-center justify-center p-4 lg:p-8 selection:bg-[#C39A7A]/30">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-2xl bg-[#191715] border border-[#DBD0C5]/10 shadow-modal overflow-hidden">
        {/* Left Side: Hospital Command Center Narrative & Intelligence Workflow */}
        <div className="lg:col-span-7 p-8 lg:p-12 flex flex-col justify-between bg-[#191715] border-b lg:border-b-0 lg:border-r border-[#DBD0C5]/10 relative">
          <div className="space-y-6">
            <CareSetuLogo size="lg" showSubtitle={true} />

            <div className="space-y-3 pt-4">
              <h2 className="text-2xl lg:text-3xl font-semibold text-[#F2ECE6] font-heading leading-tight">
                Intelligent Resource Management for Smarter Hospitals
              </h2>
              <p className="text-sm text-[#B9AEA4] leading-relaxed max-w-lg">
                Predict patient surge demand. Mathematically balance beds, doctors, and diagnostic capacity. Ensure explainable human approval for clinical safety.
              </p>
            </div>

            {/* Core Intelligence Pipeline Visualization */}
            <div className="pt-4 space-y-2.5">
              <span className="text-[11px] uppercase font-mono tracking-wider text-[#C39A7A] flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#C39A7A]" />
                Closed-Loop Decision Architecture
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-2.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/5 space-y-1">
                  <div className="text-[10px] text-[#C39A7A] font-mono">01 · FORECAST</div>
                  <div className="text-[#F2ECE6] font-medium">Temporal Ingress</div>
                  <div className="text-[11px] text-[#81776F]">DeepAR + ARIMA</div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/5 space-y-1">
                  <div className="text-[10px] text-[#C39A7A] font-mono">02 · PRESSURE</div>
                  <div className="text-[#F2ECE6] font-medium">Resource Triage</div>
                  <div className="text-[11px] text-[#81776F]">ICU / OT Bottlenecks</div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/5 space-y-1">
                  <div className="text-[10px] text-[#C39A7A] font-mono">03 · EXPLAINABLE AI</div>
                  <div className="text-[#F2ECE6] font-medium">Prescriptive Steps</div>
                  <div className="text-[11px] text-[#81776F]">Human Approval Gate</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-[#DBD0C5]/10 mt-8 flex items-center justify-between text-xs text-[#81776F]">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#7C987D]" />
              <span>HIPAA & DISHA Compliant Gateway</span>
            </div>
            <span className="font-mono text-[11px]">Apex Metro General Hospital</span>
          </div>
        </div>

        {/* Right Side: Sign-In Credentials & Persona Quick Switch */}
        <div className="lg:col-span-5 p-8 lg:p-10 bg-[#211F1D] flex flex-col justify-between">
          <div className="space-y-5">
            <div>
              <h3 className="text-lg font-semibold text-[#F2ECE6] font-heading">
                Operational Sign In
              </h3>
              <p className="text-xs text-[#81776F] mt-0.5">
                Authorized hospital personnel & clinical leads only
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[#B9AEA4] font-medium flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-[#81776F]" />
                  Hospital Code
                </label>
                <input
                  type="text"
                  value={hospitalId}
                  onChange={(e) => setHospitalId(e.target.value)}
                  className="w-full bg-[#191715] border border-[#DBD0C5]/10 rounded-lg px-3 py-2 text-xs text-[#F2ECE6] font-mono focus:outline-none focus:border-[#C39A7A]/50 transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#B9AEA4] font-medium flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#81776F]" />
                  Authorized ID / Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#191715] border border-[#DBD0C5]/10 rounded-lg px-3 py-2 text-xs text-[#F2ECE6] focus:outline-none focus:border-[#C39A7A]/50 transition-colors"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-[#B9AEA4] font-medium flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-[#81776F]" />
                  Access Token / Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#191715] border border-[#DBD0C5]/10 rounded-lg px-3 py-2 text-xs text-[#F2ECE6] font-mono focus:outline-none focus:border-[#C39A7A]/50 transition-colors"
                  required
                />
              </div>

              <button
                type="submit"
                id="btn-sign-in"
                className="w-full py-2.5 px-4 bg-[#C39A7A] hover:bg-[#d0aa8c] text-[#1F1D1B] font-semibold text-xs rounded-lg transition-subtle flex items-center justify-center gap-2 shadow-surface hover:-translate-y-0.5"
              >
                <span>Access Command Center</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            {/* Quick Demo Persona Selection */}
            <div className="pt-3 border-t border-[#DBD0C5]/10 space-y-2">
              <span className="text-[11px] text-[#81776F] font-medium block">
                Quick Demo Access Roles:
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {availableProfiles.map((prof) => (
                  <button
                    key={prof.id}
                    type="button"
                    onClick={() => handleSelectDemoUser(prof)}
                    className={`p-2 rounded-lg text-left border text-[11px] transition-colors ${
                      selectedProfile.id === prof.id
                        ? 'bg-[#272421] border-[#C39A7A]/40 text-[#C39A7A]'
                        : 'bg-[#191715] border-[#DBD0C5]/5 text-[#B9AEA4] hover:border-[#DBD0C5]/15'
                    }`}
                  >
                    <p className="font-semibold truncate">{prof.name.split(',')[0]}</p>
                    <p className="text-[10px] text-[#81776F] truncate">{prof.role}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 text-center">
            <span className="text-[11px] text-[#81776F]">
              CareSetu Enterprise Operations v2.4
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
