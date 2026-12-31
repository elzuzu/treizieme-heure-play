'use strict';
/* MUSIQUE INTERACTIVE, à la manière d'iMUSE (LucasArts, 1991). Quatre idées :
   1. un morceau ne se coupe jamais n'importe où : il sort sur un temps, et le suivant entre sur un temps fort, au début d'une phrase ;
   2. entre les deux, un court raccord joué par nos instruments mène l'oreille du ton de départ au ton d'arrivée ;
   3. une réussite, une erreur, une trouvaille se jouent dans le ton et sur le temps du morceau en cours (imGeste) ;
   4. pendant une épreuve, des instruments s'ajoutent à chaque mesure selon la tension (imCouche).
   Les morceaux sont des fichiers (assets/musique), leur grille de temps et d'accords est dans assets/imuse.js, les instruments dans assets/imuse_sons.js.
   Musiques : a et b sont les points de boucle ; « une » : jouée une seule fois. Toutes les heures sont en secondes de performance.now(). */
const BO = typeof MUSIQUES !== 'undefined' ? MUSIQUES : {}, heure = () => performance.now() / 1000;
let boCur = null, boL = [], boT = null, boBloque = false; const boPos = {}, boKo = {};
const IM = { G: {}, att: null, saut: null, S: null, buf: null, bus: null, top: 0, seq: 0, niv: 0, k: 1, lat: .04, vifs: [], trace: null };
const imOn = () => G.opts.imuse !== 0, imNote_ = o => { if (IM.trace) IM.trace.push(Object.assign({ t: heure() }, o)); };

/* ---------- lecteurs ---------- */
function boPiste(nom, t) {
  const e = new Audio(`assets/musique/${nom}.m4a`), p = { nom, e, d: BO[nom], g: 0, but: 1, v: 1, h: null }; e.preload = 'auto'; e.volume = 0; if (t) e.currentTime = t;
  e.onerror = () => { boKo[nom] = 1; console.warn('musique manquante', nom); boL = boL.filter(q => q !== p); if (IM.att && IM.att.p === p) IM.att = null; if (IM.saut && IM.saut.p === p) IM.saut = null; if (boCur === p) boCur = null; if (curTrack === nom) { curTrack = null; music(nom); } }; return p;
}
function boLance(p) { const r = p.e.play(); if (r) r.catch(e => { if (e.name === 'NotAllowedError' && boCur === p) { boBloque = true; UI.muet(true); } }); }
function boJete(p) { if (!p) return; p.but = p.g = 0; p.att = 0; p.e.pause(); const i = boL.indexOf(p); if (i >= 0) boL.splice(i, 1); }
function boTourne() { if (!boT) boT = setInterval(boTic, 25); }
/* départ simple, en fondu : au lancement du jeu, ou quand il n'y a rien à quitter en rythme */
function boJoue(nom) { boStop(BO[nom].une ? .35 : 1.2); const d = BO[nom], g = imGrille(nom), q = boPos[nom], p = boPiste(nom, d.b && q ? (g ? imDebut(g, imEntree(nom)) : q < d.b - 2 ? q : 0) : d.de || 0); p.v = d.b ? 1 : 12; boCur = p; boL.push(p); boLance(p); boTourne(); }
function boRetient(p) { if (!p.d.b) return; const g = imGrille(p.nom), t = p.e.currentTime; boPos[p.nom] = g && t >= g.u ? t - g.tour : t; }
function boStop(s = 1.2) { imLache(); const p = boCur; if (!p) return; boRetient(p); if (p.suite) boJete(p.suite); p.suite = null; p.but = p.att = 0; p.v = 1 / s; boCur = null; }
function boTemps(nom) { return boCur && boCur.nom === nom && !boCur.e.paused && boCur.e.currentTime > 0 ? boCur.e.currentTime : null; }
let boDer = 0;
/* la reprise joue encore muette : on la recale sur la fin de boucle en jouant sur sa vitesse, ce qui coûte 25 ms ; deux passes, la seconde rattrape ce que la première a manqué */
function boVise(e, k, seuil) { const q = .5; if (Math.abs(k) < seuil || Math.abs(k) > .3) return; const t0 = performance.now(), v = (k + .034) / q; e.playbackRate = 1 + v; setTimeout(() => { e.playbackRate = 1; }, q * 1000 - (performance.now() - t0)); }
function boCale(p, s, seuil) { boVise(s.e, (p.e.currentTime - p.d.b) - (s.e.currentTime - p.d.a), seuil); }
function boTic() {
  const now = performance.now(), dt = Math.min(.2, (now - boDer) / 1000); boDer = now;
  const duck = (G.jeu ? .8 : 1) * voixDuck(dt); if (IM.bus) IM.bus.gain.value = duck * G.opts.music * .5;
  for (const p of [...boL]) {
    if (!p.e.paused && p.e.currentTime > 0) { const o = now / 1000 - p.e.currentTime; p.h = p.h == null || Math.abs(o - p.h) > .08 ? o : p.h + (o - p.h) * .15; }   // l'instant où ce lecteur était à zéro, lissé
    p.g = p.but > p.g ? Math.min(p.but, p.g + dt * p.v) : Math.max(p.but, p.g - dt * p.v); p.e.volume = Math.max(0, Math.min(1, Math.sin(p.g * Math.PI / 2) * duck * G.opts.music * (p.d.b ? .5 : .8))); if (!p.but && !p.g && p !== boCur && !p.att) { p.e.pause(); boL.splice(boL.indexOf(p), 1); }
  }
  imTic(now / 1000); const p = boCur; if (!p) { if (!boL.length && !IM.att) { clearInterval(boT); boT = null; } return; } const t = p.e.currentTime, d = p.d;
  if (IM.saut) return;
  if (d.b) {
    if (!p.suite && t > d.b - 8) p.suite = boPiste(p.nom, d.a - 2.4); const s = p.suite; if (!s) return;
    if (!s.on && t >= d.b - 2.4) { s.on = 1; s.but = 0; s.att = 1; boL.push(s); boLance(s); }
    else if (s.on === 1 && t >= d.b - 1.5 || s.on === 2 && t >= d.b - .7) boCale(p, s, s.on++ < 2 ? .012 : .024);
    if (s.on && t >= d.b - .03) { s.att = 0; s.but = 1; s.v = 12; p.but = 0; p.v = 2.5; boCur = s; }
  } else if (!d.une && p.e.ended) { p.e.currentTime = 0; boLance(p); }
}
if (!HEADLESS) document.addEventListener('visibilitychange', () => { if (document.hidden) { boL.forEach(p => p.e.pause()); imTais(); } else { if (IM.att) IM.att.T0 = 0; IM.seq = 0; boL.forEach(p => { p.h = null; if (p.but || p.att) boLance(p); }); } });

/* ---------- la grille d'un morceau : temps, place dans la mesure, accords, débuts de phrase ---------- */
function imGrille(nom) {
  if (nom in IM.G) return IM.G[nom]; const d = typeof IMUSE !== 'undefined' && IMUSE[nom], b = BO[nom]; if (!d || !b || !b.b) return IM.G[nom] = null;
  let t = 0; const T = d.t.map(x => (t += x) / 1000), C = []; for (const q of d.c.split(' ')) for (let i = +q.slice(2); i--;) C.push([parseInt(q[0], 16), q[1]]);
  const E = T.slice(1).map((x, i) => x - T[i]).sort((x, y) => x - y); return IM.G[nom] = { nom, m: d.m, j: d.j, u: d.u, E: d.e, T, C, P: [...d.p].map(Number), N: [...d.n].map(x => -10 - parseInt(x, 36)), tour: b.b - b.a, s: E[E.length >> 1] };
}
/* les temps d'un lecteur à partir du dernier passé : [heure, rang dans la grille] */
function imVenir(p, duree) {
  const g = imGrille(p.nom), now = heure(); if (!g || p.h == null || p.e.paused) return []; const t = now - p.h, q = t >= g.u ? t - g.tour : t; let base = p.h + t - q, i = 0; const t0 = g.u - g.tour, o = [];
  while (i < g.T.length && g.T[i] <= q) i++; if (--i < 0) { i = 0; }
  for (let n = 0; n < 400; n++) { if (i >= g.T.length) { i = 0; while (g.T[i] < t0 - .03) i++; base += g.tour; } const x = base + g.T[i]; if (x - now > duree) break; o.push([x, i++]); } return o;
}
/* où reprendre : au tout début (rang 0), ou au début de la phrase qu'on avait quittée */
function imEntree(nom) { const g = imGrille(nom), q = boPos[nom]; let r = 0; if (q != null) for (const e of g.E) if (g.T[e] <= q + 2 * g.s) r = e; return r; }
const imDebut = (g, e) => !e ? 0 : Math.max(0, g.T[e] - .9);

/* ---------- changer de morceau ---------- */
/* attente au plus, durée visée du raccord, fondu de sortie, selon ce qui arrive */
const IMSTYLE = { danger: [.75, .7, .3], vif: [1.5, 1.05, .55], calme: [1.75, 1.45, 1], tendre: [1.75, 1.5, 1.1] };
const IMGENRE = { danger: 'danger', bagarre: 'danger', poursuite: 'danger', final: 'danger', volcan: 'danger', emotion: 'tendre', lagune: 'tendre', epilogue: 'tendre', mystere: 'calme', crypte: 'calme', mine: 'calme', ondes: 'calme', orgue: 'calme', temple: 'calme', alexandrie: 'calme' };
function music(nom) {
  if (HEADLESS || typeof Audio === 'undefined') return; if (curTrack === nom) return; curTrack = nom; if (IM.att) { boJete(IM.att.p); IM.att = null; }
  if (!nom || !BO[nom] || boKo[nom]) return boStop(); if (boCur && boCur.nom === nom) return;   // on revient avant d'être parti
  const A = boCur, g = imGrille(nom); if (!imOn() || !A || !g || boBloque || document.hidden || A.e.paused && !IM.saut || !imGrille(A.nom) || BO[nom].une) return boJoue(nom);
  const e = imEntree(nom); IM.att = { nom, g, e, p: boPiste(nom, imDebut(g, e)), st: IMSTYLE[IMGENRE[nom] || 'vif'], genre: IMGENRE[nom] || 'vif', dem: heure(), T0: 0 }; boTourne();
}
function imLache() { if (IM.att) boJete(IM.att.p); IM.att = null; IM.saut = null; imTais(); }
/* le meilleur temps pour sortir : le premier temps fort s'il est assez proche, sinon la demi-mesure, sinon le temps qui vient */
function imSortie(A, max, min) { const g = imGrille(A.nom), now = heure(), V = imVenir(A, 6).filter(v => v[0] > now + min); if (!V.length) return now + min; const dans = V.filter(v => v[0] <= now + max), b = dans.find(v => g.P[v[1]] === 0) || g.m === 4 && dans.find(v => g.P[v[1]] === 2) || V[0]; return b[0]; }
function imTic(now) {
  const S = IM.saut; if (S && now >= S.T1) { IM.saut = null; IM.seq = 0; }
  const a = IM.att, A = boCur; if (a && !IM.saut) {
    if (!A || A.e.paused) { IM.att = null; boJete(a.p); boJoue(a.nom); return; }
    if (!a.T0 || a.T0 < now + .02) a.T0 = imSortie(A, a.st[0], .2);
    if (now > a.T0 - .2) { if (a.p.e.readyState < 3 && now - a.dem < 6) { if (now > a.T0 - .07) a.T0 = imSortie(A, 1.2, .25); } else return imPart(a, A); }
  }
  if (!IM.saut && A) imCouche(A, now);
}
function imPart(a, A) {
  const g = a.g, s2 = g.s, joue = imPret(), n = Math.max(1, Math.round((joue ? a.st[1] : .5) / s2)), L = Math.max(.35, Math.min(joue ? 2.2 : .9, n * s2 * (n * s2 > 2.2 ? .5 : 1))), T0 = a.T0, T1 = T0 + L, p = a.p, now = heure(), f = g.T[a.e], debut = imDebut(g, a.e), avance = f - debut;
  IM.att = null; IM.saut = { T0, T1, p }; if (A.suite) { boJete(A.suite); A.suite = null; } const plus = (x, fn) => setTimeout(() => { if (IM.saut && IM.saut.p === p || boCur === p) fn(); }, Math.max(0, (x - heure()) * 1000));
  setTimeout(() => { boRetient(A); A.but = 0; A.v = 1 / a.st[2]; }, Math.max(0, (T0 - now) * 1000)); boCur = p; p.but = 0; p.g = 0; p.att = 1; boL.push(p); const part = Math.max(now, T1 - avance - IM.lat); let t0 = 0;
  plus(part, () => { t0 = heure(); if (!document.hidden) boLance(p); if (!debut) { p.att = 0; p.but = 1; p.v = 14; } });
  /* entrée au milieu du morceau : il joue déjà, muet, le temps de le caler ; entrée au début : il part à l'heure, d'après le retard mesuré la fois d'avant */
  if (debut) { const cale = seuil => { if (!p.e.paused) boVise(p.e, (heure() - T1) - (p.e.currentTime - f), seuil); }; plus(T1 - .72, () => cale(.01)); plus(T1 - .08, () => { p.att = 0; p.but = 1; p.v = 14; }); }
  plus(T1 + .4, () => { if (p.h == null || document.hidden) return; const ec = p.h + f - T1; if (!debut && Math.abs(ec) < .25) IM.lat = Math.max(0, Math.min(.2, IM.lat + ec * .7)); imNote_({ q: 'arrivee', nom: p.nom, ecart: ec }); });
  const gA = imGrille(A.nom), vA = imVenir(A, 6).filter(v => Math.abs(v[0] - T0) < .03)[0]; imNote_({ q: 'saut', de: A.nom, vers: a.nom, T0, T1, posA: T0 - A.h, posB: f, e: a.e, attente: T0 - a.dem, place: vA ? gA.P[vA[1]] : -1, genre: a.genre }); if (joue) { imForce(a.genre, ((vA ? gA.N[vA[1]] : -20) + g.N[a.e]) / 2); imRaccord(a.genre, g, a.e, T0, T1); }
}

/* ---------- nos instruments : droit vers la sortie, au même réglage que les morceaux ; le compresseur des bruitages les monterait de 4 dB ---------- */
const imPret = () => !!(IM.buf && AC && AC.state === 'running' && imOn() && G.opts.music > .02 && !G.fast);
/* appelé au premier clic : le fichier d'instruments se charge à part, le jeu n'attend jamais après lui */
function imCharge() { if (IM.dem || HEADLESS || !AC) return; IM.dem = 1; const s = document.createElement('script'); s.src = 'assets/imuse_sons.js'; s.onerror = () => console.warn('instruments absents : la musique change en simple fondu'); document.head.append(s); }
IM.sons = (S, b64) => { const t = atob(b64), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); AC.decodeAudioData(u.buffer).then(b => { const d = b.getChannelData(0); let k = 0; for (let i = 0; i < b.sampleRate * .28; i++) if (Math.abs(d[i]) > Math.abs(d[k])) k = i; IM.top = k / b.sampleRate - .1; IM.bus = AC.createGain(); IM.bus.gain.value = 0; IM.bus.connect(AC.destination); IM.S = S; IM.buf = b; }).catch(e => console.warn('instruments illisibles', e)); };
/* l'heure de performance.now() traduite pour la carte son, retard de sortie compris : ce qui est écrit pour x s'entend à x. Les 13 ms : avance mesurée sur le son sorti du navigateur (tests/imuse_sortie.py) */
function imAC(x) { const o = AC.getOutputTimestamp && AC.getOutputTimestamp(), k = o && o.performanceTime > 0 ? o.contextTime - o.performanceTime / 1000 : AC.currentTime - (AC.baseLatency || 0) - (AC.outputLatency || 0) - heure(); return x + k + .013; }
/* force propre de chaque figure (LUFS, mesurée par art/tools/imuse_mix.py) et place voulue par rapport au morceau, en dB : nos instruments jouent plus doux quand il est doux */
const IMFORCE = { danger: [-25.5, 0], vif: [-17, 0], calme: [-20, 0], tendre: [-23, 0], juste: [-17, -1], pick: [-20, -6], faux: [-17, -2], triomphe: [-15, 1], card: [-20, 0], c1: [-28, -10], c2: [-24, -8], c3: [-22, -6] };
function imForce(f, n) { const [p, d] = IMFORCE[f]; IM.k = Math.pow(10, (Math.max(-29, Math.min(-15, n)) + d - p) / 20); }
/* une note : son, hauteur (0 : sans hauteur), heure de l'attaque, force ; o.d durée, o.monte crescendo, o.j justesse en cents */
function imNote(son, h, x, v, o = {}) {
  const L = IM.S[son]; let q = L[0]; if (h) for (const r of L) if (Math.abs(r[0] - h) < Math.abs(q[0] - h)) q = r; const r = h ? Math.pow(2, (h - q[0]) / 12 + (o.j || 0) / 1200) : 1, n = AC.createBufferSource(), g = AC.createGain(), a = imAC(x) - q[3] / r, t = Math.max(AC.currentTime + .005, a), saute = Math.max(0, t - a) * r, dur = Math.min(o.d || 99, (q[2] - saute) / r); if (dur <= .03) return; v *= IM.k;
  n.buffer = IM.buf; n.playbackRate.value = r; if (saute > .05) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.25, dur / 3)); } else g.gain.setValueAtTime(o.monte ? v * .12 : v, t); if (o.monte) g.gain.exponentialRampToValueAtTime(v, t + dur * .92); if (o.d && o.d < q[2] / r) { g.gain.setTargetAtTime(0, t + dur, .07); n.start(t, IM.top + q[1] + saute, (dur + .4) * r > q[2] - saute ? q[2] - saute : (dur + .4) * r); } else n.start(t, IM.top + q[1] + saute, q[2] - saute);
  n.connect(g); g.connect(IM.bus); IM.vifs = IM.vifs.filter(z => z.fin > heure()); IM.vifs.push({ g, x, fin: x + q[2] + .5 }); imNote_({ q: 'note', son, h, x, v, r, de: q[1] + saute, du: dur, monte: o.monte ? 1 : 0, a: q[3] });
}
function imTais() { if (AC) for (const z of IM.vifs) { try { z.g.gain.cancelScheduledValues(AC.currentTime); z.g.gain.setTargetAtTime(0, AC.currentTime, .06); } catch { } } IM.vifs = []; IM.seq = 0; IM.niv = 0; }
const IMTON = { M: [0, 4, 7], m: [0, 3, 7], d: [0, 3, 6], 7: [0, 4, 7, 10] };
/* n notes d'un accord, en montant à partir de « bas » */
function imAccord(c, bas, n) { const I = IMTON[c[1]], o = []; for (let h = bas; o.length < n && h < 110; h++) if (I.includes(((h - c[0]) % 12 + 12) % 12)) o.push(h); return o; }
const imPres = (h, c) => { for (let k = 0; k < 7; k++) for (const x of [h + k, h - k]) if (IMTON[c[1]].includes(((x - c[0]) % 12 + 12) % 12)) return x; return h; }, imFond = (c, bas) => bas + ((c[0] - bas) % 12 + 12) % 12;
/* le raccord : l'accord de dominante du morceau qui arrive, puis son premier accord, sur le temps */
function imRaccord(genre, g, e, T0, T1) {
  const L = T1 - T0, c = g.C[e], dom = [(c[0] + 7) % 12, '7'], j = g.j, fd = imFond(dom, 41), fc = imFond(c, 41);
  if (genre === 'danger') { imNote('roulement', fd, T0, .85, { d: L, monte: 1, j }); imNote('trem', imPres(59, dom), T0, .4, { d: L, monte: 1, j }); imNote('spic', imPres(50, dom), T1 - L / 4, .55, { j }); imNote('timbale', fc, T1, .5, { j }); imNote('grosse', 0, T1, .3); return; }
  if (genre === 'vif') { const N = imAccord(dom, 55, 8); N.forEach((h, k) => imNote('harpe', h, T0 + L * (.3 + .7 * k / 8), .3 + .035 * k, { j })); imNote('pizz', imFond(dom, 40), T0, .55, { j }); imNote('timbale', fd, T0 + L / 2, .4, { j }); imNote('montee', 0, T1, .45); imNote('timbale', fc, T1, .55, { j }); imNote('cymbale', 0, T1, .35); return; }
  if (genre === 'tendre') { const N = imAccord(dom, 72, 5).reverse(); N.slice(0, 4).forEach((h, k) => imNote('celesta', h, T0 + L * k / 4, .45 - .05 * k, { j })); imAccord(dom, 48, 4).forEach((h, k) => imNote('harpe', h, T0 + L * k / 4, .32, { j })); imNote('trem', imPres(64, dom), T0, .22, { d: L, j }); imNote('harpe', imFond(c, 43), T1, .4, { j }); return; }
  imAccord(dom, 45, 8).forEach((h, k) => imNote('harpe', h, T0 + L * k / 8, .26 + .02 * k, { j })); imNote('trem', imPres(59, dom), T0, .34, { d: L, monte: 1, j }); imNote('pizz', imFond(dom, 40), T0, .5, { j }); imNote('timbale', fc, T1, .35, { j });
}
/* ---------- les gestes : ce que fait le joueur, dit par la musique ---------- */
/* chaque geste reçoit x(q) l'heure du temps q, c(q) son accord, k la longueur d'un pas ; la note part au prochain quart, demi ou temps entier */
const IMGESTES = {
  pick: [.5, (x, c, k, j) => imAccord(c(0), 67, 3).forEach((h, i) => imNote('harpe', h, x(i * k / 4), .3, { j })), 1],   // le petit bruit de la prise reste
  juste: [.5, (x, c, k, j) => { imAccord(c(0), 60, 6).forEach((h, i) => imNote('harpe', h, x(i * k / 4), .4 + .03 * i, { j })); const f = 1.5 * k; imAccord(c(f), 79, 2).forEach(h => imNote('celesta', h, x(f), .55, { j })); imNote('triangle', 0, x(f), .4); }],
  faux: [.25, (x, c, k, j) => { const b = imFond(c(0), 43); imNote('pizz', imPres(b + 4, c(0)), x(0), .75, { j }); imNote('pizz', b - 1, x(k / 2), .8, { j }); }],
  triomphe: [1, (x, c, k, j) => { const r = imFond(c(0), 57); imNote('cors', r, x(0), .55, { d: .7 * (x(k * .75) - x(0)), j }); imNote('cors', r - 1, x(.75 * k), .5, { d: x(k) - x(.75 * k), j }); imNote('cors', imPres(r, c(k)), x(k), .6, { d: x(2 * k) - x(k), j }); const h = imPres(r + 7, c(2 * k)); imNote('cors', h, x(2 * k), .75, { j }); imNote('timbale', imFond(c(2 * k), 41), x(2 * k), .55, { j }); imNote('cymbale', 0, x(2 * k), .45); imAccord(c(2 * k), 60, 7).forEach((n, i) => imNote('harpe', n, x(2 * k + i * k / 6), .32, { j })); }],
  card: [1, (x, c, k, j) => { imNote('gong', 0, x(0), .55); imNote('timbale', imFond(c(0), 41), x(0), .6, { j }); imNote('trem', imPres(60, c(0)), x(0), .4, { j }); imNote('timbale', imFond(c(k), 41), x(k), .35, { j }); }],
};
IMGESTES.tada = IMGESTES.triomphe; IMGESTES.err = IMGESTES.faux;
/* appelé par sfx(). Vrai : la musique s'en charge. Faux : le bruitage habituel (pas de musique à suivre, musique réglée trop bas pour qu'on l'entende, ou générique, qu'on ne touche pas) */
function imGeste(n) {
  const D = IMGESTES[n], p = boCur; if (!D || !p || p.nom === 'titre' || G.opts.music < .2 || IM.saut || !imPret() || p.e.paused || IM.att && IM.att.T0 && IM.att.T0 - heure() < 1) return false; const V = imVenir(p, 9), g = imGrille(p.nom), now = heure(); if (V.length < 6 || p.g < .5) return false;
  const s = V[1][0] - V[0][0], q0 = Math.ceil((now + .035 - V[0][0]) / s / D[0]) * D[0], x = q => { q += q0; const i = Math.min(V.length - 2, Math.floor(q)); return V[i][0] + (V[i + 1][0] - V[i][0]) * (q - i); }, c = q => g.C[V[Math.min(V.length - 1, Math.floor(q + q0 + .01))][1]];
  if (IM.der && now < IM.der) return !D[2]; const k = g.s < .42 ? 2 : g.s > .75 ? .5 : 1; IM.der = now + .5; imNote_({ q: 'geste', n, x: x(0) }); imForce({ tada: 'triomphe', err: 'faux' }[n] || n, g.N[V[Math.min(V.length - 1, Math.floor(q0))][1]]); D[1](x, c, k, g.j); return !D[2];
}
/* ---------- les couches : la tension d'une épreuve, relue à chaque mesure ---------- */
function imTension() { const S = G.jeu; if (!S || S.fini || S.t < 2) return 0; if (S.h && S.h.pv != null) return S.h.pv < 45 ? 3 : 0; if (S.vie != null) return S.vie < 2 ? 3 : 0; return Math.min(3, 1 + (S.essais > 0) + (S.essais >= (S.def && S.def.patience || 3))); }
function imCouche(p, now) {
  if (p.nom === 'titre' || !imPret()) return; if (!G.jeu && !IM.niv) return; const g = imGrille(p.nom); if (!g) return; const V = imVenir(p, .4);
  for (const [x, i] of V) {
    if (x < now + .02 || x < IM.seq + .1 || IM.att && IM.att.T0 && x > IM.att.T0 - .05) continue; IM.seq = x; const pl = g.P[i], c = g.C[i], j = g.j, dem = g.m === 4 ? 2 : 0; if (pl === 0) { const n = imTension(); if (n !== IM.niv) imNote_({ q: 'couche', de: IM.niv, a: n, x }); IM.niv = n; } else if (!G.jeu) IM.niv = 0; const n = IM.niv; if (!n) continue; imForce('c' + n, g.N[i]);
    if (pl === 0) imNote('pizz', imFond(c, 36), x, .55, { j }); else if (dem && pl === dem) imNote('pizz', imFond([(c[0] + 7) % 12, c[1]], 36), x, .45, { j }); else if (g.s > .42) imNote('pizz', imPres(55, c), x, .22, { j });
    if (n > 1) imNote('spic', imPres(pl % 2 ? 62 : 58, c), g.s > .42 ? x + g.s / 2 : x, .34, { j });
    if (n > 2) { if (pl === 0) imNote('timbale', imFond(c, 41), x, .5, { j }); if (pl === g.m - 1) imNote('timbale', imFond(c, 41), x + g.s / 2, .32, { j }); }
  }
}
