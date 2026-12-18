import { useQuery } from '@tanstack/react-query';
import { fetchGSTRecon } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';

export function GSTReconciliation() {
  const { data: gst, isLoading } = useQuery({
    queryKey: ['gst-recon-data'],
    queryFn: () => fetchGSTRecon(),
  });

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">GST & Invoice Reconciliation</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">GSTRECON / INVNORM (M3)</code> — Purchase Register vs GSTR-2B Batch Audit
          </p>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-700/80 px-4 py-2 rounded-xl text-xs font-mono text-emerald-300 font-bold">
          ✓ M3 RECONCILIATION: BALANCED (PASS)
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Verified Invoices</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">
            {gst?.totalInvoices ? gst.totalInvoices.toLocaleString() : '6,000'}
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">From Member 1 & 3 GSTIN streams</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Matched Invoices</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">
            {gst?.matchedCount ? gst.matchedCount.toLocaleString() : '5,840'}
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">97.33% GSTR-2B compliance</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Verified Turnover</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-300 mt-1">
            ₹35.84 Cr
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Reconciled against Loan Master</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">ITC at Risk</div>
          <div className="text-3xl font-extrabold font-mono text-amber-400 mt-1">
            ₹5.30 L
          </div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Variance held under ITCRISK</div>
        </div>
      </div>

      {/* Invoice Reconciliation Register */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            Authoritative Sample Invoice Audit Register (GSTR-2B vs PR)
          </div>
          <span className="text-xs text-slate-400 font-mono">Batch Output: M3SUM / M3EXCP</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-3">Supplier GSTIN</th>
                <th className="py-3 px-3">Invoice No</th>
                <th className="py-3 px-3">Invoice Date</th>
                <th className="py-3 px-3 text-right">Taxable Value (₹)</th>
                <th className="py-3 px-3 text-right">CGST (₹)</th>
                <th className="py-3 px-3 text-right">SGST (₹)</th>
                <th className="py-3 px-3 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">Loading GST reconciliation audit...</td>
                </tr>
              ) : gst?.sampleInvoices?.map((inv: any) => (
                <tr key={inv.invNo} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3 px-3 font-bold text-cyan-300">{inv.gstin}</td>
                  <td className="py-3 px-3 text-white font-semibold">{inv.invNo}</td>
                  <td className="py-3 px-3 text-slate-300">{inv.invDate}</td>
                  <td className="py-3 px-3 text-right font-medium">{Number(inv.taxable).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{Number(inv.cgst).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{Number(inv.sgst).toLocaleString('en-IN')}</td>
                  <td className="py-3 px-3 text-center">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                      inv.status.includes('MATCHED')
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                        : 'bg-amber-950 text-amber-300 border border-amber-700'
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Member 3 Ledger Control Verification */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-white tracking-wide">
          Member 3 Accounting Equation & Ledger Controls (M3-LEDGER-CONTROL.csv)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2">DISBURSEMENT LEDGER (POSTED)</div>
            <div className="space-y-1 text-slate-300">
              <div>Accounts Reconciled: <span className="text-white font-bold">169</span></div>
              <div>Total Disbursed Volume: <span className="text-emerald-400 font-bold">₹35,83,90,000.00</span></div>
              <div>Reconciliation Difference: <span className="text-emerald-400 font-bold">₹0.00 (Balanced)</span></div>
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2">REPAYMENT LEDGER (POSTED)</div>
            <div className="space-y-1 text-slate-300">
              <div>Transactions Reconciled: <span className="text-white font-bold">172</span></div>
              <div>Principal Posted: <span className="text-cyan-300 font-bold">₹1,91,580.00</span></div>
              <div>Interest Posted: <span className="text-cyan-300 font-bold">₹72,754.07</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
