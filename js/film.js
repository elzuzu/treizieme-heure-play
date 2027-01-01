'use strict';
/* Animations filmées (Kling 4.5, 480p). Personnages et portes : planches d'images détourées, assets/anim/<planche>_<clip>.webp. Décors et illustrations : boucles vidéo, assets/video/<nom>.mp4, posées sur l'image fixe à travers un masque.
   Tout est décrit par assets/anim.js, fabriqué par art/tools/film_monte.py. Tant qu'une animation n'est pas chargée, ou si elle manque, le dessin fixe la remplace : le jeu ne perd jamais rien à l'écran. Réglage : Options, « Décors animés ». */
const FILM = typeof ANIM !== 'undefined' ? ANIM : {}, CINE = typeof CINEMA !== 'undefined' ? CINEMA : {}, BATT = typeof BATTANTS !== 'undefined' ? BATTANTS : {}, COUVRE = typeof COUVERTS !== 'undefined' ? COUVERTS : {};
for (const T of [CINE, COUVRE, ASTRES, typeof OBS !== 'undefined' ? OBS : {}]) if (T.bg_etn_cratere) T.bg_etn_cratere_ouvert = T.bg_etn_cratere;   // même décor, sceau relevé

/* ================= PLANCHES ================= */
/* clip : n images à fps par seconde, cols colonnes de cases w x h ; (ax, ay) : le sol sous le personnage ; H : sa taille debout dans la planche ; z : va et vient ; m : joué une fois puis tenu ; fo : distance par cycle de marche, en tailles ; p0 : image où les jambes se croisent */
const planches = new Map(), GARDE = new Set(Object.keys(FILM.hero || {}).map(c => 'hero_' + c)), PLMAX = 30 + GARDE.size;   // les planches d'Indy restent toujours en mémoire
function feuille(k) {
  let p = planches.get(k); if (p) { p.vu = G.time; return p; } if (HEADLESS) return null; p = { vu: G.time, ok: false }; const i = new Image(); i.onload = () => { const f = () => { p.im = i; p.ok = true; }; i.decode ? i.decode().then(f, f) : f(); }; i.onerror = () => { p.bad = true; console.warn('animation manquante', k); }; i.src = 'assets/anim/' + k + '.webp'; planches.set(k, p);
  if (planches.size > PLMAX) for (const [q, v] of [...planches].sort((a, b) => a[1].vu - b[1].vu)) { if (planches.size <= PLMAX) break; if (!GARDE.has(q) && !tenuesIci().some(t => q.startsWith(t + '_')) && G.time - v.vu > 15) planches.delete(q); }
  return p;
}
/* La tenue d'Indy est celle de la salle (tenue: 'prof', 'serv', ou 'plat' et 'vide' : le serveur avec son plateau, plein puis vide) ; sinon le blouson, 'hero'. Elles n'existent qu'en planches : elles se montrent même si les décors animés sont coupés.
   En blouson, il a deux profils : vers la droite on voit la sacoche sur sa hanche droite, vers la gauche le fouet sur sa hanche gauche. Le second est rangé sous <clip>_g (art/tools/indy.py), déjà retourné ; profil() choisit. */
const TENUES = { hero: 1, prof: 1, serv: 1, plat: 1, vide: 1 }, habit = () => { const t = G.room && G.room.tenue; return t && TENUES[t] && FILM[t] ? t : 'hero'; };
const tenuesIci = () => [habit(), ...(G.room && G.room.tenues || [])];
const filmA = (base, c) => !!(FILM[base] && FILM[base][c]), profil = (base, c, flip) => flip && filmA(base, c + '_g') ? c + '_g' : c, filmPret = (base, c, flip) => { if (!filmA(base, c) || !anim() && !TENUES[base]) return false; const p = feuille(base + '_' + profil(base, c, flip)); return !!(p && p.ok); };
function filmCharge(base) { if (!HEADLESS && FILM[base]) for (const c in FILM[base]) if (!/^g\d/.test(c)) feuille(base + '_' + c); }
function case_(base, clip, i, H, flip) { clip = profil(base, clip, flip); const f = FILM[base][clip], p = feuille(base + '_' + clip); if (!p || !p.ok) return; i = Math.max(0, Math.min(f.n - 1, Math.floor(i))); const k = H / f.H, C = f.bout && SCENE.corde; if (C) cx.save(); if (f.bout) laniere(f.bout[i], k, C && pendule(f.bout[i], k, C, flip)); cx.drawImage(p.im, i % f.cols * f.w, Math.floor(i / f.cols) * f.h, f.w, f.h, -f.ax * k, -f.ay * k, f.w * k, f.h * k); if (C) cx.restore(); }
/* le fouet qui porte Indy continue jusqu'en haut de l'écran, dans la direction du bout dessiné ; b : bout et pente, mesurés par art/tools/indy.py */
function laniere([x, y, p], k, au) { const L = 1200 / k; cx.lineCap = 'round'; for (const [w, c] of [[5.2, '#1c0f08'], [2.8, '#7a4526']]) { cx.lineWidth = w * k; cx.strokeStyle = c; cx.beginPath(); cx.moveTo(x * k, (y + 6) * k); if (au) cx.lineTo(au[0], au[1]); else cx.lineTo((x + p * L) * k, (y - L) * k); cx.stroke(); } }
/* la corde a une attache connue (SCENE.corde) : elle va des poings à l'attache, et le corps s'incline avec elle ; rend l'attache dans le repère incliné */
function pendule([x, y, p], k, C, flip) { const h = G.hero, px = (x - p * 95) * k, py = (y + 95) * k, mx = (C.x - h.x) * (flip ? -1 : 1) - px, my = C.y - h.y - py, I = C.incl ?? 1.15, d = Math.max(-I, Math.min(I, Math.atan2(mx, -my) - Math.atan(p))); cx.translate(px, py); cx.rotate(d); cx.translate(-px, -py); return [px + mx * Math.cos(d) + my * Math.sin(d), py - mx * Math.sin(d) + my * Math.cos(d)]; }
/* une image imposée d'un clip, pied au point (x, y) */
function filmImage(base, clip, i, x, y, H, flip, o = {}) { if (!filmPret(base, clip, flip)) return false; cx.save(); cx.translate(x, y); cx.scale(flip ? -1 : 1, o.sy || 1); if (o.a != null) cx.globalAlpha *= o.a; case_(base, clip, i, H, flip); cx.restore(); return true; }

/* ================= PERSONNAGES ================= */
/* un état par personnage à l'écran : son clip, où il en est, et l'image qu'il quitte (fondu court, sauf s'il part, s'arrête ou se tourne : deux corps superposés se verraient) */
const scenes = {}, FONDUF = .12, PAS = { m: 1, mc: 1, mf: 1, md: 1, cc: 1 };
function scene(id, base, c, flip) {
  let s = scenes[id]; if (!s || G.time - s.vu > .4 || s.base !== base) s = scenes[id] = { base, c, flip, i: PAS[c] ? 0 : graine(id) * (FILM[base][c].n - 1) * (c[0] === 'r' ? 1 : 0), sens: 1, vu: G.time, t: G.time };
  if (s.c !== c) { s.av = PAS[c] || PAS[s.c] || FILM[base][c].m || (FILM[base][s.c] || {}).bout || vue(c) !== vue(s.c) || s.flip !== flip ? null : { c: s.c, i: s.i, t: G.time }; s.c = c; s.i = 0; s.sens = 1; } s.flip = flip; s.dt = Math.min(.1, G.time - s.vu); s.vu = G.time; return s;
}
const COTE = new Set(['mc', 'cc', 'rc', 'pc', 'reach', 'haut', 'crouch', 'pousse', 'tire', 'pointe', 'fouet', 'fouet3', 'balance2', 'chute', 'enroule', 'touche', 'donne', 'lance']), DOS = new Set(['touche_dos', 'haut_dos', 'md', 'rd', 'mur', 'mur_haut', 'mur_bas', 'hanches', 'grimpe', 'suspendu']);
const vue = c => COTE.has(c) ? 'c' : DOS.has(c) ? 'd' : c.length < 2 ? 'a' : 'f';
function montreScene(s, x, y, H, flip, o) {
  cx.save(); cx.translate(x, y); cx.scale(flip ? -1 : 1, o.sy || 1); const al = cx.globalAlpha * (o.a == null ? 1 : o.a), q = s.av ? (G.time - s.av.t) / FONDUF : 1; cx.globalAlpha = al;
  if (q < 1 && filmPret(s.base, s.av.c, flip)) { case_(s.base, s.av.c, s.av.i, H, flip); cx.globalAlpha = al * Math.max(.05, q); } case_(s.base, s.c, s.i, H, flip); cx.restore();
}
/* boucle : repos, parole */
function filmBoucle(id, base, c, x, y, H, flip, o = {}) {
  if (!filmPret(base, c, flip)) return false; const f = FILM[base][c], s = scene(id, base, c, flip), d = f.n - 1; s.i += s.dt * f.fps * s.sens;
  if (f.z) { if (s.i > d) { s.i = 2 * d - s.i; s.sens = -1; } else if (s.i < 0) { s.i = -s.i; s.sens = 1; } } else s.i = ((s.i % f.n) + f.n) % f.n; montreScene(s, x, y, H, flip, o); return true;
}
/* marche : l'image suit la distance parcourue, les pieds ne glissent pas ; il part jambes croisées. f.s : quand toutes les poses du pas n'ont pas été dessinées, l'image à montrer à chacune */
const pasDe = (f, u) => f.s ? f.s[Math.floor(u * f.s.length) % f.s.length] : u * f.n;
function filmMarche(id, base, c, dist, x, y, H, flip, o = {}) {
  if (!filmPret(base, c, flip)) return false; const f = FILM[base][c], v = scenes[id], neuf = !v || v.c !== c && !PAS[v.c] || G.time - v.vu > .4, u0 = v && PAS[v.c] && v.u || 0, s = scene(id, base, c, flip);
  if (neuf || s.d0 == null) { s.d0 = dist; s.u0 = (f.p0 || 0) / f.n; } else if (v.c0 !== c) { s.d0 = dist; s.u0 = u0; } s.c0 = c; const u = s.u0 + (dist - s.d0) / (o.fo || f.fo || .88); s.u = u - Math.floor(u); s.i = pasDe(f, s.u); montreScene(s, x, y, H, flip, o); return true;
}
/* il se tait : il finit son geste, par le plus court chemin, avant de revenir au repos */
function finitParole(id, base) { const s = scenes[id]; if (!s || s.base !== base || s.c[0] !== 'p' || !/^p[fc]?$/.test(s.c) || G.time - s.vu > .3) return false; const f = FILM[base][s.c]; if (s.fin == null) { s.fin = f.z || s.i < f.n * .45 ? -1 : 1; } s.dt = Math.min(.1, G.time - s.vu); s.vu = G.time; s.i += s.fin * s.dt * f.fps * 2.2; if (s.i <= 0 || s.i >= f.n - 1) { s.i = Math.max(0, Math.min(f.n - 1, s.i)); return false; } return true; }
/* un geste filmé porte le nom g<numéro de pose>. Marqué m : il part du repos, va jusqu'à la pose, la tient, et revient par le même chemin. Sinon il se joue en boucle, l'objet en main (violon, montre…). Le geste 0 est le repos. */
function filmeActeur(a, base, parle, pose, x, y, hh, fl, o) {
  const id = a.id || a.c, c = pose ? 'g' + pose : null, v = scenes[id];
  if (c && filmA(base, c) && filmPret(base, c)) {
    const f = FILM[base][c]; if (!f.m) return filmBoucle(id, base, c, x, y, hh, fl, o); const s = scene(id, base, c, fl); s.i = Math.min(f.n - 1, s.i + s.dt * f.fps); montreScene(s, x, y, hh, fl, o); return true;
  }
  if (pose && !(c && filmA(base, c) && anim()) || !filmA(base, 'r')) { delete scenes[id]; return false; }   // un geste filmé qui se charge encore : il attend au repos, sans montrer le dessin
  if (v && v.c[0] === 'g' && FILM[base][v.c].m && v.flip === fl && G.time - v.vu < .3) { v.dt = Math.min(.1, G.time - v.vu); v.vu = G.time; v.i -= v.dt * FILM[base][v.c].fps * 1.25; if (v.i > .5 && filmPret(base, v.c)) { montreScene(v, x, y, hh, fl, o); return true; } v.i = 0; }
  if (parle && filmA(base, 'p')) { if (v) v.fin = null; return filmBoucle(id, base, 'p', x, y, hh, fl, o); }
  if (v && v.c === 'p' && v.flip === fl && filmPret(base, 'p') && finitParole(id, base)) { montreScene(v, x, y, hh, fl, o); return true; } return filmBoucle(id, base, 'r', x, y, hh, fl, o);
}
/* les gestes d'un dialogue se chargent dès qu'il commence, pas avec le lieu : ils sont nombreux */
function filmGestes(txt) { if (HEADLESS || !anim()) return; for (const m of txt.matchAll(/\*geste ([A-Z]{3}) ([1-9])/g)) { const a = actorOf(m[1]), b = a ? aimg(a) : (CHARS[m[1]] || {}).img; if (b && filmA(b, 'g' + m[2])) feuille(b + '_g' + m[2]); } }
/* Indy : marche, course, attente, parole ; ses gestes vont jusqu'à la pose, la tiennent, puis reviennent */
const GESTES = { echelle1: 'grimpe', echelle2: 'grimpe', balance: 'balance2', fouet1: 'fouet3', fouet2: 'fouet3', face: 'rf' }, GESTEST = { fouet: 'fouet3', fouet1: 'fouet3', fouet2: 'fouet3' }, SEC = { lance: 1, fouet: 1, fouet3: 1, balance2: 1, chute: 1, enroule: 1, suspendu: 1 };
function filmeHeros(h, hh, o) {
  const B = habit(), R = FILM[B]; if (!R || HEADLESS || !o.bouge && ASSIS[o.pose] && (B === 'hero' ? frames('hi_assis') : POSES[o.pose][0] === 'hi_assis' && frames(assisEn()))) return false; const { fl, cote, parle, bouge, sy } = o, v = scenes.G && scenes.G.base === B ? scenes.G : null, D = { sy }; let pose = o.pose, c = pose && ((B === 'hero' ? GESTES : GESTEST)[pose] || pose);
  if (bouge) { c = cote ? (h.run && R.cc ? 'cc' : 'mc') : h.dir === 'b' ? 'md' : 'mf'; return filmMarche('G', B, c, h.dist, h.x, h.y, hh, cote && fl, { fo: c === 'cc' ? 1.38 : 0 }) || true; }
  if (pose && filmPret(B, c, COTE.has(c) && fl)) {   // un geste pas encore chargé, ou que cette tenue n'a pas : il reste debout
    const f = R[c], s = scene('G', B, c, COTE.has(c) && fl); if (c === 'grimpe') { s.i = (s.i + s.dt * f.fps) % f.n; } else if (c === 'donne' && G.tenu && G.tenu.leve) { if (G.tenu.leve === 1) { G.tenu.leve = 2; s.i = f.t ? f.n - 1 : f.sort || 0; } s.i = f.t ? Math.max(f.t, s.i - s.dt * f.fps) : Math.min(f.n - 1, s.i + s.dt * f.fps); } else { s.i = Math.min(f.t || f.n - 1, s.i + s.dt * f.fps); } s.ret = 0; montreScene(s, h.x, h.y, hh, COTE.has(c) && fl, D); return true;
  }
  // f.t : le geste a ses propres images de retour. La main vide, il baisse le bras ; l'objet encore en main, il refait le chemin à l'envers et le remet dans la sacoche
  if (v && R[v.c] && R[v.c].t && G.time - v.vu < .3) { const f = R[v.c]; v.dt = Math.min(.1, G.time - v.vu); v.vu = G.time; if (!v.ret) v.ret = v.i > f.t - 2 && !(G.tenu && G.tenu.mode === 'main' && !G.tenu.leve) ? 1 : -1; v.i = v.ret > 0 ? Math.max(f.t, v.i) + v.dt * f.fps : v.i - v.dt * f.fps * 1.3; if (v.i > .5 && v.i < f.n - .5 && filmPret(B, v.c, v.flip)) { montreScene(v, h.x, h.y, hh, v.flip, D); return true; } v.i = v.ret > 0 ? f.n - 1 : 0; if (h.pose === v.c) h.pose = null; }   // il ne recommence pas son geste à la réplique suivante
  else if (v && R[v.c] && R[v.c].m && !SEC[v.c] && G.time - v.vu < .3) { v.dt = Math.min(.1, G.time - v.vu); v.vu = G.time; v.i -= v.dt * R[v.c].fps * 1.3; if (v.i > Math.max(R[v.c].sort || 0, R[v.c].n > 6 ? .5 : .05) && filmPret(B, v.c, v.flip)) { montreScene(v, h.x, h.y, hh, v.flip, D); return true; } v.i = 0; if (v.c === 'donne' && h.pose === 'donne') h.pose = null; }
  if (parle) { if (v) v.fin = null; return filmBoucle('G', B, cote ? 'pc' : 'pf', h.x, h.y, hh, cote && fl, D) || true; }
  if (v && (v.c === 'pc' || v.c === 'pf') && (v.c === 'pc') === cote && h.dir !== 'b' && filmPret(B, v.c, cote && fl) && finitParole('G', B)) { montreScene(v, h.x, h.y, hh, cote && fl, D); return true; }
  return filmBoucle('G', B, h.dir === 'b' ? 'rd' : cote ? 'rc' : 'rf', h.x, h.y, hh, cote && fl, D) || true;
}
const ELAN = { ab_douanier: 5, ab_fauxjones: 6, ab_kessler: 6, ab_rocco: 6, ab_sbire: 4 };
/* bagarre : du dessin de garde au coup, et retour ; q est le combattant (voir JEUX.bagarre) */
function filmeCombat(q, base, i, x, y, H, fl, o) {
  if (q.vp !== i) { q.va = q.vp || 0; q.vp = i; q.vt = G.time; } const t = G.time - q.vt, c = 'b' + i; if (!anim()) return false;
  if (i === 7 && q.ko && filmPret(base, 'ko')) return filmImage(base, 'ko', t * FILM[base].ko.fps, x, y, H, fl, o);   // la chute, puis il reste assis
  if (!i && t > .16 && filmPret(base, 'garde')) return filmBoucle('bag' + base, base, 'garde', x, y, H, fl, {});   // en garde, il ne tient pas en place
  if (i === 3 && ELAN[base]) return t * 28 < ELAN[base] && filmPret(base, c) && filmImage(base, c, t * 28, x, y, H, fl, o);   // l'adversaire arme son coup : l'élan filmé, puis le poing levé du dessin ; la frappe vient après
  if (i && filmPret(base, c)) return filmImage(base, c, (q.va ? 4 : 0) + t * 70, x, y, H, fl, o); const w = 'b' + q.va; if (!i && q.va && t < .15 && filmPret(base, w)) return filmImage(base, w, FILM[base][w].n - 1 - t * 73, x, y, H, fl, o); return false;
}

/* ================= PORTES ================= */
/* lieu.sortie : planche de la porte (assets/anim/porte_xxx) */
const PORTES = {
  'par_cafe.porte': 'par_cafe', 'par_quai.porte': 'par_quai', 'par_reserve.monte': 'par_reserve', 'par_amphi.porte': 'par_amphi', 'par_bureau.porte': 'par_bureau', 'par_drouot.porte': 'par_drouot', 'air_tunis.porte': 'air_tunis',
  'air_cour.bacs': 'air_cour_g_bacs', 'air_cour.sante': 'air_cour_g_sante', 'air_cour.objets': 'air_cour_g_objets', 'air_cour.reclam': 'air_cour_g_reclam', 'air_cour.abonnements': 'air_cour_d_abonnements', 'air_cour.archives': 'air_cour_d_archives', 'air_cour.direction': 'air_cour_d_direction', 'air_cour.rue': 'air_cour_d_rue',
  'air_sidi.petite': 'air_sidi', 'pal_chambre.porte': 'pal_chambre', 'pal_hotel.ascenseur': 'pal_hotel', 'pal_toits.escalier': 'pal_toits', 'pal_suite.armoire': 'pal_suite', 'pal_bureau.porte': 'pal_bureau', 'pal_ruelle.porte': 'pal_ruelle', 'eau_taverne.porte': 'eau_taverne', 'feu_quai.porte': 'feu_quai', 'feu_auberge.porte': 'feu_auberge',
  'ter_village.direction': 'ter_village', 'vil_cuisine.salon': 'vil_cuisine', 'vil_vente.galerie': 'vil_vente', 'vil_miroirs.salon': 'vil_miroirs1', 'vil_miroirs.jardin': 'vil_miroirs4', 'vil_laboratoire.blindee': 'vil_laboratoire', 'vil_grille.porte': 'vil_grille',
  'par_institut.cage': 'par_institut', 'ter_bureau.coffre': 'ter_bureau', 'rou_couvent.scriptorium': 'rou_couvent', 'vil_cave.cellule': 'vil_cave', 'etn_observatoire.porte': 'etn_observatoire', 'etn_portes.flamme': 'etn_portes1_flamme', 'etn_portes.vague': 'etn_portes1_vague', 'etn_portes.nuages': 'etn_portes2_nuages', 'etn_portes.montagne': 'etn_portes2_montagne',
};
/* celles qui restent ouvertes pour de bon */
const OUVERTES = { par_institut: [['par_institut', () => F.par_cage]], ter_bureau: [['ter_bureau', () => F.ter_coffre]], etn_portes: [['etn_portes1_flamme', () => F.tre_pf], ['etn_portes1_vague', () => F.tre_pv], ['etn_portes2_nuages', () => F.tre_pn]] };
const vuOuverte = new Set();   // en entrant dans le lieu elle est déjà ouverte ; sinon elle attend son ouverture à l'écran (*ouvre)
let battant = null; const PFPS = 22;
const porteDe = (lieu, id) => { const n = PORTES[lieu + '.' + id], r = G.room; return !n ? null : r && r.bg && r.bg.endsWith('_nuit') && BATT[n + '_nuit'] ? n + '_nuit' : BATT[n] ? n : null; };   // la nuit, la porte a sa propre planche
/* ouvre un battant et attend qu'il soit ouvert ; il reste ouvert tant qu'on est dans le lieu, sauf si on le referme */
async function ouvre(id, o = {}) {
  if (battantDe(id)) { if (presse()) return; battant = { bat: id, lieu: G.s.room, sens: 1, t0: G.time }; return battantA(id, o.max || 1); }   // porte découpée dans le décor : scene.js
  const n = porteDe(G.s.room, id); const reste = (OUVERTES[G.s.room] || []).some(o => o[0] === n), deja = vuOuverte.has(n); if (reste) vuOuverte.add(n); if (!n || deja || HEADLESS || G.fast || G.skip || !anim() || battant && battant.n === n && battant.sens > 0 && battant.lieu === G.s.room) return; const p = feuille('porte_' + n); for (let k = 0; k < 20 && !p.ok && !p.bad; k++) await wait(25); if (!p.ok) return;
  battant = { n, lieu: G.s.room, t0: G.time, sens: 1, max: o.max ? Math.max(1, Math.round(o.max * BATT[n].n)) : BATT[n].n - 1 }; await wait((o.max || o.part || .85) * BATT[n].n / PFPS * 1000);
}
const dejaOuverte = n => vuOuverte.has(n);
const portesAuRepos = () => !battant || battant.lieu !== G.s.room;   // aucun battant en mouvement ni resté ouvert ici
function referme() { if (battant && battant.bat) { battantA(battant.bat, 0); battant = null; return; } if (battant && battant.sens > 0) { battant.sens = -1; battant.t0 = G.time; } }
/* on change de lieu : la porte où se tient Indy s'ouvre avant le noir ; de l'autre côté, celle par où il entre se referme derrière lui */
async function porteSortie(t) { const h = G.hero; if (!t || HEADLESS || G.fadeA > .3 || !G.room || G.room.noHero || G.room.hs && G.room.hs[t.id] !== t || !t.at || Math.hypot(t.at[0] - h.x, (t.at[1] - h.y) * 1.5) > depthH(h.y) * .9) return; await ouvre(t.id); }
function porteEntree(ouvrant) {
  battantEntree(ouvrant); vuOuverte.clear(); for (const [n, si] of OUVERTES[G.s.room] || []) if (si()) vuOuverte.add(n);
  battant = null; if (!ouvrant || HEADLESS || !anim() || G.fast || G.room.noHero) return; const h = G.hero; let m = null, d = depthH(h.y) * .55; for (const id in G.room.hs || {}) { const t = G.room.hs[id], n = porteDe(G.s.room, id); if (n) feuille('porte_' + n); if (!n || vuOuverte.has(n) || !t.at || !t.exit || !vis(t)) continue; const e = Math.hypot(t.at[0] - h.x, (t.at[1] - h.y) * 1.5); if (e < d) { d = e; m = n; } }
  if (m && G.s.last && G.s.last !== G.s.room) battant = { n: m, lieu: G.s.room, t0: G.time + .35, sens: -1 };
}
function dessinePorte(c) {
  const b = battant; if (!G.room) return; const ok = b && b.lieu === G.s.room;
  for (const [n, si] of OUVERTES[G.s.room] || []) if (!(ok && b.n === n) && vuOuverte.has(n) && si() && BATT[n]) { const d = BATT[n], p = feuille('porte_' + n), i = d.n - 1; if (p && p.ok) c.drawImage(p.im, i % d.cols * d.w, Math.floor(i / d.cols) * d.h, d.w, d.h, ...d.r); }
  if (!ok || b.bat) return; const d = BATT[b.n], p = feuille('porte_' + b.n); if (!p || !p.ok) return; const u = Math.max(0, (G.time - b.t0) * PFPS), i = Math.floor(b.sens > 0 ? Math.min(b.max || d.n - 1, u) : (b.max || d.n - 1) - u); if (i < 1) { if (b.sens < 0) battant = null; return; }
  c.globalAlpha = b.sens > 0 ? Math.min(1, i / 2) : Math.min(1, i / 2); c.drawImage(p.im, i % d.cols * d.w, Math.floor(i / d.cols) * d.h, d.w, d.h, ...d.r); c.globalAlpha = 1;
}

/* ================= DÉCORS ET ILLUSTRATIONS ================= */
/* CINE.xxx = 1 : image entière ; sinon [[nom, x0, y0, x1, y1], …] : zones du décor, chacune avec son masque assets/video/<nom>.webp */
const videos = new Map(), VMAX = 6;
function cine(n, masque) {
  let v = videos.get(n); if (v) return v; if (HEADLESS) return null; const e = document.createElement('video'); e.muted = e.defaultMuted = true; e.loop = true; e.playsInline = true; e.preload = 'auto'; v = { e, vu: G.time, neuf: true }; e.onerror = () => { v.bad = true; console.warn('vidéo manquante', n); }; e.src = 'assets/video/' + n + '.mp4';
  if (masque) { v.m = new Image(); v.m.src = 'assets/video/' + n + '.webp'; } if (e.requestVideoFrameCallback) { const f = () => { v.neuf = true; e.requestVideoFrameCallback(f); }; e.requestVideoFrameCallback(f); } else v.tj = true;
  videos.set(n, v); if (videos.size > VMAX) { const [k, w] = [...videos].sort((a, b) => a[1].vu - b[1].vu)[0]; if (w !== v) { videos.delete(k); w.e.pause(); w.e.removeAttribute('src'); w.e.load(); } } return v;
}
/* un lieu à l'arrêt (arret()) garde la dernière image de sa vidéo : le tram a freiné, la rue ne défile plus */
function joueCine(v) { v.vu = G.time; if (!G.art && !G.plan && G.room && G.room.arret && G.room.arret()) { if (!v.e.paused) v.e.pause(); return; } if (v.e.paused && !v.bad && !v.att) { v.att = 1; const f = () => { v.att = 0; }, p = v.e.play(); p ? p.then(f, f) : f(); } }
function filmPrepare(nom, debut) { const K = CINE[nom]; if (!K || HEADLESS || !anim()) return []; const L = K === 1 ? [cine(nom)] : K.map(z => cine(z[0], true)); for (const v of L) { if (debut) { v.t0 = null; try { v.e.currentTime = 0; } catch { } } joueCine(v); } return L; }
/* attend que la vidéo soit prête, au plus ms */
async function filmAttend(nom, ms = 900) { const L = filmPrepare(nom, true), t = performance.now(); while (L.some(v => !v.bad && v.e.readyState < 2) && performance.now() - t < ms) await new Promise(r => setTimeout(r, 30)); }
function filmDecor(c, nom) {
  const K = CINE[nom]; if (!K) return; for (const z of K === 1 ? [[nom]] : K) {
    const v = cine(z[0], K !== 1); if (!v || v.bad) continue; joueCine(v); if (v.e.readyState < 2 && !v.t) continue; if (v.t0 == null) v.t0 = G.time; const q = Math.min(1, (G.time - v.t0) / (K === 1 ? .12 : .5)), w = v.e.videoWidth, h = v.e.videoHeight; if (!w) continue;
    if (!v.t) { v.t = toile(w, h); v.neuf = true; } if ((v.neuf || v.tj) && v.e.readyState >= 2 && (K === 1 || v.m.complete && v.m.naturalWidth)) { const x = v.t.x; x.globalCompositeOperation = 'copy'; x.drawImage(v.e, 0, 0, w, h); if (K !== 1) { x.globalCompositeOperation = 'destination-in'; x.drawImage(v.m, 0, 0, w, h); } v.neuf = false; v.plein = true; }
    if (!v.plein) continue; c.globalAlpha = q; if (K === 1) c.drawImage(v.t, 0, 0, c.canvas.width, H); else c.drawImage(v.t, z[1], z[2], z[3] - z[1], z[4] - z[2]); c.globalAlpha = 1;
  }
}
/* Cinématiques en plusieurs plans : [arrivée jouée une seule fois, boucle qui suit, image fixe sans vidéo, vrai si le cadre change]. Le plan « a » ouvre la scène ; « *plan b » dans le dialogue passe au suivant.
   Un personnage qui se déplace va donc quelque part et s'y arrête : il ne marche plus sur place dans une boucle. */
const SUITE = {
  cine_00a: { a: ['cine_00a_e', 'cine_00a_v'], b: ['cine_00a_c', 'cine_00a_v'] },
  cine_02a: { a: ['', 'cine_02a_f'] },
  cine_03a: { a: ['cine_03a_e', 'cine_03a_f'] },
  cine_04a: { a: ['cine_04a_e', 'cine_04a_f'] },
  cine_06b: { a: ['', 'cine_06b'], b: ['', 'cine_06b_b', 'cine_06b_b', 1], c: ['cine_06b_ce', 'cine_06b_c', 'cine_06b_c'], d: ['cine_06b_de', 'cine_06b_d', 'cine_06b_d'] },
  cine_09a: { a: ['cine_09a_e', 'cine_09a_f'] },
  cine_13a: { a: ['', 'cine_13a_p', 'cine_13a_p'], b: ['', 'cine_13a_f', 'cine_13a', 1] },
  cine_14a: { a: ['', 'cine_14a_f'] },
  cine_15b: { a: ['cine_15b_e', 'cine_15b_f'], b: ['cine_15b_g', 'cine_15b_h', 'cine_15b_h', 1] },
  cine_18b: { a: ['cine_18b_e', 'cine_18b_v'], b: ['', 'cine_18c', 'cine_18c', 1] },
};
const monte = n => CINE[n] === 1;
function suite(nom, plan) { const S = SUITE[nom], P = S && S[plan || 'a']; return P && P.slice(0, 2).every(n => !n || monte(n)) ? P : null; }
function filmSuite(nom, plan, debut) { const P = suite(nom, plan); if (!P || HEADLESS || !anim()) return []; const L = P.slice(0, 2).map(n => n && cine(n)); if (debut) { for (const v of L) if (v) { v.t0 = null; v.plein = false; v.fini = false; try { v.e.currentTime = 0; } catch { } } if (L[0]) L[0].e.loop = false; } return L; }
/* rend la toile à montrer : l'arrivée, puis la boucle dès que sa première image est prête */
function suiteImage(nom, plan) {
  const L = filmSuite(nom, plan); if (!L.length) return null; const lit = v => { if (v.bad) return null; if (!v.t) { if (v.e.readyState < 2 || !v.e.videoWidth) return null; v.t = toile(v.e.videoWidth, v.e.videoHeight); v.neuf = true; } if ((v.neuf || v.tj || !v.plein) && v.e.readyState >= 2 && !v.e.seeking) { v.t.x.globalCompositeOperation = 'copy'; v.t.x.drawImage(v.e, 0, 0, v.t.width, v.t.height); v.neuf = false; v.plein = true; } return v.plein ? v.t : null; };
  const [a, b] = L; if (b) b.vu = G.time;
  if (a && !a.bad && !a.fini) { if (a.e.ended) a.fini = true; else joueCine(a); const t = lit(a); if (!a.fini) return t; }
  if (b && !b.bad) { joueCine(b); const t = lit(b); if (t && (b.e.currentTime > 0 || !a)) return t; } return a && a.plein ? a.t : null;
}
async function filmPlan(nom, plan, ms = 900) { const L = filmSuite(nom, plan, true).filter(Boolean), t = performance.now(), v = L[0]; while (v && !v.bad && v.e.readyState < 2 && performance.now() - t < ms) await new Promise(r => setTimeout(r, 30)); }
/* à chaque image : on met en pause ce qui n'est plus à l'écran */
function filmTick() { for (const v of videos.values()) if (!v.e.paused && G.time - v.vu > .7) v.e.pause(); }
/* charge la tenue de la salle avant de l'ouvrir : on ne doit jamais apercevoir le blouson à sa place */
async function tenuePrete(r, ms = 4000) { if (HEADLESS) return; const t0 = performance.now(), L = [r.tenue || 'hero', ...(r.tenues || [])].filter(t => FILM[t]).flatMap(t => Object.keys(FILM[t]).map(c => feuille(t + '_' + c))); while (L.some(p => !p.ok && !p.bad) && performance.now() - t0 < ms) await new Promise(f => setTimeout(f, 20)); }
function filmPiece(r) { if (HEADLESS) return; for (const c of GARDE) feuille(c); if (r.bg) filmPrepare(r.bg); for (const k in r.actors) { const a = r.actors[k]; if (CHARS[a.c] && CHARS[a.c].img) [aimg(a), ...(a.also || [])].forEach(filmCharge); } }
