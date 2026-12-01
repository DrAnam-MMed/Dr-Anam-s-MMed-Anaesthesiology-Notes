import React, { useMemo } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

interface MathTexProps {
  tex: string;
  display?: boolean;
}

const KATEX_CACHE = new Map<string, string>();
const MAX_CACHE_ENTRIES = 2500;

function renderTexCached(tex: string, display: boolean): string {
  const key = `${display ? '1' : '0'}:${tex}`;
  const cached = KATEX_CACHE.get(key);
  if (cached !== undefined) {
    return cached;
  }

  const html = katex.renderToString(tex, {
    throwOnError: false,
    displayMode: display,
  });

  if (KATEX_CACHE.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = KATEX_CACHE.keys().next().value;
    if (oldestKey !== undefined) {
      KATEX_CACHE.delete(oldestKey);
    }
  }
  KATEX_CACHE.set(key, html);
  return html;
}

export const MathTex = React.memo(function MathTex({ tex, display = false }: MathTexProps) {
  const html = useMemo(() => renderTexCached(tex, display), [tex, display]);

  return (
    <span
      className={display ? 'block overflow-x-auto' : 'inline-block'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});
