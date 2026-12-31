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
      else if ('+-=×÷<>≤≥'.includes(c)) { i++; const bin = '=×÷<>≤≥'.includes(c) || /[\w)]/.test(prev); out += bin ? '<span class="op">' + (c === '-' ? '−' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c) + '</span>' : (c === '-' ? '−' : c); prev = c; }
      else if (/[a-zA-Z]/.test(c)) { i++; out += '<i>' + c + '</i>'; prev = c; }
      else if (c === ' ') i++;
      else { i++; out += c; prev = c; }
    }
    return out;
  }
  const MARK = d => '<svg class="mk" viewBox="0 0 20 20"><path d="' + d + '"/></svg>', OK = MARK('M3 11l5 5L17 4'), NO = MARK('M4 4l12 12M16 4L4 16');
  const EM = /(?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic}[\ufe0f\u{1F3FB}-\u{1F3FF}]*(?:\u200d\p{Extended_Pictographic}[\ufe0f\u{1F3FB}-\u{1F3FF}]*)*)/gu;   // อีโมจิ = ภาพ pic/<รหัส>.svg (scene.js)
  const tx = s => String(s).replace(/_{3,}/g, m => '<u class="bl" style="width:' + m.length * 4 + 'mm"></u>').replace(/✓/g, OK).replace(/✗/g, NO).replace(/\$([^$]+)\$/g, (_, m) => '<span class="m">' + math(m) + '</span>').replace(EM, m => WS.img(m));
  /* ---------- หน้ากระดาษ A4 ---------- */
  /* ---------- ตัวช่วยเขียนโจทย์แบบคลังข้อ (วิชาที่ไม่ใช่การคำนวณ) ----------
   * mc ข้อละ [โจทย์, ตัวเลือกถูก, ผิด, ผิด, ผิด] · match/an ข้อละ [โจทย์, คำตอบ] · ck ข้อละ [โจทย์, 1/0]
   * sort {หัวตาราง: [คำ..]} · open [[โจทย์, แนวคำตอบ]] · hide = ข้อที่ช่องตอบอยู่ในรูป/ตาราง (pre) */
  const AB = [...'กขคงจฉชซฌญฎฏฐฑฒ'];
  function kit(w, set, R, ord) {
    const si = SETS.indexOf(set); let k = 0;
    let take = (pool, n) => { const a = rng(w.id + '|คลัง' + (k++)).shuffle(pool); n = Math.min(n, a.length); return R.shuffle(Array.from({ length: n }, (_, i) => a[(si * n + i) % a.length])); };
    if (ord) take = p => p.slice();
    const P = (t, pt, items, o) => Object.assign({ t, pt, items, auto: 1 }, o);
    return { take, si, get keep() { return kit(w, set, R, 1); },
      mc: (t, pool, n, o) => P(t, 1, take(pool, n).map(([q, ...c]) => { const s = o && o.keep ? c : R.shuffle(c); return { q, c: s, a: AB[s.indexOf(c[0])] + '. ' + c[0] }; }), Object.assign({ k: 'mc', cols: 1 }, o)),
      an: (t, pool, n, o) => P(t, 1, take(pool, n).map(([q, a]) => ({ q, a })), Object.assign({ k: 'an' }, o)),
      fill: (t, pool, n, o) => P(t, 1, take(pool, n).map(([q, a]) => ({ q, a })), Object.assign({ cols: 1 }, o)),
      ck: (t, pool, n, o) => P(t, 1, take(pool, n).map(([q, y]) => ({ q, a: y ? '✓' : '✗' })), Object.assign({ k: 'ck', cols: 1, kc: 10 }, o)),
      match: (t, pool, n, o) => { const x = take(pool, n), rest = pool.filter(p => !x.includes(p) && !x.some(z => z[1] === p[1])), ex = R.shuffle(rest).slice(0, (o && o.extra) || 0), ro = R.shuffle([...new Set(x.concat(ex).map(z => z[1]))]);
        return P(t, 1, x.map(([q, a]) => ({ q, a: AB[ro.indexOf(a)] + '. ' + a })), Object.assign({ k: 'match', right: ro }, o)); },
      sort: (t, G, n, o) => { const hs = Object.keys(G), it = hs.flatMap(h => take(G[h], n).map(q => ({ q, h }))); return P(t, 1, R.shuffle(it).map(x => ({ q: x.q, a: x.h })), Object.assign({ k: 'sort', heads: hs }, o)); },
      open: (t, qs, lines, pt, o) => P(t, pt, qs.map(([q, a]) => ({ q, a: a || 'พิจารณาตามคำตอบของนักเรียน' })), Object.assign({ cols: 1, kc: 1, lines }, o)),
      hide: (t, pre, ans, o) => P(t, 1, ans.map(a => ({ q: '', a })), Object.assign({ k: 'hide', pre }, o)),
      raw: (t, pre, o) => P(t, 0, [], Object.assign({ k: 'hide', pre }, o)) };
  }
  function build(w, set) { const R = rng(w.id + (w.v || '') + '|' + set); return picq(w, w.make(R, kit(w, set, R), SETS.indexOf(set))); }
  /* ตอน "ดูภาพแล้วตอบ" (data/picq.js) ต่อท้ายหน้าสุดท้าย ไม่ใช้ตัวสุ่มของใบงาน โจทย์เดิมจึงไม่เปลี่ยน */
  let PQ;
  function picq(w, D) {
    if (!WS.fig) return D;
    if (!PQ) { PQ = {}; (WS.PICQ || '').trim().split('\n').forEach(l => { const [i, t, b] = l.split('|'); PQ[i] = [t, b]; }); }
    const x = PQ[w.id]; if (!x) return D;
    const p1 = x[0][0] === '1', bank = /^1?\+/.test(x[0]), t = x[0].replace(/^1?\+?/, ''), g = x[1].match(/^@(\w+)(?::(\d+))? (.+)$/), it = g ? g[3].split(',').map(a => ['', a]) : x[1].split(';').map(a => { const i = a.lastIndexOf('='); return [a.slice(0, i), a.slice(i + 1)]; });
    const box = bank ? '<div class="wb">' + rng(w.id + '|ภาพ').shuffle(it.map(a => a[1].replace(/ \(.*/, ''))).map(a => '<span>' + a + '</span>').join('') + '</div>' : '';
    const cell = q => q[0] === '#' ? WS.mini(q.slice(1)) : WS.split(q).map(e => WS.img(e, 'gi')).join('');
    const mx = Math.max(...it.map(a => len(a[1].replace(/ \(.*/, '')))), wide = it.some(a => WS.split(a[0]).length > 2), c = mx > 17 ? 1 : wide || mx > 12 ? 2 : it.length > 6 ? 4 : it.length === 4 ? 4 : it.length === 5 ? 5 : 3;
    const pre = box + (g ? '<div class="gf"' + (g[2] ? ' style="--w:' + g[2] + 'mm"' : '') + '>' + WS.fig(g[1]) + '<ol>' + it.map((a, i) => '<li><span class="n">' + (i + 1) + '.</span><u></u></li>').join('') + '</ol></div>'
      : '<div class="pg' + (c < 3 ? ' w' : '') + '" style="grid-template-columns:repeat(' + c + ',1fr)">' + it.map((a, i) => '<div><span class="n">' + (i + 1) + '.</span><span class="gs">' + cell(a[0]) + '</span><u></u></div>').join('') + '</div>');
    const P = { t: (/^[A-Z]/.test(t) ? '' : 'ดูภาพแล้ว') + t, pt: 1, auto: 1, k: 'hide', pre, items: it.map(a => ({ q: '', a: a[1] })), kc: 2, g: 1 };
    return Object.assign({}, D, { pages: D.pages.map((p, i) => i === (p1 ? 0 : D.pages.length - 1) ? p.concat([P]) : p) });
  }
  /* ภาพหน้าคำ (data/pics.js WS.DIC): ใส่เมื่อเกินครึ่งของชุดคำมีภาพ (ตัวเลือกต้องมีครบทุกตัว) · ไม่ใส่วิชาภาษาอังกฤษ/คณิต และข้อที่ถามจากภาพหรือสี เพราะภาพจะบอกคำตอบ */
  function deco(w, p) {
    const D = WS.DIC, HAS = x => /\p{Extended_Pictographic}/u.test(x); if (!D || w.nopic || /คณิต|ต่างประเทศ/.test(w.s) || HAS(p.t)) return p;
    const f = x => D[String(x).trim()] ? (/สังคม/.test(w.s) && x.trim() === 'ตา' ? '👴' : D[x.trim()]) + ' ' + x : x, on = (a, r) => a.length > 1 && !a.some(HAS) && a.filter(x => D[String(x).trim()]).length >= a.length * r;
    const askPic = x => /ภาพ|รูป|สี|วาด/.test(x);
    if (p.k === 'sort') { if (askPic(p.t + p.heads.join()) || !on(p.items.map(q => q.q), .5)) return p; return Object.assign({}, p, { items: p.items.map(q => Object.assign({}, q, { q: f(q.q) })) }); }
    if (p.k === 'match' && !askPic(p.t)) { const L = on(p.items.map(q => q.q), .5), r = !p.items.some(q => HAS(q.q)) && on(p.right, .99); return L || r ? Object.assign({}, p, { items: L ? p.items.map(q => Object.assign({}, q, { q: f(q.q) })) : p.items, right: r && !L ? p.right.map(f) : p.right }) : p; }
    if (p.k === 'an' && !askPic(p.t)) return on(p.items.map(q => q.q), .5) ? Object.assign({}, p, { items: p.items.map(q => Object.assign({}, q, { q: f(q.q) })) }) : p;
    if (p.k === 'mc') return Object.assign({}, p, { items: p.items.map(q => q.c && !HAS(q.q) && !askPic(q.q + p.t) && on(q.c, 1) ? Object.assign({}, q, { c: q.c.map(f) }) : q) });
    return p;
  }
  /* ภาพท้ายโจทย์: หาคำที่มีภาพในประโยคโจทย์ (ตัดคำไทยด้วย Intl.Segmenter) ใส่ภาพชิดขวา ภาพละครั้งต่อหน้า เป็นคำที่อยู่ในโจทย์อยู่แล้วจึงไม่บอกคำตอบ */
  const SEG = G.Intl && Intl.Segmenter ? new Intl.Segmenter('th', { granularity: 'word' }) : 0;
  const NOT = new Set('ตา มือ วัด ปู แพ ใบ ดอก ลม ฝรั่ง ขา ไม้ ผม น้ำ แก้ว ส้ม เนย เขา ไฟ เดิน นอน ปาก บัว หิน เสือ'.split(' '));
  function side(w, p, q, used) {
    const D = WS.DIC, t = String(q.q); if (!D || !SEG || w.nopic || q.fig || !/^(mc|ck|)$/.test(p.k || '') || /\p{Extended_Pictographic}|<|ภาพ|รูป/u.test(t + p.t)) return '';
    const en = /ต่างประเทศ/.test(w.s); if (en && t.split(' ').length < 4 || t.length < 9 || len(t) * (w.big ? 2.8 : 2.4) > 182 / (p.cols || (p.k === '' || !p.k ? 2 : 1)) - (p.k === 'ck' ? 32 : 22)) return '';   // โจทย์ยาวเต็มบรรทัดไม่ใส่ จะได้ไม่ตัดบรรทัดเพิ่ม
    for (const x of SEG.segment(en ? t.toLowerCase() : t.replace(/ผืนผ้า|ขนมเปียกปูน|แม่น้ำ|เซลล์ไฟฟ้า|นิ้วหัวแม่มือ|แม่สี|แม่เหล็ก|แม่ไก่|บ้านเรือน/g, ' '))) { const k = x.segment, e = en ? (WS.DICE || {})[k] || (WS.DICE || {})[k.replace(/s$/, '')] : NOT.has(k) ? 0 : D[k] || (WS.DIC2 || {})[k]; if (e && !used.has(e)) { used.add(e); return WS.img(e, 'sd'); } }
    return '';
  }
  const setsOf = w => SETS.slice(0, w.n || 4);
  const len = s => String(s).replace(/<[^>]+>|\$|[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e{}^\\]/g, '').length;
  function total(D) { return D.pages.flat().reduce((s, p) => s + p.items.length * p.pt, 0); }
  function head(w, set, D, no, of) {
    if (no > 1) return '<div class="hd2"><span>' + w.t + (total(D) ? ' <b>ชุด ' + set + '</b>' : '') + banner(w, no - 1, 1) + '</span><span>ชื่อ <u style="width:62mm"></u> เลขที่ <u style="width:12mm"></u></span></div>';
    return '<div class="hd"><img src="../icons/logo.png" alt=""><div class="ti"><small>ใบงาน ' + (/^กิจกรรม/.test(w.s) ? '' : 'วิชา') + w.s + ' · ' + w.g + '</small><b>' + w.t + '</b></div>' + banner(w, 0, 1) +
      (total(D) ? '<div class="sc"><span>ชุด ' + set + '</span><div>ได้ <u></u> / ' + total(D) + '</div></div>' : '') + '</div>' +
      '<div class="nm"><span class="gr">ชื่อ <u></u></span><span>ชั้น <u style="width:18mm"></u></span><span>เลขที่ <u style="width:13mm"></u></span><span>วันที่ <u style="width:36mm"></u></span></div>';
  }
  let SC;   // ฉากภาพประกอบ: เรื่อง/ภาพอยู่ใน data/pics.js · ความสูง (มม.) ต่อหน้าอยู่ใน WS.SH สร้างจาก qa/free.js
  const hOf = (w, i) => ((WS.SH || {})[w.id] || [])[i];
  function banner(w, i, mini) {
    const h = hOf(w, i); if (!WS.scene || h == null || !h !== !!mini) return '';
    if (!SC) { SC = {}; (WS.SCN || '').trim().split('\n').forEach(l => { const k = l.indexOf(' '); SC[l.slice(0, k)] = l.slice(k + 1).split(' | '); }); }
    const m = ((SC[w.id] || [])[i] || '').match(/^([a-z]+)(?:\[([^\]]*)\])? (.+)$/); if (!m) return '';
    if (mini) return '<span class="hp">' + WS.split(m[3]).slice(0, 4).map(e => WS.img(e, 'he')).join('') + '</span>';   // หน้าที่เต็มแล้ว ใส่ภาพในหัวกระดาษแทนฉาก
    return WS.scene(m[1], WS.split(m[3]), h, 182, m[2] === '$' ? (/คณิต/.test(w.s) ? 'x² + 2x' : 'ก ข ค') : m[2]);
  }
  function pages(w, set) {   // ใบงานสำหรับนักเรียน
    const D = build(w, set); let part = 0, used;
    return D.pages.map((ps, i) => (used = new Set()) && '<div class="a4' + (w.big ? ' big' : '') + '">' + head(w, set, D, i + 1, D.pages.length) + banner(w, i) +
      (i === 0 && D.review ? '<div class="rv"><b>ทบทวน</b>' + D.review.map(x => '<div>' + tx(x) + '</div>').join('') + '</div>' : '') +
      ps.map(p => {
        p = deco(w, p); const c = p.cols || 2, n = Math.ceil(p.items.length / c); part++;
        const pts = p.pt ? ' <small>(ข้อละ ' + p.pt + ' คะแนน)</small>' : '';
        const h4 = '<h4><b>ตอนที่ ' + part + '</b> ' + tx(p.t) + pts + '</h4>' + (p.box ? '<div class="wb">' + p.box.map(x => '<span>' + tx(x) + '</span>').join('') + '</div>' : '') + (p.pre || '');
        const sec = x => '<section style="flex:' + (p.auto ? (p.g || n + (p.lines || 0)) + ' 0 auto' : n * p.h + ' 1 0') + '">' + h4 + x + '</section>';
        if (p.k === 'hide') return sec('');
        if (p.k === 'sort') return sec('<div class="wb">' + p.items.map(q => '<span>' + tx(q.q) + '</span>').join('') + '</div><table class="tb so"><thead><tr>' + p.heads.map(h => '<th>' + tx(h) + '</th>').join('') + '</tr></thead><tbody><tr style="height:' + (p.th || Math.ceil(p.items.length / p.heads.length) * 8 + 4) + 'mm">' + '<td></td>'.repeat(p.heads.length) + '</tr></tbody></table>');
        if (p.k === 'match') return sec('<div class="mt"><ol class="ck" style="grid-template-columns:1fr">' + p.items.map((q, j) => '<li><span class="n">' + (j + 1) + '.</span><div class="q">' + tx(q.q) + '</div></li>').join('') + '</ol><ol style="grid-template-columns:1fr">' + p.right.map((x, j) => '<li><span class="n">' + AB[j] + '.</span><div class="q">' + tx(x) + '</div></li>').join('') + '</ol></div>');
        const ccOf = q => { const need = Math.max(...q.c.map(len)) * (w.big ? 3 : 2.5) + (w.big ? 10 : q.c.length === 3 ? 7 : 9), wd = 182 / c - 9; if (q.c.length === 3) return need * 3 <= wd ? 3 : 1; return need * 4 <= wd ? 4 : need * 2 <= wd ? 2 : 1; };
        return sec('<ol class="' + (p.k || '') + '" style="grid-template-columns:repeat(' + c + ',1fr)">' +
          p.items.map((q, j) => '<li' + (q.fig ? ' class="wf"' : '') + '><span class="n">' + (j + 1) + '.</span><div class="q">' + side(w, p, q, used) + (p.k === 'an' ? '<span>' + tx(q.q) + '</span>' : tx(q.q)) +
            (p.k === 'eq' ? ' <span class="m"><span class="op">=</span></span><u class="an"></u>' : p.k === 'an' ? ' <u class="an"></u>' : '') +
            (q.c ? '<div class="cc" style="grid-template-columns:repeat(' + ccOf(q) + ',1fr)">' + q.c.map((x, m) => '<span>' + AB[m] + '. ' + tx(x) + '</span>').join('') + '</div>' : '') + '</div>' + (q.fig || '') +
            (p.lines ? '<div class="ln' + (p.draw || /^วาด/.test(q.q) ? ' bx' : '') + '">' + '<i></i>'.repeat(p.lines) + '</div>' : '') + '</li>').join('') + '</ol>');
      }).join('') +
      '<div class="ft"><span>โรงเรียนบ้านห้วยสะแก</span><span>หน้า ' + (i + 1) + '/' + D.pages.length + '</span></div></div>');
  }
  function keyPage(w, set) {   // เฉลย 1 หน้า
    const D = build(w, set);
    return '<div class="a4 key"><div class="hd"><img src="../icons/logo.png" alt=""><div class="ti"><small>เฉลยสำหรับครู · ' + w.s + ' · ' + w.g + '</small><b>' + w.t + '</b></div><div class="sc"><span>ชุด ' + set + '</span><div>เต็ม ' + total(D) + '</div></div></div>' +
      D.pages.flat().map((p, i) => p.pt ? '<section><h4><b>ตอนที่ ' + (i + 1) + '</b> <small>(ข้อละ ' + p.pt + ' คะแนน)</small></h4><ol style="grid-template-columns:repeat(' + (p.k === 'sort' ? 1 : Math.max(1, Math.min(p.kc || 2, ...p.items.map(q => Math.floor(188 / (len(String(q.a).replace(/\\frac/g, '')) * 2.55 + 15)))))) + ',1fr)">' +
        (p.k === 'sort' ? p.heads.map(h => ({ h, a: '<b>' + h.replace(/ตะวันออก<br>/, 'ตะวันออก').replace(/<br>/g, ' ') + '</b> : ' + p.items.filter(q => q.a === h).map(q => q.q).join(', ') })) : p.items).map((q, j) => '<li><span class="n">' + (j + 1) + '.</span><div class="q">' + tx(q.a) + '</div></li>').join('') + '</ol></section>' : '').join('') +
      '<div class="ft"><span>โรงเรียนบ้านห้วยสะแก</span><span>เฉลย ชุด ' + set + '</span></div></div>';
  }
  /* ---------- เขียนใบงานแบบข้อความ (ดูตัวอย่างใน data/ และ README) ----------
   * # p1-1 | ชื่อเรื่อง | คำอธิบาย [| ชั้น]      > ทบทวน      --- ขึ้นหน้า 2
   * @m จับคู่ (โจทย์ = คำตอบ)  @c ถูกผิด (+ / -)  @q เลือกตอบ (โจทย์ | ถูก | ผิด..)  @f เติมคำ (โจทย์ ___ | คำตอบ)
   * @a เขียนคำตอบท้ายข้อ (โจทย์ | คำตอบ)  @s แยกกลุ่ม (หัว: คำ, คำ)  @o เขียนอธิบาย (โจทย์ | แนวคำตอบ)  @d กรอบวาดภาพ (5 คะแนน @d8 = สูง 8 บรรทัด)  @p บทอ่าน  @n = ข้อความของคำสั่งเดิม
   * ต่อท้ายชนิดด้วยตัวเลือกได้ เช่น @f! = ไม่สลับลำดับข้อ · @f2 = 2 คอลัมน์ · @o3 = เส้นเขียน 3 บรรทัด · ข้อความหลังชนิด = คำสั่งแทนค่าเริ่มต้น */
  const TT = { m: 'จับคู่โดยนำตัวอักษรมาเติมหน้าข้อที่สัมพันธ์กัน', c: 'ใส่ ✓ หน้าข้อที่ถูก และใส่ ✗ หน้าข้อที่ผิด', q: 'กา ✗ ทับหน้าคำตอบที่ถูกต้อง', f: 'เติมคำหรือข้อความลงในช่องว่าง', a: 'เขียนคำตอบ', s: 'นำคำในกรอบไปเขียนลงในตารางให้ถูกต้อง', o: 'ตอบคำถาม', d: 'วาดภาพลงในกรอบ', w: 'เลือกคำในกรอบเติมลงในช่องว่าง' };
  function text(s, pre, src, base) {
    src.trim().split(/^# /m).filter(x => x.trim()).forEach(b => {
      const L = b.split('\n').map(x => x.trim()).filter(Boolean), [no, t, d, gg] = L[0].split('|').map(x => x.trim()), rv = [], P = [[]]; let c = null;
      L.slice(1).forEach(x => {
        if (x === '---') { P.push([]); c = null; } else if (x[0] === '>') rv.push(x.slice(1).trim());
        else if (x[0] === '@') { const m = x.match(/^@([a-z])(!?)(\d*)\s*(.*)$/); c = { k: m[1], keep: m[2], n: +m[3] || 0, t: m[4], L: [] }; P[P.length - 1].push(c); }
        else c.L.push(x);
      });
      const g = (no[0] === 'p' ? 'ป.' : 'ม.') + no[1], sp = x => x.split('|').map(y => y.trim());
      const w = { id: pre + '-' + no, s, g: gg || g, n: /^0/.test(gg || '') ? 1 : 2, t, d, big: /^p[123]/.test(no) };
      if (P.flat().every(c => 'dop'.includes(c.k))) w.n = 1;
      w.make = (R, K0) => ({ review: rv.length ? rv : 0, pages: P.map(cs => cs.map(c => {
        const T = c.t || TT[c.k], I = c.L.map(sp), n = I.length, K = c.keep || c.L.some(x => /จากข้อ|ควรซื้อแบบใด/.test(x)) ? K0.keep : K0;   // ข้อที่อ้างข้อก่อนหน้า ห้ามสลับลำดับ
        if (c.k === 'm') return K.match(T, c.L.map(x => { const i = x.lastIndexOf(' = '); return [x.slice(0, i), x.slice(i + 3)]; }), n);
        if (c.k === 'c') return K.ck(T, c.L.map(x => [x.slice(1).trim(), x[0] === '+' ? 1 : 0]), n, { cols: c.n || 1 });
        if (c.k === 'q') return K.mc(T, I, n, { cols: c.n || 1 });
        if (c.k === 'f') return K.fill(T, I, n, { cols: c.n || 1, kc: 2 });
        if (c.k === 'w') return K.fill(T, I, n, { cols: c.n || 1, kc: 2, box: R.shuffle([...new Set(I.map(x => x[1]))]) });
        if (c.k === 'a') return K.an(T, I, n, { cols: c.n || 2 });
        if (c.k === 's') return K.sort(T, Object.fromEntries(c.L.map(x => { const i = x.indexOf(':'); return [x.slice(0, i).trim(), x.slice(i + 1).split(',').map(y => y.trim())]; })), 99);
        if (c.k === 'p') return K.raw(T || 'อ่านเรื่องต่อไปนี้', '<div class="ps">' + c.L.map(x => '<p>' + x + '</p>').join('') + '</div>');
        if (c.k === 'd') return K.open(T, I, c.n || 6, 5, { draw: 1 });
        return K.open(T, I.map(([q, a]) => [/^\d$/.test(q) ? '' : q, a]), c.n || 2, 2);
      })) });
      LIST.push(w);
    });
  }
  G.WS = { LIST, SETS, text, add: w => LIST.push(w), rng, sum, neg, term, poly, par, math, tx, build, setsOf, total, pages, keyPage };
})(typeof window !== 'undefined' ? window : globalThis);
