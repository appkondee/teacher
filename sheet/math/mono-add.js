/* ใบงาน: การบวกและการลบเอกนาม (ม.2) */
WS.add({
  id: 'mono-add', v: 8, s: 'คณิตศาสตร์', g: 'ม.2', t: 'การบวกและการลบเอกนาม',
  d: 'เอกนามคล้าย · บวก · ลบ · เติมในช่องว่าง · โจทย์ปัญหา', at: '2026-12-30',
  make(R) {
    const { sum, term, par, poly } = WS;
    const L = R.shuffle([['x', 'y'], ['a', 'b'], ['m', 'n'], ['p', 'q']]); let li = 0;
    const V = s => { const [a, b] = L[li++ % 4]; return s.replace(/X/g, a).replace(/Y/g, b); };   // เปลี่ยนตัวแปรให้ไม่ซ้ำกันทุกข้อ
    const nz = (a, b) => R.until(() => R.int(a, b), v => v && Math.abs(v) > 1);
    const A = ts => '$' + poly(sum(ts)) + '$';
    // เครื่องหมายหน้าแต่ละพจน์: '+' / '-' แล้วใส่วงเล็บให้พจน์ที่ติดลบ
    const ex = (ts, ops) => '$' + ts.map((t, i) => i ? ops[i - 1] + par(t) : term(t)).join('') + '$';
    const val = (ts, ops) => ts.map((t, i) => i && ops[i - 1] === '-' ? [-t[0], t[1], t[2]] : t);
    const item = (cs, vs, ops) => { const ts = cs.map((c, i) => Array.isArray(c) ? [c[0], c[1], vs[i]] : [c, 1, vs[i]]); return { q: ex(ts, ops), a: '$' + ex(ts, ops).slice(1, -1) + '=' + A(val(ts, ops)).slice(1) }; };
    const mk = (tpl, gen, ops, ok) => { const v = V(tpl).split(' '), n = ops.length + 1; const vs = Array.from({ length: n }, (_, i) => v[i % v.length]);
      return item(R.until(gen, c => { let s = c[0]; for (let i = 0; i < ops.length; i++) s += ops[i] === '-' ? -c[i + 1] : c[i + 1]; return s && Math.abs(s) > 1 && Math.abs(s) <= 20 && (!ok || ok(c, s)); }), vs, ops); };
    const P = (a = 2, b = 9) => R.int(a, b), N = (a = 2, b = 9) => -R.int(a, b);

    // ตอนที่ 1 เอกนามคล้าย
    const pr = (a, b, y) => { const s = V(a + ' ' + b).split(' '); const c = nz(-9, 9), d = R.until(() => nz(-9, 9), v => v !== c); return { q: '$' + term([c, 1, s[0]]) + '$ &nbsp;กับ&nbsp; $' + term([d, 1, s[1]]) + '$', a: y ? '✓' : '✗' }; };
    const half = (() => { const v = V('X3'); return { q: '$' + term([nz(2, 9), 1, v]) + '$ &nbsp;กับ&nbsp; $' + term([1, R.pick([2, 3, 4]), v]) + '$', a: '✓' }; })();
    const p1 = R.shuffle([pr('X', 'X', 1), pr('X2Y', 'YX2', 1), half, pr('XY', 'YX', 1), pr('X2', 'X3', 0), pr('X2Y', 'XY2', 0), pr('X', 'Y', 0), pr('XY', 'X', 0)]);

    // ตอนที่ 2 บวก
    const fr = sg => { const d = R.pick([2, 3, 4, 5]), v = V('X'), a = R.int(1, d - 1), k = R.pick([2, 3]), b = R.until(() => R.int(1, d * k - 1), z => R0(z, d * k) && a * k + sg * z !== 0);
      return item([[a, d], [b, d * k]].map(f => red(f)), [v, v], [sg > 0 ? '+' : '-']); };
    const g0 = (a, b) => b ? g0(b, a % b) : a, R0 = (z, d) => g0(z, d) === 1, red = ([a, b]) => { const g = g0(a, b); return [a / g, b / g]; };
    const p2 = [
      mk('X', () => [P(), P()], ['+']),
      mk('X2', () => [P(), P()], ['+']),
      mk('X', () => [N(), P(5, 12)], ['+'], (c, s) => s > 0),
      mk('XY', () => [P(), N()], ['+'], (c, s) => s < 0),
      mk('Y2', () => [N(6, 12), P(2, 6)], ['+'], (c, s) => s < 0),
      mk('X2Y', () => [N(), N()], ['+']),
      mk('X3', () => [1, P(3, 9)], ['+']),
      mk('X2', () => [P(2, 6), P(2, 6), P(2, 6)], ['+', '+']),
      mk('XY2', () => [P(5, 12), N(), N(2, 6)], ['+', '+']),
      mk('X', () => [N(), P(8, 14), N()], ['+', '+']),
      fr(1),
      mk('XY YX XY', () => [P(), N(), P()], ['+', '+'])];
    // ตอนที่ 3 ลบ
    const p3 = [
      mk('X', () => [P(8, 15), P(2, 6)], ['-']),
      mk('X2', () => [P(2, 6), P(8, 12)], ['-']),
      mk('XY', () => [P(), N()], ['-']),
      mk('X', () => [N(), P()], ['-']),
      mk('X3', () => [N(), N()], ['-']),
      mk('X2Y', () => [1, P(4, 9)], ['-']),
      mk('X2', () => [P(12, 20), P(2, 5), P(2, 5)], ['-', '-']),
      mk('XY', () => [P(3, 9), P(8, 12), P()], ['-', '+']),
      fr(-1),
      mk('X2Y', () => [P(), N(), N()], ['-', '+'])];
    // ตอนที่ 4 เติมช่องว่าง
    const F = (tpl, f) => { const v = V(tpl), t = c => term([c, 1, v]), pp = c => par([c, 1, v]); const [q, a] = f(t, pp); return { q: '$' + q + '$', a: '$' + t(a) + '$' }; };
    const uq = (f, k = 1) => R.until(f, c => c.every(x => Math.abs(x) > 1) && new Set(c.map(Math.abs)).size === c.length);
    const p4 = [
      F('X', (t) => { const [a, b] = uq(() => [P(2, 6), P(2, 9)]); return [t(a) + '+\\box=' + t(a + b), b]; }),
      F('Y2', (t) => { const [a, b] = uq(() => [P(2, 6), P(2, 9)]); return ['\\box-' + t(a) + '=' + t(b), a + b]; }),
      F('X3', (t) => { const [a, b] = R.until(() => [P(2, 7), P(9, 15)], c => c[1] - c[0] > 1); return [t(a) + '-\\box=' + t(b), a - b]; }),
      F('X2Y', (t, pp) => { const [a, b] = R.until(() => [N(2, 6), N(8, 15)], c => c[0] - c[1] > 1); return ['\\box+' + pp(a) + '=' + t(b), b - a]; })];
    // ตอนที่ 5 โจทย์ปัญหา
    const T = '<text text-anchor="middle" font-size="11"';
    const lab = (s, x, y) => T + ' x="' + x + '" y="' + y + '">' + s.replace(/([a-z])/g, '<tspan font-style="italic">$1</tspan>') + '</text>';
    const w = R.int(2, 5), l = w + R.int(2, 5), v1 = V('X');
    const s2 = R.int(4, 9), b2 = R.until(() => R.int(3, 10), z => z !== s2 && z < 2 * s2), v2 = V('X');
    const [c1, c2, c3] = R.until(() => [R.int(15, 30), R.int(3, 9), R.int(3, 9)], c => c[1] !== c[2] && c[0] - c[1] - c[2] > 1), v3 = V('X');
    const p5 = [
      { q: 'รูปสี่เหลี่ยมผืนผ้ากว้าง $' + w + v1 + '$ เซนติเมตร และยาว $' + l + v1 + '$ เซนติเมตร มีความยาวรอบรูปกี่เซนติเมตร',
        a: '$' + [w, l, w, l].map(c => c + v1).join('+') + '=' + 2 * (w + l) + v1 + '$ เซนติเมตร',
        fig: '<svg class="fg" viewBox="0 0 110 62"><rect x="24" y="4" width="82" height="40" class="s"/>' + lab(l + v1, 65, 57) + lab(w + v1, 11, 28) + '</svg>' },
      { q: 'รูปสามเหลี่ยมหน้าจั่วมีความยาวรอบรูป $' + (2 * s2 + b2) + v2 + '$ เซนติเมตร ด้านที่ยาวเท่ากันยาวด้านละ $' + s2 + v2 + '$ เซนติเมตร ฐานยาวกี่เซนติเมตร',
        a: '$' + (2 * s2 + b2) + v2 + '-' + s2 + v2 + '-' + s2 + v2 + '=' + b2 + v2 + '$ เซนติเมตร',
        fig: '<svg class="fg" viewBox="0 0 110 62"><path d="M25 46L55 4L85 46Z" class="s"/>' + lab(s2 + v2, 25, 24) + lab(s2 + v2, 86, 24) + lab('?', 55, 59) + '</svg>' },
      { q: 'เชือกเส้นหนึ่งยาว $' + c1 + v3 + '$ เมตร ตัดไปผูกกล่อง $' + c2 + v3 + '$ เมตร และมัดหนังสือ $' + c3 + v3 + '$ เมตร เหลือเชือกยาวกี่เมตร',
        a: '$' + c1 + v3 + '-' + c2 + v3 + '-' + c3 + v3 + '=' + (c1 - c2 - c3) + v3 + '$ เมตร' }];
    return {
      review: ['<b>เอกนามคล้ายกัน</b> คือ เอกนามที่มีตัวแปรชุดเดียวกัน และเลขชี้กำลังของตัวแปรเดียวกันเท่ากัน เช่น $5x^{2}y$ กับ $-3x^{2}y$',
        '<b>บวกหรือลบเอกนามคล้าย</b> ให้นำสัมประสิทธิ์มาบวกหรือลบกัน ส่วนตัวแปรคงเดิม เช่น $5x^{2}y+(-3x^{2}y)=(5-3)x^{2}y=2x^{2}y$'],
      pages: [[
        { t: 'ใส่ ✓ หน้าคู่ที่เป็นเอกนามคล้ายกัน และใส่ ✗ หน้าคู่ที่ไม่ใช่', pt: 1, h: 1.1, k: 'ck', kc: 8, items: p1 },
        { t: 'หาผลบวก', pt: 1, h: 2.3, k: 'eq', kc: 2, items: p2 }],
      [
        { t: 'หาผลลบและผลลัพธ์', pt: 1, h: 1.7, k: 'eq', kc: 2, items: p3 },
        { t: 'เติมเอกนามในช่องว่างให้ถูกต้อง', pt: 1, h: 1.3, kc: 4, items: p4 },
        { t: 'แสดงวิธีทำ', pt: 2, h: 3.4, cols: 1, kc: 1, lines: 2, items: p5 }]]
    };
  }
});
