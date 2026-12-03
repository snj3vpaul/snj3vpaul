/* life.js — the motion layer for case pages, kept deliberately quiet.
   One signature motion on this site: a trace lighting its chain in ice (home, Fig. 1).
   Here there is only a scroll-progress hairline under the top bar. No intro, no custom cursor,
   no text scrambles, no magnetic or tilting elements. Reduced motion: nothing at all. */
(() => {
  'use strict';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  const p = document.createElement('i'); p.className = 'progress'; p.setAttribute('aria-hidden', 'true'); bar.appendChild(p);
  let q = false;
  const set = () => { q = false; const h = document.documentElement.scrollHeight - innerHeight; p.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`; };
  addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(set); } }, { passive: true });
  addEventListener('resize', set);
  set();
})();
