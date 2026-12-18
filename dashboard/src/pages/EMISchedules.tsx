import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchLoans, fetchSchedule } from '../services/mainframeClient';
import type { RepaySchedule, LoanAccount } from '../types/mainframe';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function EMISchedules() {
  const [selectedLoanId, setSelectedLoanId] = useState<string>('LN00000001');

  const { data: loans = [] } = useQuery<LoanAccount[]>({
    queryKey: ['loans-all'],
    queryFn: () => fetchLoans(),
  });

  const { data: schedule = [], isLoading } = useQuery<RepaySchedule[]>({
    queryKey: ['schedule', selectedLoanId],
    queryFn: () => fetchSchedule(selectedLoanId),
    enabled: selectedLoanId.length > 0,
  });

  const activeLoan = useMemo(() => {
    return loans.find((l: any) => l.loanId === selectedLoanId) || loans[0];
  }, [loans, selectedLoanId]);

  const paidCount = schedule.filter(r => r.status === 'PAID').length;
  const openCount = schedule.filter(r => r.status === 'OPEN').length;

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">EMI Repayment Schedules</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">REPAY_SCHEDULE.txt</code> — 11-field Authoritative LNSCHED (M2) Schedule Table
          </p>
        </div>

        {/* Loan Selector Dropdown */}
        <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-2 rounded-xl">
          <label className="text-xs font-semibold text-slate-400 pl-2">Select Loan:</label>
          <select
            value={selectedLoanId}
            onChange={(e) => setSelectedLoanId(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-cyan-300 font-mono text-sm px-3 py-1.5 rounded-lg focus:outline-none focus:border-cyan-500 font-bold"
          >
            {loans.map((l: any) => (
              <option key={l.loanId} value={l.loanId}>
                {l.loanId} — {l.borrowerName || l.borrowerId} (₹{Number(l.sanctionAmt).toLocaleString('en-IN')})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Loan Overview Banner */}
      {activeLoan && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 text-xs font-mono">
          <div>
            <div className="text-slate-400">Loan ID</div>
            <div className="text-base font-bold text-cyan-300 mt-0.5">{activeLoan.loanId}</div>
          </div>
          <div>
            <div className="text-slate-400">Sanction Amount</div>
            <div className="text-base font-bold text-white mt-0.5">₹{Number(activeLoan.sanctionAmt).toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div className="text-slate-400">Monthly EMI</div>
            <div className="text-base font-bold text-emerald-400 mt-0.5">₹{Number(activeLoan.emiAmt).toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div className="text-slate-400">Tenure / ROI</div>
            <div className="text-base font-bold text-white mt-0.5">{activeLoan.tenure} Months @ {activeLoan.roi}%</div>
          </div>
          <div>
            <div className="text-slate-400">Installments Paid</div>
            <div className="text-base font-bold text-cyan-400 mt-0.5">{paidCount} / {schedule.length}</div>
          </div>
          <div>
            <div className="text-slate-400">Asset Class</div>
            <div className="mt-0.5"><StatusBadge status={activeLoan.assetClass} /></div>
          </div>
        </div>
      )}

      {/* Schedule Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            Amortization & Repayment Ledger ({schedule.length} Total Installments)
          </div>
          <div className="flex gap-3 text-xs font-mono">
            <span className="bg-emerald-950 text-emerald-300 border border-emerald-700 px-2.5 py-1 rounded">Paid: {paidCount}</span>
            <span className="bg-blue-950 text-blue-300 border border-blue-700 px-2.5 py-1 rounded">Open: {openCount}</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">#</th>
                <th className="py-3 px-3">Due Date</th>
                <th className="py-3 px-3 text-right">Opening Prin (₹)</th>
                <th className="py-3 px-3 text-right font-bold">EMI (₹)</th>
                <th className="py-3 px-3 text-right">Principal (₹)</th>
                <th className="py-3 px-3 text-right">Interest (₹)</th>
                <th className="py-3 px-3 text-right">Paid (₹)</th>
                <th className="py-3 px-3">Paid Date</th>
                <th className="py-3 px-3 text-right">Closing Prin (₹)</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr>
                  <td colSpan={10} className="text-center py-8 text-slate-400">Loading schedule records...</td>
                </tr>
              ) : schedule.map((r) => (
                <tr key={r.instalNo} className={`hover:bg-slate-800/50 transition-colors ${r.status === 'PAID' ? 'bg-slate-950/40 text-slate-400' : 'text-slate-200'}`}>
                  <td className="py-3 px-3 font-bold text-slate-400">{r.instalNo}</td>
                  <td className="py-3 px-3 font-semibold text-white">{r.dueDate}</td>
                  <td className="py-3 px-3 text-right">{Number(r.openPrin).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right font-bold text-cyan-300">{Number(r.emiAmt).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right">{Number(r.prinComp).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{Number(r.intComp).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right font-bold text-emerald-400">
                    {Number(r.paidAmt) > 0 ? Number(r.paidAmt).toLocaleString('en-IN') : '0.00'}
                  </td>
                  <td className="py-3 px-3 text-slate-400">{r.paidDate || '—'}</td>
                  <td className="py-3 px-3 text-right">{Number(r.closePrin).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-center">
                    <StatusBadge status={r.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
