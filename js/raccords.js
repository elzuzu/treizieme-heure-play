'use strict';

/* Un trajet relie deux états du jeu. Les indications de temps, de lieu et de
   motif restent muettes et lisibles dans le journal. Aucun délai de lecture
   n'est ajouté sur les allers-retours. Les entrées jouées dans un chapitre
   gardent la main (scène sur une scène de théâtre, lorgnette, plongée…). */
const LIAISONS = [
  "Un billet pour le dernier tram. Vale m’attend au musée.",
  "Le 19 juin, au guichet de la Sorbonne. Leïla m’a dit d’y demander l’heure.",
  "Quelqu’un a annoncé mon cours à la Sorbonne. Je compte bien y assister.",
  "Pour empêcher le naufrage, il faut être à Tunis avant vendredi. Le train de Marseille part ce soir.",
  "À Marseille, on quitte le rapide pour l’hydravion. Il reste une nuit pour retrouver le bac.",
  "La radio vient d’annoncer la mort des rescapés du bac. Leïla a suivi le signal jusqu’à Sidi Bou Saïd.",
  "L’adresse de l’émetteur mène au Grand Hôtel. Suite 23.",
  "Le journal m’accuse d’un vol au théâtre. J’ai quelques heures pour trouver ce que je suis censé voler.",
  "Ceraulo a gravé ce poinçon. Pour le retrouver, Nino veut me montrer un chevalier, au garage.",
  "À Marsala, le comptable de la thonerie peut relier les visages à des bateaux et à des dates.",
  "La croix du registre tombe en pleine lagune. Au port, un passeur connaît les fonds.",
  "Vale nous a donné rendez-vous sur le quai de Galata. Cette fois, je compte bien le voir.",
  "Pour lire la carte des orgues de pierre, il nous faut la bibliothèque de Fahmy.",
  "La carte de Fahmy situe la cloche à Stromboli. C’est là que travaille le fondeur.",
  "Leïla a capté trois mots sur la radio de la vedette. « Messine. Le train. »",
  "Les disques annoncent la mort de quatre mineurs. À Pietrasorda, leurs familles sauront si c’est vrai.",
  "Dans le coffre du directeur, une invitation. La vente commence à onze heures, à la villa Malaspada.",
  "La voiture de Kessler emporte Vale vers le volcan. Il nous reste moins d’un jour.",
  "L’escalier descend sous le cratère. Il faut atteindre l’orgue avant l’émission.",
  "Un camion de citrons nous a pris au pied du volcan. En contrebas, enfin, la mer."
];

// La date de la fiche décrit le premier lieu jouable. Ces introductions
// ouvrent sur une autre heure, parfois la veille ou en pleine nuit.
const DATES_INTRO = {
  1: "19 juin 1939, au petit matin",
  5: "du 23 au 24 juin 1939",
  9: "26 juin 1939",
  17: "nuit du 16 au 17 juillet 1939"
};

// Seulement les ellipses et les passages dont l'autre côté n'est pas évident.
// Les sous-titres de lieu se lisent sur l'image d'arrivée, sans bloquer le jeu.
const PASSAGES = {
  lis_tram: { lis_verriere: "J’ai quitté le tram. La grande porte du musée est restée ouverte." },
  lis_statues: { lis_verriere: () => F.lis_choix && F.police && !F.lis_ligne ? "Retour à la loge pour appeler la police." : "" },
  lis_verriere: { lis_statues: () => F.police && !F.lis_ligne && F.lis_choix ? "Le gardien m’attend dans la galerie." : "" },
  lis_tresor: { lis_toits: "Par la fenêtre du Trésor, au-dessus de la rue." },
  par_cafe: { par_quai: "En face du café, les fenêtres de l’Institut." },
  par_quai: { par_reserve: "Derrière les scellés, au-dessus des archives." },
  par_reserve: { par_institut: () => F.par_coince ? "Par l’échelle du puits, un étage plus bas." : "Un étage plus bas, la chambre noire de Vale." },
  par_amphi: { par_bureau: "Dans les couloirs de la Sorbonne, après le cours." },
  par_bureau: { par_drouot: "De la Sorbonne à la vente des affaires de Vale." },
  par_drouot: { par_atelier: "Chez Leïla, pour écouter le cylindre à l’abri des curieux." },
  par_gare: { par_couloir: "Le rapide de Marseille, après le départ de Paris." },
  par_couloir: { par_toit_train: "Au-dessus de la voiture 7." },
  air_tour: { air_ferry: "De la tour au quai. Leïla m’a précédé à bord." },
  air_cave: { air_salle: "En haut de l’escalier caché derrière le lion." },
  air_salle: { air_sidi: "De retour sur la place, au pied de la maison." },
  pal_chambre: { pal_hotel: "Au rez-de-chaussée. Leïla m’attend près de la réception." },
  pal_hotel: { pal_palier: "Au deuxième, devant la suite 23.", pal_toits: "Tout en haut, au dernier arrêt de l’ascenseur." },
  pal_douane: { pal_marche: "Entre le port et le théâtre, je retrouve Leïla au marché." },
  pal_toits: { pal_suite: "Par le balcon de la suite." },
  pal_marche: { pal_theatre: "Au bout du marché, le petit théâtre." },
  pal_coulisses: { pal_theatre: (_, e) => e === 'soir' ? "Sept heures. La représentation du préfet commence." : "" },
  pal_theatre: { pal_coulisses: (_, e) => e === 'fin' ? "Après le tumulte, derrière le rideau." : "" },
  pal_crypte: { pal_palais: "Par les marches derrière la crypte, jusqu’au grand salon." },
  pal_catacombes: { pal_garage: "Les poursuivants semés, rendez-vous chez Nino." },
  pal_ruelle: { pal_garage: (_, e) => e === 'fin' ? "Au bout de la ruelle, Nino nous ouvre la cour." : "" },
  eau_taverne: { eau_mozia: "Devant les salines, où Leïla m’a devancé." },
  eau_mozia: { eau_tonnara: "Leïla a traversé à marée basse. Je la rejoins à la thonerie." },
  eau_tonnara: { eau_mozia: () => "De retour aux salines, à la fin de l’après-midi." },
  eau_port: { eau_barque: "Au large de Mozia, à l’endroit marqué d’une croix." },
  eau_barque: { eau_fond: "Neuf mètres sous la barque. Leïla tient le tuyau." },
  eau_temple: { eau_barque: () => "À la surface, le long de l’échelle." },
  ist_quai: { ist_bazar: "Depuis le quai, sur la piste de Vale." },
  ist_bazar: { ist_citerne: () => voie('equipe') ? "Sous le bazar, au fond du puits." : "Sous le bazar, au bout de l’escalier." },
  alx_terrasse: { alx_bibliotheque: "Au bout de la galerie de Fahmy.", alx_fouilles: "De l’hôtel au chantier de la tour." },
  alx_fouilles: { alx_hypogee: "Sous la dalle, quarante marches plus bas." },
  feu_quai: { feu_sentier: "À mi-pente, sur le chemin de la forge." },
  feu_forge: { feu_quai: () => F.feu_fini ? "Le lendemain, retour au port par l’escalier." : "" },
  rou_couvent: { rou_barrage: "Sur la route de la gare." },
  rou_barrage: { rou_gare: "Fiumelento. Leïla a passé le barrage avant moi." },
  rou_gare: { vil_train: "À l’aube, sur la plate-forme derrière la locomotive." },
  ter_village: { ter_carreau: "Devant le puits de la soufrière." },
  ter_carreau: { ter_puits: "Sous le carreau, sur les traces des quatre mineurs." },
  ter_sanctuaire: { ter_temple: "La faille débouche à l’air libre." },
  vil_cuisine: { vil_cave: "Au pied du monte-plats.", vil_vente: "Leïla est entrée par la grande porte. Moi, par les cuisines." },
  vil_miroirs: { vil_laboratoire: "Dans la pièce dissimulée derrière la glace." },
  vil_jardin: { vil_gare: "Au-delà du jardin de la villa." },
  etn_refuge: { etn_bois: "Plus haut sur le versant, vers la coupole." },
  etn_honorine: { etn_cratere: "Par le passage d’Onorina, à revers de l’escorte." },
  etn_cratere: { etn_escalier: "Sous la pierre, les marches s’enfoncent dans la lave." },
  etn_pont: { etn_portes: "De l’autre côté du pont." },
  etn_colonne: { etn_orgue: "Au bout de l’ascension, au-dessus des claviers." }
};
const REPERES = {
  air_sidi: "Le lendemain de la reconnaissance, à l’heure de la sieste.",
  pal_douane: "La caisse du ténor doit passer par la douane du port.",
  pal_garage: "Chez Nino. La ruelle du palais est de l’autre côté de la cour.",
  eau_taverne: "Quinze heures. Le comptable prend ses repas ici.",
  rou_couvent: "Deux heures de marche et trois heures de sommeil chez frère Angelo.",
  etn_refuge: "Le 17 juillet à 17 h. C’est l’heure de l’essai.",
  epi_plage: "Le théâtre de Nino marque le point de rendez-vous."
};
// Une voix qui traverse une cloison ou un appareil n'annonce pas une entrée.
// Ces précisions font partie du sous-titrage, jamais du texte envoyé au doublage.
const HORS_CHAMP = {
  par_amphi: { DOY: "au premier rang", CTR: "au premier rang" },
  eau_taverne: { OST: "dans la cuisine", QUA: "derrière l’aquarium" },
  pal_diner: { HBA: "à la table" },
  pal_ruelle: { PLE: "au balcon" },
  air_ferry: { ASA: "à bord" },
  vil_train: { MEC: "dans la locomotive" },
  ter_village: { ASSUN: "dans le village" },
  ter_sanctuaire: { MELO: "sous la voûte" },
  ter_temple: { ASSUN: "à la sortie", MELO: "à la sortie" },
  lis_tram: { REC: "à l’arrière du tram" },
  par_cafe: { FJO: "derrière la vitre" },
  par_reserve: { SBI: "dans la cage du monte-charge" },
  par_atelier: { VAL: "sur le cylindre" },
  par_couloir: { FJO: "derrière la porte du compartiment" },
  par_toit_train: { LEI: "à la trappe" },
  air_salle: { SBI: "à la radio" },
  pal_theatre: { LEI: "en coulisses", SBI: "dans la salle", NIN: "dans les cintres" },
  pal_catacombes: { GRA: "derrière la niche" },
  eau_temple: { LEI: "depuis la barque", PAS: "depuis la barque" },
  ist_citerne: { KES: "dans le dernier pavillon" },
  alx_fouilles: { KES: "au téléphone" },
  feu_sentier: { KES: "imité par Vale", SBI: "au bout du fil", PAS: "au port" },
  feu_crete: { KES: "au téléphone" },
  feu_conduit: { FON: "depuis la forge" },
  vil_miroirs: { FJO: "dans le jardin" },
  vil_laboratoire: { KES: "dans les deux pavillons", SBI: "dans l’escalier" },
  vil_gare: { SBI: "dans le wagon" },
  etn_glaciere: { KES: "sur le cylindre" },
  etn_escalier: { GUI: "en écho" },
  etn_colonne: { KES: "sur la cire" },
  etn_coeur: { KES: "sur le disque", VAL: "au micro" },
  epi_musee: { KES: "au téléphone" }
};
function nomLocuteur(code, texte, acteur) {
  const nom = CHARS[code].n, id = G.s?.room;
  if (G.enCours) return nomPlan(code) || nom;
  if (!id || acteur || G.art || G.card || G.plan || code === 'G' || code === 'N') return nom;
  let source = HORS_CHAMP[id]?.[code];
  if (id === 'eau_taverne' && code === 'QUA' && F.sel_sorti) return nom;
  if (id === 'ter_village' && code === 'ASSUN' && !F.ter_sortie) source = 'à la fenêtre';
  if (id === 'epi_musee' && texte.startsWith('«')) source = 'par courrier';
  if (id === 'etn_cratere' && F.etn_scene === 'oeil' && code === 'LEI') source = 'à l’observatoire';
  if (id === 'etn_colonne' && ['AZI','NIN','REP','FAH','FON','CAP','ROC'].includes(code)) source = 'à la radio';
  if (id === 'etn_coeur' && ['REC','ROC','CAP'].includes(code)) source = 'à la radio';
  if (id === 'etn_orgue' && ['REC','GAR','BOU','CAP','FON','FAH','AZI','ROC','ANG','GUI','NIN','PAS'].includes(code)) source = 'dans les tuyaux';
  return source ? nom + ' · ' + source : nom;
}
// Une marche modifie les coordonnées des habitants dans la déclaration de salle.
// Un chargement depuis le menu doit donner le même résultat qu'un lancement à froid.
// On laisse les accesseurs (p. ex. les personnages portés) aux scripts de la salle.
const placesInitiales = new Map();
for (const r of Object.values(ROOMS)) for (const a of Object.values(r.actors)) {
  const valeurs = {};
  for (const k of ['x','y','flip','cache','parti']) {
    const d = Object.getOwnPropertyDescriptor(a,k);
    if (!d || d.writable) valeurs[k] = d?.value;
  }
  placesInitiales.set(a,valeurs);
}
function reprendrePlaces() {
  for (const [a,init] of placesInitiales) {
    for (const k in init) {
      if (init[k] === undefined) delete a[k];
      else a[k] = init[k];
    }
  }
  G.hero.cache = 0;
  G.lieuDit = G.sortie = G.pnj = G.held = null;
  G.sortieRapide = false;
}
function positionsSalle() {
  const places = {};
  for (const [id,a] of Object.entries(G.room?.actors || {})) {
    const init = placesInitiales.get(a), place = {};
    for (const k in init) {
      if (k === 'x' || k === 'y') {
        if (a[k] !== init[k] && Number.isFinite(a[k])) place[k] = a[k];
      } else if (!!a[k] !== !!init[k]) place[k] = !!a[k];
    }
    if (Object.keys(place).length) places[id] = place;
  }
  return places;
}
function installerPlaces(places) {
  for (const [id,a] of Object.entries(G.room.actors)) {
    const p = places?.[id], init = placesInitiales.get(a);
    if (!p) continue;
    for (const k in init) {
      if ((k === 'x' || k === 'y') ? Number.isFinite(p[k]) : typeof p[k] === 'boolean') a[k] = p[k];
    }
  }
}
function preparerRaccord(r, entree, options) {
  const depart = G.room, de = G.s.room, sortie = G.sortie;
  G.sortie = G.lieuDit = null;
  const changement = de && de !== r.id && depart && depart.id === de && !options.reprise;
  const voisin = changement && depart.ch === r.ch;
  const direct = voisin && !G.noir && G.fadeA < .3 && !G.plan && !G.art && !options.installe &&
    !Array.isArray(entree) && (!entree || entree === de || entree === 'def') && !r.noHero && !depart.noHero && !r.float && !depart.float;
  const seuil = direct && (sortie && depart.hs[sortie.id] === sortie ? sortie :
    Object.values(depart.hs).find(t => t.exit === r.id && vis(t)));
  const ensemble = direct && ['LEI', 'ANG'].filter(c => {
    const a = actorOf(c);
    return a && !a.cache && !a.ko && !a.behind && !a.fixe && !a.deco;
  });
  return { de, id: r.id, entree, voisin, direct, seuil, ensemble, reprise: options.reprise, rapide: G.sortieRapide || presse() };
}
function situer(q) {
  const r = G.room;
  if (q.reprise || q.de === r.id || r.noHero || G.noir || G.plan || G.art) return;
  const visites = G.s.visites || (G.s.visites = {});
  const vu = visites[r.id]; visites[r.id] = 1;
  if (!r.name) return;
  const passage = q.voisin && PASSAGES[q.de]?.[r.id];
  const special = typeof passage === 'function';
  const note = special ? passage(q.de, q.entree) : passage || (!q.voisin && REPERES[r.id]);
  // Une scène peut donner un sens nouveau à un lieu déjà visité.
  const cle = q.de + '>' + r.id + ':' + (q.entree || '');
  if (vu && !(special && note && !visites[cle])) return;
  if (special && note) visites[cle] = 1;
  const lieu = r.name;
  if (!presse()) G.lieuDit = { lieu, note, t: G.time };
  G.log.push(['', note ? lieu + ' — ' + note : lieu]);
  if (G.log.length > 400) G.log.shift();
}
function dessineLieu(c) {
  const l = G.lieuDit;
  if (!l) return;
  if (G.skip) { G.lieuDit = null; return; }
  const dt = G.time - (l.dernier ?? l.t); l.dernier = G.time;
  if (G.noir || G.fadeA > .3 || G.choosing || G.jeu || G.showHS || G.held || G.talk || G.hover) {
    l.t += dt;
    return;
  }
  const t = G.time - l.t, fin = l.note ? 6.8 : 3.8;
  if (t >= fin) { G.lieuDit = null; return; }
  if (G.lectureEcran) return;
  const k = Math.min(1.25, G.opts.txt || 1), x = 78;
  // La deuxième ligne reste fixe. À grande taille, remonter le lieu pour
  // séparer les jambages du nom et les majuscules accentuées de la note.
  const ecart = Math.max(48, Math.round(50*k)), y = l.note ? 976-ecart : 971;
  c.save(); c.globalAlpha = Math.max(0, Math.min(1, t / .28, (fin - t) / .5));
  const f = 'bold ' + Math.round(42*k) + 'px ' + FONT, d = 'italic ' + Math.round(32*k) + 'px ' + FONT;
  c.textAlign = 'left'; c.font = d;
  const w = l.note ? c.measureText(l.note).width : 0; c.font = f;
  const largeur = Math.min(1740, Math.max(w, c.measureText(l.lieu).width));
  const fond = c.createLinearGradient(0, 0, largeur + 228, 0);
  fond.addColorStop(0, 'rgba(12,8,4,.93)'); fond.addColorStop((largeur+80)/(largeur+228), 'rgba(12,8,4,.8)'); fond.addColorStop(1,'rgba(12,8,4,0)');
  c.fillStyle = fond; c.fillRect(0, y-58, largeur+228, l.note ? 82+ecart : 86);
  c.fillStyle = '#efb75b'; c.fillRect(x-25, y-39, 5, l.note ? 43+ecart : 48);
  c.fillStyle = '#fff1d4'; c.fillText(l.lieu,x,y,1740);
  if (l.note) { c.font = d; c.fillStyle = '#f6d7a0'; c.fillText(l.note,x,y+ecart,1740); }
  c.restore();
}

// Le point d'arrivée reste celui de la salle (c'est aussi celui des tests).
// On remonte le dernier pas vers le seuil, sur le sol réellement praticable.
function franchirSeuil(q) {
  const h = G.hero, r = G.room, x = h.x, y = h.y, dir = h.dir, H = depthH(y);
  if (!q.direct || q.rapide || !r.walk || r.noHero || h.hidden || h.cache ||
      !r.entry || (!r.entry[q.de] && !q.seuil) || r.id === 'alx_hypogee') return;
  const retour = Object.values(r.hs).find(t => t.exit === q.de && t.at && vis(t));
  const d = dir === 'r' ? 1 : dir === 'l' ? -1 : 0;
  let a = place(x - d * H * .33, y - (d ? 0 : H * .18));
  if (retour) {
    const b = place(...retour.at);
    const dist = Math.hypot(b[0]-x, b[1]-y);
    if (dist > .12*H && dist < .55*H) a = b;
  }
  const pas = Math.hypot(x-a[0], y-a[1]) > H*.08 && vueLibre(grille(), a, [x,y]);
  // Le compagnon qui voyage avec nous franchit le même seuil. Pas de détour
  // si la pièce est coupée en deux, ni de marche pour une pose assise.
  const amis = [];
  for (const c of q.ensemble) {
    const p = actorOf(c);
    if (!p || p.fixe || p.cache || p.pose || p.ko || p.h || p.deco || p.behind ||
        p.va || p.z || !frames(aimg(p)+'_m') || !dedans(r.walk,p.x,p.y)) continue;
    if (['x','y','flip'].some(k => Object.getOwnPropertyDescriptor(p,k)?.get)) continue;
    const fin = [p.x,p.y], delta = Math.sign(p.x-x);
    if (Math.abs(p.x-x)<H*.32 || Math.abs(p.x-x)>H*3.8) continue;
    // S'il part dans l'autre direction, il passe après le héros et non
    // au même endroit que lui. Garder aussi la place des gens qui attendent.
    const ecart = Math.max(H*.36, (a[0]-x)*delta + H*.36);
    if (Math.abs(p.x-x) < ecart+H*.08) continue;
    const debut = place(x+delta*ecart, y+H*.06);
    if (Math.abs(debut[0]-x)<H*.32 || Math.abs(debut[0]-a[0])<H*.32 ||
        voisins(...debut,p).length || Math.hypot(debut[0]-x,debut[1]-y)>H) continue;
    const L = route(p,...debut).reverse();
    if (L.length < 2 || Math.hypot(L[0][0]-debut[0], L[0][1]-debut[1])>8 || longueur(L)>H*3.9) continue;
    if (amis.some(o => o.delta === delta)) continue;
    amis.push({p, L, delta, fin, flip:p.flip});
  }
  if (pas) [h.x,h.y] = a;
  for (const {p,L,delta} of amis) { [p.x,p.y] = L[0]; p.flip = delta < 0; }
  return async () => {
    await Promise.all([
      pas && walkTo(x,y,dir,true),
      ...amis.map(async ({p,L,fin,flip}) => {
        if (!presse()) await suit(p,L,{vite:longueur(L)>H*1.25});
        [p.x,p.y]=fin; p.flip=flip;
      })
    ]);
  };
}

// Les passagers d'une scène jouée arrivent avant la première image de la salle.
// Cela fonctionne aussi pour un changement de plan au sein du même décor.
async function arriveDistribution(lieu, entree, L, placeHero) {
  if (!HEADLESS) {
    for (const [,a] of L) filmCharge(aimg(a));
    await loadAll(L.flatMap(([,a]) => sheetNames(aimg(a))));
  }
  return go(lieu, entree, { installe() {
    if (placeHero) placeHero();
    for (const a of Object.values(G.room.actors)) {
      if (L.some(([,b]) => b.c === a.c) && vis(a)) a.parti = 1;
    }
    return Promise.all(L.map(([id,a]) => {
      const p = appear(id,a);
      a.t0 = -9;
      return p;
    }));
  } });
}

function legendeChapitre(c, lignes) {
  if (!c.motif) return;
  cx.save(); cx.font = 'italic 38px ' + FONT; cx.fillStyle = '#f2d7ac';
  const L = wrap(c.motif, 1450);
  const y = 735 + lignes*100;
  cx.fillRect(W/2-63,y-55,126,2);
  L.forEach((s,i)=>cx.fillText(s,W/2,y+i*48));
  cx.restore();
}
