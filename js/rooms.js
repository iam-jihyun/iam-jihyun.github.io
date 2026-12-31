/* MW 팜의 작은 방 둘: 주인 신분증(owner.html), 농장 우체통(letter.html) */
const EN = document.documentElement.lang === 'en', T = (ko, en) => EN ? en : ko; // en.html 쪽은 영어로
const $ = s => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const step = (from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return { transform: `translate(${from[0] + (to[0] - from[0]) * t}px, ${from[1] + (to[1] - from[1]) * t - (i % 2 ? 9 : 0)}px) rotate(${i % 2 ? 2 : -2}deg)`, easing: 'step-end' }; });

/* ---------- 신분증 ---------- */
if ($('#flip')) {
  const RIB = { 최우수상: 'red', 우수상: 'blue', 장려상: 'yellow' };
  const NAME = { diinye: '디인예', dah: '흐르는 경계', geumsaek: '금색 서정', dfoo: '디푸', psyche: 'PSYCHE-TYPE', seocheon: '서천일화', 'i-like': 'I LIKE', tagger: 'You are a tagger', olympos: '올림포스의 눈과 동심의 여신' };
  if (EN) BIO.awards.forEach(a => { NAME[a.link] = window.EN_SITE.works[a.link].name; });
  $('#wins').innerHTML = BIO.awards.map(a => `<li><a href="${T('contest', 'contest-en')}.html#${a.link}"><img src="images/farm/rib-${RIB[a.prize]}.webp?3" alt=""><b>${NAME[a.link]}</b><span>${EN ? window.EN_SITE.awards[a.link].replace('Digital Arts & Humanities', 'DAH') : a.title.replace(/^제 /, '제')}</span><strong>${a.year} ${EN ? window.EN_SITE.prize[a.prize][0] : a.prize}</strong></a></li>`).join('');
  const [front, back] = document.querySelectorAll('.side');
  $('#flip').onclick = () => { const b = $('#card').classList.toggle('turned'); front.inert = b; back.inert = !b; $('#flip').textContent = b ? T('앞면 보기', 'See the front') : T('뒷면 보기', 'See the back'); };
  $('#photo').onclick = () => $('#photo').classList.toggle('on');
  if (!still) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const c = $('#card').style; c.setProperty('--ry', ((e.clientX / innerWidth - .5) * 9).toFixed(1) + 'deg'); c.setProperty('--rx', ((.5 - e.clientY / innerHeight) * 7).toFixed(1) + 'deg'); });
}

/* ---------- 우체통 ---------- */
const form = $('form.send');
if (form) {
  const note = $('.form-note'), btn = $('.foot button'), env = $('#env'), cat = $('#cat'), box = $('#box'), done = $('#done');
  $('#mail').href = 'mailto:' + SITE.email; $('#mail').textContent = SITE.email;
  const play = (el, k, o) => el.animate(k, { fill: 'both', ...o }).finished;
  const fly = async () => { // 편지지가 봉투가 되고, 우체통에 들어가고, 고양이가 물고 감
    if (still) { box.classList.add('shut'); return; }
    const f = form.getBoundingClientRect(), b = box.getBoundingClientRect(), w = Math.min(300, innerWidth * .5);
    await play(form, [{ transform: 'none', opacity: 1 }, { transform: 'scale(.55, .3)', opacity: 1, offset: .9 }, { transform: 'scale(.5, .25)', opacity: 0 }], { duration: 420, easing: 'steps(6)' });
    env.hidden = false; env.style.width = w + 'px'; const h = w * .68;
    const from = [f.left + f.width / 2 - w / 2, f.top + f.height / 2 - h / 2], to = [b.left + b.width * .4 - w / 2, b.top + b.height * .24 - h / 2];
    await play(env, [{ transform: `translate(${from[0]}px, ${from[1]}px) rotate(-4deg)` }, { transform: `translate(${(from[0] + to[0]) / 2}px, ${Math.min(from[1], to[1]) - 60}px) rotate(-14deg) scale(.7)` }, { transform: `translate(${to[0]}px, ${to[1]}px) rotate(-3deg) scale(.22)` }], { duration: 800, easing: 'steps(10)' });
    env.hidden = true; box.classList.add('shut', 'hop'); await new Promise(r => setTimeout(r, 420));
    cat.hidden = false; const cw = cat.offsetWidth, y = Math.min(innerHeight - cat.offsetHeight - 12, b.bottom - cat.offsetHeight * .8);
    play(cat, step([b.left + b.width * .3, y], [-cw - 60, y], 11), { duration: 950 }).then(() => { cat.hidden = true; });
  };
  form.onsubmit = async e => {
    e.preventDefault(); const f = Object.fromEntries(new FormData(form));
    if (!f.name.trim()) { note.textContent = T('이름을 적어 주세요.', 'Please write your name.'); form.elements.name.focus(); return; }
    if (!/^\S+@\S+\.\S+$/.test(f.email)) { note.textContent = T('답장 받을 이메일을 확인해 주세요.', 'Please check your email address.'); form.elements.email.focus(); return; }
    if (!f.message.trim()) { note.textContent = T('하고 싶은 말을 적어 주세요.', 'Please write a message.'); form.elements.message.focus(); return; }
    btn.disabled = true; note.textContent = T('보내는 중', 'Sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ access_key: SITE.formKey, subject: `[Portfolio] ${f.name.trim()}님의 메시지`, from_name: 'iam-jihyun.github.io', name: f.name.trim(), email: f.email, message: f.message }) });
      if (!(await res.json()).success) throw 0;
      note.textContent = ''; await fly(); form.reset(); form.hidden = true; done.hidden = false; done.focus();
    } catch { note.innerHTML = `${T('보내지 못했어요.', 'It could not be sent.')} <a href="mailto:${SITE.email}">${T('이메일로 바로 보내기', 'Send an email instead')}</a>`; }
    btn.disabled = false;
  };
  $('#again').onclick = () => { form.getAnimations().forEach(a => a.cancel()); done.hidden = true; form.hidden = false; box.classList.remove('shut', 'hop'); form.elements.name.focus(); };
}
