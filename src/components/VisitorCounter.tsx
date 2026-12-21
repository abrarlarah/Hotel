'use client';

import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

const SESSION_FLAG_KEY = 'irman-visitor-counted';

// Deduplicates React StrictMode double-mounts in development so a single tab load
// records one visit rather than two.
let inFlightSessionRequest: Promise<number | null> | null = null;

async function fetchVisitorCount(method: 'GET' | 'POST'): Promise<number | null> {
  try {
    const response = await fetch('/api/visitors', {
      method,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { count?: unknown };
    return typeof data.count === 'number' && Number.isFinite(data.count) ? data.count : null;
  } catch {
    return null;
  }
}

function recordOrReadVisit(): Promise<number | null> {
  if (!inFlightSessionRequest) {
    let alreadyCounted = false;
    try {
      alreadyCounted = window.sessionStorage.getItem(SESSION_FLAG_KEY) === '1';
      if (!alreadyCounted) {
        window.sessionStorage.setItem(SESSION_FLAG_KEY, '1');
      }
    } catch {
      // Ignore storage access restrictions (e.g. private browsing modes).
    }

    inFlightSessionRequest = fetchVisitorCount(alreadyCounted ? 'GET' : 'POST');
  }
  return inFlightSessionRequest;
}

export function VisitorCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    void recordOrReadVisit().then((nextCount) => {
      if (active && nextCount !== null) {
        setCount(nextCount);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="inline-flex items-center gap-2 rounded-sm border border-[#C5A46D]/30 bg-[#173D35]/75 px-3.5 py-1.5 text-xs text-[#F8F6F0]/85"
      aria-live="polite"
      aria-label={count !== null ? `Website visitors: ${count.toLocaleString('en-IN')}` : 'Website visitor counter'}
    >
      <Eye className="h-3.5 w-3.5 text-[#C5A46D]" aria-hidden="true" />
      <span className="uppercase tracking-[0.14em] text-[#D9BF92]">Visitors</span>
      <span className="font-semibold tabular-nums text-white">
        {count !== null ? count.toLocaleString('en-IN') : '—'}
      </span>
    </div>
  );
}
