declare global {
  interface Window {
    umami?: {
      track(payload: { website: string; hostname: string; url: string }): Promise<void>;
    };
  }
}

export function publicPagePath({ pathname, hash }: Pick<Location, 'pathname' | 'hash'>): string | null {
  if (pathname !== '/') return null;

  const [path] = hash.slice(1).split('?');
  if (!path || path === '/') return '/';
  if (path === '/map' || path === '/routes' || path === '/about' || path === '/authors') return path;
  if (path === 'about') return '/about';
  if (path.startsWith('/authors/')) return '/authors';
  return null;
}

export function startUmami(scriptUrl?: string, websiteId?: string): void {
  if (!scriptUrl || !websiteId || window.location.pathname !== '/') return;

  const script = document.createElement('script');
  script.src = scriptUrl;
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.dataset.websiteId = websiteId;
  script.dataset.autoTrack = 'false';
  script.dataset.doNotTrack = 'true';

  let previousPath: string | null = null;
  const trackPage = () => {
    const url = publicPagePath(window.location);
    const tracker = window.umami;
    if (!tracker || url === previousPath) return;

    previousPath = url;
    if (url) void tracker.track({ website: websiteId, hostname: window.location.hostname, url });
  };

  script.addEventListener('load', () => {
    trackPage();
    window.addEventListener('hashchange', trackPage);
  }, { once: true });
  document.head.append(script);
}
