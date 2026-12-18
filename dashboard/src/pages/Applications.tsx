import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchApplications } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function Applications() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDecision, setFilterDecision] = useState<'ALL' | 'APPROVED' | 'CONDITIONAL' | 'REFERRED'>('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data: applications = [], isLoading } = useQuery({
    queryKey: ['applications-data'],
    queryFn: () => fetchApplications(),
  });

  const filtered = useMemo(() => {
    return applications.filter((app: any) => {
      const matchSearch =
        app.appId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.borrowerId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (app.gstin && app.gstin.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchFilter = filterDecision === 'ALL' || app.recommendation === filterDecision;
      return matchSearch && matchFilter;
    });
  }, [applications, searchTerm, filterDecision]);

  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const paginated = useMemo(() => {
    const s = (page - 1) * pageSize;
    return filtered.slice(s, s + pageSize);
  }, [filtered, page]);

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">MSME Application Pipeline</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">LNAPPVAL / UWSCORE (M1)</code> — Automated Credit Intake & Underwriting Scoring
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-mono">
          Intake Baseline: <span className="text-emerald-400 font-bold">500 APPLICATIONS PROCESSED</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div
          onClick={() => { setFilterDecision('ALL'); setPage(1); }}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterDecision === 'ALL' ? 'bg-slate-800 border-cyan-400 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Applications</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">500</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">100% Processed by UWSCORE</div>
        </div>

        <div
          onClick={() => { setFilterDecision('APPROVED'); setPage(1); }}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterDecision === 'APPROVED' ? 'bg-emerald-950/80 border-emerald-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-emerald-400 uppercase tracking-wider font-semibold">Approved (Sanctioned)</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">463</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Score ≥ 700 (Direct Sanction)</div>
        </div>

        <div
          onClick={() => { setFilterDecision('CONDITIONAL'); setPage(1); }}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterDecision === 'CONDITIONAL' ? 'bg-cyan-950/80 border-cyan-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-cyan-400 uppercase tracking-wider font-semibold">Conditional Sanction</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-400 mt-1">294</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Score 600–699 (Enhanced Covenants)</div>
        </div>

        <div
          onClick={() => { setFilterDecision('REFERRED'); setPage(1); }}
          className={`cursor-pointer rounded-2xl p-5 border transition-all ${
            filterDecision === 'REFERRED' ? 'bg-purple-950/80 border-purple-500 shadow-md' : 'bg-slate-900 border-slate-800 hover:bg-slate-850'
          }`}
        >
          <div className="text-xs text-purple-400 uppercase tracking-wider font-semibold">Referred for Review</div>
          <div className="text-3xl font-extrabold font-mono text-purple-400 mt-1">37</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Manual Committee Review</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <input
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
          placeholder="Search by Application ID, Borrower ID, or GSTIN..."
          className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white text-sm w-full md:w-96 focus:outline-none focus:border-cyan-500 font-mono"
        />
        <div className="text-xs text-slate-400 font-mono">
          Showing {paginated.length} of {filtered.length} applications
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm flex flex-col justify-between">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">Application ID</th>
                <th className="py-3 px-3">Borrower ID</th>
                <th className="py-3 px-3">Applicant GSTIN</th>
                <th className="py-3 px-3 text-right">Requested Amount (₹)</th>
                <th className="py-3 px-3 text-center">UWSCORE</th>
                <th className="py-3 px-3 text-center">Underwriter Decision</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr><td colSpan={7} className="text-center py-8 text-slate-400">Loading applications...</td></tr>
              ) : paginated.map((a: any) => (
                <tr key={a.appId} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-300">{a.appId}</td>
                  <td className="py-3 px-3 text-white font-semibold">{a.borrowerId}</td>
                  <td className="py-3 px-3 text-slate-400">{a.gstin}</td>
                  <td className="py-3 px-3 text-right font-medium text-white">{Number(a.requestedAmt).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-center font-bold text-cyan-400">{a.uwScore}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      a.recommendation === 'APPROVED'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : a.recommendation === 'CONDITIONAL'
                        ? 'bg-blue-950 text-blue-300 border border-blue-700'
                        : 'bg-purple-950 text-purple-300 border border-purple-700'
                    }`}>
                      {a.recommendation}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center"><StatusBadge status={a.status} /></td>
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
  );
}
