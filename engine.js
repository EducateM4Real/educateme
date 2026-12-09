/* Animated diagram engine. Reads window.DIAGRAMS and fills every .fig[data-k] on the page.
   A diagram: { zones:[{x,y,w,h,t}], nodes:{id:{x,y,w,h,t,s}}, init:{id:state}, deco:'<svg markup>',
                steps:[{ph:'Phase heading'} | {a,b,m,h,p, also:[[a,b,m],...], mark:{id:state}}] }
   Node states: '' (normal), 'bad', 'off' (not there yet), 'lead' (promoted / primary), 'warn'. */
{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TRAVEL = 1300, HOLD = 2800, VW = 720;
const D = window.DIAGRAMS || {};
const ctr = n => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 });
function edgePt(n, tx, ty) {
  const c = ctr(n), dx = tx - c.x, dy = ty - c.y;
  const s = Math.max(Math.abs(dx) / (n.w / 2 + 5), Math.abs(dy) / (n.h / 2 + 5)) || 1;
  return [c.x + dx / s, c.y + dy / s];
}
function seg(d, a, b) {
  const A = d.nodes[a], B = d.nodes[b], ca = ctr(A), cb = ctr(B);
  return [...edgePt(A, cb.x, cb.y), ...edgePt(B, ca.x, ca.y)];
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const STATES = ['bad', 'off', 'lead', 'warn'];
const states = [];

/* Narration: the browser's own text-to-speech reads each step. One diagram narrates at a time. */
const SY = 'speechSynthesis' in window ? speechSynthesis : null;
const AFTER = 700;                                   // pause after speaking before the next step
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
                set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
let rate = +(store.get('narrate-rate') || 1) || 1, voice = null;
let voices = [];
const REGION = { US: 'US', GB: 'UK', AU: 'Australia', IN: 'India', IE: 'Ireland', CA: 'Canada', NZ: 'New Zealand', ZA: 'South Africa', SG: 'Singapore', NG: 'Nigeria', KE: 'Kenya', PH: 'Philippines', HK: 'Hong Kong', TZ: 'Tanzania' };
// "Microsoft Aria Online (Natural) - English (United States)" -> "Aria (US, natural)"
function voiceLabel(v) {
  const reg = (v.lang.split(/[-_]/)[1] || '').toUpperCase();
  const name = v.name.replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s*[-–(].*$/, '').replace(/\s+Online$/i, '').trim() || v.name;
  const tags = [REGION[reg] || reg, /natural|neural|online|premium|enhanced/i.test(v.name) ? 'natural' : ''].filter(Boolean);
  return `${name} (${tags.join(', ')})`;
}
function pickVoice() {
  if (!SY) return;
  const rank = v => (/natural|neural|online|premium|enhanced/i.test(v.name) ? 4 : 0) + (/google|microsoft|samantha|daniel|karen|moira|serena/i.test(v.name) ? 2 : 0)
                  + (/en-(us|gb)/i.test(v.lang) ? 1 : 0) + (v.localService ? 0 : 1);
  voices = SY.getVoices().filter(v => /^en(-|_|$)/i.test(v.lang)).sort((a, b) => rank(b) - rank(a) || voiceLabel(a).localeCompare(voiceLabel(b)));
  const saved = store.get('narrate-voice');
  voice = voices.find(v => v.voiceURI === saved) || voices[0] || null;
  states.forEach(fillVoices);
}
function fillVoices(st) {
  const sel = st.cap && st.cap.querySelector('.vc');
  if (!sel) return;
  sel.innerHTML = voices.map(v => `<option value="${esc(v.voiceURI)}"${v === voice ? ' selected' : ''}>${esc(voiceLabel(v))}</option>`).join('');
  sel.disabled = voices.length < 2;
}
const SAY = [[/→/g, ' to '], [/←/g, ' from '], [/≈/g, ' approximately '], [/×/g, ' times '], [/÷/g, ' divided by '],
  [/≥/g, ' at least '], [/≤/g, ' at most '], [/−/g, ' minus '], [/∇/g, ' gradient '], [/∂/g, ' partial '], [/θ/g, ' theta '],
  [/ŷ/g, 'y hat'], [/Σ/g, ' sum of '], [/√/g, ' square root of '], [/[‖·⋈]/g, ' '], [/…/g, ''], [/@/g, ' at '],
  [/[₀-₉]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x2080 + 48)], [/\be\.g\./g, 'for example'], [/\bi\.e\./g, 'that is']];
const spoken = t => SAY.reduce((x, [re, to]) => x.replace(re, to), String(t)).replace(/\s+/g, ' ').trim();
function speak(st) {
  if (!SY) return;
  SY.cancel();
  const id = ++st.uid, s = st.steps[st.i];
  st.said = 0;
  // short sentence-sized utterances avoid browsers cutting off long speech
  const parts = (spoken(s.h) + '. ' + spoken(s.p)).split(/(?<=[.!?])\s+(?=[A-Z"'(\u2018\u201c])/).filter(Boolean);
  parts.forEach((txt, j) => {
    const u = new SpeechSynthesisUtterance(txt.trim());
    if (voice) u.voice = voice;
    u.rate = rate; u.lang = voice ? voice.lang : 'en-US';
    if (j === parts.length - 1) u.onend = u.onerror = () => { if (st.uid === id) st.said = performance.now(); };
    SY.speak(u);
  });
}
if (SY) { SY.addEventListener && SY.addEventListener('voiceschanged', pickVoice); setTimeout(pickVoice, 0); }
function narrate(st, on) {
  if (on) states.forEach(o => { if (o !== st && o.narr) narrate(o, false); });
  st.narr = on; st.uid++;
  const b = st.cap.querySelector('.nr');
  b.setAttribute('aria-pressed', on); b.textContent = on ? 'Stop narration' : 'Narrate';
  st.cap.querySelector('.rt').hidden = st.cap.querySelector('.vc').hidden = !on;
  if (on) { st.play = true; paintBtn(st); speak(st); }
  else if (SY) SY.cancel();
}

for (const fig of document.querySelectorAll('.fig')) {
  const k = fig.dataset.k, d = D[k];
  if (!d) continue;
  const svg = fig.querySelector('svg'), sec = fig.closest('section');
  const steps = d.steps.filter(s => s.a);
  steps.forEach(s => { s.mv = [[s.a, s.b, s.m], ...(s.also || [])]; });
  const maxT = Math.max(...steps.map(s => s.mv.length));
  const pairs = new Map();
  for (const s of steps) for (const [a, b] of s.mv) { const key = [a, b].sort().join('|'); if (!pairs.has(key)) pairs.set(key, [a, b]); }

  let h = `<defs><marker id="ar-${k}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path class="arh" d="M0 0L10 5L0 10z"/></marker></defs>`;
  h += (d.zones || []).map(z => `<g class="zone"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="14"/><text x="${z.end ? z.x + z.w - 12 : z.x + 12}" y="${z.y + 24}"${z.end ? ' text-anchor="end"' : ''}>${esc(z.t)}</text></g>`).join('');
  h += [...pairs.values()].map(([a, b]) => { const [x1, y1, x2, y2] = seg(d, a, b); return `<line class="ed" data-p="${a}|${b}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }).join('');
  h += d.deco || '';
  for (let j = 0; j < maxT; j++) h += `<line class="act" marker-end="url(#ar-${k})" x1="0" y1="0" x2="0" y2="0"/>`;
  h += Object.entries(d.nodes).map(([id, n]) => { const c = ctr(n); return `<g class="nd" data-id="${id}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10"/><text class="t" x="${c.x}" y="${c.y - 3}" text-anchor="middle">${esc(n.t)}</text><text class="s" x="${c.x}" y="${c.y + 15}" text-anchor="middle">${esc(n.s || '')}</text></g>`; }).join('');
  for (let j = 0; j < maxT; j++) h += `<circle class="tokc" r="7"/>`;
  for (let j = 0; j < maxT; j++) h += `<text class="tl"></text>`;
  svg.innerHTML = h;

  let num = 0;
  sec.querySelector('.steps').innerHTML = d.steps.map(s => s.ph ? `<li class="ph">${esc(s.ph)}</li>` : `<li><button type="button" data-i="${num}"><b>${++num}</b><span><strong>${esc(s.h)}</strong><span class="t">${esc(s.p)}</span></span></button></li>`).join('');
  const cap = fig.querySelector('.cap');
  cap.innerHTML = `<div><h3></h3><p></p></div><div class="ctl"><button type="button" class="pv" aria-label="Previous step">‹</button><button type="button" class="pp"></button><button type="button" class="nx" aria-label="Next step">›</button><button type="button" class="rs">Restart</button>${SY ? `<button type="button" class="nr" aria-pressed="false">Narrate</button><select class="rt" aria-label="Narration speed" hidden>${[0.8, 1, 1.2, 1.5].map(r => `<option value="${r}"${r === rate ? ' selected' : ''}>${r}×</option>`).join('')}</select><select class="vc" aria-label="Narration voice" hidden></select>` : ''}<span class="n"></span></div>`;

  const st = { k, d, steps, fig, cap, i: 0, t0: performance.now(), play: !RM, vis: false,
    acts: [...svg.querySelectorAll('.act')], toks: [...svg.querySelectorAll('.tokc')], tls: [...svg.querySelectorAll('.tl')],
    nodes: [...svg.querySelectorAll('.nd')], btns: [...sec.querySelectorAll('.steps button')], segs: [],
    narr: false, uid: 0, said: 0 };
  states.push(st);
  cap.querySelector('.pv').onclick = () => go(st, st.i - 1);
  cap.querySelector('.nx').onclick = () => go(st, st.i + 1);
  cap.querySelector('.rs').onclick = () => { st.play = true; go(st, 0); };
  cap.querySelector('.pp').onclick = () => {
    st.play = !st.play; if (st.play) st.t0 = performance.now() - TRAVEL; paintBtn(st);
    if (st.narr) { if (st.play) speak(st); else { st.uid++; SY.cancel(); } }
  };
  if (SY) {
    cap.querySelector('.nr').onclick = () => narrate(st, !st.narr);
    fillVoices(st);
    cap.querySelector('.vc').onchange = e => {
      voice = voices.find(v => v.voiceURI === e.target.value) || voice; store.set('narrate-voice', voice ? voice.voiceURI : '');
      states.forEach(o => { const vs = o.cap.querySelector('.vc'); if (vs) vs.value = e.target.value; });
      if (st.narr) speak(st);
    };
    cap.querySelector('.rt').onchange = e => { rate = +e.target.value; store.set('narrate-rate', rate); states.forEach(o => { const r = o.cap.querySelector('.rt'); if (r) r.value = rate; }); if (st.narr) speak(st); };
  }
  st.btns.forEach(b => b.onclick = () => { st.play = false; go(st, +b.dataset.i); });
  go(st, 0);
}

function paintBtn(st) { const b = st.cap.querySelector('.pp'); b.textContent = st.play ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', st.play); }

function labelPos(d, a, b, sg, m) {
  const [x1, y1, x2, y2] = sg, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
  const w = m.length * 7.3;
  if (Math.abs(dy) < 24) {
    let y = my - 10;
    if (w > Math.abs(dx) - 8) y = Math.min(y, Math.min(d.nodes[a].y, d.nodes[b].y) - 8);
    return { x: Math.min(VW - w / 2 - 4, Math.max(w / 2 + 4, mx)), y, anchor: 'middle' };
  }
  if (Math.abs(dx) >= Math.abs(dy) * 0.6) {
    // diagonal: rising lines get the label above-left, falling lines below-left, clear of fan-out columns
    if (dx * dy < 0) return { x: Math.max(w + 4, mx - 8), y: my - 8, anchor: 'end' };
    return { x: Math.max(w + 4, mx - 8), y: my + 16, anchor: 'end' };
  }
  return mx + 12 + w < VW ? { x: mx + 10, y: my + 4, anchor: 'start' } : { x: mx - 10, y: my + 4, anchor: 'end' };
}

function go(st, i) {
  const n = st.steps.length; st.i = (i + n) % n; st.t0 = performance.now();
  const s = st.steps[st.i], marks = Object.assign({}, st.d.init);
  for (let j = 0; j <= st.i; j++) if (st.steps[j].mark) Object.assign(marks, st.steps[j].mark);
  const on = new Set(s.mv.flatMap(([a, b]) => [a, b]));
  st.nodes.forEach(g => { const id = g.dataset.id; g.classList.toggle('on', on.has(id)); for (const c of STATES) g.classList.toggle(c, marks[id] === c); });
  st.segs = s.mv.map(([a, b]) => seg(st.d, a, b));
  st.acts.forEach((l, j) => {
    const sg = st.segs[j];
    l.style.display = sg ? '' : 'none';
    if (sg) { l.setAttribute('x1', sg[0]); l.setAttribute('y1', sg[1]); l.setAttribute('x2', sg[2]); l.setAttribute('y2', sg[3]); }
  });
  st.toks.forEach((c, j) => { c.style.display = st.segs[j] ? '' : 'none'; });
  st.tls.forEach((t, j) => {
    const mv = s.mv[j];
    const txt = mv && !(j > 0 && mv[2] === s.mv[0][2]) ? mv[2] : '';
    t.textContent = txt;
    if (txt) { const p = labelPos(st.d, mv[0], mv[1], st.segs[j], txt); t.setAttribute('x', p.x); t.setAttribute('y', p.y); t.setAttribute('text-anchor', p.anchor); }
  });
  st.btns.forEach((b, j) => j === st.i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
  st.cap.querySelector('h3').textContent = `${st.i + 1}. ${s.h}`;
  st.cap.querySelector('p').textContent = s.p;
  st.cap.querySelector('.n').textContent = `Step ${st.i + 1} of ${n}`;
  paintBtn(st); place(st, RM ? 1 : 0);
  if (st.narr) speak(st);
}

function place(st, p) {
  const e = p < .5 ? 2 * p * p : 1 - ((-2 * p + 2) ** 2) / 2;
  st.segs.forEach((sg, j) => {
    const [x1, y1, x2, y2] = sg, c = st.toks[j];
    c.setAttribute('cx', x1 + (x2 - x1) * e); c.setAttribute('cy', y1 + (y2 - y1) * e);
    st.tls[j].style.opacity = Math.min(1, p * 2.5);
  });
}

const io = new IntersectionObserver(es => { for (const en of es) { const st = states.find(s => s.fig === en.target); if (!st) continue; st.vis = en.isIntersecting; if (!st.vis && st.narr) narrate(st, false); } }, { threshold: .25 });
states.forEach(s => io.observe(s.fig));
function tick(now) {
  for (const st of states) {
    if (!st.vis) continue;
    const el = now - st.t0;
    if (st.play && !st.narr && el > TRAVEL + HOLD) { go(st, st.i + 1); continue; }
    if (st.play && st.narr && st.said && el > TRAVEL && now - st.said > AFTER) { go(st, st.i + 1); continue; }
    if (!RM) place(st, Math.min(1, el / TRAVEL));
  }
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
addEventListener('pagehide', () => SY && SY.cancel());
}
/* Copy buttons for code samples */
{
for (const box of document.querySelectorAll('.codebox')) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = 'Copy';
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(box.querySelector('pre').innerText); b.textContent = 'Copied'; }
    catch (e) { b.textContent = 'Select and copy'; }
    setTimeout(() => { b.textContent = 'Copy'; }, 1800);
  };
  box.prepend(b);
}
}
