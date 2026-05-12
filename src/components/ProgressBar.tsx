function ProgressBar({ progress, current, total }: { progress: number; current: number; total: number }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm text-slate-400">
        <span>Step {current} of {total}</span>
        <span>{Math.round(progress * 100)}%</span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-teal transition-all" style={{ width: `${Math.round(progress * 100)}%` }} />
      </div>
    </div>
  );
}

export default ProgressBar;
