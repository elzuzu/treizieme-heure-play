'use strict';
/* Le train roule : il reste fixe à l'écran et c'est le paysage qui défile, en couches (images tr_*, fabriquées par art/tools/audit_train.py).
   ZONES.rapide : le toit du rapide, vu de côté. ZONES.route : la plate-forme derrière la locomotive, vue vers l'avant. Sans animations, le décor complet reste affiché tel quel. */
{
const COUCHES = { rapide: ['tr_ciel', 'tr_collines', 'tr_lointain', 'tr_sapins', 'tr_fumee', 'tr_toit'], route: ['tr_lave', 'tr_objets', 'tr_plateforme'] };
const couches = k => { const L = COUCHES[k].map(img); return L.every(i => i.ok) ? L : null; };
/* une bande répétée sur toute la largeur, décalée de u pixels vers la gauche */
function bande(c, im, u, y) { const w = im.width; for (let x = -(((u % w) + w) % w); x < 1920; x += w) c.drawImage(im, Math.round(x), y); }
/* d : distance parcourue, en pixels du premier plan ; bas : où le toit cache le pied des arbres */
function paysageRapide(c, d, bas = 666) {
  const L = couches('rapide'); if (!L) return false; const [ciel, collines, loin, sapins, fumee] = L, dy = bas - 666, h = 1.5 * Math.sin(d * .0062) + Math.sin(d * .0171);
  c.drawImage(ciel, 0, 0, 1920, 760 + dy); bande(c, collines, d * .042, 492 + dy + h * .3); bande(c, loin, d * .19, 424 + dy + h * .6); bande(c, sapins, d, 126 + dy + h);
  /* la fumée vient de la locomotive, à droite : basse et serrée là-bas, large et pâle quand elle passe au-dessus de nous */
  const w = fumee.width - 8, u = d * .52; for (let x = 0; x < 1920; x += 8) { const r = x / 1920, k = .92 - .62 * r, H1 = fumee.height * k; c.globalAlpha = .3 + .42 * r; c.drawImage(fumee, (x + u) % w, 0, 8, fumee.height, x, 196 + 190 * r * r - H1 / 2 + 9 * Math.sin((x + u) * .0031), 8, H1); } c.globalAlpha = 1; return true;
}
/* ---- vers l'avant : sol en perspective, ligne par ligne, et objets plantés le long de la voie */
const VX = 880, VY = 392, FOC = 1660, HAUT = 2.6, TUILE = 12, BOUCLE = 168;
const OBJETS_TR = [[0, 0, 208, 423], [208, 157, 349, 266], [557, 264, 455, 159], [1012, 140, 353, 283], [1365, 106, 361, 317], [1726, 233, 441, 190], [2167, 187, 345, 236], [2512, 193, 274, 230]];
/* [objet, écart à la voie en mètres (moins : à gauche), place le long de la boucle, taille en mètres] */
const BORDS = (() => { const L = []; for (let k = 0; k < 4; k++) L.push([0, -7.5, k * 42 + 6, 6.8]); L.push([7, -4.6, 60, .85], [7, -4.6, 144, .85], [5, -10, 24, 1.1], [5, -16, 98, 1.1]);
  const T = [[1, 1.7], [2, 1.1], [3, 1.5], [4, 2], [6, .9], [2, 1.4], [3, 1.3], [6, .8]]; for (let k = 0; k < 34; k++) { const [n, h] = T[k % 8], g = k % 3; L.push([n, g ? -(n === 3 || n === 6 ? 5 + hz(k, 3) * 9 : 9 + hz(k, 3) * 24) : 13 + hz(k, 5) * 16, (k * 4.9 + hz(k, 7) * 3) % BOUCLE, h * (.8 + .5 * hz(k, 9))]); } return L; })();
let SOL = null;
function solTuiles(im) {   // la même matière, de plus en plus tassée en profondeur : au loin, une ligne de l'écran couvre un mètre de sol et plus
  SOL = { im, L: [], t: toile(1920, 280), m: toile(1920, 280) }; for (let b = 0; b < 7; b++) { const h = 512 >> b, t = toile(2048, h + 4); t.x.imageSmoothingQuality = 'high'; let s = im, sh = im.height; for (let q = 256; q > h; q >>= 1) { const z = toile(512, q); z.x.imageSmoothingQuality = 'high'; z.x.drawImage(s, 0, 0, s.width, sh, 0, 0, 512, q); s = z; sh = q; } for (let k = 0; k < 4; k++) { t.x.drawImage(s, 0, 0, s.width, sh, k * 512, 0, 512, h); t.x.drawImage(s, 0, 0, s.width, sh * Math.min(1, 4 / h), k * 512, h, 512, 4); } SOL.L.push(t); }
  const c = SOL.m.x; c.filter = 'blur(13px)'; c.fillStyle = '#000'; for (const p of [[[-60, 56], [330, 52], [760, 58], [760, 400], [-60, 400]], [[1390, 158], [1500, 118], [1640, 84], [1980, 62], [1980, 400], [1390, 400]]]) { c.beginPath(); p.forEach(([x, y], j) => c[j ? 'lineTo' : 'moveTo'](x, y)); c.fill(); } c.filter = 'none';
}
Object.assign(ZONES, {
  rapide(c, s, t) { if (paysageRapide(c, t * 1250)) c.drawImage(img('tr_toit'), 0, 0); },
  route(c, s, t) {
    const L = couches('route'); if (!L) return; const [lave, objets, devant] = L; if (!SOL || SOL.im !== lave) solTuiles(lave); const d = t * 8.5, vy = VY + .8 * Math.sin(t * 7.3) + .6 * Math.sin(t * 11.9), y0 = 490, z = SOL.t.x;
    z.globalCompositeOperation = 'source-over'; z.clearRect(0, 0, 1920, 280);
    for (let y = y0; y < 760; y += 2) { const k = (y - vy) / HAUT, Z = FOC / k, dz = Z - FOC * HAUT / (y + 2 - vy), b = Math.max(0, Math.min(6, Math.round(Math.log2(dz * 512 / TUILE / 2)))), im = SOL.L[b], h = 512 >> b, q = (((Z + d) / TUILE) % 1) * h, w = 4 * TUILE * k; for (let x = VX - Math.ceil(VX / w) * w; x < 1920; x += w) if (x + w > 0 && !(x > 780 && x + w < 1380)) z.drawImage(im, 0, q, 2048, Math.max(1, Math.min(4, dz / TUILE * h)), x, y - y0, w + 1, 2); }
    z.globalCompositeOperation = 'destination-in'; z.drawImage(SOL.m, 0, 0); c.drawImage(SOL.t, 0, y0);
    const V = []; for (const [n, X, p, m] of BORDS) { const Z = (((p - d) % BOUCLE) + BOUCLE) % BOUCLE, loin = X > 0 ? 33 : 74; if (Z > 4 && Z < loin) V.push([Z, n, X, m, Math.min(1, (loin - Z) / (X > 0 ? 5 : 16))]); } V.sort((a, b) => b[0] - a[0]);
    for (const [Z, n, X, m, a] of V) { const k = FOC / Z, [sx, sy, sw, sh] = OBJETS_TR[n], h = m * k, w = h * sw / sh, x = VX + X * k, y = vy + HAUT * k; if (x + w / 2 < 0 || x - w / 2 > 1920 || y - h > 1080) continue; c.globalAlpha = a; c.drawImage(objets, sx, sy, sw, sh, x - w / 2, y - h, w, h); } c.globalAlpha = 1;
    c.drawImage(devant, 0, 0);
  },
});
globalThis.paysageRapide = paysageRapide;
}
