interface ProgressBarProps {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' };

export function ProgressBar({ value, size = 'md', className = '' }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full bg-slate-800 rounded-full overflow-hidden ${heights[size]} ${className}`}>
      <div
        className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
