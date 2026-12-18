import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAuditTrail } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';

export function AuditTrail() {
  const [loanSearch, setLoanSearch] = useState('');
  const [userSearch, setUserSearch] = useState('');

  const { data: events = [], isLoading } = useQuery({
    queryKey: ['audit-all'],
    queryFn: () => fetchAuditTrail({}),
  });

  const filteredEvents = useMemo(() => {
    return events.filter(e => {
      const matchLoan = !loanSearch || e.loanId.toLowerCase().includes(loanSearch.toLowerCase());
      const matchUser = !userSearch || e.userId.toLowerCase().includes(userSearch.toLowerCase());
      return matchLoan && matchUser;
    });
  }, [events, loanSearch, userSearch]);

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Mainframe Consolidated Audit Trail</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">AUDITGEN (M5) + RACFCHK</code> — Immutable z/OS System Execution &amp; Access Log
          </p>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-700/80 px-4 py-2 rounded-xl text-xs font-mono text-emerald-300 font-bold">
          ✓ AUDIT REGISTER: C10 PASS (100% BALANCED)
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center gap-4">
        <input
          value={loanSearch}
          onChange={e => setLoanSearch(e.target.value.toUpperCase())}
          placeholder="Filter by Loan ID (e.g. LN00000001)..."
          className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm w-56 font-mono focus:outline-none focus:border-cyan-500"
        />
        <input
          value={userSearch}
          onChange={e => setUserSearch(e.target.value.toUpperCase())}
          placeholder="Filter by User ID (e.g. Z72792, HACKER01)..."
          className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm w-56 font-mono focus:outline-none focus:border-cyan-500"
        />
        {(loanSearch || userSearch) && (
          <button
            onClick={() => { setLoanSearch(''); setUserSearch(''); }}
            className="text-xs text-slate-400 hover:text-white underline font-mono"
          >
            Clear Filters
          </button>
        )}
        <div className="ml-auto text-xs text-slate-400 font-mono">
          Showing {filteredEvents.length} of {events.length} audit events
        </div>
      </div>

      {/* Audit Events Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            Authoritative Event Log (Spool &amp; Security Captures)
          </div>
          <span className="text-xs text-slate-400 font-mono">Dataset: Z72792.LNGUARD.M3M4.TEST.T261116G.AUDITLOG</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">Event ID</th>
                <th className="py-3 px-3">Loan ID</th>
                <th className="py-3 px-3">User ID</th>
                <th className="py-3 px-3">Event Type</th>
                <th className="py-3 px-3">Timestamp</th>
                <th className="py-3 px-3">System</th>
                <th className="py-3 px-3">Audit Log Detail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr><td colSpan={7} className="text-center py-8 text-slate-400">Loading audit records...</td></tr>
              ) : filteredEvents.map(e => {
                const isSecurityAlert = e.eventType === 'SECURITY_ALERT';
                return (
                  <tr key={e.eventId} className={`hover:bg-slate-800/50 transition-colors ${isSecurityAlert ? 'bg-rose-950/20' : ''}`}>
                    <td className="py-3 px-3 font-bold text-cyan-300">{e.eventId}</td>
                    <td className="py-3 px-3 text-slate-300">{e.loanId}</td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded font-bold text-xs ${
                        e.userId === 'HACKER01'
                          ? 'bg-rose-950 text-rose-300 border border-rose-800'
                          : e.userId === 'Z72792'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-slate-800 text-slate-200'
                      }`}>
                        {e.userId}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs font-semibold ${isSecurityAlert ? 'text-rose-400' : 'text-blue-300'}`}>
                        {e.eventType}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-400">{e.eventDate} {e.eventTime}</td>
                    <td className="py-3 px-3 text-slate-300 font-bold">{e.sourceSystem}</td>
                    <td className="py-3 px-3 text-slate-200 max-w-md font-sans text-xs">{e.description}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
