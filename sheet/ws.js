/* เครื่องมือกลางของระบบใบงาน (30 ธ.ค. 2569)
 * เพิ่มใบงานใหม่: สร้างไฟล์ <วิชา>/<ชื่อ>.js เรียก WS.add({...}) แล้วเพิ่ม <script> ใน index.html + ชื่อไฟล์ใน sw.js
 * ใบงานหนึ่งเรื่องมี 4 ชุด (ก ข ค ง) ตัวเลขต่างกัน แต่โครงข้อเหมือนกัน · เฉลยคำนวณจากโจทย์ในโค้ดเดียวกัน
 */
(function (G) {
  const LIST = [], SETS = ['ก', 'ข', 'ค', 'ง'];
  /* ---------- สุ่มแบบคงที่: เรื่องเดียวกัน ชุดเดียวกัน ได้โจทย์เดิมทุกครั้ง ---------- */
  function rng(s) {
    let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); }
    const r = () => { h = (h + 0x6D2B79F5) | 0; let t = Math.imul(h ^ (h >>> 15), 1 | h); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const R = { int: (a, b) => a + Math.floor(r() * (b - a + 1)), pick: a => a[Math.floor(r() * a.length)],
      shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
      // สุ่มจนกว่าจะผ่านเงื่อนไข
      until: (f, ok) => { for (let i = 0; i < 5000; i++) { const v = f(); if (ok(v)) return v; } throw new Error('สุ่มไม่ผ่านเงื่อนไข'); } };
    return R;
  }
  /* ---------- เอกนาม/พหุนาม: พจน์ = [ตัวเศษ, ตัวส่วน, ตัวแปรตามที่เขียน เช่น 'x2y'] ---------- */
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const key = v => (v.match(/[a-z]\d*/g) || []).sort().join('');
  const deg = v => (v.match(/[a-z]\d*/g) || []).reduce((s, x) => s + (+x.slice(1) || 1), 0);
  function sum(ts) {   // รวมพจน์ที่คล้ายกัน
    const m = new Map();
    ts.forEach(([n, d, v]) => { const k = key(v), o = m.get(k) || [0, 1, k]; let a = o[0] * d + n * o[1], b = o[1] * d; const g = gcd(a, b) || 1; m.set(k, [a / g, b / g, k]); });
    return [...m.values()].filter(t => t[0]).sort((a, b) => deg(b[2]) - deg(a[2]) || (a[2] < b[2] ? -1 : 1));
  }
  const neg = ts => ts.map(([n, d, v]) => [-n, d, v]);
  const vtex = v => (v.match(/[a-z]\d*/g) || []).map(x => x[0] + (x.length > 1 ? '^{' + x.slice(1) + '}' : '')).join('');
  function term(t) {   // ไม่มีเครื่องหมายบวกนำหน้า
    const [n, d, v] = t, a = Math.abs(n), s = n < 0 ? '-' : '';
    return s + (d !== 1 ? '\\frac{' + a + '}{' + d + '}' : (a === 1 && v ? '' : a)) + vtex(v);
  }
  const poly = ts => ts.length ? ts.map((t, i) => i && t[0] > 0 ? '+' + term(t) : term(t)).join('') : '0';
  const par = t => t[0] < 0 ? '(' + term(t) + ')' : term(t);
  /* ---------- แสดงสูตร: $...$ ---------- */
  function math(s) {
    let i = 0, out = '', prev = '';
    const grp = () => { let d = 0, j = i; do { if (s[j] === '{') d++; if (s[j] === '}') d--; j++; } while (d); const g = s.slice(i + 1, j - 1); i = j; return g; };
    while (i < s.length) {
      const c = s[i];
      if (s.startsWith('\\frac', i)) { i += 5; const a = grp(), b = grp(); out += '<span class="fr"><span>' + math(a) + '</span><span>' + math(b) + '</span></span>'; prev = 'x'; }
      else if (s.startsWith('\\box', i)) { i += 4; out += '<span class="bx"></span>'; prev = 'x'; }
      else if (c === '^') { i++; out += '<sup>' + math(grp()) + '</sup>'; prev = 'x'; }
      else if ('+-='.includes(c)) { i++; const bin = c === '=' || /[\w)]/.test(prev); out += bin ? '<span class="op">' + (c === '-' ? '−' : c) + '</span>' : (c === '-' ? '−' : c); prev = c; }
      else if (/[a-zA-Z]/.test(c)) { i++; out += '<i>' + c + '</i>'; prev = c; }
      else if (c === ' ') i++;
      else { i++; out += c; prev = c; }
    }
    return out;
  }
  const MARK = d => '<svg class="mk" viewBox="0 0 20 20"><path d="' + d + '"/></svg>', OK = MARK('M3 11l5 5L17 4'), NO = MARK('M4 4l12 12M16 4L4 16');
  const tx = s => String(s).replace(/✓/g, OK).replace(/✗/g, NO).replace(/\$([^$]+)\$/g, (_, m) => '<span class="m">' + math(m) + '</span>');
  /* ---------- หน้ากระดาษ A4 ---------- */
  function build(w, set) { return w.make(rng(w.id + (w.v || '') + '|' + set)); }
  function total(D) { return D.pages.flat().reduce((s, p) => s + p.items.length * p.pt, 0); }
  function head(w, set, D, no, of) {
    if (no > 1) return '<div class="hd2"><span>' + w.t + ' <b>ชุด ' + set + '</b></span><span>ชื่อ <u style="width:62mm"></u> เลขที่ <u style="width:12mm"></u></span></div>';
    return '<div class="hd"><img src="../icons/logo.png" alt=""><div class="ti"><small>ใบงาน วิชา' + w.s + ' · ' + w.g + '</small><b>' + w.t + '</b></div>' +
      '<div class="sc"><span>ชุด ' + set + '</span><div>ได้ <u></u> / ' + total(D) + '</div></div></div>' +
      '<div class="nm"><span class="gr">ชื่อ <u></u></span><span>ชั้น <u style="width:18mm"></u></span><span>เลขที่ <u style="width:13mm"></u></span><span>วันที่ <u style="width:36mm"></u></span></div>';
  }
  function pages(w, set) {   // ใบงานสำหรับนักเรียน
    const D = build(w, set); let part = 0;
    return D.pages.map((ps, i) => '<div class="a4">' + head(w, set, D, i + 1, D.pages.length) +
      (i === 0 && D.review ? '<div class="rv"><b>ทบทวน</b>' + D.review.map(x => '<div>' + tx(x) + '</div>').join('') + '</div>' : '') +
      ps.map(p => {
        const c = p.cols || 2, n = Math.ceil(p.items.length / c); part++;
        return '<section style="flex:' + (n * p.h) + ' 1 0"><h4><b>ตอนที่ ' + part + '</b> ' + tx(p.t) + ' <small>(ข้อละ ' + p.pt + ' คะแนน)</small></h4>' +
          '<ol class="' + (p.k || '') + '" style="grid-template-columns:repeat(' + c + ',1fr)">' +
          p.items.map((q, j) => '<li' + (q.fig ? ' class="wf"' : '') + '><span class="n">' + (j + 1) + '.</span><div class="q">' + tx(q.q) +
            (p.k === 'eq' ? ' <span class="m"><span class="op">=</span></span><u class="an"></u>' : '') + '</div>' + (q.fig || '') +
            (p.lines ? '<div class="ln">' + '<i></i>'.repeat(p.lines) + '</div>' : '') + '</li>').join('') + '</ol></section>';
      }).join('') +
      '<div class="ft"><span>โรงเรียนบ้านห้วยสะแก</span><span>หน้า ' + (i + 1) + '/' + D.pages.length + '</span></div></div>');
  }
  function keyPage(w, set) {   // เฉลย 1 หน้า
    const D = build(w, set);
    return '<div class="a4 key"><div class="hd"><img src="../icons/logo.png" alt=""><div class="ti"><small>เฉลยสำหรับครู · ' + w.s + ' · ' + w.g + '</small><b>' + w.t + '</b></div><div class="sc"><span>ชุด ' + set + '</span><div>เต็ม ' + total(D) + '</div></div></div>' +
      D.pages.flat().map((p, i) => '<section><h4><b>ตอนที่ ' + (i + 1) + '</b> <small>(ข้อละ ' + p.pt + ' คะแนน)</small></h4><ol style="grid-template-columns:repeat(' + (p.kc || 2) + ',1fr)">' +
        p.items.map((q, j) => '<li><span class="n">' + (j + 1) + '.</span><div class="q">' + tx(q.a) + '</div></li>').join('') + '</ol></section>').join('') +
      '<div class="ft"><span>โรงเรียนบ้านห้วยสะแก</span><span>เฉลย ชุด ' + set + '</span></div></div>';
  }
  G.WS = { LIST, SETS, add: w => LIST.push(w), rng, sum, neg, term, poly, par, math, tx, build, total, pages, keyPage };
})(typeof window !== 'undefined' ? window : globalThis);
