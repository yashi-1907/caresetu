import React from 'react';
import { StatusLevel } from '../../types';

interface StatusBadgeProps {
  status: StatusLevel | string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
  showDot?: boolean;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  label,
  size = 'sm',
  className = '',
  showDot = true,
}) => {
  const normStatus = (status || 'NORMAL').toUpperCase();

  let dotColor = 'bg-[#7C987D]';
  let textColor = 'text-[#7C987D]';
  let bgColor = 'bg-[#7C987D]/10 border-[#7C987D]/25';

  if (normStatus === 'CRITICAL' || normStatus === 'DELAYED') {
    dotColor = 'bg-[#A9685C]';
    textColor = 'text-[#A9685C]';
    bgColor = 'bg-[#A9685C]/12 border-[#A9685C]/30';
  } else if (normStatus === 'WARNING' || normStatus === 'MODERATE') {
    dotColor = 'bg-[#C59A62]';
    textColor = 'text-[#C59A62]';
    bgColor = 'bg-[#C59A62]/12 border-[#C59A62]/30';
  } else if (normStatus === 'INFO' || normStatus === 'PROTECTED' || normStatus === 'CONFIRMED' || normStatus === 'HIGH PRIORITY') {
    dotColor = 'bg-[#C39A7A]';
    textColor = 'text-[#C39A7A]';
    bgColor = 'bg-[#C39A7A]/12 border-[#C39A7A]/30';
  } else if (normStatus === 'NORMAL' || normStatus === 'COMPLETED' || normStatus === 'OPTIMAL' || normStatus === 'APPROVED') {
    dotColor = 'bg-[#7C987D]';
    textColor = 'text-[#7C987D]';
    bgColor = 'bg-[#7C987D]/12 border-[#7C987D]/30';
  } else {
    dotColor = 'bg-[#B9AEA4]';
    textColor = 'text-[#B9AEA4]';
    bgColor = 'bg-[#272421] border-[#DBD0C5]/10';
  }

  const padding = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded border font-medium ${padding} ${bgColor} ${textColor} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${dotColor} flex-shrink-0`} />}
      <span className="whitespace-nowrap tracking-wide">{label || status}</span>
    </span>
  );
};
