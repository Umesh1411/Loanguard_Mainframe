import { useState, useMemo } from 'react';
import { DemoDataBanner } from '../components/DemoDataBanner';

const SUPPLIERS = [
  { gstin: '27AABCS1429B1Z8', name: 'Precision Alloy Steels Ltd', city: 'Pune', tier: 'Tier-1 Prime', invoices: 84, volume: '48,500,000.00', circularScore: '0.01 (CLEAN)', itcMismatch: '0.4%', rating: 'AAA', status: 'PASS' },
  { gstin: '27BBKPT2291C1ZA', name: 'Maharashtra Wire Rods Pvt Ltd', city: 'Nashik', tier: 'Tier-1 Prime', invoices: 62, volume: '32,100,000.00', circularScore: '0.02 (CLEAN)', itcMismatch: '1.1%', rating: 'AA', status: 'PASS' },
  { gstin: '27CCXMA8812D1ZB', name: 'Deccan Forging & Castings', city: 'Kolhapur', tier: 'Tier-2 Verified', invoices: 45, volume: '21,400,000.00', circularScore: '0.03 (CLEAN)', itcMismatch: '1.4%', rating: 'A', status: 'PASS' },
  { gstin: '27DDYRT3344E1ZC', name: 'Sai Polymers & Chem Packaging', city: 'Aurangabad', tier: 'Tier-2 Verified', invoices: 38, volume: '16,800,000.00', circularScore: '0.02 (CLEAN)', itcMismatch: '0.8%', rating: 'AA', status: 'PASS' },
  { gstin: '27EEUOP5566F1ZD', name: 'Vidarbha Heavy Fasteners', city: 'Nagpur', tier: 'Tier-3 Watchlist', invoices: 19, volume: '8,200,000.00', circularScore: '0.08 (WATCH)', itcMismatch: '4.8%', rating: 'BBB', status: 'WATCHLIST' },
  { gstin: '27FFGHK7788G1ZE', name: 'Konkan Industrial Gaskets', city: 'Thane', tier: 'Tier-1 Prime', invoices: 52, volume: '26,700,000.00', circularScore: '0.01 (CLEAN)', itcMismatch: '0.5%', rating: 'AAA', status: 'PASS' },
  { gstin: '27GGTYU9900H1ZF', name: 'Solapur Textile Weaving Mills', city: 'Solapur', tier: 'Tier-3 Watchlist', invoices: 22, volume: '9,400,000.00', circularScore: '0.07 (WATCH)', itcMismatch: '3.9%', rating: 'BBB', status: 'WATCHLIST' },
];

export function SupplierRisk() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRating, setFilterRating] = useState('ALL');

  const filtered = useMemo(() => {
    return SUPPLIERS.filter(s => {
      const matchSearch = s.gstin.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          s.city.toLowerCase().includes(searchTerm.toLowerCase());
      const matchFilter = filterRating === 'ALL' || s.status === filterRating;
      return matchSearch && matchFilter;
    });
  }, [searchTerm, filterRating]);

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Supplier Risk & Circular Trading Audit</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">ITCRISK / CIRCCHK (M3)</code> — Multi-Tier Supplier Network Integrity & ITC Risk Analysis
          </p>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-700/80 px-4 py-2 rounded-xl text-xs font-mono text-emerald-300 font-bold">
          ✓ CIRCULAR TRADE AUDIT: CLEAN (10% THRESHOLD TOLERANCE)
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Evaluated Suppliers</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">128</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">In purchase register graph</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Clean Compliance</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">123</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">96.1% AAA / AA rated</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Watchlist Suppliers</div>
          <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">5</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Mismatch &gt; 3.0% threshold</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total ITC at Risk</div>
          <div className="text-3xl font-extrabold font-mono text-rose-400 mt-1">₹5.30 L</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Capped &amp; quarantined in ITCRISK</div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search by Supplier GSTIN, Name, or City..."
          className="bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm w-full md:w-96 focus:outline-none focus:border-cyan-500 font-mono"
        />

        <div className="flex gap-2">
          {['ALL', 'PASS', 'WATCHLIST'].map(status => (
            <button
              key={status}
              onClick={() => setFilterRating(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                filterRating === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Supplier Register Table */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            MSME Supplier Integrity & Circular Trade Register (CIRCCHK / ITCRISK)
          </div>
          <span className="text-xs text-slate-400 font-mono">10% Bilateral Tolerance Rule</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">Supplier GSTIN</th>
                <th className="py-3 px-3">Supplier Name / City</th>
                <th className="py-3 px-3">Tier</th>
                <th className="py-3 px-3 text-center">Invoices</th>
                <th className="py-3 px-3 text-right">Taxable Volume (₹)</th>
                <th className="py-3 px-3 text-center">Circular Score</th>
                <th className="py-3 px-3 text-center">ITC Mismatch</th>
                <th className="py-3 px-3 text-center">Rating</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.map(s => (
                <tr key={s.gstin} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-300">{s.gstin}</td>
                  <td className="py-3 px-3">
                    <div className="font-sans font-semibold text-white">{s.name}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{s.city}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{s.tier}</td>
                  <td className="py-3 px-3 text-center text-white font-bold">{s.invoices}</td>
                  <td className="py-3 px-3 text-right font-medium text-white">{Number(s.volume).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-center text-slate-300">{s.circularScore}</td>
                  <td className="py-3 px-3 text-center text-slate-300">{s.itcMismatch}</td>
                  <td className="py-3 px-3 text-center">
                    <span className="bg-slate-800 px-2 py-0.5 rounded text-xs font-bold text-cyan-300">{s.rating}</span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      s.status === 'PASS'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : 'bg-amber-950 text-amber-300 border border-amber-700'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Circular Trading Algorithm Explanation */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-2 text-xs font-mono text-slate-300">
        <div className="text-sm font-bold text-white font-sans">
          ⚙️ CIRCCHK.cbl Circular Trading Heuristic
        </div>
        <p className="text-slate-400 font-sans leading-relaxed">
          The mainframe batch program <code className="text-cyan-300">CIRCCHK.cbl</code> evaluates reciprocal buy-sell volumes between MSME borrower GSTINs and counterparty suppliers. If bilateral invoice flows mirror each other within a 10% volume symmetry threshold without physical movement of goods, the relation is flagged for circular trading scrutiny.
        </p>
      </div>
    </div>
  );
}
