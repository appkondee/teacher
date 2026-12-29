/* ธีมเทศกาลหน้าแรกครู — เปลี่ยนเฉพาะแถบบน (สี ภาพประดับ คำอวยพร) ตามวันที่ของเครื่อง หมดช่วงแล้วกลับเป็นธีมปกติเอง
   - เพิ่ม/แก้เทศกาล: แก้ที่ FEST ด้านล่าง แล้วเพิ่มเลขเวอร์ชันใน sw.js
   - วันที่ที่ไม่ตายตัว (ไหว้ครู ลอยกระทง) อ่านจากปฏิทินโรงเรียน: มีกิจกรรมชื่อนั้นเมื่อไร ธีมขึ้นเอง
   - ดูตัวอย่างก่อนถึงวัน: เปิด index.html?theme=songkran (ชื่อ = key ใน FEST)
   - ไฟล์นี้เสียหรือโหลดไม่ได้ หน้าแรกยังใช้ได้ตามปกติ */
(() => {
  'use strict';
  const top = document.querySelector('header.top'), p = top && top.querySelector('.wrap > p'), now = top && top.querySelector('.now');
  if (!top || !p || !now) return;

  /* ---------- ตัวช่วยวาด ---------- */
  const R = Math.PI / 180, f = n => Math.round(n * 10) / 10;
  const at = (x, y, r, a) => [f(x + r * Math.cos(a * R)), f(y + r * Math.sin(a * R))];
  const g = (cls, x, y, inner, delay) => `<g transform="translate(${x} ${y})"><g class="${cls}"${delay ? ` style="animation-delay:${delay}s"` : ''}>${inner}</g></g>`;
  const flower = (x, y, r, n, c, mid, w) => {
    let s = '';
    for (let i = 0; i < n; i++) s += `<ellipse cx="0" cy="${f(-r * .58)}" rx="${f(r * (w || .3))}" ry="${f(r * .5)}" fill="${c}" stroke="rgba(0,0,0,.14)" stroke-width="1" transform="rotate(${f(i * 360 / n)})"/>`;
    return `<g transform="translate(${x} ${y})">${s}<circle r="${f(r * .2)}" fill="${mid}"/></g>`;
  };
  const leaf = (x, y, l, a, c) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0C${l * .3} ${-l * .26} ${l * .75} ${-l * .2} ${l} 0C${l * .75} ${l * .2} ${l * .3} ${l * .26} 0 0Z" fill="${c}"/>`;
  const burst = (x, y, r, c, c2, delay) => {
    let s = '';
    for (let i = 0; i < 16; i++) {
      const a = i * 22.5, long = i % 2 === 0, [x1, y1] = at(0, 0, r * .28, a), [x2, y2] = at(0, 0, r * (long ? .84 : .56), a), [dx, dy] = at(0, 0, r * (long ? 1 : .7), a);
      s += `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${long ? c : c2}" stroke-width="${long ? 3 : 2.4}" stroke-linecap="round"/><circle cx="${dx}" cy="${dy}" r="${long ? 3 : 2.2}" fill="${long ? c2 : c}"/>`;
    }
    return g('fx-pop', x, y, s, delay);
  };
  const star = (x, y, r, c) => `<path transform="translate(${x} ${y})" d="M0 ${-r}Q0 0 ${r} 0Q0 0 0 ${r}Q0 0 ${-r} 0Q0 0 0 ${-r}Z" fill="${c}"/>`;

  /* ---------- ภาพประดับ (viewBox 360×240) ---------- */
  const ART = {
    newyear: () => burst(228, 98, 88, '#ffd34d', '#fff3c4', 0) + burst(92, 70, 50, '#ff8f7a', '#ffd9cf', .5) + burst(318, 196, 38, '#8fd3ff', '#e2f4ff', .9) + burst(116, 184, 30, '#ffd34d', '#ff8f7a', 1.2)
      + star(28, 138, 9, '#fff3c4') + star(330, 34, 10, '#fff3c4') + star(176, 214, 8, '#e2f4ff') + star(160, 20, 7, '#ffd9cf'),
    children: () => {
      const bal = (x, y, c, d) => g('fx-float', x, y, `<path d="M0 44Q-9 78 4 112" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><ellipse rx="32" ry="39" fill="${c}"/><path d="M-6 45L6 45L0 36Z" fill="${c}"/><path d="M-17 -12Q-14 -27 -3 -29" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4.5" stroke-linecap="round"/>`, d);
      return bal(142, 92, '#ff7a6b', 0) + bal(276, 88, '#5fd08a', .8) + bal(210, 58, '#ffd34d', .4)
        + g('fx-float', 62, 174, '<path d="M-44 6L44 -28L10 32L-4 12Z" fill="#fff"/><path d="M44 -28L-4 12L-8 34L6 20Z" fill="#cfe3fa"/>', 1.1)
        + '<path d="M96 206Q170 236 236 208" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.5" stroke-dasharray="2 9" stroke-linecap="round"/>';
    },
    teacher: () => {   // กล้วยไม้ ดอกไม้ประจำวันครู
      const orc = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + [0, 125, 235].map(a => `<ellipse cy="-25" rx="11" ry="23" fill="#e3a8ee" transform="rotate(${a})"/>`).join('')
        + [68, 292].map(a => `<ellipse cy="-26" rx="19" ry="23" fill="#f6d5fb" transform="rotate(${a})"/>`).join('') + '<path d="M-10 2Q0 -9 10 2Q15 20 0 27Q-15 20 -10 2Z" fill="#a3258f"/><circle cy="3" r="5" fill="#ffd34d"/></g>';
      return '<g class="fx-sway"><path d="M340 232Q300 60 66 62" fill="none" stroke="#8ccf8f" stroke-width="5" stroke-linecap="round"/>'
        + leaf(334, 214, 92, 205, '#5fae72') + leaf(336, 222, 74, 236, '#7cc48a')
        + orc(300, 122, 1.02) + orc(226, 82, 1.12) + orc(146, 72, .96) + '<ellipse cx="86" cy="66" rx="15" ry="10" fill="#e3a8ee"/><ellipse cx="56" cy="62" rx="10" ry="7" fill="#c986d8"/></g>';
    },
    songkran: () => {   // ขันน้ำ ดอกราชพฤกษ์
      const drop = (x, y, r, d) => g('fx-float', x, y, `<path d="M0 ${-r * 1.7}Q${r * 1.15} ${-r * .2} ${r} ${r * .3}A${r} ${r} 0 1 1 ${-r} ${r * .3}Q${-r * 1.15} ${-r * .2} 0 ${-r * 1.7}Z" fill="#c9f0ff"/>`, d);
      return '<path d="M116 134H296Q294 214 206 216Q118 214 116 134Z" fill="#d7dfe6"/><path d="M132 158H280" stroke="#9fb0bf" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 12"/><path d="M168 214H244L254 230H158Z" fill="#b3c1cd"/><ellipse cx="206" cy="134" rx="90" ry="17" fill="#eef3f7"/><ellipse cx="206" cy="135" rx="80" ry="12" fill="#6fd0f2"/>'
        + flower(178, 128, 25, 5, '#ffd83d', '#d97706', .36) + flower(238, 126, 28, 5, '#ffe36b', '#d97706', .36) + flower(208, 112, 24, 5, '#fff', '#ffd34d', .34)
        + drop(96, 92, 12, 0) + drop(140, 52, 16, .5) + drop(212, 40, 11, .9) + drop(284, 60, 15, .3) + drop(326, 106, 10, 1.1) + drop(62, 150, 8, .7);
    },
    waikru: () => {   // พานไหว้ครู
      let s = '<path d="M130 158H290Q280 184 226 188V206Q262 210 266 226H154Q158 210 194 206V188Q140 184 130 158Z" fill="#e9b93a"/><path d="M130 158H290" stroke="#fbe08a" stroke-width="7" stroke-linecap="round"/>';
      for (let i = 0; i < 9; i++) s += leaf(210, 156, 106 - Math.abs(i - 4) * 8, -154 + i * 16, i % 2 ? '#6cc07c' : '#4a9e60');
      [[162, 134], [196, 138], [230, 138], [260, 134], [178, 108], [212, 106], [244, 108], [196, 78], [226, 78], [211, 52]].forEach(([x, y], i) => { s += flower(x, y, 20, 8, ['#ffd34d', '#ff8d76', '#fff'][i % 3], ['#c2410c', '#ffd34d', '#ffd34d'][i % 3], .26); });
      return s + star(82, 86, 9, '#ffe9a8') + star(332, 72, 10, '#ffe9a8') + star(66, 180, 7, '#ffe9a8');
    },
    mother: () => {   // มะลิ
      const m = (x, y, r) => flower(x, y, r, 8, '#fff', '#fff3b0', .27) + flower(x, y, r * .6, 6, '#f3f8ff', '#ffe27a', .32);
      return '<g class="fx-sway">' + leaf(206, 132, 122, 196, '#4fa56b') + leaf(214, 128, 118, -28, '#4fa56b') + leaf(208, 140, 104, 38, '#6dbb84') + leaf(200, 128, 100, 238, '#6dbb84') + leaf(204, 140, 96, 128, '#4fa56b')
        + m(156, 108, 50) + m(256, 104, 54) + m(208, 168, 52) + '<ellipse cx="84" cy="66" rx="10" ry="16" fill="#fff" transform="rotate(-38 84 66)"/><ellipse cx="322" cy="184" rx="10" ry="16" fill="#fff" transform="rotate(120 322 184)"/></g>';
    },
    loykrathong: () => {
      let pet = '';
      for (let i = 0; i < 9; i++) pet += leaf(206, 196, 82 - Math.abs(i - 4) * 2, -172 + i * 20.5, i % 2 ? '#7fce8c' : '#4a9e60');
      return '<circle cx="288" cy="62" r="42" fill="#fff1c2"/><circle cx="274" cy="52" r="7" fill="#f2dc9b"/><circle cx="300" cy="76" r="9" fill="#f2dc9b"/>' + pet
        + flower(172, 178, 19, 8, '#ff9ec4', '#ffd34d') + flower(240, 178, 19, 8, '#ff9ec4', '#ffd34d') + '<path d="M206 176V116" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M186 172L178 122M226 172L234 122" stroke="#c98a5a" stroke-width="2.5" stroke-linecap="round"/>'
        + g('fx-glow', 206, 112, '<path d="M0 -26Q13 -6 0 4Q-13 -6 0 -26Z" fill="#ffb52e"/><path d="M0 -14Q6 -4 0 2Q-6 -4 0 -14Z" fill="#fff3c4"/>') + flower(206, 180, 24, 9, '#ffd34d', '#c2410c')
        + '<path d="M118 200H294Q282 222 206 222Q130 222 118 200Z" fill="#3b8450"/><path d="M70 228H150M176 234H318M96 238H140" stroke="#ffe9a8" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>' + star(70, 60, 8, '#fff1c2') + star(130, 36, 6, '#fff1c2') + star(48, 132, 6, '#fff1c2');
    },
    father: () => {   // พุทธรักษา
      const c = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">` + [[-62, '#ffc41f'], [62, '#ffc41f'], [-28, '#ffd95a'], [30, '#ffd95a'], [0, '#ffe88f']].map(([a, col]) => `<path transform="rotate(${a})" d="M0 6C-24 -14 -20 -48 2 -58C22 -46 22 -14 0 6Z" fill="${col}" stroke="#d99a00" stroke-opacity=".5"/>`).join('') + '<path d="M0 4Q-3 -16 3 -30" stroke="#e8590c" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
      return '<g class="fx-sway"><path d="M208 238Q212 170 206 92" stroke="#7cc48a" stroke-width="6" fill="none" stroke-linecap="round"/>' + leaf(208, 230, 128, -150, '#4a9e60') + leaf(210, 232, 124, -34, '#5fae72')
        + c(156, 148, .92) + c(262, 142, .98) + c(208, 92, 1.22) + '</g>';
    }
  };

  /* ---------- รายการเทศกาล ----------
     day(ปี ค.ศ.) = [เดือน, วัน] ของวันจริง · before/after = ขึ้นก่อน/ค้างหลังกี่วัน · cal = คำที่ค้นในปฏิทินโรงเรียนแทน day */
  const secondSat = y => 14 - new Date(y, 0, 1).getDay() ;   // วันเสาร์ที่ 2 ของ ม.ค.
  const FEST = {
    newyear:     { name: 'ปีใหม่',     day: () => [1, 1],   before: 6, after: 4, band: '#1e2259', hi: y => 'สวัสดีปีใหม่ ' + (y + 543), msg: 'ขอให้ทุกท่านสุขภาพแข็งแรง สุขใจตลอดปี' },
    children:    { name: 'วันเด็ก',     day: y => [1, secondSat(y)], before: 3, after: 0, band: '#1a5796', hi: () => 'สุขสันต์วันเด็กแห่งชาติ', msg: 'ขอบคุณคุณครูที่ดูแลเด็ก ๆ ของเราทุกวัน' },
    teacher:     { name: 'วันครู',      day: () => [1, 16],  before: 3, after: 0, band: '#54246b', hi: () => 'สุขสันต์วันครู 16 มกราคม', msg: 'ขอบคุณคุณครูทุกท่านที่ทุ่มเทเพื่อนักเรียน' },
    songkran:    { name: 'สงกรานต์',   day: () => [4, 13],  before: 3, after: 2, band: '#0b5f80', hi: () => 'สวัสดีวันสงกรานต์', msg: 'ขอให้ชุ่มฉ่ำเย็นใจ เดินทางปลอดภัยทุกท่าน' },
    waikru:      { name: 'ไหว้ครู',     cal: 'ไหว้ครู',        before: 2, after: 0, band: '#762b2f', hi: () => 'วันไหว้ครู', msg: 'น้อมรำลึกพระคุณครูผู้ประสิทธิ์ประสาทวิชา' },
    mother:      { name: 'วันแม่',      day: () => [8, 12],  before: 3, after: 0, band: '#1f5580', hi: () => 'วันแม่แห่งชาติ 12 สิงหาคม', msg: 'ระลึกถึงพระคุณแม่ด้วยรักและเคารพ' },
    loykrathong: { name: 'ลอยกระทง',  cal: 'ลอยกระทง',    before: 2, after: 0, band: '#17345c', hi: () => 'สุขสันต์วันลอยกระทง', msg: 'ร่วมสืบสานประเพณีไทย รักษาสายน้ำของเรา' },
    father:      { name: 'วันพ่อ',      day: () => [12, 5],  before: 3, after: 0, band: '#6e4600', hi: () => 'วันพ่อแห่งชาติ 5 ธันวาคม', msg: 'ระลึกถึงพระคุณพ่อด้วยรักและเคารพ' }
  };

  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const dayNo = (y, m, d) => Math.round(Date.UTC(y, m - 1, d) / 864e5);
  const isoNo = s => { const a = String(s || '').split('-').map(Number); return a.length === 3 && a.every(n => n > 0) ? dayNo(a[0], a[1], a[2]) : NaN; };

  // คืน { key, y } ของเทศกาลวันนี้ (y = ปี ค.ศ. ของวันจริง) หรือ null
  function pick() {
    const d = new Date(), y = d.getFullYear(), t = dayNo(y, d.getMonth() + 1, d.getDate());
    const force = new URLSearchParams(location.search).get('theme');
    if (force && Object.hasOwn(FEST, force)) return { key: force, y: force === 'newyear' && d.getMonth() > 5 ? y + 1 : y, forced: true };
    const cal = get('home_cal'), evs = (cal && Array.isArray(cal.events)) ? cal.events : [];
    for (const key of Object.keys(FEST)) {
      const F = FEST[key];
      if (F.cal) {
        if (evs.some(e => e && String(e.t || '').includes(F.cal) && !/ซ้อม|เตรียม|ประชุม/.test(e.t) && t >= isoNo(e.a) - F.before && t <= isoNo(e.b || e.a) + F.after)) return { key, y };
      } else for (const yy of [y, y + 1]) {
        const [m, dd] = F.day(yy), n = dayNo(yy, m, dd);
        if (t >= n - F.before && t <= n + F.after) return { key, y: yy };
      }
    }
    return null;
  }

  const css = document.createElement('style');
  css.textContent = `
/* ห้ามใส่ position ที่ .top: จะไปบังกล่องเตือน/การ์ดที่เกยขึ้นมาบนแถบบน */
.top.fest{overflow:hidden}
.top.fest .wrap{position:relative}
.top.fest .school,.top.fest h1,.top.fest p,.fest-row{position:relative;z-index:1}
.top.fest p{opacity:1;max-width:min(60ch,60%)}
.top.fest p b{display:block;color:#ffe08a;font:600 clamp(20px,2.4vw,26px)/1.35 Prompt,Sarabun,sans-serif}
.fest-art{position:absolute;right:0;top:-8px;height:calc(100% + 12px);width:min(38%,400px);display:grid;place-items:center;pointer-events:none}
.fest-art svg{width:100%;height:100%;overflow:visible}
.fest-row{display:flex;flex-wrap:wrap;align-items:center;gap:0 6px}
.fest-off{margin-top:16px;min-height:44px;padding:0 10px;border:0;background:none;color:#fff;font:15px Sarabun,sans-serif;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.fest-off:focus-visible{outline:3px solid var(--gold);outline-offset:-2px;border-radius:10px}
.fx-pop{animation:fxPop 2.6s ease-out 3 backwards}
.fx-float{animation:fxFloat 4s ease-in-out 4}
.fx-sway{transform-origin:206px 236px;animation:fxSway 5s ease-in-out 3}
.fx-glow{animation:fxGlow 1.6s ease-in-out 8}
@keyframes fxPop{0%{transform:scale(.1);opacity:0}35%{transform:scale(1);opacity:1}100%{transform:none;opacity:1}}
@keyframes fxFloat{50%{transform:translateY(-9px)}}
@keyframes fxSway{25%{transform:rotate(1.6deg)}75%{transform:rotate(-1.6deg)}}
@keyframes fxGlow{50%{transform:scale(.88);opacity:.8}}
@media(prefers-reduced-motion:reduce){.fest-art *{animation:none!important}}
@media(max-width:720px){.fest-art{top:-4px;right:-14px;height:92px;width:clamp(0px,calc(100vw - 276px),190px)}.top.fest p{max-width:none}.top .fest-off{margin-top:2px;padding:0}}
footer .fest-off{display:block;margin:4px auto 0;color:inherit}
@media print{.fest-art,.fest-off{display:none}}`;
  document.head.appendChild(css);

  const meta = document.querySelector('meta[name="theme-color"]'), BASE = { p: p.innerHTML, meta: meta ? meta.content : '' };
  const row = document.createElement('div'); row.className = 'fest-row';
  const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'fest-off'; btn.hidden = true;
  const foot = document.getElementsByTagName('footer');   // ปิดธีมแล้ว ปุ่มเปิดกลับไปอยู่ท้ายหน้า แถบบนจึงเหมือนเดิมทุกอย่าง
  let art = null, shown = '', band = '';

  function barColor() { if (meta) meta.content = band && !document.body.classList.contains('vmode') ? band : BASE.meta; }
  function apply() {
    const c = pick(), id = c ? c.key + c.y : '', off = !!c && get('home_fest_off') === id, want = id + (off ? '-off' : '');
    if (want === shown) return;
    shown = want;
    if (art) { art.remove(); art = null; }
    btn.hidden = !c;
    if (!c || off) {
      top.classList.remove('fest'); top.style.background = ''; p.innerHTML = BASE.p; band = '';
      if (row.isConnected) row.replaceWith(now);
      if (c) { btn.textContent = 'เปิดธีม' + FEST[c.key].name; if (foot[0]) foot[0].appendChild(btn); }
    } else {
      const F = FEST[c.key];
      art = document.createElement('div'); art.className = 'fest-art'; art.setAttribute('aria-hidden', 'true');
      art.innerHTML = '<svg viewBox="0 0 360 240">' + ART[c.key]() + '</svg>';
      top.querySelector('.wrap').prepend(art);
      top.classList.add('fest'); top.style.background = band = F.band;
      p.innerHTML = '<b></b><span></span>'; p.firstChild.textContent = F.hi(c.y); p.lastChild.textContent = F.msg;
      btn.textContent = 'ปิดธีม' + F.name;
      if (!row.isConnected) { now.before(row); row.append(now); }
      row.append(btn);
    }
    barColor();
  }
  const safe = () => { try { apply(); } catch (e) { console.warn('theme', e); } };
  btn.addEventListener('click', () => { const c = pick(); if (!c) return; const id = c.key + c.y; put('home_fest_off', get('home_fest_off') === id ? null : id); safe(); });
  window.addEventListener('hashchange', () => setTimeout(barColor));
  window.addEventListener('load', () => { barColor(); if (shown.endsWith('-off') && foot[0]) foot[0].appendChild(btn); });   // ตอนเริ่มโหลดยังไม่มีท้ายหน้า
  document.addEventListener('visibilitychange', () => { if (!document.hidden) safe(); });   // เปิดค้างข้ามวัน
  window.festTheme = safe;   // index.html เรียกเมื่อปฏิทินโหลดใหม่
  safe();
})();
