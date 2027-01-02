'use strict';
// Le décor conserve ses coordonnées de travail (1920 × 1080).
// Les commandes et les textes sont composés en pixels CSS, indépendamment du dessin.
const ADAPT = HEADLESS ? null : (() => {
  const id = s => document.getElementById(s);
  const gros = matchMedia('(pointer: coarse)'), sansSurvol = matchMedia('(hover: none)');
  const doigt = () => gros.matches || (navigator.maxTouchPoints > 0 && sansSurvol.matches);
  const tactile = e => e.pointerType === 'touch' || e.pointerType === 'pen';
  let api, scene, type, geste, cible, objet, derniere, dateSol = 0, barre, fiche, vu, portrait, occupation;
  const borne = (min, x, max) => Math.max(min, Math.min(x, max));
  function entree(n) {
    if (n === type) return;
    type = n;
    G.pad = n === 'manette';
    document.body.classList.toggle('manette', G.pad);
    G.tactile = n === 'tactile';
    if (G.tactile) G.hover = G.hoverItem = null;
    annule();
    api.fit();
  }
  function init(a) {
    api = a; scene = id('stage');
    barre = id('outils'); fiche = id('actions');
    const change = () => entree(doigt() ? 'tactile' : 'souris');
    change();
    for (const m of [gros, sansSurvol]) m.addEventListener('change', change);
    // Un portable hybride peut changer de périphérique pendant une partie.
    addEventListener('pointerdown', e => entree(tactile(e) ? 'tactile' : 'souris'), true);
    addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse' && !e.buttons && (e.movementX || e.movementY)) entree('souris');
    }, true);
    addEventListener('keydown', e => {
      if (e.isTrusted && !e.ctrlKey && !e.metaKey && !e.altKey && !e.repeat && e.key !== 'Escape') entree('souris');
    }, true);
    addEventListener('blur', annule);
    addEventListener('orientationchange', () => requestAnimationFrame(api.fit));
    document.addEventListener('fullscreenchange', api.fit);
    window.visualViewport?.addEventListener('resize', api.fit);
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(api.fit).observe(id('marges'));
    id('lecture').onclick = () => { if (G.busy && !G.choosing) api.passer(); };
    id('sacx').setAttribute('aria-label', 'Fermer la sacoche');
    id('sacb').setAttribute('aria-label', 'Sacoche');
    id('gear').setAttribute('aria-label', 'Menu');
  }
  function fit() {
    const r = id('marges').getBoundingClientRect(), v = window.visualViewport;
    const w = Math.round(Math.min(document.documentElement.clientWidth, r.width, v && v.scale === 1 ? v.width : innerWidth));
    const h = Math.round(Math.min(document.documentElement.clientHeight, r.height, v && v.scale === 1 ? v.height : innerHeight));
    if (!w || !h) return 1;
    const tactile = G.tactile, adapte = tactile || w < 1160 || h < 630 || h > w * .91;
    portrait = adapte && h > w * .91;
    const appareil = (tactile || doigt()) ? Math.min(w, h) < 600 ? 'telephone' : 'tablette' : 'ordinateur';
    const rail = tactile ? (portrait ? 68 : w > 1050 || h > 560 ? 76 : 58) : 0;
    const k = Math.min((w - (portrait ? 0 : rail)) / W, h / H);
    const x = (w - (portrait ? 0 : rail) - W*k)/2;
    const y = portrait ? borne(47, h * .08, 80) : (h - H*k)/2;
    const decalage = (x, y, k) => 'translate(' + x + 'px,' + y + 'px) scale(' + k + ')';
    const s = scene.style;
    scene.classList.toggle('adapte', adapte);
    scene.classList.toggle('tactile', tactile);
    scene.classList.toggle('vertical', portrait);
    scene.dataset.appareil = appareil;
    scene.dataset.entree = type;
    scene.dataset.orientation = h > w ? 'portrait' : 'paysage';
    G.lectureEcran = adapte;
    Object.assign(s, {width: adapte ? w+'px' : '', height: adapte ? h+'px' : '',
      transform: adapte ? decalage(r.left, r.top, 1) : decalage(r.left + x, r.top + y, k)});
    id('plateau').style.transform = adapte ? decalage(x, y, k) : '';
    for (const [nom, valeur] of Object.entries({rail, gauche:x, haut:y, bas:y+H*k, largeur:W*k, dispo:w, hauteur:h}))
      s.setProperty('--'+nom, valeur+'px');
    id('tson').textContent = tactile ? 'Touchez pour lancer la musique' : '♪ Cliquez pour lancer la musique';
    id('sac').querySelector('small').textContent = tactile ? '· touchez un objet pour l’examiner ou le prendre' : '· faites glisser un objet sur un autre ou dans le décor';
    id('sac').querySelectorAll('.vide').forEach(e => e.hidden = tactile);
    geste = null; vu = ''; derniere = null; occupation = null;
    if (cible) marque(cible);
    if (G.jeu?.disposition) G.jeu.disposition();
    return k;
  }

  const icones = {
    menu:'M3 5h18M3 12h18M3 19h18',
    sac:'M4 7h16l2 13H2zM9 7V4h6v3M4 9l4 4h8l4-4M10 12v4h4v-4',
    livre:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
    oeil:'M2 12Q12-3 22 12 12 27 2 12 M15 12a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
    son:'M2 9h4l6-5v16l-6-5H2zM16 8q4 4 0 8M19 5q7 7 0 14',
    muet:'M2 9h4l6-5v16l-6-5H2zM16 9l6 6m0-6-6 6',
    suite:'M6 5l8 7-8 7m11-14v14',
    passe:'M3 5l7 7-7 7m9-14 7 7-7 7M22 5v14',
    relire:'M3 12a9 9 0 1 0 3-7L3 8m0-6v6h6m3-1v6l3 2',
    ferme:'M5 5l14 14M19 5 5 19'
  };
  function bouton(texte, fn, icone) {
    const b = document.createElement('button');
    b.type = 'button';
    if (icone) {
      b.dataset.icone = icone;
      b.innerHTML = '<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icones[icone]+'"/></svg>';
      b.title = texte; b.setAttribute('aria-label', texte);
    }
    const span = document.createElement('span'); span.textContent = colle(texte); b.append(span);
    b.onclick = e => { e.stopPropagation(); audioStart(); fn(); };
    return b;
  }
  function ferme() {
    cible = objet = null;
    fiche.hidden = true; fiche.replaceChildren();
    id('viseur').style.display = 'none';
    if (fiche.classList.contains('reperes')) G.showHS = false;
    fiche.className = '';
  }
  function annule() { geste = null; ferme(); }
  function marque(t) {
    const r = rectOf(t); if (!r) return;
    const c = id('cv').getBoundingClientRect(), s = scene.getBoundingClientRect();
    const x = borne(12, (r[0]+r[2]/2-G.cam)*c.width/W, c.width-12);
    const y = borne(12, (r[1]+r[3]/2)*c.height/H, c.height-12);
    Object.assign(id('viseur').style,{display:'block',left:c.left-s.left+x+'px',top:c.top-s.top+y+'px'});
    fiche.classList.toggle('haut', !portrait && y > c.height*.54);
  }
  function ouvrir(libelle, classe) {
    ferme();
    fiche.hidden = false; fiche.className = classe;
    const titre = document.createElement('strong'); titre.textContent = colle(libelle);
    fiche.append(titre, bouton('Fermer', ferme, 'ferme'));
  }
  function choisir(t, i) {
    const valide = !G.busy && !api.panneau() && targets().includes(t);
    ferme();
    if (valide) api.action(t, i);
  }
  function propose(t, long) {
    if (!t || !actes(t).length) return ferme();
    if (G.held && !api.compatible(G.held, t)) {
      ferme(); return UI.toast('Impossible avec cet objet. Touchez « Ranger » pour le remettre dans la sacoche.');
    }
    if (G.held || long || cible === t) return choisir(t, long && !G.held ? 1 : 0);
    ouvrir(Maj(nameOf(t)), 'verbes'); cible = t; marque(t);
    actes(t).forEach((v, i) => fiche.append(bouton(pensee(t, v), () => choisir(t, i))));
  }
  function reperes() {
    if (fiche.classList.contains('reperes')) return ferme();
    api.sac(false);
    ouvrir('À portée de vue', 'reperes');
    G.showHS = true;
    const liste = document.createElement('div'); liste.className = 'liste';
    for (const t of targets()) {
      const r = rectOf(t);
      if (!r || r[0]+r[2] < G.cam || r[0] > G.cam + W || r[1] > H || r[1]+r[3] < 0 || !actes(t).length) continue;
      const b = bouton((t.exit ? '→ ' : '')+Maj(nameOf(t)), () => propose(t, false));
      liste.append(b);
    }
    fiche.append(liste);
  }
  function article(idObjet) {
    if (objet === idObjet) return ferme();
    const t = ITEMS[idObjet];
    ouvrir(Maj(nomObjet(idObjet)), 'article'); objet = idObjet;
    fiche.append(bouton('Prendre en main', () => {
      ferme(); api.sac(false); api.prendre(idObjet);
    }));
    actes(t).forEach((v,i) => {
      if (t.tenir && !i) return;
      fiche.append(bouton(pensee(t,v), () => { ferme(); api.objet(idObjet,i); }));
    });
  }
  function toucheScene(e) {
    if (!tactile(e) || !e.isPrimary || G.busy) return false;
    if (api.sacOn()) { ferme(); api.sac(false); return true; }
    geste = {id:e.pointerId, x:e.clientX, y:e.clientY, debut:performance.now(), room:G.room};
    e.currentTarget.setPointerCapture(e.pointerId);
    return true;
  }
  function lache(e, x, y) {
    if (!geste || geste.id !== e.pointerId) return false;
    const p = geste; geste = null;
    if (G.busy || api.panneau() || G.room !== p.room || x < 0 || x > W || y < 0 || y > H) return true;
    const t = hit(x,y), now = performance.now();
    if (t) propose(t, now - p.debut > 460 && Math.hypot(e.clientX-p.x,e.clientY-p.y)<14);
    else if (!fiche.hidden) ferme();
    else {
      const dbl = now - dateSol < 360;
      dateSol = now; api.sol(dbl);
    }
    return true;
  }

  function commandes() {
    const son = voixVoulue();
    const commande = (t, f, icone) => barre.append(bouton(t, f, icone));
    barre.replaceChildren();
    if (!G.tactile || G.titre || api.panneau()) return;
    if (G.choosing) {
      commande('Relire',api.relire,'relire');
    } else if (G.busy) {
      commande('Suite',api.passer,'suite');
      commande('Passer la scène',skipScene,'passe');
    } else if (api.uiVisible()) {
      commande('Sacoche', () => { ferme(); api.sac(!api.sacOn()); }, 'sac');
      if (G.held) commande('Ranger', () => { ferme(); api.poser(); }, 'ferme');
      commande('Repères', reperes, 'oeil');
      commande('Carnet', () => { ferme(); api.carnet(); }, 'livre');
      commande('Menu', () => { ferme(); api.menu(true); }, 'menu');
    }
    commande(son ? 'Couper les voix' : 'Activer les voix', voixBascule, son ? 'son' : 'muet');
  }
  function texte(e, chaine) { if (e.textContent !== chaine) e.textContent = chaine; }
  function tick() {
    if ((type === 'manette') !== !!G.pad) entree(G.pad ? 'manette' : 'souris');
    if (!G.lectureEcran) return;
    const occupe = api.panneau(), libre = G.started && G.s && !G.titre && !occupe && !G.busy && !G.choosing;
    if (!fiche.hidden && (!libre || objet && !api.sacOn())) annule();
    const q = [G.tactile, G.titre, !!G.busy, !!G.choosing, !!occupe, !G.busy && api.uiVisible(), voixVoulue(), !G.busy && G.held].join('/');
    if (q !== occupation) { occupation = q; commandes(); }
    const t = !G.jeu && !G.titre && !G.choosing && G.talk;
    if (t !== derniere) {
      derniere = t;
      const e = id('lecture');
      e.classList.toggle('actif', !!t);
      if (t) {
        const c = CHARS[t.code];
        e.firstElementChild.style.color = c?.col || '#ffc867';
        texte(e.firstElementChild, t.code === 'N' ? '' : t.nom || c?.n || '');
        texte(e.lastElementChild, colle(t.text));
        e.scrollTop = 0;
      }
    }
    // Sur une tablette tournée, afficher l'étape actuelle dans l'espace sous l'image.
    const partie = G.started && G.s && !G.titre && !G.jeu;
    const l = G.lieuDit;
    const contexte = fiche.hidden || (portrait && cible && scene.clientHeight > 620);
    const montrer = libre && !G.noir && !G.talk && !G.showHS && contexte && !api.sacOn() && !G.hover && api.uiVisible();
    const cle = [partie && G.s.act, partie && G.s.room, montrer, G.held, l?.lieu, l?.note, G.titre, !!G.jeu, portrait].join('|');
    if (cle === vu) return;
    vu = cle;
    const chap = id('chapitreMobile'), etape = id('etapeMobile');
    chap.classList.toggle('actif', !!(portrait && partie));
    if (portrait && partie) {
      const c = CH[G.s.act];
      texte(chap.firstElementChild, 'Chapitre ' + (G.s.act+1) + '  ·  ' + (c?.ville || c?.lieu || ''));
      texte(chap.lastElementChild, colle(c?.titre || ''));
    }
    const afficher = montrer && (portrait || l || G.held);
    etape.classList.toggle('actif', !!afficher);
    if (afficher) {
      const c = CH[G.s.act], but = c && (typeof c.but === 'function' ? c.but() : c.but);
      const titre = G.held ? 'En main · ' + nomObjet(G.held) : l?.lieu || G.room?.name || c?.lieu || '';
      const note = G.held ? 'Touchez une cible ou ouvrez la sacoche pour combiner deux objets.' : l?.note || (portrait ? raisonDuLieu() || but : '');
      texte(etape.firstElementChild, colle(titre));
      texte(etape.querySelector('span'), colle(note || ''));
      const objectif = portrait && !G.held && but && but !== note ? colle(but) : '';
      texte(etape.querySelector('p'), objectif);
      etape.querySelector('small').hidden = !!G.held || !G.tactile;
    }
  }
// HUD natif des épreuves. Les coordonnées de la partie suivent toujours le
  // rectangle réel du canvas, y compris dans la vue agrandie et après rotation.
  function epreuve(nom, S, cv, bas) {
    const d = S.def, controle = document.createElement('section'), zone = cv.parentElement;
    controle.className = 'outilsJeu';
    controle.innerHTML = '<div class="guideJeu"><strong></strong><div></div></div><div class="mobJeu"></div><div class="zoomJeu"></div>';
    const [guide, touches, zoom] = controle.children;
    texte(guide.firstChild, colle(d.titre || 'Épreuve'));
    zone.append(controle); controle.append(bas);
    const action = (label, f) => {
      const agir = () => { if (!S.fini) f(); };
      const b = bouton(label, agir);
      // Réagir au contact, même si le doigt reste posé le temps du saut.
      if (nom === 'course' || nom === 'bagarre') {
        b.onpointerdown = e => { if (e.button === 0) { audioStart(); agir(); } };
        b.onclick = e => { if (!e.detail) agir(); };
      }
      touches.append(b);
    };
    const direction = k => { if (d.touche) d.touche(S, 'Arrow'+k); };
    if (nom === 'course') {
      action('Sauter', () => d.saute(S)); action('Se baisser', () => d.baisse(S));
    }
    if (nom === 'bagarre') {
      for (const [nom, geste] of [['Tête','tete'],['Corps','corps'],['Parer','pare'],['Esquiver','esq']]) action(nom, () => d.coup(S, geste));
    }
    if (nom === 'barque') {
      for (const [symbole, k] of [['←','Left'],['↑','Up'],['↓','Down'],['→','Right']]) action(symbole, () => direction(k));
    }
    if (nom === 'coffre') {
      action('− 1', () => d.tour(S, -1)); action('+ 1', () => d.tour(S, 1));
    }
    if (nom === 'radio') {
      action('−', () => direction('Left')); action('+', () => direction('Right'));
    }
    const direct = nom === 'course' || nom === 'bagarre' || nom === 'lance';
    let grand = false;
    const regle = label => {
      const r = document.createElement('input');
      r.type = 'range'; r.min = 0; r.max = 100; r.value = 50; r.setAttribute('aria-label', label);
      r.oninput = () => placer(); return r;
    };
    const rx = regle('Déplacer la vue horizontalement'), ry = regle('Déplacer la vue verticalement');
    const change = bouton('Agrandir', () => {
      grand = !grand; rx.value = ry.value = 50;
      texte(change.firstChild, grand ? 'Vue entière' : 'Agrandir');
      S.disposition();
    });
    if (!direct) {
      zoom.append(change);
      for (const [axe, glissiere] of [['Horizontal', rx], ['Vertical', ry]]) {
        const axeVue = document.createElement('label');
        axeVue.textContent = axe; axeVue.append(glissiere); zoom.append(axeVue);
      }
    }
    const message = document.createElement('div');
    message.className = 'infoJeu'; message.setAttribute('role','status'); zone.append(message);
    let w, h;
    function placer() {
      const k = Math.min(w / W, h / H) * (grand ? 2 : 1);
      const dw = w - W * k, dh = h - H * k;
      const x = dw * (dw < 0 ? rx.value/100 : .5), y = dh * (dh < 0 ? ry.value/100 : .5);
      Object.assign(cv.style, { width: W*k+'px', height:H*k+'px', left:x+'px', top:y+'px' });
      if (!direct) {
        rx.parentNode.hidden = dw > -1; ry.parentNode.hidden = dh > -1;
      }
      message.style.left = w/2 + 'px'; message.style.maxWidth = (w-12)+'px'; message.style.bottom = (scene.clientHeight-h+6)+'px';
    }
    S.disposition = () => {
      S.bas = 0; S.k = {}; S.appui = null;
      if (!G.lectureEcran) {
        cv.removeAttribute('style'); return;
      }
      w = scene.clientWidth - (portrait ? 0 : controle.offsetWidth);
      h = portrait ? Math.min(scene.clientHeight * .52, w * (grand ? 1.13 : H/W)) : scene.clientHeight;
      controle.style.top = portrait ? h+'px' : '0';
      placer();
    };
    S.disposition();
    let precedent;
    S.consigne = () => {
      const aide = typeof d.aide === 'function' ? d.aide(S) : d.aide;
      if (aide !== precedent || G.tactile !== S.auDoigt) {
        precedent = aide; S.auDoigt = G.tactile;
        let t = aide || '';
        if (G.tactile) {
          if (nom === 'bagarre') t = 'Visez la tête ou le corps. Parez ou esquivez ses coups.';
          else if (nom === 'course') t = 'Sautez ou baissez-vous pour éviter les obstacles.';
          else if (nom === 'barque') t = 'Choisissez une direction. Attention aux courants.';
          else t = t.replace(/clic droit/gi,'appui long').replace(/clic gauche/gi,'appui bref')
            .replace(/cliquez(?: sur)?/gi,'Touchez').replace(/puis sur /gi,'puis ')
            .replace(/clic\b/gi,'appui').replace(/avec la souris ou les flèches/i,'au doigt ou avec les boutons')
            .replace(/à la souris/gi,'au doigt').replace(/la souris/gi,'le doigt')
            .replace(/^appui/, 'Appui').replace(/\. appui/g, '. Appui');
          if (d.alternatif && !/appui long/i.test(t)) t += ' Appui long pour ' + d.alternatif + '.';
        }
        texte(guide.lastChild, colle(t));
      }
      const msg = S.msg && S.t - S.msgT < 4 ? S.msg : '';
      texte(message, colle(msg));
    };
  }
  return {init, fit, tick, annule, tactile, article, toucheScene, lache, epreuve};
})();
