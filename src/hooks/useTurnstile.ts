'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { isTurnstileDisabled } from '../services/enquiryService';

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const SCRIPT_MARKER = 'data-turnstile-script';

interface TurnstileWidgetOptions {
  sitekey: string;
  theme?: 'light' | 'dark' | 'auto';
  callback?: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
}

/** The subset of Cloudflare's Turnstile API used here. */
interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileWidgetOptions): string | undefined;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

// With the captcha switched off there is no site key, so nothing renders and nothing is asked of the visitor.
export const TURNSTILE_SITE_KEY = isTurnstileDisabled()
  ? undefined
  : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * Renders the Cloudflare Turnstile challenge inside `containerRef`, the same
 * widget the NxaCraft contact form uses. Loads Cloudflare's script once and
 * shares it across remounts.
 *
 * Returns the single-use token once the visitor passes the challenge, any
 * error to show, and `reset()` to run the challenge again after a submission.
 */
export function useTurnstile(
  siteKey: string | undefined,
  containerRef: RefObject<HTMLDivElement | null>
) {
  const widgetIdRef = useRef<string | null>(null);
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!siteKey) return undefined;

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !window.turnstile || !containerRef.current || widgetIdRef.current !== null) {
        return;
      }

      const widgetId = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'light',
        callback: (nextToken) => {
          setToken(nextToken);
          setError('');
        },
        'expired-callback': () => {
          setToken('');
          setError('Security check expired. Please verify again.');
        },
        'error-callback': () => {
          setToken('');
          setError(
            `The security check could not be completed. Please refresh the page and try again, or call ${HOTEL_INFO.telephoneDisplay}.`
          );
        },
      });

      widgetIdRef.current = widgetId ?? null;
    };

    const handleScriptError = () => {
      if (cancelled) return;
      setError(
        `The security check could not be loaded. Check your connection or content blockers and refresh the page, or call ${HOTEL_INFO.telephoneDisplay}.`
      );
    };

    let script: HTMLScriptElement | null = null;

    if (window.turnstile) {
      renderWidget();
    } else {
      script = document.querySelector<HTMLScriptElement>(`script[${SCRIPT_MARKER}]`);

      if (!script) {
        script = document.createElement('script');
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.setAttribute(SCRIPT_MARKER, 'true');
        document.head.appendChild(script);
      }

      script.addEventListener('load', renderWidget, { once: true });
      script.addEventListener('error', handleScriptError, { once: true });
    }

    return () => {
      cancelled = true;
      script?.removeEventListener('error', handleScriptError);

      if (widgetIdRef.current !== null) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, containerRef]);

  /** Turnstile tokens are single use, so the challenge must run again after each attempt. */
  const reset = useCallback(() => {
    setToken('');
    setError('');
    if (widgetIdRef.current !== null) {
      window.turnstile?.reset(widgetIdRef.current);
    }
  }, []);

  return { token, error, reset };
}
