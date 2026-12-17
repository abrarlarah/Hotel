'use client';

import { useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/**
 * Returns `serverValue` for the prerendered HTML and the first client render,
 * then the real client-only value from `getValue()`.
 *
 * The page is prerendered at build time, so anything that depends on the
 * visitor's clock (today's date, the current year) must not be baked into that
 * HTML. This keeps both renders identical, so there is no hydration mismatch.
 */
export function useClientOnlyValue<T>(getValue: () => T, serverValue: T): T {
  return useSyncExternalStore(noopSubscribe, getValue, () => serverValue);
}
