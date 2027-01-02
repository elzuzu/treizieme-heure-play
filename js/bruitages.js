'use strict';
/* Bruitages en fichiers. Les sons sont fabriqués par art/tools/bruitages.py ; un fichier absent est remplacé par l'ancien son calculé d'audio.js.
   sfx('porte') cherche ici : 1. ce que ce nom veut dire dans ce lieu (LIEUSON), 2. une variante jamais deux fois de suite, 3. un lecteur libre. */
/* son : [nombre de variantes, volume avant le réglage du joueur]. Écrit par bruitages.py, ne pas remplir à la main. */
const VOLS = { /*VOLS*/ pas_bois: [5, 0.20], pas_pierre: [5, 0.54], pas_voute: [5, 0.36], pas_terre: [5, 0.23], pas_sable: [5, 0.14], pas_gravier: [5, 0.20], pas_metal: [5, 0.30], pas_tapis: [5, 0.18], pas_eau: [5, 0.15], pas_neige: [5, 0.21], fouet: [3, 1.00], porte_bois_ouvre: [3, 0.69], porte_bois_ferme: [3, 0.57], porte_metal_ouvre: [2, 0.51], porte_metal_ferme: [2, 0.54], porte_pierre_ouvre: [2, 0.41], porte_pierre_ferme: [2, 0.65], verrou: [3, 0.57], grille: [3, 0.44], grille_ascenseur: [2, 0.48], coup: [5, 0.84], rate: [3, 0.36], boom: [3, 0.83], eboulis: [3, 1.00], pierre: [3, 0.45], pierre_court: [4, 0.59], metal: [5, 0.48], tuyau: [3, 0.28], verre: [3, 0.50], bois: [5, 0.61], papier: [4, 0.49], declic: [4, 0.76], tampon: [4, 0.54], arme: [2, 0.72], mecanisme: [3, 0.49], cloche: [2, 0.37], horloge: [1, 0.36], tic: [2, 0.84], telephone: [1, 0.21], reveil: [1, 0.24], eau: [3, 0.28], splash: [4, 0.49], goutte: [4, 0.36], vapeur: [3, 0.24], feu: [2, 0.49], soufflet: [2, 0.24], vent: [2, 0.25], souffle: [3, 0.26], sirene: [1, 0.41], alarme: [1, 0.31], klaxon: [1, 0.26], sifflet: [2, 0.15], sifflet_loco: [2, 0.29], loco_long: [1, 0.30], train: [2, 0.63], moteur: [2, 0.48], moteur_bateau: [1, 0.44], moteur_elec: [1, 0.22], moteurcoupe: [1, 0.47], courant_coupe: [1, 0.54], helice: [1, 0.40], etincelle: [3, 1.00], radio: [3, 0.33], morse: [2, 0.10], phonographe: [1, 0.54], applaudir: [2, 0.68], foule: [3, 0.28], oiseaux: [2, 0.12], chat: [2, 0.12], coq: [1, 0.16], tonnerre: [2, 0.64], tir: [2, 1.00], click: [3, 0.61], sacoche: [2, 0.17], pick: [3, 0.20], juste: [1, 0.23], faux: [1, 0.26], triomphe: [1, 0.42], card: [1, 0.31] /*FIN VOLS*/ };
const SONALIAS = { door: 'porte', whip: 'fouet', err: 'faux', tada: 'triomphe', explosion: 'boom', zip: 'sacoche' };
/* ce que les pieds touchent dans chaque lieu, relevé sur les décors. Une fonction (x, y) quand il y a deux sols. */
const SOLS = {
  lis_tram: 'bois', lis_verriere: 'pierre', lis_statues: 'voute', lis_tresor: 'voute', lis_toits: 'pierre', par_cafe: 'bois', par_quai: 'pierre', par_reserve: 'bois', par_institut: 'pierre', par_amphi: 'bois', par_bureau: 'bois', par_drouot: 'bois', par_atelier: 'bois', par_gare: 'voute', par_couloir: 'tapis', par_toit_train: 'metal',
  air_tunis: 'pierre', air_cour: 'pierre', air_tour: 'pierre', air_sidi: 'pierre', air_cave: 'voute', air_ferry: 'bois', air_salle: 'pierre', pal_chambre: 'pierre', pal_hotel: 'pierre', pal_palier: 'tapis', pal_toits: 'pierre', pal_diner: 'bois', pal_suite: 'pierre', pal_port: 'pierre', pal_douane: 'pierre', pal_bureau: 'pierre', pal_marche: 'pierre', pal_garage: 'terre', pal_theatre: 'pierre', pal_coulisses: 'bois', pal_ruelle: 'pierre', pal_palais: 'pierre', pal_catacombes: 'voute', pal_crypte: 'voute',
  eau_mozia: 'terre', eau_taverne: 'pierre', eau_tonnara: 'pierre', eau_barque: 'bois', eau_port: 'pierre', eau_fond: 'sable', eau_grotte: (x, y) => x < 360 && y < 800 ? 'gravier' : 'voute', eau_temple: 'voute', ist_quai: 'bois', ist_bazar: 'pierre', ist_tour: 'bois', ist_citerne: 'voute', alx_terrasse: 'pierre', alx_bibliotheque: 'pierre', alx_fouilles: 'pierre', alx_hypogee: 'voute',
  feu_quai: 'sable', feu_auberge: 'pierre', feu_sentier: 'terre', feu_crete: 'gravier', feu_forge: 'pierre', feu_conduit: 'voute', rou_couvent: 'pierre', rou_barrage: 'terre', rou_gare: 'terre', rou_camp: 'terre', ter_village: 'terre', ter_bureau: 'bois', ter_carreau: 'terre', ter_puits: 'pierre', ter_galerie: (x, y) => Math.abs(x - 960) < (y - 582) * .94 ? 'bois' : 'terre', ter_temple: 'terre', ter_sanctuaire: 'voute',
  vil_grille: 'terre', vil_cuisine: 'pierre', vil_vente: 'bois', vil_miroirs: 'pierre', vil_laboratoire: 'pierre', vil_cave: 'voute', vil_jardin: 'pierre', vil_gare: 'terre', vil_train: 'metal', etn_bois: 'gravier', etn_glaciere: 'neige', etn_observatoire: 'pierre', etn_refuge: 'terre', etn_honorine: 'terre', etn_cratere: 'gravier', etn_escalier: 'pierre', etn_pont: 'pierre', etn_portes: 'voute', etn_colonne: 'voute', etn_orgue: 'voute', etn_coeur: 'pierre', epi_musee: 'voute', epi_plage: 'sable' };
/* un même nom, un autre objet selon le lieu : [début du nom du lieu, son]. Le premier qui convient l'emporte. */
const TUYAU = [['eau_', 'tuyau'], ['ter_puits', 'tuyau'], ['ter_galerie', 'tuyau'], ['vil_cave', 'tuyau'], ['etn_orgue', 'tuyau']];
const LIEUSON = { metal: TUYAU, grille: [['pal_hotel', 'grille_ascenseur'], ['pal_palier', 'grille_ascenseur'], ['pal_suite', 'grille_ascenseur'], ['par_reserve', 'grille_ascenseur']], sirene: [['lis_', 'alarme'], ['par_', 'loco_long'], ['ter_', 'klaxon']], sifflet: [['par_toit_train', 'sifflet_loco']],
  moteur: [['eau_', 'moteur_bateau'], ['feu_', 'moteur_bateau'], ['par_atelier', 'moteur_elec']], moteurcoupe: [['etn_', 'courant_coupe'], ['vil_cave', 'courant_coupe']], cloche: [['par_couloir', 'reveil'], ['par_toit_train', 'reveil'], ['alx_', 'telephone'], ['pal_suite', 'telephone']] };
const BRU_PORTES = [['etn_portes', 'metal'], ['vil_laboratoire', 'metal'], ['vil_cave', 'metal'], ['ter_sanctuaire', 'pierre'], ['pal_crypte', 'pierre'], ['pal_catacombes', 'pierre']];

const BRU = { f: {}, der: {}, dit: {}, lecteurs: 0, pas: 0, porte: null, tel: [] }, BRUMAX = 260;
const bruLieu = () => typeof G !== 'undefined' && G.s && G.s.room || '', bruCas = (t, d) => { const l = bruLieu(), c = (t || []).find(q => l.startsWith(q[0])); return c ? c[1] : d; };
const solDe = (x, y) => { const s = SOLS[bruLieu()]; return (typeof s === 'function' ? s(x, y) : s) || 'pierre'; };

/* ---------- lecteurs ---------- */
function bruLecteur(nom) {   // un élément Audio de plus pour ce fichier
  const g = BRU.f[nom] || (BRU.f[nom] = { l: [], ko: 0, att: null }), a = new Audio(); a.preload = 'auto'; a.preservesPitch = false;
  let reprise = false;
  a.onerror = () => {
    if (!reprise && location.protocol === 'https:') {
      reprise = true;
      if (g.att) { const s = g.att; g.att = null; sfxCalcule(s); }
      setTimeout(() => { a.src = `assets/bruitages/${nom}.m4a?reprise=1`; }, 600);
      return;
    }
    g.ko = 1; const s = nom.replace(/_\d+$/, ''); if (!BRU.dit[s]) { BRU.dit[s] = 1; console.warn('bruitage absent, son calculé à la place : ' + nom); } const n = g.att; g.att = null; if (n) sfxCalcule(n); };
  a.src = `assets/bruitages/${nom}.m4a`; BRU.lecteurs++; g.l.push(a); return a;
}
const bruLibre = a => a.paused || a.ended;
/* ce qui sonne déjà : au-delà de 1, la carte son écrête. On baisse le nouveau plutôt que de laisser saturer. */
function bruPlace(v) { let s = 0; for (const n in BRU.f) for (const a of BRU.f[n].l) if (!bruLibre(a)) s += a.volume * (a.currentTime < .3 ? .85 : .3); return s + v * .85 <= .95 ? v : Math.max(v * .35, Math.min(v, (.95 - s) / .85)); }
/* joue un son : vrai si un fichier a pu partir. o : v force, r vitesse, orig nom d'origine pour le secours */
function bruJoue(son, o = {}) {
  const V = VOLS[son]; if (!V) return false; let k = o.prise || 1; if (!o.prise && V[0] > 1) { do k = 1 + Math.floor(Math.random() * V[0]); while (k === BRU.der[son]); BRU.der[son] = k; }
  for (let i = 0; i < V[0]; i++) { const g = BRU.f[son + '_' + k]; if (!g || !g.ko) break; k = k % V[0] + 1; if (i === V[0] - 1) return false; }
  const nom = son + '_' + k, g = BRU.f[nom]; let a = g && g.l.find(bruLibre); if (!a) a = !g || g.l.length < 3 && BRU.lecteurs < BRUMAX ? bruLecteur(nom) : g.l.reduce((p, q) => q.currentTime > p.currentTime ? q : p);
  const v = Math.max(0, Math.min(1, V[1] * (o.v || 1) * G.opts.sfx)); if (!v) return true;
  a.volume = bruPlace(v); a.playbackRate = (o.r || 1) * (o.prise ? 1 : .97 + Math.random() * .06); if (a.currentTime) a.currentTime = 0; const f = BRU.f[nom]; if (a.readyState < 2) f.att = o.orig || son; a.play().then(() => { f.att = null; }).catch(() => { }); BRU.dernier = { son, nom, v: a.volume, t: performance.now() }; return true;
}
const bruPlusTard = (ms, f) => setTimeout(() => { if (!G.fast && !document.hidden) f(); }, ms);

/* ---------- le sens d'un nom ---------- */
function bruSerie(sol, n, ms, v) { for (let i = 0; i < n; i++) bruPlusTard(i * ms * (.94 + Math.random() * .12), () => bruJoue('pas_' + sol, { v: v * (1 - i * .08) })); return true; }
function bruPorte() {   // elle s'ouvre ; elle se referme si l'on change de lieu, ou si on la redemande au même endroit
  const m = bruCas(BRU_PORTES, 'bois'), l = bruLieu(), p = BRU.porte, ferme = p && p.l === l && performance.now() - p.t < 12000;
  if (!VOLS[`porte_${m}_ouvre`]) return false; if (ferme) { BRU.porte = null; return bruJoue(`porte_${m}_ferme`, { orig: 'porte' }); }
  const e = BRU.porte = { l, t: performance.now() }; const guette = () => { if (BRU.porte !== e || performance.now() - e.t > 4000) return; if (bruLieu() !== l) { BRU.porte = null; bruJoue(`porte_${m}_ferme`, { v: .5 }); } else bruPlusTard(90, guette); }; bruPlusTard(300, guette); return bruJoue(`porte_${m}_ouvre`, { orig: 'porte' });
}
function bruCloche() {   // au port, le téléphone de l'atelier sonne deux fois, puis c'est la vraie cloche
  if (bruLieu() !== 'pal_port') return bruCas(LIEUSON.cloche, 'cloche'); const t = performance.now(); BRU.tel = BRU.tel.filter(q => t - q < 90000); BRU.tel.push(t); return BRU.tel.length < 3 ? 'telephone' : 'cloche';
}
/* appelé par sfx() d'audio.js. Vrai : le son est parti. Faux : audio.js calcule l'ancien. */
function bruitage(n) {
  if (typeof Audio === 'undefined') return false; const h = G.hero || {}, sol = solDe(h.x, h.y); n = SONALIAS[n] || n;
  // Le même sillon repasse sous l'aiguille, sans changer de prise ni de vitesse.
  if (n === 'tir' && G.s?.room === 'lis_verriere') return bruJoue('tir', { prise: 1, v: .72 });
  if (n === 'step') return !!VOLS['pas_' + sol] && (G.jeu ? bruJoue('pas_' + sol, { orig: 'step' }) : bruSerie(sol, 4, 430, .8));   // dans un récit : quelqu'un d'autre marche
  if (n === 'pas') return !!VOLS['pas_' + sol] && bruSerie(sol, 4, 330, .9);
  if (n === 'porte') return bruPorte();
  if (n === 'cloche') return bruJoue(bruCloche(), { orig: n });
  if (n === 'pierre' && G.jeu) return bruJoue('pierre_court', { orig: n });
  return bruJoue(bruCas(LIEUSON[n], n), { orig: n });
}

/* ---------- les pas du héros, calés sur l'image ---------- */
/* instant où le talon touche, en part de cycle (deux pas), relevé sur les planches de marche et de course */
const TALON = { mc: .487, cc: .2, mf: 0, md: .09 }, PASAVANCE = .035;
function pasHeros(h, dt, court) {
  h.phase += dt * (court ? 17 : 10.5); if (HEADLESS) { const st = Math.floor(h.phase / 4.115); if (st !== h.st) { h.st = st; sfx('step'); } return; }
  const s = typeof scenes !== 'undefined' && scenes.G; let k;
  if (s && s.c in TALON && G.time - s.vu < .2) k = [s.c, Math.floor((s.u - TALON[s.c] + PASAVANCE / (s.c === 'cc' ? .65 : .79) + 2) % 1 * 2)];   // film : la phase du cycle
  else k = ['d', Math.floor((h.dist || 0) / (court ? .69 : .44) + .5)];   // dessin : la distance
  const a = h.st || []; h.st = k; if (a[0] !== k[0] || a[1] === k[1] || G.time - (h.tpas || 0) < .2) return; h.tpas = G.time;   // changer d'allure n'est pas un pas
  if (G.fast) return; const loin = Math.max(.5, Math.min(1, .45 + depthH(h.y) / 700)); if (!bruJoue('pas_' + solDe(h.x, h.y), { v: loin * (court ? 1.25 : 1), r: bruLieu() === 'eau_fond' ? .72 : court ? 1.04 : 1, orig: 'step' })) sfxCalcule('step');
}

/* ---------- chargement : les sons courants d'abord, sans gêner les images ---------- */
if (!HEADLESS && typeof Audio !== 'undefined') addEventListener('load', () => {
  const d = ['pas_', 'click', 'declic', 'papier', 'bois', 'metal', 'mecanisme', 'coup', 'porte_bois', 'fouet', 'pierre', 'verrou', 'pick', 'sacoche', 'juste', 'faux', 'cloche', 'tampon', 'eau', 'goutte'], rang = s => { const i = d.findIndex(q => s.startsWith(q)); return i < 0 ? 99 : i; }, L = [];
  for (const s of Object.keys(VOLS).sort((a, b) => rang(a) - rang(b))) for (let i = 1; i <= VOLS[s][0]; i++) L.push(s + '_' + i);
  // Sur écran tactile, charger les effets à la demande et limiter la concurrence avec le premier décor.
  if (G.tactile) return;
  const suite = () => { for (const n of L.splice(0, 4)) if (!BRU.f[n]) bruLecteur(n); if (L.length) setTimeout(suite, 120); }; setTimeout(suite, 600);
});
