import { useState } from 'react';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

interface AlertItem {
  alertId: string;
  loanId: string;
  borrowerName: string;
  ewsBand: 'RED' | 'AMBER' | 'GREEN';
  ewsScore: number;
  currentState: 'OPEN' | 'INVESTIGATING' | 'ESCALATED' | 'CLOSED';
  assignedTo: string;
  createdDate: string;
  slaDeadline: string;
  trigger: string;
}

const INITIAL_ALERTS: AlertItem[] = [
  { alertId: 'ALT-M4-001', loanId: 'LN00000002', borrowerName: 'Apex Metal Fabrication MSME', ewsBand: 'AMBER', ewsScore: 68, currentState: 'OPEN', assignedTo: 'RISKMGR1', createdDate: '2026-11-16', slaDeadline: '2026-11-20', trigger: 'Turnover drop > 15% vs GSTR-3B filings' },
  { alertId: 'ALT-M4-002', loanId: 'LN00000004', borrowerName: 'Precision Gears & Tooling', ewsBand: 'RED', ewsScore: 84, currentState: 'INVESTIGATING', assignedTo: 'OFFICER1', createdDate: '2026-11-16', slaDeadline: '2026-11-18', trigger: 'DPD Escalation > 30 Days + Collateral shortfall' },
  { alertId: 'ALT-M4-003', loanId: 'LN00000009', borrowerName: 'Shree Ganesh Agro Logistics', ewsBand: 'AMBER', ewsScore: 58, currentState: 'OPEN', assignedTo: 'OFFICER1', createdDate: '2026-11-16', slaDeadline: '2026-11-22', trigger: 'Frequent EMI bounce (ACH return code R01)' },
  { alertId: 'ALT-M4-004', loanId: 'LN00000017', borrowerName: 'Kaveri Polymers MSME', ewsBand: 'GREEN', ewsScore: 22, currentState: 'CLOSED', assignedTo: 'COLLECT1', createdDate: '2026-11-15', slaDeadline: '2026-11-25', trigger: 'Seasonal variance regularized & cured' },
  { alertId: 'ALT-M4-005', loanId: 'LN00000030', borrowerName: 'Vidarbha Steel Rolling Mills', ewsBand: 'RED', ewsScore: 89, currentState: 'ESCALATED', assignedTo: 'RISKMGR1', createdDate: '2026-11-16', slaDeadline: '2026-11-17', trigger: 'GSTR-2B ITC Mismatch > 20% & Circular trading alert' },
];

export function AlertWorkbench() {
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [selectedId, setSelectedId] = useState<string>('ALT-M4-001');
  const [newRemark, setNewRemark] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const selected = alerts.find(a => a.alertId === selectedId) || alerts[0];

  const handleTransition = (nextState: 'INVESTIGATING' | 'ESCALATED' | 'CLOSED') => {
    setAlerts(prev => prev.map(a => {
      if (a.alertId === selectedId) {
        return { ...a, currentState: nextState };
      }
      return a;
    }));
    setSuccessMsg(`✓ Alert ${selectedId} transitioned to ${nextState} per ALRTMGR COBOL state machine.`);
    setNewRemark('');
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Alert Workbench & Life-Cycle Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">ALRTMGR (M4)</code> — Server-Side EWS State Machine: OPEN → INVESTIGATING → ESCALATED / CLOSED
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          State Machine Engine: <span className="text-emerald-400 font-bold">ALRTMGR ACTIVE (M4)</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Alerts</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">{alerts.length}</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Monitored risk cases</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Open / Action Needed</div>
          <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">
            {alerts.filter(a => a.currentState === 'OPEN').length}
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Requires officer intake</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Under Investigation</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-400 mt-1">
            {alerts.filter(a => a.currentState === 'INVESTIGATING').length}
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Field inspection in progress</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Escalated / Critical</div>
          <div className="text-3xl font-extrabold font-mono text-rose-400 mt-1">
            {alerts.filter(a => a.currentState === 'ESCALATED').length}
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Risk committee referral</div>
        </div>
      </div>

      {/* Two Column Layout: Alert List & Ticket Details / Transition Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Alert Ticket List */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="bg-slate-800/80 px-6 py-4 border-b border-slate-700/80 font-bold text-sm text-white">
            Active Risk Alert Queue ({alerts.length} Records)
          </div>

          <div className="divide-y divide-slate-800">
            {alerts.map(a => {
              const isSelected = a.alertId === selectedId;
              return (
                <div
                  key={a.alertId}
                  onClick={() => setSelectedId(a.alertId)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected ? 'bg-blue-950/60 border-l-4 border-l-cyan-400' : 'hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-cyan-300 text-sm">{a.alertId}</span>
                      <span className="text-xs font-mono text-slate-400">{a.loanId}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={a.ewsBand} />
                      <span className="text-xs font-mono font-semibold bg-slate-800 px-2 py-0.5 rounded text-slate-200">
                        {a.currentState}
                      </span>
                    </div>
                  </div>

                  <div className="font-sans font-semibold text-white text-sm mt-1">{a.borrowerName}</div>
                  <div className="text-xs text-slate-400 font-sans mt-1">{a.trigger}</div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mt-2.5 pt-2 border-t border-slate-800/60">
                    <div>Assigned: <span className="text-slate-300">{a.assignedTo}</span></div>
                    <div>SLA: <span className="text-rose-300 font-semibold">{a.slaDeadline}</span></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Ticket Inspection & State Transition Console */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="text-xl font-bold text-white font-mono">{selected.alertId}</h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">{selected.loanId} · EWS Score: {selected.ewsScore}</p>
            </div>
            <StatusBadge status={selected.ewsBand} />
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-xs font-mono">
            <div>Enterprise: <span className="text-white font-sans font-semibold">{selected.borrowerName}</span></div>
            <div>Trigger: <span className="text-slate-300 font-sans">{selected.trigger}</span></div>
            <div>Current State: <span className="text-cyan-400 font-bold">{selected.currentState}</span></div>
            <div>Assigned Risk Officer: <span className="text-slate-200">{selected.assignedTo}</span></div>
            <div>SLA Target Date: <span className="text-rose-400">{selected.slaDeadline}</span></div>
          </div>

          {/* Action Transition Buttons */}
          <div className="space-y-3 pt-2">
            <label className="text-xs font-semibold text-slate-300 block">
              Resolution Remark / Field Audit Note:
            </label>
            <textarea
              rows={2}
              value={newRemark}
              onChange={e => setNewRemark(e.target.value)}
              placeholder="Enter audit rationale for alert status change..."
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-500 font-mono"
            />

            <div className="flex flex-wrap gap-2 pt-1">
              {selected.currentState === 'OPEN' && (
                <button
                  onClick={() => handleTransition('INVESTIGATING')}
                  className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs py-2 rounded-lg transition-colors"
                >
                  Start Investigation
                </button>
              )}

              {selected.currentState !== 'ESCALATED' && selected.currentState !== 'CLOSED' && (
                <button
                  onClick={() => handleTransition('ESCALATED')}
                  className="flex-1 bg-rose-700 hover:bg-rose-600 text-white font-semibold text-xs py-2 rounded-lg transition-colors"
                >
                  Escalate to Risk Comm
                </button>
              )}

              {selected.currentState !== 'CLOSED' && (
                <button
                  onClick={() => handleTransition('CLOSED')}
                  className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs py-2 rounded-lg transition-colors"
                >
                  Close &amp; Regularize
                </button>
              )}
            </div>

            {successMsg && (
              <div className="text-xs text-emerald-300 font-mono bg-emerald-950/60 border border-emerald-700/80 p-2.5 rounded-lg mt-2">
                {successMsg}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
