import React from 'react';

interface InfoBadgeProps {
  label: string;
  value: string;
  detail?: string;
  variant?: 'hero' | 'fact';
}

export const InfoBadge: React.FC<InfoBadgeProps> = ({
  label,
  value,
  detail,
  variant = 'fact',
}) => {
  if (variant === 'hero') {
    return (
      <div className="glass-surface rounded-xl px-5 py-4 flex flex-col gap-1">
        <span className="text-[11px] font-medium tracking-[0.14em] text-[#D4AF37]/90">
          {label}
        </span>
        <span className="font-serif text-lg sm:text-xl font-medium text-[#F5F2EB] leading-snug">
          {value}
        </span>
      </div>
    );
  }

  return (
    <div className="glass-surface rounded-xl p-6 flex flex-col justify-between gap-4">
      <div className="space-y-2">
        <span className="block text-[11px] font-medium tracking-[0.14em] text-[#D4AF37]">
          {label}
        </span>
        <h3 className="font-serif text-2xl font-medium text-[#F5F2EB] leading-snug">
          {value}
        </h3>
      </div>
      {detail && (
        <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-[#F5F2EB]/72">
          {detail}
        </p>
      )}
    </div>
  );
};
