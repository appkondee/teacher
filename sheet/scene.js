/* ภาพในใบงาน: WS.img('🐘') = ภาพจากโฟลเดอร์ pic/ (Noto Emoji ของ Google, Apache 2.0) */
(function () {
  const code = e => [...e].map(c => c.codePointAt(0).toString(16)).filter(c => c !== 'fe0f').join('-');
  const src = e => 'pic/' + code(e) + '.svg';
  const split = s => String(s).match(/(?:\p{Regional_Indicator}{2}|\p{Extended_Pictographic}[\ufe0f\u{1F3FB}-\u{1F3FF}]*(?:\u200d\p{Extended_Pictographic}[\ufe0f\u{1F3FB}-\u{1F3FF}]*)*)/gu) || [];
  const img = (e, c) => '<img class="' + (c || 'em') + '" src="' + src(e) + '" alt="">';
  Object.assign(WS, { img, split, picSrc: src, picCode: code });
})();
