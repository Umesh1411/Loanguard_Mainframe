import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchDisbursementData } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function Disbursement() {
  const [activeTab, setActiveTab] = useState<'DISBURSED' | 'EXCEPTIONS'>('DISBURSED');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading } = useQuery({
    queryKey: ['disbursements-data'],
    queryFn: () => fetchDisbursementData(),
  });

  const loans = data?.disbursedLoans || [];
  const exceptions = data?.exceptions || [];

  const paginatedLoans = useMemo(() => {
    const s = (page - 1) * pageSize;
    return loans.slice(s, s + pageSize);
  }, [loans, page]);

  const paginatedExceptions = useMemo(() => {
    const s = (page - 1) * pageSize;
    return exceptions.slice(s, s + pageSize);
  }, [exceptions, page]);

  const currentList = activeTab === 'DISBURSED' ? loans : exceptions;
  const totalPages = Math.ceil(currentList.length / pageSize) || 1;

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Disbursement Management</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">LNDISB (M2)</code> — Disbursed Loan Accounts & Held Policy Exceptions
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          Batch Maker-Checker Status: <span className="text-emerald-400 font-bold">RECONCILED IN PROD</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Disbursed Loans</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">{loans.length}</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">From LNDISB (M2) Master Output</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Disbursed Volume</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-300 mt-1">₹35.84 Cr</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Total Principal Disbursed (358,390,000.00)</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Disbursement Exceptions</div>
          <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">{exceptions.length}</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">From DISB_EXCEPTIONS.txt (Held for Review)</div>
        </div>
      </div>

      {/* Tab Controls */}
      <div className="flex border-b border-slate-800 gap-4">
        <button
          onClick={() => { setActiveTab('DISBURSED'); setPage(1); }}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'DISBURSED' ? 'border-cyan-400 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>Disbursed Accounts Ledger</span>
          <span className="bg-slate-800 px-2 py-0.5 rounded-full text-xs">{loans.length}</span>
        </button>

        <button
          onClick={() => { setActiveTab('EXCEPTIONS'); setPage(1); }}
          className={`pb-3 text-sm font-semibold transition-colors border-b-2 flex items-center gap-2 ${
            activeTab === 'EXCEPTIONS' ? 'border-amber-400 text-white' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <span>Policy Exceptions Workbench</span>
          <span className="bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-full text-xs font-mono">{exceptions.length}</span>
        </button>
      </div>

      {/* Table Content */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between">
        <div className="overflow-x-auto">
          {activeTab === 'DISBURSED' ? (
            <table className="w-full text-xs sm:text-sm font-mono text-left">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
                <tr>
                  <th className="py-3 px-3">Loan ID</th>
                  <th className="py-3 px-3">Borrower / Enterprise</th>
                  <th className="py-3 px-3">Disb Date</th>
                  <th className="py-3 px-3 text-right">Sanction Amount (₹)</th>
                  <th className="py-3 px-3 text-right">Disbursed Amount (₹)</th>
                  <th className="py-3 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {isLoading ? (
                  <tr><td colSpan={6} className="text-center py-8 text-slate-400">Loading disbursed accounts...</td></tr>
                ) : paginatedLoans.map((l: any) => (
                  <tr key={l.loanId} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-3 font-bold text-cyan-300">{l.loanId}</td>
                    <td className="py-3 px-3 text-white font-semibold font-sans">{l.borrowerName || l.borrowerId}</td>
                    <td className="py-3 px-3 text-slate-300">{l.disbDate}</td>
                    <td className="py-3 px-3 text-right">{Number(l.sanctionAmt).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-right font-bold text-emerald-400">{Number(l.disbursedAmt).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-center"><StatusBadge status={l.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-xs sm:text-sm font-mono text-left">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
                <tr>
                  <th className="py-3 px-3">Exception ID</th>
                  <th className="py-3 px-3">Application ID</th>
                  <th className="py-3 px-3">Exception Reason</th>
                  <th className="py-3 px-3 text-right">Requested Amount (₹)</th>
                  <th className="py-3 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {paginatedExceptions.map((ex: any) => (
                  <tr key={ex.id} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-3 font-bold text-amber-400">{ex.id}</td>
                    <td className="py-3 px-3 text-white font-semibold">{ex.appId}</td>
                    <td className="py-3 px-3 text-slate-300 font-sans text-xs">{ex.reason}</td>
                    <td className="py-3 px-3 text-right text-slate-300">{Number(ex.amount).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-center">
                      <span className="bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded text-xs">
                        {ex.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination */}
        <div className="bg-slate-950 px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
          <div>Page {page} of {totalPages}</div>
          <div className="flex gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded text-white"
            >
              Previous
            </button>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded text-white"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
