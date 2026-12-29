(() => {
const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fare = matchMedia('(hover:hover) and (pointer:fine)').matches;
const kis = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const NS = 'http://www.w3.org/2000/svg';
const el = (ad, oz, ust) => { const e = document.createElementNS(NS, ad); for (const k in oz) e.setAttribute(k, oz[k]); ust && ust.append(e); return e; };
let tohum = 7; const rast = () => (tohum = tohum * 16807 % 2147483647) / 2147483647;

/* ---------- Röntgen lambası ---------- */
const lamba = $('#lamba'), acilis = $('.acilis');
const L = { x: innerWidth / 2, y: innerHeight / 2, hx: innerWidth / 2, hy: innerHeight / 2, dokunus: 0 };
const boy = c => { if (lamba.className !== c) lamba.className = c; };
const altinda = e => {
  if (!e || !e.closest) return '';
  if (e.closest('button,a,input,dialog,.muhur')) return '';
  return e.closest('[data-rontgen]') ? 'buyuk' : 'kucuk';
};
if (fare) {
  addEventListener('pointermove', e => { L.hx = e.clientX; L.hy = e.clientY; boy(altinda(e.target)); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => boy(''));
} else {
  const tut = e => { const t = e.touches[0], h = altinda(document.elementFromPoint(t.clientX, t.clientY));
    L.hx = t.clientX; L.hy = t.clientY; L.dokunus = performance.now(); boy(h === 'buyuk' ? h : ''); };
  addEventListener('touchstart', tut, { passive: true }); addEventListener('touchmove', tut, { passive: true });
}

/* ---------- ZAKKUM harfleri ---------- */
const harfler = $$('h1 svg');
harfler.forEach(h => {
  h.addEventListener('pointerenter', () => h.classList.add('ac'));
  h.addEventListener('pointerleave', () => setTimeout(() => h.classList.remove('ac'), 350));
});
if (!fare && !sakin) { let n = 0; setInterval(() => { if (scrollY > innerHeight) return;
  harfler.forEach((h, i) => h.classList.toggle('ac', i === n % 6)); n++; }, 1900); }

/* ---------- Metin: kelimeler ışık aldıkça belirir ---------- */
const kelimeler = [];
$$('.satirlar p').forEach(p => {
  const ks = p.textContent.trim().split(/\s+/); p.textContent = '';
  ks.forEach((k, i) => { const s = document.createElement('span'); s.className = 's'; s.textContent = k; p.append(s, i < ks.length - 1 ? ' ' : ''); });
  kelimeler.push([p, $$('.s', p)]);
});

/* ---------- Gövde, yapraklar, kökler ---------- */
const ana = $('main'), govde = $('#govde'), uc = $('#uc');
let yol = [], yapraklar = [];
const yaprakCiz = (g, x, y, aci, boyu) => {
  const y1 = el('g', { transform: `translate(${x} ${y}) rotate(${aci})` }, g), c = el('g', { class: 'yaprak' }, y1), w = boyu * .13;
  let d = `M0 0H${boyu}M0 0C${boyu * .3} ${-w * 1.3} ${boyu * .7} ${-w} ${boyu} 0C${boyu * .7} ${w} ${boyu * .3} ${w * 1.3} 0 0`;
  for (let t = .08; t < .94; t += .035) { const gen = w * .98 * Math.pow(Math.sin(Math.PI * Math.pow(t, .85)), .8), ax = t * boyu;
    d += `M${ax} 0L${ax + gen * .7} ${-gen}M${ax} 0L${ax + gen * .7} ${gen}`; }
  el('path', { d }, c); yapraklar.push([y, c]);
};
const govdeKur = () => {
  const G = ana.clientWidth, Y = ana.offsetHeight, ust = ana.getBoundingClientRect().top, dar = G < 821;
  govde.replaceChildren(); yapraklar = []; tohum = 7;
  const svg = el('svg', { width: G, height: Y }, govde);
  const nk = $$('[data-govde]').map(e => { const [a, b] = e.dataset.govde.split('|'); return [G * +(dar ? b : a), e.getBoundingClientRect().top - ust, e.dataset.yaprak]; });
  let d = `M${nk[0][0]} ${nk[0][1]}`, d2 = `M${nk[0][0] + 5} ${nk[0][1]}`;
  for (let i = 1; i < nk.length; i++) { const [x0, y0] = nk[i - 1], [x1, y1] = nk[i], o = (y1 - y0) * .55;
    d += `C${x0} ${y0 + o} ${x1} ${y1 - o} ${x1} ${y1}`;
    d2 += `C${x0 - 9} ${y0 + o} ${x1 + 12} ${y1 - o} ${x1 - (i % 2 ? 4 : -4)} ${y1}`; }
  const p = el('path', { d, class: 'g' }, svg); el('path', { d: d2, class: 'g2' }, svg);
  const B = p.getTotalLength(), adim = Math.max(60, B / 40 | 0); yol = [];
  for (let i = 0; i <= adim * 4; i++) { const q = p.getPointAtLength(B * i / (adim * 4)); yol.push([q.y, q.x]); }
  const b = dar ? 120 : 230;
  nk.forEach(([x, y, yp]) => { if (!yp) return; const yon = +yp;
    yaprakCiz(svg, x, y, yon > 0 ? -28 : 208, b); yaprakCiz(svg, x, y, yon > 0 ? 14 : 166, b * .86); yaprakCiz(svg, x, y, yon > 0 ? 205 : -25, b * .6); });
  const [kx, ky] = nk[nk.length - 1], son = $('footer').getBoundingClientRect().top - ust + innerHeight * .3; let k = '';
  for (let i = 0; i < 15; i++) { let x = kx, y = ky, yon = (i / 14 - .5) * 2.5; k += `M${x} ${y}`;
    while (y < son && x > -40 && x < G + 40) { yon += (rast() - .5) * .5; yon *= .965; const a = 34 + rast() * 40; x += Math.sin(yon) * a; y += Math.max(8, Math.cos(yon) * a); k += `L${x.toFixed(1)} ${y.toFixed(1)}`;
      if (rast() < .16) k += `l${((rast() - .5) * 90).toFixed(1)} ${(20 + rast() * 50).toFixed(1)}M${x.toFixed(1)} ${y.toFixed(1)}`; } }
  el('path', { d: k, class: 'kok', 'stroke-linejoin': 'round' }, svg);
};

/* ---------- Filmler ---------- */
const filmler = $$('[data-film]').map(f => {
  const v = $('video', f), sure = $('.sure', f), oynat = $('[data-is=oynat]', f), ses = $('[data-is=ses]', f), tam = $('[data-is=tam]', f);
  v.controls = false; let durdu = sakin;
  const yaz = () => { oynat.setAttribute('aria-pressed', !v.paused); oynat.setAttribute('aria-label', v.paused ? 'Oynat' : 'Durdur');
    ses.setAttribute('aria-pressed', !v.muted); $('span', ses).textContent = v.muted ? 'Sesi aç' : 'Sesi kapat'; };
  const cal = () => v.play().catch(() => {});
  const gec = () => { if (v.paused) { durdu = false; cal(); } else { durdu = true; v.pause(); } };
  oynat.onclick = gec; v.onclick = gec;
  ses.onclick = () => { v.muted = !v.muted; if (!v.muted) { filmler.forEach(o => { if (o.v !== v) o.v.muted = true; }); durdu = false; cal(); } };
  tam.onclick = () => v.requestFullscreen ? v.requestFullscreen() : v.webkitEnterFullscreen && v.webkitEnterFullscreen();
  ['play', 'pause', 'volumechange'].forEach(o => v.addEventListener(o, yaz));
  v.addEventListener('timeupdate', () => { if (v.duration) { const o = v.currentTime / v.duration * 100; sure.value = o; sure.style.setProperty('--o', o + '%'); } });
  sure.oninput = () => { if (v.duration) { v.currentTime = sure.value / 100 * v.duration; sure.style.setProperty('--o', sure.value + '%'); } };
  new IntersectionObserver(([g]) => { if (g.isIntersecting) { if (!durdu) cal(); } else { v.pause(); } }, { threshold: .15 }).observe(v);
  yaz(); return { v };
});
const kahraman = $('.cicek video');
const cicektenBasla = () => { kahraman.currentTime = 5.4; }; // ilk kare toz değil, açılan çiçek olsun
kahraman.readyState ? cicektenBasla() : kahraman.addEventListener('loadedmetadata', cicektenBasla, { once: true });
if (sakin) { kahraman.removeAttribute('autoplay'); kahraman.pause(); }
else new IntersectionObserver(([g]) => g.isIntersecting ? kahraman.play().catch(() => {}) : kahraman.pause()).observe(kahraman);
const serit = $('.serit video'), pencere = $('.serit .pencere'), odaV = $('.oda video');

/* ---------- Ölçümlerin titreşimleri ---------- */
const TAU = Math.PI * 2, tik = Array.from({ length: 34 }, () => [rast(), .35 + rast() * .65]);
const yumusak = v => { v = kis(v); return v * v * (3 - 2 * v); };
const dalga = [
  (x, t) => Math.sin(TAU * (4 * x - t * .78)) * Math.pow(Math.sin(Math.PI * x), .6),
  (x, t) => Math.sin(TAU * (74 * x - t * 3)) * (.45 + .55 * Math.sin(TAU * (3 * x - t * .6))),
  (x, t) => { let v = 0; for (const [a, g] of tik) { const u = (((x - a - t * .02) % 1) + 1.5) % 1 - .5; if (Math.abs(u) < .008) v += g * Math.cos(u * 1500) * Math.exp(-Math.abs(u) * 480); } return v; },
  (x, t) => Math.sin(TAU * (62 * (1 - Math.pow(.05, x)) / 3 * 1 - t * .7)) * (.5 + .5 * x),
  (x, t) => -.55 + 1.1 * yumusak((x - .36) / .28) + .09 * Math.sin(TAU * (9 * x - t)),
  (x, t) => { const u = ((x - t * .05) % 1 + 1) % 1; return (u < .12 ? yumusak(u / .12) : Math.exp(-(u - .12) * 4.2)) * 1.5 - .5; }
];
const olcumler = $$('.olcum').map((s, i) => { const o = { s, c: $('canvas', s), f: dalga[i], g: .3, ust: false, gor: false, mx: .5 };
  s.addEventListener('pointerenter', () => o.ust = true); s.addEventListener('pointerleave', () => o.ust = false);
  s.addEventListener('pointermove', e => o.mx = e.clientX / innerWidth, { passive: true });
  new IntersectionObserver(([g]) => o.gor = g.isIntersecting).observe(s); return o; });
const olcumCiz = (o, t) => {
  const r = o.s.getBoundingClientRect(), orta = r.top + r.height / 2, et = fare ? o.ust : Math.abs(orta - innerHeight / 2) < r.height / 2;
  o.g += ((et ? 1 : .3) - o.g) * .07;
  const W = o.s.clientWidth, H = 92, k = Math.min(devicePixelRatio, 2), c = o.c;
  if (c.width !== (W * k | 0)) { c.width = W * k; c.height = H * k; }
  const x = c.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H); x.beginPath();
  for (let i = 0; i <= W; i += 1) { const u = i / W, yakin = fare && et ? .45 + .6 * Math.exp(-Math.pow((u - o.mx) * 4.5, 2)) : 1, y = H / 2 - kis(o.f(u, t) * yakin, -1.3, 1.3) * o.g * 34; i ? x.lineTo(i, y) : x.moveTo(i, y); }
  const a = kis((o.g - .3) / .7); x.strokeStyle = a > .5 ? '#e8638a' : '#ece8df'; x.globalAlpha = .38 + a * .6; x.lineWidth = 1; x.stroke();
};

/* ---------- Kapanış: çiçek toza döner, dokununca yeniden var olur ---------- */
const alt = $('footer'), tuval = $('canvas', alt), ham = atob(window.ZAKKUM_CICEK || ''), toz = [];
const say = Math.min(ham.length / 3 | 0, innerWidth < 821 ? 5200 : 9000);
for (let i = 0; i < say; i++) { const a = rast() * TAU, r = .15 + Math.pow(rast(), .6) * .95;
  toz.push([ham.charCodeAt(i * 3) / 255 - .52, ham.charCodeAt(i * 3 + 1) / 255 - .5, ham.charCodeAt(i * 3 + 2) / 255, Math.cos(a) * r, Math.sin(a) * r, rast() * TAU, rast()]); }
let dag = 0, topla = false, altGor = false, varis = 0;
new IntersectionObserver(([g]) => altGor = g.isIntersecting).observe(alt);
if (fare) { alt.addEventListener('pointerenter', () => topla = true); alt.addEventListener('pointerleave', () => topla = false); }
else tuval.addEventListener('click', () => topla = !topla);
const tozCiz = t => {
  const W = alt.clientWidth, H = alt.clientHeight, k = Math.min(devicePixelRatio, 1.5), r = alt.getBoundingClientRect();
  if (tuval.width !== (W * k | 0) || tuval.height !== (H * k | 0)) { tuval.width = W * k; tuval.height = H * k; }
  if (r.top > innerHeight * .4) varis = t; // önce bütün çiçek, sonra 16 sn'lik döngü: dağıl, yeniden var ol
  const hedef = sakin || topla ? 0 : (t - varis) % 16 > 3.5 && (t - varis) % 16 < 11 ? 1 : 0; dag += (hedef - dag) * (sakin ? 1 : .028);
  const x = tuval.getContext('2d'); x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H); x.fillStyle = '#ece8df';
  const b = Math.min(H * 1.02, W * 1.65), cx = W / 2, cy = H * .43, fx = L.hx - r.left, fy = L.hy - r.top;
  for (const q of toz) { const d = yumusak(dag * 1.7 - q[6] * .7);
    let X = cx + q[0] * b * .5625 * (1 - d) + d * q[3] * W * .62 + Math.sin(t * .3 + q[5]) * (1 + d * 16);
    let Y = cy + q[1] * b * (1 - d) + d * q[4] * H * .58 + Math.cos(t * .24 + q[5]) * (1 + d * 16);
    if (fare && topla) { const dx = X - fx, dy = Y - fy, m = dx * dx + dy * dy; if (m < 8100) { const i = (1 - Math.sqrt(m) / 90) * .45; X += dx * i; Y += dy * i; } }
    x.globalAlpha = (.25 + q[2] * .75) * (1 - d * .25); const s = q[2] > .75 ? 1.7 : 1.05; x.fillRect(X, Y, s, s); }
};

/* ---------- Odada yürüyüş ---------- */
const yuru = $('.yuruyus'), odalar = $$('li', yuru).map(li => ({ li, img: $('img', li), yazi: $('span', li) }));
const yuruyusCiz = vh => {
  const r = yuru.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return;
  const f = kis(-r.top / (r.height - vh)) * (odalar.length - 1);
  odalar.forEach(({ li, img, yazi }, i) => { const u = f - i, o = 1 - yumusak((Math.abs(u) - .28) / .44);
    li.style.opacity = o; li.style.visibility = o > .01 ? 'visible' : 'hidden'; li.style.zIndex = Math.abs(u) <= .5 ? 1 : 0;
    yazi.style.opacity = kis((.46 - Math.abs(u)) / .12); // iki alt yazı hiç üst üste gelmez
    img.style.transform = `scale(${1.03 + u * .06})`; img.style.objectPosition = `${50 + u * 45}% 50%`; });
};

/* ---------- Tek akış döngüsü ---------- */
let sonY = -1, tipY = 0;
const kaydir = () => {
  const vh = innerHeight, ust = ana.getBoundingClientRect().top, hedef = vh * .68 - ust;
  tipY = sakin ? ana.offsetHeight : hedef; govde.style.height = kis(tipY, 0, ana.offsetHeight) + 'px';
  let i = yol.findIndex(q => q[0] >= tipY); const q = i > 0 ? yol[i] : null;
  uc.style.opacity = q && !sakin ? 1 : 0; if (q) uc.style.transform = `translate(${q[1]}px,${tipY}px)`;
  yapraklar.forEach(([y, c]) => c.classList.toggle('ac', tipY > y + 20));
  kelimeler.forEach(([p, ks]) => { const r = p.getBoundingClientRect(), o = sakin ? 1 : kis((vh * .86 - r.top) / (r.height + vh * .22)), n = Math.ceil(o * ks.length); ks.forEach((s, i) => s.classList.toggle('y', i < n)); });
  if (!sakin) yuruyusCiz(vh);
  if (!sakin) { const r = pencere.getBoundingClientRect(), o = kis((vh - r.top) / (vh + r.height)); serit.style.transform = `translateX(${-(serit.offsetWidth - innerWidth) * o}px)`; }
};
const don = ms => {
  const t = ms / 1000;
  if (sonY !== scrollY) { sonY = scrollY; kaydir(); if (fare && lamba.className) boy(altinda(document.elementFromPoint(L.hx, L.hy))); }
  if (!fare && ms - L.dokunus > 900) { const r = acilis.getBoundingClientRect(); if (!sakin && r.bottom > innerHeight * .55) { L.hx = innerWidth * (.5 + .3 * Math.sin(t * .5)); const b = $('h1').getBoundingClientRect(); L.hy = b.top + b.height * (.66 + .2 * Math.sin(t * .83)); boy('buyuk'); } else boy(''); }
  L.x += (L.hx - L.x) * (sakin ? 1 : .16); L.y += (L.hy - L.y) * (sakin ? 1 : .16); lamba.style.transform = `translate3d(${L.x}px,${L.y}px,0)`;
  olcumler.forEach(o => o.gor && olcumCiz(o, sakin ? 0 : t)); if (altGor) tozCiz(sakin ? 0 : t);
  requestAnimationFrame(don);
};
new ResizeObserver(() => { govdeKur(); sonY = -1; }).observe(ana);
requestAnimationFrame(don);

/* ---------- Gezinme: bulunulan bölüm ---------- */
const bag = $$('nav a[href^="#"]');
const izle = new IntersectionObserver(gs => gs.forEach(g => { const a = bag.find(b => b.hash === '#' + g.target.id); if (a) g.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), { rootMargin: '-45% 0px -54% 0px' });
$$('section[id]').forEach(s => izle.observe(s));

/* ---------- Büyütme ---------- */
const kutu = $('dialog'), resim = $('img', kutu), yazi = $('.bar p', kutu), cevir = $('.cevir', kutu), plakalar = $$('.plaka');
let no = 0, tur = 'dikey';
const goster = () => { const p = plakalar[no]; resim.src = `img/HAFIZA_${tur}_${p.dataset.an}sn.jpg`; const y = `${p.dataset.an.replace('_', '.')} sn · ${$('em', p).textContent}${tur === 'oda' ? ' · oda' : ''}`; resim.alt = y; yazi.textContent = y; cevir.textContent = tur === 'oda' ? 'Dikey' : 'Oda'; };
const git = a => { no = (no + a + plakalar.length) % plakalar.length; goster(); };
plakalar.forEach((p, i) => p.addEventListener('click', e => { no = i; tur = e.target.classList.contains('od') || e.detail === 0 && innerWidth > 820 ? 'oda' : 'dikey'; goster(); kutu.showModal(); }));
odalar.forEach(({ li }, i) => $('button', li).addEventListener('click', () => { no = i; tur = 'oda'; goster(); kutu.showModal(); }));
$('.geri', kutu).onclick = () => git(-1); $('.ileri', kutu).onclick = () => git(1); $('.kapat', kutu).onclick = () => kutu.close();
cevir.onclick = () => { tur = tur === 'oda' ? 'dikey' : 'oda'; goster(); };
kutu.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') git(-1); if (e.key === 'ArrowRight') git(1); });
kutu.addEventListener('click', e => { if (e.target.tagName === 'FIGURE' || e.target === resim) kutu.close(); });
let bx = 0; kutu.addEventListener('touchstart', e => bx = e.touches[0].clientX, { passive: true });
kutu.addEventListener('touchend', e => { const f = e.changedTouches[0].clientX - bx; if (Math.abs(f) > 50) git(f < 0 ? 1 : -1); });
})();
