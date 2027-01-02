'use strict';
/* Interface : pas de barre de verbes. Le curseur affiche la pensée du héros, une par bouton de souris.
   La sacoche s'ouvre par-dessus la scène, et ses objets se font glisser. Clavier et manette pilotent la même chose. */
if (!HEADLESS) UI = (() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], el = (t, c, h) => { const e = document.createElement(t); if (c) e.className = c; if (h != null) {
    if (typeof h === 'string' && !h.includes('<')) e.textContent = colle(h);
    else e.innerHTML = h;
  } return e; };
  window.lisible = () => { G.opts.txt = Math.max(.8, Math.min(1.6, +G.opts.txt || 1)); stage && stage.style.setProperty('--txt', G.opts.txt); document.body.classList.toggle('fond', !!G.opts.fond); };
  const icone = id => (ITEMS[id] && ITEMS[id].img) || id;
  let stage, scale = 1, mx = 960, my = 500, sacOn = false, press = null, sol = false, solT = 0, lastClick = 0, focusT = null, onClose = null, passe = 0;
  function fit() { scale = ADAPT.fit(); }
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale]; };
  const libre = () => !G.busy && G.started && G.room && !panneau(), panneau = () => $('#menu').style.display === 'flex' || !!G.jeu;

  /* ---------- la pensée au bout du curseur ---------- */
  const SOURIS = d => `<svg viewBox="0 0 26 36"><rect x="2" y="2" width="22" height="32" rx="11" fill="#2a160a" stroke="#f3e2ba" stroke-width="2.6"/><path d="${d ? 'M13 3.2 A9.8 9.8 0 0 1 22.8 13 V15 H13Z' : 'M13 3.2 A9.8 9.8 0 0 0 3.2 13 V15 H13Z'}" fill="${d ? '#c9b48a' : '#e0912f'}"/><path d="M13 3V15M3 15H23" stroke="#f3e2ba" stroke-width="2"/></svg>`;
  const BTN = d => G.pad ? `<b class="pad ${d ? 'x' : 'a'}">${d ? 'X' : 'A'}</b>` : SOURIS(d);
  let lastHtml = '';
  function sentence() {
    const b = $('#pensee'); if (!b) return; const t = G.hoverItem ? ITEMS[G.hoverItem] : G.hover; let h = '';
    if (!G.busy && !panneau() && (t || G.held)) {
      if (G.held) { const ok = !!t && compatible(G.held, t), non = !!t && !ok && t.id !== G.held; $('#held').classList.toggle('ok', ok); $('#held').classList.toggle('non', non); h = non ? '' : `<div class="g"><span>${penseeObjet(G.held, t)}</span></div>`; }
      else actes(t).forEach((v, i) => { const p = pensee(t, v); h += `<div class="${i ? 'd' : 'g'}${epuise(t, v) ? ' vu' : ''}">${actes(t).length > 1 || G.pad ? BTN(i) : ''}<span>${colle(p)}</span></div>`; });
    }
    if (h !== lastHtml) { b.innerHTML = lastHtml = h; b.classList.toggle('on', !!h); } place();
  }
  function place() {
    const b = $('#pensee'); if (!lastHtml) return; const w = b.offsetWidth, h = b.offsetHeight; let x = mx + 34, y = my + 22; if (G.held) { x += 60; y += 30; }
    if (G.pad && focusT && !G.held && !sacOn) { const r = rectOf(focusT); if (r) { x = r[0] + r[2] / 2 - G.cam - w / 2; y = r[1] - h - 14; if (y < 14) y = Math.min(H - h - 20, r[1] + r[3] + 14); } } else { if (x + w > W - 14) x = mx - w - 24; if (y + h > H - 14) y = my - h - 18; }
    b.style.transform = `translate(${Math.max(14, Math.min(W - w - 14, x))}px,${Math.max(14, y)}px)`;
  }
  /* comme dans Return to Monkey Island : un objet qui n'a rien à faire là est barré, et l'essayer ne coûte ni marche ni réplique. Toute réponse écrite (on: { objet, '*' }) compte comme possible. */
  const compatible = (id, t) => isItem(t) ? !!COMBOS[id + '+' + t.id] : !!(t.on && (t.on[id] || t.on['*']));
  function refuse(garde) { sfx('click'); if (G.tactile) toast('Ces objets ne vont pas ensemble.'); if (!garde) return poser(); $('#held').animate([{ marginLeft: 0 }, { marginLeft: '-12px' }, { marginLeft: '12px' }, { marginLeft: 0 }], 180); sentence(); }

  /* ---------- objet en main ---------- */
  function prendre(id) { G.held = id; sfx('click'); hold(); sentence(); }
  function poser() { G.held = null; press = null; hold(); $$('.slot').forEach(s => s.classList.remove('on')); sentence(); }
  function hold() { const c = $('#held'); if (G.held) { c.style.display = 'block'; if (c.dataset.i !== G.held) { c.style.backgroundImage = `url(assets/it_${icone(G.held)}.webp)`; c.dataset.i = G.held; } c.style.transform = `translate(${mx - 50}px,${my - 50}px)`; } else { c.style.display = 'none'; c.classList.remove('ok', 'non'); } }

  /* ---------- scène ---------- */
  const passer = () => { passe = performance.now(); skipLine(); }; // un clic de trop à la fin d'un dialogue ne doit pas en relancer un
  async function clicScene(dbl, droite, lache, cible) {
    if (performance.now() - passe < 260) return;
    const t = cible || (G.pad && focusT ? focusT : hit(mx, my)), h = G.hero; sol = false; if (sacOn) { sac(false); if (!t && !G.held) return; }
    if (G.approach) { const c = G.cur; stopWalk(); await c; if (G.pad && t) focusT = t; } if (G.busy) return; // à la manette, insister pendant la marche garde la même cible
    if (G.held) { const it = G.held; if (t && !compatible(it, t)) return refuse(!lache); poser(); if (t) return perform('use', t, it); return; }
    if (!t) { if (droite) return; sol = true; solT = 0; walkTo(mx + G.cam, my); if (dbl) h.run = true; return; }
    const A = actes(t), v = droite && A[1] || A[0]; if (!v) return; stopWalk(); G.hover = null; const p = perform(v, t, null, { vite: dbl && v === 'go' }); if (dbl) h.run = true; await p; survol();
  }
  function survol() { if (G.tactile || G.busy || panneau()) { G.hover = null; sentence(); return; } const sous = sacOn && dansSac(mx, my); const t = sous ? null : G.pad ? focusT && targets().includes(focusT) ? focusT : null : hit(mx, my); if (t !== G.hover) G.hover = t; cv.style.cursor = G.held ? 'none' : t ? 'pointer' : 'default'; sentence(); }

  /* ---------- le sac ---------- */
  const dansSac = (x, y) => { const r = $('#sac').getBoundingClientRect(), s = cv.getBoundingClientRect(); const a = (r.left - s.left) / scale, b = (r.top - s.top) / scale; return x >= a && x <= a + r.width / scale && y >= b && y <= b + r.height / scale; };
  function sac(on) { if (on && (G.busy || !G.started || panneau() || $('#ui').style.display === 'none')) return; if (on === sacOn) return; sacOn = on; $('#sac').classList.toggle('on', on); $('#sacb').classList.toggle('on', on); if (on) { sfx('zip'); inv(); if (G.pad) focusSlot($$('.slot[data-i]')[0]); } else { if (G.s && !G.held) G.s.nv = []; G.hoverItem = null; $('#sacb i').style.display = 'none'; } sentence(); }
  function inv() {
    const b = $('#cases'); if (!b || !G.s) return; b.innerHTML = ''; const L = [...permanents(), ...G.s.inv], n = Math.max(16, Math.ceil(L.length / 8) * 8), nv = G.s.nv || []; $('#sacb i').style.display = nv.length && !sacOn ? 'block' : 'none';
    for (let i = 0; i < n; i++) { const id = L[i], s = el('div', 'slot' + (id ? '' : ' vide') + (id && nv.includes(id) ? ' nv' : '')); if (id) { s.dataset.i = id; s.setAttribute('aria-label', nomObjet(id)); s.innerHTML = `<div style="background-image:url(assets/it_${icone(id)}.webp)"></div>`; s.onpointerdown = e => { e.preventDefault(); audioStart(); [mx, my] = pos(e); if (G.busy || G.held || !e.isPrimary) return; press = { id, x: mx, y: my, b: e.button }; if (!ADAPT.tactile(e) && s.releasePointerCapture) try { s.releasePointerCapture(e.pointerId); } catch (_) { } }; s.oncontextmenu = e => e.preventDefault(); s.onpointerenter = () => { if (!G.pad) { G.hoverItem = id; sentence(); } }; s.onpointerleave = () => { if (G.hoverItem === id) { G.hoverItem = null; sentence(); } }; } b.append(s); }
  }
  async function objet(id, i) { const it = ITEMS[id], A = actes(it), v = A[i] || A[0]; if (!v || G.busy) return; if (!i && it.tenir) { sac(false); return prendre(id); } const r = G.s.room; sac(false); await perform(v, it); if (G.s && G.s.room === r && !G.busy && !panneau() && v === 'look') sac(true); }
  async function marier(a, b, lache) { if (a !== b && !compatible(a, ITEMS[b])) return refuse(!lache); poser(); if (a === b) return; const r = G.s.room; sac(false); await perform('use', ITEMS[b], a); if (G.s && G.s.room === r && !G.busy && !panneau()) sac(true); }
  function relache(e) {
    if (e.isPrimary === false) return;
    [mx, my] = pos(e); sol = false;
    if (ADAPT.lache(e, mx, my)) { sol = false; return; }
    const p = press; press = null; const c = document.elementFromPoint(e.clientX, e.clientY), s = c && c.closest && c.closest('.slot[data-i]');
    if (G.held && c && c.closest && c.closest('#sacb')) return poser(); if (G.held && p && p.tire) { if (sacOn && s) return marier(G.held, s.dataset.i, true); if (sacOn && dansSac(mx, my)) return poser(); return clicScene(false, false, true); }
    if (G.held && !p) { if (sacOn && s) return marier(G.held, s.dataset.i); return; }
    if (p && s && s.dataset.i === p.id) { if (ADAPT.tactile(e)) return ADAPT.article(p.id); if (p.b === 2) return objet(p.id, 1); if (G.opts.clicPrise) { prendre(p.id); s.classList.add('on'); return; } return objet(p.id, 0); }
  }
  function bouge(e) {
    if (ADAPT.tactile(e) && (!press || !e.isPrimary)) return;
    [mx, my] = pos(e); if (G.pad) { G.pad = false; document.body.classList.remove('manette'); focusT = null; }
    if (G.enCours) { G.enCours.sur = ciblePlan(mx, my); return; }
    if (press && !press.tire && !G.held && press.b === 0 && Math.hypot(mx - press.x, my - press.y) > (G.tactile ? 12 / scale : 12)) { press.tire = true; prendre(press.id); }
    if (G.held && sacOn && !dansSac(mx, my)) sac(false); if (G.held) hold(); survol();
  }
  function fly(id) { const f = el('div', 'vol'); f.style.backgroundImage = `url(assets/it_${icone(id)}.webp)`; $('#plateau').append(f); const hh = depthH(G.hero.y), hx = G.hero.x - G.cam, g = G.hero.dir === 'l' ? hx > hh * .45 + 200 : hx > W - hh * .45 - 200, x = Math.max(20, Math.min(W - 180, hx - 80 + (g ? -1 : 1) * (hh * .3 + 80))), y = Math.max(80, G.hero.y - hh * .62 - 40);   // à côté de lui, jamais devant son visage
    f.animate([{ transform: `translate(${x}px,${y}px) scale(.3)`, opacity: 0 }, { transform: `translate(${x}px,${y - 20}px) scale(1.05)`, opacity: 1, offset: .3 }, { transform: `translate(${x}px,${y - 20}px) scale(1)`, opacity: 1, offset: .6 }, { transform: 'translate(1738px,890px) scale(.35)', opacity: .9 }], { duration: 1150, easing: 'ease-in-out' }).onfinish = () => { f.remove(); $('#sacb').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.22) rotate(-6deg)' }, { transform: 'scale(1)' }], 260); }; }

  /* ---------- branchements ---------- */
  function init() {
    stage = $('#stage'); cv = $('#cv'); cx = cv.getContext('2d'); cx.imageSmoothingQuality = 'high';
    ADAPT.init({
      fit, passer, prendre, poser, compatible, objet, sac, menu, carnet, panneau,
      sacOn: () => sacOn, uiVisible: () => $('#ui').style.display === 'block',
      action: (t, i) => clicScene(false, i === 1, false, t),
      sol: dbl => clicScene(dbl), relire: () => logv(() => menu(false))
    });
    fit(); addEventListener('resize', fit); requestAnimationFrame(frame);
    addEventListener('pointermove', bouge); addEventListener('pointerup', relache); addEventListener('pointercancel', () => { sol = false; ADAPT.annule(); if (press?.tire) poser(); press = null; });
    cv.addEventListener('contextmenu', e => { e.preventDefault(); if (ADAPT.tactile(e) || G.tactile) return; [mx, my] = pos(e); if (G.held) return poser(); if (G.busy && !G.approach) { passer(); return; } if (G.room && G.started) clicScene(false, true); });
    cv.addEventListener('pointerdown', e => { if (e.button || e.isPrimary === false) return; audioStart(); [mx, my] = pos(e); if (G.enCours?.prendre) { G.enCours.prendre(ciblePlan(mx,my)); return; } if (G.busy && !G.approach) { if (G.plan && !G.enCours && G.passY && mx > W - 360 && Math.abs(my - G.passY) < 60) skipScene(); else passer(); return; } if (!G.room || !G.started || ADAPT.toucheScene(e)) return; const d = performance.now() - lastClick < 350; lastClick = performance.now(); clicScene(d); });
    addEventListener('wheel', e => { if (!libre()) return; if (e.deltaY < 0 && !sacOn) sac(true); else if (e.deltaY > 0 && sacOn) sac(false); }, { passive: true });
    addEventListener('keydown', key); addEventListener('keyup', e => { if (e.key === 'Tab') G.showHS = false; delete touches[e.key]; }); addEventListener('blur', () => { touches = {}; sol = false; G.showHS = false; });
    $('#sacb').onclick = () => { audioStart(); if (G.held) return poser(); sac(!sacOn); }; $('#gear').onclick = () => { if (G.busy && !G.approach) return; menu(true); }; $('#vx').onclick = () => { audioStart(); voixBascule(); $('#vx').blur(); }; voix();
    addEventListener('keydown', e => { if (e.key.toLowerCase() === 'v' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) voixBascule(); }, true); $('#sacx').onclick = () => sac(false); addEventListener('beforeunload', autosave);
  }
  let touches = {};
  function key(e) {
    if (panneau()) { const d = $('.log'); if (e.key === 'Escape') menu(false); else if (d && !G.jeu && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { d.scrollTop += e.key === 'ArrowUp' ? -120 : 120; e.preventDefault(); } return; }
    if (e.key === 'Escape' && passerPlan()) return;
    const k = e.key.toLowerCase(); if (k === '.' && (G.choosing || libre())) return logv(() => menu(false)); if (G.choosing) { const n = +e.key; if (n && n <= G.choosing.opts.length) $$('.choice')[n - 1].click(); return; }
    if (e.altKey && (k === 's' || k === 'l')) { e.preventDefault(); return k === 's' ? rapide() : rappel(); }
    if (e.key === 'Escape') { if (G.held) poser(); else if (sacOn) sac(false); else if (G.busy) skipScene(); else if (G.started) menu(true); return; } if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (G.busy) skipLine(); else if (e.key === ' ' && libre()) menu(true); return; }
    if (e.key === 'Tab') { e.preventDefault(); G.showHS = true; return; } if (e.key === 'F5' && !e.ctrlKey && G.started) { e.preventDefault(); menu(true); return; } if (k === 'f') return fs(); if (e.key.startsWith('Arrow')) { touches[e.key] = 1; e.preventDefault(); return; }
    if (!libre()) return; if (k === 'i' || k === 'e') sac(!sacOn); else if (k === 't' || k === 'l') carnet(); else if (k === 'h') indices(); else if (k === 'o') options(); 
  }
  function rapide() { if (!libre()) return toast('Attendez la fin de la scène.'); LS.set('rapide', snapshot()); toast('Partie sauvegardée'); }
  function rappel() { const s = LS.get('rapide'); if (!s) return toast('Aucune sauvegarde rapide'); if (G.busy) return toast('Attendez la fin de la scène.'); loadState(s); }
  const fs = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else toast('Le plein écran est indisponible dans ce navigateur.');
    } catch (_) { toast('Ce navigateur a refusé le plein écran.'); }
  };

  /* ---------- manette ---------- */
  let pb = [], rep = 0, axN = 0, montre = 0;
  const visibles = () => { const r = panneau() ? '#panel' : G.choosing ? '#choices' : $('#title').style.display === 'block' ? '#tmenu' : null; return r ? $$(r + ' button,' + r + ' input').filter(q => q.offsetParent) : []; };
  function focusSlot(s) { $$('.slot').forEach(q => q.classList.remove('foc')); if (!s) { G.hoverItem = null; return; } s.classList.add('foc'); G.hoverItem = s.dataset.i || null; const r = s.getBoundingClientRect(), t = stage.getBoundingClientRect(); mx = (r.left - t.left) / scale + 70; my = (r.top - t.top) / scale + 60; if (G.held) hold(); sentence(); }
  function cycle(d) { const L = targets().map(t => [t, rectOf(t)]).filter(q => q[1]).sort((a, b) => a[1][0] + a[1][2] / 2 - b[1][0] - b[1][2] / 2); if (!L.length) return; let i = L.findIndex(q => q[0] === focusT); i = i < 0 ? 0 : (i + d + L.length) % L.length; vise(L[i][0]); }
  function vise(t) { focusT = t; G.hover = t; const r = t && rectOf(t); if (r) { mx = r[0] + r[2] / 2 - G.cam; my = r[1] + r[3] / 2; if (G.held) hold(); } sentence(); }
  function proche() { const h = G.hero, d = h.dir === 'r' ? 1 : h.dir === 'l' ? -1 : 0; let b = null, bd = 420; for (const t of targets()) { const r = rectOf(t); if (!r) continue; const x = Math.max(r[0], Math.min(r[0] + r[2], h.x + d * 90)), y = Math.max(r[1], Math.min(r[1] + r[3], h.y - 120)), q = Math.hypot(x - h.x - d * 90, (y - h.y + 120) * .8) + Math.sqrt(r[2] * r[3]) * .12; if (q < bd) { bd = q; b = t; } } if (b !== focusT) vise(b); }
  function dir(dx, dy) { // croix directionnelle : menus, sac, puis zones de la scène
    const V = visibles(); if (V.length) { let i = V.indexOf(document.activeElement); const a = V[i]; if (a && a.type === 'range' && dx) { a.value = +a.value + dx * +a.step; a.oninput(); return; } i = i < 0 ? 0 : (i + (dy || dx) + V.length) % V.length; V[i].focus(); V[i].scrollIntoView({ block: 'nearest' }); return; }
    if (sacOn) { const S = $$('.slot'); let i = S.findIndex(s => s.classList.contains('foc')); i = Math.max(0, Math.min(S.length - 1, i + dx + dy * 8)); if (S[i].dataset.i) focusSlot(S[i]); else if (dx > 0 || dy > 0) { const L = S.filter(s => s.dataset.i); focusSlot(L[L.length - 1]); } return; } if (!G.busy) cycle(dx || dy);
  }
  function bouton(i) {
    if (i === 9) { if (panneau()) menu(false); else if (G.busy) skipScene(); else if (G.started) menu(true); return; } const V = visibles();
    if (V.length) { if (i === 0) { const a = document.activeElement; if (V.includes(a) && a.click) a.click(); else V[0].focus(); } else if (i === 1 && panneau()) menu(false); return; }
    if (sacOn) { const s = $('.slot.foc'), id = s && s.dataset.i; if (i === 1 || i === 3) { if (G.held) poser(); sac(false); } else if (id && G.held) { if (i === 0) marier(G.held, id); } else if (id && i === 0) { prendre(id); sac(false); proche(); } else if (id && i === 2) objet(id, 0); else if (id && i === 5) objet(id, 1); return; }
    if (G.busy && !G.approach) { if (i === 0 || i === 1) passer(); return; } if (i === 0) { if (focusT) clicScene(false); } else if (i === 2) { if (focusT && !G.held) clicScene(false, true); } else if (i === 1) { if (G.held) poser(); } else if (i === 3) sac(true); else if (i === 4 || i === 5) { montre = G.time + 1.6; cycle(i === 4 ? -1 : 1); } else if (i === 8) carnet();
  }
  function tick(dt) {
    ADAPT.tick();
    if (sol && !G.busy && (solT += dt) > .28) { solT = .16; const r = G.hero.run; if (!hit(mx, my)) { walkTo(mx + G.cam, my); G.hero.run = r; } }
    let vx = (touches.ArrowRight || 0) - (touches.ArrowLeft || 0), vy = (touches.ArrowDown || 0) - (touches.ArrowUp || 0), court = false; const g = (navigator.getGamepads ? [...navigator.getGamepads()] : []).find(q => q && q.connected);
    if (!g && G.pad) { G.pad = false; focusT = null; }
    if (g) {
      const p = g.buttons.map(b => b.pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0; if ((p.some(Boolean) || Math.hypot(ax, ay) > .4) && !G.pad) { G.pad = true; document.body.classList.add('manette'); lastHtml = ''; if (!focusT && G.room && G.started && !G.busy) proche(); audioStart(); }
      if (G.pad) { p.forEach((v, i) => { if (v && !pb[i] && i < 12 && i !== 6 && i !== 7) bouton(i); }); G.showHS = G.time < montre && !G.busy; if (p[14] && !pb[14] && !sacOn && !panneau() && (G.choosing || libre())) { logv(() => menu(false)); pb = p; return; } const menuOuvert = visibles().length || sacOn; let dx = (p[15] ? 1 : 0) - (p[14] ? 1 : 0), dy = (p[13] ? 1 : 0) - (p[12] ? 1 : 0); const rx = g.axes[2] || 0; if (menuOuvert) { if (!dx && Math.abs(ax) > .6) dx = Math.sign(ax); if (!dy && Math.abs(ay) > .6) dy = Math.sign(ay); } else if (!dx && Math.abs(rx) > .6) dx = Math.sign(rx); if (dx || dy) { if ((rep -= dt) <= 0) { dir(dx, dy); rep = axN++ ? .14 : .38; } } else { rep = 0; axN = 0; } if (!menuOuvert && Math.hypot(ax, ay) > .25) { vx = ax; vy = ay; court = !!(p[6] || p[7]); } }
      pb = p;
    }
    if ((vx || vy) && libre() && !sacOn && !(G.room && G.room.noHero)) { drive(vx, vy, dt, court); proche(); if (!G.pad) sentence(); }
  }

  /* ---------- panneaux ---------- */
  function panel(titre, build, cls, fin) { sac(false); if (onClose) { const f = onClose; onClose = null; f(); } onClose = fin || null; $('#menu').style.display = 'flex'; const p = $('#panel'); p.className = cls || ''; p.innerHTML = ''; if (titre) p.append(el('h2', '', titre)); build(p); p.scrollTop = 0; G.hover = null; sentence(); if (G.pad) { const V = visibles(); V[0] && V[0].focus(); } }
  const btn = (t, f, c) => { const b = el('button', 'mbtn ' + (c || ''), t); b.onclick = () => { audioStart(); sfx('click'); f(); }; return b; };
  function menu(on) {
    if (!on) { $('#menu').style.display = 'none'; const f = onClose; onClose = null; if (f) f(); survol(); return; }
    panel('Pause', p => { p.append(btn('Reprendre', () => menu(false)), btn('Sauvegarder', () => slots(true)), btn('Charger', () => slots(false)), btn('Ce que j\'ai à faire', carnet), btn('Chercher un indice', indices), btn("L'histoire jusqu'ici", () => recit(0, () => menu(true))), btn('Relire les dialogues', () => logv(() => menu(true))), btn('', () => voixBascule(), 'bvoix'), btn('Options', options), btn("Retour à l'écran titre", () => { autosave(); location.reload(); })); voix(); });
  }
  function slots(sv) { panel(sv ? 'Sauvegarder' : 'Charger', p => { for (const k of ['auto', 'rapide', '1', '2', '3', '4', '5']) { if (sv && (k === 'auto' || k === 'rapide')) continue; const s = LS.get(k); const d = s ? `${s.label} · ${Math.floor(s.t / 3600)}h${String(Math.floor(s.t / 60) % 60).padStart(2, '0')} · ${new Date(s.date).toLocaleString('fr-FR')}` : 'Emplacement libre'; p.append(btn(({ auto: 'Auto', rapide: 'Rapide' }[k] || k) + ' : ' + d, () => { if (sv) { if (G.busy) { toast('Attendez la fin de la scène.'); return; } LS.set(k, snapshot()); slots(true); toast('Partie sauvegardée'); } else if (s) { menu(false); loadState(s); } }, 'slotb')); } const r = el('div', 'rang'); r.append(btn('Exporter (.json)', exporter), btn('Importer (.json)', importer)); p.append(r); if (!sv && LS.get('avant')) p.append(btn('Restaurer les parties précédentes', () => { const a = LS.get('avant'); LS.del('avant'); pose(a); slots(false); toast('Parties précédentes restaurées'); }, 'slotb')); p.append(btn('Retour', () => G.started ? menu(true) : menu(false))); }); }
  /* toutes les parties dans un fichier, à garder ou à emporter sur un autre ordinateur. L'import montre d'abord ce que le fichier contient ; les parties remplacées restent récupérables. */
  const CASES = ['auto', 'rapide', '1', '2', '3', '4', '5'], AUTRES = ['loin', 'bilan', 'fins'], parties = () => { const o = {}; for (const k of [...CASES, ...AUTRES]) { const v = LS.get(k); if (v != null) o[k] = v; } return o; };
  const pose = o => { for (const k of [...CASES, ...AUTRES]) if (o[k] != null) LS.set(k, o[k]); else LS.del(k); };
  function exporter() {
    if (G.started && libre2()) autosave(); const o = parties(); if (!CASES.some(k => o[k])) return toast('Aucune partie à exporter');
    const t = JSON.stringify({ jeu: 'treizieme-heure', version: 1, date: new Date().toISOString(), parties: o }), a = el('a'), u = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.href = u; a.download = `treizieme-heure_${new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 16).replace('T', '_').replace(':', 'h')}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast('Parties exportées');
  }
  const libre2 = () => !G.busy && !G.jeu && G.room;
  /* rien n'entre sans être vérifié : un fichier abîmé ou étranger est refusé en entier, avec la raison */
  function verifieParties(t) {
    let d; try { d = JSON.parse(t); } catch (e) { throw new Error('Ce fichier n\'est pas une sauvegarde lisible.'); } const obj = v => v && typeof v === 'object' && !Array.isArray(v); if (!obj(d) || d.jeu !== 'treizieme-heure' || !obj(d.parties)) throw new Error('Ce fichier ne vient pas de ce jeu.'); if (d.version !== 1) throw new Error('Ce fichier vient d\'une version plus récente du jeu.');
    const o = {}; for (const k of CASES) { const s = d.parties[k]; if (s == null) continue; const ok = obj(s) && ROOMS[s.room] && Number.isInteger(s.act) && s.act >= 0 && s.act < CH.length && [s.x, s.y, s.t, s.pts, s.date].every(Number.isFinite) && Array.isArray(s.inv) && s.inv.every(i => ITEMS[i]) && ['f', 'c', 'seen', 'hint'].every(q => obj(s[q])); if (!ok) throw new Error(`La partie « ${k} » du fichier est abîmée. Rien n'a été changé.`); s.label = String(s.label || '').replace(/[<>&]/g, '').slice(0, 120); s.mode = s.mode === 't' ? 't' : 'c'; o[k] = s; }
    if (!Object.keys(o).length) throw new Error('Ce fichier ne contient aucune partie.'); if (Number.isInteger(d.parties.loin)) o.loin = Math.max(0, Math.min(CH.length - 1, d.parties.loin)); for (const k of ['bilan', 'fins']) if (d.parties[k] && typeof d.parties[k] === 'object') o[k] = d.parties[k]; return o;
  }
  function importer() { const i = el('input'); i.type = 'file'; i.accept = '.json,application/json'; i.id = 'fichier'; i.style.display = 'none'; i.onchange = async () => { const f = i.files[0]; i.remove(); if (!f) return; try { if (f.size > 2e7) throw new Error('Ce fichier est trop volumineux pour être une sauvegarde.'); confirme(verifieParties(await f.text())); } catch (e) { panel('Échec de l’importation', p => p.append(el('p', 'help', ''), btn('Retour', () => slots(false)))); $('#panel .help').textContent = e.message; } }; $('#fichier') && $('#fichier').remove(); document.body.append(i); i.click(); }
  function confirme(o) {
    panel('Importer ces parties ?', p => { for (const k of CASES) if (o[k]) { const s = o[k], q = el('p', 'help'); q.textContent = `${{ auto: 'Auto', rapide: 'Rapide' }[k] || k} : ${s.label} · ${new Date(s.date).toLocaleString('fr-FR')}`; p.append(q); }
      p.append(el('p', 'help', 'Elles remplaceront vos sauvegardes dans ce navigateur. Vous pourrez restaurer les précédentes dans « Charger ».'), btn('Importer et remplacer', () => { const a = parties(); if (CASES.some(k => a[k])) LS.set('avant', a); pose(o); slots(false); toast('Parties importées'); }), btn('Annuler', () => slots(false))); });
  }
  function options() {
    panel('Options', p => {
      const essai = el('div', 'essai', '<span>« Voilà à quoi ressembleront les répliques. »</span>'), montre2 = () => { lisible(); essai.firstChild.style.fontSize = 37 * G.opts.txt + 'px'; };
      const sl = (n, k, mn, mxx, st) => { const d = el('label', 'opt', `<span>${n}</span>`), i = el('input'); i.type = 'range'; i.min = mn; i.max = mxx; i.step = st; i.value = G.opts[k]; const v = el('b'), lit = () => v.textContent = k === 'speed' ? '× ' + G.opts[k].toFixed(1).replace('.', ',') : Math.round(G.opts[k] * 100) + ' %'; i.setAttribute('aria-label', n); i.oninput = () => { G.opts[k] = +i.value; LS.set('opts', G.opts); audioVol(); lit(); if (k === 'txt') montre2(); if (k === 'voix') { if (!G.opts.voix && VX.coupe) VX.coupe(); voix(); } }; lit(); d.append(i, v); p.append(d); }; sl('Musique', 'music', 0, 1, .05); sl('Bruitages et ambiances', 'sfx', 0, 1, .05); sl('Voix', 'voix', 0, 1, .05); sl('Vitesse des répliques', 'speed', .5, 2.5, .1); sl('Taille des sous-titres', 'txt', .8, 1.6, .1);
      const bas = (n, lit, f) => { const libelle = () => colle(n + ' : ') + '<b>' + colle(lit()) + '</b>'; const b = btn(libelle(), () => { f(); b.innerHTML = libelle(); }); p.append(b); };
      bas('Fond des sous-titres', () => G.opts.fond ? 'opaque' : 'transparent', () => { G.opts.fond = G.opts.fond ? 0 : 1; LS.set('opts', G.opts); montre2(); });
      p.append(btn('', () => { const v = G.opts.voix; voixBascule(); if (v !== G.opts.voix) options(); }, 'bvoix'));
      bas('La musique', () => G.opts.imuse !== 0 ? 'suit l\'action' : 'change par fondu', () => { G.opts.imuse = G.opts.imuse !== 0 ? 0 : 1; LS.set('opts', G.opts); });
      bas('Les répliques', () => G.opts.manuel ? 'avancent à votre rythme' : 'défilent automatiquement', () => { G.opts.manuel = G.opts.manuel ? 0 : 1; LS.set('opts', G.opts); });
      if (!G.tactile) bas('Se servir d\'un objet', () => G.opts.clicPrise ? 'un clic pour le prendre, un clic pour l\'utiliser' : 'en le faisant glisser', () => { G.opts.clicPrise = G.opts.clicPrise ? 0 : 1; LS.set('opts', G.opts); });
      bas('Décors animés', () => anim() ? 'oui' : 'non', () => { const a = anim(); vieLente = false; vieN = vieMoy = 0; G.opts.vie = a ? 0 : 1; LS.set('opts', G.opts); });
      if (G.started && G.s) bas('Difficulté', () => EASY() ? 'Explorateur' : 'Archéologue', () => { G.s.mode = EASY() ? 'c' : 't'; });
      bas('Chapitres', () => G.opts.tout ? 'tous ouverts' : 's\'ouvrent au fil de l\'aventure', () => { G.opts.tout = G.opts.tout ? 0 : 1; LS.set('opts', G.opts); });
      if (document.fullscreenEnabled && document.documentElement.requestFullscreen) p.append(btn('Plein écran', fs));
      p.append(btn('Commandes', commandes), btn('Retour', () => G.started ? menu(true) : menu(false)), essai); montre2(); voix();
    }, 'opts');
  }
  function commandes() {
    if (G.tactile) return panel('Commandes tactiles', p => {
      for (const [titre, t] of [
        ['Décor', 'Touchez le sol pour marcher, deux fois pour courir. Touchez un élément puis choisissez le geste. Maintenez pour examiner.'],
        ['Repères', 'Affiche les éléments à portée de vue. Touchez un nom pour agir sur un petit objet.'],
        ['Sacoche', 'Touchez un objet, puis « Prendre en main ». Touchez sa cible ou rouvrez la sacoche pour le combiner avec un autre objet.'],
        ['Dialogues', 'Touchez la scène pour avancer. Faites défiler les choix au doigt. « Relire » retrouve les répliques précédentes.'],
        ['Épreuves', 'Un appui long remplace le clic droit. Les commandes de course et de combat sont à l’écran.'],
        ['Affichage', 'Tournez l’écran pour agrandir le décor. La partie continue pendant la rotation.']
      ]) p.append(el('b', '', titre), el('p', 'help', t));
      p.append(btn('Retour', options));
    });
    panel('Commandes', p => { p.append(el('div', 'tab', [['Survoler', 'lire ce qu\'Indy a en tête'], ['Clic gauche', 'effectuer la première action affichée'], ['Clic droit', 'effectuer la seconde action affichée'], ['Clic gauche maintenu', 'marcher vers le curseur'], ['Double-clic', 'courir ou franchir aussitôt une sortie'], ['Sacoche (I ou molette)', 'glisser un objet sur un autre ou dans le décor. Un symbole barré indique une action impossible'], ['Flèches', 'marcher'], ['Tab', 'repérer les éléments interactifs'], ['T', 'ce qu\'il reste à faire'], ['H', 'chercher un indice'], ['Point (.)', 'relire les dialogues, même au moment de répondre'], ['Entrée, Échap', 'réplique suivante, passer la scène'], ['Espace', 'pause'], ['Alt+S, Alt+L', 'sauvegarder, charger la sauvegarde rapide'], ['V', 'couper ou remettre les voix'], ['O, F', 'options, plein écran'], ['Manette', 'stick gauche pour marcher, gâchettes pour courir, A et X pour agir, LB/RB pour viser, Y pour la sacoche, croix à gauche pour relire']].map(q => `<b>${colle(q[0])}</b><span>${colle(q[1])}</span>`).join('')), btn('Retour', options)); }); }
  function logv(retour) { panel('Dialogues récents', p => { const d = el('div', 'log'); for (const [n, t] of G.log.slice(-80)) { const q = el('p'); const b = el('b'); if (n) b.textContent = n + '\u00a0: '; q.append(b, document.createTextNode(colle(t))); d.append(q); } p.append(d, btn('Retour', retour)); setTimeout(() => d.scrollTop = 1e6, 0); }); }
  function preuves(n=0) {
    const traces = Object.entries(G.s.enquete || {}).filter(([id])=>PLANS_ENQUETE[id]).reverse();
    if (!traces[n]) return carnet();
    const [id, q] = traces[n], plan = PLANS_ENQUETE[id];
    panel(plan.piece, p => {
      const v = el('canvas','indiceVu');
      v.width=W; v.height=H;
      p.append(v,el('p','motif',q.texte));
      const nav = el('div','nav');
      if (n+1<traces.length) nav.append(btn('‹ Plus ancien',()=>preuves(n+1),'pbtn'));
      nav.append(btn('Carnet · '+(traces.length-n)+' / '+traces.length, carnet, 'pbtn'));
      if (n>0) nav.append(btn('Plus récent ›',()=>preuves(n-1),'pbtn'));
      p.append(nav);
      loadAll([plan.fond,...plan.images]).then(()=>{
        if(!v.isConnected)return;
        dessineEnquete(v.getContext('2d'),{...plan,action:q.choix,instant:G.time-2,debut:G.time-3,options:[]});
        v.setAttribute('aria-label',plan.piece);
      });
      if (q.geste) p.append(el('p','avant',q.geste));
      for (const [i,[cle]] of traces.entries()) if(i!==n)
        p.append(btn(PLANS_ENQUETE[cle].piece,()=>preuves(i),'pbtn'));
    }, 'papier');
  }
  function carnet() {
    const L = HINTS.filter(h => (h.ch == null || h.ch === G.s.act) && (h.done() || h.when())), c = CH[G.s.act] || {}; panel(c.titre || 'Carnet', p => {
      if (c.date) p.append(el('p','avant',repereCourant(c)));
      const raison = raisonDuLieu();
      if (raison) p.append(el('p','motif',raison));
      const nb = Object.keys(G.s.enquete || {}).length;
      if (nb) p.append(btn('Pièces de l’enquête ('+nb+')',()=>preuves(), 'pbtn'));
      const but = typeof c.but === 'function' ? c.but() : c.but; if (but) p.append(el('p', 'leg', but)); if (!L.length) p.append(el('p', 'leg', 'Regarder. Écouter. Toucher à tout, surtout si c\'est interdit.'));
      for (const h of L) { const f = h.done(), d = el('div', 'tache n0' + (f ? ' fait' : '')); d.innerHTML = '<i></i>'; d.append(el('span', '', h.title)); p.append(d); }
      p.append(el('p', 'avant', `Quotient d'aventure : ${G.s.pts} sur 1000${NOMVOIE[F.voie] ? ' · Voie : ' + NOMVOIE[F.voie] : ''}`), btn('Chercher un indice', indices, 'pbtn'), btn('Reliques et coupures de presse', reliques, 'pbtn'), btn('Refermer le carnet', () => menu(false), 'pbtn'));
    }, 'papier');
  }
  /* le livre d'indices : seulement ce qui bloque en ce moment, du plus vague au plus clair, sans pénalité */
  function indices() {
    const L = HINTS.filter(h => (h.ch == null || h.ch === G.s.act) && !h.done() && h.when()); panel('Qu\'est-ce qui m\'échappe ?', p => {
      p.append(el('p', 'leg', L.length ? 'Mes notes, mes croquis, une liste de courses de 1931. La réponse est dedans, dans le désordre.' : 'Rien ne me bloque pour l\'instant. Autant regarder autour de moi.'));
      for (const h of L) { const n = G.s.hint[h.id] || 0, d = el('div', 'tache n0'); d.append(el('span', '', h.title), btn(n ? `Relire (${n}/${h.lines.length})` : 'Réfléchir', () => hint(h, n), 'pt')); p.append(d); }
      p.append(btn('Ce que j\'ai à faire', carnet, 'pbtn'), btn('Refermer le carnet', () => menu(false), 'pbtn'));
    }, 'papier');
  }
  function reliques() {
    const T = G.s.rel || []; panel('Reliques et coupures', p => { const R0 = Object.values(RELIQUES).sort((a, b) => a.ch - b.ch), g = el('div', 'rel'); for (const r of R0) { const ok = T.includes(r.id), d = el('div', ok ? '' : 'non'); d.innerHTML = `<b>${ok ? colle(Maj(r.nom)) : '?'}</b>${ok ? colle(r.texte) : 'Chapitre ' + (r.ch + 1)}`; g.append(d); } p.append(el('p', 'help', `${R0.filter(r => T.includes(r.id)).length} reliques sur ${R0.length}. Elles finiront au musée, si vous les y ramenez.`), g); for (const c of Object.values(COUPURES).filter(c => T.includes(c.id))) p.append(el('div', 'coup', `<h4>${colle(c.titre)}</h4>` + c.texte.split('\n').map(q => `<p>${colle(q)}</p>`).join(''))); p.append(btn('Revenir au carnet', carnet)); }, 'large');
  }
  function hint(h, deja) { const n = deja || Math.min(h.lines.length, (G.s.hint[h.id] || 0) + 1); G.s.hint[h.id] = n; panel(h.title, p => { for (let i = 0; i < n; i++) p.append(el('p', 'leg hintl', (i + 1) + '. ' + h.lines[i])); if (n < h.lines.length) p.append(btn('Réfléchir encore', () => hint(h), 'pbtn')); p.append(btn('Revenir aux indices', indices, 'pbtn')); }, 'papier'); }
  /* l'histoire jusqu'ici : une page par chapitre atteint */
  function recit(i, retour) {
    const s = G.started && G.s && G.s.room ? G.s : LS.get('auto') || { act: -1 }, loin = G.opts.tout ? 99 : Math.max(s.act, LS.get('loin') || 0), L = CH.map((c, n) => [n, c]).filter(([n, c]) => c && n <= loin && c.resume); if (!L.length) return panel("L'histoire jusqu'ici", p => p.append(el('p', 'leg', 'Rien encore. Tout commence dans un tram.'), btn('Fermer', retour)));
    i = Math.max(0, Math.min(L.length - 1, i)); const [n, c] = L[i]; panel('', p => { const im = el('div', 'photo'); im.style.backgroundImage = `url(assets/${c.image || 'bg_' + c.debut}.webp)`; p.append(im, el('h3', '', `${n + 1}. ${c.titre}`), el('p', 'leg', `${c.lieu}, ${c.date}. ` + c.resume)); const v = el('div', 'nav'), x = btn('◀', () => recit(i - 1, retour)), y = btn('▶', () => recit(i + 1, retour)); x.disabled = !i; y.disabled = i === L.length - 1; v.append(x, btn('Reprendre à ce chapitre', () => reprendre(n, () => recit(i, retour))), btn(`Fermer (${i + 1}/${L.length})`, retour), y); p.append(v); }, 'album');
  }
  /* à partir de Tunis, le chapitre change selon la voie : on la demande */
  function reprendre(n, retour) {
    const va = v => { menu(false); title(false); depart(n, { reprise: 1, voie: v }); }; if (n < 3) return va();
    panel(`${n + 1}. ${CH[n].titre}`, p => { p.append(el('p', 'leg', 'Par quelle voie ?')); const V = { ruse: ['Par la ruse', 'Mentir mieux que les menteurs.'], equipe: ['Avec Leïla', 'Deux têtes, un seul chapeau.'], action: ['Par l\'action', 'Réfléchir en l\'air, entre deux balcons.'] }; for (const k in V) p.append(btn(`<b>${colle(V[k][0])}</b><span>${colle(V[k][1])}</span>`, () => va(k), 'mode')); p.append(btn('Retour', retour)); });
  }
  function nouvelle() { panel('Nouvelle partie', p => { const c = (m, t, d) => p.append(btn(`<b>${colle(t)}</b><span>${colle(d)}</span>`, () => { menu(false); title(false); startGame(m); }, 'mode')); c('t', 'Explorateur', 'Les énigmes vont droit au but et les bagarres pardonnent.'); c('c', 'Archéologue', 'Toutes les énigmes dans leur version complète. Les indices du carnet restent facultatifs.'); p.append(btn('Retour', () => menu(false))); }); }
  let tto; function toast(t) { const d = $('#toast'); d.textContent = t; d.style.opacity = 1; clearTimeout(tto); tto = setTimeout(() => d.style.opacity = 0, 2300); }
  function choices(opts, cb) { const c = $('#choices'); c.innerHTML = ''; if (!opts) { c.style.display = 'none'; return; } c.style.display = 'block'; c.scrollTop = 0; opts.forEach((o, i) => { const b = el('button', 'choice'); b.append(el('i', '', i + 1), document.createTextNode(colle(o))); b.onclick = e => { e.stopPropagation(); audioStart(); sfx('click'); cb(i); }; c.append(b); }); if (G.pad) c.firstChild.focus(); }
  function title(on) { G.titre = on; $('#title').style.display = on ? 'block' : 'none'; if (!on) return; const b = $('#tmenu'); b.innerHTML = ''; const a = LS.get('auto'); if (a && CH[a.act]) b.append(btn('Continuer', () => loadState(a), 'big')); b.append(btn('Nouvelle partie', nouvelle, 'big'), btn('Charger', () => slots(false), 'big'), btn('Chapitres', () => recit(0, () => menu(false)), 'big'), btn('', () => voixBascule(), 'big bvoix'), btn('Options', options, 'big'), btn('À propos', () => panel('À propos', p => { for (const t of APROPOS) p.append(el('p', 'help', t)); p.append(btn('Retour', () => menu(false))); }), 'big')); voix(); }
  /* l'état des voix, partout où il s'affiche */
  function voix() { const on = voixVoulue(), b = $('#vx'); b.classList.toggle('non', !on); b.title = on ? 'Couper les voix (V)' : 'Remettre les voix (V)'; b.setAttribute('aria-label', b.title); for (const q of $$('.bvoix')) q.innerHTML = 'Voix : <b>' + (on ? 'oui' : 'non, texte seul') + '</b>'; }
  return { indices, voix, vif: () => $('#title').classList.add('vif'), muet: b => document.body.classList.toggle('muet', b), init, inv, sentence, choices, menu, title, toast, carnet, panel, btn, el, tick, fly, sac, survol, busy(b) { stage.classList.toggle('busy', b); if (b) { sac(false); G.hover = null; sentence(); } else { if (performance.now() - passe < 1500) passe = performance.now(); focusT = null; if (G.pad && G.room && !G.room.noHero) proche(); else survol(); } }, show(v) { $('#ui').style.display = v ? 'block' : 'none'; $('#vx').classList.toggle('seul', !v); if (!v) sac(false); }, loading(v) { $('#loading').style.display = v ? 'block' : 'none'; } };
})();
