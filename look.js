/* สลับหน้าแรกครู แบบเดิม/แบบใหม่ (30 ธ.ค. 2569) · หน้าตาแบบใหม่อยู่ใน look.css
   - เริ่มที่แบบใหม่ทุกเครื่อง (ครูขอ 30 ธ.ค. 2569) · เครื่องที่เลือกแบบเดิมจำไว้เอง (localStorage home_look2 = '1')
     ค่าเริ่มต้นอยู่ในบรรทัด <script> ใน <head> ของ index.html · ปุ่มสลับอยู่ท้ายหน้าใน footer
   - ปุ่มระบบเป็นชิ้นเดียวกันทั้งสองแบบ แค่ย้ายที่ ลิงก์และการทำงานจึงเหมือนกัน
   - เพิ่มปุ่มระบบใหม่: ใส่ใน index.html ตามเดิม แล้วเพิ่ม id ใน SETS กับคำอธิบายสั้นใน SUB (ลืมใส่ = ไปต่อท้ายหมวดสุดท้าย) */
(() => {
  'use strict';
  const root = document.documentElement, main = document.querySelector('main.doors'), info = document.querySelector('.info');
  if (!main || !info) return;
  const SETS = [['ใช้ทุกวัน', 's1', ['check', 'today', 'tt', 'cal']], ['คะแนนและการบ้าน', 's3', ['pp5', 'score', 'hw']], ['สื่อ ใบงาน และนักเรียน', 's4', ['media', 'sheet', 'aff', 'cert']]];
  const SUB = { check: 'เข้าแถวตอนเช้าและรายคาบ', today: 'คาบสอนและการมาเรียน', tt: 'รายชั้นและรายครู', cal: 'วันสำคัญ วันงดเช็ค', pp5: 'เวลาเรียน ตัวชี้วัด', score: 'ม.1–ม.3', hw: 'สั่งและตรวจ', media: 'สื่อของครูทุกคน', sheet: 'พิมพ์ A4 ได้ทันที', aff: 'พฤติกรรม', cert: 'พิมพ์ทีละหลายคน' };
  const $ = id => document.getElementById(id), doors = [...main.querySelectorAll('.door')], sub = {};
  doors.forEach(d => {
    const k = d.id.replace('door-', ''), s = document.createElement('span');
    s.className = 's2'; s.textContent = SUB[k] || ''; d.querySelector('.t').appendChild(s); sub[k] = s;
  });
  // ชื่อปุ่มยาว: แบบใหม่ซ่อนคำท้าย
  [['score', ' ม.1–ม.3'], ['hw', 'ออนไลน์']].forEach(([k, w]) => {
    const h = $('door-' + k) && $('door-' + k).querySelector('h2'), t = h ? h.textContent : '';
    if (t.endsWith(w)) { h.textContent = t.slice(0, -w.length); const v = document.createElement('span'); v.className = 'v1'; v.textContent = w; h.appendChild(v); }
  });
  // บรรทัดสั้นที่เปลี่ยนตามข้อมูลจริง อ่านจากข้อความของแบบเดิม
  const live = (id, k, fn) => {
    const el = $(id); if (!el || !sub[k]) return;
    const run = () => { const [t, bad] = fn(el.textContent) || [SUB[k]]; sub[k].textContent = t; sub[k].classList.toggle('bad', !!bad); };
    new MutationObserver(run).observe(el, { childList: true, characterData: true, subtree: true }); run();
  };
  live('today-sum', 'today', t => { let m; return (m = t.match(/ยังไม่เช็ค\s*(\d+)/)) && +m[1] ? ['ยังไม่เช็ค ' + m[1] + ' คาบ', 1] : (m = t.match(/มา\s*(\d+)%/)) ? ['มาเรียน ' + m[1] + '%'] : null; });
  live('cal-next', 'cal', t => { const m = t.match(/^(วันนี้|ถัดไป [^:]+):/); return m && [m[1] === 'วันนี้' ? 'วันนี้มีกิจกรรม' : m[1]]; });
  live('media-sum', 'media', t => { const m = t.match(/มี (\d+) สื่อ/); return m && [m[1] + ' สื่อ']; });

  const sets = SETS.map(([name, cls]) => {
    const s = document.createElement('section'); s.className = 'ds ' + cls;
    const h = document.createElement('h3'); h.textContent = name; s.append(h, document.createElement('div')); return s;
  });
  main.prepend(...sets);

  // ท้ายหน้า: คำแนะนำพับไว้ในแบบใหม่
  [...info.children].forEach(d => d.classList.add(d.querySelector('.stu') ? 'stud' : d.querySelector('.sublink') ? 'subd' : 'tip'));
  const more = document.createElement('button'); more.type = 'button'; more.className = 'inf-b'; more.textContent = '💡 วิธีใช้และลืมรหัส'; more.setAttribute('aria-expanded', 'false');
  more.addEventListener('click', () => more.setAttribute('aria-expanded', info.classList.toggle('open')));
  info.append(more);
  const stud = info.querySelector('.stud'), after = stud && stud.nextSibling, first = info.firstChild;

  const bar = document.createElement('div'); bar.className = 'lk';
  bar.innerHTML = '<div role="group" aria-label="เลือกหน้าตาของหน้าแรก"><button type="button" data-look="1">📋 แบบเดิม</button><button type="button" data-look="2">🎨 แบบใหม่</button></div>';
  (document.querySelector('footer') || main).append(bar);

  function apply() {
    const two = root.classList.contains('look2');
    if (two) {
      const rest = new Set(doors);
      SETS.forEach(([, , ids], i) => ids.forEach(k => { const d = $('door-' + k); if (d) { sets[i].lastChild.appendChild(d); rest.delete(d); } }));
      rest.forEach(d => sets[2].lastChild.appendChild(d));
      if (stud) info.prepend(stud);
    } else {
      main.append(...doors);
      if (stud && stud !== first) info.insertBefore(stud, after);
    }
    bar.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.look === '2') === two)));
  }
  bar.addEventListener('click', e => {
    const b = e.target.closest('[data-look]'); if (!b) return;
    root.classList.toggle('look2', b.dataset.look === '2');
    try { localStorage.setItem('home_look2', b.dataset.look); } catch (_) { /* เครื่องไม่ให้จำ ใช้ได้เฉพาะครั้งนี้ */ }
    apply(); window.scrollTo(0, 0);
  });
  apply();
})();
