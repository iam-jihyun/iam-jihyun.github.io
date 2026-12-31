// MW 팜 전단지. 종이 조각을 손으로 한 칸씩 옮겨 찍은 것처럼 1초에 10번만 움직임.
const EN = document.documentElement.lang === 'en', T = (ko, en) => EN ? en : ko; // en.html 쪽은 영어로
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const src = n => `images/farm/${n}.webp?3`;
const poster = $('#poster'), cut = $('#cut');
const rnd = (a, b) => a + Math.random() * (b - a);

// 쪽지: [글자, 갈 곳, 큰 방이면 1]. null은 누가 벌써 뜯어 간 자리.
const TABS = EN ? [
  ['About me', 'owner-en.html', 1],
  ['Work', 'contest-en.html', 1],
  ['Diinye', 'contest-en.html#diinye'],
  ['Fluid<br>Boundaries', 'contest-en.html#dah'],
  null,
  ['Golden<br>Lyricism', 'contest-en.html#geumsaek'],
  ['Mementorium', 'contest-en.html#mementorium'],
  ['Contact', 'letter-en.html', 1],
] : [
  ['주인 소개', 'owner.html', 1],
  ['작품 구경', 'contest.html', 1],
  ['디인예', 'contest.html#diinye'],
  ['흐르는 경계', 'contest.html#dah'],
  null,
  ['금색 서정', 'contest.html#geumsaek'],
  ['메멘토리움', 'contest.html#mementorium'],
  ['연락하기', 'letter.html', 1],
];

// 조각: 이름, 가로 화면 [왼쪽%, 바닥%, 너비(포스터 높이의 %)], 세로 화면 [왼쪽%, 바닥%, 너비(포스터 너비의 %)], 겹침 순서, 기울기, 소리
const PIECES = [
  ['peony', [66, 50, 36], [30, 47, 40], 5, -8],
  ['sunflower', [86, 52, 37], [62, 45, 38], 5, 9],
  ['poppy', [78, 72, 33], [48, 55, 36], 4, 0],
  ['cornflower', [68, 36, 24], [22, 39, 26], 5, 12],
  ['barn', [2.5, 33, 44], [-6, 32, 44], 3, -2],
  ['tractor', [36.5, 25, 27], [67, 29, 34], 4, 1, '부릉'],
  ['cow-stand', [45, 12, 43], [-7, 19, 52], 13, -1, '음메'],
  ['cow-leap', [59, 60, 33], [-3, 43, 36], 11, -8, '음메에'],
  ['cow-lie', [4, 4, 34], [62, 13, 42], 16, 2, '음메'],
  ['calf', [92, 22, 26], [73, 24, 24], 9, 0, '음메?'],
  ['cow-graze', [62, 15, 28], [84, 34, 26], 8, 0, '우적'],
  ['owner', [74, 3.5, 40], [28, 4, 45], 26, 0, '어서 오세요. 음메'],
  ['milk', [67.5, 2, 14], [80, 2, 16], 26, 8],
  ['flowers', [94, -4, 25], [-7, -2, 25], 24, 6],
  ['butterfly', [42.5, 84, 14], [82, 71.5, 15], 27, -14],
];
const BANDS = [['hill', 2, [56, 58], [50, 44]], ['field', 6, [39, 45], [34, 38]], ['front', 17, [13, 15], [12, 14]]];

if (EN) { const SAY = { tractor: 'vroom', 'cow-stand': 'moo', 'cow-leap': 'moooo', 'cow-lie': 'moo', calf: 'moo?', 'cow-graze': 'munch', owner: 'Welcome. Moo' }; PIECES.forEach(p => { if (p[5]) p[5] = SAY[p[0]]; }); }

const wide = () => innerWidth > innerHeight;
$('h1').innerHTML = ['t-m', 't-w', T('t-farm', 't-farm-en')].map(n => `<img src="${src(n)}" alt="" draggable="false">`).join('');
cut.innerHTML = BANDS.map(([n, z]) => `<div class="pc band" data-b="${n}" style="z-index:${z};background-image:url(${src(n)})"></div>`).join('')
  + PIECES.map(([n, , , z, , say], i) => `<${say ? 'button type="button"' : 'div'} class="pc" data-i="${i}" style="z-index:${z}" ${say ? `aria-label="${say}"` : 'aria-hidden="true"'}><img src="${src(n)}" alt="" draggable="false"></${say ? 'button' : 'div'}>`).join('')
  ;
const el = Object.fromEntries([...cut.querySelectorAll('[data-i]')].map(e => [PIECES[e.dataset.i][0], e]));
const head = new Image(); // 머리는 몸과 같은 크기 판이라 그대로 겹치면 맞음
head.className = 'head'; head.src = src('owner-head'); head.alt = ''; head.draggable = false;
el.owner.classList.add('owner'); el.owner.append(head);
cut.querySelectorAll('img').forEach(i => i.onerror = () => i.parentNode.remove());

// 고양이 셋. 그림마다 원래 보는 방향이 달라서 dir로 적어 둠(1 오른쪽, -1 왼쪽)
const CATS = [
  { say: ['냥', '냐앙'], run: ['kkam-run', 1], trick: ['kkam-pounce', -1], size: 24, x: .12, lane: 1.5, sp: 1.15 },
  { say: ['냐', '냥냥'], run: ['cheese-walk', -1], trick: ['cheese-jump', -1], size: 18, x: .45, lane: 5.5, sp: .8 },
  { say: ['냐옹', '냥?'], run: ['heung-run', -1], trick: ['heung-roll', 1], size: 22, x: .58, lane: 4, sp: .95 },
];
CATS.forEach((c, i) => {
  c.el = document.createElement('button');
  c.el.type = 'button'; c.el.className = 'pc cat'; c.el.setAttribute('aria-label', '고양이');
  c.el.innerHTML = `<img src="${src(c.run[0])}" alt="" draggable="false">`;
  c.el.style.zIndex = 30 - i; c.go = i % 2 ? -1 : 1; c.t = 0; c.left = rnd(15, 40); c.mode = 'run'; c.up = 0; c.vy = 0;
  new Image().src = src(c.trick[0]);
  cut.append(c.el);
  c.el.onclick = () => { c.vy = 5.4; say(c.el, c.say[Math.random() * 2 | 0]); };
});

if (EN) CATS.forEach((c, i) => { c.say = [['meow', 'meeow'], ['mew', 'meow meow'], ['mrow', 'meow?']][i]; c.el.setAttribute('aria-label', 'Cat'); });

let W = 1, H = 1;
function place() {
  W = poster.clientWidth; H = poster.clientHeight;
  const w = wide(), u = w ? H / 100 : Math.min(W / 100, H / 180), k = w ? 1 : 2;
  BANDS.forEach(([n, , a, b]) => { $(`[data-b=${n}]`).style.cssText += `;bottom:0;height:${(w ? a : b)[1]}%`; });
  PIECES.forEach(p => {
    const e = el[p[0]]; if (!e) return;
    const [l, b, s] = p[k];
    e.style.left = w ? l + '%' : l * W / 100 + s * (W / 100 - u) / 2 + 'px'; e.style.bottom = b + '%'; e.style.width = s * u + 'px'; e.style.transform = `rotate(${p[4]}deg)`;
  });
  CATS.forEach(c => { c.w = c.size * u * (w ? 1 : 1.05); c.el.style.width = c.w + 'px'; if (still) draw(c); });
}

function say(at, text) {
  document.querySelectorAll('.say').forEach(s => s.remove());
  const s = document.createElement('span'), r = at.getBoundingClientRect(), p = poster.getBoundingClientRect();
  s.className = 'say'; s.textContent = text; poster.append(s);
  const half = s.offsetWidth / 2 + 8;
  s.style.left = Math.min(p.width - half, Math.max(half, r.left - p.left + r.width / 2)) + 'px';
  s.style.top = Math.max(44, r.top - p.top + 8) + 'px';
  setTimeout(() => s.remove(), 1300);
}
cut.addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const p = PIECES[b.dataset.i]; if (!p[5]) return;
  say(b, p[5]); b.kick = 6;
});

// 마우스가 들판에 있으면 고양이들이 쫓아오고, 주인은 고개를 돌려 봄
const mouse = { x: .3, y: .5, on: 0 };
addEventListener('pointermove', e => {
  const r = poster.getBoundingClientRect();
  mouse.x = (e.clientX - r.left) / r.width; mouse.y = (e.clientY - r.top) / r.height; mouse.on = e.pointerType === 'mouse' ? 30 : 0;
});

function draw(c) {
  const [name, face] = c.mode === 'run' ? c.run : c.trick;
  const img = c.el.firstChild;
  if (!img.src.includes('/' + name + '.webp')) img.src = src(name);
  const roll = name === 'heung-roll', flip = c.go * face;
  const hop = still ? 0 : c.mode === 'run' ? Math.abs(Math.sin(c.t * .95)) * c.w * .13 : roll ? 0 : Math.abs(Math.sin(c.t * .5)) * c.w * .22;
  const tilt = still ? 0 : roll ? Math.sin(c.t * .9) * 9 : (c.t % 2 ? 4 : -4);
  c.el.style.left = c.x * W - c.w / 2 + 'px';
  c.el.style.bottom = c.lane * H / 100 + 'px';
  c.el.style.transform = `translateY(${-(hop + c.up)}px) rotate(${tilt}deg) scaleX(${flip})`;
}
let n = 0;
function tick() {
  n++;
  const w = wide();
  mouse.on = Math.max(0, mouse.on - 1);
  CATS.forEach((c, i) => {
    c.t++;
    if (c.vy || c.up) { c.up = Math.max(0, c.up + c.vy * c.w * .05); c.vy = c.up ? c.vy - 1.1 : 0; }
    if (--c.left < 0) { c.mode = c.mode === 'run' ? 'trick' : 'run'; c.left = c.mode === 'run' ? rnd(28, 65) : rnd(9, 17); if (c.mode === 'run' && !mouse.on) c.go = Math.random() < .5 ? -1 : 1; }
    if (c.mode === 'run') {
      const goal = mouse.x + (i - 1) * .1;
      if (mouse.on && mouse.y > .4 && Math.abs(goal - c.x) > .05) c.go = goal > c.x ? 1 : -1;
      c.x += c.go * c.sp * (w ? .0105 : .02);
      if (c.x < .05) c.go = 1; if (c.x > .95) c.go = -1;
    }
    draw(c);
  });
  if (n % 2) return; // 덩치들은 더 느리게
  PIECES.forEach((p, i) => {
    const e = el[p[0]]; if (!e) return;
    const s = Math.sin(n * .16 + i * 2); let y = 0, r = p[4], x = '';
    if (p[0] === 'cow-leap') { const j = Math.abs(Math.sin(n * .11)); y = -j * H * .055; r += Math.cos(n * .11) * 6; }
    else if (p[0] === 'calf') { y = -Math.abs(Math.sin(n * .42)) * H * .025; r += s * 5; }
    else if (p[0] === 'butterfly') { x = ` scaleX(${n % 4 ? 1 : .55})`; y = s * 9; }
    else if (/sunflower|peony|poppy|cornflower/.test(p[0])) r += (i % 2 ? 1 : -1) * n * .45;
    else if (p[0] === 'owner' || p[0] === 'barn') r += 0;
    else r += Math.round(s) * 1.3;
    if (e.kick) { y -= (e.kick % 2 ? 9 : 0); r += e.kick % 2 ? 4 : -4; e.kick--; }
    e.style.transform = `translateY(${y}px) rotate(${r}deg)${x}`;
  });
  const hx = (el.owner.offsetLeft + el.owner.offsetWidth / 2) / W, g = Math.max(-1, Math.min(1, (mouse.x - hx) * 1.8));
  head.style.transform = `translate(${g * 3}px, ${Math.max(0, Math.min(1, mouse.y - .3)) * 4}px) rotate(${g * 7 + Math.sin(n * .12) * 1.5}deg)`;
}

// 쪽지 뜯기: 눌러도 되고, 아래로 잡아당겨도 됨
$('#tabs').innerHTML = TABS.map((t, i) => t
  ? `<a href="${t[1]}" class="${t[2] ? 'main' : ''}" draggable="false" style="--x:${[-9, -3, -13, -6, 0, -11, -4, -8][i]}deg;--r:${[-.6, .8, -.3, .5, 0, -.9, .4, -.5][i]}deg"><span>${t[0]}</span></a>`
  : '<div class="gone" aria-hidden="true"></div>').join('');
document.querySelectorAll('#tabs a').forEach(a => {
  let y0 = null, x0 = 0, dy = 0;
  const tear = () => {
    if (a.classList.contains('torn')) return;
    a.style.setProperty('--from', getComputedStyle(a).transform); a.style.transform = ''; a.classList.remove('pull'); a.classList.add('torn');
    if (!still && el.barn && a.href.includes('contest')) { // 헛간이 눈앞까지 다가옴
      el.barn.style.zIndex = 80;
      el.barn.animate([{ transform: 'rotate(-2deg)' }, { transform: `translate(${W * .5 - el.barn.offsetLeft - el.barn.offsetWidth * .5}px, ${H * .7}px) scale(7)` }], { duration: 760, easing: 'steps(9)', fill: 'forwards' });
    }
    setTimeout(() => { location.href = a.href; }, still ? 0 : 760);
  };
  a.addEventListener('pointerdown', e => { if (e.button) return; y0 = e.clientY; x0 = e.clientX; dy = 0; a.setPointerCapture(e.pointerId); });
  a.addEventListener('pointermove', e => {
    if (y0 === null) return;
    dy = Math.max(0, e.clientY - y0); const dx = Math.max(-40, Math.min(40, e.clientX - x0));
    a.classList.add('pull'); a.style.transform = `translateY(${Math.min(dy, 30) * .5}px) rotate(${-dx * .35 + Math.min(dy, 60) * .12}deg)`;
    if (dy > 46) { y0 = null; tear(); }
  });
  const drop = () => { y0 = null; a.classList.remove('pull'); a.style.transform = ''; };
  a.addEventListener('pointerup', drop); a.addEventListener('pointercancel', drop);
  a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); tear(); });
});
addEventListener('pageshow', () => { document.querySelectorAll('#tabs .torn').forEach(a => a.classList.remove('torn')); if (el.barn) { el.barn.getAnimations().forEach(a => a.cancel()); el.barn.style.zIndex = 3; } });

addEventListener('resize', place);
place(); addEventListener('load', place);
if (still) CATS.forEach(draw); else setInterval(() => { if (!document.hidden) tick(); }, 100);
