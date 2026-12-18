export function DemoDataBanner() {
  return (
    <div className="bg-slate-900 border border-slate-800 text-slate-200 text-sm py-2.5 px-5 rounded-xl flex flex-wrap items-center justify-between gap-3 shadow-md font-sans">
      <div className="flex items-center gap-3">
        <span className="text-cyan-400 font-bold text-sm sm:text-base tracking-wide flex items-center gap-1.5">
          <span>🏛️</span> MSME LoanGuard
        </span>
        <span className="text-slate-600 hidden sm:inline">|</span>
        <span className="text-slate-300 text-xs sm:text-sm">
          Architecture: <strong className="text-white">Batch Snapshot Pipeline (Mode B)</strong>
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm">
        <span className="bg-slate-950 border border-slate-700/80 px-2.5 py-1 rounded-md text-slate-300">
          Target: IBM z/OS (Z72792)
        </span>
        <span className="bg-slate-950 border border-slate-700/80 px-2.5 py-1 rounded-md text-cyan-300">
          Run: T261116D / T261116G
        </span>
        <span className="bg-emerald-950/80 border border-emerald-700/80 px-2.5 py-1 rounded-md text-emerald-300 font-bold">
          Controls C1–C10: PASS
        </span>
      </div>
    </div>
  );
}
