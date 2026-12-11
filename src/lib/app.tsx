import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L, Lang } from '../content/types';

export type Mode = 'personal' | 'exhibition' | 'collective';

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  mode: Mode;
  /** false when the visitor or the OS asks for reduced motion */
  motion: boolean;
  setMotion: (m: boolean) => void;
  /** hash path segments, e.g. ['w','heritage','numbers'] */
  route: string[];
  go: (path: string) => void;
  t: (s: L) => string;
  /** restrict exhibition loop to one chapter: ?world=heritage */
  onlyWorld: string | null;
  siteUrl: string;
  fmt: (n: number, decimals?: number) => string;
}

const Ctx = createContext<AppState>(null as unknown as AppState);
export const useApp = () => useContext(Ctx);

const params = () => new URLSearchParams(window.location.search);
const readRoute = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);

function setParam(key: string, value: string | null) {
  const q = params();
  if (value === null) q.delete(key);
  else q.set(key, value);
  const qs = q.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`);
}

export function AppProvider({ children }: { children: ReactNode }) {
  const q = params();
  const [lang, setLangState] = useState<Lang>(() => {
    const p = q.get('lang');
    if (p === 'vi' || p === 'en') return p;
    return navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en';
  });
  const m = q.get('mode');
  const mode: Mode = m === 'exhibition' || m === 'collective' ? m : 'personal';
  const [route, setRoute] = useState<string[]>(readRoute);
  const [motion, setMotionState] = useState<boolean>(() => {
    const p = q.get('motion');
    if (p === 'off') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const on = () => setRoute(readRoute());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
    document.documentElement.dataset.mode = mode;
  }, [lang, motion, mode]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    setParam('lang', l);
  }, []);
  const setMotion = useCallback((v: boolean) => {
    setMotionState(v);
    setParam('motion', v ? null : 'off');
  }, []);
  const go = useCallback((path: string) => {
    window.location.hash = `#/${path.replace(/^\//, '')}`;
  }, []);

  const value = useMemo<AppState>(() => {
    const envUrl = import.meta.env.VITE_SITE_URL as string | undefined;
    return {
      lang, setLang, mode, motion, setMotion, route, go,
      t: (s: L) => s[lang] || s.en,
      onlyWorld: q.get('world'),
      siteUrl: envUrl || `${window.location.origin}${window.location.pathname}`,
      fmt: (n: number, decimals = 0) =>
        n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, mode, motion, route, setLang, setMotion, go]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
