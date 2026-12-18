import { create } from 'zustand';
import type { DataMode, BatchSnapshotInfo, CurrentUser } from '../types/mainframe';

interface AppState {
  dataMode: DataMode;
  businessDate: string;
  snapshotInfo: BatchSnapshotInfo | null;
  currentUser: CurrentUser | null;
  setDataMode: (mode: DataMode) => void;
  setBusinessDate: (date: string) => void;
  setSnapshotInfo: (info: BatchSnapshotInfo) => void;
  setCurrentUser: (user: CurrentUser | null) => void;
  logout: () => void;
}

const SAVED_USER_KEY = 'lnguard_session_user';

function getInitialUser(): CurrentUser | null {
  try {
    const raw = localStorage.getItem(SAVED_USER_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // ignore
  }
  return {
    userId: 'Z72792',
    displayName: 'Mainframe System Owner',
    role: 'ADMIN',
    racfGroup: 'LNGADMIN',
    lpar: 'S0W1',
    lastLogin: '2026-11-18 00:00:00',
    permissions: ['VIEW_PORTFOLIO', 'VIEW_RISK', 'VIEW_AUDIT', 'RUN_BATCH', 'ADMIN'],
  };
}

export const useAppStore = create<AppState>((set) => ({
  dataMode: 'BATCH_SNAPSHOT',
  businessDate: '2026-11-16',
  snapshotInfo: {
    runId: 'T261116D',
    businessDate: '2026-11-16',
    snapshotGeneratedAt: '2026-11-16T18:58:00Z',
    membersCovered: ['M1', 'M2', 'M3', 'M4', 'M5'],
    freshnessMins: 0,
  },
  currentUser: getInitialUser(),
  setDataMode: (mode) => set({ dataMode: mode }),
  setBusinessDate: (date) => set({ businessDate: date }),
  setSnapshotInfo: (info) => set({ snapshotInfo: info }),
  setCurrentUser: (user) => {
    if (user) {
      try { localStorage.setItem(SAVED_USER_KEY, JSON.stringify(user)); } catch {}
    } else {
      try { localStorage.removeItem(SAVED_USER_KEY); } catch {}
    }
    set({ currentUser: user });
  },
  logout: () => {
    try { localStorage.removeItem(SAVED_USER_KEY); } catch {}
    set({ currentUser: null });
  },
}));
