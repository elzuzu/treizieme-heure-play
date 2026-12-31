'use strict';
/* Voix enregistrées : une réplique affichée = un fichier assets/voix/<1re lettre>/<empreinte>.m4a, nommé d'après le personnage et le texte exact (art/tools/voix_monter.py).
   Sans fichier, la réplique reste à l'écran le temps de la lire. Table des durées : assets/voix.js. */
function cleVoix(code, t) { let a = 0xdeadbeef, b = 0x41c6ce57; for (const ch of code + ':' + t) { const c = ch.codePointAt(0); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (4294967296 * (1048575 & b) + (a >>> 0)).toString(36).padStart(10, '0'); }
const VX = { L: [], cur: null, duck: 1, n: 0, muet: 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==' };
const voixOn = () => !HEADLESS && !G.fast && !G.skip && G.opts.voix > 0 && G.opts.enreg !== 0 && typeof VOIX !== 'undefined' && typeof Audio !== 'undefined';
/* couper ou remettre les voix, à tout moment (touche V, bouton à côté du menu, écran titre, pause, options) : la réplique en cours se tait, son texte reste le temps de le lire */
const voixVoulue = () => G.opts.enreg !== 0 && G.opts.voix > 0;
function voixBascule() { const on = !voixVoulue(); G.opts.enreg = on ? 1 : 0; if (on && !(G.opts.voix > 0)) G.opts.voix = .85; LS.set('opts', G.opts); if (!on && VX.coupe) VX.coupe(); UI.voix(); UI.toast(on ? 'Voix rétablies' : 'Voix coupées, texte seul'); }
const voixVol = () => Math.max(0, Math.min(1, G.opts.voix));
/* quatre lecteurs qui tournent : celui qui parle, et les suivants qui chargent d'avance */
function voixPrete(code, t) {
  if (!voixOn()) return null; const k = cleVoix(code, t); if (!VOIX[k]) return null; while (VX.L.length < 4) { const e = new Audio(VX.muet); e.preload = 'auto'; e.n = 0; VX.L.push(e); }
  let e = VX.L.find(q => q.k === k); if (!e) { e = VX.L.filter(q => q !== VX.cur).sort((a, b) => a.n - b.n)[0]; e.k = k; e.src = `assets/voix/${k[0]}/${k}.m4a`; e.load(); } e.n = ++VX.n; return e;
}
/* joue la réplique : « fin » si elle est allée au bout, « clic » si on l'a passée, false s'il n'y a pas d'enregistrement utilisable */
function voixJoue(code, t) {
  const e = voixPrete(code, t); if (!e) return Promise.resolve(false); const d = VOIX[e.k] * 10, v = Math.max(.8, Math.min(1.8, G.opts.speed));
  return new Promise(fin => {
    let garde, pause, clos = 0; const rend = ok => { if (clos) return; clos = 1; clearTimeout(garde); clearTimeout(pause); if (waiter === passe) waiter = null; e.onended = e.onerror = null; if (VX.cur === e) { e.pause(); VX.cur = VX.coupe = null; } fin(ok); }, passe = () => rend('clic');
    const veille = (ms, der) => { garde = setTimeout(() => { if (document.hidden) return veille(500, der); if (der || !e.currentTime) rend(e.currentTime > 0 ? 'fin' : false); else veille(d / v + 2000, 1); }, ms); };   /* rien au bout de 1,5 s : le texte prend le relais */
    VX.cur = e; VX.coupe = () => rend(false); waiter = passe; e.volume = voixVol(); e.playbackRate = v; try { if (e.currentTime) e.currentTime = 0; } catch { }
    e.onended = () => { pause = setTimeout(() => rend('fin'), 160 / v); }; e.onerror = () => { console.warn('voix illisible', e.k); e.k = null; rend(false); }; veille(1500);
    const r = e.play(); if (r) r.catch(x => { if (x.name !== 'AbortError') rend(false); });
  });
}
/* la musique et les ambiances s'effacent un peu sous la voix : vite à l'attaque, lentement au retour */
function voixDuck(dt) { const but = VX.cur ? .5 : 1; VX.duck = VX.duck > but ? Math.max(but, VX.duck - dt * 3) : Math.min(but, VX.duck + dt * .8); return VX.duck; }
if (!HEADLESS) document.addEventListener('visibilitychange', () => { const e = VX.cur; if (e) document.hidden ? e.pause() : e.play().catch(() => { }); });
