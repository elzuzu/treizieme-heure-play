'use strict';
/* INDIANA JONES ET LA TREIZIÈME HEURE — moteur point-and-click (canvas + DOM, sans dépendance, s'ouvre en file://).
   Repris du moteur d'« Orbite & Châtiment » : zone de marche, obstacles, trajets, premiers plans, échelle, sac, pensées.
   Interface : interface.js. Personnages animés : figures.js. Épreuves : jeux.js. Guide d'écriture : docs/GUIDE.md. */
const W = 1920, H = 1080, SOL = 955;
const HEADLESS = typeof document === 'undefined';
const ROOMS = {}, ITEMS = {}, CHARS = {}, COMBOS = {}, HINTS = [], VIE = {}, CH = [];
const G = {
  s: null, room: null, busy: false, fast: false, skip: false, held: null, hover: null, hoverItem: null, approach: false, cur: null, quiz: null,
  hero: { x: 960, y: 820, dir: 'f', walk: null, pose: null, hidden: false, phase: 0 }, talk: null, art: null, card: null, fadeA: 0,
  shake: 0, cam: 0, opts: { music: .55, sfx: .7, voix: .85, speed: 1, enreg: 1, txt: 1, fond: 0, clicPrise: 0, bulle: 1, vie: 1 }, answers: [], log: [], time: 0, choosing: null,
  tmpActors: {}, started: false, showHS: false,
};
const EASY = () => G.s && G.s.mode === 't'; // mode Tranquille : énigmes raccourcies

/* ---------- déclarations de contenu ---------- */
function R(id, def) { def.id = id; def.hs = def.hs || {}; def.actors = def.actors || {}; def.props = def.props || {}; ROOMS[id] = def; if (typeof BGW !== 'undefined' && BGW[def.bg] && !def.w) def.w = BGW[def.bg]; if (0) { const bas = w => w && w.map(q => q[1] >= 880 && q[1] <= 890 ? [q[0], def.sol || SOL] : q), g0 = Object.getOwnPropertyDescriptor(def, 'walk'); if (g0) Object.defineProperty(def, 'walk', g0.get ? { get: () => bas(g0.get.call(def)) } : { value: bas(g0.value) }); } for (const k in def.hs) def.hs[k].id = k; for (const k in def.actors) { def.actors[k].id = k; def.actors[k].isActor = true; } for (const k in def.props) { def.props[k].id = k; def.props[k].isProp = true; } return def; }
function I(id, n, def) { ITEMS[id] = Object.assign({ id, n }, typeof def === 'string' || Array.isArray(def) ? { look: def } : def); }
function C(code, n, col, img, o) { CHARS[code] = Object.assign({ code, n, col, img, h: 1, pitch: 1 }, o || {}); }
function X(a, b, fn) { COMBOS[a + '+' + b] = fn; COMBOS[b + '+' + a] = fn; }
function HINT(id, title, when, done, lines) { HINTS.push({ id, title, when, done, lines }); }

/* ---------- état ---------- */
const newState = () => ({ v: 1, room: null, x: 960, y: 820, dir: 'f', inv: [], f: {}, c: {}, seen: {}, act: 0, t: 0, hint: {}, last: null, pts: 0, pg: {}, mode: 'c', nv: [], fins: [] });
const F = new Proxy({}, { get: (_, k) => G.s ? G.s.f[k] : undefined, set: (_, k, v) => { G.s.f[k] = v; G.dirty = true; return true; }, has: (_, k) => k in G.s.f });
const has = id => G.s.inv.includes(id);
function give(id, quiet) { if (!ITEMS[id]) throw new Error('objet inconnu ' + id); if (!has(id)) { G.s.inv.push(id); (G.s.nv = G.s.nv || []).push(id); if (!quiet) { sfx('pick'); toast('+ ' + ITEMS[id].n); if (!HEADLESS && !G.fast) UI.fly(id); } UI.inv(); } }
function lose(...ids) { G.s.inv = G.s.inv.filter(i => !ids.includes(i)); if (ids.includes(G.held)) G.held = null; if (!HEADLESS) surPerte(ids); UI.inv(); }

/* ---------- images ---------- */
const IMG = {};
function img(n) { if (!IMG[n]) { if (HEADLESS) return IMG[n] = { width: 100, height: 100, ok: true, ready: Promise.resolve() }; const i = new Image(); i.ready = new Promise(r => { i.onload = () => { i.ok = true; r(); }; i.onerror = () => {
    if (!i.reessai && location.protocol === 'https:') {
      i.reessai = true;
      setTimeout(() => { i.src = 'assets/' + n + '.webp?reprise=1'; }, 400);
      return;
    }
    i.bad = true; console.warn('image manquante', n); r();
  }; }); i.src = 'assets/' + n + '.webp'; IMG[n] = i; } return IMG[n]; }
const loadAll = names => Promise.all([...new Set(names)].map(n => img(n).ready));
const frames = base => (typeof META !== 'undefined' && META[base]) || null;
const HEROIMGS = ['hm', 'hm_face', 'hm_dos', 'ha_face', 'ha_cote', 'ha_dos', 'ha_course', 'ha_fouet', 'hi_assis', 'hi_prof_assis'];
function sheetNames(base) { const m = frames(base); return m ? m.map((_, i) => base + '_' + i) : []; }

/* ---------- attente / parole ---------- */
let waiter = null;
function wait(ms) { if (G.fast || G.skip) return Promise.resolve(); return new Promise(r => { const t = setTimeout(done, ms); function done() { clearTimeout(t); if (waiter === done) waiter = null; r(); } waiter = null; G._abort = done; }); }
function waitSkippable(ms) { if (G.fast || G.skip) return Promise.resolve(); return new Promise(r => { const t = setTimeout(done, ms); function done() { clearTimeout(t); waiter = null; r(); } waiter = done; }); }
function skipLine() { if (waiter) { const w = waiter; waiter = null; w(); return true; } return false; }
function skipScene() { if (!G.busy || G.choosing) return; G.skip = true; skipLine(); if (G._abort) G._abort(); }

function actorOf(code) { if (!G.room) return null; for (const src of [G.tmpActors, G.room.actors]) for (const k in src) { const a = src[k]; if ((a.c === code || (CHARS[code] && CHARS[code].as === a.c)) && vis(a)) return a; } return null; }
const aimg = a => (typeof a.img === 'function' ? a.img() : a.img) || (CHARS[a.c] && CHARS[a.c].img);
/* parti : il vient de sortir à pied (*sort), sa place reste vide même si l'histoire ne l'a pas encore noté */
const vis = o => { const v = !o.if || !!o.if(); if (o.parti && !v) o.parti = 0; return v && !o.parti; };
async function say(code, text) {
  const c = CHARS[code]; if (!c) throw new Error('personnage inconnu: ' + code + ' / ' + text);
  const actor = code === 'G' || code === 'N' ? null : actorOf(code);
  const nom = nomLocuteur(code, text, actor);
  G.log.push([nom, text]); if (G.log.length > 400) G.log.shift(); if (code !== 'G') G.pnj = code;
  if (G.onSay) G.onSay(code, text);
  if (G.fast || G.skip) return;
  const parts = splitText(text);
  for (const [i, p] of parts.entries()) {
    if (G.skip) break; const enreg = voixJoue(code, p); if (parts[i + 1]) voixPrete(code, parts[i + 1]);
    G.talk = { code, text: p, t0: G.time, actor, nom };
    const dit = await enreg; if (!G.skip && dit !== 'clic' && (!dit || G.opts.manuel)) await waitSkippable(G.opts.manuel ? 1e8 : Math.max(1550, 950 + p.length * 58) / G.opts.speed);
    G.talk = null;
    if (!G.skip) await wait(150);
  }
}
function splitText(t) { if (t.length <= 170) return [t]; const out = []; let cur = ''; for (const s of t.match(/[^.!?…]+[.!?…»"\s]*/g) || [t]) { if ((cur + s).length > 170 && cur) { out.push(cur.trim()); cur = s; } else cur += s; } if (cur.trim()) out.push(cur.trim()); return out; }

/* Mini-langage de dialogue: "CODE: texte" par ligne, "*commande args" pour la mise en scène */
async function D(src) { if (typeof src === 'string') filmGestes(src);
  const L = String(src).split('\n').map(l => l.trim()).filter(Boolean);
  for (const [i, line] of L.entries()) {
    const apres = L.slice(i + 1).find(l => l[0] !== '*'); if (apres && voixOn()) { const m = apres.match(/^([A-Z][A-Z0-9]{0,5}): ?(.*)$/); setTimeout(() => voixPrete(...m ? [m[1], splitText(m[2])[0]] : ['G', splitText(apres)[0]]), 30); }
    if (line[0] === '*') { const [cmd, ...a] = line.slice(1).split(' '); const v = a.join(' ');
      if (cmd === 'sfx') sfx(v); else if (cmd === 'wait') await wait(+v); else if (cmd === 'shake') shake(+v || 14); else if (cmd === 'pose') { if (!(v === 'reach' && G.tenu && G.tenu.mode === 'main')) G.hero.pose = v ? HEADLESS ? v : geste1(v) : null; } else if (cmd === 'face') G.hero.dir = v; else if (cmd === 'set') F[v] = 1; else if (cmd === 'give') { if (a[1] !== '-') await avantGain(a[0]); give(a[0]); } else if (cmd === 'lose') { await avantPerte(a); lose(...a); } else if (cmd === 'music') music(v); else if (cmd === 'walk') await walkTo(+a[0], +a[1], a[2]); else if (cmd === 'geste') geste(a[0], a[1]); else if (cmd === 'entre') await entre(a[0], +a[1], +a[2], a[3], a[4]); else if (cmd === 'sort') await sort(a[0], a[1], a[2]); else if (cmd === 'vers') await vers(a[0], +a[1], +a[2]); else if (cmd === 'cam') G.camFixe = a[0] === 'x' ? null : +a[0]; else if (cmd === 'pts') gagne(a[0], +a[1]); else if (cmd === 'ouvre') await ouvre(a[0], { max: +a[1] || 0 }); else if (cmd === 'referme') referme(); else if (cmd === 'enquete') await enquete(v); else if (cmd === 'plan') { if (G.art && !HEADLESS) { await filmPlan(G.art.name, v); G.art.plan = v; if (((SUITE[G.art.name] || {})[v] || [])[3]) G.art.t0 = G.time; } } else { const p = commandeScene(cmd, a, line); if (!p) throw new Error('commande inconnue ' + line); await p; }
      continue; }
    const m = line.match(/^([A-Z][A-Z0-9]{0,5}): ?(.*)$/);
    if (m && CHARS[m[1]]) await say(m[1], m[2]); else if (m && !/^(N|OK|PS|TV)$/.test(m[1])) throw new Error('code inconnu dans: ' + line); else await say('G', line);
  }
  G.hero.pose = null;
}
const g = t => say('G', t);
function shake(n) { G.shake = n || 14; sfx('boom'); }
async function run(h, key) {
  if (h == null) return false;
  if (typeof h === 'string') { await D(h); return true; }
  if (Array.isArray(h)) { const n = G.s.c[key] || 0; G.s.c[key] = Math.min(n + 1, h.length - 1); const v = h[Math.min(n, h.length - 1)]; return run(v, key + '_' + n); }
  await h(); return true;
}
/* choix multiple -> index */
function choose(opts) {
  if (G.fast || HEADLESS) { const q = G.answers; let i = -1; if (q.length) { i = opts.findIndex(o => o.toLowerCase().includes(String(q[0]).toLowerCase())); if (i >= 0) q.shift(); } if (i < 0 && G.expect) i = opts.indexOf(G.expect); if (i < 0) i = G.autoPick ? G.autoPick(opts) : opts.length - 1; G.onChoose && G.onChoose(opts, i); return Promise.resolve(i); }
  G.skip = false;
  return new Promise(r => { G.choosing = { opts, r }; UI.choices(opts, i => { G.choosing = null; UI.choices(null); r(i); }); });
}
/* arbre de dialogue persistant */
async function tree(id, nodes, o = {}) {
  nodes.forEach((n, i) => { if (n.k == null) n.k = i; }); // clés stables, même quand la version longue insère des répliques
  for (; ;) {
    const av = nodes.filter(n => { n._k = id + ':' + n.k; return (!n.if || n.if()) && (n.keep || n.end || !G.s.seen[n._k]); });
    if (!av.length) return;
    // Ne déplace que le choix affiché, les clés de sauvegarde restent celles de l'arbre.
    const priorite = av.findIndex(n => n.prioritaire);
    if (priorite > 0) av.unshift(av.splice(priorite, 1)[0]);
    if (av.length === 1 && av[0].end && o.auto) { return; }
    const i = await choose(av.map(n => n.q)); const n = av[i]; G.s.seen[n._k] = 1;
    if (!n.mute) await say('G', n.s || n.q);
    if (n.a) await run(n.a, n._k);
    if (n.do) { const r = await n.do(); if (r === 'end') return; }
    if (n.end) return;
  }
}

/* ---------- déplacements ---------- */
function inPoly(p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; }
function clampPoly(p, x, y) { if (!p || inPoly(p, x, y)) return [x, y]; let best = [x, y], bd = 1e12; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [ax, ay] = p[j], [bx, by] = p[i], dx = bx - ax, dy = by - ay; const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))); const px = ax + t * dx, py = ay + t * dy, d = (px - x) ** 2 + (py - y) ** 2; if (d < bd) { bd = d; best = [px, py]; } } return best; }
/* Hauteur à l'écran d'Indy debout (1,87 m, chapeau compris) quand ses pieds sont à y : la seule source de taille du jeu, pour les salles comme pour les épreuves.
   sc = [y0, h0, y1, h1], droite calée sur les repères mesurés du décor (tests/reperes.py). La taille ne se fige jamais dans la zone de marche ; le garde-fou ne sert qu'aux poses hors du sol (échelle, estrade, saut). */
const bornesH = new WeakMap();
function depthH(y, r = G.room) {
  const s = r && r.sc || [700, 300, 880, 430], u = v => (v - s[0]) / (s[2] - s[0]); let b = r && bornesH.get(r);
  if (!b || b.w !== r.walk) { const Y = (r && r.walk || []).map(p => p[1]); b = { w: r && r.walk, a: Math.min(-.3, ...Y.map(u)), z: Math.max(1.45, ...Y.map(u)) }; if (r) bornesH.set(r, b); }
  return s[1] + (s[3] - s[1]) * Math.max(b.a, Math.min(b.z, u(y)));
}
const horizonDe = r => { const s = r.sc || [700, 300, 880, 430]; return s[0] - s[1] * (s[2] - s[0]) / (s[3] - s[1]); };
const roomOfBg = bg => (G.room && G.room.bg === bg ? G.room : Object.values(ROOMS).find(r => r.bg === bg) || null);   // la salle à qui appartient un décor
/* Ce qui barre la route : les meubles posés dans la zone de marche (OBS, dans lieux.js) et les pieds des personnages debout. */
const OBS = {};
/* Un meuble tient au large la largeur des pieds du héros : on compare des points, mais il n'en est pas un. */
const PIEDS = 34, AULARGE = new WeakMap();
function auLarge(p) {
  let q = AULARGE.get(p); if (q) return q; const X = p.map(a => a[0]), a = Math.min(...X), b = Math.max(...X), d = Math.max(20, (b - a) / 4);
  q = p.map(([x, y]) => [x + PIEDS * Math.max(-1, Math.min(1, (x - (a + b) / 2) / d)), y]); AULARGE.set(p, q); return q;
}
function pied(a) {
  const c = CHARS[a.c] || {}; if (Array.isArray(a.pied)) { const [x0, y0, x1, y1] = a.pied; return [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; }
  if (a.pied === 0 || a.va || a.z || a.behind || a.deco || a.holo || c.holo || c.float) return null;
  const rx = Math.max(48, Math.min(105, actorRect(a)[2] * .36 + 18)), ry = 15, y = a.y - 2; return [[-1, -.4], [-.6, -1], [.6, -1], [1, -.4], [1, .4], [.6, 1], [-.6, 1], [-1, .4]].map(q => [a.x + q[0] * rx, y + q[1] * ry]);
}
function obstacles() {
  const r = G.room, o = []; if (!r || r.noHero || r.float) return o; for (const q of [...(OBS[r.bg] || []), ...(r.obs || [])]) if (!q.si || q.si()) o.push(auLarge(q.p || q));
  for (const src of [r.actors, G.tmpActors]) for (const k in src) if (vis(src[k])) { const p = pied(src[k]); if (p) o.push(p); } return o;
}
const barre = (O, x, y) => O.some(p => inPoly(p, x, y));
const dedans = (Z, x, y) => { if (inPoly(Z, x, y)) return true; const [a, b] = clampPoly(Z, x, y); return (a - x) ** 2 + (b - y) ** 2 < 4; };
/* La zone de marche en damier : une case est libre si un pied peut s'y poser. Gardée en mémoire tant que rien ne change dans la pièce. */
let damier = null;
function grille() {
  const Z = G.room.walk, O = obstacles(), cle = G.room.id + Z.join() + '|' + O.map(p => p.join()).join('|'); if (damier && damier.cle === cle) return damier;
  const X = Z.map(q => q[0]), Y = Z.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), nx = Math.ceil((Math.max(...X) - x0) / 12) + 1, ny = Math.ceil((Math.max(...Y) - y0) / 5) + 1, dx = (Math.max(...X) - x0) / (nx - 1), dy = (Math.max(...Y) - y0) / (ny - 1 || 1), ok = new Uint8Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * dx, y = y0 + j * dy; if (dedans(Z, x, y) && !barre(O, x, y)) ok[j * nx + i] = 1; }
  return damier = { cle, Z, O, x0, y0, nx, ny, dx, dy, ok, pt: k => [x0 + (k % nx) * dx, y0 + Math.floor(k / nx) * dy] };
}
const ECY = 1.33; // on avance moins vite en profondeur
function caseProche(D, x, y, permis) { let b = -1, bd = 1e12; for (let k = 0; k < D.ok.length; k++) if (D.ok[k] && (!permis || permis[k])) { const q = D.pt(k), d = (q[0] - x) ** 2 + ((q[1] - y) * ECY) ** 2; if (d < bd) { bd = d; b = k; } } return b; }
/* le point libre le plus proche de celui qu'on demande */
function place(x, y) { const D = grille();[x, y] = clampPoly(D.Z, x, y); if (!barre(D.O, x, y)) return [x, y]; const k = caseProche(D, x, y); return k < 0 ? [x, y] : D.pt(k); }
function vueLibre(D, a, b) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6); for (let i = 1; i < n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n; if (barre(D.O, x, y) || !dedans(D.Z, x, y)) return false; } return true; }
/* le chemin le plus court qui contourne tout ; si le but est inaccessible, on s'arrête au plus près */
function trajet(xa, ya, xb, yb) {
  const D = grille(), but = place(xb, yb), dep = [xa, ya], coince = barre(D.O, xa, ya) || !dedans(D.Z, xa, ya); if (!coince && vueLibre(D, dep, but)) return [but];
  const s = caseProche(D, xa, ya), t = caseProche(D, but[0], but[1]); if (s < 0 || t < 0) return [but];
  const N = D.ok.length, g = new Float32Array(N).fill(1e9), de = new Int32Array(N).fill(-1), vu = new Uint8Array(N), T = D.pt(t), h = k => { const q = D.pt(k); return Math.hypot(q[0] - T[0], (q[1] - T[1]) * ECY); }, tas = [[h(s), s]]; g[s] = 0;
  const pousse = e => { let i = tas.push(e) - 1; while (i) { const p = i - 1 >> 1; if (tas[p][0] <= e[0]) break; tas[i] = tas[p]; i = p; } tas[i] = e; };
  const tire = () => { const r = tas[0], e = tas.pop(), n = tas.length; if (n) { let i = 0; for (; ;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && tas[c + 1][0] < tas[c][0]) c++; if (tas[c][0] >= e[0]) break; tas[i] = tas[c]; i = c; } tas[i] = e; } return r; };
  while (tas.length) { const k = tire()[1]; if (vu[k]) continue; vu[k] = 1; if (k === t) break; const i = k % D.nx, j = Math.floor(k / D.nx); for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const a = i + u, b = j + v, m = b * D.nx + a; if (a < 0 || b < 0 || a >= D.nx || b >= D.ny || !D.ok[m] || vu[m]) continue; const c = g[k] + Math.hypot(u * D.dx, v * D.dy * ECY); if (c < g[m]) { g[m] = c; de[m] = k; pousse([c + h(m), m]); } } }
  let f = t, fin = but; if (!vu[t]) { f = caseProche(D, but[0], but[1], vu); fin = D.pt(f); }
  const L = [fin]; for (let k = f; k >= 0; k = de[k]) L.push(D.pt(k)); if (!coince) L.push(dep); L.reverse();
  const out = coince ? [L[0]] : []; let i = 0; while (i < L.length - 1) { let j = L.length - 1; while (j > i + 1 && !vueLibre(D, L[i], L[j])) j--; out.push(L[j]); i = j; } return out;
}
function walkTo(x, y, dir, force) {
  const h = G.hero; if (G.room.noHero) return Promise.resolve(true); const vite = G.fast || G.skip;
  const L = force || G.room.float ? [force ? [x, y] : clampPoly(G.room.walk, x, y)] : vite ? [place(x, y)] : trajet(h.x, h.y, x, y), fin = L[L.length - 1];
  if (h.walk) { h.walk.r(false); h.walk = null; }
  if (vite || Math.hypot(fin[0] - h.x, fin[1] - h.y) < 6) { [h.x, h.y] = fin; if (dir) h.dir = dir; return Promise.resolve(true); }
  return new Promise(r => { h.walk = { L, i: 0, x: L[0][0], y: L[0][1], dir, r }; h.pose = null; capDe(h, h.walk); });
}
/* de quel côté il regarde en marchant : un petit détour autour d'un meuble ne le fait pas pivoter */
function capDe(h, w) { const dx = w.x - h.x, dy = w.y - h.y, cote = Math.abs(dx) * 1.25 > Math.abs(dy); if (cote) { if (Math.abs(dx) > 14 || !w.i) h.dir = dx > 0 ? 'r' : 'l'; } else if (w.L.length === 1 || Math.abs(dy) > 60) h.dir = dy > 0 ? 'f' : 'b'; }
function tickHero(dt) {
  const h = G.hero, w = h.walk; if (!w) { if (h.run && !(G.time - h.drive < .1)) h.run = false; return; } if (G.skip) { [h.x, h.y] = w.L[w.L.length - 1]; w.i = w.L.length - 1; w.x = h.x; w.y = h.y; }
  let v = depthH(h.y) * 1.12 * dt * (h.run ? 1.9 : 1);
  for (; ;) {
    const dx = w.x - h.x, dy = w.y - h.y, d = Math.hypot(dx, dy), k = Math.abs(dy) > Math.abs(dx) * 1.3 ? .75 : 1;
    if (d > v * k && d >= 2) { h.x += dx / d * v * k; h.y += dy / d * v * k; break; }
    h.x = w.x; h.y = w.y; v = Math.max(0, v - d / k);
    if (++w.i >= w.L.length) { h.walk = null; h.run = false; if (w.dir) h.dir = w.dir; else if (h.dir === 'b') h.dir = 'f'; w.r(true); return; }
    [w.x, w.y] = w.L[w.i]; capDe(h, w);
  }
  pasHeros(h, dt, h.run);
}
function stopWalk() { const w = G.hero.walk; if (w) { G.hero.walk = null; G.hero.run = false; w.r(false); } }
/* en direct, il glisse le long de ce qu'il touche */
function glisse(x, y, vx, vy) {
  const Z = G.room.walk, O = obstacles(), p = clampPoly(Z, x + vx, y + vy); if (!barre(O, ...p) || barre(O, x, y)) return p;
  for (const a of [.35, -.35, .7, -.7, 1.05, -1.05, 1.3, -1.3]) { const c = Math.cos(a), s = Math.sin(a), q = clampPoly(Z, x + vx * c - vy * s, y + vx * s + vy * c); if (!barre(O, ...q)) return q; } return [x, y];
}
function drive(vx, vy, dt, run) { // déplacement direct : stick ou flèches
  const h = G.hero; if (!G.room || G.room.noHero || G.room.float) return; stopWalk(); const v = depthH(h.y) * 1.12 * dt * (run ? 1.9 : 1), [x, y] = glisse(h.x, h.y, vx * v, vy * v * .75), bouge = Math.hypot(x - h.x, y - h.y) > v * .12;
  h.x = x; h.y = y; h.pose = null; h.dir = Math.abs(vx) * 1.25 > Math.abs(vy) ? (vx > 0 ? 'r' : 'l') : (vy > 0 ? 'f' : 'b'); h.run = !!run; if (!bouge) return; // bloqué : il ne marche pas sur place
  h.drive = G.time; pasHeros(h, dt, run);
}
function faceTo(x) { const h = G.hero; if (Math.abs(x - h.x) > 30) h.dir = x > h.x ? 'r' : 'l'; }

/* ---------- pièces ---------- */
function roomImgs(r) { const n = r.bg ? [r.bg, ...(r.bgs || [])] : []; for (const k in r.actors) { const c = CHARS[r.actors[k].c]; if (c && c.img) n.push(...sheetNames(aimg(r.actors[k])), ...(r.actors[k].also || []).flatMap(sheetNames)); } for (const k in r.props) if (r.props[k].img) n.push(r.props[k].img); for (const f of r.fg || []) if (f.img) n.push(f.img); return n; }
let fonduN = 0, finArt = 0;   // un nouveau fondu remplace celui qui est en cours
async function fade(to, ms = 260) { clearTimeout(finArt); const n = ++fonduN; if (G.fast || G.skip || HEADLESS || G.fadeA === to) { G.fadeA = to; return; } const a = G.fadeA, t0 = performance.now(); await new Promise(r => { (function f() { if (n !== fonduN) return r(); const t = Math.min(1, (performance.now() - t0) / ms); G.fadeA = a + (to - a) * t; t < 1 ? setTimeout(f, 14) : r(); })(); }); }
async function go(id, entry, options = {}) {
  const r = ROOMS[id]; if (!r) throw new Error('piece inconnue ' + id);
  const q = preparerRaccord(r, entry, options), from = q.de;
  if (q.seuil && !q.rapide) await porteSortie(q.seuil);
  await fade(1); G.tmpActors = {}; G.talk = null; sceneVide(); for (const k in r.actors) { r.actors[k].parti = 0; if (r.actors[k].ko?.t != null) r.actors[k].ko = null; }
  remettreAuSol(r);
  if (!HEADLESS) { const at = setTimeout(() => UI.loading(true), 350); filmPiece(r); await loadAll([...HEROIMGS.flatMap(sheetNames), ...roomImgs(r), ...feuillesKO(r, 1)]); loadAll(feuillesKO(r)); await tenuePrete(r); clearTimeout(at); UI.loading(false); }
  if (!q.reprise) G.s.last = from;
  G.s.room = id; G.room = r; if (r.ch != null) G.s.act = r.ch;
  let e = entry; if (!Array.isArray(e)) { const E = r.entry || {}; e = E[entry || from] || E.def || [960, 830, 'f']; }
  const h = G.hero; h.walk = null; h.pose = null; h.hidden = false; [h.x, h.y] = r.noHero || r.float || !r.walk ? e : place(e[0], e[1]); h.dir = e[2] || 'f';
  const premiere = !q.reprise && r.first && !G.s.seen['room:' + id];
  if (premiere && r.attente) for (const k of r.attente) r.actors[k].parti = 1;
  if (options.installe) await options.installe();
  if (q.reprise && options.places) installerPlaces(options.places);
  else ecarte(h.x, h.y, null, 1);
  G.camFixe = null; G.cam = camTarget();
  porteEntree(q.direct && !q.rapide); G.hover = null; UI.sentence(); if (r.music) music(typeof r.music === 'function' ? r.music() : r.music); ambiance(r.amb); fxInit(r); UI.show(!r.noUI);
  if (!HEADLESS && !vieLente) vieN = vieMoy = 0; // le chargement ne compte pas dans la mesure de vitesse
  const avancee = franchirSeuil(q);
  situer(q);
  const decouverte = premiere && !q.reprise && !r.noHero && !G.noir && !presse();
  await fade(0, decouverte ? 480 : 260);
  if (avancee) await avancee();
  if (decouverte && r.first) await waitSkippable(850);
  if (premiere) { G.s.seen['room:' + id] = 1; await run(r.first, 'f:' + id); }
  if (!q.reprise && G.s.room === id && r.enter) await run(r.enter, 'e:' + id);
}
const roomW = () => (G.room && G.room.w) || W;
const camTarget = () => Math.max(0, Math.min(roomW() - W, (G.camFixe != null ? G.camFixe : G.talk && G.talk.actor && Math.abs(G.talk.actor.x - G.hero.x) < 1500 ? (G.hero.x + G.talk.actor.x) / 2 : G.hero.x) - W / 2));

/* ---------- actions ---------- */
const pick1 = a => a[Math.floor(Math.random() * a.length)];
/* Personne ne se tient à la place d'un autre : deux silhouettes se confondent à moins de .3 taille de côté et .2 en profondeur. colle: 1 = contact voulu (derrière un guichet, porté…) */
const confondu = (x, y, o) => { const c = CHARS[o.c] || {}, h = depthH(y); return vis(o) && !(o.colle || o.va || o.z || o.behind || o.deco || o.holo || c.holo || c.float) && Math.abs(o.x - x) < h * .3 && Math.abs(o.y - y) < h * .2; };
const voisins = (x, y, sauf) => [G.room.actors, G.tmpActors].flatMap(s => Object.values(s || {})).filter(o => o !== sauf && confondu(x, y, o));
/* pour parler à quelqu'un : le côté le plus proche, ou l'autre si un meuble ou quelqu'un l'occupe */
function coteLibre(t, donne) {   // donne : il vient lui tendre ou lui prendre quelque chose, à un bras de distance
  const s0 = t.x > G.hero.x ? -1 : 1, d = depthH(t.y) * (donne && !HEADLESS && filmPret(habit(), 'donne') ? .53 : .7), L = [[s0, 1], [-s0, 1], [s0, 1.35], [-s0, 1.35]].map(([s, k]) => [t.x + s * d * k, t.y + 14, s < 0 ? 'r' : 'l']); if (!G.room.walk || G.room.noHero) return L[0];
  const N = L.map(([x, y], i) => { const p = place(x, y); return [Math.hypot(p[0] - x, p[1] - y) + (voisins(p[0], p[1], t).length ? 200 : 0), i]; });   // le déplacement qu'un meuble ou un mur lui impose
  return L[(N.find(n => n[0] < 8) || N.sort((a, b) => a[0] - b[0] || a[1] - b[1])[0])[1]];
}
/* celui qui se tient là où Indy vient travailler fait un pas de côté */
function ecarte(x, y, t, arrivee) {
  if (!G.room.walk || G.room.noHero || G.room.float) return null; const [X, Y] = place(x, y), P = [];
  for (const o of voisins(X, Y, t)) {
    const d = Object.getOwnPropertyDescriptor(o, 'x'); if (o.ko || o.at || o.fixe || o.reste || o.pose || o.pied === 0 || d && d.get || !arrivee && !filmA(aimg(o), 'm')) continue; const h = depthH(Y), s = o.x < X ? -1 : 1;
    for (const k of [s * .42, -s * .42, s * .6, -s * .6]) { const x2 = X + k * h, q = place(x2, o.y); if (x2 < 90 || x2 > roomW() - 90 || Math.hypot(q[0] - x2, q[1] - o.y) > 30 || voisins(q[0], q[1], o).length) continue; if (arrivee || presse()) { [o.x, o.y] = q; o.flip = o.x > X; } else P.push(suit(o, route(o, q[0], q[1])).then(() => { o.flip = o.x > X; })); break; }
  }
  return P.length ? Promise.all(P) : null;
}
const targetAt = t => { if (t.at) return t.at; if (t.isActor) return coteLibre(t, G.lastAct && G.lastAct[2] && G.lastAct[1] === t.id); const r = rectOf(t); return r ? [r[0] + r[2] / 2, r[1] + r[3] + 20, 'b'] : null; };
function rectOf(t) { if (t.isActor) return actorRect(t); if (t.r) return t.r; if (t.isProp) { const i = img(t.img), h = t.h || t.w * i.height / i.width, w = t.w || t.h * i.width / i.height; return [t.x - w / 2, t.y - h, w, h]; } if (t.p) { const xs = t.p.map(q => q[0]), ys = t.p.map(q => q[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; } return null; }
const nameOf = t => typeof t.n === 'function' ? t.n() : t.n || (t.c && CHARS[t.c].n) || t.id;
/* Les actions possibles sur une cible, dans l'ordre : [clic gauche, clic droit].
   Quand une cible en a plusieurs (prendre, utiliser…), le clic gauche passe à celle qu'on a le moins faite. */
const ACTIFS = ['talk', 'use', 'open', 'take', 'push', 'pull', 'close', 'give'];
const isItem = t => ITEMS[t.id] === t;
const cle = (t, v) => 'a:' + (isItem(t) ? 'inv' : G.s.room) + '.' + t.id + '.' + v;
const fois = (t, v) => G.s.seen[cle(t, v)] || 0;
function actes(t) {
  if (t.exit) return t.look != null ? ['go', 'look'] : ['go'];
  const P = typeof penseeBrute === 'function' ? penseeBrute(t) : null; let L = P && typeof P === 'object' ? Object.keys(P).filter(v => v !== 'look' || P._look) : ACTIFS.filter(v => t[v] != null); L = L.filter(v => v[0] !== '_' && t[v] != null);
  const R = t.look != null && !L.includes('look') ? ['look'] : []; if (!L.length) return R;
  const n = L.map(v => fois(t, v)), m = Math.min(...n); return [L[n.indexOf(m)], ...R];
}
function perform(verb, t, item, o) { if (G.busy) return Promise.resolve(); return G.cur = perform1(verb, t, item, o); }
async function perform1(verb, t, item, o) {
  G.busy = true; G.skip = false; G.sortieRapide = !!o?.vite; G.top = true; UI.busy(true); G.lastAct = [verb, t && t.id, item]; G.pnj = t && t.isActor ? t.c : null;
  try { const at = o && o.vite && targetAt(t); if (at && !G.room.noHero) { stopWalk(); [G.hero.x, G.hero.y] = place(at[0], at[1]); } await perform2(verb, t, item); } catch (e) { console.error(e); if (G.onError) G.onError(e); else toast('Erreur : ' + e.message); }
  G.sortieRapide = false; G.busy = false; G.approach = false; G.skip = false; G.hero.pose = null; if (G.noir) await jour(); if (SCENE.zoom && SCENE.zoom.b) cadreVers(null, 500); SCENE.corde = SCENE.appel = null; UI.busy(false); UI.sentence(); autosave();
}
async function perform2(verb, t, item) {
  const obj = isItem(t), key = (obj ? 'inv' : G.s.room) + '.' + t.id + '.' + verb, top = G.top; G.top = false;
  // regarder se fait de loin, sauf si le regard fouille, ouvre ou lit quelque chose (near) : tout le reste demande d'y aller
  if (!obj && !(verb === 'look' && !t.near)) { const at = targetAt(t); if (at) { G.approach = top; const e = ecarte(at[0], at[1], t), ok = await walkTo(at[0], at[1], at[2]); G.approach = false; if (e) await e; if (!ok) return; } } else if (!obj) { const r = rectOf(t); if (r) faceTo(r[0] + r[2] / 2); }
  if (item) {
    if (item === 'fouet' && !obj) { const r = rectOf(t); if (r) faceTo(r[0] + r[2] / 2); if (t.on && t.on.fouet) await claque(); }
    if (obj) { const c = COMBOS[item + '+' + t.id]; if (c) return run(c, key + item); return g(pick1(FAIL.combo)); }
    const on = t.on || {}; if (on[item]) { if (!obj && item !== 'fouet') await gesteHero('use', t); return run(on[item], key + item); } if (on['*']) return run(on['*'], key + '*');
    if (item === 'fouet') return g(pick1(FAIL.fouet)); if (t.isActor) return g(pick1(FAIL.giveActor).replace('%n', Maj(nameOf(t))));
    return g(pick1(FAIL.useWith));
  }
  if (top) { const k = cle(t, verb); G.s.seen[k] = (G.s.seen[k] || 0) + 1; }
  if (t.exit && ['use', 'open', 'go'].includes(verb)) {
    G.sortie = t;
    try {
      const x = typeof t.exit === 'function' ? await t.exit() : t.exit;
      if (x) { if (t.son !== 0) sfx(t.son || 'pas'); await go(x); }
    } finally { G.sortie = null; }
    return;
  }
  if (verb === 'go') return;
  const h = t[verb];
  if (h != null) { if (!obj && verb !== 'look' && verb !== 'talk') await gesteHero(verb, t); await run(h, key); return; }
  if (t.isActor && FAIL[verb + 'Actor']) return g(pick1(FAIL[verb + 'Actor']));
  return g(pick1(FAIL[verb] || FAIL.use));
}
const FAIL = {
  look: ["Rien que je puisse dater.", "J'ai vu plus étrange. J'ai vu bien moins utile aussi."],
  take: ["Ça a sa place ici. Pas dans ma sacoche.", "Un archéologue ne ramasse pas tout. Il choisit ce qui va lui causer des ennuis.", "Trop lourd, trop fixé, ou trop surveillé. Souvent les trois.", "Marcus me demanderait un reçu.", "Non. J'ai promis au doyen de voyager léger."],
  use: ["Je ne vois pas ce que ça changerait.", "J'ai déjà essayé ce genre de chose à Louxor. J'ai perdu un sourcil.", "Pas comme ça.", "Mes mains sont d'accord. Ma tête, non.", "Dans un autre pays, peut-être."],
  open: ["Ça ne s'ouvre pas. Pas pour moi, en tout cas.", "Fermé. Je pourrais insister, mais on m'entendrait."],
  close: ["C'est très bien ouvert.", "Laissons-nous une sortie."],
  push: ["Ça ne bouge pas. Mon dos, un peu.", "J'ai poussé des portes de temple plus coopératives."],
  pull: ["Ça tient bon.", "Rien. Tant mieux : en général, quand je tire sur quelque chose, le plafond descend."],
  talk: ["Le silence est une réponse. Pas la plus instructive.", "Je parle déjà assez tout seul."],
  give: ["Je ne vois pas à qui le donner."],
  combo: ["Ces deux-là ne vont pas ensemble.", "Je bricole, je ne fais pas de miracles.", "Non. Même avec de la ficelle.", "J'aurais deux objets cassés au lieu de deux objets.", "Leïla trouverait peut-être un moyen. Moi, non."],
  useWith: ["Pas avec ça.", "Ça ne donnerait rien, sauf une facture.", "J'ai beau chercher, je ne vois pas le rapport.", "Mauvais outil. Ou mauvais siècle.", "Il y a mieux à faire avec ça."],
  giveActor: ["%n n'en a pas l'usage.", "%n regarde l'objet, puis moi. Je range.", "Je garde ça pour quelqu'un que ça intéresse."],
  fouet: ["Le fouet, c'est pour quand la conversation a échoué.", "Rien à accrocher là-haut.", "Je ne vais pas fouetter ça. J'ai une réputation, même si elle est mauvaise.", "Pas ici. Il y a des choses fragiles, dont moi."],
  takeActor: ["Je ne collectionne pas les gens."], pushActor: ["Pas encore."], pullActor: ["Restons polis."], useActor: ["Je préfère demander."], openActor: ["Je suis docteur, mais pas celui-là."], closeActor: ["Si seulement."], talkActor: ["Nous avons fait le tour."],
};

/* ---------- sauvegarde ---------- */
const LS = { get(k) { try { return JSON.parse(localStorage.getItem('treizieme.' + k)); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('treizieme.' + k, JSON.stringify(v)); } catch (e) { } }, del(k) { try { localStorage.removeItem('treizieme.' + k); } catch (e) { } } };
function snapshot() { const s = JSON.parse(JSON.stringify(G.s)); s.x = G.hero.x; s.y = G.hero.y; s.dir = G.hero.dir; s.places = positionsSalle(); s.dialogues = G.log.slice(-80); s.date = Date.now(); s.label = ((CH[s.act] && CH[s.act].titre) || 'Prologue') + ' — ' + ((G.room && G.room.name) || '?'); return s; }
function autosave() { if (HEADLESS || G.fast || !G.s || !G.s.room || G.ended) return; LS.set('auto', snapshot()); }
async function loadState(s) {
  G.ended = false; G.started = true; G.s = JSON.parse(JSON.stringify(s));
  G.art = G.card = G.talk = null; UI.title(false); reprendrePlaces();
  delete G.s.places;
  G.log = Array.isArray(s.dialogues) ? s.dialogues.filter(x => Array.isArray(x) && typeof x[1] === 'string').slice(-80) : [];
  delete G.s.dialogues;
  G.s.nv = G.s.nv || []; G.s.mode = G.s.mode || 'c'; UI.inv();
  G.busy = true; UI.busy(true); G.skip = false;
  G.s.seen['room:' + s.room] = 1;
  // Anciennes parties, la fenêtre du musée avait le même nom.
  if (s.room === 'lis_toits') F.lis_fenetre = F.lis_radio ? 1 : 0;
  try {
    await go(s.room, [s.x, s.y, s.dir], { reprise: true, places: s.places });
  } finally { G.busy = false; UI.busy(false); }
}

/* ---------- mise en scène ---------- */
async function art(name, script) { if (!HEADLESS) { await fade(1); const P = SUITE[name]; await Promise.all([loadAll([name, ...(P ? Object.values(P).map(q => q[2]).filter(q => q && monte(q)) : [])]), suite(name) ? filmPlan(name) : filmAttend(name)]); } G.art = { name, t0: G.time, plan: 'a' }; UI.show(false); await fade(0); if (script) await D(script); await fade(1); G.art = null; UI.show(!(G.room && G.room.noUI)); if (HEADLESS) await fade(0); else finArt = setTimeout(() => fade(0), 30); }   // si un changement de lieu suit l'illustration, on reste dans le noir : l'ancien lieu ne reparaît pas
async function card(a, b, ms = 3400, c, motif) { await fade(1); G.card = { a, b, c, motif, t0: G.time }; UI.show(false); sfx('card'); await fade(0, 500); await waitSkippable(ms); await fade(1, 400); G.card = null; UI.show(true); }
function appear(id, a) { a.id = id; a.isActor = true; a.t0 = G.time; G.tmpActors[id] = a; const c = CHARS[a.c]; if (c && c.img && !HEADLESS) return loadAll(sheetNames(aimg(a))); }
/* il s'en va sans qu'on le voie partir : réservé à ce qui se passe hors de l'écran. À l'image, *sort, *tombe ou une porte (docs/GUIDE.md, § 9 ter) */
function vanish(id) { delete G.tmpActors[id]; }
function toast(t) { if (!HEADLESS) UI.toast(t); }

/* ================= RENDU ================= */
let cv, cx;
function actorRect(a) {
  const c = CHARS[a.c], base = aimg(a), m = frames(base); const hh = (a.h || depthH(a.y) * (c.h || 1)) * (m && m[0].k || 1);   // assis : moins haut
  if (!m) return [a.x - hh * .2, a.y - hh, hh * .4, hh];
  if (a.ko?.sol) {
    const sol = frames(base + '_sol')?.[0];
    if (sol) {
      const k = hh * sol.k / sol.h;
      const ancre = (a.ko.fl ?? a.flip) ? sol.ax : sol.w - sol.ax;
      return [a.x - ancre * k, a.y - sol.h * k, sol.w * k, sol.h * k];
    }
  }
  const f = m[0], w = hh * f.w / f.h; if (a.ko) return [a.x - hh * .42, a.y - hh * .64, hh * .84, hh * .64]; return [a.x - w / 2, a.y - hh, w, hh];
}
function shadow(x, y, w) { cx.save(); cx.translate(x, y); cx.scale(1, .2); const gr = cx.createRadialGradient(0, 0, 0, 0, 0, w); gr.addColorStop(0, 'rgba(0,0,10,.5)'); gr.addColorStop(1, 'rgba(0,0,10,0)'); cx.fillStyle = gr; cx.beginPath(); cx.arc(0, 0, w, 0, 7); cx.fill(); cx.restore(); }
/* le filtre d'une pièce (nuit, orage) touche aussi les personnages et les objets, un peu moins que le décor, pour qu'on les lise */
const teinteDuLieu = () => G.room.teinte || teinteSujets(G.room.filter) || (typeof TEINTES !== 'undefined' && TEINTES[G.room.bg]);   // la lumière du lieu sur les personnages et les objets
function teinteSujets(f) { return f ? f.replace(/brightness\(([\d.]+)\)/, (_, v) => `brightness(${Math.min(1, v * 1.4).toFixed(2)})`) : null; }
/* ombre de contact d'un objet posé dans la zone de marche ; ombre: 0 pour s'en passer, ombre: 1 pour l'imposer */
function ombreObjet(r) { const w = r[2] * .58, k = Math.min(.16, 15 / w); cx.save(); cx.translate(r[0] + r[2] / 2, r[1] + r[3] - 3); cx.scale(1, k); const g = cx.createRadialGradient(0, 0, w * .35, 0, 0, w); g.addColorStop(0, 'rgba(8,4,10,.55)'); g.addColorStop(1, 'rgba(8,4,10,0)'); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, w, 0, 7); cx.fill(); cx.restore(); }
/* effets d'ambiance */
let parts = [];
function fxInit(r) { parts = []; for (const f of r.fx || []) { if (f[0] === 'dust') for (let i = 0; i < (f[1] || 26); i++) parts.push({ k: 'dust', x: Math.random() * W, y: Math.random() * 850, v: .2 + Math.random() * .5, p: Math.random() * 9, c: f[2] || '255,235,190' }); if (f[0] === 'snow') for (let i = 0; i < 110; i++) parts.push({ k: 'snow', x: Math.random() * W, y: Math.random() * H, v: 40 + Math.random() * 90, s: 1.5 + Math.random() * 3.5, p: Math.random() * 9 }); if (f[0] === 'sand') for (let i = 0; i < 70; i++) parts.push({ k: 'sand', x: Math.random() * W, y: 500 + Math.random() * 400, v: 200 + Math.random() * 300 }); if (f[0] === 'steam') for (let i = 0; i < 9; i++) parts.push({ k: 'steam', x: f[1], y: f[2], x0: f[1], y0: f[2], a: i / 9, c: f[3] || '220,230,240' }); if (f[0] === 'ember') for (let i = 0; i < 16; i++) parts.push({ k: 'ember', x0: f[1], y0: f[2], a: i / 16, p: Math.random() * 9 }); } }
function drawFx(dt) {
  for (const f of G.room.fx || []) { if (f[0] === 'flick' || f[0] === 'glow') { const a = f[0] === 'glow' ? .16 + Math.sin(G.time * 2 + f[1]) * .05 : (Math.sin(G.time * 13 + f[1]) + Math.sin(G.time * 29)) > 1.55 ? 0 : .2; const gr = cx.createRadialGradient(f[1], f[2], 0, f[1], f[2], f[3]); gr.addColorStop(0, f[4]); gr.addColorStop(1, 'rgba(0,0,0,0)'); cx.globalCompositeOperation = 'lighter'; cx.globalAlpha = a; cx.fillStyle = gr; cx.fillRect(f[1] - f[3], f[2] - f[3], f[3] * 2, f[3] * 2); cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over'; } if (f[0] === 'static') { cx.globalAlpha = .5; for (let i = 0; i < 26; i++) { const v = Math.random() * 255 | 0; cx.fillStyle = `rgb(${v},${v},${v + 20})`; cx.fillRect(f[1] + Math.random() * f[3], f[2] + Math.random() * f[4], 12 + Math.random() * 30, 3); } cx.globalAlpha = 1; } }
  for (const p of parts) { if (p.k === 'dust') { p.p += dt; p.x += Math.sin(p.p * .4) * 14 * dt; p.y -= p.v * 9 * dt; if (p.y < -5) p.y = 850; cx.fillStyle = `rgba(${p.c},${.14 + .13 * Math.sin(p.p)})`; cx.beginPath(); cx.arc(p.x, p.y, 2.6, 0, 7); cx.fill(); } else if (p.k === 'snow') { p.p += dt; p.y += p.v * dt; p.x += Math.sin(p.p) * 24 * dt - 20 * dt; if (p.y > H) { p.y = -5; p.x = Math.random() * (W + 200); } cx.fillStyle = 'rgba(240,255,250,.75)'; cx.beginPath(); cx.arc(p.x, p.y, p.s, 0, 7); cx.fill(); } else if (p.k === 'sand') { p.x += p.v * dt; if (p.x > W) { p.x = -20; p.y = 500 + Math.random() * 400; } cx.fillStyle = 'rgba(255,205,130,.35)'; cx.fillRect(p.x, p.y, 22, 2); } else if (p.k === 'steam') { p.a += dt * .28; if (p.a > 1) p.a -= 1; const a = p.a; cx.fillStyle = `rgba(${p.c},${.16 * (1 - a) * Math.min(1, a * 6)})`; cx.beginPath(); cx.arc(p.x0 + Math.sin(a * 7 + p.x0) * 16 * a, p.y0 - a * 150, 8 + a * 30, 0, 7); cx.fill(); } else if (p.k === 'ember') { p.a += dt * .4; if (p.a > 1) { p.a -= 1; p.p = Math.random() * 9; } cx.fillStyle = `rgba(255,${150 + 80 * Math.sin(p.p) | 0},60,${1 - p.a})`; cx.fillRect(p.x0 + Math.sin(p.p + p.a * 6) * 34 * p.a, p.y0 - p.a * 190, 4, 4); } }
}
// Typographie réservée à l'affichage. Les prises et les sauvegardes utilisent le texte source.
function colle(t) {
  return String(t)
    .replace(/(\p{L})'(?=\p{L})/gu, '$1’')
    .replace(/\.{3}/g, '…')
    .replace(/ ([»?!:;…])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
    .replace(/(\d) h\b(?: (\d{2})\b)?/g, (s, n, m) => n + '\u00a0h' + (m ? '\u00a0' + m : ''))
    .replace(/(\d) (?=(?:min|kg|heures?)\b)/g, '$1\u00a0')
    .replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');
}
function wrap(t, mw) { const ws = colle(t).split(' '), L = []; let l = ''; for (const w of ws) { const n = l ? l + ' ' + w : w; if (cx.measureText(n).width > mw && l) { L.push(l); l = w; } else l = n; } if (l) L.push(l); return L; }
/* polices d'époque embarquées (assets/fonts, @font-face dans index.html) : Jost pour lire, Alfa Slab pour les titres, Special Elite pour ce qui est tapé ou écrit */
const FONT = 'Jost,"Trebuchet MS","Segoe UI",Verdana,sans-serif', FTITRE = '"Alfa Slab One","Rockwell Extra Bold",Rockwell,Georgia,serif', FPLUME = '"Special Elite",Georgia,serif', plumeF = (s, it) => `${it ? 'italic ' : ''}${(s * .87).toFixed(1)}px ${FPLUME}`;
if (!HEADLESS && document.fonts) for (const f of ['bold 30px Jost', '400 30px "Alfa Slab One"', '30px "Special Elite"']) document.fonts.load(f, 'Éà');
function drawTalk() {
  const t = G.talk; if (!t || G.lectureEcran) return; const c = CHARS[t.code], K = G.opts.txt || 1, FT = `bold ${Math.round(37 * K)}px ${FONT}`, FN = `bold ${Math.round(26 * Math.sqrt(K))}px ${FONT}`, plein = G.opts.fond ? '#0d0603' : null; cx.font = FT; cx.textAlign = 'center'; cx.lineJoin = 'round'; let x, y, mw = 760 * Math.min(1.35, K); const L0 = wrap(t.text, mw); const lh = 45 * K, hn = 74 + 6 * (K - 1);
  if (G.art || G.card || G.plan) { mw = 1500; let L = wrap(t.text, mw); if (L.length > 1) { const n = L.length, w = cx.measureText(t.text).width / n; for (let q = w + 10; q < mw; q += 40) { const M = wrap(t.text, q); if (M.length === n) { L = M; break; } } } const hh = L.length * lh + 70; cx.fillStyle = plein || 'rgba(20,10,5,.74)'; cx.fillRect(0, H - hh - 34, W, hh + 34); cx.font = FN; cx.fillStyle = c.col; cx.globalAlpha = .85; if (t.code !== 'N') cx.fillText(t.nom || c.n, W / 2, H - hh + 2); cx.globalAlpha = 1; cx.font = FT; y = H - hh + 48 + 34 * (K - 1); for (const l of L) { txt(l, W / 2, y, c.col); y += lh; } return; }
  if (t.code === 'N') { const L = wrap(t.text, 1300); const hh = L.length * lh + 34; cx.fillStyle = plein || 'rgba(20,10,5,.8)'; round(W / 2 - 700, 40, 1400, hh, 16); cx.fill(); y = 40 + 14 + 36 * K; for (const l of L) { txt(l, W / 2, y, c.col); y += lh; } return; }
  if (t.code !== 'G' && !t.actor) { const mw0 = 1300, L = wrap(t.text, mw0), hh = L.length * lh + hn; cx.fillStyle = plein || 'rgba(28,15,8,.88)'; round(W / 2 - 700, 40, 1400, hh, 16); cx.fill(); cx.strokeStyle = c.col; cx.lineWidth = 3; cx.stroke(); cx.font = FN; cx.fillStyle = c.col; cx.fillText(t.nom || c.n, W / 2, 76); cx.font = FT; y = 86 + 36 * K; for (const l of L) { txt(l, W / 2, y, c.col); y += lh; } return; }
  if (t.code === 'G') { x = G.hero.x - G.cam; y = G.hero.y - depthH(G.hero.y) - 26; } else { const r = actorRect(t.actor); x = r[0] + r[2] / 2 - G.cam; y = r[1] - 22; } [x, y] = versVue(x, y);
  let w = 0; for (const l of L0) w = Math.max(w, cx.measureText(l).width); // Un gros plan peut laisser le locuteur sous le cadre. Garder sa dernière ligne visible.
  y = Math.max(52 * K + (L0.length - 1) * lh, Math.min(y, H - 76 * K)); x = Math.max(w / 2 + 24, Math.min(W - w / 2 - (y - (L0.length - 1) * lh < 130 + 37 * K ? 116 : 24), x)); /* tout en haut, on laisse sa place au bouton du menu */ y -= (L0.length - 1) * lh; if (plein) { cx.fillStyle = plein; round(x - w / 2 - 20, y - 40 * K, w + 40, L0.length * lh + 12 * K, 14); cx.fill(); } for (const l of L0) { txt(l, x, y, c.col); y += lh; }
}
function txt(l, x, y, col) { cx.lineWidth = 9; cx.strokeStyle = 'rgba(18,9,4,.95)'; cx.strokeText(l, x, y); cx.fillStyle = col; cx.fillText(l, x, y); }
function round(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
let lastT = 0;
function frame(ts) {
  requestAnimationFrame(frame); const dt = Math.min(.05, (ts - lastT) / 1000 || 0); vieMesure(ts - lastT); lastT = ts; G.time += dt; if (UI.tick) UI.tick(dt); if (G.s && G.started) G.s.t += dt;
  cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalAlpha = 1; filmTick();
  if (G.card) { cx.fillStyle = '#120a06'; cx.fillRect(0, 0, W, H); cx.textAlign = 'center'; cx.font = 'bold 54px ' + FONT; txt(G.card.a, W / 2, 470, '#ffb347'); cx.font = 'bold 88px ' + FTITRE; const L = wrap(G.card.b, 1600); L.forEach((l, i) => txt(l, W / 2, 590 + i * 100, '#f6e3b4')); if (G.card.c) { cx.font = 'italic 32px ' + FONT; txt(G.card.c, W / 2, 640 + L.length * 100, '#cbb487'); } legendeChapitre(G.card, L.length); fadeDraw(); return; }
  if (G.plan) { G.plan(cx); fadeDraw(); return; }
  if (G.titre) { const im = decor('titre'); if (im.ok) { const k = 1.02 + .015 * Math.sin(G.time * .12); cx.drawImage(im, -W * (k - 1) / 2, -H * (k - 1) / 2, W * k, H * k); UI.vif(); } fadeDraw(); return; }
  if (G.art) { const pl = suite(G.art.name, G.art.plan), im = pl && suiteImage(G.art.name, G.art.plan) || decor(pl && pl[2] || G.art.name), t = Math.min(1, (G.time - G.art.t0) / 30), k = 1.03 + t * .1, p = anim() ? Math.sin((G.time - G.art.t0) * .16) : 0; if (im.ok) cx.drawImage(im, -W * (k - 1) * (.5 + .4 * p), -H * (k - 1) * .4, W * k, H * k); drawTalk(); fadeDraw(); return; }
  if (!G.room) { cx.fillStyle = '#120a06'; cx.fillRect(0, 0, W, H); fadeDraw(); return; }
  tickHero(dt); G.cam += (camTarget() - G.cam) * Math.min(1, dt * 4);
  cx.save(); if (G.shake > .3) { cx.translate((Math.random() - .5) * G.shake * 2, (Math.random() - .5) * G.shake * 2); G.shake *= Math.pow(.03, dt); }
  cx.translate(-G.cam, 0); appliqueVue(cx); const bg = decor(G.room.bg, G.room.filter); if (bg.ok) { cx.drawImage(bg, 0, 0, roomW(), H); } else { cx.fillStyle = '#223'; cx.fillRect(0, 0, W, H); }
  dessineBattants(cx); if (G.room.sol) G.room.sol(cx);   // retouche de lumière au sol, sous les personnages
  const ent = []; for (const k in G.room.props) { const p = G.room.props[k]; if (vis(p) && p.img) ent.push([p.z || p.y, () => { const i = img(p.img), r = rectOf(p); if (!i.ok) return; if (p.ombre !== 0 && (p.ombre || G.room.walk && inPoly(G.room.walk, p.x, p.y - 1))) ombreObjet(placeProp(r, p)); dessineProp(i, r, p); }]); }
  for (const src of [G.room.actors, G.tmpActors]) for (const k in src) { const a = src[k]; if (vis(a)) ent.push([a.z || a.y, () => drawActor(a)]); } ent.push([G.hero.z || G.hero.y, drawHero], ...sceneObjets()); for (const f of G.room.fg || []) if (f.img) ent.push([f.z, () => { const i = img(f.img); if (i.ok) cx.drawImage(i, f.x, f.y); }, 1]); else if (bg.ok) ent.push([f.z, () => { cx.save(); cx.beginPath(); for (const p of [f.p, ...(f.t || [])]) { p.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); } cx.clip('evenodd'); cx.drawImage(bg, 0, 0, roomW(), H); cx.restore(); }, 1]); const TE = teinteDuLieu(); if (TE) for (const e of ent) if (!e[2]) { const g = e[1]; e[1] = () => { cx.save(); cx.filter = TE; g(); cx.restore(); }; } ent.sort((a, b) => a[0] - b[0]); for (const e of ent) e[1]();
  if (G.room.draw) G.room.draw(cx); sceneDessus(cx); drawFx(dt); if (G.debug) debug();
  if (G.showHS && !G.busy) { for (const t of targets()) { const r = rectOf(t); cx.font = 'bold 24px ' + FONT; cx.textAlign = 'center'; cx.fillStyle = t.exit ? '#ffd24a' : '#7ff'; cx.beginPath(); cx.arc(r[0] + r[2] / 2, r[1] + r[3] / 2, G.tactile ? 16 : 9, 0, 7); cx.fill(); if (G.tactile) { cx.lineWidth = 4; cx.strokeStyle = "#271508"; cx.stroke(); continue; } const lg = cx.measureText(nameOf(t)).width / 2 + 14, mx = r[0] + r[2] / 2; txt(nameOf(t), mx < G.cam || mx > G.cam + W ? mx : Math.max(G.cam + lg, Math.min(G.cam + W - lg, mx)), r[1] + r[3] / 2 - 18, t.exit ? '#ffd24a' : '#bff'); } }
  cx.restore(); dessineLieu(cx); drawTalk(); fadeDraw();
}
/* vue d'atelier (tests/vue.py) : zone de marche en vert, obstacles en rouge, premiers plans en bleu, cibles nommées, silhouettes d'Indy à plusieurs profondeurs */
function debug() {
  const r = G.room, tr = (p, c, f) => { cx.beginPath(); p.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1])); cx.closePath(); if (f) { cx.fillStyle = f; cx.fill(); } cx.strokeStyle = c; cx.lineWidth = 3; cx.stroke(); }; cx.textAlign = 'left';
  if (r.walk) tr(r.walk, '#3f6', 'rgba(60,255,100,.13)'); for (const q of [...(OBS[r.bg] || []), ...(r.obs || [])]) if (!q.si || q.si()) tr(q.p || q, '#f33', 'rgba(255,40,40,.4)'); for (const f of r.fg || []) if (f.p) { tr(f.p, '#39f', 'rgba(40,120,255,.22)'); }
  for (const t of targets()) { const q = rectOf(t); if (!q) continue; cx.setLineDash([8, 6]); if (t.p) tr(t.p, t.exit ? '#fd3' : '#fff'); else tr([[q[0], q[1]], [q[0] + q[2], q[1]], [q[0] + q[2], q[1] + q[3]], [q[0], q[1] + q[3]]], t.exit ? '#fd3' : t.isActor ? '#f9f' : t.isProp ? '#fa4' : '#fff'); cx.setLineDash([]); cx.font = 'bold 21px sans-serif'; txt(t.id + (t.exit ? ' >' : ''), q[0] + 5, q[1] + 22, t.exit ? '#fd3' : '#fff'); const at = t.at; if (at) { cx.beginPath(); cx.arc(at[0], at[1], 6, 0, 7); cx.fillStyle = '#ff0'; cx.fill(); } }
  for (const k in r.entry || {}) { const e = r.entry[k]; txt('^' + k, e[0] - 20, e[1] + 22, '#6ff'); }
}
function fadeDraw() { if (G.fadeA > 0) { cx.globalAlpha = G.fadeA; cx.fillStyle = '#0b0604'; cx.fillRect(0, 0, W, H); cx.globalAlpha = 1; } }
function targets() { const o = []; if (!G.room) return o; for (const src of [G.room.actors, G.tmpActors]) for (const k in src) if (vis(src[k]) && !src[k].deco && (src !== G.tmpActors || actes(src[k]).length)) o.push(src[k]); for (const k in G.room.props) if (vis(G.room.props[k]) && G.room.props[k].n) o.push(G.room.props[k]); for (const k in G.room.hs) if (vis(G.room.hs[k])) o.push(G.room.hs[k]); return o; }
function hit(x, y) { x += G.cam; let best = null, ba = 1e12; for (const t of targets()) { const r = rectOf(t); if (!r) continue; const mx = t.isProp ? Math.max(0, 48 - r[2]) / 2 : 0, my = t.isProp ? Math.max(0, 48 - r[3]) / 2 : 0; let ok = t.p ? inPoly(t.p, x, y) : x >= r[0] - mx && x <= r[0] + r[2] + mx && y >= r[1] - my && y <= r[1] + r[3] + my; /* un petit objet garde sa vraie taille, mais au moins 48 px à cliquer */ if (!ok) continue; const a = r[2] * r[3] * (t.isActor ? .55 : t.isProp ? .3 : 1) * (t.pri || 1); if (a < ba) { ba = a; best = t; } } return best; }

/* ================= INTERFACE (branchée par interface.js) ================= */
let UI = { inv() { }, sentence() { }, choices() { }, busy() { }, show() { }, loading() { }, title() { }, toast() { }, fly() { }, muet() { }, vif() { } };
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { G, F, ROOMS, ITEMS, CHARS, COMBOS, HINTS, FAIL, VIE, CH, OBS, actes, targets, trajet, place, inPoly, obstacles, depthH });
