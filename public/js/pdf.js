
/* =========================================================
   MindMirror — result as a PDF file (browser only, no libraries, works offline).
   The report is drawn on <canvas> pages, in the order of the result page
   (type → trait profile → insight → strengths / grow in → top 3 styles),
   so every language looks exactly like on screen. The pages are then packed into a PDF.
   Needs: i18n.js (t, LANG, LANGS, tType, tTrait), scoring.js (rankStyles, ruleInsight), data.js (TRAITS)
   ========================================================= */
async function makeReportPdf(r, who) {
  const W = 1240, H = 1754, M = 90, CW = W - 2 * M;                       // A4 at 150 dpi
  const rtl = false, LH = 1.5, BASE = 0.78;
  const FAM = getComputedStyle(document.body).fontFamily;
  const C = { ink: '#1b1630', mu: '#6b6785', ac: '#6d4fd6', soft: '#f3effd', line: '#e3def5' };
  try { await document.fonts.ready; await Promise.all([document.fonts.load('400 24px ' + FAM), document.fonts.load('700 24px ' + FAM)]); } catch {}

  const pages = [], BOTTOM = H - 140, S = rtl ? W - M : M, E = rtl ? M : W - M;   // S = start edge, E = end edge of the text
  let cv, cx, y;
  const newPage = () => { cv = document.createElement('canvas'); cv.width = W; cv.height = H; cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, W, H); cx.direction = rtl ? 'rtl' : 'ltr'; pages.push(cv); y = M; };
  const font = (px, w = 400) => (cx.font = `${w} ${px}px ${FAM}`);
  const need = (h) => { if (y + h > BOTTOM) newPage(); };
  const lh = (px) => Math.round(px * LH);
  const rr = (x, yy, w, h, rad, fill) => { cx.beginPath(); cx.roundRect(x, yy, w, h, rad); cx.fillStyle = fill; cx.fill(); };
  const put = (str, px, w, color, x, base, al) => { font(px, w); cx.fillStyle = color; cx.textAlign = al || (rtl ? 'right' : 'left'); cx.fillText(str, x, base); };
  function wrap(text, px, w, maxW) {
    font(px, w); const out = []; let line = '';
    for (const word of String(text).split(/\s+/).filter(Boolean)) { const tryL = line ? line + ' ' + word : word; if (line && cx.measureText(tryL).width > maxW) { out.push(line); line = word; } else line = tryL; }
    if (line) out.push(line); return out;
  }
  function para(str, px, w, color, gap = 0) {
    const ls = wrap(str, px, w, CW), step = lh(px); need(ls.length * step);
    ls.forEach((l, i) => put(l, px, w, color, S, y + step * BASE + i * step)); y += ls.length * step + gap;
  }
  const title = (str, body = 60) => { need(lh(34) + 24 + body); y += 10; put(str, 34, 700, C.ac, S, y + lh(34) * BASE); y += lh(34) + 14; };
  const mt = tType(r.mainType), st = r.styleType ? tType(r.styleType) : null;
  const date = new Date(r.completedAt).toLocaleDateString(LANGS[LANG].locale, { year: 'numeric', month: 'long', day: 'numeric' });
  const [logoImg, mainIcon, ...topIcons] = await Promise.all([
    new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = LOGO_SRC; }),
    iconImage(mt.iconKey, '#ffffff', 160),
    ...rankStyles(r.traitScores).slice(0, 3).map(([n]) => iconImage(TYPES[n].icon, C.ac, 96)),
  ]);

  /* ---- header band ---- */
  newPage();
  const g = cx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, '#5b3fc4'); g.addColorStop(1, '#8b6cf0'); cx.fillStyle = g; cx.fillRect(0, 0, W, 220);
  const ix = rtl ? W - M - 100 : M; rr(ix, 56, 100, 100, 26, 'rgba(255,255,255,.92)'); if (logoImg) cx.drawImage(logoImg, ix + 10, 66, 80, 80);
  const tx = rtl ? ix - 26 : ix + 126; put('MindMirror', 52, 700, '#fff', tx, 108); put(t('pdf.report'), 26, 400, 'rgba(255,255,255,.88)', tx, 150);
  put(date, 24, 400, 'rgba(255,255,255,.9)', E, 108, rtl ? 'left' : 'right'); if (who) put(t('pdf.for') + ': ' + who, 24, 600, '#fff', E, 150, rtl ? 'left' : 'right');
  y = 270;

  /* ---- 1. type ---- */
  const desc = mt.desc + (st ? ' ' + st.desc : ''), dl = wrap(desc, 28, 400, CW - 80), dstep = lh(28);
  const boxH = 262 + dl.length * dstep + 36; need(boxH);
  rr(M, y, CW, boxH, 36, C.soft);
  const ex = rtl ? W - M - 40 - 120 : M + 40; rr(ex, y + 40, 120, 120, 30, C.ac); if (mainIcon) cx.drawImage(mainIcon, ex + 25, y + 65, 70, 70);
  const nx = rtl ? ex - 30 : ex + 150;
  put(t('res.title'), 24, 400, C.mu, nx, y + 62); put(mt.n, 58, 700, C.ink, nx, y + 62 + lh(58) * 0.78);
  const styleLine = st ? t('res.style', { style: st.n }) : t('res.balanced'); put(styleLine, 28, 600, C.ac, nx, y + 62 + lh(58) + 22);
  const mtxt = t('res.match', { n: r.match }); font(24, 600); const mw = cx.measureText(mtxt).width + 44, mxs = rtl ? ex - 30 - mw : nx;
  rr(rtl ? mxs : nx, y + 196, mw, 44, 22, C.ac); put(mtxt, 24, 600, '#fff', (rtl ? mxs : nx) + mw / 2, y + 196 + 31, 'center');
  dl.forEach((l, i) => put(l, 28, 400, C.ink, rtl ? W - M - 40 : M + 40, y + 262 + dstep * BASE + i * dstep)); y += boxH + 34;

  /* ---- 2. trait profile ---- */
  title(t('res.profile'), 96);
  for (const k of Object.keys(TRAITS)) {
    need(96); const x = tTrait(k), v = r.traitScores[k];
    put(x.lo, 22, 400, C.mu, S, y + 24); put(x.hi, 22, 400, C.mu, E, y + 24, rtl ? 'left' : 'right'); put(`${x.name} · ${v}%`, 25, 700, C.ink, W / 2, y + 26, 'center');
    rr(M, y + 44, CW, 18, 9, C.line); const fw = Math.max(18, CW * v / 100); rr(rtl ? W - M - fw : M, y + 44, fw, 18, 9, C.ac); y += 92;
  }
  if (r.mainType === 'Otrovert') { para(t('res.oth', { n: r.traitScores.otherness }), 24, 600, C.ac, 4); para(t('res.othnote'), 21, 400, C.mu, 14); }
  y += 10;

  /* ---- 3. insight ---- */
  const insight = r.aiSource === 'rules' ? ruleInsight({ main: r.mainType, style: r.styleType, s: r.traitScores }, LANG) : r.aiInsight;
  const il = wrap(insight, 27, 400, CW - 70), istep = lh(27), nl = wrap(r.aiSource === 'gemini' ? t('res.ai.gemini') : t('res.ai.rules'), 20, 400, CW - 70);
  const ih = 30 + il.length * istep + 10 + nl.length * lh(20) + 26; title(t('res.ai'), ih); need(ih);
  rr(M, y, CW, ih, 28, C.soft); const ax = rtl ? W - M - 35 : M + 35;
  il.forEach((l, i) => put(l, 27, 400, C.ink, ax, y + 30 + istep * BASE + i * istep)); nl.forEach((l, i) => put(l, 20, 400, C.mu, ax, y + 30 + il.length * istep + 10 + lh(20) * BASE + i * lh(20))); y += ih + 34;

  /* ---- 4. strengths | grow in ---- */
  const colW = (CW - 50) / 2, bw = colW - 40, bstep = lh(26);
  const col = (head, items) => { const rows = items.map((s) => wrap(s, 26, 400, bw)); return { head, rows, h: lh(30) + 18 + rows.reduce((a, l) => a + l.length * bstep + 10, 0) }; };
  const cols = [col(t('str.h'), [...new Set([...mt.str, ...(st ? st.str : [])])]), col(t('grow.h'), [...new Set([...mt.grow, ...(st ? st.grow : [])])])];
  const ch = Math.max(cols[0].h, cols[1].h) + 50; need(ch);
  cols.forEach((c, i) => {
    const left = (i === 0) === !rtl ? M : M + colW + 50, ex2 = rtl ? left + colW - 25 : left + 25; rr(left, y, colW, ch, 28, '#fbfaff'); cx.strokeStyle = C.line; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(left, y, colW, ch, 28); cx.stroke();
    put(c.head, 30, 700, C.ac, ex2, y + 25 + lh(30) * BASE); let yy = y + 25 + lh(30) + 18;
    c.rows.forEach((ls) => { cx.fillStyle = C.ac; cx.beginPath(); cx.arc(rtl ? ex2 - 8 : ex2 + 8, yy + bstep * 0.5, 7, 0, 7); cx.fill(); ls.forEach((l, j) => put(l, 26, 400, C.ink, rtl ? ex2 - 34 : ex2 + 34, yy + bstep * BASE + j * bstep)); yy += ls.length * bstep + 10; });
  });
  y += ch + 34;

  /* ---- 5. top 3 styles ---- */
  title(t('res.top3'), 100);
  for (const [i, [n, v]] of rankStyles(r.traitScores).slice(0, 3).entries()) {
    need(100); const x = tType(n); rr(M, y, CW, 84, 24, C.soft); const px = rtl ? W - M - 28 : M + 28;
    if (topIcons[i]) cx.drawImage(topIcons[i], px + (rtl ? -50 : 10), y + 22, 40, 40); put(x.n, 28, 700, C.ink, px + (rtl ? -80 : 80), y + 38); put(x.tag, 21, 400, C.mu, px + (rtl ? -80 : 80), y + 70);
    const pill = '+' + Math.round(v); rr(rtl ? M + 24 : W - M - 24 - 90, y + 20, 90, 44, 22, C.ac); put(pill, 24, 700, '#fff', (rtl ? M + 24 : W - M - 24 - 90) + 45, y + 51, 'center'); y += 100;
  }

   /* ---- footer on every page ---- */
  pages.forEach((p, i) => {
    cx = p.getContext('2d');
    cx.direction = rtl ? 'rtl' : 'ltr';
    cx.fillStyle = C.line;
    cx.fillRect(M, H - 110, CW, 2);

    // Page number only
    put(`${i + 1} / ${pages.length}`, 19, 600, C.mu, E, H - 66, rtl ? 'left' : 'right');
  });
  const jpgs = [];
  for (const p of pages) { const blob = await new Promise((res) => p.toBlob(res, 'image/jpeg', 0.92)); jpgs.push(new Uint8Array(await blob.arrayBuffer())); }
  return pdfFromJpegs(jpgs, W, H);
}

/* Minimal PDF writer: one A4 page per JPEG image */
function pdfFromJpegs(pages, W, H) {
  const PW = 595.28, PH = 841.89, enc = new TextEncoder(), chunks = [], off = []; let len = 0;
  const add = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const n = pages.length, total = 3 + 3 * n, obj = (id, fn) => { off[id] = len; add(`${id} 0 obj\n`); fn(); add('\nendobj\n'); };
  add('%PDF-1.4\n');
  obj(1, () => add('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => add(`<< /Type /Pages /Kids [${pages.map((_, i) => `${3 + 3 * i} 0 R`).join(' ')}] /Count ${n} >>`));
  pages.forEach((jpg, i) => {
    const pg = 3 + 3 * i, content = `q ${PW} 0 0 ${PH} 0 0 cm /Im0 Do Q`;
    obj(pg, () => add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im0 ${pg + 1} 0 R >> >> /Contents ${pg + 2} 0 R >>`));
    obj(pg + 1, () => { add(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`); add(jpg); add('\nendstream'); });
    obj(pg + 2, () => add(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`));
  });
  const xref = len; add(`xref\n0 ${total}\n0000000000 65535 f \n`);
  for (let id = 1; id < total; id++) add(String(off[id]).padStart(10, '0') + ' 00000 n \n');
  add(`trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(chunks, { type: 'application/pdf' });
}

/* Saves the PDF to the user's computer */
function savePdf(blob, filename) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

