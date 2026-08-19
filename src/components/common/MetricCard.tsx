import React from 'react';
import {
  Bed,
  Stethoscope,
  Users,
  Activity,
  Calendar,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  Shield,
  Clock,
  Brain,
} from 'lucide-react';
import { MetricCardData } from '../../types';

interface MetricCardProps {
  data: MetricCardData;
  onClick?: () => void;
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ data, onClick, className = '' }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Bed':
        return <Bed className="w-4 h-4 text-[#C39A7A]" />;
      case 'Stethoscope':
        return <Stethoscope className="w-4 h-4 text-[#C39A7A]" />;
      case 'Users':
        return <Users className="w-4 h-4 text-[#C39A7A]" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-[#C39A7A]" />;
      case 'Calendar':
        return <Calendar className="w-4 h-4 text-[#C39A7A]" />;
      case 'AlertTriangle':
        return <AlertTriangle className="w-4 h-4 text-[#A9685C]" />;
      case 'Shield':
        return <Shield className="w-4 h-4 text-[#C39A7A]" />;
      case 'Brain':
        return <Brain className="w-4 h-4 text-[#C39A7A]" />;
      default:
        return <Clock className="w-4 h-4 text-[#C39A7A]" />;
    }
  };

  const isCritical = data.status === 'CRITICAL';
  const isWarning = data.status === 'WARNING';

  let borderStyle = 'border-subtle hover:border-[#C39A7A]/30';
  let subColor = 'text-secondary';

  if (isCritical) {
    borderStyle = 'border-subtle border-l-2 border-l-[#A9685C]';
    subColor = 'text-[#A9685C]';
  } else if (isWarning) {
    borderStyle = 'border-subtle border-l-2 border-l-[#C59A62]';
    subColor = 'text-[#C59A62]';
  }

  return (
    <div
      id={`metric-card-${data.id}`}
      onClick={onClick}
      className={`bg-card p-4 rounded-xl border transition-subtle flex flex-col justify-between cursor-pointer group hover:-translate-y-0.5 ${borderStyle} ${className}`}
    >
      <div>
        <p className="text-[11px] text-muted uppercase tracking-wider mb-1 font-medium">
          {data.title}
        </p>

        <div className="flex items-baseline gap-2">
          <span className={`text-2xl font-medium ${isCritical ? 'text-[#A9685C]' : 'text-[#F2ECE6]'}`}>
            {data.value}
          </span>
          {data.subvalue && (
            <span className="text-xs text-muted">
              {data.subvalue.startsWith('/') ? data.subvalue : ''}
            </span>
          )}
        </div>

        {data.trend && (
          <p className={`text-[10px] mt-1 ${subColor} font-sans`}>
            {data.trend}
          </p>
        )}
      </div>
    </div>
  );
};
