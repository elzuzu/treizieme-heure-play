'use strict';
/* Personnages : planches de poses entières (pj_xxx, 8 poses, regard à droite) et planches d'Indy. Pas de déformation : on change de pose avec un très court fondu.
   Poses pj : 0 repos, 1 repos yeux clos, 2 parle main ouverte, 3 parle index levé, 4 parle amusé, 5 sursaut, 6 et 7 propres au personnage. */
const HK = { hm: .93, hm_face: 1, hm_dos: 1, ha_face: 1, ha_cote: 1, ha_dos: 1, ha_course: .92, ha_fouet: 1, ha_bagarre: 1, pj_nino_m: 1.05, pj_leila_m: .97, pj_vale_m: .98, pj_kessler_m: .98 };   // corrige l'échelle d'une planche à l'autre : marche et course sont dessinées genoux fléchis, donc moins hautes que debout ; réglé sur la largeur du chapeau
const POSES = {
  reach: ['ha_cote', 3], haut: ['ha_cote', 4], crouch: ['ha_cote', 5], pousse: ['ha_cote', 6], tire: ['ha_cote', 7], pointe: ['ha_cote', 2],
  shock: ['ha_face', 5], shrug: ['ha_face', 3], pense: ['ha_face', 4], carnet: ['ha_face', 6], chapeau: ['ha_face', 7], face: ['ha_face', 0],
  mur: ['ha_dos', 1], echelleHaut: ['ha_dos', 1], mur_haut: ['ha_dos', 2], mur_bas: ['ha_dos', 3], suspendu: ['ha_dos', 6], echelle1: ['ha_dos', 4], echelle2: ['ha_dos', 5], hanches: ['ha_dos', 7],
  fouet: ['ha_fouet', 0], fouet1: ['ha_fouet', 1], fouet2: ['ha_fouet', 2], fouet3: ['ha_fouet', 3], balance: ['ha_fouet', 4], balance2: ['ha_fouet', 5], chute: ['ha_fouet', 6], enroule: ['ha_fouet', 7],
  assis: ['hi_assis', 0], assis_sol: ['hi_assis', 1],   // sur un siège, par terre : de profil, tourné comme lui
};
const ASSIS = { assis: 1, assis_sol: 1 };
const assisEn = () => habit() === 'hero' ? 'hi_assis' : `hi_${habit()}_assis`;   // chaque tenue a sa planche assise ; sans elle il reste debout
const FONDU = .09, PAS4 = .54, ORDRE = Array.from({ length: 24 }, (_, i) => i % 2 ? 12 + (i >> 1) : i >> 1), FOULEE = .88;
/* une image d'une planche, pied au point (x, y), l'homme debout mesurant hRef */
function drawFrame(base, i, x, y, hRef, flip, o = {}) {
  const m = frames(base); if (!m) { cx.fillStyle = '#c33'; cx.fillRect(x - hRef * .12, y - hRef, hRef * .24, hRef); return; }
  i = Math.min(i, m.length - 1); const f = m[i], im = img(base + '_' + i); if (!im.ok) return;
  const k = hRef / m[0].h * (m[0].k || 1), w = f.w * k, h = f.h * k; cx.save(); cx.translate(x, y); cx.scale((flip ? -1 : 1) * (o.sx || 1), o.sy || 1); if (o.rot) cx.rotate(o.rot); if (o.a != null) cx.globalAlpha *= o.a; cx.drawImage(im, -f.ax * k, -h, w, h); cx.restore();
}
/* passe d'une pose à l'autre : la nouvelle apparaît par-dessus l'ancienne. Quand il se tourne (autre planche), on coupe net : deux corps superposés se verraient. */
const POSTURE = {};
function fondu(id, base, i, dessin) {
  const p = POSTURE[id] ||= { b: base, i, t: -9 }; if (p.b !== base || p.i !== i) { p.vb = p.b === base ? base : null; p.vi = p.i; p.b = base; p.i = i; p.t = G.time; }
  const u = (G.time - p.t) / FONDU; if (u < 1 && p.vb) { dessin(p.vb, p.vi, 1); dessin(base, i, Math.max(.05, u)); } else dessin(base, i, 1);
}
const PARLE = [2, 4, 0, 3, 2, 0, 4, 3];
/* geste d'un personnage : *geste LEI 6 (tenu 2,5 s) ou *geste LEI - pour rendre la main */
const GESTE = {}; function geste(c, i, s = 2.5) { GESTE[c] = i === '-' ? null : { i: +i, t: G.time + +s }; }
function poseActeur(a, parle) {
  const g = GESTE[a.c]; if (g && g.t > G.time) return g.i; if (parle) { const t = G.time - G.talk.t0, n = Math.floor(t / 1.15), s = Math.floor(graine(G.talk.text) * 8); return (a.parle || PARLE)[(n + s) % (a.parle || PARLE).length]; }
  const p = typeof a.pose === 'function' ? a.pose() : a.pose; if (p != null) return p;
  const M = a.manies || (CHARS[a.c] || {}).manies || [6, 7]; if (!M.length) return 0; const s = graine(a.id + a.c), T = 7 + s * 5, k = G.time / T + s * 9, n = Math.floor(k), u = (k - n) * T; if (u < 2.6 && hz(n, s * 50) > .35) return M[n % M.length]; return 0;
}
function drawActor(a) { if (!a.masque || a.decoupe) return drawActorNu(a); a.decoupe = 1; cx.save(); try { drawActorNu(a); } finally { cx.restore(); a.decoupe = 0; } }
function drawActorNu(a) {
  const c = CHARS[a.c], base = aimg(a), hh = a.h || depthH(a.y) * (c.h || 1), parle = G.talk && G.talk.actor === a; let al = 1; if (a.t0 != null) al = Math.max(0, Math.min(1, (G.time - a.t0) / .3)); if (a.t1 != null) al = Math.max(0, 1 - (G.time - a.t1) / .3);
  if (a.cache || a.ko && dessineKO(a)) return; if (a.va) avance(a, hh); if (a.t1 != null) al = Math.max(0, 1 - (G.time - a.t1) / .3);
  if (a.masque) { cx.beginPath(); cx.rect(G.cam - 200, -200, W + 400, a.masque + 200); cx.clip(); }   // il disparaît derrière un bord (*chute)
  let fl = !!a.flip; if (!a.va && !a.fixe && !a.behind && (parle || Math.abs(G.hero.x - a.x) < 520)) fl = G.hero.x < a.x;
  if (!a.noShadow && !a.behind) { cx.globalAlpha = al; shadow(a.x, a.y - 3, hh * .2); }
  const br = 1 + Math.sin(G.time * 1.7 + a.x * .01) * .0035, marche = a.va && frames(base + '_m'); cx.globalAlpha = 1;
  const F = { sy: br, a: al }, id = a.id || a.c;
  if (a.va && filmMarche(id, base, 'm', a.dist || 0, a.x, a.y, hh, fl, F)) return; if (!a.va) { const g = GESTE[a.c], p = g && g.t > G.time ? g.i : typeof a.pose === 'function' ? a.pose() : a.pose; if (filmeActeur(a, base, parle, p, a.x, a.y, hh, fl, F)) return; }
  if (marche) drawFrame(base + '_m', Math.floor(a.dist / (marche.length === 4 ? PAS4 : FOULEE) * marche.length) % marche.length, a.x, a.y, hh * (HK[base + '_m'] || 1), fl, { a: al });
  else fondu(a.id || a.c, base, a.va ? 0 : poseActeur(a, parle), (b, i, u) => drawFrame(b, i, a.x, a.y - (a.va ? Math.abs(Math.sin(a.dist * 7)) * hh * .012 : 0), hh, fl, { sy: br, a: al * u })); cx.globalAlpha = 1;
}
const LACHE = { donne: 1.1, touche: .8, touche_dos: .8, haut_dos: .8, reach: 1.5, haut: 1.8, pousse: 1.6, tire: 1.8, pointe: 1.8, mur: 1.6, mur_haut: 1.6, shock: 1.6, shrug: 1.8, chapeau: 1.8, pense: 3, hanches: 3 }; // un geste filmé ne reste pas figé pendant toute une réplique
let ennuiT = 0; const MANIES = ['chapeau', 'carnet', 'pense'];
function drawHero() {
  const h = G.hero; if (h.hidden || h.cache || G.room.noHero) return;
  if (h.masque && !h.decoupe) { h.decoupe = 1; cx.save(); cx.beginPath(); h.masque.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); cx.clip(); try { drawHero(); } finally { cx.restore(); h.decoupe = 0; } return; }   // il descend derrière un bord : une trappe, un appui
  if (SCENE.appel) { poseAppel(h); if (SCENE.appel && SCENE.appel.miroir && !h.miroir) { h.miroir = 1; cx.save(); cx.translate(2 * h.x, 0); cx.scale(-1, 1); try { drawHero(); } finally { cx.restore(); h.miroir = 0; } return; } }   // le téléphone est de l'autre côté : le même geste, retourné
  const hh = h.hf || depthH(h.y), parle = G.talk && G.talk.code === 'G', fl = h.dir === 'l', cote = fl || h.dir === 'r';
  if (h.sonne) { const t = G.time - h.sonne; if (t < 1.5 && !h.walk && frames('ha_bagarre')) { shadow(h.x, h.y - 3, hh * .34); drawFrame('ha_bagarre', 7, h.x, h.y, hh, fl, { sy: 1 + Math.sin(G.time * 2) * .006 }); return; } h.sonne = 0; h.tpose = G.time; }   // sonné par une bagarre perdue
  if (h.px == null || Math.hypot(h.px - h.x, h.py - h.y) > hh) { h.px = h.x; h.py = h.y; } const pas = Math.hypot(h.x - h.px, (h.y - h.py) * 1.3) / hh; h.px = h.x; h.py = h.y; h.dist = (h.dist || 0) + pas;
  const bouge = h.walk || G.time - (h.drive || -9) < .09; if (bouge || parle || h.pose || G.busy) ennuiT = G.time;
  if (!G.room.noShadow && !/suspendu|balance|echelle/.test(h.pose || '')) shadow(h.x, h.y - 3, hh * .22);
  if (h.pose !== h.vpose) { h.vpose = h.pose; h.tpose = G.time; } const en = !h.pose && !bouge && !parle && !G.room.sansManies && h.dir !== 'b' && G.time - ennuiT > 9 && (G.time - ennuiT - 9) % 7 < 2.6 ? MANIES[Math.floor((G.time - ennuiT - 9) / 7) % 3] : null, lache = h.pose && G.talk && G.time - h.tpose > (LACHE[h.pose] || 1e9);
  if (filmeHeros(h, hh, { fl, cote, parle, bouge, pose: lache ? null : h.pose || en, sy: 1 + Math.sin(G.time * 1.9) * .003 })) { POSTURE.G = null; return; }
  const D = (b, i, f, o = {}) => drawFrame(b, i, h.x, h.y + (o.dy || 0), hh * (HK[b] || 1), f, o);
  if (bouge) { POSTURE.G = null; const course = h.run && frames('ha_course'); if (cote) { if (course) return D('ha_course', Math.floor(h.dist / (1.5 * HK.ha_course) * 8) % 8, fl); return D('hm', ORDRE[Math.floor(h.dist / (FOULEE * HK.hm) * 24) % 24], fl); } return D(h.dir === 'b' ? 'hm_dos' : 'hm_face', Math.floor(h.dist / FOULEE * 4) % 4, false); }
  let b, i, f = fl; const e = !h.pose && !G.room.sansManies && G.time - ennuiT > 9 ? MANIES[Math.floor((G.time - ennuiT - 9) / 7) % 3] : null, u = (G.time - ennuiT - 9) % 7;
  if (h.pose && POSES[h.pose]) { [b, i] = POSES[h.pose]; if (b === 'hi_assis' && frames(assisEn())) { b = assisEn(); } if (b !== 'ha_cote' && b !== 'ha_fouet' && !/^hi_/.test(b)) f = false; }
  else if (parle) { const n = Math.floor((G.time - G.talk.t0) / .95) + Math.floor(graine(G.talk.text) * 3); if (cote) { b = 'ha_cote'; i = [1, 0, 1, 2, 1, 0][n % 6]; } else { b = 'ha_face'; f = false; i = [1, 2, 0, 1, 2, 1][n % 6]; } }
  else if (e && u < 3 && h.dir !== 'b') { [b, i] = POSES[e]; f = false; } else if (h.dir === 'b') { b = 'ha_dos'; i = 0; f = false; } else if (cote) { b = 'ha_cote'; i = 0; } else { b = 'ha_face'; i = 0; f = false; }
  const sy = 1 + Math.sin(G.time * 1.9) * .004; fondu('G', b + (f ? '|' : ''), i, (q, j, a) => D(q.replace('|', ''), j, q.endsWith('|'), { sy, a }));
}
/* Indy tend une main, se baisse ou se hisse selon la hauteur de ce qu'il touche. Les gestes filmés (touche, touche_dos, haut_dos, donne) remplacent les dessins aux deux bras tendus dès qu'ils sont chargés */
/* le serveur a déjà un plateau dans la main : il le présente, il ne tend pas les bras */
const PLATEAUX = { plat: 1, vide: 1 }, plateauEnMain = () => !!PLATEAUX[habit()];
const FILMES = { reach: 'touche', mur: 'touche_dos', mur_haut: 'haut_dos' }, geste1 = p => { if (p === 'reach' && plateauEnMain()) return null; const c = FILMES[p]; return c && filmPret(habit(), c, G.hero.dir === 'l') ? c : p; };
const dureeGeste = (p, sinon) => { const f = FILM[habit()] && FILM[habit()][profil(habit(), p, G.hero.dir === 'l')]; return f && f.m ? Math.round(f.n / f.fps * 1000) + 120 : sinon; };
async function gesteHero(v, t) {
  if (G.fast || G.skip || HEADLESS || G.room.noHero || t.geste === 0) return; const h = G.hero, r = rectOf(t), it = G.lastAct && G.lastAct[2]; if (!r) return;
  if (it && t.isActor && !t.ko && (h.dir === 'l' || h.dir === 'r')) return tend(it, t);   // l'objet passe de main en main : scene.js
  /* la main va où l'objet est à sa portée : une fenêtre dont l'appui est à la taille se pousse à hauteur de poitrine, même si son milieu dépasse la tête. Seul ce qui commence au-dessus de la poitrine fait lever le bras, et un seul : il se tourne alors vers l'objet, de dos */
  const hh = depthH(h.y), y = r[1] + r[3] / 2, haut = y < h.y - hh * .92 && r[1] + r[3] < h.y - hh * .75, bas = y > h.y - hh * .3, cote = h.dir; if (haut && !t.geste && v !== 'push' && v !== 'pull') h.dir = 'b'; const dos = h.dir === 'b';
  if ((v === 'push' || v === 'pull') && !['l', 'r'].includes(h.dir)) h.dir = r[0] + r[2] / 2 > h.x ? 'r' : 'l'; const p = t.geste || (v === 'push' ? 'pousse' : v === 'pull' ? 'tire' : dos ? (haut ? 'mur_haut' : bas ? 'mur_bas' : 'mur') : bas ? 'crouch' : 'reach');
  if (it && p === 'reach') { await sortObjet(it); await wait(160); h.pose = null; await wait(120); return; } if (it) tient(it);
  h.pose = geste1(p); await wait(v === 'push' || v === 'pull' ? 620 : dureeGeste(h.pose, 430)); h.pose = null; if (cote !== 'b' && dos) h.dir = cote;
}
async function claque() { if (G.fast || G.skip || HEADLESS) return; const h = G.hero; if (h.dir !== 'l') h.dir = 'r'; if (filmPret(habit(), 'fouet3')) { h.pose = 'fouet'; await wait(160); h.pose = 'fouet3'; await wait(360); sfx('fouet'); await wait(520); h.pose = null; return; } for (const [p, ms] of [['fouet', 260], ['fouet1', 260], ['fouet2', 130]]) { h.pose = p; await wait(ms); } sfx('fouet'); h.pose = 'fouet3'; await wait(430); h.pose = null; }
/* mise en scène des autres personnages, dans les dialogues :
   *entre LEI x y l [par]    il arrive à pied par une sortie du lieu (son nom) ou par un point « x,y » ; sans rien, il apparaît sur place
   *sort LEI [par] [vite]    il s'en va à pied de même, et la porte s'ouvre ; sans rien, il s'efface sur place (assommé, remplacé) ; « vite » : il court
   *vers LEI x y             il va ailleurs dans le lieu
   Le trajet contourne les meubles. Un long parcours est plus rapide, sans dépasser la course ; ce qui se passe hors de l'écran ne fait pas attendre. */
const ALLURE = 1.05;   // tailles de personnage par seconde
function avance(a, hh) {
  const v = a.va, dt = Math.min(.05, G.time - (v.t || G.time)), hors = v.fin && (a.x < G.cam - 170 || a.x > G.cam + W + 170); v.t = G.time; let p = hh * ALLURE * (v.k || 1) * dt, fait = 0;
  for (; ;) {
    const dx = v.x - a.x, dy = v.y - a.y, d = Math.hypot(dx, dy); if (Math.abs(dx) > 4) a.flip = dx < 0;
    if (d > p && !hors && !G.skip) { a.x += dx / d * p; a.y += dy / d * p; fait += p; break; }
    if (!hors) { a.x = v.x; a.y = v.y; } p = Math.max(0, p - d); fait += d; if (v.L && ++v.i < v.L.length && !hors) { [v.x, v.y] = v.L[v.i]; continue; } a.va = null; v.r(); break;
  }
  a.dist = (a.dist || 0) + Math.min(fait, hh * .2) / hh; if (a.va && v.fin === 1 && a.t1 == null && resteA(a) < hh * ALLURE * (v.k || 1) * .28) a.t1 = G.time;
}
const longueur = L => { let d = 0; for (let i = 1; i < L.length; i++) d += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return d; }, resteA = a => longueur([[a.x, a.y], ...(a.va.L ? a.va.L.slice(a.va.i) : [[a.va.x, a.va.y]])]);
/* le chemin de a à b ; un point hors de la zone de marche (le bord du décor) se rejoint tout droit */
function route(a, x, y) {
  const Z = G.room.walk, L = [[a.x, a.y]]; a.va = { x: a.x, y: a.y, r() { } }; if (Z && !G.room.float) { if (dedans(Z, a.x, a.y)) L.push(...trajet(a.x, a.y, x, y)); else if (dedans(Z, x, y)) { const p = clampPoly(Z, a.x, a.y); L.push(p, ...trajet(p[0], p[1], x, y)); } } a.va = null; const f = L[L.length - 1]; if (Math.hypot(f[0] - x, f[1] - y) > 6 && (!Z || !dedans(Z, x, y))) L.push([x, y]); return L;
}
function suit(a, L, o = {}) {
  const hh = a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1), k = o.vite ? 1.9 : Math.max(1, Math.min(1.9, longueur(L) / (hh * ALLURE * 2.8))); if (L.length < 2 || longueur(L) < 3) return Promise.resolve();
  return new Promise(r => { a.va = { L, i: 1, x: L[1][0], y: L[1][1], k, fin: o.fin, r }; G._abort = () => { const v = a.va; if (v) { [a.x, a.y] = L[L.length - 1]; a.va = null; v.r(); } }; });
}
const seuil = v => { if (!v) return null; const h = G.room.hs[v]; if (h) return h.at.slice(0, 2); const p = v.split(',').map(Number); return p.length === 2 && p.every(isFinite) ? p : null; };
const present = c => { for (const k in G.room.actors) { const a = G.room.actors[k]; if ((a.c === c || (CHARS[c] && CHARS[c].as === a.c)) && (!a.if || a.if())) return a; } return null; };
const presse = () => G.fast || G.skip || HEADLESS;
async function planchePrete(a, c) { const b = aimg(a); if (!filmA(b, c)) return; for (let k = 0; k < 24 && !filmPret(b, c) && anim(); k++) await new Promise(r => setTimeout(r, 25)); }
async function entre(c, x, y, f, par) {
  const s = seuil(par), q = present(c), base = q && q.parti ? { ...q, if: null, parti: 0 } : {}, a = { ...base, c, x, y, flip: f === 'l' }; if (!s || presse()) { await appear('_' + c, a); rentre(c, a, q); if (!presse()) await wait(300); return; }
  [a.x, a.y] = s; let L = route(a, x, y); const V = G.camFixe != null ? camTarget() : G.cam, vu = p => p[0] > V - 150 && p[0] < V + W + 150;   // ce qui se passe hors de l'écran est passé
  for (let i = L.length - 1; i > 0; i--) if (vu(L[i]) && !vu(L[i - 1])) { const [p, q] = [L[i], L[i - 1]], b = q[0] < p[0] ? V - 150 : V + W + 150, t = (b - p[0]) / (q[0] - p[0]); L = [[b, p[1] + (q[1] - p[1]) * t], ...L.slice(i)]; break; }
  const av = battant; await ouvre(par); const mien = battant !== av; [a.x, a.y] = L[0]; a.flip = L[1] ? L[1][0] < L[0][0] : a.flip; const P = appear('_' + c, a); a.t0 = G.time + 99; await P; a.t0 = G.time; await planchePrete(a, 'm'); await suit(a, L); a.flip = f === 'l'; if (mien) referme(); rentre(c, a, q);
}
/* il est revenu à sa place dans le lieu : c'est de nouveau lui, avec ce qu'il a à dire */
function rentre(c, a, q) { if (q && q.parti && Math.hypot(q.x - a.x, q.y - a.y) < 60) { q.parti = 0; q.flip = a.flip; q.t0 = null; vanish('_' + c); } }
async function sort(c, par, vite) {
  let a = G.tmpActors['_' + c]; const q = present(c); if (!a) { if (!q || q.parti) return; q.parti = 1; a = { ...q, if: null, parti: 0, t0: null, id: '_' + c }; G.tmpActors['_' + c] = a; } if (presse()) return vanish('_' + c); const s = seuil(par);
  if (s) { const L = route(a, s[0], s[1]), av = battant, porte = !!(porteDe(G.s.room, par) || battantDe(par)); await planchePrete(a, 'm'); const o = porte ? ouvre(par) : null; await suit(a, L, { vite, fin: porte ? 2 : 1 }); if (o) await o; if (a.t1 == null) a.t1 = G.time; if (!G.skip) await wait(300); vanish('_' + c); if (battant !== av) referme(); return; }
  a.t1 = G.time; if (!presse()) await wait(300); vanish('_' + c);
}
function vers(c, x, y) { const a = actorOf(c); if (!a) return Promise.resolve(); if (presse()) { a.x = x; a.y = y; return Promise.resolve(); } const L = route(a, x, y); return suit(a, L); }
