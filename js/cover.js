/* ---------- COVER PAGE GENERATOR ----------
   Everything runs in the browser (no libraries, no server). One "block model" (built from the form) feeds:
   1) layoutPages()  -> positioned items -> live SVG preview AND the PDF (so preview = PDF),
   2) docxXml()      -> editable Word file (zipped by a tiny built-in STORE zip writer).
   Fonts: Times New Roman only (PDF uses the built-in Times fonts, so PDF supports English/Latin letters; Bangla works in DOCX).
   Data: data/cover.js (SUST logo + glyph widths). URL: #/cover */
(function () {
  const PW = 595.28, PH = 841.89, ML = 72, CW = 451.3, TOP = 50, BOT = 31.5, NAVY = "1F3864", LH = 1.15, ASC = 0.891;
  const KEY = "ss-cover-v1";
  const PREFIXES = ["An Assignment on", "A Report on", "A Lab Report on", "A Project on", "A Term Paper on", "A Presentation on"];
  const YEARS = ["1st", "2nd", "3rd", "4th"], SEMS = ["1st", "2nd"];
  const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DEF = () => ({
    border: true, univ: "Shahjalal University of Science and Technology", dept: "Department of Statistics",
    prefix: PREFIXES[0], topic: "", code: "", cname: "",
    teachers: [{ name: "", aff: "Professor\nDepartment of Statistics\nShahjalal University of Science and Technology" }],
    students: [{ name: "", reg: "" }], group: "", year: "3rd", sem: "1st", sdept: "Department of Statistics", session: "",
    date: new Date().toISOString().slice(0, 10)
  });
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---- text encoding (Windows-1252) + metrics ---- */
  const W1252 = { 8364: 128, 8218: 130, 402: 131, 8222: 132, 8230: 133, 8224: 134, 8225: 135, 710: 136, 8240: 137, 352: 138, 8249: 139, 338: 140, 381: 142, 8216: 145, 8217: 146, 8220: 147, 8221: 148, 8226: 149, 8211: 150, 8212: 151, 732: 152, 8482: 153, 353: 154, 8250: 155, 339: 156, 382: 158, 376: 159 };
  let lost = false;
  function byteOf(c) {
    const n = c.charCodeAt(0);
    if (n >= 32 && n < 127) return n;
    if (n >= 160 && n <= 255) return n;
    if (W1252[n]) return W1252[n];
    if (n === 9 || n === 10) return 32;
    lost = true; return 63;
  }
  const fw = f => COVER_FW[f];
  function tw(s, f, size) { let w = 0; const t = fw(f); for (const c of s) { const b = byteOf(c); w += (t[b - 32] === undefined ? 500 : t[b - 32]); } return w * size / 1000; }

  /* ---- block model from form state ---- */
  function ordinal(d) { return d + (d % 10 === 1 && d !== 11 ? "st" : d % 10 === 2 && d !== 12 ? "nd" : d % 10 === 3 && d !== 13 ? "rd" : "th"); }
  function dateRuns(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ""); if (!m) return null;
    const d = +m[3], o = ordinal(d);
    return [{ t: String(d) }, { t: o.slice(String(d).length), sup: 1 }, { t: " " + MON[+m[2] - 1] + " " + m[1] }];
  }
  function model(S, ph, sc, compact) {
    sc = sc || 1;
    const val = (v, p) => { v = (v || "").trim(); return v ? [{ t: v }] : (ph ? [{ t: p, ph: 1 }] : []); };
    const P = (runs, o) => { const q = Object.assign({ k: "p", runs, size: 12, align: "c", after: 0 }, o || {}); q.size = Math.round(q.size * sc * 2) / 2; q.after *= sc; return q; };
    const gap = (h, w) => ({ k: "gap", h: h * sc, w });
    const B = [];
    B.push(P([{ t: S.univ.trim(), b: 1, caps: 1 }], { size: 15, after: 1 }));
    B.push(gap(4, 0.3));
    B.push({ k: "img", w: 93.75 * sc, h: 70.5 * sc, after: 5 * sc });
    B.push(P(val(S.dept, "Department name").map(r => Object.assign(r, { b: 1 })), { size: 15, after: 8 }));
    B.push(gap(10, 1.5));
    B.push(P([{ t: S.prefix + " ", b: 1 }].concat(val(S.topic, "Topic").map(r => Object.assign(r, { b: 1 }))), { size: 16, after: 8 }));
    B.push(gap(10, 1.5));
    B.push(P([{ t: "Course Code: ", b: 1 }].concat(val(S.code, "Course code").map(r => Object.assign(r, { b: 1 }))), { size: 13, after: 0 }));
    B.push(P([{ t: "Course Name: ", b: 1 }].concat(val(S.cname, "Course name")), { size: 13, after: 4 }));
    B.push(gap(10, 2));
    B.push(P([{ t: "SUBMITTED TO", b: 1 }], { after: 4 }));
    /* 1 teacher = plain lines; 2+ = bordered table, two columns (odd last cell spans both) */
    const T = S.teachers, n = T.length, cols = n === 1 ? 1 : 2, cw = CW / cols, rows = [];
    for (let i = 0; i < n; i += cols) {
      const cells = [];
      for (let j = i; j < Math.min(i + cols, n); j++) {
        const t = T[j], paras = [P(val(t.name, "Teacher name").map(r => Object.assign(r, { b: 1 })), { size: 13 })];
        const aff = (t.aff || "").split("\n").map(x => x.trim()).filter(Boolean);
        if (aff.length) aff.forEach(a => paras.push(P([{ t: a }]))); else if (ph) paras.push(P([{ t: "Designation, affiliation", ph: 1 }]));
        cells.push({ paras, span: (cols === 2 && i + 1 === n) ? 2 : 1 });
      }
      rows.push({ cells });
    }
    if (n === 1) rows[0].cells[0].paras.forEach(q => B.push(q)); /* one teacher: plain lines, no border */
    else B.push({ k: "tbl", cols: [cw, cw], rows }); /* several teachers: bordered table */
    B.push(gap(10, 2));
    B.push(P([{ t: "SUBMITTED BY", b: 1 }], { after: 4 }));
    const st = S.students, grp = st.length > 1;
    const yl = S.year + " Year, " + S.sem + " Semester";
    if (grp) {
      if ((S.group || "").trim()) B.push(P([{ t: "(" + S.group.trim() + ")", b: 1 }], { size: 11, after: 4 }));
      const H = (t, a) => ({ paras: [P([{ t, b: 1 }], a ? { align: "l" } : {})], fill: "D9D9D9" });
      const cell = (t, a) => ({ paras: [P(t, a ? { align: "l" } : {})] });
      const row = i => { const s = st[i]; return s ? [cell([{ t: String(i + 1) }]), cell(val(s.name, "Student name"), 1), cell(val(s.reg, compact ? "Reg. no." : "Registration number"))] : [cell([]), cell([], 1), cell([])]; };
      if (compact) { /* many students: two side-by-side lists so the cover stays on one page */
        const half = Math.ceil(st.length / 2), r = [{ hdr: 1, cells: [H("SL"), H("Name", 1), H("Reg. no."), H("SL"), H("Name", 1), H("Reg. no.")] }];
        for (let i = 0; i < half; i++) r.push({ cells: row(i).concat(row(i + half)) });
        B.push({ k: "tbl", cols: [24, 108, 93.65, 24, 108, 93.65], rows: r });
      } else {
        const r = [{ hdr: 1, cells: [H("SL"), H("Name", 1), H("Registration number")] }];
        st.forEach((_, i) => r.push({ cells: row(i) }));
        B.push({ k: "tbl", cols: [40, 261.3, 150], rows: r });
      }
      B.push(gap(6, 0));
    } else {
      B.push(P(val(st[0].name, "Student name").map(r => Object.assign(r, { b: 1 })), { size: 13 }));
      B.push(P([{ t: "Registration No: " }].concat(val(st[0].reg, "Registration number"))));
    }
    B.push(P([{ t: yl }]));
    { const sv = (S.session || "").trim(); B.push(P(sv ? [{ t: "Session: " + sv }] : (ph ? [{ t: "Session: 2021-22", ph: 1 }] : []))); }
    B.push(P(val(S.sdept, "Department name")));
    B.push(gap(10, 2.5));
    const dr = dateRuns(S.date);
    B.push(P([{ t: "Date of Submission: ", b: 1 }].concat(dr || (ph ? [{ t: "Date", ph: 1 }] : [])), { after: 0 }));
    return B;
  }

  /* ---- layout: wrap text, place items, paginate ---- */
  function wrap(runs, size, width) {
    const toks = [];
    runs.forEach(r => {
      const f = r.b ? "B" : "R", sz = r.sup ? size * 0.58 : size, txt = r.caps ? r.t.toUpperCase() : r.t;
      txt.split(/( )/).forEach(w => { if (w !== "") toks.push({ t: w, f, sz, sup: r.sup, ph: r.ph, w: tw(w, f, sz), sp: w === " " }); });
    });
    const lines = [[]]; let x = 0;
    toks.forEach(k => {
      const cur = lines[lines.length - 1];
      if (!k.sp && x + k.w > width && cur.some(q => !q.sp)) { while (cur.length && cur[cur.length - 1].sp) cur.pop(); lines.push([]); x = 0; }
      const L = lines[lines.length - 1];
      if (k.sp && !L.length) return;
      L.push(k); x += k.w;
    });
    lines.forEach(L => { while (L.length && L[L.length - 1].sp) L.pop(); });
    return lines;
  }
  function paraHeight(p, width) { return wrap(p.runs, p.size, width).length * p.size * LH; }
  function emitPara(pg, p, x0, width, y) {
    const lines = wrap(p.runs, p.size, width);
    lines.forEach((L, i) => {
      const lw = L.reduce((a, k) => a + k.w, 0);
      let x = p.align === "c" ? x0 + (width - lw) / 2 : x0;
      const base = y + i * p.size * LH + ASC * p.size;
      let seg = null;
      L.forEach(k => {
        if (seg && seg.f === k.f && seg.sz === k.sz && seg.sup === k.sup && seg.ph === k.ph) { seg.t += k.t; seg.w += k.w; }
        else { if (seg) pg.push(seg); seg = { type: "text", t: k.t, f: k.f, sz: k.sz, sup: k.sup, ph: k.ph, x, y: base - (k.sup ? p.size * 0.33 : 0), w: k.w }; }
        x += k.w;
      });
      if (seg) pg.push(seg);
    });
    return lines.length * p.size * LH;
  }
  function rowInfo(row, cols) {
    let ci = 0, h = 0; const cs = row.cells.map(c => {
      const span = c.span || 1, w = cols.slice(ci, ci + span).reduce((a, b) => a + b, 0), x = cols.slice(0, ci).reduce((a, b) => a + b, 0);
      ci += span; const ch = c.paras.reduce((a, p) => a + paraHeight(p, w - 10), 0); h = Math.max(h, ch + 5); return { c, w, x, ch };
    }); return { cs, h };
  }
  /* Spread leftover page height over the flexible gaps so sections fill the page evenly and the date sits at the bottom. */
  function natural(B) {
    let nat = 0, wsum = 0;
    B.forEach(b => {
      if (b.k === "gap") { nat += b.h; wsum += b.w; }
      else if (b.k === "img") nat += b.h + b.after;
      else if (b.k === "p") nat += (b.runs.length ? paraHeight(b, CW) : b.size * LH) + b.after;
      else b.rows.forEach(r => { nat += rowInfo(r, b.cols).h; });
    });
    return [nat, wsum];
  }
  /* The cover always fits ONE page: shrink text/spacing step by step; for large groups switch to a two-column student list. */
  function fitModel(S, ph) {
    const many = S.students.length > 14, tries = [];
    if (!many) for (let k = 1; k >= 0.75; k -= 0.05) tries.push([k, false]);
    for (let k = 1; k >= 0.55; k -= 0.05) tries.push([k, true]);
    let B;
    for (const [k, c] of tries) { B = model(S, ph, k, c); if (natural(B)[0] <= PH - 56 - TOP) break; }
    return B;
  }
  function resolve(B) {
    const [nat, wsum] = natural(B);
    const free = PH - 56 - TOP - nat;
    if (free <= 0 || !wsum) return B;
    return B.map(b => b.k === "gap" ? { k: "gap", h: b.h + free * b.w / wsum, w: b.w } : b);
  }
  function layoutPages(B, border) {
    lost = false; B = resolve(B);
    const pages = []; let pg, y;
    const newPage = () => { pg = []; pages.push(pg); y = TOP; if (border) pg.push({ type: "rect", x: 24, y: 24, w: PW - 48, h: PH - 48, stroke: NAVY, lw: 1.5 }); };
    const lim = PH - BOT;
    newPage();
    const emitRow = (row, cols, ri) => {
      ri.cs.forEach(q => {
        const x = ML + (CW - cols.reduce((a, b) => a + b, 0)) / 2 + q.x;
        pg.push({ type: "rect", x, y, w: q.w, h: ri.h, stroke: "000000", lw: 0.75, fill: q.c.fill });
        let yy = y + (ri.h - q.ch) / 2;
        q.c.paras.forEach(p => { yy += emitPara(pg, p, x + 5, q.w - 10, yy); });
      });
      y += ri.h;
    };
    B.forEach(b => {
      if (b.k === "gap") { if (y > TOP) y += b.h; }
      else if (b.k === "p") { const hh = b.runs.length ? paraHeight(b, CW) : b.size * LH; if (y + hh > lim && y > TOP) newPage(); emitPara(pg, b, ML, CW, y); y += hh + b.after; }
      else if (b.k === "img") { if (y + b.h > lim && y > TOP) newPage(); pg.push({ type: "img", x: ML + (CW - b.w) / 2, y, w: b.w, h: b.h }); y += b.h + b.after; }
      else {
        let hdr = null;
        b.rows.forEach(r => {
          const ri = rowInfo(r, b.cols);
          if (y + ri.h > lim && y > TOP) { newPage(); if (hdr && !r.hdr) { emitRow(hdr.r, b.cols, hdr.i); } }
          emitRow(r, b.cols, ri); if (r.hdr) hdr = { r, i: ri };
        });
      }
    });
    return pages;
  }

  /* ---- preview (SVG) ---- */
  function svgPage(pg, i, tot) {
    const FF = "'Times New Roman','Liberation Serif',Tinos,Times,serif";
    let s = `<svg class="cv-svg" viewBox="0 0 ${PW} ${PH}" role="img" aria-label="Cover page preview, page ${i + 1} of ${tot}"><rect width="${PW}" height="${PH}" fill="#fff"/>`;
    pg.forEach(it => {
      if (it.type === "rect") s += `<rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" fill="${it.fill ? "#" + it.fill : "none"}" stroke="#${it.stroke}" stroke-width="${it.lw}"/>`;
      else if (it.type === "img") s += `<image x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" href="data:image/jpeg;base64,${COVER_LOGO}"/>`;
      else s += `<text x="${it.x.toFixed(2)}" y="${it.y.toFixed(2)}" font-family="${FF}" font-size="${it.sz}" ${it.f === "B" ? 'font-weight="700"' : ""} fill="${it.ph ? "#9aa5ad" : "#000"}" style="white-space:pre">${esc(it.t)}</text>`;
    });
    return s + "</svg>";
  }

  /* ---- PDF writer ---- */
  function pdfBytes(pages, title) {
    const enc = new TextEncoder(), chunks = [], offs = []; let len = 0;
    const put = x => { const u = typeof x === "string" ? enc.encode(x) : x; chunks.push(u); len += u.length; };
    const obj = (n, body) => { offs[n] = len; put(n + " 0 obj\n"); put(body); put("\nendobj\n"); };
    const latin = s => { const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; };
    const num = n => (+n.toFixed(2)).toString();
    const lit = s => { let o = "("; for (const c of s) { const b = byteOf(c); o += (b === 40 || b === 41 || b === 92) ? "\\" + String.fromCharCode(b) : (b < 127 ? String.fromCharCode(b) : "\\" + b.toString(8).padStart(3, "0")); } return o + ")"; };
    const jpg = Uint8Array.from(atob(COVER_LOGO), c => c.charCodeAt(0));
    const np = pages.length, F1 = 3, F2 = 4, IM = 5, first = 6;
    put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
    obj(2, "<< /Type /Pages /Count " + np + " /Kids [" + pages.map((_, i) => (first + 2 * i + 1) + " 0 R").join(" ") + "] >>");
    obj(F1, "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman /Encoding /WinAnsiEncoding >>");
    obj(F2, "<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>");
    offs[IM] = len; put(IM + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + COVER_LOGO_W + " /Height " + COVER_LOGO_H + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpg.length + " >>\nstream\n"); put(jpg); put("\nendstream\nendobj\n");
    pages.forEach((pg, i) => {
      const hex = h => [0, 2, 4].map(k => num(parseInt(h.substr(k, 2), 16) / 255)).join(" ");
      let c = "";
      pg.forEach(it => {
        if (it.type === "rect") {
          if (it.fill) c += hex(it.fill) + " rg " + num(it.x) + " " + num(PH - it.y - it.h) + " " + num(it.w) + " " + num(it.h) + " re f\n";
          c += hex(it.stroke) + " RG " + num(it.lw) + " w " + num(it.x) + " " + num(PH - it.y - it.h) + " " + num(it.w) + " " + num(it.h) + " re S\n";
        } else if (it.type === "img") c += "q " + num(it.w) + " 0 0 " + num(it.h) + " " + num(it.x) + " " + num(PH - it.y - it.h) + " cm /Im1 Do Q\n";
        else c += "0 g BT /" + (it.f === "B" ? "F2" : "F1") + " " + num(it.sz) + " Tf " + num(it.x) + " " + num(PH - it.y) + " Td " + lit(it.t) + " Tj ET\n";
      });
      const cb = latin(c);
      offs[first + 2 * i] = len; put((first + 2 * i) + " 0 obj\n<< /Length " + cb.length + " >>\nstream\n"); put(cb); put("\nendstream\nendobj\n");
      obj(first + 2 * i + 1, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + PW + " " + PH + "] /Resources << /Font << /F1 " + F1 + " 0 R /F2 " + F2 + " 0 R >> /XObject << /Im1 " + IM + " 0 R >> >> /Contents " + (first + 2 * i) + " 0 R >>");
    });
    const info = first + 2 * np;
    obj(info, "<< /Title " + lit(title) + " /Producer (StatSphere Cover Page) >>");
    const xr = len, total = info + 1;
    put("xref\n0 " + total + "\n0000000000 65535 f \n");
    for (let n = 1; n < total; n++) put(String(offs[n]).padStart(10, "0") + " 00000 n \n");
    put("trailer\n<< /Size " + total + " /Root 1 0 R /Info " + info + " 0 R >>\nstartxref\n" + xr + "\n%%EOF\n");
    const out = new Uint8Array(len); let p = 0; chunks.forEach(u => { out.set(u, p); p += u.length; });
    return out;
  }

  /* ---- DOCX writer ---- */
  const tw20 = pt => Math.round(pt * 20);
  const X = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  function runXml(r, size) {
    const sz = Math.round(size * 2);
    return `<w:r><w:rPr>${r.b ? "<w:b/><w:bCs/>" : ""}${r.caps ? "<w:caps/>" : ""}<w:color w:val="000000"/><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>${r.sup ? '<w:vertAlign w:val="superscript"/>' : ""}</w:rPr><w:t xml:space="preserve">${X(r.t)}</w:t></w:r>`;
  }
  function paraXml(p) {
    const sz = Math.round(p.size * 2);
    return `<w:p><w:pPr><w:spacing w:before="0" w:after="${tw20(p.after)}"/><w:jc w:val="${p.align === "c" ? "center" : "left"}"/><w:rPr><w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr></w:pPr>${p.runs.filter(r => !r.ph).map(r => runXml(r, p.size)).join("")}</w:p>`;
  }
  function tblXml(b) {
    const total = b.cols.reduce((a, c) => a + tw20(c), 0), bd = ["top", "left", "bottom", "right"].map(s => `<w:${s} w:val="single" w:sz="6" w:space="0" w:color="000000"/>`).join("");
    let x = `<w:tbl><w:tblPr><w:tblW w:w="${total}" w:type="dxa"/><w:jc w:val="center"/><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="10" w:type="dxa"/><w:right w:w="10" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${b.cols.map(c => `<w:gridCol w:w="${tw20(c)}"/>`).join("")}</w:tblGrid>`;
    b.rows.forEach(r => {
      let ci = 0;
      x += `<w:tr><w:trPr><w:cantSplit/>${r.hdr ? "<w:tblHeader/>" : ""}<w:jc w:val="center"/></w:trPr>`;
      r.cells.forEach(c => {
        const span = c.span || 1, w = b.cols.slice(ci, ci + span).reduce((a, v) => a + tw20(v), 0); ci += span;
        x += `<w:tc><w:tcPr><w:tcW w:w="${w}" w:type="dxa"/>${span > 1 ? `<w:gridSpan w:val="${span}"/>` : ""}<w:tcBorders>${bd}</w:tcBorders>${c.fill ? `<w:shd w:val="clear" w:color="auto" w:fill="${c.fill}"/>` : ""}<w:tcMar><w:top w:w="50" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:bottom w:w="50" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar><w:vAlign w:val="center"/></w:tcPr>${c.paras.map(paraXml).join("")}</w:tc>`;
      });
      x += "</w:tr>";
    });
    return x + "</w:tbl>";
  }
  function docxFiles(B, border) {
    const NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"';
    const emu = pt => Math.round(pt * 12700);
    const imgXml = b => `<w:p><w:pPr><w:spacing w:before="0" w:after="${tw20(b.after)}"/><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${emu(b.w)}" cy="${emu(b.h)}"/><wp:docPr id="1" name="logo" descr="Shahjalal University of Science and Technology logo"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="logo.jpg"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${emu(b.w)}" cy="${emu(b.h)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
    let body = ""; B = resolve(B);
    B.forEach(b => {
      if (b.k === "tbl") body += tblXml(b);
      else if (b.k === "gap") body += `<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="${tw20(b.h)}" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr></w:p>`;
      else body += b.k === "img" ? imgXml(b) : paraXml(b);
    });
    const bdr = border ? `<w:pgBorders w:offsetFrom="page">${["top", "left", "bottom", "right"].map(s => `<w:${s} w:val="single" w:sz="12" w:space="24" w:color="${NAVY}"/>`).join("")}</w:pgBorders>` : "";
    const doc = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ${NS}><w:body>${body}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1000" w:right="1440" w:bottom="630" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>${bdr}</w:sectPr></w:body></w:document>`;
    const H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    return [
      ["[Content_Types].xml", H + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="jpg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>'],
      ["_rels/.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'],
      ["word/document.xml", doc],
      ["word/_rels/document.xml.rels", H + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.jpg"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ["word/styles.xml", H + '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:eastAsia="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style></w:styles>'],
      ["word/media/logo.jpg", Uint8Array.from(atob(COVER_LOGO), c => c.charCodeAt(0))]
    ];
  }
  const CRCT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRCT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {
    const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
    const u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
    files.forEach(([name, data]) => {
      const nb = enc.encode(name), d = typeof data === "string" ? enc.encode(data) : data, crc = crc32(d);
      const common = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(d.length), ...u32(d.length), ...u16(nb.length), ...u16(0)];
      parts.push(Uint8Array.from([0x50, 0x4b, 3, 4, ...common]), nb, d);
      cen.push([Uint8Array.from([0x50, 0x4b, 1, 2, ...u16(20), ...common, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nb]);
      off += 30 + nb.length + d.length;
    });
    let cl = 0; cen.forEach(([h, nb]) => { parts.push(h, nb); cl += h.length + nb.length; });
    parts.push(Uint8Array.from([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cl), ...u32(off), 0, 0]));
    return new Blob(parts, { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function download(blob, name) {
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /* ---- page ---- */
  window.coverPage = { model, fitModel, layoutPages, pdfBytes, docxFiles, zip, DEF };
  window.cover = function () {
    const app = document.getElementById("app");
    let S = DEF();
    try { const o = JSON.parse(localStorage.getItem(KEY) || "null"); if (o) { S = Object.assign(S, o); if (!Array.isArray(S.teachers) || !S.teachers.length) S.teachers = DEF().teachers; if (!Array.isArray(S.students) || !S.students.length) S.students = DEF().students; } } catch (e) {}
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
    const sel = (id, arr, v) => `<select id="${id}" class="cv-in">${arr.map(o => `<option ${o === v ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`;
    const tlist = () => `<div id="cvT">${S.teachers.map((t, i) => `<div class="cv-box"><div class="cv-row"><label class="cv-l">Teacher ${S.teachers.length > 1 ? i + 1 : ""} name<input class="cv-in" data-t="${i}" data-k="name" value="${esc(t.name)}" placeholder="e.g. Dr. Mohammad Shahidul Islam" autocomplete="off"></label>${S.teachers.length > 1 ? `<button type="button" class="cv-x" data-rt="${i}" aria-label="Remove teacher ${i + 1}">×</button>` : ""}</div>
        <label class="cv-l">Designation and affiliation <small>(one line each)</small><textarea class="cv-in" rows="3" data-t="${i}" data-k="aff">${esc(t.aff)}</textarea></label></div>`).join("")}
      ${S.teachers.length < 4 ? '<button type="button" class="btn alt cv-add" id="cvAddT">+ Add another teacher</button>' : ""}</div>`;
    const slist = () => `<div id="cvS">${S.students.map((s, i) => `<div class="cv-row"><label class="cv-l cv-g">${i === 0 ? "Student name" : "Student " + (i + 1)}<input class="cv-in" data-s="${i}" data-k="name" value="${esc(s.name)}" placeholder="Full name" autocomplete="off"></label><label class="cv-l cv-g">Registration number<input class="cv-in" data-s="${i}" data-k="reg" value="${esc(s.reg)}" inputmode="numeric" placeholder="e.g. 2022134075" autocomplete="off"></label>${S.students.length > 1 ? `<button type="button" class="cv-x" data-rs="${i}" aria-label="Remove student ${i + 1}">×</button>` : ""}</div>`).join("")}
      ${S.students.length < 40 ? '<button type="button" class="btn alt cv-add" id="cvAddS">+ Add another student (group)</button>' : ""}
      ${S.students.length > 1 ? `<label class="cv-l">Group name / number <small>(optional)</small><input class="cv-in" id="cvGroup" value="${esc(S.group)}" placeholder="e.g. Group 06"></label>` : '<p class="cv-hint">One student prints as plain lines. Add more students and the cover switches to a group table, like the sample.</p>'}</div>`;
    app.innerHTML = `<h1>${typeof navIco === "function" && navIco("cover") ? navIco("cover") : "📄"} Cover Page</h1>
      <p>Fill in the form and your assignment cover page appears next to the form (below it on phones). Download it as <b>DOCX</b> (editable in Word) or <b>PDF</b>. Everything stays on your device.</p>
      <div class="cv-wrap"><form class="panel cv-form" id="cvForm" onsubmit="return false">
        <div class="cv-seg" role="radiogroup" aria-label="Page border"><button type="button" role="radio" data-b="1" aria-checked="${S.border}" class="${S.border ? "on" : ""}">▣ With border</button><button type="button" role="radio" data-b="0" aria-checked="${!S.border}" class="${S.border ? "" : "on"}">▢ Without border</button></div>
        <h3>University</h3>
        <label class="cv-l">University name<input class="cv-in" data-f="univ" value="${esc(S.univ)}"></label>
        <p class="cv-hint">The SUST logo is added automatically below the university name.</p>
        <label class="cv-l">Department name<input class="cv-in" data-f="dept" value="${esc(S.dept)}"></label>
        <h3>Assignment</h3>
        <label class="cv-l">Title line<select class="cv-in" data-f="prefix">${PREFIXES.map(p => `<option ${p === S.prefix ? "selected" : ""}>${p}</option>`).join("")}</select></label>
        <label class="cv-l">Topic<input class="cv-in" data-f="topic" value="${esc(S.topic)}" placeholder="Topic of your assignment"></label>
        <div class="cv-row"><label class="cv-l cv-g">Course code<input class="cv-in" data-f="code" value="${esc(S.code)}" placeholder="e.g. STA 0542 3259"></label><label class="cv-l cv-g">Course name<input class="cv-in" data-f="cname" value="${esc(S.cname)}" placeholder="e.g. Field Work"></label></div>
        <h3>Submitted to</h3><div id="cvTL">${tlist()}</div>
        <h3>Submitted by</h3><div id="cvSL">${slist()}</div>
        <div class="cv-row"><label class="cv-l cv-g">Year${sel("cvYear", YEARS, S.year)}</label><label class="cv-l cv-g">Semester${sel("cvSem", SEMS, S.sem)}</label></div>
        <label class="cv-l">Session<input class="cv-in" data-f="session" value="${esc(S.session)}" placeholder="e.g. 2021-22" autocomplete="off"></label>
        <label class="cv-l">Student department<input class="cv-in" data-f="sdept" value="${esc(S.sdept)}"></label>
        <label class="cv-l">Date of submission<input class="cv-in" type="date" data-f="date" value="${esc(S.date)}"></label>
        <div class="cv-act"><button type="button" class="btn" id="cvDocx">⬇ Download DOCX</button><button type="button" class="btn" id="cvPdf">⬇ Download PDF</button><button type="button" class="btn alt" id="cvReset">Reset form</button></div>
        <p class="cv-hint" id="cvNote" role="status"></p>
      </form>
      <div class="cv-prev"><div class="cv-pages" id="cvPrev" aria-live="polite"></div></div></div>`;
    const prev = document.getElementById("cvPrev"), note = document.getElementById("cvNote");
    let raf = 0;
    const build = ph => { const B = fitModel(S, ph); return { B, pages: layoutPages(B, S.border) }; };
    function draw() {
      raf = 0; const r = build(true);
      prev.innerHTML = r.pages.map((pg, i) => `<div class="cv-pg">${svgPage(pg, i, r.pages.length)}</div>`).join("");
      const bad = lost; build(false);
      note.textContent = (bad ? "Some characters (for example Bangla) can't be shown in the PDF, which uses English letters only. Use the DOCX for those. " : "");
    }
    const upd = () => { save(); if (!raf) raf = requestAnimationFrame(draw); };
    const form = document.getElementById("cvForm");
    form.addEventListener("input", e => {
      const t = e.target;
      if (t.dataset.f) S[t.dataset.f] = t.value;
      else if (t.dataset.t !== undefined) S.teachers[+t.dataset.t][t.dataset.k] = t.value;
      else if (t.dataset.s !== undefined) S.students[+t.dataset.s][t.dataset.k] = t.value;
      else if (t.id === "cvGroup") S.group = t.value;
      else if (t.id === "cvYear") S.year = t.value;
      else if (t.id === "cvSem") S.sem = t.value;
      upd();
    });
    form.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.b !== undefined) { S.border = b.dataset.b === "1"; form.querySelectorAll(".cv-seg button").forEach(x => { const on = (x.dataset.b === "1") === S.border; x.classList.toggle("on", on); x.setAttribute("aria-checked", on); }); return upd(); }
      let redo = true;
      if (b.id === "cvAddT") S.teachers.push({ name: "", aff: "Professor\nDepartment of Statistics\nShahjalal University of Science and Technology" });
      else if (b.dataset.rt !== undefined) S.teachers.splice(+b.dataset.rt, 1);
      else if (b.id === "cvAddS") S.students.push({ name: "", reg: "" });
      else if (b.dataset.rs !== undefined) S.students.splice(+b.dataset.rs, 1);
      else redo = false;
      if (redo) { document.getElementById("cvTL").innerHTML = tlist(); document.getElementById("cvSL").innerHTML = slist(); upd(); }
    });
    const stamp = () => (S.code || "cover").trim().replace(/[^\w\-]+/g, "_");
    document.getElementById("cvDocx").onclick = () => { const B = fitModel(S, false); download(zip(docxFiles(B, S.border)), "Cover_Page_" + stamp() + ".docx"); };
    document.getElementById("cvPdf").onclick = () => { const r = build(false); download(new Blob([pdfBytes(r.pages, (S.prefix + " " + S.topic).trim())], { type: "application/pdf" }), "Cover_Page_" + stamp() + ".pdf"); };
    document.getElementById("cvReset").onclick = () => { try { localStorage.removeItem(KEY); } catch (e) {} cover(); };
    draw();
  };
})();
