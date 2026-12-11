/* Site tools: keyword search across every page, and export of a page or chosen sections
   as a downloaded PDF or Word (.docx) file. Loaded on every page after engine.js.
   Search reads search-index.js (built by tools/build_search_index.py). Export loads its
   libraries from vendor/ only when used: pdfmake for PDF, docx for Word. */
{
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const loadScript = src => new Promise((ok, fail) => {
  const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fail(new Error('Could not load ' + src));
  document.head.appendChild(s);
});
const wait = ms => new Promise(r => setTimeout(r, ms));

/* ---------- toolbar ---------- */
const bar = document.createElement('div');
bar.className = 'st-bar';
bar.innerHTML = `
<div class="st-search" role="search">
  <label class="st-sr" for="st-q">Search all explainers</label>
  <input id="st-q" type="search" placeholder="Search all explainers  ( / )" autocomplete="off" spellcheck="false"
         role="combobox" aria-expanded="false" aria-controls="st-res" aria-autocomplete="list">
  <div id="st-res" class="st-res" role="listbox" hidden></div>
</div>
<button type="button" class="st-exbtn" aria-expanded="false" aria-controls="st-ex">Export</button>
<div id="st-ex" class="st-ex" hidden>
  <h2>Export</h2>
  <fieldset><legend>Sections</legend><div class="st-secs"></div></fieldset>
  <fieldset class="st-fmt"><legend>Format</legend>
    <label><input type="radio" name="st-fmt" value="pdf" checked> PDF</label>
    <label><input type="radio" name="st-fmt" value="docx"> Word (.docx)</label>
  </fieldset>
  <p class="st-hint">Downloads a file with the text, tables, code and a picture of each diagram.</p>
  <div class="st-go"><button type="button" class="st-run">Export</button><button type="button" class="st-cancel">Close</button></div>
  <p class="st-msg" role="status"></p>
</div>`;
document.body.appendChild(bar);

/* ---------- search ---------- */
const q = bar.querySelector('#st-q'), res = bar.querySelector('#st-res');
let idx = null, hits = [], cur = -1;
async function ensureIndex() {
  if (idx) return idx;
  if (!window.SEARCH_INDEX) { try { await loadScript('search-index.js'); } catch (e) { idx = []; return idx; } }
  idx = (window.SEARCH_INDEX || []).map(e => ({ ...e, lt: e.t.toLowerCase(), lp: e.p.toLowerCase(), lx: e.x.toLowerCase() }));
  return idx;
}
const terms = s => s.toLowerCase().split(/[^\p{L}\p{N}.+#/-]+/u).map(t => t.replace(/^[./-]+|[./-]+$/g, '')).filter(t => t.length > 1);
function count(hay, t) { let n = 0, i = 0; while ((i = hay.indexOf(t, i)) !== -1 && n < 50) { n++; i += t.length; } return n; }
function search(text) {
  const ts = terms(text); if (!ts.length) return [];
  const out = [];
  for (const e of idx) {
    let score = 0, ok = true;
    for (const t of ts) {
      const a = count(e.lt, t), b = count(e.lp, t), c = count(e.lx, t);
      if (!a && !b && !c) { ok = false; break; }
      score += a * 20 + b * 6 + Math.min(c, 10);
    }
    if (ok && e.lt.includes(text.toLowerCase().trim())) score += 40;
    if (ok) out.push({ e, score });
  }
  return out.sort((x, y) => y.score - x.score).slice(0, 12);
}
function snippet(e, ts) {
  const pos = ts.map(t => e.lx.indexOf(t)).filter(i => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const start = Math.max(0, pos - 60), raw = (start ? '…' : '') + e.x.slice(start, start + 170) + (start + 170 < e.x.length ? '…' : '');
  let h = esc(raw);
  for (const t of ts) h = h.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
  return h;
}
function render() {
  const ts = terms(q.value);
  if (!ts.length) { res.hidden = true; q.setAttribute('aria-expanded', 'false'); return; }
  hits = search(q.value); cur = -1;
  res.innerHTML = hits.length ? hits.map((h, i) =>
    `<a role="option" id="st-o${i}" href="${esc(h.e.u)}"><strong>${esc(h.e.t)}</strong><span class="st-pg">${esc(h.e.p)}</span><span class="st-sn">${snippet(h.e, ts)}</span></a>`).join('')
    : `<p class="st-none">No matches for “${esc(q.value)}”.</p>`;
  res.hidden = false; q.setAttribute('aria-expanded', 'true');
}
function pick(i) {
  const opts = [...res.querySelectorAll('a')]; if (!opts.length) return;
  cur = (i + opts.length) % opts.length;
  opts.forEach((o, j) => o.setAttribute('aria-selected', j === cur));
  q.setAttribute('aria-activedescendant', opts[cur].id); opts[cur].scrollIntoView({ block: 'nearest' });
}
let timer;
q.addEventListener('focus', ensureIndex);
q.addEventListener('input', async () => { await ensureIndex(); clearTimeout(timer); timer = setTimeout(render, 80); });
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); pick(cur + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); pick(cur - 1); }
  else if (e.key === 'Enter') { const o = res.querySelectorAll('a')[cur < 0 ? 0 : cur]; if (o) { e.preventDefault(); o.click(); } }
  else if (e.key === 'Escape') { res.hidden = true; q.setAttribute('aria-expanded', 'false'); q.blur(); }
});
res.addEventListener('click', e => { if (e.target.closest('a')) { try { sessionStorage.setItem('st-q', q.value); } catch (x) {} } });
document.addEventListener('click', e => { if (!bar.contains(e.target)) { res.hidden = true; q.setAttribute('aria-expanded', 'false'); closeEx(); } });
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); }
});
// After arriving from a search result, highlight the words in the target section.
function highlightArrival() {
  let words = ''; try { words = sessionStorage.getItem('st-q') || ''; sessionStorage.removeItem('st-q'); } catch (e) {}
  const target = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const ts = terms(words); if (!ts.length || !target) return;
  const re = new RegExp('(' + ts.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  const walk = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, { acceptNode: n =>
    n.parentElement.closest('svg,script,style,button.st-x,.ctl') ? NodeFilter.FILTER_REJECT : (re.test(n.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP) });
  const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes.slice(0, 200)) {
    const span = document.createElement('span'); span.innerHTML = esc(n.data).replace(re, '<mark class="st-hit">$1</mark>'); n.replaceWith(...span.childNodes);
  }
}
setTimeout(highlightArrival, 300);

/* ---------- export panel ---------- */
const exBtn = bar.querySelector('.st-exbtn'), ex = bar.querySelector('#st-ex'), secsBox = bar.querySelector('.st-secs'), msg = bar.querySelector('.st-msg');
const sections = [...document.querySelectorAll('section.band[id]')].filter(s => s.querySelector('h2'));
secsBox.innerHTML = `<label><input type="checkbox" value="__all" checked> Whole page</label>` +
  sections.map(s => `<label><input type="checkbox" value="${esc(s.id)}"> ${esc(s.querySelector('h2').textContent)}</label>`).join('');
const boxes = [...secsBox.querySelectorAll('input')];
boxes.forEach(b => b.addEventListener('change', () => {
  if (b.value === '__all' && b.checked) boxes.forEach(o => { if (o !== b) o.checked = false; });
  if (b.value !== '__all' && b.checked) boxes[0].checked = false;
  if (!boxes.some(o => o.checked)) boxes[0].checked = true;
}));
function openEx() { ex.hidden = false; exBtn.setAttribute('aria-expanded', 'true'); res.hidden = true; msg.textContent = ''; }
function closeEx() { ex.hidden = true; exBtn.setAttribute('aria-expanded', 'false'); }
exBtn.addEventListener('click', e => { e.stopPropagation(); ex.hidden ? openEx() : closeEx(); });
bar.querySelector('.st-cancel').addEventListener('click', closeEx);
ex.addEventListener('keydown', e => { if (e.key === 'Escape') { closeEx(); exBtn.focus(); } });

function chosen() {
  const all = boxes[0].checked;
  return { all, secs: all ? sections : sections.filter(s => boxes.find(b => b.value === s.id && b.checked)) };
}
const pageTitle = () => ((document.querySelector('h1') || {}).textContent || document.title).trim();
const fileBase = s => s.replace(/[^A-Za-z0-9 ._-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 90) || 'EducateMe export';

// Put each diagram in the chosen sections on its last step, so arrows and node states are all shown.
async function settleDiagrams(secs) {
  let any = false;
  for (const s of secs) for (const ol of s.querySelectorAll('ol.steps')) {
    const btns = ol.querySelectorAll('button[data-i]'); if (btns.length) { btns[btns.length - 1].click(); any = true; }
  }
  if (any) await wait(1500);
}

let busy = false;
bar.querySelector('.st-run').addEventListener('click', async () => {
  if (busy) return;
  busy = true;
  const run = bar.querySelector('.st-run'); run.disabled = true;
  const { all, secs } = chosen();
  const fmt = bar.querySelector('input[name=st-fmt]:checked').value;
  const name = all ? pageTitle() : pageTitle() + ' - ' + (secs.length === 1 ? secs[0].querySelector('h2').textContent : secs.length + ' sections');
  msg.textContent = 'Preparing ' + (fmt === 'pdf' ? 'PDF' : 'Word file') + '…';
  const root = document.documentElement, oldTheme = root.getAttribute('data-theme');
  try {
    await settleDiagrams(secs);
    root.setAttribute('data-theme', 'light');        // capture diagrams in light colours
    await wait(400);
    const blocks = await collect(secs, name);
    if (oldTheme === null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', oldTheme);
    msg.textContent = 'Building the file…';
    const blob = fmt === 'pdf' ? await toPdf(blocks, name) : await toDocx(blocks, name);
    download(blob, fileBase(name) + (fmt === 'pdf' ? '.pdf' : '.docx'));
    msg.textContent = 'Downloaded ' + fileBase(name) + (fmt === 'pdf' ? '.pdf' : '.docx');
  } catch (e) { msg.textContent = 'Export failed: ' + e.message; console.error(e); }
  finally {
    if (oldTheme === null) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', oldTheme);
    busy = false; run.disabled = false;
  }
});
function download(blob, filename) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

/* ---------- step 1: turn the page into simple blocks ---------- */
// runs: [{text, bold, italics, code, link, sup}]
function runsOf(el, fmt = {}) {
  const out = [];
  for (const n of el.childNodes) {
    if (n.nodeType === 3) { const t = n.data.replace(/\s+/g, ' '); if (t) out.push({ text: t, ...fmt }); continue; }
    if (n.nodeType !== 1 || n.matches('button,svg,script,style')) continue;
    const tag = n.tagName;
    if (tag === 'BR') { out.push({ text: '\n', ...fmt }); continue; }
    const f = { ...fmt };
    if (tag === 'STRONG' || tag === 'B') f.bold = true;
    if (tag === 'EM' || tag === 'I') f.italics = true;
    if (tag === 'CODE') f.code = true;
    if (tag === 'SUP') f.sup = true;
    if (tag === 'A' && n.getAttribute('href') && !n.getAttribute('href').startsWith('#')) f.link = n.href;
    out.push(...runsOf(n, f));
  }
  // trim leading/trailing spaces of the whole run list
  if (out.length) { out[0].text = out[0].text.replace(/^ +/, ''); out[out.length - 1].text = out[out.length - 1].text.replace(/ +$/, ''); }
  return out.filter(r => r.text);
}
const txt = el => el.textContent.replace(/\s+/g, ' ').trim();

const STYLE_PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'stroke-linejoin', 'opacity', 'fill-opacity', 'stroke-opacity',
  'font-size', 'font-weight', 'text-anchor', 'dominant-baseline', 'paint-order', 'display', 'visibility'];
async function svgToPng(svg) {
  const clone = svg.cloneNode(true);
  const src = [svg, ...svg.querySelectorAll('*')], dst = [clone, ...clone.querySelectorAll('*')];
  src.forEach((el, i) => {
    const cs = getComputedStyle(el);
    dst[i].setAttribute('style', STYLE_PROPS.map(p => `${p}:${cs.getPropertyValue(p)}`).join(';') + ';font-family:Arial,Helvetica,sans-serif;transition:none');
  });
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', 1440); clone.setAttribute('height', 880);
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(clone));
  const img = new Image(); img.src = url; await img.decode();
  const c = document.createElement('canvas'); c.width = 1440; c.height = 880;
  const g = c.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0);
  const dataUrl = c.toDataURL('image/png');
  const bin = atob(dataUrl.split(',')[1]), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return { dataUrl, bytes };
}

async function collect(secs, name) {
  const blocks = [{ t: 'title', text: pageTitle() }];
  const header = document.querySelector('header.band');
  if (header) for (const p of header.querySelectorAll(':scope .wrap > p')) blocks.push({ t: 'p', runs: runsOf(p) });
  blocks.push({ t: 'note', text: 'From ' + location.href.split('#')[0] + ' · exported ' + new Date().toLocaleDateString() });
  for (const s of secs) await walk(s.querySelector('.wrap') || s, blocks);
  return blocks;
}
async function walk(el, blocks) {
  for (const n of el.children) {
    if (n.matches('.ctl,.cap,button,nav,.st-bar,a.more,.morerow,script,style,[style*="display:flex"]')) continue;
    const tag = n.tagName;
    if (/^H[2-4]$/.test(tag)) blocks.push({ t: 'h', level: +tag[1] - 1, text: txt(n) });
    else if (tag === 'P') { const r = runsOf(n); if (r.length) blocks.push({ t: 'p', runs: r }); }
    else if (n.matches('.fig')) {
      const svg = n.querySelector('svg');
      if (svg) {
        try { blocks.push({ t: 'img', ...(await svgToPng(svg)) }); } catch (e) { console.warn('diagram image skipped', e); }
        const label = svg.getAttribute('aria-label'); if (label) blocks.push({ t: 'note', text: 'Diagram: ' + label });
      }
    }
    else if (n.matches('ol.steps')) {
      for (const li of n.children) {
        if (li.classList.contains('ph')) { blocks.push({ t: 'phase', text: txt(li) }); continue; }
        const b = li.querySelector('b'), st = li.querySelector('strong'), sp = li.querySelector('span.t');
        blocks.push({ t: 'step', num: b ? txt(b) : '', title: st ? txt(st) : '', text: sp ? txt(sp) : '' });
      }
    }
    else if (tag === 'UL' || tag === 'OL') {
      let i = 0;
      for (const li of n.children) if (li.tagName === 'LI') blocks.push({ t: 'li', ordered: tag === 'OL', num: ++i, runs: runsOf(li) });
    }
    else if (tag === 'DL') {
      for (const c of n.children) {
        if (c.tagName === 'DT') blocks.push({ t: 'dt', text: txt(c) });
        else if (c.tagName === 'DD') blocks.push({ t: 'dd', runs: runsOf(c) });
      }
    }
    else if (n.matches('.codebox, pre')) {
      const pre = tag === 'PRE' ? n : n.querySelector('pre');
      if (pre) blocks.push({ t: 'code', text: pre.textContent.replace(/\n+$/, '') });
    }
    else if (n.matches('.tbl, table')) {
      const table = tag === 'TABLE' ? n : n.querySelector('table');
      if (table) blocks.push({ t: 'table', rows: [...table.rows].map(tr => ({ head: tr.parentElement.tagName === 'THEAD', cells: [...tr.cells].map(td => runsOf(td)) })) });
    }
    else await walk(n, blocks);
  }
}

/* ---------- step 2a: Word (.docx) via vendor/docx.iife.js ---------- */
async function toDocx(blocks, name) {
  if (!window.docx) await loadScript('vendor/docx.iife.js');
  const D = window.docx;
  const R = (runs, extra = {}) => runs.map(r => {
    const o = { text: r.text === '\n' ? '' : r.text, break: r.text === '\n' ? 1 : undefined, bold: r.bold || extra.bold, italics: r.italics,
      superScript: r.sup, size: r.code ? 19 : extra.size, font: r.code ? 'Consolas' : undefined, color: extra.color };
    return r.link ? new D.ExternalHyperlink({ link: r.link, children: [new D.TextRun({ ...o, style: 'Hyperlink' })] }) : new D.TextRun(o);
  });
  const kids = [];
  for (const b of blocks) {
    if (b.t === 'title') kids.push(new D.Paragraph({ heading: D.HeadingLevel.TITLE, children: [new D.TextRun(b.text)] }));
    else if (b.t === 'h') kids.push(new D.Paragraph({ heading: [D.HeadingLevel.HEADING_1, D.HeadingLevel.HEADING_2, D.HeadingLevel.HEADING_3][b.level - 1], children: [new D.TextRun(b.text)] }));
    else if (b.t === 'p') kids.push(new D.Paragraph({ spacing: { after: 120 }, children: R(b.runs) }));
    else if (b.t === 'note') kids.push(new D.Paragraph({ spacing: { after: 200 }, children: [new D.TextRun({ text: b.text, italics: true, color: '555555', size: 18 })] }));
    else if (b.t === 'img') kids.push(new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.ImageRun({ type: 'png', data: b.bytes, transformation: { width: 620, height: 379 } })] }));
    else if (b.t === 'phase') kids.push(new D.Paragraph({ spacing: { before: 160, after: 60 }, children: [new D.TextRun({ text: b.text, bold: true, color: 'A8551B' })] }));
    else if (b.t === 'step') kids.push(new D.Paragraph({ spacing: { after: 80 }, indent: { left: 360 }, children: [
      new D.TextRun({ text: b.num ? b.num + '. ' : '', bold: true, color: 'D6127E' }), new D.TextRun({ text: b.title, bold: true }), new D.TextRun({ text: b.text ? ' ' + b.text : '' })] }));
    else if (b.t === 'li') kids.push(new D.Paragraph(b.ordered ? { numbering: { reference: 'num', level: 0 }, spacing: { after: 60 }, children: R(b.runs) }
                                                       : { bullet: { level: 0 }, spacing: { after: 60 }, children: R(b.runs) }));
    else if (b.t === 'dt') kids.push(new D.Paragraph({ spacing: { before: 120, after: 20 }, children: [new D.TextRun({ text: b.text, bold: true })] }));
    else if (b.t === 'dd') kids.push(new D.Paragraph({ spacing: { after: 80 }, indent: { left: 360 }, children: R(b.runs) }));
    else if (b.t === 'code') {
      for (const line of b.text.split('\n')) kids.push(new D.Paragraph({ spacing: { after: 0 }, shading: { type: D.ShadingType.CLEAR, fill: 'F2F2EE', color: 'auto' },
        children: [new D.TextRun({ text: line || ' ', font: 'Consolas', size: 17 })] }));
      kids.push(new D.Paragraph({ children: [] }));
    }
    else if (b.t === 'table') {
      kids.push(new D.Table({ width: { size: 100, type: D.WidthType.PERCENTAGE }, rows: b.rows.map(row => new D.TableRow({ tableHeader: row.head,
        children: row.cells.map(c => new D.TableCell({ shading: row.head ? { type: D.ShadingType.CLEAR, fill: 'DCEFF5', color: 'auto' } : undefined,
          margins: { top: 60, bottom: 60, left: 100, right: 100 }, children: [new D.Paragraph({ children: R(c, { size: 19, bold: row.head }) })] })) })) }));
      kids.push(new D.Paragraph({ children: [] }));
    }
  }
  const doc = new D.Document({
    creator: 'EducateMe', title: name,
    styles: { default: { document: { run: { font: 'Calibri', size: 22 } } } },
    numbering: { config: [{ reference: 'num', levels: [{ level: 0, format: D.LevelFormat.DECIMAL, text: '%1.', alignment: D.AlignmentType.START, style: { paragraph: { indent: { left: 540, hanging: 360 } } } }] }] },
    sections: [{ properties: { page: { margin: { top: 1080, bottom: 1080, left: 1080, right: 1080 } } }, children: kids }]
  });
  return D.Packer.toBlob(doc);
}

/* ---------- step 2b: PDF via vendor/pdfmake.min.js ---------- */
// Courier (a built-in PDF font) covers only Latin-1, so code uses plain substitutes for other symbols.
const ASCII = { '…': '...', '→': '->', '←': '<-', '↔': '<->', '≤': '<=', '≥': '>=', '−': '-', '–': '-', '—': '-', '“': '"', '”': '"', '‘': "'", '’': "'", '×': 'x', '≈': '~', '•': '*', '✓': 'v' };
const courierSafe = s => s.replace(/[^\x00-\xff]/g, c => ASCII[c] ?? '?');
async function toPdf(blocks, name) {
  if (!window.pdfMake) await loadScript('vendor/pdfmake.min.js');
  if (!window.pdfMake.__vfs) { await loadScript('vendor/vfs_fonts.js'); await loadScript('vendor/pdfmake-courier.js'); window.pdfMake.__vfs = true; }
  const P = (runs, extra = {}) => runs.map(r => {
    const o = { text: r.code ? courierSafe(r.text) : r.text, ...extra };
    if (r.bold) o.bold = true; if (r.italics) o.italics = true; if (r.sup) o.sup = true;
    if (r.code) { o.font = 'Courier'; o.fontSize = (extra.fontSize || 10.5) - 1; o.background = '#eef3f4'; }
    if (r.link) { o.link = r.link; o.color = '#b00f68'; o.decoration = 'underline'; }
    return o;
  });
  const content = [];
  let list = null;                                // group consecutive list items
  const flush = () => { if (list) { content.push(list.ordered ? { ol: list.items, margin: [0, 0, 0, 8] } : { ul: list.items, margin: [0, 0, 0, 8] }); list = null; } };
  for (const b of blocks) {
    if (b.t !== 'li') flush();
    if (b.t === 'title') content.push({ text: b.text, style: 'title' });
    else if (b.t === 'h') content.push({ text: b.text, style: 'h' + b.level });
    else if (b.t === 'p') content.push({ text: P(b.runs), margin: [0, 0, 0, 7] });
    else if (b.t === 'note') content.push({ text: b.text, italics: true, color: '#555555', fontSize: 8.5, margin: [0, 2, 0, 10] });
    else if (b.t === 'img') content.push({ image: b.dataUrl, width: 470, alignment: 'center', margin: [0, 6, 0, 2] });
    else if (b.t === 'phase') content.push({ text: b.text, bold: true, color: '#a8551b', margin: [0, 8, 0, 3] });
    else if (b.t === 'step') content.push({ margin: [12, 0, 0, 5], text: [{ text: (b.num ? b.num + '. ' : ''), bold: true, color: '#d6127e' }, { text: b.title, bold: true }, { text: b.text ? '  ' + b.text : '', color: '#333333' }] });
    else if (b.t === 'li') {
      if (!list || list.ordered !== b.ordered) { flush(); list = { ordered: b.ordered, items: [] }; }
      list.items.push({ text: P(b.runs), margin: [0, 0, 0, 3] });
    }
    else if (b.t === 'dt') content.push({ text: b.text, bold: true, margin: [0, 6, 0, 1] });
    else if (b.t === 'dd') content.push({ text: P(b.runs), margin: [12, 0, 0, 4] });
    else if (b.t === 'code') content.push({ table: { widths: ['*'], body: [[{ text: courierSafe(b.text), font: 'Courier', fontSize: 7.5, preserveLeadingSpaces: true, lineHeight: 1.15 }]] },
      layout: { fillColor: () => '#f2f2ee', hLineWidth: () => 0, vLineWidth: () => 0, paddingLeft: () => 8, paddingRight: () => 8, paddingTop: () => 6, paddingBottom: () => 6 }, margin: [0, 2, 0, 10] });
    else if (b.t === 'table') {
      const n = Math.max(...b.rows.map(r => r.cells.length));
      const body = b.rows.map(r => { const cells = r.cells.map(c => ({ text: P(c, { fontSize: 8.5 }), bold: r.head })); while (cells.length < n) cells.push(''); return cells; });
      content.push({ table: { headerRows: b.rows[0] && b.rows[0].head ? 1 : 0, widths: Array(n).fill('*'), body, dontBreakRows: true },
        layout: { fillColor: i => (i === 0 && b.rows[0] && b.rows[0].head ? '#dceff5' : null), hLineColor: () => '#c9b9a6', vLineColor: () => '#c9b9a6', hLineWidth: () => 0.5, vLineWidth: () => 0.5 },
        margin: [0, 2, 0, 10] });
    }
  }
  flush();
  const dd = {
    info: { title: name, creator: 'EducateMe' },
    pageSize: 'LETTER', pageMargins: [54, 54, 54, 60],
    defaultStyle: { font: 'Roboto', fontSize: 10.5, lineHeight: 1.25, color: '#13242e' },
    styles: {
      title: { fontSize: 22, bold: true, margin: [0, 0, 0, 8] },
      h1: { fontSize: 16, bold: true, color: '#13242e', margin: [0, 14, 0, 6] },
      h2: { fontSize: 12.5, bold: true, color: '#a8551b', margin: [0, 10, 0, 4] },
      h3: { fontSize: 11, bold: true, margin: [0, 8, 0, 3] }
    },
    footer: (page, pages) => ({ text: name + '   ·   ' + page + ' / ' + pages, alignment: 'center', fontSize: 8, color: '#777777', margin: [0, 24, 0, 0] })
  };
  dd.content = content;
  return window.pdfMake.createPdf(dd).getBlob();
}
}
