import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Sliders,
  PlaySquare,
  Bed,
  Stethoscope,
  Activity,
  Calendar,
  AlertTriangle,
  Brain,
  Shield,
  BarChart3,
  FileText,
  Repeat,
  Settings,
  HelpCircle,
} from 'lucide-react';
import { CareSetuLogo } from '../common/CareSetuLogo';
import { useHospital } from '../../context/HospitalContext';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
  badgeType?: 'sand' | 'critical' | 'normal';
}

interface NavGroup {
  groupTitle: string;
  items: NavItem[];
}

export const Sidebar: React.FC = () => {
  const { activeNav, setActiveNav, alerts, recommendations } = useHospital();

  const unreadAlertsCount = alerts.filter((a) => !a.acknowledged).length;
  const pendingRecsCount = recommendations.filter((r) => r.status === 'PENDING').length;

  const NAV_GROUPS: NavGroup[] = [
    {
      groupTitle: 'OVERVIEW',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      ],
    },
    {
      groupTitle: 'INTELLIGENCE',
      items: [
        { id: 'forecast', label: 'Demand Forecast', icon: TrendingUp },
        { id: 'optimization', label: 'Optimization', icon: Sliders, badge: 'AI Engine', badgeType: 'sand' },
        { id: 'simulation', label: 'Scenario Simulation', icon: PlaySquare },
      ],
    },
    {
      groupTitle: 'RESOURCES',
      items: [
        { id: 'beds', label: 'Beds & Census', icon: Bed },
        { id: 'doctors', label: 'Doctors & Staff', icon: Stethoscope },
        { id: 'diagnostics', label: 'Diagnostics & OT', icon: Activity },
        { id: 'appointments', label: 'Appointments', icon: Calendar },
      ],
    },
    {
      groupTitle: 'OPERATIONS',
      items: [
        {
          id: 'alerts',
          label: 'Alerts',
          icon: AlertTriangle,
          badge: unreadAlertsCount > 0 ? `0${unreadAlertsCount}` : undefined,
          badgeType: 'critical',
        },
        {
          id: 'recommendations',
          label: 'AI Recommendations',
          icon: Brain,
          badge: pendingRecsCount > 0 ? `${pendingRecsCount} Action` : undefined,
          badgeType: 'sand',
        },
        { id: 'emergency', label: 'Emergency Capacity', icon: Shield, badge: 'Active', badgeType: 'normal' },
      ],
    },
    {
      groupTitle: 'INSIGHTS',
      items: [
        { id: 'analytics', label: 'Analytics & Trends', icon: BarChart3 },
        { id: 'feedback', label: 'Feedback Loop', icon: Repeat, badge: 'ML 94.7%', badgeType: 'sand' },
        { id: 'reports', label: 'Operational Reports', icon: FileText },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-sidebar border-r border-subtle flex flex-col justify-between flex-shrink-0 h-screen sticky top-0 overflow-hidden select-none">
      {/* Top Header & Brand */}
      <div className="p-6 border-b border-subtle">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-8 h-8 bg-accent flex items-center justify-center rounded">
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1F1D1B]" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v20M2 12h20M7 7l10 10M17 7L7 10" />
            </svg>
          </div>
          <span className="text-xl font-semibold tracking-tight text-[#F2ECE6]">CareSetu</span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.2em] text-muted ml-11 font-medium">Intelligent Operations</p>
      </div>

      {/* Navigation Links with Scroll */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.groupTitle} className="space-y-1">
            <div className="text-[10px] font-bold text-muted uppercase tracking-widest px-4 mb-2 mt-4">
              {group.groupTitle}
            </div>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;

                return (
                  <button
                    key={item.id}
                    id={`nav-${item.id}`}
                    onClick={() => setActiveNav(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 rounded transition-subtle group text-left ${
                      isActive
                        ? 'bg-elevated border-l-2 border-accent text-accent font-medium'
                        : 'text-secondary hover:bg-card hover:text-[#F2ECE6]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 transition-colors ${
                          isActive
                            ? 'text-accent'
                            : 'text-muted group-hover:text-secondary'
                        }`}
                      />
                      <span className="text-sm truncate">{item.label}</span>
                    </div>

                    {item.badge && (
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded border flex-shrink-0 ${
                          item.badgeType === 'critical'
                            ? 'bg-[#A9685C]/20 border-[#A9685C]/30 text-[#A9685C]'
                            : item.badgeType === 'normal'
                            ? 'bg-[#7C987D]/20 border-[#7C987D]/30 text-[#7C987D]'
                            : 'bg-[#C39A7A]/15 border-[#C39A7A]/25 text-[#C39A7A]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Utilities & System Info */}
      <div className="p-4 border-t border-subtle space-y-2 bg-sidebar">
        <button
          onClick={() => setActiveNav('settings')}
          className={`w-full flex items-center gap-3 px-4 py-2 rounded text-xs font-medium transition-colors ${
            activeNav === 'settings'
              ? 'bg-elevated text-accent border-l-2 border-accent'
              : 'text-secondary hover:text-[#F2ECE6] hover:bg-card'
          }`}
        >
          <Settings className="w-4 h-4 text-muted" />
          <span>System Settings</span>
        </button>

        <div className="px-4 py-2 rounded bg-card border border-subtle flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-elevated border border-subtle flex items-center justify-center text-[10px] font-mono text-accent font-semibold">
              AD
            </div>
            <div>
              <p className="text-xs font-medium text-[#F2ECE6] leading-none">Admin Terminal</p>
              <p className="text-[10px] text-muted leading-none mt-1">System Manager</p>
            </div>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-[#7C987D]"></span>
        </div>
      </div>
    </aside>
  );
};
