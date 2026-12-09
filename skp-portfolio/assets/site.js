/* Sanjeev K Paul — editorial portfolio, v3. No dependencies. */
(() => {
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';

/* ---------- headline word split (keeps <em> and line spans) ---------- */
$$('[data-split]').forEach(el => {
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const parts = n.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const inner = document.createElement('span'); inner.textContent = p; inner.style.setProperty('--i', i++);
          w.appendChild(inner); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
  walk(el);
  $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
});

/* ---------- path lengths for draw-in figures ---------- */
$$('.dr').forEach(p => { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 2); } catch (e) {} });

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target;
  t.classList.add('in');
  $$(':scope > .mask', t).forEach(m => m.classList.add('in')); // clipped elements never report as visible, so watch their parent
  if (t.id === 'field') t.classList.add('go');
  io.unobserve(t);
}), { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
$$('.rv, [data-split], .draw, #field').forEach(el => io.observe(el));
$$('.mask').forEach(el => io.observe(el.parentElement));
// the hero is on screen at load: reveal it right away
requestAnimationFrame(() => $$('.hero .rv, .hero [data-split]').forEach(el => el.classList.add('in')));

/* ---------- navigation: tone, active link, mobile sheet ---------- */
const nav = $('#nav');
const links = $$('.menu a[href^="#"]');
const secMap = { top: null, work: 'work', method: 'work', projects: 'projects', about: 'about', beyond: 'beyond', contact: 'contact' };
const sections = $$('main > section');
const light = el => el.classList.contains('paper') || el.classList.contains('projects') || el.classList.contains('contact');
function navState() {
  const y = 34;
  let under = sections[0], active = sections[0];
  for (const s of sections) {
    const r = s.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) under = s;
    if (r.top <= innerHeight * 0.4) active = s;
  }
  nav.classList.toggle('solid', scrollY > 40 && !light(under));
  nav.classList.toggle('on-paper', scrollY > 40 && light(under));
  const id = secMap[active.id];
  links.forEach(a => a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
const sheet = $('#sheet'), burger = $('#burger');
const setSheet = o => { sheet.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.textContent = o ? 'Close' : 'Menu'; document.body.style.overflow = o ? 'hidden' : ''; if (o) $('a', sheet).focus(); };
burger.addEventListener('click', () => setSheet(!sheet.classList.contains('open')));
$$('a', sheet).forEach(a => a.addEventListener('click', () => setSheet(false)));
addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) { setSheet(false); burger.focus(); } });

/* ---------- parallax (subtle) ---------- */
const par = RM || matchMedia('(max-width: 880px)').matches ? [] : $$('[data-par]');
let ticking = false;
function frame() {
  ticking = false;
  navState();
  if (window.__ros) window.__ros.scroll(scrollY);
  const vh = innerHeight;
  for (const el of par) {
    const r = el.parentElement.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue;
    const d = (r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.par);
    el.style.transform = `translate3d(0, ${d.toFixed(1)}px, 0)`;
  }
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', frame);
frame();

/* ---------- hero: security-print rosette, drawn live in WebGL ----------
   One fragment shader, no libraries. Interference of two guilloche line
   families in polar space, in the single accent colour. It draws in once,
   then only moves when the page scrolls. Falls back to the SVG seal. */
const rosette = (() => {
  const cv = $('#rosette'); if (!cv) return null;
  const gl = cv.getContext('webgl', { premultipliedAlpha: true, antialias: true, alpha: true });
  if (!gl) { cv.remove(); return null; }
  const vs = 'attribute vec2 p;varying vec2 uv;void main(){uv=p;gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;varying vec2 uv;uniform float t;uniform float k;uniform float s;uniform vec2 res;
  void main(){
    vec2 q=uv*vec2(res.x/res.y,1.);
    float r=length(q)/(1.+s*.9), a=atan(q.y,q.x)+s*.6;
    float px=2./res.y;
    float L=0.;
    // two opposed families per ring make the lattice of security printing
    for(int i=0;i<3;i++){
      float fi=float(i);
      float R=.34+fi*.17, A=.035+.01*fi, n=10.+fi*6.;
      float mask=smoothstep(.07,.0,abs(r-R)-.075);
      for(int j=0;j<5;j++){
        float fj=float(j);
        float ph=fj*.9+t*(1.+fi*.3);
        float d1=abs(r-(R+A*sin(n*a+ph)));
        float d2=abs(r-(R+A*sin(-n*a+ph*1.3+1.7)));
        L+=mask*(1.-smoothstep(.0,px*1.1,d1-px*.35))*.5;
        L+=mask*(1.-smoothstep(.0,px*1.1,d2-px*.35))*.5;
      }
    }
    float outer=1.-smoothstep(0.,px*1.2,abs(r-.92)-px*.4);
    float inner=1.-smoothstep(0.,px*1.2,abs(r-.22)-px*.3);
    float reveal=smoothstep(k-.08,k,(a+3.14159)/6.28318)*-1.+1.;
    float c=clamp(L*.38+outer*.4+inner*.3,0.,1.)*reveal*(1.-s*.85)*(1.-smoothstep(.82,1.,max(abs(uv.x),abs(uv.y))));
    vec3 col=vec3(.616,.765,.902);
    gl_FragColor=vec4(col*c,c);
  }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  let pr;
  try {
    pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
  } catch (e) { cv.remove(); return null; }
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uS = gl.getUniformLocation(pr, 's'), uT = gl.getUniformLocation(pr, 't'), uK = gl.getUniformLocation(pr, 'k'), uR = gl.getUniformLocation(pr, 'res');
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  cv.parentElement.classList.add('gl');
  let prog = 0, phase = 0, reveal = RM ? 1.1 : 0, queued = false;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2), r = cv.getBoundingClientRect(); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); gl.viewport(0, 0, cv.width, cv.height); };
  const draw = () => { queued = false; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1f(uT, phase); gl.uniform1f(uS, prog); gl.uniform1f(uK, reveal); gl.uniform2f(uR, cv.width, cv.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const req = () => { if (!queued) { queued = true; requestAnimationFrame(draw); } };
  size(); draw();
  addEventListener('resize', () => { size(); req(); });
  if (!RM) {
    const t0 = performance.now();
    const intro = now => { const x = Math.min((now - t0) / 2400, 1); reveal = 1.1 * (1 - Math.pow(1 - x, 3)); draw(); if (x < 1) requestAnimationFrame(intro); };
    requestAnimationFrame(intro);
  }
  return window.__ros = { scroll(y) { if (RM) return; const p = y * 0.0016, g = Math.min(Math.max(y / (innerHeight * .9), 0), 1); if ((Math.abs(p - phase) > 0.0005 || g !== prog) && y < innerHeight * 1.3) { phase = p; prog = g; req(); } } };
})();

/* ---------- guilloche seal: security-printing rosette ---------- */
function guilloche(g, rings, pts) {
  const bands = [[64, 7, 9], [86, 6, 14], [104, 5, 20]]; // radius, amplitude, waves
  let html = '';
  bands.forEach(([R, A, n], b) => {
    for (let k = 0; k < rings; k++) {
      const ph = (k / rings) * (Math.PI * 2 / n);
      let d = '';
      for (let i = 0; i <= pts; i++) {
        const t = (i / pts) * Math.PI * 2;
        const r = R + A * Math.sin(n * t + ph * n) + (b === 1 ? 3 * Math.sin(3 * t) : 0);
        d += (i ? 'L' : 'M') + (r * Math.cos(t)).toFixed(2) + ' ' + (r * Math.sin(t)).toFixed(2);
      }
      html += `<path d="${d}Z"/>`;
    }
  });
  g.innerHTML = html;
}
const gl = $('#guil');
if (gl) {
  guilloche(gl, 12, 260);
  if (!RM) {
    gl.style.transition = 'opacity 2.2s, transform 2.6s cubic-bezier(.16,1,.3,1)';
    gl.style.opacity = 0; gl.style.transform = 'rotate(-14deg) scale(.94)';
    requestAnimationFrame(() => requestAnimationFrame(() => { gl.style.opacity = 1; gl.style.transform = 'none'; }));
  }
}
const g2 = $('#seal2 .g'); if (g2) guilloche(g2, 5, 180);

/* ---------- hero: the validation journey ---------- */
const stages = $$('#stages .stage'), rail = $('#stages .rail');
const vertical = () => matchMedia('(max-width: 880px)').matches;
let jTimer = [];
function lightTo(i, cur = i) {
  stages.forEach((s, j) => { s.classList.toggle('lit', j <= i); s.classList.toggle('cur', j === cur); });
  if (vertical()) { rail.style.width = ''; const t = stages[Math.max(i, 0)]; rail.style.height = i < 0 ? '0px' : (t.offsetTop + 6) + 'px'; }
  else { rail.style.height = ''; rail.style.width = i < 0 ? '0' : (i / (stages.length - 1)) * 80 + '%'; }
}
function playJourney() {
  jTimer.forEach(clearTimeout); jTimer = [];
  if (RM) { lightTo(4); return; }
  lightTo(-1);
  stages.forEach((_, i) => jTimer.push(setTimeout(() => lightTo(i), 1100 + i * 720)));
}
stages.forEach((s, i) => {
  const go = () => { jTimer.forEach(clearTimeout); lightTo(i); };
  s.addEventListener('mouseenter', go); s.addEventListener('focus', go); s.addEventListener('click', go);
});
$('#replay').addEventListener('click', playJourney);
addEventListener('resize', () => { const i = stages.filter(s => s.classList.contains('lit')).length - 1; lightTo(i, stages.findIndex(s => s.classList.contains('cur'))); });
playJourney();

/* ---------- Fig. 2: traceability graph + stage explainer ---------- */
const net = $('#net');
if (net) {
  const ROWS = ['Requirement', 'Algorithm', 'Test', 'Evidence', 'Validation'];
  const ry = r => 40 + r * 120;
  const N = [['req-self', 'Self-tests', 0, 100], ['req-alg', 'Algorithms', 0, 210], ['req-key', 'Key mgmt', 0, 320], ['req-roles', 'Roles', 0, 430],
    ['aes', 'AES-GCM', 1, 80], ['sha', 'SHA-256', 1, 150], ['hmac', 'HMAC', 1, 220], ['rsa', 'RSA', 1, 290], ['ecdsa', 'ECDSA', 1, 360], ['drbg', 'DRBG', 1, 430],
    ['acvp', 'ACVP', 2, 100], ['kat', 'KAT', 2, 190], ['cast', 'CAST', 2, 270], ['pct', 'PCT', 2, 350], ['optest', 'Op. tests', 2, 430],
    ['report', 'Test report', 3, 190], ['policy', 'Security Policy', 3, 370], ['cert', 'CMVP certificate', 4, 280]];
  const E = 'req-alg>aes req-alg>sha req-alg>hmac req-alg>rsa req-alg>ecdsa req-alg>drbg req-self>aes req-self>sha req-self>hmac req-key>rsa req-key>ecdsa req-key>drbg req-roles>optest aes>acvp aes>kat aes>cast sha>acvp sha>kat sha>cast hmac>acvp hmac>kat rsa>acvp rsa>pct ecdsa>acvp ecdsa>pct drbg>acvp drbg>cast acvp>report kat>report cast>report pct>report optest>report optest>policy report>cert policy>cert'.split(' ').map(s => s.split('>'));
  const by = Object.fromEntries(N.map(n => [n[0], { id: n[0], label: n[1], row: n[2], x: n[3] }]));
  let h = ROWS.map((r, i) => `<rect class="band" data-row="${i}" x="-30" y="${ry(i) - 30}" width="520" height="84"/><line class="rule" x1="-30" y1="${ry(i) - 30}" x2="490" y2="${ry(i) - 30}"/><text class="rowl" x="-30" y="${ry(i) - 14}"><tspan>0${i + 1}</tspan> ${r}</text>`).join('');
  h += E.map(([a, b]) => { const p = by[a], q = by[b], y1 = ry(p.row) + 22, y2 = ry(q.row) - 8, m = (y1 + y2) / 2; return `<path class="e" data-a="${a}" data-b="${b}" d="M${p.x} ${y1}C${p.x} ${m} ${q.x} ${m} ${q.x} ${y2}"/>`; }).join('');
  h += N.map(([id, l, r, x], i) => `<g class="n${id === 'cert' ? ' cert' : ''}" data-id="${id}" data-row="${r}" role="button" tabindex="0" aria-label="Trace ${l}" transform="translate(${x} ${ry(r)})"><rect class="hit" x="-30" y="-14" width="60" height="50"/><rect class="m" x="-4.5" y="-4.5" width="9" height="9"/><text y="${r === 1 && i % 2 ? 34 : 21}" aria-hidden="true">${l}</text></g>`).join('');
  net.innerHTML = h;
  const nodes = $$('.n', net), edges = $$('.e', net), bands = $$('.band', net);
  const kids = id => E.filter(e => e[0] === id).map(e => e[1]);
  const pars = id => E.filter(e => e[1] === id).map(e => e[0]);
  const walk = (id, f, set = new Set()) => { f(id).forEach(k => { if (!set.has(k)) { set.add(k); walk(k, f, set); } }); return set; };
  function trace(ids, row, full = true) {
    const on = new Set(ids);
    if (full) ids.forEach(id => { walk(id, kids).forEach(x => on.add(x)); walk(id, pars).forEach(x => on.add(x)); });
    nodes.forEach(n => { n.classList.toggle('on', on.has(n.dataset.id)); n.classList.toggle('row-on', +n.dataset.row === row); });
    edges.forEach(e => e.classList.toggle('on', full ? on.has(e.dataset.a) && on.has(e.dataset.b) : on.has(e.dataset.a) || on.has(e.dataset.b)));
    bands.forEach(b => b.classList.toggle('on', +b.dataset.row === row));
  }

  const S = [
    { h: 'Requirement', who: [['FIPS 140-3 · ISO/IEC 19790'], ['Me', 1]], ids: ['req-self', 'req-alg', 'req-key', 'req-roles'], row: 0,
      p: 'FIPS 140-3 points to ISO/IEC 19790, and its test requirements in ISO/IEC 24759. Each one is read against this module: which apply, which don’t, and why.',
      me: 'I agree the module boundary first, then turn each requirement into a concrete question an engineer can answer.' },
    { h: 'Algorithm', who: [['Engineering'], ['Me', 1]], ids: ['aes', 'sha', 'hmac', 'rsa', 'ecdsa', 'drbg'], row: 1,
      p: 'The approved algorithms are listed with their modes, key sizes and the services that use them: AES-GCM, SHA-256, HMAC, RSA, ECDSA and the random bit generator.',
      me: 'I map each algorithm to the services that use it, so the Security Policy and the code tell the same story.' },
    { h: 'ACVP testing', who: [['Engineering'], ['Lab'], ['NIST']], ids: ['acvp'], row: 2,
      p: 'Each implementation is run against NIST’s Automated Cryptographic Validation Protocol test vectors. The module certificate depends on those algorithm results.',
      me: 'Every algorithm claimed in the documents has to have a matching test result. I keep the two in step.' },
    { h: 'Self-tests', who: [['Engineering'], ['QA'], ['Me', 1]], ids: ['kat', 'cast', 'pct'], row: 2,
      p: 'The module has to test itself: known-answer tests before first use, pairwise consistency tests when key pairs are generated, and a defined error state when anything fails.',
      me: 'I document the self-tests and error states in the finite state model, and gather the QA evidence that they behave as written.' },
    { h: 'Lab evidence', who: [['Me', 1], ['Accredited lab']], ids: ['report', 'policy', 'optest'], row: 3,
      p: 'An accredited lab examines the evidence against every assertion in ISO/IEC 24759 and sends comments back. Rounds continue until nothing is left open.',
      me: 'The centre of my role: the Security Policy, finite state model, Vendor Evidence document and entropy assessment, and an answer to each lab comment.' },
    { h: 'Certification', who: [['NIST CMVP'], ['Canadian Centre for Cyber Security']], ids: ['cert'], row: 4,
      p: 'The CMVP, run jointly by NIST and the Canadian Centre for Cyber Security, reviews the lab’s report. When it is satisfied, the module is listed with a certificate number and its Security Policy is published.',
      me: 'The certificate belongs to the module. The Security Policy posted beside it is the document I write.' }
  ];
  const tabs = $$('#steps button');
  function select(i, focus) {
    const s = S[i];
    tabs.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
    if (focus) tabs[i].focus();
    $('#sn-no').textContent = '0' + (i + 1);
    $('#sn-h').textContent = s.h;
    $('#sn-who').innerHTML = s.who.map(([w, me]) => `<span${me ? ' class="me"' : ''}>${w}</span>`).join('');
    $('#sn-p').textContent = s.p;
    $('#sn-me').textContent = s.me;
    trace(s.ids, s.row, s.ids.length < 2);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', e => {
      const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select((i + k + S.length) % S.length, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(S.length - 1, true); }
    });
  });
  const stageOf = id => { const i = S.findIndex(s => s.ids.includes(id)); return i < 0 ? 0 : i; };
  nodes.forEach(n => {
    const act = () => {
      const i = stageOf(n.dataset.id); select(i);
      trace([n.dataset.id], +n.dataset.row);
    };
    n.addEventListener('click', act);
    n.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
    n.addEventListener('mouseenter', () => trace([n.dataset.id], +n.dataset.row));
  });
  net.addEventListener('mouseleave', () => { const i = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'); trace(S[i].ids, S[i].row, S[i].ids.length < 2); });
  select(0);
  // one quiet demonstration when the figure first comes into view: trace AES-GCM to the certificate
  if (!RM) {
    const demo = new IntersectionObserver(es => { if (es[0].isIntersecting) { demo.disconnect(); setTimeout(() => trace(['aes'], 1), 500); setTimeout(() => select(0), 2600); } }, { threshold: .4 });
    demo.observe(net);
  }
}

/* ---------- Crypto Lab Chips illustration: drawn chips ---------- */
const chips = $('#chips');
if (chips) {
  let h = '';
  [[70, 60], [336, 60], [70, 240], [336, 240]].forEach(([x, y]) => {
    const w = 234, ht = 148;
    h += `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="3"/>`;
    for (let i = 0; i < 9; i++) { const px = x + 20 + i * 24; h += `<path d="M${px} ${y}v-12M${px} ${y + ht}v12" stroke-opacity=".45"/>`; }
    h += `<rect x="${x + w - 34}" y="${y + 14}" width="18" height="18" stroke-opacity=".5"/>`;
  });
  chips.innerHTML = h;
}

/* ---------- footer: this page’s own digest ---------- */
const dg = $('#dg');
if (dg && window.crypto && crypto.subtle && location.protocol !== 'file:') {
  fetch(location.pathname, { cache: 'force-cache' }).then(r => r.arrayBuffer()).then(b => crypto.subtle.digest('SHA-256', b)).then(d => {
    const h = [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, '0')).join('');
    dg.innerHTML = `SHA-256 of this page, computed in your browser:<br><code>${h.slice(0, 32)}<br>${h.slice(32)}</code>`;
  }).catch(() => {});
}
})();
