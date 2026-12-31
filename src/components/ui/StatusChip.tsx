import React from 'react';
import { CircleDot, CheckCircle2 } from 'lucide-react';

/**
 * Project status pill. Light-mode text uses the 700 shades (blue-400 and
 * amber-400 on a light background were ~2.3:1); 12 px minimum text size.
 * Static: no infinite pulse.
 */
const StatusChip: React.FC<{ status: string; className?: string }> = ({ status, className = '' }) => {
  // Unfinished work is amber; finished, live or published work is blue.
  const inProgress = /^(in progress|prototype)$/i.test(status.trim());
  return (
    <span
      className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full border inline-flex items-center gap-1.5 ${inProgress
        ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30'
        : 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/30'
        } ${className}`}
    >
      {inProgress
        ? <CircleDot className="w-3 h-3" aria-hidden="true" />
        : <CheckCircle2 className="w-3 h-3" aria-hidden="true" />}
      {status}
    </span>
  );
};

export default StatusChip;
