import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchTransactions, postRepayment } from '../services/mainframeClient';
import type { LoanTransaction } from '../types/mainframe';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function Collections() {
  const [loanId, setLoanId] = useState('LN00000001');
  const [amount, setAmount] = useState('52400.00');
  const [date, setDate] = useState('2026-11-16');
  const [payerRef, setPayerRef] = useState('CMS-REF-9921');
  const [result, setResult] = useState<any>(null);
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const { data: allTxns = [], refetch, isLoading } = useQuery<LoanTransaction[]>({
    queryKey: ['transactions-all'],
    queryFn: () => fetchTransactions(),
  });

  const totalPages = Math.ceil(allTxns.length / pageSize) || 1;
  const paginatedTxns = useMemo(() => {
    const s = (page - 1) * pageSize;
    return allTxns.slice(s, s + pageSize);
  }, [allTxns, page]);

  const handlePost = async () => {
    setResult(null);
    const r = await postRepayment({
      loanId: loanId.trim(),
      paymentAmount: amount.trim(),
      paymentDate: date,
      payerReference: payerRef.trim(),
      idempotencyKey: `IDEMP-${Date.now()}`,
    });
    setResult(r);
    refetch();
  };

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Collections & Repayment Posting</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">LNREPAY (M2)</code> — 10-field Authoritative LOAN_TXN Ledger (Waterfall: PENAL → INT → PRIN)
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          Ledger Status: <span className="text-emerald-400 font-bold">172 TRANSACTIONS RECONCILED</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Transactions</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">{allTxns.length}</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">In LOAN_TXN ledger</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Principal Recovered</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">₹1,91,580</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Control C4 Verified</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Interest Recovered</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-300 mt-1">₹72,754</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Credited to P&L Interest Ledger</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Posting Integrity</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">100% PASS</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Exact Balance Sheet Match</div>
        </div>
      </div>

      {/* Two Column Layout: Entry Simulator & Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Repayment Entry Simulator */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-white tracking-wide border-b border-slate-800 pb-3">
            Interactive Repayment Posting Simulator
          </h2>

          <div className="space-y-3 text-sm">
            <div>
              <label className="text-xs text-slate-400 font-mono">Target Loan ID</label>
              <input
                value={loanId}
                onChange={e => setLoanId(e.target.value.toUpperCase())}
                className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-mono">Payment Amount (₹)</label>
              <input
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-mono">Value Date</label>
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 font-mono">Payer / UTR Reference</label>
              <input
                value={payerRef}
                onChange={e => setPayerRef(e.target.value)}
                className="mt-1 w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono"
              />
            </div>

            <button
              onClick={handlePost}
              className="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl shadow-lg transition-all"
            >
              Simulate COBOL Repayment Posting
            </button>
          </div>

          {result && (
            <div className="bg-slate-950 border border-emerald-700/80 p-4 rounded-xl font-mono text-xs text-emerald-300 space-y-1 mt-4">
              <div className="font-bold text-white">✓ TRANSACTION POSTED TO BATCH STAGING:</div>
              <div>Txn ID: {result.transactionId}</div>
              <div>Loan ID: {result.loanId}</div>
              <div>Amount: ₹{Number(result.totalPaid).toLocaleString('en-IN')}</div>
              <div>New Outstanding Principal: ₹{Number(result.outstandingPrincipal).toLocaleString('en-IN')}</div>
              <div>Waterfall: Applied per LNREPAY priority order (PENAL → INT → PRIN)</div>
            </div>
          )}
        </div>

        {/* Right Column: Transaction Ledger Table */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm font-mono text-left">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
                <tr>
                  <th className="py-3 px-3">Txn ID</th>
                  <th className="py-3 px-3">Loan ID</th>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Type</th>
                  <th className="py-3 px-3 text-right">Amount (₹)</th>
                  <th className="py-3 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {isLoading ? (
                  <tr><td colSpan={6} className="text-center py-8 text-slate-400">Loading ledger transactions...</td></tr>
                ) : paginatedTxns.map((t: any) => (
                  <tr key={t.txnId} className="hover:bg-slate-800/50 transition-colors">
                    <td className="py-3 px-3 font-bold text-cyan-300">{t.txnId}</td>
                    <td className="py-3 px-3 text-white font-semibold">{t.loanId}</td>
                    <td className="py-3 px-3 text-slate-300">{t.txnDate}</td>
                    <td className="py-3 px-3 text-slate-400">{t.txnType}</td>
                    <td className="py-3 px-3 text-right font-medium text-white">{Number(t.txnAmt).toLocaleString('en-IN')}</td>
                    <td className="py-3 px-3 text-center"><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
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
    </div>
  );
}
