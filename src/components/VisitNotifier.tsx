'use client';

import { useEffect } from 'react';

// Sends one push notification per browser session via ntfy.sh when someone
// opens the site. Subscribe to the topic in the ntfy app to receive them.
// Visit any page with ?me=1 once to mute notifications for your own browser.
const TOPIC = 'batuhan-site-94208f432155';

export function VisitNotifier() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('me') === '1') localStorage.setItem('ntfy-mute', '1');
      if (localStorage.getItem('ntfy-mute') === '1') return;
      if (/^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)) return;
      if (sessionStorage.getItem('ntfy-sent')) return;
      sessionStorage.setItem('ntfy-sent', '1');

      let source = 'direct';
      if (document.referrer) {
        try {
          source = new URL(document.referrer).hostname || 'direct';
        } catch {}
      }
      const utm = params.get('utm_source');
      if (utm) source = utm;
      const lang = navigator.language || '?';
      const device = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 'mobile' : 'desktop';
      const page = window.location.pathname.replace(/^\/+|\/+$/g, '') || 'home';

      fetch(`https://ntfy.sh/${TOPIC}`, {
        method: 'POST',
        body: `Page: ${page}\nFrom: ${source}\nDevice: ${device} · ${lang}`,
        headers: { Title: 'Portfolio visit', Tags: 'eyes' },
        keepalive: true,
      }).catch(() => {});
    } catch {}
  }, []);

  return null;
}
