import { NavLink } from 'react-router-dom';
import { useAppStore } from '../store/appStore';

const NAV = [
  { to: '/',               label: 'Overview',      icon: '📊' },
  { to: '/applications',   label: 'Applications',  icon: '📋' },
  { to: '/underwriting',   label: 'Underwriting',  icon: '🔍' },
  { to: '/loan-book',      label: 'Loan Book',     icon: '📖' },
  { to: '/emi-schedules',  label: 'EMI Schedules', icon: '📅' },
  { to: '/collections',    label: 'Collections',   icon: '💰' },
  { to: '/disbursement',   label: 'Disbursement',  icon: '🏦' },
  { to: '/gst-recon',      label: 'GST Recon',     icon: '🧾' },
  { to: '/supplier-risk',  label: 'Supplier Risk', icon: '⚠️' },
  { to: '/asset-quality',  label: 'Asset Quality', icon: '📉' },
  { to: '/early-warning',  label: 'Early Warning', icon: '🚨' },
  { to: '/alerts',         label: 'Alerts',        icon: '🔔' },
  { to: '/audit-trail',    label: 'Audit Trail',   icon: '🔎' },
  { to: '/reports',        label: 'Reports',       icon: '📄' },
  { to: '/job-console',    label: 'Job Console',   icon: '⚙️' },
];

export function Navbar() {
  const { currentUser, logout } = useAppStore();

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-4 py-2.5 flex items-center gap-1 overflow-x-auto shadow-sm">
      <div className="flex items-center gap-2 mr-4 shrink-0">
        <span className="text-cyan-400 font-extrabold text-base tracking-wide flex items-center gap-1.5">
          <span>⚡</span> CreditLens
        </span>
        <span className="text-slate-600 text-sm">|</span>
        <span className="text-slate-400 text-xs sm:text-sm font-medium">MSME LoanGuard</span>
      </div>

      <div className="flex items-center gap-1">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-1.5 text-xs sm:text-sm px-3 py-1.5 rounded-lg whitespace-nowrap transition-colors shrink-0 ${
                isActive
                  ? 'bg-blue-600 text-white font-bold shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`
            }
          >
            <span className="text-sm">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* User Session & Security Pill */}
      <div className="ml-auto flex items-center gap-3 text-xs sm:text-sm text-slate-300 shrink-0 pl-4">
        {currentUser ? (
          <div className="flex items-center gap-2.5 bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-1.5">
            <span className="font-mono font-bold text-cyan-300">
              {currentUser.userId}
            </span>
            <span className="text-xs bg-blue-950 text-blue-300 border border-blue-700 rounded px-2 py-0.5 font-mono font-semibold">
              {currentUser.racfGroup}
            </span>
            <button
              onClick={() => logout()}
              className="text-xs text-slate-400 hover:text-rose-400 transition-colors ml-1"
              title="Sign out"
            >
              Sign out
            </button>
          </div>
        ) : (
          <div className="text-xs text-slate-400 font-mono">
            User: Z72792 (Owner)
          </div>
        )}
      </div>
    </nav>
  );
}
