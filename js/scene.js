'use strict';
/* MISE EN SCÈNE DES ACTIONS : tout ce qu'Indy fait doit se voir (docs/GUIDE.md, § 9 ter).
   L'objet sort de la sacoche, tient dans sa main à sa vraie taille, passe dans celle de l'autre s'il est vraiment donné, sinon revient ; ce qu'on lance vole ; ce qu'on attache reste attaché ; l'adversaire battu reste par terre.
   Commandes de dialogue ajoutées ici (x, y dans le décor ; ms en millisecondes ; « - » efface) :
   *tend objet [CODE]          Indy sort l'objet et le tend (à quelqu'un) ; un *lose ensuite le fait passer dans l'autre main
   *recoit objet CODE          l'inverse : l'autre tend l'objet, Indy le prend
   *lance objet x y [ms]       il lance l'objet, qui retombe en x, y et y reste jusqu'à *enleve objet ou au changement de lieu
   *pose_la objet x y [cm]     il le pose là ; *enleve objet : il n'y est plus
   *vole objet x1 y1 x2 y2 ms  un objet va d'un point à un autre sans Indy (courant d'air, chute)
   *grappin x y [ms]           la corde et son crochet partent de sa main et s'accrochent en x, y ; *corde x y : corde déjà tendue ; *corde - : lâchée
   *tombe CODE [sol]           chute assise ou de tout son long (sol pour les deux gardes). *releve CODE le remet debout
   *bouge accessoire dx dy ms  un accessoire du décor glisse ; *tourne accessoire degrés ms ; *pivote accessoire part ms : battant qui s'ouvre (part de sa largeur restante) ; *fond accessoire a ms : opacité
   *gros x y k [ms]            la vue s'approche (k = 1.2 à 2.4) ; *large [ms] : elle revient. Une scène finie revient toujours au plan large
   *poussiere x y, *eclat x y  un nuage, une étincelle à l'endroit où ça se passe
   *saute CODE x y [taille]    il saute ou monte jusqu'en x, y (taille en pixels s'il change de profondeur) ; *chute CODE bord : il tombe derrière ce bord (y du bord) et n'y est plus
   *decroche accessoire        il décroche ce téléphone : combiné à l'oreille, avec son fil, pendant toute la conversation ; *raccroche : il le repose
   *place x y [l|r|b|f]        Indy est ailleurs ; *met CODE x y [l|r] : un autre aussi ; seulement dans le noir
   *noir                       fondu au noir : la suite se raconte sans rien montrer (un trajet, une autre pièce) ; *jour : on revient au lieu
   *porte accessoire l [ms]    ce qu'on emporte ou qu'on traîne : l'accessoire suit la main d'Indy (l'un et l'autre avancent avec *walk) ; *porte - : lâché
   Donner et recevoir se jouent tout seuls : *give x juste après la parole d'un personnage le montre qui tend l'objet, *lose x montre Indy qui le tend. *give x - : sans geste (trouvé, ramassé, ou donné hors de l'écran). */

/* ---------- la taille des objets, en centimètres (plus grande dimension) ---------- */
const CM = {}; for (const m of `carnet 17 billet 14 pince 18 reveil 14 cle13 8 crochet 16 cable 34 grappin 32 photo 15 cuillere 13 cle_trefle 9 pellicule 6 cuve 16 film_cuve 16 mot_vale 14 cle_service 9 policier 18 lanterne 24 cle_cage 10 revelateur 26 tirage 18 carnet_vale 17 plaques 16 diapason 17 cle_bureau 8 crayon 14 catalogue_par 24 bouton 5 bourse 13 lettre57 18 cylindre 14 courroie 30 gl_valise 48 gl_reveils 16 gl_role 24 gl_moustache 8 gl_stylo 13 gl_page7 24 remontoir 8 franc_voeu 5 horloge_bord 24 lettre_jones 20 formulaire_sante 24 tampon_ancre 10 bleu_methylene 12 clef_tour 14 gants_gauches 22 plan_vapeur 22 depeche_demain 20 etoffe_jaune 22 certificat 24 sid_avions 17 sid_glace 30 sid_seau 30 sid_manivelle 26 sid_cylindre 14 hot_journal 30 hot_lettre 18 hot_lettre2 18 hot_soulier 27 hot_sac 26 hot_ordre 22 hot_cliche 16 citron_amer 9 manivelle_pal 28 paprika_pal 16 rouget 28 bulletin_pal 22 carte_tano 11 cle_souffleur 9 cornet_pal 26 courroie_cir 30 brioche_cir 13 cle_soleil 9 plaques_cir 18 masque_cir 25 carnet_cire 18 bonbonne_sel 34 avis_sel 26 laissez_sel 20 cle_glace 10 registre 28 disque 24 boite 17 moz_barre 60 moz_suif 13 moz_pot 13 moz_casque 36 moz_cuir 10 moz_notes 18 moz_poisson 15 moz_plan 24 moz_dessin 22 ist_tasse 9 ist_mot 10 ist_remontoir 8 ist_lettre 18 ist_diapason 17 ist_rouleau 14 ist_ordre 24 ist_faux 24 alx_livre 26 alx_carte 11 alx_papyrus 28 alx_miroir 16 alx_appel 28 alx_releve 24 feu_cafe 9 feu_panier 32 feu_plaque 24 feu_cafetiere 18 feu_fil 24 feu_etain 34 feu_cire 14 cloche 13 rou_etui 110 rou_orange 16 rou_petite 9 rou_partition 28 rou_affiche 34 rou_cle 13 rou_drapeau 40 rou_supplement 18 rou_miroirs 34 rou_disque 27 ter_ardoise 24 ter_cle_direction 9 ter_cle_coffre 6 ter_noyau 16 ter_plan_mine 32 ter_carton 14 ter_bon 20 ter_entete 24 ter_ordre 24 ter_courroie 30 ter_huile 24 ter_lampe 24 ter_lampe_allumee 24 ter_carbure 16 ter_barre 90 ter_corde 34 vil_veste 48 vil_plateau 38 vil_farine 40 vil_moule 28 vil_texte 26 vil_cle_miroir 9 vil_prise 27 vil_casquette 26 catalogue 24 etn_cadre 50 etn_granit 11 etn_figue 9 etn_lampe 24 etn_lampe2 24 etn_sandale 27 etn_essai 27 etn_cires 44 tre_pierre 22 tre_tasse 10 tre_eau 10 tre_message 27 tre_jetons 10 epi_seau 30 epi_mer 30 epi_cuirasse 55 epi_platre 34`.matchAll(/(\w+) (\d+)/g)) CM[m[1]] = +m[2];
const imgObjet = id => 'it_' + ((ITEMS[id] || {}).img || id);
/* taille à l'écran à la profondeur y. Un tout petit objet reste lisible : jamais moins de 11 cm */
function tailleObjet(id, y, cm) { const i = img(imgObjet(id)), c = Math.max(11, cm || CM[id] || 18) / 187 * depthH(y), k = c / Math.max(i.width || 1, i.height || 1); return [i.width * k, i.height * k]; }
/* la main ouverte de chacun quand il la tend (pose 2), en tailles : mesurée sur les planches */
const MAINS = { pj_angelo: [.328, .734], pj_aziz: [.255, .733], pj_bianca: [.277, .728], pj_bouquiniste: [.282, .721], pj_capitaine: [.273, .723], pj_carabinier: [.255, .686], pj_chefgare: [.302, .694], pj_commissaire: [.291, .71], pj_concierge: [.278, .692], pj_douanier: [.289, .722], pj_employe: [.294, .678], pj_fahmy: [.264, .729], pj_faussaire: [.279, .751], pj_fauxjones: [.266, .698], pj_fauxpant: [.266, .698], pj_fondeur: [.325, .745], pj_gardien: [.265, .73], pj_graveur: [.279, .74], pj_guide: [.291, .712], pj_horloger: [.25, .694], pj_inspecteur: [.258, .719], pj_kessler: [.257, .738], pj_leila: [.282, .728], pj_nino: [.283, .698], pj_passeur: [.274, .712], pj_patissier: [.278, .68], pj_receveur: [.276, .696], pj_reparatrice: [.279, .713], pj_rocco: [.29, .684], pj_sbire: [.296, .744], pj_sbire2: [.296, .744], pj_vale: [.265, .709] };
function mainDe(a) { const m = MAINS[aimg(a)] || [.27, .71], h = a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1), s = a.fixe || a.behind ? (a.flip ? -1 : 1) : G.hero.x < a.x ? -1 : 1; return [a.x + s * m[0] * h, a.y - m[1] * h]; }
/* la main d'Indy, mesurée image par image dans ses gestes filmés (« main » dans anim.js) ; sans film, celle du dessin */
const MAIN0 = { reach: [.3, .62], touche: [.27, .62], donne: [.27, .62], lance: [.1, .95], haut: [.13, 1.06], pointe: [.3, .66], tire: [.06, .73], pousse: [.24, .6], crouch: [.27, .2], touche_dos: [.13, .66], mur: [.13, .7], mur_haut: [.13, 1], haut_dos: [.15, 1], mur_bas: [.12, .3] };
function mainHero() {
  const h = G.hero, hh = h.hf || depthH(h.y), B = habit(), v = scenes.G, k = v && v.base === B && G.time - v.vu < .3 ? v.c : null, f = k && FILM[B] && FILM[B][profil(B, k, v.flip)], s = h.dir === 'l' ? -1 : 1, p = f && f.main && f.main[Math.max(0, Math.min(f.main.length - 1, Math.floor(v.i)))];
  const q = p || MAIN0[k] || MAIN0[h.pose] || [.2, .5]; return [h.x + s * q[0] * hh, h.y - q[1] * hh, f, v];
}
const hx = ms => new Promise(r => { const t = setTimeout(fin, ms); function fin() { clearTimeout(t); r(); } if (presse()) fin(); });   // attente que « passer » n'interrompt pas au milieu d'un geste
const doux = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);

/* ================= CE QU'IL TIENT ================= */
/* G.tenu : { id, t, mode } ; mode « main » : suit sa main ; « passe » : va vers un point ; « chez » : dans la main de l'autre, puis dans sa poche */
function tient(id) { if (!HEADLESS) img(imgObjet(id)); G.tenu = { id, t: G.time, mode: 'main' }; }
/* le geste : il plonge la main dans la sacoche, sort l'objet et le tend. Rend la main quand le bras est tendu */
async function sortObjet(id) {
  const h = G.hero, B = habit(); if (h.dir !== 'l' && h.dir !== 'r') h.dir = 'r'; if (plateauEnMain()) { h.pose = null; await wait(520); return; } const c = filmPret(B, 'donne', h.dir === 'l') ? 'donne' : 'reach', f = FILM[B] && FILM[B][profil(B, c, h.dir === 'l')]; tient(id); G.tenu.des = f && f.sort || 0; h.pose = c; if (f) await wait(((f.t || f.n - 1) + 1) / f.fps * 1000); else await wait(420);
}
/* l'objet est vraiment perdu (lose) pendant qu'il le tend : il passe dans l'autre main */
function surPerte(ids) {
  const o = G.tenu, h = G.hero; if (!o || !ids.includes(o.id) || o.mode !== 'main' && o.mode !== 'range') return; if (!o.pour || presse()) { G.tenu = null; return; }
  if (o.mode === 'range') {   // on a parlé longtemps, il l'avait remis dans la sacoche : il relève la main avec l'objet, puis le donne
    if (h.walk || h.pose || h.hidden || !vis(o.pour)) { G.tenu = null; if (h.pose === 'donne') h.pose = null; return; } h.dir = o.pour.x < h.x ? 'l' : 'r'; Object.assign(o, { mode: 'main', leve: 1, off: 0, sorti: 0, t: G.time }); h.pose = 'donne'; setTimeout(() => { if (G.tenu === o && o.mode === 'main') passeObjet(o); }, 380); return;
  }
  passeObjet(o);
}
function passeObjet(o) { const [x, y] = mainHero(); Object.assign(o, { mode: 'passe', t: G.time, x, y }); geste(o.pour.c, 2, 1.1); if (G.hero.pose === 'donne' || G.hero.pose === 'reach') setTimeout(() => { if (G.hero.pose === 'donne' || G.hero.pose === 'reach') G.hero.pose = null; }, 260); }
function dessineTenu(c) {
  const o = G.tenu; if (!o) return; const i = img(imgObjet(o.id)); if (!i.ok) return; const h = G.hero; let x, y, a = 1;
  if (o.mode === 'main') {
    const [mx, my, f, v] = mainHero(), k = v && v.c, tend = !!MAIN0[h.pose]; x = mx; y = my;
    // montré sans être donné : il est retourné dans la sacoche, il ne flotte pas là où était sa main
    if (h.pose === 'donne' && o.sorti && filmPret(habit(), 'donne', h.dir === 'l') && (k !== 'donne' || v.i < (o.des || 0))) { o.mode = 'range'; return; }
    if (h.pose === 'donne' && k !== 'donne' && !o.sorti && filmPret(habit(), 'donne', h.dir === 'l')) return;   // sa main n'est pas encore partie vers la sacoche
    if (tend) { o.vu = 1; if (k === 'donne' && f && v.i < (o.des || 0)) return; if (k === 'donne') o.sorti = 1; } else { if (k === 'donne' && f && v.i > (o.des || 0) && G.time - v.vu < .2) ; else { o.off = o.off || G.time; a = 1 - (G.time - o.off) / .12; if (o.vu && a <= 0) { if (o.pour && G.busy) o.mode = 'range'; else G.tenu = null; return; } if (!o.vu) return; } }
  } else if (o.mode === 'range') { if (!G.busy) G.tenu = null; return; }
  else if (o.mode === 'passe') { const p = o.pour ? mainDe(o.pour) : o.vers, u = (G.time - o.t) / .24, e = doux(u); x = o.x + (p[0] - o.x) * e; y = o.y + (p[1] - o.y) * e - Math.sin(e * Math.PI) * 6; if (u >= 1) { o.mode = 'chez'; o.t = G.time; } }
  else { const p = o.pour ? mainDe(o.pour) : o.vers, u = G.time - o.t, g = o.pour && GESTE[o.pour.c]; [x, y] = p; if (u > .75 || o.pour && !(g && g.t > G.time)) { o.off = o.off || G.time; a = 1 - (G.time - o.off) / .16; if (a <= 0) { G.tenu = null; return; } } }
  const [w, hh] = tailleObjet(o.id, h.y); c.save(); c.globalAlpha *= Math.max(0, a); if (o.pivot) { c.translate(x, 0); c.scale(Math.max(.12, Math.cos(o.pivot)), 1); c.translate(-x, 0); } c.drawImage(i, x - w / 2, y - hh * .8, w, hh); c.restore();
}
/* il tend un objet à quelqu'un ; l'autre ouvre la main */
async function tend(id, a) { await sortObjet(id); if (!G.tenu) return; G.tenu.pour = a; geste(a.c, 2, 1.3); await wait(240); }
/* à qui l'on parle, à l'écran et à portée de quelques pas */
function vis_a_vis() {
  if (!G.room || G.noir || G.plan || G.art || G.room.noHero || G.hero.hidden) return null; const L = G.lastAct, t = L && (G.tmpActors[L[1]] || G.room.actors[L[1]]), p = G.pnj && actorOf(G.pnj); const a = p || (t && vis(t) ? t : null);
  return a && !a.ko && !a.cache && a.x > G.cam - 60 && a.x < G.cam + W + 60 ? a : null;
}
/* *lose dans un dialogue : l'objet n'est pas déjà dans sa main, il le tend d'abord */
async function avantPerte(ids) { if (presse() || G.tenu && (G.tenu.mode !== 'range' || ids.includes(G.tenu.id)) || !ids.some(has)) return; const a = vis_a_vis(), id = ids.find(has); if (!a || !G.pnj && !(G.lastAct && G.lastAct[0] !== 'look')) return; await COMMANDES.tend(id, a.c); }
async function avantGain(id) { if (presse() || has(id)) return; const a = vis_a_vis(); if (a && G.pnj) await recoit(id, a); }
/* l'autre donne : l'objet va de sa main à celle d'Indy, qui le range */
async function recoit(id, a) {
  if (presse() || !a) return; const h = G.hero, B = habit(); if (!G.room.noHero && Math.abs(a.x - h.x) > depthH(h.y) * .8) { const p = coteLibre(a, 1); await walkTo(p[0], p[1], p[2]); } if (h.dir !== 'l' && h.dir !== 'r') h.dir = a.x > h.x ? 'r' : 'l';
  geste(a.c, 2, 1.3); await wait(260); const o = G.tenu = { id, mode: 'chez', t: G.time, pour: a }; h.pose = geste1('reach'); await wait(420); if (G.tenu !== o) return; const [x, y] = mainDe(a); Object.assign(o, { mode: 'passe', pour: null, vers: mainHero().slice(0, 2), x, y, t: G.time }); await wait(330); geste(a.c, '-'); h.pose = null; await wait(160);
}

/* ================= CE QUI VOLE, CE QUI EST POSÉ, CE QUI EST TENDU ================= */
const SCENE = { objets: [], corde: null, nuages: [], zoom: null, appel: null };
function sceneVide() { SCENE.objets = []; SCENE.corde = null; SCENE.appel = null; SCENE.nuages = []; SCENE.zoom = null; G.tenu = null; G.hero.masque = G.hero.hf = G.hero.z = null; for (const k in (G.room || {}).props || {}) { delete G.room.props[k].fx; delete G.room.props[k].suit; } if (G.noir) { G.noir = 0; if (!HEADLESS) { G.plan = null; UI.show(!(G.room && G.room.noUI)); } } }
const objetScene = (id, x, y, o) => { SCENE.objets = SCENE.objets.filter(q => q.id !== id); const q = Object.assign({ id, x, y, t: G.time, d: 0 }, o); SCENE.objets.push(q); return q; };
async function lance(id, x, y, ms = 620) {
  const h = G.hero; h.dir = x > h.x ? 'r' : 'l'; const B = habit(), film = filmPret(B, 'lance', h.dir === 'l'), f = film && FILM[B][profil(B, 'lance', h.dir === 'l')]; tient(id); h.pose = film ? 'lance' : 'haut'; await wait(film ? (f.lache || f.n * .6) / f.fps * 1000 : 260);
  const [mx, my] = mainHero(); G.tenu = null; sfx('rate'); objetScene(id, x, y, { x0: mx, y0: my, d: ms / 1000, arc: 1, tour: 1 }); await wait(ms); h.pose = null; sfx('pose');
}
async function poseLa(id, x, y, cm) { const h = G.hero, p = G.tenu && G.tenu.id === id ? mainHero() : null; if (!p) { h.dir = Math.abs(x - h.x) < 40 ? h.dir : x > h.x ? 'r' : 'l'; if (h.dir === 'l' || h.dir === 'r') await sortObjet(id); } const [mx, my] = mainHero(); G.tenu = null; objetScene(id, x, y, { x0: mx, y0: my, d: .3, cm }); await wait(320); h.pose = null; }
/* la corde : un trait torsadé qui pend un peu, tendu quand on tire. cuir : c'est le fouet ; incl : le corps qui y est pendu ne se couche pas plus que cet angle */
async function grappin(x, y, ms = 700, id = 'grappin') {
  const h = G.hero; h.dir = x > h.x + 30 ? 'r' : x < h.x - 30 ? 'l' : h.dir === 'l' ? 'l' : 'r'; const B = habit(), film = filmPret(B, 'lance', h.dir === 'l'), f = film && FILM[B][profil(B, 'lance', h.dir === 'l')], C = SCENE.corde = { id, x, y, t: G.time, tourne: 1, d: ms / 1000, mou: 1 };
  h.pose = film ? 'lance' : 'haut'; await wait(film ? (f.lache || f.n * .6) / f.fps * 1000 : 700); if (SCENE.corde !== C) return; const [mx, my] = mainHero(); Object.assign(C, { tourne: 0, x0: mx, y0: my, t: G.time, vol: 1 }); sfx('fouet'); await wait(ms); C.vol = 0; C.fixe = 1; sfx('metal'); eclat(x, y); await wait(200); h.pose = 'tire'; C.t = G.time; C.tend = 1; await wait(350);
}
function dessineCorde(c) {
  const C = SCENE.corde, V = scenes.G, P = V && G.time - V.vu < .2 && (FILM[V.base] || {})[V.c]; if (!C || P && P.bout) return; const hh = G.hero.hf || depthH(G.hero.y), [mx, my] = C.main ? [G.hero.x + C.main[0] * hh, G.hero.y - C.main[1] * hh] : mainHero(), i = img('it_crochet'), H = hh * .1; let x = C.x, y = C.y, rot = 0, mou = .12;
  if (C.tourne) { const a = (G.time - C.t) * 11, r = hh * .2; x = mx + Math.cos(a) * r; y = my + Math.sin(a) * r * .9; rot = a + 1.57; mou = 0; } else if (C.vol) { const u = Math.min(1, (G.time - C.t) / C.d); x = C.x0 + (C.x - C.x0) * u; y = C.y0 + (C.y - C.y0) * u - Math.sin(u * Math.PI) * hh * .16; rot = u * 7; mou = .16; } else mou = C.tend ? Math.max(.004, .1 - (G.time - C.t) * .5) : .1;
  const d = Math.hypot(x - mx, y - my), qx = (x + mx) / 2, qy = (y + my) / 2 + d * mou; c.save(); c.lineCap = 'round'; for (const [w, k, dash] of [...(C.cuir ? [[.016, '#1c0f08'], [.009, '#7a4526']] : [[.021, '#23170c'], [.013, '#a98c5c'], [.013, 'rgba(60,40,20,.55)', [hh * .012, hh * .014]]])]) { c.setLineDash(dash || []); c.lineWidth = hh * w; c.strokeStyle = k; c.beginPath(); c.moveTo(mx, my); c.quadraticCurveTo(qx, qy, x, y); c.stroke(); } c.setLineDash([]);
  if (i.ok && C.crochet !== 0) { const w = H * i.width / i.height; c.translate(x, y); c.rotate(C.tourne || C.vol ? rot : .15); c.drawImage(i, -w / 2, -H * .12, w, H); } c.restore();
}
/* Indy grimpe ou descend pour de vrai, à taille constante : ses pieds vont jusqu'à y en ms ; bord : ce qui reste visible quand il passe derrière quelque chose */
async function grimpe(x, y, ms, bord) {
  const h = G.hero; if (presse()) { h.x = x; h.y = y; return; } const y0 = h.y, t0 = G.time, d = ms / 1000; h.hf ||= depthH(y0); h.masque = bord || null; h.x = x; h.dir = 'b'; h.walk = null;
  while (!presse() && G.time < t0 + d) { const u = (G.time - t0) / d; h.pose = Math.floor((G.time - t0) / .42) % 2 ? 'echelle2' : 'echelle1'; h.y = y0 + (y - y0) * u; await new Promise(r => setTimeout(r, 16)); } h.y = y;
}
/* AU TÉLÉPHONE. Il décroche : le combiné quitte l'appareil, vient à son oreille et y reste, avec son fil, jusqu'à ce qu'il raccroche ou s'en aille. L'accessoire montre l'appareil sans combiné tant que auTel(id) est vrai (images : art/tools/telephones.py) ; fil: [dx, dy] dit d'où part le fil. */
const auTel = id => !!SCENE.appel && SCENE.appel.id === id, TELD = .42;
async function decroche(id) {
  const t = G.room.props[id] || G.room.hs[id]; if (!t) throw new Error('téléphone inconnu ici : ' + id); const h = G.hero, r = rectOf(t), f = t.fil || [0, 0], x = t.img ? t.x + f[0] : r[0] + r[2] / 2 + f[0], y = t.img ? t.y - t.h * .45 + f[1] : r[1] + r[3] * .6 + f[1];
  if (presse()) { SCENE.appel = { id, x, y, t: -9, miroir: x > h.x }; return; } if (!HEADLESS) ['pr_combine', 'pr_combine_doigts'].forEach(n => img(n)); faceTo(x); if (h.pose !== 'crouch') { h.pose = geste1('reach'); await wait(380); } SCENE.appel = { id, x, y, t: G.time, miroir: x > h.x }; await wait(TELD * 1000 + 80);
}
async function raccroche() { const A = SCENE.appel; if (!A) return; if (!presse() && !G.hero.walk) { A.fin = G.time; G.hero.pose = null; await wait(TELD * 1000); } if (SCENE.appel === A) SCENE.appel = null; G.hero.pose = null; }
function poseAppel(h) { const A = SCENE.appel; if (!A) return; if (h.walk) { SCENE.appel = null; return; } if (A.fin) return; if (h.vpose === 'chapeau') h.tpose = Math.max(h.tpose || 0, G.time - 1); h.pose = 'chapeau'; }
function dessineAppel(c) {
  const A = SCENE.appel, h = G.hero; if (!A || h.cache || h.hidden) return; const hh = depthH(h.y), s = A.miroir ? -1 : 1, u = A.fin ? 1 - doux((G.time - A.fin) / TELD) : doux((G.time - A.t) / TELD), i = img('pr_combine'), d = img('pr_combine_doigts'), w = hh * .1643, H = hh * .1761;
  const X = h.x + s * hh * (-.1455 + .1643 / 2), Y = h.y - hh * (.9225 - .1761 / 2), x = A.x + (X - A.x) * u, y = A.y + (Y - A.y) * u - Math.sin(u * Math.PI) * hh * .06, a = -1.43 * (1 - u), B = [(-.0425 + .1455 - .1643 / 2) * hh, (-.78 + .9225 - .1761 / 2) * hh], fx = x + s * (B[0] * Math.cos(a) - B[1] * Math.sin(a)), fy = y + B[0] * Math.sin(a) + B[1] * Math.cos(a);
  const bas = Math.max(fy, A.y) + hh * .1 * u; c.save(); c.lineCap = 'round'; for (const [l, k] of [[.0105, '#160e0a'], [.006, '#5c3a2c']]) { c.lineWidth = hh * l; c.strokeStyle = k; c.beginPath(); c.moveTo(fx, fy); c.bezierCurveTo(fx, fy + hh * .16 * u, A.x + (fx - A.x) * .35, bas, A.x, A.y); c.stroke(); }
  c.translate(x, y); c.scale(s, 1); if (i.ok) { c.save(); c.rotate(a); c.drawImage(i, -w / 2, -H / 2, w, H); c.restore(); } if (d.ok && u >= 1) c.drawImage(d, -w / 2, -H / 2, w, H); c.restore();
}
function eclat(x, y) { SCENE.nuages.push({ k: 'e', x, y, t: G.time }); }
function poussiere(x, y, n = 1) { SCENE.nuages.push({ k: 'p', x, y, t: G.time, n }); }
function dessineNuages(c) {
  SCENE.nuages = SCENE.nuages.filter(n => G.time - n.t < (n.k === 'e' ? .4 : 1.1)); const hh = depthH(G.hero.y);
  for (const n of SCENE.nuages) { const u = (G.time - n.t) / (n.k === 'e' ? .4 : 1.1); c.save(); if (n.k === 'e') { c.globalAlpha = 1 - u; c.strokeStyle = '#ffe9a8'; c.lineWidth = 3; for (let j = 0; j < 7; j++) { const a = j * .9 + .3, r = hh * (.03 + u * .09); c.beginPath(); c.moveTo(n.x + Math.cos(a) * r * .5, n.y + Math.sin(a) * r * .5); c.lineTo(n.x + Math.cos(a) * r, n.y + Math.sin(a) * r); c.stroke(); } } else for (let j = 0; j < 12; j++) { const a = graine('p' + j) * 6.28, e = Math.sqrt(u), x = n.x + Math.cos(a) * hh * (.07 + e * .3 * (.35 + graine('q' + j))) * n.n, y = n.y + Math.sin(a) * hh * .05 * n.n - e * hh * .1 * graine('r' + j), r = hh * (.05 + e * .1) * (.7 + graine('s' + j) * .6) * n.n, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(196,184,160,${.26 * (1 - u)})`); g.addColorStop(1, 'rgba(196,184,160,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } c.restore(); }
}
/* dessiné avec les personnages, à la profondeur d'Indy : ce qu'il tient passe derrière ses doigts */
function sceneObjets() {
  const L = []; if (G.tenu) L.push([G.hero.y - .2, () => dessineTenu(cx)]);
  for (const o of SCENE.objets) L.push([o.z || Math.max(o.y, o.d && G.time - o.t < o.d ? G.hero.y + 1 : 0), () => { const i = img(imgObjet(o.id)); if (!i.ok) return; const u = o.d ? Math.min(1, (G.time - o.t) / o.d) : 1, e = o.arc ? u : doux(u), x0 = o.x0 ?? o.x, y0 = o.y0 ?? o.y, d = Math.hypot(o.x - x0, o.y - y0), x = x0 + (o.x - x0) * e, y = y0 + (o.y - y0) * e - (o.arc ? Math.sin(u * Math.PI) * d * .22 : 0), [w, h] = tailleObjet(o.id, Math.max(o.y, 0), o.cm); cx.save(); cx.translate(x, y - h / 2); if (o.tour && u < 1) cx.rotate(u * 6.28 * (o.x > x0 ? 1 : -1)); cx.drawImage(i, -w / 2, -h / 2, w, h); cx.restore(); }]);
  if (SCENE.corde) L.push([G.hero.y - .1, () => dessineCorde(cx)]); if (SCENE.appel) L.push([G.hero.y + .1, () => dessineAppel(cx)]); return L;
}
function sceneDessus(c) { dessineNuages(c); }

/* ================= ACCESSOIRES QUI BOUGENT ================= */
/* p.part : largeur visible d'un battant déjà ouvert. p.fx = { dx, dy, rot, sx, a } ; chaque valeur va de v0 à v1 en d secondes */
function anime(id, cible, ms) { const p = G.room.props[id]; if (!p) throw new Error('accessoire inconnu ' + id); const f = p.fx || (p.fx = {}); for (const k in cible) f[k] = { v0: k === 'sx' && !f.sx ? p.part ?? 1 : valeurFx(f[k], k), v1: cible[k], t: G.time, d: Math.max(.001, ms / 1000) }; return wait(ms); }
const valeurFx = (q, k) => q ? q.v0 + (q.v1 - q.v0) * doux((G.time - q.t) / q.d) : k === 'sx' || k === 'a' ? 1 : 0;
function dessineProp(i, r, p) {
  if (p.clip) { const q = p.clip; cx.save(); cx.beginPath(); q.forEach((s, j) => j ? cx.lineTo(s[0], s[1]) : cx.moveTo(s[0], s[1])); cx.closePath(); cx.clip(); try { dessinePropNu(i, r, p); } finally { cx.restore(); } } else dessinePropNu(i, r, p);   // clip : l'ouverture où glisse une grille, une dalle
}
/* où est l'accessoire maintenant (son ombre le suit) */
function placeProp(r, p) { const f = p.fx || {}; if (p.suit) { const [x, y] = p.suit(); r = [r[0] + x - p.x, r[1] + y - p.y, r[2], r[3]]; } return p.fx ? [r[0] + valeurFx(f.dx, 'dx'), r[1] + valeurFx(f.dy, 'dy'), r[2], r[3]] : r; }
function dessinePropNu(i, r, p) {
  if (p.suit) { const [x, y] = p.suit(); r = [r[0] + x - p.x, r[1] + y - p.y, r[2], r[3]]; } const f = p.fx || {}; if (!p.fx && p.part == null) return cx.drawImage(i, r[0], r[1], r[2], r[3]); const v = k => k === 'sx' && !f.sx ? p.part ?? 1 : valeurFx(f[k], k); cx.save(); cx.globalAlpha *= Math.max(0, v('a')); cx.translate(v('dx'), v('dy')); const sx = v('sx'), rot = v('rot'); if (rot) { cx.translate(r[0] + r[2] / 2, r[1] + r[3] / 2); cx.rotate(rot * Math.PI / 180); cx.translate(-r[0] - r[2] / 2, -r[1] - r[3] / 2); } cx.drawImage(i, r[0], r[1], r[2] * sx, r[3]); cx.restore();
}

/* ================= LES BATTANTS DU DÉCOR ================= */
/* Une porte dessinée fermée s'ouvre sans nouvelle image : le battant est découpé dans le décor et tourne sur ses charnières, le noir derrière.
   Dans le lieu : battants: { id: { r: [x, y, l, h], c, if: () => <drapeau posé>, part: .28, vers: -1, fond: '#0b0806', rond: 0, dedans: (c, r) => … } }
   c : côté des charnières, 'g', 'd' ou 'gd' (deux battants) ; 'h' : la grille monte ; 'sg', 'sd' : elle coulisse. if : reste ouvert tant que c'est vrai (il s'ouvre à l'écran quand ça le devient).
   vers : -1 s'ouvre vers le fond, 1 vers nous. part : ce qui reste visible du battant ouvert. dedans : ce qu'on voit derrière ; clair : 1 quand c'est une pièce éclairée, sans ombre en plus. coins : les quatre coins, si l'ouverture n'est pas droite. Même nom qu'une sortie : la porte s'ouvre toute seule quand on la prend, et *entre, *sort, *ouvre, *referme s'en servent. */
const battantDe = id => G.room && G.room.battants && G.room.battants[id] || null; let BAT = {};
function etatBat(id, b) {
  const q = BAT[id], c = q && q.force != null ? q.force : b.if && b.if() ? 1 : 0; if (!q) return (BAT[id] = { v0: c, v1: c, t: 0, d: 1 }).v1;
  const v = q.v0 + (q.v1 - q.v0) * doux((G.time - q.t) / q.d); if (c !== q.v1) Object.assign(q, { v0: v, v1: c, t: G.time, d: b.duree || .5 }); return v;
}
function battantA(id, v, ms) { const b = battantDe(id); if (!b || HEADLESS) return Promise.resolve(); etatBat(id, b); BAT[id].force = v; etatBat(id, b); if (ms) BAT[id].d = ms / 1000; return wait(BAT[id].d * 1000); }
function dessineBattants(c) {
  const B = G.room.battants, im = B && img(G.room.bg); if (!B || !im.ok) return; const ks = im.width / roomW();
  for (const id in B) {
    const b = B[id], u = etatBat(id, b); if (u < .01) continue; const [x, y, l, h] = b.r, part = b.part ?? .28; c.save(); c.beginPath(); if (b.coins) b.coins.forEach(q => c.lineTo(...q)); else if (b.rond) c.ellipse(x + l / 2, y + h / 2, l / 2, h / 2, 0, 0, 7); else c.rect(x, b.vers > 0 ? y - h * .06 : y, l, b.vers > 0 ? h * 1.1 : h); c.clip();
    c.fillStyle = b.fond || '#0b0806'; c.fillRect(x, y, l, h); if (b.dedans) b.dedans(c, b.r); const g = c.createLinearGradient(x, 0, x + l, 0), nu = b.clair ? 0 : .55; g.addColorStop(0, `rgba(0,0,0,${nu})`); g.addColorStop(.25, 'rgba(0,0,0,0)'); g.addColorStop(.75, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${nu})`); c.fillStyle = g; c.fillRect(x, y, l, h);
    if (b.c === 'h') c.drawImage(im, x * ks, y * ks, l * ks, h * ks, x, y - h * (1 - (b.part ?? .06)) * u, l, h); else if (b.c === 'sg' || b.c === 'sd') c.drawImage(im, x * ks, y * ks, l * ks, h * ks, x + (b.c === 'sg' ? -1 : 1) * l * (1 - (b.part ?? .06)) * u, y, l, h);
    else for (const cote of b.c === 'gd' ? ['g', 'd'] : [b.c || 'g']) {
      const L = b.c === 'gd' ? l / 2 : l, k = 1 - (1 - part) * u, N = 16, e = (b.vers > 0 ? 1 : -1) * .11 * u;
      for (let i = 0; i < N; i++) { const a = i / N, z = 1 + e * (i + .5) / N, sx = cote === 'g' ? x + a * L : x + l - (a + 1 / N) * L, dx = cote === 'g' ? x + a * L * k : x + l - (a + 1 / N) * L * k; c.drawImage(im, sx * ks, y * ks, L / N * ks, h * ks, dx, y + h * (1 - z) / 2, L / N * k + .7, h * z); }
      c.fillStyle = `rgba(0,0,0,${.3 * u})`; c.fillRect(cote === 'g' ? x : x + l - L * k, y, L * k, h);
    }
    c.restore();
  }
}
/* celle par où il vient d'entrer se referme derrière lui */
function battantEntree(ouvrant) { BAT = {}; if (!ouvrant || HEADLESS || !G.room.battants || G.fast || G.room.noHero) return; const h = G.hero; let m = null, d = depthH(h.y) * .7; for (const id in G.room.battants) { const t = G.room.hs[id], b = G.room.battants[id]; if (!t || !t.at || !t.exit || !vis(t) || b.if && b.if()) continue; const e = Math.hypot(t.at[0] - h.x, (t.at[1] - h.y) * 1.5); if (e < d) { d = e; m = id; } } if (m && G.s.last && G.s.last !== G.s.room) BAT[m] = { v0: 1, v1: 0, t: G.time + .5, d: .55 }; }

/* ================= LA VUE ================= */
function cadreVers(cible, ms = 600) { const z = SCENE.zoom, a = z ? vueMaintenant() : { x: G.cam, y: 0, k: 1 }; SCENE.zoom = { a, b: cible, t: G.time, d: ms / 1000 }; return wait(ms); }
/* { x, y, k } : coin haut gauche de la partie visible du décor, et agrandissement */
function vueMaintenant() { const z = SCENE.zoom; if (!z) return null; const u = doux((G.time - z.t) / z.d), b = z.b || { x: G.cam, y: 0, k: 1 }; if (!z.b && u >= 1) { SCENE.zoom = null; return null; } return { x: z.a.x + (b.x - z.a.x) * u, y: z.a.y + (b.y - z.a.y) * u, k: z.a.k + (b.k - z.a.k) * u }; }
const cadreGros = (x, y, k) => ({ k, x: Math.max(0, Math.min(roomW() - W / k, x - W / 2 / k)), y: Math.max(0, Math.min(H - H / k, y - H / 2 / k)) });
function appliqueVue(c) { const v = vueMaintenant(); if (!v) return; const q = SCENE.secousse || [0, 0]; c.translate(G.cam + q[0], q[1]); c.scale(v.k, v.k); c.translate(-v.x, -v.y); }
/* un point de l'écran sans vue rapprochée devient, avec elle : */
function versVue(x, y) { const v = vueMaintenant(); return v ? [(x + G.cam - v.x) * v.k, (y - v.y) * v.k] : [x, y]; }

/* ================= À TERRE ================= */
const planchePour = a => { const b = String(aimg(a) || '').replace('pj_', 'ab_'); return frames(b) ? b : frames(b.replace(/2$/, '')) ? b.replace(/2$/, '') : null; };
/* les dessins à terre du lieu : ceux qui y dorment déjà (ko) se lisent avant d'entrer, les autres en tâche de fond */
const feuillesKO = (r, ko) => Object.values(r.actors || {}).filter(a => vis(a) && (!ko || a.ko))
  .flatMap(a => [planchePour(a), ...(a.ko?.sol ? [aimg(a) + '_sol'] : [])]).filter(Boolean).flatMap(sheetNames);

// Les deux tenues des gardes ont trois dessins de chute. La tête part en arrière
// et reste de ce côté quand le garde roule sur le ventre. Même dessin dans le lieu.
function gardeSol(b) {
  const n = b?.replace(/^ab_/, 'pj_');
  return n && frames(n + '_sol') && frames(n + '_air') ? n : null;
}
const feuillesChute = n => n ? [n + '_sol_0', n + '_air_0'] : [];
function chuteGarde(n, t, x, y, H, fl) {
  if (!n || !img(n + '_sol_0').ok) return false;
  if (t < .17) return false;
  if (t < .53 && img(n + '_air_0').ok) {
    const u = (t - .17) / .36;
    drawFrame(n + '_air', 0, x, y - H * .26 * (1 - u*u), H, fl, { rot: .46 * (1 - u) });
  } else {
    const u = Math.min(1, Math.max(0, (t - .53) / .16));
    drawFrame(n + '_sol', 0, x, y - H * .023 * (4*u*(1-u)), H, !fl);
  }
  return true;
}
// La cible inactive est distincte du garde debout. Les conditions de chaque
// salle et les positions de la sauvegarde suffisent à la restituer.
function gardeInerte(o) {
  return { c: 'SBI', n: "l'homme en gris assommé", fixe: 1, ko: { sol: 1 },
    look: "Il dort. Il ronfle en allemand. Je ne savais pas que c'était possible.",
    pensee: 'Vérifier son état', ...o };
}
function laisseAuSol(corps, a) {
  corps.x = a.x; corps.y = a.y;
  corps.flip = a.ko?.fl ?? (G.hero.x < a.x);
  // Les sauvegardes ordinaires ne retiennent que les positions de la pièce
  // courante. Celle d'une chute doit survivre à un détour par une autre salle.
  const sol = G.s.auSol ??= {};
  (sol[G.room.id] ??= {})[corps.id] = [corps.x, corps.y, corps.flip];
}
function remettreAuSol(r) {
  for (const [id, p] of Object.entries(G.s.auSol?.[r.id] || {})) {
    const a = r.actors[id];
    if (a?.ko?.sol && Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]))
      [a.x, a.y, a.flip] = p;
  }
}
const acteurDe = adv => { const brun = b => b && b.replace('sbire2', 'sbire'); for (const src of [G.tmpActors, G.room ? G.room.actors : {}]) for (const k in src) if (vis(src[k]) && brun(planchePour(src[k])) === brun(adv)) return src[k]; return null; };
// Après le bruit de corde, le siffleur garde les liens qu'on lui a passés.
function liensDuGarde(a, H, fl) {
  cx.save(); cx.translate(a.x, a.y); cx.scale(fl ? H : -H, H);
  cx.lineCap = 'round';
  for (const [x, haut] of [[-.407,.093], [.06,.14]]) {
    for (const d of [-.011, .002, .015]) {
      cx.beginPath(); cx.moveTo(x + d, -haut);
      cx.bezierCurveTo(x + d + .016, -haut, x + d + .016, -.008, x + d - .005, -.003);
      for (const [w, couleur] of [[.015,'#2a180d'],[.010,'#c09558'],[.003,'#f5d392']]) {
        cx.lineWidth = w; cx.strokeStyle = couleur; cx.stroke();
      }
    }
  }
  cx.restore();
}
const hauteurKO = a => (a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1)) * (R_POSTURE[planchePour(a)] || .9);
/* ko.sol : assommé à plat ventre (planche « _sol »), et non assis */
function dessineKO(a) {
  if (a.ko.sol && a.ko.rl == null) {
    const n = gardeSol(aimg(a)), H = a.h || depthH(a.y) * (CHARS[a.c]?.h || 1);
    const t = a.ko.t == null ? 1 : G.time - a.ko.t;
    if (n && t >= .17 && img(n + '_sol_0').ok) {
      cx.save();
      if (a.t1 != null) cx.globalAlpha *= Math.max(0, 1 - (G.time - a.t1) / .3);
      const fl = a.ko.fl ?? !!a.flip;
      const p = a.ko.porteurs;
      const x = p ? (p[0].x + p[1].x) / 2 : a.x;
      const pas = p && p[0].va ? H * .008 * Math.sin((p[0].dist || 0) * 12) : 0;
      shadow(x, a.y - 3, H * .5);
      chuteGarde(n, t, x, a.y - (a.ko.leve || 0) + pas, H, fl);
      if (a.lie) liensDuGarde(a, H, fl);
      cx.restore(); return true;
    }
  }
  const b = planchePour(a); if (!b) return false; const m = frames(b); if (!(FILM[b] && FILM[b].ko && filmPret(b, 'ko')) && !(m && img(b + '_' + Math.min(6, m.length - 1)).ok && img(b + '_' + Math.min(7, m.length - 1)).ok)) return false;   // le dessin assis n'est pas encore lu : il reste debout, il ne s'efface pas
  const H = hauteurKO(a), fl = a.ko.fl ?? !!a.flip, t = a.ko.rl != null ? .3 - (G.time - a.ko.rl) : G.time - (a.ko.t || -9), al = a.t1 != null ? Math.max(0, 1 - (G.time - a.t1) / .3) : 1, o = { sy: 1 + Math.sin(G.time * 1.5 + a.x) * .006, a: al };
  cx.globalAlpha = al; shadow(a.x, a.y - 3, H * .36); cx.globalAlpha = 1; const f = FILM[b] && FILM[b].ko; if (f && filmPret(b, 'ko')) { filmImage(b, 'ko', t * f.fps, a.x, a.y, H, fl, o); return true; }
  drawFrame(b, t < .3 ? 6 : 7, a.x, a.y, H, fl, o); return true;
}
async function tombe(c, fin) { const a = actorOf(c); if (!a) return; const b = planchePour(a), sol = fin === 'sol' && gardeSol(b); if (!b) throw new Error('pas de planche à terre pour ' + c); if (!HEADLESS) { filmCharge(b); await Promise.race([loadAll([...sheetNames(b), ...feuillesChute(sol)]), new Promise(r => setTimeout(r, 2500))]); } a.ko = { t: G.time, fl: G.hero.x < a.x, sol: !!sol }; if (presse()) return; await wait(420); sfx('bois'); poussiere(a.x, a.y); await wait(500); }
/* il repasse par la pose de la chute, à l'envers : il ne s'efface jamais */
async function releve(c) {
  const a = actorOf(c); if (!a) return;
  if (a.ko && !presse()) {
    // Un homme qui reprend ses esprits prend d'abord appui sur la main.
    if (a.ko.sol) { a.ko.sol = false; a.ko.t = G.time - 1; await wait(650); }
    a.ko.rl = G.time - .001; await wait(300);
  }
  a.ko = null; if (!presse()) await wait(160);
}

async function saute(c, x, y, h) {
  const a = actorOf(c); if (!a) return; if (presse()) { a.x = x; a.y = y; if (h) a.h = h; return; } const x0 = a.x, y0 = a.y, h0 = a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1), t0 = G.time, d = .5, haut = h0 * .22; a.flip = x < x0; a.z = Math.max(y, y0);
  await new Promise(r => { G._abort = r; (function f() { const u = Math.min(1, (G.time - t0) / d); a.x = x0 + (x - x0) * u; a.y = y0 + (y - y0) * u - Math.sin(u * Math.PI) * haut; if (h) a.h = h0 + (h - h0) * u; if (u < 1 && !presse()) requestAnimationFrame(f); else r(); })(); }); a.x = x; a.y = y; a.z = y; if (h) a.h = h; sfx('step');
}
/* il passe derrière un bord : rien de lui ne se voit plus bas que « bord » */
async function chute(c, bord) {
  const a = actorOf(c); if (!a) return; const fin = () => { for (const k in G.tmpActors) if (G.tmpActors[k] === a) return delete G.tmpActors[k]; a.parti = 1; }; if (presse()) return fin(); const y0 = a.y, H1 = a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1), t0 = G.time; a.h = H1; a.masque = bord; a.noShadow = 1; geste(c, 5, 3);
  await new Promise(r => { G._abort = r; (function f() { const t = G.time - t0; a.y = y0 + 900 * t * t + 60 * t; if (a.y - H1 < bord + 30 && !presse()) requestAnimationFrame(f); else r(); })(); }); fin();
}
/* le noir : ce qui se passe hors de l'écran se raconte, puis on revient au bon endroit, chacun à sa place */
/* G.noir : 1 = écran noir, 2 = une scène dessinée exprès par-dessus (wagon, chambre rouge, chaufferie) */
async function noir() { if (G.noir) return; await fade(1); G.noir = 1; if (HEADLESS) return; stopWalk(); UI.show(false); G.plan = c => { c.fillStyle = '#0b0604'; c.fillRect(0, 0, W, H); drawTalk(); }; G.fadeA = 0; }
async function jour() { if (!G.noir) return; if (!HEADLESS) { G.fadeA = 1; G.plan = null; UI.show(!(G.room && G.room.noUI)); G.cam = camTarget(); } G.noir = 0; await fade(0); }

/* ================= LA BAGARRE, DU LIEU À L'ÉPREUVE ET RETOUR ================= */
/* La vue s'approche des deux hommes, l'épreuve s'ouvre dans le même cadre, puis la vue s'éloigne : le perdant est par terre, là où il est tombé. o.ko === 0 : il reste debout (combat pour de faux). */
const bagarreSeule = JEUX.bagarre;
JEUX.bagarre = async o => {
  if (HEADLESS || G.fast || !G.room) return bagarreSeule(o); const C = o.cadre = cadreBagarre(o), ici = G.room.bg === o.fond && !G.room.noHero && !G.room.float, a = ici ? acteurDe(o.adv || 'ab_sbire') : null, adv = o.adv = a && planchePour(a) || o.adv || 'ab_sbire', h = G.hero, mi = o.miroir = o.miroir ?? (a && a.x < h.x - 30 ? 1 : 0), xh = C.sx + (960 + (mi ? C.dec : -C.dec)) / C.k, xa = C.sx + (960 - (mi ? C.dec : -C.dec)) / C.k, y = C.ys, S0 = { x: C.sx, y: C.sy, k: C.k };
  const pl = [adv, 'ha_bagarre'], sol = o.ko === 'sol' && gardeSol(adv);
  const feuilles = [...pl.flatMap(sheetNames), ...feuillesChute(sol)]; loadAll(feuilles); pl.forEach(filmCharge);
  if (ici && !G.skip) { const tous = [walkTo(xh, y, mi ? 'l' : 'r', true)]; if (a && !a.va) tous.push(suit(a, [[a.x, a.y], [xa, y]])); await Promise.race([Promise.all(tous), hx(1500)]); }
  G.skip = false; if (ici) { stopWalk(); [h.x, h.y, h.dir, h.pose] = [xh, y, mi ? 'l' : 'r', null]; if (a) { if (a.va) { a.va.r(); a.va = null; } a.x = xa; a.y = y; a.flip = !mi; } await cadreVers(S0, 420); }
  for (let t = performance.now(); performance.now() - t < 2500 && !feuilles.every(n => img(n).ok);) await new Promise(r => setTimeout(r, 30));   // personne ne disparaît le temps d'un chargement
  const partie = G.s; while (partie === G.s && document.querySelector('#menu').style.display === 'flex') await new Promise(r => setTimeout(r, 60)); if (partie !== G.s) return new Promise(() => {});   // menu ouvert pendant l'approche (F5) : le combat attend ; partie chargée entre-temps : il n'a plus lieu
  if (ici) { o.vivant = 1; h.cache = 1; if (a) a.cache = 1; } const ok = await bagarreSeule(o); SCENE.secousse = null; h.cache = 0; if (a) a.cache = 0; if (!ici) return ok;
  SCENE.zoom = { a: S0, b: S0, t: G.time - 9, d: .1 }; if (ok && a && o.ko !== 0) {
    // Le recul du dernier coup appartient à la salle, même quand le cadre s'élargit.
    if (sol) a.x += (mi ? -1 : 1) * RECUL_KO * C.debout / (600 * C.k);
    a.ko = { t: G.time - 9, fl: !mi, sol: !!sol };
  }
  if (!ok) h.sonne = G.time;
  await wait(ok ? 350 : 700); await cadreVers(null, 700); return ok;
};

/* ================= COMMANDES ================= */
const nb = (v, d) => v == null || v === '' ? d : +v;
const COMMANDES = {
  tend: async (id, c) => { const a = c && actorOf(c); if (presse()) return; if (a) { const p = coteLibre(a, 1); if (Math.hypot(p[0] - G.hero.x, p[1] - G.hero.y) > 60) await walkTo(p[0], p[1], p[2]); else faceTo(a.x); await tend(id, a); } else await sortObjet(id); },
  recoit: (id, c) => recoit(id, actorOf(c)),
  lance: (id, x, y, ms) => presse() ? objetScene(id, +x, +y) : lance(id, +x, +y, nb(ms, 620)),
  pose_la: (id, x, y, cm) => presse() ? objetScene(id, +x, +y, { cm: nb(cm) }) : poseLa(id, +x, +y, nb(cm)),
  enleve: id => { SCENE.objets = SCENE.objets.filter(o => o.id !== id); if (G.tenu && G.tenu.id === id) G.tenu = null; },
  vole: (id, x0, y0, x, y, ms) => { objetScene(id, +x, +y, { x0: +x0, y0: +y0, d: nb(ms, 700) / 1000, tour: 1, arc: 1 }); return wait(nb(ms, 700)); },
  grappin: (x, y, ms) => presse() ? null : grappin(+x, +y, nb(ms, 700)),
  corde: (x, y) => { SCENE.corde = x === '-' ? null : { x: +x, y: +y, t: G.time, fixe: 1, tend: 1 }; },
  tombe, releve, saute: (c, x, y, h) => saute(c, +x, +y, nb(h)), chute: (c, b) => chute(c, +b), noir, jour,
  place: (x, y, d) => { stopWalk(); G.hero.x = +x; G.hero.y = +y; if (d) G.hero.dir = d; if (!HEADLESS && G.camFixe == null) G.cam = camTarget(); },
  dehors: id => { const a = G.room.actors[id]; if (!a) throw new Error('personnage du lieu inconnu : ' + id); a.parti = 1; },   // il n'est pas encore là : le drapeau peut être posé, *entre l'amènera à sa place
  met: (c, x, y, d) => { const a = actorOf(c); if (!a) return; a.va = null; a.x = +x; a.y = +y; if (d) a.flip = d === 'l'; },
  porte: (id, cote, ms) => { for (const k in G.room.props) if (G.room.props[k].suit) { const p = G.room.props[k]; [p.x, p.y] = p.suit(); p.suit = null; } if (id === '-') return; const p = G.room.props[id], h = G.hero, x0 = p.x - h.x, y0 = p.y - h.y; p.suit = () => [h.x + x0, h.y + y0]; },
  bouge: (id, dx, dy, ms) => anime(id, { dx: +dx, dy: +dy }, nb(ms, 600)), tourne: (id, d, ms) => anime(id, { rot: +d }, nb(ms, 600)), pivote: (id, u, ms) => anime(id, { sx: +u }, nb(ms, 600)), fond: (id, a, ms) => anime(id, { a: +a }, nb(ms, 400)),
  gros: (x, y, k, ms) => cadreVers(cadreGros(+x, +y, nb(k, 1.6)), nb(ms, 600)), large: ms => cadreVers(null, nb(ms, 500)),
  decroche, raccroche,
  poussiere: (x, y) => { poussiere(+x, +y); }, eclat: (x, y) => { eclat(+x, +y); },
};
/* objets ou accessoires cités par une commande : vérifiés sans navigateur (tests/verif.js joue tous les dialogues) */
function commandeScene(cmd, a, ligne) {
  if (!COMMANDES[cmd]) return null; if (/^(tend|recoit|lance|pose_la|vole|enleve)$/.test(cmd) && !ITEMS[a[0]]) throw new Error('objet inconnu : ' + ligne); if (/^(bouge|tourne|pivote|fond)$/.test(cmd) && !(G.room.props[a[0]])) throw new Error('accessoire inconnu ici : ' + ligne); if (cmd === 'porte' && a[0] !== '-' && !G.room.props[a[0]]) throw new Error('accessoire inconnu ici : ' + ligne);
  const n = { lance: [1, 2], pose_la: [1, 2], vole: [1, 2, 3, 4], grappin: [0, 1], gros: [0, 1], bouge: [1, 2], poussiere: [0, 1], eclat: [0, 1], saute: [1, 2], chute: [1], place: [0, 1], met: [1, 2] }[cmd]; if (n && n.some(i => !isFinite(+a[i]) || a[i] === '')) throw new Error('nombre attendu : ' + ligne); return Promise.resolve(COMMANDES[cmd](...a)).then(() => true);
}
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { COMMANDES, SCENE, CM });
