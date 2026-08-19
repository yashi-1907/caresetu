import React, { useState } from 'react';
import {
  Bell,
  Search,
  Activity,
  Flame,
  UserCheck,
  ChevronDown,
  Sparkles,
  ShieldAlert,
  RefreshCw,
  LogOut,
} from 'lucide-react';
import { useHospital } from '../../context/HospitalContext';

interface HeaderProps {
  onToggleSidebar?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const {
    activeNav,
    lastUpdated,
    isLiveUpdating,
    setIsLiveUpdating,
    triggerEmergencySurge,
    isSurgeActive,
    currentUser,
    availableProfiles,
    switchUser,
    logout,
    alerts,
    setActiveNav,
    globalSearch,
    setGlobalSearch,
  } = useHospital();

  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showAlertsDropdown, setShowAlertsDropdown] = useState(false);

  const getNavTitle = () => {
    switch (activeNav) {
      case 'dashboard':
        return { title: 'Hospital Overview', subtitle: 'Live resource intelligence and operational command center' };
      case 'forecast':
        return { title: 'Patient Demand Forecast', subtitle: 'Deep temporal forecasting & surge prediction models' };
      case 'optimization':
        return { title: 'Resource Optimization Engine', subtitle: 'Mathematical demand-capacity balancing & reallocations' };
      case 'simulation':
        return { title: 'Scenario Simulation', subtitle: 'Test operational decisions before applying them to physical wards' };
      case 'beds':
        return { title: 'Bed Management & Triage', subtitle: 'Real-time census across ICU, HDU, General and Isolation wings' };
      case 'doctors':
        return { title: 'Doctors & Clinical Staff', subtitle: 'Shift rosters, fatigue indices, and active patient-to-staff ratios' };
      case 'diagnostics':
        return { title: 'Diagnostics & Cath Lab', subtitle: 'Scanner utilization, imaging queues, and emergency reserved slots' };
      case 'appointments':
        return { title: 'Outpatient Triage & Schedule', subtitle: 'Live department queue tracking and delay mitigation' };
      case 'alerts':
        return { title: 'Alerts & Resource Pressure', subtitle: 'Early-warning thresholds and bottleneck prevention' };
      case 'recommendations':
        return { title: 'AI Recommendations', subtitle: 'Explainable prescriptive interventions requiring clinician review' };
      case 'emergency':
        return { title: 'Emergency Capacity Protection', subtitle: 'Guaranteed reserves for code blue and polytrauma ingress' };
      case 'feedback':
      case 'analytics':
        return { title: 'Prediction & Continuous Learning', subtitle: 'Model accuracy telemetry and closed-loop feedback pipeline' };
      case 'settings':
        return { title: 'System Configuration', subtitle: 'Hospital parameters, telemetry endpoints, and access credentials' };
      default:
        return { title: 'Hospital Overview', subtitle: 'Live Operations' };
    }
  };

  const { title, subtitle } = getNavTitle();
  const unreadAlerts = alerts.filter((a) => !a.acknowledged);

  return (
    <header className="h-18 lg:h-20 bg-sidebar border-b border-subtle px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30 flex-shrink-0">
      {/* Left Title & Timestamp */}
      <div className="flex flex-col min-w-0 pr-4">
        <h1 className="text-xl lg:text-2xl font-medium text-[#F2ECE6] tracking-tight truncate">
          {title}
        </h1>
        <div className="flex items-center gap-2 text-[11px] text-muted tracking-wide uppercase mt-0.5 truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C987D] flex-shrink-0"></span>
          <span>System Operational · Thursday, 20 Aug 2026 · {lastUpdated}</span>
        </div>
      </div>

      {/* Right Controls & Indicators */}
      <div className="flex items-center gap-2.5 lg:gap-4 flex-shrink-0">
        {/* Global Search Bar */}
        <div className="relative hidden md:block w-48 lg:w-60">
          <Search className="w-3.5 h-3.5 text-[#81776F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search bed, doc, alert..."
            className="w-full bg-[#211F1D] border border-[#DBD0C5]/10 rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#F2ECE6] placeholder-[#81776F] focus:outline-none focus:border-[#C39A7A]/50 transition-colors"
          />
        </div>

        {/* Live Pulse Telemetry Indicator */}
        <div
          onClick={() => setIsLiveUpdating(!isLiveUpdating)}
          title={`Click to ${isLiveUpdating ? 'pause' : 'resume'} live telemetry stream`}
          className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/10 cursor-pointer hover:border-[#DBD0C5]/20 transition-colors"
        >
          <span className="relative flex h-2 w-2">
            {isLiveUpdating && (
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7C987D] opacity-75"></span>
            )}
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isLiveUpdating ? 'bg-[#7C987D]' : 'bg-[#C59A62]'
              }`}
            ></span>
          </span>
          <div className="flex flex-col text-[11px]">
            <span className="text-[#F2ECE6] font-medium leading-none">
              {isLiveUpdating ? 'System Operational' : 'Stream Paused'}
            </span>
            <span className="text-[10px] text-[#81776F] leading-none mt-0.5">
              Updated {lastUpdated}
            </span>
          </div>
        </div>

        {/* Emergency Surge Simulation Toggle Button */}
        <button
          id="btn-surge-trigger"
          onClick={triggerEmergencySurge}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-subtle ${
            isSurgeActive
              ? 'bg-[#A9685C]/20 border-[#A9685C]/50 text-[#F2ECE6] shadow-[0_0_15px_rgba(169,104,92,0.3)]'
              : 'bg-[#272421] border-[#DBD0C5]/10 text-[#B9AEA4] hover:text-[#F2ECE6] hover:border-[#C39A7A]/30'
          }`}
          title="Inject sudden emergency mass-casualty surge for testing system response"
        >
          <Flame className={`w-3.5 h-3.5 ${isSurgeActive ? 'text-[#A9685C] animate-pulse' : 'text-[#C59A62]'}`} />
          <span className="hidden lg:inline">{isSurgeActive ? 'Surge Injected' : 'Simulate Surge'}</span>
        </button>

        {/* Alerts Bell with Dropdown */}
        <div className="relative">
          <button
            id="btn-alerts-bell"
            onClick={() => setShowAlertsDropdown(!showAlertsDropdown)}
            className="relative p-2 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/10 text-[#B9AEA4] hover:text-[#F2ECE6] hover:border-[#DBD0C5]/20 transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#A9685C] text-[#F2ECE6] text-[10px] font-bold flex items-center justify-center font-mono">
                {unreadAlerts.length}
              </span>
            )}
          </button>

          {showAlertsDropdown && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#272421] border border-[#DBD0C5]/15 rounded-xl shadow-elevated p-3 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-2 border-b border-[#DBD0C5]/10 mb-2">
                <span className="text-xs font-semibold text-[#F2ECE6] flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#C39A7A]" />
                  Active Operational Alerts
                </span>
                <button
                  onClick={() => {
                    setShowAlertsDropdown(false);
                    setActiveNav('alerts');
                  }}
                  className="text-[11px] text-[#C39A7A] hover:underline"
                >
                  View All ({alerts.length})
                </button>
              </div>
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {alerts.slice(0, 4).map((alert) => (
                  <div
                    key={alert.id}
                    className="p-2.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/5 hover:border-[#DBD0C5]/15 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className={`text-[10px] font-semibold px-1.5 py-0.5 rounded font-mono ${
                          alert.level === 'CRITICAL'
                            ? 'bg-[#A9685C]/20 text-[#A9685C]'
                            : alert.level === 'WARNING'
                            ? 'bg-[#C59A62]/20 text-[#C59A62]'
                            : 'bg-[#7C987D]/20 text-[#7C987D]'
                        }`}
                      >
                        {alert.level}
                      </span>
                      <span className="text-[10px] text-[#81776F]">{alert.timestamp}</span>
                    </div>
                    <p className="text-xs font-medium text-[#F2ECE6] truncate">{alert.title}</p>
                    <p className="text-[11px] text-[#B9AEA4] line-clamp-2 mt-0.5">{alert.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile & Role Switcher */}
        <div className="relative">
          <button
            id="btn-user-profile"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1.5 pr-2.5 rounded-lg bg-[#211F1D] border border-[#DBD0C5]/10 hover:border-[#DBD0C5]/20 transition-colors"
          >
            <div className="w-7 h-7 rounded-md bg-[#885E43] text-[#F2ECE6] text-xs font-semibold flex items-center justify-center font-heading">
              {currentUser.avatarInitials}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-medium text-[#F2ECE6] leading-none truncate max-w-[130px]">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-[#C39A7A] leading-none mt-1 truncate max-w-[130px]">
                {currentUser.role}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#81776F]" />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-[#272421] border border-[#DBD0C5]/15 rounded-xl shadow-elevated p-2 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="px-2.5 py-2 border-b border-[#DBD0C5]/10 mb-1.5">
                <p className="text-xs font-semibold text-[#F2ECE6]">{currentUser.name}</p>
                <p className="text-[11px] text-[#81776F] truncate">{currentUser.department}</p>
                <div className="mt-1.5 text-[10px] text-[#C39A7A] font-mono bg-[#211F1D] px-2 py-0.5 rounded border border-[#DBD0C5]/5 inline-block">
                  {currentUser.hospitalId}
                </div>
              </div>

              <div className="px-2 py-1">
                <span className="text-[10px] uppercase font-semibold tracking-wider text-[#81776F]">
                  Switch Demo Persona
                </span>
              </div>

              <div className="space-y-1 mb-2">
                {availableProfiles.map((prof) => (
                  <button
                    key={prof.id}
                    onClick={() => {
                      switchUser(prof);
                      setShowProfileMenu(false);
                    }}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between transition-colors ${
                      prof.id === currentUser.id
                        ? 'bg-[#885E43]/20 text-[#C39A7A] font-medium border border-[#C39A7A]/30'
                        : 'text-[#B9AEA4] hover:bg-[#211F1D] hover:text-[#F2ECE6]'
                    }`}
                  >
                    <div>
                      <p className="truncate font-medium">{prof.name}</p>
                      <p className="text-[10px] text-[#81776F]">{prof.role}</p>
                    </div>
                    {prof.id === currentUser.id && <UserCheck className="w-3.5 h-3.5 text-[#C39A7A]" />}
                  </button>
                ))}
              </div>

              <div className="pt-1.5 border-t border-[#DBD0C5]/10">
                <button
                  onClick={() => {
                    setShowProfileMenu(false);
                    logout();
                  }}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-[#A9685C] hover:bg-[#A9685C]/10 flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out of CareSetu
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
