import { useEffect } from 'react';
import type { ComponentProps } from 'react';
declare global {
  interface Window {
    analyticsEvents?: unknown[][];
  }
}
/**
 * Only the external Next Script lifecycle is substituted. The consent provider and Analytics are real.
 * The stand-in tracker installs itself with the real Umami tracker's guard,
 * `window.umami || (window.umami = { track, ... })`, after the <script> element
 * is in the DOM, so an element id that shadows `window.umami` fails here too.
 */
export default function Script({
  onReady,
  strategy: _strategy,
  ...props
}: ComponentProps<'script'> & { onReady?: () => void; strategy?: string }) {
  useEffect(() => {
    if (!Reflect.get(globalThis, 'umami')) {
      Object.assign(globalThis, {
        umami: {
          track: (...args: unknown[]) => {
            const events = window.analyticsEvents ?? [];
            events.push(args);
            Object.assign(globalThis, { analyticsEvents: events });
          },
        },
      });
    }
    onReady?.();
  }, [onReady]);
  return <script {...props} src={undefined} data-fixture-src={props.src} />;
}
