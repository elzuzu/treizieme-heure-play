'use strict';
/* CHAPITRE 9 — PALERME. Les saints sans visage. Lundi 26 juin 1939, matin. Drapeaux : cir_… ; drapeau durable : cire ('vivant' : le graveur témoigne ; 'mort' : il reste mort et tranquille). */
C('PLE', 'Donna Assunta', '#e8c8d8', null);
CH[8] = {
  titre: 'Les saints sans visage', lieu: 'Palerme', ville: 'Palerme', date: '26 juin 1939, au matin', image: 'cine_08a', debut: 'pal_garage', entree: 'def',
  but: () => F.cir_carnet ? 'Quitter la crypte avant dix heures, avec un mort, un carnet et mon visage.' : F.cir_niche ? 'Ouvrir le cabinet des visages, dans la crypte.' : G.s.seen['room:pal_catacombes'] ? 'Rendre leurs noms aux morts des catacombes. La porte du graveur est à ce prix.' : 'Trouver Maestro Ceraulo, graveur, enterré samedi, visible jusqu\'à onze heures.',
  resume: 'Le poinçon de la lune de cuivre mène à Maestro Ceraulo, graveur et cirier, officiellement mort depuis samedi. Il fabrique les visages des faux morts de Kessler. Il en a fait deux de Jones : un pour porter, l\'autre pour enterrer.',
  garde: [], acquis: { f: { cire: 'mort' }, inv: [] },
  async intro() {
    music('crypte');
    await art('cine_08a', `N: Palerme, lundi 26 juin 1939, dix heures moins vingt.
G: Voilà. C'est moi.
*wait 500
G: Je m'étais toujours demandé de quoi j'aurais l'air, une fois mort. Bien coiffé, apparemment.
G: Il a les yeux fermés, il ne dit rien, il ne perd pas son chapeau. Tout le monde va le préférer.
*wait 500
N: Il faut reprendre un peu plus tôt. Vers huit heures, dans un garage.`);
    await go('pal_garage', 'def');
  },
};
const cirAmi = () => F.cale !== 'cylindres' || F.opr_excuse;
/* on peut préparer la sortie dès qu'on a trouvé Ceraulo et qu'on sait pour dix heures (bon de livraison ou carnet) : pas besoin d'avoir tout visité avant */
const cirSait = () => F.cir_carnet || F.cir_niche && F.cir_bon;
const cirSelon = o => ({ toString: () => parVoie(o) });

/* ---------- objets ---------- */
I('courroie_cir', 'la sangle de Garibaldi', 'Deux mètres de cuir gras et une boucle de laiton. Garibaldi était une mule. Elle a tiré ce théâtre pendant vingt ans, et personne ne lui a élevé de statue.');
I('brioche_cir', 'la brioche', { look: 'Ronde, dorée, encore tiède. En Sicile, on ne discute de rien de sérieux avant d\'en avoir mangé une.', use: 'Elle est pour un mort. Je me retiens. C\'est une phrase que je n\'aurais pas cru dire.' });
I('cle_soleil', 'la clé au soleil', 'Lourde, avec un petit soleil dans l\'anneau. Il sourit comme quelqu\'un qui a hérité.');
I('plaques_cir', 'les cinq plaques', { look: tour('Cinq plaques de laiton, cinq noms, cinq épitaphes. Et cinq petits anneaux pour les suspendre.', '« Ruggero Amato. On lui demandait des ordres. Il consultait le ciel. »\n« Agata Spadaro. Elle aimait les roses. Elle choisissait toujours la première. »', '« Pippo Riso. Il devait aller à la plage dimanche. »\n« Concetta Vasile. Trois maris en neuf ans. Elle n\'avait plus le temps de se changer. »', '« Corrado Filangeri. Il n\'a manqué aucune première. Il est mort à l\'entracte. »'), pensee: 'Lire les plaques > Lire la suivante' });
I('masque_cir', 'mon visage', { look: tour('Moi, en cire d\'abeille. Il a oublié une ride. Ou il a été poli.', 'La cicatrice du menton est du bon côté. C\'est donc le modèle à enterrer. L\'autre modèle se promène.'), use: 'Je le mets devant mon visage. Même tête, un peu plus calme.' });
I('carnet_cire', 'le carnet de commandes', { look: tour('« Mars. Vale, A., professeur. Un visage. Livré à la thonerie de Marsala. Mort prévue en mai, remise. »\n« Avril. Un lord anglais, deux notaires, une chanteuse. »', '« Juin. Jones, H., deux exemplaires. Un à porter, livré à Paris. Un à enterrer. Date du décès : en blanc. »\nLa date est en blanc. Quelqu\'un a tout de même écrit « juillet » au crayon, puis l\'a gommé.', '« Retrait lundi, dix heures, par la grille. Mot de passe : Sa place est dans un musée. »\nIls ont fait de ma phrase un mot de passe. Je devrais toucher quelque chose.'), pensee: 'Lire le carnet > Tourner la page' });
X('brioche_cir', 'masque_cir', () => D('Il ne la mangera pas. C\'est même à ça qu\'on nous distingue.'));
X('carnet_cire', 'plaques_cir', () => D('Des noms de vrais morts d\'un côté, des visages de faux de l\'autre. Entre les deux, il manque quelqu\'un qui tienne les comptes.'));

RELIQUE('de_prince', 8, 'le dé du prince', 'Ivoire et plomb, vers 1780. Il tombe toujours sur le six. Le prince a quand même perdu le palais : il pariait sur le cinq.');
RELIQUE('dent_dragon', 8, 'la dent de dragon', 'Achetée une fortune en 1761 par le prince. C\'est une dent de cachalot. On le lui a dit. Il a payé le savant, et gardé l\'étiquette.');
COUPURE('journal_pal26', 8, 'Le journal du 26 juin 1939', 'Le roi et la reine d\'Angleterre sont rentrés jeudi à Southampton. En Amérique, le président Roosevelt leur a fait servir des saucisses dans du pain. Londres parle d\'une amitié solide. On ne dit rien de la moutarde.\nÀ New York, mercredi, Joe Louis remet son titre en jeu contre Tony Galento, cafetier, qui ne cache pas son goût pour la bière.\nCuriosité : un milliardaire achète un quotidien, pour que la vérité y soit enfin dite. Il a commencé par la rubrique des milliardaires.');

/* ---------- objectifs ---------- */
OBJ(8, 'camion', 'Réparer le camion de Nino', () => 1, () => F.cir_camion, ['Le moteur a perdu une courroie. Nino connaît un marchand, à cent kilomètres.', 'Il faut du cuir long et solide. Tout un mur du garage en est couvert.', 'Prends une sangle parmi les harnais, sur le mur de gauche, et mets-la sur le moteur du camion.']);
OBJ(8, 'palais', 'Entrer dans le palais', () => 1, () => G.s.seen['room:pal_palais'], ['Quelqu\'un, dans cette ruelle, voit passer tous les enterrements.', 'Donna Assunta pleure pour de l\'argent. Elle voudrait qu\'on la fasse pleurer gratis.', 'Parle au balcon, demande la clé du palais, et raconte d\'où vient ton prénom. Puis prends la clé dans le panier et ouvre la porte rouge.']);
OBJ(8, 'gris', 'Passer le garde du palais', () => F.cir_vuotto, () => F.cir_otto, ['Il est très patient. Trop.', 'Il ne cligne pas des yeux, il brille, et il sent le miel.', 'Parle-lui trois fois, ou regarde-le de très près. Un coup de fouet donne la réponse plus vite.']);
OBJ(8, 'voute', 'Descendre sous le palais', () => F.cir_otto, () => G.s.seen['room:pal_catacombes'], ['Un garde en cire ne garde pas grand-chose.', 'Il se tenait devant une voûte. Il en sort un air frais, avec un peu d\'encens.', 'Au fond du palais, passe la voûte sous l\'escalier.']);
OBJ(8, 'muettes', 'Rendre la voix au clavecin', () => F.cir_muettes && !F.cir_voix, () => F.cir_plaques, ['Cinq notes se taisent. Leïla dit qu\'elles ne sont pas cassées.', 'Quelque chose appuie sur les cordes. On ne le voit pas de l\'extérieur.', 'Ouvre le clavecin et prends ce qu\'on a jeté dessus.']);
OBJ(8, 'vers', 'Retrouver le poème du prince', () => (F.cir_v1 || F.cir_v2 || F.cir_v3) && !F.cir_leviers, () => F.cir_v1 && F.cir_v2 && F.cir_v3, ['Les tableaux sont vendus. Les titres sont restés, et ils se suivent.', 'Il y en a trois, sur le mur du palais. Ils sont numérotés.', 'Lis les trois cadres vides : à gauche, puis les deux du fond, entre les fauteuils et les fenêtres.']);
OBJ(8, 'noms', 'Rendre leurs noms aux morts', () => F.cir_voix || F.cir_plaques && G.s.seen['room:pal_catacombes'], () => F.cir_niche, ['On a volé cinq plaques. Elles ne sont pas loin : les hommes en gris travaillaient dans le palais.', 'Le clavecin a cinq notes muettes. Quelque chose est posé sur les cordes.', 'Ouvre le clavecin du palais, prends les plaques, et rends-les : l\'officier est Ruggero, la dame en rouge Agata, le canotier Pippo, la dame voilée Concetta, le haut-de-forme Corrado.']);
OBJ(8, 'dejeuner', 'Donner à manger au défunt', () => F.cir_faim, () => F.cir_mange, ['Il est mort depuis samedi. Personne ne lui a monté de petit déjeuner.', 'Nino ne travaille jamais le ventre vide. Regarde sur son établi.', 'Prends la brioche de Nino, dans le garage, et porte-la à Ceraulo, dans la crypte.']);
OBJ(8, 'cabinet', 'Ouvrir le cabinet des visages', () => F.cir_niche, () => F.cir_carnet, ['Quatre leviers, quatre éléments. Le prince aimait les vers et les tableaux.', 'Dans le palais, les tableaux ont disparu, mais leurs titres sont restés sur le mur. Ils sont numérotés. Ensuite, il faudra de la lumière, et pas de flamme.', 'Leviers, dans l\'ordre : la flamme, la montagne, le nuage, la vague. Puis sers-toi du cabinet : bascule les miroirs pour y conduire le rayon qui tombe de la coupole.']);
/* ce que Ceraulo exigera avant de partir */
const cirReste = () => { const L = [!F.cir_carnet && 'ouvre le cabinet des visages', !F.cir_camion && 'répare le camion de Nino', !F.cir_mange && 'porte la brioche de Nino à Ceraulo'].filter(Boolean); return L.length ? 'D\'abord, ' + L.join(', ') + '. ' : ''; };
OBJ(8, 'sortie', 'Sortir avant dix heures', () => cirSait(), () => F.cir_fini, [cirSelon({ ruse: 'Les hommes en gris attendent un Jones. Ils ne savent pas lequel.', equipe: 'Ceraulo n\'a pas aimé son enterrement. On peut lui en offrir un autre.', action: 'Ils viennent chercher mon visage. Autant leur montrer l\'original, et courir.' }), cirSelon({ ruse: 'Mon double a la cicatrice du mauvais côté. Il y a de la cire rose sur l\'établi du graveur.', equipe: 'Un bel enterrement commence par une bonne pleureuse. Et le corbillard doit démarrer.', action: 'Il faut quelqu\'un en bas de la ruelle, moteur en marche.' }), INDICE(() => cirReste() + parVoie({ ruse: 'Sers-toi de l\'établi, dans la crypte : quatre mesures de cire exactement (8 dans 5, 5 dans 3, 3 dans 8, 5 dans 3, 8 dans 5, 5 dans 3). Puis dis à Ceraulo que nous partons. Le mot de passe est dans le carnet.', equipe: 'Parle à Donna Assunta, au balcon, et commande-lui un enterrement. Puis dis à Ceraulo que nous partons. Sur la bascule, il faudra ajouter vingt kilos.', action: 'Demande à Nino de garer le camion en bas de la ruelle. Puis dis à Ceraulo que nous partons.' }))]);

/* ================= LE GARAGE ================= */
R('pal_garage', {
  ch: 8, libre: 1, name: 'Le garage de Nino', bg: 'bg_pal_garage', amb: 'garage', music: 'palerme', sc: [745, 350, 1000, 500],
  walk: [[60, 835], [350, 810], [460, 775], [600, 768], [1210, 778], [1400, 752], [1500, 712], [1590, 705], [1825, 712], [1845, 770], [1850, 890], [1760, 945], [1690, 1000], [1660, 1040], [230, 1040], [195, 985], [105, 925]],
  obs: [],
  fg: [],
  entry: { def: [420, 900, 'r'], pal_ruelle: [1690, 760, 'l'], fin: [900, 900, 'r'] },
  first: `Le garage de Nino. Le théâtre des pupi y dort, sur quatre roues.
NIN: Le petit théâtre, dottore ! Celui pour les villages. Ici, au moins, personne ne l'a loué.
LEI: Marsala est à cent trente kilomètres. Avec ce camion, comptez la journée.
NIN: Avec ce camion, comptez d'abord le camion.
*wait 300
Avant Marsala, il me faut un mort. Il reçoit jusqu'à onze heures.`,
  actors: {
    nin: { c: 'NIN', x: 1010, y: 815, manies: [7], if: () => !F.cir_fini, talk: () => cirNino(), look: () => D(cirAmi() ? 'Il a mis une chemise propre pour la mécanique. Il dit que le moteur est sensible à la politesse.' : 'Il me répond quand je lui parle. Il finit même ses phrases. C\'est très froid.'), pensee: 'Parler mécanique avec Nino > Reparler à Nino|Regarder Nino', on: { courroie_cir: 'NIN: Pas sur moi, dottore. Sur le moteur.', cle_soleil: 'NIN: La porte rouge ! Petit, je jetais des cailloux au soleil. Il ne m\'en a jamais voulu.', masque_cir: 'NIN: Oh. ... Il est bien. Il est mieux que vous le matin.', brioche_cir: 'NIN: Ne me la montrez pas si c\'est pour la donner à un autre.', '*': 'NIN: Ça n\'entre pas dans un moteur. Et j\'ai déjà vu entrer beaucoup de choses.' } },
    lei: { c: 'LEI', x: 1395, y: 822, flip: true, if: () => !F.cir_dedans, talk: () => cirLeila(), look: 'Elle écoute le moteur sans le toucher, et elle lui parle à voix basse. Je n\'écoute pas. Ça a l\'air personnel.', pensee: 'Demander à Leïla son diagnostic > Déranger encore Leïla|Regarder Leïla écouter le moteur', on: { courroie_cir: () => cirReparer(), '*': 'LEI: Si ce n\'est pas une courroie, ça attendra.' } },
  },
  props: {
    brioche: { img: 'pr_cir_brioche', x: 250, y: 592, h: 46, n: 'le petit déjeuner de Nino', if: () => !F.cir_brioche, at: [280, 850, 'b'], look: 'Une brioche, de la glace aux amandes. C\'est ainsi qu\'on commence la journée, ici. Je comprends mieux qu\'on ne soit pas pressé de la finir.', take: () => cirBrioche(), pensee: { take: 'Prendre la brioche', look: 'Regarder ce petit déjeuner' } },
    journal: { img: 'pr_journal', x: 105, y: 594, h: 36, n: 'le journal', if: () => !connait('journal_pal26'), at: [180, 860, 'b'], look: 'Le journal du matin. Nino s\'en est servi pour caler l\'établi, puis il l\'a lu.', take: async () => { await trouve('journal_pal26'); await D('La page des sports, d\'abord. Je n\'irai pas plus loin tout de suite.'); }, pensee: 'Prendre le journal|Regarder le journal' },
  },
  hs: {
    harnais: { n: 'les harnais', r: [45, 265, 400, 345], at: [360, 830, 'b'], look: tour('Des colliers, des brides, des sangles. Le tout graissé, brossé, aligné. Il n\'y a plus de mule depuis onze ans.', 'Au-dessus du plus grand collier, un clou et une cocarde. « Garibaldi. 1909-1928. »\nNIN: La mule, dottore. Pas le général. Le général, on ne l\'a jamais vu tirer quoi que ce soit.'), take: () => F.cir_camion || has('courroie_cir') ? D('Une sangle a suffi. Le reste, c\'est de la famille.') : D(`*pose mur
*sfx metal
*give courroie_cir
NIN: C'était à Garibaldi !
Je peux la reposer.
NIN: ... Non. Elle aurait voulu continuer.`), pensee: { take: 'Emprunter une sangle > Emprunter autre chose', look: 'Passer les harnais en revue' } },
    etabli: { n: 'l\'établi', r: [0, 545, 360, 255], at: [280, 850, 'b'], look: 'Des clés anglaises, un bras de chevalier, une boîte marquée « vis pour plus tard ».', open: 'Dans le tiroir : des yeux de verre, une moustache de rechange, et une photo de deux garçons devant un camion. Le plus grand ouvre la bouche. Il doit chanter.', pensee: { open: 'Ouvrir le tiroir', look: 'Regarder l\'établi' } },
    fenetre: { n: 'la fenêtre', r: [230, 60, 135, 200], look: 'La vigne entre par la fenêtre. Personne ne lui a dit que c\'était fermé.' },
    scene: { n: 'le petit théâtre', r: [640, 235, 395, 240], at: [840, 810, 'b'], look: tour('Une scène d\'un mètre cinquante, une baie peinte, un rideau qui a connu trois Italies.', 'NIN: Hier, à la fin, il ne restait plus un spectateur. Et vous savez quoi ? Ils ont tous redemandé quand on jouait.'), open: 'Derrière le rideau, une banquette, des couvertures, et vingt chevaliers assis bien droits. Il reste une place.', pensee: { open: 'Regarder derrière le rideau', look: 'Admirer la petite scène' } },
    pal1: { n: 'le chevalier peint', r: [555, 262, 78, 215], look: 'Roland, de profil. Le même nez que partout. On doit se le transmettre avec le camion.' },
    pal2: { n: 'l\'autre chevalier peint', r: [1048, 222, 85, 255], look: 'Il regarde la route. Il serait bien le seul à le faire, d\'après ce que je sais de la conduite de Nino.' },
    medaillon: { n: 'le médaillon', r: [738, 500, 192, 100], look: 'Un port, un château, une mer sans une ride. Peint sur bois, verni, verni encore. Il a dû voir plus de kilomètres que de vagues.' },
    fleur: { n: 'le fronton du camion', r: [640, 125, 390, 105], look: 'Une fleur rouge, des volutes, assez de dorure pour une petite cathédrale. Dans les descentes, ça doit être un spectacle.' },
    bache: { n: 'la bâche', r: [1045, 145, 262, 130], look: 'Rapiécée avec des morceaux de décor. Il y a un bout de ciel, un bout de désert, et la moitié d\'un éléphant.' },
    cabine: { n: 'la cabine', r: [1165, 350, 130, 300], at: [1235, 815, 'b'], look: 'Deux places devant. Nous serons quatre, dont un mort. Je prendrai le marchepied.', open: 'NIN: La portière s\'ouvre de l\'intérieur, dottore. Et de l\'intérieur, elle ne s\'ouvre pas.', pensee: { open: 'Ouvrir la portière', look: 'Compter les places' } },
    moteur: { n: 'le moteur', r: [1300, 440, 190, 225], at: [1430, 800, 'b'], look: () => D(F.cir_camion ? 'La sangle de Garibaldi tourne sur sa poulie. Le moteur a un petit bruit de trot.' : 'Radiateur, bougies, tout y est. Sauf ce bout de caoutchouc déchiré, là. C\'était la courroie du ventilateur.'), use: () => D(F.cir_camion ? 'NIN: Pas maintenant ! S\'il démarre deux fois dans la même matinée, il va se croire en vacances.' : 'NIN: Essayez, essayez.\n*sfx moteurcoupe\nIl tousse, il chauffe, il s\'arrête. Il manque la courroie.'), on: { courroie_cir: () => cirReparer(), plaques_cir: 'Ce serait la première fois qu\'un camion porte cinq plaques et n\'avance pas.' }, pensee: { use: 'Faire démarrer le moteur', look: 'Regarder sous le capot' } },
    roue: { n: 'la roue arrière', r: [600, 592, 135, 150], look: 'Le pneu est lisse comme un galet.\nNIN: Il glisse très bien.' },
    poutres: { n: 'la charpente', r: [680, 0, 620, 110], look: 'Des chevrons du temps des Bourbons. Ils ont abrité des carrosses, puis des mules, puis ce camion. On appelle ça le progrès, et il perd de l\'huile.' },
    cour: { n: 'le bougainvillier', r: [1575, 420, 140, 210], look: 'Un bougainvillier dans un pot trop petit. Il a pris le mur, faute de mieux.' },
    montagne: { n: 'la montagne', r: [1600, 275, 225, 90], look: 'Le mont Pellegrino. La sainte de la ville habite là-haut. Hier soir, on l\'a beaucoup appelée.' },
    porte: { n: 'la grande porte', r: [1572, 200, 265, 490], at: [1705, 745, 'b'], exit: 'pal_ruelle', look: 'La cour, puis la ruelle, puis le palais. Un enterrement passe par là tous les deux jours, d\'après Nino.', pensee: 'Sortir vers la ruelle|Regarder dehors' },
  },
});
async function cirBrioche() {
  if (cirAmi()) { F.cir_brioche = 1; return D(`NIN: Prenez, dottore ! C'est pour qui ?
Pour un mort.
NIN: Alors prenez aussi la glace. ... Non, laissez la glace.
*give brioche_cir`); }
  await D('NIN: Ça, c\'est à moi.'); return cirExcuse();
}
async function cirExcuse() {
  const i = await choose(['Nino, à Tunis, j\'ai pris la caisse au lieu de te prendre, toi. Je le regrette.', 'Je te la paie.']);
  if (i === 1) return D('NIN: Elle n\'est pas à vendre. Elle est à partager, et je ne partage pas avec vous.');
  F.opr_excuse = 1; F.cir_brioche = 1; await D(`*wait 500
NIN: Vous avez attendu que j'aie la bouche pleine pour me dire ça.
*wait 300
NIN: Prenez la brioche. La glace, c'est quand vous aurez racheté le canot.
*give brioche_cir
*pts opr_excuse 5`);
}
async function cirReparer() {
  if (F.cir_camion) return D('Elle est posée. N\'y touchons plus.');
  await D(`*pose tire
*lose courroie_cir
*sfx mecanisme
LEI: Un tour ici, un tour là. La boucle vers l'extérieur. Tirez. Plus fort. Vous avez eu une mule ?
J'ai eu un doyen.
*sfx moteur
*wait 500
Le moteur part. Il hennit un peu, entre la deuxième et la troisième.
NIN: Garibaldi ! C'est elle ! Elle faisait pareil dans les côtes !
*set cir_camion
*pts cir_camion 10`);
}
async function cirNino() {
  await tree('cir_nin', [
    { q: 'Qu\'est-ce qu\'il a, ce camion ?', if: () => !F.cir_camion, a: `NIN: La courroie. Elle a lâché dans la côte, hier. Il m'en faut une autre.
Où est-ce que ça se trouve ?
NIN: À Trapani, chez un cousin. Cent kilomètres.
Et pour y aller ?
NIN: ... Il faut une courroie.` },
    { q: 'On trouverait du cuir plus près, non ?', if: () => !F.cir_camion && !has('courroie_cir'), a: `NIN: Du cuir ? Dans un garage ?
*vers NIN 470 805
Il s'adosse aux harnais pour réfléchir.
*wait 700
*vers NIN 1010 815` },
    { q: 'Des nouvelles de Bianca ?', a: () => D(F.tano === 'rendue' ? `NIN: Elle est passée à l'aube. Elle a laissé un bidon d'essence, et une boîte de pastilles à la violette. Elles sont mauvaises, dottore. J'en ai mangé six.
NIN: Le fondeur lui fera une casserole. Une seule. Elle dit qu'elle chantera quand l'eau bouillira, mais juste.` : `NIN: Elle a envoyé un bidon d'essence. Avec une facture.
Combien ?
NIN: Il y a écrit : « Essence, offerte. Promesse du docteur Jones, à crédit. » Et c'est signé Mirabella.`) },
    { q: 'Et ton frère ?', a: `NIN: J'ai reçu une carte. « Il fait beau, la tante est gentille. » C'est son écriture.
Rassurant.
NIN: Turi ne met jamais d'accents. Là, il y en a partout. Quelqu'un regardait par-dessus son épaule.
NIN: Et il y avait une tache. J'ai goûté. C'est de la saumure de thon.
*set cir_turi` },
    { q: 'Tu connais Maestro Ceraulo ?', a: `NIN: Il a sculpté la tête de notre Renaud. Quarante ans qu'il travaille au palais, sous le palais. On l'a enterré samedi.
Tu y étais ?
NIN: Dottore. J'ai fait le cheval.
NIN: Pour le reste, demandez à Donna Assunta, au balcon. Elle a pleuré. C'est son métier.` },
    { q: 'Gare-toi en bas de la ruelle, moteur en marche.', if: () => voie('action') && cirSait() && !F.cir_prep, a: () => D(F.cir_camion ? `NIN: Pour aller vite ou pour aller loin ?
Pour attendre.
NIN: C'est ce qu'il fait de mieux.
*set cir_prep
*pts cir_prep 10` : 'NIN: Moteur en marche ? Dottore, il faudrait d\'abord un moteur.'), keep: 1 },
    { q: 'Le corbillard, ça se loue ?', if: () => voie('equipe') && cirSait() && !F.cir_noir, a: `NIN: Pour qui ?
Le même que samedi.
NIN: Encore ? ... Je mets des plumes noires. Et je peux refaire le cheval.
*set cir_noir` },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function cirLeila() {
  await tree('cir_lei', [
    { q: 'Vous savez réparer un camion ?', a: `LEI: Je répare des montres. Une montre, c'est un camion qui arrive à l'heure.` },
    { q: 'Que cherchez-vous chez ce graveur ?', a: `LEI: Le poinçon de la lune. Un visage sans yeux. J'ai trouvé le même au dos de votre photo de Lisbonne.
LEI: Quelqu'un fabrique les voix, quelqu'un fabrique les images. Il manquait quelqu'un pour les corps.` },
    { q: 'Vous avez dormi ?', a: () => D(F.tano === 'rendue' ? `LEI: J'ai relevé le sillon jusqu'à trois heures. Ensuite, j'ai rendu le disque.
LEI: Elle l'a emporté dans une couverture. Je lui ai tenu la porte. Je n'ai rien trouvé d'autre à faire.` : `LEI: J'ai caché votre preuve chez un marchand de couvercles, au milieu de deux cents couvercles.
LEI: Il l'a mise en vitrine. Il dit que c'est le plus beau.`) },
    { q: 'Et Vale, il aurait dit quoi de tout ça ?', a: `LEI: Il aurait demandé pardon au moteur avant de l'ouvrir.
LEI: Et il aurait eu raison. Il y a un nid dans le filtre.` },
    { q: 'Je vous laisse travailler.', end: 1 },
  ]);
}

/* ================= LA RUELLE ================= */
/* l'éventail de Donna Assunta : il bat quand elle parle */
const CIRVENT = () => { const t = G.time || 0, p = G.talk && G.talk.code === 'PLE'; return Math.sin(t * (p ? 11 : 2.2)) * (p ? 3.4 : 1.2); };
/* Donna Assunta : cachée derrière ses géraniums, elle se redresse quand elle parle, et elle replonge */
const CIRPLE = { u: 0, t: -9, d: 0, rit: 0 };
function cirPle() {
  const t = G.time || 0, p = F.cir_vuple && G.talk && G.talk.code === 'PLE', d = Math.max(0, Math.min(.1, t - CIRPLE.d)); CIRPLE.d = t; if (p) { CIRPLE.t = t; CIRPLE.rit = /CHIEN|je pleure\. Reg/.test(G.talk.text || ''); }
  CIRPLE.u = Math.max(0, Math.min(1, CIRPLE.u + (t - CIRPLE.t < 1.6 ? d : -d) / .32)); return CIRPLE.u * CIRPLE.u * (3 - 2 * CIRPLE.u);
}
/* ils sont déjà là quand la lumière revient : posés sous le noir, avant l'image. L : [[nom, personnage], …] */
// personne en double : celui du lieu qui porte le même code s'efface jusqu'au prochain changement de lieu
function cirSeuls(lieu, L) { const A = ROOMS[lieu].actors || {}; for (const k in A) if (L.some(([id, a]) => id !== k && a.c === A[k].c) && vis(A[k])) A[k].parti = 1; }
async function cirArrive(lieu, e, L) {
  const met = () => (cirSeuls(lieu, L), L).map(([id, a]) => { const p = appear(id, a); a.t0 = -9; return p; }); if (HEADLESS) { await go(lieu, e); return met(); }
  L.forEach(([, a]) => filmCharge(aimg(a))); await loadAll(L.flatMap(([, a]) => sheetNames(aimg(a)))); const av = G.tmpActors, p = go(lieu, e);
  await new Promise(r => (function f() { if (G.tmpActors !== av && G.s.room === lieu) { met(); r(); } else requestAnimationFrame(f); })()); await p;
}
/* la rue en deuil : chacun suit Leïla, à son pas, en sortant par la porte rouge. [planche, hauteur de la planche, décalage de voie] */
const CIRRUE = [[4, 456, 0], [1, 370, 14], [5, 424, -8], [2, 454, 10], [3, 377, 16], [0, 477, -4]];
function cirDeuil(i) {
  const l = G.room && G.room.id === 'pal_ruelle' && F.cir_deuil && actorOf('LEI'); if (!l) return [1870, 872, 0, 0]; const x = l.x + 158 + i * 138 + (i % 2) * 14; if (x >= 1870) return [1870, 872, 0, 0];
  const u = Math.max(0, Math.min(1, (1740 - x) / 170)), m = l.va ? Math.sin(x / 26 + i) : 0; return [x, 872 + (930 + CIRRUE[i][2] - 872) * u - Math.abs(m) * 5, 1, m * 1.1];
}
R('pal_ruelle', {
  ch: 8, name: 'La ruelle du soleil', bg: 'bg_pal_ruelle', amb: 'rue', music: 'palerme', sc: [858, 355, 1040, 455],
  walk: [[104, 875], [350, 855], [440, 842], [900, 842], [1385, 864], [1500, 872], [1835, 888], [1845, 960], [1845, 1040], [112, 1040], [108, 940]],
  obs: [],
  fg: [{ z: 4, p: [[880, 160], [937, 141], [937, 148], [880, 168]] }, { z: 4, p: [[725, 222], [800, 195], [800, 202], [725, 229]] }, { z: 2000, p: [[0, 0], [120, 0], [96, 180], [70, 330], [84, 500], [82, 645], [80, 760], [92, 905], [94, 935], [0, 968]] }, { z: 2000, p: [[1815, 0], [1920, 0], [1920, 1080], [1858, 1080], [1870, 835], [1864, 742], [1892, 655], [1886, 330], [1840, 185], [1855, 120]] }],
  entry: { def: [540, 880, 'r'], pal_garage: [540, 880, 'r'], pal_palais: [1680, 930, 'l'], fin: [1500, 940, 'l'] },
  first: `Une ruelle en pente, du linge, une Madone, une porte rouge avec un soleil. Il ne manque qu'un chat.
*sfx chat
Bon.
PLE: Vous êtes en retard ! L'enterrement était samedi !
Une voix, là-haut, derrière les géraniums. Je ne vois qu'un éventail.`,
  actors: { ple: { c: 'PLE', img: 'pj_leila', look: 0, x: 870, y: 760, h: 238, deco: 1, cache: 1, noShadow: 1, fixe: 1, if: () => F.cir_vuple } },   // jamais dessinée : c'est la place de ses mots, sous le balcon (elle-même, c'est l'objet assunta)
  props: {
    eventail: { img: 'pr_cir_eventail', get x() { return 800 + CIRVENT(); }, get y() { return 166 - CIRVENT() / 2; }, h: 74, z: 1, ombre: 0, if: () => cirPle() < .1 },
    assunta: { get img() { return 'pj_assunta_' + (CIRPLE.rit ? 2 : G.talk && G.talk.code === 'PLE' ? 1 : 0); }, x: 850, get y() { return 226 + (1 - cirPle()) * 122; }, get h() { return CIRPLE.rit ? 133 : 125; }, z: 2, ombre: 0, clip: [[740, 0], [960, 0], [960, 218], [740, 218]], if: () => !PAMEE.t && cirPle() > 0 },
    evanouie: { get img() { return ['pr_cir_evanouie', 'pr_cir_portee_1', 'pr_cir_portee_2'][cirPamee()[5]]; }, get x() { return cirPamee()[0]; }, get y() { return cirPamee()[1]; }, get h() { return cirPamee()[2]; }, get z() { return cirPamee()[4] ? 970 : 2; }, ombre: 0, get clip() { return cirPamee()[4] ? null : [[500, 0], [1250, 0], [1250, 178], [1010, 172], [935, 145], [722, 225], [500, 225]]; }, fx: { rot: { get v0() { return cirPamee()[3]; }, get v1() { return cirPamee()[3]; }, t: 0, d: 1 } }, if: () => PAMEE.t },
    brasg: { img: 'pr_cir_avantbras_g', get x() { return cirBras('SBI', 1)[0]; }, get y() { return cirBras('SBI', 1)[1]; }, get h() { return cirBras('SBI', 1)[2]; }, z: 971, ombre: 0, if: () => cirRecue() },   // leurs bras de devant repassent par-dessus elle
    brasd: { img: 'pr_cir_avantbras_d', get x() { return cirBras('GRB', -1)[0]; }, get y() { return cirBras('GRB', -1)[1]; }, get h() { return cirBras('GRB', -1)[2]; }, z: 971, ombre: 0, if: () => cirRecue() },
    geraniums: { img: 'pr_cir_pot', x: 843, y: 268, h: 136, z: 3, ombre: 0 },
    ...Object.fromEntries(CIRRUE.map(([n, H], i) => ['deuil' + n, { img: 'pr_cir_deuil_' + n, get x() { return cirDeuil(i)[0]; }, get y() { return cirDeuil(i)[1]; }, get h() { return depthH(cirDeuil(i)[1], ROOMS.pal_ruelle) * H / 480; }, get ombre() { return cirDeuil(i)[0] < 1680 ? 1 : 0; }, get clip() { return cirDeuil(i)[0] < 1664 ? null : [[1300, 300], [1764, 300], [1764, 960], [1300, 960]]; }, if: () => F.cir_deuil && cirDeuil(i)[2] > 0 }])),
    biere: { img: 'pr_cir_biere', x: 1180, y: 988, h: 176, z: 974, ombre: 0, if: () => F.cir_biere },
    bierombre: { img: 'pr_cir_bierombre', get x() { const b = ROOMS.pal_ruelle.props.biere; return b.suit ? b.suit()[0] : 1180; }, y: 999, h: 46, z: 1.5, ombre: 0, if: () => F.cir_biere },
    voile: { img: 'pr_cir_voile', x: 1610, y: 935, h: 389, get z() { const a = actorOf('LEI'); return a ? a.y + 1 : 936; }, ombre: 0, if: () => F.cir_voile },
    pot: { img: 'pr_cir_pot', x: 930, y: 262, h: 98, z: 1000, ombre: 0, if: () => F.cir_pot },
    panier: { img: 'pr_cir_panier', x: 860, y: 800, h: 415, n: 'le panier', if: () => F.cir_panier && !F.cir_clepris, at: [860, 880, 'b'], take: () => D('*pose reach\n*give cle_soleil\nSous la serviette, une clé longue comme la main. Et un caramel. Je prends la clé.\nPLE: Le caramel aussi ! Vous êtes maigre comme un cierge !\n*sfx grille\n*bouge panier 0 -640 1000\n*set cir_clepris'), look: 'Le panier descend du balcon au bout d\'une corde. Le facteur, le boulanger et les secrets utilisent le même.', pensee: 'Prendre ce qu\'il y a dans le panier|Regarder dans le panier' },
  },
  hs: {
    balcon: { n: 'le balcon de Donna Assunta', r: [728, 0, 285, 390], at: [860, 885, 'b'], talk: () => cirAssunta(), look: tour('Des volets verts, un pot de fleurs, un éventail. Toute la surveillance du quartier tient sur deux mètres carrés.', 'Elle est derrière le volet gauche. Quand je regarde à gauche, elle passe à droite.'), pensee: { talk: 'Saluer la dame du balcon > Reparler au balcon', look: 'Chercher la dame derrière les volets' }, on: { brioche_cir: 'PLE: Gardez-la, elle est d\'hier. Je l\'ai vue passer hier.', masque_cir: 'PLE: Madonna ! ... Il est mieux que dans le journal. Vous le vendez ?', cle_soleil: 'PLE: Ne me la rendez pas ! Tant que c\'est vous qui l\'avez, ce n\'est plus moi qui suis coupable.', plaques_cir: 'PLE: Le petit Riso ! Il m\'avait promis des glaces. Remettez-les où elles étaient. Un mort sans nom, on ne sait plus pour qui on pleure.', '*': 'PLE: Mettez-le dans le panier, je vous dirai si c\'est utile.' } },
    porte: { n: 'la porte rouge', r: [1535, 390, 305, 460], at: [1688, 905, 'b'], exit: () => cirPorte(), son: 'porte', look: () => D(F.cir_porte ? 'Ouverte. Le soleil a l\'air soulagé.' : 'Chêne, peinture sang-de-bœuf, serrure du dix-huitième siècle. Des traces de cire rose sur le seuil. Quelqu\'un livre des bougies, ou des gens.'), on: { cle_soleil: async () => { const p = await cirPorte(); if (p) await go(p); }, fouet: 'Elle fait trois mètres de haut. Elle en a vu d\'autres, et de mieux montés.' }, pensee: 'Entrer dans le palais|Examiner la porte rouge' },
    soleil: { n: 'le soleil doré', r: [1570, 160, 240, 220], look: tour('Douze rayons, un visage, une petite moue. Il a vu passer tous les cercueils du quartier, et il n\'en a jamais fait un drame.', 'Quelqu\'un lui a bouché une narine avec un caillou. Je connais le coupable. Il répare un camion.') },
    madone: { n: 'la Madone', r: [1120, 225, 215, 250], look: 'Faïence jaune et bleue, manteau repeint tous les ans. Elle a quatre cents ans et le teint d\'une jeune fille. Dans cette rue, tout le monde a un bon retoucheur.' },
    cierges: { n: 'les cierges', r: [1185, 478, 95, 70], at: [1235, 885, 'b'], look: 'Quatre cierges. Donna Assunta les rallume, du balcon, avec une canne à pêche.', take: 'PLE: Je vous vois !\nJe retire ma main. Je n\'aurais jamais osé. Enfin, pas en plein jour.', pensee: { take: 'Emprunter un cierge', look: 'Compter les cierges' } },
    linge: { n: 'le linge', r: [350, 105, 370, 250], look: 'Deux draps, une serviette et une nappe. Ils sèchent depuis une heure et ils ont déjà entendu plus de choses que moi en une semaine.' },
    fleurs: { n: 'les fleurs', r: [1060, 0, 330, 220], look: 'Une cascade de bougainvillier. Il en tombe un pétale toutes les dix secondes. Quelqu\'un doit être payé pour ça.' },
    vue: { n: 'la coupole', r: [420, 345, 185, 145], look: 'Une coupole, un clocher, un nuage posé entre les deux. On dirait une carte postale. J\'ai appris à me méfier des cartes postales.' },
    grille: { n: 'la fenêtre à barreaux', r: [160, 160, 85, 315], look: 'Des barreaux pour empêcher d\'entrer. À moins que ce ne soit une belle-mère.' },
    escalier: { n: 'l\'escalier', r: [85, 640, 230, 200], at: [240, 880, 'b'], look: 'Il monte vers un quartier où personne ne m\'accuse de rien. Je n\'ai pas le temps.', use: 'Une autre fois. Là-haut, il y a sûrement un café, une terrasse, et une vie normale.', pensee: { use: 'Monter voir', look: 'Regarder l\'escalier' } },
    mur: { n: 'les vieilles pierres', r: [790, 662, 325, 165], look: 'Le bas du mur est arabe, le milieu normand, le haut est de l\'année dernière. Le ciment est du voisin.' },
    ruelle: { n: 'le bas de la ruelle', r: [345, 520, 300, 310], at: [500, 875, 'b'], exit: 'pal_garage', look: 'La ruelle descend raide vers la cour du garage. À pied, on la descend bien. En courant, on ne s\'arrête plus.', pensee: 'Redescendre au garage|Regarder la pente' },
  },
});
async function cirPorte() {
  if (F.cir_porte) return 'pal_palais';
  if (!has('cle_soleil')) { await D('Fermée. Une serrure du dix-huitième siècle, grosse comme un dictionnaire. Il me faut la clé, ou un héritier.\nPLE: L\'héritier est à Nice ! Il ne reviendra pas !'); return null; }
  F.cir_porte = 1; F.cir_dedans = 1; await D('*pose reach\n*sfx verrou\n*lose cle_soleil\nTrois tours, et un soupir. Je ne sais pas si c\'est la porte ou Donna Assunta.\n*sfx step\nLEI: Attendez-moi. Si vous trouvez un mort, je veux entendre ce qu\'il dit.\n*pts cir_porte 10'); return 'pal_palais';
}
async function cirAssunta() {
  if (!F.cir_vuple) { F.cir_vuple = 1; await D(parVoie({
    ruse: 'PLE: C\'est vous ! Le monsieur qui a chanté hier soir ! Je suis restée pour vous.\nVous êtes trop aimable.\nPLE: Je voulais savoir jusqu\'où ça descendrait.',
    equipe: 'PLE: C\'est vous, le monsieur du théâtre. Hier soir, j\'ai pleuré gratuitement. Vous vous rendez compte ? Si ça se sait, je suis finie.',
    action: 'PLE: C\'est Roland ! Vous êtes tombé du plafond, hier soir. J\'ai lancé une chaussure pour vous.\nC\'était la vôtre ?\nPLE: C\'était celle du préfet.' })); }
  await tree('cir_ple', [
    { q: 'Vous étiez à l\'enterrement de Ceraulo ?', a: `PLE: J'y étais pour pleurer, monsieur. Assunta Lo Presti, pleureuse, trente ans de métier. Simple, double, ou avec évanouissement.
Et pour lui ?
PLE: Deux heures simples. J'en ai fait une et demie. Le cercueil sonnait creux, ça me coupait l'inspiration.
*set cir_creux` },
    { q: 'Le cercueil sonnait creux ?', if: () => F.cir_creux, a: `PLE: Celui-là, et sept autres depuis Pâques. Un cercueil, je marche derrière. Je sais ce que ça pèse, un mort, rien qu'aux porteurs.
PLE: Ceux-là, on les portait à deux doigts. Et les familles, personne ne les connaissait. De bonnes chaussures, pas de mouchoirs.
Vous l'avez dit à quelqu'un ?
PLE: On me paie pour pleurer. Pour parler, c'est un autre tarif, et personne ne l'a jamais demandé.` },
    { q: 'À qui est ce palais ?', a: `PLE: Au prince de Roccaviva. Un original. Il collectionnait les dents de dragon, et il parlait en vers à ses domestiques. Ruiné en 1790.
PLE: Il voulait des machines partout. Une pour ouvrir les huîtres, une pour ouvrir sa tombe. Celle des huîtres n'a jamais marché.` },
    { q: 'Il me faudrait la clé du palais.', if: () => !F.cir_panier, keep: 1, a: () => cirPleurer() },
    { q: 'Je voudrais commander un enterrement.', if: () => voie('equipe') && cirSait() && !F.cir_prep, keep: 1, a: () => cirCommande() },
    { q: 'Vous n\'avez pas peur, toute seule ?', a: `PLE: Seule ? J'ai vue sur trois rues, deux églises et la chambre du notaire.` },
    { q: 'Bonne journée, Donna Assunta.', end: 1 },
  ]);
}
async function cirPleurer() {
  await D(F.cir_pleurs ? 'PLE: Alors ? Vous avez trouvé quelque chose de triste ?' : `PLE: J'ai le double. Le Maestro me l'a confié. Mais il y a un prix.
Combien ?
PLE: Trente ans que je pleure pour de l'argent, monsieur. Je voudrais pleurer une fois pour rien. Pour voir si ça marche encore.
PLE: Faites-moi pleurer, et je vous descends la clé.
*set cir_pleurs`);
  for (; ;) {
    const i = await choose(['Mon père ne m\'a jamais dit qu\'il était content de moi.', 'J\'ai tenu la plus belle coupe du monde. Elle est tombée dans un trou.', 'J\'ai pris mon prénom à quelqu\'un.', 'Laissez-moi réfléchir.']);
    if (i === 0) await D('PLE: Le mien non plus. Ni celui de personne, dans cette rue.\n*wait 300\nPLE: Ça vaut un soupir. Tenez.\n*sfx souffle');
    else if (i === 1) await D('PLE: Elle contenait quoi ?\nRien.\nPLE: Alors c\'est de la vaisselle.');
    else if (i === 3) return;
    else {
      return D(`PLE: À qui ?
Indiana. Mon vrai prénom, c'est Henry. Indiana, c'était...
*wait 500
PLE: Un frère ?
Le chien.
*wait 1000
Il y a un silence. Puis un petit bruit derrière le volet, comme une bouilloire.
PLE: Le ch... Le CHIEN !
*sfx bois
Elle rit. Elle rit si fort que le pot de fleurs avance d'un doigt. Dans la ruelle, deux autres volets s'ouvrent, et on se le répète.
PLE: Oh, mon Dieu. Oh, je pleure. Regardez-moi, j'en ai partout !
*wait 500
C'était un très bon chien.
PLE: Je n'en doute pas, monsieur. Il a donné son nom à un professeur.
*bouge panier 0 -640 1
*set cir_panier
*sfx grille
*bouge panier 0 0 1300
La corde descend. Il y a une serviette pliée au fond du panier.
*pts cir_panier 10`);
    }
  }
}
async function cirCommande() {
  if (!F.cir_camion) return D('PLE: Avec quel corbillard ? J\'entends d\'ici le camion du petit Nino. Il tousse plus que mes clients.');
  await D(`PLE: Pour qui ?
Pour Ceraulo.
PLE: Il a déjà eu le sien.
Il n'est pas satisfait.
*wait 400
PLE: Une réclamation ! En trente ans, c'est la première. D'habitude, ils n'osent pas.
Je voudrais une vraie procession. Des fleurs, des cris, toute la rue. Et qu'à dix heures, elle passe devant deux hommes en gris.
PLE: Avec évanouissement ?
Avec tout.
PLE: Je préviens la rue. Pour le prix, laissez. J'ai une demi-heure à rattraper.
*sfx cloche
Un éventail claque. Un volet répond, puis un autre. En une minute, la moitié du quartier est en deuil.
*set cir_prep
*pts cir_prep 10`);
}

/* ================= LE PALAIS ================= */
R('pal_palais', {
  ch: 8, name: 'Le palais Roccaviva', bg: 'bg_pal_palais', amb: 'salon', music: 'mystere', sc: [748, 209, 1045, 714],
  walk: [[122, 888], [560, 872], [600, 822], [680, 800], [980, 785], [1200, 775], [1600, 762], [1690, 772], [2215, 778], [2270, 760], [2490, 748], [2560, 776], [2760, 792], [2790, 880], [2700, 985], [2650, 1045], [145, 1045], [112, 965]],
  obs: [{ si: () => !F.cir_charge && !F.cir_pesee, p: pave(1235, 806, 1500, 830) }],
  fg: [{ z: 868, p: [[130, 652], [545, 652], [548, 718], [528, 725], [540, 760], [530, 800], [540, 818], [518, 820], [508, 780], [520, 730], [470, 725], [265, 728], [240, 770], [246, 835], [230, 850], [222, 780], [208, 728], [165, 728], [145, 770], [158, 825], [132, 832], [130, 770], [140, 725], [128, 715]] }, { z: 2000, p: [[0, 0], [110, 0], [80, 200], [110, 232], [118, 262], [70, 320], [62, 480], [74, 640], [70, 900], [86, 925], [80, 960], [118, 985], [138, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 0], [2770, 0], [2780, 205], [2745, 225], [2790, 330], [2802, 880], [2768, 915], [2775, 990], [2715, 1050], [2660, 1080], [2856, 1080]] }],
  entry: { def: [260, 930, 'r'], pal_ruelle: [260, 930, 'r'], pal_catacombes: [2440, 810, 'l'] },
  first: `Le palais Roccaviva. Des plafonds comme un ciel, des murs comme une lessive, et trois fauteuils qui attendent qu'on les vende.
LEI: Un clavecin !
Elle a déjà traversé la salle.
*wait 300
Au fond, sous l'escalier, un homme en gris monte la garde. Il nous a vus. Il ne bouge pas.
*set cir_vuotto`,
  actors: {
    lei: { c: 'LEI', x: 660, y: 905, flip: true, if: () => !F.cir_fini, talk: () => cirLeila2(), look: 'Elle a enlevé ses gants pour toucher le clavecin. Pour les moteurs, elle ne les enlève pas.', pensee: 'Parler à Leïla|Regarder Leïla au clavecin', on: { plaques_cir: 'LEI: Des noms ? Posés sur les cordes, pour qu\'on n\'entende rien. Ces gens étouffent tout ce qu\'ils touchent.', masque_cir: 'LEI: C\'est très ressemblant.\nMerci.\nLEI: Il vous manque quelque chose. ... Non. C\'est à lui.', carnet_cire: 'LEI: « Vale. Mort prévue en mai, remise. »\n*geste LEI 5\nLEI: Remise. Comme un rendez-vous chez le dentiste.', '*': 'LEI: Pas sur le clavecin, s\'il vous plaît.' } },
    otto: { c: 'SBI', x: 2310, y: 806, flip: true, fixe: 1, manies: [], n: () => F.cir_otto ? 'le garde en cire' : 'le garde', if: () => !F.cir_ottopris && !F.cir_ottotombe, at: [2205, 830, 'r'], talk: () => cirOtto(), look: tour('Un homme en gris, au garde-à-vous. Pas un cheveu qui dépasse. Pas un mouvement non plus.', () => cirOttoVu()), on: { fouet: () => F.cir_otto ? D('Laissons-lui l\'autre oreille.') : D('*pose fouet\n*sfx fouet\nJe voulais seulement l\'impressionner. La lanière lui emporte une oreille.\n*wait 500\nIl ne crie pas. L\'oreille rebondit deux fois. Elle est rose, elle est pleine, elle sent le miel.\nDe la cire.\n*set cir_otto\n*pts cir_otto 5'), masque_cir: 'Je les mets face à face. Ils n\'ont rien à se dire non plus.', brioche_cir: 'Je lui propose un morceau. Il résiste très bien à la corruption.', '*': 'Il ne regarde même pas ce que je lui montre.' }, pensee: 'Négocier le passage > Négocier encore|Regarder le garde de près' },
  },
  props: {
    pesee: { img: 'pr_cir_pesee', x: 1370, y: 925, h: 395, if: () => F.cir_pesee },
    ottocire: { img: 'pr_cir_otto', x: 2310, y: 806, h: 310, ombre: 0, get z() { return OTTO.c ? 700 : 806; }, get clip() { return OTTO.c ? [[2400, 738], [2400, 520], [2425, 490], [2480, 470], [2535, 490], [2558, 520], [2558, 738]] : null; }, if: () => F.cir_ottotombe && OTTO.c < 2 },
    caisses: { img: 'pr_cir_caisses', x: 1368, y: 830, h: 185, n: 'les caisses', if: () => !F.cir_charge && !F.cir_pesee, at: [1368, 868, 'b'], look: tour('Trois caisses neuves, sans aucune marque. Dans de la paille, on devine un front.', 'Le bon de livraison est plié sous la corde. « Marsala. Au frais. À charger lundi, dix heures. »\nDix heures. Je regarde ma montre.\n*set cir_bon'), open: 'Une tête de notaire, une tête d\'archevêque, une tête que je ne connais pas et qui a l\'air de s\'en excuser. Je remets la paille.', push: 'Je les pousse d\'un pouce. Elles me repoussent d\'autant.', pensee: { open: 'Ouvrir la caisse du dessus', look: 'Examiner les caisses' } },
  },
  hs: {
    clavecin: { n: 'le clavecin', p: [[128, 640], [160, 630], [415, 485], [500, 495], [488, 650], [548, 655], [548, 725], [530, 820], [130, 830]], at: [410, 905, 'b'], look: 'Un clavecin de 1740, laque noire et chinoiseries. Le prince accompagnait ses créanciers jusqu\'à la porte en musique.', use: () => D(F.cir_plaques ? '*sfx applaudir\nUn menuet, presque entier. Leïla ferme les yeux. À la fin, elle les rouvre un peu vite.\nLEI: Vous avez d\'autres qualités, Jones.' : `*sfx faux
Je tente un menuet. Cinq notes ne répondent pas. Un petit choc, et rien.
LEI: Elles ne sont pas cassées. Elles sont retenues. Il y a quelque chose sur les cordes.
*set cir_muettes`), open: () => cirClavecin(), pensee: { use: 'Jouer un menuet > Rejouer un peu', open: 'Regarder à l\'intérieur du clavecin', look: 'Admirer le clavecin' } },
    cadre1: { n: 'le premier tableau disparu', r: [200, 165, 290, 330], at: [470, 895, 'b'], near: 1, look: () => D('*set cir_v1\nUn grand rectangle pâle. Le tableau est parti, le titre est resté, peint à même le mur.\n« I. Le feu dort sous la montagne. »'), pensee: 'Lire le titre du premier tableau > Relire le premier titre' },
    cadre2: { n: 'le deuxième tableau disparu', r: [1692, 435, 108, 165], at: [1735, 815, 'b'], near: 1, look: () => D('*set cir_v2\nEncore un tableau vendu. Le titre, lui, n\'a pas trouvé d\'acheteur.\n« II. La montagne arrête le nuage. »'), pensee: 'Lire le titre du deuxième tableau > Relire le deuxième titre' },
    cadre3: { n: 'le troisième tableau disparu', r: [1892, 405, 132, 190], at: [1950, 815, 'b'], near: 1, look: () => D('*set cir_v3\nLe troisième est parti avec son clou.\n« III. Le nuage rend l\'eau à la mer. »\nLe prince parlait en vers à ses domestiques. Il devait attendre longtemps son café.'), pensee: 'Lire le titre du troisième tableau > Relire le troisième titre' },
    vue1: { n: 'la première fenêtre', r: [722, 240, 185, 420], look: 'Un château en ruine, des cyprès, le ciel. La vue est comprise dans le palais. Le palais, lui, est compris dans la dette.' },
    vue2: { n: 'la deuxième fenêtre', r: [1155, 225, 175, 440], at: [1200, 860, 'b'], near: 1, look: tour('Une baie, une ville blanche, un volcan qui fume. Très beau.\n*wait 400\nPalerme n\'a pas de volcan.', 'Je tends la main. C\'est du plâtre. La baie, le volcan et même la poignée. Le prince s\'est fait peindre la vue de Naples à côté d\'une vraie fenêtre.\nSa femme était napolitaine. Elle est repartie quand même.', 'La fumée est très réussie. Je viens de souffler dessus.'), pensee: 'Admirer la vue > Toucher la vue > Admirer la fumée' },
    vue3: { n: 'la troisième fenêtre', r: [1470, 300, 75, 370], look: 'La peinture déborde jusqu\'ici : un bout de volcan, un bout de mer. Le prince avait pris le grand format.' },
    plafond: { n: 'le ciel peint', r: [1380, 20, 700, 240], look: 'Des nuages, des branches, un coin d\'azur qui s\'écaille. Par endroits, on voit la charpente. Le ciel tient avec des clous.' },
    faut1: { n: 'le premier fauteuil', r: [1684, 626, 112, 118], look: 'Louis XV, velours cerise. Il a gardé la forme du dernier occupant.' },
    faut2: { n: 'le deuxième fauteuil', r: [1882, 626, 118, 120], look: 'Une étiquette de commissaire-priseur pend au pied. « Lot 41. Confortable, mais ingrat. »' },
    faut3: { n: 'le troisième fauteuil', r: [2098, 636, 114, 120], at: [2140, 815, 'b'], look: 'Celui-là penche. Il y a quelque chose sous le pied gauche.', take: async () => { if (await trouve('de_prince')) await D('*pose crouch\nUn dé, glissé sous le pied pour caler le fauteuil. Je le lance. Six. Six. Six.\nLe prince avait trouvé le moyen de ne jamais perdre. Il lui manquait le bon sens de parier dessus.'); else await D('Il penche de nouveau. J\'ai enlevé la seule chose qui le tenait droit.'); }, pensee: { take: 'Voir ce qui cale le fauteuil > Redresser le fauteuil', look: 'Regarder le fauteuil bancal' } },
    escalier: { n: 'le grand escalier', r: [2590, 520, 200, 250], at: [2650, 820, 'b'], look: 'Il se sépare en deux et il se retrouve en haut. C\'est plus que la plupart des ménages.', use: 'Là-haut, des chambres vides et un parquet qui ne porte plus que des souvenirs. J\'entends craquer. Je redescends.', pensee: { use: 'Monter à l\'étage', look: 'Regarder l\'escalier double' } },
    arche: { n: 'la voûte sous l\'escalier', r: [2375, 460, 185, 255], at: [2465, 770, 'b'], exit: () => cirVoute(), look: 'Une voûte, une colonnade, le noir. Un air frais, avec un peu d\'encens et un peu de miel.', pensee: 'Descendre sous l\'escalier|Sonder le noir' },
    sortie: { n: 'le vestibule', r: [0, 230, 76, 680], at: [150, 940, 'l'], exit: 'pal_ruelle', look: 'Le vestibule, la porte rouge, la rue.', pensee: 'Ressortir dans la ruelle' },
  },
});
async function cirVoute() {
  if (F.cir_otto) return 'pal_catacombes';
  await D('*pose hanches\nJe fais un pas vers la voûte. Il me fixe. Je m\'arrête. Il ne dit rien, et il le dit très bien.\nIl faudrait savoir ce qu\'il a dans le ventre.'); return null;
}
async function cirOttoVu() {
  if (F.cir_otto) return D('Il a les ongles propres, le col amidonné, et une mèche derrière la tête. Une vraie mèche. En coton.');
  F.cir_otto = 1; await D(`Je m'approche jusqu'à voir mon chapeau dans ses yeux.
Une mouche se pose sur l'œil gauche. Il ne cligne pas. Elle se frotte les pattes, elle s'installe.
*wait 500
Il sent le miel.
De la cire. Kessler fait des économies de personnel.
*pts cir_otto 5`);
}
async function cirOtto() {
  if (F.cir_otto) return D('Je le salue en passant. On s\'attache.');
  const n = G.s.c.cir_otto = (G.s.c.cir_otto || 0) + 1;
  if (n === 1) return D('Bonjour.\n*wait 600\nJe cherche les lavabos.\n*wait 600\nRien. J\'ai connu des douaniers moins fermés.');
  if (n === 2) return D('Je suis un ami de monsieur Kessler.\n*wait 500\nUn ami proche.\n*wait 500\nUn cousin.\n*wait 700\nIl ne mord pas. Il fait très chaud, près de cette fenêtre, et il brille un peu du nez.');
  F.cir_otto = 1; await D(`Écoutez. J'ai du respect pour votre métier. Rester debout, se taire, ne pas comprendre. J'ai siégé au conseil de l'université.
Je vous propose cent lires, et nous regardons ailleurs tous les deux.
*wait 700
Une goutte lui tombe du nez. Elle est rose. Elle durcit sur le revers.
*wait 700
J'ai négocié un quart d'heure avec une bougie.
LEI: Je me demandais quand vous vous en rendriez compte.
Vous le saviez ?
LEI: Il ne respire pas. J'ai l'oreille. Mais vous étiez si convaincant.
*pts cir_otto 5`);
}
async function cirClavecin() {
  if (F.cir_plaques) return D('Des cordes, des sautereaux, de la poussière de menuet. Plus rien d\'autre.');
  F.cir_plaques = 1; await D(`*pose reach
*sfx bois
Sous le couvercle, posées sur les cordes, cinq petites plaques de laiton. On les a jetées là, en vrac.
*give plaques_cir
LEI: Des épitaphes ?
Des noms de vrais morts. Pour fabriquer un faux, il faut un état civil. Ils les ont recopiés, et ils n'ont même pas pris la peine de les rendre.
*pts cir_plaques 10`);
}
async function cirLeila2() {
  await tree('cir_lei2', [
    { q: 'Que dit ce clavecin ?', if: () => !F.cir_plaques, a: 'LEI: Qu\'il est accordé. Dans un palais abandonné depuis l\'autre siècle. Quelqu\'un en joue, et il a de l\'oreille.\nLEI: Mais cinq notes sont muettes. Essayez.' },
    { q: 'Vous avez déjà joué du clavecin ?', a: 'LEI: J\'en ai réparé un, à Tunis. Un colonel l\'avait transformé en bar.\nLEI: Il sonnait mieux avec les bouteilles.' },
    { q: 'Que pensez-vous de ce garde ?', if: () => !F.cir_otto, a: 'LEI: Je pense qu\'il a une excellente respiration.\nElle a son petit sourire. Je ne sais pas ce qu\'elle sait, mais elle le sait.' },
    { q: 'Ils viennent charger à dix heures.', if: () => F.cir_bon || F.cir_carnet, a: 'LEI: Alors nous partirons à moins cinq.\nAvec un mort de soixante-douze ans.\nLEI: Il a eu deux jours pour se reposer.' },
    { q: 'Ce prince aimait les énigmes.', a: 'LEI: Mon père disait : un homme qui cache une chose veut qu\'on la trouve. Sinon, il la brûle.\nLEI: Regardez ce qui est resté au mur. Les tableaux, on les vend. Les titres, on les oublie.' },
    { q: 'Je descends.', end: 1 },
  ]);
}

/* ================= LES CATACOMBES ================= */
const cirMort = (o, si) => ({ ...o, at: o.at, near: 1, use: () => F.cir_niche ? D('Elle est droite. Je vérifie quand même.') : has('plaques_cir') ? cirPlaques() : D('Un petit crochet vide, au-dessus du socle. Il manque une plaque. Je ne touche à rien d\'autre.'), on: { plaques_cir: () => cirPlaques(), brioche_cir: 'Ce n\'est pas ce mort-là qui a faim.', '*': 'On ne pose rien dans les bras des gens sans leur demander.' }, pensee: { use: 'M\'occuper de la plaque', look: o.voir } });
R('pal_catacombes', {
  ch: 8, name: 'Les catacombes', bg: 'bg_pal_catacombes', amb: 'crypte', music: 'crypte', sc: [745, 390, 1000, 760],
  walk: [[92, 920], [400, 892], [480, 892], [560, 878], [1010, 838], [1500, 802], [2060, 775], [2375, 742], [2490, 716], [2700, 716], [2780, 730], [2795, 800], [2760, 890], [2690, 985], [110, 985]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [235, 0], [190, 70], [130, 160], [104, 200], [100, 235], [122, 265], [118, 300], [80, 350], [58, 420], [55, 860], [72, 930], [70, 975], [100, 1050], [118, 1080], [0, 1080]] }, { z: 2000, p: [[2863, 0], [2560, 0], [2640, 60], [2700, 130], [2745, 200], [2780, 240], [2765, 280], [2815, 330], [2822, 880], [2770, 930], [2740, 1000], [2680, 1010], [2630, 1060], [2620, 1080], [2863, 1080]] }],
  entry: { def: [2440, 790, 'l'], pal_palais: [2440, 790, 'l'], pal_crypte: [1330, 850, 'f'], scene: [1330, 880, 'l'] },
  first: `Les catacombes. J'ôte mon chapeau. On ne sait jamais à qui on a affaire.
Pendant trois siècles, les familles sont venues ici le dimanche. On changeait un col, on tenait une main, on racontait le baptême du petit dernier.
Huit personnes debout, et une place libre.
*wait 400
Il manque des plaques. Cinq d'entre eux n'ont plus de nom.`,
  props: {
    ottobas: { img: 'pr_cir_otto', get x() { return cirOttoTombe()[0]; }, get y() { return cirOttoTombe()[1]; }, get h() { return cirOttoTombe()[2]; }, get z() { return Math.min(800, cirOttoTombe()[1]); }, ombre: 0, if: () => F.cir_ottobas },
    fond: { img: 'pr_cir_niche', x: 1332, y: 746, h: 546, z: 1, ombre: 0, if: () => F.cir_niche },
    ...Object.fromEntries([[652, 786, 1], [868, 778], [1078, 770], [1550, 748], [1746, 744], [1912, 734], [2068, 722, 1], [2230, 712, 1]].map(([x, y, a], i) => ['plaque' + (i + 1), { get img() { return a || F.cir_niche || F.cir_noms ? 'pr_cir_plaque' : 'pr_cir_crochet'; }, x, y, h: 44, z: 2, ombre: 0 }])),
  },
  hs: {
    m1: { n: 'le moine au capuchon', r: [560, 175, 180, 570], at: [650, 905, 'b'], near: 1, look: '« Frà Benedetto, portier. Il ouvrait à tout le monde. » Sa plaque est encore là. Il se tient un peu penché, comme pour demander qui est là.', pensee: 'Saluer le moine portier' },
    m2: cirMort({ n: 'la dame en rouge', r: [785, 190, 165, 550], at: [868, 885, 'b'], voir: 'Saluer la dame en rouge', look: () => D(F.cir_niche ? '« Agata Spadaro. Elle aimait les roses. Elle choisissait toujours la première. »\nElle a de nouveau l\'air de le savoir.' : 'Une dame en rouge, avec trois roses au chapeau. Le velours a tenu, la couleur aussi. Ce devait être le plus cher de la boutique.') }),
    m3: cirMort({ n: 'le monsieur en haut-de-forme', r: [1000, 200, 150, 535], at: [1070, 870, 'b'], voir: 'Saluer le monsieur en haut-de-forme', look: () => D(F.cir_niche ? '« Corrado Filangeri. Il n\'a manqué aucune première. Il est mort à l\'entracte. »\nPersonne ne lui a raconté la fin.' : 'Haut-de-forme, nœud papillon, gilet doré. On ne s\'habille ainsi que pour un seul endroit, et on y paie sa place.') }),
    niche: { n: 'la niche vide', r: [1240, 205, 175, 535], at: [1330, 852, 'b'], exit: () => cirNiche(), look: () => D(F.cir_niche ? 'Le fond de la niche a pivoté. Derrière, un passage, de la lumière, et quelqu\'un qui se plaint.' : tourOnce('cir_nichelook', 'Une niche vide, balayée ce matin. Une carte de visite est punaisée à hauteur d\'œil.\n« Maestro S. Ceraulo, graveur et cirier. Décédé. Reçoit jusqu\'à onze heures. »', 'Le plâtre du fond sonne creux. Et il vient de soupirer.')), talk: () => cirVoix(), pensee: 'Entrer dans la niche|Examiner la niche vide', on: { plaques_cir: () => cirPlaques(), brioche_cir: () => D(F.cir_niche ? 'Autant la lui donner en main propre.' : 'GRA: C\'est de la brioche ? Je sens de la brioche. J\'étais très sensible à la brioche.\nLa fente est trop étroite. Il faut d\'abord ouvrir.') } },
    m4: cirMort({ n: 'l\'officier', r: [1475, 235, 145, 475], at: [1545, 845, 'b'], voir: 'Saluer l\'officier', look: () => D(F.cir_niche ? '« Ruggero Amato. On lui demandait des ordres. Il consultait le ciel. »\nLe ciel n\'a pas l\'air d\'avoir répondu.' : 'Un officier à épaulettes d\'or. Il ne regarde pas devant lui, comme les autres. Il a le nez en l\'air, l\'air d\'attendre une dépêche.') }),
    m5: cirMort({ n: 'la dame voilée', r: [1675, 255, 145, 450], at: [1745, 835, 'b'], voir: 'Saluer la dame voilée', look: () => D(F.cir_niche ? '« Concetta Vasile. Trois maris en neuf ans. Elle n\'avait plus le temps de se changer. »\nJ\'espère qu\'ils ne sont pas tous dans cette allée.' : 'Une dame en noir, de la tête aux pieds. Le voile, la dentelle, les gants. Un deuil complet, et bien rodé.') }),
    m6: cirMort({ n: 'le jeune homme au canotier', r: [1850, 260, 120, 435], at: [1910, 830, 'b'], voir: 'Saluer le jeune homme au canotier', look: () => D(F.cir_niche ? '« Pippo Riso. Il devait aller à la plage dimanche. »\nLa plage l\'attend toujours. On n\'a pas dû la prévenir.' : 'Costume clair, cravate rouge, canotier. Il est tout jeune. Il est habillé pour sortir.') }),
    m7: { n: 'le moine tête nue', r: [2005, 285, 120, 405], at: [2065, 815, 'b'], near: 1, look: '« Frà Celestino, cuisinier. On lui pardonnait. » Il a les mains croisées sur l\'estomac. C\'est un aveu.', pensee: 'Saluer le moine cuisinier' },
    m8: { n: 'la dame en crème', r: [2168, 290, 120, 395], at: [2230, 805, 'b'], near: 1, look: '« Rosalia Spadaro. Elle aimait les roses. Elle prenait ce qui restait. » Le même chapeau que l\'autre dame, en plus pâle. Sa plaque est à sa place.\nSpadaro. Elle avait donc une sœur.', pensee: 'Saluer la dame en crème' },
    bougie: { n: 'la première chandelle', r: [500, 215, 60, 180], look: 'Allumée ce matin. Les morts n\'en ont pas besoin. Quelqu\'un tient à ce qu\'ils soient vus.' },
    tarif: { n: 'l\'avis des concessions', r: [468, 440, 85, 170], at: [505, 915, 'b'], near: 1, look: tour('Un vieil avis, presque effacé sur l\'enduit. « Concession à perpétuité. Payable chaque année. En cas d\'oubli, le défunt est mis de côté. »\nMis de côté.', 'Plus bas : « Pour cesser de payer, adressez-vous au bureau, en personne, le premier mardi du mois impair. »\nMême mort, on ne se désabonne pas.'), pensee: 'Lire l\'avis > Lire le bas de l\'avis' },
    grille: { n: 'la grille de la rue', r: [62, 60, 345, 830], at: [255, 930, 'b'], look: 'Des marches, un rayon de jour, la rue. Le cadenas est neuf, et il est dehors. C\'est par là qu\'ils viendront chercher les caisses.', open: 'Fermée de l\'extérieur. Pour des catacombes, ça se comprend mal. Personne ne s\'était encore plaint.', pensee: { open: 'Secouer la grille', look: 'Regarder par la grille' } },
    autel: { n: 'l\'autel', r: [2585, 210, 215, 390], look: 'Un petit autel, des cierges frais, une Vierge en bleu et rouge. Quelqu\'un a retouché ses joues récemment. Une main très sûre.' },
    porte: { n: 'l\'escalier du palais', r: [2472, 300, 75, 295], at: [2540, 745, 'b'], exit: 'pal_palais', look: 'Quarante marches, et un prince qui les faisait nettoyer pour ses invités vivants.', pensee: 'Remonter au palais' },
  },
});
function tourOnce(k, a, b) { const n = G.s.c[k] = (G.s.c[k] || 0) + 1; return n === 1 ? a : b; }
async function cirNiche() {
  if (F.cir_niche) return 'pal_crypte';
  await cirVoix(); return null;
}
async function cirVoix() {
  if (F.cir_niche) return D('GRA: Entrez, au lieu de crier ! Vous allez réveiller tout le monde.');
  if (F.cir_voix) return D(has('plaques_cir') ? 'GRA: Vous avez mes voisins ? Alors remettez-les. Chacun chez soi. J\'étais un homme d\'ordre.' : 'GRA: Cinq plaques. Du laiton. Ces messieurs avaient leur bureau là-haut, près du clavecin. Je les entendais ne pas jouer.');
  F.cir_voix = 1; await D(`*sfx pierre
Je frappe au fond de la niche.
GRA: C'est complet !
Maestro Ceraulo ?
GRA: Il est mort. Samedi. C'était très mal organisé.
*wait 400
Bianca m'envoie.
*wait 600
GRA: ... Fallait commencer par ça.
GRA: Je vous ouvrirais bien, monsieur. Mais cette porte est réglée comme une balance. Elle tient au poids de mes voisins.
Vos voisins ?
GRA: Leurs plaques. Le prince était comme ça. Une plaque sur chaque crochet, et la porte s'ouvre. Une plaque de travers, et le mort reste chez lui.
GRA: Ces messieurs en gris ont pris cinq noms pour leurs papiers. Et moi, je suis enfermé dans ma tombe depuis hier soir. Je trouve ça un peu fort.`);
}
async function cirPlaques() {
  if (F.cir_niche) return; if (!F.cir_voix) await D('Cinq plaques, cinq crochets. Reste à savoir qui est qui. Je n\'aimerais pas me tromper de personne.');
  const ok = await essai('deduction', {
    titre: 'À chacun son nom', aide: 'Cinq noms, cinq défunts. Cliquez une case pour changer la réponse, et regardez bien comment chacun se tient.', sujets: ['Ruggero Amato', 'Agata Spadaro', 'Pippo Riso', 'Concetta Vasile', 'Corrado Filangeri'], cases: ['la dame en rouge', 'le haut-de-forme', 'l\'officier', 'la dame voilée', 'le canotier'], bon: [2, 0, 4, 3, 1],
    indices: ['Ruggero. On lui demandait des ordres. Il consultait le ciel.', 'Agata. Elle aimait les roses. Elle choisissait toujours la première.', 'Pippo. Il devait aller à la plage dimanche.', 'Concetta. Trois maris en neuf ans. Elle n\'avait plus le temps de se changer.', 'Corrado. Il n\'a manqué aucune première. Il est mort à l\'entracte.'], non: 'La porte ne bouge pas. J\'ai dû vexer quelqu\'un.' });
  if (!ok) return D('Je reprends les plaques. Mieux vaut pas de nom qu\'un faux. Il y en a déjà trop en circulation.');
  await D(`*pose mur
*lose plaques_cir
*sfx metal
*set cir_noms
*wait 300
Ruggero. Agata. Pippo. Concetta. Corrado.
*wait 500
Je les ai dits à voix haute. Il n'y avait personne pour trouver ça ridicule.
*walk 1130 885 r
*gros 1300 520 1.35 700
*sfx mecanisme
*sfx pierre
*shake 4
*set cir_niche
*poussiere 1330 735
Au fond de la niche, le mur recule, puis il tourne.
*wait 500
*large
GRA: Ah ! De l'air ! Enfin, de l'air de catacombe. Entrez, entrez. Essuyez vos pieds.
*pts cir_niche 15`);
}

/* ================= LA CRYPTE ================= */
const CIR_ORDRE = ['feu', 'mont', 'nuage', 'mer'];
const cirLev = (id, n, r, at, look) => ({ n, r, at, look, use: () => cirLevier(id), pensee: { use: 'Tirer ce levier', look: 'Regarder le relief' } });
R('pal_crypte', {
  ch: 8, name: 'La crypte du prince', bg: 'bg_pal_crypte', amb: 'crypte', music: 'crypte', sc: [620, 300, 1000, 545],
  walk: [[112, 800], [375, 735], [395, 665], [450, 628], [700, 594], [960, 576], [1240, 584], [1500, 606], [1700, 640], [1822, 692], [1822, 800], [1790, 880], [1745, 925], [1735, 1040], [160, 1040], [150, 920], [100, 845]],
  obs: [pave(1455, 836, 1745, 862), pave(365, 894, 720, 926)],
  fg: [{ z: 2000, p: [[0, 0], [190, 0], [130, 60], [100, 100], [60, 130], [120, 205], [70, 262], [55, 310], [55, 795], [72, 830], [95, 850], [92, 900], [146, 925], [152, 1080], [0, 1080]] }, { z: 2000, p: [[1690, 0], [1920, 0], [1920, 1080], [1738, 1080], [1745, 905], [1808, 885], [1812, 832], [1834, 800], [1832, 330], [1815, 300], [1765, 225], [1800, 190]] }],
  entry: { def: [330, 770, 'r'], pal_catacombes: [330, 770, 'r'] },
  first: `Une rotonde sous la terre, un puits de soleil, une mosaïque ronde. Quatre leviers contre les murs.
Et un cercueil avec un édredon, un livre et une tasse à café.
GRA: Fermez derrière vous ! J'étais très sensible aux courants d'air.
Maestro Ceraulo. Vous avez bonne mine.
GRA: C'est du fard, monsieur. Je me suis fait beau pour l'éternité. Et l'éternité, pour l'instant, c'est du café froid.`,
  actors: {
    gra: { c: 'GRA', x: 1285, y: 830, flip: true, if: () => !F.cir_fini, talk: () => cirGraveur(), look: tour('Soixante-douze ans, une blouse, des doigts de pianiste. Il parle de lui au passé. Par politesse, je crois.', 'Il me regarde le menton. Il a déjà pris les mesures.'), pensee: 'Parler au défunt > Reparler au défunt|Observer Maestro Ceraulo', on: { brioche_cir: () => cirMange(), plaques_cir: 'GRA: Pas à moi ! Aux crochets !', masque_cir: 'GRA: Tenez-le par le front, jamais par le nez. J\'ai perdu un cardinal comme ça.', carnet_cire: 'GRA: Gardez-le. Un mort n\'a plus de clients.', '*': 'GRA: De mon vivant, j\'aurais trouvé une place pour ça.' } },
  },
  props: {
    ...Object.fromEntries([['feu', 490, 543, 175], ['mont', 1641, 532, 180], ['nuage', 1296, 538, 164], ['mer', 846, 538, 160]].map(([k, x, y, h], n) => ['bas_' + k, { img: 'pr_cir_lev_' + k, x, y, h, z: 1, ombre: 0, if: () => F.cir_leviers || (F.cir_lev || 0) > n }])),
    etabli: { img: 'pr_cir_etabli', x: 1610, y: 872, h: 400, n: 'l\'établi du cirier', at: [1420, 885, 'r'], look: tour('Une tête en cours, des pots de cire, des yeux dans un bocal. Et trois miroirs, pour travailler les profils.', 'De la cire rose, de la cire ivoire. Sous le premier pot, une étiquette : « Anglais ».'), use: () => cirCire(), pensee: { use: 'Me servir de la cire', look: 'Examiner l\'établi' } },
    cercueil: { img: 'pr_cir_cercueil', x: 540, y: 940, h: 366, n: 'le cercueil', at: [790, 935, 'l'], look: tour('Du sapin, deux tréteaux, un édredon. Il a corné la page de son livre. C\'est un roman policier.', 'Il y a un nom gravé dans le bois. Ce n\'est pas le sien.\nGRA: D\'OCCASION, monsieur ! Ils m\'ont mis dans un cercueil d\'occasion !'), open: 'Sous l\'oreiller, il y a une boîte de biscuits. Vide. C\'est un homme qui a tout prévu, sauf la durée.', pensee: { open: 'Fouiller le cercueil', look: 'Examiner le cercueil' } },
    cabinet: { get img() { return F.cir_carnet ? 'pr_cir_cabinet' : 'pr_cir_cabinet0'; }, x: 1075, y: 562, h: 285, n: 'le cabinet des visages', if: () => F.cir_leviers, at: [1075, 625, 'b'], look: () => D(F.cir_carnet ? 'Quarante visages endormis. En les voyant ainsi, on parlerait plus bas.' : 'Un couloir dans l\'épaisseur du mur. Il y fait noir comme dans un encrier. On devine des étagères, et sur les étagères, des gens.'), use: () => cirCabinet(), pensee: { use: 'Entrer dans le cabinet > Retourner dans le cabinet', look: 'Regarder dans le cabinet' } },
  },
  hs: {
    lfeu: cirLev('feu', 'le levier de la flamme', [430, 260, 110, 345], [500, 650, 'b'], 'Une flamme de pierre, au-dessus d\'un levier. Le bois du manche est lisse : on s\'en sert.'),
    lmer: cirLev('mer', 'le levier de la vague', [770, 310, 140, 255], [850, 612, 'b'], 'Une vague, et son levier. Il y a un coquillage coincé dans la fente. Je le laisse, il a dû payer sa place.'),
    lnuage: cirLev('nuage', 'le levier du nuage', [1222, 290, 142, 280], [1290, 618, 'b'], 'Un nuage en pierre. Il fallait oser.'),
    lmont: cirLev('mont', 'le levier de la montagne', [1565, 245, 165, 375], [1640, 660, 'b'], 'Trois sommets, un levier. Le plus grand des quatre. La montagne est toujours susceptible.'),
    mosaique: { n: 'la mosaïque', p: [[525, 690], [700, 600], [1010, 570], [1330, 600], [1508, 690], [1330, 790], [1010, 822], [690, 785]], look: () => D(F.cir_leviers ? 'Le feu, la montagne, le nuage, la mer. Les quatre quartiers se sont enfoncés d\'un doigt.' : 'Quatre quartiers : le feu, la vague, le nuage, la montagne. Autour, une frise grecque qui se mord la queue. Tout se tient par la main, là-dedans, mais dans quel ordre ?') },
    oculus: { n: 'le puits de lumière', r: [830, 0, 335, 90], look: 'Un œil rond, au milieu de la voûte. Le soleil y entre le matin, et il fait le tour des murs. Les moines n\'ont jamais eu besoin d\'horloge.' },
    rayon: { n: 'le rayon', p: [[860, 95], [1130, 95], [1110, 285], [790, 260]], look: 'De la poussière dans du soleil. Vingt ans que je cherche des trésors, et c\'est toujours ça qui brille le plus.' },
    corniche: { n: 'la frise', r: [380, 150, 380, 85], look: 'Une galerie d\'arcs minuscules. Une souris pourrait y tenir procession.' },
    colonne: { n: 'la colonne de droite', r: [1405, 160, 95, 430], at: [1450, 650, 'b'], look: 'Corinthienne, romaine, volée. Le prince signait ses emprunts : il y a ses initiales en bas.', push: async () => { if (await trouve('dent_dragon')) await D('*pose crouch\nDerrière le socle, une niche de la taille du poing. Une dent énorme, et son étiquette : « Dragon, adulte. »\nUn cachalot, adulte. Mais je comprends qu\'il ait préféré sa version.'); else await D('La petite niche est vide. J\'ai emporté le dragon.'); }, pensee: { push: 'Tâter derrière le socle', look: 'Regarder la colonne' } },
    sortie: { n: 'l\'escalier des catacombes', p: [[60, 130], [230, 110], [235, 560], [345, 625], [380, 680], [240, 740], [60, 765]], at: [300, 780, 'l'], exit: 'pal_catacombes', look: 'Il remonte à la niche. Il faut baisser la tête en sortant, et dire bonjour à droite et à gauche.', pensee: 'Remonter aux catacombes' },
  },
});
async function cirLevier(k) {
  if (F.cir_leviers) return D('Il ne bouge plus. Il a fait ce qu\'il avait à faire, et il attend un autre prince.');
  const n = F.cir_lev || 0;
  if (k !== CIR_ORDRE[n]) { F.cir_lev = 0; return D(n ? '*pose tire\n*sfx mecanisme\n*sfx metal\nUn claquement. Les autres leviers remontent tout seuls. J\'ai perdu le fil.' : tourOnce('cir_levrate', '*pose tire\n*sfx metal\nIl descend, il hésite, il remonte. Il doit y avoir un ordre.\nGRA: Il y en a un ! Ces messieurs le connaissent. Moi, on me disait de regarder le mur.', '*pose tire\n*sfx metal\nIl remonte. Ce n\'est pas par lui qu\'il faut commencer.\nGRA: Le prince mettait tout en vers. Il en a laissé partout. J\'habitais dans un poème, monsieur, et la rime fuyait.')); }
  await D('*pose tire\n*wait 220'); F.cir_lev = n + 1; await D('*poussiere ' + [[830, 640], [1230, 730], [800, 735], [1230, 640]][n].join(' ')); if (n < 3) return D(['*pose tire\n*sfx pierre\n*sfx feu\nCelui de la flamme reste en bas. Sur la mosaïque, le quartier du feu s\'enfonce d\'un doigt.', '*pose tire\n*sfx pierre\nLa montagne reste en bas. Ça gronde sous le dallage.', '*pose tire\n*sfx pierre\n*sfx vent\nLe nuage reste en bas. Un souffle passe entre les pierres.'][n]);
  F.cir_leviers = 1; await D(`*pose tire
*sfx eau
*wait 300
*sfx mecanisme
*sfx pierre
*shake 10
La mer reste en bas. De l'eau court dans le mur, quelque part. Entre la vague et le nuage, un pan de pierre s'efface.
GRA: Ah, voilà ! Le feu, la montagne, le nuage, la mer. Dix ans que je regarde ce mur !
Un couloir étroit, sans une lueur. Je cherche mes allumettes.
GRA: PAS DE FLAMME ! Vous voulez tuer quarante personnes ?
Elles sont en cire.
GRA: Justement ! Elles n'ont que ça !
*pts cir_leviers 15`);
}
async function cirMange() {
  if (F.cir_mange) return;
  await D(`*pose reach
*lose brioche_cir
*wait 400
GRA: Une brioche. Tiède.
*wait 900
Il mange les yeux fermés, comme on écoute un air ancien. Il reste une miette. Il la mange aussi.
GRA: On pense aux fleurs, monsieur. On pense aux cierges. On ne pense jamais à la brioche.
GRA: Demandez-moi ce que vous voulez. J'étais quelqu'un de reconnaissant.
*set cir_mange
*pts cir_mange 10`);
}
async function cirCabinet() {
  if (F.cir_carnet) return D('J\'ai ce qu\'il me faut. Laissons-les dormir.');
  await D(F.cir_mir ? 'Les miroirs sont en place, à peu près. Il faut conduire le soleil jusqu\'au fond.' : `Pas de flamme. Il faut pourtant de la lumière.
GRA: Je travaillais avec le soleil. Il tombe du puits. Avec les miroirs du prince et les miens, je l'emmenais où je voulais.
GRA: Mais ces messieurs les ont tous tournés vers le mur. Ils n'aimaient pas se voir.
*set cir_mir`);
  const ok = await essai('miroirs', { titre: 'Du soleil pour quarante personnes', aide: 'Clic : basculer un miroir. Le soleil tombe du puits, en haut. Conduisez-le jusqu\'au fond du cabinet.', but: 'masque', plan: ['.....v.....', '..\\.....#..', '...#./...\\.', '..\\...\\.\\..', '#....#.....', '.#..../..\\.', '*.\\.#...\\.#'] });
  if (!ok) return D('Le rayon finit dans mon œil. Je remets les miroirs à plat. Enfin, à peu près.');
  await D(`*sfx declic
*wait 400
Le soleil saute de miroir en miroir, il entre dans le couloir, il va jusqu'au bout.
*wait 700
Des visages. Quarante, peut-être cinquante, rangés comme des livres. Des juges, des actrices, un pilote, un évêque. Tous les yeux fermés.
Au bout de la rangée, sur un lit de paille, il y a quelqu'un que je rase tous les matins.`);
  await art('cine_08a', `G: Il a même mis ma barbe de trois jours.
GRA: Poil par poil, monsieur. Du sanglier.
G: Je lui dis bonjour. Je ne vois pas quoi dire d'autre.
*wait 500
G: J'ai fouillé des tombes toute ma vie. C'est la première fois que l'une d'elles m'attendait.`);
  F.cir_carnet = 1; music('crypte'); await D(`*give masque_cir
Sous la paille, un petit carnet noir. Des commandes, des noms, des dates.
*give carnet_cire
GRA: Vous étiez en deux exemplaires. J'avais prévenu Bianca : on m'a payé pour deux Jones, faites attention à celui qui porte le chapeau.
*sfx cloche
Dix heures moins le quart, au clocher.
GRA: À dix heures, ils viennent chercher les caisses. D'habitude, je faisais le mort.
*pts cir_carnet 15`);
}
async function cirGraveur() {
  await tree('cir_gra', [
    { q: 'On vous a enterré samedi.', a: `GRA: On a essayé.
GRA: Onze personnes ! J'ai compté par le trou de la serrure. Onze, dont trois hommes en gris, un cheval joué par un garagiste, et un monsieur qui s'était trompé d'enterrement.
GRA: Il est resté. Il a été très bien.` },
    { q: 'Ça s\'est mal passé ?', if: () => G.s.seen['cir_gra:0'], a: `GRA: La couronne ! « À notre regretté Cerullo. » Cerullo ! C'est le dentiste !
GRA: La pleureuse est partie au bout d'une heure et demie. Le curé a dit de moi : « C'était un homme simple. » J'ai sculpté six papes, monsieur.
GRA: Et on m'avait promis un départ en train. De première, jusqu'à la chapelle de famille. Le numéro neuf. J'ai eu une brouette.` },
    { q: 'De quoi êtes-vous mort ?', a: `GRA: D'un contrat.
GRA: Ils font ça avec tous leurs fournisseurs. Le jour où vous en savez assez, ils vous proposent de mourir. Un mort ne parle pas, ne se plaint pas, et ne prend jamais de congés.
Et si on refuse ?
GRA: C'est la même cérémonie, monsieur. Mais on n'entend pas les discours.
GRA: Les frais d'obsèques sont retenus sur la paie. Au tarif du neuf.` },
    { q: 'Vous n\'avez pas faim ?', if: () => !F.cir_mange && !F.cir_faim, a: `GRA: J'avais faim. Je parle de moi au passé, mais pas de mon estomac.
GRA: Les Égyptiens mettaient des pains dans les tombes. Ici, on met des lis. Ça ne se mange pas, j'ai essayé.
GRA: Apportez-moi une brioche, et je vous dirai tout. Sans la brioche, je ne serai qu'un pauvre mort.
*set cir_faim` },
    { q: 'Je vous ai apporté une brioche.', if: () => has('brioche_cir') && !F.cir_mange, a: () => cirMange() },
    { q: 'Vous fabriquez les visages des faux morts.', if: () => F.cir_mange, a: `GRA: J'en ai fait trente-sept. Un notaire, un ministre, deux banquiers. On les annonce morts à la radio, on montre un cercueil ouvert, une minute, de loin. Mon visage est dedans.
Et les vrais ?
GRA: Au début, on me disait qu'ils voulaient disparaître. Pour des dettes, pour des femmes.
*wait 500
GRA: Et puis j'ai vu dans le journal qu'un des miens était mort pour de bon. Trois semaines après. Le jour où l'on avait dit.
GRA: Depuis, je fais leurs paupières avec beaucoup de soin. C'est tout ce que j'ai trouvé.
*set cir_sait` },
    { q: 'Parlez-moi de l\'autre Jones.', if: () => F.cir_mange, a: `GRA: Un beau garçon. Les mains blanches. Il a posé trois jours, et il répétait votre démarche dans les catacombes. Mes voisins n'en pouvaient plus.
GRA: Je lui ai fait le nez et le menton. Avec la cicatrice, en cire rose. On m'avait donné une photo.
Laquelle ?
GRA: Celle où vous êtes devant un rideau. Elle était tirée à l'envers. Je lui ai mis la cicatrice du mauvais côté.
*wait 400
GRA: Je ne l'ai signalé à personne. J'étais un homme, monsieur. J'avais mes petites vengeances.
*set cir_cicatrice` },
    { q: 'Un Anglais est-il venu poser ?', if: () => F.cir_mange, a: `GRA: Un monsieur avec des lunettes. Des cheveux partout. Très poli. Il s'excusait de respirer pendant que je travaillais.
Le professeur Vale. Il était libre ?
GRA: Il y avait un homme en gris derrière lui, et un autre derrière le premier. Alors non.
*wait 500
GRA: Il m'a demandé si la cire pouvait garder un rire. Je lui ai dit : la bouche, oui. Le rire, non.
GRA: Il a noté ma réponse. Il a mis longtemps à l'écrire.` },
    { q: 'Vous n\'auriez pas vu un mécanicien qui chante faux ?', if: () => F.cir_mange && (F.cir_turi || F.opr_turi), a: `GRA: Turi ! Il a réparé mon réchaud. Il chantait Verdi, monsieur, comme on descend un piano par la fenêtre.
GRA: Ils l'ont emmené à la thonerie, à Marsala. Il y a une machine à glace qui tombe en panne. La cire a besoin de froid.
*set cir_turisait` },
    { q: 'Où vont les caisses ?', if: () => F.cir_mange, a: `GRA: À Marsala, dans une thonerie fermée. De là, elles partent en barque. Je ne sais pas où.
GRA: Moi, je n'ai que les visages. Les noms, les dates, les bateaux, c'est le registre. Il est là-bas. Ils le cachent sous les comptes du thon.
Pourquoi sous les comptes du thon ?
GRA: Qui voudrait les lire ?
*set cir_registre` },
    { q: 'Que commandent ces quatre leviers ?', if: () => !F.cir_leviers, a: `GRA: Le cabinet du prince. Il y rangeait ses curiosités. Ces messieurs y rangent mes visages, et ils referment derrière eux.
GRA: Le vieux avait mis l'ordre en vers, pour ne pas l'oublier. Un par tableau. Et puis il a vendu les tableaux.` },
    { q: 'Venez. On s\'en va.', if: () => F.cir_carnet, keep: 1, do: async () => { const m = cirManque(); if (m) return D(m); if (await choose(['Maintenant.', 'Dans cinq minutes.']) === 0) { F.cir_pars = 1; return 'end'; } } },
    { q: 'Reposez-vous.', end: 1 },
  ]);
  if (F.cir_pars && !F.cir_fini) { F.cir_pars = 0; await cirDepart(); }
}
const cirManque = () => !F.cir_camion ? 'GRA: Avec quoi ? J\'entends le petit Nino jurer d\'ici. Son camion n\'a toujours pas de courroie. J\'ai déjà eu une brouette, je n\'y retournerai pas.' : !F.cir_mange ? '*set cir_faim\nGRA: Partir à jeun ? J\'ai déjà manqué mes funérailles, monsieur. Je ne manquerai pas le petit déjeuner.\nDix heures, Maestro.\nGRA: Justement. À dix heures, d\'habitude, j\'avais fini ma brioche.' : !F.cir_prep ? parVoie({ ruse: 'GRA: Vous voulez passer pour l\'autre ? Avec cette cicatrice-là ? Elle est du bon côté, monsieur, ça se voit tout de suite. Prenez de la cire sur mon établi.', equipe: 'GRA: Sortir à pied, en blouse, le jour de ma mort ? Trouvez-moi un cortège. Un vrai. Avec Donna Assunta, et pour deux heures.', action: 'GRA: J\'ai soixante-douze ans, et je suis mort. Je ne cours pas jusqu\'à Marsala. Que Nino approche le camion, d\'abord.' }) : null;
async function cirCire() {
  if (!voie('ruse')) return D('GRA: On ne touche pas ! J\'avais un ordre à moi. Il est mort avec moi, mais il est encore là.');
  if (!cirSait()) return D('De la cire rose, trois récipients. Je n\'ai encore rien à cacher.'); if (F.cir_prep) return D('J\'ai déjà mon faux menton. Un de plus, et je n\'ouvre plus la bouche.');
  await D(`Mon double a la cicatrice du mauvais côté. Pour passer pour lui, il me faut effacer la mienne et en mettre une fausse en face.
GRA: Une cicatrice, c'est quatre mesures de cire. Pas trois, elle craque. Pas cinq, elle coule.
Vous avez une balance ?
GRA: J'avais une marmite de huit, un pot de cinq et une louche de trois. Et un élève. L'élève n'a jamais trouvé.`);
  const ok = await essai('verse', { titre: 'Quatre mesures de cire', cap: [8, 5, 3], depart: [8, 0, 0], cible: 4, noms: ['la marmite', 'le pot', 'la louche'], couleur: 'rgba(226,160,138,.92)' });
  if (!ok) return D('GRA: Comme l\'élève. Il a fait une belle carrière dans les bougies.');
  await D(`*sfx goutte
GRA: Quatre ! Ne bougez plus. Ne pensez plus. Vous plissez.
Il travaille en silence. Ça chauffe, puis ça tire.
*wait 500
GRA: Voilà. Votre vraie cicatrice a disparu, et la fausse est là où il ne faut pas. Vous êtes parfaitement raté.
*wait 300
GRA: Maintenant, brossez ce chapeau. L'autre était propre. Et tenez-vous comme quelqu'un qu'on photographie.
*set cir_prep
*pts cir_prep 10`);
}

/* ================= DIX HEURES ================= */
async function cirDepart() {
  cirGris(); await D('*sfx cloche\n*wait 300\nDix heures. Et des pas, dans l\'escalier de la rue.'); await ({ ruse: cirRuse, equipe: cirEquipe, action: cirAction }[F.voie] || cirRuse)(); F.cir_fini = 1; F.cir_charge = 1; gagne('cir_verrou', 20); await cirFin();
}
async function cirChoix(L, bon) { for (; ;) { const i = await choose(L.map(l => l[0])); await D(L[i][1]); if (bon == null || i === bon) return i; } }
async function cirRuse() {
  await D('GRA: Allez-y. Et surtout, moins vivant !'); await go('pal_catacombes', 'scene'); music('danger');
  await D('*sfx grille\n*sfx step'); await cirArrivent();
  await D(`Deux hommes en gris. De la chair, cette fois. Le premier sort une liste. Le second finit de mâcher.
*pose hanches
Je mets les poings sur les hanches et je regarde au loin. Il n'y a pas de loin, dans une catacombe. Je regarde quand même.
SBI: Herr Jones ! Vous deviez attendre à Marsala.
Il me croit faux. Je n'ai jamais été aussi fier de mal m'imiter.
SBI: Losung. Le mot de passe.`);
  await cirChoix([['« La fortune et la gloire. »', 'SBI: Non.\n*wait 400\nIl arrête de mâcher. Vite, autre chose.'], ['« Sa place est dans un musée. »', `Sa place est dans un musée.
SBI: Avec le ton, bitte.
Avec le ton.
*pose pointe
SA PLACE EST DANS UN MUSÉE !
SBI: Sehr gut. On s'y croirait.
Je dis cette phrase depuis vingt ans. C'est la première fois qu'on me félicite.`], ['« Je hais les serpents. »', 'SBI: Ça, c\'était le mois dernier.']], 1);
  await D(`*vers SBI 1165 905
*geste SBI 2 4
Il approche sa lampe de mon menton. Il compare avec une photo.
SBI: La cicatrice est du bon côté. Celui de la photo.
C'est-à-dire du mauvais. J'approuve, sans bouger la bouche.
*vers SBI 1105 912
SBI: Et le vrai ? On nous a dit qu'il était en ville.`);
  await cirChoix([['Je l\'ai croisé. Il est plus petit que moi.', 'SBI: Ach. On est toujours déçu.\n*wait 300\nSBI: Il paraît qu\'il perd tout le temps son chapeau.\nJamais.\nSBI: Wie bitte?\nJamais entendu parler.'], ['Il doit être en train de fouiller une poubelle.', 'SBI: Ha ! Une poubelle grecque.\nIls rient. Je ris aussi. C\'est ce que j\'ai fait de plus difficile depuis Lisbonne.'], ['Je crois qu\'il est mort.', 'SBI: Pas avant juillet. C\'est écrit.\n*wait 500\nIl l\'a dit comme on lit un horaire de chemin de fer.']]);
  await D(`*wait 300
SBI: Tenez. Votre cachet de juin.
Une enveloppe. J'ouvre. Quatre cents marks.
Par mois ?
SBI: Par semaine.
*wait 600
C'est plus que l'université. Et il n'a pas de copies à corriger.
SBI: Nous avons trois caisses à descendre au camion. Marsala, par la côte.
Le camion est en bas. Rouge, avec des chevaliers.
SBI: C'est très voyant.
C'est l'idée. Qui soupçonnerait un théâtre ?
SBI: ... Genial. Das ist Kessler.
*noir
*sfx bois
*wait 300
*sfx bois
*wait 300
*sfx bois
Ils chargent les trois caisses eux-mêmes. Dans la troisième, il y a un vieux monsieur de soixante-douze ans, sous la paille. En passant, elle éternue.
SBI: Gesundheit.
Merci.
*wait 500`);
  vanish('s1'); vanish('_GRB'); await appear('s2', { c: 'SBI', img: 'pj_sbire2', x: 560, y: 950, manies: [] });
  await D(`*jour
*vers SBI 1165 905
Le second revient sur ses pas. Il a rougi. Il me tend un carnet.
*geste SBI 2 3
SBI: C'est pour mon fils. Il a huit ans. Vous pourriez signer... comme le vrai ?
*wait 400
SBI: Lui, il préfère le vrai.
*wait 700
Je signe. Je m'applique. C'est la seule chose authentique de toute la matinée.
*sfx goutte
Une goutte rose tombe sur la page.
SBI: ... Herr Jones ? Votre cicatrice. Elle descend.
Il fait très chaud, à Palerme.
*walk 2440 790 r`);
}
/* deux hommes en gris arrivent par la grille de la rue, l'un derrière l'autre : elle s'ouvre et se referme dans le noir */
const cirGris = () => { if (HEADLESS) return; for (const n of ['pj_sbire', 'pj_sbire2']) filmCharge(n); return loadAll(['pj_sbire', 'pj_sbire2'].flatMap(sheetNames)); };   // demandé à dix heures, prêt quand la grille s'ouvre
async function cirArrivent() {
  await cirGris(); await D('*noir\n*sfx grille\n*wait 300'); await appear('s1', { c: 'SBI', x: 255, y: 935, manies: [] }); await appear('_GRB', { c: 'GRB', x: 175, y: 945, manies: [] }); await D('*jour');
  await Promise.all([vers('SBI', 640, 950), hx(HEADLESS ? 0 : 500).then(() => vers('GRB', 440, 968))]);
}
async function cirEquipe() {
  F.cir_pesee = 1; await cirArrive('pal_palais', [975, 930, 'r'], [['ins', { c: 'INS', x: 1300, y: 852, flip: true, fixe: 1 }], ['gra2', { c: 'GRA', x: 1745, y: 905, flip: true }]]); music('opera');
  await D(`La ruelle attend dehors, en noir. Dans le grand salon, un cercueil sur une bascule. Et derrière la bascule, un uniforme.
INS: Docteur Jones. On me signale un mort qui sort.
Il est mort samedi. Tout est en règle.
INS: Entré samedi. Sorti lundi. Un mort qui sort, c'est un mort qui voyage. Et ce qui voyage passe par moi.
*sfx tampon
INS: Permis d'inhumer : cent douze kilos, bois compris. Je pèse. S'il manque un kilo, j'ouvre.
*geste GRA 5
GRA: Cent douze ! J'en ai toujours fait soixante !
GRA: ... À l'époque.
*wait 400
L'inspecteur regarde Ceraulo. Longuement. Puis il regarde le plafond.
INS: Je n'ai rien entendu. Les morts, ce n'est pas mon guichet. Mon guichet, c'est le poids.
LEI: Avec lui dedans, il manque vingt kilos. Trouvez-moi vingt kilos.`);
  const ok = await essai('balance', { titre: 'Vingt kilos de regrets', aide: 'Il manque vingt kilos au défunt. Glissez dans le cercueil de quoi faire le compte, ni plus ni moins.', objet: '20 kilos', cible: 20, poids: [{ nom: 'un chandelier', p: 7 }, { nom: 'un buste', p: 12 }, { nom: 'un saint', p: 9 }, { nom: 'une tête', p: 3 }, { nom: 'un cierge', p: 2 }, { nom: 'un évêque', p: 8 }] });
  if (ok) await D(`*sfx metal
INS: Cent douze. Au gramme.
GRA: On me l'a dit toute ma vie, que je manquais de poids.
*sfx tampon
INS: « Défunt, un. Réexporté. » Mes condoléances. Refermez.`);
  else await D(`INS: Cent sept.
*wait 500
PLE: C'est le chagrin, inspecteur ! Ça creuse !
*wait 600
INS: Cinq kilos de chagrin.
Il cherche sur son manège. Il n'a pas le tampon.
*sfx tampon
INS: J'ai mis « évaporation ». C'est ce qu'on met pour le marsala.`);
  if (!HEADLESS) { for (const n of ['pj_nino', 'pj_leila']) filmCharge(n); await loadAll([...sheetNames('pj_nino'), ...sheetNames('pj_leila')]); }
  await cirArrive('pal_ruelle', [690, 905, 'r'], [['s1', { c: 'SBI', x: -120, y: 965, manies: [] }], ['s2', { c: 'GRB', x: -270, y: 985, manies: [] }]]); F.cir_pesee = 0; music('emotion');
  await D(`*sfx cloche
*wait 400
*sfx porte
*ouvre porte
*entre NIN 905 990 l porte
La porte rouge s'ouvre en grand. Nino d'abord, avec des plumes noires. Il fait le cheval. Il le fait très bien.
*noir
*sfx foule
*set cir_biere
Derrière lui, un cercueil sous une montagne de fleurs. Et derrière le cercueil, toute la rue, qui pousse.
*jour
PLE: AAAAAH ! MAESTRO ! QUI NOUS FERA DES VISAGES, MAINTENANT ?`); await cirMontent(); await D(`*geste SBI 1 9
*geste GRB 1 9
Les deux hommes en gris montaient la ruelle, une liste à la main. Ils s'arrêtent. Ils baissent la tête. Il y a des choses plus fortes que les ordres.
PLE: IL AVAIT DES MAINS D'OR ! IL AVAIT DES DETTES CHEZ LE BOULANGER !
SBI: Wer ist gestorben?
Maestro Ceraulo.
SBI: Mais... il est mort samedi. J'y étais.
C'était la répétition.
*wait 500`);
  { const V = ROOMS.pal_ruelle.props.voile, L = () => actorOf('LEI'); V.suit = () => { const a = L(); return a ? [a.x, a.y] : [-400, 0]; }; F.cir_voile = 1; }
  { const P = ROOMS.pal_ruelle.props, v = k => ({ get v0() { return k(); }, get v1() { return k(); }, t: 0, d: 1 }); CIRRUE.forEach(([n], i) => { P['deuil' + n].fx = { a: v(() => cirDeuil(i)[2]), rot: v(() => cirDeuil(i)[3]) }; }); }
  await D(`*entre LEI 1545 935 l porte
*set cir_deuil
Leïla marche derrière le cercueil, sous un voile noir. Elle a tiré la veuve à la courte paille.
SBI: Mes condoléances, gnädige Frau.
LEI: Il parlait beaucoup de vous.
*wait 400
${F.tano === 'rendue' ? `Au-dessus de la rue, une fenêtre s'ouvre. Bianca chante. Pas de machine, pas de pavillon. Même les draps s'arrêtent de bouger.
` : `Au-dessus de la rue, une fenêtre s'ouvre. Bianca nous regarde passer. Elle ne chante pas. Puis elle fait un signe de croix, et elle referme.
`}`); anime('biere', { rot: -2, dy: -6 }, 350); await D(`Il manque deux porteurs, à gauche. Le cercueil penche.
*wait 300
Messieurs. S'il vous plaît.
Ils se regardent. Ils posent la liste. Ils prennent chacun une poignée.`);
  await cirPorteurs();
  const marche = cirCortege();
  await D(`*sfx step
SBI: Il est lourd.
C'était quelqu'un.
GRA: Plus lentement !
*wait 700
*geste SBI 5
SBI: ... Qui a parlé ?
PLE: Lui ! Il a toujours été exigeant !
*wait 500
Ils ralentissent. Le plus grand des deux renifle.
SBI: C'est très beau. Chez nous, on fait ça sans les gens.
*sfx foule
Quarante personnes, trois ruelles, une pluie de pétales. Les deux hommes en gris portent leur mort jusqu'au camion. Ils le hissent. Ils saluent.`);
  await Promise.race([marche, hx(HEADLESS ? 0 : 9000)]); await cirSousLeBalcon();
}
/* le camion est chargé. Les deux hommes en gris repassent sous le balcon : elle crie, bascule par-dessus la rambarde, et ils la reçoivent à bout de bras */
const PAMEE = { t: 0 }, PAMEEL = 1.4;   // elle tombe à t ; elle touche leurs bras PAMEEL secondes après
const cirPoids = () => { const t = PAMEE.t ? (G.time || 0) - PAMEE.t - PAMEEL : -1; return t <= 0 ? 0 : 1 - Math.exp(-6.5 * t) * Math.cos(15 * t); };   // l'amorti : ils plient, elle s'enfonce, un petit rebond
function cirPamee() {   // [x, y du bas, hauteur, angle, au-dessus de la rambarde ?, reçue ?] : la taille d'abord soulevée au-dessus de la rambarde pendant qu'elle se renverse, puis la chute
  const t = PAMEE.t ? Math.max(0, (G.time || 0) - PAMEE.t) : 0; if (t >= PAMEEL) return [831, 605 + 23 * cirPoids() + 183, 333, 0, true, t < PAMEEL + .09 ? 1 : 2];
  const u = Math.min(1, t / .75), v = Math.max(0, (t - .75) / (PAMEEL - .75)), e = u * u * (3 - 2 * u), w = v * v, h = 322 + 53 * w, a = -88 * e, k = a * Math.PI / 180, X = 861 + (769 - 861) * (e * .35 + w * .65), Y = 203 - 103 * e + 503 * w, d = .166 * h; return [X - Math.sin(k) * d, Y + Math.cos(k) * d + h / 2, h, a, v > 0, 0];
}
const cirBras = (c, s) => { const a = actorOf(c), k = a ? (a.h || 419) / 400 : 1; return a ? [a.x + s * 20.2 * k, a.y + 2.1 * k, 404 * k] : [-900, 0, 9]; }, cirRecue = () => PAMEE.t && cirPamee()[5] && anim() && filmPret('pj_sbire', 'g5') && filmPret('pj_sbire2', 'g5');
async function cirSousLeBalcon() {
  const h = G.hero, s = actorOf('SBI'), g = actorOf('GRB'), T = `Donna Assunta s'évanouit dans leurs bras. Avec évanouissement : c'était compris. Ils en ont pour un quart d'heure.`; if (HEADLESS || !s || !g) return D('*noir\n*jour\nPLE: Aaah !\n' + T);
  const G5 = ['pj_sbire_g5', 'pj_sbire2_g5']; await loadAll(['pr_cir_evanouie', 'pr_cir_portee_1', 'pr_cir_portee_2', 'pr_cir_avantbras_g', 'pr_cir_avantbras_d', 'pj_assunta_1', ...sheetNames('pj_sbire'), ...sheetNames('pj_sbire2')]); for (let k = 0; k < 100 && anim() && !G5.map(feuille).every(p => p.ok || p.bad); k++) await hx(25);
  await D('*noir'); F.cir_biere = F.cir_deuil = F.cir_voile = 0; for (const k in G.tmpActors) if (G.tmpActors[k] !== s && G.tmpActors[k] !== g) delete G.tmpActors[k];
  for (const [a, x, f] of [[s, 556, false], [g, 1108, true]]) { const H0 = depthH(968) * ((CHARS[a.c] || {}).h || 1); Object.assign(a, { x, y: 968, flip: f, fixe: 1, va: null, pose: null }); Object.defineProperty(a, 'h', { get: () => H0 * (1 - .05 * cirPoids()), set() { }, configurable: true, enumerable: true }); }
  Object.assign(h, { x: 1395, y: 905, dir: 'l', pose: null, walk: null }); const jusqu = t => new Promise(r => (function f() { presse() || G.time - PAMEE.t >= t ? r() : requestAnimationFrame(f); })());
  await D('*jour\n*wait 700\nPLE: Aaah !'); if (!presse()) { PAMEE.t = G.time; await Promise.all([suit(s, [[556, 968], [606, 968]]), suit(g, [[1108, 968], [1058, 968]])]); s.pose = g.pose = 5; await jusqu(PAMEEL); sfx('coup'); shake(8); await jusqu(PAMEEL + .9); }
  if (!PAMEE.t || presse()) PAMEE.t = G.time - 9; s.x = 606; g.x = 1058; s.va = g.va = null; s.pose = g.pose = 5; await D(T); await hx(400); await fade(1); PAMEE.t = 0; s.pose = g.pose = null;
}
/* ils entrent par le bord gauche de l'image, l'un derrière l'autre */
async function cirMontent() {
  const s = actorOf('SBI'), g = actorOf('GRB'); if (!s || !g) return; if (presse()) { Object.assign(s, { x: 505, y: 940 }); Object.assign(g, { x: 330, y: 965 }); return; }
  await Promise.all([suit(s, [[s.x, s.y], [505, 940]]), suit(g, [[g.x, g.y], [330, 965]])]);
}
/* les deux hommes en gris prennent le cercueil par les bouts, le soulèvent, puis descendent la ruelle derrière Nino */
async function cirPorteurs() {
  geste('SBI', '-'); geste('GRB', '-'); await Promise.all([vers('NIN', 790, 992), vers('SBI', 935, 968), vers('GRB', 1425, 968)]); const s = actorOf('SBI'), g = actorOf('GRB'), B = ROOMS.pal_ruelle.props.biere; for (const a of [s, g, actorOf('LEI')]) if (a) { a.flip = true; a.fixe = 1; }
  if (presse()) return; sfx('bois'); await anime('biere', { dy: -74, rot: 0 }, 600); B.suit = () => [(s.x + g.x) / 2, 988];
}
async function cirCortege() {
  if (presse()) return; const s = actorOf('SBI'), g = actorOf('GRB'), n = actorOf('NIN'), l = actorOf('LEI'); if (!s || !g) return;
  if (n) suit(n, [[n.x, n.y], [-260, 985]]); await hx(300);   // ils portent : tous du même pas, lentement, et la rue derrière
  await Promise.all([s, g, l].filter(Boolean).map(a => new Promise(r => { const x = a.x - 1500; a.va = { L: [[a.x, a.y], [x, a.y]], i: 1, x, y: a.y, k: 98 / (depthH(a.y) * ((CHARS[a.c] || {}).h || 1) * ALLURE), r }; })));
}
/* Otto, raide, glisse sur les talons jusque sous l'arche, puis descend l'escalier, marche après marche. c : 1 il est passé sous l'arche, 2 on ne le voit plus */
const OTTO = { c: 0, t: 0 };
async function cirOttoPart() {
  OTTO.c = 0; if (presse()) { OTTO.c = 2; return; } await anime('ottocire', { rot: -9 }, 260); sfx('bois'); await anime('ottocire', { dx: 168, dy: -58 }, 620); OTTO.c = 1; shake(6);
  for (let k = 1; k < 7; k++) { sfx(k % 2 ? 'bois' : 'step'); await anime('ottocire', { dy: -58 + k * 52, rot: k % 2 ? -4 : -10 }, 170); await hx(60); } OTTO.c = 2; await hx(500);
}
/* en bas, vu des catacombes : il sort de la petite porte, descend les quatre marches et tombe à plat devant les deux hommes en gris. [x, y du bas, hauteur, angle] */
function cirOttoTombe() {
  const t = OTTO.t ? Math.max(0, (G.time || 0) - OTTO.t) : 0, u = Math.min(1, t / 1.15), v = Math.max(0, Math.min(1, (t - 1.2) / .32)), p = Math.floor(u * 4) / 4 + Math.min(.25, (u * 4 % 1) * .4) * (u < 1 ? 1 : 0), w = v * v, h = 262 + 150 * p + 38 * w;
  const y = 596 + 130 * p, c = y - h / 2; return [2510 - 20 * p - 60 * w, c + (788 - c) * w + h / 2, h, (u < 1 ? Math.sin(t * 22) * 3 : 0) + 88 * w];
}
async function cirOttoBas() {
  const h = G.hero; if (presse()) { F.cir_ottobas = 0; return D('SBI: Achtung! Kamerad! Er ist gefallen!\nSBI: Il ne respire plus !\nSBI: Er... er ist geschmolzen.'); }
  await loadAll(['pr_cir_otto']); OTTO.t = 0; await fade(1); h.cache = 1; F.cir_ottobas = 1; await cirArrive('pal_catacombes', [2440, 800, 'l'], [['s1', { c: 'SBI', x: 2140, y: 850, fixe: 1, manies: [] }], ['_GRB', { c: 'GRB', x: 1985, y: 880, fixe: 1, manies: [] }]]);
  const q = () => cirOttoTombe()[3]; ROOMS.pal_catacombes.props.ottobas.fx = { rot: { get v0() { return q(); }, get v1() { return q(); }, t: 0, d: 1 } }; OTTO.t = G.time; for (const k of [0, 290, 290, 290]) { await hx(k); sfx('bois'); } await hx(620); sfx('coup'); shake(12); poussiere(2430, 850);
  await D(`SBI: Achtung! Kamerad! Er ist gefallen!
*vers SBI 2255 850
*vers GRB 2110 885
SBI: Il ne respire plus !
*geste GRB 1 9
*wait 500
SBI: Er... er ist geschmolzen.`); await fade(1); F.cir_ottobas = 0; h.cache = 0; await go('pal_palais', [2175, 822, 'l']);
}
async function cirAction() {
  if (!HEADLESS) { loadAll(sheetNames('ab_sbire')); filmCharge('ab_sbire'); }   // l'homme assommé est prêt avant sa chute
  await go('pal_catacombes', 'scene'); music('danger');
  await D(`GRA: Et moi, je fais quoi ?
Vous sortez par le palais, avec Leïla. Tranquillement. Personne ne vous regardera.
GRA: Pourquoi ?
*sfx grille
Parce que je vais faire du bruit.`); await cirArrivent();
  await D(`*wait 300
Deux hommes en gris, au pied des marches. Le premier a une liste. Il lève la tête.
SBI: Jones? Welcher?
Lequel ? C'est une bonne question. On me la pose de plus en plus souvent.`);
  const i = await choose(['Lever mon visage de cire à côté de l\'autre.', 'Soulever mon chapeau.', 'Demander leur billet.']);
  if (i === 0 && !presse()) { G.hero.dir = 'l'; await sortObjet('masque_cir'); }   // on voit le visage de cire dans sa main
  await D(i === 0 ? `Je lève mon visage de cire, à bout de bras, à côté de l'autre.
*wait 500
Deux Jones. Ils regardent le premier. Ils regardent le second. Ils tirent à pile ou face, je le vois dans leurs yeux.
SBI: ... Beide!
Les deux. Bon.` : i === 1 ? `*pose chapeau
Celui qui a un chapeau.
SBI: Das ist der Echte! C'est le vrai !
Merci. Ça fait plaisir, un jour comme aujourd'hui.` : `Vos billets, messieurs. C'est une concession à perpétuité.
Le second fouille ses poches. Le premier lui donne un coup de coude.
SBI: Fangt ihn!`);
  await cirPoursuite();
  await D(`Je remonte les quarante marches. Derrière moi, huit morts regardent passer deux hommes en gris. Je ne crois pas qu'ils prennent parti, mais une plaque tombe, et le premier glisse dessus.
*sfx metal
*bouge plaque6 -14 118 320
*tombe SBI
SBI: Aua!
Merci, Pippo.`); await go('pal_palais', 'pal_catacombes');
  await D(`*walk 2175 822 r
En haut, il y a Otto. Toujours au garde-à-vous. Fidèle.
Je n'aime pas faire ça.
*pose pousse
*set cir_ottotombe
*sfx coup`);
  F.cir_ottopris = 1; const part = cirOttoPart(); await D(`Il part les pieds devant, dans l'escalier, raide comme un principe.`); await part; await cirOttoBas(); F.cir_ottotombe = 0;
  await D('Il est tombé en service. Je n\'ai que quelques secondes.');
  const ok = await essai('course', { titre: 'La ruelle du soleil', theme: 'ruelle', fond: 'bg_course_ruelle', duree: 24, vitesse: 1, graine: 11 });
  await go('pal_ruelle', [ok ? 900 : 770, 950, 'l']); if (ok) await D(`*sfx foule
*entre SBI 1230 945 l porte
La porte rouge, les cierges, le linge. J'ai pris un drap au passage. Le premier homme en gris a pris l'autre.
PLE: C'est Roland ! Par ici, Roland ! À gauche, le notaire !
*vers SBI 1470 925
*met SBI 1470 925 r
*sfx moteur
En bas, le camion ronfle. Il roule déjà. Nino a compris « moteur en marche » à sa façon.
*pose fouet
*wait 250
*pose fouet3
*sfx fouet
*wait 300
*noir
*sfx moteur
La lanière attrape le fronton. Je quitte la rue par le haut, avec un drap sur l'épaule et mon visage sous le bras.
*pts cir_course 5`); else { G.hero.sonne = (G.time || 0) + 9999; await D(`*sfx coup
*shake 16
Le pavé, le linge, puis encore le pavé. Je m'arrête sous le balcon, sur le dos.
*entre SBI 935 958 l porte
L'homme en gris arrive au-dessus de moi. Il souffle comme un phoque.
SBI: Jetzt... ist... Schluss.
PLE: Attention, monsieur ! C'est lourd !
*set cir_pot
*bouge pot 0 300 380
*sfx boom
*eclat 930 560
*shake 8`);
  await Promise.all([anime('pot', { dx: 70, dy: 700 }, HEADLESS ? 0 : 320).then(() => { if (!HEADLESS) poussiere(1000, 962); }), tombe('SBI')]);
  await D(`*wait 300
Des géraniums. Rouges. Avec le pot.
*wait 500
PLE: J'avais dit attention.
L'homme en gris dort, une fleur derrière l'oreille. Il n'a jamais eu l'air aussi aimable.
*sfx moteur
En bas, le camion a démarré. Je me relève, et je cours derrière en boitant. C'est moins noble, mais ça avance.`); G.hero.sonne = 0; await D('*walk 520 900 l'); }
}
/* il court vers l'escalier du palais, l'homme en gris derrière lui jusque sous le jeune homme au canotier */
async function cirPoursuite() {
  sfx('pas'); if (presse()) return; const s = actorOf('SBI'), g = actorOf('GRB');
  await Promise.all([walkTo(2440, 790, 'r'), hx(450).then(() => Promise.all([s && suit(s, route(s, 1930, 830), { vite: 1 }), g && suit(g, route(g, 1500, 880), { vite: 1 })]))]);
}
async function cirFin() {
  await cirArrive('pal_garage', 'fin', [['_NIN', { c: 'NIN', x: 1140, y: 822, flip: true }], ['_LEI', { c: 'LEI', x: 1330, y: 850, flip: true }], ['_GRA', { c: 'GRA', x: 660, y: 850 }]]); music('emotion');
  await D(`*sfx moteur
La cour. Tout le monde y est, même le mort.
${voie('action') ? 'Leïla a sorti Ceraulo par la porte du palais, à petits pas, une ombrelle à la main. On les a salués deux fois.\n' : ''}GRA: ${F.voie === 'equipe' ? 'Deux cents personnes, monsieur. J\'ai compté par le trou de la serrure.\nGRA: C\'était beau. J\'ai pleuré, monsieur. De l\'intérieur.' : 'Du soleil. De face. J\'avais oublié que ça chauffe des deux côtés du nez.'}
LEI: Le carnet dit les visages. Il manque les dates et les bateaux.
C'est dans le registre, à la thonerie de Marsala.
LEI: Et lui ? Que fait-on de lui ?
*wait 500
Ceraulo lisse sa blouse. Il attend, comme un homme dont on a déjà décidé une fois.
LEI: C'est un témoin, Jones. Le seul qui puisse dire comment ils font. Mais le jour où il parle, il n'est plus mort. Et ils reviendront pour de bon.`);
  const i = await choose(['Revenez parmi nous, Maestro. Dites ce que vous savez, et signez.', 'Restez mort, Maestro. Vous l\'avez assez payé.']); F.cire = i === 0 ? 'vivant' : 'mort'; gagne('cir_choix', 10);
  await D(i === 0 ? `*wait 700
GRA: Signer.
*wait 400
GRA: Trente-sept visages, monsieur. Je n'en ai pas signé un seul. Je mettais le poinçon derrière, là où personne ne regarde.
LEI: Je peux écrire, et vous relisez.
GRA: Non, non. J'ai une très belle main.
*vers GRA 1475 800
*sfx papier
Il écrit debout, sur le capot. Quatre pages. À la fin, il met la date, son nom, et il ajoute : « vivant ».
GRA: Voilà. Je ne parle plus de moi au passé. C'est très fatigant, d'ailleurs, on croit toujours qu'on a fini.
*vers GRA 1045 905` : `*wait 700
GRA: ... Vraiment ?
Officiellement, je n'ai vu personne.
*wait 500
GRA: J'ai travaillé soixante ans. On m'a donné deux jours de repos, et il fallait être enterré.
GRA: J'ai une cousine à Trapani, qui fait des confitures. Elle ne croit jamais ce qu'on lui raconte. Je lui dirai que je suis mort, et elle me donnera une chambre.
LEI: Alors nous n'avons pas de témoin.
Nous avons un homme tranquille. J'en connais moins.`);
  await D(`GRA: Une chose encore. Votre visage, monsieur.
*wait 300
Il le prend par le front. Il le regarde, puis il me regarde.
GRA: Ne le laissez pas au soleil. Et ne le laissez pas à eux. On enterre très bien quelqu'un avec un visage, même quand il n'est pas dessous.
Je le garde. Il me servira les jours de conseil d'université.
NIN: En voiture ! Garibaldi s'impatiente !`);
  music('voyage'); await art('cine_08b', `N: La route de Marsala longe la mer. Le camion fait trente à l'heure, quarante dans les descentes, et la mule hennit en troisième.
G: Deux places devant. Nino en a pris une, Leïla et ses outils ont pris l'autre. Moi, j'ai eu le marchepied.
N: À Trapani, le vieux monsieur descendit devant une boutique de confitures. Il salua tout le monde, y compris les chevaliers.
G: ${i === 0 ? 'Quatre pages signées d\'un mort. Je ne sais pas ce qu\'en dira un tribunal. L\'inspecteur, lui, aurait trouvé un tampon.' : 'Il n\'a rien signé, rien promis. Il marchait comme quelqu\'un qui a tout son temps.'}
NIN: Dottore ! Au bout de la route, ça brille ! C'est le sel !`);
  await suivant('N: Marsala, le même jour, au début de l\'après-midi.');
}
