'use strict';
/* CHAPITRE 6 — SIDI BOU SAÏD. La station fantôme. Samedi 24 juin 1939, de deux heures à six heures du soir. Drapeaux : sid_… ; drapeau durable : aziz ('famille' ou 'preuve').
   Le palais, le baron et ses vents sont inventés. Le 9 avril 1938, la fusillade devant le palais de justice de Tunis ne l'est pas. */
const sidV = () => F.voie || 'ruse';
/* On sait que le palais n'est pas vide : par les trois lignes, par la glace du cafetier, ou par les lumières du pêcheur. Chacun des trois suffit pour chercher une entrée. */
const sidSait = () => !!(F.sid_palais || F.sid_glace_su || F.sid_trous);
C('SCA', 'Le cafetier', '#e8c898', null); C('SVO', 'La voisine', '#f0b0c8', null); C('SPE', 'Un pêcheur', '#a8d0e0', null); C('SSA', 'Salma', '#ffe0a8', null);
C('GRB', 'L\'homme en gris', '#c0b8b0', 'pj_sbire2', { h: 1.01, manies: [6] }); C('GRC', 'L\'homme en gris', '#c0b8b0', 'pj_sbire', { h: 1.01, manies: [6] });   // les collègues, quand ils viennent à trois
C('SPO', 'Derrière la porte', '#c0b8b0', null); C('SBA', 'Le baron', '#e0d8c0', null); C('SFL', 'La voix de Leïla', '#9fb8b8', null); C('SPL', 'La voix de Palerme', '#c8b0a0', null);

CH[5] = {
  titre: 'La station fantôme', lieu: 'Sidi Bou Saïd', ville: 'Sidi Bou Saïd', date: '24 juin 1939', image: 'cine_05a', debut: 'air_sidi', entree: 'def',
  but: () => F.sid_aziz ? 'Reprendre la station avant dix-sept heures cinquante-sept.' : G.s.seen['room:air_salle'] ? 'Faire dire la vérité à un homme qui ment très mal.' : F.sid_ouvert ? 'Traverser la cave du baron et trouver l\'émetteur.' : F.sid_palais ? 'Entrer dans un palais vide, gardé par un homme qui n\'a rien à y faire.' : sidSait() ? 'Des objets bavards à interroger, un palais vide à visiter. L\'ordre m\'est égal. La chaleur aussi, elle s\'en moque.' : 'Suivre le fil de cuivre et trouver d\'où parlent les morts.',
  resume: 'Le bac a sauté vide. La radio a pourtant annoncé cent douze morts, avec la voix d\'un speaker enterré en mars. Le signal vient de Sidi Bou Saïd, un village blanc au-dessus de la mer. Quelqu\'un y cache un émetteur.',
  acquis: { f: { aziz: 'famille' }, inv: [] },
  async intro() {
    music('ondes');
    await art('cine_05a', `N: Sidi Bou Saïd, vendredi 23 juin 1939, au soir.
N: À La Goulette, cent douze personnes ont passé la journée au guichet de l'état civil. La radio les a déclarées mortes. L'administration veut bien qu'elles soient vivantes, mais il lui faut un formulaire.
G: On m'a demandé de certifier que M. Borg respirait. J'ai signé. Il m'a réclamé sa valise.
N: Leïla a suivi le signal, casque aux oreilles, de rue en rue. À la nuit tombante, elle s'est arrêtée sous un bougainvillier.
LEI: Regardez, entre les fleurs. Ça ne pousse pas, ça.
G: Du fil de cuivre.
LEI: Neuf. Et tiède.
N: Derrière le volet bleu, une petite voix récitait sa leçon.`);
    await enquete('volet');
    await go('air_sidi', 'def');
  },
};

/* ---------- objets ---------- */
I('sid_avions', 'les avions en papier', { look: () => D(sidPages()), use: () => sidDeux(), pensee: { use: 'Chercher ce que Salma veut dire', look: 'Relire les avions en papier' } });
I('sid_glace', 'le pain de glace', { look: 'Dix kilos ce matin. Neuf maintenant. J\'ai rarement eu une preuve aussi pressée.', use: 'Je le pose un instant sur ma nuque. Il perd cent grammes et moi dix ans.' });
I('sid_seau', 'le seau', { look: 'Un seau, une brosse, une serpillière. Avec ça, on entre partout, à condition de ne pas être moi.', use: 'Je m\'y connais mieux en poussière qu\'en propreté. Il ira mieux à quelqu\'un d\'autre.' });
I('sid_manivelle', 'la manivelle du torréfacteur', { look: 'Fer forgé, bout carré, poignée noire de café. Toute ma vie, j\'ai cherché des manivelles. Il faudrait que j\'en parle à quelqu\'un.', use: 'Je tourne dans le vide. Le vide sent le café.' });
I('sid_cylindre', 'le cylindre du baron', { look: 'De la cire brune, dans son étui. « Pour Hédi, afin qu\'il n\'oublie pas. » La voix d\'un mort, donnée par lui, à quelqu\'un qu\'il aimait bien. Ça existe aussi.', use: 'Je n\'ai rien pour le lire. Leïla, si. En bas, il y a de quoi le faire entendre jusqu\'à Carthage.' });
X('sid_glace', 'sid_seau', () => D('Je pose la glace dans le seau. J\'ai inventé l\'eau froide. Je la ressors.'));
X('sid_manivelle', 'sid_cylindre', () => D('Il manque la machine entre les deux. Il manque toujours la machine entre les deux.'));

RELIQUE('carreau_qallaline', 5, 'le carreau au lion', 'Faïence de Qallaline, Tunis, dix-huitième siècle. Le peintre n\'avait jamais vu de lion. Il a fait un chat très sûr de lui.');
RELIQUE('sifflet_oiseau', 5, 'l\'oiseau siffleur', 'Un sifflet punique en terre cuite, gros comme une figue. On y soufflait pour les enfants, il y a vingt-trois siècles. Il siffle toujours. C\'est plus que nous n\'en ferons.');
COUPURE('journal_sidi', 5, 'Le journal du 24 juin 1939', 'À New York, l\'Exposition présente « le Monde de demain ». Un homme de métal y fume la cigarette et compte sur ses doigts. Il connaît sept cents mots. Deux salles plus loin, une machine parle : une demoiselle en joue comme d\'un piano. On assure qu\'elle ne remplacera personne.\nLe Yankee Clipper quitte aujourd\'hui New York pour l\'Angleterre avec du courrier. Une lettre traversera l\'Atlantique en un jour. La réponse prendra le temps habituel.\nTientsin : Londres et Tokyo acceptent de discuter.\nRectificatif : les cent douze victimes du bac de Malte se portent bien. La rédaction regrette.');

/* ---------- objectifs et indices ---------- */
OBJ(5, 'metal', 'Trouver trois objets qui entendent la radio', () => 1, () => F.sid_palais || F.sid_t1 && F.sid_t2 && F.sid_t3, ['Près d\'un gros émetteur, n\'importe quel métal mal vissé se met à parler. Dans ce village, les gens doivent avoir des choses à raconter.', 'Il y a quelqu\'un en haut de l\'escalier, quelqu\'un au fond du café, et quelqu\'un en bas du parapet.', 'Parle à la voisine (la terrasse, en haut des marches), au cafetier (la porte sombre, sous la pergola) et au pêcheur (le parapet). Demande à chacun s\'il a un objet qui parle.']);
OBJ(5, 'gonio', 'Situer l\'émetteur', () => F.sid_t1 && F.sid_t2 && F.sid_t3, () => F.sid_palais, ['Trois points, trois directions. Le reste est de la géométrie.', 'Le cadre de Leïla est posé près de la porte bleue.', 'Sers-toi du cadre de Leïla : tourne chaque antenne jusqu\'à ce que la barre soit pleine, puis clique au croisement des trois faisceaux.']);
OBJ(5, 'avions', 'Comprendre les avions en papier', () => F.sid_av > 0 || F.sid_vu_salma, () => F.sid_deux, ['Quelqu\'un lance des avions depuis la fenêtre bleue. Il y en a trois.', 'La voisine connaît bien la petite. Une élève qui ne se trompe jamais ne se trompe pas sans raison.', 'Ramasse les avions (au sol, sur la banquette, et au fouet dans le bougainvillier). Demande à la voisine si la petite Salma est bonne en calcul, puis étudie les avions dans la sacoche. Les réponses fausses sont 4, 5, 21 et 24. Le rang des lettres dans l\'alphabet donne D, E, U, X.']);
OBJ(5, 'garde', 'Entrer chez le baron', () => sidSait(), () => F.sid_ouvert, ['Un homme en gris garde une porte. Il laisse forcément passer quelqu\'un.', 'Le cafetier livre quelque chose tous les jours. Leïla sait se rendre invisible. Et la falaise n\'est pas gardée.', 'Trois moyens : proposer au cafetier de livrer la glace et la donner à l\'homme en gris ; prendre le seau au pied de l\'escalier et le donner à Leïla ; ou se servir du fouet sur la falaise.']);
OBJ(5, 'vents', 'Ouvrir la porte au lion', () => G.s.seen['room:air_cave'], () => F.sid_lion, ['La porte ne veut pas une clef. Elle veut trois vents, dans l\'ordre.', 'Au village, chacun a son vent préféré : celui du linge, celui de la folie, celui des barques.', 'Presse les outres dans cet ordre : le gharbi (vent d\'ouest), le chehili (vent du sud), le chergui (vent d\'est).']);
OBJ(5, 'salle', 'Entrer dans la salle de radio', () => F.sid_lion, () => G.s.seen['room:air_salle'], ['Le lion a ouvert la gueule. Il ne reste qu\'à entrer dedans.', 'L\'émetteur est quelque part au-dessus de cette cave.', 'Passe la porte au lion, au fond de la cave.']);
OBJ(5, 'aziz', 'Faire dire la vérité à Aziz', () => G.s.seen['room:air_salle'], () => F.sid_aziz, ['Il ment comme on se noie : en regardant le bord.', 'Il ne répondra que si on lui prouve qu\'on sait déjà. Quelqu\'un, au village, essaie de lui faire passer un message.', 'Dis à Aziz que les cent douze sont vivants, puis que Salma lui fait dire « deux ». Si tu n\'as pas encore lu les avions en papier, remonte au village.']);
OBJ(5, 'v_ruse', 'Reprendre la station par la ruse', () => sidV() === 'ruse' && F.sid_aziz, () => sidV() === 'ruse' && F.sid_libre, ['Les hommes en gris obéissent à une voix. Ils ne lui ont jamais demandé ses papiers.', 'La voix du patron est dans le rayonnage. Ses habitudes sont dans le registre.', 'Lis le registre, prends la voix de Palerme dans le rayonnage, puis sers-toi de l\'émetteur : trouve la station des gardes, appelle-les « Gardiens », donne une heure qui finit par cinquante-sept, et termine par « Le poisson est frais ».']);
OBJ(5, 'v_equipe', 'Reprendre la station à quatre mains', () => sidV() === 'equipe' && F.sid_aziz, () => sidV() === 'equipe' && F.sid_libre, ['Des hommes seuls dans un palais vide entendent déjà des choses. On peut les aider.', 'Le baron a laissé sa voix à un ami, au village. Ici, on a des tuyaux de cinq mètres.', 'Demande au cafetier le cylindre du baron, puis sers-toi de l\'émetteur avec Leïla : le baron aux grands tuyaux, le soufflet aux lampes, la clef d\'Aziz à l\'antenne, Palerme au disque « tout va bien », la foudre à la terre.']);
OBJ(5, 'v_action', 'Recevoir les hommes en gris à la cave', () => sidV() === 'action' && F.sid_aziz, () => sidV() === 'action' && F.sid_libre, ['Ils passent par la cave. Il y a là-haut cent vingt outres pleines, et une seule corde.', 'Le vieux treuil retient tout. Il n\'a plus de manivelle. Au village, quelqu\'un en a une.', 'Demande au cafetier la manivelle de son torréfacteur, mets-la sur le treuil de la cave, dégage le cliquet, puis joue du fouet.']);

/* ================= LE VILLAGE ================= */
/* le cortège sort par la porte bleue : cinq femmes, puis la petite, qui s'arrête devant Indy. SIDNOCE.t : départ des femmes ; SIDNOCE.g : départ de la petite */
const SIDNOCE = { t: 0, g: 0 }, SIDFILE = [[0, 438], [1, 436], [2, 440], [4, 438], [5, 436], [3, 340]], SIDCHEMIN = [[664, 812], [828, 818], [900, 846], [1050, 893], [2700, 902]];
/* avant : elles arrivent par la droite, font la queue devant la porte bleue, puis entrent une à une. t : départ, e : la porte s'ouvre */
const SIDVIENT = { t: 0, e: 0 };
function sidVient(i) {
  const T = G.time || 0, t = T - SIDVIENT.t - i * .95; if (!SIDVIENT.t || i === 5 || t <= 0) return [2640, 902, 0, 0]; const q = 925 + i * 112, s = SIDVIENT.e ? T - SIDVIENT.e - .3 - i * .5 : 0; let x = Math.max(q, 2560 - 265 * t), m = x > q ? 1 : 0; if (s > 0 && !m) { x = q - 215 * s; m = 1; }
  if (x <= 664) return [664, 812, 0, 0]; let y = 902; for (let k = 1; k < SIDCHEMIN.length; k++) { const [a, b] = SIDCHEMIN[k - 1], [c, d] = SIDCHEMIN[k]; if (x <= c) { y = b + (d - b) * (x - a) / (c - a); break; } }
  return [x, y - m * Math.abs(Math.sin(t * 5.2)) * 7, 1, m * Math.sin(t * 5.2) * 1.3];
}
function sidNoce(i) {
  if (F.sid_noce === 2) return sidVient(i);
  const g = i === 5, t0 = g ? SIDNOCE.g : SIDNOCE.t; if (!t0) return [664, 812, 0, 0]; const t = (G.time || 0) - t0 - (g ? 0 : i * 1.25); if (t <= 0) return [664, 812, 0, 0];
  let d = t * (g ? 205 : 235), k = 1, m = 1; const but = 1345; let [x, y] = SIDCHEMIN[0]; for (; k < SIDCHEMIN.length; k++) { const [a, b] = SIDCHEMIN[k], l = Math.hypot(a - x, b - y); if (d < l) { x += (a - x) * d / l; y += (b - y) * d / l; break; } d -= l; x = a; y = b; }
  if (g && x > but) { x = but; y = 894; m = 0; } return [x, y - m * Math.abs(Math.sin(t * 5.2)) * 7, 1, m * Math.sin(t * 5.2) * 1.3];
}
R('air_sidi', {
  ch: 5, name: 'La place de Sidi Bou Saïd', bg: 'bg_air_sidi', amb: 'mer', music: 'medina', get sc() { return SIDSAUT.sc || [795, 285, 1000, 530]; },
  walk: [[215, 932], [430, 888], [430, 864], [590, 868], [700, 840], [760, 834], [960, 797], [1230, 806], [1667, 824], [2290, 824], [2350, 803], [2640, 808], [2655, 832], [2630, 885], [2575, 960], [2500, 1045], [330, 1045], [262, 962]],
  obs: [pave(228, 928, 385, 968), pave(592, 882, 728, 910), pave(972, 878, 1108, 906)],
  fg: [{ get z() { return SIDSAUT.k === 2 ? 815 : 2000; }, get p() { return SIDCACHE[SIDSAUT.k]; } }, { z: 2000, p: [[0, 855], [26, 922], [89, 889], [155, 824], [117, 955], [133, 978], [222, 922], [291, 928], [200, 989], [294, 1022], [350, 1061], [300, 1056], [320, 1080], [0, 1080]] }, { z: 2000, p: [[2864, 620], [2811, 678], [2778, 756], [2744, 822], [2733, 889], [2716, 922], [2678, 810], [2672, 920], [2633, 839], [2655, 950], [2577, 893], [2635, 985], [2555, 945], [2600, 1010], [2500, 1055], [2520, 1080], [2864, 1080]] }],
  entry: { def: [1330, 960, 'l'], air_cave: [2590, 850, 'l'] },
  sol(c) {
    if (F.sid_vu_salma || F.sid_av || F.sid_place) return;
    // Fil témoin du soir, devant la fenêtre à barreaux.
    c.save(); c.lineWidth = 2;
    for (const [dy, couleur] of [[2,'#6e3926'],[0,'#ffcf86']]) {
      c.strokeStyle = couleur; c.beginPath();
      c.moveTo(845,177+dy); c.quadraticCurveTo(902,195+dy,952,207+dy); c.stroke();
    }
    c.fillStyle = '#f6d29b';
    for (const [x,y] of [[845,177],[952,207]]) c.fillRect(x-3,y-3,6,6);
    c.restore();
  },
  first: `Samedi 24 juin. Deux heures de l'après-midi, trente-six degrés. Le village dort, volets clos. Même les chats ont cessé de juger les gens.
*gros 902 222 2.55 800
Le fil de Leïla est intact. La petite est toujours là.
*large
LEI: Mon cadre s'affole. Il y a du signal partout. Trop près, une antenne ne sait plus d'où vient le bruit.
Comment fait-on ?
LEI: On demande aux témoins.
Il n'y a personne.
LEI: Je parlais des casseroles. À côté d'un gros émetteur, n'importe quel métal mal vissé se met à parler. Un sommier, une gouttière, une dent. Trouvez-moi trois objets bavards, à trois endroits différents. Je trace trois lignes, et j'ai mon homme.`,
  actors: {
    azi: { c: 'AZI', x: 1010, y: 850, flip: true, manies: [], fixe: 1, deco: 1, get cache() { return F.sid_place === 3; }, if: () => F.sid_place === 1 || F.sid_place === 3, look: 'Il regarde le bout de la rue.', pensee: 'Regarder Aziz' },
    lei: { c: 'LEI', x: 1165, y: 912, flip: true, if: () => !F.sid_ouvert || !F.sid_palais || !!F.sid_place, talk: () => sidLeila(), look: tour('Elle a deux écouteurs, trois tournevis et aucune patience pour les paysages.', 'Elle est née à vingt kilomètres d\'ici. Elle regarde la mer comme on vérifie qu\'un meuble est toujours là.'), pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla écouter', on: { sid_seau: () => sidSeau(), sid_avions: () => D(F.sid_deux ? 'LEI: Huit ans. À son âge, je démontais la sonnette de l\'école. Elle est plus forte que moi.' : `LEI: Des tables de multiplication. Avec des fautes.
LEI: Montrez ça à quelqu'un qui connaît l'enfant. Une faute, ça dépend de qui la fait.`), sid_glace: 'LEI: Ça fond, Jones. Si vous avez un plan, il a une durée.', '*': 'LEI: Ça n\'émet pas. Ça ne m\'intéresse pas encore.' } },
    sbi: { c: 'SBI', get img() { return F.sid_guide ? null : SIDPIED === 2 ? 'pj_sbire_lit2' : 'pj_sbire_lit'; }, x: 2470, y: 852, flip: true, if: () => !F.sid_ouvert, manies: [], pose: () => F.sid_guide ? null : SIDPIED === 1 ? 1 : 0, get parle() { return F.sid_guide ? undefined : [SIDPIED === 1 ? 1 : 0]; }, fixe: 1, at: [2225, 885, 'r'], talk: () => sidGarde(), look: tour('Un homme en gris, debout sur son ombre. Il lit un guide touristique à l\'envers. Il en est à la page des hôtels.', 'Il transpire avec discipline.'), pensee: 'Parler à l\'homme en gris > Insister|Observer l\'homme en gris', on: { sid_glace: () => sidGlace(), sid_seau: 'SBI: Nein. Mann.\nIl a une idée très arrêtée de qui porte les seaux. C\'est intéressant.', fouet: 'En plein village ? Il a un sifflet autour du cou, et sûrement des amis au bout.', '*': 'SBI: Kein Souvenir. Danke.' } },
  },
  props: {
    ouverte: { img: 'pr_sid_bleue_ouverte', x: 828, y: 808, h: 416, z: 1, ombre: 0, if: () => F.sid_place > 1 || F.sid_noce === 1 || F.sid_noce === 2 && !!SIDVIENT.e },
    azassis: { img: 'pj_aziz_assis_0', x: 930, y: 828, h: 218, if: () => F.sid_place === 3 },
    ...Object.fromEntries(SIDFILE.map(([n, H], i) => ['noce' + n, { get img() { return (F.sid_noce === 2 && n !== 3 ? 'pr_sid_noceg_' : 'pr_sid_noce_') + n; }, get x() { return sidNoce(i)[0]; }, get y() { return sidNoce(i)[1]; }, get h() { return depthH(sidNoce(i)[1], ROOMS.air_sidi) * .866 * H / 440; }, get ombre() { return sidNoce(i)[0] < 850 ? 0 : 1; }, get clip() { return sidNoce(i)[0] < 828 ? [[753, 380], [903, 380], [903, 830], [753, 830]] : null; }, if: () => F.sid_noce && sidNoce(i)[2] > 0 }])),
    ...Object.fromEntries([[990, 1], [990, 0], [1195, 1], [1195, 0]].map(([x, av], i) => ['gateau' + i, { img: 'pr_sid_gateau', x: x + (av ? -91 : 86), y: 838 - (av ? 233 : 223), h: 21, z: 838.5, ombre: 0, if: () => F.sid_noce === 1 }])),
    seaulei: { img: 'it_sid_seau', x: 2168, y: 904, h: 54, if: () => F.sid_menage === 2 && !F.sid_ouvert },
    cadre: { img: 'pr_sid_cadre', x: 1040, y: 902, h: 176, n: 'le cadre de Leïla', if: () => !F.sid_ouvert || !F.sid_palais, at: [1040, 945, 'b'], look: () => D(F.sid_palais ? 'Le cadre pointe vers la tour, au bout de la place. Il n\'en démord pas.' : 'Une boucle de fil vert sur un cadre de bois, au-dessus d\'un récepteur en valise. On la tourne, et le son monte ou s\'éteint. Une girouette pour les voix.'), use: () => sidGonio(), pensee: { use: 'Tracer les trois lignes sur la carte', look: 'Examiner le cadre de Leïla' } },
    glaciere: { img: 'pr_sid_glaciere', x: 306, y: 966, h: 142, n: 'la glacière', at: [425, 992, 'l'], look: 'Des pains de glace, sous de la jute mouillée. Beaucoup trop, pour un café qui a deux clients et demi.', take: () => has('sid_glace') ? D('Un pain me suffit. Il pèse, et il coule dans ma manche.') : D('SCA: Hé ! C\'est la commande du palais. On demande, d\'abord.\nLa voix sort du noir, sans le corps.\n*set sid_glace_su'), pensee: { take: 'Prendre un pain de glace', look: 'Soulever la jute' } },
    torref: { get img() { return F.sid_mani ? 'pr_sid_torrefacteur2' : 'pr_sid_torrefacteur'; }, x: 660, y: 908, h: 168, n: 'le torréfacteur', at: [765, 928, 'l'], look: () => D(F.sid_mani ? 'Sans manivelle, c\'est un tambour qui réfléchit.' : 'Un tambour de fer, un lit de braises, une manivelle. Le café y tourne depuis trois générations. La manivelle a l\'air d\'aller avec beaucoup de choses.'), use: () => F.sid_mani ? D('Il ne tourne plus. Je lui dois une manivelle.') : D('*sfx mecanisme\nJe donne trois tours. Une odeur magnifique monte.\nSCA: Dans l\'autre sens ! Vous le décaféinez !'), take: () => sidManivelle(), pensee: { use: 'Tourner la manivelle > Retourner la manivelle', take: 'Emprunter la manivelle', look: 'Respirer le café qui grille' } },
    percolateur: { img: 'pr_sid_percolateur', x: 610, y: 664, h: 128, n: 'le percolateur', at: [560, 884, 'b'], look: () => D(F.sid_t2 ? 'Il grésille un air de fanfare. Puis il crache une goutte de café, avec l\'accent de Radio-Tunis.' : 'Un percolateur de grande classe, chromé, deux robinets. Il fait un bruit étrange. On dirait qu\'il s\'éclaircit la voix.'), use: 'Je tourne un robinet. Un filet noir, et une bribe de phrase : « ... pluies éparses sur le Cap Bon... »\nJ\'ai soif d\'autre chose.', pensee: { use: 'Me servir un café', look: 'Écouter ce percolateur' } },
    seau: { img: 'it_sid_seau', x: 1268, y: 846, h: 62, n: 'le seau', if: () => !F.sid_seau_pris && !F.sid_ouvert, at: [1268, 884, 'b'], look: 'Un seau, une brosse, une serpillière encore humide. Quelqu\'un a fait ces marches ce matin, et personne n\'a vu qui.', take: `*set sid_seau_pris
*give sid_seau
SVO: Rapportez-le-moi ! Je n'en ai qu'un !`, pensee: 'Emprunter le seau|Regarder le seau oublié' },
    avion1: { img: 'pr_sid_avion', x: 905, y: 878, h: 36, n: 'l\'avion en papier', if: () => !F.sid_a1, at: [900, 912, 'b'], geste: 'crouch', look: 'Un avion en papier quadrillé, écrasé devant la porte bleue. Beau pliage, atterrissage moyen.', take: () => sidAvion(1), pensee: 'Ramasser l\'avion en papier|Regarder ce papier plié' },
    avion2: { img: 'pr_sid_avion', x: 446, y: 742, h: 32, n: 'l\'avion sur la banquette', if: () => !F.sid_a2, at: [470, 886, 'b'], look: 'Celui-là s\'est posé entre deux coussins. Le pilote est meilleur, ou il a eu de la chance.', take: () => sidAvion(2), pensee: 'Prendre l\'avion posé sur la banquette|Regarder l\'avion de la banquette' },
    avion3: { img: 'pr_sid_avion', x: 716, y: 332, h: 36, z: 900, n: 'l\'avion dans les fleurs', if: () => !F.sid_a3, at: [740, 868, 'b'], look: 'Un troisième avion, pris dans le bougainvillier, à trois mètres du sol. Il a visé la mer.', take: 'Trop haut. Je saute. Je retombe. Mes genoux me font savoir que c\'était la dernière fois.', on: { fouet: () => sidAvion(3), '*': 'Lancer autre chose pour récupérer un avion ? Je connais la suite. J\'aurai deux choses dans l\'arbre.' }, pensee: { take: 'Attraper l\'avion coincé', look: 'Regarder l\'avion coincé dans les fleurs' } },
    journal: { img: 'pr_journal', x: 296, y: 786, h: 34, n: 'le journal', if: () => !connait('journal_sidi'), at: [440, 912, 'l'], look: 'La Dépêche, du jour. Quelqu\'un s\'en est servi pour s\'éventer. Le papier est encore plié en accordéon.', take: async () => { await D('*sfx papier\nVoyons si nous sommes toujours morts.'); await trouve('journal_sidi'); }, pensee: 'Lire le journal de la banquette|Regarder ce journal plié' },
  },
  hs: {
    cafe: { n: 'le fond du café', p: [[336, 395], [385, 350], [430, 395], [430, 715], [336, 715]], at: [560, 888, 'l'], look: tour('Une porte étroite, et du noir. Dans le noir, une tasse se pose sur une soucoupe.', 'Le cafetier est là. On devine une moustache, un mouchoir mouillé et un point de vue.'), talk: () => sidCafetier(), pensee: { talk: 'Parler au noir > Reparler au cafetier', look: 'Regarder au fond du café' } },
    banquette: { n: 'les banquettes', p: [[60, 672], [310, 662], [345, 655], [517, 655], [517, 762], [420, 765], [190, 822], [75, 770]], at: [445, 912, 'l'], look: tour('Des coussins rayés, creusés par deux générations de joueurs de dominos. Un carreau de faïence bouge, derrière le dossier.', 'On s\'assoit là pour regarder passer les gens qui viennent regarder ceux qui sont assis.'), take: async () => { if (connait('carreau_qallaline')) return D('Je recale le coussin sur le trou. Personne ne voit. Moi, je sais.'); await D('*sfx pierre\nUn carreau descellé, derrière les coussins. Un lion bleu et vert. Enfin, une opinion sur le lion.\nSCA: Prenez-le, il me regarde depuis trente ans. Laissez dix francs sur la braise. Non. À côté de la braise.'); await trouve('carreau_qallaline'); }, pensee: { take: 'Déloger ce carreau qui bouge', look: 'Regarder les banquettes' } },
    moucharabieh: { n: 'la fenêtre du café', r: [155, 385, 115, 252], look: 'De la ferronnerie bleue, tout en boucles. Une main a mis sept ans à la faire. Une autre y a accroché un torchon.' },
    pergola: { n: 'la pergola', r: [210, 100, 380, 170], look: 'Du roseau, du soleil en lamelles. Sous ce toit, tout le monde a l\'air d\'un zèbre qui attend son café.' },
    fil: { n: 'le fil de cuivre', p: [[600, 60], [735, 40], [815, 110], [815, 300], [750, 320], [700, 500], [640, 520], [590, 440], [650, 290]], at: [740, 868, 'b'], look: () => D(F.sid_palais ? 'Il part vers la tour, au bout de la place. Un second fil, plus fin, redescend le long du mur et entre par la fenêtre à barreaux. Le palais surveille cette maison.\n*set sid_fil2' : 'Le fil passe de fleur en fleur, propre comme un sou. Il file vers le nord par les toits. À hauteur de la fenêtre à barreaux, il se dédouble.\nJe tire dessus ? Non. Il y a quelqu\'un au bout, et il ne sait pas encore que nous sommes là.'), pensee: 'Suivre le fil des yeux > Le suivre encore' },
    porte: { n: 'la porte bleue', p: [[755, 795], [755, 520], [790, 430], [828, 398], [870, 430], [900, 520], [900, 790]], at: [830, 860, 'b'], look: 'Des clous en étoile, une main de Fatma, deux heurtoirs. La peinture s\'écaille en bas, là où les enfants donnent des coups de pied. Rien de récent.', use: tour(`*sfx metal
SPO: Ja ? Euh. Oui ?
Bonjour. Lalla Khadija est là ?
SPO: Elle dort.
Et la petite ?
SPO: Elle dort aussi. Tout le monde dort. Moi aussi, je dors.
Il a des bottes. On les entend réfléchir.
*set sid_porte`, `*sfx metal
SPO: Pas de tapis !
Je ne vends pas de tapis.
SPO: ... Combien ?`, 'J\'ai assez frappé. Celui qui répond n\'habite pas ici. Celles qui habitent ici ne répondent pas.'), pensee: { use: 'Frapper à la porte bleue > Frapper encore', look: 'Examiner la grande porte bleue' } },
    fenetre: { n: 'la fenêtre à barreaux', r: [855, 108, 90, 184], at: [890, 838, 'b'], look: () => D(F.sid_deux ? 'Le volet est entrouvert. Une petite main fait bonjour, puis se remet au garde-à-vous.' : 'Un volet bleu derrière une grille. Il s\'ouvre d\'un doigt. Une natte, un œil, un crayon.\nPuis il se referme.\n*set sid_vu_salma'), talk: () => D(F.sid_deux ? `*pose mur_haut
Deux ?
La petite main montre deux doigts. Puis elle dessine une moustache dans l'air, et une seconde, plus grosse.
Ce n'est plus une élève. C'est un officier de renseignement.` : `Bonjour. C'est toi qui fais décoller tout ça ?
Un doigt sur une bouche. Puis le même doigt montre le sol, la banquette, les fleurs. Un, deux, trois.
*set sid_vu_salma`), pensee: { talk: 'Parler doucement à la fenêtre', look: 'Regarder la fenêtre à barreaux' } },
    terrasse: { n: 'la terrasse du haut', p: [[1000, 290], [1120, 330], [1128, 435], [1020, 440], [1000, 430]], at: [1090, 815, 'b'], look: 'Des draps, et une voix entre les draps. Je n\'ai jamais vu une lessive aussi bien informée.', talk: () => sidVoisine(), pensee: { talk: 'Appeler la voisine > Rappeler la voisine', look: 'Regarder le linge, là-haut' } },
    marches: { n: 'les marches', p: [[1022, 790], [1100, 560], [1190, 560], [1228, 790]], look: 'Un escalier lavé de ce matin, marche par marche. Je n\'ose pas y poser le pied. J\'ai affronté des temples moins intimidants.' },
    coupole: { n: 'la coupole', r: [1252, 452, 112, 118], look: 'La tombe d\'un saint homme. Il protégeait les marins et, dit-on, il guérissait les rhumatismes. Les deux clientèles se croisent encore.' },
    montagne: { n: 'la montagne', p: [[1335, 495], [1500, 465], [1700, 455], [1800, 436], [2040, 500], [1335, 510]], look: 'Le Bou Kornine. « L\'homme aux deux cornes. » Carthage y sacrifiait à un dieu dont on a gardé le nom et perdu les raisons.' },
    golfe: { n: 'le golfe', r: [1500, 560, 560, 160], look: tour('Une eau à faire démissionner. Trois mille ans que des gens débarquent ici avec de bonnes raisons.', 'Quelque part là-dessous, il y a une cheminée noire et rouge, et un gâteau.') },
    parapet: { n: 'le parapet', r: [1500, 716, 640, 94], at: [1740, 852, 'b'], look: 'Quarante mètres de vide. Tout en bas, une barque verte et un chapeau de paille.', talk: () => sidPecheur(), pensee: { talk: 'Appeler le pêcheur, en bas > Rappeler le pêcheur', look: 'Regarder par-dessus le parapet' } },
    falaise: { n: 'la falaise', p: [[2210, 692], [2235, 645], [2300, 565], [2390, 562], [2380, 666], [2240, 690]], at: [2215, 852, 'b'], look: () => D(sidSait() ? 'Elle passe sous les murs du palais. Il y a un vieux figuier, à mi-pente, et une corniche large comme un regret. Au bout, le jardin.' : 'De l\'argile et des broussailles. Les chèvres l\'évitent. J\'en prends note.'), use: () => sidFalaise(), on: { fouet: () => sidFalaise(), '*': 'Je n\'y jette rien. Ça tomberait sur le pêcheur, et il a l\'air d\'avoir déjà son compte.' }, pensee: { use: 'Passer par la falaise', look: 'Étudier la falaise' } },
    tour: { n: 'la tour du palais', r: [2292, 38, 190, 420], look: () => D(sidSait() ? 'Une tour carrée, trois fenêtres étroites de chaque côté. Entre deux créneaux, un isolateur de porcelaine. Pour un palais fermé, il tend bien l\'oreille.' : 'Le palais du baron. Un étranger tombé amoureux du village, qui s\'est fait bâtir une maison trop grande pour l\'embrasser. Il est mort en 1932. Les volets sont clos.') },
    arcades: { n: 'les arcades du palais', r: [2396, 300, 230, 186], look: 'On y jouait, le soir. Des luths, des violons, des chanteurs venus du Caire. Tout le village écoutait gratuitement, et critiquait.' },
    petite: { n: 'la petite porte du jardin', r: [2540, 500, 136, 292], at: [2590, 838, 'b'], exit: () => sidPetite(), son: 'porte', look: 'Un mètre soixante-quinze de haut. Mon chapeau en fait douze de trop. Le baron l\'avait voulue ainsi : pour entrer chez lui, il fallait saluer.', pensee: 'Entrer par la petite porte > Retourner chez le baron|Mesurer la petite porte' },
    cypres: { n: 'le cyprès', r: [2628, 92, 86, 200], look: 'Un cyprès noir, très droit. Il a l\'air d\'attendre qu\'on lui demande un renseignement.' },
    palmier: { n: 'le palmier', r: [2650, 290, 190, 260], look: 'Un palmier de baron : il ne donne pas de dattes, il donne une impression.' },
  },
});
async function sidLeila() {
  await tree('sid_lei', [
    { q: 'Quels objets faut-il chercher ?', a: `LEI: Du métal, un mauvais contact, et quelqu'un d'assez seul pour l'avoir écouté.
LEI: À Paris, une dame se plaignait que son dentier prenait Toulouse. On l'a envoyée chez un médecin des nerfs. Elle avait raison. C'était Toulouse.` },
    { q: 'J\'ai vos trois témoins.', if: () => F.sid_t1 && F.sid_t2 && F.sid_t3 && !F.sid_palais, a: 'LEI: Un sommier, un percolateur et une ligne de pêche. J\'ai fait des thèses avec moins que ça. Le cadre est réglé. Tournez, je note.' },
    { q: 'Et si on prévenait les gendarmes ?', a: `LEI: Pour leur dire quoi ? Qu'il y a un poste clandestin à Sidi Bou Saïd ? Ils arrêteront le premier homme qui possède un tournevis.
LEI: Il y a un an, ils ont mis trois mille personnes en prison. Certaines n'ont jamais su pourquoi. Certaines y sont encore, et elles, elles savent.
*wait 300
LEI: Trouvons-le nous-mêmes.` },
    { q: 'Cette voix, à la radio. Vous connaissiez le speaker ?', a: `LEI: Il lisait les nouvelles en arabe, avec trop de soin. Quand il annonçait la pluie, on avait envie de s'excuser.
LEI: Il est mort en mars, d'une pneumonie. Ma mère était à l'enterrement. Elle m'a écrit qu'il pleuvait, et que personne ne l'avait annoncé. Et hier matin, il a lu cent douze noms.
Des noms ?
LEI: Oui. Il en a écorché un. Il ne faisait jamais ça.` },
    { q: 'Comment entre-t-on dans ce palais ?', if: () => sidSait() && !F.sid_ouvert, a: `LEI: Le jardinier entre. La glace entre. La femme de ménage entre. Il suffit d'être quelqu'un qu'on ne regarde pas.
On me regarde toujours.
LEI: C'est le chapeau.` },
    { q: 'La petite, à la fenêtre, m\'envoie des avions.', if: () => F.sid_av > 0, a: () => D(F.sid_deux ? 'LEI: Deux hommes, un fil et une maison où tout le monde dort. Il y a un lien avec le palais. Je n\'aime pas du tout ce lien.' : 'LEI: Alors, ramassez tout. Une enfant qui a une seule feuille la garde. Une enfant qui en jette trois écrit une lettre.') },
    { q: 'Je continue.', end: 1 },
  ]);
}
async function sidVoisine() {
  if (!F.sid_voi) await D(`*set sid_voi
Bonjour, madame !
SVO: Je suis veuve, je suis occupée, et je vous vois depuis dix minutes. Que cherchez-vous ?
Quelque chose en métal qui parle.
SVO: Ah. Enfin quelqu'un de sérieux.`);
  await tree('sid_voi', [
    { q: 'Qu\'est-ce qui parle, chez vous ?', a: `SVO: Mon sommier. Depuis deux mois. La nuit, il donne le cours du blé et la météo.
SVO: Hier matin, il a annoncé un naufrage. J'ai dit une prière, et j'ai changé de côté.
SVO: C'est plus fort à la tête du lit. Et quand je dors sur le ventre, il passe à l'italien.
*set sid_t1
*pts sid_t1 5` },
    { q: 'Vos draps sèchent vite.', a: `SVO: C'est le gharbi. Il vient de l'ouest, par les terres. Un vent sec, honnête. Le jour du gharbi, tout le village fait sa lessive.
SVO: Les autres vents, je ne leur confierais pas un mouchoir.
*set sid_v_linge` },
    { q: 'Qui habite derrière la porte bleue ?', a: `SVO: Lalla Khadija et la petite Salma. Le fils, Aziz, travaille à la radio. Un garçon doux. Il a perdu deux doigts dans une presse, à quinze ans, et il s'est excusé auprès de la presse.
SVO: Depuis deux mois, elles ne sortent plus. Il y a des cousins, paraît-il. Moi, les cousins de Khadija, je les connais tous. Aucun ne mange du lard.
*set sid_aziz_su` },
    { q: 'La petite Salma est bonne en calcul ?', if: () => F.sid_vu_salma || F.sid_av > 0 || F.sid_aziz_su, a: `SVO: Bonne ? Elle récitait ses tables chez moi, tous les soirs, pour un makroud. Elle ne s'est jamais trompée. Pas une fois. J'ai perdu beaucoup de makrouds.
SVO: L'instituteur vérifie derrière elle, et c'est lui qui se trompe.
*set sid_juste` },
    { q: 'Vous n\'avez prévenu personne ?', if: () => F.sid_aziz_su, a: `SVO: Prévenir qui ?
SVO: L'aîné, Mehdi, est mort le 9 avril de l'an dernier, devant le palais de justice. Il portait une pancarte. Il avait mis sa belle chemise.
*wait 500
SVO: Depuis, dans cette maison, on n'ouvre pas aux uniformes. Dans les autres non plus.` },
    { q: 'Je vous laisse à vos draps.', end: 1 },
  ]);
}
async function sidCafetier() {
  if (!F.sid_caf) await D(`*set sid_caf
Vous êtes ouvert ?
SCA: Le café est ouvert. Moi, non. Je ne sors pas avant cinq heures. C'est une question de principe et de crâne.`);
  await tree('sid_caf', [
    { q: 'Vous n\'auriez pas un objet qui parle ?', a: `SCA: Le percolateur. Il vient de Milan. Avant, il sifflait. Depuis deux mois, il siffle en français.
SCA: Je croyais que c'était le modèle de luxe.
SCA: Hier matin, il a annoncé un naufrage. Les clients ont reposé leur tasse. Ça m'a fait onze cafés froids.
*set sid_t2
*pts sid_t2 5` },
    { q: 'Le palais est vraiment vide ?', a: `SCA: Depuis sept ans. Le baron est mort en 32. Il notait toutes les musiques : les noces, les prières, le cri du marchand de poisson. Il disait qu'une chanson qu'on n'écrit pas, on la tue poliment.
SCA: Depuis, plus personne. Et chaque jour, on me commande quarante kilos de glace.
Pour une maison vide ?
SCA: C'est ce que je dis au garçon qui livre. Il ne veut plus y aller. Il dit que la cave respire.
*set sid_glace_su` },
    { q: 'Et si je livrais la glace à sa place ?', if: () => F.sid_glace_su && !F.sid_ouvert && !has('sid_glace'), keep: 1, a: `SCA: Vous ? Vous êtes professeur.
J'ai porté des choses plus lourdes, pour des gens plus morts.
SCA: Alors, prenez un pain. Marchez vite. Et ne l'embrassez pas, on reste collé.
*give sid_glace` },
    { q: 'Quel vent souffle, aujourd\'hui ?', a: `SCA: Le mauvais. Le chehili. Il monte du désert, du sud. Le premier jour, on se dispute. Le deuxième, on ne se rappelle plus pourquoi. Le troisième, les maris demandent pardon sans rien avoir fait.
SCA: Il rend fou. Autrefois, dit-on, le cadi en tenait compte dans ses jugements.
*set sid_v_fou` },
    { q: 'Le baron ne vous a rien laissé ?', if: () => sidV() === 'equipe' && F.sid_aziz && !has('sid_cylindre') && !F.sid_libre, keep: 1, a: `SCA: Sa voix. Il l'a gravée un matin, dans la cire. C'est sa commande : le café, le sucre, la température. Il disait : « Hédi, quand je serai mort, vous le ferez trop clair. »
Vous me la prêtez ?
SCA: C'est tout ce que j'ai de lui.
*wait 400
SCA: Pour quoi faire ?
Pour chasser des gens de chez lui.
*wait 300
SCA: Prenez. Et montez le son.
*give sid_cylindre
*pts sid_cylindre 10` },
    { q: 'Il me faudrait la manivelle de votre torréfacteur.', if: () => sidV() === 'action' && F.sid_aziz && !F.sid_mani, keep: 1, a: () => sidManivelle(1) },
    { q: 'Je vous laisse à l\'ombre.', end: 1 },
  ]);
}
async function sidManivelle(dit) {
  if (F.sid_mani) return D('Je l\'ai déjà. Le café attendra.'); if (sidV() !== 'action' || !F.sid_treuil_vu) return D(sidV() === 'action' && F.sid_aziz ? 'SCA: Ma manivelle ? Pour quoi faire ?\nJe ne sais pas encore.\nSCA: Alors, laissez-la tourner. Elle, elle sait.' : 'SCA: Touchez pas à la manivelle ! Le café brûle dans la minute.\nJe la remets. Il y a des gestes qu\'on regrette toute une vie, et celui-là sentirait le brûlé.');
  await D(`${dit ? '' : 'SCA: Hé ! Le café !\n'}SCA: Elle sert à quoi, chez vous ?
À lâcher cent vingt vents sur trois hommes en gris.
*wait 600
SCA: Le café attendra.
*set sid_mani
*give sid_manivelle
*pts sid_mani 10`);
}
async function sidPecheur() {
  if (!F.sid_pec) await D(`*set sid_pec
Hé, en bas ! Ça mord ?
SPE: Pas depuis que vous criez !`);
  await tree('sid_pec', [
    { q: 'Votre ligne ne parlerait pas, par hasard ?', a: `SPE: Elle parle ! Du cuivre, quarante brasses, pour la traîne. Quand je la tiens, ça me chatouille. Quand je la mets entre les dents, j'entends la radio.
SPE: Hier, un monsieur a lu des noms. J'ai lâché la ligne. On ne garde pas des noms de noyés dans la bouche.
*wait 400
Ils ne sont pas noyés.
SPE: Alors, le monsieur ment ? Mais il a une si bonne voix !
*set sid_t3
*pts sid_t3 5` },
    { q: 'Comment rentrez-vous, le soir ?', a: `SPE: Avec le chergui. Il vient de l'est, du large, et il pousse vers la maison. Tout ce qui flotte rentre avec lui, les barques, les bouchons, mon beau-frère.
SPE: Sans chergui, je rame. Et je n'ai pas acheté une voile pour ramer.
*set sid_v_peche` },
    { q: 'Vous voyez quelque chose, sous le palais ?', a: `SPE: Des trous dans la falaise. La nuit, il en sort de la lumière, et un bruit. Comme une grosse bête qui dort et qui compte.
SPE: Les mulets ne passent plus par là. Le mulet est un poisson prudent.
*set sid_trous` },
    { q: 'Bonne pêche.', end: 1 },
  ]);
}
async function sidGonio() {
  if (F.sid_palais) return D('Les trois lignes se croisent au palais. Je n\'ai plus besoin de carte pour savoir que j\'ai un problème.');
  if (!(F.sid_t1 && F.sid_t2 && F.sid_t3)) return D(`LEI: ${['Il me faut trois témoins. Pour l\'instant, vous m\'apportez du silence.', 'Un seul témoin, c\'est une direction. Pas un endroit.', 'Deux lignes se croisent toujours quelque part. Il m\'en faut une troisième, pour savoir si c\'est vrai.'][['sid_t1', 'sid_t2', 'sid_t3'].filter(f => F[f]).length]}`);
  const ok = await essai('gonio', { titre: 'Trois objets bavards', aide: 'Tournez chaque antenne jusqu\'à ce que la barre soit pleine. Puis cliquez là où les trois faisceaux se croisent.', postes: [{ x: 330, y: 170, nom: 'le sommier' }, { x: 200, y: 420, nom: 'le percolateur' }, { x: 610, y: 470, nom: 'la ligne de pêche' }], cible: [770, 190] });
  if (!ok) return D('LEI: Recommencez. Le percolateur a dit la vérité, lui.');
  await D(`*set sid_palais
*pts sid_palais 15
LEI: Là.
*pose pointe
Le palais du baron. Il est vide depuis sept ans.
LEI: Alors, quelqu'un de très discret paie l'électricité.
${F.sid_ouvert ? 'Et nous avons déjà la main sur la poignée. L\'émetteur est derrière la porte au lion.' : 'Et devant la seule porte du jardin, un touriste en bottes lit son guide à l\'envers.'}`);
}
async function sidGarde() {
  if (!sidSait()) return D(tour(`Beau village.
SBI: Ja. Village.
Vous attendez quelqu'un ?
SBI: Ich... visite.
Il visite un mur.`, 'SBI: Nicht hier. Là-bas, mer. Là-bas, joli.\nIl me montre la sortie de l\'Afrique.')[F.sid_g1 ? 1 : (F.sid_g1 = 1, 0)]);
  await D(tour(`J'aimerais visiter le palais.
SBI: Fermé. Zu. Kaputt.
Et vous ?
SBI: Ich bin auch kaputt.
Je le crois. Trente-six degrés, col fermé.`, 'SBI: Nur Eis. Seulement glace.\nIl a dit ça avec beaucoup de désir.', 'SBI: Eis ?\nNon.\nSBI: Dann nein.')[Math.min(2, F.sid_g2 | 0)]); F.sid_g2 = (F.sid_g2 | 0) + 1;
}
function sidPetite() { if (F.sid_ouvert) return 'air_cave'; D(sidSait() ? 'L\'homme en gris déplie une jambe en travers. Il ne dit rien. La jambe parle bien.' : 'Fermée. L\'homme en gris me regarde regarder la serrure. Je regarde ailleurs.'); return null; }
async function sidGlace() {
  if (!sidSait()) return D('Livrer de la glace ici ? Il faudrait d\'abord savoir si c\'est la bonne adresse.');
  await D(`*set sid_guide
SBI: Eis !
*geste SBI 4
C'est le premier homme en gris que je vois sourire. Il a des dents de lait.
SBI: Spät ! En retard ! Schnell, schnell, die Lampen !
Les lampes. Il faut de la glace pour les lampes. Voilà donc ce qui chauffe, dans une maison vide.
*sfx porte
*lose sid_glace
Il m'arrache le pain, le serre contre sa poitrine et ferme les yeux. Je passe derrière lui.
*walk 2575 868 r
*wait 300
Il a dit une prière. Je crois que c'était à la glace.
*set sid_e_glace`); await sidEntre();
}
let SIDPIED = 0;   // le pied que l'homme en gris a levé : 1 celui du fond, 2 celui de devant
async function sidSeau() {
  if (F.sid_ouvert) return D('LEI: Nous sommes déjà entrés, Jones. Je ne vais pas y retourner pour les carreaux.'); if (!sidSait()) return D('LEI: Vous me trouvez négligée ?\nNon. Je... non.\nLEI: Alors, gardez-le. Pour l\'instant.');
  await D(`LEI: Vous voulez que je fasse le ménage.
Je veux que vous entriez.
LEI: C'est la même chose. Mon foulard, s'il vous plaît. Le seau. Voilà.
*lose sid_seau`); const lei = actorOf('LEI'), h = G.hero, tenue = i => { if (lei) { lei.img = i; lei.pose = 0; lei.parle = [0]; } };
  /* le temps d'un noir, elle a noué son foulard et pris le seau */
  if (!presse()) { await loadAll(['pj_leila_seau', 'pj_leila_seau_m', 'pj_leila_brosse', 'pj_sbire_lit', 'pj_sbire_lit2'].flatMap(sheetNames)); await fade(1); tenue('pj_leila_seau'); lei.fixe = 1; lei.flip = h.x < lei.x; await hx(350); await fade(0); }
  await D(`LEI: Regardez-moi bien, Jones. C'est la dernière fois que vous me voyez.
*set sid_menage`); if (lei) lei.fixe = 0;
  if (!presse()) await walkTo(h.x, 866, 'r', true);   // je m'écarte : elle passe devant moi
  await D(`*cam 2260
*vers LEI 2290 900
*wait 200`);
  /* elle pose le seau, s'agenouille et brosse la marche ; il lève un pied, puis l'autre, le nez dans son guide */
  if (lei && !presse()) {
    let fin = 0; lei.fixe = 1; lei.flip = false; F.sid_menage = 2; sfx('eau'); tenue('pj_leila_brosse'); lei.pose = 1; const x0 = lei.x; lei.x = x0 - 28; await wait(450);   // ses genoux ne bougent pas d'une pose à l'autre
    const brosse = (async () => { for (let k = 0; !fini(); k++) { lei.id = 'brosse' + k % 2; lei.pose = k % 2; lei.x = x0 - (k % 2 ? 28 : -7); if (!(k % 2)) sfx('papier'); await wait(300); } })(), pied = async (n, ms) => { SIDPIED = n; await wait(ms); SIDPIED = 0; sfx('pas'); }; function fini() { return fin || presse(); }
    await Promise.all([D('L\'homme en gris lève les pieds, sans lever les yeux. Elle passe la brosse dessous. Elle passe la porte.'), wait(700).then(() => pied(1, 1900)).then(() => wait(420)).then(() => pied(2, 1900))]); fin = 1; await brosse; SIDPIED = 0; lei.x = x0; delete lei.id;
    tenue('pj_leila_seau'); F.sid_menage = 1; sfx('metal'); await wait(450);
  } else await D('L\'homme en gris lève les pieds, sans lever les yeux. Elle passe la brosse dessous. Elle passe la porte.');
  await D('*sort LEI petite'); F.sid_menage = 0; if (lei) for (const k of ['img', 'pose', 'parle', 'fixe']) delete lei[k];
  await D('*wait 500\n*set sid_guide\n*geste SBI 1'); const gd = actorOf('SBI'); if (gd && !presse()) { gd.flip = false; await wait(900); }   // elle lui parle de l'intérieur : il se tourne vers la porte, il écoute, il file
  await D(`*sort SBI 1125,800 vite
*walk 2430 880 r
*cam x
*entre LEI 2570 850 l petite
LEI: Je lui ai dit qu'il manquait du savon. Il est parti en acheter. Il avait l'air content de recevoir un ordre.
Il ne vous a rien demandé ?
LEI: Un diplôme d'ingénieur, dix ans de métier, et le meilleur passe-partout de ma vie est une serpillière. Je préfère ne pas y penser aujourd'hui.
*set sid_e_seau`); await sidEntre();
}
/* la falaise : le fouet au figuier, un bond sur le parapet, et il disparaît derrière. k : ce qui le cache (1 le parapet, 2 le mur de la petite porte), sc : sa taille pendant le saut */
const SIDSAUT = { k: 0, sc: null }, SIDCACHE = [[[0, 0], [0, 0], [0, 0]], [[1960, 690], [2108, 692], [2118, 666], [2349, 666], [2349, 1080], [1960, 1080]], [[2380, 440], [2700, 440], [2700, 803], [2646, 803], [2646, 650], [2640, 632], [2645, 600], [2640, 570], [2622, 550], [2593, 533], [2562, 550], [2553, 570], [2550, 600], [2554, 632], [2549, 650], [2549, 803], [2380, 803]]];
const sidGlisse = (ms, f) => new Promise(r => { const t0 = G.time; G._abort = r; (function g() { const u = Math.min(1, (G.time - t0) / (ms / 1000)); f(u); if (u < 1 && !presse()) requestAnimationFrame(g); else r(); })(); });
async function sidSaute() {
  const h = G.hero; if (presse()) { sfx('fouet'); h.cache = 1; h.pose = null; return; }
  const A = ['SBI', 'LEI'].map(actorOf).filter(Boolean), H1 = A.map(a => a.h); for (const a of A) a.h = a.h || depthH(a.y) * ((CHARS[a.c] || {}).h || 1); const H0 = depthH(h.y);
  SCENE.corde = { x: 2128, y: 520, t: G.time, fixe: 1, tend: 1, crochet: 0 }; eclat(2128, 520); await wait(350); SIDSAUT.sc = [666, H0 * .92, 832, H0]; h.dir = 'l'; h.pose = 'chute'; const [x0, y0] = [h.x, h.y];
  await sidGlisse(620, u => { h.x = x0 + (2205 - x0) * u; h.y = y0 + (668 - y0) * u - Math.sin(u * Math.PI) * 70; }); sfx('step'); h.pose = 'crouch'; await wait(420); SCENE.corde = null; SIDSAUT.k = 1; SIDSAUT.sc = [666, H0 * .92, 832, H0 * .92 + .01]; h.pose = 'chute';
  await sidGlisse(520, u => { h.y = 668 + 380 * u * u; }); h.cache = 1; h.pose = null; SIDSAUT.k = 0; SIDSAUT.sc = null; A.forEach((a, i) => { a.h = H1[i]; });
}
/* il ressort par la petite porte, de l'intérieur */
async function sidRessort() {
  const h = G.hero; if (presse()) { h.cache = 0; [h.x, h.y, h.dir] = [2590, 842, 'l']; return; }
  for (let k = 0; k < 80 && !(feuille('porte_air_sidi') || {}).ok; k++) await hx(25);   // la planche de la porte est là avant qu'on l'ouvre
  await ouvre('petite'); if (!(battant && battant.lieu === G.s.room && battant.sens > 0)) { await fade(1); h.cache = 0; [h.x, h.y, h.dir, h.pose] = [2590, 842, 'l', null]; await hx(200); return fade(0); }   // machine lente : le moteur n'anime plus les portes, il ne traverse pas un battant fermé
  SIDSAUT.k = 2; [h.x, h.y, h.dir, h.pose, h.cache] = [2470, 802, 'r', null, 0]; await sidGlisse(560, u => { h.x = 2470 + 120 * u; h.drive = G.time; }); SIDSAUT.k = 0; h.dir = 'f'; await sidGlisse(260, u => { h.y = 802 + 40 * u; h.drive = G.time; }); h.dir = 'l';
}
async function sidFalaise() {
  if (F.sid_ouvert) return D('J\'ai trouvé la porte. Je n\'ai plus aucune raison d\'être courageux.'); if (!sidSait()) return D('Descendre là-dedans sans savoir pourquoi ? J\'ai au moins besoin d\'une mauvaise raison.');
  await D(`LEI: Vous n'allez pas faire ça.
Le figuier a l'air solide.
LEI: C'est un figuier.
*met SBI 2470 852 r
*walk 2215 832 r
*pose fouet
*wait 200
*sfx fouet
*pose fouet3
*wait 260`); await sidSaute(); F.sid_guide = 1; const L = hx(HEADLESS ? 0 : 1500).then(() => vers('LEI', 2450, 880)), S = hx(HEADLESS ? 0 : 900).then(() => vers('SBI', 1610, 846)).then(() => { const a = actorOf('SBI'); if (a) { a.fixe = 1; a.flip = true; } }); await D(`SPE: Hé, là-haut ! Vous avez perdu un chapeau !
Il est à moi ! Gardez-le !
*sfx eboulis
Le figuier s'incline. Il a de l'éducation. Un pied sur la corniche, puis l'autre, puis un jardin, tête la première, dans des artichauts.
*wait 400
*sfx verrou`); await Promise.all([L, S]); for (const [c, x, y, f] of [['LEI', 2450, 880, false], ['SBI', 1610, 846, true]]) { const a = actorOf(c); if (a) { a.x = x; a.y = y; a.flip = f; } } await sidRessort(); await D(`J'ouvre la petite porte de l'intérieur. L'homme en gris est parti voir qui criait. Leïla me tend mon chapeau.
*pose chapeau
*wait 500
Comment avez-vous...
LEI: Le pêcheur l'a mis au bout de sa ligne. Il dit qu'il émet, lui aussi.
*set sid_e_falaise`); await sidEntre();
}
async function sidEntre() { F.sid_ouvert = 1; gagne('sid_ouvert', 10); await D('Derrière la porte, trois marches dans le jardin, puis vingt dans le noir. Ça descend, et ça respire.'); await go('air_cave'); const l = ROOMS.air_sidi.actors.lei; l.x = 1165; l.y = 912; l.flip = true; /* si la carte n'est pas finie, elle reprend sa place près du cadre */ }
const SIDPAGES = ['Page 1 : « 2 × 8 = 16. 4 × 6 = 4. 5 × 5 = 25. »', 'Page 2 : « 3 × 7 = 21. 6 × 9 = 5. 7 × 7 = 49. »', 'Page 3 : « 8 × 3 = 21. 10 × 10 = 100. 9 × 6 = 24. »'];
function sidPages() { const L = SIDPAGES.filter((_, i) => F['sid_a' + (i + 1)]); return `Une écriture ronde, à l'encre violette.\n${L.join('\n')}\n${F.sid_deux ? '4, 5, 21, 24. D, E, U, X. On a décoré des gens pour moins.' : F.sid_av < 3 ? 'Il manque des pages. Elle les a numérotées, donc elle y tient.' : F.sid_juste ? 'Quatre fautes, chez une petite qui n\'en fait jamais. Les bonnes réponses ne m\'apprennent rien. Les mauvaises, peut-être.' : 'Trois pages, quatre fautes. Il faudrait savoir si c\'est dans ses habitudes.'}`; }
async function sidAvion(n) {
  F['sid_a' + n] = 1; F.sid_av = (F.sid_av | 0) + 1; if (n === 3) await D('*pose fouet\n*sfx fouet\nUn pétale, deux pétales, un avion. Et une abeille, très contrariée.'); else await D('*sfx papier');
  if (!has('sid_avions')) await D('*give sid_avions'); gagne('sid_av' + n, 5); await D(`${SIDPAGES[n - 1]}\n${F.sid_av === 1 ? 'Une page de tables de multiplication, pliée avec soin. Il y a une faute. Ou deux.' : F.sid_av === 2 ? 'Encore des tables. Encore des fautes. À l\'école, j\'aurais eu une bonne note, à côté.' : 'Trois avions, trois pages. La fenêtre à barreaux se referme doucement. Elle a fini d\'écrire.'}`);
}
async function sidDeux() {
  if (F.sid_deux) return D('« Deux. » Le message est passé. Il reste à le remettre à son destinataire.'); if (F.sid_av < 3) return D('Il me manque des pages. On ne lit pas une lettre par le milieu.');
  if (!F.sid_juste) return D('Quatre fautes. Des vraies, ou des fausses ? La voisine doit connaître la petite. Elle connaît tout le monde.');
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), ok = await essai('roues', { titre: 'Le devoir de Salma', aide: '« 4 × 6 = 4. 6 × 9 = 5. 8 × 3 = 21. 9 × 6 = 24. » Elle ne se trompe jamais. Quatre résultats faux, quatre lettres.', roues: [A, A, A, A], cible: ['D', 'E', 'U', 'X'], depart: [0, 0, 12, 12], noms: ['page 1', 'page 2', 'page 3', 'page 3'], non: 'Ça ne veut rien dire, et elle, elle voulait dire quelque chose.' });
  if (!ok) return D('4, 5, 21, 24. À quoi pense une enfant qui sait compter et qui apprend à lire ?');
  await D(`*set sid_deux
*pts sid_deux 15
4, 5, 21, 24. Le rang des lettres dans l'alphabet. D, E, U, X.
« Deux. » Deux quoi ?
*wait 500
Le type derrière la porte a des bottes, et les bottes ne parlent pas toutes seules. Deux hommes gardent cette maison.
Elle ne joue pas. Elle fait son rapport. Et elle l'adresse à quelqu'un qui saura le lire.`);
}

/* ================= LA CAVE DU BARON ================= */
const sidOutre = (o) => ({ ...o, geste: 'mur_haut', push: () => sidVent(o.v), pensee: { push: 'Presser ' + o.n + ' > Presser encore', look: 'Lire l\'étiquette' } });
R('air_cave', {
  ch: 5, name: 'La cave aux vents', bg: 'bg_air_cave', amb: 'grotte', music: 'crypte', draw: c => sidSouffle(c), sc: [760, 305, 1000, 546],
  walk: [[112, 815], [300, 756], [500, 745], [590, 758], [602, 808], [690, 816], [1235, 816], [1326, 802], [1332, 758], [1530, 758], [1552, 778], [1850, 800], [1858, 880], [1830, 930], [1800, 1045], [150, 1045], [142, 960], [114, 905]],
  obs: [pave(292, 868, 548, 908)],
  fg: [{ z: 757, p: [[1298, 355], [1303, 374], [1316, 391], [1334, 408], [1356, 422], [1381, 435], [1405, 445], [1421, 453], [1431, 451], [1434, 438], [1438, 427], [1456, 413], [1473, 397], [1484, 376], [1486, 355]] }, { z: 2000, p: [[0, 0], [300, 0], [200, 110], [140, 230], [105, 330], [145, 370], [135, 420], [105, 480], [100, 780], [116, 800], [118, 935], [145, 960], [150, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1690, 0], [1780, 90], [1850, 250], [1862, 350], [1830, 390], [1852, 480], [1870, 500], [1865, 780], [1850, 900], [1820, 925], [1810, 1080], [1920, 1080]] }],
  entry: { def: [1690, 850, 'l'], air_sidi: [1690, 850, 'l'], air_salle: [1440, 818, 'f'] },
  first: `*sfx vent
*wait 400
Des outres. Des dizaines d'outres en peau, pendues aux poutres, gonflées comme des voiles. Elles montent et descendent ensemble.
LEI: C'est l'air du puits. Il les remplit par en bas.
Et pourquoi ?
LEI: Le baron collectionnait les vents. J'ai cru que c'était une façon de parler.`,
  actors: { lei: { c: 'LEI', x: 1105, y: 925, flip: true, if: () => !(F.sid_lion && G.s.seen['room:air_salle']) || sidV() === 'action' && F.sid_aziz && !F.sid_libre, talk: () => sidLeilaCave(), look: 'Elle marche sur la pointe des pieds. Je ne lui demande pas pourquoi. Je fais pareil.', pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla sous les outres', on: { '*': 'LEI: Pas maintenant. J\'essaie d\'entendre laquelle fuit.' } } },
  props: {
    porte: { img: 'pr_sid_porte_cadre', x: 1440, y: 756, h: 362, n: 'la porte au lion', at: [1440, 806, 'b'], exit: () => sidLion(), son: 'grille', look: () => D(F.sid_lion ? 'Le lion a la gueule ouverte et l\'air repu.' : `Du bronze vert, une tête de lion, trois trous au-dessus de la crinière. Des tuyaux y arrivent de partout. Pas de serrure.
Une inscription, en français, dans la pierre : « Trois vents m'ouvriront. D'abord celui qui sèche le linge. Puis celui qui rend fou. Enfin celui qui ramène les pêcheurs. »
Le baron aimait ses voisins. Il en a fait un mot de passe.
*set sid_enigme`), pensee: 'Passer la porte au lion|Lire l\'inscription de la porte' },
    battant: { get img() { return F.sid_baille || F.sid_lion ? 'pr_sid_battant' : 'pr_sid_battant_ferme'; }, x: 1440, y: 748.3, z: 756.1, h: 299, ombre: 0, get part() { return F.sid_lion ? .16 : 1; } },
    trou1: { img: 'pr_sid_bouchon', x: 1412.7, y: 503.9, z: 756.2, h: 14.6, ombre: 0, if: () => F.sid_vents > 0 && !F.sid_baille && !F.sid_lion },
    trou2: { img: 'pr_sid_bouchon', x: 1441, y: 503.9, z: 756.2, h: 14.6, ombre: 0, if: () => F.sid_vents > 1 && !F.sid_baille && !F.sid_lion },
    trou3: { img: 'pr_sid_bouchon', x: 1469.4, y: 503.9, z: 756.2, h: 14.6, ombre: 0, if: () => F.sid_vents > 2 && !F.sid_baille && !F.sid_lion },
    manivelle: { img: 'it_sid_manivelle', x: 520, y: 800, z: 907, h: 74, ombre: 0, if: () => F.sid_cliquet },
    treuil: { img: 'pr_sid_treuil', x: 420, y: 906, h: 232, n: 'le vieux treuil', at: [605, 930, 'l'], look: () => D(`Un treuil de carrière, chêne et fer. Toutes les cordes de la voûte finissent ici : une seule roue à cliquet retient cent vingt outres.
${F.sid_soufflees ? 'Il ne retient plus rien. Il a l\'air soulagé.' : 'Il manque la manivelle. Évidemment. Il manque toujours la manivelle.'}
*set sid_treuil_vu`), use: () => D(F.sid_soufflees ? 'Il a fait sa journée.' : 'Je pousse à la main. Le treuil et moi convenons que non.\n*set sid_treuil_vu'), on: { sid_manivelle: () => sidTreuil(), fouet: 'Enrouler une corde autour d\'une corde. J\'ai déjà fait des choses plus bêtes, mais avec un public.', '*': 'Le trou est carré. Ceci n\'est pas carré.' }, pensee: { use: 'Faire tourner le treuil', look: 'Examiner le treuil' } },
  },
  hs: {
    chehili: sidOutre({ n: 'la grosse outre du sud', v: 2, p: [[420, 0], [570, 0], [585, 120], [540, 280], [330, 400], [262, 240], [300, 120]], at: [480, 800, 'b'], look: '« Chehili. Vent du sud. Kairouan, août 1924. » La peau est chaude. J\'ai un peu envie de me disputer avec quelqu\'un.' }),
    gharbi: sidOutre({ n: 'l\'outre de l\'ouest', v: 1, p: [[710, 100], [770, 100], [812, 260], [800, 330], [640, 445], [592, 330], [625, 220]], at: [640, 850, 'b'], look: '« Gharbi. Vent d\'ouest. Béja, mars 1925. » Elle sent le blé et la lessive.' }),
    rose: { n: 'la petite outre au ruban', p: [[895, 200], [935, 200], [962, 370], [880, 462], [852, 360]], at: [905, 852, 'b'], look: () => D(`L'étiquette est récente. Ce n'est pas l'écriture du baron.
« Rose. Huit bougies. Oxford, 1930. »
*wait 700
Quelqu'un a gardé le souffle d'une petite fille, un jour d'anniversaire.
LEI: C'est l'écriture de Vale. Je ne l'ai jamais entendu dire ce nom.
*set sid_rose`), push: `*wait 300
Non. Celle-là, non.
LEI: Merci.`, geste: 'mur_haut', take: 'Je la laisse là. Il y a des choses qu\'on ne prend pas, même quand on les comprend mal.', pensee: { look: 'Lire l\'étiquette au ruban', push: 'Presser la petite outre', take: 'Décrocher la petite outre' } },
    chergui: sidOutre({ n: 'l\'outre de l\'est', v: 3, p: [[1310, 65], [1385, 65], [1470, 270], [1490, 340], [1425, 450], [1295, 350], [1285, 230]], at: [1290, 850, 'b'], look: '« Chergui. Vent d\'est. Ici même, un soir de juin. » Elle sent le sel et la friture. Quelqu\'un était heureux, ce soir-là.' }),
    gregale: sidOutre({ n: 'l\'énorme outre du nord-est', v: 4, p: [[1455, 0], [1735, 0], [1750, 170], [1610, 355], [1470, 270], [1440, 120]], at: [1600, 856, 'b'], look: '« Gregale. Vent du nord-est. Malte, hiver 1926. NE PAS OUVRIR. » C\'est souligné trois fois. La troisième a troué le papier.' }),
    soupirs: { n: 'les petites outres du fond', r: [345, 350, 150, 240], look: tour('« Soupir d\'une cantatrice, Le Caire, 1932. » « Éternuement du consul. » « Silence avant l\'applaudissement. » Le baron classait tout.', '« Rire d\'Hédi, un jour où le café était bon. » C\'est la plus petite.') },
    souffles: { n: 'les outres neuves', r: [925, 365, 145, 150], look: () => D(`Des étiquettes blanches, une machine à écrire. « Speaker, inspirations. » « Ministre, hésitations. » « Mansour L., reprises de souffle. »
LEI: ... Il y a mon nom.
Vale vous a enregistrée ?
LEI: Je testais ses micros. Je disais « un, deux, trois ». Je respirais entre les deux. Je ne pensais pas qu'on garderait l'entre-deux.
*set sid_souffle`), pensee: 'Lire les étiquettes blanches > Les relire' },
    sechoir: { n: 'les outres percées', r: [1098, 215, 108, 185], look: 'Celles-là pendent, plates. « Zéphyr, Taormine, 1909 », a perdu tout son zéphyr. On ne garde pas tout.' },
    poutres: { n: 'les poutres', r: [590, 30, 640, 60], look: 'Trois poutres, une forêt de cordes. Tout converge vers le treuil. L\'architecte avait confiance dans les nœuds.' },
    lumiere: { n: 'les meurtrières', r: [110, 385, 180, 165], look: 'Des fentes dans la falaise. On voit la mer, et un bout de barque verte. Le pêcheur a pris un poisson. Il lui parle.' },
    colonne: { n: 'la colonne', r: [505, 435, 122, 290], look: 'Réemploi romain. À Carthage, on n\'a jamais acheté une pierre neuve tant qu\'il restait des Romains.' },
    puits: { n: 'le puits', p: [[690, 610], [870, 582], [1060, 582], [1232, 615], [1220, 740], [710, 740]], at: [960, 856, 'b'], look: tour('L\'air monte du puits, frais, régulier. Au fond, un moteur électrique tourne dans l\'eau. Il a l\'air plus jeune que le reste.', 'J\'y jette un caillou. « Plouf », dit le puits. Puis, une seconde plus tard, plus bas : « plouf ? » L\'écho n\'est pas convaincu.'), use: 'Hého !\n*sfx souffle\nHého, répond le puits, avec un léger mépris.', pensee: { use: 'Crier dans le puits > Insister', look: 'Me pencher au-dessus du puits' } },
    margelle: { n: 'les marches du puits', r: [600, 742, 720, 58], look: 'Gravé dans la première marche : « Défense de mélanger les vents. Un navigateur grec a essayé. »' },
    galerie: { n: 'la galerie du fond', r: [1035, 440, 215, 150], look: 'Des colonnes, encore des colonnes, puis du bleu. Je n\'irai pas voir. J\'ai une règle : jamais plus d\'une cave à la fois.' },
    escalier: { n: 'l\'escalier du jardin', p: [[1600, 760], [1560, 740], [1700, 560], [1780, 470], [1862, 480], [1862, 790]], at: [1690, 838, 'r'], exit: 'air_sidi', look: 'Il remonte au jardin, puis à la place. On entend une cigale, là-haut, qui ne sait rien de tout ça.', pensee: 'Remonter au village|Écouter la cigale' },
  },
});
function sidLion() { if (F.sid_lion) return 'air_salle'; D(F.sid_enigme ? 'Fermée. Elle attend ses trois vents.' : 'Pas de poignée, pas de serrure. Une tête de lion, et une inscription.'); return null; }
async function sidVent(v) {
  if (F.sid_lion) return D('La porte est ouverte. Laissons les vents dormir.');
  if (!F.sid_enigme) return D(`*sfx souffle
L'outre se vide d'un doigt dans un tuyau. Le tuyau court vers la porte de bronze, au fond.
*gros 1440 590 1.6
*sfx vent
*poussiere 1440 640
La tête de lion éternue.
*large
Il doit y avoir un ordre. La porte en sait peut-être plus.`);
  if (v === 4 && !F.sid_gregale) {
    await D(`Il est écrit de ne pas ouvrir.
LEI: Alors, n'ouvrez pas.
*wait 300
Je presse, c'est tout.
*sfx vent
*shake 20
*pose shock
*wait 400
Mon chapeau est au fond du puits. Leïla a les cheveux de l'autre côté.
*set sid_gregale
*set sid_vents0`); F.sid_vents = 0; await D('Quelque chose a roulé hors de l\'outre, jusqu\'à mes pieds. Un petit oiseau en terre cuite. Il siffle tout seul, dans le courant d\'air.'); await trouve('sifflet_oiseau'); return D('*sfx souffle\nLe puits me rend mon chapeau. Il l\'a gardé le temps d\'une leçon.'); }
  const n = F.sid_vents | 0; if (v === n + 1) {
    await D('*sfx souffle\n*wait 250\n*gros 1440 590 1.7'); F.sid_vents = v; await D(`*eclat ${[0, 1413, 1441, 1469][v]} 497\n*sfx metal\n${['', 'Le gharbi file dans le tuyau. Ça sent le drap propre. Un trou se ferme, au-dessus de la crinière.', 'Le chehili passe, brûlant. J\'ai soudain très envie de reprocher quelque chose à Leïla. Elle aussi. Un deuxième trou se ferme.', 'Le chergui. Du sel, de la friture, un dimanche. Le troisième trou se ferme.'][v]}`);
    if (v < 3) return D('*large'); await D('*wait 300\n*sfx mecanisme\n*set sid_baille\n*wait 700\n*sfx grille\n*pivote battant .16 1100'); F.sid_lion = 1; gagne('sid_lion', 15); return D(`Le lion ouvre la gueule, bâille, et la porte avec lui.
*large
LEI: Il a mis ses voisins dans sa serrure. J'aurais aimé le connaître.
Derrière, une musique très basse. Et quelqu'un qui tape du morse.`);
  }
  await D('*sfx souffle\n*wait 250\n*gros 1440 590 1.7\n*poussiere 1440 640'); F.sid_vents = 0; await D(tour('*sfx vent\nLe lion éternue. Les trous se rouvrent. Mauvais ordre.', '*sfx vent\nLe lion éternue plus fort. J\'ai de la poussière de baron plein les yeux. L\'inscription donne l\'ordre : le linge, la folie, les pêcheurs.', '*sfx vent\nÀ vos souhaits.\nLEI: Demandez aux gens du village. Chacun a son vent, ici.')[(F.sid_ett | 0) % 3]); F.sid_ett = (F.sid_ett | 0) + 1;
}
async function sidLeilaCave() {
  await tree('sid_leicave', [
    { q: 'À quoi sert tout cet air ?', a: `LEI: Un cylindre donne une voix. Il ne donne pas le souffle. Collez deux mots, et l'oreille entend la couture.
LEI: Alors, Vale prenait de l'air, du vrai, et il le glissait entre les mots. On croit que l'homme respire. On croit donc qu'il vit.
C'est très fort.
LEI: Oui. C'est ce qui m'ennuie.` },
    { q: 'Quel vent fait sécher le linge ?', if: () => F.sid_enigme && !F.sid_lion, a: () => D(F.sid_v_linge && F.sid_v_fou && F.sid_v_peche ? 'LEI: Vous avez interrogé tout le village. Le linge, c\'est l\'ouest. La folie, le sud. Les barques, l\'est.' : 'LEI: Je fais sécher mon linge à Paris, sur un radiateur. Demandez là-haut : la voisine, le cafetier, le pêcheur. Chacun jure par le sien.') },
    { q: 'Vous connaissez un Aziz, à la radio ?', if: () => F.sid_aziz_su, a: `LEI: Aziz ? Je lui ai appris le morse. Il avait quinze ans, il arrivait de son accident. La main gauche abîmée, et c'était un gaucher.
LEI: Il a tout réappris de la main droite. Ses points sont trop espacés, comme quelqu'un qui boite. Je le reconnaîtrais au milieu d'une tempête.
*wait 400
LEI: Pourquoi me demandez-vous ça ?
*set sid_lei_aziz` },
    { q: 'Avançons.', end: 1 },
  ]);
}
/* l'escalier du jardin : ils descendent les marches, de plus en plus grands, puis entrent dans la cave */
async function sidDescend(c, x, y) {
  const a = { c, x: 1925, y: 500, flip: true, noShadow: 1, get h() { return this.y < 772 ? 262 + (this.y - 512) / 260 * 56 : depthH(this.y) * 1.01; }, set h(v) { Object.defineProperty(this, 'h', { value: v, writable: true, configurable: true }); } };
  if (presse()) { a.x = x; a.y = y; appear('_' + c, a); return; } await appear('_' + c, a); await planchePrete(a, 'm'); await suit(a, [[1925, 500], [1824, 512], [1770, 620], [1640, 776]]); a.noShadow = 0;   // il vient de derrière la charpente, à droite
  await suit(a, [[1640, 776], [x, y]]); a.flip = true;
}
/* cent vingt vents : des filets d'air et de la poussière qui traversent la cave vers le puits */
const SIDVENT = { t: 0, fin: 0 };
function sidSouffle(c) {
  if (!SIDVENT.t) return; const t = G.time - SIDVENT.t, al = k => { const u = Math.sin(i_ * 12.9898 + k * 78.233) * 43758.5453; return u - Math.floor(u); }, a = Math.min(1, t / .25) * (SIDVENT.fin ? 1 - (G.time - SIDVENT.fin) / .9 : 1); if (a <= 0) { SIDVENT.t = SIDVENT.fin = 0; return; } c.save(); c.lineCap = 'round';
  let i_ = 0; for (let i = 0; i < 46; i++) { i_ = i;
    const v = 1700 + al(118) * 1500, L = 260 + al(108) * 420, y0 = 120 + al(121) * 900, x = 2100 - ((t * v + al(120) * 2700) % 2900), o = 14 + al(111) * 30; c.strokeStyle = `rgba(226,240,236,${(.16 + al(97) * .36) * a})`; c.lineWidth = 2 + al(119) * 6; c.beginPath();
    for (let k = 0; k <= 12; k++) { const X = x + L * k / 12, Y = y0 + Math.sin(X / 170 + i) * o; k ? c.lineTo(X, Y) : c.moveTo(X, Y); } c.stroke();
  }
  for (let i = 0; i < 60; i++) { i_ = i; const v = 1300 + al(86) * 1600, x = 2000 - ((t * v + al(88) * 2300) % 2300), y = 200 + al(89) * 820 + Math.sin(x / 90 + i) * 16, r = 2 + al(82) * 5; c.fillStyle = `rgba(${i % 3 ? '214,190,140' : '96,62,34'},${.7 * a})`; c.beginPath(); c.ellipse(x, y, r * 1.8, r, x / 60, 0, 7); c.fill(); } c.restore();
}
async function sidTreuil() {
  if (F.sid_soufflees) return; if (!F.sid_aziz) return D('Lâcher cent vingt vents sans raison ? Je garde ça pour quelqu\'un.');
  const ok = await essai('glissiere', { titre: 'Le cliquet du treuil', aide: 'Des cales de bois bloquent la roue. Faites-les glisser pour dégager le cliquet, la pièce claire, vers la droite.', noms: { A: 'le cliquet' }, plan: ['BB.C.D', 'E..C.D', 'EAAC..', 'E..FFG', 'H....G', 'H.IIIG'] });
  if (!ok) return D('Coincé. Le bois a soixante ans et il a ses idées.');
  await D(`*sfx declic
*lose sid_manivelle -
*set sid_cliquet
Le cliquet est libre. La manivelle entre dans le trou carré avec un petit bruit de famille retrouvée.
Il n'y a plus qu'une cale, et mon fouet autour.
*sfx step
*wait 300
LEI: Jones. Dans l'escalier.
*face r
*cam x`); await Promise.all([D('*vers LEI 800 965'), sidDescend('SBI', 1490, 880)]);
  await D(`SBI: Wer ist da?
Le plombier.
SBI: Drei Männer! Hierher!
*sfx step
*wait 200`); await Promise.all([sidDescend('GRB', 1625, 855), hx(HEADLESS ? 0 : 450).then(() => sidDescend('GRC', 1770, 905))]);
  await D(`Deux autres descendent derrière lui. Ils ont des matraques et des chaussures ferrées.
Messieurs, vous connaissez le gregale ?
SBI: Was?
C'est du maltais. Ça ne se traduit pas, ça se reçoit.`);
  const tir = await essai('lance', { titre: 'Trois cordes, trois hommes', aide: 'Cliquez quand l\'aiguille passe dans la zone claire. Chaque coup de fouet libère une corde.', n: 3, cible: .7, large: .15, vitesse: 2, son: 'fouet', non: 'Le fouet claque sur la pierre. Ils avancent.' });
  await D(`${tir ? '' : `*vers SBI 790 915
*geste SBI 7
*sfx coup
*shake 10
*pose shock
*vers LEI 470 968
Une matraque m'attrape l'épaule. Leïla attrape la manivelle.
LEI: Baissez-vous !
*met SBI 790 915 l
`}*pose fouet3
*sfx fouet
*sfx vent`); F.sid_soufflees = 1; SIDVENT.t = G.time || .01; for (const c of ['SBI', 'GRB', 'GRC', 'LEI']) geste(c, 5, 9); G.hero.pose = 'tire';
  await D(`*shake 26
Cent vingt vents, d'un coup. Le chehili, le chergui, l'éternuement du consul.
*sfx eboulis`); G.hero.pose = 'tire'; const puits = async c => { await COMMANDES.saute(c, 965, 604, 300); sfx('splash'); await chute(c, 607); };
  await Promise.all([puits('SBI'), g('Le premier homme en gris traverse la cave sans toucher terre.')]); await Promise.all([puits('GRB'), hx(HEADLESS ? 0 : 260).then(() => puits('GRC')), g('Le deuxième s\'accroche au troisième. C\'était une erreur pour tous les deux.')]);
  SIDVENT.fin = G.time; geste('LEI', '-'); await D(`*wait 300
Plouf, dit le puits. Trois fois. Cette fois, l'écho est convaincu.
SBI: Hilfe! Wasser!
LEI: Ils ont pied ?
Jusqu'au menton. Ils peuvent chanter.
*wait 400
Une seule outre n'a pas été lâchée. La petite, au ruban.
LEI: Vous avez fait exprès ?
J'ai visé autour.
*sfx souffle
*wait 300
Les autres se regonflent déjà. De l'air de ce soir. Celui-là n'a pas encore d'étiquette.
*pts sid_soufflees 20`); await go('air_salle'); F.sid_libre = 1; await sidChoix();
}

/* ================= LA SALLE DE L'ORGUE ================= */
/* dans cette salle, les communiqués sortent des tuyaux : le bandeau dit « L'orgue » ; le code RAD reste, les voix enregistrées en dépendent */
Object.defineProperty(CHARS.RAD, 'n', { configurable: true, enumerable: true, get: () => G.s && G.s.room === 'air_salle' ? 'L\'orgue' : 'La radio' });
R('air_salle', {
  ch: 5, name: 'La salle de l\'orgue', bg: 'bg_air_salle', amb: 'radio', music: 'ondes', sc: [765, 300, 1000, 540],
  walk: [[95, 795], [310, 780], [640, 780], [700, 782], [1400, 780], [1455, 764], [1760, 750], [1850, 750], [1850, 850], [1838, 940], [1802, 1000], [1802, 1045], [130, 1045], [126, 965], [92, 905]],
  obs: [[[470, 776], [822, 776], [822, 802], [575, 802], [505, 816], [470, 816]], pave(1029, 892, 1187, 922), pave(1666, 854, 1774, 880), pave(1324, 786, 1514, 816), pave(826, 796, 918, 818)],
  fg: [{ z: 747, p: [[1380, 332], [1890, 332], [1890, 762], [1380, 762]], t: [[[1542, 623], [1542, 520], [1547, 492], [1555, 474], [1559, 488], [1556, 494], [1556, 504], [1566, 520], [1566, 623]], [[1602, 629], [1602, 520], [1611, 498], [1610, 456], [1620, 432], [1640, 412], [1664, 400], [1680, 399], [1694, 412], [1704, 436], [1705, 456], [1698, 462], [1700, 476], [1712, 492], [1712, 630]], [[1757, 632], [1757, 492], [1770, 474], [1770, 460], [1764, 454], [1772, 424], [1796, 392], [1828, 364], [1832, 332], [1888, 332], [1888, 632]]] /* la baie : on voit passer dehors, derrière les colonnes et le muret */ }, { z: 2000, p: [[0, 120], [110, 150], [122, 190], [105, 238], [75, 245], [92, 270], [86, 330], [60, 345], [58, 690], [76, 712], [86, 780], [90, 920], [125, 965], [126, 1080], [0, 1080]] }, { z: 2000, p: [[1715, 0], [1920, 0], [1920, 1080], [1810, 1045], [1805, 960], [1845, 930], [1860, 770], [1886, 690], [1878, 300], [1840, 250], [1836, 190], [1800, 112], [1730, 92], [1708, 50]] }],
  entry: { def: [400, 850, 'r'], air_cave: [400, 850, 'r'] },
  async first() {
    const a = G.room.actors.azi; a.x = 822; a.y = 846; a.pose = 6;   // au travail, la main sur la clef
    await D(`*sfx bois
*pose chapeau
Derrière le lion, un escalier. En haut, une trappe, sous un tapis. Je l'ai soulevé avec le chapeau.
*sfx morse
Un orgue grand comme une gare. Un soufflet grand comme un hangar.
Dans le flanc de l'orgue, un panneau secret est resté ouvert, avec ses faux tuyaux. Il y a une station de radio dedans.
Et devant, penché sur la clef de morse, un jeune homme qui n'est pas du même siècle.
Il tape. Ses points sont trop espacés. On dirait quelqu'un qui boite.
LEI: Aziz.`); delete a.pose;
    await D(`*geste AZI 5
*sfx metal
*vers AZI 960 900
*geste AZI 4
AZI: Madame Mansour ! Vous ne devriez pas... Enfin, bonjour. Je répare l'orgue.
LEI: Avec un émetteur de deux kilowatts ?
AZI: Il est très enrhumé.
*geste AZI 7
*wait 300
Il ment comme d'autres se noient : en regardant le bord.`); music('ondes');
    if (!F.sid_palais) { F.sid_palais = 1; gagne('sid_palais', 15); await D('LEI: Il me fallait trois lignes et une carte. Vous avez suivi le courant d\'air.\nC\'est une méthode.\nLEI: C\'est un rhume.'); }
  },
  actors: {
    azi: { c: 'AZI', x: 960, y: 900, flip: true, manies: [], talk: () => sidAziz(), look: () => D(F.sid_aziz ? 'Il ne touche plus à la clef. Il écoute la salle, pour la première fois depuis deux mois.' : tour('Vingt-cinq ans, la main gauche dans un mouchoir. Il sourit à la porte, à l\'orgue et à moi, dans cet ordre.', 'Il a une tache d\'encre violette sur le poignet. La même encre que les avions en papier. On doit la faire à la maison.')[F.sid_vu_azi ? 1 : (F.sid_vu_azi = 1, 0)]), pensee: 'Parler à Aziz > Reparler à Aziz|Regarder Aziz', on: { sid_avions: () => sidAvionsAziz(), sid_cylindre: 'AZI: Le baron ? J\'ai grandi avec cette voix-là. Il chassait les pigeons en alexandrins.', sid_manivelle: 'AZI: C\'est celle d\'Hédi. Il vous l\'a donnée ? Alors c\'est grave.', '*': 'AZI: C\'est très bien. Très joli. Vous devriez partir, maintenant.' } },
    lei: { c: 'LEI', x: 1262, y: 905, flip: true, talk: () => sidLeilaSalle(), look: 'Elle a examiné l\'émetteur deux fois. La première pour l\'admirer. La seconde pour savoir où couper.', pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla', on: { sid_cylindre: () => sidEmetteur(), '*': 'LEI: Gardez ça. J\'ai besoin de mes deux mains.' } },
  },
  props: {
    emetteur: { img: 'pr_sid_emetteur', x: 655.2, y: 820, z: 790, h: 547.7, ombre: 0, n: 'l\'émetteur', at: [690, 850, 'b'], look: tour('Un panneau du buffet s\'ouvre comme une armoire, faux tuyaux compris. Fermé, c\'est un orgue. Ouvert, c\'est deux kilowatts.\nDes lampes grosses comme des melons, du cuivre, du verre. C\'est beau comme une cathédrale qui aurait mal tourné.', 'Un micro, une clef de morse. Entre les deux, une tasse a laissé un rond. Deux mois de ronds.'), use: () => sidEmetteur(), on: { sid_cylindre: () => sidEmetteur(), sid_manivelle: 'Pas ici. C\'est la seule machine de ce palais qui n\'ait pas besoin de manivelle.', fouet: 'Deux mille volts, et du cuir humide. Non. J\'ai une conférence en septembre.' }, pensee: { use: 'M\'installer à l\'émetteur', look: 'Examiner l\'émetteur' } },
    registre: { img: 'pr_sid_registre', x: 1720, y: 880, h: 178, n: 'le registre', at: [1640, 926, 'b'], look: () => sidRegistre(), pensee: 'Lire le registre des ordres > Relire le registre' },
    plateau: { img: 'pr_sid_plateau', x: 1108, y: 920, h: 95, n: 'le plateau à thé', at: [1108, 962, 'b'], look: tour(`Trois verres de thé. Un pour lui, deux autres que personne n'a touchés. Ses invités préfèrent sûrement la bière.
Et une trousse d'écolière, bien fermée. Il la garde près de lui, là où d'autres garderaient une arme.
*set sid_verres`, 'Trois verres. « Je suis seul », disait-il. Il n\'a pas compté devant moi.'), pensee: 'Compter les verres > Regarder encore le plateau' },
    rayonnage: { img: 'pr_sid_rayonnage', x: 1419, y: 816, h: 286, n: 'le rayonnage des voix', at: [1419, 862, 'b'], look: tour(`Des voix, par ordre alphabétique. « Archevêque. » « Bey (toux). » « Mansour, Leïla. » « Ministre : il manque le mot non. » « Speaker, mort en mars. »
Le ministre n'a jamais dit non devant un micro. Ils ont dû réécrire toute sa politique.
*set sid_voix`, `Tout en haut, un cadre retourné contre le mur. Je le remets à l'endroit : un jeune homme en chemise blanche, devant la mer. Le frère, sans doute.
Je le retourne de nouveau. Il l'avait tourné pour qu'il ne voie pas.`), take: () => sidRayonnage(), pensee: { take: 'Prendre une voix sur l\'étagère', look: 'Lire les noms sur les étuis' } },
    ventilateur: { img: 'pr_sid_ventilateur', x: 872, y: 818, h: 88, n: 'le ventilateur sur la glace', at: [860, 862, 'b'], look: 'De la glace dans un baquet, un ventilateur devant. Voilà les quarante kilos. L\'air froid part vers les lampes, et un peu vers Aziz.', use: 'Je me penche dans le courant d\'air. Dix secondes de Norvège.\nAZI: Moi aussi, je fais ça.', pensee: { use: 'Prendre l\'air > Reprendre l\'air', look: 'Comprendre à quoi sert la glace' } },
  },
  hs: {
    soufflet: { n: 'le grand soufflet', p: [[135, 50], [290, 80], [540, 280], [650, 420], [665, 520], [590, 580], [270, 640], [75, 540], [100, 300]], at: [330, 815, 'b'], look: tour('Du cuir de vingt bœufs et assez de laiton pour une fanfare. Il se soulève, hésite, retombe. Toute la salle respire avec lui.', 'À chaque souffle, un tuyau murmure quelque chose. Je n\'écoute pas trop. J\'ai peur de reconnaître quelqu\'un.') },
    socle: { n: 'le mécanisme du soufflet', r: [88, 650, 218, 134], look: 'Un moteur neuf, sur un socle de 1912. Il tourne avec un bruit de couteau électrique. Le baron aurait détesté.' },
    conduite: { n: 'la conduite', r: [400, 90, 245, 130], look: 'Le gros tuyau qui nourrit tous les autres. Chez l\'homme, on appelle ça une trachée.' },
    tuyaux: { n: 'les grands tuyaux', p: [[640, 160], [790, 0], [870, 20], [1000, 280], [1000, 450], [860, 470], [842, 392], [645, 386]], look: tour('Le plus grand fait cinq mètres. Il ne joue presque pas une note. Il joue une inquiétude.', 'Il y a une antenne dedans. Une tige de cuivre, tout du long. On cache un arbre dans une forêt, et une antenne dans un orgue.') },
    clavier: { n: 'les trois claviers', r: [955, 525, 245, 80], at: [1080, 808, 'b'], look: () => D(tour(`LEI: À New York, en ce moment, une machine parle à l'Exposition. Une demoiselle en joue comme d'un piano. Il lui a fallu un an pour lui apprendre à dire bonjour.
LEI: Vale a trouvé plus court. Il a pris des gens qui savaient déjà.`, 'Chaque touche est une syllabe. « Ba, be, bi. » Quelqu\'un a écrit au crayon, sur la dernière octave : « rires, à éviter le matin ».')[F.sid_cla ? 1 : (F.sid_cla = 1, 0)]), use: tour('J\'appuie. L\'orgue dit « la », avec la voix d\'un archevêque.', 'Je joue un accord. Il dit « mesdames, messieurs », et il a l\'air d\'y croire.'), pensee: { use: 'Jouer une touche > Jouer un accord', look: 'Examiner les claviers' } },
    registres: { n: 'les boutons de registre', r: [862, 498, 95, 100], at: [910, 808, 'b'], look: 'Des boutons d\'ivoire. « Regret », « fermeté », « confiance », « temps qu\'il fait ». On tire, et la machine compose un communiqué.', use: tour(`*sfx mecanisme
Je tire « fermeté » et « temps qu'il fait ».
RAD: Nous condamnons avec la plus grande fermeté le retour du beau temps.
AZI: Elle choisit chaque mot d'après le précédent. Le plus habituel.
Et le sens ?
AZI: Il n'y a pas de tuyau pour ça.`, `*sfx mecanisme
Je tire « regret » et « confiance ».
RAD: Vous avez tout à fait raison. Je me suis trompée. Il fait nuit.
Il est quatre heures de l'après-midi.
RAD: Vous avez tout à fait raison. Il fait nuit de l'après-midi.`, `Je tire tout.
RAD: Mesdames, messieurs, bonsoir. C'est une excellente question.
Je ne lui ai rien demandé. Je repousse les boutons, doucement.`), pensee: { use: 'Tirer deux boutons au hasard > Recommencer', look: 'Lire les boutons de gauche' } },
    droite: { n: 'les boutons de droite', r: [1172, 498, 90, 100], look: 'La même chose, en italien. Il y a un bouton de plus : « enthousiasme ». Il est usé jusqu\'au bois.' },
    pedalier: { n: 'le soleil de bois', r: [978, 612, 212, 72], look: 'Un soleil sculpté, à moitié couché. Avec ce qu\'il entend, je le comprends.' },
    tuyaux2: { n: 'les tuyaux de l\'est', p: [[1000, 170], [1060, 105], [1180, 200], [1260, 160], [1440, 330], [1460, 480], [1190, 480], [1000, 450]], look: 'Des tuyaux de terre cuite, faits au village. Ils ont une voix plus chaude, et un léger accent.' },
    ombres: { n: 'l\'ombre des girouettes', r: [1085, 5, 460, 190], look: 'Les girouettes de la terrasse projettent leur ombre au plafond. Tout en bas, on sait donc d\'où vient le vent. C\'est plus qu\'on ne peut dire de la plupart des gouvernements.' },
    balcon: { n: 'le balcon', r: [1475, 185, 385, 240], look: 'Le baron s\'asseyait là, les soirs de concert, une couverture sur les genoux. Il interdisait qu\'on applaudisse avant qu\'il ait fini de pleurer.' },
    paysage: { n: 'le paysage', r: [1535, 430, 340, 250], at: [1590, 812, 'b'], look: tour('La mer, une coupole blanche, des maisons qui se tiennent chaud. Le baron a choisi la vue d\'abord. La maison est venue après.', `AZI: Le baron voulait la mer à chaque bout de la maison.
AZI: Moi, je m'assois toujours dos aux fenêtres. On travaille mieux.`) },
    trappe: { n: 'le tapis', p: [[340, 722], [488, 720], [488, 772], [300, 772]], at: [400, 850, 'b'], exit: () => F.sid_libre ? (D('Plus le temps. Il est presque six heures.'), null) : 'air_cave', son: 'bois', look: 'Sous le tapis, l\'escalier de la cave. Chez les barons, on cache la poussière et les évasions au même endroit.', pensee: 'Redescendre à la cave|Soulever un coin du tapis' },
  },
});
const sidAvionsAziz = async () => { if (F.sid_aziz) return D('AZI: Je les garderai toute ma vie. Même quand elle aura des enfants. Surtout.'); if (!F.sid_deux) return D('*geste AZI 5\nAZI: Où avez-vous trouvé ça ?\nChez vous. Je ne sais pas encore ce que ça dit.\nAZI: Moi... moi non plus. C\'est du calcul.\nIl a lu les trois pages en deux secondes. Il a pâli à la quatrième faute.'); await sidAveu(); };
async function sidAziz() {
  if (!F.sid_aziz) return tree('sid_azi1', [
    { q: 'Vous êtes seul, ici ?', a: 'AZI: Tout seul. Moi et l\'orgue. Il est de bonne compagnie, il ne répond que si on appuie.' },
    { q: 'Seul, avec trois verres ?', if: () => F.sid_verres, a: `AZI: J'ai... très soif.
De la bière ?
AZI: C'est pour les tuyaux. La mousse. Ça amortit.
Il transpire devant un baquet de glace.` },
    { q: 'Le naufrage du bac, c\'est vous qui l\'avez annoncé ?', a: async () => { await D(`AZI: Quel bac ? Je n'ai lu aucun nom. Je veux dire, il n'y avait pas de noms.
*wait 400
Ils sont vivants.
*geste AZI 5
AZI: Qui ?
Les cent douze. Ils étaient sur le quai quand il a sauté. Furieux. Un monsieur réclame encore sa partie de cartes.
*wait 800
AZI: ... Tous ?
Tous. Il n'y a eu qu'un gâteau.
*geste AZI 7
Il baisse la tête. Il ne dit plus rien. Derrière son dos, ses doigts comptent quelque chose, jusqu'à cent douze.
*set sid_cent
*pts sid_cent 10`); } },
    { q: 'Votre famille va bien ?', a: () => D(`AZI: Très bien ! Elles sont à la plage.
Depuis deux mois ?
AZI: Elles aiment beaucoup la plage.
${F.sid_deux ? 'Je pourrais lui dire ce que je sais. Il faut seulement trouver comment.' : 'Il a répondu trop vite, et trop fort. Pour quelqu\'un qui se cache derrière cette porte ? Il me manque une preuve.'}`) },
    { q: 'Salma vous fait dire qu\'ils sont deux.', if: () => F.sid_deux, a: () => sidAveu() },
    { q: 'Prenez votre temps.', end: 1 },
  ]);
  await tree('sid_azi2', [
    { q: 'Qui vous donne les ordres ?', a: `AZI: Une voix. Palerme, tous les soirs, à dix-sept heures quarante-cinq. Le Grand Hôtel, suite 23. C'est écrit en tête du registre.
AZI: Je ne connais pas son visage. Je connais sa montre. Il dit toujours une heure qui finit par cinquante-sept.` },
    { q: 'Et les hommes en gris ?', a: `AZI: Trois ici, deux à la maison. Ceux d'ici font leur ronde sur la falaise et rentrent à cinq heures et demie, par la cave. Ils veulent être là pour le bulletin. Ils n'aiment pas la radio. Ils aiment qu'elle obéisse.` },
    { q: 'Vous auriez pu demander de l\'aide.', a: `AZI: À la police ?
*wait 500
AZI: Mon frère est mort parce qu'il marchait devant leur porte. Vous vouliez que j'y frappe ?` },
    { q: 'Comment les avez-vous rencontrés ?', a: `AZI: Un monsieur très poli est venu à la maison. Il a apporté une poupée à Salma. Il a dit qu'il cherchait un opérateur, et que l'été serait long pour une veuve.
AZI: La poupée parlait. Un petit cylindre, dans le ventre. Elle disait bonjour avec la voix de Salma. Nous n'avions jamais enregistré Salma.
*wait 400
AZI: Le lendemain, il y avait deux hommes dans la cuisine. Salma a démonté la poupée. Elle voulait récupérer sa voix.` },
    { q: 'Que me conseillez-vous ?', keep: 1, a: () => D(parVoie({ ruse: 'AZI: Ils obéissent à la voix de Palerme. Elle est sur l\'étagère, avec les autres. Mais il parle d\'une certaine façon. Lisez le registre avant de lui prêter des mots.', equipe: 'AZI: Ils ont peur, ici. Le grand surtout. La nuit, il demande à l\'orgue de se taire. Si le baron revenait chez lui, ne serait-ce que cinq minutes...\nAZI: Hédi, au café, a gardé quelque chose de lui.', action: 'AZI: Ils passent par la cave, tous les trois ensemble. Le vieux treuil tient toutes les outres. Moi, à votre place, je ne resterais pas dessous. Eux non plus ne devraient pas.\n*set sid_treuil_vu' })) },
    { q: 'Tenez bon.', end: 1 },
  ]);
}
async function sidAveu() {
  if (F.sid_aziz) return; await D(`*wait 500
*geste AZI 0
Il ne demande pas « deux quoi ».
AZI: Elle a écrit ça ?
En tables de multiplication. Avec quatre fautes.
AZI: Elle ne fait jamais de fautes.
C'est ce qu'on m'a dit.
*wait 700
AZI: Je croyais qu'ils étaient quatre. On m'a dit quatre. J'ai calculé, chaque nuit, comment passer quatre hommes. À quatre, ce n'est pas possible.
*wait 400
AZI: À deux...
LEI: Aziz. Qu'est-ce que tu dois émettre, ce soir ?
*geste AZI 7
AZI: Dix-sept heures cinquante-sept. Un bulletin spécial. Madame, je suis désolé. J'ai essayé de rater la gravure. Ils l'ont refaite.
*sfx declic
*sfx radio
SFL: Je suis Leïla Mansour. J'ai posé la bombe du bac, avec le docteur Jones. Je ne regrette rien.
*wait 900
LEI: C'est ma voix.
Oui.
LEI: Je n'ai jamais dit « j'ai posé » de ma vie. Je dis « installé ». Ils ont pris ça dans une phrase sur du carrelage.
*wait 500
LEI: Ce soir, on ira chez ma mère. On ne lui demandera pas si c'est ma voix. On lui demandera pourquoi je rentre tard.
*set sid_aziz
*pts sid_aziz 15`); music('danger');
  await D(`AZI: Trois hommes gardent le palais. Ils rentrent par la cave à cinq heures et demie. Il faudrait qu'ils n'arrivent pas. Ou qu'ils repartent.
${parVoie({ ruse: 'LEI: Ils obéissent à une voix, à Palerme. Ils ne l\'ont jamais vue.\nEt elle est sur l\'étagère, entre l\'archevêque et le speaker.\nLEI: Jones, vous avez votre tête de mauvais élève.', equipe: 'LEI: On peut tout démonter sans que Palerme s\'en aperçoive, si on est deux, et si Aziz garde la main sur la clef.\nEt les trois hommes ?\nAZI: Ils ont peur du palais. Ils disent que le baron marche, la nuit. Hédi, au café, a gardé sa voix.\nLEI: Allez la chercher. J\'ai une idée très puérile.', action: 'Par la cave, vous dites ? Tous les trois ?\nAZI: En file.\nJe pense à un treuil, à cent vingt outres, et à une manivelle qui sent le café.\nLEI: Vous souriez. Je n\'aime pas quand vous souriez.\n*set sid_treuil_vu' })}`);
}
async function sidLeilaSalle() {
  await tree('sid_leisalle', [
    { q: 'Vous tenez le coup ?', if: () => F.sid_aziz, a: `LEI: C'est très étrange, de s'entendre dire une chose qu'on ne pense pas, sans une faute, avec son propre rhume.
LEI: Je devrais avoir peur. J'ai surtout envie de corriger la grammaire.` },
    { q: 'On peut effacer ce cylindre ?', if: () => F.sid_aziz, a: `LEI: Celui-là, oui. Je l'ai déjà mis sur la glace, à l'envers, devant le ventilateur. La cire se fend.
LEI: Mais il y en a d'autres. Quelque part, j'ai peut-être déjà avoué des choses que je ne sais pas encore.` },
    { q: 'Aziz ment, n\'est-ce pas ?', if: () => !F.sid_aziz, a: `LEI: Il ment avec la bouche. Avec la main, non. Quand nous sommes entrés, il tapait un bulletin météo, avec un point de trop tous les dix mots.
LEI: À l'école, c'était notre signal. Ça voulait dire : le professeur est derrière moi.` },
    { q: 'Que vaut cet émetteur ?', a: `LEI: Deux kilowatts, une antenne dans un tuyau d'orgue, de l'air froid sur les lampes. On l'entend de Bizerte à Messine.
LEI: J'aurais fait plus petit. Mais je n'aurais pas fait mieux, et ça m'agace.` },
    { q: 'Où en est-on ?', keep: 1, if: () => F.sid_aziz && !F.sid_libre, a: () => D(parVoie({ ruse: () => `LEI: ${!F.sid_registre ? 'Lisez le registre. Une voix, ça s\'imite. Une habitude, ça s\'étudie.' : !F.sid_cyl_pal ? 'Prenez la voix de Palerme sur le rayonnage. Et ne la rayez pas, elle est susceptible.' : 'Asseyez-vous à l\'émetteur. Je fais le souffle, vous faites le patron.'}`, equipe: () => `LEI: ${!has('sid_cylindre') ? 'Il me faut la voix du baron. Au café, chez Hédi.' : 'Nous avons tout. Venez à l\'émetteur. Et ôtez votre montre, on va mettre les mains dedans.'}`, action: () => `LEI: ${!F.sid_mani ? 'Vous parliez d\'une manivelle.' : 'La cave est à vous. Je descends avec vous. Quelqu\'un doit bien savoir lire un treuil.'}` })()) },
    { q: 'Continuons.', end: 1 },
  ]);
}
async function sidRegistre() {
  await D(F.sid_registre ? '« Opérateur », « Gardiens ». Des heures en cinquante-sept. « Le poisson est frais. » Jamais bonjour, jamais merci.' : `En tête de page : « Ordres. Palerme, Grand Hôtel, suite 23. » Puis, à la main, soir après soir :
« 20 juin. Opérateur, émettez à 20 h 57. Le poisson est frais. »
« 21 juin. Gardiens, doublez la ronde à 22 h 57. Le poisson est frais. »
« 23 juin. Opérateur, lisez les noms à 6 h 57. Le poisson est frais. »
*wait 400
Il ne dit jamais bonjour. Il appelle les gens par leur fonction. Il donne toujours l'heure en cinquante-sept. Et il finit par du poisson.
*set sid_registre
*pts sid_registre 5`);
}
async function sidRayonnage() {
  if (!F.sid_aziz) return D('AZI: N\'y touchez pas, s\'il vous plaît. Ils les comptent.'); if (sidV() !== 'ruse') return D('LEI: Laissez-les dormir. Nous n\'avons pas besoin de faire parler quelqu\'un d\'autre.\nElle a raison. C\'est une étagère, et j\'ai pourtant baissé la voix.'); if (F.sid_cyl_pal) return D('J\'ai déjà la voix de Palerme. Elle est froide, même dans la main.');
  const i = await choose(['Prendre « Archevêque ».', 'Prendre « Ministre (il manque le mot non) ».', 'Prendre « Palerme, le patron. Usage interne ».', 'Ne rien prendre.']);
  if (i === 0) return D('L\'archevêque donnant des ordres à des gardes ? Ils se mettraient à genoux. Ce n\'est pas ce que je veux, et c\'est tentant.'); if (i === 1) return D('Un ministre qui ne sait pas dire non. Les gardes l\'inviteraient à dîner.'); if (i === 3) return;
  await D(`« Palerme, le patron. Usage interne. En cas d'absence de la voix. »
Il s'est fait enregistrer lui-même. Même lui, il se remplace.
AZI: C'est pour les soirs où il est à l'opéra.
*set sid_cyl_pal
*sfx pick
*pts sid_cyl_pal 5`);
}
async function sidEmetteur() {
  if (F.sid_libre) return D('LEI: Pas encore. À l\'heure dite.'); if (!F.sid_aziz) return D('*vers AZI 830 868\n*walk 590 890 r\n*vers AZI 722 852\n*met AZI 722 852 l\n*geste AZI 4\nAZI: Non ! Pardon. C\'est... l\'orgue. Il mord.\nIl s\'est mis devant l\'émetteur, les bras un peu écartés. Il n\'est pas large.\n*vers AZI 960 900\n*met AZI 960 900 l');
  return parVoie({ ruse: () => sidPalerme(), equipe: () => sidMontage(), action: () => D('D\'abord, il faut recevoir les trois messieurs, à la cave. On ne lit pas les nouvelles avec des gens qui descendent l\'escalier.') })();
}
async function sidPalerme() {
  if (!F.sid_registre) return D('LEI: Qu\'allez-vous leur dire ? Et comment ? Cet homme a des manies. Elles sont sûrement écrites quelque part.'); if (!F.sid_cyl_pal) return D('LEI: Il nous faut sa voix. Rayonnage du fond. Je prépare le souffle.');
  if (!F.sid_freq) {
    const ok = await essai('radio', { titre: 'Trouver l\'oreille des gardes', aide: 'Les hommes en gris ont un poste sur la falaise. Cherchez leur conversation, puis notez-la.', depart: 12, cible: 2, bouton: 'Ce sont eux', non: 'Ce n\'est pas là que les gardes écoutent.', stations: [{ f: 18, nom: 'Radio-Tunis', texte: '« ... et maintenant, un quart d\'heure de malouf, par l\'orchestre de la Rachidia... »' }, { f: 37, nom: 'Rome', texte: '« ... Voi che ascoltate, ricordate : non si dice più lei... »' }, { f: 61, nom: 'Quelqu\'un, sur une falaise', texte: '« Hier Garten. Alles ruhig. Zu heiß. Ein Mann ist vom Felsen gefallen. Mit Hut. »'.replace(' Ein Mann ist vom Felsen gefallen. Mit Hut.', F.sid_e_falaise ? ' Ein Mann ist vom Felsen gefallen. Mit Hut.' : ' Wo bleibt das Eis ?') }, { f: 84, nom: 'Londres', texte: '« ... the weather will be exceptionally hot, as it was last year... »' }] });
    if (!ok) return D('AZI: Plus haut sur le cadran. Ils se plaignent de la chaleur, on les reconnaît à ça.'); F.sid_freq = 1; await D('LEI: Je les tiens. Le cylindre tourne, le soufflet est prêt. Jones, vous composez, et il parlera. Choisissez bien. Il n\'aurait pas de deuxième chance, lui.');
  }
  for (;;) {
    const a = await choose(['« Messieurs, bonsoir. »', '« Gardiens. »', '« Mes chers amis. »']); if (a !== 1) { await D(a ? 'LEI: « Mes chers amis » ? Il n\'a pas ces mots-là sur son cylindre. Je viens de vérifier. Il n\'a même pas « amis ».' : 'AZI: Il ne dit jamais bonsoir. Un soir, je lui ai dit bonsoir. Il a noté l\'heure.'); continue; }
    const b = await choose(['« Descendez au port à dix-sept heures trente. »', '« Descendez au port tout de suite, s\'il vous plaît. »', '« Descendez au port à dix-sept heures cinquante-sept. »', '« Descendez au port, attendez le bateau de dix-sept heures vingt-sept. »']); if (b !== 2) { await D(['LEI: Trente ? Relisez le registre. Cet homme a horreur des chiffres ronds.', 'AZI: « S\'il vous plaît » ? Ils croiront à un enlèvement.', '', 'LEI: Vous y étiez presque. Vingt-sept, ce n\'est pas son chiffre.'][b]); continue; }
    const c = await choose(['« Merci d\'avance. »', '« Le poisson est frais. »', '« Terminé. »']); if (c !== 1) { await D(c ? 'AZI: Il manque la fin. Sans la fin, ils demandent confirmation.' : 'LEI: Merci ? Jones. Il vend la mort des gens. Il ne va pas commencer à être poli.'); continue; } break;
  }
  await D(`*sfx soufflet
LEI: Le souffle. Un, deux... maintenant.
*sfx declic
SPL: Gardiens. Descendez au port à dix-sept heures cinquante-sept. Attendez-moi. Le poisson est frais.
*wait 900
*sfx radio
SBI: Jawohl! Alle drei?
*geste LEI 5
Il pose une question. Nous n'avons pas prévu les questions.
AZI: Le ministre ! Il n'a pas le mot « non », mais il a tous les autres !
*sfx declic
*wait 400
RAD: Absolument.
*wait 600
SBI: ... Der Chef klingt müde.
LEI: Il a changé de voix.
Il est au téléphone avec Palerme. Tout le monde a une autre voix au téléphone.
*wait 500
*sfx step`); await Promise.all([D('*met AZI 960 900 r\nPar la fenêtre, on les voit passer sur le chemin, en file, au pas de course. Ils ont mis leurs cravates.'), sidPasse('SBI', 0), sidPasse('GRB', 550), sidPasse('GRC', 1100)]);
  await D(`*met AZI 960 900 l
AZI: Deux mois. Il suffisait de leur parler comme lui.
LEI: Il suffisait d'avoir sa voix. C'est bien ce qui m'inquiète.
*pts sid_libre 20`); F.sid_libre = 1; await sidChoix();
}
/* les gardes, dehors : derrière la baie, de droite à gauche */
async function sidPasse(c, ms) {
  if (HEADLESS) return; await hx(ms); if (G.fast || G.skip) return; const a = { c, x: 1968, y: 745, h: 278, flip: true, noShadow: 1 }; await appear('_' + c, a); await planchePrete(a, 'm'); await suit(a, [[1968, 745], [1446, 745]], { vite: 1 }); vanish('_' + c);
}
async function sidMontage() {
  if (!has('sid_cylindre')) return D('LEI: Il me manque un baron. Hédi, au café. Dépêchez-vous.');
  await D(`LEI: Bien. À quatre mains. Aziz, tu gardes la clef, et tu ne t'arrêtes pas. Si la porteuse tombe plus de trois secondes, Palerme décroche son téléphone.
AZI: Je peux tenir dix minutes. Après, ma main se souvient qu'elle n'est pas la bonne.
LEI: Jones, vous tenez les fils. Écoutez bien. Le baron chante dans les grands tuyaux. Le soufflet ne chante plus, il refroidit. La clef d'Aziz parle au loin, comme d'habitude. Palerme n'entendra que du vieux.
Et le reste ?
LEI: Le reste va à la terre. Comme tout le monde.`);
  const ok = await essai('branche', { titre: 'Démontage à quatre mains', aide: 'Le baron chante dans les grands tuyaux. Le soufflet refroidit. La clef parle au loin. Palerme n\'entend que du vieux. Le reste va à la terre.', g: ['La clef d\'Aziz', 'Le cylindre du baron', 'L\'oreille de Palerme', 'Le grand soufflet', 'La foudre'], d: ['Les lampes brûlantes', 'La terre', 'L\'antenne', 'Les tuyaux de cinq mètres', 'Le disque « tout va bien »'], bon: [2, 3, 4, 0, 1], bouton: 'Lancer le baron', non: 'AZI: Pas ça ! On sent déjà le chaud. Reprenez, je tiens encore.' });
  if (!ok) return D('LEI: On respire. On recommence. Aziz, ta main ?\nAZI: Elle boude. Mais elle tient.');
  await D(`*lose sid_cylindre
*sfx etincelle
*sfx soufflet
LEI: Ils sont dans le jardin. Ils enlèvent leurs bottes. Maintenant.
*sfx declic
*shake 14
SBA: QUI A FAIT ÇA ?
*wait 600
*sfx tonnerre
SBA: C'EST FROID ! C'EST FROID, ET C'EST TROP CLAIR !
Trois cris, dehors. Un très aigu.
SBA: RECOMMENCEZ ! JE VOUS ENTENDS, VOUS SAVEZ ! JE VOUS ENTENDS DEPUIS LE LIT !
*sfx eboulis
*sfx step
N: On retrouva une botte sur la falaise, une autre au cimetière, et la troisième, avec son propriétaire, à la gare de Carthage. Il demandait un billet pour n'importe où.
*wait 400
SBA: ... Et deux sucres.
*wait 500
AZI: Il disait ça tous les matins. Le village réglait ses montres dessus.
LEI: Et Palerme ?
AZI: Palerme entend que tout va bien. C'est la première fois que c'est vrai.
*pts sid_libre 20`); F.sid_libre = 1; await sidChoix();
}

/* ---------- le choix, puis la fin ---------- */
/* le dénouement se joue sur la place : 1 on cherche du monde, 2 la porte bleue est ouverte, 3 la porte est ouverte et Aziz est devant */
function sidDehors(n) { F.sid_place = n; const A = ROOMS.air_sidi.actors; Object.assign(A.lei, { x: 1200, y: 915, flip: n === 3, parti: 0 }); Object.assign(A.azi, n === 3 ? { x: 930, y: 828, flip: false } : { x: 1650, y: 950, flip: true }); }
/* elles ressortent en chantant devant les deux hommes en gris, un gâteau dans chaque main */
function sidNocesFx() {
  const P = ROOMS.air_sidi.props, fixeA = i => ({ get v0() { return sidNoce(i)[2]; }, get v1() { return sidNoce(i)[2]; }, t: 0, d: 1 }), fixeR = i => ({ get v0() { return sidNoce(i)[3]; }, get v1() { return sidNoce(i)[3]; }, t: 0, d: 1 }); SIDFILE.forEach(([n], i) => { P['noce' + n].fx = { a: fixeA(i), rot: fixeR(i) }; });
}
async function sidNoces() {
  sidNocesFx(); SIDNOCE.t = SIDNOCE.g = 0; F.sid_noce = 1; Object.assign(ROOMS.air_sidi.actors.azi, { x: 1650, y: 950, flip: true }); Object.assign(G.hero, { x: 1500, y: 930, dir: 'l' });
  await appear('n1', { c: 'SBI', x: 990, y: 838, flip: true, fixe: 1, pose: 4, manies: [] }); await appear('n2', { c: 'GRB', x: 1195, y: 838, flip: true, fixe: 1, pose: 4, manies: [] });
  await D('*jour'); SIDNOCE.t = G.time || .01; const fin = hx(HEADLESS ? 0 : 6900); await D(`*sfx foule
N: Dix minutes plus tard, elles ressortirent, en chantant. Trente femmes étaient entrées.`); await fin;
  SIDNOCE.g = G.time || .01; const la = hx(HEADLESS ? 0 : 2900); await D(`N: Trente-deux ressortirent. La dernière était toute petite, et son voile traînait par terre.`); await la;
}
async function sidChoix() {
  music('danger'); await D(`*sfx horloge
*wait 300
AZI: Dix-sept heures quarante.
LEI: Dans un quart d'heure, toute la côte sera à l'écoute. Bizerte, Malte, Trapani. On leur a promis un bulletin spécial. Donnez-moi ce micro, et ils l'auront. Ma vraie voix, les noms, le registre. Personne ne pourra plus dire qu'il ne savait pas.
*wait 500
AZI: Les deux hommes de la maison ont un poste. Ils écoutent aussi.
Il ne finit pas sa phrase. Ce n'est pas la peine.
LEI: Combien de temps pour descendre à la porte bleue ?
AZI: Dix minutes. Et il faut encore les faire sortir.
LEI: À six heures, plus personne n'écoutera. Et Palerme aura compris. Ils enverront quelqu'un brûler tout ça.
*wait 600
AZI: Je ne vous demande rien. Je voudrais seulement que ça ne soit pas moi qui choisisse.`);
  const i = await choose(['D\'abord Salma et sa mère. Tant pis pour le bulletin.', 'D\'abord la vérité, à dix-sept heures cinquante-sept. Toute la côte doit l\'entendre.']); F.aziz = i ? 'preuve' : 'famille'; gagne('sid_choix', 15);
  if (!i) {
    music('medina'); await D(`Où sont les gens, dans ce village, quand on a besoin d'eux ?
AZI: Derrière les volets. Ils attendent qu'on leur demande.`); sidDehors(1); await go('air_sidi', [1420, 930, 'l']);
    await D(`*wait 300
*sfx step
*sort LEI 1125,800 vite
N: Leïla monta l'escalier et dit trois mots à la voisine. La voisine en dit deux à la suivante. En cinq minutes, le village cessa de faire la sieste.
SVO: Khadija marie sa fille !
Elle a huit ans.
SVO: Sa nièce, alors. On ne va pas chipoter.
*sfx foule`); if (!HEADLESS) await loadAll([0, 1, 2, 4, 5].map(n => 'pr_sid_noceg_' + n)); sidNocesFx(); SIDVIENT.e = 0; SIDVIENT.t = G.time || .01; F.sid_noce = 2; const queue = hx(HEADLESS ? 0 : 9600); await D(`N: Trente femmes en voile blanc descendirent vers la porte bleue, avec des plateaux, des tambourins et une chèvre. Le heurtoir clair sonna.`); await queue; await D(`*sfx porte
SPO: Nein ! La famille dort !
SVO: Justement ! On vient la réveiller !
*sfx porte`); SIDVIENT.e = G.time || .01; const entrent = hx(HEADLESS ? 0 : 5200); await D(`N: On ne ferme pas une porte devant trente femmes et une chèvre. Les deux hommes en gris reculèrent. On leur mit un gâteau dans chaque main. On ne tient pas un pistolet avec un gâteau dans chaque main.
*sfx foule`); await entrent; await D('*noir\n*wait 300'); await sidNoces(); await D(`*wait 300
SSA: C'est vous, le monsieur aux avions ?
C'est moi.
SSA: Sept fois huit ?
*wait 300
Cinquante-six.
SSA: Bon. Vous pouvez être notre ami.
*vers AZI 1440 916
*wait 500
*noir
N: Aziz ne dit rien. Il la porta jusqu'à la barque verte, sans la poser une seule fois. Le chergui se levait. Il soufflait dans le mauvais sens, et le pêcheur rama. Il ne s'en plaignit pas.`); F.sid_noce = 0; vanish('n1'); vanish('n2'); sidDehors(2); await D(`*jour
*wait 500
LEI: Il est six heures cinq. Il reste peut-être quelqu'un à l'écoute.`);
    await art('cine_05b', `*sfx etincelle
N: Nous remontâmes au palais. La cave brûlait déjà par un bout. Dans le ventre de l'orgue, Leïla reprit la clef, et je tins la porte.
G: Combien de temps ?
LEI: Une phrase !
*sfx coup
G: Courte ?
LEI: Je ne sais pas faire court !
*sfx morse
N: « Ici Leïla Mansour. Le bac était vide. Les voix mentent. Écoutez les gens, pas les postes. »
N: Quelques navires l'entendirent, un gardien de phare, et un percolateur. Le registre et les cylindres brûlèrent. Il ne restait qu'une adresse.`);
    await D(`LEI: ${F.cale === 'cylindres' ? 'Il nous reste les douze cylindres du bac. Sans le registre, ce ne sont que des voix.' : 'Nous n\'avons plus une seule preuve.'}
Nous avons une adresse. Et une petite fille qui sait compter.
LEI: ... Vous savez, j'aurais choisi le micro.
Je sais.
LEI: Et j'aurais eu tort. Ne le répétez pas.`);
  } else {
    await D(`*wait 400
AZI: ... Oui. C'est ce que j'aurais dit, si ce n'était pas elles.
LEI: Aziz, cours. Tu as quatorze minutes. Prends par les toits.
*sort AZI 1800,800 vite
*sfx step
Il est parti sans refermer l'orgue. Il n'a pas couru aussi vite depuis longtemps.`);
    await art('cine_05b', `*sfx etincelle
N: À dix-sept heures cinquante-sept, de Bizerte à Messine, on monta le son.
LEI: Ici Leïla Mansour. C'est ma voix. Elle est enrhumée, elle est à moi, et je vais vous dire à quoi elle a servi.
*sfx coup
G: Combien de temps encore ?
LEI: J'en suis à la première page !
G: Résumez !
N: Elle ne résuma rien. Elle lut les ordres, les heures, l'adresse. Elle lut les cent douze noms, un par un, et après chacun elle dit : vivant.
N: Un capitaine de La Goulette pleura dans son verre. À Palerme, suite 23, quelqu'un posa sa montre sur la table.`);
    sidDehors(3); await go('air_sidi', [1400, 935, 'l']); await D(`N: Quand nous sommes redescendus, la grande porte bleue était ouverte.
*wait 700
N: Le thé était encore chaud. Il y avait une craie par terre. Sur le mur, à hauteur d'enfant, une dernière opération, commencée et pas finie.
N: Aziz était assis sur le seuil. Il avait la trousse d'écolière sur les genoux.
AZI: Ils sont partis en voiture, vers le port. Il y a cinq minutes. J'ai vu la poussière.
LEI: On va les retrouver. J'ai des cousins dans chaque gare.
*wait 500
AZI: Vous avez bien fait. Tout le monde a entendu.
*wait 600
N: Il le pensait. C'était pire que s'il avait crié.
LEI: J'ai le registre, les cylindres, son témoignage. J'ai tout ce qu'il nous fallait.
*wait 400
LEI: Ne me dites rien.
Je n'allais rien dire.`);
  }
  await enquete('relais');
  await suivant();
}
