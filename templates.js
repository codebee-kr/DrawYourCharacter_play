// 밑그림 20종: 흰 종이 위에 검은 테두리만 있는 정형화된 캐릭터.
// 모든 밑그림은 같은 뼈대(머리·몸통·벌린 팔다리)를 써서, 색칠한 뒤
// 기존 3D 변환(관절 자동 맞춤)이 그대로 동작하게 했다.
const W = 720, H = 900;

const FACE = `
  <circle cx="305" cy="310" r="13" fill="#111" stroke="none"/>
  <circle cx="415" cy="310" r="13" fill="#111" stroke="none"/>
  <path d="M352 338 Q360 346 368 338"/>
  <path d="M325 368 Q360 398 395 368"/>
  <circle cx="262" cy="358" r="20"/>
  <circle cx="458" cy="358" r="20"/>`;

const TEMPLATES = [
  { id: 'rabbit', name: '토끼',
    back: `<ellipse cx="282" cy="98" rx="40" ry="98" transform="rotate(-11 282 98)"/>
           <ellipse cx="282" cy="105" rx="18" ry="68" transform="rotate(-11 282 105)"/>
           <ellipse cx="438" cy="98" rx="40" ry="98" transform="rotate(11 438 98)"/>
           <ellipse cx="438" cy="105" rx="18" ry="68" transform="rotate(11 438 105)"/>`,
    face: FACE + `<path d="M345 392 L375 392 L375 420 Q360 430 345 420 Z"/><path d="M360 392 L360 424"/>`,
    cloth: `<path d="M360 520 l14 30 32 4 -24 22 7 32 -29 -17 -29 17 7 -32 -24 -22 32 -4 Z"/>` },
  { id: 'cat', name: '고양이',
    back: `<path d="M238 215 L225 110 L330 165 Z"/><path d="M482 215 L495 110 L390 165 Z"/>
           <path d="M255 185 L248 140 L300 168 Z"/><path d="M465 185 L472 140 L420 168 Z"/>
           <path d="M450 640 Q600 640 585 500 Q580 445 625 430"/>`,
    face: FACE + `<path d="M345 335 L375 335 L360 352 Z"/>
           <path d="M215 340 L150 325 M218 368 L155 372 M505 340 L570 325 M502 368 L565 372"/>
           <path d="M325 195 L325 230 M360 188 L360 225 M395 195 L395 230"/>`,
    cloth: `<circle cx="360" cy="565" r="34"/><path d="M360 531 L360 500"/>` },
  { id: 'dog', name: '강아지',
    back: `<ellipse cx="205" cy="300" rx="48" ry="115" transform="rotate(14 205 300)"/>
           <ellipse cx="515" cy="300" rx="48" ry="115" transform="rotate(-14 515 300)"/>`,
    face: `<circle cx="305" cy="310" r="13" fill="#111" stroke="none"/>
           <circle cx="415" cy="310" r="13" fill="#111" stroke="none"/>
           <circle cx="415" cy="305" r="42"/>
           <ellipse cx="360" cy="355" rx="34" ry="24"/>
           <path d="M360 379 L360 398 M330 405 Q360 425 390 405"/>
           <path d="M345 412 Q345 448 360 448 Q375 448 375 412"/>`,
    cloth: `<path d="M300 470 Q360 505 420 470 L420 505 Q360 540 300 505 Z"/><circle cx="360" cy="528" r="16"/>` },
  { id: 'bear', name: '곰',
    back: `<circle cx="248" cy="172" r="52"/><circle cx="248" cy="172" r="26"/>
           <circle cx="472" cy="172" r="52"/><circle cx="472" cy="172" r="26"/>`,
    face: `<circle cx="305" cy="300" r="13" fill="#111" stroke="none"/>
           <circle cx="415" cy="300" r="13" fill="#111" stroke="none"/>
           <ellipse cx="360" cy="370" rx="62" ry="46"/>
           <ellipse cx="360" cy="350" rx="24" ry="16"/>
           <path d="M360 366 L360 385 M332 392 Q360 410 388 392"/>`,
    cloth: `<ellipse cx="360" cy="575" rx="62" ry="78"/>` },
  { id: 'panda', name: '판다',
    back: `<circle cx="248" cy="172" r="52"/><circle cx="472" cy="172" r="52"/>`,
    face: `<ellipse cx="300" cy="310" rx="38" ry="50" transform="rotate(-18 300 310)"/>
           <ellipse cx="420" cy="310" rx="38" ry="50" transform="rotate(18 420 310)"/>
           <circle cx="305" cy="310" r="12" fill="#111" stroke="none"/>
           <circle cx="415" cy="310" r="12" fill="#111" stroke="none"/>
           <ellipse cx="360" cy="362" rx="22" ry="15"/>
           <path d="M360 377 L360 392 M335 398 Q360 415 385 398"/>`,
    cloth: `<path d="M330 520 Q360 495 390 520 Q360 545 330 520 Z"/><path d="M360 520 L360 575"/>` },
  { id: 'fox', name: '여우',
    back: `<path d="M240 220 L215 95 L340 160 Z"/><path d="M480 220 L505 95 L380 160 Z"/>
           <path d="M255 185 L245 135 L310 168 Z"/><path d="M465 185 L475 135 L410 168 Z"/>
           <path d="M445 665 Q625 665 610 520 Q605 455 660 445 Q640 620 470 700 Z"/>`,
    face: FACE + `<path d="M228 360 L275 395 L240 420 L300 445 M492 360 L445 395 L480 420 L420 445"/>`,
    cloth: `<path d="M315 470 L360 545 L405 470"/>` },
  { id: 'pig', name: '돼지',
    back: `<path d="M252 200 L238 118 L325 152 Z"/><path d="M468 200 L482 118 L395 152 Z"/>
           <path d="M455 620 q55 -5 45 -45 q-8 -32 25 -30"/>`,
    face: `<circle cx="300" cy="295" r="13" fill="#111" stroke="none"/>
           <circle cx="420" cy="295" r="13" fill="#111" stroke="none"/>
           <ellipse cx="360" cy="362" rx="56" ry="42"/>
           <circle cx="340" cy="362" r="9"/><circle cx="380" cy="362" r="9"/>
           <circle cx="255" cy="355" r="20"/><circle cx="465" cy="355" r="20"/>`,
    cloth: `<circle cx="360" cy="560" r="30"/><path d="M345 545 q15 -18 30 0 M345 575 q15 18 30 0"/>` },
  { id: 'frog', name: '개구리',
    back: `<circle cx="282" cy="168" r="46"/><circle cx="438" cy="168" r="46"/>`,
    face: `<circle cx="282" cy="168" r="15" fill="#111" stroke="none"/>
           <circle cx="438" cy="168" r="15" fill="#111" stroke="none"/>
           <path d="M265 345 Q360 425 455 345"/>
           <circle cx="252" cy="375" r="20"/><circle cx="468" cy="375" r="20"/>`,
    cloth: `<ellipse cx="360" cy="580" rx="66" ry="82"/><path d="M320 520 q40 25 80 0"/>` },
  { id: 'penguin', name: '펭귄',
    face: `<circle cx="305" cy="300" r="13" fill="#111" stroke="none"/>
           <circle cx="415" cy="300" r="13" fill="#111" stroke="none"/>
           <path d="M330 340 L390 340 L360 378 Z"/>
           <path d="M250 250 Q360 175 470 250"/>
           <circle cx="258" cy="360" r="20"/><circle cx="462" cy="360" r="20"/>`,
    cloth: `<ellipse cx="360" cy="575" rx="70" ry="92"/>` },
  { id: 'owl', name: '부엉이',
    back: `<path d="M245 205 L225 118 L320 168 Z"/><path d="M475 205 L495 118 L400 168 Z"/>`,
    face: `<circle cx="300" cy="305" r="48"/><circle cx="420" cy="305" r="48"/>
           <circle cx="300" cy="305" r="14" fill="#111" stroke="none"/>
           <circle cx="420" cy="305" r="14" fill="#111" stroke="none"/>
           <path d="M338 368 L382 368 L360 400 Z"/>`,
    cloth: `<path d="M300 520 q30 28 60 0 q30 28 60 0 M300 565 q30 28 60 0 q30 28 60 0 M300 610 q30 28 60 0 q30 28 60 0"/>` },
  { id: 'robot', name: '로봇',
    back: `<path d="M360 140 L360 78"/><circle cx="360" cy="62" r="24"/>
           <rect x="178" y="262" width="42" height="86" rx="14"/>
           <rect x="500" y="262" width="42" height="86" rx="14"/>`,
    face: `<circle cx="300" cy="305" r="34"/><circle cx="420" cy="305" r="34"/>
           <circle cx="300" cy="305" r="12" fill="#111" stroke="none"/>
           <circle cx="420" cy="305" r="12" fill="#111" stroke="none"/>
           <rect x="312" y="372" width="96" height="34" rx="12"/>
           <path d="M336 372 L336 406 M360 372 L360 406 M384 372 L384 406"/>`,
    cloth: `<rect x="300" y="505" width="120" height="105" rx="16"/>
            <circle cx="332" cy="540" r="14"/><circle cx="388" cy="540" r="14"/>
            <path d="M320 582 L400 582"/>` },
  { id: 'astronaut', name: '우주인',
    back: `<circle cx="360" cy="300" r="192"/>
           <rect x="232" y="455" width="256" height="225" rx="36"/>`,
    cloth: `<rect x="305" y="515" width="110" height="88" rx="14"/>
            <circle cx="335" cy="545" r="13"/><circle cx="385" cy="545" r="13"/>
            <path d="M322 580 L398 580"/>
            <path d="M360 470 l10 20 22 3 -16 15 4 22 -20 -11 -20 11 4 -22 -16 -15 22 -3 Z"/>` },
  { id: 'hero', name: '슈퍼히어로',
    back: `<path d="M285 445 Q150 560 175 800 L300 720 L360 790 L420 720 L545 800 Q570 560 435 445 Z"/>`,
    face: `<path d="M222 285 Q360 245 498 285 L492 345 Q360 312 228 345 Z"/>
           <circle cx="305" cy="305" r="12" fill="#111" stroke="none"/>
           <circle cx="415" cy="305" r="12" fill="#111" stroke="none"/>
           <path d="M325 385 Q360 412 395 385"/>
           <path d="M238 215 Q360 130 482 215 Q430 175 360 182 Q290 175 238 215 Z"/>`,
    cloth: `<circle cx="360" cy="560" r="52"/>
            <path d="M360 522 l12 25 28 4 -20 19 5 28 -25 -14 -25 14 5 -28 -20 -19 28 -4 Z"/>` },
  { id: 'wizard', name: '마법사',
    front: `<path d="M228 228 Q360 268 492 228 L445 92 Q500 60 452 22 Q390 78 300 92 Z"/>
            <path d="M262 150 l7 15 16 2 -12 11 3 16 -14 -8 -14 8 3 -16 -12 -11 16 -2 Z"/>
            <path d="M395 105 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2 Z"/>`,
    face: FACE + `<path d="M262 395 Q270 520 360 545 Q450 520 458 395 Q410 455 360 440 Q310 455 262 395 Z"/>`,
    cloth: `<path d="M360 585 l11 23 25 3 -18 18 4 25 -22 -12 -22 12 4 -25 -18 -18 25 -3 Z"/>
            <path d="M300 520 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2 Z"/>
            <path d="M420 520 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2 Z"/>` },
  { id: 'knight', name: '기사',
    front: `<path d="M222 300 Q215 140 360 132 Q505 140 498 300 L455 300 Q455 205 360 198 Q265 205 265 300 Z"/>
            <path d="M360 132 Q330 62 408 42 Q385 92 392 138 Z"/>`,
    cloth: `<path d="M360 500 L425 525 L425 600 Q425 655 360 682 Q295 655 295 600 L295 525 Z"/>
            <path d="M360 528 L360 655 M322 562 L398 562"/>` },
  { id: 'pirate', name: '해적',
    front: `<path d="M220 262 Q230 140 360 138 Q490 140 500 262 Q360 215 220 262 Z"/>
            <path d="M492 235 Q545 255 530 325 Q505 300 488 292 Z"/>
            <circle cx="360" cy="185" r="26"/><circle cx="350" cy="180" r="5" fill="#111" stroke="none"/>
            <circle cx="370" cy="180" r="5" fill="#111" stroke="none"/>
            <path d="M345 205 L375 195 M345 195 L375 205"/>`,
    face: `<circle cx="305" cy="318" r="13" fill="#111" stroke="none"/>
           <circle cx="415" cy="318" r="34"/>
           <path d="M250 262 L448 348"/>
           <path d="M325 392 Q360 418 395 392"/>
           <circle cx="212" cy="345" r="17"/>`,
    cloth: `<path d="M295 520 L425 520 M295 565 L425 565 M298 610 L422 610"/>` },
  { id: 'chef', name: '요리사',
    front: `<path d="M258 238 L258 168 Q205 150 222 100 Q235 58 292 68 Q315 28 360 30 Q405 28 428 68 Q485 58 498 100 Q515 150 462 168 L462 238 Q360 208 258 238 Z"/>`,
    cloth: `<path d="M312 462 L360 530 L408 462 L408 500 L360 565 L312 500 Z"/>
            <circle cx="330" cy="600" r="9"/><circle cx="390" cy="600" r="9"/>` },
  { id: 'firefighter', name: '소방관',
    front: `<path d="M245 245 Q250 135 360 132 Q470 135 475 245 L545 262 Q555 292 515 295 L205 295 Q165 292 175 262 Z"/>
            <path d="M360 168 l11 22 24 3 -17 17 4 24 -22 -12 -22 12 4 -24 -17 -17 24 -3 Z"/>`,
    cloth: `<path d="M360 470 L360 665 M292 545 L428 545 M295 610 L425 610"/>
            <rect x="308" y="490" width="34" height="34" rx="7"/>
            <rect x="378" y="490" width="34" height="34" rx="7"/>` },
  { id: 'soccer', name: '축구선수',
    front: `<path d="M225 275 Q215 135 360 132 Q505 135 495 275 Q470 195 400 205 Q360 165 315 205 Q250 195 225 275 Z"/>`,
    back: `<circle cx="585" cy="795" r="62"/>
           <path d="M585 758 l24 18 -9 29 h-30 l-9 -29 Z"/>
           <path d="M585 733 L585 758 M618 748 L609 776 M612 822 L600 805 M558 822 L570 805 M552 748 L561 776"/>`,
    cloth: `<path d="M288 520 L432 520 M292 575 L428 575"/>
            <path d="M278 640 L442 640 L438 700 L372 700 L360 665 L348 700 L282 700 Z"/>` },
  { id: 'ballet', name: '발레 무용수',
    front: `<circle cx="360" cy="105" r="46"/>
            <path d="M228 280 Q225 145 360 142 Q495 145 492 280 Q455 200 360 198 Q265 200 228 280 Z"/>`,
    cloth: `<path d="M282 585 Q360 555 438 585 L505 680 Q430 645 360 678 Q290 645 215 680 Z"/>
            <path d="M300 600 Q315 640 300 668 M360 592 L360 672 M420 600 Q405 640 420 668"/>` },
];

function bodySvg(t) {
  return `
  <g fill="none" stroke="#111111" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
    ${t.back || ''}
    <path d="M288 488 L158 572 Q118 598 136 634 Q154 668 202 648 L302 572 Z"/>
    <path d="M432 488 L562 572 Q602 598 584 634 Q566 668 518 648 L418 572 Z"/>
    <circle cx="152" cy="608" r="36"/>
    <circle cx="568" cy="608" r="36"/>
    <path d="M302 655 L276 798 L218 808 Q196 844 238 850 L332 850 L352 675 Z"/>
    <path d="M418 655 L444 798 L502 808 Q524 844 482 850 L388 850 L368 675 Z"/>
    <path d="M222 814 L336 814 M384 814 L498 814"/>
    <path d="M290 448 Q360 422 430 448 L452 672 Q360 704 268 672 Z"/>
    <path d="M318 440 Q360 472 402 440"/>
    <path d="M272 638 Q360 666 448 638"/>
    ${t.cloth || ''}
    <ellipse cx="360" cy="295" rx="145" ry="155"/>
    ${t.face || FACE}
    ${t.front || ''}
  </g>`;
}

function svgString(t, { paper = false } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`
    + (paper ? `<rect width="${W}" height="${H}" fill="#ffffff"/>` : '')
    + bodySvg(t) + `</svg>`;
}

// ---------- 화면 전환 (기존 앱과 같은 방식) ----------
const $ = (id) => document.getElementById(id);
function show(id) {
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
  scrollTo(0, 0);
}

// ---------- 밑그림 고르기 ----------
const grid = $('templateGrid');
for (const t of TEMPLATES) {
  const card = document.createElement('div');
  card.className = 'template-card';
  card.innerHTML = `
    <button class="template-pick" aria-label="${t.name} 밑그림 색칠하기">
      <span class="template-paper">${svgString(t, { paper: true })}</span>
      <span class="template-name">${t.name}</span>
    </button>
    <button class="template-save">종이로 받기</button>`;
  card.querySelector('.template-pick').addEventListener('click', () => startColoring(t));
  card.querySelector('.template-save').addEventListener('click', () => downloadSvg(t));
  grid.append(card);
}

function downloadSvg(t) {
  const blob = new Blob([svgString(t, { paper: true })], { type: 'image/svg+xml' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `밑그림-${t.name}.svg`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

$('goTemplates').addEventListener('click', () => show('templates'));
$('templatesBack').addEventListener('click', () => show('home'));
$('printTemplates').addEventListener('click', () => {
  const area = $('printArea');
  area.innerHTML = TEMPLATES.map((t) =>
    `<div class="print-page"><div class="print-paper">${svgString(t, { paper: true })}</div>`
    + `<p>${t.name} — 검은 테두리 안에 색칠해 주세요</p></div>`).join('');
  print();
});

// ---------- 색칠하기 ----------
const view = $('colorPad');
const vctx = view.getContext('2d', { willReadFrequently: true });
const colorLayer = document.createElement('canvas');
colorLayer.width = W; colorLayer.height = H;
const cctx = colorLayer.getContext('2d', { willReadFrequently: true });
let outlineImg = null;
let current = null;
let tool = 'fill';
let color = '#ee4b3a';
const undoStack = [];

const PALETTE = ['#33303a', '#ffd0a8', '#ee4b3a', '#ff8a3c', '#ffc93c', '#8ed081',
  '#3fa66b', '#7ec8e3', '#3f78c9', '#7b5ea7', '#ff9ecb', '#7a4a2b', '#ffffff'];
const paletteEl = $('colorPalette');
for (const c of PALETTE) {
  const b = document.createElement('button');
  b.style.background = c;
  b.setAttribute('aria-label', c === '#ffffff' ? '지우개' : `색 ${c}`);
  b.setAttribute('aria-pressed', c === color);
  b.addEventListener('click', () => {
    color = c;
    for (const el of paletteEl.children) el.setAttribute('aria-pressed', el === b);
  });
  paletteEl.append(b);
}

for (const [id, name] of [['toolFill', 'fill'], ['toolBrush', 'brush']]) {
  $(id).addEventListener('click', () => {
    tool = name;
    $('toolFill').setAttribute('aria-pressed', tool === 'fill');
    $('toolBrush').setAttribute('aria-pressed', tool === 'brush');
  });
}

function render() {
  vctx.fillStyle = '#ffffff';
  vctx.fillRect(0, 0, W, H);
  vctx.drawImage(colorLayer, 0, 0);
  if (outlineImg) vctx.drawImage(outlineImg, 0, 0, W, H);
}

function pushUndo() {
  undoStack.push(cctx.getImageData(0, 0, W, H));
  if (undoStack.length > 20) undoStack.shift();
}

async function startColoring(t) {
  current = t;
  $('colorTitle').textContent = `${t.name} 색칠하기`;
  cctx.clearRect(0, 0, W, H);
  undoStack.length = 0;
  const url = URL.createObjectURL(new Blob([svgString(t)], { type: 'image/svg+xml' }));
  outlineImg = await new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = url;
  });
  URL.revokeObjectURL(url);
  render();
  show('coloring');
}

$('colorBack').addEventListener('click', () => show('templates'));
$('colorUndo').addEventListener('click', () => {
  if (undoStack.length) { cctx.putImageData(undoStack.pop(), 0, 0); render(); }
});
$('colorClear').addEventListener('click', () => {
  pushUndo();
  cctx.clearRect(0, 0, W, H);
  render();
});

// 채우기: 검은 테두리를 넘지 않게, 눌린 곳과 비슷한 색 영역만 칠한다.
function floodFill(sx, sy) {
  const img = vctx.getImageData(0, 0, W, H);
  const d = img.data;
  const at = (x, y) => (y * W + x) * 4;
  const i0 = at(sx, sy);
  const target = [d[i0], d[i0 + 1], d[i0 + 2]];
  if (target[0] < 60 && target[1] < 60 && target[2] < 60) return; // 테두리 위
  const tol = 48;
  const match = (i) => Math.abs(d[i] - target[0]) <= tol
    && Math.abs(d[i + 1] - target[1]) <= tol
    && Math.abs(d[i + 2] - target[2]) <= tol;
  const seen = new Uint8Array(W * H);
  const stack = [[sx, sy]];
  const layer = cctx.getImageData(0, 0, W, H);
  const ld = layer.data;
  const rgb = [1, 3, 5].map((k) => parseInt(color.slice(k, k + 2), 16));
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= W || y >= H || seen[y * W + x]) continue;
    seen[y * W + x] = 1;
    const i = at(x, y);
    if (!match(i)) continue;
    ld[i] = rgb[0]; ld[i + 1] = rgb[1]; ld[i + 2] = rgb[2]; ld[i + 3] = 255;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
  cctx.putImageData(layer, 0, 0);
}

let drawing = null;
function pos(e) {
  const r = view.getBoundingClientRect();
  return {
    x: Math.round((e.clientX - r.left) / r.width * W),
    y: Math.round((e.clientY - r.top) / r.height * H),
  };
}
function stroke(a, b) {
  cctx.strokeStyle = color;
  cctx.lineWidth = +$('colorPen').value;
  cctx.lineCap = cctx.lineJoin = 'round';
  cctx.beginPath();
  cctx.moveTo(a.x, a.y);
  cctx.lineTo(b.x, b.y + 0.01);
  cctx.stroke();
  render();
}
view.addEventListener('pointerdown', (e) => {
  const p = pos(e);
  pushUndo();
  if (tool === 'fill') { floodFill(p.x, p.y); render(); return; }
  drawing = p;
  view.setPointerCapture(e.pointerId);
  stroke(p, p);
});
view.addEventListener('pointermove', (e) => {
  if (!drawing) return;
  const p = pos(e);
  stroke(drawing, p);
  drawing = p;
});
for (const ev of ['pointerup', 'pointercancel']) {
  view.addEventListener(ev, () => { drawing = null; });
}

// 다 칠하면 기존 흐름(귀엽게 → 관절 → 3D 놀이)으로 넘긴다.
// 밑그림은 뼈대가 정형화돼 있어 관절이 자동으로 맞아, 중간 화면은 건너뛴다.
// 자동 맞춤이 실패하면 기존 앱이 관절 화면으로 되돌려 준다.
$('colorDone').addEventListener('click', () => {
  const pad = $('pad');
  pad.getContext('2d').drawImage(view, 0, 0);
  $('drawDone').click();
  setTimeout(() => {
    if (!$('cute').hidden) $('cuteDone').click();
    setTimeout(() => {
      if (!$('edit').hidden) $('make').click();
    }, 60);
  }, 60);
});
