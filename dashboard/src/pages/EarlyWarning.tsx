import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAlerts } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function EarlyWarning() {
  const [filterBand, setFilterBand] = useState<'ALL' | 'RED' | 'AMBER' | 'GREEN'>('ALL');

  const { data: alerts = [], isLoading } = useQuery({
    queryKey: ['alerts-data'],
    queryFn: () => fetchAlerts(),
  });

  const filteredAlerts = filterBand === 'ALL'
    ? alerts
    : alerts.filter(a => a.ewsBand === filterBand);

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Early Warning System (EWS)</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">EWSENG / ALRTMGR (M4)</code> — Multi-Signal Credit Deterioration Detection
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          EWS Engine Status: <span className="text-emerald-400 font-bold">169 ACCOUNTS EVALUATED</span>
        </div>
      </div>

      {/* KPI Distribution Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div
          onClick={() => setFilterBand('ALL')}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterBand === 'ALL' ? 'bg-slate-800 border-cyan-400 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Portfolio</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">169</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">All active loan accounts</div>
        </div>

        <div
          onClick={() => setFilterBand('GREEN')}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterBand === 'GREEN' ? 'bg-emerald-950/80 border-emerald-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-emerald-400 uppercase tracking-wider font-semibold">Green (Normal)</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">162</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Clean repayment & GST track</div>
        </div>

        <div
          onClick={() => setFilterBand('AMBER')}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterBand === 'AMBER' ? 'bg-amber-950/80 border-amber-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-amber-400 uppercase tracking-wider font-semibold">Amber (Watchlist)</div>
          <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">5</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Signals: turnover dip / EMI delay</div>
        </div>

        <div
          onClick={() => setFilterBand('RED')}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterBand === 'RED' ? 'bg-rose-950/80 border-rose-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-rose-400 uppercase tracking-wider font-semibold">Red (High Risk)</div>
          <div className="text-3xl font-extrabold font-mono text-rose-400 mt-1">2</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Escalated to Risk Committee</div>
        </div>
      </div>

      {/* Active Monitored Signals Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            Active Monitored Risk Signals & Trigger Log ({filteredAlerts.length} Active Records)
          </div>
          <div className="text-xs text-slate-400 font-mono">Filter: {filterBand}</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">Alert ID</th>
                <th className="py-3 px-3">Loan ID</th>
                <th className="py-3 px-3">Enterprise Name</th>
                <th className="py-3 px-3 text-center">Band</th>
                <th className="py-3 px-3 text-center">EWS Score</th>
                <th className="py-3 px-3">Trigger Reason</th>
                <th className="py-3 px-3">Assigned To</th>
                <th className="py-3 px-3 text-center">State</th>
                <th className="py-3 px-3">SLA Deadline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr><td colSpan={9} className="text-center py-8 text-slate-400">Loading risk signals...</td></tr>
              ) : filteredAlerts.map((a: any) => (
                <tr key={a.alertId} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-300">{a.alertId}</td>
                  <td className="py-3 px-3 text-white font-semibold">{a.loanId}</td>
                  <td className="py-3 px-3 font-sans text-xs text-slate-200 font-medium">{a.borrowerName || 'MSME Enterprise'}</td>
                  <td className="py-3 px-3 text-center"><StatusBadge status={a.ewsBand} /></td>
                  <td className="py-3 px-3 text-center font-bold text-white">{a.ewsScore}</td>
                  <td className="py-3 px-3 font-sans text-xs text-slate-300 max-w-xs">{a.trigger}</td>
                  <td className="py-3 px-3 text-cyan-400">{a.assignedTo}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-xs font-semibold text-slate-200">
                      {a.currentState}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-400">{a.slaDeadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
