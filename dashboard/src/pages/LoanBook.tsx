import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchLoans } from '../services/mainframeClient';
import type { LoanAccount } from '../types/mainframe';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

const LOAN_FIELDS: Array<{ label: string; key: keyof LoanAccount; note?: string }> = [
  { label: 'Loan ID',              key: 'loanId' },
  { label: 'Borrower ID',          key: 'borrowerId' },
  { label: 'App ID',               key: 'appId' },
  { label: 'Product Code',         key: 'prodCode' },
  { label: 'Sanction Amount (₹)',  key: 'sanctionAmt' },
  { label: 'Disbursed Amount (₹)', key: 'disbursedAmt' },
  { label: 'Outstanding Prin (₹)', key: 'outstandingPrin', note: 'Authoritative — COBOL' },
  { label: 'Overdue Principal (₹)',key: 'overduePrin' },
  { label: 'Overdue Interest (₹)', key: 'overdueInt' },
  { label: 'Penal Due (₹)',        key: 'penalDue' },
  { label: 'ROI (%)',              key: 'roi' },
  { label: 'Tenure (months)',      key: 'tenure' },
  { label: 'EMI Amount (₹)',       key: 'emiAmt', note: 'COBOL-calculated' },
  { label: 'EMI Day',              key: 'emiDay' },
  { label: 'Disbursement Date',    key: 'disbDate' },
  { label: 'First EMI Date',       key: 'firstEmiDate' },
  { label: 'Maturity Date',        key: 'maturityDate' },
  { label: 'Status',               key: 'status' },
  { label: 'Secured',              key: 'secured' },
  { label: 'Collateral Value (₹)', key: 'collateralVal' },
  { label: 'Last Paid Date',       key: 'lastPaidDate' },
  { label: 'Oldest Due Date',      key: 'oldestDueDate' },
  { label: 'DPD (days)',           key: 'dpd' },
  { label: 'Asset Class',          key: 'assetClass', note: 'DPDCLS (M4)' },
  { label: 'Class Date',           key: 'classDate' },
];

export function LoanBook() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLoanId, setSelectedLoanId] = useState<string>('LN00000001');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  const { data: allLoans = [], isLoading } = useQuery<LoanAccount[]>({
    queryKey: ['loans-all'],
    queryFn: () => fetchLoans(),
  });

  const filteredLoans = useMemo(() => {
    return allLoans.filter((l: any) =>
      l.loanId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.borrowerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.borrowerName && l.borrowerName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      l.prodCode.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allLoans, searchTerm]);

  const totalPages = Math.ceil(filteredLoans.length / pageSize) || 1;
  const paginatedLoans = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredLoans.slice(start, start + pageSize);
  }, [filteredLoans, currentPage]);

  const selectedLoan = useMemo(() => {
    return allLoans.find((l: any) => l.loanId === selectedLoanId) || allLoans[0];
  }, [allLoans, selectedLoanId]);

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Loan Portfolio Master</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">LOAN_ACCOUNT.txt</code> — 26-field Authoritative z/OS Master Record (LNJOIN/LNDISB M2)
          </p>
        </div>

        <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl font-mono text-sm">
          <div>Total Loans: <span className="text-white font-bold">{allLoans.length}</span></div>
          <span className="text-slate-700">|</span>
          <div>Total Disbursed: <span className="text-emerald-400 font-bold">₹35.84 Cr</span></div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <input
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Search by Loan ID, Borrower ID, or Enterprise Name..."
          className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm w-full md:w-96 focus:outline-none focus:border-cyan-500 font-mono"
        />
        <div className="text-xs text-slate-400">
          Showing {paginatedLoans.length} of {filteredLoans.length} matching loans
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Loan Table */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-mono text-left">
              <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
                <tr>
                  <th className="py-3 px-3">Loan ID</th>
                  <th className="py-3 px-3">Borrower / Enterprise</th>
                  <th className="py-3 px-3 text-right">Disbursed (₹)</th>
                  <th className="py-3 px-3 text-right">Outstanding (₹)</th>
                  <th className="py-3 px-3 text-center">DPD</th>
                  <th className="py-3 px-3 text-center">Class</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="text-center py-8 text-slate-400">Loading loan records...</td>
                  </tr>
                ) : paginatedLoans.map((l: any) => {
                  const isSelected = l.loanId === selectedLoanId;
                  return (
                    <tr
                      key={l.loanId}
                      onClick={() => setSelectedLoanId(l.loanId)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-950/60 border-l-4 border-l-cyan-400 text-white' : 'hover:bg-slate-800/60 text-slate-300'
                      }`}
                    >
                      <td className="py-3 px-3 font-bold text-cyan-300">{l.loanId}</td>
                      <td className="py-3 px-3">
                        <div className="font-sans text-xs text-slate-200 font-semibold truncate max-w-[180px]">
                          {l.borrowerName || l.borrowerId}
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono">{l.prodCode} · {l.tenure}M @ {l.roi}%</div>
                      </td>
                      <td className="py-3 px-3 text-right font-medium">{Number(l.disbursedAmt).toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3 text-right font-bold text-white">{Number(l.outstandingPrin).toLocaleString('en-IN')}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${l.dpd > 0 ? 'bg-amber-950 text-amber-300' : 'text-slate-400'}`}>
                          {l.dpd}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <StatusBadge status={l.assetClass} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="bg-slate-950 px-4 py-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div>Page {currentPage} of {totalPages}</div>
            <div className="flex gap-2">
              <button
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(p => p - 1)}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded text-white"
              >
                Previous
              </button>
              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
                className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 rounded text-white"
              >
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: 26-Field Inspection Card */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          {selectedLoan ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{selectedLoan.loanId}</h3>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{selectedLoan.borrowerId} · {selectedLoan.appId}</p>
                </div>
                <StatusBadge status={selectedLoan.assetClass} />
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs font-mono max-h-[500px] overflow-y-auto pr-2">
                {LOAN_FIELDS.map(f => (
                  <div key={f.key} className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80">
                    <div className="text-[11px] text-slate-400">{f.label}</div>
                    <div className="text-white font-bold mt-0.5 truncate">
                      {String((selectedLoan as any)[f.key] ?? '—')}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-slate-400 text-sm">Select a loan to view authoritative fields.</div>
          )}
        </div>
      </div>
    </div>
  );
}
