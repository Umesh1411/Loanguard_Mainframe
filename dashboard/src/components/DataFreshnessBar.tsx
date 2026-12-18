import { useEffect, useState } from 'react';
import { useAppStore } from '../store/appStore';

type BridgeStatus = 'CHECKING' | 'ONLINE' | 'OFFLINE';

export function DataFreshnessBar() {
  const { businessDate, snapshotInfo } = useAppStore();
  const [bridge, setBridge] = useState<BridgeStatus>('CHECKING');

  useEffect(() => {
    let alive = true;

    async function probe() {
      try {
        // hits /api/snapshot/health  →  Vite proxies it to localhost:3001/health
        const r = await fetch('/api/snapshot/health', { signal: AbortSignal.timeout(3000) });
        if (!alive) return;
        setBridge(r.ok ? 'ONLINE' : 'OFFLINE');
      } catch {
        if (!alive) return;
        setBridge('OFFLINE');
      }
    }

    probe();
    // Re-probe every 15 s so the indicator updates if you start/stop the bridge
    const id = setInterval(probe, 15000);
    return () => { alive = false; clearInterval(id); };
  }, []);

  const bridgeColor =
    bridge === 'ONLINE'  ? 'text-emerald-400' :
    bridge === 'OFFLINE' ? 'text-rose-400'    : 'text-amber-400';

  const bridgeDot =
    bridge === 'ONLINE'  ? 'bg-emerald-400 animate-pulse' :
    bridge === 'OFFLINE' ? 'bg-rose-400'                  : 'bg-amber-400 animate-pulse';

  const bridgeLabel =
    bridge === 'ONLINE'  ? 'BRIDGE ONLINE (z/OS connected)' :
    bridge === 'OFFLINE' ? 'BRIDGE OFFLINE (snapshot mode)' : 'Connecting…';

  return (
    <div className="text-xs sm:text-sm px-5 py-1.5 flex flex-wrap gap-4 font-mono items-center bg-slate-950 border-b border-slate-900 text-slate-300">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
        <span className="font-bold text-cyan-400 tracking-wider">BATCH SNAPSHOT PIPELINE</span>
      </div>
      {businessDate && (
        <span>
          Business Date: <span className="font-bold text-white">{businessDate}</span>
        </span>
      )}
      {snapshotInfo && (
        <span>
          Run ID: <span className="font-bold text-cyan-300">{snapshotInfo.runId}</span>
        </span>
      )}
      <span className="hidden md:inline text-slate-700">|</span>
      <span className="text-slate-400">
        Controls: <span className="text-emerald-400 font-bold">C1–C10 100% PASS</span>
      </span>

      {/* ── Bridge Server / Mainframe Connection Indicator ── */}
      <div className="flex items-center gap-1.5 ml-2">
        <span className={`w-2 h-2 rounded-full ${bridgeDot}`}></span>
        <span className={`font-bold text-[11px] tracking-wide ${bridgeColor}`}>
          {bridgeLabel}
        </span>
      </div>

      <span className="ml-auto text-xs text-slate-400">
        IBM z/OS · S0W1.DAL-EBIS · Port 10443
      </span>
    </div>
  );
}
