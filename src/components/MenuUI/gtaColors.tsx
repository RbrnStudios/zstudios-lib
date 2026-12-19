import React from 'react';

const COLOR_MAP: Record<string, string> = {
  '~r~': '#e74c3c',
  '~g~': '#2ecc71',
  '~b~': '#3498db',
  '~y~': '#f1c40f',
  '~o~': '#e67e22',
  '~p~': '#9b59b6',
  '~c~': '#95a5a6',
  '~m~': '#7f8c8d',
  '~u~': '#34495e',
  '~w~': '#ffffff',
  '~f~': '#bdc3c7',
  '~n~': '',
  '~s~': '',
  '~h~': '',
  '~HUD_COLOUR_PURE_WHITE~': '#ffffff',
  '~HUD_COLOUR_BLACK~': '#000000',
};

const TOKEN_RE = /(~[A-Za-z_]+~)/g;

function renderArrows(text: string, baseKey: number): { nodes: React.ReactNode[]; nextKey: number } {
  const nodes: React.ReactNode[] = [];
  let key = baseKey;
  if (!text.includes('→')) {
    if (text) nodes.push(<React.Fragment key={key++}>{text}</React.Fragment>);
    return { nodes, nextKey: key };
  }
  const chunks = text.split('→');
  for (let i = 0; i < chunks.length; i++) {
    if (chunks[i]) nodes.push(<React.Fragment key={key++}>{chunks[i]}</React.Fragment>);
    if (i < chunks.length - 1) {
      nodes.push(<i key={key++} className="fa-solid fa-chevron-right gta-arrow" />);
    }
  }
  return { nodes, nextKey: key };
}

export function GtaText({ text, className }: { text?: string | number | null; className?: string }) {
  if (text === null || text === undefined) return null;
  const str = String(text);
  if (!str) return null;
  if (!str.includes('~')) {
    const { nodes } = renderArrows(str, 0);
    return <span className={className}>{nodes}</span>;
  }
  const parts = str.split(TOKEN_RE);
  const nodes: React.ReactNode[] = [];
  let color: string | null = null;
  let key = 0;
  for (const part of parts) {
    if (!part) continue;
    if (part.startsWith('~') && part.endsWith('~')) {
      if (part === '~n~') {
        nodes.push(<br key={key++} />);
      } else if (part === '~s~' || part === '~w~') {
        color = null;
      } else if (part in COLOR_MAP) {
        color = COLOR_MAP[part] || null;
      }
    } else {
      const { nodes: inner, nextKey } = renderArrows(part, key);
      key = nextKey;
      nodes.push(
        color
          ? <span key={key++} style={{ color }}>{inner}</span>
          : <span key={key++}>{inner}</span>
      );
    }
  }
  return <span className={className}>{nodes}</span>;
}
