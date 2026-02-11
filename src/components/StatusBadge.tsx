import { DesignStatus } from '../types';

interface StatusBadgeProps {
  status: DesignStatus;
  size?: 'sm' | 'md';
}

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const badges = {
    'demand-building': {
      label: 'Demand Building',
      className: 'bg-[#2A2A2A] text-white/80 border-white/20',
    },
    'approved': {
      label: 'Approved',
      className: 'bg-[#D4FF00] text-black border-[#D4FF00]',
    },
    'dropped': {
      label: 'Dropped',
      className: 'bg-[#1A1A1A] text-white/40 border-white/10',
    },
  };

  const badge = badges[status];
  const sizeClasses = size === 'sm' ? 'text-[10px] px-2.5 py-1 tracking-wider' : 'text-xs px-3 py-1.5 tracking-wider';

  return (
    <span className={`inline-flex items-center border ${badge.className} ${sizeClasses} uppercase`}>
      {badge.label}
    </span>
  );
}