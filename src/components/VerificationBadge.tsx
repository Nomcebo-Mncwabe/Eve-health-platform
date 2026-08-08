import React from 'react';
import { CheckCircle2, Clock, FileEdit, Award } from 'lucide-react';
import { VerificationStatus } from '../types';

interface VerificationBadgeProps {
  status: VerificationStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  size = 'md',
  showLabel = true,
  className = ''
}) => {
  const configs = {
    PUBLISHED: {
      label: 'Academically Verified',
      icon: CheckCircle2,
      bg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      iconColor: 'text-emerald-600'
    },
    VERIFIED: {
      label: 'Peer Verified',
      icon: Award,
      bg: 'bg-purple-50 text-purple-800 border-purple-300',
      iconColor: 'text-purple-600'
    },
    UNDER_REVIEW: {
      label: 'Under Academic Review',
      icon: Clock,
      bg: 'bg-amber-50 text-amber-800 border-amber-300',
      iconColor: 'text-amber-600'
    },
    DRAFT: {
      label: 'Research Draft',
      icon: FileEdit,
      bg: 'bg-slate-100 text-slate-700 border-slate-300',
      iconColor: 'text-slate-500'
    }
  };

  const config = configs[status] || configs.PUBLISHED;
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2 font-medium'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4'
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border font-semibold tracking-wide shadow-2xs ${config.bg} ${sizeClasses[size]} ${className}`}
    >
      <Icon className={`${iconSizes[size]} ${config.iconColor}`} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
};
