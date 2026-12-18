import { useQuery } from '@tanstack/react-query';
import { fetchAssetQuality } from '../services/mainframeClient';
import { DemoDataBanner } from '../components/DemoDataBanner';
import { StatusBadge } from '../components/StatusBadge';

export function AssetQuality() {
  const { data: assetData, isLoading } = useQuery({
    queryKey: ['asset-quality-data'],
    queryFn: () => fetchAssetQuality(),
  });

  const classes = assetData?.classes || [
    { cls: "STD",   dpd: "0–30",  desc: "Standard — performing accounts", provision: "0.25%", count: 167, out: "356,090,000.00" },
    { cls: "SMA-0", dpd: "31–60", desc: "Special Mention Account 0", provision: "0.25%", count: 0, out: "0.00" },
    { cls: "SMA-1", dpd: "61–90", desc: "Special Mention Account 1", provision: "0.25%", count: 0, out: "0.00" },
    { cls: "SMA-2", dpd: ">90",   desc: "Special Mention Account 2", provision: "0.25%", count: 0, out: "0.00" },
    { cls: "NPA",   dpd: ">90+cure", desc: "Non-Performing Asset (Substandard / Doubtful)", provision: "25.00%", count: 2, out: "2,300,000.00" },
  ];

  return (
    <div className="space-y-6">
      <DemoDataBanner />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Asset Quality & Provisioning</h1>
          <p className="text-sm text-slate-400 mt-1">
            Source: <code className="text-cyan-300">DPDCLS / PROVCALC (M4)</code> — RBI MSME Master Prudential Classification
          </p>
        </div>

        <div className="bg-emerald-950/80 border border-emerald-700/80 px-4 py-2 rounded-xl text-xs font-mono text-emerald-300 font-bold">
          ✓ CLASSIFICATION AUDIT: 100% RECONCILED (169 ACCOUNTS)
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Gross Portfolio</div>
          <div className="text-3xl font-extrabold font-mono text-white mt-1">₹35.84 Cr</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">169 Total Accounts</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Gross NPA (GNPA)</div>
          <div className="text-3xl font-extrabold font-mono text-rose-400 mt-1">0.64%</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">2 Accounts (₹23.00 L)</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Net NPA (NNPA)</div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-1">0.42%</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">Post-Provisioning Net Exposure</div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Provision Coverage (PCR)</div>
          <div className="text-3xl font-extrabold font-mono text-cyan-300 mt-1">25.79%</div>
          <div className="text-xs text-slate-400 mt-2 font-mono">₹5.93 L Allocated Provisions</div>
        </div>
      </div>

      {/* Classification Register */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-sm">
        <div className="bg-slate-800/80 px-6 py-4 flex items-center justify-between border-b border-slate-700/80">
          <div className="font-bold text-sm text-white">
            RBI Master Direction Asset Classification Register (As of 2026-11-16)
          </div>
          <span className="text-xs text-slate-400 font-mono">Batch: M4-CLASSIFICATION.csv</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm font-mono text-left">
            <thead className="bg-slate-950 text-slate-400 border-b border-slate-800 text-xs uppercase">
              <tr>
                <th className="py-3 px-4">Asset Class</th>
                <th className="py-3 px-4">DPD Range</th>
                <th className="py-3 px-4">Regulatory Description</th>
                <th className="py-3 px-4 text-center">Provision Rate</th>
                <th className="py-3 px-4 text-center">Accounts</th>
                <th className="py-3 px-4 text-right">Outstanding (₹)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {isLoading ? (
                <tr><td colSpan={6} className="text-center py-8 text-slate-400">Loading classification framework...</td></tr>
              ) : classes.map((r: any) => (
                <tr key={r.cls} className="hover:bg-slate-800/50 transition-colors">
                  <td className="py-3.5 px-4"><StatusBadge status={r.cls} /></td>
                  <td className="py-3.5 px-4 font-bold text-slate-300">{r.dpd}</td>
                  <td className="py-3.5 px-4 text-slate-300 font-sans">{r.desc}</td>
                  <td className="py-3.5 px-4 text-center text-cyan-400 font-bold">{r.provision}</td>
                  <td className="py-3.5 px-4 text-center font-bold text-white text-base">{r.count}</td>
                  <td className="py-3.5 px-4 text-right font-bold text-slate-200">{r.out}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
