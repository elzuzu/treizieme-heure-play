'use strict';
/* Ce que tous les chapitres partagent : pensées au survol, quotient d'aventure, voies, reliques, coupures, carte de voyage, passage d'un chapitre à l'autre. */
const NOMVOIE = { ruse: 'la ruse', equipe: 'l\'équipe', action: 'l\'action' };
const APROPOS = ['<b>Indiana Jones et la Treizième Heure</b> est une histoire de fan, faite à la maison, gratuite et sans but commercial. Elle n\'est ni faite ni approuvée par Lucasfilm ou Disney.', 'Le personnage d\'Indiana Jones appartient à Lucasfilm. Cette aventure se passe après <i>Fate of Atlantis</i>, pendant l\'été 1939. Le disque, ses lieux secrets et ses personnages sont inventés ; les pays, les frontières, les régimes et les nouvelles du jour, non.', 'Images dessinées avec Codex, à l\'encre et à la gouache numériques. Voix de synthèse, inventées pour ce jeu avec VoxCPM2 : personne n\'est imité. Musique écrite pour ce jeu et jouée par le modèle ACE Music V1 Flash. Générique joué par des instruments enregistrés : VSCO-2 (Versilian Studios) et Sonatina (Mattias Westlund), dans la salle Conrad Prebys (EchoThief). Polices libres : Jost, Alfa Slab One et Special Elite.', 'Votre partie est enregistrée automatiquement dans ce navigateur après chaque action.'];

/* ---------- grammaire ---------- */
const Maj = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const a_ = n => ('à ' + n).replace(/^à le /, 'au ').replace(/^à les /, 'aux '), de_ = n => ('de ' + n).replace(/^de le /, 'du ').replace(/^de les /, 'des ').replace(/^de ([aeiouyéèêàâîôûh])/i, 'd\'$1');
const nomObjet = id => ITEMS[id].n;

/* ---------- la pensée affichée au survol ----------
   t.pensee : 'clic gauche | clic droit' ; « > » sépare les étapes quand on insiste ; ou { take:…, use:…, look:… } si la cible a plusieurs actions. Sans pensée écrite : verbe + nom. */
const VERBES = { look: n => 'Regarder ' + n, take: n => 'Prendre ' + n, use: n => 'Me servir ' + de_(n), open: n => 'Ouvrir ' + n, close: n => 'Fermer ' + n, push: n => 'Pousser ' + n, pull: n => 'Tirer ' + n, talk: n => 'Parler ' + a_(n), give: n => 'Donner quelque chose ' + a_(n), go: n => 'Aller vers ' + n };
const penseeBrute = t => t.pensee || null;
function pensee(t, v) {
  const p = penseeBrute(t); let s; if (p && typeof p === 'object') s = p[v]; else if (p) { const [l, r] = p.split('|'); s = v === 'look' && actes(t)[0] !== 'look' ? r : l; }
  if (typeof s === 'function') s = s();
  if (s == null || !s.trim()) return Maj((VERBES[v] || (n => n))(nameOf(t))); const e = s.split(' > '); return e[Math.min(fois(t, v), e.length - 1)].trim();
}
const epuise = (t, v) => { const h = t[v], n = fois(t, v); return !t.exit && n > 0 && (typeof h === 'string' || (Array.isArray(h) && n >= h.length)); };
function penseeObjet(id, t) { const n = nomObjet(id); if (!t) return 'Me servir ' + de_(n); if (isItem(t)) return t.id === id ? 'Ranger ' + n : 'Assembler ' + n + ' et ' + t.n; return t.isActor ? 'Proposer ' + n + ' ' + a_(nameOf(t)) : 'Essayer ' + n + ' sur ' + nameOf(t); }

/* ---------- ce qu'Indy a toujours sur lui ---------- */
I('fouet', 'le fouet', { tenir: 1, use: 'Le geste est dans le poignet. Le reste est dans la chance.', look: ['Dix pieds de cuir tressé. Il a traversé plus de frontières que la plupart des diplomates.', 'Il me sert de corde, de frein, de poignée de porte et parfois de fouet.', 'Marcus m\'a offert un parapluie, un jour. Il voulait bien faire.'] });
I('carnet', 'le carnet', { use: () => { if (!HEADLESS && !G.fast) setTimeout(() => UI.carnet(), 60); }, look: () => { if (!HEADLESS && !G.fast) setTimeout(() => UI.indices(), 60); }, pensee: 'Voir ce que j\'ai à faire|Chercher un indice dans mes notes' });
const permanents = () => G.s && G.s.f.mainsvides ? [] : ['fouet', 'carnet'];

/* ---------- quotient d'aventure ---------- */
/* Une partie complète vaut environ 3 800 points bruts, selon la voie (tests/quotient.js) : ramenés à 1000. */
function gagne(id, n = 5) { const s = G.s; s.pg = s.pg || {}; if (s.pg[id]) return; s.pg[id] = n; const av = s.pts || 0; s.pts = Math.min(1000, Math.round(Object.values(s.pg).reduce((a, b) => a + b, 0) / 3.8)); const d = s.pts - av; if (d > 0 && !HEADLESS && !G.fast) setTimeout(() => toast(`Quotient d'aventure : +${d}`), 900); }

/* ---------- reliques et coupures de presse : à trouver, facultatives, montrées au musée dans l'épilogue ---------- */
const RELIQUES = {}, COUPURES = {};
function RELIQUE(id, ch, nom, texte) { RELIQUES[id] = { id, ch, nom, texte }; }
function COUPURE(id, ch, titre, texte) { COUPURES[id] = { id, ch, titre, texte }; }
const trouvees = () => G.s.rel = G.s.rel || [];
async function trouve(id) { const r = RELIQUES[id] || COUPURES[id]; if (!r) throw new Error('relique inconnue ' + id); if (trouvees().includes(id)) return false; trouvees().push(id); sfx('triomphe'); toast((RELIQUES[id] ? 'Relique : ' : 'Coupure de presse : ') + (r.nom || r.titre)); gagne('rel_' + id, 3); return true; }
const connait = id => trouvees().includes(id);

/* ---------- les trois voies ---------- */
const voie = v => F.voie === v;
/* il tourne le dos (ou fait face) et n'a plus d'yeux pour Indy ; tourne(a) le rend à lui-même */
const tourne = (a, dir) => { if (a) { a.fixe = dir ? 1 : 0; if (dir) a.flip = dir === 'l'; } };
/* une ligne d'indice calculée au moment où on la lit */
const INDICE = f => ({ toString: f });
const parVoie = o => o[F.voie] ?? o.ruse ?? Object.values(o)[0];

/* ---------- carte de voyage ---------- */
/* CH[n].xy = [x, y] sur la carte peinte (1920 x 1080) ; CH[n].via = [[x, y]…] pour le trajet qui y mène ; CH[n].par = 'avion' | 'train' | 'bateau' | 'route' */
function courbe(P, u) { const n = P.length - 1, k = Math.min(n - 1, Math.floor(u * n)), t = u * n - k, p = i => P[Math.max(0, Math.min(n, i))], [a, b, c, d] = [p(k - 1), p(k), p(k + 1), p(k + 2)]; return [0, 1].map(q => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)); }
function engin(c, k, x, y, a, s = 1) {
  c.save(); c.translate(x, y); const g = k !== 'marche' && Math.cos(a) < 0; c.rotate(k === 'avion' ? a : 0); c.scale(s * (g && k !== 'avion' ? -1 : 1), s); c.fillStyle = '#7d1f12'; c.strokeStyle = '#fff0cc'; c.lineWidth = 4; c.lineJoin = 'round'; c.beginPath();
  if (k === 'marche') {
    c.rotate(a);
    for (const i of [-1,1]) {
      c.beginPath(); c.ellipse(i*10, i*7, 9, 4.8, 0, 0, 2*Math.PI); c.stroke(); c.fill();
      c.fillRect(i*10-15,i*7-4,5,8);
    }
    c.restore(); return;
  }
  if (k === 'avion') { c.moveTo(34, 0); c.quadraticCurveTo(26, -7, 8, -7); c.lineTo(-4, -34); c.lineTo(-14, -34); c.lineTo(-10, -6); c.lineTo(-26, -5); c.lineTo(-32, -14); c.lineTo(-38, -14); c.lineTo(-34, 0); c.lineTo(-38, 14); c.lineTo(-32, 14); c.lineTo(-26, 5); c.lineTo(-10, 6); c.lineTo(-14, 34); c.lineTo(-4, 34); c.lineTo(8, 7); c.quadraticCurveTo(26, 7, 34, 0); }
  else if (k === 'bateau') { c.moveTo(-34, 2); c.lineTo(34, 2); c.lineTo(24, 20); c.lineTo(-26, 20); c.closePath(); c.rect(-18, -12, 32, 14); c.rect(-6, -30, 10, 18); }
  else if (k === 'train') { c.rect(-34, -14, 40, 26); c.rect(6, -4, 26, 16); c.rect(20, -20, 8, 16); c.moveTo(-14, 16); c.arc(-22, 16, 8, 0, 7); c.moveTo(16, 16); c.arc(8, 16, 8, 0, 7); c.moveTo(34, 16); c.arc(26, 16, 8, 0, 7); }
  else { c.moveTo(-34, 8); c.lineTo(-30, -6); c.lineTo(-12, -8); c.lineTo(-4, -22); c.lineTo(16, -22); c.lineTo(22, -6); c.lineTo(34, -2); c.lineTo(34, 8); c.closePath(); c.moveTo(-12, 10); c.arc(-20, 10, 8, 0, 7); c.moveTo(28, 10); c.arc(20, 10, 8, 0, 7); }
  c.stroke(); c.fill(); c.restore();
}
// Réserver dès le départ la place de la plus longue réplique. La carte
// reste stable quand le locuteur change ou que le joueur saute une phrase.
function hauteurCarte(texte) {
  if (!texte) return H;
  const k = G.opts.txt || 1;
  cx.save(); cx.font = 'bold ' + Math.round(37*k) + 'px ' + FONT;
  let lignes = 0;
  for (const l of texte.split('\n')) {
    const mots = l.trim().replace(/^[A-Z][A-Z0-9]{0,5}: ?/, '');
    for (const p of splitText(mots)) lignes = Math.max(lignes, wrap(p,1500).length);
  }
  cx.restore();
  // Même interligne, nom et marge que le bandeau des plans dans drawTalk.
  return H - (45*k*lignes + 70 + 34);
}
// Le véhicule passe entre les deux noms, même quand le trajet s'incurve.
// Les deux points restent aux coordonnées géographiques des villes.
function nomsCarte(c, a, b, z, ox, oy, u, hauteur, nord, sud) {
  c.font = 'bold ' + (40 / z) + 'px ' + FTITRE;
  c.textAlign = 'center';
  for (const ville of [a,b]) {
    const [x,y] = ville.xy;
    c.beginPath(); c.arc(x,y,11.7/z,0,Math.PI*2);
    c.strokeStyle = '#fff0cc'; c.lineWidth = 3/z; c.stroke();
    c.fillStyle = '#c0281a'; c.fill();
    if (ville === b && u < .12) continue;
    const bas = a.xy[1] > b.xy[1] ? ville === a : ville === b;
    const marge = 18 + c.measureText(ville.ville).width * z / 2;
    if (x*z < ox || x*z > ox+W || y*z < oy || y*z > oy+hauteur) continue;
    const X = Math.max(ox+marge, Math.min(ox+W-marge, x*z))/z;
    const Y = Math.max(oy+48, Math.min(oy+hauteur-30, bas ? sud*z+103 : nord*z-76))/z;
    c.lineWidth = 9/z; c.strokeText(ville.ville,X,Y);
    c.fillStyle = '#3a160a'; c.fillText(ville.ville,X,Y);
  }
}
async function voyage(de, vers, texte) {
  const A = vers === 4 ? { ville: 'Marseille', xy: VILLES.Marseille } : CH[de], B2 = CH[vers];
  const carte = A?.xy && B2?.xy && String(A.xy) !== String(B2.xy) && vers !== 10;
  // Sortir du noir de la scène précédente sous le fondu de la carte.
  if (carte && G.noir) { await fade(1); G.noir = 0; G.plan = null; }
  if (!carte || HEADLESS || G.fast || G.skip) {
    if (texte) await D(texte);
    return;
  }
  await fade(1); await loadAll(['carte_monde']); UI.show(false); const P = [A.xy, ...(B2.via || []), B2.xy], L = P.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0), T = Math.max(3.2, Math.min(7, 2.4 + L / 260)), t0 = G.time + .7, cxm = (A.xy[0] + B2.xy[0]) / 2, cym = (A.xy[1] + B2.xy[1]) / 2, zo = Math.max(1.15, Math.min(2.1, 900 / (Math.abs(A.xy[0] - B2.xy[0]) + Math.abs(A.xy[1] - B2.xy[1]) + 200)));
  music('voyage'); const son = { avion: 'helice', train: 'train', bateau: 'moteur', route: 'moteur', marche: 'pas' }[B2.par || 'avion']; sfx(son);
  const hauteur = hauteurCarte(texte), ys = P.map(p => p[1]);
  const nord = Math.min(...ys), sud = Math.max(...ys), amplitude = sud - nord;
  const zoomMax = Math.max(1, (hauteur-270)/Math.max(1,amplitude));
  G.plan = c => {
    const im = img('carte_monde'), u = Math.max(0, Math.min(1, (G.time - t0) / T)), e = u * u * (3 - 2 * u), [px, py] = courbe(P, e);
    const z = Math.min(zoomMax, 1.08 + (zo - 1.08) * Math.min(1, (G.time - t0 + .7) / 2.2));
    const fx = cxm * .45 + px * .55, fy = cym * .45 + py * .55;
    const ox = Math.max(0, Math.min(W * (z - 1), fx * z - W / 2));
    // Garder le trajet entier et ses deux légendes au-dessus du dialogue.
    const marge = Math.min(135, (hauteur-amplitude*z)/2);
    const oy = Math.max(0, sud*z+marge-hauteur, Math.min(H*z-hauteur, nord*z-marge, fy*z-hauteur/2));
    c.save(); c.translate(-ox, -oy); c.scale(z, z); if (im.ok) c.drawImage(im, 0, 0, W, H); else { c.fillStyle = '#c9b184'; c.fillRect(0, 0, W, H); }
    c.lineCap = c.lineJoin = 'round'; for (const [w, k] of [[11, 'rgba(60,10,5,.35)'], [6, '#c0281a']]) { c.lineWidth = w / z * 1.4; c.strokeStyle = k; c.beginPath(); for (let i = 0; i <= 90; i++) { const v = i / 90; if (v > e) break; const q = courbe(P, v); c[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } c.lineTo(px, py); c.stroke(); }
    nomsCarte(c, A, B2, z, ox, oy, u, hauteur, nord, sud);
    const [qx, qy] = courbe(P, Math.min(1, e + .01)), [rx, ry] = courbe(P, Math.max(0, e - .01));
    engin(c, B2.par || 'avion', px, py - (B2.par && B2.par !== 'avion' ? 8 : 0), Math.atan2(qy - ry, qx - rx), 1.25 / z);
    c.restore();
    // Le recadrage peut laisser apparaître le plan précédent en bas.
    if (hauteur < H) {
      c.fillStyle = G.opts.fond ? '#0d0603' : '#140a05';
      c.fillRect(0, Math.floor(hauteur), W, H-Math.floor(hauteur));
    }
    drawTalk();
  };
  await fade(0, 500); const arrive = G.time + T + .9; if (texte) await D(texte); if (G.time < arrive) await waitSkippable((arrive - G.time) * 1000); await fade(1, 400); G.plan = null; G.talk = null; UI.show(true);
}

/* ---------- passer d'un chapitre à l'autre ---------- */
/* CH[n] = { titre, lieu, date, ville, xy, via, par, image, debut, entree, but, resume, histoire, intro(), acquis:{f, inv}, garde:[objets conservés] } */
function viderSac(n) { const g = new Set([...(CH[n].garde || [])]); G.s.inv = G.s.inv.filter(i => ITEMS[i] && (ITEMS[i].garde || g.has(i))); G.s.nv = []; }
async function depart(n, o = {}) {
  const c = CH[n]; if (!c) throw new Error('chapitre inconnu ' + n);
  if (o.reprise || n === 0) reprendrePlaces();
  if (o.reprise) { G.log = []; const vieux = G.s, s = newState(); s.mode = vieux ? vieux.mode : 'c'; s.act = n; G.ended = false; G.started = true; G.s = s; if (vieux) { s.rel = vieux.rel || []; s.fins = vieux.fins || []; } for (let k = 0; k < n; k++) if (CH[k] && CH[k].acquis) { Object.assign(s.f, CH[k].acquis.f || {}); for (const i of CH[k].acquis.inv || []) if (!s.inv.includes(i)) s.inv.push(i); } if (vieux && vieux.f && vieux.f.voie) s.f.voie = vieux.f.voie; if (o.voie) s.f.voie = o.voie; G.busy = true; UI.busy(true); }
  G.s.act = n; G.held = null; viderSac(n); UI.inv(); LS.set('loin', Math.max(n, LS.get('loin') || 0)); G.skip = false;
  const motif = LIAISONS[n];
  if (motif) G.log.push([c.lieu, motif]);
  await card(`Chapitre ${n + 1}`, c.titre, Math.max(3600, motif.length * 46), `${c.lieu}, ${DATES_INTRO[n] || c.date}`, motif); G.skip = false;
  if (c.intro) await c.intro(o); G.skip = false; if (!G.room || G.s.room == null || !G.s.room || ROOMS[G.s.room].ch !== n) await go(c.debut, c.entree);
  if (o.reprise) { G.busy = false; UI.busy(false); UI.sentence(); autosave(); }
}
/* fin d'un chapitre : bilan, carte, chapitre suivant */
async function suivant(texte) { const n = G.s.act; gagne('fin_' + n, 12); LS.set('bilan', { ...(LS.get('bilan') || {}), ['c' + n]: 1 }); autosave(); if (!CH[n + 1]) { G.finContenu = 1; return; } await voyage(n, n + 1, texte); await depart(n + 1); }

/* ---------- petits outils pour les chapitres ---------- */
/* sortie(nom, [x,y,w,h] ou polygone, [x,y,dir], 'piece', { … }) */
const sortie = (n, z, at, exit, o = {}) => ({ n, [Array.isArray(z[0]) ? 'p' : 'r']: z, at, exit, ...o });
/* du premier au dernier, une réplique par essai */
const tour = (...L) => L;
/* une action qui ne marche qu'une fois ; ensuite, une réplique */
const unefois = (f, faire, apres) => async () => { if (F[f]) return run(apres, 'uf' + f); F[f] = 1; await run(faire, 'uf_' + f); };
/* choisir l'épreuve, garder la trace de l'échec : essai('disque', {…}) */
const essai = (nom, o) => JEUX[nom](o);
/* zones rondes pour OBS */
const rond = (x, y, rx, ry, n = 14) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.2832) * rx, y + Math.sin(i / n * 6.2832) * ry]);
const pave = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { RELIQUES, COUPURES, depart, suivant, gagne, trouve, NOMVOIE });
/* objectif du carnet, avec trois indices : OBJ(chapitre, id, titre, quand(), fait(), [vague, précis, solution]) */
const OBJ = (ch, id, titre, quand, fait, lignes) => { HINT(ch + '_' + id, titre, quand, fait, lignes); HINTS[HINTS.length - 1].ch = ch; };
/* fin du jeu : bilan, générique, retour au titre */
async function finDuJeu(id, titre, texte) {
  const s = G.s; s.fins = [...new Set([...(LS.get('fins') || []), id])]; LS.set('fins', s.fins); G.ended = true; if (HEADLESS || G.fast) return; UI.show(false); music('epilogue'); const h = Math.floor(s.t / 3600), m = Math.floor(s.t / 60) % 60;
  await card('Fin', titre, 5200, texte); await card(`Quotient d'aventure : ${s.pts} sur 1000`, `${trouvees().filter(q => RELIQUES[q]).length} reliques sur ${Object.keys(RELIQUES).length}`, 5200, `Temps de jeu : ${h} h ${String(m).padStart(2, '0')} · Voie : ${NOMVOIE[s.f.voie] || 'la sienne'} · Fins vues : ${s.fins.length} sur 3`);
  const L = ['INDIANA JONES', 'et la Treizième Heure', '', 'Une aventure faite à la maison', '', 'Dessins : Codex', 'Écriture, moteur, sons et musique : Claude', 'Idée et exigence : le commanditaire, resté dans l\'ombre', '', 'Images en mouvement : Kling, MiniMax H3, MAGI-2', 'Voix inventées par VoxCPM2 : elles n\'imitent personne', 'Orchestre : VSCO 2, Versilian Studios (CC0)', 'Sonatina Symphonic Orchestra, Mattias Westlund (CC BY-SA 3.0)', 'Célesta : stamperadam (CC0). Salle : EchoThief, Chris Warren', '', 'Merci aux gens qui, il y a longtemps,', 'ont inventé les verbes, les objets et les poulets à poulie.', '', 'Aucun bac n\'a coulé pendant ce tournage.', 'Le receveur a enfin dormi.', '', 'Le personnage d\'Indiana Jones appartient à Lucasfilm.', 'Cette histoire de fan est gratuite.'], t0 = G.time;
  await loadAll(['titre']); G.plan = c => { const im = img('titre'); if (im.ok) c.drawImage(im, 0, 0, W, H); c.fillStyle = 'rgba(15,7,3,.72)'; c.fillRect(0, 0, W, H); L.forEach((l, i) => { const y = 1150 + i * 78 - (G.time - t0) * 62; if (y > -60 && y < 1140) ecris(c, l, 960, y, i ? 44 : 84, i ? '#f3e2ba' : '#f0b850', i < 2 ? FTITRE : FONT); }); }; await fade(0); G.busy = true; await waitSkippable((1150 + L.length * 78) / 62 * 1000); G.plan = null; location.reload();
}
/* place des villes sur la carte peinte */
const VILLES = {}; const villeXY = c => c && (VILLES[c.ville] || c.xy);
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { finDuJeu, VILLES });
Object.assign(VILLES, { 'Lisbonne': [37, 562], 'Paris': [590, 118], 'Marseille': [602, 362], 'Tunis': [797, 722], 'Sidi Bou Saïd': [806, 712], 'Palerme': [896, 682], 'Marsala': [850, 706], 'Mozia': [848, 698], 'Istanbul': [1527, 386], 'Alexandrie': [1553, 936], 'Stromboli': [975, 605], 'Messine': [1003, 672], 'Caltanissetta': [925, 722], 'Catane': [990, 730], 'Etna': [965, 692] });
/* comment on arrive à chaque chapitre, et par où : [engin, points de passage] */
const TRAJETS = { 1: ['train', [[150, 520], [420, 330], [500, 220]]], 4: ['avion', [[690, 560]]], 5: ['route', []], 6: ['avion', [[830, 660]]], 9: ['route', [[870, 690]]], 11: ['avion', [[1060, 560], [1280, 520], [1450, 440]]], 12: ['bateau', [[1470, 480], [1430, 640], [1500, 820]]], 13: ['bateau', [[1330, 925], [930, 840], VILLES.Marsala, [850, 655]]], 14: ['bateau', [[1000, 640]]], 15: ['train', [[960, 705]]], 16: ['route', [[960, 735]]], 17: ['marche', []] };
