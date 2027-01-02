'use strict';
CH.forEach((c, n) => { if (!c) return; c.xy = VILLES[c.ville] || c.xy; const t = TRAJETS[n]; if (t) { c.par = t[0]; c.via = t[1]; } });
async function startGame(mode) { G.ended = false; G.log = []; G.s = newState(); G.s.mode = mode || 'c'; G.started = true; G.held = null; UI.inv(); G.busy = true; UI.busy(true); try { await depart(0); } catch (e) { console.error(e); if (G.onError) G.onError(e); G.plan = G.art = G.card = null; UI.show(true); } G.busy = false; G.skip = false; UI.busy(false); UI.sentence(); autosave(); }
if (!HEADLESS) addEventListener('DOMContentLoaded', () => {
  const o = LS.get('opts'); if (o) Object.assign(G.opts, o); for (const e of ['pointerdown', 'keydown']) addEventListener(e, audioStart, { capture: true });
  UI.init(); lisible(); UI.show(false); UI.title(true); music('titre'); loadAll(['titre', 'it_fouet', 'it_carnet', 'it_sacoche', ...HEROIMGS.flatMap(sheetNames)]);
});
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { startGame, go, perform, perform2, has, give, lose, choose, D, HERO: G.hero, vis, targetAt, rectOf, nameOf, pensee, clampPoly, isItem, actorRect });
