import { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { useNuiEvent } from '../../utils/nuiEvents';
import { GtaText } from './gtaColors';
import './MenuUI.css';

interface MenuItem {
  type: 'button' | 'checkbox' | 'list' | 'slider' | 'progress' | 'separator' | 'line' | 'info';
  label: string;
  description?: string;
  enabled?: boolean;
  rightLabel?: string;
  rightBadge?: string;
  leftBadge?: string;
  state?: boolean;
  list?: string[];
  index?: number;
  absIndex?: number;
  currentValue?: string;
  value?: number;
  min?: number;
  max?: number;
  color?: { r: number; g: number; b: number; a?: number };
  title?: string;
  rows?: { label: string; value: string }[];
}

interface InfoBlock {
  title?: string;
  rows?: { label: string; value: string }[];
}

interface MenuPayload {
  id: string;
  title: string;
  subtitle: string;
  selectedIndex: number;
  windowOffset?: number;
  visibleCount?: number;
  totalCount?: number;
  banner?: string;
  themeColor?: { r: number; g: number; b: number; a?: number; hex?: string };
  items: MenuItem[];
  infoBlocks?: InfoBlock[];
}

const MAX_VISIBLE = 10;

export default function MenuUI() {
  const [payload, setPayload] = useState<MenuPayload | null>(null);
  const [visible, setVisible] = useState(false);
  const [panelTop, setPanelTop] = useState<number | null>(null);
  const [localSelected, setLocalSelected] = useState(0);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useNuiEvent('jouifmenu:open', () => setVisible(true));
  useNuiEvent('jouifmenu:close', () => { setVisible(false); setPayload(null); });
  useNuiEvent<MenuPayload>('jouifmenu:update', (data) => {
    setPayload(data);
    setLocalSelected(data.selectedIndex);
    setVisible(true);
  });

  useEffect(() => {
    if (!visible || !payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      setLocalSelected(prev => {
        const items = payload.items;
        const selectable = items.filter(it => it.type !== 'line' && it.type !== 'separator' && it.enabled !== false);
        if (selectable.length === 0) return prev;
        const cur = selectable.findIndex(it => it.absIndex === prev);
        const next = e.key === 'ArrowDown'
          ? (cur + 1) % selectable.length
          : (cur - 1 + selectable.length) % selectable.length;
        return selectable[next]?.absIndex ?? prev;
      });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, payload]);

  useLayoutEffect(() => {
    if (!visible || !payload) return;
    const el = panelRef.current;
    if (!el) return;
    const sync = () => {
      const r = el.getBoundingClientRect();
      setPanelTop(r.top);
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    window.addEventListener('resize', sync);
    return () => { ro.disconnect(); window.removeEventListener('resize', sync); };
  }, [visible, payload]);

  if (!visible || !payload) return null;

  const allItems = payload.items;
  const total = payload.totalCount ?? allItems.length;

  let visibleItems: MenuItem[];
  let hasMoreAbove: boolean;
  let hasMoreBelow: boolean;

  if (payload.windowOffset !== undefined) {
    visibleItems = allItems;
    hasMoreAbove = payload.windowOffset > 0;
    hasMoreBelow = payload.windowOffset + allItems.length < total;
  } else {
    const selPos = allItems.findIndex(it => it.absIndex === localSelected);
    const raw = selPos < 0 ? 0 : selPos - Math.floor(MAX_VISIBLE / 2);
    const winOffset = Math.max(0, Math.min(raw, Math.max(0, allItems.length - MAX_VISIBLE)));
    visibleItems = allItems.slice(winOffset, winOffset + MAX_VISIBLE);
    hasMoreAbove = winOffset > 0;
    hasMoreBelow = winOffset + MAX_VISIBLE < allItems.length;
  }

  const selected = allItems.find((it) => it.absIndex === localSelected);

  const navigable = allItems.filter(it => it.type !== 'line' && it.type !== 'separator' && it.enabled !== false);
  const navPos = navigable.findIndex(it => it.absIndex === localSelected);
  const counterDisplay = navPos >= 0 ? navPos + 1 : 1;
  const counterTotal = payload.totalCount ?? navigable.length;

  const tc = payload.themeColor;
  const rootStyle: React.CSSProperties = {
    ...(tc
      ? {
          ['--primary-rgb' as any]: `${tc.r}, ${tc.g}, ${tc.b}`,
          ['--primary-hex' as any]: tc.hex || `rgb(${tc.r}, ${tc.g}, ${tc.b})`,
          ['--menu-accent' as any]: `rgba(${tc.r}, ${tc.g}, ${tc.b}, 0.47)`,
        }
      : {}),
    ...(panelTop != null ? { ['--panel-top' as any]: `${panelTop}px` } : {}),
  };

  return (
    <div className="menu-ui" style={rootStyle}>
      <div className="menu-ui__wrap">
        <div className="menu-ui__panel" ref={panelRef}>
          {payload.banner ? (
            <div className="menu-ui__banner">
              <img src={payload.banner} alt="" />
            </div>
          ) : null}
          <div className="menu-ui__header">
            <div className="menu-ui__title"><GtaText text={payload.title || 'MENU'} /></div>
              <span className="menu-ui__counter">{counterDisplay}/{counterTotal}</span>
          </div>

          <div className="menu-ui__list">
            {hasMoreAbove && <div className="menu-ui__scroll-hint menu-ui__scroll-hint--up"><i className="fa-solid fa-chevron-up" /></div>}
            {visibleItems.map((it, i) => {
              if (it.type === 'separator') {
                return <div key={i} className="menu-ui__sep"><GtaText text={it.label} /></div>;
              }
              if (it.type === 'line') {
                const c = it.color;
                const bg = c ? `rgba(${c.r}, ${c.g}, ${c.b}, ${(c.a ?? 255) / 255})` : undefined;
                return (
                  <div key={i} className="menu-ui__sep">
                    <div className="menu-ui__line" style={bg ? { backgroundColor: bg } : undefined} />
                  </div>
                );
              }
              const isActive = it.absIndex === localSelected;
              return (
                <div
                  key={i}
                  className={[
                    'menu-ui__item',
                    isActive ? 'menu-ui__item--active' : '',
                    it.enabled === false ? 'menu-ui__item--disabled' : '',
                  ].join(' ').trim()}
                >
                  <span className="menu-ui__item__label">
                    {it.leftBadge ? <i className={`menu-ui__badge menu-ui__badge--left ${it.leftBadge}`} /> : null}
                    <GtaText text={it.label} />
                  </span>
                  <span className="menu-ui__item__right">
                    {it.type === 'button' && it.rightLabel && <GtaText text={it.rightLabel} />}
                    {it.rightBadge ? <i className={`menu-ui__badge menu-ui__badge--right ${it.rightBadge}`} /> : null}
                    {it.type === 'checkbox' && (
                      <span className={`menu-ui__check ${it.state ? 'menu-ui__check--on' : ''}`}>
                        {it.state ? <i className="fa-solid fa-check" /> : null}
                      </span>
                    )}
                    {it.type === 'list' && (
                      <span className="menu-ui__list-nav">
                        <i className="fa-solid fa-chevron-left" />
                        <GtaText text={it.currentValue ?? ''} />
                        <i className="fa-solid fa-chevron-right" />
                      </span>
                    )}
                    {(it.type === 'slider' || it.type === 'progress') && (() => {
                      const min = it.min ?? 0;
                      const max = it.max ?? 100;
                      const val = it.value ?? min;
                      const pct = Math.max(0, Math.min(100, ((val - min) / Math.max(1, max - min)) * 100));
                      return (
                        <span className="menu-ui__bar">
                          <span
                            className="menu-ui__bar__fill"
                            style={{ width: `${pct}%` }}
                          />
                        </span>
                      );
                    })()}
                  </span>
                </div>
              );
            })}
            {hasMoreBelow && (
              <div className="menu-ui__scroll-hint menu-ui__scroll-hint--down">
                <i className="fa-solid fa-chevron-down" />
              </div>
            )}
          </div>
        </div>

        {selected?.description ? (
          <div className="menu-ui__desc"><GtaText text={selected.description} /></div>
        ) : null}
      </div>

      {payload.infoBlocks && payload.infoBlocks.length > 0 ? (
        <div className="menu-ui__side">
          {payload.infoBlocks.map((block, i) => (
            <div key={i} className="menu-ui__info">
              {block.title ? <div className="menu-ui__info__title"><GtaText text={block.title} /></div> : null}
              {(block.rows || []).map((r, j) => (
                <div key={j} className="menu-ui__info__row">
                  <span className="menu-ui__info__label"><GtaText text={r.label} /></span>
                  {r.value ? <span className="menu-ui__info__value"><GtaText text={r.value} /></span> : null}
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
