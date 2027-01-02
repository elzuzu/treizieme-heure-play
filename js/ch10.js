'use strict';
/* CHAPITRE 11 — MOZIA. Une mer sans vagues. 26 juin 1939, fin du jour. Drapeaux et objets en moz_ (le prefixe eau_ sert au chapitre precedent). */
/* Air de la boite a musique de Rose : douze notes, la treizieme manque (lame cassee). A reprendre tel quel dans les chapitres suivants. */
const ROSE_AIR = [79, 76, 79, 76, 72, 74, 76, 77, 74, 67, 69, 71], ROSE_FIN = 72;
function roseJoue(fin) { ROSE_AIR.concat(fin ? [ROSE_FIN] : []).forEach((n, i) => note(n - 12, 1, 'boite', i * .4 + (i > 3 ? .2 : 0) + (i > 7 ? .2 : 0) + (i > 10 ? .3 : 0))); return wait(fin ? 6800 : 6000); }
/* trois indices dont les deux derniers dependent de la voie */
C('SBR', 'L\'homme en gris', '#c0b8b0', 'pj_sbire2', { h: 1, manies: [] }); C('SBT', 'L\'homme en gris', '#c0b8b0', 'pj_sbire', { h: .99, manies: [] });   // deux autres hommes en gris, sans réplique : sur le pont, il faut les distinguer
const mozIndices = (a, b, c) => { const L = [a, '', '']; [b, c].forEach((o, i) => Object.defineProperty(L, i + 1, { enumerable: true, get: () => typeof o === 'string' ? o : parVoie(o) })); return L; };

CH[10] = {
  titre: 'Une mer sans vagues', lieu: 'Lagune de Marsala', ville: 'Mozia', date: '26 juin 1939, fin du jour', image: 'cine_10a', debut: 'eau_port', entree: 'def',
  but: () => G.s.room === 'eau_port' ? 'Remettre la Santa Pazienza à l\'eau et trouver de quoi respirer dessous.' : F.moz_sorti ? 'Rentrer à terre, puis Istanbul.' : F.moz_alerte ? 'Remonter. Ils sont sur le pont, avec Leïla.' : G.s.room === 'eau_barque' && !G.s.seen['room:eau_fond'] ? 'Trouver l\'endroit exact, au milieu de la lagune, et y descendre.' : 'Trouver ce que la lagune répète.',
  resume: 'Le registre de Kessler porte une croix au milieu de la lagune de Mozia. Un plongeur en est remonté en pleurant. Sous l\'eau plate, il y a une ville, et quelque chose qui parle.',
  acquis: { f: { moz_plan: 'dit', moz_verre: 0, moz_rose: 1 }, inv: ['disque', 'boite'] },
  async intro() {
    music('lagune');
    await art('cine_10a', `N: Marsala, 26 juin 1939. Une lagune de deux mille hectares, et de l'eau jusqu'à la ceinture.
N: Au milieu, l'île de Mozia. Une ville phénicienne, riche, bruyante, imprenable. Denys de Syracuse l'a prise maison par maison, en 397 avant notre ère. Personne ne l'a reconstruite.
G: Les pêcheurs ne jettent pas leurs filets au centre. Ils ne disent pas que c'est dangereux. Ils disent que c'est impoli.
G: Dans le registre de Kessler, il y a une croix au même endroit.`);
    await go('eau_port', 'def');
  },
};

/* ---------- objets ---------- */
I('disque', 'le disque de bronze', { garde: 1, look: () => D(F.moz_ecoute ? 'Douze alvéoles au bord, une treizième au centre. Je n\'arrive plus à le tenir comme un objet. Je le tiens comme on tient une porte.' : 'Du bronze phénicien, douze alvéoles, et une treizième au centre, creusée plus tard et moins bien. Il est tiède.'), use: () => D('Je lui parle, il écoute. Je préfère ne pas lui donner de mauvaises idées.'), pensee: { use: 'Dire quelque chose au disque', look: 'Examiner le disque' } });
I('boite', 'la boîte à musique', { garde: 1, look: tour('Du fer-blanc bleu pâle, avec des hirondelles. Fabriquée à Sainte-Croix, en Suisse, vers 1930. Le bleu est usé aux endroits où l\'on pose les pouces. De petits pouces.', 'À l\'intérieur, une lame du peigne est cassée. La dernière.'), use: async () => { await D('*pose reach\nUn tour de clé.'); await roseJoue(); await D('Douze notes. L\'air s\'arrête juste avant la fin. On attend la treizième, et elle ne vient pas.'); }, pensee: { use: 'Remonter la boîte à musique > La faire jouer encore', look: 'Ouvrir la boîte à musique' } });
I('moz_barre', 'la barre de fer', 'Une barre à mine, avec un crochet à un bout. Elle ouvre, elle soulève, elle persuade.');
I('moz_suif', 'le pot de suif', { look: () => D(`Du suif de mouton, jaune, épais. L'odeur a des bras.${F.moz_rails || F.moz_vis ? '\nIl en reste assez pour une dernière chose.' : ''}`), use: 'Sur mes chaussures ? Elles sont en crocodile de Louxor. Enfin, c\'est ce que le vendeur disait de la vache.' });
I('moz_pot', 'le pot vide', 'Vide, essuyé, presque élégant. Il cherche une seconde vie.');
I('moz_casque', 'le casque de plongée', { look: tour('Un casque de cuivre sans fond. On le pose sur les épaules, et l\'air qu\'on y pompe empêche l\'eau de monter. Tout repose sur la personne qui tourne le volant.', 'Il sent le basilic. J\'ai connu des fins moins parfumées.') });
I('moz_cuir', 'la rondelle de cuir', 'Du cuir de bœuf, gras de quarante vendanges. Exactement une soucoupe.');
I('moz_notes', 'le carnet de Whitaker', { look: tour('« Mozia, 1912. Ces gens avaient un alphabet, ils l\'ont même donné à tout le monde. Alors pourquoi ces images, au bord de l\'eau ? Pour ceux qui ne lisaient pas. Les rameurs, les plongeurs, les enfants. »', '« La colonne veut dire : la pierre. C\'était si simple que j\'ai perdu deux ans à chercher mieux. »\n« La main levée, paume devant : personne ne passe. Elle garde. »', '« Le masque à bouche ouverte n\'est pas un dieu. On le trouve partout où il est question de parler. C\'est la voix. »', '« Le poisson. J\'avais trois théories. Mes ouvriers ont ri : Professore, un poisson, ça se tait. Ils ont raison. Le silence. »', '« L\'amphore, tantôt pleine, tantôt versée. Donner ? Prendre ? Je ne tranche pas. Il faudrait la voir à l\'œuvre. »'), pensee: 'Lire le carnet de Whitaker > Tourner la page > Tourner encore la page > Lire la page suivante > Lire la dernière page' });
I('moz_poisson', 'le poisson de bronze', { look: () => D(`Un poisson de bronze, long comme la main, bouche cousue. Sous le ventre, un petit tenon carré. ${has('moz_notes') ? '« Un poisson, ça se tait », disaient les ouvriers de Whitaker.' : 'Il se branche quelque part.'}`) });
I('moz_plan', 'le plan au crayon rouge', { look: tour('Un cornet à double paroi, tracé à l\'encre par quelqu\'un qui ne tremble jamais. Dans la marge, une correction au crayon rouge : « Excellent. K. en veut douze. »', 'Le crayon rouge, c\'est Vale. Je connais ses r. L\'encre, dans le coin, ce sont deux initiales. L. M.') });
I('moz_dessin', 'le dessin d\'enfant', { look: tour('Une tour ronde avec un chapeau pointu. De l\'eau. Un grand monsieur à cheveux blancs tient la main d\'une petite. Ils sourient tous les deux, la tour aussi.', 'La tour de Galata. Au dos, une écriture d\'adulte : « Jones, Istanbul, 2 juillet, quai de Galata. J\'apporte le café. »') });
X('moz_poisson', 'moz_barre', () => D('Pêcher un poisson de bronze à la barre à mine, c\'est fait. Je ne vais pas le refaire à sec.'));
X('disque', 'boite', async () => { await D('*pose reach\nLa boîte, tout près du disque. Un tour de clé.'); await roseJoue(); await D('DIS: ... rentre ?\n*wait 500\nÇa suffit pour aujourd\'hui.'); });

RELIQUE('perle_mozia', 10, 'la perle au visage', 'Une perle de verre phénicienne, vieille de vingt-cinq siècles : deux gros yeux, une barbe bouclée. On la portait au cou contre le mauvais œil. Elle a tenu plus longtemps que la ville.');
RELIQUE('appeau_mozia', 10, 'l\'appeau de Whitaker', 'Un sifflet de buis qui imite la sarcelle. Joseph Whitaker cherchait des canards sur la lagune. Il a trouvé des Phéniciens. Il n\'a jamais dit lesquels il préférait.');
COUPURE('journal_mozia', 10, 'Le journal du 26 juin 1939', 'Hier, au Grand Prix de Belgique, sous la pluie, l\'Anglais Richard Seaman est sorti de la route. Il menait. Il est mort dans la soirée.\nLe tournoi de Wimbledon commence ce matin. Les fraises sont prêtes. Les arbitres aussi.\nCuriosité : un riche Américain voudrait louer la lagune de Venise, tout entière, pour son mariage. Les pêcheurs demandent s\'ils sont invités ou compris dans le prix.');

/* ---------- objectifs ---------- */
OBJ(10, 'bateau', 'Remettre la Santa Pazienza à l\'eau', () => 1, () => G.s.seen['room:eau_barque'], ['Une barque sur cale a besoin d\'un propriétaire d\'accord, de rails qui glissent et d\'une pompe qui pompe.', 'Le passeur veut qu\'on lui demande d\'abord pourquoi elle est à sec. Pour le reste, le chai de Whitaker a tout : du suif, et une vis de pressoir qui garde son cuir.', 'Parle au passeur (la location, le plongeur, puis le départ). Mets du suif sur les rails et sur la vis du pressoir, prends la rondelle de cuir et donne-la à Leïla. Avec la barre de fer et le casque, fais sauter la cale sous la proue.']);
OBJ(10, 'pompe', 'Rendre son souffle à la pompe', () => G.s.seen['moz_lei:0'] || F.moz_accord || has('moz_cuir') || F.moz_pompe, () => F.moz_pompe, ['Leïla a déjà un bras dans la pompe. Elle sait ce qui lui manque.', 'Une rondelle de cuir gras, large comme une soucoupe. Il y en a une dans le pressoir du chai, sous une vis bloquée.', 'Prends le pot de suif devant le chai, mets-en sur le pressoir, et donne la rondelle de cuir à Leïla.']);
OBJ(10, 'casque', 'Trouver de quoi respirer sous l\'eau', () => 1, () => has('moz_casque') || G.s.seen['room:eau_barque'], ['Un plongeur est passé avant nous, le passeur l\'a connu. Il a laissé son casque, et quelqu\'un lui a trouvé un usage plus gai.', 'Le basilic, sur le banc de la taverne, pousse dans du cuivre. On ne peut pas le laisser sans pot.', 'Vide le pot de suif (les rails, puis la vis du pressoir). Mets le basilic dans le pot vide : le casque est à toi.']);
OBJ(10, 'endroit', 'Trouver l\'endroit exact', () => G.s.seen['room:eau_barque'], () => G.s.seen['room:eau_fond'], ['Dans cette lagune, les sons se voient.', 'Compte les ronds qui sortent des flotteurs. Puis fais du bruit, toi aussi, et regarde où ton rond se casse.', 'Regarde les ronds dans l\'eau : deux, puis quatre. Fais claquer le fouet au-dessus, ou frappe le bastingage avec la barre. Ensuite, l\'échelle.']);
OBJ(10, 'porte', 'Ouvrir le temple penché', () => G.s.seen['room:eau_fond'], () => F.moz_porte, ['La porte n\'a pas de serrure. Elle a une oreille.', 'Elle est usée par une phrase qu\'elle entend depuis huit ans. Il faut la lui dire avec quelque chose qui sonne.', 'Examine la dalle ronde, à l\'entrée du temple, et décroche le tuyau d\'air de la chaîne. Puis frappe l\'ancre avec la barre : deux coups serrés, puis quatre plus lents.']);
OBJ(10, 'boyau', 'Entrer dans le temple penché', () => F.moz_porte, () => G.s.seen['room:eau_grotte'], ['La pierre a roulé. Derrière, un boyau monte.', 'Un scaphandrier ne va jamais plus loin que son tuyau.', 'Dégage le tuyau d\'air de la chaîne de l\'ancre, à l\'autre bout de la rue, puis passe l\'entrée du temple.']);
OBJ(10, 'poisson', 'Attraper ce qui brille dans le sable', () => G.s.seen['room:eau_fond'], () => F.moz_poissonpris, ['Ça brille au milieu de la rue noyée. Mais un casque sans fond n\'aime pas qu\'on se penche.', 'Il faut l\'attraper en restant droit. J\'ai des choses longues dans la sacoche et à la ceinture.', 'Dans la ville noyée, sers-toi de la barre de fer ou du fouet sur ce qui brille dans le sable.']);
OBJ(10, 'monter', 'Monter chez la déesse', () => G.s.seen['room:eau_grotte'], () => F.moz_monte, ['En haut de l\'escalier, une dalle descend dès que mes bottes sonnent.', 'Elle a l\'oreille fine. Ce n\'est pas la vitesse qui la gêne, c\'est le bruit.', 'Prends l\'escalier du temple. La dalle réagit : reprends-le, et retire tes bottes.']);
OBJ(10, 'frise', 'Lire la frise de la grotte', () => G.s.seen['room:eau_grotte'], () => F.moz_lu, ['Un marchand de vin a passé sa vie à traduire ces images.', 'Son carnet donne la pierre, la voix, la main et le silence. L\'amphore, elle, se trouve sur la stèle, au fond de la mer : on lui rend ce qu\'on lui a donné.', 'La pierre écoute la mer. La mer garde la voix. Le silence rend la voix.']);
OBJ(10, 'silence', 'Obtenir ce que garde la déesse', () => G.s.seen['room:eau_temple'], () => F.moz_disque, ['Elle écoute. Or ici, tout fait du bruit.', 'Un poisson de bronze attend dans le sable, au fond de la mer. Sa place est dans la bouche de la vasque centrale. Pour le coffre, il faut avoir lu la frise de la grotte.', 'Attrape le poisson avec la barre ou le fouet. Mets-le dans la vasque centrale. Lis la frise, en bas. Sur le coffre, du bord au centre : la colonne, la mer, le masque, le poisson.']);
OBJ(10, 'remonter', 'Remonter malgré les hommes en gris', () => F.moz_alerte, () => F.moz_sorti, mozIndices('Je n\'ai qu\'une déesse, un disque et ma façon de faire.', { ruse: 'Ils ont vu pleurer leur plongeur. Ils n\'en parlent plus, donc ils y pensent.', equipe: 'Leïla chante. Elle ne chante jamais pour rien. Il y a des conduits derrière les vagues sculptées.', action: 'La sortie la plus courte est en verre.' }, { ruse: 'Pose le disque dans la vasque centrale, puis règle la voix jusqu\'à ce que les deux tracés se confondent.', equipe: 'Sers-toi des vagues sculptées, à gauche de la déesse, et relie les conduits de gauche à droite.', action: 'Frappe la fenêtre de verre avec la barre, puis cours : saute et baisse-toi.' }));
OBJ(10, 'rentrer', 'Rentrer à terre', () => F.moz_sorti, () => false, ['Deux personnes, sur ce pont, attendent quelque chose de moi.', 'Leïla doit savoir ce qu\'il y avait d\'autre dans le coffre. Le passeur, lui, a vu que les ronds s\'étaient arrêtés.', 'Parle à Leïla du plan trouvé dans le coffre. Dis au passeur qu\'elle s\'est arrêtée, puis demande-lui de vous ramener.']);

/* ================= LE PORT ================= */
/* la barre de fer dans sa main : un accessoire (« tenue ») replacé à chaque image. mozTient(main x, main y, angle, taille d'Indy, part) : part > 0, le crochet devant ; part < 0, la pince devant */
/* un dessin animé posé à sa profondeur : le moteur efface « suit » quand on quitte la salle, on le met donc dans le prototype */
const mozDessin = (z, f, si) => Object.assign(Object.create({ suit: () => { f(cx); return [-900, -900]; } }), { img: 'pr_moz_sansflot', x: 382, y: 500, h: 1, z, ombre: 0, if: si || (() => true) });
const MOZB = { on: 0, x: 0, y: 0, h: 0, lx: 1925, ly: 646, large: 0, nappe: 0, mer: 0 }, MOZMER = { x: 1478, y: 486, k: 1, c: 1424 };
const mozTenue = { img: 'pr_moz_barre', get x() { return MOZB.x; }, get y() { return MOZB.y; }, get h() { return MOZB.h; }, get z() { return G.hero.y + .4; }, ombre: 0, if: () => MOZB.on };
R('eau_port', {
  ch: 10, depart: 'santa', name: 'Le port de la lagune', bg: 'bg_eau_port', amb: 'lagune', music: 'lagune', sc: [800, 385, 1000, 535],
  walk: [[185, 870], [560, 838], [620, 812], [850, 806], [870, 782], [1700, 780], [2720, 780], [2765, 812], [2850, 880], [2790, 950], [2680, 1035], [350, 1035], [190, 960]],
  obs: [pave(2478, 792, 2602, 806)],
  fg: [{ z: 2000, p: [[0, 780], [70, 790], [140, 806], [150, 860], [166, 985], [120, 1008], [200, 1020], [262, 1044], [335, 1080], [0, 1080]] }, { z: 2000, p: [[2866, 948], [2790, 985], [2740, 1030], [2698, 1052], [2682, 1080], [2866, 1080]] }, { z: 13, get p() { return MOZB.large ? [[2079, 657], [2080, 617], [2115, 615], [2115, 598], [2166, 598], [2176, 596], [2176, 402], [2166, 398], [2300, 330], [2500, 330], [2500, 700], [2300, 700]] : [[0, 0], [1, 0], [0, 1]]; } }, { z: 2000, p: [[0, 0], [250, 0], [175, 105], [150, 200], [70, 300], [60, 420], [100, 520], [95, 620], [60, 700], [70, 790], [0, 780]] }],
  entry: { def: [300, 935, 'r'] },
  first: `La lagune commence derrière la jetée. Pas une vague. Même les mouettes ont l'air de marcher sur la pointe des pieds.
LEI: Dix-neuf heures. Il fait encore trente-quatre degrés. Le journal dit que c'est exceptionnel, comme l'an dernier.
La grande barque noire est sur cale. Le passeur est debout à côté, et il raccommode un filet qui n'a pas de trou.`,
  actors: {
    lei: { c: 'LEI', x: 1330, y: 868, flip: true, talk: () => mozLeila(), look: () => D(F.moz_pompe ? 'Elle a remonté la pompe en onze minutes. Elle s\'essuie les mains avec l\'air de quelqu\'un qui en aurait mis neuf sans moi.' : 'Du cambouis jusqu\'au coude. La pompe est sur le pont, sous sa bâche. Elle l\'a déjà ouverte, et refermée, vexée.'), pensee: 'Parler à Leïla|Regarder Leïla travailler', on: {
      moz_cuir: () => D(`*pose reach
*lose moz_cuir
LEI: Où l'avez-vous trouvé ?
Sous quarante ans de marsala.
*geste LEI 6
*sfx mecanisme
LEI: Il est plus souple que l'original. Écoutez. Plus de sifflement.
LEI: Votre vie tient à une rondelle qui a pressé du vin doux. Je trouve ça très encourageant.
*set moz_pompe
*pts moz_pompe 10`),
      moz_casque: 'LEI: Du cuivre rouge, deux vis neuves, et une odeur de tomate-mozzarelle. Il est étanche. J\'ai vérifié pendant que vous parliez au basilic.', moz_notes: 'LEI: L\'écriture de Whitaker ! La même que sur la planche des guêpiers. Il dessinait mieux les oiseaux.', moz_suif: 'LEI: Sur la pompe ? Non. Sur les rails. La pompe mérite mieux.', moz_barre: 'LEI: Ma méthode préférée. Mais seulement quand la première a échoué.', '*': 'LEI: Gardez ça. J\'ai les mains pleines, et pas de la même chose que vous.' } },
    pas: { c: 'PAS', x: 1010, y: 838, if: () => !F.moz_parti, pose: 7, parle: [7], talk: () => mozPasseur(), look: tour('Soixante ans de sel dans les rides. Il a la patience de ceux qui savent que la mer ne va nulle part.', 'Le trou dans son filet, il vient de le faire lui-même. Attendre sans rien faire, ce serait un aveu.'), pensee: 'Parler au passeur > Reparler au passeur|Observer le passeur', on: { moz_pot: 'PAS: Le basilic d\'abord. Le casque après. Ma sœur compte les feuilles.', moz_suif: 'PAS: Sur les rails, professeur. Pas sur moi.', moz_casque: 'PAS: Rapportez-le sec. C\'est mauvais pour les racines.', moz_barre: 'PAS: Pour la cale, oui. Quand elle sera prête. Elle n\'attend personne, une fois partie.', '*': 'PAS: J\'ai déjà un couteau, un filet et une sœur. Il ne me manque rien.' } },
    sbi: { c: 'SBI', x: 1930, y: 806, manies: [], talk: () => mozPecheur(), look: () => D('*set moz_sbivu\nUn touriste en veste grise, par trente-quatre degrés. Il pêche.\nIl a une canne, un pliant, un seau. Il n\'a pas de fil.'), pensee: 'Aborder le pêcheur en gris > Reparler au pêcheur sans fil|Regarder ce pêcheur de plus près', on: { moz_suif: 'Il recule sa veste. C\'est donc qu\'il y tient.', fouet: 'Il serait vexé, et moi, repéré. Pour l\'instant, il me croit bête. C\'est un avantage, je ne vais pas le gâcher.', '*': 'SBI: Nein, danke. Ich... fische.' } },
  },
  props: {
    /* la Santa Pazienza détachée du décor, le temps de son départ (art/tools/barque_santa.py) : le mur, Leïla à bord, la coque, les tréteaux, et le coin de la maison par-dessus */
    santa_mur: { img: 'pr_moz_murvide', x: 990, y: 705, h: 555, z: 1, ombre: 0, if: () => F.moz_glisse }, santa_glisse: { img: 'pr_moz_santa', x: 990, y: 705, h: 555, z: 2, ombre: 0, if: () => F.moz_glisse },
    santa_tret: { img: 'pr_moz_treteaux', x: 990, y: 705, h: 555, z: 3, ombre: 0, if: () => F.moz_glisse }, santa_maison: { img: 'pr_moz_maison', x: 990, y: 705, h: 555, z: 693, ombre: 0, if: () => F.moz_glisse },
    /* la même, entière, sur l'eau (art/tools/accessoires_ch10.py) : la coque, puis le bord devant les jambes */
    large: { img: 'pr_moz_large', get x() { return MOZB.lx; }, get y() { return MOZB.ly + 29; }, h: 259, z: 10, ombre: 0, if: () => MOZB.large }, largeav: { img: 'pr_moz_largeav', get x() { return MOZB.lx; }, get y() { return MOZB.ly + 29; }, h: 259, z: 12, ombre: 0, if: () => MOZB.large },
    tenue: mozTenue,
    peche: { img: 'pr_moz_peche', x: 2062, y: 814, h: 236, if: () => !F.moz_plie },   // le pliant, le seau vide et la canne sans fil du « touriste »
    basilic: { get img() { return F.moz_casquepris ? 'pr_moz_basilic2' : 'pr_moz_basilic'; }, x: 705, y: 702, get h() { return F.moz_casquepris ? 88 : 98; }, n: 'le basilic', at: [720, 836, 'b'], look: () => F.moz_casquepris ? D('Il a gagné un seau et perdu une vitre. Il n\'a rien remarqué.') : run(mozBasilic, 'moz_basilic'), take: () => D(F.moz_casquepris ? 'Il vient de déménager. Laissons-le respirer.' : F.moz_basilicdit ? 'Je ne peux pas laisser un basilic à la rue. Il lui faut un autre pot, et de la même taille.' : 'Le casque du plongeur ! Avec un basilic dedans. J\'imagine que quelqu\'un y tient. Au basilic, pas au casque.'), on: {
      moz_pot: () => D(`*pose reach
*lose moz_pot
*sfx zip
Doucement. Les racines d'abord, puis les excuses.
PAS: Tournez-le vers le soir. Il préfère.
*set moz_casquepris
*give moz_casque
Le basilic a un seau, la sœur a son basilic, et j'ai un casque avec de la terre dedans. C'est ce que les banquiers appellent un marché équilibré.
*pts moz_casque 10`), moz_suif: () => D(F.moz_casquepris ? 'Il vient de déménager. Laissons-le respirer.' : 'Il y a encore du suif au fond. Le basilic au mouton, même les Anglais n\'y ont pas pensé.'), '*': () => D(F.moz_casquepris ? 'Il a tout ce qu\'il lui faut. Un seau, et ma considération.' : 'Le basilic n\'en veut pas. Il lui faut un pot.') }, pensee: { take: 'Emprunter ce casque > Insister auprès du basilic', look: 'Regarder dans quoi pousse ce basilic' } },
    journal: { img: 'pr_journal', x: 812, y: 694, h: 34, n: 'le journal sur le banc', if: () => !connait('journal_mozia'), at: [820, 836, 'b'], look: 'Le journal de Palerme, édition du matin. On l\'a lu avec des doigts gras. C\'est bon signe pour la taverne.', take: async () => { await trouve('journal_mozia'); await D('Je garde la page. Le reste emballe déjà des sardines.'); }, pensee: 'Prendre le journal du jour|Lire les titres' },
    suif: { img: 'pr_moz_suif', x: 2400, y: 806, h: 84, n: 'le pot de suif', if: () => !F.moz_suifpris, at: [2330, 828, 'r'], look: 'Du suif de mouton. On en graisse les rails, les vis, et la conversation des mécaniciens.', take: () => D('*set moz_suifpris\n*give moz_suif\nPlein aux deux tiers. L\'odeur, elle, déborde.'), pensee: 'Prendre le pot de suif|Regarder ce que contient ce pot' },
    barre: { img: 'pr_moz_barre', x: 1560, y: 812, h: 26, n: 'la barre de fer', if: () => !F.moz_barreprise, at: [1540, 838, 'b'], geste: 'crouch', look: 'Une barre à mine, oubliée le long des rails. Personne n\'oublie ça par distraction. On l\'a jetée en courant.', take: () => D('*set moz_barreprise\n*give moz_barre\nDix kilos de fer et un crochet au bout. Je me sens tout de suite plus persuasif.'), pensee: 'Ramasser la barre de fer|Regarder ce bout de fer' },
    caisse: { get img() { return F.moz_caisse ? 'pr_moz_caisse2' : 'pr_moz_caisse'; }, x: 2540, y: 806, get h() { return F.moz_caisse ? 174 : 128; }, n: 'la caisse de l\'expédition', at: [2540, 838, 'b'], look: () => D(F.moz_caisse ? 'De la paille, des étiquettes, un nid de souris. Les souris ont mieux gardé l\'endroit que nous.' : 'Une caisse clouée, avec une étiquette passée : « J. W., Mozia, 1912 ». Joseph Whitaker. Personne ne l\'a ouverte depuis.'), open: () => mozCaisse(), on: { moz_barre: () => mozCaisse(1) }, pensee: { open: 'Ouvrir la caisse de Whitaker > Fouiller encore la caisse', look: 'Lire l\'étiquette de la caisse' } },
  },
  hs: {
    taverne: { n: 'la taverne', p: [[248, 350], [555, 360], [555, 795], [320, 820], [245, 820]], at: [420, 872, 'b'], look: tour('Quatre tables, deux lampes allumées et personne. À cette heure, la patronne est à l\'église ou à la comptabilité.', 'Au mur, une photo du port en 1900. Rien n\'a changé, sauf la photo.'), use: 'Je pourrais entrer et me servir. Mais on ne vole pas une femme dont le frère tient la barque.', pensee: { use: 'Entrer dans la taverne', look: 'Jeter un œil dans la taverne' } },
    auvent: { n: 'l\'auvent rayé', p: [[205, 210], [240, 155], [560, 235], [712, 365], [700, 415], [270, 335]], look: 'Rouge et blanc, recousu en trois endroits. L\'ombre est gratuite, et c\'est la meilleure chose à la carte.' },
    fleurs: { n: 'le bougainvillier', p: [[220, 50], [560, 110], [830, 190], [850, 400], [780, 330], [620, 230], [250, 150]], look: 'Il a mangé la façade et il attaque le toit. Dans vingt ans, il tiendra la caisse.' },
    banc: { n: 'le banc de pierre', p: [[606, 690], [850, 682], [852, 710], [845, 770], [620, 790]], at: [780, 836, 'b'], look: 'Un banc de tuf. Le tuf d\'ici est plein de coquillages. On s\'assoit sur une ancienne plage.', use: 'Dix secondes. Je m\'étais promis dix secondes de vacances cette année. Voilà.', pensee: { use: 'M\'asseoir au bord de la lagune', look: 'Regarder la pierre du banc' } },
    santa: { n: 'la Santa Pazienza', p: [[835, 505], [1080, 430], [1232, 408], [1200, 560], [1150, 640], [960, 640], [835, 600]], at: [1130, 822, 'b'], look: tour('Onze mètres, coque noire, ventre rouge. Une barque de charge, large comme une cuisine. Sur le pont, sous une bâche, il y a la pompe du plongeur.', '« Perdue en mer », dit le registre. Elle en est restée très digne.'), use: () => mozLancer(), pensee: { use: 'Mettre la barque à l\'eau', look: 'Faire le tour de la Santa Pazienza' } },
    cale: { n: 'la cale sous la proue', p: [[1130, 615], [1170, 610], [1202, 690], [1100, 698]], at: [1190, 822, 'b'], look: 'Une cale de chêne, forcée à la masse. Tout le poids de la barque s\'appuie dessus. C\'est la seule chose qui la retient, avec le caractère de son propriétaire.', use: 'À la main, je gagnerais une hernie et elle, rien.', on: { moz_barre: () => mozLancer(), moz_suif: 'Graisser la cale ? Alors elle partirait sans prévenir. Les rails d\'abord.', fouet: 'Le cuir contre le chêne. Le chêne gagne. Il me faut un levier.' }, pensee: { use: 'Faire sauter la cale', look: 'Regarder ce qui retient la barque' } },
    rails: { n: 'les rails de mise à l\'eau', p: [[860, 668], [1220, 655], [1500, 660], [1700, 738], [1540, 738], [1130, 738]], at: [1440, 822, 'b'], look: () => D(F.moz_rails ? 'Du suif d\'un bout à l\'autre. Une mouche vient de s\'y poser. Elle est déjà dans l\'eau.' : 'Deux rails de bois, secs comme un sermon. La barque ne glissera pas là-dessus, elle s\'y assoira.'), on: { moz_suif: () => mozSuif('moz_rails', `*pose pousse
*sfx zip
Un rail, puis l'autre. Le geste est simple, l'odeur est inoubliable.
PAS: Plus épais, vers le bas ! Elle a horreur de freiner !`) }, pensee: 'Passer la main sur les rails > Regarder les rails' },
    barques: { n: 'les deux petites barques', p: [[1190, 490], [1450, 485], [1600, 520], [1560, 610], [1250, 640]], look: 'La Speranza et la Fortuna. Elles ont des planches en moins. Dans la famille, seule la Patience tient encore l\'eau.' },
    tour: { n: 'la tour de guet', r: [1008, 18, 172, 78], look: 'Une tour espagnole, contre les corsaires de Tunis. Leïla dit que ses ancêtres la trouvaient très pratique : elle leur indiquait le port.' },
    village: { n: 'le village', p: [[850, 180], [1100, 190], [1180, 290], [1600, 300], [1860, 420], [1850, 450], [1500, 420], [1180, 330], [850, 280]], look: 'Des maisons blanches, volets fermés jusqu\'à huit heures du soir. Derrière chaque volet, quelqu\'un compte les étrangers. Pour l\'instant, trois.' },
    iles: { n: 'les îles, au large', r: [2085, 480, 150, 70], look: 'Les Égades. Favignana a une pêcherie de thon et une prison. Le régime y envoie les gens qui posent des questions. La vue est superbe, paraît-il.' },
    bassin: { n: 'l\'eau du bassin', p: [[1720, 735], [1620, 660], [1810, 655], [1870, 590], [2060, 590], [2080, 650], [2280, 695], [2560, 735]], at: [1780, 815, 'b'], look: tour('Plate. Pas calme : plate. Comme une table qu\'on vient de débarrasser.', 'Je siffle. Un petit rond se forme, juste sous mon menton. Puis un autre, au second sifflement.\nJe me tais. L\'eau aussi.'), use: 'Je jette un caillou. Il tombe, plouf, un rond. Je dis plouf. Un rond aussi. Le même.', pensee: { use: 'Jeter un caillou dans l\'eau', look: 'Me pencher sur l\'eau > Siffler au-dessus de l\'eau' } },
    chai: { n: 'le chai de Whitaker', p: [[2180, 400], [2560, 60], [2866, 60], [2866, 220], [2640, 330], [2600, 640], [2190, 620]], look: tour('Un chai à marsala. Les Whitaker en vendaient au monde entier, du temps où les Anglais buvaient pour se soigner. L\'affaire est vendue depuis dix ans. Les murs sentent encore le client.', 'Joseph Whitaker préférait les oiseaux au vin. Il venait tirer le canard sur la lagune. Il a remarqué des pierres trop droites. Il a acheté l\'île.') },
    pressoir: { n: 'le pressoir', p: [[2660, 350], [2835, 330], [2840, 640], [2700, 640]], at: [2700, 826, 'b'], look: () => D(F.moz_vis ? 'La vis est remontée. Le plateau respire. Il ne lui manque plus que du raisin et un propriétaire.' : 'Une vis de noyer haute comme un homme, un plateau de chêne et, entre les deux, une rondelle de cuir. Elle n\'a plus rien écrasé depuis dix ans.'), use: () => D(F.moz_vis ? 'Je l\'ai assez tournée. Elle commence à y prendre goût.' : '*pose tire\n*sfx bois\nBloquée. Le bois a gonflé, la rouille a signé.'), on: { moz_suif: () => mozSuif('moz_vis', `*pose mur_haut
*sfx zip
Une bonne couche sur le filet. On attend. On respire par la bouche.
*pose tire
*sfx mecanisme
Un quart de tour. Un demi. La vis remonte en gémissant, et le plateau se soulève.
*give moz_cuir
Dessous, la rondelle de cuir. Grasse, souple, large comme une soucoupe.`), moz_barre: 'Forcer une vis centenaire à la barre, c\'est fabriquer du petit bois. Elle est coincée, pas têtue. Il faut la graisser.' }, pensee: { use: 'Tourner la vis du pressoir > Forcer encore sur la vis', look: 'Examiner le pressoir' } },
    cheminee: { n: 'la cheminée de brique', r: [2305, 22, 75, 245], look: 'Une cheminée de distillerie. Une cigogne l\'a essayée, un an. Elle est repartie sans laisser d\'adresse.' },
    figuier: { n: 'le vieux figuier', p: [[0, 0], [240, 0], [150, 200], [60, 420], [100, 560], [60, 780], [0, 780]], look: 'Un figuier tordu. Les Phéniciens en ont planté partout où ils comptaient revenir.' },
  },
});
const mozBasilic = tour('Un basilic magnifique, sur le banc de la taverne. Il pousse dans un casque de scaphandrier.', 'Quelqu\'un a plongé avec ce pot sur la tête. La plante ne lui en veut pas.');
const mozTient = (mx, my, rot, H, part) => { const L = .56 * H, a = rot * Math.PI / 180, p = G.room.props.tenue; MOZB.on = 1; MOZB.h = L / 5.13; MOZB.x = mx + Math.cos(a) * L * part; MOZB.y = my + Math.sin(a) * L * part + MOZB.h / 2; p.fx = { rot: { v0: rot, v1: rot, t: 0, d: .001 } }; };
const mozPorteBarre = () => { const h = G.hero, H = depthH(h.y), s = h.dir === 'l' ? -1 : 1; mozTient(h.x + (h.dir === 'b' ? -.17 : s * .1) * H, h.y - .45 * H, -90 + s * 24, H, .06); };   // le long du corps, en marchant
function mozBoucle(f) { let on = !presse(); (function q() { if (!on) return; f(); requestAnimationFrame(q); })(); return () => { on = 0; MOZB.on = 0; }; }
const mozJoue = (ms, f) => new Promise(r => { const t0 = G.time; (function q() { const u = presse() ? 1 : Math.min(1, (G.time - t0) / ms * 1000); f(u); if (u < 1) requestAnimationFrame(q); else r(); })(); });
const mozSuif = async (f, txt) => {
  if (F[f]) return D('C\'est déjà graissé. Au-delà, ce serait de la cuisine.');
  F[f] = 1; await D(txt); gagne(f, 5);
  if (F.moz_rails && F.moz_vis) await D('*lose moz_suif\n*give moz_pot\nEt le pot est vide. Un coup de chiffon, et il pourrait recevoir une fleur.');
};
const mozCaisse = async levier => {
  if (F.moz_caisse) return D('J\'ai pris le savant. Je laisse la paille aux souris.');
  if (!levier) return D(has('moz_barre') ? 'Clouée. Mais j\'ai une barre de fer, et peu de scrupules envers les clous.' : '*pose tire\nClouée sur tout le tour. Un homme soigneux. Il me faudrait un levier.');
  F.moz_caisse = 1; await D(`*pose pousse
*sfx bois
*sfx eboulis
Le couvercle cède. De la paille, une odeur de papier, et vingt-sept ans de silence.
*give moz_notes
Son carnet de fouilles. Des plans, des oiseaux, des signes, et un oiseau dans presque chaque plan.
*pts moz_notes 10`);
  if (await trouve('appeau_mozia')) await D('Et au fond, un petit sifflet de buis. Je souffle. Trois sarcelles se retournent, déçues.');
};
async function mozPasseur() {
  await tree('moz_pas', [
    { q: 'Il me faut votre grande barque.', a: `PAS: La Santa Pazienza. Elle est au sec depuis trois semaines, et elle y est bien.
Dans un registre que j'ai lu, elle est louée par des messieurs en gris. Et « perdue en mer ».
PAS: Louée, oui. Payée, non. Ils ont écrit qu'elle avait coulé, comme ça ils ne doivent rien.
PAS: Je la regarde tous les matins. Elle est très bien imitée.
*set moz_louee` },
    { q: 'Que s\'est-il passé, il y a trois semaines ?', a: `PAS: Ils avaient un plongeur. Un Livournais, épais comme une porte. Les épaves, les noyés, les mines de l'autre guerre, il avait tout vu.
PAS: Il est descendu à midi. À midi dix, il a tiré trois fois sur la corde.
PAS: On l'a remonté. Il pleurait dans son casque. Il voulait savoir où était la petite.
Quelle petite ?
*wait 500
PAS: Celle qui l'avait appelé papa.
*wait 500
Il a des enfants ?
PAS: Non.
*set moz_plongeur` },
    { q: 'Pourquoi personne ne pêche au milieu ?', a: `PAS: Allez là-bas et parlez, tout près de l'eau. Vous verrez.
Je verrai quoi ?
PAS: Ce que vous dites. En ronds.
PAS: Mon grand-père l'appelait « la conca ». La conque. Il disait : elle écoute, elle ne répète pas. C'était quelqu'un de bien élevé.
PAS: Depuis huit ans, elle répète.
*set moz_conca` },
    { q: 'Et il y a huit ans, que s\'est-il passé ?', if: () => F.moz_conca, a: `PAS: Un Anglais. Des cheveux partout, des lunettes, jamais deux fois la même chaussette. Il a fouillé sur l'île tout l'été 1931, avec la permission du vieux Whitaker.
Le professeur Vale.
PAS: Il avait sa fille avec lui. Neuf ans. Elle passait ses journées dans ma barque à compter les ronds. Elle jurait en sicilien mieux que mes fils.
Ils sont repartis ensemble ?
PAS: En août. Lui est revenu, après. Souvent. Toujours seul.
*wait 400
PAS: À la taverne, il demandait deux assiettes. Et il en rendait une propre.
PAS: Ces choses-là, on ne les demande pas.
*set moz_1931` },
    { q: 'Vous nous emmenez ?', if: () => F.moz_louee && !F.moz_accord, keep: 1, a: () => D(!F.moz_plongeur ? `PAS: Demandez-moi d'abord pourquoi elle est au sec. Les gens qui ne demandent pas, je ne les emmène pas. Ils demandent toujours trop tard.` : `PAS: Trois conditions. Je ne descends pas. Personne ne crie. Et si vous trouvez ce qui parle, vous ne me le racontez pas.
Et le prix ?
PAS: Faites-la taire. Mes fils vont pêcher à Trapani, maintenant. Ils disent que c'est à cause du poisson.
*set moz_accord
*sfx bois
PAS: Bon. Les rails sont secs, la cale est forcée, et la pompe fuit. À part ça, elle est prête.
*pts moz_accord 5`) },
    { q: 'Comment la met-on à l\'eau ?', if: () => F.moz_accord, keep: 1, a: `PAS: Du suif sur les rails. Il y en a un pot devant le chai. Ensuite, vous faites sauter la cale, sous la proue, avec une barre.
Et ensuite ?
PAS: Ensuite, on saute dedans. À trois. Pas à quatre. J'avais un cousin qui sautait à quatre.` },
    { q: 'Le casque du plongeur, où est-il ?', if: () => F.moz_plongeur && !F.moz_casquepris, a: `PAS: Chez ma sœur. Elle tient la taverne. Elle y a mis du basilic.
Je peux le prendre ?
PAS: Le basilic a besoin d'un pot. Ma sœur a besoin de son basilic. Et moi, professeur, j'ai besoin de ma sœur.
*set moz_basilicdit` },
    { q: 'Vous connaissez l\'homme en gris, là-bas ?', if: () => F.moz_sbivu, a: `PAS: Il est arrivé à deux heures. Il m'a demandé où on louait du poisson.
On n'en loue pas.
PAS: Je lui ai loué un seau.` },
    { q: 'Je vous laisse à votre filet.', end: 1 },
  ]);
}
async function mozLeila() {
  await tree('moz_lei', [
    { q: 'Que dit la pompe ?', if: () => !F.moz_pompe, a: `LEI: Qu'elle a été fermée par un homme en colère. Deux cylindres, un volant, des soupapes de bronze. Elle est anglaise, lourde et honnête.
LEI: Mais le cuir du piston gauche est cuit. En l'état, vous respirerez une fois sur deux.
C'est la cadence de mes étudiants, la veille des examens.
LEI: Il me faut une rondelle de cuir gras, épaisse, large comme une soucoupe. Sur ce port, je n'en ai vu qu'une, et elle est coincée sous une vis.` },
    { q: 'Vous croyez à l\'histoire du plongeur ?', if: () => F.moz_plongeur, a: `LEI: Je crois qu'un homme de cent kilos ne pleure pas pour une panne.
LEI: L'eau porte le son quatre fois plus vite que l'air. L'oreille ne sait plus d'où il vient. On croit que ça parle à l'intérieur de sa tête.
Donc il s'est parlé à lui-même.
LEI: Avec une voix de petite fille ? Alors il a raté sa vocation.` },
    { q: 'Vale vous a déjà parlé de sa fille ?', if: () => F.moz_1931, a: `*geste LEI 5
LEI: Une fois. J'ai demandé son âge. Il m'a répondu, et il est passé aux pieds de table.
LEI: J'ai travaillé quatorze mois avec lui. Je connais son avis sur la reine Victoria et sur le chou. Je n'ai jamais su comment elle s'appelait.
*wait 400
LEI: Le soir, quand je partais, il disait : « Rentrez, vous. On vous attend. »
LEI: Je croyais que c'était de la politesse.` },
    { q: 'Le nom de Whitaker vous dit quelque chose ?', a: `LEI: « Les Oiseaux de Tunisie », deux volumes verts. Mon père calait son établi avec. J'ai appris à lire dedans.
LEI: J'ai connu la fauvette de Rüppell avant de connaître Napoléon.
C'est lui qui a acheté l'île. Un marchand de vin qui a trouvé une ville en cherchant des canards.
LEI: Il est mort il y a trois ans. C'était dans le journal, page des oiseaux.` },
    { q: 'Ce monsieur pêche sans fil.', if: () => F.moz_sbivu, a: `LEI: J'ai vu. Et il tient son carnet dans l'autre sens que sa canne.
LEI: Vous voulez que je m'en occupe ?
Non. Tant qu'il nous prend pour des touristes, il réfléchira avant de téléphoner.
LEI: Il réfléchira longtemps. Il bouge les lèvres.` },
    { q: 'Des nouvelles de Tunis ?', if: () => F.aziz, a: () => D(F.aziz === 'famille' ? `LEI: Aziz a télégraphié. Sa mère et sa sœur sont à Kairouan, chez des cousins qui ont trois chiens et pas de téléphone.
LEI: Il a signé avec deux points de trop. Chez un opérateur, c'est de la tendresse.` : `LEI: Aziz ne répond pas. J'ai appelé la poste, la voisine, le café.
LEI: Vous avez votre preuve, Jones. Moi, j'ai un numéro qui sonne dans le vide.`) },
    { q: 'Je reviens.', end: 1, s: 'Je reviens. Ne descendez pas sans moi.' },
  ]);
}
async function mozPecheur() {
  F.moz_sbivu = 1;
  await tree('moz_sbi', [
    { q: 'Ça mord ?', a: `SBI: Ja, ja. Viel Fisch.
Beaucoup de poisson, dit-il. Le seau est vide. La canne n'a pas de fil.
SBI: Das ist eine moderne Angel.
Une canne moderne. Le poisson fait tout le travail.` },
    { q: 'Vous êtes ici en vacances ?', a: `SBI: Tourist. Schöne... Steine.
De belles pierres. Il tourne le dos à la seule ville phénicienne du pays.
SBI: Und Sie? Was machen Sie hier?
Il demande ce que je fais ici. Je lui dois une réponse. Laquelle ?`, do: async () => {
        const i = await choose(['Nous allons voir les flamants.', 'Nous allons plonger, voler un trésor phénicien et gâcher vos projets.']);
        if (i === 0) await D(`Les flamants roses. Au couchant, c'est inoubliable.
*geste SBI 3
SBI: Fla... min... gos.
Il l'épelle dans son carnet. Il aura au moins appris un mot aujourd'hui.
*set moz_flamants`);
        else await D(`Plonger, voler un trésor, gâcher vos projets. Et rentrer pour dîner.
*geste SBI 4
SBI: Ha! Ha, ha. Guter Witz!
La vérité est ce qu'on a trouvé de mieux pour ne pas être cru.
*set moz_verite`);
      } },
    { q: 'Bonne pêche.', end: 1 },
  ]);
}
/* la Santa Pazienza sur l'eau, entre les deux quais : elle s'en va vers la droite, avec nous trois debout derrière le bord ; la fonction rendue remet tout le monde à sa place */
function mozVogue() {
  if (presse()) return () => {}; const h = G.hero, { lei, pas } = G.room.actors, A = [lei, pas], S = A.map(a => ({ ...a })), h0 = [h.x, h.y, h.dir], g = G.tmpActors._bord = { c: 'G', img: 'ha_cote', id: '_bord', deco: 1 }, x0 = G.time;
  h.cache = 1; MOZB.large = 1; A.push(g); A.forEach((a, i) => Object.assign(a, { z: 11, h: [115, 118, 126][i], fixe: 1, noShadow: 1, manies: [], flip: !i }));
  const fin = mozBoucle(() => { const t = G.time - x0, x = MOZB.lx = 1925 + Math.min(230, t * 19), y = MOZB.ly = 646 + Math.sin(t * 1.5) * 1.3; A.forEach((a, i) => { a.x = x + [-4, -70, 34][i]; a.y = y - 32; }); h.x = x; h.y = 700; });
  return () => { fin(); MOZB.large = 0; delete G.tmpActors._bord; [lei, pas].forEach((a, i) => { for (const k of ['h', 'z', 'fixe', 'noShadow', 'manies', 'flip']) delete a[k]; Object.assign(a, S[i]); }); lei.parti = 1; h.cache = 0;[h.x, h.y, h.dir] = h0; };
}
async function mozLancer() {
  if (!F.moz_accord) return D('Cette barque a un propriétaire. Il est à trois mètres, et il fait très bien semblant de ne pas me voir. C\'est à lui qu\'il faut parler.');
  const M = []; if (!F.moz_rails) M.push('les rails sont secs'); if (!F.moz_pompe) M.push('la pompe fuit'); if (!has('moz_casque')) M.push('je n\'ai rien à me mettre sur la tête'); if (!has('moz_barre')) M.push('il me faut un levier pour la cale');
  if (M.length) return D(`Pas encore. ${Maj(M.join(', '))}.`);
  /* Leïla passe derrière la maison et monte par l'arrière ; Indy pèse de profil sur la barre, le bout plat sous la cale ; la barque part avec elle */
  const h = G.hero, vu = !presse(), lei = G.room.actors.lei, la = { ...lei }, coque = G.room.props.santa_glisse; let leve = 0, rot = -59; if (vu) { feuille('hero_touche_g'); F.moz_glisse = 1; }
  const arret = mozBoucle(() => { const f = coque.fx || {}; if (lei.z === 1.5) { lei.x = 1040 + valeurFx(f.dx, 'dx'); if (f.dy) lei.y = 526 + valeurFx(f.dy, 'dy'); } if (!leve || h.walk) return mozPorteBarre(); h.dir = 'l'; h.pose = 'touche'; h.tpose = G.time; h.x = 1337 + (rot + 59) * 2; mozTient(1166, 690, rot, depthH(h.y), .5); });
  const pese = async () => { if (!vu) return; sfx('bois'); shake(7); await mozJoue(260, u => { rot = -59 + 8 * doux(u); }); await wait(140); await mozJoue(300, u => { rot = -51 - 8 * doux(u); }); };
  if (vu) cadreVers(cadreGros(1130, 610, 1.4), 900); await Promise.all([walkTo(1337, 790, 'l', true), wait(1300).then(() => vers('PAS', 893, 812)).then(() => { const p = G.room.actors.pas; if (vu) { p.fixe = 1; p.flip = false; } }), vu && suit(lei, [...route(lei, 905, 800), [872, 690], [782, 686]], { vite: 1 }).then(async () => {
    lei.cache = 1; await wait(350); Object.assign(lei, { x: 1040, y: 640, h: 234, z: 1.5, fixe: 1, flip: false, noShadow: 1, cache: 0 }); await mozJoue(380, u => { lei.y = 640 - 114 * doux(u); }); })]);
  if (!vu) Object.assign(lei, { x: 1040, y: 526, h: 234, z: 1.5, fixe: 1, noShadow: 1 });
  await D('LEI: Je suis à bord ! La pompe aussi !'); leve = 1;
  await D('La barre sous la cale. Un...'); await pese(); await D('PAS: Deux...'); await pese();
  await Promise.all([D('Elle n\'attend pas trois. La Santa Pazienza réfléchit, craque, et part d\'un bloc.'), vu && (async () => {
    await wait(2600); sfx('bois'); shake(10); mozJoue(300, u => { rot = -59 + 9 * doux(u); }); await anime('santa_glisse', { dx: 22, dy: 8 }, 350); await wait(900);
    sfx('bois'); shake(16); poussiere(1166, 694); leve = 0; h.pose = null; const recul = walkTo(1392, 806, 'l', true); await wait(150); poussiere(975, 692); await anime('santa_glisse', { dx: 100, dy: 35 }, 900); await recul; await wait(250); })()]);
  await D('*noir'); arret(); if (!vu) { h.x = 1500; h.y = 850; } F.moz_glisse = 0; delete coque.fx; for (const k of ['h', 'z', 'fixe', 'noShadow']) delete lei[k]; Object.assign(lei, la, { cache: 0, parti: 0 });
  await D('PAS: Sautez ! Sautez, sautez, sautez !\n*sfx zip\n*sfx splash\n*wait 300'); if (vu) await loadAll(['pr_moz_large', 'pr_moz_largeav']); const vogue = mozVogue(); if (vu) cadreVers(cadreGros(1980, 640, 1.6), 1);
  await D('*jour\n*wait 500\n*geste SBI 5\n*wait 500\n*set moz_plie\n*sfx step'); await Promise.all([D('*sort SBI taverne vite'), D('Derrière nous, le touriste replie sa canne et court vers le téléphone de la taverne.')]); await D('LEI: Il court bien, pour un pêcheur.\n*wait 300\n*noir\n*pts moz_lance 10'); vogue(); F.moz_parti = 1;
  lose('moz_suif', 'moz_pot'); await go('eau_barque', 'def');
}

/* ================= LA BARQUE ================= */
/* les sons font des ronds : ceux de la personne qui parle, et ceux de la phrase que la lagune repete (deux, puis quatre) */
const MOZ_RYTHME = [0, .32, 1.15, 1.7, 2.25, 2.95];
function mozRonds(c) {
  const h = G.hero, hh = depthH(h.y), rond1 = (x, y, a, m) => { if (a < 0 || a > 2.8) return; const u = a / 2.8, r = 10 + m * u; c.globalAlpha = .75 * (1 - u) * Math.min(1, a * 6); c.beginPath(); c.ellipse(x, y, r, r * .15, 0, 0, 7); c.stroke(); };
  const ici = F.moz_place ? [540, 500, 470] : [360, 420, 215];   // une fois au-dessus, les ronds sortent de sous la barque
  c.save(); c.beginPath(); c.rect(96, 316, 674, 176); c.rect(h.x - hh * .17, h.y - hh * 1.02, hh * .34, hh * 1.02); c.clip('evenodd'); c.strokeStyle = '#ffe9c4'; c.lineWidth = 3;
  if (G.talk) { const a = G.time - G.talk.t0; for (let i = 0; i < 9; i++) rond1(690, 446, a - i * .4, 84); } else if (!F.moz_disque && !G.busy) { const u = G.time % 8.6; for (const d of MOZ_RYTHME) rond1(ici[0], ici[1], u - d, ici[2]); }
  if (mozOnde && !F.moz_place) mozGrandRond(c, G.time - mozOnde); if (mozTrou) mozSpirale(c, G.time - mozTrou);
  c.restore(); c.globalAlpha = 1;
}
/* le bruit franc : un rond immense, qui se casse sur un mur qu'on ne voit pas. Puis la lagune qui se creuse, au retour */
let mozOnde = 0, mozTrou = 0, mozTete = 0;
const MOZ_MUR = [[214, 438], [214, 424], [262, 424], [262, 408], [342, 408], [342, 416], [402, 416], [402, 402], [474, 402], [474, 426], [508, 426], [508, 440]];
function mozGrandRond(c, a) {
  if (a > 9) return; c.lineWidth = 4;
  for (const [d, k] of [[0, 1], [.35, .6], [.8, .35]]) { const u = a - d; if (u < 0 || u > 3.4) continue; const r = 20 + 250 * u; c.save(); c.beginPath(); c.rect(0, 0, 1920, 1080); c.rect(196, 388, 330, 66); c.clip('evenodd'); c.globalAlpha = .9 * k * (1 - u / 3.4); c.beginPath(); c.ellipse(690, 446, r, r * .15, 0, 0, 7); c.stroke(); c.restore(); }
  const v = Math.min(1, Math.max(0, (a - .9) / 1.1)), w = Math.min(1, Math.max(0, (9 - a) / 1.5)); if (!v) return; const n = MOZ_MUR.length - 1, m = Math.max(1, Math.ceil(n * v));
  for (const [dy, al] of [[0, .95], [9, .45], [17, .2]]) { c.globalAlpha = al * w * (.8 + .2 * Math.sin(a * 5 + dy)); c.beginPath(); for (let i = 0; i <= m; i++) { const [x, y] = MOZ_MUR[n - i]; i ? c.lineTo(x, y + dy) : c.moveTo(x, y + dy); } c.stroke(); }
}
function mozSpirale(c, a) { if (a > 5) return; const f = Math.min(1, a / .8) * Math.min(1, (5 - a) / 1.2); c.lineWidth = 4; for (let i = 0; i < 6; i++) { const u = 1 - ((a * .55 + i / 6) % 1), r = 24 + 210 * u; c.globalAlpha = f * .85 * (1 - u) * Math.min(1, u * 5); c.beginPath(); c.ellipse(430, 462 + 10 * (1 - u), r, r * .17, 0, a * 2 + i, a * 2 + i + 5.2); c.stroke(); } }
R('eau_barque', {
  ch: 10, depart: 'echelle', name: 'Le pont de la Santa Pazienza', bg: 'bg_eau_barque', amb: 'lagune', music: 'lagune', sc: [770, 470, 1000, 640],
  walk: [[135, 790], [690, 780], [700, 796], [1195, 796], [1210, 780], [1860, 780], [1890, 860], [1890, 1035], [140, 1035], [128, 900]],
  obs: [pave(700, 740, 1192, 784)],
  fg: [{ z: 2000, p: [[0, 0], [560, 0], [400, 22], [108, 282], [92, 505], [80, 582], [110, 598], [106, 650], [92, 690], [90, 898], [112, 932], [112, 1080], [0, 1080]], t: [[[162, 62], [294, 38], [116, 178]]] }, { z: 2000, p: [[1745, 0], [1920, 0], [1920, 762], [1895, 720], [1885, 600], [1862, 440], [1836, 300], [1798, 225], [1757, 130], [1788, 45]] }],
  entry: { def: [1180, 880, 'l'], eau_fond: [1650, 830, 'l'] }, draw: c => { if (mozTete) mozCasque(c, 1); },
  async first() {
    await D(`*wait 500
PAS: À partir d'ici, on parle bas.
LEI: Pourquoi ?
PAS: Regardez l'eau.
*wait 500
Un rond se forme contre la coque. Puis un autre. Un pour chaque mot.
LEI: C'est nous. L'eau dessine nos voix. Avec si peu de fond et si peu de vent, elle vibre comme une peau de tambour.
Vous avez une explication pour tout ?
LEI: Pour tout ce qui fait du bruit. Taisons-nous, et les ronds s'arrêtent.
*wait 1600
*sfx goutte
*wait 1400
LEI: Jones.
Oui ?
LEI: Nous nous sommes tus.
Oui.
LEI: Alors qui parle ?`);
  },
  async enter() {
    mozTete = 0; mozOnde = 0; mozTrou = 0; const A = G.room.actors; A.lei.x = F.moz_pont === 3 ? 1470 : 1360; [A.pas.x, A.pas.y, A.pas.flip] = F.moz_pont === 3 ? [480, 850, false] : F.moz_pont === 1 ? [770, 862, true] : [640, 850, false];   // il y a cinq hommes assis entre eux, ou un homme sur le tuyau
    if (F.moz_sorti && !F.moz_retour) return mozRetour();
    if (G.s.last === 'eau_fond' && !F.moz_remonte) { F.moz_remonte = 1; await D(`LEI: Alors ?
Une ville. Entière. Avec des rues.
*wait 400
LEI: Et vous êtes remonté pour me le dire ?
Je n'aime pas visiter seul.`); }
  },
  actors: {
    lei: { c: 'LEI', x: 1360, y: 850, flip: true, manies: [7], talk: () => mozLeila2(), look: () => D(F.moz_sorti ? 'Elle a les mains à vif d\'avoir tourné ce volant. Si je lui en parle, elle dira que c\'est la rouille.' : 'Un casque sur une oreille, l\'autre au vent. Elle a descendu un micro dans la lagune, à l\'intérieur d\'un pot de confiture.'), pensee: 'Parler à Leïla, tout bas|Regarder Leïla écouter', on: { moz_barre: 'LEI: Pas sur la pompe.', moz_casque: 'LEI: Mettez-le près de l\'échelle. Et votre chapeau, vous le laissez ici.\nNon.\nLEI: Il va dans le casque ?\nIl a ses habitudes.', moz_dessin: 'LEI: La tour de Galata. J\'y suis montée avec mon père. La petite l\'a dessinée avec un sourire. C\'est exactement ça.', moz_plan: () => mozPlan(), disque: 'LEI: Éloignez-le de la pompe. S\'il garde tout, il n\'a pas besoin de mes jurons.', boite: 'LEI: Sainte-Croix, modèle à douze lames. Il en manque une treizième, ou alors le graveur ne savait pas finir.', '*': 'LEI: Plus tard. J\'écoute.' } },
    pas: { c: 'PAS', x: 640, y: 850, manies: [], pose: () => F.moz_sorti ? null : 6, get parle() { return F.moz_sorti ? undefined : [6]; }, talk: () => mozPasseur2(), look: 'Il pousse la barque avec une rame, sans une éclaboussure. Quarante ans qu\'il s\'excuse auprès de cette lagune.', pensee: 'Parler au passeur, tout bas|Regarder le passeur', on: { disque: 'PAS: Non. Ne me le montrez pas. C\'était la troisième condition.', boite: 'PAS: Elle l\'avait dans sa poche, tout l\'été. Elle disait que c\'était pour les poissons.', '*': 'PAS: Posez ça doucement.' } },
    s1: { c: 'SBI', x: 1190, y: 900, deco: 1, look: 0, if: () => F.moz_pont === 1 }, s2: { c: 'SBR', x: 990, y: 945, deco: 1, look: 0, if: () => F.moz_pont === 1 }, s3: { c: 'SBT', x: 470, y: 884, deco: 1, look: 0, if: () => F.moz_pont === 1 },   // les trois hommes restés sur le pont, si on a cassé la vitre
  },
  props: {
    ondes: mozDessin(-1, c => mozRonds(c)),   // les ronds se dessinent sur l'eau, derrière les gens et le bastingage
    remous: mozDessin(-.5, c => mozRemous(c), () => MOZB.mer), casquemer: { img: 'pr_moz_tete', get x() { return (MOZB.mer || MOZMER).c; }, get y() { const m = MOZB.mer || MOZMER; return m.y + 50 - 34 * m.k + Math.sin(G.time * 2 + 1) * 3; }, h: 42, z: -2, ombre: 0, clip: [[1200, 300], [1534, 300], [1534, 487], [1200, 487]], if: () => MOZB.mer },
    sansflot: { img: 'pr_moz_sansflot', x: 382, y: 500, h: 156, z: -3, ombre: 0, if: () => F.moz_place },   // on a avancé jusqu'au milieu : les flotteurs sont autour de nous, plus devant
    vedette: { img: 'pr_sel_vedette', x: 430, y: 462, h: 105, z: -2, ombre: 0, clip: [[96, 300], [770, 300], [770, 462], [96, 462]], if: () => F.moz_pont === 1 && !F.moz_coule },
    epave: { img: 'pr_moz_epave', x: 430, y: 468, h: 36, z: -2, ombre: 0, clip: [[96, 300], [770, 300], [770, 468], [96, 468]], if: () => F.moz_pont === 1 && F.moz_coule || F.moz_pont >= 2 },
    captifs: { img: 'pr_moz_captifs', x: 990, y: 935, h: 400, ombre: 0, if: () => F.moz_pont === 3, n: 'les cinq hommes en gris', at: [1400, 905, 'l'], look: 'Cinq hommes, un filet et une flaque. Ils sont assis par ordre de taille. Je ne sais pas qui le leur a demandé.', pensee: 'Compter la pêche du jour' },
    bocal: { img: 'pr_moz_bocal', x: 1455, y: 512, h: 74, n: 'le pot de confiture', if: () => !F.moz_sorti, at: [1470, 812, 'b'], look: 'Confiture de figues, Tunis. Un micro à la place des figues, et de la cire partout. Je ne connais personne d\'autre qui voyage avec ça.', use: () => D(`*pose pense
LEI: Tenez. Une oreille chacun.
*sfx souffle
*wait 900
Un ronflement. Des crevettes. Et derrière, très loin, quelque chose qui a la forme d'une voix. Comme quand on parle dans la chambre d'à côté.
LEI: Vous avez reconnu un mot ?
Non.
LEI: Moi non plus. J'ai reconnu la question. Ça monte, à la fin.
*set moz_question`), pensee: { use: 'Écouter la lagune avec Leïla > Écouter encore', look: 'Regarder ce drôle de bocal' } } },
  hs: {
    ronds: { n: 'les ronds dans l\'eau', p: [[140, 384], [440, 380], [600, 396], [560, 432], [360, 452], [140, 458]], pri: .5, look: () => mozCompte(), at: [420, 822, 'b'], on: { fouet: () => mozSonde(1), moz_barre: () => mozSonde(0) }, pensee: 'Compter les ronds > Recompter les ronds' },
    flotteurs: { n: 'les flotteurs de liège', if: () => !F.moz_place, p: [[100, 368], [420, 370], [620, 388], [632, 410], [560, 436], [300, 470], [100, 482], [100, 455], [300, 448], [560, 420], [590, 400], [400, 380], [100, 382]], look: 'Des flotteurs neufs, posés en rond. Les hommes en gris ont entouré l\'endroit, comme un professeur entoure une faute.' },
    soleil: { n: 'le soleil', r: [415, 280, 62, 32], look: () => D(F.moz_sorti ? 'Il n\'a pas bougé. Je le regarde, il me regarde. L\'un de nous deux ment.' : 'Il touche l\'eau. Dans dix minutes, il sera couché, et nous serons trois personnes dans le noir au-dessus de quelque chose qui parle.') },
    ile: { n: 'l\'île de Mozia', r: [1205, 208, 640, 100], look: tour('Mozia. Des vignes, la maison de Whitaker, et dessous, une ville entière. Il y avait des immeubles de six étages, d\'après Diodore. On s\'est battu dans les escaliers.', 'Les survivants ont fondé Marsala. Les autres sont encore là.') },
    large: { n: 'les îlots', r: [165, 286, 585, 24], look: 'Des cailloux avec un phare. Le gardien doit trouver que la lagune est mal fréquentée, ce soir.' },
    chaussee: { n: 'l\'eau, vers l\'île', p: [[1410, 320], [1530, 320], [1530, 480], [1410, 480]], look: 'Il y a une route, là-dessous. Une vraie, pavée, à un mètre de fond. Les Phéniciens roulaient de l\'île au rivage. Les charrettes des vignerons la prennent encore. Vu d\'ici, les bœufs marchent sur l\'eau.' },
    pompe: { n: 'la pompe à plongeur', r: [765, 190, 295, 450], at: [900, 822, 'b'], look: 'Deux cylindres de laiton, une plaque de Londres, un cuir de Marsala. Je vais confier mes poumons à une entente franco-anglo-sicilienne.', use: 'LEI: On ne touche pas ! Vous respirez, je pompe. Si on mélange, on se noie.', pensee: { use: 'Essayer la pompe', look: 'Examiner la pompe' } },
    volant: { n: 'le volant', p: [[1040, 280], [1130, 262], [1205, 330], [1205, 450], [1270, 440], [1400, 440], [1405, 478], [1270, 482], [1200, 540], [1120, 612], [1080, 600]], at: [1240, 822, 'b'], look: 'Trente tours à la minute. Leïla a calculé qu\'elle tiendrait une heure. Elle a ajouté : « avec vous au bout, cinquante minutes ».', use: () => D(F.moz_sorti ? 'C\'est fini. Il peut se reposer. Elle aussi.' : '*pose tire\n*sfx soufflet\nTrois tours, et j\'ai déjà mal à l\'épaule. Je vais être très poli avec Leïla.'), pensee: { use: 'Tourner le volant pour voir', look: 'Regarder le volant' } },
    tuyau: { n: 'le tuyau d\'air', r: [662, 460, 140, 272], at: [650, 806, 'r'], look: 'Trente mètres de caoutchouc, de la pompe à mon casque. Si quelqu\'un marche dessus, je serai le premier averti.' },
    echelle: { n: 'l\'échelle de cuivre', p: [[1530, 500], [1540, 370], [1590, 365], [1610, 520], [1690, 520], [1705, 370], [1755, 365], [1790, 730], [1590, 730]], at: [1650, 806, 'b'], look: 'Trois barreaux au-dessus de l\'eau. Combien au-dessous, personne n\'a voulu me le dire.', use: () => mozPlonger(), pensee: { use: 'Descendre dans la lagune > Prendre l\'échelle', look: 'Regarder où descend l\'échelle' } },
    bord: { n: 'le bastingage', p: [[110, 520], [690, 502], [690, 690], [110, 705]], at: [280, 820, 'b'], look: 'Du chêne et du goudron. Frappé un peu fort, il doit s\'entendre jusqu\'en Tunisie.', on: { moz_barre: () => mozSonde(0) } },
    cordages: { n: 'les cordages et le filet', p: [[1760, 60], [1920, 0], [1920, 740], [1880, 560], [1840, 300]], look: 'Du chanvre et un filet à mailles larges. Il laisse passer les petits. Le passeur dit que la lagune fait pareil.' },
    pont: { n: 'le pont', r: [1350, 900, 420, 130], look: 'Des traces de semelles de plomb, sèches depuis trois semaines. Elles vont de l\'échelle jusqu\'au mât. Elles ne marchent pas droit.' },
  },
});
async function mozCompte() {
  if (F.moz_disque) return D('Plus rien. De l\'eau, et le soir dessus.');
  if (F.moz_compte) return D('Deux, puis quatre. Toutes les huit secondes. Je me surprends à attendre le suivant.');
  F.moz_compte = 1; await D(`Ils naissent au milieu des flotteurs. Personne n'a rien jeté.
Un, deux. Très serrés.
*wait 600
Un, deux, trois, quatre. Plus lents.
*wait 700
Et plus rien. Huit secondes. Et ça recommence, exactement pareil.
*geste LEI 7
LEI: Deux, puis quatre. Je l'écris. Ce n'est pas une machine : le quatrième tombe toujours un peu.
Comme une phrase.
LEI: Comme quelqu'un qui a déjà posé la question hier.
*pts moz_compte 10`);
}
async function mozSonde(fouet) {
  if (F.moz_place) return D('Je sais où descendre. Inutile de réveiller le reste.');
  await D(`${fouet ? 'PAS: Qu\'est-ce que vous... Non !' : '*sfx metal\nPAS: Vous avez promis !'}
Un seul bruit. Un gros.
*walk 800 902 l`); mozOnde = G.time; await D(`*wait 900
Un rond immense, parfait. Il s'élargit, il passe sous la barque, il file vers l'île.
*gros 400 420 1.8 700
Sauf là. Entre les flotteurs, il se casse. Il contourne quelque chose, avec des angles droits.
LEI: Il y a un mur sous l'eau.
*large
PAS: Il y a un mètre de fond, partout.
LEI: Et là ?
*wait 400
PAS: Là, mon grand-père a descendu une corde, une fois. Il a remonté la corde, et il n'a jamais dit combien.
*noir
*sfx eau
*wait 500
*sfx splash
*set moz_place
*jour
PAS: Voilà. Nous sommes dessus. Dépêchez-vous.
*pts moz_place 10`);
}
async function mozLeila2() {
  if (F.moz_sorti) return tree('moz_lei3', [
    { q: 'Il y avait autre chose dans le coffre.', if: () => !F.moz_plan, a: () => mozPlan() },
    { q: 'Vos mains.', a: `LEI: C'est la rouille.
Il n'y a pas de rouille sur du laiton.
LEI: Alors c'est le laiton. Vous respiriez, oui ou non ?
*wait 300
Oui. Merci.
LEI: De rien. Une fois, vous avez oublié de souffler pendant quarante secondes. Ne refaites jamais ça.` },
    { q: 'C\'est sa fille. La petite de 1931.', a: `LEI: J'avais compris. Deux, puis quatre.
LEI: Elle est grande, maintenant. Elle a dix-sept ans. Elle doit lui répondre en levant les yeux au ciel.
*wait 500
LEI: C'est ce que je me dis. Ne me dites pas autre chose ce soir, vous voulez bien ?` },
    { q: 'Reposez-vous.', end: 1 },
  ]);
  await tree('moz_lei2', [
    { q: 'Qui parle, d\'après vous ?', a: `LEI: Personne. Il y a un creux là-dessous, avec un écho qui ne s'use pas. Quelqu'un a dit quelque chose, une fois, et ça tourne depuis.
Ça tourne combien de temps, un écho ?
LEI: Dans une cathédrale, douze secondes.
Et ici ?
*wait 400
LEI: Demandez-moi ça quand il fera jour.` },
    { q: 'Quels signaux, sur le tuyau ?', a: `LEI: Un coup : tout va bien. Deux : plus d'air. Trois : je vous remonte.
Et quatre ?
LEI: Quatre, c'est vous qui faites de l'esprit. J'ai prévu de ne pas répondre.
*set moz_signaux` },
    { q: 'Vous avez peur ?', a: `LEI: Oui.
*wait 400
Je m'attendais à une plaisanterie.
LEI: Moi aussi. Elle n'est pas venue.` },
    { k: 'oreille', q: 'En bas, il y a une porte avec une oreille.', if: () => F.moz_oreille && !F.moz_porte, a: `LEI: Une oreille ? Usée ou neuve ?
Usée. Par des cercles. Deux serrés, puis quatre plus larges.
*wait 400
LEI: Jones. Nous regardons cette phrase depuis tout à l'heure, en ronds.
LEI: Elle ne connaît que celle-là. Dites-la-lui. Avec quelque chose de lourd, l'eau fera le reste.` },
    { k: 3, q: 'J\'y vais.', end: 1, s: 'J\'y vais bientôt. Gardez une main sur le volant.' },
  ]);
}
async function mozPasseur2() {
  if (F.moz_sorti) return tree('moz_pas3', [
    { q: 'Elle s\'est arrêtée.', a: `PAS: J'ai vu. Pas un rond.
*wait 600
PAS: Elle est partie ?
Elle est là-dedans.
*wait 700
Il retire son bonnet. Il regarde ma sacoche comme on regarde une porte de chambre.
PAS: Elle s'appelle Rose. Elle me volait mes olives.
PAS: Ramenez-la chez elle, professeur. Elle l'a assez demandé.
*set moz_rose
*pts moz_rose 5` },
    { q: 'Vos fils vont pouvoir revenir pêcher.', if: () => F.moz_rose, a: `PAS: Ils ne reviendront pas. À Trapani, il y a un cinéma.
PAS: Mais je leur dirai qu'ils pourraient.` },
    { q: 'Ramenez-nous à terre.', if: () => F.moz_plan && F.moz_rose, a: () => mozFin(), end: 1 },
    { q: 'Encore un instant.', end: 1 },
  ]);
  await tree('moz_pas2', [
    { q: 'Il y a vraiment un mètre partout ?', a: `PAS: Partout. On peut traverser à pied, avec un âne et un parapluie.
PAS: Sauf au milieu. Là, il faut un très grand âne.` },
    { q: 'La petite fille venait ici ?', if: () => F.moz_1931, a: `PAS: Tous les jours. Elle disait un mot, elle comptait. Elle disait un gros mot, elle comptait aussi. Elle a établi que « couillon » faisait deux ronds.
PAS: Le dernier soir, elle en avait assez. Elle voulait rentrer. Son père était en bas, dans le trou, avec sa lampe. Il ne remontait pas.
PAS: Alors elle s'est penchée, et elle l'a appelé.
*wait 700
PAS: C'est tout. Il est remonté, ils sont partis. Je ne sais pas pourquoi je vous raconte ça.` },
    { q: 'Un conseil, avant que je descende ?', a: `PAS: Si elle vous parle, ne répondez pas.
Pourquoi ?
PAS: Parce qu'après, elle attend.
*set moz_conseil` },
    { q: 'Je n\'ai plus de questions.', end: 1 },
  ]);
}
async function mozCoiffe() { await D('*walk 1610 818 l\n*pose chapeau\n*wait 520\n*sfx metal'); mozTete = 1; G.hero.pose = null; }   // le casque se met sur le pont, devant tout le monde
async function mozPlonger() {
  if (F.moz_sorti) return D('J\'y ai déjà laissé une heure. Je ne sais toujours pas laquelle.');
  if (!F.moz_compte) return D(`LEI: Attendez. Avant de descendre, regardez ces ronds. Comptez-les.
Pourquoi ?
LEI: J'aime savoir à qui je parle avant d'entrer chez lui.`);
  if (!F.moz_place) return D('Descendre, oui. Mais où ? Il y a deux mille hectares, et ils se ressemblent. Leur rond dit qu\'il y a quelque chose. Le mien pourrait me dire quoi. Il faudrait un bruit franc, au-dessus des flotteurs.');
  if (G.s.seen['room:eau_fond']) { await mozCoiffe(); await D('LEI: Le casque. Bien droit. Un coup, tout va bien. Je n\'ai pas changé le code.\n*sfx soufflet\n*noir\n*sfx splash'); return go('eau_fond', 'def'); }
  lose('moz_casque'); await mozCoiffe(); await D(`LEI: Le casque. Bien droit. Il n'a pas de fond : c'est l'air qui retient l'eau. Si vous vous penchez, vous buvez.
Et si je tombe ?
LEI: Vous buvez davantage.
${F.moz_signaux ? '' : 'LEI: Un coup sur le tuyau : tout va bien. Trois : je vous remonte. Ne plaisantez pas avec le trois.\n'}J'ai connu un pirate qui retenait sa respiration dix minutes. Moi, j'ai Leïla.
${F.moz_conseil ? '' : 'PAS: Professeur. Si elle vous parle, ne répondez pas.\nPourquoi ?\nPAS: Parce qu\'après, elle attend.\n'}*wait 500
*sfx soufflet
*noir
*sfx splash
*pts moz_plonge 5`);
  await go('eau_fond', 'def');
}

/* ================= LE FOND ================= */
const MOZ_ROND = [[2479, 528], [2475, 545], [2468, 561], [2458, 575], [2447, 588], [2435, 596], [2362, 602], [2355, 612], [2342, 611], [2327, 604], [2314, 595], [2302, 583], [2293, 570], [2285, 555], [2280, 539], [2277, 522], [2277, 505], [2279, 488], [2283, 471], [2290, 455], [2300, 441], [2311, 428], [2324, 418], [2338, 409], [2353, 403], [2369, 399], [2385, 399], [2401, 400], [2416, 405], [2431, 412], [2444, 421], [2456, 433], [2465, 446], [2473, 461], [2478, 477], [2481, 494], [2481, 511]];
/* le casque se dessine par-dessus la tete d'Indy, avec son tuyau et ses bulles */
function mozCasque(c, pont) {
  const h = G.hero; if (h.hidden) return; const hh = depthH(h.y), k = h.dir === 'l' ? -1 : 1, x = h.x + k * hh * .01, y = h.y - hh * .785, H1 = hh * .25, t = G.time, im = img('pr_moz_tete');
  c.save(); c.lineCap = 'round'; const X0 = h.x * .55 + 260, sw = Math.sin(t * .7) * 26, pris = !pont && !F.moz_tuyau; for (const [l, q] of [[hh * .042, '#120d0a'], [hh * .026, '#3b332c'], [hh * .008, 'rgba(200,220,210,.5)']]) { c.lineWidth = l; c.strokeStyle = q; c.beginPath(); c.moveTo(x - k * hh * .05, y - H1 * .86); if (pont) c.bezierCurveTo(x - k * hh * .5, y - hh * .2, x - 60, h.y + 34, 1290, h.y + 40), c.bezierCurveTo(1010, h.y + 60, 760, 880, 676, 736); else if (pris) c.bezierCurveTo(x - k * hh * .3, y - hh * .5, 520 + sw, 420, 262, 246), c.bezierCurveTo(214, 214, 250, 150, 300 + sw * .5, 120), c.bezierCurveTo(360, 80, 380, 40, 372, -20); else c.bezierCurveTo(x - k * hh * .3, y - hh * .75, X0 + 160 + sw, 330, X0 + sw * .4, -20); c.stroke(); }
  if (!pont) {
  c.strokeStyle = 'rgba(225,255,248,.8)'; for (let i = 0; i < 12; i++) { const u = (t * (.22 + hz(i) * .16) + hz(i, 2)) % 1, r = hh * (.008 + .016 * hz(i, 4)) * (1 + u); c.globalAlpha = (1 - u) * .85; c.lineWidth = 2; c.beginPath(); c.arc(x + (hz(i, 1) - .5) * hh * .24 + Math.sin(t * 3 + i) * 7, y - u * hh * 1.35, r, 0, 7); c.stroke(); } c.globalAlpha = 1; }
  c.translate(x, y); c.scale(k, 1); if (im.ok) { const w = H1 * im.width / im.height; c.drawImage(im, -w / 2, -H1, w, H1); } else {
    const r = H1 * .46, g = c.createRadialGradient(-r * .3, -H1 * .75, r * .1, 0, -H1 * .5, r * 1.3); g.addColorStop(0, '#f3c890'); g.addColorStop(.5, '#b8713a'); g.addColorStop(1, '#5a2c14'); c.lineJoin = 'round'; c.lineWidth = hh * .012; c.strokeStyle = '#1a0d06'; c.fillStyle = g; c.beginPath(); c.moveTo(-r * 1.05, 0); c.lineTo(-r * .82, -H1 * .3); c.arc(0, -H1 * .54, r * .95, Math.PI * .8, Math.PI * .2); c.lineTo(r * 1.05, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#d9a452'; c.beginPath(); c.ellipse(r * .42, -H1 * .54, r * .42, r * .5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = 'rgba(28,60,62,.92)'; c.beginPath(); c.ellipse(r * .44, -H1 * .54, r * .28, r * .36, 0, 0, 7); c.fill(); c.stroke(); c.strokeStyle = 'rgba(210,250,245,.8)'; c.beginPath(); c.arc(r * .42, -H1 * .54, r * .22, 3.6, 4.7); c.stroke();
  } c.restore();
}
R('eau_fond', {
  ch: 10, name: 'La ville noyée', bg: 'bg_eau_fond', sansManies: 1, amb: 'grotte', music: 'temple', sc: [780, 325, 1000, 500], noShadow: 0, draw: c => mozCasque(c),
  walk: [[215, 900], [340, 838], [700, 828], [840, 790], [1330, 752], [1820, 756], [1950, 792], [2300, 812], [2620, 816], [2660, 860], [2570, 925], [2290, 1010], [470, 1010], [360, 965], [230, 950]],
  obs: [rond(1486, 762, 66, 8)],
  fg: [{ z: 2000, p: [[0, 835], [92, 888], [140, 962], [205, 978], [290, 966], [330, 985], [345, 1015], [420, 1050], [446, 1080], [0, 1080]] }, { z: 2000, p: [[2863, 785], [2805, 838], [2745, 930], [2690, 972], [2600, 936], [2545, 942], [2505, 982], [2480, 1022], [2330, 1024], [2245, 1078], [2863, 1080]] }],
  entry: { def: [520, 900, 'r'], eau_grotte: [2230, 840, 'l'] },
  first: `*wait 500
*sfx souffle
Le passeur disait un mètre partout. J'ai compté neuf mètres d'échelle.
Et il fait clair. Là-haut, le soleil est couché. Ici, le fond garde le jour, comme un mur garde la chaleur.
*wait 500
Une ville. Whitaker l'a cherchée toute sa vie sous ses pieds. Elle avait glissé à côté.
*sfx metal
Un coup sur le tuyau. Tout va bien. Je réponds un coup. C'est vrai pour l'instant.`,
  props: {
    boyau: { img: 'pr_moz_boyau', x: 2380, y: 625, h: 240, ombre: 0, if: () => F.moz_porte },
    dalle: { img: 'pr_moz_dalle', x: 2380, y: 625, h: 240, z: 626, ombre: 0, if: () => F.moz_porte && !F.moz_roulee, clip: MOZ_ROND },   // elle roule dans l'épaisseur du mur : on ne la voit que dans le rond
    stele: { img: 'pr_moz_stele', x: 1486, y: 764, h: 176, n: 'la petite stèle', at: [1486, 808, 'b'], near: 1, look: () => D(`Deux images. À gauche, un homme verse son amphore dans les vagues.
À droite, le même homme. Il tend l'amphore, et ce sont les vagues qui versent.
On donne à la mer, et la mer rend. ${has('moz_notes') ? 'Voilà l\'amphore « à l\'œuvre », monsieur Whitaker. Elle veut dire : rendre.' : 'L\'amphore, ici, veut dire : rendre.'}
*set moz_stele`), pensee: 'Lire la petite stèle > Relire la stèle' },
    lampe: { img: 'pr_moz_lampe', x: 1130, y: 812, h: 48, n: 'la lampe du plongeur', at: [1130, 850, 'b'], look: tour('Une lampe étanche, neuve, tombée dans le sable. Le Livournais est venu jusqu\'ici.', 'Un peu plus loin, ses semelles de plomb. Il les a arrachées. Un scaphandrier qui jette ses plombs ne remonte pas : il s\'envole. Il faut avoir une très bonne raison.'), take: 'Elle est noyée. Et puis c\'est la sienne. Il voudra peut-être revenir la chercher, un jour, avec quelqu\'un.', geste: 'reach', pensee: { take: 'Ramasser la lampe', look: 'Regarder cette lampe abandonnée > Regarder autour de la lampe' } },
    poisson: { img: 'it_moz_poisson', x: 1770, y: 822, h: 40, n: 'ce qui brille dans le sable', if: () => !F.moz_poissonpris, at: [1740, 850, 'r'], geste: 'reach', look: 'Un poisson. En bronze. Il a de l\'allure, pour un poisson couché sur le flanc depuis vingt-cinq siècles.', take: () => D('Me baisser ? Avec ce casque, l\'air sort par en bas et l\'eau entre à sa place. Il faut l\'attraper en restant droit comme un évêque.'), on: { moz_barre: () => mozPoisson('Le crochet de la barre, sous le ventre. Doucement. On n\'effraie pas un poisson de cet âge.'), fouet: () => mozPoisson('Sous l\'eau, le fouet met trois secondes à claquer. Il a l\'air de réfléchir. Mais il arrive.') }, pensee: { take: 'Ramasser ce qui brille > Chercher à l\'attraper sans me pencher', look: 'Regarder ce qui brille' } },
  },
  hs: {
    ancre: { n: 'la grande ancre', p: [[330, 370], [400, 360], [520, 610], [600, 700], [610, 620], [590, 610], [640, 560], [690, 630], [660, 740], [560, 795], [340, 790], [230, 700], [205, 590], [350, 640], [460, 720], [380, 560]], at: [600, 850, 'b'], look: tour('Une ancre de fer, à peine plus vieille que mon grand-père. Elle est calée debout contre la muraille. Le moindre choc la fait bourdonner.', 'Elle donne une note grave, très longue. Sous l\'eau, toute la ville doit l\'entendre.'), use: 'Je donne un coup de poing dedans. J\'ai mal. Elle, elle fait « mmm ».', on: { moz_barre: () => mozFrapper(), fouet: 'Le cuir s\'enroule sans bruit. Il me faut du fer contre du fer.' }, pensee: { use: 'Cogner sur l\'ancre', look: 'Examiner l\'ancre > Écouter l\'ancre' } },
    chaine: { n: 'la chaîne de l\'ancre', p: [[180, 0], [270, 0], [290, 110], [340, 210], [400, 300], [390, 400], [330, 400], [270, 300], [225, 190], [175, 80]], at: [420, 862, 'l'], look: () => D(F.moz_tuyau ? 'Des maillons gros comme ma tête. Mon tuyau passe à côté, cette fois.' : 'Des maillons gros comme ma tête. Et entre deux maillons, mon tuyau d\'air. Il a voulu visiter.'), use: () => F.moz_tuyau ? D('Le tuyau est libre. Je ne vais pas lui redonner l\'idée.') : D('*pose mur\n*sfx metal\nDoucement. Ce qui passe là-dedans, c\'est moi.\n*set moz_tuyau\nVoilà. J\'ai de quoi marcher jusqu\'au bout de la rue.\n*pts moz_tuyau 5'), pensee: { use: 'Dégager le tuyau de la chaîne', look: 'Suivre la chaîne des yeux' } },
    muraille: { n: 'la muraille', p: [[80, 60], [180, 90], [240, 330], [250, 640], [180, 640], [0, 560], [0, 100]], look: 'Le rempart. Denys a comblé la lagune pour y pousser ses tours de siège. Six étages, sur roues. Deux mille ans plus tard, on a appelé ça le progrès.' },
    arche: { n: 'les arches', p: [[420, 230], [600, 270], [830, 380], [820, 640], [700, 660], [600, 660], [590, 450], [500, 420], [410, 350]], look: 'Des entrepôts. On y rangeait la pourpre. Pour teindre un manteau, il fallait dix mille coquillages, et des voisins sans odorat.' },
    colonnes: { n: 'la grande colonne', p: [[830, 190], [960, 170], [990, 220], [950, 260], [960, 610], [990, 750], [830, 750], [860, 600], [860, 250]], look: tour('Un chapiteau ionique. Dans une ville phénicienne. Ils ont fait la guerre aux Grecs pendant deux siècles, et entre deux batailles, ils leur empruntaient leurs architectes.', 'Des moules dessus. Elles ont choisi la plus belle.') },
    rangee: { n: 'la rangée de colonnes', p: [[1040, 320], [1150, 320], [1150, 640], [1450, 600], [1450, 690], [1160, 740], [1050, 730]], look: 'Elles rapetissent vers le fond, exactement comme dans les livres. C\'est la première fois que je visite une perspective à pied.' },
    acropole: { n: 'la ville haute', p: [[1220, 340], [1520, 290], [1650, 170], [1810, 170], [1850, 250], [1990, 300], [1980, 400], [1720, 470], [1500, 500], [1260, 430]], look: tour('Des rues, des terrasses, un temple tout en haut. Quinze mille personnes. On s\'attend à voir s\'allumer une fenêtre.', 'J\'ai regardé trop longtemps. J\'ai cru qu\'une fenêtre s\'allumait.') },
    surface: { n: 'la surface', r: [560, 0, 1000, 90], at: [720, 860, 'b'], son: 'eau', exit: () => mozSurface(), pensee: 'Me faire remonter par Leïla|Vérifier que la surface est toujours là', look: 'Vue d\'ici, la mer est un plafond. L\'ombre de la barque est là-bas, toute petite. Au bout, il y a une femme qui tourne un volant.' },
    rayons: { n: 'la lumière', p: [[400, 90], [900, 90], [1300, 330], [1150, 330], [700, 300], [560, 210]], look: 'Des rayons obliques, de la lumière de midi. Il est huit heures vingt du soir. Je ne vais pas me mettre à discuter avec la lumière.' },
    temple: { n: 'le temple penché', p: [[2025, 280], [2330, 60], [2700, 30], [2715, 110], [2650, 200], [2500, 230], [2200, 340], [2060, 370]], look: 'Il a glissé d\'un bloc, comme un homme qui s\'endort à table. Tout penche, et rien n\'est tombé.' },
    porte: { n: () => F.moz_porte ? 'l\'entrée du temple' : 'la dalle ronde', p: [[2170, 420], [2400, 380], [2500, 420], [2520, 540], [2330, 600], [2160, 640]], at: [2230, 836, 'b'], near: 1, look: () => D(F.moz_porte ? 'La dalle a roulé dans le mur. Derrière, un boyau qui monte.' : `Une dalle ronde. Pas de serrure, pas de poignée. Au centre, une oreille gravée.
L'oreille est usée par des cercles. Deux très rapprochés, puis quatre plus larges. La pierre a pris la forme de ce qu'elle entend.
*set moz_oreille`), exit: async () => {
      if (!F.moz_tuyau) { await D('*sfx metal\n*pose shock\nLe tuyau se tend et me retient par la tête. Il s\'est pris dans la chaîne de l\'ancre, à l\'autre bout de la rue.'); return null; }
      if (!F.moz_porte) { await D(F.moz_oreille ? 'La porte écoute. Il faut lui dire quelque chose, et assez fort pour toute la ville.' : 'Fermée par une dalle ronde. Je pousse. Rien. Il faudrait la regarder de plus près.'); return null; }
      return 'eau_grotte';
    }, son: 'eau', pensee: 'Entrer dans le temple|Examiner l\'entrée du temple' },
    marches: { n: 'les marches', p: [[1840, 730], [2080, 650], [2450, 580], [2600, 640], [2500, 770], [1950, 760]], look: 'Usées au milieu. On montait beaucoup, ici. On venait parler à quelque chose qui écoutait, et ça devait faire du bien.' },
    sable: { n: 'le sable', r: [1230, 860, 420, 130], look: 'Des rides régulières. Ce n\'est pas le courant, il n\'y en a pas. Deux rides serrées, quatre espacées. Toute la rue est plissée par la même phrase.' },
    algues: { n: 'les algues', p: [[2760, 0], [2863, 0], [2863, 700], [2760, 860], [2680, 900], [2740, 700], [2790, 450]], look: 'Des posidonies. Elles ondulent toutes ensemble. Sans courant. Je vais regarder autre chose.' },
  },
});
async function mozSurface() {
  await D(F.moz_remonte ? '*pose mur_haut\n*sfx metal\n*wait 200\n*sfx metal\n*wait 200\n*sfx metal\nTrois coups sur le tuyau. Elle me hisse sans poser de question. Elle les garde pour là-haut.' : `*pose mur_haut
*sfx metal
*wait 200
*sfx metal
*wait 200
*sfx metal
Trois coups sur le tuyau. Trois : je remonte.
*sfx eau
Mes pieds quittent la rue. J'ai déjà quitté des villes plus vite, mais rarement par le plafond.`);
  return 'eau_barque';
}
async function mozPoisson(t) { await D(`*sfx eau
${t}
*set moz_poissonpris
*give moz_poisson
*pts moz_poisson 5`); }
async function mozFrapper() {
  if (F.moz_porte) return D('La porte est ouverte. Je ne vais pas la rappeler pour rien.');
  if (!F.moz_oreille) return D(`*pose reach
*sfx cloche
*wait 600
Une note énorme. Elle traverse la ville, elle fait le tour et elle revient me regarder.
Je tiens une cloche. Il me manque quelqu'un à appeler.`);
  const i = await choose(['Trois coups réguliers.', 'Deux coups serrés, puis quatre plus lents.', 'Treize coups. Ça m\'a déjà réussi.', 'Attendre.']);
  if (i === 3) return D('Réfléchissons. L\'oreille est usée par une phrase. Je l\'ai déjà vue quelque part, en ronds.');
  if (i === 0) return D('*sfx cloche\n*wait 400\n*sfx cloche\n*wait 400\n*sfx cloche\nTrois coups. La dalle ne bouge pas. Mais là-haut, Leïla commence à me remonter.\n*sfx metal\nUn coup ! Un seul ! Tout va bien !');
  if (i === 2) return D('*sfx cloche\n*wait 200\n*sfx cloche\n*wait 200\n*sfx cloche\nÀ sept, un mérou sort de l\'arche pour voir. À treize, il rentre chez lui. La porte, elle, n\'aime pas les superstitieux.');
  for (const d of [330, 900, 560, 560, 700, 200]) { sfx('cloche'); await wait(d); }
  await D(`*gros 2384 520 1.5 1100
*wait 300
*set moz_porte
*sfx pierre
*shake 8`); if (!presse()) anime('dalle', { rot: 122 }, 1500); await D(`*bouge dalle 226 0 1500
*set moz_roulee
La dalle roule dans le mur, sans un grain de sable.
Huit ans qu'elle entend cette phrase. Elle a fini par croire que c'était la clé.
*large 700
*pts moz_porte 15
*wait 500
Je viens de répondre. Le passeur m'avait dit de ne pas répondre.`);
}

/* ================= LA GROTTE ================= */
R('eau_grotte', {
  ch: 10, name: 'La grotte sous le temple', bg: 'bg_eau_grotte', amb: 'grotte', music: 'temple', sc: [700, 252, 1000, 480],
  walk: [[100, 790], [90, 730], [200, 672], [345, 664], [400, 712], [640, 782], [1690, 784], [1702, 812], [1790, 826], [1890, 860], [1890, 950], [1800, 1010], [1690, 1045], [110, 1045], [90, 900]],
  obs: [rond(1010, 842, 78, 13)],
  fg: [{ z: 2000, p: [[0, 0], [450, 0], [310, 28], [215, 115], [135, 215], [112, 370], [75, 460], [45, 510], [20, 600], [45, 690], [88, 770], [90, 822], [0, 830]] }, { z: 842, p: [[1920, 385], [1862, 520], [1815, 650], [1800, 700], [1738, 735], [1703, 798], [1782, 814], [1856, 834], [1920, 846]] }, { z: 2000, p: [[1920, 962], [1830, 1005], [1775, 1055], [1690, 1080], [1920, 1080]] }, { z: 2000, p: [[1650, 0], [1920, 0], [1920, 384], [1870, 442], [1835, 320], [1780, 230], [1755, 170], [1720, 100]] }],
  entry: { def: [860, 830, 'r'], eau_fond: [860, 830, 'r'], eau_temple: [330, 700, 'f'] },
  first: `*sfx splash
*wait 400
De l'air ! Froid, salé, et plus vieux que moi. Je pose le casque avant qu'il ne change d'avis.
Un coup sur le tuyau. Tout va bien, Leïla. Je suis sous l'île, dans une grotte, avec un escalier.
*wait 400
Quelqu'un a taillé ces marches, et quelqu'un d'autre les a usées.`,
  props: {
    couperet: { img: 'pr_moz_couperet', x: 317, y: 170, h: 214, z: 10, ombre: 0, clip: [[286, 134], [295, 128], [311, 131], [328, 145], [342, 165], [348, 195], [348, 232], [345, 351], [341, 368], [286, 359]] },   // la dalle suspendue : on ne la voit que dans l'arcade
    casque: { img: 'pr_moz_casque', x: 1010, y: 854, h: 108, n: 'le casque et le tuyau', at: [900, 850, 'r'], look: 'Mon casque, et trente mètres de Leïla enroulés à côté.', use: () => D('*pose reach\n*sfx metal\nUn coup.\n*wait 700\n*sfx metal\nUn coup. Elle est là.'), pensee: { use: 'Donner un coup sur le tuyau > Vérifier que Leïla répond', look: 'Regarder le casque' } },
    craie: { img: 'pr_moz_craie', x: 640, y: 600, h: 84, n: 'le dessin à la craie', at: [520, 772, 'b'], near: 1, look: tour(`Douze petits ronds en cercle, et un plus gros au milieu. De la craie bleue, de la craie d'école.
*wait 400
C'est à un mètre dix du sol. Aucun archéologue n'a cette taille.`, 'Elle est venue ici, avec son père. Il devait y avoir un passage à sec, avant l\'éboulement. Elle a dessiné ce qu\'il cherchait, pour passer le temps.'), pensee: 'Regarder ce dessin à la craie > Le regarder encore' },
    bougies: { img: 'pr_moz_bougies', x: 1290, y: 826, h: 26, n: 'les bouts de bougie', at: [1290, 862, 'b'], look: 'Des bougies anglaises, fondues jusqu\'au bout. Vale a passé des nuits ici. En 1931, puis bien après : il y a trois épaisseurs de cire, et trois épaisseurs de poussière.' },
  },
  hs: {
    frise: { n: 'la frise', p: [[300, 45], [400, 70], [500, 140], [590, 200], [585, 245], [520, 200], [430, 150], [370, 100], [300, 95]], at: [390, 726, 'b'], look: () => D(F.moz_lu ? '« La pierre écoute la mer. La mer garde la voix. Le silence rend la voix. » Trois phrases, et aucune ne parle de l\'avenir.' : 'Des signes gravés au-dessus des arcades. Une colonne, une oreille, des vagues, un masque, un poisson... Pas des lettres. Des images, pour que n\'importe qui comprenne, même dans deux mille ans. Il faut croire que je ne suis pas n\'importe qui.'), use: () => mozFrise(), pensee: { use: 'Traduire la frise', look: 'Regarder la frise' } },
    escalier: { n: 'l\'escalier du temple', p: [[185, 652], [215, 600], [350, 500], [285, 365], [350, 360], [520, 495], [430, 560], [350, 655]], at: [300, 690, 'b'], look: 'Vingt marches, trois arcades. Au-dessus de la plus haute, une dalle est suspendue dans une rainure, comme un couperet bien élevé.', exit: () => mozMarches(), son: 0, pensee: 'Monter vers le temple > Retenter l\'escalier|Regarder l\'escalier' },
    arcades: { n: 'les arcades', p: [[270, 130], [340, 100], [390, 200], [440, 160], [490, 250], [550, 215], [575, 290], [560, 420], [420, 400], [400, 370], [280, 320]], look: 'Trois arcades taillées dans la roche même. Derrière, il fait noir, et ça sent l\'eau douce. Une source, sous une lagune salée.' },
    pilier: { n: 'le pilier fendu', p: [[1330, 110], [1680, 60], [1720, 110], [1660, 300], [1695, 550], [1355, 550], [1400, 260]], at: [1530, 812, 'b'], look: tour('Une fissure du haut en bas. Elle est jeune, les bords coupent encore. La montagne a bougé, il n\'y a pas dix ans.', 'S\'il tombe, le plafond le suit. Je vais éviter de chanter.'), on: { moz_barre: 'Mettre un levier dans la fissure du seul pilier ? Je tiens à rester un problème pour Kessler, pas pour les géologues.' } },
    eboulis: { n: 'le passage éboulé', p: [[1690, 200], [1760, 180], [1850, 330], [1870, 450], [1830, 560], [1740, 540], [1690, 400]], look: 'Il y avait une galerie, de ce côté. On arrivait à pied sec, de l\'île. Tout s\'est écroulé. Depuis, il faut un casque et quelqu\'un de confiance.' },
    lueur: { n: 'la lueur bleue', p: [[1040, 530], [1050, 410], [1180, 345], [1390, 330], [1390, 470], [1350, 530]], look: 'Le jour entre par-dessous. Toute la grotte est éclairée par la mer, comme un visage penché sur une lettre.' },
    voute: { n: 'les reflets sur la voûte', p: [[800, 130], [1050, 0], [1450, 0], [1380, 80], [1230, 180], [900, 220]], look: 'Des mailles de lumière. Elles se resserrent quand je parle, elles se défont quand je me tais. Je parle donc avec modération.' },
    eau: { n: 'le bassin', p: [[680, 770], [440, 690], [620, 640], [900, 560], [1340, 560], [1690, 580], [1680, 770]], at: [860, 812, 'b'], look: 'Je suis sorti par là. De ce côté, on jurerait un simple bassin. C\'est pratique pour ceux qui la connaissent.', use: () => D('Retourner dans la ville noyée ? Le casque est là, le tuyau aussi.').then(async () => { if (await choose(['Remettre le casque et redescendre.', 'Rester au sec.']) === 0) { await D('*sfx splash'); await go('eau_fond', 'eau_grotte'); } }), pensee: { use: 'Redescendre dans la ville noyée', look: 'Regarder le bassin' } },
    galets: { n: 'les galets blancs', p: [[100, 660], [180, 640], [360, 665], [640, 775], [90, 775]], at: [250, 740, 'f'], geste: 'crouch', look: 'Des galets apportés de loin, un par un. Chaque visiteur laissait le sien. Au milieu de tout ce blanc, il y a un petit point bleu.', take: async () => { if (await trouve('perle_mozia')) await D('*pose crouch\nUne perle de verre. Un petit visage barbu, avec des yeux énormes. Il a l\'air aussi surpris que moi.\nQuelqu\'un n\'avait pas de galet. Il a laissé ce qu\'il avait au cou.'); else await D('Je laisse un caillou de Lisbonne. Il traînait dans ma poche depuis le musée. C\'est la règle de la maison.'); }, pensee: { take: 'Fouiller parmi les galets > Laisser un galet, moi aussi', look: 'Regarder les galets' } },
    dalles: { n: 'le sol fendu', p: [[1190, 890], [1330, 960], [1420, 1040], [1300, 1040], [1180, 930]], look: 'La fissure du pilier continue sous mes pieds. Elle va tout droit vers le large, plein nord. Vers Stromboli, si j\'ai bonne mémoire.' },
  },
});
async function mozFrise() {
  if (F.moz_lu) return D('« La pierre écoute la mer. La mer garde la voix. Le silence rend la voix. » Je la connais par cœur. C\'est bien le problème, avec elle.');
  if (!has('moz_notes')) return D('Des signes, dont deux reviennent. Whitaker a passé vingt ans à les comprendre, et son carnet est dans une caisse. Je dois me débrouiller avec ce que j\'ai sous les yeux.').then(() => mozFrise2());
  return mozFrise2();
}
async function mozFrise2() {
  const ok = await essai('traduction', { titre: 'La frise des arcades', aide: 'Cliquez un signe, puis le mot. Le carnet de Whitaker et la stèle du fond disent presque tout.', phrase: ['colonne', 'oreille', 'vague', 'vague', 'main', 'masque', 'poisson', 'amphore', 'masque'], mots: { colonne: 'la pierre', oreille: 'écoute', vague: 'la mer', main: 'garde', masque: 'la voix', poisson: 'le silence', amphore: 'rend' }, leurres: ['demain', 'le roi', 'annonce'] });
  if (!ok) return D(has('moz_notes') ? 'Je vais relire le carnet de Whitaker. Il a eu vingt ans pour se tromper, il a dû finir par y arriver.' : 'Il me manque le sens de deux ou trois images.');
  F.moz_lu = 1; await D(`« La pierre écoute la mer.
La mer garde la voix.
Le silence rend la voix. »
*wait 500
Kessler vend un disque qui annonce l'avenir. Ces gens-là n'ont jamais écrit le mot « demain ». Le disque se souvient, c'est tout.
C'est beaucoup moins cher à prouver, et beaucoup plus gênant.
*pts moz_lu 15`);
}
/* l'escalier : il monte pour de vrai, et il rapetisse jusqu'à l'arcade */
async function mozGravit(court) { bornesH.set(G.room, { w: G.room.walk, a: -.42, z: 1.45 }); await walkTo(268, 652, 'b', true); await walkTo(398, 512, 'r', true); await walkTo(334, court ? 398 : 372, 'b', true); }
async function mozMarches() {
  if (F.moz_monte) return 'eau_temple';
  if (!F.moz_lu && !F.moz_dalle) { F.moz_dalle = 1; await D(`*gros 360 420 1.6
*walk 268 652 b
*sfx step
*wait 300
*sfx pierre
*bouge couperet 0 184 900
Mes bottes sonnent sur la première marche. En haut, la dalle descend devant l'arcade.
*wait 300
*sfx pierre
*bouge couperet 0 0 700
*sfx step
*bouge couperet 0 120 450
Je m'arrête. Elle remonte. Je repars. Elle redescend. Elle a l'oreille fine.
*sfx pierre
*bouge couperet 0 0 700
*large
La frise explique peut-être ce qu'elle attend des visiteurs.`); return null; }
  const i = await choose(['Monter en courant.', 'Crier pour l\'intimider.', 'Retirer mes bottes.']);
  if (i === 0) { await D('*gros 360 420 1.6'); await mozGravit(1); await D('*sfx pierre\n*bouge couperet 0 184 220\n*shake 10\nElle descend deux fois plus vite. J\'ai le nez contre la pierre. Elle sent la pierre.\n*walk 300 690 f\n*sfx pierre\n*bouge couperet 0 0 700\n*large'); return null; }
  if (i === 1) { await D('*gros 360 420 1.6\nOUVREZ !\n*sfx pierre\n*bouge couperet 0 184 500\n*wait 300\nMon cri fait le tour de la grotte et revient trois fois, de plus en plus vexant. La dalle, elle, a tout de suite compris qu\'elle n\'aimait pas ma voix.\n*sfx pierre\n*bouge couperet 0 0 700\n*large'); return null; }
  await D(`*pose crouch
*wait 400
Le silence, donc. Je continue en chaussettes. Il y a un trou à la gauche. Personne n'en saura rien.
*gros 360 420 1.6
*wait 300`); await mozGravit(); await D(`Une marche. Deux. Vingt.
*wait 700
La dalle n'a pas bougé. Je passe dessous sans respirer. Marcus m'offre des chaussettes tous les Noëls. J'aurais dû être plus poli.
*set moz_monte
*pts moz_monte 10`); return 'eau_temple';
}

/* ================= LE TEMPLE ================= */
R('eau_temple', {
  ch: 10, name: 'Celle qui écoute', bg: 'bg_eau_temple', amb: 'temple', music: () => F.moz_silence ? null : 'temple', sc: [865, 335, 1000, 455],
  walk: [[135, 880], [715, 878], [735, 890], [1255, 890], [1280, 878], [1795, 880], [1820, 905], [1780, 932], [1700, 980], [1660, 1040], [262, 1040], [225, 965], [130, 930]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [270, 0], [205, 90], [105, 225], [98, 300], [118, 345], [100, 378], [62, 470], [45, 745], [66, 785], [84, 830], [110, 848], [108, 928], [195, 948], [228, 992], [245, 1035], [285, 1080], [0, 1080]] }, { z: 2000, p: [[1690, 0], [1920, 0], [1920, 1080], [1648, 1080], [1672, 1000], [1705, 958], [1790, 928], [1822, 898], [1820, 808], [1850, 780], [1872, 742], [1852, 420], [1845, 300], [1792, 250], [1772, 110], [1715, 40]] }],
  entry: { def: [230, 905, 'r'], eau_grotte: [230, 905, 'r'] },
  first: `*wait 700
Elle fait six mètres. Assise.
Elle pleure depuis deux mille quatre cents ans, et on avait prévu les bassins.
*wait 500
Au musée de Lisbonne, il y avait un socle vide. « Celle qui écoute. » On attendait la statue depuis un siècle. Il aurait fallu agrandir la salle.
Trois chutes d'eau, deux jets, et l'écho par-dessus. On ne s'entend pas penser. Je me demande si c'est fait exprès.`,
  enter() { if (F.moz_silence) ambiance(null); },
  draw: c => mozEmbruns(c),
  props: {
    sanslarmes: { img: 'pr_moz_sanslarmes', x: 1017, y: 452, h: 372, z: -3, ombre: 0, if: () => F.moz_sec && !F.moz_sorti },
    jet: { img: 'pr_moz_jet', x: 985, y: 64, h: 130, z: -2, ombre: 0, if: () => F.moz_sec && !F.moz_sorti },
    etoile: { get img() { return F.moz_fele2 ? 'pr_moz_etoile2' : 'pr_moz_etoile1'; }, x: 448, y: 456, h: 256, z: -3, ombre: 0, if: () => F.moz_fele && !F.moz_verre },
    nappe: mozDessin(1, c => mozNappe(c), () => MOZB.nappe),   // l'eau gagne le dallage, sous ses pieds
    deluge: { img: 'pr_moz_deluge', x: 690, y: 930, h: 740, z: 890, ombre: 0, if: () => F.moz_verre && !F.moz_sorti },
    tenue: mozTenue,
    sourdine: { img: 'it_moz_poisson', x: 985, y: 589, h: 37, z: -1, ombre: 0, if: () => F.moz_poissonmis },   // le poisson de bronze, à sa place
    coffre: { clip: [[700, 0], [1270, 0], [1270, 741], [700, 741]], get img() { return F.moz_disque ? 'pr_moz_coffre2' : 'pr_moz_coffre'; }, x: 985, y: 738, get h() { return F.moz_disque ? 138 : 122; }, n: 'le coffre noir', if: () => F.moz_silence, at: [990, 912, 'b'], look: () => D(F.moz_disque ? 'Du feutre vert, un creux rond au milieu, et la place d\'un jouet.' : `Du bois noir, du bronze, et sur le couvercle quatre anneaux gravés. Une ligne tourne autour, en grec cette fois : « Du plus lourd au plus léger. »
${F.moz_lu ? 'Du plus lourd au plus léger. Comme dans la frise : ce qui écoute, ce qui garde, ce qu\'on garde, et ce qui le rend.' : 'Les anneaux portent les mêmes images que la frise de la grotte. Un coffre qui renvoie à une autre page. J\'ai connu des thèses comme ça.'}`), use: () => mozCoffre(), pensee: { use: 'Ouvrir le coffre noir', look: 'Examiner les anneaux du coffre' } } },
  hs: {
    visage: { n: 'le visage de la déesse', p: [[935, 70], [1050, 60], [1060, 160], [1000, 195], [935, 160]], look: tour('Tanit, Astarté, ou quelqu\'un de plus ancien. Elle a la tête levée, les yeux fermés. Je la croyais triste. Elle est attentive.', 'Si je reste ici encore longtemps, je vais finir par lui parler.', 'Bon. Bonsoir, madame.') },
    front: { n: 'le trou dans son front', r: [952, 4, 66, 58], pri: .5, look: () => D(F.moz_alerte ? 'Le puits monte jusqu\'à la surface. Par ce trou, elle entend tout ce qui se dit sur la lagune. Et moi avec elle, depuis que l\'eau se tait.' : 'Un cercle de bronze, large comme un puits, en plein front. Un conduit qui monte vers la surface. C\'est par là qu\'elle écoute.') },
    larmes: { n: 'les larmes', p: [[930, 110], [955, 110], [950, 310], [930, 310], [930, 200], [1040, 95], [1070, 130], [1110, 430], [1085, 430], [1065, 230]], look: () => D(F.moz_silence ? 'Elles tombent toujours. Sans un bruit. C\'est pire.' : 'De l\'eau douce. La gauche se perd dans sa robe, la droite remplit les vasques. Même son chagrin a été étudié par un ingénieur.') },
    mainG: { n: 'sa main droite', p: [[330, 470], [430, 400], [450, 470], [400, 560], [370, 610], [320, 580]], look: 'Un doigt fait la longueur de mon bras. Elle laisse pendre la main vers le sol, comme on fait quand un enfant marche à côté.' },
    mainD: { n: 'sa main gauche', p: [[1450, 450], [1500, 460], [1550, 560], [1550, 640], [1520, 640], [1470, 560]], look: 'L\'index est usé. Des milliers de gens l\'ont touché en passant, sur la pointe des pieds.' },
    vasques: { n: 'les deux vasques hautes', p: [[575, 440], [845, 440], [840, 480], [830, 580], [770, 580], [740, 510], [600, 490]], look: 'Du bronze, mince comme une feuille. Elles ne recueillent pas l\'eau, elles la font chanter. À côté de ça, nos haut-parleurs sont des casseroles.' },
    bassin: { n: 'la vasque centrale', p: [[755, 585], [1185, 585], [1170, 640], [1090, 665], [870, 665], [780, 640]], at: [960, 912, 'b'], look: () => D(F.moz_silence ? 'Le poisson est à sa place, bouche cousue. Autour de lui, douze conduits partent dans la statue.' : 'La grande vasque, celle qui fait tout le vacarme. L\'eau sort d\'une bouche de pierre. Au fond de la bouche, une encoche carrée, vide. Il manque une pièce.'), use: () => F.moz_silence && !F.moz_alerte ? D('Douze conduits, et au milieu une place ronde. On posait quelque chose là-dedans. J\'ai ma petite idée.') : F.moz_alerte ? mozVoix() : D('Mettre la main dans la bouche ? À Rome, on m\'a dit que ça coupait les menteurs. Il manque une pièce, avec un tenon carré.'), on: { moz_poisson: () => mozSilence(), disque: () => mozVoix(), moz_barre: 'Boucher la fontaine avec une barre à mine ? Elle pleurerait pour de bon.', '*': 'Ça ne tient pas dans l\'encoche. Il lui faut un tenon carré, et un certain sens de la discrétion.' }, pensee: { use: 'Examiner la bouche de la vasque > Me servir de la vasque', look: 'Regarder la vasque centrale' } },
    bas: { n: 'le grand bassin', p: [[722, 742], [905, 742], [905, 790], [1080, 790], [1080, 742], [1268, 742], [1262, 850], [728, 850]], look: 'Des coquilles tout autour. La plus grande, au centre, est tournée vers la salle. Une oreille, encore.' },
    vagues: { n: 'les vagues sculptées', p: [[360, 560], [400, 540], [520, 540], [530, 600], [470, 740], [360, 740]], at: [430, 905, 'b'], look: () => D(F.moz_alerte ? 'Des vagues de pierre, et derrière, des conduits. Les bouchons de bronze tournent encore.' : 'Des vagues de pierre, creuses. On entend l\'eau courir derrière. Toute la plomberie de la déesse passe par là.'), use: () => mozConduits(), pensee: { use: 'Tourner les bouchons des conduits', look: 'Écouter derrière les vagues' } },
    verre: { n: 'la fenêtre de verre', p: [[355, 480], [365, 280], [440, 210], [520, 240], [540, 320], [500, 360], [440, 400], [380, 480]], at: [320, 900, 'b'], look: tour('Il y a la mer, juste derrière. Et rien ne la retient, à part ça : du verre. Quatre doigts d\'épaisseur, plus clair que celui de mon bureau.', 'Pline dit que les Phéniciens ont inventé le verre par accident, sur une plage. Ensuite, visiblement, ils ont arrêté de le faire par accident.'), use: () => mozVerre(), on: { moz_barre: () => mozVerre() }, pensee: { use: 'Toucher la vitre', look: 'Regarder ce qui retient la mer' } },
    ville: { n: 'la ville derrière la vitre', p: [[1660, 170], [1770, 120], [1790, 260], [1840, 330], [1850, 740], [1700, 700], [1660, 480]], look: 'Un aqueduc, des gradins, des escaliers. Un banc de sardines remonte la grand-rue. Elles tiennent leur droite.' },
    rayon: { n: 'le rayon de soleil', p: [[555, 0], [760, 0], [660, 260], [560, 330], [570, 100]], look: 'De la poussière dans un rayon doré. À dix mètres sous la mer, après le coucher du soleil. J\'ai arrêté de poser la question.' },
    colonne: { n: 'la colonne de droite', p: [[1500, 150], [1640, 130], [1660, 230], [1660, 680], [1700, 800], [1560, 800], [1580, 680], [1560, 270]], look: 'Un chapiteau à feuilles, presque égyptien. Ici, on empruntait à tout le monde et on signait ensemble.' },
    sortie: { n: 'le couloir de verre', p: [[100, 380], [190, 330], [190, 720], [150, 830], [110, 830], [60, 740]], at: [170, 905, 'l'], exit: async () => { if (F.moz_alerte && !F.moz_sorti) { await D('La grotte, le bassin, l\'échelle. Et en haut de l\'échelle, des hommes en gris qui attendent que ma tête dépasse. Pas comme ça.'); return null; } return 'eau_grotte'; }, look: 'Un couloir vitré qui longe la ville noyée, puis l\'escalier de la grotte. Mes bottes m\'attendent en bas.', pensee: 'Redescendre à la grotte|Regarder l\'escalier' },
  },
});
async function mozSilence() {
  await D(`*pose reach
*lose moz_poisson
*sfx declic
*set moz_poissonmis
Le tenon entre dans l'encoche. Un quart de tour, un cran.
*music
*wait 900`); ambiance(null);
  await D(`L'eau tombe toujours. Les larmes, les vasques, les jets.
*wait 900
Elle ne fait plus aucun bruit.
*wait 1100
Je claque des doigts. Rien. J'entends seulement mon cœur, et il va un peu vite pour un homme qui n'a peur de rien.
*wait 700
*walk 700 905 r
*gros 985 640 1.7 900
*bouge coffre 0 140 1
*set moz_silence
*bouge coffre 0 0 1800
Au milieu du bassin, l'eau s'écarte. Un coffre remonte, sans un clapotis.
*pts moz_silence 15`);
}
async function mozCoffre() {
  if (F.moz_disque) return D('Vide. J\'ai pris tout ce qu\'on m\'avait laissé.');
  if (!F.moz_lu) return D('Quatre anneaux, et des images que je ne sais pas encore lire. Ce sont celles de la frise, en bas, dans la grotte.\nJe ne force pas un coffre de vingt-cinq siècles sans avoir lu la notice.');
  const ok = await essai('disque', { titre: 'Du plus lourd au plus léger', aide: 'Clic à droite ou à gauche du centre pour tourner un anneau. Du bord vers le centre, dans l\'ordre de la frise. Les deux grands anneaux en entraînent un autre.', anneaux: [['colonne', 'flamme', 'epi', 'tour', 'serpent', 'etoile'], ['vague', 'lune', 'galere', 'oeil', 'vent'], ['masque', 'main', 'taureau', 'coq', 'soleil'], ['poisson', 'oreille', 'rose', 'terre']], cible: ['colonne', 'vague', 'masque', 'poisson'], lies: [[3], [2]], centre: 'oreille' });
  if (!ok) return D('La pierre écoute, la mer garde, la voix est gardée, le silence la rend. Du plus lourd au plus léger. Reprenons.');
  F.moz_disque = 1; gagne('moz_disque', 20); await D('*sfx verrou\nLa pierre, la mer, la voix, le silence.\nLe couvercle se soulève tout seul. Il n\'attendait que d\'être compris. Je connais des doyens comme ça.');
  await art('cine_10b', `G: Un disque de bronze, posé sur du feutre neuf. Douze alvéoles autour. Une treizième au centre, creusée plus tard, à la main.
G: Vingt-cinq siècles. Des gens sont morts pour lui sur trois continents. Il pèse moins lourd que ma sacoche.
G: Et à côté, il y a un jouet.`);
  give('disque'); give('boite'); await D(`Une boîte à musique, en fer-blanc bleu, avec des hirondelles. Elle n'a pas dix ans.
Quelqu'un a rouvert ce coffre après les Phéniciens. Il y a mis du feutre, et ça.
*pose reach
Je tourne la clé.`); await roseJoue();
  await D(`*wait 500
L'air s'arrête une note trop tôt. Il manque une lame.
*wait 1500
*pose shock
Le disque bouge. Il frissonne dans ma main, comme un animal qui rêve.
*wait 1200
DIS: Papa ?
*wait 1800
Je ne me retourne pas. Je sais qu'il n'y a personne. C'est pour ça que je ne me retourne pas.
*wait 900
DIS: Papa, quand est-ce qu'on rentre ?
*wait 1900
*pose chapeau
Deux syllabes. Puis quatre.
*wait 900
Il y a huit ans, une petite fille s'est penchée sur l'eau pour appeler son père. L'eau l'a gardé. Le disque l'a gardé. Et depuis, la lagune entière pose la question, toutes les huit secondes.
*set moz_ecoute
*wait 700
Personne ne lui a répondu. Sauf moi, avec une barre de fer.`);
  await D(`*give moz_dessin
Sous la boîte, un dessin d'enfant. Une tour avec un chapeau pointu, un monsieur à cheveux blancs, une petite fille. Au dos : « Jones, Istanbul, 2 juillet, quai de Galata. J'apporte le café. »
Vale. Il savait que je viendrais jusqu'ici. Il a caché son disque dans le seul endroit que Kessler ne pouvait pas forcer, et il m'a laissé la clé en morceaux.
*sfx papier
*give moz_plan
Et pour emballer le tout, une feuille de calque. Un plan de cornet acoustique. Dans la marge, au crayon rouge : « Excellent. K. en veut douze. »
Dans le coin, les initiales du dessinateur. L. M.
*wait 900
*sfx metal
*wait 350
*sfx metal
*wait 350
*sfx metal
Le tuyau, dans la grotte. Trois coups. Elle me remonte.
*wait 700
*sfx moteurcoupe
Puis elle ne me remonte plus.
*set moz_alerte
*wait 600
Et dans tout ce silence, par le front de la déesse, j'entends la surface. Comme si j'y étais.`);
  await D(`VOI: Wo ist der Professor?
LEI: Quel professeur ?
${F.moz_flamants ? 'VOI: Es gibt hier keine Flamingos!\nLEI: Ils se couchent tôt.' : F.moz_verite ? 'VOI: Er hat gesagt, er taucht! Ich dachte, er macht einen Witz!\nLEI: Il en fait beaucoup. C\'est très fatigant.' : 'VOI: Der Mann mit dem Hut!\nLEI: Il y a beaucoup de chapeaux, en Sicile.'}
VOI: Die Pumpe. Aus.
PAS: Ne marchez pas sur le tuyau, c'est de la location.
Six hommes, une vedette. Leïla et le passeur sur le pont. La pompe arrêtée.
Et moi, au fond, avec un disque, une déesse et des chaussettes trouées.`);
}
/* --- voie de la ruse : la voix de Rose --- */
async function mozVoix() {
  if (!F.moz_alerte) return D(has('disque') ? 'Le disque irait là, au milieu des conduits. Toute la lagune parlerait. Rien ne presse.' : 'Une place ronde, entourée de douze conduits.');
  if (!voie('ruse')) return D(`Poser le disque ici, et toute la lagune parlerait avec cette voix. Ils partiraient en courant.
*wait 400
Et moi, je me serais servi d'une enfant. ${voie('equipe') ? 'Leïla ne me le pardonnerait pas. Elle prépare quelque chose, écoutons-la.' : 'Non. Je préfère casser quelque chose.'}`);
  if (!F.moz_ruse1) { F.moz_ruse1 = 1; await D(`Leur plongeur est remonté en pleurant, il y a trois semaines. Ils le savent. Ils ont dû en parler tous les soirs, en disant que ce n'était rien.
Et moi, j'ai la voix dans les mains.
*wait 600
Je n'aime pas cette idée. Elle est bonne quand même.
*pose reach
*sfx metal
Le disque au fond de la vasque, une alvéole devant chaque conduit. Le bronze s'y pose comme s'il rentrait chez lui.
DIS: ... entre ...
Trop faible. Trois bagues, autour de la vasque : la force, la hauteur, le décalage. Il faut que la voix monte entière, et pas en miettes.`); }
  const ok = await essai('ondes', { mode: 'copie', titre: 'La voix qui monte', aide: 'Réglez les trois bagues jusqu\'à ce que le tracé clair recouvre la voix du disque.', cible: [7, 6, 3], depart: [3, 3, 6], noms: ['La force', 'La hauteur', 'Le décalage'] });
  if (!ok) return D('VOI: Was war das?\nVOI: Eine Möwe.\nIls ont cru à une mouette. Une mouette enrhumée. Recommençons.');
  await D(`*wait 700
DIS: Papa ?
*wait 1000
Là-haut, des bottes s'arrêtent.
VOI: Wer war das?
VOI: Niemand. Das Wasser.
*wait 800
DIS: Papa, quand est-ce qu'on rentre ?
*wait 900
Elle sort de toute la lagune à la fois. Sous la barque, sous leur vedette, derrière l'île.
VOI: Das Kind! Mein Gott, das ist das Kind!
LEI: Quel enfant ? Je n'entends rien. Et vous, monsieur ?
PAS: Moi ? Rien du tout. Vous êtes sûrs que vous allez bien ?
*wait 500
Je n'ai rien pu lui expliquer. Elle a compris en une seconde, et elle a choisi le pire ton possible : celui de l'infirmière.
VOI: Die Kreise! Da, im Wasser! Sie kommt!
PAS: Ah, les ronds. Oui, ça, c'est quand elle a vu quelqu'un.
*wait 300
*sfx splash
Un plongeon. Puis un autre, moins décidé.
*sfx moteur
La vedette démarre. Elle n'attend pas tout le monde.
VOI: Wartet! WARTET!
*wait 500
DIS: Papa, quand...
*sfx metal
*pose reach
Je retire le disque avant la fin de la phrase.
*wait 900
Huit ans que cette enfant demande à rentrer. Et je viens de m'en servir pour faire peur à six hommes.
J'avais une bonne raison. Vale aussi, j'imagine, la première fois.
*wait 500
*sfx soufflet
*sfx metal
La pompe repart. Un coup sur le tuyau.
Tout va bien.
*set moz_sorti
*pts moz_voie 20`);
  await mozRemonter();
}
/* l'éternuement : ce que le puits du front ne prend pas retombe en gouttes sur la statue */
let mozEternue = 0;
function mozEmbruns(c) {
  if (!mozEternue || !F.moz_sec || F.moz_sorti) return; const a = G.time - mozEternue; if (a > 14) return; c.save(); c.lineCap = 'round';
  for (let i = 0; i < 90; i++) { const T = 1.1 + hz(i, 3) * .7, u = a - hz(i, 5) * 1.2, t = ((u % T) + T) % T; if (u < 0) continue; const vx = (hz(i) - .5) * 620, vy = -260 - hz(i, 2) * 220, x = 985 + vx * t, y = 30 + vy * t + 980 * t * t, s = 2 + hz(i, 4) * 4, q = 1 - t / T; c.globalAlpha = Math.min(1, q * 2.2); c.strokeStyle = i % 3 ? '#e6fbfa' : '#8fd2d6'; c.lineWidth = s; c.beginPath(); c.moveTo(x, y); c.lineTo(x - vx * .018, y - (vy + 1960 * t) * .018); c.stroke(); }
  c.restore(); c.globalAlpha = 1;
}
/* --- voie de l'equipe : la berceuse de Leila --- */
async function mozConduits() {
  if (!F.moz_alerte) return D('Des bouchons de bronze ferment les conduits. Ils tournent. Je préfère savoir ce que j\'inonde avant d\'inonder.');
  if (!voie('equipe')) return D(voie('ruse') ? 'Je pourrais envoyer l\'eau là-haut. Mais il faudrait que quelqu\'un me dise quand, et contre qui. J\'ai une idée moins mouillée. Pire, mais moins mouillée.' : 'De la plomberie. Six hommes ont Leïla, et je tournerais des robinets ? Il y a une fenêtre, là. Une grande.');
  if (!F.moz_eq1) { F.moz_eq1 = 1; await D(`LEI: Je peux chanter ? Je chante quand j'ai peur.
VOI: Nein.
*wait 400
Elle chante quand même. En arabe. Une berceuse, très lente.
Leïla m'a dit une fois qu'elle avait un avis sur les femmes qui chantent quand elles ont peur. Il n'était pas bon.
*pose pense
J'écoute les paroles. L'air est de sa grand-mère. Le texte, sûrement pas.
LEI: « Dors, mon petit professeur, dors... Le bateau gris est contre l'échelle... Ils sont six, un seul sait nager... »
*wait 500
LEI: « Au-dessus de la dame, il y a un puits... Le bateau est juste au bord du puits... »
LEI: « Quand je taperai deux fois, envoie-moi la mer... »
*wait 500
VOI: Schönes Lied. Was heißt das?
LEI: C'est l'histoire d'un âne.
*wait 400
Merci pour l'âne. Bon. L'eau des larmes descend de la source jusqu'aux vasques. Il faut la faire monter. Les bouchons, derrière les vagues.`); }
  const ok = await essai('tuyaux', { titre: 'La plomberie de la déesse', aide: 'Clic : tourner un conduit. Menez l\'eau de la source, à gauche, jusqu\'au puits du front, à droite.', nx: 8, ny: 4, graine: 11 });
  if (!ok) return D('*sfx eau\nL\'eau sort par l\'oreille gauche. La déesse ne s\'y attendait pas. Moi non plus.\nLEI: « L\'âne est bien lent, ce soir, mon petit professeur... »');
  await D(`*sfx mecanisme
Tout est relié. Toute la source pousse derrière un seul bouchon, et le bouchon tremble dans ma main.
*wait 900
LEI: « ... et l'âne attendit, attendit... »
*wait 700
*sfx metal
*wait 250
*sfx metal
Deux coups.
*pose tire
*sfx verrou
*gros 985 240 1.7 500
*set moz_sec
*shake 30
*sfx splash`); mozEternue = G.time; await D(`La déesse ne pleure plus. Elle éternue.
*wait 700
*large
VOI: Was ist... Was IST DAS?
PAS: La marée.
LEI: Il n'y a pas de marée en Méditerranée.
PAS: C'est bien ce que je leur dis.
*sfx moteur
*sfx eboulis
*wait 300
Quelque chose de lourd passe au-dessus de ma tête, à l'envers, avec une hélice qui tourne dans le vide.
*sfx splash
LEI: Et le bateau tomba dans le puits. Fin de la berceuse.
VOI: Hilfe! Ich kann nicht schwimmen!
PAS: Un mètre de fond, imbécile ! Mettez-vous debout !
*sfx bois
PAS: Pas vous. Vous, vous restez assis.
*wait 600
*sfx soufflet
*sfx metal
La pompe repart. Un coup sur le tuyau. Je réponds un coup.
C'est la plus longue conversation que nous ayons eue sans nous contredire.
*set moz_sorti
*pts moz_voie 20`);
  await mozRemonter();
}
/* --- voie de l'action : la fenetre --- */
async function mozVerre() {
  if (!F.moz_alerte) return D(F.moz_toc ? 'Non. On regarde avec les yeux.' : '*set moz_toc\n*sfx verre\nJe toque, du bout de l\'ongle. Une note claire, qui dure. De l\'autre côté, une raie se retourne.');
  if (!voie('action')) return D(`Un coup de barre, et la lagune entre. Je serais dehors en dix secondes, avec la moitié du temple. ${voie('ruse') ? 'On peut faire peur à six hommes sans rien casser. J\'ai déjà la voix qu\'il faut.' : 'Et Leïla recevrait le tout sur la tête. Elle est en train de chanter, là-haut. Elle ne chante jamais pour rien. Il y a des conduits, derrière les vagues sculptées.'}`);
  await D('Du verre phénicien. Il a tenu contre Denys de Syracuse, contre les tremblements de terre et contre la mer.\nIl n\'a pas été prévu contre moi.');
  if (await choose(['Frapper. Et courir.', 'Chercher autre chose.']) === 1) return D('Je lui laisse encore une minute. À Leïla aussi, et ça m\'ennuie davantage.');
  /* il monte les trois marches, sous la vitre, de dos ; deux coups de barre, une fêlure par coup */
  const h = G.hero, vu = !presse(); let leve = 0, rot = -90; if (vu) for (const n of ['hero_mur_haut', 'hero_cc_g']) feuille(n);
  const arret = mozBoucle(() => { if (!leve || h.walk) return mozPorteBarre(); h.dir = 'b'; h.pose = 'mur_haut'; h.tpose = G.time; const H = depthH(h.y); mozTient(h.x - .155 * H, h.y - 1.06 * H, rot, H, .3); });
  const coup = async f => { leve = 1; if (vu) { await mozJoue(430, u => { rot = -90 + 44 * doux(u); }); await wait(120); await mozJoue(110, u => { rot = -46 - 50 * u * u; }); } F[f] = 1; sfx('verre'); shake(6); if (vu) { eclat(448, 326); await mozJoue(240, u => { rot = -96 + 10 * u; }); } };
  await walkTo(502, 879, 'b', true); if (vu) cadreVers(cadreGros(470, 510, 1.6), 700); await walkTo(496, 797, 'b', true);
  await coup('moz_fele'); await D('Une étoile, au milieu de la vitre. Elle pousse une branche. Puis deux.'); await coup('moz_fele2'); await D('Pardon, monsieur Whitaker.\n*wait 300');
  if (vu) await cadreVers(null, 450);
  leve = 0; h.pose = null; const file = (x, y) => { const p = walkTo(x, y, 'l', true); h.run = true; return p; }, fuite = file(236, 903).then(() => file(-130, 905)); if (vu) await wait(330);   // il se retourne et il détale vers le couloir : l'eau tombe derrière lui, puis couvre le sol
  await D(`*sfx splash
*sfx eboulis
*fond deluge 0 1
*set moz_verre
*shake 34
*fond deluge 1 160`); if (vu) MOZB.nappe = G.time; await Promise.all([fuite, D(`La lagune entre. Toute la lagune, par une fenêtre. Je n'ai plus le temps de m'excuser.`)]); arret(); h.cache = 1; await D('*noir'); MOZB.nappe = 0;
  const ok = await essai('course', { titre: 'La lagune sur les talons', theme: 'galerie', fond: 'bg_course_grotte', duree: 24, vitesse: 1, graine: 7 });
  await D(ok ? '*pts moz_course 5' : '*set moz_bu'); F.moz_sorti = 1; F.moz_pont = 1; gagne('moz_voie', 20); await go('eau_barque', 'eau_fond');   // la suite se passe dehors : mozRecrache
}
/* l'eau sur le dallage : elle part du pied de la chute, gagne les murs, puis monte sur les marches */
function mozNappe(c) {
  if (!MOZB.nappe) return; const im = img('pr_moz_nappe'), t = G.time - MOZB.nappe, rx = 60 + 560 * t + 260 * t * t, ry = rx * .24, Y = 848 - 52 * doux(Math.min(1, Math.max(0, (t - 1.1) / 3))); if (!im.ok) return;
  const bord = (k = 0) => { c.beginPath(); for (let i = 0; i <= 72; i++) { const a = i / 72 * 2 * Math.PI, w = 1 + .035 * Math.sin(a * 9 + t * 5) + .025 * Math.sin(a * 17 - t * 7); c[i ? 'lineTo' : 'moveTo'](690 + Math.cos(a) * (rx * w + k), 932 + Math.sin(a) * (ry * w + k * .3)); } };
  c.save(); c.beginPath(); c.rect(0, Y, 1920, 1080 - Y); c.clip(); c.save(); bord(); c.clip(); c.drawImage(im, 0, 0, im.width, im.height, Math.sin(t * 2.2) * 14 - 20, Y - 2, 1960, 1090 - Y); c.restore();
  c.lineJoin = 'round'; for (const [k, l, s] of [[0, 9, 'rgba(226,246,246,.9)'], [-16, 4, 'rgba(176,222,226,.75)'], [-38, 2.5, 'rgba(150,206,214,.5)']]) { bord(k); c.lineWidth = l; c.strokeStyle = s; c.stroke(); }
  if (rx > 900) { c.lineWidth = 5; c.strokeStyle = 'rgba(214,240,242,.8)'; c.beginPath(); for (let x = 0; x <= 1920; x += 24) c[x ? 'lineTo' : 'moveTo'](x, Y + 3 + Math.sin(x * .05 + t * 6) * 1.6); c.stroke(); } c.restore();
}
/* la mer le rend à côté de la barque, le casque et les bottes avec lui ; il remonte par l'échelle, derrière la lisse */
async function mozRecrache() {
  const h = G.hero, dit = F.moz_bu ? 'Une marche manque, ou c\'est moi. Je ne cours plus : on me porte. Je traverse la grotte sur le dos, je salue le pilier, je bois la moitié de la lagune, et l\'autre moitié me jette dehors, avec mes bottes.' : 'L\'escalier, la grotte, le bassin. Le casque passe à côté de moi, avec mes bottes dedans. Il flotte, lui. Je l\'attrape, et la mer nous recrache tous les deux.', monte = 'Un barreau. Deux. Trois. J\'ai de l\'eau dans les oreilles, et pas de phrase toute prête.';
  if (presse()) { h.cache = 0; await D(dit); return D(monte); }
  h.cache = 1; await loadAll([...sheetNames('ha_face'), 'pr_moz_tete']); const M = MOZB.mer = { ...MOZMER, k: 0 }, g = { c: 'G', img: 'ha_face', id: '_eau', x: M.x, y: 640, h: 138, z: -1, masque: M.y, pose: 5, fixe: 1, noShadow: 1, deco: 1, manies: [], parle: [5] };
  await cadreVers(cadreGros(1500, 500, 2.2), 600); sfx('splash'); M.jet = G.time; G.tmpActors._eau = g; let sort = 0; const fin = mozBoucle(() => { if (sort) return; M.k += (1 - M.k) * .12; const b = Math.sin(G.time * 2.4) * 3; g.y = M.y + 138 - 62 * M.k + b; h.x = M.x; h.y = 640; });
  await Promise.all([D(dit), wait(F.moz_bu ? 5200 : 4600).then(() => { g.pose = 0; return mozJoue(900, u => { M.c = 1424 + 22 * doux(u); }); })]);
  sort = 1; h.x = 1372; h.y = 826; sfx('splash'); M.jet = G.time; cadreVers(cadreGros(1500, 470, 1.35), 700); await mozJoue(420, u => { g.y = M.y + 76 + 70 * u; }); MOZB.mer = 0; await wait(500);
  const H1 = depthH(800); Object.assign(g, { x: 1650, y: 508 + H1, h: H1, masque: 508, pose: 0 }); const bas = 508 + H1;
  await Promise.all([D(monte), (async () => { for (let i = 0; i < 3; i++) { sfx('bois'); await mozJoue(420, u => { g.y = bas - H1 * .24 * (i + doux(u)); }); await wait(260); } })()]);
  delete g.masque; await saute('G', 1650, 826); sfx('goutte'); fin(); delete G.tmpActors._eau; Object.assign(h, { x: 1650, y: 826, dir: 'l', cache: 0 }); await D('*large 400');
}
/* autour de lui, la mer bouge : des ronds, et la gerbe quand il sort */
function mozRemous(c) {
  const M = MOZB.mer; if (!M) return; c.save(); c.lineWidth = 2; for (const [x, r] of [[M.x, 40], [M.c, 26]]) for (let i = 0; i < 3; i++) { const u = (G.time * .5 + i / 3) % 1; c.globalAlpha = (1 - u) * .8 * M.k; c.strokeStyle = '#dff1f0'; c.beginPath(); c.ellipse(x, M.y, r * (.5 + u * 1.3), r * (.5 + u * 1.3) * .16, 0, 0, 7); c.stroke(); }
  const t = G.time - (M.jet || -9); if (t < .9) for (let i = 0; i < 34; i++) { const a = -Math.PI / 2 + (hz(i, 3) - .5) * 1.7, v = 130 + 150 * hz(i, 5), x = M.x + Math.cos(a) * v * t, y = M.y + Math.sin(a) * v * t + 330 * t * t; if (y > M.y) continue; c.globalAlpha = 1 - t; c.fillStyle = i % 3 ? '#cfe9ec' : '#ffffff'; c.beginPath(); c.ellipse(x, y, 2 + 3 * hz(i, 7), 3 + 4 * hz(i, 8), 0, 0, 7); c.fill(); } c.restore();
}
async function mozRemonter() { await D('*noir\n*wait 300\nJe remets le poisson debout, le couvercle sur le coffre, mes bottes sur mes chaussettes. On laisse un temple comme on aimerait le trouver.\n*sfx splash'); F.moz_pont = voie('equipe') ? 3 : 0; await go('eau_barque', 'eau_fond'); }
/* --- retour sur le pont --- */
async function mozRetour() {
  F.moz_retour = 1; lose('moz_barre');
  if (voie('action')) {
    await mozRecrache();
    await D(`SBI: Da ist er! Da!`); await Promise.all([vers('LEI', 1300, 850), vers('SBI', 1525, 888), vers('SBR', 1415, 936)]); await D(`*pose fouet
*sfx fouet
*corde 1525 872
*wait 260
*shake 8
*tombe SBI
*tombe SBR
*corde -
Un fouet mouillé pèse le double. Il prend le premier à la cheville, et le deuxième avec le premier.
*releve SBI
*walk 1705 843 l
LEI: Baissez-vous !
*pose crouch
*geste LEI 1
*sfx mecanisme
*wait 250
*sfx coup
*shake 12
*tombe SBI
La manivelle de la pompe. Elle l'a lâchée d'un tour complet, à hauteur de menton. Elle me dira que c'était calculé.
PAS: Celui-là est à moi.
*geste PAS 1
*sfx bois
*saute SBT 450 507
*chute SBT 503
*sfx splash
*eclat 450 490
PAS: Il marchait sur le tuyau.
*wait 400
Les trois derniers étaient sur la vedette. La vedette était au-dessus du temple. Et le temple vient de boire d'un coup.
*gros 470 440 1.7
*sfx eboulis`); mozTrou = G.time; if (!presse()) anime('vedette', { rot: 24 }, 1300); await D(`*bouge vedette 0 112 1500
*sfx splash
*bouge epave 0 40 1
*set moz_coule
*wait 500
*bouge epave 0 0 700
L'eau se creuse, la vedette descend au milieu, comme un bouchon dans un évier. Puis elle remonte, à l'envers. Ils nagent très bien vers l'île.
*large 600
*releve SBR
*geste SBR 5
*releve SBI
*wait 450`);   // les deux derniers se retrouvent seuls à bord : ils partent d'eux-mêmes, par le même chemin que le troisième
    const { s1, s2 } = G.room.actors, file = (a, x, y) => presse() ? (a.x = x, a.y = y, 0) : suit(a, route(a, x, y), { vite: 1 }); await Promise.all([file(s2, 560, 800), wait(420).then(() => file(s1, 385, 806))]); await D(`*saute SBR 560 505
*chute SBR 501
*sfx splash
*eclat 560 488
*saute SBI 385 509
*chute SBI 506
*sfx splash
*eclat 385 492
*wait 500`); F.moz_pont = 2; await D(`*vers PAS 640 850
*wait 300
LEI: Vous avez cassé quelque chose.
Une fenêtre.
LEI: C'était quoi, comme fenêtre ?
*wait 400
Je n'ai pas envie d'en parler.`);
  } else await D(voie('ruse') ? `*wait 300
Le pont est vide. Une botte, un carnet, un ceinturon. Ils sont partis sans leurs affaires.
LEI: Il y en a deux qui marchent dans la lagune, là-bas. Ils se tiennent par la main.
LEI: Jones. C'était quoi ?
*wait 500
Je vous le ferai entendre. Pas ce soir.` : `*wait 300
Cinq hommes en gris sont assis en rond sur le pont, trempés, sous un filet. Le sixième a de l'eau jusqu'aux genoux et refuse de bouger.
LEI: Je vous présente l'orchestre.
La berceuse était très belle.
LEI: Ma grand-mère n'avait jamais eu d'âne aussi lent.
PAS: Les carabiniers passent à neuf heures. Je dirai que je les ai pêchés.`);
  await D(`*wait 500
Le soleil est encore posé sur l'horizon. Exactement où je l'ai laissé.
*pose reach
Ma montre dit vingt et une heures trente. Je suis resté plus d'une heure en bas.
LEI: Onze minutes. J'ai compté les tours de volant.
PAS: Le Livournais aussi disait une heure.
*wait 600
LEI: Votre montre a pris l'eau.
Elle marche très bien.
LEI: Alors c'est l'eau qui a pris votre montre.
*wait 700
Je leur montre le disque. La boîte bleue. Le dessin de la tour.
LEI: Deux, puis quatre. C'était une phrase.
C'était une question.`);
}
async function mozPlan() {
  if (F.moz_plan) return D(F.moz_plan === 'dit' ? 'LEI: J\'ai vu. Rangez-le. Je le connais par cœur, c\'est moi qui l\'ai fait.' : 'Pas maintenant. J\'ai déjà choisi de me taire, je ne vais pas en plus le faire mal.');
  await D(`*pose pense
Le plan. Un cornet à double paroi, dessiné par L. M., commandé par K.
Si je le montre à Leïla, je lui gâche la nuit, et peut-être Vale tout entier. Si je me tais, elle l'apprendra par quelqu'un d'autre.`);
  const i = await choose(['Lui montrer le plan. Maintenant.', 'Le garder pour moi, le temps de comprendre.']); F.moz_plan = i === 0 ? 'dit' : 'tu';
  if (i === 0) await D(`*pose reach
C'était autour de la boîte.
*wait 700
LEI: C'est mon écriture.
*wait 500
LEI: Je l'ai dessiné à l'automne dernier. Pour une école de sourds, à La Marsa. Vale m'avait dit qu'ils n'avaient pas trouvé l'argent.
La note est de lui. « K. en veut douze. »
*wait 800
LEI: On le lui a volé. Ou on l'a forcé.
C'est possible.
LEI: Vous dites ça comme un médecin.
*wait 500
LEI: Merci de me l'avoir montré ce soir. Je vais vous en vouloir jusqu'à demain midi. Ensuite, ça ira.`);
  else await D(`Je replie le calque. Il fait un bruit terrible.
LEI: Qu'est-ce que c'est ?
Le papier d'emballage.
*wait 500
LEI: Vous mentez mal, Jones. Quand vous mentez, vous vérifiez que votre chapeau est là.
*pose chapeau
*wait 400
LEI: Bien. Vous me le direz quand vous aurez fini de me protéger. J'espère que ce sera avant que j'en aie besoin.`);
  gagne('moz_plan', 5);
}
async function mozFin() {
  await D(`*sfx eau
PAS: On rentre.
*wait 700
Il l'a dit tout bas, vers l'eau. Pas vers nous.
*wait 900
La lagune ne fait pas un rond.`);
  await enquete('dessin');
  lose('moz_plan', 'moz_dessin', 'moz_notes');
  await suivant('G: Trapani, Rome, Brindisi, Athènes, Istanbul. Six jours, quatre hydravions, et une boîte bleue que personne n\'a voulu peser.');
}
