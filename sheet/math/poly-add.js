/* ใบงาน: การบวกและการลบพหุนาม (ม.2) */
WS.add({
  id: 'poly-add', s: 'คณิตศาสตร์', g: 'ม.2', t: 'การบวกและการลบพหุนาม',
  d: 'รูปผลสำเร็จ · บวก · ลบ · โจทย์ปัญหา', at: '2026-12-30',
  make(R) {
    const { sum, neg, poly } = WS;
    const L = R.shuffle([['x', 'y'], ['a', 'b'], ['m', 'n'], ['p', 'q']]); let li = 0;
    const next = () => { const [a, b] = L[li++ % 4]; return s => s.replace(/X/g, a).replace(/Y/g, b); };
    // สุ่มพหุนามตามโครงตัวแปร เช่น 'X2 X 1' · พจน์แรกเป็นบวก
    const mk = (tpl, f, o = {}) => tpl.split(' ').map((v, i) => { let c = R.until(() => R.int(-9, 9), z => z); if (i === 0 || o.pos) c = Math.abs(c); return [c, 1, v === '1' ? '' : f(v)]; });
    const full = (r, n) => r.length === n;   // ผลลัพธ์ไม่มีพจน์หายโดยไม่ตั้งใจ
    const S = p => '$' + poly(p) + '$', B = p => '(' + poly(p) + ')';
    // ตอนที่ 1
    const simp = (tpl, n) => { const f = next(); const p = R.until(() => mk(tpl, f), q => full(sum(q), n) && sum(q)[0][0] > 0); return { q: S(p), a: S(sum(p)) }; };
    const p1 = [simp('X 1 X 1', 2), simp('X2 X X2 X', 2), simp('X Y X Y', 2), simp('X2 X 1 X X2', 3), simp('XY X XY X', 2), simp('X3 X2 X X2 X3', 3)];
    // ตอนที่ 2, 3
    const two = (a, b, op, n) => { const f = next(); const [p, q] = R.until(() => [mk(a, f), mk(b, f)], ([p, q]) => { const r = sum(p.concat(op === '-' ? neg(q) : q)); return full(r, n) && r[0][0] !== 0 && q.some(t => t[0] < 0) && r.every(t => Math.abs(t[0]) <= 15); });
      const r = sum(p.concat(op === '-' ? neg(q) : q)); return { q: '$' + B(p) + op + B(q) + '$', a: S(r) }; };
    const p2 = [two('X 1', 'X 1', '+', 2), two('X Y', 'X Y', '+', 2), two('X2 X', 'X2 X', '+', 2), two('X2 X 1', 'X2 X 1', '+', 3),
      two('X2 1', 'X2 X 1', '+', 3), two('X2 X 1', 'X 1', '+', 3), two('X2 XY Y2', 'X2 XY Y2', '+', 3), two('X3 X2 1', 'X2 X 1', '+', 4)];
    const p3 = [two('X 1', 'X 1', '-', 2), two('X Y', 'X Y', '-', 2), two('X2 X 1', 'X2 X 1', '-', 3), two('X2 1', 'X2 X 1', '-', 3), two('X2 XY Y2', 'X2 XY Y2', '-', 3), two('X3 X 1', 'X3 X2 X', '-', 4)];
    // ตอนที่ 4 (ความยาวใช้สัมประสิทธิ์บวกทั้งหมด)
    const lin = (f, a, b) => [[R.int(a, b), 1, f('X')], [R.int(1, 9), 1, '']];
    const T = (s, x, y, an) => '<text text-anchor="' + (an || 'middle') + '" font-size="11" x="' + x + '" y="' + y + '">' + s.replace(/([a-z])/g, '<tspan font-style="italic">$1</tspan>').replace(/\+/g, ' + ') + '</text>';
    const f1 = next(), [s1, s2, s3] = R.until(() => [lin(f1, 2, 5), lin(f1, 2, 5), lin(f1, 2, 5)], a => new Set(a.map(p => p[0][0])).size === 3 && Math.max(...a.map(p => p[0][0])) * 2 < a.reduce((s, p) => s + p[0][0], 0) && Math.max(...a.map(p => p[1][0])) * 2 < a.reduce((s, p) => s + p[1][0], 0));
    const f2 = next(), [m, k] = R.until(() => [lin(f2, 3, 9), lin(f2, 3, 9)], a => a[0][0][0] !== a[1][0][0] && a[0][1][0] !== a[1][1][0]);
    const f3 = next(), [A, D] = R.until(() => [mk('X2 X 1', f3), mk('X2 X 1', f3)], ([p, q]) => { const r = sum(q.concat(neg(p))); return full(r, 3) && r.every(t => Math.abs(t[0]) <= 15); });
    const tot = sum(m.concat(k));
    const p4 = [
      { q: 'รูปสามเหลี่ยมมีด้านยาว ' + [s1, s2, s3].map(S).join(', ') + ' เซนติเมตร จงหาความยาวรอบรูป',
        a: '$' + [s1, s2, s3].map(B).join('+') + '=' + poly(sum([...s1, ...s2, ...s3])) + '$ เซนติเมตร',
        fig: '<svg class="fg" viewBox="0 0 130 62"><path d="M36 46L58 4L100 46Z" class="s"/>' + T(poly(s1), 42, 24, 'end') + T(poly(s2), 84, 24, 'start') + T(poly(s3), 68, 59) + '</svg>' },
      { q: 'ร้านค้าสหกรณ์มีสมุดทั้งหมด $' + poly(tot) + '$ เล่ม ขายไปแล้ว $' + poly(m) + '$ เล่ม เหลือสมุดกี่เล่ม',
        a: '$' + B(tot) + '-' + B(m) + '=' + poly(k) + '$ เล่ม' },
      { q: 'พหุนามใดบวกกับ $' + poly(A) + '$ แล้วได้ผลบวกเป็น $' + poly(D) + '$',
        a: '$' + B(D) + '-' + B(A) + '=' + poly(sum(D.concat(neg(A)))) + '$' }];
    return {
      review: ['<b>บวกพหุนาม</b> ให้รวมพจน์ที่คล้ายกัน เช่น $(3x+5)+(2x-1)=5x+4$',
        '<b>ลบพหุนาม</b> ให้บวกด้วยพหุนามตรงข้ามของตัวลบ คือเปลี่ยนเครื่องหมาย<b>ทุกพจน์</b>ของตัวลบ เช่น $(3x+5)-(2x-1)=3x+5-2x+1=x+6$'],
      pages: [[
        { t: 'เขียนให้อยู่ในรูปผลสำเร็จ', pt: 1, h: 1.25, k: 'eq', kc: 3, items: p1 },
        { t: 'หาผลบวก', pt: 2, h: 2.6, k: 'sm', lines: 2, kc: 2, items: p2 }],
      [
        { t: 'หาผลลบ', pt: 2, h: 3.1, k: 'sm', lines: 3, kc: 2, items: p3 },
        { t: 'แสดงวิธีทำ', pt: 2, h: 3.5, cols: 1, kc: 1, lines: 3, items: p4 }]]
    };
  }
});
