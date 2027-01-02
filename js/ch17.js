'use strict';
/* CHAPITRE 18 — L'ETNA. Ne réveillez pas la montagne. 17 juillet 1939, de cinq heures du soir à la nuit (la nouvelle lune était la veille).
   Refuge, puis bois ; de là deux pistes en parallèle : la glacière et la maison d'Onorina ; l'observatoire et le cratère.
   Verrou principal (vider le cratère, F.etn_libre) : ruse à l'observatoire, équipe chez Onorina, action par la coulée.
   Traces pour la suite : etn_cires 'gardees' | 'brisees', etn_sandale 'rendue' | 'musee', etn_cloche 1 si Indy a sonné l'alarme, etn_huber 'parti' | 'battu'. */
CH[17] = {
  titre: 'Ne réveillez pas la montagne', lieu: `Versant sud de l'Etna`, ville: 'Etna', date: '17 juillet 1939, cinq heures du soir', image: 'cine_17a', debut: 'etn_refuge', entree: 'def',
  but: () => !F.etn_monte ? `Passer l'escorte et monter. L'émission est à vingt-trois heures cinquante-sept.` : !F.etn_gonio ? `Relever le signal en trois endroits avec le cadre de Leïla pour localiser l’émetteur.` : !F.etn_cires && G.s.seen['room:etn_glaciere'] ? `Retrouver les disques de cire dans la glacière.` : !F.etn_libre ? parVoie({ ruse: `Faire évacuer le cratère par sa propre escorte.`, equipe: `Entrer dans le cratère avec la neige d'Onorina.`, action: `Entrer dans le cratère par où personne n'entre.` }) : !F.etn_ouvert ? `Trouver la porte que Kessler ne connaît pas.` : `Descendre.`,
  resume: 'Les voitures de Kessler se sont séparées sur les pentes de l’Etna. Leïla compte sur un essai de transmission pour repérer l’émetteur. À 23 h 57, les voix volées seront sur les ondes.',
  acquis: { f: { etn_cires: 'gardees', etn_sandale: 'rendue', etn_histoire: 1, etn_huber: 'parti' }, inv: ['etn_essai', 'etn_cires', 'etn_lampe2'] },
  async intro() {
    music('volcan');
    await art('cine_17a', `N: Nuit du 16 au 17 juillet 1939. Pas de lune. L'Etna fournit l'éclairage.
N: Vale et Kessler montent vers l'émetteur. Ce soir, à minuit moins trois, il couvrira la Méditerranée. Nous avons une journée et quatre biscuits.`);
    await enquete('phares');
    await enquete('appels');
    await go('etn_refuge', 'def');
  },
};

/* ---------- objets ---------- */
I('etn_cadre', `le cadre de Leïla`, { look: tour(`Quarante mètres de fil de cuivre autour d'un cadre de tableau. Le tableau est resté à la villa. Il représentait un cheval, et le cheval avait l'air soulagé.`, `Ça ne dit pas ce qu'on raconte. Ça dit d'où ça vient. Beaucoup de gens gagneraient à en avoir un.`), use: () => etnaReleve(), pensee: { use: `Faire un relevé d'ici > Refaire un relevé d'ici`, look: `Examiner le cadre de Leïla` } });
I('etn_granit', `le caillou étiqueté`, { look: tour(`Une lave noire, pleine de trous, encore un peu grasse de cendre. Et une étiquette de musée, au bout d'une ficelle : « Granit. Etna, versant sud. »`, `C'est comme trouver un hareng avec l'étiquette « Rossignol ».`), use: `Il a déjà un travail : prouver que quatre hommes mentent. C'est beaucoup, pour un caillou.` });
I('etn_figue', `la figue de Barbarie`, { look: `Rouge, mûre, et encore armée. J'ai deux épines dans le pouce. Je ne lui en veux pas : à sa place, j'aurais visé les yeux.`, use: `Je préfère la donner à quelqu'un qui a les lèvres plus solides.` });
I('etn_lampe', `la lampe à carbure`, { look: tour(`Une lampe de mineur en laiton. En bas, une poignée de carbure de calcium. En haut, un réservoir. Vide.`, `Le principe est simple : une goutte d'eau tombe sur le carbure, le carbure fait du gaz, le gaz fait de la lumière. Il ne manque que la goutte.`), use: `*sfx declic\nLa molette fait des étincelles. Sans eau, pas de gaz. Sans gaz, je fais des étincelles, c'est tout. J'ai des collègues dans ce cas.` });
I('etn_lampe2', `la lampe allumée`, { look: `Une petite flamme blanche, très droite, qui sent l'ail. C'est le carbure. En fouille, on finit par trouver que ça sent la maison.`, use: `Elle éclaire déjà. Je ne vais pas lui demander des compliments.`, img: 'etn_lampe2' });
I('etn_sandale', `la sandale de bronze`, { look: tour(`Une sandale grecque, en bronze, pied gauche. Pointure quarante, à peu près. Les lanières ont gardé la forme d'un pied. Le pied, lui, n'est jamais redescendu.`, `Sous la semelle, trois tenons. On ne met pas de tenons sous une chaussure. On en met sous une clé.`), use: `J'ai essayé, bien sûr. Elle me serre au cou-de-pied. Pour un immortel, il avait de petits pieds.` });
I('etn_essai', `l'essai de voix de Kessler`, { look: () => etnaEcouter(), pensee: `Réécouter l'essai de Kessler` });
I('etn_cires', `la caisse de cires`, { look: `Douze disques de cire dans leur feutre, du givre sur les tranches. Douze voix très connues, qui n'ont jamais dit ce qu'on y entend. Il faut les garder au froid. Comme le poisson, et pour la même raison.`, use: `Les écouter toutes ? Leïla l'a fait. Elle a demandé à marcher seule un moment.` });
X('etn_figue', 'etn_granit', () => D(`Je pose la figue à côté du caillou. L'un des deux est exactement ce que dit son nom.`));
X('etn_lampe', 'etn_cadre', () => D(`Le cadre écoute, la lampe éclaire. Séparément, ils sont excellents. Ensemble, c'est un lampadaire.`));
X('etn_sandale', 'etn_granit', () => D(`*pose pense\nLe caillou et la sandale ont la même épaisseur. À un cheveu près. Je ne sais pas encore à qui raconter ça.`));

RELIQUE('jeton_neige', 17, `le jeton de l'évêque`, `Un jeton de plomb du dix-huitième siècle, frappé d'une mitre. Bon pour une charge de neige. L'évêque de Catane en avait le monopole : on péchait en hiver, il vendait la glace en été.`);
RELIQUE('livre_etna', 17, `la page du livre des voyageurs`, `Une page de 1835, tachée de vin. Un romancier français y raconte son ascension de l'Etna, à la course, dans la tempête, porté par son seul courage. Dessous, d'une autre main : « À dos de mulet. Le guide. »`);
COUPURE('journal_etna', 17, 'Le journal du 17 juillet 1939', `Londres envoie aujourd'hui à Varsovie le général Ironside, inspecteur des forces d'outre-mer. Il doit demander aux Polonais ce qu'ils feraient. Les Polonais comptent lui poser la même question.
Au Tour de France, René Vietto porte le maillot jaune. L'Italie n'a pas envoyé de coureurs. Elle publie quand même les résultats, en tout petit.
À Londres, hier soir, un baronnet en chemise noire a réuni ses partisans dans la salle d'Earls Court. La plus grande réunion du monde, dit-il. Il y a compté trente mille personnes. Les autres en ont trouvé vingt mille. Un désaccord est annoncé sur les photographies.
Etna : activité soutenue au cratère central. « Rien d'anormal », dit la préfecture, qui est à trente kilomètres.`);

/* ---------- objectifs et indices ---------- */
OBJ(17, 'monter', `Passer l'escorte`, () => 1, () => F.etn_monte, [`Sur ce sentier, on laisse passer deux choses : les savants et la neige.`, `La guide va chercher la neige. Elle ne se met pas en route avec des menteurs, et sa mule boude. Autre solution : un carabinier court toujours vers une cloche.`, `Fouille la charrette des échantillons, donne le caillou étiqueté à la guide. Fais tomber une figue de Barbarie d'un coup de fouet, donne-la à la mule, puis dis à la guide qu'on y va. Ou bien, plus bruyant : un coup de fouet sur la cloche de la chapelle.`]);
OBJ(17, 'capter', `Trouver d'où part l'émission`, () => has('etn_cadre') || F.etn_gonio, () => F.etn_gonio, [`Un relevé donne une ligne. Il en faut trois pour faire un point.`, `Sers-toi du cadre à l'air libre, dans trois endroits différents. Sous terre, il est sourd.`, `Utilise le cadre de Leïla sur la place, dans le bois de bouleaux et à l'observatoire. Là-haut, il faut d'abord éloigner le faux géologue : pose-lui tes questions d'examen, puis dis-lui qu'il est recalé. Sur la carte, tourne chaque antenne jusqu'à la barre pleine, puis clique au croisement.`]);
OBJ(17, 'glace', 'Trouver la porte que Kessler ne connaît pas', () => F.etn_gonio && !F.etn_noir, () => G.s.seen['room:etn_glaciere'], ['Sur cette montagne, quelqu\'un vend de la neige en plein juillet.', 'La neige se garde au frais, sous une cabane, dans le bois.', 'Dans le bois, passe la porte de la cabane et descends dans la glacière.']);
OBJ(17, 'voix', `Trouver où Kessler garde ses voix`, () => G.s.seen['room:etn_glaciere'], () => F.etn_cires, [`La cire n'aime pas la chaleur. Un volcan non plus n'aime pas la fraîcheur, mais on ne lui a rien demandé.`, `Dans la glacière, tous les blocs portent la marque de l'évêque. Sauf un.`, `Descends le bloc suspendu : enroule le fouet autour du poteau pour freiner la corde. Ou lâche tout, si les disques ne t'intéressent pas en un seul morceau.`]);
OBJ(17, 'noir', `Traverser le tunnel`, () => F.etn_noir, () => G.s.seen['room:etn_honorine'], [`Quelqu'un a laissé une lampe. Elle a tout, sauf soif.`, `Une lampe à carbure s'allume avec de l'eau. La neige, c'est de l'eau qui prend son temps.`, `Prends la lampe sur le traîneau, dans la glacière, et mets-la dans le tas de neige. La fontaine de la place marche aussi. Puis entre dans le tunnel.`]);
OBJ(17, 'dessin', 'Comprendre le dessin d\'enfant', () => G.s.seen['room:etn_honorine'], () => F.etn_histoire, ['Un volcan qui sourit, et une chaussure en plein milieu. Les enfants dessinent ce qu\'on leur a montré.', 'Le dessin est épinglé chez Onorina. Elle sait forcément qui l\'a fait.', 'Regarde le dessin d\'enfant, sous l\'urne, puis parle du dessin à Onorina.']);
OBJ(17, 'sandale', `Rendre sa chaussure au philosophe`, () => F.etn_histoire, () => F.etn_ouvert, [`Les faux géologues ont pris le thé chez Onorina. Ils ne savaient pas ce qu'ils emportaient.`, `Ils avaient une table bancale. À l'observatoire, quelque chose cale le pied du gramophone.`, INDICE(() => (has('etn_sandale') || F.etn_calee ? '' : (has('etn_granit') ? '' : `Prends un caillou étiqueté dans les charrettes du fond, sur la place. `) + (F.etn_sbi ? '' : `À l'observatoire, fais passer son examen au faux géologue : recalé, il s'en va. `) + `Remplace la sandale par le caillou étiqueté, qui a la même épaisseur. `) + `Quand le cratère est libre, mets la sandale dans le creux, au centre du sceau de pierre.`)]);
OBJ(17, 'sceau', 'Descendre sous le sceau', () => F.etn_ouvert, () => G.s.seen['room:etn_escalier'], ['Le philosophe a retrouvé sa chaussure. Il a laissé la porte ouverte.', 'Sous le sceau, il y a des marches.', 'Dans le cratère, descends les marches sous le sceau.']);
OBJ(17, 'crat_r', `Vider le cratère, par la ruse`, () => F.etn_gonio && voie('ruse'), () => voie('ruse') && F.etn_libre, [`Le brigadier croit l'aiguille, pas la montagne. Il suffit que l'aiguille change d'avis.`, `Sa consigne dit ce qu'il doit faire si le tracé passe la ligne rouge. À l'observatoire, le tracé de 1928 montre à quoi ressemble une vraie colère.`, `Regarde le tracé encadré du 2 novembre 1928, puis sers-toi du gramophone et règle les trois boutons jusqu'à ce que les deux courbes se confondent. Ensuite, téléphone au brigadier et rappelle-lui sa consigne.`]);
OBJ(17, 'crat_e', `Vider le cratère, tous ensemble`, () => F.etn_gonio && voie('equipe'), () => voie('equipe') && F.etn_libre, [`La neige passe partout. Il faut seulement devenir de la neige.`, `Onorina livre la glace de Kessler. Deux sacs, une mule, et un problème de poids.`, `Va chez Onorina, par le tunnel de la glacière, et propose-lui de monter avec la neige. Pour équilibrer les sacs : Leïla, la neige et le cadre font mon poids.`]);
OBJ(17, 'crat_a', `Vider le cratère, à ma façon`, () => F.etn_gonio && voie('action'), () => voie('action') && F.etn_libre, [`Ils surveillent le sentier. Pas la coulée. Personne ne surveille une coulée.`, `De la galerie de l'observatoire, on descend droit sur la lave de ce matin. Elle porte, à condition de ne pas s'arrêter.`, `Monte l'escalier en colimaçon de l'observatoire et cours : saute par-dessus les bombes, baisse-toi sous les branches. Au bout, il faudra se battre, ou perdre avec élégance.`]);
OBJ(17, 'piliers', `Lire les piliers d'Empédocle`, () => G.s.seen['room:etn_escalier'], () => F.etn_lu, [`Le parapet a cinq piliers. Le sculpteur n'en a jamais fait un pour rien.`, `Chaque pilier donne un nom à un signe. L'eau, ici, n'est pas Poséidon : c'est une femme qui pleure.`, `Regarde les cinq piliers, puis l'inscription. Feu : Zeus. Vent : Héra. Terre : Hadès. Mer : Nestis. Main : l'Amour. Serpent : la Haine.`]);
OBJ(17, 'lave', 'Descendre dans la montagne', () => F.etn_lu, () => false, ['Les piliers ont dit ce qu\'ils avaient à dire.', 'Le chemin est de l\'autre côté du parapet.', 'Prends l\'escalier dans la lave.']);

/* ---------- le cadre de Leïla : trois relevés ---------- */
/* il sort le cadre de la sacoche et le tient droit par le manche tant qu'on écoute ; « tourne » le fait pivoter */
async function etnaCapte(texte) {
  const h = G.hero, lei = actorOf('LEI'); if (presse()) return D(texte); h.dir = lei && lei.x < h.x ? 'r' : 'l'; await sortObjet('etn_cadre'); const o = G.tenu, t0 = G.time; let on = 1; cadreVers(cadreGros(h.x + (lei && Math.abs(lei.x - h.x) < 500 ? (lei.x - h.x) / 2 : 0), h.y - depthH(h.y) * .55, 1.6), 700);
  (function q() { if (!on || G.tenu !== o) return; if (!h.walk) { h.pose = 'donne'; h.tpose = G.time; } const u = G.time - t0; o.pivot = u < 3.2 ? 1.25 * Math.sin(u * 1.9) * (1 - u / 3.2) : .12 * Math.sin(u * .8); requestAnimationFrame(q); })();
  try { await D(texte); } finally { on = 0; if (o) o.pivot = 0; if (presse() && G.tenu === o) G.tenu = null; if (h.pose === 'donne') h.pose = null; /* il le range : le geste se joue jusqu'au bout */ await cadreVers(null, 500); }
}
async function etnaReleve() {
  const p = G.s.room; if (F.etn_gonio) return D(`Trois traits, un point. Inutile de vérifier : il compte encore. Il en est à neuf.`);
  if (['etn_glaciere', 'etn_honorine', 'etn_escalier'].includes(p)) return D(`LEI: Sous la pierre, le cadre est sourd. C'est reposant, remarque.`);
  if (p === 'etn_cratere') return D(`L'aiguille tourne comme un chien qui va se coucher. Nous sommes dessus.`);
  const k = { etn_refuge: 'etn_r1', etn_bois: 'etn_r2', etn_observatoire: 'etn_r3' }[p]; if (!k) return D(`Pas ici.`);
  if (p === 'etn_observatoire' && !F.etn_sbi) return D(`Sous le nez du monsieur en gris ? Il va me demander à quoi ça sert, et j'aurai l'air plus savant que lui.`);
  if (!F[k]) { F[k] = 1; gagne(k, 5);
    await etnaCapte({ etn_r1: `LEI: Tiens-le droit. Tourne. Encore. Trop loin. Là.
*sfx radio
RAD: ... elf. Zwölf. Dreizehn.
*wait 300
RAD: Eins. Zwei. Drei...
Un homme compte jusqu'à treize, en allemand. Puis il recommence. Il a une voix de comptable à qui on aurait confié un secret.
LEI: Un essai de ligne. Il règle le niveau. Direction nord-est.
Droit sur la coupole de l'observatoire.
LEI: Droit dessus, ou droit derrière. Un trait ne dit pas où il s'arrête. C'est comme les discours.`, etn_r2: `*sfx radio
RAD: ... sieben. Acht. Neun...
LEI: Plus à l'est. Nettement plus à l'est.
Alors ce n'est pas la coupole.
LEI: Ça passe à côté. Kessler a planté une belle antenne sur l'observatoire pour que tout le monde la voie. Je n'ai jamais fait confiance aux antennes qui se montrent.`, etn_r3: `*sfx radio
RAD: ... zwölf. Dreizehn.
LEI: Nous sommes dans l'observatoire, avec l'antenne au-dessus de la tête, et le signal vient de dehors.
Donc, l'antenne...
LEI: C'est un épouvantail. Le fil n'est même pas soudé. Il est noué. Avec une rosette.` }[k]); }
  else await D(`J'ai déjà un trait d'ici. Il en faut d'ailleurs.`);
  const n = ['etn_r1', 'etn_r2', 'etn_r3'].filter(q => F[q]).length; if (n < 3) return D(n === 1 ? `LEI: Un trait. Il nous en faut trois, de trois endroits à l'air libre.` : `LEI: Deux traits. Deux traits se croisent toujours quelque part, même quand on se trompe. Le troisième sert à savoir.`);
  await D(`LEI: Trois. Donne la carte. Et ton dos, il n'y a pas de table.`);
  const ok = await essai('gonio', { titre: 'Trois traits sur une montagne', aide: `Orientez chaque cadre jusqu’à remplir sa jauge. Cliquez ensuite au croisement des trois faisceaux.`, postes: [{ x: 130, y: 500, nom: 'la place' }, { x: 300, y: 210, nom: 'le bois' }, { x: 560, y: 440, nom: `l'observatoire` }], cible: [742, 236] });
  if (!ok) return D(`LEI: Arrête de respirer. Ça fait bouger la Sicile. On recommencera.`);
  F.etn_gonio = 1; gagne('etn_gonio', 15); await D(`*pose shock
Les trois traits se croisent au milieu du cratère. Il n'y a rien, au milieu du cratère. C'est même la définition.
LEI: Pas dedans. Dessous.
*wait 400
LEI: Fahmy avait dessiné le troisième orgue avec une porte, et il n'a jamais voulu nous dire où. Il a rougi.
On ne rougit pas pour une porte.
LEI: Pour une porte ridicule, si.`);
}
/* ---------- l'essai de Kessler : à réécouter, il servira ---------- */
function etnaEcouter() { return D(`*pose reach
Une épingle, un cornet de papier. Le plus vieux phonographe de poche du monde.
*sfx declic
KES: Essai, K. Un, deux. Ici Kessler.
KES: Un ordre se donne une seule fois. N'obéissez à aucun client : un client paie, il ne commande pas.
KES: Le client n'a pas besoin de la vérité. Il a besoin d'être le premier à l'entendre. Quelqu'un imite toujours quelqu'un.
KES: Ma voix est sèche. Maintenant, du thé. Et coupez ce courant d'air, la cire n'aime pas ça.
*sfx declic
*set etn_ecoute`); }

/* ---------- Leïla, partout ---------- */
function etnaCires() {
  return F.etn_louche
    ? `LEI: Ce bloc suspendu dans la glacière me tracasse. Tu as vu la poulie ?`
    : `LEI: Dans la glacière, tu as vu la marque sur les blocs de neige ? Je voudrais vérifier s'ils la portent tous.`;
}
function etnaPoint() {
  if (!F.etn_monte) return !F.etn_preuve ? `LEI: Le brigadier laisse passer les savants et la neige. Je ne te vois pas en flocon, mais je peux me tromper. Fouille les charrettes, pour commencer. Elles ont l'air trop bien bâchées.` : `LEI: La guide te croit. Sa mule, pas encore.`;
  if (!F.etn_gonio) {
    const lieux = [['etn_r1', 'sur la place'], ['etn_r2', 'dans le bois'], ['etn_r3', "à l'observatoire"]]
      .filter(([cle]) => !F[cle]).map(([, lieu]) => lieu);
    if (!lieux.length) return `LEI: J'ai les trois relevés. Ressors le cadre à l'air libre, qu'on reprenne le tracé sur la carte.`;
    if (lieux.length === 1) return `LEI: Encore un relevé ${lieux[0]} et je pourrai situer l'émetteur.`;
    if (lieux.length === 2) return `LEI: Il me manque deux relevés. Prends le cadre ${lieux[0]} et ${lieux[1]}.`;
    return `LEI: Sors le cadre sur la place, dans le bois et à l'observatoire. Avec ces trois directions, je trouverai l'émetteur.`;
  }
  if (!F.etn_cires && G.s.seen['room:etn_glaciere']) return etnaCires();
  if (!F.etn_cires) return `LEI: Ses voix sont en cire, et nous sommes sur un volcan. Il les garde forcément au frais. Il y a une cabane, dans le bois, avec de la paille devant la porte.`;
  if (!F.etn_histoire) return `LEI: Il y a une porte dans ce cratère. Onorina doit savoir où. Elle habite au bout de la glacière, elle nous l'a dit.`;
  if (!has('etn_sandale') && !F.etn_ouvert) return `LEI: Une sandale de bronze. Si j'étais un faux géologue avec une table bancale, je ne regarderais pas trop ce que je glisse dessous.`;
  if (!F.etn_libre) return parVoie({ ruse: `LEI: Ils sont trois dans le cratère. Le brigadier a une consigne. Il lui manque une aiguille affolée et un coup de téléphone.`, equipe: `LEI: Ils sont trois dans le cratère, et ils attendent de la glace. Je dirais bien quelque chose sur toi et le froid. Allons voir Onorina.`, action: `LEI: Ils sont trois. Toi, tu regardes la coulée. Je connais ce regard. La dernière fois, il a fallu te recoudre.` });
  return F.etn_ouvert ? `LEI: On descend. Après toi. C'est une politesse, et une précaution.` : `LEI: Le sceau du cratère, et une sandale de bronze. Je ne pensais pas prononcer cette phrase avec un diplôme d'ingénieur.`;
}
const etnaLeila = () => tree('etn_lei', [
  { q: 'Où en sommes-nous ?', keep: 1, mute: 1, a: () => D(etnaPoint()) },
  { q: 'Tu crois que Vale est vivant ?', a: `LEI: Oui. Kessler ne casse pas ses outils avant la fin du travail.
*wait 300
LEI: Et Vale ne mourra pas sans avoir vérifié si ça marche. C'est affreux à dire. C'est aussi ce qui le garde debout.` },
  { q: `On s'habitue, au tutoiement ?`, a: `LEI: C'est pratique. On gagne une syllabe par phrase. Sur une nuit comme celle-ci, ça peut compter.
C'est la seule raison ?
LEI: C'est la seule que je te donne.` },
  { q: 'Tu as peur ?', if: () => F.etn_monte, a: `LEI: J'ai posé une antenne sur un minaret, une autre sur une prison. Je sais avoir peur en travaillant.
LEI: Ce qui m'inquiète, c'est autre chose. J'ai dessiné ses cornets. Ceux qui vont hurler ce soir sur toute la Méditerranée. Ils sont très bien faits.` },
  { q: 'Et si on arrive trop tard ?', if: () => F.etn_gonio, a: `LEI: Alors à minuit moins deux, deux amiraux entendront un ordre. Ils se demanderont s'il est vrai. Pas longtemps.
LEI: Il ne compte pas les convaincre. Il compte sur le temps qu'ils mettront à vérifier.` },
  { q: 'Et demain ?', if: () => F.etn_histoire, a: `LEI: Demain, il fera jour. C'est déjà une prévision risquée.` },
  { q: 'Continuons.', end: 1, mute: 1 },
]);

/* ================= LE REFUGE ================= */
R('etn_refuge', {
  ch: 17, name: 'La place, au-dessus des vignes', bg: 'bg_etn_refuge', amb: 'montagne', music: 'volcan', sc: [750, 215, 1000, 430], fx: [['dust', 46, '190,180,170']],
  walk: [[215, 830], [1000, 780], [1250, 768], [1900, 766], [2480, 766], [2560, 732], [2620, 690], [2705, 690], [2732, 745], [2715, 845], [2610, 895], [2535, 912], [2495, 958], [2380, 990], [2330, 1045], [500, 1045], [420, 1000], [350, 935], [250, 905]],
  obs: [pave(180, 770, 765, 812), pave(590, 755, 975, 790), rond(1551, 780, 292, 30), { si: () => F.etn_meubles, p: pave(1575, 915, 1825, 955) }, { si: () => !F.etn_monte, p: pave(2050, 836, 2310, 858) }],
  fg: [{ z: 2000, p: [[0, 585], [40, 592], [64, 660], [86, 700], [74, 768], [100, 766], [150, 772], [168, 815], [152, 850], [160, 868], [190, 868], [194, 900], [176, 925], [165, 950], [245, 916], [320, 940], [345, 985], [380, 1010], [396, 1056], [440, 1050], [485, 1080], [0, 1080]] }, { z: 2000, p: [[0, 0], [150, 0], [215, 60], [130, 140], [70, 290], [60, 420], [0, 520]] }, { z: 2000, p: [[2859, 610], [2800, 660], [2770, 700], [2766, 760], [2750, 805], [2770, 868], [2690, 868], [2640, 905], [2560, 915], [2525, 968], [2400, 996], [2368, 1052], [2285, 1080], [2859, 1080]] }],
  entry: { def: [1190, 830, 'r'], etn_bois: [2480, 850, 'l'] },
  async first() {
    await D(`Cinq heures du soir. Il pleut de la cendre sur la place, et personne ne lève la tête.
LEI: Ils n'ont pas l'air inquiets.
C'est de la politesse. Ici, on ne dévisage pas la voisine.
*cam 2100
*sfx boom
*shake 5
GUI: Tais-toi un peu, j'ai du monde.
*wait 700
La montagne se tait. C'est une coïncidence. Une coïncidence de quatre secondes.
*cam 2600
CAR: Le sentier est fermé ! Danger d'éruption ! Seule la mission scientifique est autorisée à monter !
*cam x
LEI: Une mission scientifique. Kessler a encore loué des costumes.
*give etn_cadre`);
    if (F.aziz === 'famille') {
      await D(`*cam 1560
*face r
*pose pointe
*geste AZI 2
Aziz ! Ici, devant la poste !`);
      await ditPlan(17, 13);
      await D('*cam x');
    } else await ditPlan(17, 14);
    await D('*sfx radio');
    await ditPlan(17, 19);
  },
  actors: {
    lei: { c: 'LEI', x: 1010, y: 850, talk: () => etnaLeila(), look: tour(`Elle a dormi trois heures dans une étable, et elle a l'air de sortir d'un rendez-vous. Moi, j'ai l'air d'être resté dans l'étable.`, `Elle cherche un poteau, un fil, n'importe quoi. Il n'y en a pas. Certains regardent les monuments. Elle, elle regarde ce qui devrait passer au-dessus.`), pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_granit: `LEI: « Granit. » Même moi, je sais que non. Montre-le à quelqu'un que ça mettra en colère.`, etn_figue: `LEI: Je les aime sans les épines. Je suis une femme simple.`, etn_lampe: `LEI: Il lui faut de l'eau. Pas à côté. Dedans.`, '*': `LEI: Garde. J'ai déjà les piles.` } },
    car: { c: 'CAR', x: 2585, y: 800, flip: true, manies: [7], if: () => !(F.etn_libre && voie('ruse')), talk: () => etnaBrigadier(), look: tour(`Un brigadier de carabiniers. Il est posté dos au volcan. On lui a dit de surveiller le sentier. On ne lui a rien dit du volcan.`, `Sa consigne dépasse de sa poche. Elle est pliée en huit, et usée aux plis. Il doit la relire le soir.`), pensee: 'Discuter avec le brigadier > Insister auprès du brigadier|Observer le brigadier', on: { etn_granit: `CAR: « Granit. » C'est écrit. Et alors ?
C'est de la lave.
CAR: C'est écrit « granit », monsieur. À la machine.
Je l'envie, parfois.`, etn_figue: `CAR: Pas en service. Et pas avec des gants blancs.`, etn_cadre: `CAR: Un cadre sans tableau ? Vous êtes de Milan ?`, photo: `CAR: C'est vous, de dos. Avec six doigts. Non : cinq. Non... Rangez ça, monsieur, j'ai une affiche qui dit autre chose.`, fouet: `CAR: Je n'ai pas de consigne pour le fouet. Ne m'obligez pas à en demander une.`, '*': `CAR: Je ne peux rien accepter. Même les conseils.` } },
    gui: { c: 'GUI', x: 1985, y: 868, if: () => !F.etn_monte, talk: () => etnaGuide(), look: tour(`Cape de laine, godillots, une tresse grise et des yeux clairs à force de regarder de la neige. Elle discute avec quelqu'un. Je cherche qui. C'est la montagne.`, `Elle a posé son bâton en travers du chemin. Pas contre moi. Contre l'avis général.`), pensee: 'Parler à la guide > Reparler à la guide|Observer la femme au bâton', on: { etn_granit: () => etnaPreuve(), etn_figue: `GUI: Pas à moi. Moi, je ne boude pas.`, etn_cadre: `GUI: Une oreille carrée ? Le vieux monsieur anglais en avait des rondes.`, photo: `GUI: Vous êtes de dos. On ne reconnaît personne de dos, sauf les gens qui s'en vont.`, '*': `GUI: Je n'ai pas de poche pour ça. J'ai une mule pour ça, et elle boude.` } },
    azi: { c: 'AZI', x: 1720, y: 862, flip: true, manies: [6], if: () => F.aziz === 'famille' && !F.etn_libre, talk: () => etnaAziz(), look: `Aziz. Il tape du morse sur la margelle, les yeux fermés. Trois doigts, maintenant. Il a fait douze heures de bateau pour venir taper sur une fontaine.`, pensee: 'Retrouver Aziz > Reparler à Aziz', on: { etn_cadre: `AZI: Le bobinage de Madame Mansour. Je le reconnaîtrais les yeux fermés. Je l'ai fait, d'ailleurs. On s'ennuyait, à la station.`, '*': `AZI: Merci, docteur. Ma main va mieux quand elle est vide.` } },
  },
  props: {
    meubles: { img: 'pr_epi_meubles', x: 1700, y: 952, h: 262, ombre: 0, if: () => F.etn_meubles },   // la place déménagée par la cloche
    mule: { img: 'pr_etn_mule', x: 2180, y: 856, h: 275, n: 'la mule Duchessa', if: () => !F.etn_monte, at: [2010, 905, 'r'], look: tour(`Des pompons rouges, deux sacs vides, et le regard de quelqu'un qui a lu mon dossier.`, `Une mule ne refuse jamais d'avancer. Elle attend qu'on ait une meilleure raison.`), talk: tour(`Bonjour, Duchessa.\nElle tourne une oreille. Une seule. C'est un début.`, `Vous avez un très joli pompon.\nElle souffle. Même à l'ambassade, on m'a fait meilleur accueil.`), use: () => D(F.etn_mule ? `Elle me regarde monter le pied, puis me regarde le reposer. Nous nous comprenons.` : `Je tire doucement sur la longe. Rien. Je tire plus fort. Rien, mais avec du mépris.`), on: { etn_figue: () => D(`*pose reach
*lose etn_figue
Elle la mange avec la peau, les épines et une lenteur considérable. Elle ne m'a pas quitté des yeux.
C'est une promesse, ou une menace. Dans les deux cas, elle avancera.
*set etn_mule
*pts etn_mule 5
GUI: Elle vous a pris la main avec ?
Non.
GUI: Alors elle vous aime bien.`), etn_granit: `Elle le renifle, et elle détourne la tête. Même la mule sait que ce n'est pas du granit.`, fouet: `GUI: Essayez. Je n'ai pas vu voler un Américain depuis 1911.`, '*': `Elle regarde ce que je lui tends, puis elle regarde ailleurs. Loin.` }, pensee: { talk: `Saluer la mule > Complimenter la mule`, use: `Tirer sur la longe`, look: `Croiser le regard de la mule` } },
  },
  hs: {
    figuier: { n: `les figuiers de Barbarie`, r: [0, 770, 195, 220], at: [262, 890, 'l'], look: tour(`Des figues mûres, en avance d'un mois. Elles sont couvertes d'épines si fines qu'on ne les voit pas. On les découvre après, en société.`, `Ici, on les fait rouler dans la cendre pour les désarmer. C'est plus rapide que la diplomatie.`), take: () => D(has('etn_figue') || F.etn_mule ? `J'en ai déjà cueilli une. Mon pouce s'en souvient.` : `*pose reach
*pose shock
À main nue. Dix ans d'études supérieures, et j'y vais à main nue.
Il faudrait la décrocher de loin, et la laisser rouler dans la cendre.`), on: { fouet: () => has('etn_figue') || F.etn_mule ? D(`Une figue suffit. On n'est pas en guerre.\nPas encore.`) : D(`La mèche passe entre deux raquettes. Une figue tombe, roule dans la cendre, et y laisse presque toutes ses épines.
C'est comme ça qu'on fait, ici. Je n'en savais rien. J'ai pris l'air de quelqu'un qui savait.
*give etn_figue
*pts etn_figue 5`) }, pensee: { take: 'Cueillir une figue à la main > Regarder mon pouce', look: 'Examiner ces fruits rouges' } },
    porte: { n: 'la porte verte', r: [78, 480, 92, 268], at: [250, 850, 'l'], look: tour(`Repeinte ce printemps. Par la fenêtre d'à côté, on voit une pendule, un matelas roulé et une Vierge, posés contre le mur, prêts à partir. Dans ce village, on repeint sa porte et on ne défait pas ses valises.`, `Au-dessus du linteau, une main a noté les coulées comme on note la taille des enfants. 1669. 1886. 1910. 1928.`), use: tour(`*sfx bois
VOI: C'est la lave ?
Non, madame.
VOI: Alors on dîne.`, `*sfx bois\nVOI: C'est la lave ?\nToujours pas.\nVOI: On vous a dit qu'on dînait.`), pensee: { use: 'Frapper à la porte verte > Frapper encore', look: 'Regarder la porte verte' } },
    tonnelle: { n: 'la tonnelle', r: [90, 345, 515, 175], look: `De la vigne, dans de la lave en poudre. C'est la seule plante que les catastrophes mettent de bonne humeur. Le vin a un goût de pierre à fusil. On en parle avec respect et on en reprend.` },
    charrette: { n: 'la grande charrette', r: [195, 535, 560, 275], at: [440, 862, 'b'], near: 1, look: () => D(F.etn_cable ? `« Appareils de sismologie. » Il y a là-dessous de quoi faire parler une ville.` : `La bâche est nouée comme un paquet-cadeau. L'étiquette dit : « Appareils de sismologie. Fragile. » Les roues sont enfoncées de dix centimètres. C'est du fragile lourd.`), open: () => D(`*set etn_cable
*sfx bois
Des tourets de câble noir, gros comme le pouce. Trois vides, un plein.
LEI: Du câble blindé d'émetteur. Un sismographe, ça se branche avec un fil de sonnette.
LEI: Avec ça, on n'écoute pas une montagne. On lui fait réciter quelque chose.`), pensee: { open: 'Soulever la bâche > Revoir sous la bâche', look: `Lire l'étiquette de la charrette` } },
    caisses: { n: 'les charrettes du fond', r: [600, 600, 370, 185], at: [820, 838, 'b'], near: 1, look: () => D(F.etn_caisse ? `Des cailloux, des étiquettes. Un musée fait par quelqu'un qui n'est jamais sorti.` : `Deux petites charrettes. « Échantillons. » On les a chargées pour descendre. Je suis curieux de voir ce qu'emporte un géologue loué à la journée.`), open: () => etnaCaisses(), pensee: { open: 'Ouvrir une caisse > Fouiller encore les caisses', look: 'Regarder les deux petites charrettes' } },
    balcon: { n: 'la maison au balcon', r: [890, 330, 170, 405], look: tour(`Volets clos, balcon balayé. Elle est à louer. « Vue garantie », dit le propriétaire. Il ne dit rien de la durée.`, `Le loyer baisse à chaque éruption et remonte à chaque printemps. Les gens ont la mémoire courte et de bonnes jambes.`) },
    arche: { n: `l'arche vers la vallée`, r: [1165, 560, 160, 185], at: [1240, 790, 'b'], look: `Mille mètres plus bas, la mer, les vergers, des villages qui font la sieste. Vue d'ici, l'Europe a l'air d'une bonne idée.`, exit: () => D(pick1([`Descendre ? C'est ce que dit mon genou. Mon genou n'est pas au courant du reste.`, `Le train de Catane est à sept heures. Dans une autre vie, je serais dedans, et je dormirais.`])), son: 0, pensee: 'Redescendre dans la vallée|Regarder la mer' },
    fontaine: { n: 'la fontaine', r: [1364, 555, 380, 190], at: [1320, 830, 'r'], look: `Une fontaine baroque, fendue par un tremblement de terre et recollée au mortier. L'eau est tiède. Elle l'était déjà en 1910, trois jours avant.`, use: tour(`Je bois. C'est tiède, avec un arrière-goût d'allumette. J'ai payé des cures plus cher que ça.`, `Je regarde ma tête dans l'eau. Quarante ans. L'eau est tiède, elle a eu pitié : elle tremble.`), on: { etn_lampe: () => etnaAllumer(`Je remplis le réservoir à la fontaine. L'eau du volcan pour éclairer le volcan.`), etn_figue: `Laver une figue de Barbarie. Les épines flottent. Il faudrait que toute l'eau de la fontaine s'en souvienne.`, '*': `Ça ne gagnerait pas à être mouillé.` }, pensee: { use: 'Boire à la fontaine > Me regarder dans la fontaine', look: 'Regarder la fontaine fendue' } },
    chapelle: { n: 'la chapelle', r: [1774, 290, 300, 370], look: tour(`La coulée est entrée par la sacristie et s'est arrêtée au premier banc. Le curé a fait enlever les bancs du fond. Il dit la messe dans ce qui reste.`, `C'est le saint qui a arrêté la lave. Les gens d'en face disent que c'est la pente. On a failli se battre.`) },
    clocher: { n: 'la cloche de la chapelle', r: [2064, 215, 150, 215], at: [2140, 800, 'b'], look: tour(`Une seule cloche, dans une tour toute droite. Elle ne sonne jamais pour les baptêmes. Ici, quand elle sonne, on ne demande pas pour qui.`, `Elle est à la hauteur d'un troisième étage. Ou d'un fouet, si on se met sur la pointe des pieds.`), on: { fouet: () => etnaCloche(), '*': `La lancer là-haut ? Je ne la reverrai pas, et la cloche ne s'en portera pas mieux.` }, pensee: 'Regarder la cloche > Mesurer la hauteur de la cloche' },
    coulee: { n: 'la vieille coulée', p: [[2060, 440], [2250, 390], [2560, 330], [2500, 560], [2400, 640], [1990, 660], [1900, 690], [2000, 600]], look: `De la lave de 1886. Elle a avancé d'un mètre par heure. Les gens ont eu le temps de démonter leurs portes, leurs fenêtres et leurs tuiles, et d'aller les remonter plus loin. On visite rarement un désastre aussi bien élevé.` },
    sommet: { n: 'le sommet', r: [2250, 60, 420, 230], look: () => D(`Le cratère central. Du feu, de la fumée, des pierres qui montent et qui réfléchissent avant de redescendre.
*sfx boom
CAR: Calme plat, monsieur ! L'aiguille n'a pas bougé !
*set etn_aiguille`) },
    sentier: { n: 'le sentier du cratère', p: [[2510, 690], [2600, 560], [2560, 420], [2680, 310], [2740, 330], [2640, 420], [2720, 560], [2740, 700], [2640, 760]], at: [2640, 745, 'b'], look: `Il monte entre deux murets, il tourne, et il disparaît dans la cendre. Les sentiers honnêtes disent où ils vont.`, exit: () => etnaSentier(), pensee: 'Monter vers le cratère|Regarder le sentier' },
  },
});
async function etnaCaisses() {
  if (!F.etn_caisse) { F.etn_caisse = 1; await D(`*sfx bois
Une caisse à compartiments. Chaque caillou a son étiquette, tapée à la machine. « Granit. » C'est de la lave. « Marbre. » C'est de la lave. « Silex. »
*pose shock
Ça, c'est un os de gigot.
*give etn_granit
LEI: Il y en a pour deux cents kilos.
Ce n'est pas pour étudier. C'est pour que la charrette ait l'air pleine.
*pts etn_granit 5`); return; }
  if (!connait('journal_etna')) { await trouve('journal_etna'); return D(`Les cailloux sont emballés dans le journal du jour. Le reste du monde, en boule autour d'un os.`); }
  return D(`Quarante laves, dix-huit noms. Le journal est dans ma poche. L'os, je le leur laisse.`);
}
async function etnaBrigadier() {
  if (!F.etn_car) { F.etn_car = 1; await D(`CAR: Halte. Brigadier Cannavò. Le sentier est fermé.
Bonsoir, brigadier. Jones. Je viens pour le paysage.
CAR: Il est derrière vous, monsieur. Celui de devant est réservé.`); }
  if (F.etn_monte) return D(F.etn_cloche ? `CAR: Vous êtes redescendus ? Bien. Ne restez pas là, il y a eu une alerte. Tout le monde a été parfait. J'ai pleuré, monsieur. Un peu. Derrière la fontaine.` : `CAR: La neige est prête ?
Presque.
CAR: Prenez votre temps. Elle, au moins, elle est en règle.`);
  await tree('etn_car', [
    { q: 'Qui a fermé le sentier ?', a: `CAR: La mission scientifique. Quatre géologues, avec un ordre de Rome. Ils ont certifié que c'était trop dangereux pour tout le monde.
Et ils sont restés là-haut.
CAR: C'est ce qu'on appelle le dévouement. Je l'ai mis dans mon rapport.` },
    { q: 'Brigadier, la montagne crache du feu. Derrière vous.', a: `CAR: L'aiguille de l'observatoire est calme, monsieur.
Retournez-vous.
CAR: Je n'ai pas besoin de me retourner. Un homme peut avoir de mauvais yeux. L'aiguille, elle est suisse.
*sfx boom
*shake 4
CAR: Vous voyez. Rien.
*set etn_aiguille` },
    { q: `Et si l'aiguille s'affolait ?`, if: () => F.etn_aiguille, a: `*geste CAR 7
CAR: C'est prévu. Article sept. « Si le tracé franchit la ligne rouge, l'escorte monte et évacue la mission. De gré ou de force. »
Même si la mission refuse ?
CAR: Surtout si elle refuse. Ils l'ont dictée eux-mêmes, pour faire sérieux. Moi, je l'ai signée.
On cherche toujours un homme qui obéit. Et on oublie toujours de relire ce qu'on lui a fait signer.
*set etn_consigne
*pts etn_consigne 5` },
    { q: 'Je suis archéologue. Laissez-moi passer entre confrères.', a: `CAR: Vous, c'est les vieilles pierres. Eux, c'est les pierres jeunes. Ce n'est pas le même bureau.` },
    { q: 'Vous me regardez bizarrement.', a: `CAR: On m'a envoyé une affiche. Un Américain, un chapeau, un blouson. Signe particulier : six doigts à la main droite.
*geste CAR 6
CAR: Montrez. Un, deux, trois, quatre, cinq. Pardon, monsieur. Simple vérification.
Un jour, j'enverrai des fleurs au retoucheur.` },
    { q: 'Regardez ! Derrière vous ! Quelque chose d\'énorme !', a: `CAR: Oui, monsieur. L'Etna. Trois mille trois cents mètres. On se salue le matin.` },
    { q: 'Personne ne monte jamais, alors ?', a: `CAR: Les géologues. Et la neige.
La neige monte ?
CAR: Elle descend, monsieur. Mais il faut bien que quelqu'un aille la chercher. C'est Onorina, la dame qui se dispute avec le volcan. Son laissez-passer est de l'évêque. De 1840.` },
    { q: 'Bonne garde, brigadier.', end: 1 },
  ]);
}
async function etnaGuide() {
  if (!F.etn_gui) { F.etn_gui = 1; await D(`GUI: Vous, vous n'êtes pas d'ici. Vous levez la tête.
Bonsoir, madame. Nous cherchons un guide.
GUI: Il y a moi. Onorina. Elle, là-haut, c'est la voisine. Et là, c'est Duchessa. Je vous présente par ordre de caractère.`); }
  await tree('etn_gui', [
    { q: 'Vous parlez souvent à la montagne ?', a: `GUI: Tous les matins. Ma mère le faisait aussi. Et la mère de ma mère.
Et elle répond ?
GUI: Quand je me tais.
*wait 300
GUI: Les gens montent toujours pour lui demander quelque chose. Elle est fatiguée de ça. Moi, je lui donne des nouvelles. Elle ne sort pas beaucoup.` },
    { q: 'Et les géologues ?', a: `*geste GUI 3
GUI: Quatre messieurs tout gris, avec des marteaux tout neufs. Ils m'ont mis un caillou sous le nez et ils m'ont demandé combien ça valait.
GUI: Un géologue demande quel âge ça a.
Vous l'avez dit au brigadier ?
GUI: Il veut une preuve. Ma parole, ici, ça suffit pour les chèvres et pour les mariages. Pas pour les savants.
*set etn_guipreuve` },
    { q: 'Emmenez-nous là-haut.', if: () => !F.etn_preuve, keep: 1, a: () => D(etnaTour('etn_gm', [`GUI: Vous dites que vous venez pour le paysage. Vous ne l'avez pas regardé une seule fois.
GUI: Les quatre d'avant aussi m'ont raconté des histoires. Prouvez-moi d'abord que vous n'êtes pas de la même maison qu'eux.`, `GUI: Trouvez-moi leur mensonge, un vrai, qu'on puisse tenir dans la main. Après, on verra. Ils ont laissé des charrettes, je crois.`])) },
    { q: 'De la neige, en juillet ?', a: `GUI: Il y a une grotte, là-haut, où elle ne fond pas. Les évêques de Catane en vendaient déjà jusqu'à Malte. On la descend la nuit. Le jour, elle démissionne.
GUI: On s'abonne en mai. Les hôtels, les pâtissiers, deux cliniques.
Et pour se désabonner ?
GUI: Un notaire a essayé, en 1912. Il est mort en 1920. Il reçoit toujours sa glace.` },
    { q: `Votre mule n'a pas l'air contente.`, a: `GUI: Un des savants lui a tapé sur la croupe en parlant de rendement. Depuis, elle ne bouge plus. Elle attend des excuses.
Quel genre d'excuses ?
GUI: Rouges. Avec des épines. C'est une personne de goût.
*set etn_boude` },
    { q: 'On y va, Onorina ?', if: () => F.etn_preuve, keep: 1, a: () => F.etn_mule ? etnaNeige() : D(`GUI: Moi, je suis prête depuis hier. Demandez à Duchessa.\nElle boude toujours.\nGUI: Alors vous savez ce qu'il reste à faire. Il y en a au coin de la place, contre le rocher.`), do: () => F.etn_monte ? 'end' : 0 },
    { q: 'Je vous laisse discuter avec elle.', end: 1 },
  ]);
}
/* une phrase différente à chaque fois, puis la dernière */
const etnaTour = (k, L) => { const n = G.s.c[k] || 0; G.s.c[k] = n + 1; return L[Math.min(n, L.length - 1)]; };
async function etnaPreuve() {
  if (F.etn_preuve) return D(`GUI: Gardez-le. J'en ai une montagne.`);
  await D(`GUI: « Granit. »
*geste GUI 4
GUI: Tu entends ça, toi ? Ils t'appellent « granit » !
*sfx eboulis
*shake 5
*wait 400
GUI: Elle est vexée.
Une montagne peut être vexée ?
GUI: On vous appellerait « facteur », vous diriez quoi ?
*wait 300
GUI: Bon. Eux, ils mentent. Vous, vous avez les chaussures sales et vous ne savez pas mentir. Je vous prends.
*set etn_preuve
*pts etn_preuve 10`);
  await D(F.etn_mule ? `GUI: Et Duchessa vous a pardonné. On peut y aller quand vous voulez.` : `GUI: Mais c'est Duchessa qui décide de l'heure. Et Duchessa boude.`);
}
async function etnaNeige() {
  await D(`GUI: Alors écoutez. On monte à vide, on charge là-haut, on redescend de la neige cette nuit. C'est vrai, en plus. J'aime bien quand c'est vrai, ça fait moins à retenir.
*walk 2440 860 r
CAR: Halte. Bonsoir, Onorina. Qui sont ces deux-là ?
GUI: Mes neveux.
CAR: Celui-là a quarante ans.
GUI: J'ai été tante très jeune.
*wait 300
CAR: Et le fouet ?
GUI: Vous avez déjà essayé de parler à Duchessa ?
*geste CAR 7
CAR: La neige de l'évêque, je n'ai pas le droit de l'arrêter. C'est dans le règlement. Au début, à l'encre violette.
CAR: Passez. Mais si je vois monter un géologue qui n'est pas géologue...
GUI: Tu en as vu quatre, Salvatore. Tu leur as tenu la porte.
*set etn_monte
*pts etn_monte 15`);
  await go('etn_bois');
}
async function etnaCloche() {
  if (F.etn_monte) return D(`Une fois, c'est une alerte. Deux fois, c'est une habitude. Je la laisse tranquille.`);
  if (await choose([`Faire sonner la cloche d'alarme.`, `Il y a sûrement plus discret.`]) === 1) return D(`LEI: Merci. J'ai compté neuf berceaux sur cette place.`);
  await D(`Le brigadier déplie sa consigne. Il se tourne vers le sentier pour la relire, avec le doigt.
*vers CAR 2660 800`); tourne(actorOf('CAR'), 'r');
  await D(`Ici, un fouet qui claque, c'est une mule qui part. Personne ne se retourne.`); await claque();
  F.etn_cloche = 1; await D(`*sfx cloche
*wait 500
*sfx cloche
Une cloche seule, à cette heure, ici, ça ne veut dire qu'une chose.
FOU: La lave ! La lave !
*noir
*sfx porte
*sfx foule
En quarante secondes, la place est pleine. Des matelas, des pendules, une armoire qui marche. Une grand-mère passe dans son fauteuil, portée par deux petits-fils. Elle continue son tricot.
*set etn_meubles
*jour
LEI: Ils ont répété.
Depuis vingt siècles.`); tourne(actorOf('CAR')); await D(`CAR: Du calme ! En colonne ! Les pendules derrière les grands-mères !
*vers CAR 1500 900
*wait 300
Le sentier est libre.
LEI: Tu viens de déménager un village.
Personne n'est blessé.
LEI: Non. Mais la prochaine fois qu'elle sonnera pour de bon, il y en aura un qui finira sa soupe.
*wait 500
Elle a raison. Je note ça dans la colonne des dettes.
*set etn_monte
*pts etn_monte 10`);
  await go('etn_bois');
}
async function etnaAziz() {
  if (!F.etn_azi) { F.etn_azi = 1; await D(`Aziz. Votre mère ?
AZI: À Sfax, chez ma tante, avec ma sœur. Elles se disputent toute la journée. Je n'ai jamais rien entendu d'aussi beau.
AZI: Kessler n'a plus l'adresse de personne. Alors j'ai le droit d'être en colère, maintenant.`); }
  await tree('etn_azi', [
    { q: 'Et votre main ?', a: `AZI: Elle tape. Moins vite, mais plus juste. Un opérateur de Malte m'a dit que j'avais un accent. Un accent, en morse ! J'étais très fier.` },
    { q: 'Vous avez capté quelque chose ?', a: `*geste AZI 6
AZI: Un homme qui compte jusqu'à treize. Toutes les minutes. Il a peur du douze : il le dit plus vite que les autres.
AZI: Faites vos relevés à l'air libre, docteur. Sous la pierre, vous n'aurez que votre propre cœur.` },
    { q: 'Cette nuit, on aura besoin de quelqu\'un aux écoutes.', a: `AZI: La poste a un émetteur, pour la météo. Le receveur dort chez sa sœur le lundi.
AZI: Donnez-moi une longueur d'onde, et je reste dessus jusqu'au matin. J'ai transmis pour eux pendant trois mois. J'aimerais bien transmettre une fois pour moi.
*set etn_aziz` },
    { q: 'Faites attention à vous.', end: 1 },
  ]);
}
async function etnaSentier() {
  if (F.etn_monte) return go('etn_bois');
  await D(etnaTour('etn_se', [`CAR: Halte. Je l'ai déjà dit, mais je peux le redire. C'est même la moitié du métier.`, `CAR: Monsieur. J'ai une main. Je la mets devant vous. Vous voyez la main ?\nJe vois la main.`, `Je pourrais le bousculer. Mais il est honnête, il est grand, et il a une consigne contre moi. Il me faut une consigne pour moi.`]));
}
/* la lampe à carbure s'allume avec de l'eau */
function etnaAllumer(texte) { return D(`*pose reach
${texte}
*lose etn_lampe
*sfx goutte
*wait 300
*sfx declic
*sfx feu
Une petite flamme blanche, droite comme un i.
*give etn_lampe2
*pts etn_lampe2 10`); }

/* ================= LE BOIS ================= */
R('etn_bois', {
  ch: 17, name: 'Le bois de bouleaux', bg: 'bg_etn_bois', amb: 'vent', music: 'mystere', sc: [690, 250, 1000, 440],
  walk: [[95, 760], [330, 716], [700, 706], [1300, 690], [1420, 672], [1560, 672], [1700, 700], [1785, 740], [1785, 830], [1640, 900], [1470, 940], [1430, 1005], [1310, 1045], [400, 1045], [300, 950], [255, 880], [100, 858]],
  obs: [{ si: () => 1, p: pave(1105, 838, 1290, 856) }],
  fg: [{ z: 2000, p: [[0, 0], [170, 0], [140, 180], [92, 320], [60, 470], [20, 590], [0, 610]] }, { z: 2000, p: [[0, 700], [60, 716], [80, 780], [70, 850], [130, 858], [215, 900], [285, 965], [335, 960], [375, 1010], [385, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1890, 90], [1905, 300], [1868, 560], [1830, 730], [1790, 830], [1680, 890], [1510, 930], [1450, 1000], [1330, 1040], [1310, 1080], [1920, 1080]] }],
  entry: { def: [560, 960, 'r'], etn_refuge: [560, 960, 'r'], etn_glaciere: [470, 760, 'r'], etn_observatoire: [1520, 740, 'l'] },
  attente: ['nin'],
  first: async () => {
    await D(`Des bouleaux. En Sicile, à seize cents mètres, sur un volcan. Ils ne poussent sur aucune autre montagne. Personne ne leur a dit que c'était impossible.`);
    await D(F.etn_cloche ? `*entre GUI 900 800 l retour
GUI: C'est vous, la cloche ?
C'est moi, la cloche.
GUI: Ma cousine a sorti la pendule, le chien et son mari. Dans cet ordre. Ça faisait dix ans qu'elle voulait savoir.
*geste GUI 3
GUI: Mais il y a un vieux qui ne court plus. Il est resté sur sa chaise, sa valise sur les genoux. C'est Duchessa qui l'a ramené. Elle ne boudait plus.
*wait 300
Je suis désolé.
GUI: Dites-le à la cloche. Demain, elle aura moins de voix.` : `*entre GUI 900 800 l retour
GUI: Voilà. Moi, je rentre par en dessous. J'ai une soupe sur le feu.
Au sens propre ?
GUI: Vous verrez bien.`);
    await D(`*geste GUI 6
GUI: La cabane, c'est l'entrée de la glacière. Tout au fond, il y a un tunnel. Tout droit, et on est chez moi. Le chemin, là, monte à l'observatoire.
GUI: Et marchez doucement. Elle a mal dormi.
*sort GUI porte
LEI: Elle a dit « chez moi » en montrant le sol.
J'ai remarqué.`);
    if (F.cale === 'nino') {
      await D('*sfx step\n*face r\n*entre NIN 1345 872 l chemin');
      await etnaRetrouvailles();
    }
  },
  actors: {
    lei: { c: 'LEI', x: 760, y: 868, talk: () => etnaLeila(), look: tour(`Elle suit le câble du regard, comme on suit une phrase pour voir où elle triche.`, `Elle a mis une feuille de bouleau dans son carnet. Entre deux schémas. Elle a vu que j'avais vu.`), pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_lampe: `LEI: Du carbure sans eau. C'est comme Paris sans Seine. Trouve-lui à boire.`, '*': `LEI: Pas maintenant. J'écoute.` } },
    nin: { c: 'NIN', x: 1345, y: 872, flip: true, if: () => F.cale === 'nino' && !(F.etn_libre && voie('equipe')), talk: () => etnaNino(), look: tour(`Nino, sa casquette, et un chevalier de bois au bout d'une tringle. Le chevalier a meilleure posture que lui.`, `Il boite à peine. La cheville que je lui dois tient bon.`), pensee: 'Retrouver Nino > Reparler à Nino|Regarder Nino et son chevalier', on: { etn_figue: `NIN: Merci, non. J'en ai volé trois en montant. Mes lèvres sont en deuil.`, '*': `NIN: Mettez-le de côté pour le spectacle. Tout finit par servir, dans un spectacle.` } },
  },
  props: {
    cable: { img: 'pr_etn_cable', x: 1198, y: 850, h: 52, n: 'le câble noir', at: [1080, 880, 'r'], near: 1, look: tour(`Le câble des charrettes, à moitié enterré. Il vient de la cabane, et il part vers la crête. Pour enterrer un câble la nuit, il faut ne pas aimer les questions.`, `LEI: Tu sens ? Il est tiède. Il y a déjà du courant dedans. Le mien ne chauffe jamais. Celui-là en porte dix fois trop.`), use: () => D(etnaTour('etn_ca', [`Le couper ?
LEI: Un câble coupé, ils viennent voir. Un câble intact, ils boivent du café.
On laisse le câble.`, `Il est tentant, ce câble.\nLEI: Il porte deux mille volts, ce câble.\nIl est moins tentant.`])), on: { fouet: `Le fouet autour d'un câble de deux mille volts. Mon oraison funèbre serait courte, et elle ferait rire.` }, pensee: { use: 'Couper le câble > Couper quand même le câble', look: 'Suivre le câble des yeux' } },
  },
  hs: {
    cabane: { n: 'la cabane des neigeurs', p: [[100, 440], [110, 280], [470, 200], [690, 410], [670, 560], [660, 620], [460, 630], [450, 400], [350, 400], [350, 620], [230, 590], [100, 560]], look: tour(`Des murs d'un mètre, un toit d'herbe, et pas de cheminée. On n'a jamais fait de feu ici. C'était tout l'intérêt.`, `Au-dessus de la porte, une mitre d'évêque, sculptée dans la lave. Elle a l'air de demander si on a payé.`) },
    porte: { n: 'la porte de la glacière', r: [352, 402, 92, 225], at: [430, 735, 'b'], exit: 'etn_glaciere', look: `De la paille devant le seuil, un souffle froid, et des marches qui descendent. En plein juillet, on dirait que quelqu'un a laissé l'hiver ouvert.`, pensee: 'Descendre dans la glacière|Sentir le froid qui sort de la cabane' },
    fenetre: { n: 'la fenêtre', r: [540, 420, 65, 85], at: [590, 735, 'b'], near: 1, look: tour(`Le calendrier s'arrête en 1911. Sur le rebord, le thé est encore tiède.`, `Du thé, à deux pas de vingt tonnes de neige, et ils ont mis une rondelle de citron. Il n'y a que monsieur Kessler pour faire boire ça à ses hommes.`), pensee: 'Regarder par la fenêtre > Regarder encore la tasse' },
    troncs: { n: 'les bouleaux', p: [[700, 0], [800, 0], [790, 300], [770, 590], [690, 590], [730, 300]], at: [740, 760, 'b'], near: 1, look: tour(`L'écorce est blanche, fine comme du papier. On a écrit dessus au couteau. « Turi e Maria, 1922. » « Turi e Concetta, 1923. » Turi est quelqu'un qui revient.`, `« Quatre géologues, juillet 1939. » Même ça, ils l'ont signé.`) },
    bouleau: { n: 'le bouleau gravé', p: [[1040, 0], [1120, 0], [1060, 330], [1010, 600], [955, 640], [990, 420]], at: [985, 775, 'b'], near: 1, look: () => D(`Celui-là porte une petite inscription, très bas. À la hauteur d'un enfant de huit ans.
« R. V. 1930. »
*wait 500
LEI: Elle est passée par ici.
En vacances. Son père avait sûrement du travail.
*set etn_rv`), pensee: `Examiner l'écorce tout en bas > Relire les deux lettres` },
    rocher: { n: 'le gros rocher', r: [755, 558, 215, 105], look: `Une bombe volcanique. Elle a été lancée du sommet, elle a fait six kilomètres en l'air, et elle est tombée exactement entre deux arbres. On a de la chance ou on n'en a pas.` },
    fosses: { n: 'les fosses à neige', r: [1112, 448, 270, 135], look: `Des creux ronds, tapissés de fougères, entre les rochers. L'hiver, on y tassait la neige en chantant pour garder le rythme. L'été, on y retrouvait l'hiver. Et parfois un neigeur qui s'était endormi.` },
    falaises: { n: 'les falaises', r: [1120, 130, 760, 200], look: `Les flancs d'un volcan plus ancien, qui s'est effondré. L'Etna est construit sur les ruines d'un autre Etna. C'est un site archéologique qui se fouille tout seul, et sans prévenir.` },
    ornieres: { n: 'les traces au sol', r: [1330, 640, 320, 110], at: [1400, 760, 'b'], near: 1, look: tour(`Des roues de camion. Et quatre paires de bottes neuves, cloutées pareil. Quatre géologues qui achètent leurs bottes le même jour, dans la même boutique, à la même pointure.`, `Au milieu, une autre trace. Des souliers de ville, très lisses. Le bout tourne vers l'intérieur. Quelqu'un qui marche en pensant à autre chose.
LEI: Vale.
Il ne les suivait pas. Il marchait devant.`), pensee: 'Lire les traces > Chercher la cinquième trace' },
    chemin: { n: `le chemin de l'observatoire`, p: [[1370, 660], [1560, 560], [1540, 500], [1640, 420], [1720, 430], [1680, 520], [1700, 600], [1600, 660]], at: [1540, 710, 'b'], exit: 'etn_observatoire', look: `Le chemin monte vers la coupole. Des ornières fraîches, bien parallèles. Des gens qui ont peur du ridicule plus que du ravin.`, pensee: `Monter à l'observatoire|Regarder où mène le chemin` },
    retour: { n: 'le sentier du refuge', r: [390, 985, 430, 95], at: [560, 1010, 'f'], exit: 'etn_refuge', look: `Il redescend vers la place, la fontaine et les gens raisonnables.`, pensee: 'Redescendre à la place|Regarder le sentier qui descend' },
  },
});
async function etnaRetrouvailles() {
  if (!F.etn_nin) { F.etn_nin = 1; await D(`NIN: Professeur ! Je vous dois une cheville !
Nino. Comment nous avez-vous trouvés ?
NIN: J'ai suivi un train qui chantait, puis un camion qui chantait, puis un câble. Moi, quand quelque chose chante sans bouche, je ne peux pas m'empêcher.
Vous avez déjà été enchaîné dans une cale à cause de ça.
NIN: Oui. Mais la vue est meilleure, ici.`); }
}
async function etnaNino() {
  await etnaRetrouvailles();
  await tree('etn_nin', [
    { q: 'Et ce chevalier ?', a: `*geste NIN 6
NIN: Orlando. Sept kilos, deux tringles, une épée qui sort toute seule. Il se bat contre des géants depuis quatre cents ans et il perd toujours sa tête au troisième acte. Je la revisse.
NIN: Avec une bonne lampe derrière, il fait dix mètres de haut. Les enfants hurlent. Les adultes aussi, mais ils disent que c'est la fumée.
*set etn_orlando` },
    { q: 'Votre frère va bien ?', a: `NIN: Turi ? Il chante tous les soirs. Faux, et de sa vraie gorge. Le public réclame. Ça repose.` },
    { q: 'On aura besoin de vous, là-haut.', if: () => F.etn_gonio, a: () => D(voie('equipe') ? `NIN: Pour faire quoi ?
Du théâtre.
NIN: Devant combien de personnes ?
Trois hommes armés.
*geste NIN 5
*wait 400
NIN: ... C'est mieux que lundi dernier. J'y vais. Je vous retrouverai dans la fumée.
*set etn_ninopret` : `NIN: Pour le cratère ?
Pour ce soir. Vous restez près de la cabane, et si le câble se met à chanter, vous allez prévenir la place.
NIN: En sonnant la cloche ?
${F.etn_cloche ? 'En frappant aux portes. La cloche a déjà servi.' : 'En frappant aux portes. Une par une. Ça fait plus vrai.'}
*set etn_ninopret`) },
    { q: 'Restez à couvert.', end: 1 },
  ]);
}

/* ================= LA GLACIÈRE ================= */
R('etn_glaciere', {
  ch: 17, name: 'La glacière des évêques', bg: 'bg_etn_glaciere', amb: 'grotte', music: 'crypte', sc: [715, 318, 1000, 480],
  walk: [[45, 755], [180, 728], [760, 726], [1100, 700], [1360, 704], [1640, 706], [1800, 738], [1900, 762], [1900, 870], [1800, 940], [1660, 1010], [1610, 1045], [290, 1045], [130, 975], [50, 910]],
  fg: [{ z: 2000, p: [[0, 920], [60, 945], [110, 1005], [180, 1012], [270, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 875], [1850, 925], [1800, 968], [1690, 972], [1650, 1020], [1605, 1080], [1920, 1080]] }],
  entry: { def: [330, 850, 'r'], etn_bois: [330, 850, 'r'], etn_honorine: [1080, 760, 'f'] },
  async first() {
    if (F.ouvriers && !(F.etn_libre && voie('equipe'))) {
      await D(`*sfx metal
*wait 380
*sfx pierre
*wait 380
Une pioche. Quelqu'un creuse derrière la glace.
*geste ROC 2`);
      await ditPlan(17, 15);
    }
    await D(`Deux siècles d'hivers, rangés sous de la paille.
Les évêques de Catane avaient le monopole de la neige. Ils en vendaient jusqu'à Malte. On péchait par la chaleur, on se faisait pardonner par le sorbet, et l'argent ne sortait pas de la maison.
LEI: Il fait deux degrés. Kessler grave ses voix dans de la cire. À trente degrés, la cire coule.
*wait 300
LEI: Et il a installé sa machine dans un volcan.`);
  },
  actors: {
    lei: { c: 'LEI', x: 720, y: 830, talk: () => etnaLeila(), look: `Elle souffle dans ses mains. Elle regarde les blocs un par un, comme une vitrine où quelqu'un aurait changé une étiquette.`, pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_essai: () => etnaEcouter(), etn_cires: `LEI: Garde-les dans la paille. Et ne chante pas à côté.`, '*': `LEI: J'ai les doigts gelés. Pose ça quelque part.` } },
    roc: { c: 'ROC', x: 1180, y: 800, flip: true, if: () => !!F.ouvriers && !(F.etn_libre && voie('equipe')), talk: () => etnaRocco(), look: tour(`Rocco. Casque, pioche, barbe de trois jours. Il écoute la paroi, la main en cornet. Pour un mineur, c'est comme lire le journal.`, `Il fait froid à fendre les pierres, et il est en bras de chemise. C'est la première fois depuis un an qu'il n'a pas chaud.`), pensee: 'Parler à Rocco > Reparler à Rocco|Regarder Rocco écouter la paroi', on: { etn_lampe: `ROC: Une « lumière à eau ». Mettez-lui de la neige dans le ventre et tournez la molette. Mais tenez-la loin de la moustache. J'en avais une, avant.`, etn_lampe2: `ROC: Belle flamme. Droite. Quand elle se couche, vous courez.`, '*': `ROC: Gardez. J'ai ma pioche et mon opinion.` } },
  },
  props: {
    // le bloc suspendu : le même que dans le décor, découpé, pour qu'il descende pour de bon (etn_bloc)
    litiere: { img: 'pr_etn_paille', x: 1430, y: 768, z: 3, h: 44, ombre: 0 },
    sansbloc: { img: 'pr_etn_sansbloc', x: 1431, y: 520, z: 1, h: 308, ombre: 0, if: () => F.etn_bloc },
    brin: { img: 'pr_etn_brin', x: 1441, y: 236, z: 4, h: 340, ombre: 0, clip: [[1410, 172], [1475, 172], [1475, 800], [1410, 800]], if: () => F.etn_bloc },
    charge: { get img() { return F.etn_fele ? 'pr_etn_bloc_fele' : 'pr_etn_bloc'; }, x: 1431, y: 490, z: 764, h: 268, ombre: 0, if: () => F.etn_bloc },
    caisse: { img: 'it_etn_cires', get x() { return F.etn_caisse === 3 ? 1040 : 1595; }, get y() { return F.etn_caisse === 3 ? 742 : 800; }, get h() { return F.etn_caisse === 3 ? 64 : 72; }, if: () => F.etn_caisse && F.etn_caisse !== 2 },
    lampe: { img: 'it_etn_lampe', x: 905, y: 612, h: 48, n: 'la lampe de mineur', if: () => !has('etn_lampe') && !has('etn_lampe2') && !F.etn_lampeprise, at: [905, 735, 'b'], look: `Une lampe à carbure, oubliée sur le traîneau du fond. Laiton cabossé, réflecteur propre. Quelqu'un l'aimait bien.`, take: () => D(`*set etn_lampeprise
*give etn_lampe
Je l'emprunte. J'emprunte beaucoup de choses. Je devrais en rendre une, un jour, pour voir.`), pensee: 'Prendre la lampe sur le traîneau|Examiner la lampe' },
  },
  hs: {
    traineau: { n: 'le grand traîneau', r: [40, 555, 710, 160], at: [560, 760, 'b'], near: 1, look: () => D(connait('jeton_neige') ? `Un traîneau de deux mètres cinquante. On le descendait en courant devant. Il fallait courir plus vite que lui. C'était un métier.` : `Du châtaignier, des patins ferrés. Sous le banc, il y a un petit casier. Les neigeurs y mettaient leurs jetons de paie. Le casier est fermé par trente ans de givre.`), open: async () => { if (!await trouve('jeton_neige')) return D(`Le casier est vide. Le dernier jeton est dans ma poche, et il me gèle la cuisse.`); await D(`*sfx verre
Le givre cède. Un bout de ficelle, un clou, et un jeton de plomb avec une mitre dessus. Bon pour une charge de neige.
La seule monnaie au monde qui était garantie par l'hiver.`); }, pensee: { open: 'Casser le givre du petit casier > Vérifier le casier vide', look: 'Examiner le grand traîneau' } },
    traineau2: { n: 'le traîneau du fond', r: [745, 590, 340, 98], at: [905, 735, 'b'], look: `Celui-là a servi cette semaine. La neige des patins est propre, et il y a une trace de graisse d'arme sur le bois.` },
    blocs: { n: `la neige de l'évêque`, r: [155, 330, 415, 225], at: [420, 760, 'b'], near: 1, look: () => D(`Des blocs taillés à la scie. Sur chacun, on a pressé la même marque : une mitre d'évêque. Même la neige avait un propriétaire.
*set etn_mitre`), pensee: 'Regarder les blocs de près > Revoir la marque des blocs' },
    paille: { n: 'la paille', r: [315, 240, 500, 330], at: [660, 760, 'b'], look: tour(`Un mètre de paille garde la glace mieux que n'importe quelle machine. On l'a su pendant deux mille ans. On est en train de l'oublier, avec un ronronnement.`, `Un rat s'y est fait un appartement. Trois pièces, vue sur les sorbets.`), push: `*sfx papier\nJe pousse une botte. Derrière, il y a une autre botte. J'admire la logique de l'ensemble.`, pensee: { push: 'Déplacer une botte de paille', look: 'Regarder la paille' } },
    glacons: { n: 'les stalactites', p: [[520, 0], [860, 0], [800, 190], [560, 130]], look: `Elles poussent d'un doigt par hiver. J'en ai cassé une avec mon chapeau, en entrant. Je n'en parlerai pas.` },
    tunnel: { n: 'le tunnel noir', p: [[935, 660], [940, 420], [1010, 310], [1120, 270], [1210, 320], [1262, 480], [1230, 640], [1160, 665]], at: [1090, 712, 'b'], look: () => D(has('etn_lampe2') ? `La flamme penche vers le fond. Il y a de l'air. Et une odeur de soupe à l'oignon.` : `Noir comme l'intérieur d'une poche. Un courant d'air tiède en sort, avec une odeur de soupe.`), exit: () => etnaTunnel(), pensee: 'Entrer dans le tunnel noir|Écouter le tunnel' },
    poulie: { n: 'la poulie', r: [1436, 45, 112, 165], look: `Une poulie en bois, graissée de frais. Il ne manque qu'un poulet au milieu. J'ignore pourquoi j'ai pensé ça.` },
    bloc: { n: 'le bloc suspendu', r: [1315, 230, 235, 250], at: [1430, 745, 'b'], look: () => etnaBloc(), use: () => D(F.etn_cires ? `Il est revenu à sa place. De loin, il n'a jamais bougé.` : `Je le pousse du bout des doigts. Il se balance avec beaucoup de dignité. Il faudrait le poser.`), on: { etn_lampe2: `La flamme ferait fondre la neige. Et ce qu'il y a dedans avec.`, fouet: `Frapper le bloc ne le fera pas descendre. C'est la corde qu'il faut raisonner.`, '*': `Ça se balance trop. Et c'est trop froid.` }, pensee: { use: 'Attraper le bloc suspendu', look: 'Examiner ce bloc qui pend > Regarder encore le bloc' } },
    corde: { n: 'la corde et le poteau', p: [[1560, 60], [1725, 30], [1840, 40], [1840, 220], [1810, 640], [1725, 640], [1720, 260], [1500, 120]], at: [1690, 745, 'b'], look: tour(`La corde passe dans la poulie et redescend au poteau. Trois tours et un nœud plat. Au bout, il y a bien cent kilos. Si je défais le nœud, c'est moi qui monte.`, `Un marin enroulerait la corde autour de quelque chose et laisserait glisser. Le frottement travaille, et l'homme regarde.`), use: () => etnaCorde(0), on: { fouet: () => etnaCorde(1), '*': `Il me faut quelque chose de long, de solide, et qui glisse. Pas ça.` }, geste: 'mur', pensee: { use: 'Défaire le nœud > Se mesurer encore à la corde', look: 'Étudier la corde et le poteau' } },
    neige: { n: 'le tas de neige', r: [1640, 625, 215, 100], at: [1640, 762, 'r'], look: `De la neige fraîche, enfin, de l'an dernier. Quelqu'un en a pelleté un seau tout à l'heure : le trou a gardé la forme de la pelle.`, take: tour(`J'en prends une poignée. En dix secondes, j'ai une main mouillée. C'est de l'eau qui fait des manières.`, `Je viens de comprendre pourquoi les évêques ne la touchaient pas eux-mêmes.`), on: { etn_lampe: () => etnaAllumer(`Je tasse une poignée de neige dans le réservoir. Elle fond au contact du laiton. Une goutte, puis deux.`), etn_figue: `Une figue glacée. Dans un hôtel de Taormine, ça vaudrait douze lires.`, '*': `Le garder au frais ? Il n'en a pas besoin.` }, pensee: { take: 'Prendre une poignée de neige', look: 'Regarder le tas de neige' } },
    sortie: { n: `la fente dans la glace, vers le bois`, r: [0, 250, 150, 470], at: [110, 800, 'l'], exit: 'etn_bois', look: `Les marches remontent vers la cabane. Le jour, là-haut, est couleur de cendre.`, pensee: 'Remonter dans le bois' },
  },
});
function etnaTunnel() {
  F.etn_noir = 1; if (has('etn_lampe2')) return go('etn_honorine', G.s.seen['room:etn_honorine'] ? null : 'etn_glaciere');
  return D(etnaTour('etn_tu', [`Dix pas. Je ne vois plus mes mains. Onze pas. Je ne vois plus rien, mais je sais où est le mur.
*sfx coup
*pose shock
Il me faut une lumière.`, `*sfx coup\nMême mur. Même front. Il me faut vraiment une lumière.`, `LEI: On t'entend d'ici. Tu frappes, ou tu y vas à la tête ?`]));
}
function etnaBloc() {
  if (F.etn_cires) return D(`Une marque manque, sur ce bloc. J'aurais dû en graver une. On ne pense pas à tout.`);
  return D(etnaTour('etn_bl', [`Un bloc de neige, suspendu à la poulie. On ne suspend pas la neige. On l'empile.${F.etn_mitre ? '\nEt celui-là ne porte pas la mitre de l\'évêque. Tous les autres, si.\n*set etn_louche' : '\nIl est plus régulier que les autres. Il faudrait comparer.'}`, `Il goutte moins que ses voisins. Il est plus froid à l'extérieur qu'il ne devrait. Ou bien il est creux, et ce qu'il y a dedans n'est pas de la neige.
LEI: Fais-le descendre. Doucement, si possible. J'ai un pressentiment en cire.
*set etn_louche`]));
}
/* le bloc et sa corde descendent ou remontent ensemble */
const etnaTreuil = (dy, ms) => Promise.all([anime('charge', { dy }, ms), anime('brin', { dy }, ms)]);
async function etnaCorde(fouet) {
  if (F.etn_cires) return D(`Trois tours, un nœud plat. Comme je l'ai trouvé. Un bon archéologue ne laisse pas de traces, et un bon cambrioleur non plus.`);
  if (!F.etn_louche) return D(`Avant de lâcher cent kilos de neige, je vais regarder de près ce qui pend à cette corde.`);
  if (!fouet && await choose([`Tout lâcher d'un coup.`, `Chercher de quoi freiner la corde.`]) === 1) return D(`Il faudrait enrouler quelque chose de souple autour du poteau, et laisser glisser. J'ai peut-être ça à la ceinture.`);
  if (fouet) {
    await D(`*pose tire
Deux tours de fouet autour du poteau, la corde coincée dedans. Je défais le nœud.
*sfx mecanisme
*set etn_bloc`); G.hero.pose = 'tire'; const d = etnaTreuil(274, 2600);
    await D(`*pose tire
Le cuir grince, fume un peu, et retient cent kilos comme on retient une bêtise. Le bloc descend. Il se pose sur la paille sans un bruit.`); await d; await D(`*pts etn_bloc 15`);
  } else {
    await D(`*pose tire
*sfx mecanisme
Je tire sur le nœud. Le nœud m'écoute.
*set etn_bloc`); await etnaTreuil(274, 330);
    await D(`*set etn_fele
*sfx pierre
*poussiere 1380 770
*poussiere 1500 770
*shake 16
*sfx verre
*wait 500
LEI: C'était un bruit de neige, suivi d'un bruit de vaisselle.`);
  }
  give('etn_essai', 1); await D(`*vers LEI 1310 872
*walk 1690 800 l
*pose crouch
*set etn_caisse
*sfx papier
Le bloc est creux. À l'intérieur, une caisse en bois, doublée de feutre. Treize logements.
${fouet ? 'Douze disques de cire, debout, intacts. Sur chacun, une étiquette : un titre, une langue, une heure. Pas de nom. « Amiral, italien, 23 h 57. » « Ministre, anglais, 23 h 58. »' : 'Douze disques de cire, en beaucoup plus que douze morceaux. Sur une étiquette, je lis encore « Amiral, italien, 23 h 57 ».'}
Et dans le treizième, une petite boîte ronde, à part. « Essai, K. »
*sfx pick`);
  if (fouet) {
    await D(`LEI: Ce sont les voix de ce soir.
Des gens célèbres, qui n'ont jamais dit ça.
LEI: Il en a forcément une copie en bas. Mais les originaux, c'est ça. Avec ça, n'importe quel laboratoire peut prouver la soudure.
*wait 400
LEI: Ou alors, on les pose au soleil, et ils redeviennent des bougies. S'il lui arrive un accident avec les copies, il n'aura plus rien.`);
    F.etn_cires = await choose([`Les garder. Ce sont des preuves.`, `Les laisser fondre. Personne ne s'en resservira.`]) ? 'brisees' : 'gardees';
    if (F.etn_cires === 'gardees') F.etn_caisse = 0; else { F.etn_caisse = 2; await D(`*walk 1040 770 b`); F.etn_caisse = 3; }
    await D(F.etn_cires === 'gardees' ? `*give etn_cires -
LEI: Tu portes douze mensonges dans une caisse de neige.
Au moins, ils ne feront pas de bruit.` : `*sfx vapeur
Je pose la caisse près de la bouche du tunnel, dans l'air tiède. Les noms coulent les premiers. Puis les heures. Puis les voix.
LEI: En trois minutes. Il a mis trois ans à les faire.
*wait 300
Douze bougies. Sans la mèche.`); gagne('etn_cires', 10);
  } else { F.etn_cires = 'brisees'; await D(`LEI: C'étaient les voix de ce soir. Les originaux.
*pose shrug
Je leur ai fait perdre le fil.
LEI: Il lui reste les copies, en bas. Mais les copies, ça s'use. Et moi, j'aurais bien aimé avoir de quoi prouver.`); }
  if (!fouet) await D(`*noir`); F.etn_caisse = F.etn_fele = 0; await D(`*${fouet ? 'walk' : 'place'} 1690 745 b
*pose tire
*sfx mecanisme`); const h = etnaTreuil(0, fouet ? 2400 : 1);
  await D(`On remplit le bloc de neige, on le remonte, on refait le nœud. Vu d'en bas, il n'a jamais bougé.`); await h; F.etn_bloc = 0;
  await D(`*jour
LEI: Et la petite boîte ?
Il n'y a qu'à demander.`); await etnaEcouter(); await D(`*wait 400
LEI: C'est lui. Sans micro, sans public. Il réglait l'appareil.
Il a enregistré sa propre voix sur le seul support au monde qui répète tout ce qu'on lui dit.
LEI: Ne le perds pas. Un homme qui passe sa vie à voler des voix ne devrait jamais laisser traîner la sienne.
*pts etn_essai 10`);
}
async function etnaRocco() {
  if (!F.etn_roc) { F.etn_roc = 1; await D(`ROC: Professeur. On ne se serre pas la main avec un gant.
*wait 300
Rocco enlève son gant. Il a la main chaude. Ici, c'est presque indécent.
${F.ouvriers === 'secours' ? `ROC: Ils sont tous sortis. Le petit aussi, debout, à cause du public. Ce matin, il s'est assis, et il râle : c'est bon signe. Il dit que votre montre marche très bien, et que tout le monde chante faux sauf lui.` : `ROC: Le petit a encore sa jambe. Il dit que vous lui avez raconté Troie pour le tenir éveillé. Maintenant il veut y aller. Je lui ai dit qu'il n'y avait plus personne.`}`); }
  await tree('etn_roc', [
    { q: `Qu'est-ce que vous faites ici ?`, a: `ROC: Je suis la faille, derrière le cratère. Au bout du puits, ils ont mis une porte d'acier.
ROC: On ne force pas une porte d'acier. Mais on n'est pas obligé d'entrer par la porte.
*set etn_acier` },
    { q: 'Vous entendez quelque chose, dans la paroi ?', a: `*geste ROC 7
ROC: De l'air. Beaucoup. Il passe quelque part, en dessous, dans des trous bien ronds. Ça ne vient pas de la nature : la nature ne fait pas de do.
*wait 300
ROC: Mes hommes disaient que ça répétait leurs jurons. Avec un jour de retard.` },
    { q: 'Et Kessler ?', a: `ROC: Il est passé ce matin. Il a regardé la glace, il a regardé sa montre. Elle n'a pas d'aiguilles, sa montre. Je me suis dit : voilà un homme à qui personne n'ose demander l'heure.` },
    { q: 'Ce soir, on aura besoin de vous.', if: () => F.etn_gonio, a: () => D(`ROC: J'ai six hommes dans la forêt, et ils ont six pioches. ${voie('equipe') ? 'Dites-moi seulement quand taper.' : 'On gardera la sortie. Personne ne s\'en ira par la faille avec la voix d\'un autre.'}
*set etn_rocpret`) },
    { q: 'Tenez-vous au chaud, Rocco.', end: 1, a: `ROC: Surtout pas.` },
  ]);
}

/* ================= CHEZ ONORINA ================= */
R('etn_honorine', {
  ch: 17, name: 'La maison sous la lave', bg: 'bg_etn_honorine', amb: 'forge', music: 'emotion', sc: [740, 365, 1000, 520], fx: [['ember', 1290, 600], ['ember', 260, 500]],
  walk: [[70, 800], [450, 770], [1330, 748], [1700, 742], [1810, 750], [1890, 800], [1850, 890], [1810, 960], [1640, 1010], [1580, 1045], [300, 1045], [150, 1010], [70, 940]],
  fg: [{ z: 2000, p: [[0, 700], [36, 760], [40, 900], [95, 912], [150, 1010], [230, 1020], [285, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 800], [1870, 870], [1840, 960], [1800, 975], [1690, 1005], [1590, 1080], [1920, 1080]] }],
  entry: { def: [230, 850, 'r'], etn_glaciere: [230, 850, 'r'], etn_cratere: [1790, 800, 'l'] },
  first: `*sfx feu
Le tunnel tourne, et il y a un tapis.
Un salon. Dans un tube de lave. Avec une forge, un hamac, et plus de marbre grec que dans la moitié des musées où j'ai travaillé.
GUI: Essuyez vos pieds. Elle, elle ne le fait jamais, mais je ne peux rien lui dire.
LEI: Il y a une bouilloire sur une coulée.
GUI: Elle me la met à feu doux.`,
  actors: {
    lei: { c: 'LEI', x: 620, y: 850, talk: () => etnaLeila(), look: `Elle a posé les mains à plat au-dessus de la coulée, comme au-dessus d'un poêle. Elle sourit. Je crois qu'elle se demande ce que ça donnerait, avec une turbine.`, pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_essai: () => etnaEcouter(), '*': `LEI: Pose ça sur le tapis. Non. Pas sur le tapis.` } },
    gui: { c: 'GUI', x: 980, y: 830, flip: true, talk: () => etnaChezElle(), look: tour(`Elle n'a pas quitté sa cape. Derrière elle, un chapiteau ionique sert de portemanteau. Il sert à ça depuis son arrière-grand-mère.`, `Elle pose trois bols sur le tapis. Puis un quatrième, au bout, avec du pain et du sel. Personne ne s'assoit devant.`), pensee: 'Parler à Onorina > Reparler à Onorina|Regarder Onorina mettre le couvert', on: { etn_granit: () => F.etn_preuve ? D(`GUI: Encore lui ? Trouvez-lui un vrai travail. Il a une bonne épaisseur, il calerait une armoire.`) : etnaPreuve(), etn_sandale: () => etnaRendre(), etn_figue: `GUI: Mettez-la sur l'assiette du bout. C'est la sienne.`, etn_lampe2: `GUI: La lampe de mon père. Il l'a oubliée sur un traîneau en 1919. Il disait toujours qu'il allait remonter la chercher.`, '*': `GUI: Pas sur l'étagère. L'étagère, c'est pour ce qui a tout perdu.` } },
  },
  props: {
    bols: { img: 'pr_etn_bols', x: 690, y: 734, z: 2, h: 46, ombre: 0 },
    dessin: { img: 'pr_etn_dessin', x: 1576, y: 566, h: 82, n: `le dessin d'enfant`, at: [1560, 800, 'b'], near: 1, look: () => D(`Épinglé sur le marbre, sous l'urne. Des crayons de couleur, sur du papier de bloc-notes. Un volcan qui sourit. Un grand rond, avec un feu, une vague, un nuage et une montagne. Et en plein milieu, une toute petite chaussure.
*wait 300
${F.etn_rv ? 'R. V., 1930. La même main que sur le bouleau.' : 'En bas, deux lettres. R. V. Et une année : 1930.'}
*set etn_vudessin`), pensee: `Regarder le dessin d'enfant > Regarder encore la petite chaussure` },
  },
  hs: {
    forge: { n: 'la forge', r: [130, 360, 325, 385], at: [400, 800, 'b'], look: `Elle ferre les mules, elle redresse les piolets, elle fait griller le pain. Le charbon est pour les invités. Le reste du temps, elle ouvre une trappe et elle laisse entrer la voisine.`, use: `*sfx feu\nJe présente mes mains. Pour la première fois depuis Catane, je sens mes dix doigts. J'en compte bien dix. Avec cette affiche, on finit par vérifier.` },
    soufflet: { n: 'le soufflet', r: [30, 350, 190, 390], at: [170, 830, 'l'], look: `Du cuir de bœuf, une planche, une poignée polie. Il souffle depuis 1870. Il a plus de voix que certains ténors de ma connaissance.`, use: `*sfx soufflet\nUn soupir énorme, et tout le mur devient rouge.\nGUI: Doucement ! Elle va croire que c'est pour elle.`, pensee: { use: 'Actionner le soufflet', look: 'Regarder le soufflet' } },
    dame: { n: 'la tête de femme', r: [288, 75, 165, 245], look: tour(`Quatrième siècle avant notre ère. Une déesse, ou la fille du sculpteur. Elle a une fissure dans le cou et de la suie sur la joue. Au Louvre, on la mettrait sous verre. Ici, on lui dit bonjour.`, `GUI: Elle vient de Mompilieri. La lave de 1669. Mon aïeule l'a descendue sur son dos.`) },
    coquille: { n: 'la grande coquille', r: [665, 5, 240, 135], look: `La niche d'un théâtre, taillée en coquille. Quand on chuchote devant, on s'entend revenir. Je chuchote. Il me revient un vieux monsieur fatigué.` },
    jeune: { n: 'le jeune homme de marbre', r: [630, 145, 120, 135], look: `Il manque l'oreille droite. Quelqu'un lui en a refait une, en cire, avec beaucoup de soin et aucun talent. Ça lui va bien.` },
    niche: { n: 'la niche vide', r: [688, 298, 185, 98], at: [790, 790, 'b'], look: () => D(F.etn_histoire ? (has('etn_sandale') ? `Un rectangle de poussière, et une forme de semelle au milieu. J'ai dans ma sacoche exactement ce qui manque.` : `La place de la sandale. La poussière a gardé la forme de la semelle.`) : `Toutes les étagères sont pleines, sauf celle-là. Au fond, la poussière a gardé une forme. Longue, étroite. Une semelle.
*set etn_niche`), on: { etn_sandale: () => etnaRendre(), '*': `Ce n'est pas la bonne forme. La poussière a de la mémoire.` }, pensee: 'Examiner la niche vide > Regarder encore la poussière' },
    lion: { n: 'le lion', r: [545, 402, 112, 95], look: `Une gouttière de temple. Il a craché la pluie de Zeus pendant six cents ans. Maintenant, il tient les clés de la maison dans sa gueule.` },
    hamac: { n: 'le hamac', r: [450, 350, 610, 275], at: [700, 800, 'b'], look: `Tendu entre deux colonnes doriques. L'archéologue proteste. Le dos, lui, a déjà voté.`, use: `*noir\n*sfx bois\nJe m'allonge. Cinq secondes. Le marbre grince, le feu craque, et la montagne respire en dessous, très lentement.\n*jour\nLEI: Debout, le professeur.\nCinq secondes. C'était la meilleure nuit de la semaine.`, pensee: { use: `S'allonger une seconde > Réessayer le hamac`, look: 'Regarder le hamac' } },
    couronne: { n: 'la couronne de laurier', r: [1045, 360, 105, 105], look: `Une couronne de pierre, pour un vainqueur dont on a perdu le nom. Onorina s'en sert pour poser le fromage.` },
    bouilloire: { n: 'la bouilloire', r: [1180, 255, 210, 235], at: [1190, 790, 'b'], look: `Une chaîne, un crochet, et onze cents degrés de feu doux. L'eau bout depuis trois générations.`, use: `*sfx vapeur\nGUI: C'est du tilleul. Pour elle, je le verse au pied, le dimanche. Le lundi, on ne lui demande rien : elle est de mauvaise humeur.\nOn est lundi.\nGUI: Oui.`, pensee: { use: 'Me servir une tasse > Me resservir', look: 'Regarder la bouilloire' } },
    coulee: { n: 'la petite coulée', r: [1010, 490, 480, 200], look: `Un filet de lave, large comme la main, qui sort du mur et rentre dans le sol. Elle a mis deux pierres de chaque côté. On canalise bien les ruisseaux.` },
    zeus: { n: 'le buste barbu', r: [1450, 70, 115, 150], look: `L'étiquette dit « Zeus ». Mais les Zeus n'ont pas l'air inquiet. Celui-là écoute quelque chose. Je dirais un philosophe. Je dirais même lequel.` },
    lys: { n: `les lys et l'urne`, r: [1500, 180, 140, 220], look: `Des lys de marbre, veinés comme des vrais. L'urne contient du sucre.` },
    retour: { n: 'le noir, derrière le rocher, vers la glacière', p: [[0, 690], [40, 750], [46, 895], [100, 905], [160, 1010], [160, 1080], [0, 1080]], at: [120, 850, 'l'], exit: 'etn_glaciere', look: `Le tunnel de la glacière. Trente mètres de noir entre l'enfer et l'hiver. Elle le fait en chaussons.`, pensee: 'Retourner dans la glacière' },
    tunnel: { n: 'le tunnel rouge', p: [[1700, 560], [1705, 300], [1780, 200], [1870, 215], [1900, 320], [1900, 560], [1840, 600], [1740, 590]], at: [1780, 790, 'b'], look: () => D(F.etn_libre ? `Il monte droit au cratère. La lueur, au bout, est presque accueillante.` : `Il monte tout droit vers la lumière rouge. C'est par là qu'Onorina livre la glace. On entend des voix d'hommes, là-haut, et un moteur.`), exit: () => etnaRouge(), pensee: 'Monter par le tunnel rouge|Écouter le tunnel rouge' },
  },
});
async function etnaRouge() {
  if (F.etn_libre) return go('etn_cratere', 'etn_honorine'); if (!F.etn_gonio) return D(`GUI: Là-haut, c'est le cratère. Il fait trois cents mètres de large. Vous cherchez quoi, au juste ?\nBonne question. Il me faut d'abord un point sur une carte.`);
  if (voie('equipe')) return D(`GUI: Pas comme ça. Trois hommes, un projecteur. Vous monteriez avec un chapeau sur la tête et la main sur le cœur.\nGUI: La neige, elle, on la laisse passer.`);
  return D(voie('ruse') ? `Trois hommes au bout, dans la lumière d'un projecteur. J'arriverais en face, de bas en haut, essoufflé. Je préfère qu'on les fasse partir. Il y a un téléphone à l'observatoire, et un brigadier très consciencieux.` : `Le tunnel débouche en plein dans leur projecteur. S'ils surveillent un endroit, c'est celui-là. Personne ne surveille la coulée, en revanche. Du balcon de l'observatoire, c'est tout droit.`);
}
async function etnaRendre() {
  if (F.etn_ouvert) return D(`GUI: Vous me l'avez déjà proposée. Ne changez pas d'avis trop souvent, ça fait des courants d'air.`);
  if (!F.etn_histoire) return etnaSandale();
  return D(`*pose reach
GUI: Ah. La voilà.
*geste GUI 4
GUI: Ils s'en servaient pour quoi ?
Pour caler une table.
GUI: Ma grand-mère cassait des noix avec. Je ne juge pas.
*wait 300
GUI: Ne la remettez pas tout de suite sur l'étagère. Allez voir si la petite avait raison. Après, on parlera de qui la garde.`);
}
async function etnaChezElle() {
  if (!F.etn_chez) { F.etn_chez = 1; await D(`GUI: Asseyez-vous. Il y a de la soupe. On ne sauve rien le ventre vide.
*walk 790 800 r
*pose assis_sol
Elle a mis quatre bols. Nous sommes trois.
GUI: Le quatrième, c'est pour elle. Quand elle descend jusqu'aux maisons, les gens d'ici balaient, ils mettent la nappe, le pain et le vin, et ils laissent la porte ouverte. Elle entre, elle voit qu'on l'attendait. Elle est moins brutale.
Ça marche ?
GUI: La maison y passe quand même. Mais on part mieux.`); }
  await tree('etn_chez', [
    { q: 'Tous ces marbres, d\'où viennent-ils ?', a: `GUI: Des villages qu'elle a pris. Mompilieri, Misterbianco, Mascali. Il y a toujours quelqu'un qui remonte chercher la statue. Il oublie sa mère, mais il ramène la statue. Et après, il ne sait plus où la mettre.
Il y a de quoi remplir un musée.
GUI: Un monsieur de Rome me l'a dit aussi. Avec un camion. Je lui ai répondu qu'elles étaient en visite.
Je pense à tous les objets que j'ai mis dans des caisses, en disant que c'était leur place. Aucun n'avait l'air d'être en visite.` },
    { q: 'Qui a fait ce dessin ?', if: () => F.etn_vudessin, a: () => etnaRose() },
    { q: 'Que gardiez-vous dans cette niche ?', if: () => F.etn_niche || F.etn_vudessin, a: () => etnaSandale() },
    { q: `Vous connaissez l'Anglais ? Le professeur Vale ?`, if: () => F.etn_rose, a: `GUI: Il est passé cette nuit. Très tard. Il n'est pas entré. Il est resté à la bouche du tunnel, et il a demandé si j'avais toujours le dessin.
GUI: J'ai dit oui. Il a dit : « Alors il faut que quelqu'un d'autre le voie. » Et il est monté.
*wait 500
Il ne nous a pas laissé de carte. Il nous a laissé un dessin.
*set etn_valepasse
*pts etn_vale 5` },
    { q: 'Elle est vraiment calme, ce soir ?', a: `GUI: Qui vous a raconté ça ?
L'aiguille de l'observatoire.
GUI: Alors l'aiguille ment. Touchez le mur.
*walk 1660 752 b
*pose mur
Le mur est chaud. Il bat. Lentement, avec des arrêts, comme quelqu'un qui cherche ses mots.
GUI: Elle ne fera rien avant minuit. Elle a horreur d'être bousculée. Mais si on crie dans sa maison, je ne réponds plus de rien.
*walk 850 805 r` },
    { q: 'On monte avec la neige.', if: () => F.etn_gonio && voie('equipe') && !F.etn_libre, keep: 1, a: () => etnaSacs(), do: () => F.etn_libre ? 'end' : 0 },
    { q: 'Merci pour la soupe.', end: 1 },
  ]);
}
async function etnaRose() {
  F.etn_rose = 1; await D(`GUI: La petite Anglaise. Juillet 1930. Son père posait des oreilles en cuivre dans toute la montagne. Lui, il écoutait. Elle, elle s'ennuyait. Je l'ai prise avec moi.
GUI: Je lui ai montré le sceau du philosophe, là-haut. Les savants en font le tour, ils recopient le bord, et ils s'en vont contents. Elle, elle est allée s'asseoir au milieu.
*wait 300
GUI: Elle a dit : « Il a perdu sa chaussure. »
*wait 300
GUI: On a ri. Et puis elle m'a fait voir. Au centre, il y a un creux. Une coupe à offrandes, disaient les savants. Elle a mis son pied dedans.
GUI: Trente-six ans que je passais devant. Il fallait quelqu'un d'un mètre vingt.
Le père a su ?
GUI: Elle le lui a dit au dîner. Il a répondu : « Très bien, ma chérie. » Il notait des chiffres.
*wait 700
LEI: Il l'a entendue. Il ne l'a pas écoutée.
GUI: Il est revenu l'année d'après. Tout seul. Il m'a demandé si le dessin était à vendre. J'ai dit non. Il m'a remerciée.
*pts etn_rose 10`);
  if (!F.etn_histoire) await etnaSandale();
}
async function etnaSandale() {
  if (F.etn_histoire) return D(`GUI: La sandale d'Empédocle. Je l'ai dit une fois, je ne vais pas la rajeunir.`);
  await D(`GUI: Là, dans la niche, il y avait la sandale.
Quelle sandale ?
GUI: Celle du philosophe. Il est monté ici, il s'est jeté dans le cratère, pour qu'on ne retrouve rien et qu'on le croie devenu dieu. Elle a gardé l'homme. Elle a recraché la chaussure.
*pose shock
Empédocle. Cinquième siècle avant notre ère. Il y a une sandale de bronze dans toutes les versions. On m'a toujours appris que c'était une plaisanterie.
GUI: Une plaisanterie qui pèse deux kilos.
*wait 300
*geste GUI 3
GUI: Et puis les savants sont venus prendre le thé, il y a quinze jours. Ils ont tout regardé avec les mains. Le lendemain, plus de sandale.
Ils savaient ce que c'était ?
GUI: Eux ? L'un d'eux a dit que ça ferait une bonne cale.
*set etn_histoire
*pts etn_histoire 15`);
}

/* ================= L'OBSERVATOIRE ================= */
R('etn_observatoire', {
  ch: 17, bgs: ['pr_combine', 'pr_combine_doigts', 'pr_etn_telsans'], name: `L'observatoire de l'Etna`, bg: 'bg_etn_observatoire', amb: 'vent', music: 'mystere', sc: [780, 310, 1000, 475],
  walk: [[350, 800], [720, 796], [1235, 800], [1880, 792], [1896, 830], [1878, 900], [1850, 985], [1765, 1045], [215, 1045], [195, 965], [120, 905], [80, 835], [340, 830]],
  obs: [{ si: () => 1, p: pave(720, 838, 890, 858) }],
  fg: [{ z: 2000, p: [[0, 700], [30, 760], [60, 860], [90, 935], [185, 950], [192, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 760], [1900, 870], [1860, 940], [1855, 985], [1780, 995], [1755, 1080], [1920, 1080]] }],
  entry: { def: [1760, 860, 'l'], etn_bois: [1760, 860, 'l'], etn_cratere: [420, 860, 'r'] },
  first: `*sfx porte
Un grand télescope de cuivre, de la neige sur le sol, et une coupole qui a perdu la moitié de ses vitres. Le soleil se couche dedans.
SBI: Halt ! Ici, c'est la science !
*wait 300
Un uniforme gris, sans insigne. À la place, un carton, épinglé de travers : « Géologue ». Et l'accent d'un homme qui préférerait être ailleurs.
LEI: Il a l'étiquette du costumier dans le cou.`,
  actors: {
    lei: { c: 'LEI', x: 1625, y: 880, flip: true, talk: () => etnaLeila(), look: tour(`Elle regarde le gramophone comme on regarde un collègue qui a mal tourné.`, `Elle a soufflé sur un cadran pour enlever la neige. Elle ne peut pas s'en empêcher. Elle essuierait les lunettes d'un ennemi.`), pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_essai: () => etnaEcouter(), etn_sandale: `LEI: Du bronze, trois tenons, aucune soudure. C'est une clé qui a honte d'être une chaussure.`, etn_granit: `LEI: Même épaisseur que ce qui tient cette table. Je dis ça, je ne dis rien.`, '*': `LEI: Plus tard. Je réfléchis en allemand, c'est long.` } },
    sbi: { c: 'SBI', x: 1235, y: 868, if: () => !F.etn_sbi, manies: [], talk: () => etnaHuber(), look: tour(`Le quatrième géologue. Son carton pend d'un côté. Il tient un marteau de géologue par le mauvais bout.`, `Des mains de comptable, des bottes cirées sous la cendre. On l'a nommé savant, et personne n'a pensé à le prévenir.`), pensee: 'Interroger le géologue > Continuer l\'examen|Observer le géologue', use: () => etnaCogner(), on: { etn_granit: () => etnaHuberGranit(), fouet: `SBI: C'est... c'est un instrument de mesure ?\nEn quelque sorte. Dix pieds.`, etn_cadre: `SBI: Très joli tableau. Très moderne.`, photo: `SBI: Vous êtes de dos. Moi aussi, je préfère.`, '*': `SBI: Nein, danke. J'ai déjà un marteau.` } },
  },
  props: {
    neige1: { img: 'pr_etn_neige1', x: 1275, y: 1012, z: 2, h: 80, ombre: 0 }, neige2: { img: 'pr_etn_neige2', x: 535, y: 850, z: 2, h: 50, ombre: 0 },
    carton: { img: 'pr_etn_carton', get x() { const a = etnaPorteur(); return a ? a.x + (a.flip ? -8 : 8) : F.etn_carton ? 1190 : 1400; }, get y() { const a = etnaPorteur(); return a ? a.y - depthH(a.y) * .69 : F.etn_carton ? 602 : 900; }, get z() { const a = etnaPorteur(); return a ? a.y + .5 : F.etn_carton ? 603 : 900; }, get h() { return etnaPorteur() ? 21 : 26; }, ombre: 0, if: () => F.etn_carton || F.etn_tombe || etnaPorteur() },
    calme: { img: 'pr_etn_trace_calme', x: 477, y: 648, z: 1, h: 60, ombre: 0, if: () => !F.etn_affole }, muette: { img: 'pr_etn_trace_muette', x: 641, y: 654, z: 1, h: 60, ombre: 0, if: () => !F.etn_vrai },   // ce que les aiguilles écrivent vraiment
    cale: { get img() { return F.etn_calee ? 'it_etn_granit' : 'it_etn_sandale'; }, x: 878, y: 860, z: 853, h: 25, ombre: 0 },
    trepied: { img: 'pr_etn_trepied', get x() { return F.etn_frappe ? 1405 : 1690; }, get y() { return F.etn_frappe ? 925 : 806; }, h: 165 },
    gramo: { img: 'pr_etn_gramo', x: 805, y: 854, h: 245, n: 'le gramophone', at: [935, 890, 'l'], near: 1, look: () => etnaVoirGramo(), use: () => etnaMachine(), take: () => etnaCale(0), on: { etn_granit: () => etnaCale(1), etn_essai: `Le mettre sur leur machine ? L'aiguille du sismographe écrirait « le client n'a pas besoin de la vérité ». Le brigadier recopierait.`, etn_cires: `Les voix des ministres dans un sismographe. J'imagine le tracé. J'imagine surtout le rapport.`, fouet: `LEI: Si tu casses ça maintenant, l'aiguille saute, et ils remontent tous les trois. Réfléchis. Je sais, ça fait mal.`, '*': `Ça ne calera rien. Il faut quelque chose de plat, de dur, et de la même épaisseur.` }, pensee: { use: 'Toucher au gramophone > Régler le gramophone', take: `Prendre ce qui cale la table`, look: 'Examiner le gramophone' } },
    tel: { get img() { return auTel('tel') ? 'pr_etn_telsans' : 'pr_etn_tel'; }, fil: [-14, 0], x: 1330, y: 862, h: 62, n: 'le téléphone de campagne', at: [1330, 905, 'b'], geste: 'crouch', look: `Un téléphone de campagne, dans sa boîte en cuir. Sur l'étiquette, trois mots au crayon : « Escorte. Brig. Cannavò. »`, use: () => etnaTelephone(), pensee: { use: 'Appeler le brigadier', look: 'Regarder le téléphone' } },
    trace28: { img: 'pr_etn_trace28', x: 1130, y: 716, h: 84, n: 'le tracé encadré', at: [1130, 830, 'b'], near: 1, look: () => D(`Un tracé sous verre. « 2 novembre 1928. » Une ligne sage. Puis de grands coups lents, larges, très hauts. Puis plus rien : l'aiguille s'est cassée.
Cette nuit-là, la lave est partie vers Mascali. Mille cinq cents maisons. Il y en a une qui est restée debout.
*wait 300
En travers, une ligne rouge. Au-dessus de cette ligne, on ne discute plus. On court.
*set etn_v28`), pensee: 'Lire le tracé encadré > Relire le tracé de 1928' },
    registre: { img: 'pr_etn_registre', x: 1480, y: 556, h: 36, n: 'le livre des voyageurs', if: () => !connait('livre_etna'), at: [1480, 825, 'b'], look: `Le livre d'or du refuge d'avant l'observatoire. Un siècle de gens essoufflés qui disent que la vue valait la peine.`, open: async () => { await D(`« Lever de soleil sublime. Mal aux pieds. » « Sublime. Avons perdu l'oncle Edgar. » « Sublime. Oncle Edgar retrouvé, hélas. »
Et une page de 1835, d'un romancier français. Il monte en courant, seul, dans la tempête. Dessous, quelqu'un a corrigé : « À dos de mulet. Le guide. »
*pose shrug
La première vérification de l'histoire de la presse.`); await trouve('livre_etna'); }, pensee: { open: 'Feuilleter le livre des voyageurs', look: 'Regarder le gros livre' } },
  },
  hs: {
    lunette: { n: 'le télescope', p: [[740, 340], [760, 310], [1050, 170], [1340, 15], [1395, 80], [1370, 120], [1100, 260], [900, 340], [760, 370]], at: [935, 890, 'b'], look: () => D(F.etn_vulunette ? `Il est toujours braqué sur le cratère. ${F.etn_libre ? 'Plus personne.' : 'Ils sont toujours trois.'}` : `Une lunette de Merz, munichoise, trente-cinq centimètres. On l'a montée ici à dos de mulet, en 1880. Saturne en est encore flatté.
Ce soir, elle ne regarde pas Saturne. Quelqu'un l'a baissée. Elle regarde le cratère.`), use: () => etnaLunette(), pensee: { use: 'Regarder dans le télescope > Surveiller encore le cratère', look: 'Regarder vers quoi il est braqué' } },
    volant: { n: 'le volant de cuivre', r: [1000, 222, 105, 112], look: `Huit rayons. Du bout d'un doigt, je peux faire tourner une tonne et demie de cuivre.` },
    pied: { n: 'le pilier du télescope', r: [735, 590, 480, 190], look: `Il descend jusqu'à la roche, sans toucher le plancher. On voulait que le télescope ne tremble pas. Sur l'Etna. L'optimisme du siècle dernier me manque.` },
    sismo1: { n: 'le premier sismographe', r: [370, 540, 180, 225], at: [470, 825, 'b'], near: 1, look: tour(`Un tambour, du papier, une aiguille. Elle trace une ligne calme. Très calme. Tous les sept centimètres, il y a la même petite bosse. Exactement la même.
*sfx boom
La montagne vient de sauter. L'aiguille n'a pas bougé.
*set etn_bosse`, `Une montagne ne se répète pas. Un disque, oui. Il y a un fil qui part de l'aiguille, et il va jusqu'au gramophone.
*set etn_bosse`), pensee: 'Lire le tracé > Comparer les petites bosses' },
    sismo2: { n: 'le second sismographe', r: [553, 548, 160, 217], at: [630, 825, 'b'], near: 1, look: () => D(F.etn_vrai ? etnaVrai() : `Même appareil. Mais l'aiguille est relevée, et attachée avec une ficelle. Le dernier tracé date du 2 juillet. On a bâillonné un sismographe.`), use: () => D(F.etn_vrai ? `Je la laisse parler. Ça fait quinze jours qu'elle attend.` : `*pose reach
*set etn_vrai
Je défais la ficelle. L'aiguille retombe sur le papier. Et elle part.
*sfx eboulis
De grandes vagues, serrées. Elle ne sait plus où donner de la tête.
LEI: Ça, c'est elle. La vraie.
Elle n'est pas calme du tout.
LEI: Elle est sous la ligne rouge. Pas de beaucoup. Et depuis quinze jours, tout le monde se croit renseigné.
*pts etn_vrai 10`), pensee: { use: `Détacher l'aiguille > Laisser parler l'aiguille`, look: 'Examiner ce sismographe muet' } },
    armoire: { n: 'les trois tambours', r: [1265, 565, 318, 205], look: `Trois enregistreurs plus anciens. Marqués « Est », « Ouest » et « Cuisine ». Le cuisinier avait remarqué que ses casseroles prévenaient dix minutes avant les autres. On l'avait cité dans une revue.` },
    verriere: { n: 'les vitres cassées', p: [[230, 50], [560, 20], [860, 150], [860, 310], [400, 270], [230, 240]], look: tour(`Trois hivers, deux secousses et une cheminée volante. Il reste assez de verre pour se couper et pas assez pour s'abriter.`, `L'antenne de Kessler dépasse par un trou. Neuve, brillante, haubanée au cordeau. Le fil pend dehors. Il n'est relié à rien.`) },
    fente: { n: 'la fente de la coupole', r: [1240, 0, 350, 370], look: `Le cratère, en plein milieu, tout rouge. On dirait un tableau. C'est le genre de tableau qui finit par sortir du cadre.` },
    galerie: { n: 'la galerie', r: [420, 285, 330, 130], look: `Elle fait le tour de la coupole et donne sur la pente. En contrebas, la coulée de ce matin. Noire dessus, rouge dans les fissures. Elle va jusqu'au bord du cratère, comme un pont mal fini.` },
    escalier: { n: 'l\'escalier en colimaçon', r: [40, 190, 290, 620], at: [380, 850, 'l'], exit: () => etnaMonter(), look: `Il monte à la galerie. De là-haut, on passe par-dessus la rambarde et on est sur la montagne. Ce n'était pas prévu par l'architecte.`, pensee: 'Monter à la galerie, vers le cratère|Regarder où mène cet escalier' },
    porte: { n: 'la porte du bois', r: [1735, 425, 165, 350], at: [1800, 830, 'r'], exit: 'etn_bois', son: 'porte', look: `Une porte d'école communale, sur un volcan. Avec un paillasson.`, pensee: 'Redescendre dans le bois' },
  },
});
const etnaVrai = () => F.etn_libre && voie('ruse') ? `L'aiguille a passé la ligne rouge. Toute seule. Huit minutes après la nôtre.
LEI: On a annoncé une secousse, et elle est venue.
C'est exactement ce qu'il vend.
LEI: Sauf qu'on n'a pas fait payer.` : `Elle écrit sans s'arrêter. De temps en temps, elle fait un grand trait, et elle s'excuse avec trois petits. Je commence à comprendre Onorina.`;
function etnaVoirGramo() {
  return D(F.etn_libre && voie('ruse') ? `Il a joué du volcan. Il mérite une pause.` : etnaTour('etn_vg', [`Un gramophone à manivelle, sur une petite table à trois pieds. Il tourne. On n'entend rien. Une tringle part du bras et va jusqu'à l'aiguille du sismographe.
LEI: Il ne joue pas dans l'air. Il joue dans l'aiguille. C'est un disque de montagne.
LEI: Une montagne calme, enregistrée un jour où elle dormait, et qu'on repasse en boucle depuis deux semaines.
*pose pense
Voilà pourquoi personne ne retourne la tête, en bas. L'instrument a dit que tout allait bien.
*set etn_faux`, `L'étiquette du disque : « Etna, 3 juillet, calme. Face A. » Je me demande ce qu'il y a sur la face B.
*set etn_faux`, `La table est bancale. On a glissé quelque chose sous le pied le plus court. Quelque chose de vert, avec des lanières.
${F.etn_histoire ? 'Deux mille quatre cents ans d\'histoire, pour que ça ne penche pas.' : 'Du bronze antique. En cale.'}
*set etn_vucale`]));
}
async function etnaCale(pose) {
  if (F.etn_calee) return D(`Le caillou étiqueté tient la table. « Granit », dit l'étiquette. Pour une fois, il sert à quelque chose de solide.`);
  if (!F.etn_sbi) return D(`SBI: Bitte ! On ne touche pas à la table ! Elle est très sensible !\nLui aussi. Occupons-nous d'abord de lui.`);
  if (!pose) { F.etn_vucale = 1; return D(etnaTour('etn_cl', [`*pose crouch
Sous le pied le plus court, une sandale de bronze. Je tire doucement.
*sfx rate
La table penche. Le bras glisse. L'aiguille du sismographe fait un bond.
LEI: Remets ! Remets, remets, remets !
*wait 300
${F.etn_casse || F.etn_libre ? "Je remets la sandale. L'aiguille se calme. Heureusement qu'il n'y a plus personne en bas." : "Je remets la sandale. Dans le cratère, le projecteur balaie un instant nos fenêtres."}
*pose pense
Pour sortir la sandale sans faire bouger l'aiguille, il me faut une cale de la même épaisseur.`, `*pose crouch
Je soulève d'un millimètre. L'aiguille frémit. Je repose.
Un objet pour un autre, au même moment. J'ai déjà fait ça une fois, avec un sac de sable. Le sac pesait trop lourd, et j'ai beaucoup couru.`])); }
  await D(`*pose crouch
Je mets le caillou contre la sandale. Même épaisseur. Je pousse l'un, je tire l'autre.
*pose crouch
*wait 900
*set etn_calee
*sfx tic
*wait 900
L'aiguille n'a rien vu.
*lose etn_granit
*give etn_sandale -
LEI: Tu as arrêté de respirer.
La dernière fois que j'ai fait un échange de ce genre, une boule de pierre m'a donné son avis.
*pts etn_sandale 15`);
}
/* ce qu'on voit du cratère dans la lunette : le vrai lieu, dans un rond, sans Indy */
async function etnaOeil(script) {   // etn_casse : le projecteur a perdu sa lentille, et les deux gris sont partis
  const h = G.hero, ici = [h.x, h.y, h.dir], vu = G.s.seen['room:etn_cratere']; G.s.seen['room:etn_cratere'] = 1; await etnaCratere('oeil', [1180, 960, 'f']);
  await D(script); await go('etn_observatoire', ici); F.etn_scene = 0; if (!vu) delete G.s.seen['room:etn_cratere'];
}
const etnaRond = c => { const v = vueMaintenant() || { x: G.cam, y: 0, k: 1 }, x = v.x + 960 / v.k, y = v.y + 540 / v.k, r = 500 / v.k; c.save(); c.fillStyle = '#060403'; c.beginPath(); c.rect(v.x - 60, v.y - 60, 1920 / v.k + 120, 1080 / v.k + 120); c.moveTo(x + r, y); c.arc(x, y, r, 0, Math.PI * 2, true); c.fill(); const g = c.createRadialGradient(x, y, r * .8, x, y, r); g.addColorStop(0, 'rgba(6,4,3,0)'); g.addColorStop(1, 'rgba(6,4,3,.85)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r + 1, 0, 7); c.fill(); c.restore(); };
const etnaLunette = () => etnaOeil(F.etn_libre ? `*gros 1230 760 1.7 1
Ils ont laissé le projecteur éteint, un thermos et la chaise pliante.` : `*set etn_vulunette
*gros 1230 760 1.7 1
Je colle mon œil. C'est prévu pour compter les anneaux de Saturne. À huit cents mètres, je compte des boutons.
Trois hommes en gris. Un projecteur. Une chaise pliante.
*gros 2380 560 1.7 1100
Et sur la droite, une faille avec un escalier, une lampe électrique, et une porte d'acier toute neuve.
LEI: C'est par là qu'il est entré.
C'est par là qu'on nous attend.
*set etn_acier`);
/* ---------- le quatrième géologue ---------- */
async function etnaHuber() {
  if (!F.etn_hub) { F.etn_hub = 1; await D(`SBI: Cet endroit est réservé à la mission scientifique ! Je suis le docteur Huber. De Leipzig.
Professeur Jones. De passage. Je suis aussi membre du jury.
SBI: Quel... quel jury ?
Celui de votre examen.
*geste SBI 5
SBI: Personne ne m'a parlé d'un examen.`); }
  await tree('etn_hub', [
    { q: `À quoi sert cet appareil, docteur ?`, a: `SBI: À mesurer les séismes. En kilos.
En kilos ?
SBI: ... En tonnes, pour les gros.
Un point pour la franchise.
*set etn_q1` },
    { q: `Combien de sortes de roches, sur l'Etna ?`, a: `SBI: Trois ! Les noires, les rouges, et celles qui sont encore chaudes.
*wait 300
C'est la meilleure réponse que j'aie entendue depuis des années. Elle est fausse, mais je la garderai.
*set etn_q2` },
    { q: 'Ce volcan est-il en éruption ?', a: `*sfx boom
*shake 5
SBI: Nein.
*sfx eboulis
SBI: L'aiguille est formelle.
*set etn_q3` },
    { q: 'Vous préférez la droite ou la gauche ?', keep: 1, mute: 1, a: () => etnaCogner(), do: () => F.etn_sbi ? 'end' : 0 },
    { q: 'Vous êtes recalé.', if: () => (F.etn_q1 ? 1 : 0) + (F.etn_q2 ? 1 : 0) + (F.etn_q3 ? 1 : 0) >= 2, a: () => etnaRecale(), do: () => 'end' },
    { q: 'Je vous laisse réviser.', end: 1 },
  ]);
}
function etnaHuberGranit() {
  if (!F.etn_hub) return etnaHuber(); F.etn_q1 = F.etn_q2 = 1; return D(`Question pratique. Qu'est-ce que c'est ?
SBI: Du granit.
Vous avez lu l'étiquette.
SBI: ... C'est moi qui l'ai écrite. J'en ai écrit deux cents. Je ne savais pas qu'on vérifierait.`);
}
async function etnaRecale() {
  F.etn_huber = 'parti'; gagne('etn_huber', 15); await D(`*wait 400
*vers SBI 1262 812
*geste SBI 2
*wait 500
*set etn_carton
*sfx papier
Il décroche son carton. Il le lit. Il le pose sur la rambarde, bien droit.
SBI: Je suis comédien. Enfin, figurant. À Berlin. On m'a dit : un uniforme, un marteau, trois semaines de montagne, bon air. On m'a donné un texte. Le texte dit « granit » et « circulez ».
SBI: J'ai déjà fait Lisbonne. Il fallait porter un drap et ne pas répondre. On ne m'a pas dit pour quel film. J'attends toujours qu'il sorte.
*wait 600
Il n'y a pas de film.
SBI: Non. Je crois que je le savais.
*wait 400
SBI: Il y a une petite fille, au village. Elle m'a demandé si la montagne allait exploser. J'ai dit non, parce que c'était dans le texte.
*geste SBI 2
SBI: Est-ce que la montagne va exploser ?
Descendez. Dites au brigadier que vous avez le vertige. Et si la petite vous repose la question, dites-lui de demander à Onorina.
SBI: Et mon cachet ?
Vous l'avez déjà touché ?
SBI: La moitié.
Alors jouez la moitié. Arrêtez-vous là.
*sort SBI porte
*set etn_sbi
*pts etn_huber2 5
Il a laissé son carton. « Géologue. » Le carton avait l'air plus sûr de lui.`);
}
async function etnaCogner() {
  await D(`SBI: La... la droite ?
Bonne réponse.`); const ok = await essai('bagarre', { titre: `L'épreuve pratique`, adv: 'ab_sbire', ko: 'sol', nom: 'Le docteur Huber', force: 1, pv: 50, fond: 'bg_etn_observatoire', x: 1220 }); F.etn_huber = 'battu'; gagne('etn_huber', 5); if (!ok) G.hero.sonne = G.time + 3.5;   // il reste par terre le temps de le dire
  await D(ok ? `Il s'assoit dans la neige, très étonné. Je lui rends son marteau. Dans le bon sens.
SBI: On m'avait dit : pas de cascades.
LEI: C'est un figurant, tu sais.
Je sais. Maintenant.
*releve SBI
*sort SBI porte
*set etn_sbi
Il est redescendu en tenant son carton à deux mains. Je n'en suis pas très fier.` : `*sfx coup
Un marteau de géologue, tenu par le mauvais bout, ça reste un marteau.
*vers LEI 1480 905
*set etn_frappe
*sfx metal
*tombe SBI sol
*wait 300
LEI: J'ai pris le trépied. Il était à portée de main.
SBI: On m'avait dit... pas de cascades...
*releve SBI
*set etn_tombe
*sort SBI porte vite
*set etn_sbi`);
  if (!ok) { F.etn_frappe = 0; await D(`*vers LEI 1625 880
Il est parti en courant, sans son carton. Leïla remet le trépied en place, exactement dans ses marques.`); }
  G.room.actors.lei.flip = true;
}
/* son étiquette : sur sa poitrine tant qu'il est là, puis sur la rambarde du télescope, ou par terre s'il est parti en courant */
const etnaPorteur = () => { const a = F.etn_carton || F.etn_tombe || F.etn_sbi ? null : actorOf('SBI'); return a && !a.cache && !a.ko && !(a.t0 && G.time - a.t0 < .4) ? a : null; };
/* ---------- voie de la ruse : faire écrire une colère au sismographe, puis téléphoner ---------- */
async function etnaMachine() {
  if (!F.etn_sbi) return D(`SBI: On ne touche pas ! C'est réglé par monsieur Kessler lui-même !`);
  if (F.etn_libre && voie('ruse')) return D(`Il a joué du volcan. Il mérite une pause.`);
  if (!F.etn_faux) { await etnaVoirGramo(); return; }
  if (!voie('ruse')) return D(voie('equipe') ? `Je pourrais faire mentir l'aiguille dans l'autre sens. Mais j'ai assez vu de gens parler tout seuls dans une machine. Ce soir, on a des amis.` : `Je pourrais régler ces boutons pendant une heure. Ou je pourrais passer par la fenêtre.\nLEI: Évidemment.`);
  if (!F.etn_gonio) return D(`Trois boutons de cuivre, sur le bras. On peut lui faire écrire n'importe quoi. Mais je ne vais pas affoler une montagne sans savoir pourquoi. D'abord, les relevés.`);
  if (!F.etn_v28) return D(`Trois boutons de cuivre, sur le bras : la force, la vitesse, le retard. Je peux lui faire écrire une colère. Encore faut-il savoir à quoi ça ressemble.\nIl y a un tracé sous verre, sur le pilier.`);
  await D(`*pose reach
Trois boutons, sur le bras. La force, la vitesse, le retard. On va recopier une vraie nuit.
LEI: Tu te rends compte de ce qu'on fait ?
On fabrique un faux, avec leur machine, pour déplacer des gens qui ont confiance dans l'aiguille.
LEI: Je voulais juste l'entendre à voix haute.`);
  const ok = await essai('ondes', { titre: 'La nuit du 2 novembre 1928', aide: `En orange, le tracé encadré. En clair, le vôtre. Réglez les trois boutons jusqu'à ce que les deux se confondent.`, cible: [9, 3, 6], depart: [2, 7, 4], noms: ['La force', 'La vitesse', 'Le retard'] });
  if (!ok) return D(`LEI: On dirait une montagne qui a le hoquet. Recommence.`);
  F.etn_affole = 1; gagne('etn_affole', 10); await D(`*sfx eboulis
L'aiguille s'arrache de sa ligne. Un grand trait, un autre. Elle passe la ligne rouge, et elle y retourne.
LEI: C'est très ressemblant.
C'est ce que tout le monde dit avant de se faire prendre. Le téléphone.`);
}
async function etnaTelephone() {
  if (!F.etn_sbi) return D(`SBI: Nein ! C'est une ligne officielle !`); if (F.etn_libre) return D(`*walk 1425 893 l\n*pose crouch\n*wait 350\n*decroche tel\n*sfx declic\nÇa sonne dans le vide. Le brigadier a trouvé de quoi s'occuper.`);
  if (!voie('ruse')) return D(voie('equipe') ? `Mentir au téléphone, je sais faire. On me l'a beaucoup fait, cet été. Je préfère demander à des gens qui ont un visage.` : `*walk 1425 893 l
*pose crouch
*wait 350
*decroche tel
*sfx declic
TEL: Escorte, brigadier Cannavò. Rien à signaler ?
Rien à signaler.
TEL: Merci, docteur. Vous avez la voix fatiguée.
C'est l'altitude.
*raccroche
Au moins, il ne montera pas tout de suite.`);
  if (!F.etn_affole) return D(`Appeler le brigadier, oui. Mais il va me demander ce que dit l'aiguille. Et pour l'instant, l'aiguille dit que tout va bien.`);
  await D(`*walk 1425 893 l
*pose crouch
*wait 350
*sfx mecanisme
*decroche tel
*sfx declic
TEL: Escorte. Brigadier Cannavò. J'écoute.`);
  for (let k = 0; ; k++) {
    const i = await choose([`« Sauvez-vous ! Tous ! »`, `« L'aiguille a passé la ligne rouge. Article sept. »`, `« Ici Indiana Jones. J'ai besoin d'un service. »`]);
    if (i === 0) await D(`TEL: Qui, tous ? Il me faut une liste.\nIl n'obéit pas aux cris. Il obéit au papier.`);
    else if (i === 2) await D(`TEL: Jones ? Celui de l'affiche ? À six doigts ?\nNon, l'autre.\nTEL: Ah. Et c'est pour quoi ?\nIl faut lui parler sa langue. Elle a des numéros.`);
    else break; if (k > 6) break;
  }
  await D(`*wait 500
TEL: La ligne rouge. Vous êtes sûr ?
C'est l'aiguille qui est sûre.
*wait 400
TEL: L'article sept, docteur. Vous l'avez dicté, je l'ai signé. « L'escorte monte et évacue la mission. »
TEL: « De gré ou de force. »
C'est ça.`);
  if (F.etn_cloche) { await D(`TEL: C'est qu'on m'a déjà fait courir à cinq heures. Une cloche. Il n'y avait rien.
Voilà. La dette arrive plus vite que je ne pensais.`); const i = await choose([`« La cloche, c'était moi. Je me suis trompé. Pas cette fois. »`, `« Justement. La première, c'était la répétition. »`]); gagne('etn_franc', i ? 0 : 5);
    await D(i ? `TEL: La répétition. Bien sûr. Tout le monde a été très bien, à la répétition.\nIl y croit. Je me sens plus léger d'une vingtaine de grammes. Ce n'était pas de la graisse.` : `*wait 700\nTEL: C'est la première fois qu'on me dit ça au téléphone.\n*wait 300\nTEL: Je monte.`); }
  else await D(`TEL: Je monte.`);
  await D(`*sfx declic
*raccroche
*walk 935 890 b
N: Par le télescope, on voit très bien. C'est seulement le son qui manque. Leïla a branché son cadre.`);
  await etnaOeil(`*gros 1160 760 1.7 1
*sfx pas
*entre CAR 800 950 r retour
N: Vingt et une heures dix. Le brigadier Cannavò arrive au cratère avec six hommes, une échelle et un clairon.
CAR: Messieurs ! La ligne rouge est franchie ! J'évacue !
VOI: Nein, nein. Fehlalarm. Fausse alerte. L'aiguille est calme.
CAR: L'aiguille est rouge, monsieur. J'ai téléphoné à l'aiguille.
VOI: L'aiguille ne PEUT PAS être rouge !
*wait 300
CAR: Et pourquoi elle ne pourrait pas ?
N: Trois hommes en gris se regardent. C'est une excellente question. Il n'y a qu'une seule réponse, et elle conduit en prison.
VOI: Nous restons. C'est un ordre.
CAR: J'ai justement un cas prévu.
*sfx papier
CAR: « Même si la mission refuse. Surtout si elle refuse. » C'est votre signature, là. Elle est très lisible.
*noir
*sfx foule
N: Le premier est parti sur l'échelle, à l'horizontale. Le deuxième a voulu garder son projecteur. On le lui a laissé porter. Dix pas.
*set etn_casse
*jour
CAR: Et je ne veux pas de remerciements ! C'est mon métier !
*wait 400
VOI: Mais nous ne sommes pas géologues ! Wir sind keine Geologen !
CAR: C'est le choc. Ça leur fait souvent ça.
*sort VOI retour
*sort CAR retour
N: Le clairon s'est éloigné. Il ne reste dans le cratère qu'un projecteur et une chaise pliante.
*wait 600`);
  await D(`LEI: Il a sauvé trois personnes d'un danger qui n'existe pas.
*sfx boom
*shake 14
*wait 500
*pose shock
LEI: Indy. L'autre aiguille.
*wait 300
${F.etn_vrai ? 'La vraie. Celle que j\'ai détachée.' : 'La seconde, celle qu\'on avait attachée. La secousse a cassé la ficelle.'} Elle vient de passer la ligne rouge. Toute seule.
LEI: Huit minutes après la nôtre.
On a annoncé quelque chose de faux, et c'est arrivé. C'est exactement ce qu'il vend.
LEI: Il y a une différence.
Laquelle ?
LEI: Nous, on a fait sortir les gens avant.
*set etn_libre
*set etn_vrai
*pts etn_voie 25`);
}
/* ---------- voie de l'équipe : devenir de la neige ---------- */
async function etnaSacs() {
  await D(`GUI: La neige de votre Allemand, je la livre à neuf heures. Pour ses cires. Il ne m'a jamais demandé par où je passais. Il a juste dit : à l'heure.
Deux sacs ?
GUI: Deux. Un de chaque côté. Duchessa attend dans le tunnel.
LEI: Il y a un problème de poids. Une mule chargée de travers marche de travers, et tout le monde regarde.
GUI: Alors le grand, d'un côté. Et de l'autre, on met ce qu'il faut.
Combien je pèse ?
*geste GUI 7
GUI: Quatre-vingt-quatre. Avec la soupe.`);
  const ok = await essai('balance', { titre: `Le professeur d'un côté`, aide: `Dans le sac de gauche, Indy : quatre-vingt-quatre kilos avec la soupe. Remplissez celui de droite pour que Duchessa marche droit.`, objet: 'Indy, 84', cible: 84, poids: [{ nom: 'Leïla', p: 57 }, { nom: 'un buste', p: 31 }, { nom: 'du sel', p: 25 }, { nom: 'de la neige', p: 18 }, { nom: 'une marmite', p: 12 }, { nom: 'le cadre', p: 9 }] });
  if (!ok) return D(`GUI: Duchessa penche. Et quand elle penche, elle s'assoit. Recommençons.`);
  gagne('etn_sacs', 10);
  await D(`LEI: Cinquante-sept, dix-huit et neuf. Je voyage avec mon cadre et un sac de neige.
GUI: Maintenant, plus un mot. La neige, ça ne parle pas.
*noir
*music danger
N: Il y a plusieurs façons d'entrer dans un cratère. Pliés en quatre dans un sac de jute, avec de la neige dans le col, ce n'est pas la plus digne.
*sfx pas
N: Duchessa marche droit. Elle a un sens de l'honneur.`);
  await etnaCratere('sacs', [2060, 915, 'l']);
}
/* le même soir, au bord du cratère : Indy et Leïla sont dans les sacs de Duchessa */
async function etnaSacsArrivent() {
  const nino = F.cale === 'nino' && F.etn_ninopret, roc = F.ouvriers && F.etn_rocpret; music('danger');
  await D(`*gros 1960 700 1.45 700
VOI: Halt ! Wer da ?
GUI: La neige.
VOI: ... Un peu plus tôt que d'habitude.
GUI: Elle avait hâte.
*vers VOI 2070 915
*geste VOI 2
*sfx papier
N: Une main tape sur mon sac. J'essaie d'avoir l'air froid.
VOI: Il est dur, celui-là.
GUI: C'est de la vieille neige.
VOI: Et l'autre ?
GUI: L'autre est plus jeune. Et plus intelligente. Ne tapez pas dessus.
*wait 500
*geste VOI 2
N: Un bâton. Je vois sa pointe à travers la toile. Il va piquer. Il pique.
N: C'était ma cuisse. La neige ne crie pas. Je suis de la neige.
*geste VOI 5
VOI: Es blutet. La neige saigne.
GUI: C'est de la framboise. C'est pour les pâtissiers.
*wait 600
N: Un silence. Trois hommes réfléchissent. C'est long.`);
  await D(nino ? `*fond ombre 0 1
*set etn_geant
*large 700
*cam 1370
*fond ombre 1 900
*sfx vapeur
N: Et c'est à ce moment que le géant s'est levé.
*shake 10
N: Il est sorti de la fumée. Dix mètres, une armure, une épée plus longue qu'un camion. Il a levé le bras. Son ombre a couvert le cratère entier.
*geste VOI 5
VOI: Mein Gott.
N: Il a ouvert la bouche. Il a parlé sicilien, d'une voix de dix-neuf ans, avec un peu de trac.
NIN: Qui marche sur mon toit ?
*sort SBI faille vite
*set etn_file
N: Le premier est parti sans ses bottes. Le deuxième a couru dans la mauvaise direction, puis dans la bonne, encore plus vite.
*vers SBI 1500 930
*sort SBI faille vite
*vers VOI 1660 900
N: Le troisième est resté. Un homme de sang-froid. Il a tourné la tête, et il a vu, derrière lui, contre le projecteur, un garçon avec une casquette et une poupée.
VOI: Ce n'est qu'une...` : `*sfx eboulis
N: Onorina a posé sa main sur le rocher.
GUI: Dis donc, toi. Ils ont dit « granit ».
*wait 700
*sfx boom
*shake 18
N: Je suis un homme de science. Il y a sept secondes entre deux explosions, en moyenne. C'était la huitième seconde. Je m'accroche à ce chiffre.
*geste VOI 5
VOI: Mein Gott.
*large 600
*cam 1500
*sort SBI faille vite
*set etn_file
N: Le premier est parti sans ses bottes. Le deuxième a couru dans la mauvaise direction, puis dans la bonne, encore plus vite.
*vers SBI 1500 930
*sort SBI faille vite
*vers VOI 1660 900
N: Le troisième est resté. Un homme de sang-froid.
VOI: Ce n'est qu'un...`);
  await D(`${roc ? `*sfx pierre
*wait 250
*sfx pierre
N: Trois coups, sous ses pieds. Bien nets. Puis trois autres.
ROC: Hé, là-haut ! Vous êtes chez nous !
N: Le sol a parlé. Il a regardé le sol. Il a regardé ses chaussures.` : `*sfx pierre
N: Un caillou est tombé de la faille. Puis un autre. Quelqu'un en avait gardé un sac entier. C'était Leïla. Elle avait déjà un bras dehors.`}
*wait 300
*noir
N: Alors la neige s'est levée.
*sfx papier
*place 2020 925 l`);
  F.etn_scene = 'leve'; await D(`*met VOI 1620 900 r
*met LEI 2330 915 l
*cam 1500
*jour
Bonsoir.
*wait 400
N: Il a regardé un sac de jute qui portait un chapeau. Il a dit « Entschuldigung », et il est parti en marchant. Très vite, mais en marchant.
*sort VOI retour
LEI: Il s'est excusé.
C'est le seul du groupe que j'aurais aimé avoir comme étudiant.
${nino ? 'NIN: Vous avez vu ? Vous avez VU ? Orlando a gardé sa tête !' : 'GUI: Merci, toi. Tu peux te rendormir.'}
GUI: Ma neige est fichue. Vous me devez deux sacs.
*set etn_libre
*pts etn_voie 25
*noir`);
  etnaCalme(1700, 900); await D(`*jour`);
}
/* ---------- voie de l'action : la coulée ---------- */
async function etnaMonter() {
  if (!F.etn_sbi) return D(`SBI: L'escalier est fermé ! Il est... géologique !\nD'abord lui, ensuite l'escalier.`);
  if (F.etn_libre) return go('etn_cratere', 'etn_observatoire');
  if (!F.etn_gonio) return D(`*sfx pas
De la galerie, on voit tout le cratère. Trois cents mètres de large, trois hommes en gris, et pas l'ombre d'une porte. Je peux chercher à l'aveugle, ou je peux chercher où il faut.
LEI: Trois relevés.`);
  if (!voie('action')) return D(voie('ruse') ? `Trois hommes et un projecteur. Je n'ai pas besoin de les battre. J'ai besoin qu'ils aient un rendez-vous ailleurs. Leur escorte a une consigne, et je suis à côté du téléphone.` : `Trois hommes et un projecteur. Seul, je suis une cible avec un chapeau. Mais Onorina leur livre de la glace.`);
  await D(`*sfx pas
Du haut de la galerie, la coulée de ce matin descend jusqu'au cratère. Une croûte noire, des fissures rouges.
LEI: Elle est froide ?
Dessus.
LEI: Et dessous ?
Onze cents degrés.
*wait 300
LEI: Combien de temps, sur la croûte ?
Des gens l'ont fait. Il ne faut pas s'arrêter.
LEI: Et ceux qui se sont arrêtés ?
On ne leur a pas demandé.`);
  if (await choose([`Courir.`, `Réfléchir encore un peu.`]) === 1) return D(`LEI: Je note la date. Il a réfléchi.`);
  const ok = await essai('course', { titre: 'Ne pas s\'arrêter', theme: 'lave', duree: 26, vitesse: 1.02, fond: 'bg_course_etna', graine: 7 });
  await D(ok ? `*sfx boom
N: Huit cents mètres. J'ai sauté tout ce qui brillait et je me suis baissé sous tout ce qui volait. Mes semelles fument. Elles ont de la chance d'être encore des semelles.
N: Leïla est passée derrière moi, dans mes traces, sans se presser. Elle avait compté les pas.` : `*sfx coup
*pose shock
N: Je me suis arrêté. Pas longtemps. Le temps d'y laisser une demi-semelle et quelques mots en ancien grec.
N: Leïla m'a tiré par le blouson, sur les cent derniers mètres. Elle n'a rien dit. Elle garde ça pour plus tard.`);
  F.etn_essouffle = ok ? 0 : 1; await etnaCratere('bord', [360, 880, 'r']);
}
/* le même soir, au bord du cratère : ils arrivent par la coulée, les trois hommes en gris sont encore là */
async function etnaAuBord() {
  await D(`*sfx eboulis
*walk 720 890 r
VOI: Wer ist da ? Qui a dit que la coulée était froide ?
Personne. C'est bien le problème.
*vers SBI 1010 890
*geste SBI 6
N: Le projecteur tourne. Trois hommes. Le plus grand enlève ses gants et les plie. C'est mauvais signe, les gens qui plient.`);
  const bat = await essai('bagarre', { titre: 'Au bord du cratère', adv: 'ab_sbire', ko: 'sol', nom: 'Le grand géologue', force: F.etn_essouffle ? 3 : 2, fond: 'bg_etn_cratere', x: 880 });
  if (!bat) G.hero.sonne = G.time + 3.5;   // il reste par terre le temps de le dire
  await D(bat ? `*sfx bois
N: Le grand s'assoit, puis se couche. Il en reste deux, un marteau, et une hésitation.
*vers LEI 640 930
LEI: Messieurs. Vous voyez cette flaque, là, sous vos pieds, qui devient rouge ?
*wait 400
VOI: ... Où ?
LEI: Elle avance d'un mètre par minute. Moi, je suis ingénieure. Je préfère vous donner les chiffres.` : `*sfx coup
N: Je suis par terre. Je vois une botte, une étoile, et la botte revenir.
*vers LEI 1130 880
*set etn_casse
*tourne projecteur -68 260
*sfx metal
*tombe SBI sol
*wait 400
N: Le projecteur s'est couché sur lui. Leïla tenait encore le trépied.
LEI: Mille watts. C'est lourd, la lumière.
*wait 300
N: Les deux autres ont regardé Leïla, puis le trépied, puis la descente. Ils ont choisi la descente.
*sort VOI retour vite`);
  if (bat) await etnaEmporter();
  else {
    laisseAuSol(G.room.actors.assomme, G.room.actors.gris2);
    F.etn_assomme = 1;
    const a = G.room.actors.gris1; if (!presse()) await suit(a, route(a, 230, 830), { vite: 1 }); a.parti = 1; await D(`Je l'avais fatigué.
LEI: Bien sûr.
*noir
*tourne projecteur 0 1
*sfx pas`); }
  etnaCalme(820, 900); G.hero.sonne = 0; await D(`*set etn_casse
*set etn_libre
*jour`);
  if (bat) await D(`LEI: Je l'ai inventée, cette flaque.
*sfx vapeur
*wait 400
LEI: Ah. Non.`);
  await D(`*pts etn_voie 25`);
}

/* ================= LE CRATÈRE ================= */
// Les deux porteurs prennent les épaules et les bottes. La marche règle la
// position du blessé, y compris si la scène est accélérée en chemin.
async function etnaEmporter() {
  const { gris2: blesse, garde, gris1 } = G.room.actors;
  const porteurs = [garde, gris1], H = depthH(blesse.y), y = blesse.y - 7;
  const marche = (a, x) => suit(a, [[a.x, a.y], [x, y]]);
  if (!presse()) {
    await Promise.all(porteurs.map((a, i) => marche(a, blesse.x + (i ? .35 : -.35) * H)));
    const t0 = G.time;
    while (!presse() && G.time - t0 < .48) {
      blesse.ko.leve = H * .37 * doux((G.time - t0) / .48);
      await new Promise(requestAnimationFrame);
    }
    blesse.ko.porteurs = porteurs;
  }
  const depart = presse() ? null : Promise.all(porteurs.map(a => marche(a, a.x + 820)));
  await Promise.all([depart, D(`*sfx pas
N: Ils ont pris le grand par les bras et par les jambes. En partant, l'un des deux a dit merci.`)]);
  await D('*noir');
  if (blesse.ko) delete blesse.ko.porteurs;
}

/* les trois hommes en gris, selon la scène : dans la lunette, à l'arrivée de la neige, à l'arrivée par la coulée */
const ETNAPOSTES = {
  oeil: { garde: [1335, 915, 1], gris1: [985, 875, 0], gris2: [1125, 940, 0] },
  sacs: { garde: [1740, 885, 0], gris1: [1590, 850, 0], gris2: [1450, 905, 0], lei: [1000, 850, 0] },
  bord: { gris2: [1090, 880, 1], garde: [1390, 905, 1], gris1: [1530, 860, 1], lei: [235, 905, 0] },
};
async function etnaCratere(scene, entree) { const A = ROOMS.etn_cratere.actors, P = ETNAPOSTES[scene]; for (const k in P) { [A[k].x, A[k].y] = P[k]; A[k].flip = !!P[k][2]; } F.etn_scene = scene; F.etn_casse = F.etn_geant = F.etn_file = 0; await go('etn_cratere', entree); }
/* dans le noir : tout le monde est parti, chacun reprend sa place */
function etnaCalme(x, y) { F.etn_scene = F.etn_geant = 0; G.camFixe = null; const l = ROOMS.etn_cratere.actors.lei; l.x = 1000; l.y = 850; l.flip = false; COMMANDES.place(x, y, 'r'); }
const ETNAGRIS = { look: `Un homme en gris, dans un cratère. Il n'a pas l'air d'un géologue. Il a l'air d'un homme à qui on a dit « géologue ».`, pensee: `Observer l'homme en gris` };
R('etn_cratere', {
  ch: 17, name: 'Le bord du cratère', bgs: ['bg_etn_cratere_ouvert'], get bg() { return F.etn_ouvert ? 'bg_etn_cratere_ouvert' : 'bg_etn_cratere'; }, amb: 'lave', music: () => F.etn_ouvert ? 'temple' : 'volcan', sc: [720, 300, 1000, 480], get fx() { return F.etn_scene === 'oeil' ? [] : [['ember', 640, 690], ['ember', 820, 700]]; },
  walk: [[165, 775], [400, 748], [1000, 740], [1340, 724], [1900, 722], [2290, 722], [2630, 728], [2720, 750], [2640, 870], [2560, 915], [2390, 955], [2300, 1045], [470, 1045], [350, 985], [140, 925]],
  obs: [pave(1150, 832, 1290, 850), pave(1375, 856, 1490, 874)],
  fg: [{ z: 2000, p: [[0, 845], [60, 860], [100, 940], [190, 945], [300, 960], [380, 1010], [455, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 735], [2780, 770], [2680, 860], [2600, 925], [2430, 960], [2340, 1010], [2295, 1080], [2858, 1080]] }],
  entry: { def: [330, 860, 'r'], etn_observatoire: [330, 860, 'r'], etn_honorine: [2260, 820, 'l'], etn_escalier: [1640, 800, 'f'] },
  get noHero() { return F.etn_scene === 'oeil' || F.etn_scene === 'sacs'; }, draw: c => { if (F.etn_scene === 'oeil') etnaRond(c); },
  first: async () => { if (F.etn_scene === 'sacs') await etnaSacsArrivent(); if (F.etn_scene === 'bord') await etnaAuBord(); await D(`Le cratère. Du soufre, du feu, et un silence tout autour, comme dans une église où quelqu'un vient de dire un gros mot.`); await (G.room.noHero ? D : etnaCapte)(`LEI: Le signal est sous nos pieds. Exactement. J'ai mal aux dents.
*sfx radio
RAD: ... zwölf. Dreizehn.`); await D(`*wait 300
Kessler est entré par là-bas, dans la faille. Un escalier, une porte d'acier, et derrière la porte, tous ceux qui n'ont pas été évacués.
LEI: Vale connaît une autre entrée.
*pose pense
Vale ne nous a pas laissé de plan. Il connaît quelqu'un qui en avait un.`); },
  actors: {
    assomme: gardeInerte({ x: 1090, y: 912, flip: true, n: 'le grand géologue',
      if: () => F.etn_libre && F.etn_assomme, pensee: 'Vérifier son état après le coup de projecteur' }),
    gris2: { c: 'SBI', x: 1405, y: 945, if: () => F.etn_scene && !F.etn_file && !F.etn_libre && F.etn_scene !== 'leve' && !(F.etn_scene === 'oeil' && F.etn_casse), ...ETNAGRIS },
    garde: { c: 'VOI', img: 'pj_sbire', n: `l'homme en gris`, x: 1190, y: 905, if: () => F.etn_scene && !F.etn_libre, ...ETNAGRIS },
    gris1: { c: 'SBI', img: 'pj_sbire2', x: 1330, y: 880, if: () => F.etn_scene && !F.etn_libre && F.etn_scene !== 'leve' && !(F.etn_scene === 'oeil' && F.etn_casse), ...ETNAGRIS },
    gui: { c: 'GUI', x: 1885, y: 862, flip: true, if: () => F.etn_scene === 'sacs' || F.etn_scene === 'leve', look: `Elle tient la bride de Duchessa, et sa langue.`, pensee: 'Regarder Onorina' },
    nino: { c: 'NIN', x: 1105, y: 838, manies: [], if: () => F.etn_geant, look: `Dix-neuf ans, une casquette, et dix mètres d'ombre.`, pensee: 'Regarder Nino' },
    lei: { c: 'LEI', x: 1000, y: 850, if: () => F.etn_scene !== 'oeil' && F.etn_scene !== 'sacs', talk: () => etnaLeila(), look: `La lumière du cratère lui fait un profil de monnaie grecque. Je ne le lui dirai pas. Elle me demanderait laquelle, et de quelle année.`, pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_cadre: () => etnaReleve(), etn_essai: () => etnaEcouter(), etn_sandale: `LEI: Moi, je ne chausse que du trente-sept. Essaie plutôt sur la pierre.`, '*': `LEI: Dépêche-toi. Je sens mes semelles.` } },
  },
  props: {
    ombre: { img: 'pr_etn_ombre', x: 890, y: 740, z: 1, h: 760, ombre: 0, if: () => F.etn_geant },
    pliante: { img: 'pr_etn_pliante', x: 1430, y: 872, h: 180, n: 'la chaise pliante', at: [1520, 890, 'l'], look: `Une chaise pliante et une thermos. Ils surveillaient un volcan comme on surveille un étang.`, use: `M'asseoir ? Elle est encore tiède. Je préfère rester debout.`, pensee: { use: `M'asseoir une minute`, look: 'Regarder la chaise pliante' } },
    mule: { get img() { return F.etn_scene === 'leve' ? 'pr_etn_mule' : 'pr_etn_mule_sacs'; }, x: 2120, y: 872, h: 345, if: () => F.etn_scene === 'sacs' || F.etn_scene === 'leve' },
    orlando: { img: 'pr_etn_orlando', x: 1052, y: 852, h: 118, if: () => F.etn_geant },
    projecteur: { get img() { return F.etn_scene && !F.etn_casse && !F.etn_libre ? 'pr_etn_projo' : 'pr_etn_projecteur'; }, x: 1220, y: 848, h: 270, n: 'le projecteur', at: [1330, 890, 'l'], look: () => D(parVoie({ ruse: `Ils ont réussi à l'emporter jusqu'ici, puis l'un des deux a dû lâcher. La lentille est fendue. Le brigadier leur enverra une facture.`, equipe: `La lentille est fendue. Il a éclairé un temple, une fois dans sa vie. C'est plus que la plupart des projecteurs.`, action: `Mille watts, trente kilos. Dans une bagarre, on ne pense jamais assez à la lumière.` })), use: `*sfx declic\nRien. Le câble est coupé. Sa carrière aussi.`, pensee: { use: 'Rallumer le projecteur', look: 'Regarder le projecteur cassé' } },
    sandale: { img: 'it_etn_sandale', get x() { return F.etn_ouvert ? 1424 : 1578; }, get y() { return F.etn_ouvert ? 790 : 591; }, get h() { return F.etn_ouvert ? 34 : 26; }, get ombre() { return F.etn_ouvert ? 1 : 0; }, if: () => F.etn_posee },   // dans le creux du sceau, puis tombée au pied de la pierre
  },
  hs: {
    feu: { n: 'le cratère', p: [[180, 690], [330, 400], [640, 330], [980, 420], [1010, 640], [760, 690], [420, 710]], at: [700, 790, 'b'], look: tour(`Du feu, très loin en dessous. On sent la chaleur sur les dents. Empédocle s'est penché ici. J'ai moins confiance dans mes idées que lui dans les siennes, et je recule.`, `Ça respire. Sept secondes, puis un soupir. Onorina a raison sur un point : on n'a pas envie d'élever la voix.`), use: `Me pencher ? Je connais une histoire de philosophe qui commence comme ça. Il ne reste que la chaussure.`, on: { etn_granit: `Je lui rends son caillou ? Non. J'en ai encore besoin.`, etn_sandale: `Elle l'a déjà recrachée une fois. Ne la vexons pas.`, etn_cires: () => D(`Douze voix dans un volcan. Ce serait net.\nLEI: On a dit : des preuves.\nOn a dit : des preuves.`), '*': `Une fois que c'est dedans, on ne le retrouve plus. J'ai passé ma vie à faire l'inverse.` }, pensee: { use: 'Me pencher au bord', look: 'Regarder au fond du cratère' } },
    fumee: { n: 'la colonne de fumée', p: [[560, 470], [700, 200], [820, 0], [1280, 0], [1100, 200], [900, 300], [720, 480]], look: `Elle monte droit, puis elle hésite, puis elle part vers la Grèce. Il y a deux mille cinq cents ans, à Athènes, un homme a levé la tête, il a vu ça, et il a dit qu'il allait se passer quelque chose. Il n'a pas dit quoi. Il est mort respecté.` },
    dalle: { n: () => F.etn_histoire ? `le sceau du philosophe` : 'la grande pierre ronde', get p() { return F.etn_ouvert ? [[1350, 420], [1440, 320], [1620, 235], [1800, 205], [1925, 240], [1940, 320], [1870, 430], [1740, 495], [1400, 520]] : [[1310, 640], [1360, 560], [1480, 480], [1640, 440], [1780, 455], [1850, 530], [1840, 620], [1740, 690], [1560, 725], [1400, 700]]; }, at: [1600, 765, 'b'], near: 1, look: () => D(F.etn_ouvert ? `La pierre s'est relevée d'un bloc. En dessous, des marches, et une lumière dorée qui ne vient pas de nous.` : F.etn_histoire ? `Trois mètres de calcaire, taillés au doigt près, sur un volcan où il n'y a pas une miette de calcaire. Le feu, l'eau, l'air, la terre : les quatre éléments. C'est Empédocle qui en a eu l'idée. Il a signé.
*wait 300
Et au centre, sous la cendre, un creux. Une semelle. Avec trois encoches au fond.
« Il a perdu sa chaussure. »
*set etn_creux` : `Un disque de pierre claire, large de trois mètres, encastré dans la lave. Une frise de grecques, et quatre images : une flamme, une vague, un nuage, une montagne. C'est grec, c'est très vieux, et ce n'est dans aucun guide. Au milieu, un creux plein de cendre. Une coupe à offrandes, sans doute. Je dis « sans doute » quand je ne sais pas.`), use: () => D(F.etn_ouvert ? 'C\'est ouvert.' : F.etn_histoire ? `Je mets mon pied dans le creux. C'est la bonne taille. Mais il y a trois encoches au fond, et je n'ai pas de tenons sous les semelles.` : `Je tape du pied. Ça sonne creux. Je pousse, je tire, je cherche une prise. Celui qui a taillé ça avait prévu les archéologues.`), on: { etn_sandale: () => etnaChausser(), etn_lampe2: `La flamme se couche vers la pierre. Il y a de l'air qui entre par en dessous. C'est bien une porte.`, fouet: `Un coup de fouet sur un sceau de deux mille quatre cents ans. J'ai des collègues qui ont perdu leur chaire pour moins que ça.`, '*': `La forme du creux est très précise. Une semelle, et trois encoches.` }, pensee: { use: 'Mettre mon pied dans le creux', look: 'Examiner la pierre ronde > Examiner le creux' } },
    porte: { n: 'les marches sous le sceau', p: [[1318, 640], [1400, 560], [1560, 515], [1740, 505], [1830, 570], [1800, 660], [1680, 715], [1500, 730], [1370, 705]], if: () => F.etn_ouvert, at: [1540, 762, 'b'], exit: 'etn_escalier', look: `Des marches usées, au milieu, par des pieds nus. On ne descend pas ici avec des chaussures depuis Empédocle. Et encore, il en avait une.`, pensee: 'Descendre sous le sceau' },
    sommet: { n: `l'autre sommet`, r: [1180, 65, 940, 260], look: `Une fumée à chaque épaule. Il y a plusieurs volcans, ici. Sur les cartes postales, on n'en met qu'un. Je les compte. Je préfère ne pas savoir pourquoi.` },
    soufre: { n: 'les cristaux de soufre', r: [1860, 545, 325, 165], at: [2020, 775, 'b'], look: tour(`Du soufre pur, en aiguilles. Les mineurs de Rocco en remontent à dos d'enfant depuis des siècles. Ici, il pousse tout seul, et personne ne l'appelle « minerai ».`, `Ça sent l'œuf, l'allumette et le fond des Enfers. On s'y fait. C'est ce qui m'inquiète.`), take: `*pose reach\n*pose shock\nBrûlant. Je le laisse grandir.`, pensee: { take: 'Casser un cristal', look: 'Regarder les cristaux jaunes' } },
    rocher: { n: 'le grand rocher', p: [[1920, 540], [2060, 300], [2230, 110], [2330, 0], [2480, 0], [2480, 200], [2350, 480], [2250, 640]], look: `Une paroi rouge, veinée de jaune. À hauteur d'homme, des trous bien ronds, en ligne. Ça souffle dedans.
LEI: Des trous d'aération ?
Des tuyaux.` },
    faille: { n: 'la faille de Kessler', p: [[2310, 690], [2420, 480], [2480, 300], [2560, 180], [2640, 260], [2650, 480], [2610, 680]], at: [2470, 770, 'b'], look: () => D(`Un escalier antique, une ampoule électrique, et tout en haut une porte d'acier. « Danger. Géologie. »
*set etn_acier`), exit: () => D(etnaTour('etn_fa', [`*sfx metal\nDix centimètres d'acier, soudés dans la lave. Derrière, j'entends des pas, un moteur, et quelqu'un qui règle un micro. On entrera par une porte plus vieille, et plus polie.`, `Par là, on nous attend. Je préfère qu'on nous attende longtemps.`])), son: 0, pensee: `Essayer la porte d'acier|Regarder la faille` },
    cristaux: { n: 'les cristaux de la paroi', r: [2768, 195, 90, 195], look: `Le même soufre, accroché au plafond. Il a poussé la tête en bas. On fait ce qu'on peut avec ce qu'on a.` },
    retour: { n: `le chemin de l'observatoire`, r: [0, 400, 210, 330], at: [210, 830, 'l'], exit: 'etn_observatoire', look: `La coupole, au-dessus de la coulée. Une fenêtre éclairée, et personne derrière. Pour une fois, c'est vrai.`, pensee: `Retourner à l'observatoire` },
    descente: { n: `le tunnel d'Onorina`, r: [2150, 440, 160, 230], at: [2220, 790, 'b'], exit: 'etn_honorine', if: () => G.s.seen['room:etn_honorine'], look: `Derrière les cristaux, une fente dans le rocher. Assez large pour une mule au régime. Il en sort une odeur de soupe.`, pensee: 'Redescendre chez Onorina' },
  },
});
async function etnaChausser() {
  if (F.etn_ouvert) return D(`Elle a déjà servi.`);
  if (!F.etn_histoire) return D(`La caler quelque part là-dedans ? Je ne sais même pas ce que je regarde. Il faudrait quelqu'un qui connaisse la montagne par son prénom.`);
  if (!F.etn_cires && G.s.seen['room:etn_glaciere']) return D(etnaCires());
  if (!F.etn_cires) return D(`LEI: Attends. On va descendre sans savoir où sont ses voix ? Il les a mises au frais quelque part. Il y avait de la paille devant la cabane du bois.\nElle a raison. Je préfère savoir ce qui va chanter avant d'entrer dans l'orgue.`);
  gagne('etn_ouvert', 20);
  await walkTo(1500, 636, 'r', true);   // il monte sur la pierre : le creux est au milieu
  await D(`*pose crouch
Je balaie la cendre avec mon chapeau. Une semelle, au centre du sceau. Trois encoches.
*pose crouch
*wait 400
*set etn_posee
*sfx metal
La sandale descend toute seule. Elle rentre chez elle.
*wait 900
LEI: Il ne se passe rien.
*wait 700
On ne marche pas avec un pied posé. Il faut mettre son poids dessus.`);
  await walkTo(1578, 602, 'f', true);
  await D(`Je me lève, au milieu du sceau, sur une chaussure de deux mille quatre cents ans.
*sfx verrou
*wait 500
Quelque chose cède, très loin sous mes pieds.
LEI: Descends de là. Maintenant.`);
  await walkTo(1580, 800, 'b', true);
  await D(`*sfx eboulis
*shake 20`);
  await art('cine_17b', `*set etn_ouvert
N: Il y a des portes qui grincent. Celle-là a soupiré.
N: La pierre s'est relevée, d'un bloc, comme le couvercle d'un coffre. Dessous, il y avait des marches, et une lumière dorée. On aurait dit que quelqu'un avait laissé allumé.
LEI: Une petite fille a trouvé ça.
G: Elle s'est assise au milieu. Nous, on lisait le bord.
*wait 500
LEI: Et lui, il notait des chiffres.`);
  await D(`*entre GUI 1870 800 l descente
GUI: Quarante-cinq ans. Quarante-cinq ans que je m'essuie les pieds dessus.
*wait 400
GUI: La petite sera contente. Vous le lui direz ?
*wait 700
LEI: ... On le lui dira.
*wait 500`);
  await walkTo(1500, 790, 'l', true); await D(`*pose crouch
*wait 350`); F.etn_posee = 0;
  await D(`Je dégage la sandale. La porte reste ouverte. Elle est polie : elle attend qu'on soit passé.
GUI: Alors ? Qui la garde ?`);
  F.etn_sandale = await choose([`La rendre à Onorina. Elle a une étagère.`, `L'emporter. Un musée la montrerait au monde.`]) ? 'musee' : 'rendue';
  await D(F.etn_sandale === 'rendue' ? `*lose etn_sandale
Elle n'a jamais été perdue. Elle était en visite.
*wait 400
GUI: Vous apprenez vite, pour un professeur.
GUI: Mais revenez. Il manque toujours l'autre.
*pts etn_rendue 10` : `Des milliers de gens pourraient la voir. Avec un éclairage, une notice...
*wait 500
GUI: Et le nom de celui qui l'a donnée ?
Le vôtre.
GUI: « Donné par ». C'est un joli mot, pour « emporté ».
*wait 400
GUI: Prenez-la. Mais écrivez-moi quand elle s'ennuiera.
Je range la sandale. Elle pèse plus lourd qu'en montant.`);
  await D(`GUI: Et en bas, ne criez pas. Ça fait toute la journée qu'elle se retient. Je la connais. Quand elle est polie comme ça, c'est qu'elle prépare une phrase.
*sort GUI descente
LEI: Tu crois qu'elle plaisante ?
Je crois qu'elle a cinquante-deux ans, qu'elle vit dans un volcan, et que c'est moi qui ai les semelles brûlées.`);
}

/* ================= L'ESCALIER D'EMPÉDOCLE ================= */
const ETNAPILIER = (k, x, w, txt, o = {}) => ({ n: { 1: 'le premier pilier', 2: 'le deuxième pilier', 3: 'le troisième pilier', 4: 'le quatrième pilier', 5: 'le dernier pilier' }[k], r: [x, 648, w, 170], at: [Math.max(130, Math.min(1840, x + w / 2)), 862, 'b'], near: 1, look: () => D(`${txt}\n*set etn_p${k}`), pensee: `Lire ce pilier > Relire ce pilier`, ...o });
R('etn_escalier', {
  ch: 17, name: `L'escalier d'Empédocle`, bg: 'bg_etn_escalier', amb: 'lave', music: 'temple', sc: [820, 285, 1000, 420], fx: [['glow', 165, 190, 190, 'rgb(255,170,70)'], ['glow', 835, 380, 120, 'rgb(255,170,70)'], ['ember', 1650, 620]],
  walk: [[95, 850], [1850, 850], [1840, 900], [1790, 960], [1625, 1015], [1590, 1045], [270, 1045], [225, 960], [100, 905]],
  fg: [{ z: 2000, p: [[0, 500], [20, 640], [55, 760], [60, 890], [140, 900], [200, 960], [215, 1010], [250, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 820], [1890, 880], [1830, 930], [1780, 985], [1690, 995], [1610, 1040], [1595, 1080], [1920, 1080]] }],
  entry: { def: [330, 920, 'r'], etn_cratere: [330, 920, 'r'] },
  first: `Des torches. Allumées. Elles brûlent un gaz qui sort de la pierre, et elles n'attendent personne depuis deux mille ans.
LEI: C'est immense. On ne voit pas le fond.
On voit même très bien le fond. Il est rouge.
*wait 300
De l'autre côté du parapet, un escalier descend en zigzag dans la montagne. De ce côté-ci, il n'y a pas de porte.
LEI: Un parapet sans ouverture. C'est un balcon.
C'est un examen.`,
  actors: { lei: { c: 'LEI', x: 1180, y: 880, flip: true, talk: () => etnaLeila(), look: `Elle a mis une main sur le parapet, à plat. Elle compte quelque chose. Les battements, je crois.`, pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_essai: () => etnaEcouter(), '*': `LEI: Garde tes mains libres. J'ai l'impression qu'on va en avoir besoin.` } } },
  props: { passage: { img: 'pr_etn_passage', x: 947, y: 842, z: 1, h: 202, if: () => F.etn_lu || F.etn_pilier },
    pilier: { img: 'pr_etn_pilier', x: 951, y: 822, z: 2, h: 182, ombre: 0, clip: [[880, 600], [1020, 600], [1020, 821], [880, 821]], if: () => F.etn_pilier && !F.etn_lu } },   // le pilier du milieu, enfoncé dans le sol
  hs: {
    volcan: { n: 'le volcan sculpté', p: [[205, 500], [215, 60], [330, 30], [500, 60], [480, 270], [560, 520], [380, 540]], look: `L'Etna, en pierre d'Etna. La fumée est taillée en rubans, et chaque ruban est percé d'un trou. Quand l'air passe, la fumée siffle. Le sculpteur ne s'est pas contenté de la ressemblance.` },
    homme: { n: `l'homme aux pieds nus`, p: [[430, 370], [555, 290], [570, 160], [640, 155], [660, 350], [660, 530], [510, 530], [520, 410]], look: tour(`Une barbe, un manteau, les pieds nus. Il s'éloigne du volcan. Il marche, il est de bonne humeur, et il ne se retourne pas.
*pose pense
Empédocle ne s'est jamais jeté dans le cratère. Il est sorti par-derrière, sans ses chaussures, et il a laissé les gens raconter le reste.`, `Il a fait courir sa propre mort. C'est le premier faux mort de toute cette affaire, et il a deux mille quatre cents ans d'avance sur les autres. Lui, au moins, il ne l'a vendue à personne.`) },
    inscription: { n: `l'inscription`, r: [190, 555, 545, 70], at: [470, 862, 'b'], near: 1, look: () => D(`Sous le relief, six signes, mêlés à la frise. Une flamme, un vent, un champ, une vague. Puis une main et un serpent.
Ça se lit. Mais pas avec les noms qu'on croit.`), use: () => etnaLire(), pensee: { use: `Lire l'inscription > Reprendre la lecture`, look: 'Examiner la frise' } },
    torche: { n: 'la grande torche', r: [75, 110, 190, 320], look: `Une vasque de bronze, et une flamme qui sort toute seule de la roche. Le gaz passe par ici depuis toujours. Quelqu'un a mis une allumette au bon endroit, une fois, et il est rentré chez lui.` },
    torche2: { n: 'la petite torche', r: [775, 340, 115, 175], look: `La même, en plus modeste. Elle éclaire surtout le vide. C'est attentionné.` },
    p1: ETNAPILIER(1, 88, 112, `Une flamme, en creux. Au-dessus, un homme assis sur un nuage, la foudre à la main. Et quatre lettres grecques.
Zeus. Le feu qui éclate.`),
    p2: ETNAPILIER(2, 410, 112, `Trois lignes qui s'enroulent : le vent. Au-dessus, une femme en voile, couronnée. Le voile se gonfle, et rien ne le tient.
Héra. L'air qu'on respire. « Celle qui porte la vie. »`),
    p3: ETNAPILIER(3, 902, 105, `Un champ avec une pousse. Au-dessus, un homme sans visage, qui tient une clé. Tout ce qu'on enterre passe par lui.
Hadès. La terre.`, { if: () => !F.etn_lu }),
    p4: ETNAPILIER(4, 1385, 105, `La mer. Je m'attendais à une barbe et à un trident. C'est une femme. Elle pleure, et ses larmes remplissent un bassin.
Nestis. « Ses larmes font couler les sources des hommes. » Une déesse d'ici. Personne ne la connaît, au nord du détroit.`),
    p5: ETNAPILIER(5, 1815, 100, `Deux faces, sur celui-là. À gauche, une main ouverte, et une femme qui tient des lys : l'Amour.
À droite, un serpent, et un homme qui hurle : la Haine. Le sculpteur les a mis dos à dos. Ils se touchent.`),
    escalier: { n: `l'escalier dans la lave`, p: [[850, 588], [935, 588], [1145, 640], [1172, 596], [1200, 628], [1338, 584], [1372, 612], [1455, 618], [1530, 668], [1000, 672], [998, 650], [905, 648], [850, 660]], at: [955, 862, 'b'], look: () => D(F.etn_lu ? `Il descend. Deux cents marches, plus ou moins. Je les compterai en remontant, pour me donner une raison.` : `Deux cents marches, des torches, et le feu au bout. Il est de l'autre côté du parapet. Un mètre dix de pierre, et ensuite quinze mètres de vide.`), exit: () => etnaDescendre(), pensee: `Descendre dans la montagne|Suivre l'escalier des yeux` },
    gorge: { n: 'la gorge de lave', p: [[1420, 60], [1700, 20], [1820, 200], [1890, 480], [1900, 660], [1550, 660], [1640, 420], [1480, 300]], look: `Un fleuve de feu, très lent, avec des îles noires. Il ne fait presque pas de bruit. Le bruit vient d'en dessous, et ce n'est pas un bruit de lave. C'est tenu. C'est juste.` },
    retour: { n: 'le coin sombre, vers le cratère', r: [0, 100, 70, 400], at: [130, 880, 'l'], exit: 'etn_cratere', look: `Un carré de ciel, une étoile, et l'air du soir. Je note l'emplacement.`, pensee: 'Remonter au cratère' },
  },
});
async function etnaLire() {
  if (F.etn_lu) return D(`« Zeus, Héra, Hadès, Nestis. L'Amour vous assemble. La Haine vous sépare. » Il a mis tout l'univers en onze mots, et il est parti pieds nus.`);
  const n = [1, 2, 3, 4, 5].filter(i => F['etn_p' + i]).length;
  if (n < 5) await D(n ? `J'ai lu ${n === 1 ? 'un pilier' : n + ' piliers'} sur cinq. On peut essayer. On peut aussi faire ses devoirs.` : `Six signes. Les piliers du parapet en portent aussi, avec des figures au-dessus. Je devrais commencer par là.`);
  if (n < 3) return;
  const ok = await essai('traduction', { titre: `Ce qu'a laissé Empédocle`, aide: `Cliquez sur un signe, puis sur le nom correspondant. Les piliers associent chaque élément à un dieu.`, phrase: ['flamme', 'vent', 'terre', 'vague', 'main', 'serpent'], mots: { flamme: 'Zeus', vent: 'Héra', terre: 'Hadès', vague: 'Nestis', main: `l'Amour`, serpent: 'la Haine' }, leurres: ['Poséidon', 'Héphaïstos', 'la Guerre', 'Éole'], non: `Un des piliers dit autre chose. Pour l'eau, je pense à Poséidon, et j'ai tort.` });
  if (!ok) return D(`Je confonds deux dieux. Ils ont l'habitude, mais ils n'aiment pas ça. Relisons les piliers.`);
  gagne('etn_lu', 15); await D(`« Zeus, Héra, Hadès, Nestis. Feu, air, terre, eau. L'Amour vous assemble. La Haine vous sépare. »
*wait 400
Je l'ai dit à voix haute. En grec.
*sfx mecanisme
*wait 500
*set etn_pilier
*sfx pierre
*shake 8
*poussiere 950 838
*bouge pilier 0 186 1900
*set etn_lu
*sfx coup
Le pilier du milieu s'enfonce dans le sol, sans se presser. L'escalier commence juste derrière.
LEI: Il s'ouvre à la voix.
Tout s'ouvre à la voix, ici. C'est pour ça que Kessler y tient.`);
}
async function etnaDescendre() {
  if (!F.etn_lu) return D(`Enjamber le parapet ? Quinze mètres de vide. L'inscription, sous le relief, a l'air d'avoir un avis. Commençons par elle.`);
  music('mystere'); await D(`*walk 955 862 b
LEI: Vingt-trois heures. Il nous reste cinquante-sept minutes.
${has('etn_lampe2') ? 'Je règle la flamme. Elle se couche vers le bas. L\'air descend avec nous.' : 'Pas besoin de lampe. En bas, c\'est l\'aube.'}
*wait 400
LEI: Avant de descendre. Si ça tourne mal...
Oui ?
LEI: Non, rien. Je voulais savoir si ça répondait.
*wait 700
*sfx souffle
*wait 900
GUI: Tais-toi un peu, j'ai du monde.
*wait 1000
*pose shock
LEI: Onorina ?
Elle est restée en haut.
*wait 500
LEI: C'est ce qu'elle a dit cet après-midi. Sur la place. À la montagne.
Oui.
*wait 700
La montagne vient de le répéter. Avec sa voix. Et avec un peu de reproche, je crois.
*wait 500
LEI: Tu enlèves tes chaussures ?
Pour les marches. Elles sont usées par des pieds nus.
*wait 300
Et puis je n'ai pas envie qu'on nous entende arriver. Je les garde autour du cou, comme les médecins.`);
  await suivant(`LEI: Après toi, professeur.\nEnsemble.`);
}
