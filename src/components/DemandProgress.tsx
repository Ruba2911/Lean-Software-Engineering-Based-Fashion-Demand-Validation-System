interface DemandProgressProps {
  current: number;
  minimum: number;
  showPercentage?: boolean;
  minimal?: boolean;
}

export function DemandProgress({ current, minimum, showPercentage = true, minimal = false }: DemandProgressProps) {
  const percentage = Math.min((current / minimum) * 100, 100);
  const isComplete = current >= minimum;

  if (minimal) {
    return (
      <div className="space-y-1.5">
        <div className="w-full bg-white/10 rounded-none h-0.5 overflow-hidden">
          <div
            className={`h-full transition-all duration-700 ease-out ${
              isComplete 
                ? 'bg-[#D4FF00]' 
                : 'bg-white/40'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        {showPercentage && (
          <div className="flex justify-between items-center text-[10px] tracking-wide uppercase">
            <span className="text-white/60">
              {current} / {minimum}
            </span>
            <span className={`${isComplete ? 'text-[#D4FF00]' : 'text-white/60'}`}>
              {percentage.toFixed(0)}%
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex justify-between items-center text-sm">
        <span className="text-white/60 uppercase tracking-wider">
          {current} / {minimum} pre-orders
        </span>
        {showPercentage && (
          <span className={`${isComplete ? 'text-[#D4FF00]' : 'text-white'}`}>
            {percentage.toFixed(0)}%
          </span>
        )}
      </div>
      <div className="w-full bg-white/10 rounded-none h-1 overflow-hidden">
        <div
          className={`h-full transition-all duration-700 ease-out ${
            isComplete 
              ? 'bg-[#D4FF00]' 
              : 'bg-white/40'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}