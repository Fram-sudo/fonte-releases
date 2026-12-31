// Site de Fonte : bonne version selon l'appareil, visite, cartes, une seule vidéo à la fois.
{
const $$ = (s, r = document) => [...r.querySelectorAll(s)], ua = navigator.userAgent || '';
const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
document.body.dataset.platform = /Android/i.test(ua) ? 'android' : ios ? 'iphone' : 'desktop';
for (const w of $$('.tw')) {
  const b = $$('.tl button', w), p = $$('.tp .phone', w), cap = document.createElement('p');
  cap.className = 'cap'; w.querySelector('.tl').after(cap);
  let auto = true;
  const show = (i) => { b.forEach((x, j) => x.setAttribute('aria-selected', i === j)); p.forEach((x, j) => x.classList.toggle('on', i === j)); cap.innerHTML = b[i].querySelector('span').innerHTML; };
  b.forEach((x, i) => { x.onclick = () => { auto = false; show(i); x.scrollIntoView({ block: 'nearest', inline: 'center' }); }; x.onkeydown = (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); const y = b[(i + d + b.length) % b.length]; y.focus(); y.click(); } }; });
  show(0);
  let i = 0;
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) setInterval(() => { const r = w.getBoundingClientRect(); if (auto && r.height && r.top < innerHeight * 0.6 && r.bottom > innerHeight * 0.4) show((i = (i + 1) % b.length)); }, 4500);
}
for (const s of $$('.cards')) { const r = s.querySelector('.rail'); $$('[data-r]', s).forEach((x) => (x.onclick = () => r.scrollBy({ left: x.dataset.r * r.firstElementChild.offsetWidth * 1.07, behavior: 'smooth' }))); }
for (const s of $$('.stage')) s.closest('.hero').addEventListener('pointermove', (e) => { s.style.setProperty('--x', (e.clientX / innerWidth - 0.5) * 2); s.style.setProperty('--y', (e.clientY / innerHeight - 0.5) * 2); });
const vs = $$('video'); vs.forEach((v) => v.addEventListener('play', () => vs.forEach((o) => o !== v && o.pause())));
}
