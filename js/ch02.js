'use strict';
/* CHAPITRE 3 — PARIS. Le cours de demain. 20 juin 1939. Donner le cours de Vale, fouiller son bureau, acheter un cylindre à Drouot, l'écouter à l'envers, et décider comment partir. */
C('DOY', 'Le doyen', '#e6d3a8', null); C('CTR', 'Un confrère du premier rang', '#e8b49c', null); C('ETU', 'Une étudiante', '#bfe0b0', null); C('CYL', 'Le cylindre', '#ffc48a', null);
CH[2] = {
  titre: 'Le cours de demain', lieu: 'Paris', ville: 'Paris', date: '20 juin 1939, 9 h 04', image: 'cine_02a', debut: 'par_amphi', entree: 'def',
  but: () => !F.cours_fini ? 'Une machine donne mon cours à ma place. Il faut la faire taire, puis faire mieux.' : !F.p2_drouot_ok ? 'Le bureau de Vale d\'un côté, l\'hôtel Drouot de l\'autre. Dans l\'un, ce qu\'il a caché. Dans l\'autre, ce qu\'on vend. Je commence par où je veux.' : !F.p2_vendu ? 'Acheter le lot 57 à l\'hôtel Drouot, avec quatre cents francs et de la patience.' : !F.p2_message ? 'Écouter le cylindre dans l\'autre sens, à l\'atelier de Leïla.' : 'Décider avec Leïla comment nous allons nous y prendre.',
  resume: 'À la Sorbonne, huit cents personnes attendent le cours du professeur Vale, « prononcé par le docteur Jones ». Un phonographe a commencé sans lui. Vale a caché une preuve dans un cylindre de cire. L\'après-midi, ses affaires seront vendues aux enchères, et des hommes en gris ont de l\'argent.',
  garde: [], acquis: { f: { cours_fini: 1, p2_vendu: 1, p2_message: 1, dette: 0, voie: 'equipe' }, inv: ['cylindre'] },
  async intro() {
    music('paris');
    await art('cine_02a', `N: Sorbonne, mardi 20 juin 1939. Neuf heures quatre.
G: J'avais prévu d'arriver avant moi. J'ai perdu dix minutes à convaincre l'appariteur que je n'étais pas déjà entré.
N: À la porte, un homme me tend des lunettes et se met à serrer mon nœud papillon.
LEI: Vous portez des lunettes ?
G: Et un nœud papillon. C'est fou ce que les gens écoutent un nœud papillon.
CYL: « ... Car les villes ne meurent pas, mesdames et messieurs. Elles attendent leur tour. »
*enquete cours
N: Huit cents personnes dans l'amphithéâtre. Des étudiants, des professeurs, deux généraux et une dame avec un tricot.
N: Personne à la chaire. Un phonographe tournait tout seul sur le bureau. Dans le pavillon, il y avait ma voix.
G: C'est une bonne phrase. J'aurais préféré la trouver moi-même.
LEI: L'autre n'a pas osé revenir. Ils ont envoyé sa voix.
G: Alors, il reste une place pour moi.`);
    await go('par_amphi', 'def');
  },
};

/* ---------- objets ---------- */
I('plaques', 'les plaques de verre', { look: tour('Quatre plaques pour la lanterne. Carthage, l\'Atlantide, Athènes, et les égouts de Rome. Vale avait des goûts complets.', 'L\'étiquette de l\'Atlantide est collée de travers. Les trois autres sont droites. Vale colle toujours droit.'), use: 'Il faut les glisser dans la lanterne de projection.' });
I('diapason', 'le diapason', { look: tour('Une fourche d\'acier. On la frappe, on la pose quelque part, et la chose sur laquelle on la pose répond. Ou pas.', 'Vale s\'en sert pour poser des questions aux bâtiments. Il dit qu\'ils mentent moins que les gens.'), use: '*sfx verre\nUn la, tout maigre. Tenu en l\'air, il s\'ennuie. Il faut le poser sur quelque chose.' });
I('cle_bureau', 'la clé du bureau', 'La clé du bureau de Vale. Le doyen l\'a rangée trois semaines dans son gousset, et il y a laissé un caramel.');
I('crayon', 'le crayon mâchonné', { look: tour('Un crayon rouge et bleu, comme en ont les correcteurs. Le bout rouge est usé. Le bout bleu a été mordu.', 'De toutes petites dents. Soit Vale emploie une souris, soit un enfant a fait ses devoirs ici.') });
I('catalogue_par', 'le catalogue de la vente', { look: () => D(F.p2_consigne ? '« Acheter tout ce que Jones voudra. Trois mille francs. Demander des reçus. » C\'est la première fois que mes goûts intéressent quelqu\'un.' : '« Hôtel Drouot, salle 7, mardi 20 juin, quatorze heures. Bibliothèque et cabinet du professeur V. » La dernière page a été arrachée. Sur celle d\'en dessous, il reste des creux : on a écrit en appuyant fort.'), pensee: 'Relire le catalogue' });
I('bouton', 'le bouton de culotte', 'Un bouton noir, à quatre trous. C\'est avec lui qu\'on a scellé l\'Institut. Depuis, quelqu\'un marche dans Paris en se tenant la ceinture.');
I('bourse', 'les quatre cents francs', 'Quatre billets de cent francs, épinglés avec soin. Toute la fortune de Vale. Un professeur économise lentement.');
I('lettre57', 'la lettre du coffre', { look: () => D(`« Mon cher Jones. Ils m'ont fait graver un cylindre avec votre voix. De face, vous annoncez leur prochaine catastrophe. De dos, je vous la raconte.
J'ai demandé que tout soit vendu, si je ne donnais pas mon cours. À Drouot, on ne peut rien voler sans lever la main. Prenez le lot 57, le phonographe de l'amphithéâtre.
Il y a quatre cents francs. C'est tout ce que j'ai. V. »`), pensee: 'Relire la lettre de Vale' });
I('cylindre', 'le cylindre de cire', { garde: 1, look: tour('Un tube de cire brune, long comme la main. Sur l\'étui, Vale a écrit : « Lot 57 ». De face, c\'est moi qui parle. De dos, c\'est la vérité.', 'Le sillon a l\'air régulier. Il faut l\'approcher de la lumière pour voir que certaines vagues penchent du mauvais côté.'), use: 'La cire est tendre. Je préfère ne la confier qu\'à une aiguille.' });
I('courroie', 'la courroie', 'Une longue courroie de cuir, cousue en boucle. Elle faisait tourner la soufflerie de la forge. Elle sent le bœuf et l\'orage.');
X('crayon', 'catalogue_par', () => p2Frotter());
X('crayon', 'lettre57', () => D('Je ne corrige pas les lettres des amis.'));
X('diapason', 'plaques', () => D('*sfx verre\nLe verre chante. Je m\'arrête avant qu\'il chante trop fort.'));
X('bouton', 'bourse', () => D('Quatre cents francs et un bouton. On a vu des dots plus maigres.'));

RELIQUE('lot58', 2, 'le lot 58, sous son drap', 'Vendu sans être montré, selon le règlement. Personne n\'a jamais soulevé le drap. Le musée non plus. C\'est la seule pièce de la collection dont nous soyons sûrs qu\'elle ne décevra pas.');
RELIQUE('suie', 2, 'la feuille de suie', 'Une feuille de papier noircie à la fumée, où une pointe a tracé la voix d\'un homme. Avril 1860, dix-sept ans avant Edison. Il chantait « Au clair de la lune ». Personne ne sait encore relire ce sillon. Il faudra bien que quelqu\'un essaie, un jour.');
COUPURE('journal_par2', 2, 'Le journal du 20 juin 1939', 'Boulogne-sur-Mer accueille aujourd\'hui deux cent vingt-quatre passagers du Saint-Louis. Ils ont vu Cuba et la Floride du haut d\'un pont, sans avoir le droit de descendre.\nÀ Versailles, la foule a loué des balcons, samedi, pour voir exécuter Weidmann. Quelqu\'un aurait même tourné un film. On s\'indigne des photographies, et on les publie, pour que chacun puisse s\'indigner.\nEn Chine, les Japonais bloquent toujours la concession anglaise de Tien-Tsin.');

/* ---------- objectifs et indices ---------- */
OBJ(2, 'p2_cours', 'Couper la parole à la machine', () => 1, () => F.p2_cyl_stop, ['Il y a un docteur Jones de trop dans cette salle. L\'autre a un pavillon à la place du visage.', 'La voix sort du phonographe, sur le long bureau.', 'Va au phonographe et sers-t\'en pour l\'arrêter.']);
OBJ(2, 'p2_image', 'Montrer une ville que personne n\'a vue', () => F.p2_cyl_stop, () => F.p2_plaque_ok, ['Vale commence toujours par une image. Il a laissé une boîte de plaques et une lanterne.', '« Que tout le monde connaît et que personne n\'a vue. » Athènes ne compte pas. L\'Atlantide, si.', 'Prends les plaques de verre, glisse-les dans la lanterne et choisis l\'Atlantide. Puis fais regarder la main.']);
OBJ(2, 'p2_os', 'Faire parler la salle', () => F.p2_cyl_stop, () => F.p2_salle_ok, ['Le diapason pose la question. Reste à savoir qui, dans cette salle, a de la mémoire.', 'Vale l\'a écrit au tableau : la toile dort, le bois marmonne, la pierre se souvient.', 'Prends le diapason sur le bureau et pose-le sur le pied-droit de pierre, à côté de la grande porte.']);
OBJ(2, 'p2_anes', 'Laisser parler les ânes', () => F.p2_cyl_stop, () => F.p2_duel, ['Au premier rang, une barbiche attend qu\'on lui donne la parole.', 'Il ne faut pas répondre à ses questions. Il faut lui rendre ses mots.', 'Demande au public s\'il y a des questions. L\'Antiquité le remercie, l\'archéologue assis est une pièce de collection, l\'Atlantide était fermée, et tu attendais qu\'il pose une question.']);
OBJ(2, 'p2_bureau', 'Trouver ce que Vale a caché dans son bureau', () => F.cours_fini, () => F.p2_coffre, ['Des hommes sont passés avant nous et ils ont tout remis droit. Vale ne remettait jamais rien droit.', 'La petite carte est la seule chose de travers. Ils ne l\'ont donc pas touchée.', 'Pousse la petite carte. Le coffre demande les collines de Rome, les Muses, et l\'heure de trop : 7, 9 et 13. La pendule du bureau a treize chiffres.']);
OBJ(2, 'p2_consigne', 'Savoir ce que veulent les acheteurs en gris', () => F.cours_fini && (has('catalogue_par') || G.s.seen['room:par_drouot']), () => F.p2_consigne || F.p2_vendu, ['Ils sont passés dans le bureau de Vale avant la vente. On a arraché la dernière page du catalogue, et celui qui écrivait appuyait fort.', 'Un archéologue relève les inscriptions effacées en frottant une mine par-dessus.', 'Dans le bureau de Vale, prends le catalogue sur le sous-main et le crayon mâchonné dans les tiroirs, sous les tessons. Puis sers-toi du crayon sur le catalogue.']);
OBJ(2, 'p2_vente', 'Sortir de Drouot avec le lot 57', () => F.p2_drouot_ok || G.s.seen['room:par_drouot'], () => F.p2_vendu, ['Sans un franc, on ne lève pas la main : Vale a peut-être laissé de quoi, dans son bureau. Ensuite, l\'homme en gris achète tout ce que je veux. Il suffit de vouloir n\'importe quoi.', 'Il a trois mille francs. Fais-le monter sur le hibou, le clou, la baignoire et le tentacule. Quand il regarde dans son enveloppe avant de lever la main, il est au bout : arrête-toi.', 'Enchéris jusqu\'à ce qu\'il regarde dans son enveloppe, puis ne bouge plus. S\'il lui reste trop d\'argent au lot 57, dis que le cylindre est un faux, fais signe à Leïla, crie « haut les mains », ou promets une expertise.']);
OBJ(2, 'p2_atelier', 'Rejoindre l\'atelier de Leïla', () => F.p2_vendu, () => G.s.seen['room:par_atelier'], ['Le lot 57 est parti devant. Il ne faut pas le faire attendre.', 'Les acheteurs sortent par la grande porte. Nous, nous sortons avec les meubles.', 'Quitte la salle des ventes par la porte de service, à droite.']);
OBJ(2, 'p2_courant', 'Rendre le courant à l\'atelier', () => G.s.seen['room:par_atelier'], () => F.p2_courant, ['Le propriétaire vend l\'électricité à la pièce, et Drouot m\'a pris la dernière.', 'Le compteur est myope. Il ne sait pas lire, il sait seulement si c\'est rond.', 'Glisse le bouton de culotte dans le compteur à pièces. S\'il n\'est pas dans la sacoche, il est sous le coussin du fauteuil, dans le bureau de Vale.']);
OBJ(2, 'p2_envers', 'Faire tourner le cylindre à l\'envers', () => G.s.seen['room:par_atelier'], () => F.p2_envers, ['La manivelle refuse de reculer. Il faut un moteur, une courroie, et une façon de la mettre.', 'La courroie est sur la soufflerie de la forge. Toute droite, elle répète ce que dit le moteur. Il faut qu\'elle le contredise.', 'Pose le cylindre sur le phonographe, prends la courroie de la soufflerie, et mets-la sur le moteur en la croisant. Le compteur doit avoir eu sa pièce.']);
OBJ(2, 'p2_dessous', 'Entendre ce qui est caché dessous', () => F.p2_envers, () => F.p2_message, ['Ma fausse voix couvre l\'autre. Il faut la faire taire sans la couper.', 'Deux vagues contraires s\'annulent.', 'Remets le phonographe en marche et règle les trois boutons jusqu\'à ce que la ligne soit plate.']);

/* ================= L'AMPHITHÉÂTRE ================= */
R('par_amphi', {
  ch: 2, get tenue() { return G.s.seen['room:par_atelier'] ? null : 'prof'; }, name: 'Le grand amphithéâtre', bg: 'bg_par_amphi', amb: 'amphi', music: () => { if (!F.cours_fini) G.camFixe = 1898; return 'paris'; }, sc: [754, 335, 1030, 571],
  walk: [[250, 880], [420, 836], [930, 800], [1000, 764], [1190, 754], [2210, 754], [2330, 792], [2560, 822], [2770, 836], [2735, 880], [2670, 945], [2660, 1030], [235, 1030], [235, 945]],
  obs: [[[1196, 778], [2170, 778], [2172, 806], [2095, 832], [1196, 798]]],
  fg: [{ z: 796, p: [[1183, 605], [1262, 603], [1276, 574], [1290, 558], [1284, 540], [1282, 448], [1340, 438], [1376, 444], [1378, 468], [1416, 464], [1420, 500], [1378, 506], [1380, 542], [1396, 560], [1410, 580], [1410, 603], [2183, 604], [2183, 618], [2172, 625], [2172, 804], [2095, 829], [1186, 792], [1186, 622]] },
    { z: 2000, p: [[0, 0], [195, 0], [130, 65], [98, 170], [84, 280], [83, 710], [105, 766], [105, 821], [150, 843], [150, 904], [211, 921], [211, 949], [200, 960], [200, 1080], [0, 1080]] },
    { z: 2000, p: [[2858, 0], [2690, 0], [2768, 70], [2812, 170], [2818, 750], [2796, 780], [2796, 854], [2746, 866], [2746, 921], [2675, 938], [2677, 977], [2691, 988], [2686, 1080], [2858, 1080]] }],
  entry: { def: [2500, 880, 'l'], par_bureau: [2600, 850, 'l'], par_drouot: [2600, 850, 'l'] },
  enter: () => { if (!F.cours_fini) G.camFixe = 1898; },
  first: `CYL: « Je vous le dis avec gravité. Vendredi, à l'aube, la mer reprendra ce qu'on lui a volé. Restez près de votre poste. »
Un murmure passe sur les bancs. Des gens notent la date.
LEI: Il annonce quelque chose pour vendredi. Avec votre voix.
Donc, vendredi, tout le monde dira que je l'avais annoncé.
DOY: Pardon. Il y a... Monsieur Jones, vous êtes à la fois sur le bureau et à la porte.
Je vous expliquerai, monsieur le doyen. Laissez-moi seulement couper la parole à quelqu'un.`,
  actors: { lei: { c: 'LEI', x: 2340, y: 868, flip: true, talk: () => p2ParlerAmphi(), look: () => D(F.cours_fini ? 'Elle a l\'air presque contente. Chez elle, ça se voit à la main droite, qui arrête de compter.' : 'Elle surveille les portes. Elle tient une pince à bec, au cas où le débat deviendrait technique.'), on: { diapason: 'LEI: Pas sur moi. Je sais déjà quelle note je fais, le matin.', carnet_vale: 'LEI: Son plan de cours tient en trois lignes. Les vôtres aussi, j\'espère.', '*': 'LEI: Montrez-le plutôt à la salle. Elle a payé. Enfin, elle s\'est levée.' } } },
  props: {
    phono: { img: 'pr_phonographe', x: 1560, y: 612, h: 132, z: 797, n: 'le phonographe', at: [1560, 850, 'b'], near: 1, if: () => !F.cours_fini, look: () => D(F.p2_cyl_stop ? 'Il s\'est tu. Il a l\'air vexé. Un phonographe n\'a pas l\'habitude qu\'on l\'interrompe.' : 'CYL: « L\'archéologie, voyez-vous, est l\'art de connaître la fin avant les autres. »\nIl respire au bon endroit. Il a même pris ma façon de perdre le fil.'), use: () => p2ArreterCylindre(), take: 'LEI: Pas devant huit cents témoins. Et il est vissé.', pensee: { use: 'Couper la parole à la machine', take: 'Emporter le phonographe', look: 'Écouter ce que je raconte' } },
    plaques: { img: 'pr_plaques', x: 1740, y: 612, h: 46, z: 797, n: 'la boîte de plaques', at: [1740, 855, 'b'], near: 1, if: () => !has('plaques') && !F.p2_plaque_ok, look: 'Une boîte de plaques de verre, pour la lanterne. « Cours du 20 juin », de la main de Vale.', take: () => D('*give plaques\nQuatre plaques, et des verres vierges derrière. Une seule image par idée. C\'est rare, dans une université.'), pensee: 'Prendre les plaques de verre|Lire l\'étiquette de la boîte' },
    diapason: { img: 'pr_diapason', x: 1905, y: 614, h: 58, z: 797, n: 'le diapason', at: [1905, 860, 'b'], near: 1, if: () => !has('diapason') && !F.p2_salle_ok, look: 'Le diapason de Vale, planté sur sa petite caisse.', take: () => D('*sfx verre\n*give diapason\nIl vibre encore. Quelqu\'un l\'a touché avant moi, ou bien il a peur du public.'), pensee: 'Prendre le diapason|Regarder le diapason' },
    projete: { get img() { return p2VUES[(F.p2_ecran || 2) - 1]; }, x: 1415, y: 524, h: 340, z: 1, ombre: 0, if: () => F.p2_ecran },   // ce que la lanterne montre sur la toile
    pubA: { img: 'pr_public_etu_a', x: 1310, y: 1172, h: 282, z: 1500, if: () => !F.cours_fini },
    pubB: { img: 'pr_public_etu_b', x: 2030, y: 1172, h: 282, z: 1500, if: () => !F.cours_fini },
  },
  hs: {
    public: { n: 'le public', r: [940, 905, 1480, 175], at: [1400, 890, 'f'], if: () => !F.cours_fini, look: tour('Huit cents visages. Le premier rang prend déjà des notes. Je n\'ai encore rien dit.', 'Au premier rang, un confrère à barbiche tient sa canne comme un point d\'interrogation. Il va s\'en servir.'), talk: () => p2ParlerPublic(), pensee: { talk: 'S\'adresser au public', look: 'Regarder la salle en face' } },
    projecteur: { n: 'la lanterne de projection', p: [[1262, 603], [1284, 540], [1282, 440], [1378, 440], [1420, 464], [1420, 505], [1396, 560], [1410, 603]], at: [1330, 845, 'b'], look: 'Une lanterne électrique, sur pivot. Un demi-tour, et elle vise l\'écran. L\'ampoule est chaude, et le passe-vue est vide.', use: () => D(F.p2_plaque_ok ? 'Une bonne image suffit. La deuxième fait dormir.' : has('plaques') ? 'Il faut y mettre une plaque.' : 'La lumière marche. L\'écran montre un beau rectangle blanc. Le premier rang prend des notes.'), on: { plaques: () => p2Projeter() }, pensee: { use: 'Allumer la lanterne', look: 'Examiner la lanterne' } },
    ecran: { n: 'l\'écran', r: [1268, 190, 295, 325], at: [1440, 850, 'b'], look: 'De la toile. Un pan de soleil s\'y est installé avant le conférencier.', on: { diapason: '*sfx verre\nJe pose le pied du diapason contre la toile. Rien. Le son s\'y endort. La toile ne retient que les images, et encore, pas longtemps.' } },
    lampe: { n: 'la lampe', r: [1468, 20, 128, 105], look: 'Elle éclaire l\'orateur. Celui d\'avant n\'en avait pas besoin.' },
    temple: { n: 'le temple à la craie', p: [[1600, 330], [1785, 240], [1895, 295], [1950, 480], [1610, 490]], at: [1760, 850, 'b'], look: tour('Un temple de Sicile. Vale l\'a dessiné de mémoire. Il a mis une colonne de trop, puis il l\'a rayée, puis il s\'est excusé dans la marge.', 'En dessous, à la craie bleue : « La toile dort. Le bois marmonne. La pierre se souvient. » Ce n\'est pas un poème. Chez Vale, c\'est un tableau de mesures.'), on: { diapason: 'La craie tombe. Le tableau n\'a rien à dire, il répète.' } },
    acropole: { n: 'l\'Acropole à la craie', p: [[1950, 320], [2040, 215], [2170, 215], [2280, 310], [2255, 490], [1970, 520]], at: [2100, 860, 'b'], look: 'L\'Acropole, et devant, quatre colonnes qui n\'appartiennent à personne. À côté, une flèche et un mot : « Écouter ici. »' },
    chaire: { n: 'le long bureau', p: [[1186, 625], [2100, 625], [2100, 826], [1186, 790]], at: [1650, 860, 'b'], look: 'Du chêne. On a tapé du poing dessus pendant cinquante ans. Le vernis a gardé les coups des bons professeurs. Les autres n\'appuyaient pas.', on: { diapason: '*sfx bois\nLe chêne répond, mais il marmonne. On dirait un étudiant du dernier rang.' } },
    pilier: { n: 'le montant de bois', r: [2290, 45, 112, 735], at: [2345, 830, 'b'], look: 'Le cadre du tableau. De l\'acajou, sculpté pour faire peur aux premières années.', on: { diapason: '*sfx bois\nÇa ronronne un peu, au niveau des chevilles. Le bois a de la bonne volonté. Il n\'a pas de mémoire.' } },
    pierre: { n: 'le pied-droit de pierre', p: [[2440, 280], [2512, 270], [2512, 805], [2440, 800]], at: [2470, 850, 'b'], look: 'L\'encadrement de la porte. De la bonne pierre de Saint-Leu. Elle descend jusqu\'aux fondations, et les fondations descendent jusqu\'aux Romains.', on: { diapason: () => p2FairePierre(), fouet: 'Pas devant le doyen.' } },
    porte: { n: 'la grande porte', p: [[2512, 290], [2600, 140], [2700, 130], [2800, 270], [2800, 820], [2512, 805]], at: [2640, 850, 'b'], exit: () => p2SortirAmphi(), son: 'porte', look: 'Au bout du couloir, le bureau de Vale. Et la sortie, pour les orateurs prudents.', on: { cle_bureau: async () => { await p2Vers('par_bureau'); await go('par_bureau'); } }, pensee: 'Sortir de l\'amphithéâtre|Regarder la porte' },
    gradins: { n: 'les gradins', p: [[90, 340], [600, 400], [920, 590], [920, 770], [420, 800], [160, 640]], at: [700, 850, 'b'], if: () => F.cours_fini, look: tour('Huit cents places, et plus personne. Il reste un gant, trois pages de notes et une odeur d\'orange.', 'Les notes disent : « Jones : écouter. Demander ce qui n\'est pas préparé. Acheter du beurre. »'), take: async () => { if (await trouve('journal_par2')) await D('Quelqu\'un lisait son journal pendant mon cours. Je lui prends sa page. C\'est une forme de notation.'); else await D('Il reste un gant. Gauche. Je le laisse à son destin.'); }, pensee: { take: 'Ramasser le journal oublié > Fouiller encore les bancs', look: 'Regarder les bancs vides' } },
    marches: { n: 'les marches', p: [[90, 500], [200, 600], [390, 770], [390, 800], [160, 830], [90, 640]], at: [300, 880, 'b'], if: () => F.cours_fini, look: 'Elles montent jusqu\'au poulailler. Tout en haut, on entend très bien et on ne voit rien. Vale mettait là ses meilleurs élèves.' },
    fenetre1: { n: 'la première fenêtre', r: [555, 15, 235, 555], if: () => F.cours_fini, look: 'Du papier collé en croix. Un vitrier a signé la sienne. Il y a des gens qui aiment leur travail.' },
    fenetre2: { n: 'la fenêtre du Panthéon', r: [935, 0, 255, 565], look: 'Au fond, le Panthéon. « Aux grands hommes. » Ils ont tous été en retard à un cours, eux aussi.' },
  },
});
async function p2ParlerAmphi() {
  await tree('p2_amphi_lei', [
    { q: 'Qui a apporté cette machine ?', if: () => !F.cours_fini, a: `LEI: Deux hommes en gris, à huit heures et demie. Ils ont dit à l'appariteur que vous étiez enroué.
LEI: Le troisième est resté au fond. Je crois qu'il compte les gens qui prennent des notes.` },
    { q: 'Comment font-ils ma voix ?', a: `LEI: Vale avait enregistré une de vos conférences, l'an dernier. Je l'ai filtrée moi-même. Il m'a dit que c'était un cadeau pour vous.
Je ne l'ai jamais reçu.
LEI: Vous le recevez.
*wait 400
LEI: Il faut deux heures de travail pour vous faire dire une phrase. J'ai compté. Pour ce cours, quelqu'un a travaillé tout l'hiver.` },
    { q: 'Que dois-je leur raconter ?', if: () => !F.cours_fini, keep: 1, a: () => D(!F.p2_cyl_stop ? 'LEI: Commencez par arrêter l\'autre. On ne vous écoutera pas à deux.' : !F.p2_plaque_ok ? 'LEI: Vale a tout écrit dans son carnet. Il commence toujours par une image. Les gens croient leurs yeux, ils sont comme ça.' : !F.p2_salle_ok ? 'LEI: Le diapason. Il le posait quelque part et la salle entière se taisait. Lisez ce qu\'il a mis au tableau.' : 'LEI: Il reste la barbiche du premier rang. Il a une question depuis dix minutes, et ce n\'est pas une question.') },
    { q: 'Vous étiez dans cette salle, étudiante ?', a: `LEI: Tout en haut, contre le mur. J'étais la seule femme, et la seule à avoir apporté un fer à souder.
Pour quoi faire ?
LEI: Le micro de la chaire grésillait. Au bout d'un mois, je n'ai plus supporté.` },
    { q: 'Allons voir ce bureau.', if: () => F.cours_fini && !F.p2_drouot_ok, a: 'LEI: Vite. À quatorze heures, il n\'y aura plus ni bureau, ni chaises, ni Vale.' },
    { q: 'J\'y retourne.', end: 1 },
  ]);
}
async function p2ArreterCylindre() {
  if (F.p2_cyl_stop) return D('Je ne vais pas le remettre en marche. On me préférerait peut-être.');
  F.p2_cyl_stop = 1; await D(`CYL: « Et maintenant, mes chers amis, permettez-moi de vous révéler... »
*sfx declic
Non.
*sfx foule
DOY: Monsieur Jones ? Le second monsieur Jones ? Auquel des deux dois-je m'adresser ?
Au plus fatigué.
DOY: Le cours est annoncé pour une heure. La machine en a fait dix minutes. Je vous laisse le reste.
*wait 300
Il y a un silence. C'est fou comme huit cents personnes peuvent se taire fort.
Vale a sûrement noté le plan quelque part dans son carnet.
*pts p2_cyl_stop 5`); await p2PlanCours();
}
async function p2PlanCours() {
  await D(`Page vingt-deux. « Cours du 20 juin. Un : montrer une ville que tout le monde connaît et que personne n'a vue. »
« Deux : faire parler la salle. Il suffit de toucher l'os. »
« Trois : laisser parler les ânes, et leur rendre poliment leurs phrases. »
*set p2_plan_lu`);
}
async function p2ParlerPublic() {
  if (!F.p2_cyl_stop) return D('Mesdames, messieurs...\nCYL: « Mesdames, messieurs ! »\nIl a une seconde d\'avance sur moi. Il faut l\'arrêter.');
  await tree('p2_amphi_pub', [
    { q: 'Où en étais-je ?', keep: 1, a: () => D((F.p2_plaque_ok ? 'La ville que personne n\'a vue : c\'est fait.' : 'Il me faut une image. « Une ville que tout le monde connaît et que personne n\'a vue. »') + '\n' + (F.p2_salle_ok ? 'La salle a parlé.' : '« Faire parler la salle. Toucher l\'os. » Une salle a donc un os.') + '\n' + (F.p2_duel ? 'Et l\'âne s\'est assis.' : '« Laisser parler les ânes. » Il suffit de demander s\'il y a des questions.')) },
    { q: 'Y a-t-il des questions ?', if: () => !F.p2_duel, keep: 1, a: () => p2Duel() },
    { q: 'Monsieur le doyen, où est Vale ?', a: `DOY: En voyage d'étude, je suppose. Il m'a laissé des instructions, en avril, dans une enveloppe bleue.
Lesquelles ?
DOY: Nous en parlerons après le cours. S'il y en a un.` },
    { q: 'Vous m\'entendez, au fond ?', a: `ETU: Très bien, monsieur ! Mais on ne vous voit pas !
Vous ne perdez rien. C'est le même chapeau.` },
    { q: 'Un instant.', end: 1, s: 'Un instant, je vous prie.' },
  ]);
  await p2FinCours();
}
const p2VUES = ['pr_par_carthage', 'pr_par_projete', 'pr_par_athenes', 'pr_par_cloaque'];
async function p2Projeter() {
  if (F.p2_plaque_ok) return D('Nous avons eu notre image.'); if (!F.p2_cyl_stop) return D('CYL: « ... comme vous pouvez l\'imaginer... »\nJe ne vais pas illustrer son cours. Il faut d\'abord l\'arrêter.');
  const i = await choose(['Carthage, le port.', 'L\'Atlantide, vue de la mer.', 'Athènes, l\'Acropole.', 'Rome, les égouts.', 'Pas encore.']);
  if (i === 4) return; if (!HEADLESS) p2VUES.forEach(img); await D('*walk 1150 868 r\n*sfx declic'); F.p2_ecran = i + 1; await wait(500);
  if (i !== 1) { await D(['Le port de Carthage. Il reste deux étangs et une voie de chemin de fer.\nDOY: Nous connaissons, monsieur. Ma belle-sœur y a une villa.\n« Une ville que tout le monde connaît et que personne n\'a vue. » Celle-là, on y va en vacances.', '', 'Athènes.\nETU: On l\'a au tableau, monsieur !\nTout le monde l\'a vue. Au moins sur une boîte de cigares.', 'La Grande Cloaque. Une très belle voûte.\nLe premier rang recule un peu.\nCelle-là, personne ne l\'a vue, mais personne n\'en parle à table. Ce n\'est pas la bonne plaque.'][i]); sfx('declic'); F.p2_ecran = 0; return; }
  await D(`*face f
Une ville que tout le monde connaît, et que personne n'a vue. L'Atlantide.
*wait 300
*sfx foule
*face r
Je me tourne vers l'écran. Ce n'est pas l'Atlantide.
*gros 1400 380 1.8 700
C'est moi. De dos, la main sur une vitrine, à Lisbonne. Deux mètres de haut.
CTR: Ah ! Le voilà donc au travail !
DOY: Monsieur Jones, c'est... un document ?
*large 500
C'est une erreur de plaque. Mais elle tombe bien. Regardez cette image, mesdames et messieurs, et dites-moi ce qui cloche.`);
  const j = await choose(['Le chapeau.', 'La fenêtre.', 'La main.']);
  const rate = async t => { await D(t); sfx('declic'); F.p2_ecran = 0; };   // il retire la plaque
  if (j === 0) return rate('ETU: C\'est le vôtre, monsieur.\nC\'est exact. Mauvais exemple. Recommençons, avant que quelqu\'un appelle la police.');
  if (j === 1) return rate('ETU: Il fait nuit, monsieur ?\nIl y a une lune. Elle est fausse, mais du dixième rang, je dois reconnaître qu\'elle est très bien. Il faut leur montrer quelque chose que tout le monde sait compter.');
  F.p2_plaque_ok = 1; await D(`*gros 1483 372 2.4 800
Comptez les doigts. Tous ensemble.
FOU: Un ! Deux ! Trois ! Quatre ! Cinq !
*wait 500
FOU: ... Six ?
DOY: Six. J'ai recompté.
*sfx foule
*large 600
*face f
Vous avez tous regardé le chapeau, la vitrine et le voleur. C'est normal, on les a mis là pour ça. Personne n'a regardé la main.
Voilà la ville que personne n'a vue : une photographie. Tout le monde y croit, et elle n'existe pas.
*sfx applaudir
Au dernier rang, un homme en gris s'est levé. Il range son petit carnet.
*lose plaques
*pts p2_plaque 10
*sfx declic`); F.p2_ecran = 0; await p2FinCours();
}
async function p2FairePierre() {
  if (F.p2_salle_ok) return D('Une seule fois suffit. Le deuxième balcon n\'est plus très jeune.'); if (!F.p2_cyl_stop) return D('CYL: « ... et le silence, chers amis... »\nAvec l\'autre qui parle, personne n\'entendra rien.');
  F.p2_salle_ok = 1; await D(`« Toucher l'os. » La pierre est l'os d'une maison. Le reste, c'est de la peau.
*pose reach
*sfx verre
Je frappe, et je pose le pied du diapason contre la pierre.
*wait 500
*sfx cloche
D'abord, rien. Puis les vitres se mettent à parler. Puis les bancs. Puis les dents du premier rang.
Ce n'est pas moi qui fais cette note, mesdames et messieurs. C'est cette salle. Elle a un demi-siècle de conférences dans les murs, et elle vous rend le la.
Une ville fait pareil. On peut lui voler ses statues. Il reste la note.
*wait 400
ETU: Encore !
*sfx applaudir
La dame au tricot a perdu une maille.
*lose diapason
*pts p2_salle 10`); await p2FinCours();
}
const p2PIQUES = [
  { a: 'Trente ans que j\'étudie l\'Antiquité, monsieur, sans avoir jamais sali mes souliers !', r: ['Moi, j\'en use trois paires par an.', 'L\'Antiquité vous remercie de ne pas lui avoir marché dessus.', 'Chacun sa méthode.'], bon: 1, ok: '*sfx foule\nLe quatrième rang a ri. Le cinquième vient de comprendre.', non: 'CTR: Nous avions remarqué vos souliers, monsieur. C\'est le sujet, justement.' },
  { a: 'Un archéologue qui court, monsieur, cela s\'appelle un voleur !', r: ['Je cours parce qu\'on me tire dessus.', 'C\'est arrivé une seule fois. Deux.', 'Et un archéologue assis, cela s\'appelle une pièce de collection.'], bon: 2, ok: '*sfx foule\nDOY: Pas trop fort, monsieur Jones. La moitié du conseil est assise.', non: 'CTR: Il avoue ! Notez, mademoiselle, il avoue !' },
  { a: 'L\'Atlantide ! Vous n\'allez tout de même pas nous dire que vous l\'avez visitée ?', r: ['Si. Mais c\'était fermé.', 'J\'ai des témoins.', 'Je préfère ne pas en parler.'], bon: 0, ok: '*sfx foule\nOn rit dans les galeries. C\'est la réponse la plus honnête de la matinée, et personne ne le saura jamais.', non: 'CTR: C\'est exactement ce que disent les gens qui ne l\'ont pas visitée.' },
  { a: 'Vous n\'avez répondu à rien ! À rien !', r: ['Reposez-moi la question.', 'C\'est que je réfléchis.', 'J\'attendais que vous posiez une question.'], bon: 2, ok: '*sfx applaudir\nCTR: Je... C\'est... J\'écrirai à votre université !\nElle sera ravie. D\'habitude, elle ne reçoit que mes notes de frais.', non: 'CTR: Il gagne du temps ! Moi, monsieur, je n\'en ai pas à perdre, je suis titulaire !' },
];
async function p2Duel() {
  if (!F.p2_duel_vu) { F.p2_duel_vu = 1; await D(`Au premier rang, une canne se lève. Au bout de la canne, il y a une barbiche.
CTR: J'ai une remarque. Elle est en plusieurs parties.
« Laisser parler les ânes, et leur rendre poliment leurs phrases. » Bien. Il attaque, et je lui renvoie son mot.`); }
  let rate = 0;
  while ((F.p2_duel_i || 0) < p2PIQUES.length) {
    const q = p2PIQUES[F.p2_duel_i || 0]; await D('CTR: ' + q.a); const i = await choose(q.r); await D(q.r[i] + '\n' + (i === q.bon ? q.ok : q.non)); if (i === q.bon) F.p2_duel_i = (F.p2_duel_i || 0) + 1; else if (++rate >= 2) return D('Il se rassied pour savourer. Je bois un verre d\'eau. Il faut que je me serve de ses mots à lui, pas des miens.');
  }
  F.p2_duel = 1; await D('*sfx applaudir\nLa barbiche s\'est assise. La canne aussi.\n*pts p2_duel 10');
}
async function p2FinCours() {
  if (F.cours_fini || !F.p2_plaque_ok || !F.p2_salle_ok || !F.p2_duel) return;
  await D(`*wait 300
*walk 1700 872 f
Une dernière chose, et vous pourrez aller déjeuner.
Une ville ne meurt pas le jour où ses murs tombent. Elle meurt le jour où plus personne ne se rappelle comment elle sonnait. Le professeur Vale a passé sa vie à écouter ce qui reste.
Ce matin, quelqu'un s'est servi de ses oreilles pour vous mentir, avec ma voix. C'était bien imité. Ce sera mieux la prochaine fois.
Alors, quand une voix que vous connaissez vous annoncera la fin du monde, demandez-lui une petite chose qu'elle n'a pas préparée. Le prix du beurre. Le prénom de sa mère. Et attendez.
*wait 700
*sfx applaudir
*wait 300
ETU: Monsieur ! Si une machine peut faire le cours, est-ce qu'on pourrait en envoyer une autre l'écouter à notre place ?
Oui. Ce jour-là, la salle sera vide, et tout le monde aura d'excellentes notes.
DOY: Ne leur donnez pas d'idées, monsieur Jones.
*sfx foule
*noir
*sfx step
VOI: Pardon, m'sieur, on passe ! Un phonographe de démonstration, avec son cylindre. C'est sur la liste !
*sfx bois
*sfx step`); F.cours_fini = 1; G.camFixe = null; await D(`*place 1700 872 r
*ouvre porte
*jour
*referme porte
Deux déménageurs emportent l'appareil. Où va-t-il ?
DOY: À Drouot. Le professeur m'a laissé des instructions, dans une enveloppe bleue. S'il ne donnait pas son cours lui-même, tout devait être vendu le jour même. Aux enchères, à quatorze heures.
DOY: J'ai trouvé cela excessif. Mais il avait souligné « tout ».
DOY: Voici la clé de son bureau. Vous l'avez méritée. Nous avions prévu des sifflets.
*give cle_bureau
*pts p2_cours 10`); await D('LEI: « Le prénom de sa mère. » C\'était dans le carnet ?\nNon. C\'était dans la salle.');
  await enquete('planParis');
}
async function p2SortirAmphi() {
  if (!F.cours_fini) { await D(F.p2_cyl_stop ? 'LEI: Si vous sortez maintenant, ils remettront le cylindre.' : 'Je viens d\'entrer. Ma voix n\'a pas fini sa phrase, mais moi, j\'ai deux mots à lui dire.'); return; }
  return p2Vers(['par_bureau', 'par_drouot', null][await choose(['Le bureau de Vale.', 'L\'hôtel Drouot.', 'Rester encore un peu.'])]);
}
/* Dès la fin du cours, on circule librement entre l'amphithéâtre, le bureau et Drouot : ce qui se dit la première fois en chemin. */
async function p2Vers(ou) {
  if (ou === 'par_bureau' && !F.p2_bureau_ouvert) { F.p2_bureau_ouvert = 1; await D('*sfx verrou\n*lose cle_bureau\nLe bureau de Vale est au bout du couloir. La clé colle un peu, à cause du caramel.'); }
  if (ou === 'par_drouot' && !F.p2_vendu) { if (F.p2_drouot_ok) { if (!F.p2_dr_alle) { F.p2_dr_alle = 1; await D('LEI: Il est treize heures quarante. En courant, nous serons en retard seulement un peu.'); } } else if (!F.p2_dr_expo) { F.p2_dr_expo = 1; await D('LEI: La vente est à quatorze heures, mais la salle est ouverte. On a le droit de regarder.\nSans un franc en poche, c\'est même tout ce que nous avons le droit de faire.'); } }
  return ou;
}

/* ================= LE BUREAU ================= */
R('par_bureau', {
  ch: 2, get tenue() { return G.s.seen['room:par_atelier'] ? null : 'prof'; }, name: 'Le bureau de Vale', bg: 'bg_par_bureau', amb: 'amphi', music: 'mystere', sc: [694, 501, 1030, 751],
  walk: [[150, 790], [240, 738], [390, 712], [425, 764], [690, 768], [720, 742], [1120, 742], [1148, 768], [1396, 768], [1430, 706], [1690, 694], [1800, 712], [1760, 770], [1722, 850], [1722, 980], [1690, 1030], [195, 1030], [185, 900]],
  obs: [[[470, 730], [680, 730], [680, 752], [470, 752]], [[1150, 730], [1380, 730], [1380, 756], [1150, 756]]],
  fg: [{ z: 2000, p: [[0, 785], [95, 788], [108, 800], [90, 840], [112, 870], [150, 890], [163, 930], [155, 990], [130, 1062], [125, 1080], [0, 1080]] }, { z: 2000, p: [[0, 512], [95, 520], [97, 545], [72, 575], [70, 600], [60, 640], [58, 785], [0, 785]] },
    { z: 2000, p: [[1920, 665], [1870, 680], [1834, 695], [1836, 733], [1790, 745], [1757, 780], [1755, 830], [1790, 875], [1825, 880], [1825, 940], [1812, 975], [1765, 963], [1745, 980], [1745, 1015], [1756, 1025], [1756, 1080], [1920, 1080]] }],
  entry: { def: [1660, 760, 'l'], par_amphi: [1660, 760, 'l'], par_drouot: [1660, 760, 'l'] },
  first: `LEI: Ils sont passés avant nous.
Tout est en ordre.
LEI: Justement.
Elle a raison. Des piles bien droites, des dos de livres alignés. J'ai connu ce bureau du temps de Vale. On y entrait de profil.
Ils ont fouillé, et puis ils ont tout rangé, pour qu'on ne le voie pas. Des gens soigneux. C'est leur défaut.`,
  actors: { lei: { c: 'LEI', x: 1455, y: 880, flip: true, talk: () => p2ParlerBureau(), look: 'Elle ne touche à rien. Elle regarde la poussière, et les endroits où il n\'y en a plus.', on: { crayon: 'LEI: Montrez. ... Ce sont des dents de lait.\nVale a un enfant ?\nLEI: Il m\'a demandé un jour comment on répare une boîte à musique. Je n\'ai pas demandé pour qui.', catalogue_par: 'LEI: Ils ont arraché la page, mais pas les creux. J\'ai déjà vu des ingénieurs faire la même bêtise.', bouton: 'LEI: Quatre trous. Je reconnais la signature.', lettre57: 'LEI: « De dos, je vous la raconte. » De dos...\nLEI: Il faut que j\'entende ce cylindre.', '*': 'LEI: Ça, il l\'aurait laissé traîner.' } } },
  props: {
    pendule: { img: 'pr_pendule13', x: 905, y: 482, h: 84, n: 'la petite pendule', at: [880, 772, 'b'], near: 1, look: tour('Une pendule de voyage. Elle est arrêtée. Je compte les chiffres du cadran, par habitude. Je recompte. Il y en a treize.', 'Treize heures sur un cadran. Au dos, il est gravé : « Pour en avoir une à moi. »'), use: 'Je ne la remonte pas. Depuis Lisbonne, j\'évite de donner l\'heure aux gens.', pensee: { use: 'Remonter la pendule', look: 'Compter les chiffres du cadran > Regarder le dos de la pendule' } },
    catalogue: { img: 'pr_catalogue', x: 1000, y: 484, h: 26, n: 'le catalogue', at: [1000, 772, 'b'], near: 1, if: () => !has('catalogue_par') && !F.p2_consigne && !F.p2_vendu, look: 'Un catalogue de vente, posé bien au milieu du sous-main. La dernière page manque.', take: () => D('*sfx papier\n*give catalogue_par\nHôtel Drouot, quatorze heures. On a arraché la dernière page. Celui qui a écrit dessus avait la main lourde : il reste des creux.'), pensee: 'Prendre le catalogue|Lire la couverture' },
    coffre: { get img() { return F.p2_coffre ? 'pr_par_coffre_ouvert' : 'pr_coffre_mural'; }, get x() { return F.p2_coffre ? 579 : 574; }, y: 264, h: 194, z: 1, n: 'le coffre', at: [430, 775, 'b'], if: () => F.p2_coffre_vu, look: () => D(F.p2_coffre ? 'Vide. Au fond, il y a un rond de poussière, de la taille d\'un gobelet d\'enfant.' : 'Un coffre de bijoutier, à cadran. Vale a gravé une ligne sur la porte : « Les collines. Les Muses. Et l\'heure de trop. »'), open: () => p2OuvrirCoffre(), pensee: { open: 'Ouvrir le coffre', look: 'Lire ce qui est gravé sur le coffre' } },
  },
  hs: {
    fenetre: { n: 'la fenêtre', r: [85, 0, 375, 440], at: [280, 770, 'b'], look: 'La cour. Un jardinier arrose les platanes. Il a l\'air de n\'être suspecté de rien, ce qui, depuis hier, me paraît suspect.', use: 'Elle est ouverte depuis ce matin. Ils sont entrés par la porte et ils sont sortis par là. Il y a une semelle sur le radiateur. Du quarante-cinq.', pensee: { use: 'Examiner le rebord de la fenêtre', look: 'Regarder dans la cour' } },
    radiateur: { n: 'le radiateur', r: [160, 484, 225, 225], look: 'Vale y faisait sécher ses chaussettes et ses enregistrements. Une fois, il s\'est trompé de tiroir, et il a archivé une chaussette.' },
    petite: { n: 'la petite carte', r: [504, 96, 150, 158], at: [430, 775, 'b'], if: () => !F.p2_coffre_vu, look: () => D('*set p2_petite_vue\nLa mer Égée, dans un cadre étroit. Elle penche. C\'est la seule chose de travers dans cette pièce.'), push: () => p2PousserCarte(), geste: 'mur_haut', pensee: { push: 'Redresser la petite carte', look: 'Regarder la petite carte' } },
    carte: { n: 'la grande carte', r: [662, 25, 495, 322], look: tour('La Méditerranée. Des trous d\'épingle partout. Quelqu\'un a retiré les épingles une par une, et il les a rangées par couleur.', 'Je suis les trous du doigt. Tunis, Palerme, la Sicile encore, Istanbul, Le Caire. Au milieu de la mer, un trou agrandi au couteau.'), pensee: 'Suivre les trous d\'épingle' },
    buste: { n: 'le buste', r: [540, 262, 85, 105], look: tour('Une tête de femme, en plâtre. L\'étiquette dit : « Polymnie, Muse. Huitième d\'une série de neuf. » Les huit autres sont chez un confrère qui ne rend rien.', 'Polymnie était la Muse du chant sacré. On la représente un doigt sur la bouche. C\'est la seule des neuf qui savait se taire.') },
    cartonnier: { n: 'le petit meuble', r: [492, 366, 180, 130], look: 'Des fiches, classées par ordre alphabétique. Vale les classait par ordre de tristesse. Il a dû en pleurer.' },
    piles: { n: 'les piles de copies', p: [[568, 485], [585, 398], [720, 398], [800, 430], [800, 484]], at: [650, 790, 'b'], look: tour('Des copies d\'étudiants. Il mettait de bonnes notes à tout le monde, et une question à la fin. La même, partout : « Et vous, qu\'avez-vous entendu ? »', 'Une réponse : « Mon grand-père qui ronfle, monsieur. » Vale a écrit dessous : « Enregistrez-le. »') },
    fauteuil: { n: 'le fauteuil des visiteurs', p: [[465, 480], [545, 492], [670, 560], [672, 740], [480, 745]], at: [560, 800, 'b'], look: 'Le fauteuil des visiteurs. Quelqu\'un s\'y est assis récemment. Quelqu\'un de lourd, et de mal boutonné.', take: () => D(F.p2_bouton_pris ? 'Plus rien. Il ne va pas semer toute sa garde-robe.' : '*set p2_bouton_pris\nEntre le coussin et l\'accoudoir... Un bouton de culotte. Noir, quatre trous.\nLEI: Celui des scellés !\nIl s\'en est servi pour la cire, il l\'a recousu de travers, et il est venu le perdre ici.' + (G.s.seen['room:par_drouot'] ? '\nVoilà pourquoi, à Drouot, il tient son pantalon.' : '') + '\n*give bouton\n*pts p2_bouton 5'), pensee: { take: 'Glisser la main sous le coussin', look: 'Regarder le fauteuil' } },
    livres: { n: 'la bibliothèque', r: [1250, 0, 415, 310], at: [1520, 740, 'b'], look: tour('Ils ont remis les livres par taille. C\'est à ça qu\'on reconnaît quelqu\'un qui ne lit pas.', '« De la parole aux Anciens », « Physiologie du bègue », « L\'Oreille », en deux volumes. Le gauche manque.', 'Une rangée d\'annuaires du téléphone. Vale en lisait un chaque été. Il disait que c\'était plein de personnages.') },
    amphore: { n: 'l\'amphore', r: [1168, 250, 74, 135], look: 'Grecque, du cinquième siècle. Sous l\'anse, au crayon : « Penser à la rendre. » Il y a la date. 1921.' },
    tessons: { n: 'les plateaux de tessons', p: [[1335, 420], [1355, 368], [1660, 365], [1660, 425]], at: [1500, 730, 'b'], look: tour('Trois plateaux. « Rome, sept collines, sept tessons. » Il en ramassait un sur chacune, tous les étés. « Le Tibre. » Celui-là est plein de pinces à linge. « Divers. »', 'J\'en compte bien sept. Vale trichait avec les horaires. Avec les collines, jamais.') },
    tiroirs: { n: 'les tiroirs', p: [[1205, 440], [1690, 435], [1690, 660], [1385, 650], [1385, 590], [1205, 560]], at: [1540, 730, 'b'], look: 'Des poignées de laiton. Ils ont aussi fait la poussière sur les poignées.', open: () => D(F.p2_crayon_pris ? 'Des gommes, un trombone, une dent dans une boîte d\'allumettes. Je referme doucement.' : '*sfx bois\n*set p2_crayon_pris\nDes gommes, des trombones. Au fond, un crayon rouge et bleu. Le bout bleu a été mâchonné.\nLEI: Il ne mâchait pas ses crayons. Il les perdait.\n*give crayon'), pensee: { open: 'Fouiller les tiroirs > Rouvrir les tiroirs', look: 'Regarder les poignées' } },
    porte: { n: 'la porte vitrée', p: [[1728, 100], [1905, 60], [1905, 665], [1840, 690], [1745, 665]], at: [1710, 745, 'r'], exit: () => p2SortirBureau(), son: 'porte', look: 'Du verre dépoli. On voit passer des ombres de professeurs. Elles marchent toutes comme si elles avaient oublié quelque chose.', pensee: 'Quitter le bureau|Regarder les ombres derrière la vitre' },
    vase: { n: 'le grand vase', p: [[0, 785], [108, 800], [163, 930], [130, 1080], [0, 1080]], look: 'Une copie. Vale y jetait ses brouillons. Ils ont fouillé les brouillons, ils les ont lus, et ils les ont repassés. Au fer.' },
  },
});
async function p2ParlerBureau() {
  await tree('p2_bureau_lei', [
    { q: 'Que cherchaient-ils ?', a: `LEI: Quelque chose de petit. Ils ont ouvert les livres, pas les murs.
LEI: Et ils ne l'ont pas trouvé. Quand on trouve, on ne range pas après.` },
    { q: 'Vale était ordonné, avec vous ?', a: `LEI: Il écrivait mes plans au dos de ses tickets de métro. J'ai construit un amplificateur entier avec la ligne de Vincennes.
Et il marchait ?
LEI: Il s'arrêtait à toutes les stations.` },
    { q: 'Il vous manque ?', a: `*wait 300
LEI: Je suis en colère contre lui. C'est plus commode.
LEI: Il est venu me voir, en mai. Il a tourné autour de mon établi, il a dit « mon petit », il a demandé s'il pleuvait. Puis il est parti. Il faisait un soleil magnifique.
LEI: J'ai pensé qu'il vieillissait. Il essayait de me dire quelque chose.` },
    { q: 'Où en sommes-nous ?', keep: 1, a: () => D(F.p2_vendu ? 'LEI: Le phonographe est en route pour mon atelier. Nous devrions y être avant lui.' : !F.p2_coffre_vu ? 'LEI: Ils ont tout redressé. S\'il reste une chose de travers ici, elle est à Vale.' : !F.p2_coffre ? 'LEI: « Les collines, les Muses, l\'heure de trop. » Il parle toujours de ce qu\'il a sous les yeux.' : !F.p2_consigne ? 'LEI: J\'aimerais savoir ce qu\'on a écrit sur ce catalogue, avant d\'aller lever la main devant ces gens.' : 'LEI: Quatorze heures, salle 7. Gardez les mains dans vos poches jusqu\'à ce que je vous dise.') },
    { q: 'Continuons.', end: 1 },
  ]);
}
async function p2PousserCarte() {
  await D(`Ils ont redressé tout ce qui penchait. Donc, ce qui penche encore, ils ne l'ont pas vu.
*pose mur_haut
*wait 300
*sfx declic
*set p2_coffre_vu
La carte pivote. Derrière, une petite porte d'acier.
LEI: Vous l'avez trouvée en cherchant le désordre.
C'est mon seul vrai diplôme.
*pts p2_petite 5`);
}
async function p2OuvrirCoffre() {
  if (F.p2_coffre) return D('Il est vide. Je laisse la porte ouverte. Ça leur fera de la lecture.');
  const ok = await essai('coffre', { titre: 'Le coffre de Vale', aide: '« Les collines. Les Muses. L\'heure de trop. » À droite, à gauche, à droite. Le bon cran sonne plus sourd.', combi: [7, 9, 13] });
  if (!ok) return D('« Les collines, les Muses, l\'heure de trop. » Trois nombres. Vale ne les invente jamais, il les a sûrement laissés dans la pièce.');
  F.p2_drouot_ok = 1; await D(`*pose reach
*sfx verrou
*wait 350
*set p2_coffre
*sfx metal
*wait 400
Sept collines, neuf Muses, treize heures. Il n'y a qu'un professeur pour croire que personne n'y penserait.
*give bourse
*give lettre57
« De face, vous annoncez leur prochaine catastrophe. De dos, je vous la raconte. »
« À Drouot, on ne peut rien voler sans lever la main. »
LEI: Il a mis sa preuve dans l'endroit le plus public de Paris. À heure fixe, avec un commissaire et des témoins.
C'est très courageux, ou très distrait.
LEI: C'est Vale. Lot 57.
*pts p2_coffre 10`);
}
async function p2Frotter() {
  if (F.p2_consigne) return D('J\'ai déjà tout relevé. Le reste est du papier.');
  F.p2_consigne = 1; await D(`Un vieux tour de fouilleur. On ne lit pas une inscription effacée, on la frotte.
*sfx papier
Je couche la mine sur la page, tout doucement. Les creux restent blancs. Une écriture droite, très appliquée.
« Nous ignorons quel lot. Acheter tout ce que Jones voudra. Budget : trois mille francs. Demander des reçus. »
LEI: Tout ce que vous voudrez ?
*wait 300
Tout ce que je voudrai.
LEI: Vous avez un sourire désagréable, professeur.
*pts p2_consigne 10`);
}
async function p2SortirBureau() { return p2Vers(['par_amphi', 'par_drouot', null][await choose(['L\'amphithéâtre.', 'L\'hôtel Drouot.', 'Rester ici.'])]); }

/* ================= DROUOT ================= */
/* L'homme en gris a les deux mains prises : l'enveloppe et le pantalon. Tant qu'il ne marche pas, on montre sa vraie posture (pr_par_gris_…) à la place de l'acteur ; null : l'acteur reprend la main. */
const p2G = { pose: 'tient', chaise: 0, chez: null }, p2GX = 930, p2GY = 905;
const p2Bouche = () => G.talk && G.talk.actor === G.room.actors.sbi && Math.floor(G.time * 4) % 2;
/* ce qu'il emporte (ou ce que Leïla lui apporte) suit celui qui le tient */
const p2Tenu = (dx, dy, k) => { const a = p2G.chez === 'LEI' ? actorOf('LEI') : G.tmpActors._SBI || { x: p2GX, y: p2GY }, l = p2G.chez === 'LEI', s = l ? .8 : G.tmpActors._SBI ? 1 : .955, f = a.flip && (l || a !== null && G.tmpActors._SBI === a) ? -1 : 1; return k === 'x' ? a.x + dx * s * f : k === 'y' ? a.y + dy * s : a.y + 1; };
const p2Hibou = () => F.p2_a_hibou || F.p2_bras, p2Bocal = () => F.p2_a_tentacule || F.p2_bras;
R('par_drouot', {
  ch: 2, get tenue() { return G.s.seen['room:par_atelier'] ? null : 'prof'; }, name: 'L\'hôtel Drouot, salle 7', bg: 'bg_par_drouot', amb: 'theatre', music: 'paris', sc: [735, 323, 1030, 669],
  walk: [[200, 975], [480, 965], [640, 905], [780, 868], [900, 835], [1020, 800], [1050, 748], [1830, 746], [1900, 735], [2150, 745], [2570, 766], [2740, 782], [2730, 900], [2705, 1030], [180, 1030]],
  obs: [pave(2200, 775, 2520, 834)],
  enter: () => { if (!HEADLESS) loadAll(['salle_haut', 'gris_parle', 'gris_leve', 'gris_compte', 'gris_tombe', 'chaise'].map(q => 'pr_par_' + q)); Object.assign(p2G, { pose: 'tient', chaise: 0, chez: null }); F.p2_bras = 0; F.p2_haut = 0; if (F.p2_vendu) F.p2_vide = 1; },
  fg: [{ z: 742, p: [[1110, 502], [1120, 490], [1316, 488], [1318, 458], [1372, 415], [1522, 424], [1516, 492], [1690, 503], [1682, 516], [1682, 662], [1738, 664], [1738, 682], [1770, 684], [1770, 706], [1805, 708], [1805, 728], [1175, 738], [1040, 722], [1040, 702], [1070, 690], [1072, 676], [1105, 662], [1118, 660], [1118, 516]] },
    { z: 830, get p() { return p2Socle() ? [[2199, 690], [2384, 706], [2521, 690], [2522, 815], [2382, 830], [2195, 812]] : [[2262, 438], [2340, 420], [2475, 422], [2538, 660], [2522, 690], [2522, 815], [2382, 830], [2195, 812], [2200, 690], [2182, 662], [2230, 560]]; } },
    { z: 2000, p: [[0, 610], [65, 615], [75, 640], [50, 690], [140, 760], [143, 810], [110, 880], [75, 940], [80, 985], [122, 1020], [125, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 612], [2797, 621], [2830, 700], [2747, 712], [2753, 821], [2808, 940], [2764, 999], [2747, 1015], [2736, 1080], [2856, 1080]] }],
  entry: { def: [2600, 850, 'l'], par_bureau: [2600, 850, 'l'], par_amphi: [2600, 850, 'l'], par_atelier: [2600, 850, 'l'] },
  first: () => D(`On nous a fait passer par la porte des meubles. Ce doit être le tweed.
La vente Vale. Deux fauteuils boiteux, une bibliothèque, quarante ans de vie. Tout porte un petit numéro.
Il y a aussi des lots qui n'ont rien à voir. On profite de la salle, comme dans les avions postaux.
*cam 1250
*wait 700
LEI: Au bord des chaises. Le grand, en gris.
Il tient une enveloppe d'une main. De l'autre, il tient son pantalon.
${F.p2_bouton_pris ? 'J\'ai le bouton dans ma poche.' : 'Il lui manque un bouton.'}
*cam x
COM: Messieurs, la vente commencera quand quelqu'un me le demandera. Je déteste interrompre une conversation.`),
  actors: {
    com: { c: 'COM', x: 1228, y: 662, at: [1240, 775, 'b'], pied: 0, talk: () => p2ParlerCommissaire(), look: 'Un habit impeccable et un marteau d\'ivoire. Il regarde les gens comme s\'il cherchait où coller l\'étiquette.', manies: [6], pensee: 'Parler au commissaire-priseur|L\'observer', on: { bourse: 'COM: Pas en public, monsieur. On montre sa main, ici. Jamais son portefeuille.', cylindre: 'COM: Je ne reprends pas. Personne ne reprend, c\'est toute la beauté du métier.', bouton: 'COM: Un bouton, noir, quatre trous. Dix francs. Avec son histoire, trente.', '*': 'COM: Je peux vous l\'estimer. Vous n\'allez pas aimer.' } },
    sbi: { c: 'SBI', x: p2GX, y: p2GY, get h() { return this.parti ? 0 : 507; }, at: [1150, 915, 'l'], fixe: 1, manies: [], get cache() { return p2G.pose; }, if: () => !F.p2_parti, talk: () => p2ParlerGris(), look: tour('La vareuse grise, les bottes cirées, pas un insigne. Pour un amateur de commodes, c\'est une tenue ferme. Il lève la main droite par petits essais, comme un enfant qui révise.', 'Il n\'a que deux mains. Une pour l\'enveloppe, une pour le pantalon. Pour enchérir, il doit choisir.'), on: { bouton: 'SBI: Mein Knopf!\nIl tend la main. Il voit le reste de la salle. Il la remet vite à sa ceinture.\nAprès la vente, peut-être.\nLEI: Vous êtes cruel.\nJe suis en affaires.', catalogue_par: 'Il devient encore un peu plus gris. Je range le catalogue. Il ne faut pas décourager un acheteur.', bourse: 'Ses lèvres comptent mes billets. Quatre. Il a l\'air soulagé.', '*': 'SBI: ... Wie viel?' } },
    lei: { c: 'LEI', x: 1990, y: 870, flip: true, talk: () => p2ParlerDrouot(), look: 'Elle s\'est mise près de la fenêtre. De là, on voit la salle, la rue, et une camionnette grise mal garée.', on: { bouton: 'LEI: Gardez-le. J\'ai le sentiment qu\'il n\'a pas fini sa carrière.', cylindre: 'LEI: Pas ici. Chez moi. Et ne le tenez pas près du cœur, la cire n\'aime pas la chaleur.', '*': 'LEI: Rangez ça, on va nous l\'acheter.' } },
  },
  props: {
    salle: { get img() { return F.p2_haut ? 'pr_par_salle_haut' : 'pr_par_salle'; }, x: 510, y: 940, h: 500, z: 800, ombre: 0, if: () => !F.p2_vide },   // les acheteurs, sur les chaises rouges
    gris: { get img() { return 'pr_par_gris_' + (p2G.pose === 'tient' && p2Bouche() ? 'parle' : p2G.pose || 'tient'); }, get x() { return p2GX + (p2G.pose === 'tombe' ? 44 : 23); }, y: p2GY, h: 516, z: p2GY, if: () => p2G.pose && !F.p2_parti },
    chaise: { img: 'pr_par_chaise', x: 988, y: 940, h: 332, z: 941, if: () => p2G.chaise },
    hibou2: { img: 'pr_hibou', get x() { return p2Tenu(-74, -150, 'x'); }, get y() { return p2Tenu(-74, -150, 'y'); }, get h() { return p2G.chez === 'LEI' ? 150 : 190; }, get z() { return p2Tenu(0, 0, 'z'); }, ombre: 0, if: () => p2Hibou() && !F.p2_parti },
    bocal2: { img: 'pr_bocal', get x() { return p2Tenu(54, -214, 'x'); }, get y() { return p2Tenu(54, -214, 'y'); }, get h() { return p2G.chez === 'LEI' ? 118 : 148; }, get z() { return p2Tenu(0, 0, 'z'); }, ombre: 0, if: () => p2Bocal() && !F.p2_parti },
    socle: { img: 'pr_par_socle_vide', x: 2361, y: 790, h: 386, z: 1, ombre: 0, if: () => p2Socle() },
    socle2: { img: 'pr_par_socle_vide', x: 2361, y: 790, h: 386, z: 831, ombre: 0, clip: [[2188, 629], [2334, 615], [2532, 625], [2532, 648], [2522, 652], [2522, 708], [2198, 708], [2198, 654], [2188, 650]], if: () => p2Socle() },
    vendu: { img: 'pr_phonographe', x: 1140, y: 716, h: 121, z: 743, if: () => F.p2_vendu && !F.p2_vide },
    hibou: { img: 'pr_hibou', x: 1600, y: 700, h: 111, z: 743, n: 'le hibou empaillé', if: () => !p2Hibou() && !F.p2_vide, at: [1600, 790, 'b'], look: '« Lot 12. Hibou grand-duc. A connu Victor Hugo. » L\'étiquette ne dit pas dans quelles circonstances.' },
    bocal: { img: 'pr_bocal', x: 1725, y: 728, h: 91, z: 743, n: 'le tentacule en bocal', if: () => !p2Bocal() && !F.p2_vide, at: [1725, 795, 'b'], look: '« Lot 41. Tentacule violet, en bocal. Provenance : un manoir américain, vendu par la famille. » Il a une ventouse contre la vitre. On dirait qu\'il prépare quelque chose.' },
    phono: { img: 'pr_phonographe', x: 1140, y: 716, h: 121, z: 743, n: 'le lot 57', if: () => !F.p2_vendu, at: [1150, 790, 'b'], near: 1, look: 'Le phonographe de l\'amphithéâtre, et son cylindre. « Voix d\'homme, anonyme. » Anonyme. J\'ai connu des jours plus glorieux.', use: 'COM: On ne fait pas parler les lots, monsieur. Ils baissent.', pensee: { use: 'Remettre l\'aiguille, pour vérifier', look: 'Lire l\'étiquette du lot 57' } },
  },
  hs: {
    porte: { n: 'la porte de service', r: [2622, 312, 150, 455], at: [2660, 800, 'b'], exit: () => p2SortirDrouot(), son: 'porte', look: 'La sortie des meubles. Les acheteurs passent par la grande porte. Les vendeurs passent par ici, plus légers.', pensee: 'Quitter Drouot|Regarder la porte de service' },
    grande: { n: 'la grande porte', p: [[205, 640], [205, 190], [495, 240], [495, 635]], look: 'Des dorures jusqu\'au plafond. On entre ici riche ou curieux. On ressort l\'un des deux.' },
    chaises: { n: 'les chaises rouges', p: [[60, 660], [560, 625], [1000, 640], [1015, 720], [850, 830], [470, 925], [110, 910]], at: [700, 925, 'b'], look: tour('Trente chaises. Sur l\'une d\'elles, un vieux monsieur dort depuis la vente du matin. Il possède déjà deux commodes et il ne le sait pas.', 'Je ne m\'assieds pas. Ici, un homme qui se gratte l\'oreille repart avec un piano.') },
    seine: { n: 'le grand tableau', p: [[748, 120], [1060, 165], [1055, 435], [748, 420]], look: 'La Seine, un pont, un ciel. « École de. » Tout l\'art de la phrase est de s\'arrêter là.' },
    eiffel: { n: 'le petit tableau', r: [1660, 190, 215, 265], look: 'La tour Eiffel, « vers 1850 ». Elle est de 1889. Le vendeur dit que le peintre était en avance.' },
    buste1: { n: 'le buste de gauche', r: [920, 430, 90, 275], look: 'Un empereur. On hésite entre trois. Il est au catalogue trois fois.' },
    buste2: { n: 'le buste de droite', r: [1740, 455, 88, 265], look: 'Un philosophe, d\'après la barbe. Ou un pompier, d\'après le menton.' },
    lustre: { n: 'le lustre', r: [1300, 0, 290, 240], look: 'Du cristal de Bohême. Le plafond aussi a un petit numéro.' },
    socle: { n: 'le socle', p: [[2190, 630], [2334, 616], [2530, 626], [2522, 815], [2382, 830], [2195, 812]], at: [2350, 870, 'b'], if: () => p2Socle(), look: 'Le socle est vide. Il a l\'air plus grand.', pensee: 'Regarder le socle vide' },
    drap: { n: 'le lot sous le drap', if: () => !p2Socle(), p: [[2262, 438], [2340, 418], [2478, 420], [2540, 662], [2380, 690], [2182, 665]], at: [2350, 870, 'b'], look: tour('Un socle de marbre, un drap, et dessous une forme. Un buste, une pendule, ou un notaire. L\'étiquette dit : « Lot 58. Se vend tel quel. »', 'COM: On ne soulève pas, monsieur ! La surprise ajoute vingt pour cent.'), take: () => p2PrendreDrap(), pensee: { take: 'Soulever un coin du drap', look: 'Deviner ce qu\'il y a sous le drap' } },
    fenetre: { n: 'la haute fenêtre', p: [[2260, 40], [2330, 0], [2415, 0], [2415, 410], [2260, 435]], look: 'En bas, une camionnette grise. Le chauffeur a mis une petite pancarte : « Mobilier ». Il en est assez fier.' },
    baignoire: { n: 'la rue, par la fenêtre', r: [2010, 420, 100, 140], at: [2060, 790, 'b'], if: () => !F.p2_v_baignoire, look: 'En bas, sur le trottoir, sous une bâche : « Lot 33. Baignoire sabot, dite de Marat. Trop lourde pour l\'étage. » Il existe quatre autres baignoires de Marat. Celle-ci est la seule qui soit mal garée.' },
  },
});
async function p2ParlerCommissaire() {
  await tree('p2_dr_com', [
    { q: 'Vous vendez des voix, maintenant ?', a: `COM: Nous vendons des tableaux de personnes mortes, au bénéfice de personnes qui ne les ont pas peints. Une voix ne prend même pas de place au mur.
Et son propriétaire ?
COM: Quel propriétaire ? Il parle toujours, je suppose. On ne lui a rien retiré.
*geste COM 7
COM: Une maison de disques m'a proposé, en mars, des chansons inédites de chanteurs disparus. J'ai demandé quand elles avaient été chantées. On m'a répondu : « Bientôt. »` },
    { q: 'Qui est le monsieur en gris ?', if: () => !F.p2_vendu, a: `COM: Un amateur. Il a demandé si l'on pouvait payer en liquide, si l'on donnait des reçus, et ce qu'était une commode.
COM: J'adore les gens qui débutent.` },
    { q: 'Que vaut un cylindre de cire ?', if: () => !F.p2_vendu, a: `COM: Trente francs. Cinquante, si l'on aime la cire.
COM: Et trois mille, si deux personnes se détestent.` },
    { q: 'Le lot 23 est vraiment un clou ?', if: () => !F.p2_vendu, a: `COM: Le clou de « L'Indifférent », monsieur. Le Louvre a perdu le Watteau le 11 juin. Le clou, lui, était toujours au mur.
Et comment est-il arrivé chez vous ?
COM: Un gardien a voulu vérifier s'il tenait bien. Il ne tenait pas bien.` },
    { q: 'Ouvrez la vente, je vous prie.', if: () => !F.p2_vendu, keep: 1, a: () => p2Vente() },
    { q: 'Qu\'y a-t-il sous ce drap ?', if: () => F.p2_vendu, a: () => D(`COM: Le lot 58. Je n'en sais rien. Le vendeur n'en savait rien non plus. Il l'a trouvé comme ça.
Personne n'a soulevé ?
COM: Une fois qu'on a soulevé, monsieur, on a un objet. Tant qu'on n'a pas soulevé, on a une espérance. Il n'y a pas eu d'enchère. Emportez-le, il me fait peur.
*set p2_drap_ok`) },
    { q: 'Vous avez un métier curieux.', if: () => F.p2_vendu, a: 'COM: Je dis des chiffres de plus en plus grands jusqu\'à ce qu\'un seul homme ait envie de quelque chose. La plupart des métiers font cela. Moi, j\'ai un marteau.' },
    { q: 'Je vous laisse.', end: 1 },
  ]);
}
async function p2ParlerGris() {
  await tree('p2_dr_gris', [
    { q: 'Vous aimez les vieilles choses ?', a: 'SBI: Ich... Je regarde.\nVous regardez quoi ?\nSBI: ... Vous.' },
    { q: 'Vous avez perdu quelque chose ?', a: 'Il serre sa ceinture à pleine main.\nSBI: Nein. Tout est... en place.\nLe mot « en place » lui a beaucoup coûté.' },
    { q: 'Qui vous a donné cette enveloppe ?', a: 'SBI: Un grand monsieur. Il a dit : « Tout ce que Jones veut. » \n*wait 300\nSBI: Je ne devais pas le dire.\nJe n\'ai rien entendu. Je suis très distrait, tout le monde le sait.' },
    { q: 'Bonne chance.', end: 1, s: 'Bonne chance. Et tenez-vous bien.' },
  ]);
}
async function p2ParlerDrouot() {
  await tree('p2_dr_lei', [
    { q: 'Votre avis sur notre concurrent ?', if: () => !F.p2_vendu, a: () => D(`LEI: ${F.p2_consigne ? 'Trois mille francs, et l\'ordre d\'acheter tout ce qui vous plaît. Il faut que beaucoup de choses vous plaisent, professeur.' : 'Il vous regarde, vous. Pas les meubles. Si vous levez la main, il la lèvera.'}
LEI: Il y a un petit signe. Quand un appareil arrive au bout de sa pile, il hésite avant de répondre. Les gens aussi.`) },
    { q: 'Et si je gagne le hibou ?', if: () => !F.p2_vendu, a: 'LEI: Alors vous l\'appellerez comme vous voudrez, et vous le nourrirez.\nIl est empaillé.\nLEI: Alors ce sera facile.' },
    { q: 'Vous achèteriez quelque chose, vous ?', a: 'LEI: La camionnette, en bas. Elle a un bon moteur, et quelqu\'un a laissé la radio allumée.' },
    { q: 'Votre atelier est loin ?', if: () => F.p2_vendu, a: 'LEI: Quatre étages, sous les toits. Je loue un coin d\'établi à un mouleur. Il fait des antiquités pour les musées qui n\'ont plus les moyens. Et pour ceux qui les ont.' },
    { q: 'Restez près de moi.', end: 1 },
  ]);
}
const p2FR = n => ({ 60: 'soixante', 100: 'cent', 150: 'cent cinquante', 250: 'deux cent cinquante', 300: 'trois cents', 400: 'quatre cents', 500: 'cinq cents', 600: 'six cents', 700: 'sept cents', 800: 'huit cents', 900: 'neuf cents', 1100: 'onze cents' })[n] || String(n);
const p2LOTS = [
  { id: 'hibou', titre: 'Le hibou', P: [150, 400, 800], dit: 'COM: Lot 12. Un hibou grand-duc, naturalisé. Il a connu Victor Hugo. Il a l\'air de s\'en souvenir. Qui en veut ?', moi: ['Cent francs. Pour le hibou.', 'Trois cents. Il ressemble à mon père.', 'Six cents ! Il m\'a regardé !', 'Mille francs !'], fin: 'Il prend le hibou sous le bras. Ils ont exactement le même regard.' },
  { id: 'clou', titre: 'Le clou', P: [300, 600, 900], dit: 'COM: Lot 23. Le clou de « L\'Indifférent » de Watteau. Le tableau est absent. Le clou est authentique.', moi: ['Deux cents. Pour le clou.', 'Cinq cents. C\'est un très beau clou.', 'Huit cents ! On y sent encore le tableau !', 'Quinze cents francs !'], fin: 'Il reçoit son clou dans une enveloppe. Il demande un reçu pour l\'enveloppe.' },
  { id: 'baignoire', titre: 'La baignoire', P: [250, 500, 800, 1100], dit: 'COM: Lot 33. Baignoire sabot, dite de Marat. Il en existe quatre autres. Aucune n\'est aussi propre.', moi: ['Deux cents. J\'ai justement une salle de bains.', 'Quatre cents. Elle est à ma taille.', 'Sept cents ! C\'est pour un musée !', 'Mille ! C\'est pour moi !', 'Deux mille francs !'], fin: 'Il demande comment on emporte une baignoire. On lui répond : « À quatre. »' },
  { id: 'tentacule', titre: 'Le tentacule', P: [100, 300, 700], dit: 'COM: Lot 41. Un tentacule violet, en bocal, provenant d\'un manoir américain. La famille s\'en sépare avec soulagement.', moi: ['Quatre-vingts. Pour le tentacule.', 'Deux cents. Il m\'a fait signe.', 'Cinq cents ! Il ne faut pas le laisser seul, il a des projets !', 'Mille francs !'], fin: 'Le bocal gargouille contre sa hanche. Il n\'ose plus bouger de ce côté-là.' },
];
const p2Socle = () => F.p2_drap_pris || connait('lot58');
const p2Gris = async (q, ms = 0) => { p2G.pose = q; if (ms) await wait(ms); };
const p2VIF = ['Il a levé la main avant que la mienne soit redescendue.', 'Sa main part toute seule. Il la regarde monter avec un peu d\'étonnement.', 'Il surenchérit sans me quitter des yeux. Je pourrais éternuer, il achèterait le mouchoir.', 'La main, tout de suite. Le pantalon descend d\'un doigt. Il le rattrape.'];
const p2MOU = ['Il regarde dans son enveloppe. Il compte. Puis il lève la main, lentement.', 'Il ouvre l\'enveloppe, il ferme les yeux, et il lève la main comme on arrache un pansement.', 'Il recompte ses billets avec le pouce avant de répondre. La main monte, mais elle a réfléchi.', 'Un coup d\'œil dans l\'enveloppe. Un long. La main monte quand même, avec des tremblements.'];
async function p2Vente() {
  if (F.p2_vendu) return; if (!has('bourse')) return D('Je n\'ai pas un franc. Lever la main ici sans un franc, c\'est de la natation sans eau.\nLEI: Vale savait qu\'on vendrait tout. Il a peut-être prévu l\'eau, dans son bureau.');
  if (!HEADLESS) ['tient', 'parle', 'compte', 'leve', 'tombe'].forEach(q => img('pr_par_gris_' + q)); await D(`*walk 1400 800 l
COM: Messieurs, la vente est ouverte. On lève la main. On ne crie pas. On ne pleure qu'après.
${F.p2_consigne ? 'Trois mille francs dans son enveloppe. Quatre cents dans ma poche. Il va falloir que j\'aie des envies.' : 'Il ne regarde pas les lots. Il me regarde. J\'ai l\'impression qu\'il attend que j\'aie une envie.'}`);
  let reste = 3000, v = 0, m = 0; for (const L of p2LOTS) {
    await D(L.dit); let paye = 0; for (let i = 0; ; i++) {
      const k = await choose([L.moi[i], i ? 'Ne plus bouger.' : 'Laisser passer.']);
      if (k === 1) { if (i) { paye = L.P[i - 1]; await D(`Je baisse la main. J'étudie le plafond.
COM: ${p2FR(paye)[0].toUpperCase() + p2FR(paye).slice(1)} francs, une fois. Deux fois...
*geste COM 6
*sfx bois
COM: Adjugé au monsieur en gris !`); if (L.id === 'hibou' || L.id === 'tentacule') { await noir(); F['p2_a_' + L.id] = 1; await D('*sfx step\n*wait 300\n*jour'); } await D(`SBI: ... Un reçu.
${L.fin}`); } else await D('Je ne bouge pas. Il ne bouge pas non plus.\nCOM: Personne ? Retiré. Il reviendra. Ils reviennent tous.'); break; }
      const suit = i < L.P.length && L.P[i] <= reste; await D('*pose mur_haut\n' + L.moi[i]);
      if (!suit) { paye = i ? L.P[i - 1] : 0; if (reste < 100) p2G.pose = 'compte'; await D(`${reste < 100 ? 'Il retourne son enveloppe. Il en tombe un trombone.' : 'Il secoue la tête. Cette fois, il laisse tomber.'}
COM: ${L.moi[i].includes('Mille') || L.moi[i].includes('mille') || L.moi[i].includes('Quinze') ? 'Magnifique !' : 'Bien !'} Et monsieur Jones règle comment ?
Moralement.
COM: ${paye ? 'Alors je rends le lot au monsieur en gris, à son dernier prix. Il a déjà la main en l\'air.' : 'Alors le lot est retiré. Rangez votre main, monsieur, elle ne vous va pas.'}
*sfx bois`); p2G.pose = 'tient'; if (paye && (L.id === 'hibou' || L.id === 'tentacule')) { await noir(); F['p2_a_' + L.id] = 1; await D('*sfx step\n*wait 300\n*jour'); } break; }
      const bout = i === L.P.length - 1 || L.P[i + 1] > reste; if (bout) await p2Gris('compte', 900); p2G.pose = 'leve'; await D(`SBI: ${p2FR(L.P[i])[0].toUpperCase() + p2FR(L.P[i]).slice(1)} !
${bout ? p2MOU[m++ % p2MOU.length] : p2VIF[v++ % p2VIF.length]}`); p2G.pose = 'tient';
    }
    reste -= paye; if (paye) { F.p2_lots = (F.p2_lots || 0) + 1; F['p2_a_' + L.id] = 1; } F['p2_v_' + L.id] = 1; if (L.id === 'hibou') await D(paye >= 800 ? 'LEI: Il a regardé son enveloppe avant de répondre. Il était au bout.\nJ\'ai vu.' : paye ? 'LEI: Vous l\'avez lâché tôt. Il n\'avait même pas regardé son enveloppe.' : 'LEI: Il attend que vous vouliez quelque chose. Faites un effort.');
  }
  await p2Lot57(reste);
}
async function p2Lot57(reste) {
  await D(`*wait 300
COM: Lot 57. Un phonographe de démonstration, avec un cylindre. Voix d'homme, anonyme.
*sfx foule
J'ai la bouche sèche. C'est le seul lot que je veuille vraiment, et il ne faut pas que ça se voie.`);
  let c = -1; if (reste < 400) {
    F.p2_vente_style = 'vide'; await D('*pose mur_haut\nCent francs.'); if (reste >= 100) p2G.pose = 'leve'; await D(`SBI: ... ${reste >= 100 ? 'Cent cinquante !' : 'Un moment !'}
*pose mur_haut
Deux cents.`); p2G.pose = 'compte'; await D(`Il ouvre l'enveloppe. Il regarde dedans. Il la retourne. Il en sort un reçu, un reçu, un reçu, et un clou.
${F.p2_a_hibou ? 'SBI: ... Vous prenez les hiboux ?\nCOM: Non, monsieur. Nous venons d\'en vendre un.' : 'SBI: ... Vous prenez les baignoires ?\nCOM: Non, monsieur. Nous venons d\'en vendre une.'}
*pose mur_haut
Quatre cents. Pour être sûr.
COM: Quatre cents francs, une fois, deux fois...
*geste COM 6
*sfx bois
COM: Adjugé à monsieur Jones !
*pts p2_vente_vide 15`);
  } else {
    await D('*pose mur_haut\nQuatre cents francs.'); p2G.pose = 'leve'; await D('SBI: Mille !'); p2G.pose = 'tient'; await D('Il lui reste de quoi. Je n\'ai plus que des idées.');
    c = await choose(['Dire la vérité : ce cylindre est un faux.', 'Faire signe à Leïla.', 'Crier « Haut les mains ! »', 'Payer avec une promesse d\'expertise.']); F.p2_vente_style = ['ruse', 'equipe', 'action', 'dette'][c];
    if (c === 0) { await D(`Un instant ! Je suis expert, et je dois vous prévenir. Ce cylindre est un faux.
*sfx foule
COM: Un faux ? Monsieur l'expert a des preuves ?
C'est ma voix, là-dedans. Et je n'ai jamais dit ça. Je n'en donnerais pas vingt francs. Je n'en veux plus.`); p2G.pose = 'compte'; if (!presse()) (async () => { for (const q of ['leve', 'compte', 'leve', 'compte', 'leve']) { await hx(900); if (p2G.pose === 'compte' || p2G.pose === 'leve') p2G.pose = q; } })(); await D(`L'homme en gris relit ses instructions. « Tout ce que Jones voudra. » Il lève la main, il la baisse, il la relève. On voit de la fumée.`); p2G.pose = 'tient'; await D(`SBI: Il... ne veut plus ?
Je n'en veux plus du tout. Vingt francs, pour rendre service.
SBI: ... Alors, moi non plus.
*geste COM 6
*sfx bois
COM: Adjugé, au monsieur qui vient de se reconnaître sur la pièce à conviction !
*pts p2_vente_ruse 10`); }
    else if (c === 1) { await D(`*face r
Je regarde Leïla. Elle a déjà compris. C'est un peu vexant.
*vers LEI 1670 795`); p2G.chez = 'LEI'; F.p2_bras = 1; await D(`*sfx verre
*face l
*vers LEI 1130 925
LEI: Pardon, monsieur. Vous seriez un amour. Tenez-moi ceci.`); p2G.chez = null; await D(`*sfx papier
Elle lui met le hibou dans un bras. Le bocal dans l'autre. Et son catalogue par-dessus.
COM: Mille francs, au monsieur en gris. Vous confirmez, monsieur ? D'un geste ?
SBI: Mmf !
COM: Un geste, monsieur. C'est la règle.
Le pantalon descend d'un doigt. Il serre les genoux. Le hibou le regarde.
*pose mur_haut
Quatre cents.
*geste COM 6
*sfx bois
COM: Adjugé à monsieur Jones ! Mademoiselle, je vous engage.
*noir
*sfx step
*met LEI 1990 870 l`); F.p2_bras = 0; await D('*jour\n*pts p2_vente_equipe 10'); }
    else if (c === 2) { await D(`J'enseigne en tweed. Mais sous le tweed, je ne sors jamais sans rien.
*pose fouet
*sfx fouet
HAUT LES MAINS !
*set p2_haut
*shake 6`); p2G.pose = null; geste('SBI', 5, 30); await D(`Trente personnes lèvent les bras. Le vieux monsieur aussi, sans se réveiller. L'homme en gris également. Les deux.
*wait 400`); p2G.pose = 'tombe'; await D(`*sfx papier
*gros 1000 640 1.5 400
Le pantalon tombe.
*sfx foule
*wait 500
COM: ... Monsieur souhaite-t-il ajouter quelque chose ?
*large 1
*noir
*sfx bois
*wait 300`); p2G.chaise = 1; F.p2_haut = 0; await D(`*jour
Monsieur ne souhaite pas. Il est parti chercher une chaise pour se mettre derrière.
*pose mur_haut
Quatre cents francs.
*geste COM 6
*sfx bois
COM: Adjugé à monsieur Jones ! Rangez cette lanière, elle n'est pas au catalogue.
*pts p2_vente_action 10`); }
    else { F.dette = 1; await D(`*pose mur_haut
Douze cents !
COM: Vous les avez, monsieur Jones ?
J'ai mieux. J'ai un métier.
*wait 300
COM: Une expertise. Signée. À la date de mon choix. Voilà qui est intéressant.
*face b
*pose reach
*sfx papier
« Je soussigné, Henry Jones, dois une expertise à l'étude, le jour où on me la demandera. » Il souffle sur l'encre avec tendresse.
SBI: Ist das erlaubt?
COM: C'est même recommandé.
*geste COM 6
*sfx bois
COM: Adjugé !
LEI: Vous venez de vendre votre avis sans savoir sur quoi.
C'est comme ça que je travaille, d'habitude.`); }
  }
  F.p2_vendu = 1; await D(`*lose bourse lettre57 catalogue_par crayon
*give cylindre
${c === 0 ? 'COM: Vingt francs, plus les frais. Les frais sont de trois cent quatre-vingts francs.\nIl y a toujours des frais.' : c === 3 ? 'COM: L\'expertise paie le lot, monsieur. Pas les frais. Quatre cents francs.\nIl y a toujours des frais.' : 'COM: Quatre cents francs, monsieur. Les frais sont pour le vendeur : c\'était dans son enveloppe bleue.\nVale m\'aura au moins offert ça.'}`); if (p2G.chaise) { await noir(); Object.assign(p2G, { chaise: 0, pose: 'tient' }); await D('*sfx step\n*wait 300\n*jour'); } await D('SBI: Ich muss... téléphoner.'); p2G.pose = null; geste('SBI', '-'); await D(`*sort SBI -120,990
*set p2_parti
*sfx porte
${F.p2_lots > 1 ? 'L\'homme en gris s\'en va avec ses achats. Il lui faudra plusieurs voyages.' : F.p2_lots ? 'L\'homme en gris s\'en va avec son achat sous le bras. Il n\'ose pas le regarder.' : 'L\'homme en gris s\'en va les mains vides. Enfin, une main.'}
LEI: Nous avons une heure, peut-être deux. Mon atelier est sous les toits, on nous livre le phonographe.
*pts p2_vendu 5`);
}
async function p2PrendreDrap() {
  if (connait('lot58')) return D('Le socle est vide. Il a l\'air plus grand.'); if (!F.p2_vendu || !F.p2_drap_ok) return D('COM: Pas de ça, monsieur ! On achète d\'abord, on regrette ensuite !');
  await D('*pose reach\nJe l\'emporte avec le drap. Je ne regarde pas. J\'ai pourtant soulevé des couvercles qui m\'avaient été formellement interdits.\n*noir\n*sfx papier\n*set p2_drap_pris\n*wait 300\n*jour'); await trouve('lot58');
}
async function p2SortirDrouot() { if (F.p2_vendu) return p2Vers(['par_atelier', 'par_bureau', null][await choose(['L\'atelier de Leïla.', 'La Sorbonne.', 'Rester encore un peu.'])]); return p2Vers(['par_bureau', 'par_amphi', null][await choose(['Le bureau de Vale.', 'L\'amphithéâtre.', 'Rester encore un peu.'])]); }

/* ================= L'ATELIER ================= */
R('par_atelier', {
  ch: 2, name: 'L\'atelier sous les toits', bg: 'bg_par_atelier', amb: 'atelier', music: () => F.p2_message ? 'emotion' : 'mystere', sc: [805, 490, 1000, 640],
  walk: [[150, 890], [350, 840], [510, 818], [860, 806], [965, 834], [1130, 838], [1165, 806], [1850, 800], [1960, 772], [2140, 780], [2555, 798], [2700, 836], [2770, 872], [2760, 950], [2690, 1030], [190, 1030], [140, 950]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 380], [78, 285], [62, 420], [60, 945], [104, 976], [146, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 925], [2828, 975], [2790, 1020], [2738, 1080], [2858, 1080]] }],
  entry: { def: [2600, 880, 'l'], par_drouot: [2600, 880, 'l'] },
  enter: () => { F.p2_phono_pose = 1; delete ROOMS.par_atelier.props.phono.fx; },
  first: `J'ai remis le blouson dans l'escalier. Le tweed a eu une longue journée.
LEI: Attention à la troisième marche. Elle est en plâtre.
*walk 2470 890 l
*pose crouch
*wait 350
*bouge phono -10 -215 300
*porte phono
*walk 1180 868 l
*pose reach
*porte -
*set p2_phono_pose
*bouge phono 0 0 1
*sfx bois
Des têtes, des mains, des dieux grecs de la semaine dernière. On se croirait dans la salle d'attente d'un musée.
LEI: Monsieur Blaise dîne chez sa sœur le mardi. Nous avons l'établi pour nous.
LEI: Posez le cylindre sur le phonographe. Je veux entendre ce qu'il a derrière la voix.`,
  actors: { lei: { c: 'LEI', x: 1500, y: 895, flip: true, talk: () => p2ParlerAtelier(), look: 'Elle est chez elle. Elle parle moins bas et elle marche plus vite.', on: { cylindre: 'LEI: Sur le phonographe. Doucement. C\'est de la cire, pas un gourdin.', courroie: 'LEI: Il faut la passer entre le moteur et le phonographe. Réfléchissez au sens.', bouton: 'LEI: Le compteur ne sait pas lire. Il sait seulement si c\'est rond.', '*': 'LEI: Posez ça là. Non, là. Enfin, posez.' } } },
  props: {
    forge: { img: 'pr_par_forge_basse', x: 274, y: 590, h: 166, z: 1, ombre: 0, if: () => F.p2_courroie_prise },   // la soufflerie sans courroie, le feu couché
    boucle: { get img() { return !F.p2_envers ? 'pr_par_courroie_droite' : 'pr_par_courroie_huit' + (Math.floor(G.time * 7) % 2 ? '2' : ''); }, x: 1198, y: 572, h: 72, z: 589, ombre: 0, if: () => F.p2_envers || F.p2_essai },   // la courroie entre le moteur et le phonographe
    /* livré sur le palier : Indy le porte à l'établi en arrivant */
    phono: { img: 'pr_phonographe', get x() { return F.p2_phono_pose ? 1075 : 2380; }, get y() { return F.p2_phono_pose ? 588 : 872; }, set x(v) { }, set y(v) { }, h: 136, n: 'le phonographe', at: [1075, 860, 'b'], near: 1, look: () => D(F.p2_envers ? 'La courroie est croisée. Le cylindre tourne à rebours. On dirait qu\'il change d\'avis.' : F.p2_cyl_pose ? 'Le cylindre est en place. À la manivelle, il ne tourne que dans un sens : un cliquet l\'empêche de reculer.' : 'Le phonographe de l\'amphithéâtre. Il attend son cylindre. Sa manivelle ne tourne que d\'un côté.'), use: () => p2JouerCylindre(), on: { cylindre: () => p2PoserCylindre(), courroie: () => p2PasserCourroie() }, pensee: { use: 'Faire tourner le phonographe', look: 'Examiner le phonographe' } },
    moteur: { img: 'pr_moteur', x: 1318, y: 587, h: 84, n: 'le petit moteur', get at() { return F.p2_cyl_pose && F.p2_courant && !F.p2_envers && has('courroie') ? [905, 866, 'r'] : [1318, 850, 'b']; }, near: 1, look: () => D(F.p2_courant ? 'Il ronfle. Une poulie, une seule vitesse, un seul sens. Un caractère simple.' : 'Le moteur du tour à modeler. Une poulie, une seule vitesse, un seul sens. Et pas de courant.'), use: () => D(F.p2_courant ? 'Il tourne à vide. Il a l\'air content comme ça, mais il nous faut une courroie.' : '*sfx declic\nRien. Le compteur est coupé.'), on: { courroie: () => p2PasserCourroie(), fouet: 'Attacher le fouet entre les deux ? Un fouet ne tourne pas, il discute.' }, pensee: { use: 'Mettre le moteur en marche', look: 'Examiner le moteur' } },
    compteur: { get img() { return F.p2_courant ? 'pr_compteur_on' : 'pr_compteur'; }, x: 2062, y: 710, h: 140, n: 'le compteur à pièces', at: [2062, 830, 'b'], near: 1, look: () => D(F.p2_courant ? 'L\'aiguille est au vert. Le compteur digère un bouton de culotte.' : '« Un franc l\'heure. » Le propriétaire vend l\'électricité à la pièce. La fente est ronde, l\'appareil est myope, et l\'aiguille est à zéro.'), use: () => D(F.p2_courant ? 'Nous avons une heure devant nous.' : 'Je fouille mes poches. Drouot a tout pris. Il me faudrait un franc, ou quelque chose qui en ait la forme.'), on: { bouton: () => D('*sfx metal\nLe bouton de culotte roule, hésite, et tombe.\n*sfx mecanisme\nLa lumière monte d\'un cran. L\'aiguille passe au vert.\n*lose bouton\n*set p2_courant\nIl aura scellé un institut et éclairé un atelier. Je connais des décorations moins méritées.\n*pts p2_courant 5') }, pensee: { use: 'Chercher une pièce', look: 'Lire le compteur' } },
  },
  hs: {
    forge: { n: 'la forge', p: [[170, 420], [270, 300], [390, 300], [475, 420], [475, 580], [510, 600], [500, 790], [290, 730], [285, 590], [170, 540]], look: () => D(F.p2_courroie_prise ? 'Le feu baisse. La cire est contente. Moi aussi : j\'avais gardé mon blouson.' : F.p2_cyl_pose ? 'Le feu ronfle. Il fait chaud à deux mètres. La cire commence à transpirer sur son axe.' : 'Le feu ronfle. Il fait chaud à deux mètres. La cire commence à transpirer dans ma poche.') },
    soufflerie: { n: 'la soufflerie', p: [[80, 440], [130, 440], [280, 540], [285, 735], [100, 735], [95, 560]], at: [230, 880, 'b'], look: () => D(F.p2_courroie_prise ? 'Sans sa courroie, elle ne souffle plus sur rien.' : 'Une cuve, un levier, et un ventilateur que fait tourner une longue courroie de cuir.'), take: () => D(F.p2_courroie_prise ? 'Il ne reste que la ferraille.' : '*pose tire\n*sfx soufflet\n*set p2_courroie_prise\n*give courroie\nLa soufflerie s\'arrête, et le feu se couche. Deux choses d\'un coup : une courroie, et de l\'air frais pour la cire.'), pensee: { take: 'Prendre la courroie de la soufflerie', look: 'Regarder la soufflerie' } },
    fenetre: { n: 'la grande fenêtre', p: [[370, 70], [560, 40], [780, 130], [780, 545], [510, 545], [475, 400], [370, 290]], look: 'Notre-Dame, le fleuve, le soir qui prend son temps. De si haut, Paris a l\'air d\'une ville où il ne peut rien arriver. C\'est à ça que servent les hauteurs.' },
    commode: { n: 'la commode', p: [[530, 565], [860, 565], [860, 780], [530, 790]], at: [700, 850, 'b'], look: tour('Quatre tiroirs. « Nez. » « Oreilles. » « Doigts de pied. » « Divers divins. »', 'Le tiroir des nez est le plus plein. C\'est toujours par là que les statues commencent à partir.') },
    tetes: { n: 'les têtes de plâtre', p: [[845, 95], [1165, 95], [1165, 255], [845, 235]], look: 'Un éphèbe, une dame, un philosophe. L\'éphèbe a encore son étiquette : « Vieillir de deux mille ans avant jeudi. »' },
    mains: { n: 'les mains de plâtre', p: [[865, 260], [1040, 270], [1040, 388], [865, 385]], look: tour('Une main levée, une main posée. Je compte. Cinq. Cinq. Je fais ça partout, maintenant.', 'Monsieur Blaise dit qu\'une main demande plus de travail qu\'un visage. Il paraît que certains décorateurs ont essayé de s\'en passer.') },
    etabli: { n: 'l\'établi', p: [[950, 580], [1880, 580], [1870, 780], [1745, 785], [1740, 610], [1120, 640], [1120, 815], [970, 795]], at: [1240, 845, 'b'], look: 'Des coups de ciseau, des ronds de tasses, des brûlures en ligne droite. La moitié de droite est au mouleur. La moitié de gauche est à Leïla. La frontière est tracée au fer à souder.' },
    tiroirs: { n: 'les tiroirs de l\'établi', r: [1558, 605, 178, 175], at: [1640, 850, 'b'], look: 'Trois tiroirs. Le dernier est marqué « L. M. Ne pas mouler ».', open: async () => { if (await trouve('suie')) await D(`*sfx bois
Un carton, et dedans, une feuille noire de fumée. Une ligne blanche y tremble, d'un bord à l'autre.
LEI: Je l'ai achetée à un vieux typographe, avec un lot de cadres. En 1860, un nommé Scott de Martinville a chanté devant une membrane. La pointe a tracé la voix sur la suie.
Dix-sept ans avant Edison. Et on peut l'écouter ?
LEI: Non. Il savait écrire le son. Il n'avait pas trouvé comment le relire. Tout le monde a ri.
LEI: Prenez-la pour votre musée. Il faut qu'elle attende dans un endroit sec.`); else await D('Des lampes, du fil, et une enveloppe : « Loyer. » Elle est vide.'); }, pensee: { open: 'Ouvrir le tiroir de Leïla > Fouiller les autres tiroirs', look: 'Regarder les tiroirs' } },
    lampe: { n: 'la lampe articulée', p: [[1190, 570], [1200, 380], [1310, 290], [1390, 390], [1290, 410], [1240, 400], [1260, 570]], look: 'Elle a un genou, un coude et un cou. C\'est la mieux articulée d\'entre nous.' },
    relief: { n: 'le bas-relief', p: [[1420, 390], [1630, 380], [1660, 540], [1480, 545], [1410, 560]], look: 'Deux dames assises, style grec. Il manque un bras à la première. Le mouleur l\'a fait exprès, il était mieux que l\'original.' },
    venus: { n: 'la Vénus', p: [[1720, 330], [1815, 320], [1840, 560], [1735, 565]], look: 'Elle n\'a pas de tête, pas de bras, et on ne parle que d\'elle.' },
    verriere: { n: 'la verrière', p: [[1290, 0], [1960, 0], [1810, 295], [1200, 240]], look: 'Les toits. Sur une cheminée, un merle répète la même phrase, avec une faute. Leïla dit qu\'elle l\'a enregistré, et qu\'il est jaloux de lui-même.' },
    vitrine: { n: 'l\'armoire rouge', p: [[2145, 110], [2560, 85], [2555, 775], [2160, 760]], at: [2350, 850, 'b'], look: tour('Un casque corinthien, un vase à figures noires, une tête d\'Apollon. Tout est faux. C\'est écrit dedans, honnêtement, à l\'intérieur du casque.', 'Le vase a une petite fêlure vraie. Il paraît que ça ajoute un siècle.') },
    escalier: { n: 'l\'escalier', p: [[2590, 240], [2745, 250], [2745, 765], [2620, 770]], at: [2650, 850, 'r'], exit: () => F.p2_message ? D('LEI: Pas avant de m\'avoir répondu.').then(() => null) : 'par_drouot', son: 'bois', look: 'Quatre étages. La troisième marche est en plâtre.', pensee: 'Redescendre|Regarder l\'escalier' },
  },
});
async function p2ParlerAtelier() {
  await tree('p2_at_lei', [
    { q: 'Qu\'entendez-vous, dans ce cylindre ?', if: () => F.p2_cyl_joue, a: `LEI: Votre voix. Et des respirations qui n'en sont pas.
LEI: Une voix, ça frappe et ça retombe. Comme une cloche. Derrière la vôtre, il y a des sons qui gonflent, et qui s'arrêtent net.
Comme une cloche à l'envers.
LEI: Oui. Quelqu'un parle là-dessous, à reculons.` },
    { q: 'Pourquoi le graver à l\'envers ?', if: () => F.p2_cyl_joue, a: `LEI: Pour qu'on puisse l'écouter devant tout le monde sans l'entendre. Il a dû le passer sous leur nez, en leur demandant si le volume convenait.
Il a eu peur ?
LEI: Vale a peur des pigeons. Il l'a fait quand même.` },
    { q: 'Comment le lire à l\'envers ?', if: () => F.p2_cyl_joue && !F.p2_envers, keep: 1, a: () => D(!F.p2_courant ? 'LEI: La manivelle a un cliquet, elle refuse de reculer. Il nous faut un moteur. Le moteur est là, le courant non. Le compteur veut un franc.' : !has('courroie') ? 'LEI: Le moteur tourne. Il faut le relier au phonographe. La forge a une belle courroie.' : 'LEI: Le moteur ne connaît qu\'un sens. C\'est à la courroie de le contredire.') },
    { q: 'Vous vivez ici ?', a: `LEI: J'y travaille, donc j'y dors. J'avais une chambre, rue Cujas. La logeuse m'a dit que mes postes captaient ses pensées.
Et c'était vrai ?
LEI: Il n'y avait pas grand-chose à capter.` },
    { q: 'Pourquoi continuez-vous ?', a: `*wait 300
LEI: Parce que mes filtres sont dans leur machine. J'ai fabriqué ça dans cette pièce, en chantant. J'étais fière.
LEI: Si une chose que j'ai construite dit un mensonge, je veux être là quand on lui coupe la parole.` },
    { q: 'Au travail.', end: 1 },
  ]);
}
async function p2PoserCylindre() { if (F.p2_cyl_pose) return D('Il est déjà en place.'); F.p2_cyl_pose = 1; await D('*sfx bois\nLe cylindre glisse sur son axe. Je pose l\'aiguille aussi doucement que je peux.'); await p2JouerCylindre(); }
async function p2JouerCylindre() {
  if (F.p2_message) return D('Nous l\'avons entendu. Je n\'ai pas besoin de l\'entendre deux fois.');
  if (!F.p2_cyl_pose) return D('Sans cylindre, il ne sait que tourner. Il me rappelle un collègue.');
  if (F.p2_envers) return p2EcouterEnvers();
  F.p2_cyl_joue = 1; await D(`*sfx mecanisme
CYL: « ... Vendredi, à l'aube, la mer reprendra ce qu'on lui a volé... »
Mon portrait craché. Je me donnerais une bonne note.
LEI: Chut. Pas vous. Derrière vous.
*wait 500
LEI: Là. Et là. Il y a des bruits qui grandissent et qui s'arrêtent net. Rien ne s'arrête comme ça, dans la nature.`);
}
async function p2PasserCourroie() {
  if (F.p2_envers) return D('Elle est en place, croisée comme il faut.'); if (!F.p2_cyl_pose) return D('Il faudrait d\'abord un cylindre sur le phonographe.');
  if (!F.p2_courant) return D('Je peux relier les deux, mais le moteur est mort. Le compteur veut sa pièce.');
  const i = await choose(['Passer la courroie toute droite.', 'Croiser la courroie en huit.', 'Faire deux tours de poulie.', 'Réfléchir encore.']);
  if (i === 3) return D('Un moteur qui tourne toujours du même côté. Un phonographe qui doit tourner de l\'autre. Entre les deux, une boucle de cuir.');
  if (!HEADLESS) ['huit', 'huit2', 'droite'].forEach(q => img('pr_par_courroie_' + q)); await D('*walk 905 866 r\n*gros 1130 560 1.6 400\n*pose reach\n*wait 300'); F.p2_essai = i !== 1; const defait = async t => { await D(t); F.p2_essai = 0; await D('*large 400'); };   // à gauche de l'établi : on voit la courroie
  if (i === 0) return defait('*sfx moteur\nCYL: « Vendredilaubelamerreprendra ! »\nMême sens, plus vite. J\'ai l\'air d\'un camelot en retard.\nLEI: Droite, elle répète ce que dit le moteur. Il faut qu\'elle le contredise.');
  if (i === 2) { sfx('moteur'); await wait(500); sfx('bois'); anime('boucle', { dx: 66, dy: 8, sx: .63 }, 1000); await anime('phono', { dx: 66, dy: 12 }, 1000); await D('*walk 975 866 r\n*pose reach\nLa courroie se serre, le phonographe avance tout seul vers le bord de l\'établi. Je le rattrape au vol.\n*sfx bois'); anime('boucle', { dx: 0, dy: 0, sx: 1 }, 400); await anime('phono', { dx: 0, dy: 0 }, 400); return defait('LEI: Ça tient mieux. Ça ne tourne pas mieux.'); }
  F.p2_envers = 1; await D(`*sfx moteur
En huit, le brin du dessus passe dessous. Le moteur tourne à droite, le cylindre tourne à gauche.
*lose courroie
CYL: « ... élov a iul no'uq ec ardnerper rem al... »
LEI: Vous parlez à l'envers. C'est très laid. Continuez.
Et derrière... Il y a quelqu'un qui parle à l'endroit.
*large 500
LEI: Votre voix le couvre. Donnez-moi trois boutons et une minute. Je vais fabriquer votre contraire.
*pts p2_envers 10`); await p2EcouterEnvers();
}
async function p2EcouterEnvers() {
  if (F.p2_message) return;
  const ok = await essai('ondes', { titre: 'Faire taire le faux Jones', aide: 'Une vague et son contraire s\'annulent. Réglez les trois boutons jusqu\'à ce que la ligne soit plate.', mode: 'annule', cible: [6, 3, 7], noms: ['La force', 'La hauteur', 'Le décalage'] });
  if (!ok) return D('LEI: Il parle encore. Presque plus fort, d\'ailleurs. Reprenez quand vous voudrez, le compteur tourne, mais il tourne lentement.');
  F.p2_message = 1; await D(`*wait 400
Ma voix s'amincit. Elle devient un fil. Et puis il n'y a plus de fil.
*wait 600
VAL: « Jones. C'est Vale. Je parle à l'envers depuis une heure, j'espère que vous m'entendez à l'endroit. »
VAL: « La Goulette, le 23. Cent douze billets. Ils ont fait graver la nouvelle avant l'accident. Le bateau n'est pas encore parti. »
*wait 300
VAL: « Pardon pour votre voix. J'ai bien travaillé. C'est ce que je me reproche. »
*pts p2_message 10
LEI: Il y a autre chose, plus loin. Une émission de radio. Elle est datée de vendredi.`);
  await art('cine_02b', `RAD: « ... Tunis. Le bac de La Goulette a sombré ce matin, à six heures cinquante-sept, avec cent douze passagers. Il n'y a pas de survivants. »
N: La fumée de la forge s'était mise à tourner au-dessus du pavillon. Pendant un instant, elle eut la forme d'un bateau.
RAD: « Cette tragédie avait été annoncée mardi, à la Sorbonne, par le docteur Indiana Jones. »
LEI: On est mardi.
G: Ils vont couler un bateau pour que je l'aie prédit.
N: Dehors, une cloche sonna sept heures. Cent douze personnes, quelque part, n'avaient pas encore fait leurs valises.`);
  await p2ChoisirVoie();
}
async function p2ChoisirVoie() {
  music('emotion'); await D(`*wait 300
LEI: Trois jours. Le train de demain soir pour Marseille, l'hydravion, Tunis. On arrive juste.
LEI: En face, ils ont de l'argent, des machines, et un homme avec votre chapeau. Il faut que je sache une chose avant de faire ma valise.
LEI: Comment allez-vous vous y prendre ?`);
  for (; ;) {
    const i = await choose(['« Ils fabriquent des faux. Je vais leur en servir de meilleurs. »', '« Vous entendez ce que je ne vois pas. On fait tout à deux. »', '« J\'entre, je prends, je sors. On réfléchira dans l\'escalier. »']);
    await D([`Ils fabriquent des faux. Je vais leur en servir de meilleurs. Des papiers, des uniformes, des mensonges bien repassés.
LEI: Vous mentirez à des douaniers, à des princes et à des gens armés. En souriant.
Je m'entraîne depuis des années, avec le doyen de Barnett.
LEI: Alors j'emporte l'encre, les tampons, et une cravate. La cravate est pour vous.`, `Vous entendez ce que je ne vois pas. Je tiens la lampe, vous tenez le fil. On fait tout à deux.
LEI: Il faudra me croire quand je dirai « maintenant ».
Et vous, quand je dirai « courez ».
*wait 300
LEI: Je n'ai pas travaillé à deux depuis Vale. J'emporte deux casques. Vous porterez les batteries.`, `J'entre, je prends, je sors. On réfléchira dans l'escalier.
LEI: Il y aura des portes, des gardes, et des choses très hautes.
Il y en a toujours. On s'habitue à tout, sauf aux serpents.
LEI: J'emporte une corde, des pansements, et une deuxième corde. Je vous connais depuis hier, et je sais déjà pour qui sont les pansements.`][i]);
    if (await choose(['C\'est comme ça que je travaille.', 'Attendez. Je voudrais y repenser.']) === 0) { F.voie = ['ruse', 'equipe', 'action'][i]; break; } await D('LEI: Pensez vite. La forge s\'éteint, et le compteur aussi.');
  }
  gagne('p2_voie', 5); await D(`LEI: Bien. Alors, demain soir, vingt et une heures, gare de Lyon.
${F.dette ? 'J\'ai une dette d\'honneur, et pas de quoi payer l\'autobus.\nLEI: Je vous avance le billet. Je note.' : 'Il ne me reste pas de quoi payer l\'autobus.\nLEI: Moi non plus. Mais j\'ai réparé la radio du chef de gare.'}
*sfx declic
Le compteur s'arrête. Il a fini son bouton.`);
  await suivant('G: Cent douze billets. Et un train qui part à l\'heure, pour une fois que ça m\'arrange.');
}
