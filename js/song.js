// 농장 노래. 누르기 전에는 소리가 안 나고, 켜 두면 다른 방으로 가도 이어서 나옴.
(() => {
  const KEY = 'mw-song', a = new Audio('audio/mw-farm.mp3?v=2'); a.loop = true; a.preload = 'none'; a.volume = .5;
  let on = false, held = false; // held: 영상이 나오는 동안 잠깐 멈춤
  const b = document.createElement('button'), gap = document.querySelector('#tabs .gone');
  b.type = 'button'; b.id = 'song';
  b.innerHTML = `<svg viewBox="0 0 120 92" aria-hidden="true"><path d="M30 26 84 4" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><path d="M30 26 84 4" stroke="#2a211a" stroke-width="3.5" stroke-linecap="round"/><path d="M5 23 113 19 116 87 8 90Z" fill="#fffaf0"/><path d="M11 29 107 25.500 110 81.500 14 84Z" fill="#d62d26"/><circle cx="40" cy="56" r="20" fill="#2a211a"/><g class="cone"><circle cx="40" cy="56" r="14.500" fill="none" stroke="#f6ebcc" stroke-width="2.500"/><circle cx="40" cy="56" r="7" fill="#fabc1e"/></g><path d="M68 36 102 35 102.500 50 68.500 51Z" fill="#f6ebcc"/><path class="pin" d="M78 37 78.500 50" stroke="#d62d26" stroke-width="3"/><circle cx="76" cy="67" r="6.500" fill="#fabc1e"/><circle cx="96" cy="66" r="6.500" fill="#fabc1e"/></svg><span></span>`;
  if (gap) gap.removeAttribute('aria-hidden'); (gap || document.body).append(b); if (!gap) b.className = 'room';
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify({ on, t: a.currentTime })); } catch (e) {} };
  const paint = () => { b.classList.toggle('on', on); b.lastChild.textContent = document.documentElement.lang === 'en' ? (on ? 'Music off' : 'Music on') : on ? '노래 끄기' : '노래 켜기'; };
  const start = () => a.play();
  b.onclick = e => { e.stopPropagation(); on = !on; paint(); if (on) start().catch(() => { on = false; paint(); }); else a.pause(); save(); };
  let old = {}; try { old = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) {}
  if (old.on) {
    on = true; a.currentTime = old.t || 0;
    const wake = e => { if (e.type === 'pointerdown' && b.contains(e.target)) return off(); off(); if (on) start().catch(() => {}); };
    const off = () => ['pointerdown', 'keydown'].forEach(k => removeEventListener(k, wake, true));
    start().catch(() => { if (on) ['pointerdown', 'keydown'].forEach(k => addEventListener(k, wake, true)); });
  }
  paint();
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (!on || held) return; if (document.hidden) { a.pause(); save(); } else start().catch(() => {}); });
  document.addEventListener('play', e => {
    const v = e.target; if (v.tagName !== 'VIDEO') return;
    held = true; a.pause();
    const back = () => { v.removeEventListener('pause', back); held = false; if (on && !document.hidden) start().catch(() => {}); };
    v.addEventListener('pause', back);
  }, true);
})();
