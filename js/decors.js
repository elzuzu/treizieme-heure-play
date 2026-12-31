'use strict';
/* La vie des décors : mouvements propres à ce jeu, puis la liste des zones de chaque image (pixels du décor). */
/* Découpe, une fois par zone, la matière chaude d'un décor : rouge et claire, bords fondus. Un filtre SVG fait le tri (aucune lecture de pixels : interdite en file://). */
const CHAUD = new Map(); if (typeof document !== 'undefined' && document.body && document.body.insertAdjacentHTML) document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute"><filter id="chaud" x="0" y="0" width="1" height="1" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  2.6 .2 -2 0 -1.1"/></filter></svg>');
function chaud(s, p, x0, y0, w, h) {
  let L = CHAUD.get(p); if (L && L.s === s) return L.k; const k = document.createElement('canvas'), z = document.createElement('canvas'); k.width = z.width = w; k.height = z.height = h; const c = k.getContext('2d'), d = z.getContext('2d'), f = Math.min(16, w * .08, h * .08);
  c.filter = 'url(#chaud)'; c.drawImage(s, x0, y0, w, h, 0, 0, w, h); c.filter = 'none';
  d.filter = `blur(${f}px)`; d.translate(-x0, -y0); const mx = x0 + w / 2, my = y0 + h / 2, r = (q, m, l) => m + (q - m) * Math.max(.5, 1 - 4 * f / l); d.beginPath(); p.forEach(([x, y], j) => d[j ? 'lineTo' : 'moveTo'](r(x, mx, w), r(y, my, h))); d.fill();
  c.globalCompositeOperation = 'destination-in'; c.drawImage(z, 0, 0); if (CHAUD.size > 24) CHAUD.clear(); CHAUD.set(p, { s, k }); return k;
}
/* part de ciel libre autour d'un point du décor affiché, de 0 (toit, pilier, arbre) à 1 */
function libre(x, y) { const L = typeof CIEL !== 'undefined' && CIEL[G.decorNom]; if (!L) return 1; let v = 0; for (const j of [-1, 0, 1]) { const C = L[(x >> 3) + j]; if (C) for (let k = 0; k < C.length; k += 2) if (y > C[k] && y < C[k + 1]) { v += Math.min(1, (y - C[k]) / 8, (C[k + 1] - y) / 8); break; } } return v / 3; }
Object.assign(ZONES, {
  /* eau : bandes qui glissent et reflets qui s'allument ; amp 0 : eau plate, reflets seuls */
  mer(c, s, t, i, p, amp = 2.4, n = 24, col = '255,244,214') {
    const [x0, y0, x1, y1] = boite(p), w = x1 - x0, l = y1 - y0; c.save(); chemin(c, p); c.clip();
    if (amp) for (let y = y0; y < y1; y += 3) { const u = (y - y0) / l, v = amp * (.35 + u) * (Math.sin(y * .19 - t * 1.6 + i) + .5 * Math.sin(y * .43 + t * 2.3)); c.drawImage(s, x0, y, w, 3, x0 + v, y, w, 3); }
    c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgb(${col})`; for (let k = 0; k < n; k++) { const T = 1.6 + hz(k, i) * 2.4, q = t / T + hz(k, i + 3), m = Math.floor(q), a = Math.sin(Math.PI * (q - m)); const u = hz(k + m * 7, i + 1), x = x0 + hz(k + m * 13, i + 2) * w, y = y0 + u * l; c.globalAlpha = .34 * a * a; c.beginPath(); c.ellipse(x, y, 5 + 20 * u * (.5 + hz(k)), 1 + 1.3 * u, 0, 0, 7); c.fill(); } c.restore();
  },
  /* grande hélice vue de face : sa pale peinte (découpée dans le décor) balaie le cercle, floue ; le décor derrière reste entier */
  helice(c, s, t, i, x, y, p, v = 4.6, n = 4) { const [x0, y0, x1, y1] = boite(p), m = chaud(s, p, x0, y0, x1 - x0, y1 - y0); for (let k = 0; k < n; k++) for (let j = 0; j < 5; j++) { c.save(); c.translate(x, y); c.rotate(t * v + k * 2 * Math.PI / n - j * .05); c.globalAlpha = .34 * (1 - j / 5); c.drawImage(m, x0 - x, y0 - y); c.restore(); } },
  /* eau qui tombe */
  chute(c, s, t, i, x0, x1, y0, y1, n = 16, col = '235,250,255') { c.globalCompositeOperation = 'lighter'; c.strokeStyle = `rgb(${col})`; c.lineCap = 'round'; const l = y1 - y0; for (let k = 0; k < n; k++) { const u = (t * (.9 + hz(k, i) * .5) + hz(k, i + 9)) % 1, x = x0 + hz(k, i + 4) * (x1 - x0), y = y0 + u * u * l; c.globalAlpha = .34 * Math.sin(Math.PI * u); c.lineWidth = 1.2 + hz(k) * 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, Math.min(y1, y + 10 + 34 * u)); c.stroke(); } },
  /* lave, braise, flammes peintes : la matière ondule et respire ; bords fondus, et seule la matière chaude bouge (voir chaud) */
  lave(c, s, t, i, p, a = .3, amp = 2.2) { const [x0, y0, x1, y1] = boite(p), w = x1 - x0, m = chaud(s, p, x0, y0, w, y1 - y0); c.save();
    for (let y = y0; y < y1; y += 4) c.drawImage(m, 0, y - y0, w, 4, x0 + amp * (Math.sin(y * .05 - t * 1.4 + i) + .6 * Math.sin(y * .13 + t * 2.6)), y, w, 4);
    c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * (.45 + .35 * Math.sin(t * 1.25 + i) + .2 * Math.sin(t * 3.7 + i * 2)); c.drawImage(m, x0, y0); c.restore(); },
  braises(c, s, t, i, x0, x1, y0, y1, n = 30, col = '255,170,70') { c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgb(${col})`; for (let k = 0; k < n; k++) { const T = 3.5 + hz(k, i) * 5, q = t / T + hz(k, i + 5), m = Math.floor(q), u = q - m, x = x0 + hz(k + m * 11, i + 2) * (x1 - x0) + Math.sin(t * 1.3 + k) * 22 * u, y = y1 - u * (y1 - y0) * (.5 + .5 * hz(k + m, i)); c.globalAlpha = .85 * Math.sin(Math.PI * u) * (.6 + .4 * Math.sin(t * 9 + k)); const r = 1.2 + hz(k) * 1.9; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } },
  poussiere(c, s, t, i, x0, x1, y0, y1, n = 26, col = '255,232,180', r = 1.5) { c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgb(${col})`; const w = x1 - x0, l = y1 - y0; for (let k = 0; k < n; k++) { const x = x0 + (((hz(k, i) + t * (.004 + hz(k) * .007) + .012 * Math.sin(t * .4 + k)) % 1) + 1) % 1 * w, y = y0 + (((hz(k, i + 7) + t * .006 * (hz(k, 2) - .35) + .01 * Math.sin(t * .6 + k * 2)) % 1) + 1) % 1 * l; c.globalAlpha = .5 * Math.max(0, Math.sin(t * .7 + k * 1.7)) * Math.min(1, 5 * Math.min((x - x0) / w, (x1 - x) / w, (y - y0) / l, (y1 - y) / l)); c.beginPath(); c.arc(x, y, r * (.6 + hz(k, 5)), 0, 7); c.fill(); } },
  petales(c, s, t, i, x0, x1, y0, y1, n = 12, col = '255,205,215') { c.fillStyle = `rgb(${col})`; for (let k = 0; k < n; k++) { const u = (t * (.035 + hz(k, i) * .03) + hz(k, i + 3)) % 1; c.globalAlpha = .85 * Math.min(1, 8 * Math.min(u, 1 - u)); c.beginPath(); c.ellipse(x0 + hz(k, i + 6) * (x1 - x0) + 60 * Math.sin(u * 9 + k) - 120 * u, y0 + u * (y1 - y0), 5, 2.4, Math.sin(t * 1.5 + k) * 2, 0, 7); c.fill(); } },
  /* pluie sur une vitre : gouttes qui coulent */
  pluie(c, s, t, i, p, n = 40) { const [x0, y0, x1, y1] = boite(p), l = y1 - y0; c.save(); chemin(c, p); c.clip(); c.strokeStyle = 'rgb(190,215,240)'; c.lineCap = 'round'; for (let k = 0; k < n; k++) { const v = .25 + hz(k, i) * .9, u = (t * v + hz(k, i + 2)) % 1, x = x0 + hz(k + Math.floor(t * v + hz(k, i + 2)) * 5, i + 4) * (x1 - x0) + 3 * Math.sin(u * 14 + k), y = y0 + u * l; c.globalAlpha = .32; c.lineWidth = 1 + hz(k) * 1.4; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 2, y - 14 - 22 * v); c.stroke(); } c.restore(); },
  /* oiseaux très loin : seulement dans le ciel libre (assets/ciel.js), ils passent derrière piliers, toits et arbres */
  vol2(c, s, t, i, x0, x1, y0, y1, n = 4) { c.strokeStyle = 'rgba(40,40,55,.75)'; c.lineWidth = 2; for (let k = 0; k < n; k++) { const T = 34 + hz(k, i) * 16, u = (t / T + hz(k, i + 3)) % 1, x = x0 + u * (x1 - x0), y = y0 + (y1 - y0) * (.5 + .4 * Math.sin(u * 7 + k * 2)), a = 5 * Math.sin(t * 7 + k * 2), v = libre(x, y); if (v <= 0) continue; c.globalAlpha = v * Math.min(1, 10 * Math.min(u, 1 - u)); c.beginPath(); c.moveTo(x - 9, y - a); c.quadraticCurveTo(x - 4, y - 3, x, y); c.quadraticCurveTo(x + 4, y - 3, x + 9, y - a); c.stroke(); } },
});
{
  const OR = '255,190,95', CH_ = '255,214,150', LU = '190,215,255', FE = '255,120,40', fl = (x, y, r = 60, a = .34) => ['lueur', x, y, r, '255,176,84', 'bougie', a], la = (x, y, r = 90, a = .2, c = CH_) => ['lueur', x, y, r, c, 'pulse', a], q = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  Object.assign(VIE, {
    bg_air_cave: [['pend', 700, 90, 440, 105, 3], ['pend', 905, 240, 460, 60, 3], ['poussiere', 60, 640, 340, 800, 34, '170,230,235']],
    bg_air_cour: [['chute', 862, 902, 545, 680], ['chute', 1040, 1082, 545, 680], ['mer', q(745, 678, 1185, 706), 1, 14], ['vol2', 100, 1700, 40, 160, 3]],
    bg_air_ferry: [['mer', [[2200, 510], [2850, 500], [2850, 625], [2300, 598], [2200, 596]], 1.6, 26], la(205, 235, 110), la(873, 385, 80), la(1318, 470, 70), ['fumee', 1740, 6, 160, '90,90,100', 3], ...[[1985, 405, 300, 6, 30], [2172, 482, 260, 4.4, 22]].map(([x, y, h, k, n]) => ['fumee', x, y, h, '240,244,242', k, { valueOf: () => !F.air_vapeur ? 0 : F.air_vide ? 6 : n }])],
    bg_air_salle: [['poussiere', 500, 1850, 420, 1000, 34], ['vol2', 1560, 1900, 330, 480, 2], fl(658, 569, 30, .3), fl(691, 562, 36, .34), fl(722, 569, 30, .3), ['lueur', 690, 520, 120, '255,150,60', 'bougie', .16]],
    bg_air_sidi: [['mer', [[1560, 570], [2010, 545], [1990, 685], [1700, 684], [1600, 650]], 2, 30], ['vol2', 1200, 2100, 200, 420, 4], ['petales', 60, 800, 200, 900, 7, '235,70,140']],
    bg_air_tour: [['mer', q(632, 545, 840, 596), 1.2, 12], ['mer', [[1355, 500], [1620, 500], [1600, 510], [1550, 533], [1495, 540], [1495, 590], [1355, 590]], 1.4, 16], ['helice', 1130, 186, [[1190, 150], [1300, 60], [1420, 0], [1560, 0], [1612, 60], [1612, 250], [1450, 205], [1190, 215]]], ['vol2', 1630, 1920, 130, 330, 3]],
    bg_air_tunis: [['pend', 1036, 30, 200, 42, 3], ['pend', 1638, 130, 280, 36, 3], ['pend', 2130, 40, 180, 42, 3], ['chute', 2085, 2110, 600, 660, 8], ['chute', 2190, 2215, 600, 660, 8], ['poussiere', 700, 2600, 500, 1000, 30]],
    bg_east0: [['fumee', 210, 175, 170, '60,52,50', 2.6, 10], ['mer', [[750, 648], [1560, 648], [1560, 690], [1490, 745], [1490, 832], [750, 832]], 2, 36], la(831, 361, 190, .22, OR), ['vol2', 700, 1500, 130, 420, 5], la(1680, 440, 70)],
    bg_east1: [['poussiere', 300, 860, 220, 820, 40], fl(2005, 190, 120), fl(1268, 355, 70), fl(540, 432, 60), fl(320, 450, 60)],
    bg_east2: [['mer', q(290, 670, 1265, 798), 2, 34, '255,214,120'], ['mer', q(1550, 670, 1720, 798), 2, 10, '255,214,120'], ['pend', 452, 60, 340, 72, 3], ['pend', 1740, 60, 340, 62, 3], fl(452, 285, 130, .4), fl(1740, 290, 120, .4), ['gout', 960, 60, 735, 3.1], ['gout', 1405, 40, 0 + 640, 4.3]],
    bg_east3: [['mer', q(400, 545, 690, 625), 1.2, 14], ['mer', q(850, 545, 1275, 635), 1.4, 22], ['mer', q(1425, 610, 1690, 655), 1, 10], ['pend', 747, 50, 300, 42, 3], fl(747, 245, 80), ['vol2', 420, 1680, 260, 420, 5], ['poussiere', 300, 1800, 760, 1060, 24]],
    bg_east4: [['mer', [[575, 660], [1120, 660], [1080, 765], [640, 765]], 1.6, 26], la(675, 545, 170, .22, OR), ['pend', 1470, 100, 352, 52, { valueOf: () => F.alx_bloc ? 0 : 5 }], fl(262, 540, 60), ['vol2', 700, 1300, 150, 420, 4]],
    bg_east5: [fl(845, 115, 100), fl(1645, 175, 90), fl(805, 495, 60), fl(1615, 430, 60), ['mer', q(70, 545, 245, 590), 1, 8], ['mer', q(385, 545, 500, 590), 1, 8], ['poussiere', 100, 1500, 500, 1000, 32]],
    bg_east6: [['mer', [[1000, 500], [2110, 490], [2110, 618], [1100, 618]], 1.8, 36], ['pend', 240, 160, 352, 42, 3], ['pend', 590, 230, 392, 32, 3], ['vol2', 1000, 2000, 120, 330, 4], ['petales', 560, 900, 200, 800, 5, '235,70,140']],
    bg_east7: [['poussiere', 380, 1100, 60, 860, 60, '255,214,130', 1.8]],
    bg_eau_barque: [['mer', q(120, 312, 790, 505), 0, 34, '255,205,160'], ['mer', q(1410, 335, 1840, 480), 0, 14, '255,205,160'], la(445, 305, 170, .22, OR)],
    bg_eau_fond: [['mer', q(230, 0, 2690, 790), 1.1, 0], ['onde', 20, 150, 480, 960, 'h', 9, .012, 1.1], ['onde', 2690, 2850, 60, 920, 'h', 10, .01, 1], ['bulles', 250, 2600, 120, 900, 22], ['poussiere', 100, 2700, 50, 900, 50, '200,255,245', 1.7]],
    bg_eau_grotte: [['mer', [[420, 640], [900, 575], [1750, 545], [1720, 765], [700, 772], [470, 710]], 2.2, 44, '190,250,255'], ['gout', 1050, 130, 640, 3.6], ['gout', 760, 260, 690, 5.1]],
    bg_eau_mozia: [['mer', [[60, 500], [1330, 495], [1240, 580], [960, 690], [260, 690]], 0, 40, '255,220,200'], ['mer', q(1650, 560, 2300, 700), 0, 18, '255,210,210'], la(680, 430, 190, .22, OR), ['vol2', 500, 1800, 200, 380, 4]],
    bg_eau_port: [['mer', [[1680, 625], [2160, 560], [2170, 640], [2080, 735], [1640, 735]], 2, 28], ['vol2', 900, 2200, 60, 260, 5], ['petales', 120, 800, 200, 850, 6, '235,70,140']],
    bg_eau_taverne: [['bulles', 1530, 1880, 240, 600, 14], ['onde', 1590, 1790, 330, 540, 'h', 5, .02, 1.1], ['poussiere', 60, 1300, 300, 900, 26]],
    bg_eau_temple: [['chute', 930, 950, 170, 320, 9], ['chute', 1072, 1098, 150, 450, 14], ['chute', 770, 818, 475, 560], ['chute', 1098, 1150, 475, 560], ['chute', 928, 1046, 585, 725, 26], ['mer', q(120, 180, 230, 700), 1.2, 0], ['mer', q(300, 220, 520, 480), 1.2, 0], ['poussiere', 600, 1400, 30, 800, 40]],
    bg_eau_tonnara: [['mer', [[2010, 715], [2560, 700], [2690, 700], [2690, 775], [1990, 778]], 2, 24], ['poussiere', 720, 1330, 120, 760, 46]],   // la cheminée est éteinte
    bg_epi_musee: [['poussiere', 280, 1500, 300, 950, 36], ['mer', q(350, 470, 575, 535), 1, 8], ['mer', q(1375, 440, 1560, 505), 1, 8]],
    bg_epi_plage: [['mer', [[660, 505], [1130, 500], [1600, 560], [1560, 640], [1000, 690], [670, 690]], 2.6, 40], ['fumee', 1845, 140, 110, '235,220,215', 2.4], la(702, 458, 180, .22, OR), ['vol2', 600, 1800, 180, 380, 5]],
    bg_etn_bois: [['brume', 560, 140, '190,205,210', .07], ['petales', 300, 1500, 100, 800, 7, '200,190,90'], ['vol2', 900, 1800, 60, 180, 3]],
    bg_etn_coeur: [['lave', [[30, 300], [420, 330], [960, 300], [1500, 330], [1890, 300], [1890, 580], [1560, 470], [960, 405], [380, 470], [30, 580]], .34, 3.4], la(1000, 90, 260, .35, FE), ['braises', 40, 1880, 60, 800, 60]],
    bg_etn_colonne: [['mer', [[140, 645], [950, 645], [960, 770], [150, 770]], 1.8, 26, '170,255,235'], ['mer', q(1600, 660, 1850, 770), 1.8, 8, '170,255,235'], ['gout', 700, 150, 720, 3.9], ['poussiere', 200, 1000, 150, 640, 26, '190,255,240']],
    bg_etn_cratere: [['lave', [[280, 560], [620, 480], [1000, 560], [1000, 700], [620, 722], [300, 690]], .3, 2.4], ['fumee', 660, 560, 460, '236,160,110', 5, 10], ['fumee', 1590, 170, 120, '225,210,205', 2], ['braises', 260, 1050, 80, 700, 40]],
    bg_etn_escalier: [['feu', 170, 150, 245, 58], ['feu', 855, 350, 408, 30], ...[[1080, 192], [1265, 192], [1171, 612], [1338, 592], [1449, 626]].map(([x, y]) => fl(x, y, 42, .4)), ['lave', [[1480, 520], [1880, 480], [1880, 655], [1580, 655]], .3, 2], ['braises', 900, 1880, 60, 660, 40]],
    bg_etn_glaciere: [['pend', 1445, 190, 480, 112, { valueOf: () => F.etn_bloc ? 0 : 2.4 }], ['gout', 965, 240, 690, 3.4], ['gout', 520, 180, 640, 4.7], ['poussiere', 100, 1800, 60, 900, 40, '225,245,255', 1.8]],
    bg_etn_honorine: [['feu', 268, 415, 565, 66], ['lave', [[1130, 640], [1210, 470], [1330, 470], [1400, 640], [1262, 672]], .3, 2], ['fumee', 1290, 330, 330, '240,170,120', 3], fl(1845, 420, 130, .3), ['braises', 1080, 1440, 80, 640, 26]],
    bg_etn_observatoire: [['fumee', 1475, 190, 160, '110,100,100', 2.6, 9], ['poussiere', 100, 1800, 80, 900, 40, '235,245,255', 1.7], ['trem', 412, 508, 590, 650, { valueOf: () => F.etn_affole ? .8 : 0 }], ['trem', 580, 670, 590, 650, { valueOf: () => F.etn_vrai ? .8 : 0 }]],
    bg_etn_orgue: [['lave', q(150, 350, 300, 700), .3, 2], ['lave', q(1390, 560, 1690, 770), .32, 2.4], ['lave', q(820, 560, 1000, 770), .3, 2], ['lave', q(2110, 560, 2260, 770), .3, 2], ['braises', 100, 2780, 120, 1000, 60]],
    bg_etn_pont: [['lave', [[470, 560], [760, 545], [1010, 560], [1330, 560], [1440, 830], [450, 830]], .3, 2.6], la(1165, 90, 150, .3, FE), ['braises', 380, 1500, 100, 850, 60]],
    bg_etn_portes: [['poussiere', 100, 900, 40, 860, 56]],
    bg_etn_refuge: [la(2475, 70, 260, .32, FE), ['fumee', 2430, 70, 80, '200,90,60', 3.6, 9], ['braises', 2440, 2520, 40, 130, 5], ['chute', 1545, 1560, 640, 690, 6]],
    bg_feu_auberge: [['feu', 250, 480, 636, 110], ['fumee', 1070, 205, 110, '215,210,210', 1.8], ['poussiere', 650, 1500, 380, 900, 28]],
    bg_feu_conduit: [['poussiere', 880, 1420, 40, 780, 50], ['lave', [[180, 260], [330, 60], [400, 110], [280, 330]], .2, 1], ['lave', [[1540, 60], [1700, 180], [1860, 520], [1800, 560], [1660, 300]], .2, 1]],
    bg_feu_crete: [la(1360, 170, 320, .34, FE), ['fumee', 1330, 130, 130, '205,95,60', 4.5, 9], ['lave', [[860, 560], [1120, 535], [1390, 560], [1350, 605], [930, 610]], .34, 1.6], ['lave', q(650, 425, 810, 462), .3, 1], ['braises', 700, 1800, 0, 600, 46]],
    bg_feu_forge: [['lave', [[40, 640], [440, 600], [560, 510], [740, 495], [740, 555], [560, 640], [60, 690]], .34, 1.8], ['lave', [[1190, 470], [1330, 500], [1480, 590], [1880, 640], [1880, 685], [1420, 650], [1190, 540]], .34, 1.8], la(1360, 170, 130, .3, FE), ['braises', 60, 1860, 100, 800, 50]],
    bg_feu_quai: [['mer', [[720, 645], [1080, 640], [1380, 650], [1330, 745], [720, 785]], 2.4, 36], ['fumee', 1885, 110, 110, '215,205,205', 3.4, 9], ['vol2', 700, 1700, 120, 480, 5]],
    bg_feu_sentier: [['fumee', 1810, 120, 110, '215,110,90', 3], ['mer', [[2560, 500], [2850, 440], [2850, 650], [2700, 690]], 1.4, 20], la(2732, 402, 170, .22, OR), ['vol2', 1900, 2700, 200, 420, 4]],
    bg_lis_statues: [['poussiere', 560, 1980, 80, 780, 50, LU], fl(204, 220, 130, .2), la(2660, 540, 160, .14)],
    bg_lis_toits: [['onde', 820, 940, 332, 520, 'b', 7, .02, 1.5], ['onde', 966, 1024, 356, 468, 'b', 5, .02, 1.7], ['onde', 572, 668, 350, 480, 'b', 5, .02, 1.4], ['mer', [[2080, 392], [2470, 392], [2440, 520], [2050, 545]], 1.2, 22, '255,236,190'], fl(420, 420, 170, .16)],
    bg_lis_tram: [la(1520, 62, 150, .22), fl(262, 208, 100, .3), ...[[1590, 300], [1690, 262], [1480, 370]].map(([x, y]) => fl(x, y, 34, .24))],
    bg_lis_tresor: [['poussiere', 1080, 1640, 200, 800, 46, LU]],
    bg_lis_hall: [['poussiere', 120, 620, 300, 960, 26, LU]],
    bg_pal_bureau: [['poussiere', 300, 1500, 100, 900, 40]],
    bg_pal_catacombes: [...[[530, 235], [1212, 265], [1652, 290], [2142, 315], [2336, 320], [2610, 520], [2760, 520]].flatMap(([x, y], k) => k < 5 ? [['feu', x, y - 22, y + 16, 9], fl(x, y, 90, .3)] : [fl(x, y, 40, .3)])],
    bg_pal_chambre: [['poussiere', 420, 1200, 300, 950, 34], ['petales', 440, 600, 150, 700, 4, '235,70,140']],
    bg_pal_coulisses: [['pend', 166, 50, 566, 68, 2.4], ['pend', 283, 80, 562, 48, 2.4], ['poussiere', 300, 1500, 100, 900, 30]],
    bg_pal_crypte: [['poussiere', 640, 1240, 40, 780, 60]],
    bg_pal_diner: [['feu', 1690, 440, 640, 100], fl(712, 215, 100, .18), fl(1475, 180, 100, .18), fl(1860, 110, 110, .18)],
    bg_pal_douane: [['poussiere', 480, 1300, 200, 900, 30], ['mouche', 700, 1300, 200, 480, 3]],
    bg_pal_garage: [['poussiere', 200, 1700, 200, 950, 34]],
    bg_pal_hotel: [['chute', 1360, 1420, 500, 590, 10], fl(168, 405, 110, .18), fl(666, 480, 80, .18), ['lueur', 2001, 585, 58, '205,225,255', 'pulse', .3], ['poussiere', 700, 1700, 100, 900, 36]],
    bg_pal_marche: [['mouche', 620, 1180, 560, 700, 6], ['mouche', 1720, 2060, 540, 660, 4], ['petales', 60, 480, 150, 900, 5, '240,90,140']],
    bg_pal_palais: [['poussiere', 150, 2000, 200, 950, 46]],
    bg_pal_port: [['mer', [[767, 578], [950, 578], [950, 606], [894, 608], [894, 652], [848, 655], [848, 665], [770, 665], [770, 714], [706, 716], [712, 700], [732, 684], [738, 640], [752, 606]], 2, 14], ['fumee', 455, 24, 110, '110,105,105', 2.6], ['vol2', 500, 2100, 40, 240, 5]],
    bg_pal_ruelle: [['onde', 358, 456, 118, 300, 'b', 6, .02, 1.5], ['onde', 502, 588, 186, 330, 'b', 5, .02, 1.7], ['onde', 594, 716, 204, 360, 'b', 6, .02, 1.4], fl(1240, 515, 80, .3), ['petales', 850, 1400, 150, 850, 6, '240,90,140']],
    bg_pal_palier: [la(605, 408, 95, .16), la(1316, 408, 95, .16), ['poussiere', 200, 1500, 150, 850, 22]],
    bg_pal_suite: [['poussiere', 200, 1700, 200, 900, 34]],
    bg_pal_theatre: [...[762, 882, 1008, 1128, 1242].map(x => fl(x, 498, 50, .4)), ['poussiere', 100, 1500, 150, 900, 30]],
    bg_pal_toits: [['onde', 684, 836, 290, 505, 'b', 7, .018, 1.4], ['onde', 872, 962, 312, 458, 'b', 5, .02, 1.6], ['onde', 992, 1092, 306, 476, 'b', 6, .02, 1.5], ['mer', q(1960, 370, 2400, 418), 1, 14], la(2210, 268, 190, .22, OR), ['vol2', 1200, 2500, 90, 300, 6]],
    bg_par_amphi: [['poussiere', 200, 1300, 150, 950, 50], la(1530, 90, 100, .14)],
    bg_par_atelier: [['feu', 372, 462, 565, { valueOf: () => F.p2_courroie_prise ? 0 : 52 }], ['poussiere', 1200, 2200, 200, 950, 40], ['mer', q(483, 482, 517, 545), 0, 2], ['mer', q(536, 482, 733, 547), 1, 7]],
    bg_par_bureau: [['poussiere', 120, 1300, 250, 900, 36], ['petales', 100, 340, 80, 420, 3, '190,205,90']],
    bg_par_cafe: [['pluie', [[458, 14], [912, 14], [912, 395], [462, 395]], 70], ['pluie', [[128, 60], [325, 30], [325, 500], [140, 510]], 36], la(425, 160, 110, .2), la(1078, 245, 80, .2), la(1617, 130, 120, .2)],
    bg_par_couloir: [fl(515, 262, 100, .16), fl(1232, 262, 100, .16), ['trem', 1660, 1880, 150, 460, .7]],
    bg_par_drouot: [...[[1340, 90], [1400, 60], [1450, 100], [1500, 60], [1550, 100]].map(([x, y]) => fl(x, y, 50, .26)), ['poussiere', 1700, 2700, 200, 950, 40]],
    bg_par_gare: [['fumee', 850, 440, 170, '215,215,225', 3, 10], ['fumee', 2435, 430, 160, '215,215,225', 3, 10], la(195, 295, 110, .2), la(655, 425, 70, .2), la(995, 160, 110, .16), la(2395, 165, 110, .16)],
    bg_par_institut: [['lueur', 975, 460, 170, '215,255,190', 'pulse', .16], la(1090, 85, 100, .14), ['poussiere', 200, 1400, 100, 900, 30]],
    bg_par_quai: [['mer', [[2350, 575], [2840, 590], [2840, 690], [2360, 650]], 1.4, 20], ['petales', 100, 2700, 60, 900, 10, '205,175,70'], ['vol2', 900, 2600, 100, 260, 4], la(2620, 282, 150, .18, OR)],
    bg_par_reserve: [la(1022, 170, 130, .18), ['poussiere', 300, 1200, 200, 900, 34], fl(1800, 430, 80, .12)],
    bg_par_toit_train: [['rapide']],
    bg_rou_barrage: [['vol2', 700, 2200, 60, 220, 5], ['mouche', 200, 600, 380, 560, 4]],
    bg_rou_camp: [['feu', 792, 530, 682, 66], ['braises', 700, 900, 180, 640, 24], ['fumee', 1165, 262, 150, '170,70,60', 2.6], la(1165, 262, 120, .24, FE)],
    bg_rou_couvent: [['vol2', 1500, 2800, 80, 300, 5], ['petales', 900, 2400, 200, 900, 6, '250,240,220']],
    bg_rou_gare: [['fumee', 1365, 190, 120, '240,235,235', 2.6], ['vol2', 900, 1800, 60, 220, 4], ['gout', 1548, 440, 640, 2.8]],
    bg_ter_bureau: [['fumee', 1655, 275, 130, '225,220,215', 1.8], ['fumee', 1712, 262, 130, '225,220,215', 1.8], ['fumee', 1772, 255, 130, '225,220,215', 1.8], ['poussiere', 700, 1500, 300, 900, 26]],
    bg_ter_carreau: [['fumee', 718, 300, 260, '240,235,225', 4, 10], ['fumee', 906, 330, 260, '240,235,225', 4, 10], ['fumee', 1060, 350, 240, '240,235,225', 3.4, 10], ['vol2', 1500, 2400, 60, 180, 3]],
    bg_ter_galerie: [['fumee', 1500, 610, 240, '200,215,205', 5, 10], ['poussiere', 150, 700, 60, 780, 40], ['brume', 620, 90, '190,205,170', .06]],
    bg_ter_puits: [['pend', 930, 190, 610, 205, 3], ['brume', 700, 160, '120,255,170', .12], ['luci', 350, 1350, 420, 800, 18, '170,255,170'], ['poussiere', 560, 900, 20, 600, 40]],
    bg_ter_sanctuaire: [['poussiere', 250, 1500, 60, 900, 50]],
    bg_ter_temple: [['mer', [[1622, 380], [2040, 380], [2060, 404], [2215, 410], [2090, 448], [1950, 464], [1800, 492], [1632, 498]], 1.2, 24], la(1880, 312, 190, .22, OR), ['petales', 1000, 2700, 150, 900, 14]],
    bg_ter_village: [['vol2', 900, 2100, 60, 220, 5], ['chute', 1372, 1382, 640, 690, 5]],
    bg_feu_quai_nuit: [['mer', [[720, 645], [1080, 640], [1380, 650], [1330, 745], [720, 785]], 2.4, 14, '165,185,225'], la(1870, 110, 230, .32, FE), ['fumee', 1885, 110, 110, '200,90,60', 3.4, 9], ['braises', 1780, 1980, 0, 120, 12]],
    bg_feu_sentier_nuit: [['fumee', 1810, 120, 110, '200,90,60', 3], ['mer', [[2560, 500], [2850, 440], [2850, 650], [2700, 690]], 1.4, 16, '255,150,110'], la(1800, 130, 210, .3, FE), ['braises', 1700, 1920, 0, 130, 10]],
    bg_feu_sentier_jour: [['fumee', 1810, 120, 110, '215,205,205', 3], ['mer', [[2560, 500], [2850, 440], [2850, 650], [2700, 690]], 1.4, 24], ['vol2', 1900, 2700, 200, 420, 4]],
    bg_feu_auberge_nuit: [['feu', 250, 480, 636, 110], ['fumee', 1070, 205, 110, '200,90,60', 1.8], la(1060, 200, 90, .3, FE)],
    bg_rou_gare_nuit: [['fumee', 1365, 190, 120, '190,80,60', 2.6], la(1355, 200, 110, .3, FE), ['gout', 1548, 440, 640, 2.8], ['luci', 200, 1700, 500, 900, 12]],
    bg_vil_cave: [['poussiere', 860, 1260, 90, 720, 46], fl(196, 335, 90, .3), ['gout', 1245, 390, 540, 3.3]],
    bg_vil_cuisine: [la(1100, 130, 210, .2), ['fumee', 280, 455, 150, '225,225,225', 1.5], ['mouche', 480, 1500, 400, 520, 3]],
    bg_vil_gare: [['fumee', 1553, 338, 220, '225,220,225', 3, 10], ['vol2', 700, 2200, 60, 250, 4]],
    bg_vil_grille: [fl(374, 512, 130, .24), fl(1006, 522, 130, .24), fl(1434, 432, 130, .24), fl(2350, 430, 130, .24), ['luci', 120, 2700, 480, 900, 14]],
    bg_vil_jardin: [['chute', 770, 900, 350, 560, 26], ['chute', 740, 940, 600, 700, 26], ['mer', [[690, 715], [1290, 715], [1310, 755], [680, 755]], 1.2, 16, LU], fl(638, 415, 90, .28), fl(1206, 512, 80, .28), la(2650, 440, 190, .14), ['luci', 200, 2700, 450, 950, 22]],
    bg_vil_laboratoire: [['lueur', 1142, 235, 130, '255,190,90', 'pulse', .4], ['led', 60, 330, 470, 520, 10, '255,190,80|120,255,160|255,90,70'], ['poussiere', 100, 900, 150, 900, 26], fl(452, 268, 60, .2), fl(1588, 268, 60, .2)],
    bg_vil_miroirs: [...[[860, 130], [920, 110], [965, 150], [1020, 110], [1075, 130]].map(([x, y]) => fl(x, y, 70, .28)), ...[[150, 585], [435, 605], [770, 595], [1165, 600], [1480, 605], [1765, 585]].map(([x, y]) => fl(x, y, 80, .3))],
    bg_vil_train: [['route'], la(1350, 170, 260, .34, FE), ['fumee', 1380, 120, 120, '120,80,80', 5, 10], ['braises', 1150, 1650, 20, 320, 26], la(278, 378, 150, .18, OR), ['fumee', 1216, 340, 190, '215,205,205', 2.6]],
    bg_vil_vente: [['lueur', 243, 345, 70, '255,205,120', 'pulse', .34]],
  });
}
/* La lumière du lieu sur les personnages et les objets (filtre de dessin), quand la pièce n'en donne pas elle-même. */
const TEINTES = {};
{
  const nuit = 'brightness(.76) saturate(.82) hue-rotate(-5deg)', lune = 'brightness(.8) saturate(.8) hue-rotate(-4deg)', lampe = 'brightness(.92) sepia(.12) saturate(1.05)', lave = 'brightness(.88) sepia(.24) saturate(1.3)', eau = 'brightness(.86) saturate(.7) hue-rotate(14deg)', soir = 'brightness(.93) sepia(.14) saturate(1.12)', ombre = 'brightness(.84) saturate(.9)';
  for (const [t, L] of [[nuit, 'lis_toits rou_camp par_toit_train vil_grille vil_jardin air_ferry'], [lune, 'lis_statues lis_tresor lis_hall'], [lampe, 'lis_tram par_couloir vil_cuisine vil_miroirs vil_laboratoire pal_diner pal_catacombes east1 east2'], [lave, 'feu_forge feu_crete feu_conduit etn_coeur etn_escalier etn_orgue etn_pont etn_honorine'], [eau, 'eau_fond eau_temple etn_colonne ter_puits'], [soir, 'etn_refuge east0 east4 eau_barque eau_mozia epi_plage etn_cratere feu_sentier vil_train ter_temple par_quai'], [ombre, 'air_cave ter_galerie ter_sanctuaire etn_portes pal_crypte vil_cave eau_grotte eau_tonnara']]) for (const n of L.split(' ')) TEINTES['bg_' + n] = t;
}
/* le cratère, une fois le sceau relevé : les mêmes fumées, et la lumière qui monte des marches */
VIE.bg_etn_cratere_ouvert = [...VIE.bg_etn_cratere, ['lueur', 1590, 650, 270, '255,190,90', 'bougie', .3]];
