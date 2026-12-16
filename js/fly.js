/* Home hero: fly in over Oman, dive to Bousher, rise again while the services come out */
(() => {
const $ = id => document.getElementById(id);
const fly = $('fly'); if (!fly) return;
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const R = 6378137, D2R = Math.PI / 180;
const MX = lo => R * lo * D2R, MY = la => R * Math.log(Math.tan(Math.PI / 4 + la * D2R / 2));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const seg = (p, a, b) => clamp((p - a) / (b - a), 0, 1);
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const sm = (x, a, b) => { const t = seg(x, a, b); return t * t * (3 - 2 * t) };
const isAr = () => root.lang === 'ar';

const LAYERS = [
 { src: 'img/L0.jpg', x0: 5721821.83, y1: 3110983.62, res: 400, w: 2504, h: 3207 },
 { src: 'img/L1.jpg', x0: 6378606.82, y1: 2777797.99, res: 90, w: 2473, h: 1754 },
 { src: 'img/L2.jpg', x0: 6474341.58, y1: 2716894.18, res: 13, w: 4110, h: 1962 }
];
const BORDER = window.OMAN_BORDER || [];
const cities = [
 ['Muscat', 'مسقط', 58.383, 23.588, 'cap'], ['Sohar', 'صحار', 56.709, 24.347], ['Nizwa', 'نزوى', 57.533, 22.933, 'l'], ['Sur', 'صور', 59.529, 22.566],
 ['Duqm', 'الدقم', 57.70, 19.66], ['Salalah', 'صلالة', 54.089, 17.019], ['Khasab', 'خصب', 56.25, 26.18]
];
const locals = [['Seeb', 'السيب', 58.19, 23.67], ['Muscat International Airport', 'مطار مسقط الدولي', 58.284, 23.593], ['Al Khuwair', 'الخوير', 58.43, 23.597], ['Qurum', 'القرم', 58.484, 23.614], ['Muttrah', 'مطرح', 58.567, 23.617]];
const HQ = [58.40, 23.562];

const mks = $('mks');
const mkEl = (o, cls) => { const d = document.createElement('div'); d.className = 'mk ' + (cls || ''); d.innerHTML = `<i></i><span data-ar="${o[1]}">${o[0]}</span>`; mks.appendChild(d); return { el: d, x: MX(o[2]), y: MY(o[3]) } };
const cityEls = cities.map(c => Object.assign(mkEl(c, c[4]), { cap: c[4] === 'cap', l: c[4] === 'l' }));
const localEls = locals.map(c => mkEl(c, 'loc'));

const imgs = LAYERS.map(() => null);
let t0 = null;
function loadLayer(i, cb) { const im = new Image(); im.decoding = 'async'; im.onload = () => { imgs[i] = im; cb && cb() }; im.src = LAYERS[i].src }
loadLayer(0, () => { t0 = performance.now(); $('map').classList.add('on'); $('load').classList.add('done'); loadLayer(1, () => loadLayer(2)) });
const clouds = [0, 1, 2].map(i => { const im = new Image(); im.src = `img/cloud${i}.webp`; return im });
const cl = [[.62, .22, 1.1, 0, 9], [.84, .58, .9, 1, -7], [.48, .74, 1.2, 2, 6], [.72, .4, .75, 1, 11], [.95, .15, .8, 2, -5]];

const cv = $('map'), ctx = cv.getContext('2d'), stage = $('stage');
let W = 0, H = 0, dpr = 1, mobile = false, K0, K1, K2, K4;
const tiles = [...document.querySelectorAll('#tiles .tile')];
let tileC = tiles.map(() => [0, 0]);
function fitOman() {
 const bx0 = MX(51.9), bx1 = MX(59.95), by0 = MY(16.6), by1 = MY(26.45);
 let ax, ay, aw, ah;
 if (mobile) { ax = W * .1; aw = W * .8; ay = H * .61; ah = H * .35 }
 else { aw = W * .52; ax = isAr() ? W * .05 : W * .43; ay = H * .1; ah = H * .84 }
 const mpp = Math.max((bx1 - bx0) / aw, (by1 - by0) / ah);
 return { cx: (bx0 + bx1) / 2 - (ax + aw / 2 - W / 2) * mpp, cy: (by0 + by1) / 2 + (ay + ah / 2 - H / 2) * mpp, mpp };
}
function resize() {
 W = innerWidth; H = reduced ? innerHeight : (stage.clientHeight || innerHeight); mobile = W < 901;
 if (!W || !H) return;
 dpr = Math.min(devicePixelRatio || 1, 2);
 cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
 const base = Math.max(W, 700);
 K0 = fitOman();
 K1 = { cx: MX(58.40), cy: MY(23.60), mpp: 42000 / base };
 K2 = { cx: MX(HQ[0]), cy: MY(HQ[1]), mpp: 9000 / base };
 K4 = { cx: MX(58.43), cy: MY(23.585), mpp: 95000 / base };
 for (const m of cityEls) m.w = m.el.querySelector('span').offsetWidth || 60;
 const sr = stage.getBoundingClientRect();
 tiles.forEach((t, k) => { const s = t.style.transform; t.style.transform = 'none'; const r = t.getBoundingClientRect(); tileC[k] = [r.left - sr.left + r.width / 2, r.top - sr.top + r.height / 2]; t.style.transform = s });
}
function lerpCam(A, B, t) {
 const mpp = Math.exp(Math.log(A.mpp) + (Math.log(B.mpp) - Math.log(A.mpp)) * t);
 const w = (A.mpp - mpp) / (A.mpp - B.mpp || 1);
 return { cx: A.cx + (B.cx - A.cx) * w, cy: A.cy + (B.cy - A.cy) * w, mpp };
}
function camera(p, now) {
 const t1 = ease(seg(p, .05, .28)), t2 = ease(seg(p, .28, .40)), t3 = ease(seg(p, .40, .50)), t4 = ease(seg(p, .53, .82));
 let c = lerpCam(K0, K1, t1);
 if (t2 > 0) c = lerpCam(K1, K2, t2);
 c.mpp *= 1 - .5 * t3;
 if (t4 > 0) c = lerpCam({ cx: K2.cx, cy: K2.cy, mpp: K2.mpp * .5 }, K4, t4);
 const idle = 1 - t1;
 if (idle > 0 && !reduced) { const s = now * .00011; c.cx += Math.sin(s) * c.mpp * W * .012 * idle; c.cy += Math.cos(s * .8) * c.mpp * H * .01 * idle; c.mpp *= 1 + .02 * Math.sin(s * 1.3) * idle }
 return c;
}
function drawLayer(i, c, a) {
 const L = LAYERS[i], im = imgs[i]; if (!im || a <= 0) return;
 const vx0 = c.cx - W / 2 * c.mpp, vx1 = c.cx + W / 2 * c.mpp, vy0 = c.cy + H / 2 * c.mpp, vy1 = c.cy - H / 2 * c.mpp;
 let ix0 = (vx0 - L.x0) / L.res, ix1 = (vx1 - L.x0) / L.res, iy0 = (L.y1 - vy0) / L.res, iy1 = (L.y1 - vy1) / L.res;
 ix0 = clamp(ix0, 0, L.w); ix1 = clamp(ix1, 0, L.w); iy0 = clamp(iy0, 0, L.h); iy1 = clamp(iy1, 0, L.h);
 if (ix1 - ix0 < 1 || iy1 - iy0 < 1) return;
 const s = L.res / c.mpp;
 const dx = (L.x0 + ix0 * L.res - c.cx) / c.mpp + W / 2, dy = (c.cy - (L.y1 - iy0 * L.res)) / c.mpp + H / 2;
 ctx.globalAlpha = a; ctx.drawImage(im, ix0, iy0, ix1 - ix0, iy1 - iy0, dx, dy, (ix1 - ix0) * s, (iy1 - iy0) * s);
}
const covers = (i, c) => { const L = LAYERS[i]; return imgs[i] && (c.cx - W / 2 * c.mpp) >= L.x0 && (c.cx + W / 2 * c.mpp) <= L.x0 + L.w * L.res && (c.cy + H / 2 * c.mpp) <= L.y1 && (c.cy - H / 2 * c.mpp) >= L.y1 - L.h * L.res };
const toS = (c, x, y) => [(x - c.cx) / c.mpp + W / 2, (c.cy - y) / c.mpp + H / 2];
function drawBorder(c, dimA, lineA, prog) {
 if (dimA <= 0 && lineA <= 0) return;
 const paths = BORDER.map(r => r.map(([x, y]) => toS(c, x * 1000, y * 1000)));
 if (dimA > 0) {
  ctx.globalAlpha = 1; ctx.beginPath(); ctx.rect(0, 0, W, H);
  for (const r of paths) { ctx.moveTo(r[0][0], r[0][1]); for (let k = 1; k < r.length; k++) ctx.lineTo(r[k][0], r[k][1]); ctx.closePath() }
  ctx.fillStyle = `rgba(13,24,48,${dimA})`; ctx.fill('evenodd');
 }
 if (lineA > 0) {
  for (const r of paths) {
   let len = 0; for (let k = 1; k < r.length; k++) len += Math.hypot(r[k][0] - r[k - 1][0], r[k][1] - r[k - 1][1]);
   ctx.setLineDash([len * prog, len + 10]);
   ctx.beginPath(); ctx.moveTo(r[0][0], r[0][1]); for (let k = 1; k < r.length; k++) ctx.lineTo(r[k][0], r[k][1]);
   ctx.globalAlpha = lineA * .35; ctx.strokeStyle = '#E3A33A'; ctx.lineWidth = 6; ctx.stroke();
   ctx.globalAlpha = lineA; ctx.lineWidth = 1.8; ctx.stroke();
  }
  ctx.setLineDash([]);
 }
}
function drawClouds(p, now) {
 const cf = seg(p, 0, .26); const a = (.26 + .44 * sm(p, .02, .12)) * (1 - sm(p, .15, .25)); if (a <= 0) return;
 const z = 1 + 7 * cf * cf, sc = W / 1360;
 for (const [x, y, s, i, v] of cl) {
  const im = clouds[i]; if (!im.complete || !im.naturalWidth) continue;
  const drift = reduced ? 0 : ((now * .001 * v) % (W * 1.6));
  let px = x * W + drift * sc; px = ((px + W * .3) % (W * 1.6)) - W * .3;
  const cx = W / 2 + (px - W / 2) * z, cy = H / 2 + (y * H - H / 2) * z, w = im.naturalWidth * s * sc * z, h = im.naturalHeight * s * sc * z;
  ctx.globalAlpha = a * (t0 ? clamp((now - t0) / 1500, 0, 1) : 0); ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h);
 }
}

const side = $('side'), hq = $('hq'), hqc = hq.querySelector('.hq-c'), scrim = $('scrim'), rail = $('rail');
const C0in = document.querySelector('#c0 .in');
const C0 = $('c0'), C1 = $('c1'), C2 = $('c2'), cue = $('cue'), hcard = $('hcard'), altEl = $('alt'), posEl = $('pos');
let pS = 0, running = true, visible = true;
const fmtAlt = m => m >= 10000 ? Math.round(m / 1000).toLocaleString('en') + ' km' : m >= 1000 ? (m / 1000).toFixed(1) + ' km' : Math.round(m) + ' m';
function show(el, o, dy) { el.style.opacity = o.toFixed(3); el.style.visibility = o < .01 ? 'hidden' : 'visible'; el.style.transform = dy ? `translateY(${dy.toFixed(1)}px)` : '' }
function frame(now, force) {
 if (!W || !H) return;
 const r = fly.getBoundingClientRect();
 const pT = reduced ? 0 : clamp(-r.top / Math.max(1, r.height - H), 0, 1);
 pS += (pT - pS) * (force ? 1 : .14); if (Math.abs(pT - pS) < .0004) pS = pT;
 const p = pS, c = camera(p, now);
 ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
 ctx.globalAlpha = 1; ctx.fillStyle = '#0B1A30'; ctx.fillRect(0, 0, W, H);
 const a1 = sm(-c.mpp, -330, -190), a2 = sm(-c.mpp, -80, -46);
 const top2 = a2 >= 1 && covers(2, c), top1 = a1 >= 1 && covers(1, c);
 if (!top1 && !top2) drawLayer(0, c, 1);
 if (!top2) drawLayer(1, c, a1);
 drawLayer(2, c, a2);
 const dimA = .78 * (1 - sm(-c.mpp, -1100, -450)), lineA = 1 - sm(-c.mpp, -700, -260);
 const prog = t0 ? ease(clamp((now - t0 - 500) / 2600, 0, 1)) : 0;
 drawBorder(c, dimA, lineA, reduced ? 1 : prog);
 drawClouds(p, now);
 // markers
 const fadeIn = t0 ? clamp((now - t0 - 1800) / 800, 0, 1) : 0;
 const cityA = (1 - sm(-c.mpp, -1000, -420)) * fadeIn * (1 - sm(p, .5, .56));
 // hide city labels that sit under the opening text while it is still visible
 const c0a = 1 - sm(p, .03, .09); let tb = null;
 if (c0a > .01) { const r = C0in.getBoundingClientRect(), s0 = stage.getBoundingClientRect(); tb = [r.left - s0.left - 10, r.top - s0.top - 8, r.right - s0.left + 10, r.bottom - s0.top + 8] }
 for (const m of cityEls) {
  const [sx, sy] = toS(c, m.x, m.y); let a = m.cap ? Math.max(cityA, (1 - sm(-c.mpp, -420, -150)) * fadeIn * (1 - sm(p, .5, .56))) : cityA;
  if (tb) { const x0 = m.l ? sx - 14 - m.w : sx - 8, x1 = m.l ? sx + 8 : sx + 14 + m.w; if (x1 > tb[0] && x0 < tb[2] && sy + 12 > tb[1] && sy - 12 < tb[3]) a *= 1 - c0a }
  m.el.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`; m.el.style.opacity = a.toFixed(3); m.el.style.visibility = a < .01 ? 'hidden' : 'visible';
 }
 const locA = sm(-c.mpp, -70, -40) * (1 - sm(p, .46, .5));
 for (const m of localEls) { const [sx, sy] = toS(c, m.x, m.y); m.el.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px)`; m.el.style.opacity = locA.toFixed(3); m.el.style.visibility = locA < .01 ? 'hidden' : 'visible' }
 const [hx, hy] = toS(c, MX(HQ[0]), MY(HQ[1]));
 const hqA = reduced ? 0 : sm(p, .37, .42) * (1 - sm(p, .74, .8));
 hq.style.transform = `translate(${hx.toFixed(1)}px,${hy.toFixed(1)}px)`; hq.style.opacity = hqA.toFixed(3); hq.style.visibility = hqA < .01 ? 'hidden' : 'visible';
 hqc.style.opacity = (1 - sm(p, .52, .56)).toFixed(3);
 scrim.style.opacity = (reduced ? 0 : sm(p, .5, .6)).toFixed(3);
 // services burst out of the office pin
 if (!reduced) {
  tiles.forEach((t, k) => {
   const e = ease(seg(p, .57 + .045 * k, .69 + .045 * k));
   const [tx, ty] = tileC[k];
   const s = .1 + .9 * e;
   t.style.opacity = sm(e, 0, .3).toFixed(3);
   t.style.transform = e >= 1 ? 'none' : `translate(${((hx - tx) * (1 - e)).toFixed(1)}px,${((hy - ty) * (1 - e)).toFixed(1)}px) scale(${s.toFixed(3)})`;
  });
  show(C0, 1 - sm(p, .03, .09), -p * 600);
  show(hcard, 1 - sm(p, .02, .06));
  show(cue, 1 - sm(p, 0, .03));
  show(C1, sm(p, .12, .17) * (1 - sm(p, .25, .29)), (1 - sm(p, .12, .17)) * 30);
  show(C2, sm(p, .55, .6));
  C2.style.pointerEvents = p > .7 ? 'auto' : 'none';
  C0.style.pointerEvents = p < .06 ? 'auto' : 'none';
  side.style.setProperty('--so', (1 - sm(p, .3, .42) * .7).toFixed(3));
 }
 altEl.textContent = fmtAlt(c.mpp * H * .9);
 const lat = (2 * Math.atan(Math.exp(c.cy / R)) - Math.PI / 2) / D2R, lon = c.cx / R / D2R;
 posEl.textContent = `${lat.toFixed(2)}° N, ${lon.toFixed(2)}° E`;
 rail.style.setProperty('--p', p.toFixed(4));
}
function loop(now) { if (running && visible) frame(now); requestAnimationFrame(loop) }
new IntersectionObserver(es => { running = es[0].isIntersecting }).observe(stage);
addEventListener('resize', () => { resize(); frame(performance.now(), true) });
window.FLY = {
 resize() { resize(); frame(performance.now(), true) },
 setVisible(v) { visible = v; if (v) { resize(); frame(performance.now(), true) } },
 end() { return fly.offsetTop + fly.offsetHeight - innerHeight }
};
resize();
requestAnimationFrame(loop);
})();
