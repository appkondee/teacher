/* ปุ่ม "💬 ส่งความเห็น" ของสื่อการสอนทุกชิ้น (24 ธ.ค. 2569)
 * ใส่ในสื่อ: <script src="../feedback.js" defer></script> ก่อน </body> → ปุ่มขึ้นข้างปุ่มย้อนกลับเอง
 * เรียกจากหน้าอื่น (คลังสื่อในงานครู): openMediaFeedback({ m: 'รหัสสื่อ', t: 'ชื่อสื่อ', role: 'ครู' })
 * ส่งไป Homepage Apps Script: POST {fn:'mediaFb', fb} → ข้อมูลกลาง แท็บ "ความเห็นสื่อ" */
(() => {
  const API = 'https://script.google.com/macros/s/AKfycbxnQt1efSz0wJBoPSJr-MRXRiv3GoBl22S8Ys1kUM_M2mhf0kVt7D_SbOCO6y27LDgC/exec';
  const KINDS = [['พบปัญหา', '🐞'], ['อยากให้เพิ่ม', '💡'], ['ชอบสื่อนี้', '👍']];
  const HINT = { 'พบปัญหา': 'เช่น กดปุ่มไหนแล้วไม่ทำงาน หรือเฉลยข้อไหนผิด', 'อยากให้เพิ่ม': 'เช่น อยากได้โจทย์เพิ่ม หรืออยากให้มีเสียงอ่าน', 'ชอบสื่อนี้': 'ชอบตรงไหน เล่าได้เลย (ไม่เขียนก็ส่งได้)' };
  const CSS = `
:host{color-scheme:light dark}
dialog{border:0;padding:0;border-radius:18px;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;background:light-dark(#fff,#1b2130);color:light-dark(#1b2330,#eef2f8);font:16px/1.5 Sarabun,sans-serif;box-shadow:0 18px 60px rgba(0,0,0,.35)}
dialog::backdrop{background:rgba(10,16,28,.55)}
form,.done{padding:18px;display:flex;flex-direction:column;gap:12px}
h2{margin:0;font:500 20px/1.3 Mitr,Prompt,Sarabun,sans-serif}
.sub{margin:-8px 0 0;font-size:14px;color:light-dark(#566176,#a9b4c6)}
fieldset{border:0;margin:0;padding:0;min-width:0}
legend,.lb{font-weight:600;font-size:15px;padding:0;margin:0 0 6px;display:block}
.row{display:flex;gap:8px;flex-wrap:wrap}
.row label{position:relative;flex:1 1 auto}
.row input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.row span{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0 12px;border:1.5px solid light-dark(#c5cddb,#465066);border-radius:12px;font-weight:600;white-space:nowrap}
.row input:checked+span{border-color:light-dark(#1f56c9,#8db2ff);background:light-dark(#e8effd,#24365c)}
.row input:focus-visible+span,button:focus-visible,textarea:focus-visible,.tx:focus-visible{outline:3px solid light-dark(#1f56c9,#8db2ff);outline-offset:2px}
textarea,.tx{box-sizing:border-box;width:100%;border:1.5px solid light-dark(#c5cddb,#465066);border-radius:12px;padding:10px 12px;font:16px/1.5 Sarabun,sans-serif;background:light-dark(#fff,#131826);color:inherit;resize:vertical}
.err{margin:0;color:light-dark(#b42318,#ffa198);font-weight:600}
.err:empty{display:none}
.bt{display:flex;gap:8px}
button{flex:1;min-height:46px;border-radius:12px;border:1.5px solid light-dark(#c5cddb,#465066);background:transparent;color:inherit;font:600 16px Sarabun,sans-serif;cursor:pointer}
button.go{flex:2;background:#1f56c9;border-color:#1f56c9;color:#fff}
button:disabled{opacity:.6;cursor:default}
.done{text-align:center;align-items:center;padding:28px 18px}.done i{font-style:normal;font-size:44px;line-height:1}.done p{margin:0}.done button{flex:none;padding:0 28px}`;
  const LS = { get: k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };
  const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  let host, draft = {};
  function open(o) {
    if (host) host.remove();
    host = document.createElement('div'); host.style.setProperty('display', 'contents', 'important');   // งานครูซ่อนลูกของ body ตอนเปิดหน้าแยก
    // ปุ่มลัดของสื่อ (เว้นวรรค ลูกศร Ctrl+Z) ต้องไม่ทำงานตอนพิมพ์ในกล่องนี้
    ['keydown', 'keyup', 'keypress'].forEach(t => host.addEventListener(t, e => e.stopPropagation()));
    const root = host.attachShadow({ mode: 'open' }), d = draft[o.m] || (draft[o.m] = { k: KINDS[0][0], x: '', id: '' });
    const role = o.role || LS.get('fb_role');
    const radio = (n, v, l, on) => '<label><input type="radio" name="' + n + '" value="' + v + '"' + (on ? ' checked' : '') + ' required><span>' + l + '</span></label>';
    root.innerHTML = '<style>' + CSS + '</style><dialog aria-labelledby="h"><form novalidate><h2 id="h">💬 ส่งความเห็น</h2><p class="sub">เรื่องสื่อ: ' + esc(o.t) + '</p>'
      + '<fieldset><legend>เรื่องที่อยากบอก</legend><div class="row">' + KINDS.map(k => radio('k', k[0], k[1] + ' ' + k[0], k[0] === d.k)).join('') + '</div></fieldset>'
      + '<div><label class="lb" for="x">รายละเอียด</label><textarea id="x" rows="4" maxlength="1000"></textarea></div>'
      + '<fieldset><legend>ผู้ส่ง</legend><div class="row">' + ['นักเรียน', 'ครู', 'ผู้ปกครอง'].map(r => radio('r', r, r, r === role)).join('') + '</div></fieldset>'
      + '<div><label class="lb" for="n">ชื่อหรือห้อง (ไม่ใส่ก็ได้)</label><input class="tx" id="n" maxlength="60" autocomplete="off"></div>'
      + '<p class="err" role="alert"></p><div class="bt"><button type="button" class="no">ยกเลิก</button><button class="go">ส่งความเห็น</button></div></form></dialog>';
    document.body.appendChild(host);
    const q = s => root.querySelector(s), dlg = q('dialog'), f = q('form'), x = q('#x'), err = q('.err');
    x.value = d.x;
    const val = n => (root.querySelector('input[name=' + n + ']:checked') || {}).value || '';
    const hint = () => { d.k = val('k'); x.placeholder = HINT[d.k]; };
    hint(); f.addEventListener('change', hint);
    x.addEventListener('input', () => { d.x = x.value; });
    q('.no').onclick = () => dlg.close();
    dlg.addEventListener('close', () => { host && host.remove(); host = null; });
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const msg = x.value.trim(), r = val('r');
      if (!msg && d.k !== 'ชอบสื่อนี้') { err.textContent = 'กรุณาเขียนรายละเอียดสั้น ๆ'; x.focus(); return; }
      if (!r) { err.textContent = 'กรุณาเลือกผู้ส่ง'; root.querySelector('input[name=r]').focus(); return; }
      err.textContent = ''; const go = q('.go'); go.disabled = true; go.textContent = 'กำลังส่ง…';
      d.id = d.id || 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);   // ส่งซ้ำด้วยรหัสเดิม = บันทึกครั้งเดียว
      const fb = { id: d.id, m: o.m, t: o.t, tab: o.tab || '', k: d.k, x: msg, r, n: q('#n').value.trim(), dev: innerWidth + '×' + innerHeight + (matchMedia('(pointer:coarse)').matches ? ' จอสัมผัส' : ' เมาส์') };
      try {
        const res = await fetch(API, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ fn: 'mediaFb', fb }) }).then(v => v.json());
        if (!res.ok) throw { say: res.error };
        LS.set('fb_role', r); delete draft[o.m];
        if (!dlg.isConnected) return;
        dlg.innerHTML = '<div class="done" role="status"><i>✅</i><h2 id="h">ส่งความเห็นแล้ว</h2><p>ขอบคุณที่ช่วยให้สื่อดีขึ้น</p><button type="button" class="go">ปิด</button></div>';
        const b = q('.done button'); b.onclick = () => dlg.close(); b.focus();
      } catch (er) {
        go.disabled = false; go.textContent = 'ส่งอีกครั้ง';
        err.textContent = (er && er.say) || 'ส่งไม่สำเร็จ ตรวจอินเทอร์เน็ตแล้วกดส่งอีกครั้ง ข้อความยังอยู่ครบ';
      }
    });
    dlg.showModal();
  }
  window.openMediaFeedback = open;
  const slug = (location.pathname.match(/\/media\/([\w-]+)\//) || [])[1], back = document.getElementById('back');
  if (!slug || !back) return;
  const b = document.createElement('button');
  b.type = 'button'; b.id = 'fb-open'; b.title = 'ส่งความเห็นเรื่องสื่อนี้'; b.setAttribute('aria-label', 'ส่งความเห็น');
  const row = back.closest('.hrow');
  // แถวปุ่มบนมือถือแน่น → ข้อความสั้นลง ไม่ให้หัวสื่อสูงขึ้น
  const tight = row || getComputedStyle(back.parentNode).display.includes('flex'), small = matchMedia('(max-width:560px)'), label = () => { b.textContent = tight && small.matches ? '💬' : '💬 ส่งความเห็น'; };
  label(); small.addEventListener('change', label);
  if (row) { b.className = 'hbtn'; const st = document.createElement('style'); st.textContent = '@media(max-width:560px){.hrow{gap:6px}.hrow .back,.hrow .hbtn{padding:0 9px}}'; document.head.appendChild(st); const u = document.getElementById('undo'); row.insertBefore(b, u && u.parentNode === row ? u : null); }
  else {
    const c = getComputedStyle(back);
    ['minHeight', 'padding', 'borderRadius', 'border', 'background', 'color', 'font', 'boxShadow', 'marginBottom', 'marginTop'].forEach(p => { b.style[p] = c[p]; });
    Object.assign(b.style, { marginLeft: '8px', marginRight: '0', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', width: 'auto', verticalAlign: 'top' });
    back.after(b);
  }
  b.addEventListener('click', () => {
    let tab = ''; try { tab = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    open({ m: slug, t: document.title.trim(), tab, role: /[?&]from=student/.test(location.search) ? 'นักเรียน' : '' });
  });
})();
