// 우주 시안 A·B가 함께 쓰는 작품 정보와 작품 상세 화면
// 작품 글·이미지는 전부 js/data.js에서 가져옴.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

const AWARD = {};
BIO.awards.forEach(a => { if (a.link && !AWARD[a.link]) AWARD[a.link] = a.prize; });
const ITEM = {};
const WORKS = [];
CATEGORY_ORDER.forEach(c => CATEGORIES[c].items.forEach(it => {
  if (!it.id || !PROJECTS[it.id] || PROJECTS[it.id].hidden || ITEM[it.id]) return;
  ITEM[it.id] = { ...it, cat: c };
  WORKS.push(it.id);
}));
const yearOf = id => {
  const m = `${(ITEM[id] && ITEM[id].date) || ''} ${PROJECTS[id].headline || ''}`.match(/20\d\d(-[12])?/);
  return m ? m[0] : '';
};
const byNew = WORKS.filter(id => ITEM[id].cat !== 'experience')
  .sort((a, b) => (yearOf(b) || '0').localeCompare(yearOf(a) || '0'));
const NO = {};
[...byNew].reverse().forEach((id, i) => { NO[id] = String(i + 1).padStart(3, '0'); });
const SELECTED = ['diinye', 'dah', 'geumsaek', 'dfoo', 'mementorium', 'psyche'];
const CAT_KO = { awards: '수상작', design: '디자인', interactive: '인터랙티브', experience: '경력', archive: '아카이브' };
const CAT_EN = { awards: 'AWARD', design: 'DESIGN', interactive: 'INTERACTIVE', experience: 'EXPERIENCE', archive: 'ARCHIVE' };

const after = (p, re) => { const i = p.body.findIndex(b => b[0] === 'sub' && re.test(b[1])); const n = i >= 0 && p.body.slice(i + 1).find(b => b[0] === 'p'); return n ? n[1] : ''; };
const toolsOf = p => after(p, /Tools/i).split('\n').map(l => l.replace(/^[•\s]+/, '').replace(/\s*\(.*$/, '').trim()).filter(Boolean);
const kindOf = id => {
  const p = PROJECTS[id];
  const src = `${(ITEM[id] && ITEM[id].date) || ''} ${p.headline || ''} ${after(p, /Role/i)} ${p.body.filter(b => b[0] === 'sub').map(b => b[1]).join(' ')}`;
  return /팀 프로젝트|Team Project/i.test(src) ? '팀' : /개인 프로젝트|Solo Project/i.test(src) ? '개인' : '';
};
const roleOf = p => { const r = after(p, /Role/i).split('\n')[0].split(/\s[가-힣]/)[0].replace(/^(Solo|Team) Project\s*[—-]\s*/i, '').trim(); return r.length > 60 ? r.slice(0, 58) + '…' : r; };
const tagOf = id => { for (const b of PROJECTS[id].body) { if (b[0] !== 'p') continue; const m = b[1].match(/“([^”]{4,60})”/); if (m) return m[1]; } return ''; };
const introP = id => PROJECTS[id].body.find(b => b[0] === 'p' && !/^Project\s*:/.test(b[1]) && !/^[•\[]/.test(b[1]) && b[1].length > 40);
const sumOf = (id, max = 110) => {
  const p = introP(id); if (!p) return '';
  const t = p[1].replace(/^“[^”]*”\s*/, '').replace(/\n/g, ' ');
  const parts = t.split(/(?<=[.!?。])\s+/); let out = '';
  for (const s of parts) { if (out && (out + s).length > max) break; out += (out ? ' ' : '') + s; }
  return out;
};
const factsOf = id => {
  const p = PROJECTS[id];
  return [['연도', yearOf(id)], ['형태', [kindOf(id) && `${kindOf(id)} 프로젝트`, ITEM[id] ? CAT_KO[ITEM[id].cat] : ''].filter(Boolean).join(' · ')], ['역할', roleOf(p)], ['도구', toolsOf(p).join(', ')], ['수상', AWARD[id] || '']].filter(r => r[1]);
};
// 작품마다 정해진 가짜 천구 좌표 (이름으로 계산해서 늘 같음)
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const coordOf = id => {
  const h = hash(id);
  const ra = h % 24, ram = (h >>> 5) % 60, dec = ((h >>> 11) % 140) - 70, decm = (h >>> 3) % 60;
  return { ra, ram, dec, decm, txt: `RA ${String(ra).padStart(2, '0')}h ${String(ram).padStart(2, '0')}m · DEC ${dec >= 0 ? '+' : '−'}${String(Math.abs(dec)).padStart(2, '0')}° ${String(decm).padStart(2, '0')}′` };
};

/* ---------- 작품 상세: 왼쪽은 그림, 오른쪽은 짧은 정보가 따라옴 ---------- */
function workDetail(id, opt = {}) {
  const p = PROJECTS[id];
  const imgs = [];
  if (p.video) imgs.push(`<video src="${p.video}" poster="${img(p.poster)}" controls playsinline preload="metadata"></video>`);
  (p.heroes || (p.hero ? [p.hero] : [])).forEach(h => imgs.push(`<img src="${img(h)}" alt="" loading="lazy">`));
  // 본문 속 그림도 순서대로, 캡션은 그림 아래에
  let lastCapTarget = -1;
  p.body.forEach(([t, v]) => {
    if (t === 'img') { imgs.push(`<img src="${img(v)}" alt="" loading="lazy">`); lastCapTarget = imgs.length - 1; }
    else if (t === 'slides' || t === 'imgs') { const start = imgs.length; v.forEach(s => imgs.push(`<img src="${img(s)}" alt="" loading="lazy">`)); lastCapTarget = start; }
    else if (t === 'h') imgs.push(`<p class="dsec">${esc(v.replace(/^[\[<]\s*|\s*[\]>]$/g, ''))}</p>`);
    else if (t === 'cap' && lastCapTarget >= 0) { imgs[lastCapTarget] = `<figure>${imgs[lastCapTarget]}<figcaption>${esc(v)}</figcaption></figure>`; lastCapTarget = -1; }
  });
  // 긴 글은 접어 둠
  const intro = introP(id);
  let skip = false;
  const text = p.body.filter(([t, v]) => {
    if (t === 'sub' && /Tools|^\[\s*(Team |Solo )?Project\s*\]$/i.test(v.trim())) { skip = /Tools/i.test(v); return false; }
    if (skip && t === 'p') { skip = false; return false; }
    skip = false;
    if (t === 'p' && (/^Project\s*:/.test(v) || v === (intro && intro[1]))) return false;
    return t === 'p' || t === 'sub';
  }).map(([t, v]) => t === 'sub' ? `<p class="sub">${esc(v.replace(/^[※\s]*\[\s*|\s*\]\s*$/g, '').replace(/\s*\]\s*:\s*/, ' — '))}</p>` : `<p>${esc(v)}</p>`).join('');

  const list = ITEM[id] && ITEM[id].cat === 'experience' ? WORKS.filter(w => ITEM[w].cat === 'experience') : byNew;
  const i = list.indexOf(id);
  const prev = i > 0 ? list[i - 1] : null, next = i >= 0 && i < list.length - 1 ? list[i + 1] : null;
  const links = (p.links || []).map(([label, href]) => {
    const ext = /^https?:/.test(href);
    return `<a class="btn" href="${ext ? href : href.replace(/^project\.html\?p=/, '#/w/')}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(label)} ↗</a>`;
  }).join('');
  const label = opt.label ? opt.label(id) : (NO[id] ? `No. ${NO[id]}` : CAT_EN[p.cat]);

  return `
  <main class="detail">
    <aside class="dinfo">
      <a class="back" href="${p.returnTo ? `#/w/${p.returnTo}` : '#/#all'}">← 목록으로</a>
      <p class="dno">${esc(label)}</p>
      <h1>${esc(p.title)}</h1>
      ${tagOf(id) ? `<p class="dtag">“${esc(tagOf(id))}”</p>` : ''}
      ${intro ? `<p class="dsum">${esc(intro[1].replace(/^“[^”]*”\s*/, ''))}</p>` : ''}
      ${ITEM[id] ? `<dl class="facts">${factsOf(id).map(([k, v]) => `<div${k === '수상' ? ' class="aw"' : ''}><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
      ${links ? `<div class="dlinks">${links}</div>` : ''}
      ${text ? `<details class="more"><summary>작업 설명 자세히 읽기</summary><div class="mtext">${text}</div></details>` : ''}
      <nav class="dnav">
        ${prev ? `<a href="#/w/${prev}">← ${esc(ITEM[prev].title)}</a>` : '<span></span>'}
        ${next ? `<a href="#/w/${next}">${esc(ITEM[next].title)} →</a>` : '<span></span>'}
      </nav>
    </aside>
    <div class="dimgs">${imgs.join('')}</div>
  </main>`;
}
function archiveDetail(i) {
  const a = CATEGORIES.archive.items[i];
  return `
  <main class="detail">
    <aside class="dinfo">
      <a class="back" href="#/#all">← 목록으로</a>
      <p class="dno">ARCHIVE</p>
      <h1>${esc(a.title)}</h1>
      <p class="dsum">${esc(a.note)}</p>
      <dl class="facts"><div><dt>기록</dt><dd>${esc(a.meta)}</dd></div></dl>
    </aside>
    <div class="dimgs">${a.images.map(s => `<img src="${img(s)}" alt="" loading="lazy">`).join('')}</div>
  </main>`;
}

/* ---------- 연락 폼 ---------- */
function bindForm() {
  const form = $('form.send'); if (!form) return;
  const note = $('.form-note', form), btn = $('button[type=submit]', form);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) { note.textContent = '이름과 이메일을 정확히 적어 주세요.'; return; }
    btn.disabled = true; note.textContent = '보내는 중...';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: SITE.formKey, subject: `[Portfolio] ${f.name.trim()}님의 메시지`, from_name: 'iam-jihyun.github.io', name: f.name.trim(), email: f.email, message: f.message || '(메시지 없음)' }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.reset(); note.textContent = '보냈습니다. 감사합니다.';
    } catch {
      note.innerHTML = `보내지 못했습니다. <a href="mailto:${SITE.email}">${SITE.email}</a>로 직접 보내 주세요.`;
    } finally { btn.disabled = false; }
  });
}
function bindFilters() {
  $$('.filters button').forEach(b => b.onclick = () => {
    $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('[data-cat]').forEach(li => { li.hidden = b.dataset.f !== 'all' && li.dataset.cat !== b.dataset.f; });
  });
}
const filtersHTML = () => ['all', 'awards', 'design', 'interactive', 'archive']
  .map(c => `<button type="button" data-f="${c}" aria-pressed="${c === 'all'}">${c === 'all' ? '전체' : esc(CAT_KO[c])}</button>`).join('');

// 화면 바꾸기: 페이지마다 home()을 넘겨줌
function startRouter({ home, afterHome, frame = x => x, label }) {
  const go = () => {
    const [path, anchor] = location.hash.replace(/^#/, '').split('#');
    let m;
    const app = $('#app');
    if ((m = path.match(/^\/w\/(.+)$/)) && PROJECTS[decodeURIComponent(m[1])]) {
      const id = decodeURIComponent(m[1]);
      document.title = `${PROJECTS[id].title} | LEE JIHYUN`;
      app.innerHTML = frame(workDetail(id, { label }));
    } else if ((m = path.match(/^\/a\/(\d+)$/)) && CATEGORIES.archive.items[m[1]]) {
      app.innerHTML = frame(archiveDetail(m[1]));
    } else {
      document.title = 'LEE JIHYUN · 한 장에 세계를 담는 그래픽 디자이너';
      app.innerHTML = frame(home());
      bindFilters(); bindForm(); afterHome && afterHome();
    }
    if (anchor) { const el = document.getElementById(anchor); if (el) requestAnimationFrame(() => el.scrollIntoView()); }
    else scrollTo(0, 0);
  };
  addEventListener('hashchange', go);
  go();
}
