import { useEffect, useRef, type ReactNode } from 'react';
import { worlds } from '../content/worlds';
import { ui } from '../content/ui';
import { useApp } from '../lib/app';

/** Text wordmark. The official British Council logo is not reproduced in this prototype. */
export function Wordmark() {
  const { t, go } = useApp();
  return (
    <button className="wordmark" onClick={() => go('')} aria-label={t(ui.campaign)}>
      <span className="wordmark-org">{t(ui.orgName)}</span>
      <span className="wordmark-badge">{t(ui.conceptBadge)}</span>
    </button>
  );
}

export function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <div className="lang" role="group" aria-label="Language / Ngôn ngữ">
      <button className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')} lang="en">EN</button>
      <button className={lang === 'vi' ? 'on' : ''} aria-pressed={lang === 'vi'} onClick={() => setLang('vi')} lang="vi">VI</button>
    </div>
  );
}

export function TopBar({ onMenu, children }: { onMenu?: () => void; children?: ReactNode }) {
  const { t, mode } = useApp();
  return (
    <header className="topbar">
      <Wordmark />
      <div className="topbar-mid">{children}</div>
      <LangToggle />
      {onMenu && mode !== 'exhibition' && (
        <button className="menu-btn" onClick={onMenu} aria-haspopup="dialog">{t(ui.menu)}</button>
      )}
    </header>
  );
}

export function Menu({ onClose, current }: { onClose: () => void; current?: string }) {
  const { t, go, motion, setMotion } = useApp();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.querySelector<HTMLElement>('button')?.focus(); }, []);
  const to = (p: string) => { go(p); onClose(); };
  return (
    <div className="menu chrome" role="dialog" aria-modal="true" aria-label={t(ui.menu)} ref={ref} onClick={(e) => e.stopPropagation()}>
      <div className="menu-head">
        <strong>{t(ui.journey)}</strong>
        <button className="menu-btn" onClick={onClose}>{t(ui.close)} ✕</button>
      </div>
      <nav className="menu-list">
        <button className={current === 'intro' ? 'on' : ''} onClick={() => to('intro/question')}><i style={{ background: '#fff' }} />{t(ui.opening)}</button>
        {worlds.map((w) => (
          <button key={w.id} className={current === w.id ? 'on' : ''} onClick={() => to(`w/${w.id}/imagine`)}>
            <i style={{ background: w.color }} /><small>{w.n}</small>{t(w.title)}
          </button>
        ))}
        <button className={current === 'final' ? 'on' : ''} onClick={() => to('final/1')}><i style={{ background: '#fff' }} />{t(ui.finalChapter)}</button>
        <button className={current === 'future' ? 'on' : ''} onClick={() => to('future')}><i className="ring-i" />{t(ui.chooseTitle)}</button>
      </nav>
      <div className="menu-foot">
        <button onClick={() => to('map')}>{t(ui.map)}</button>
        <button onClick={() => to('library')}>{t(ui.library)}</button>
        <button onClick={() => to('collective')}>{t(ui.collective)}</button>
        <button onClick={() => setMotion(!motion)} aria-pressed={!motion}>{motion ? t(ui.motionOff) : t(ui.motionOn)}</button>
      </div>
      <p className="tiny muted menu-about">{t(ui.about)}</p>
    </div>
  );
}

/** Shell for the scrolling secondary pages (map, library, future, collective). */
export function Page({ title, lead, children, current, className = '' }: { title: string; lead?: string; children: ReactNode; current?: string; className?: string }) {
  const { t, go } = useApp();
  return (
    <div className={`page ${className}`}>
      <TopBar>
        <nav className="page-nav">
          <button onClick={() => go('')}>{t(ui.journey)}</button>
          <button className={current === 'map' ? 'on' : ''} onClick={() => go('map')}>{t(ui.map)}</button>
          <button className={current === 'library' ? 'on' : ''} onClick={() => go('library')}>{t(ui.library)}</button>
          <button className={current === 'future' ? 'on' : ''} onClick={() => go('future')}>{t(ui.chooseTitle)}</button>
        </nav>
      </TopBar>
      <main className="page-main">
        <h1 className="display md">{title}</h1>
        {lead && <p className="lede">{lead}</p>}
        {children}
      </main>
    </div>
  );
}
