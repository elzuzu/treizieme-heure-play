'use strict';
/* CHAPITRE 12 — ISTANBUL. Le treizième coup. Dimanche 2 juillet 1939. Vale est vivant, et c'est lui le faussaire. Drapeaux et objets en ist_. */
const istIndices = (a, b, c) => { const L = [a, '', '']; [b, c].forEach((o, i) => Object.defineProperty(L, i + 1, { enumerable: true, get: () => typeof o === 'string' ? o : parVoie(o) })); return L; };
/* le calque trouvé à Mozia : 'dit' (montré le soir même), 'tu' (caché), et ist_tard quand Indy se rattrape sur le quai */
const istDit = () => F.moz_plan !== 'tu', istTard = () => F.moz_plan === 'tu' && F.ist_tard;

CH[11] = {
  titre: 'Le treizième coup', lieu: 'Istanbul', ville: 'Istanbul', date: '2 juillet 1939, 6 h 40', image: 'cine_11a', debut: 'ist_quai', entree: 'def',
  but: () => F.ist_tu ? 'Décider à qui confier le disque.' : F.ist_aveu ? 'Faire taire le treizième coup, avant midi.' : F.ist_entre ? 'Parler à Vale. Seul à seul.' : F.ist_lettre ? 'Entrer dans la citerne. Vale y sera à onze heures et demie.' : has('ist_remontoir') || F.ist_horloge ? 'Fouiller l\'étage de « monsieur Rose », dans la tour de Galata.' : F.ist_adresse ? (G.s.seen['room:ist_tour'] ? 'Trouver « Telsiz », au Grand Bazar, et la clé de l\'horloge de la tour.' : 'Trouver « Telsiz », au Grand Bazar. Et voir de près la tour du dessin.') : 'Vale est vivant. Lui faire dire pourquoi.',
  resume: 'Le dessin trouvé à Mozia fixait rendez-vous à Indy sur le pont de Galata. Après un mois de recherches, Vale est là, deux cafés à la main. Les hommes en gris se tiennent à portée de voix.',
  acquis: { f: { disque: 'leila', ist_poing: 'baisse' }, inv: [] },
  async intro() {
    music('istanbul');
    await art('cine_11a', `N: Istanbul, dimanche 2 juillet 1939, six heures quarante. La brume cache encore la moitié du pont de Galata.
G: Un mois que je cherche le professeur Vale. J'ai fouillé son bureau, ses cours, ses poubelles et une tombe.
G: Et le voilà sur le pont, avec deux cafés. Comme si j'avais cinq minutes de retard.
G: J'avais préparé un petit discours. En le voyant, j'ai fermé le poing.`);
    await go('ist_quai', 'def');
  },
};

/* Vale avec ses deux cafés (images 0 et 1), avec un seul (2 et 3) ; Vale avec le disque contre lui. Planches composées par art/tools/accessoires_ch11.py */
if (typeof META !== 'undefined') { META.pr_ist_tasses = [0, 1, 2, 3].map(() => ({ w: 259, h: 461, ax: 115 })); META.pr_ist_valedisque = [{ w: 175, h: 459, ax: 96 }]; META.pr_ist_poing = [{ w: 247, h: 429, ax: 124, k: .93 }, { w: 328, h: 432, ax: 136.5 }]; }
/* Indy lève le poing, puis frappe la colonne (dessins de la bagarre ; ASSIS : poses dessinées et non filmées) */
POSES.ist_poing = ['pr_ist_poing', 0]; POSES.ist_coup = ['pr_ist_poing', 1]; ASSIS.ist_poing = ASSIS.ist_coup = 1;

/* la bagarre du bazar, contre un homme à sa gauche : touché, puis assis par terre */
if (typeof META !== 'undefined') META.pr_ist_sonne = [{ w: 280, h: 419, ax: 157, k: .909 }, { w: 354, h: 293, ax: 179 }, { w: 328, h: 432, ax: 191.5 }];
POSES.ist_frappe = ['pr_ist_sonne', 2]; ASSIS.ist_frappe = 1; POSES.ist_touche = ['pr_ist_sonne', 0]; POSES.ist_sonne = ['pr_ist_sonne', 1]; ASSIS.ist_touche = ASSIS.ist_sonne = 1;

/* ---------- objets ---------- */
I('ist_tasse', 'le café de Vale', { look: () => D('Une gorgée de café, et deux gorgées de sable. « C\'est le marc qui dit tout. » À Istanbul, on retourne la tasse sur la soucoupe, et une tante vous annonce un voyage.'), use: () => istMarc(), open: () => istMarc(), pensee: { use: 'Boire, et retourner la tasse', open: 'Retourner la tasse sur la soucoupe', look: 'Regarder le marc' } });
I('ist_mot', 'le mot sous la tasse', { look: () => D(`« Telsiz, au Grand Bazar.
La treizième heure, à la turque. »
${F.ist_alaturka ? 'Treize heures pour le gouvernement. Pour une grand-mère, il faut compter depuis le coucher du soleil, la veille.' : 'Une adresse et une heure. L\'adresse, je peux la demander. L\'heure, on dirait qu\'il manque le mode d\'emploi.'}`), pensee: 'Relire le mot sous la tasse' });
I('ist_remontoir', 'la clé de l\'horloge', 'Une clé de laiton, longue comme ma main, avec une soudure neuve. Elle remonte une horloge qui appartient à un homme qui n\'a jamais été à l\'heure.');
I('ist_lettre', 'la lettre de Vale', { look: tour(`« Mon cher Jones,
Si vous lisez ceci, vous savez compter comme une grand-mère turque. Je vous félicite.
Je voulais vous le dire en face. J'ai essayé ce matin. J'ai parlé du café. »`, `« L'homme que vous cherchez travaille dans cette pièce. Il a mon âge, mes lunettes et mon écriture.
Je serai dans la citerne à onze heures et demie. Venez en colère, cela m'aidera. »`, '« Le diapason donne la note du treizième coup. Pour la faire taire, il faut la chanter à l\'envers. Je n\'y arrive pas seul. C\'est même tout le problème, depuis huit ans. V. »'), pensee: 'Relire la lettre de Vale > Lire la suite de la lettre > Lire la fin de la lettre' });
I('ist_diapason', 'le diapason', { look: 'Un gros diapason d\'acier, vissé sur une boîte de bois. Il donne une seule note, très grave. La note du treizième coup.', use: '*sfx cloche\nOn l\'entend moins avec les oreilles qu\'avec les dents. J\'arrête avant de perdre un plombage.', pensee: { use: 'Faire sonner le diapason', look: 'Examiner le diapason' } });
I('ist_rouleau', 'le cylindre au ruban', { look: 'Un cylindre de cire brune, avec un ruban d\'enfant noué autour. Sur la tranche, un numéro : 1. Je n\'ai pas de quoi l\'écouter. Je n\'en ai pas très envie non plus.' });
I('ist_ordre', 'l\'ordre de service', { look: tour(`« Citerne. Douze pavillons en place. Relève de la garde : 11 h 30.
Midi, après les douze coups de Radio-Ankara : le treizième. Ensuite, l'annonce. »`, 'Tapé à la machine. Signé d\'une seule lettre, « K. », à l\'encre violette. Pas un merci, pas un s\'il vous plaît. On dirait un télégramme envoyé par une porte.'), pensee: 'Lire l\'ordre de service > Regarder la signature' });
I('ist_faux', 'le faux ordre', 'Encore humide. Un ordre de K., tapé par une dame qui déteste K. Il est très réussi : j\'ai envie d\'obéir.');
/* À la fin d'Istanbul, le disque est confié à Vale ou à Leïla (drapeau « disque », posé par istChoix) : Indy ne porte plus que l'étui, jusqu'à l'orgue de l'Etna (chapitre 18). L'objet lui-même vient du chapitre 11 (ch10.js). */
{
  const d = ITEMS.disque, regarde = d.look, parle = d.use, air = COMBOS['disque+boite'], confie = () => G.s && G.s.f && G.s.f.disque && G.s.act < 18;
  Object.defineProperty(d, 'n', { enumerable: true, configurable: true, get: () => confie() ? 'l\'étui du disque' : 'le disque de bronze' });
  d.look = () => confie() ? D(`Un étui de feutre vert, vide, avec la place exacte du disque. Le disque, lui, voyage avec ${F.disque === 'vale' ? 'Vale' : 'Leïla'}. Si on fouille quelqu'un, ce sera moi. On fouille toujours le chapeau.`) : regarde();
  d.use = () => confie() ? D('Je le ferme, je l\'ouvre. Il est toujours vide. Je m\'y attache.') : parle();
  X('disque', 'boite', async () => { if (!confie()) return air(); await D('*pose reach\nLa boîte, au-dessus de l\'étui vide. Un tour de clé.'); await roseJoue(); await D('Douze notes, et personne pour demander si on rentre.'); });
}
X('ist_diapason', 'disque', async () => { await D('*sfx cloche\nLe diapason sonne. Le disque sonne aussi, sans que personne ne le touche. Je les range loin l\'un de l\'autre, comme deux élèves au fond de la classe.'); });
X('ist_diapason', 'boite', () => D('L\'un joue une note de trop, l\'autre une note de moins. Je ne crois pas que ce soit un hasard. Je crois que c\'est un père.'));
X('ist_mot', 'ist_remontoir', () => D('L\'heure, et la clé. Il me manque l\'horloge.'));
X('ist_lettre', 'ist_mot', () => D('La même main, la même encre. Le mot est sec. La lettre a été recommencée douze fois.'));

RELIQUE('jeton_ist', 11, 'le jeton du vapeur', 'Un jeton de laiton de la vieille compagnie des vapeurs du Bosphore, poli par trente ans de poches. Il valait une traversée. La compagnie a changé de nom, le Bosphore non.');
RELIQUE('aiguille_ist', 11, 'l\'aiguille à la turque', 'L\'aiguille d\'une horloge ottomane. Elle marquait douze heures à chaque coucher de soleil. Depuis 1926, le pays suit l\'heure de tout le monde. L\'aiguille, elle, avait raison toute seule.');
COUPURE('journal_ist', 11, 'Le journal du 2 juillet 1939', 'Jeudi, l\'assemblée du Hatay a voté son rattachement à la Turquie. Les derniers soldats français auront quitté Antioche avant la fin du mois.\nÀ Lucerne, vendredi, on a vendu aux enchères cent vingt-cinq tableaux dont les musées allemands ne veulent plus. Un autoportrait de Van Gogh est parti pour 175 000 francs suisses. Les acheteurs avaient l\'air de sauver des meubles.\nÀ New York s\'ouvre aujourd\'hui un congrès mondial de lecteurs de romans d\'anticipation. On y projettera « Metropolis ». Au programme : une machine écrira-t-elle un jour des romans ? Un éditeur a répondu qu\'il en recevait déjà.');

/* ---------- objectifs ---------- */
OBJ(11, 'vale', 'Faire parler Vale', () => 1, () => F.ist_adresse, ['Il parle du café. Il ne parle que du café.', 'Il l\'a dit deux fois : c\'est le marc qui dit tout.', 'Parle à Vale jusqu\'au bout : « Dites-moi tout, maintenant ». Ensuite, dans la sacoche, sers-toi de sa tasse : retourne-la.']);
OBJ(11, 'telsiz', 'Trouver « Telsiz »', () => F.ist_adresse, () => F.ist_client, ['Le mot de Vale donne un nom et un quartier. Le quartier est sur l\'autre rive.', 'Le vapeur traverse en douze minutes. Rue des Lampes, au Grand Bazar, une seule boutique vend des radios à une femme qui les répare.', 'Prends le vapeur, puis parle à la réparatrice : dis que tu cherches Telsiz, et qu\'un professeur anglais t\'envoie.']);
OBJ(11, 'dessin', 'Monter dans la tour du dessin', () => F.ist_adresse, () => G.s.seen['room:ist_tour'], ['Une petite fille a dessiné une tour au chapeau pointu. Elle est à cinq minutes d\'ici.', 'La rue qui monte, derrière le kiosque du quai, y mène tout droit.', 'Sur le quai, prends la rue de la tour.']);
OBJ(11, 'poste', 'Trouver le poste de radio qui ment', () => F.ist_examen, () => F.ist_poste, ['Une radio allumée a des lampes. Et les lampes, ça chauffe.', 'Touche les postes de Nermin, un par un. Il y en a un qui brille et qui reste froid.', 'La cathédrale, le grand poste en ogive, est froide. Touche-la, puis dis à Nermin que tu sais lequel ment.']);
OBJ(11, 'horloge', 'Donner à l\'horloge la treizième heure', () => G.s.seen['room:ist_tour'], () => F.ist_horloge, ['« La treizième heure, à la turque. » Treize heures, donc, mais pas sur le bon cadran.', 'À la turque, il est douze heures quand le soleil se couche. Nermin l\'explique, et le calendrier de sa boutique donne le coucher d\'hier.', 'Le soleil s\'est couché à 19 h 40. De là jusqu\'à 13 heures, il y a 17 h 20. On retire douze heures : le cadran marque 5 h 20. Sers-toi de la clé de Nermin sur les deux cadrans. Pour l\'avoir, dis à Nermin qu\'un professeur anglais t\'envoie, trouve lequel de ses cinq postes ment, puis demande-lui où habite monsieur Rose.']);
OBJ(11, 'voix', 'Comprendre qui travaille dans la tour', () => G.s.seen['room:ist_tour'], () => F.ist_sait, ['Quelqu\'un range des voix dans des tiroirs.', 'Les étiquettes sont écrites à la main. Je connais cette main.', 'Regarde le meuble à tiroirs, contre le pilier.']);
OBJ(11, 'porte', 'Entrer dans la citerne', () => F.ist_lettre || F.ist_ordrevu && !voie('action'), () => F.ist_entre, istIndices('Un homme en gris garde la ruelle, sous l\'arche du bazar. Chacun sa façon de lui dire bonjour.', { ruse: 'Il ne lit pas le turc. Il lit les ordres. Et Nermin a une machine à écrire.', equipe: 'Dans ce quartier, chaque maison a un puits dans sa cave. Nermin et Leïla ont de quoi trouver le bon.', action: 'Il a une clé à la ceinture et un menton. Commençons par le menton.' }, { ruse: 'Prends l\'ordre de service sur le bureau de la tour. Demande à Nermin sa machine, puis copie-le bien : relève des douze pavillons, 11 h 30, sans politesse, encre violette, signé K. Donne-le au garde.', equipe: 'Demande à Nermin comment entrer sans passer par la porte. Tourne les deux cadres vers le signal le plus fort, puis clique là où ils se croisent.', action: 'Va dans la ruelle et bats-toi. Pare, puis frappe. Même si tu perds, tu finiras dedans.' }));
OBJ(11, 'verite', 'Entendre ce que Vale a à dire', () => F.ist_entre, () => F.ist_aveu, ['Il est là, devant ses pavillons. Il attend depuis un mois. Peut-être huit ans.', 'Leïla préfère écouter de loin. C\'est à moi d\'y aller.', 'Parle à Vale.']);
OBJ(11, 'coup', 'Faire taire le treizième coup', () => F.ist_aveu, () => F.ist_tu, ['Il faut une mémoire, une note et une oreille. L\'oreille est déjà en place.', 'La mémoire, c\'est le disque : Vale sait le tenir. La note, c\'est le diapason.', 'Donne le disque à Vale. Pose le diapason sur les pavillons. Puis règle les trois boutons jusqu\'à ce que la ligne devienne plate.']);
OBJ(11, 'disque', 'Décider à qui confier le disque', () => F.ist_tu, () => F.disque, ['Tout le monde regarde ma main droite.', 'Un père, ou la seule qui sache dire non. Il n\'y a pas de bonne réponse, il y a la mienne.', 'Parle à Vale, devant les pavillons, et choisis : le lui confier, ou le confier à Leïla.']);

/* ================= LE QUAI ================= */
R('ist_quai', {
  ch: 11, name: 'Le quai de Galata', bg: 'bg_east0', amb: 'port', music: 'istanbul', sc: [870, 335, 1000, 440],
  walk: [[292, 912], [300, 882], [640, 872], [660, 880], [752, 880], [770, 872], [1470, 868], [1480, 878], [1570, 878], [1760, 880], [1790, 902], [1915, 908], [1935, 935], [2130, 945], [2130, 1040], [60, 1040], [60, 945], [272, 928]],
  obs: [rond(1240, 960, 105, 14)],
  fg: [
    { z: 880, img: 'pr_ist_maincourante', x: 258, y: 500 },
    { z: 830, p: [[1768, 420], [1768, 868], [1802, 874], [1804, 884], [1896, 886], [1960, 880], [1960, 420]] }  // le kiosque
  ],
  entry: { def: [806, 912, 'r'], ist_bazar: [352, 892, 'r'], ist_tour: [1840, 930, 'l'] },
  async first() {
    await D(`*wait 400
VAL: Venez, sur le quai. Sur le pont, on renverse.
VAL: Attention, c'est chaud. Ils le font cuire dans du sable. C'est le marc qui dit tout.
Professeur.
VAL: Je vous ai pris le vôtre sans sucre. J'ai pensé que vous seriez fâché.
*wait 500
À Lisbonne, je l'ai vu mort. Il était plus convaincant.
LEI: Professeur !`); const v = G.room.actors.val; v.fixe = 1; v.flip = false; await D('*vers LEI 1066 893\n*gros 1010 720 1.9 600'); geste('LEI', 2, 90);   // il se tourne vers elle, les deux tasses écartées ; elle le serre
    // Seule l'étreinte met volontairement les deux personnages en contact.
    v.colle = 1;
    try { await D(`Elle a traversé le quai en courant. Elle le serre dans ses bras. Je ne savais pas qu'elle faisait ça.
VAL: Leïla. Doucement. J'ai... les tasses.
LEI: Je m'en fiche, des tasses.
*wait 600
Il tient les deux cafés en l'air, de chaque côté d'elle. Il pourrait les poser. Il ne les pose pas.
*wait 500
*geste LEI -
*large
*vers LEI 1200 893`); } finally { delete v.colle; v.fixe = 0; }
    await D(`VAL: Je vous dois des excuses, à tous les deux. Je les ai préparées. Elles font quarante minutes, sans les notes.`);
  },
  actors: {
    val: { c: 'VAL', x: 995, y: 890, also: ['pj_vale', 'pr_ist_tasses'], if: () => !F.ist_parti, img() { return this.va || F.ist_mainsvides ? 'pj_vale' : 'pr_ist_tasses'; }, pose: () => F.ist_mainsvides ? null : F.ist_tendu ? 2 : 0, get parle() { return F.ist_mainsvides ? null : F.ist_tendu ? [3, 2] : [1, 0]; }, talk: () => istVale(), look: tour('Il a maigri. Il a la même veste, les mêmes lunettes, et les mêmes excuses au bord des lèvres.', 'Il porte deux chaussettes pareilles. En quinze ans, c\'est la première fois. Je commence à m\'inquiéter.'), pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale', on: { disque: 'VAL: Pas ici ! Rangez-la. Rangez-le.', boite: 'VAL: Ah. Oui. Elle marche encore ? Non. Ne me dites pas.', moz_dessin: 'VAL: Elle dessinait les tours avec un sourire. Je lui ai dit que ce n\'était pas réaliste. On dit des choses idiotes, vous savez.', '*': 'VAL: Très joli. Buvez votre café, Jones.' } },
    lei: { c: 'LEI', x: 1330, y: 905, flip: true, if: () => !F.ist_bazar1, talk: () => istLeila1(), look: () => D(F.ist_parti ? 'Elle regarde l\'endroit où il était. Elle a encore un peu de son veston sur la joue, un pli rouge.' : 'Elle sourit. Pas à moi, évidemment. À lui. Il fait semblant de chercher du sucre.'), pensee: 'Parler à Leïla|Regarder Leïla', on: { ist_tasse: 'LEI: Ma tante lit dans le marc. Elle a prédit trois mariages et un incendie. C\'était le même jour.', ist_mot: 'LEI: Telsiz ? En turc, ça veut dire « sans fil ». C\'est un nom, ou c\'est une description.', '*': 'LEI: Vous croyez que c\'est le moment ?' } },
    sbi: { c: 'SBI', x: 1690, y: 892, flip: true, manies: [], if: () => !F.ist_parti, talk: () => D(`*set ist_gris
Belle matinée.
SBI: ...
Il lit un journal turc. Il le lit de gauche à droite et de haut en bas. C'est un progrès. Mais il en est à la même page depuis que je suis arrivé.
${F.moz_sbivu ? 'Je connais le modèle. Le dernier pêchait sans fil.' : 'À sa boutonnière, il y a un œillet. Et dans l\'œillet, une petite grille de métal.'}`), look: 'Un homme en gris, avec un œillet à la boutonnière. L\'œillet a un fil. Le fil descend dans la poche. Les fleurs d\'ici sont très bien équipées.', pensee: 'Aborder le lecteur de journal|Regarder cet œillet de plus près', on: { ist_tasse: 'Lui renverser du café dessus ? Il est de Vale, ce café. C\'est une pièce à conviction.' } },
  },
  props: {
    passerelle: { img: 'pr_ist_passerelle', x: 376, y: 886, h: 386, z: 600, ombre: 0 },
    tasse2: { img: 'it_ist_tasse', x: 1176, y: 842, h: 30, z: 973, ombre: 0, if: () => F.ist_mainsvides },   // le café que Vale n'a pas bu
    table: { img: 'pr_ist_table', x: 1240, y: 972, h: 178, n: 'la table du cafetier', at: [1130, 985, 'r'], look: 'Un plateau de cuivre, du sable chaud, une cafetière à long manche. Le cafetier est parti faire la monnaie avant qu\'on paie. C\'est une ville polie.', use: () => D(F.ist_parti ? 'Un deuxième ? Je viens de voir ce qu\'il y avait au fond du premier.' : 'J\'en ai déjà un. Et il est tenu par un homme que je cherche depuis un mois.'), pensee: { use: 'Me resservir', look: 'Regarder comment on fait ce café' } },
    journal: { img: 'pr_journal', x: 192, y: 802, h: 30, n: 'le journal sur la caisse', if: () => !connait('journal_ist'), at: [310, 905, 'l'], look: 'Un journal en français, l\'édition du matin. Istanbul en imprime trois. Les gens d\'ici aiment savoir ce qu\'on raconte sur eux.', take: async () => { await trouve('journal_ist'); await D('Je garde la page. Il y est question de machines et de romanciers. Aucun des deux ne paraît inquiet.'); }, pensee: 'Prendre le journal du matin|Lire les titres' },
  },
  hs: {
    vapeur: { n: 'le vapeur', p: [[0, 330], [160, 180], [300, 180], [310, 340], [520, 430], [740, 545], [750, 650], [690, 750], [480, 690], [270, 780], [150, 790], [0, 670]], at: [340, 892, 'b'], look: 'Il faut douze minutes au vapeur pour me déposer du côté du Grand Bazar. Juste le temps de boire un thé.', exit: () => istVapeur(), son: 0, pensee: 'Prendre le vapeur pour le Grand Bazar|Regarder le vapeur' },
    cheminee: { n: 'la cheminée du vapeur', p: [[150, 185], [300, 185], [308, 360], [150, 350]], look: 'L\'emblème rouge de la compagnie. Les cheminées sont repeintes chaque printemps. Le reste attend l\'automne.' },
    mat: { n: 'le mât', r: [380, 0, 40, 395], look: 'Un mât, sur un bateau à vapeur. Personne n\'a osé dire au charpentier qu\'on n\'en avait plus besoin.' },
    bouees: { n: 'les bouées', p: [[215, 580], [285, 580], [290, 675], [215, 675]], look: 'Rouge et blanc. Il y en a une pour dix passagers. Les neuf autres se tiennent à la courtoisie.' },
    soleil: { n: 'le soleil', r: [784, 314, 94, 94], look: 'Il sort de la brume, à côté de Sainte-Sophie. Il fait ça depuis quatorze siècles. On ne s\'en lasse ni d\'un côté ni de l\'autre.' },
    sophie: { n: 'Sainte-Sophie', p: [[745, 400], [850, 400], [945, 385], [945, 490], [750, 490]], look: tour('Une église pendant neuf siècles, une mosquée pendant cinq. Depuis quatre ans, c\'est un musée. Elle a changé trois fois de métier sans changer d\'adresse.', 'Vale disait que son écho dure onze secondes. Il l\'avait mesuré en éternuant.') },
    suleyman: { n: 'la mosquée de Soliman', p: [[1135, 350], [1180, 365], [1290, 350], [1350, 250], [1380, 250], [1480, 250], [1485, 470], [1140, 480]], look: 'Quatre minarets, une coupole, et l\'architecte Sinan enterré juste à côté, dans une petite tombe discrète. Il a signé en restant.' },
    colline: { n: 'les maisons d\'en face', p: [[860, 520], [1130, 500], [1500, 490], [1500, 620], [860, 625]], look: 'Des maisons de bois, des maisons de pierre, des figuiers dans les murs. Quelque part là-dessous, il y a des citernes grandes comme des églises. On marche dessus en allant acheter du pain.' },
    bateaux: { n: 'les petits vapeurs', r: [1270, 605, 380, 48], look: 'Il en part un toutes les six minutes. Tout Istanbul passe sa vie à courir pour en attraper un, puis à boire du thé dessus.' },
    eau: { n: 'la Corne d\'Or', p: [[760, 660], [1480, 660], [1480, 740], [1480, 825], [770, 825]], at: [960, 890, 'b'], look: 'Des vagues. De vraies vagues, mal rangées, avec du bruit. Après Mozia, je pourrais les embrasser.' },
    bitte: { n: 'la bitte d\'amarrage', p: [[668, 762], [745, 762], [750, 855], [668, 855]], at: [710, 900, 'b'], look: 'De la fonte, polie par les cordes. Vale s\'y est assis en m\'attendant. Il y a une trace de craie. Il en a toujours partout.' },
    rouleau: { n: 'le rouleau de corde', p: [[0, 835], [125, 835], [140, 915], [0, 925]], at: [150, 965, 'l'], geste: 'crouch', look: 'Quarante mètres de chanvre. Il y a quelque chose qui brille au milieu.', take: async () => { if (await trouve('jeton_ist')) await D('*pose crouch\nUn jeton de laiton. Quelqu\'un a raté une traversée, il y a trente ans. J\'espère qu\'elle ne l\'attendait pas.'); else await D('De la corde. J\'ai déjà un fouet, je ne vais pas me mettre à collectionner.'); }, pensee: { take: 'Fouiller au milieu des cordes', look: 'Regarder le rouleau de corde' } },
    jarres: { n: 'les dames-jeannes', p: [[0, 690], [130, 712], [150, 790], [100, 795], [0, 830]], at: [230, 950, 'l'], look: 'Deux bonbonnes dans leur panier d\'osier. Du vinaigre, du raki, ou de l\'eau de rose. On le saura au premier choc.' },
    kiosque: { n: 'le kiosque', p: [[1510, 270], [1870, 200], [2160, 190], [2160, 700], [1900, 700], [1900, 430], [1800, 440], [1700, 350]], at: [1900, 925, 'b'], look: 'Du marbre, des faïences, un toit en dentelle. On y vendait des billets à des princesses. On y vend des billets à tout le monde, et le toit ne s\'en est pas plaint.' },
    fanal: { n: 'la lanterne', r: [1650, 385, 62, 112], look: 'Encore allumée. L\'employé attend que le soleil soit officiel.' },
    vitres: { n: 'la fenêtre du kiosque', r: [1905, 500, 155, 195], at: [1960, 940, 'b'], look: () => D(F.ist_parti ? 'Dans le reflet, je vois le quai. Une femme, un chapeau, et une place vide entre les deux.' : 'Dans le reflet, je surveille le lecteur de journal. Lui aussi me surveille dans le reflet. Nous échangeons un petit signe de tête.') },
    sac: { n: 'le sac et la caisse', p: [[1940, 890], [2000, 810], [2040, 790], [2160, 780], [2160, 920], [1940, 915]], at: [2010, 960, 'b'], look: 'Des noisettes de Giresun, destination Hambourg. Quelqu\'un fait des réserves.' },
    rue: { n: 'la rue de la tour', p: [[1580, 745], [1680, 740], [1775, 750], [1775, 850], [1690, 850], [1580, 830]], at: [1720, 895, 'r'], look: 'Derrière le kiosque, la rue grimpe jusqu\'à la tour de Galata. Celle du dessin. Elle a un chapeau pointu, elle aussi. Pour le sourire, il faudra attendre.', exit: () => istRue(), pensee: 'Monter à la tour de Galata|Regarder la rue' },
  },
});
async function istVale() {
  await tree('ist_val', [
    { q: 'Où étiez-vous, tout ce temps ?', a: `VAL: À Lisbonne, j'étais derrière la porte. À Paris, dans la cave. À Palerme, dans une caisse, avec des trous.
VAL: J'ai beaucoup voyagé, ces temps-ci. Je n'ai presque rien vu.` },
    { q: 'Qui fabrique ces voix ?', a: `*wait 700
VAL: Un homme très doué. Je crois qu'il ne pensait pas à mal.
C'est ce qu'on dit toujours des hommes très doués.
VAL: Oui. On devrait le dire moins fort.
Vous le connaissez ?
*wait 500
VAL: De moins en moins.` },
    { q: 'J\'ai ouvert votre coffre, à Mozia.', a: `VAL: Ah. Et il... elle a parlé ?
Oui.
VAL: Qu'est-ce qu'elle a dit ?
Vous le savez.
*wait 700
VAL: Oui. Je demandais seulement pour savoir si c'était toujours la même phrase.` },
    { q: '« K. en veut douze. » C\'est votre crayon rouge.', if: () => F.moz_plan, a: () => D(istDit() ? `LEI: J'ai vu le plan, professeur. Mon pavillon. On vous l'a volé, n'est-ce pas ?
*wait 900
VAL: Buvez ce café, Leïla. Il va refroidir.
LEI: C'est celui de Jones.
VAL: Alors que Jones le boive.` : `Je l'ai dit très bas. Il a regardé Leïla avant de me regarder.
VAL: Elle l'a vu ?
Non.
*wait 500
VAL: Merci.
Gardez vos remerciements. C'est la première fois que je lui mens pour vous.`) },
    { q: 'Pourquoi parlez-vous si bas ?', a: `VAL: L'homme au journal. Il a un microphone dans son œillet. Il entend tout, à dix mètres.
Comment le savez-vous ?
VAL: C'est moi qui l'ai réglé.
*wait 600
VAL: Il sifflait. J'ai eu l'imprudence de le lui réparer.` },
    { q: 'Dites-moi tout. Maintenant.', end: 1, a: async () => {
        await D(`VAL: Ici ? Non. Ici, l'air a des oreilles.
*wait 300
SBI: Herr Professor. Es ist Zeit.
VAL: On m'attend. Votre café, Jones. Jusqu'au fond. Il est un peu épais, mais c'est le marc qui dit tout.
*give ist_tasse
*set ist_tendu
C'est la deuxième fois qu'il me parle du marc. Il n'a jamais bu que du thé.
VAL: Leïla... Vous avez bonne mine. Je suis content. C'est tout. Je voulais le dire.
*vers VAL 1165 893
*set ist_mainsvides
*sfx verre
*wait 500
*vers VAL 1600 885`); await istPart('VAL', [[1660, 879], [1700, 806], [1868, 800]]); await D(`*sfx moteur
LEI: Ils l'emmènent ! Jones, ils l'emmènent !`); await istPart('SBI', [[1660, 879], [1700, 806], [1868, 800]], 1); await D(`Derrière le kiosque, un moteur tourne. L'homme au journal court pour rattraper le professeur.
*sfx porte
Vale marchait devant.
*wait 600
Je ne le fais pas remarquer.`); F.ist_parti = 1; } },
  ]);
}
async function istMarc() {
  if (F.ist_adresse) return D('La tasse est vide. Elle a dit ce qu\'elle avait à dire.');
  F.ist_adresse = 1; await D(`Je bois. C'est du sable avec du caractère. Je retourne la tasse sur la soucoupe, et j'attends.
*wait 700
*sfx verre
Dans le marc, je vois un éléphant, ou le Portugal. Mais sous la soucoupe, collé avec du sucre, il y a un rond de papier.
*lose ist_tasse
*give ist_mot
« Telsiz, au Grand Bazar. La treizième heure, à la turque. »
${G.s.room === 'ist_quai' ? 'LEI: Telsiz. Ça veut dire « sans fil ».\nC\'est une adresse ?\nLEI: À Istanbul, une plaisanterie peut très bien avoir une adresse.' : 'Une adresse et une heure.'}
*pts ist_marc 10`);
}
async function istLeila1() {
  if (!F.ist_parti) return D('LEI: Il est vivant, Jones. Allez lui parler. Et desserrez ce poing, on dirait que vous tenez un billet de tombola.');
  await tree('ist_lei1', [
    { q: 'Vous allez bien ?', a: `LEI: Il est vivant. Je vais très bien.
*wait 400
LEI: Il avait deux chaussettes pareilles. Vous avez vu ? Quelqu'un l'habille.` },
    { q: 'Il ne vous a presque pas regardée.', a: `LEI: Il était gêné. Il est toujours gêné. Un jour, il s'est excusé auprès d'un tabouret.
LEI: Quand je l'ai serré, il a retenu son souffle. Comme les gens qui ont mal quelque part.
LEI: Ils l'ont peut-être frappé.
*wait 400
Peut-être.` },
    { q: 'Il faut que je vous montre quelque chose.', if: () => F.moz_plan === 'tu' && !F.ist_tard, keep: 1, a: async () => {
        await D('Le calque de Mozia. Il est dans la doublure de ma veste depuis six jours. Il me gratte.');
        if (await choose(['Lui montrer le plan. Mieux vaut tard.', 'Rien. Ça peut attendre.']) === 1) return D('LEI: Oui ?\nLe soleil. Il est très bien, ce matin.\nLEI: Jones, votre chapeau est bien sur votre tête. Vous pouvez lâcher.');
        F.ist_tard = 1; await D(`*pose reach
C'était autour de la boîte à musique.
*wait 800
LEI: C'est mon pavillon.
LEI: « Excellent. K. en veut douze. »
*wait 700
LEI: Six jours, Jones.
Oui.
LEI: Vous l'avez caché six jours, et ce matin, vous m'avez regardée lui sauter au cou.
*wait 500
Oui.
LEI: Bien. Je vais mettre ça dans une boîte, avec une étiquette. Nous l'ouvrirons quand il sera sauvé.
*pts ist_tard 5`); } },
    { q: 'Ce café sentait la mise en scène.', if: () => !F.ist_adresse, a: 'LEI: Il vous a répété deux fois la même phrase. D\'habitude, il en commence trois et n\'en finit aucune. Retournez cette tasse.' },
    { q: 'On y va.', end: 1 },
  ]);
}
/* il s'en va : il passe derrière un pilier ou sort du cadre, et ne revient pas ; personne ne s'efface à vue */
async function istPart(c, L, vite) { const a = actorOf(c); if (!a) return; if (!presse()) await suit(a, [...route(a, ...L[0]), ...L.slice(1)], { vite }); if (G.tmpActors['_' + c] === a) vanish('_' + c); else a.parti = 1; }
async function istMonte(accompagne) {
  await walkTo(338, 876, 'b', true);
  await walkTo(428, 687, 'b', true);
  if (accompagne) await walkTo(550, 684, 'l', true); // libérer le haut de la passerelle
}
async function istVapeur() {
  if (!F.ist_parti) { await D('Vale est à dix pas de moi, vivant, avec deux cafés. Je ne vais pas prendre le bateau.'); return null; }
  if (!F.ist_adresse) { await D('Traverser, oui. Pour aller où ? La ville a huit cent mille habitants, et Vale ne m\'a laissé qu\'une tasse.'); return null; }
  sfx('sirene');
  const l = actorOf('LEI'), avant = l && { x: l.x, y: l.y, flip: l.flip };
  try {
    if (!presse() && !G.sortieRapide) {
      await Promise.all([istMonte(!!l), l && wait(300).then(() => {
        if (!presse()) return suit(l, [...route(l, 338, 884), [428, 696]], { vite: 1 });
      })]);
    }
    // Leïla reste à bord jusqu'au noir. Un retour immédiat ou le
    // chargement d'une partie ne doit plus subir un rappel différé.
    await fade(1);
  } finally {
    if (l) Object.assign(l, avant);
  }
  F.ist_bazar1 = 1; return 'ist_bazar';
}
async function istRue() {
  if (!F.ist_parti) { await D('Je ne quitte pas Vale des yeux. La dernière fois, ça a duré un mois.'); return null; }
  if (!F.ist_adresse) { await D('La tour de Galata. Tout en haut, des guetteurs surveillent les incendies. On n\'y monte pas sans une bonne raison. Je n\'ai qu\'une tasse de café, et je ne l\'ai pas finie.'); return null; }
  if (!F.ist_poste && !F.ist_tour1 && !F.ist_bazar1) { F.ist_tour1 = 1; await D('Une petite fille a dessiné cette tour, un jour où elle tenait la main de son père. Vale nous a donné rendez-vous juste en dessous.\nLEI: Allez-y, Jones. Je garde le quai. S\'il revient, je ne veux pas qu\'il trouve une place vide.'); }
  return 'ist_tour';
}

/* ================= LE BAZAR ================= */
const istChaud = (id, txt) => () => { F['ist_t_' + id] = 1; return D(txt); };
R('ist_bazar', {
  ch: 11, name: 'Le Grand Bazar, rue des Lampes', bg: 'bg_east1', amb: 'bazar', music: 'istanbul', sc: [780, 335, 1000, 490],
  walk: [[185, 850], [325, 805], [560, 772], [815, 785], [838, 832], [1000, 842], [1960, 872], [2105, 868], [2140, 900], [2140, 1040], [60, 1040], [60, 875]],
  obs: [rond(560, 962, 70, 12)],
  fg: [{ z: 2000, p: [[0, 0], [92, 0], [98, 200], [135, 498], [70, 525], [48, 640], [0, 650]] }, { z: 800, get p() { return IST.porte ? ISTPILIER : [[0, 0], [1, 0], [0, 1]]; } }],   // le pilier, quand on passe derrière lui par la porte de fer
  entry: { def: [420, 830, 'r'], ist_quai: [420, 830, 'r'], ist_citerne: [700, 815, 'r'] },
  first: `Douze minutes de traversée, deux thés. Leïla refait le nœud de sa ceinture à outils. Elle le refait trois fois.
LEI: Quand on l'aura sorti de là, je l'emmène à Tunis. Ma mère lui fera du couscous et l'empêchera de s'excuser.
*wait 400
Soixante rues sous un seul toit, quatre mille boutiques, et un million de façons de dire non.
Rue des Lampes, on vendait des lanternes. Depuis dix ans, on y vend aussi des radios. Les deux font de la lumière et racontent des histoires.
REP: Buyurun. Si c'est pour acheter, c'est non. Si c'est pour réparer, c'est mardi.`,
  actors: {
    rep: { c: 'REP', x: 1800, y: 892, flip: true, manies: [6], talk: () => istNermin(), look: tour('Quarante-cinq ans, les cheveux coupés court, un fer à souder derrière l\'oreille, comme d\'autres un crayon. J\'espère qu\'il est froid.', 'Elle travaille devant son comptoir. Derrière, il n\'y a plus de place pour elle : ce sont les postes qui tiennent la boutique.'), pensee: 'Parler à la réparatrice > Reparler à Nermin|Observer la réparatrice', on: { ist_mot: 'REP: C\'est son écriture. Il écrit mon nom sans faute. Le percepteur n\'y arrive pas.', ist_remontoir: 'REP: Tournez doucement. J\'ai soudé, je n\'ai pas fait un miracle.', ist_diapason: 'REP: Do dièse, très bas. À cette note-là, les verres se rappellent qu\'ils sont du sable.', ist_ordre: () => D(voie('ruse') && F.ist_lettre ? 'REP: Encre violette, ruban usé, le « e » qui saute. Je peux vous faire ça. Demandez-moi ma machine.' : 'REP: « Relève : 11 h 30. » À la minute près. Il n\'est jamais venu à Istanbul, cet homme.'), disque: 'REP: Bronze, douze trous, un treizième mal fait. On dirait un cadran de téléphone pour quelqu\'un qui n\'attend pas de réponse.', boite: 'REP: Une lame cassée. Je peux la refaire.\n*wait 500\nREP: Non. Vous ne voulez pas que je la refasse. Ça se voit.', ist_lettre: 'REP: Je ne lis pas le courrier des clients. Je lis leurs lampes, ça suffit.', '*': 'REP: Ça ne se branche pas. Ça ne m\'intéresse pas.' } },
    lei: { c: 'LEI', x: 1050, y: 888, manies: [7], if: () => !F.ist_entre, talk: () => istLeila2(), look: () => D(F.ist_poste ? 'Elle a démonté le pavillon, et elle le remonte. Elle fait ça comme on relit une lettre.' : 'Elle regarde les postes comme d\'autres regardent des gâteaux.'), pensee: 'Parler à Leïla|Regarder Leïla', on: { ist_lettre: 'Non. C\'est à lui de le dire. Je me le répète depuis la tour, et ça sonne presque juste.', ist_rouleau: 'LEI: Un ruban bleu. C\'est à qui ?\nJe ne sais pas encore comment répondre.', ist_diapason: 'LEI: Un do dièse très grave. Avec ça dans une salle fermée, vous faites tomber un plafond, ou un gouvernement.', ist_mot: 'LEI: Treize heures, à la turque. Demandez à la dame. Moi, je suis tunisienne, j\'ai déjà assez de mal avec l\'heure de Paris.', '*': 'LEI: Montrez-le plutôt à Nermin. Elle a des outils que je n\'ai vus que dans des catalogues.' } },
    assomme: gardeInerte({ n: 'le garde de la ruelle', x: 613, y: 983,
      pri: .18,  // couché devant le banc, il masque le bas du plateau de thé
      if: () => F.ist_entre && F.ist_assomme, pensee: 'Vérifier que le garde respire' }),
    sbi: { c: 'SBI', x: 690, y: 800, if: () => !F.ist_entre, talk: () => D(`SBI: Halt. Geschlossen. Arbeiten.
Fermé pour travaux. Un dimanche ?
*geste SBI 6
SBI: ... Arbeiten.
Le dimanche est férié, ici, depuis quatre ans. Le bazar fait une exception, comme tous les dimanches. Mais des maçons, personne n'y croira. ${voie('action') ? 'Et aucun maçon n\'a une clé grosse comme ça à la ceinture.' : 'Il n\'a même pas de seau.'}
*set ist_garde`), look: 'Un homme en gris, planté sous l\'arche, au milieu du passage. Les clients le contournent. Une vieille dame lui a demandé le prix.', pensee: 'Parler à l\'homme en gris > Insister auprès du garde|Observer le garde', on: { ist_faux: () => istRuse(), fouet: () => voie('action') ? istRuelle() : D('Un coup de fouet sous une voûte, devant quatre mille boutiques ? On me le vendrait avant qu\'il retombe.'), ist_ordre: 'Lui rendre son propre ordre ? Il le connaît par cœur. Il lui en faudrait un neuf.', '*': 'SBI: Nein.' } },
  },
  props: {
    creuse: { img: 'pr_ist_creuse', x: 1537, y: 634, h: 116, z: -2, ombre: 0, if: () => F.ist_poste },   // la cathédrale, ouverte et vidée
    cornet: { img: 'pr_ist_cornet', x: 1130, y: 640, h: 62, z: -1, ombre: 0, if: () => F.ist_poste, n: 'le pavillon de cuivre', at: [1165, 868, 'b'], look: 'Un petit pavillon à double paroi, sorti du ventre d\'une radio. Leïla l\'a posé sur un mouchoir propre.', pensee: 'Regarder le pavillon de cuivre' },
    the: { img: 'pr_ist_the', x: 560, y: 975, h: 160, n: 'le plateau de thé', at: [660, 985, 'l'], look: 'Une théière à deux étages et quatre verres. Un gamin les remplit toutes les dix minutes, sans qu\'on lui demande rien. C\'est le réseau le plus sûr du pays.', use: tour('Brûlant, noir, sucré. Je dis merci. Un autre verre arrive.', 'Je dis non merci. Un autre verre arrive.', 'Je pose la cuillère en travers du verre. On m\'a dit que ça voulait dire « assez ». Un autre verre arrive, avec une cuillère.'), pensee: { use: 'Boire un verre de thé > Refuser poliment > Trouver comment arrêter le thé', look: 'Regarder le plateau de thé' } },
    plateau: { img: 'pr_ist_plateau', x: 905, y: 828, h: 118, if: () => !F.ist_assomme }, plateau2: { img: 'pr_ist_plateau2', x: 806, y: 912, h: 42, if: () => F.ist_assomme },   // le grand plateau de cuivre, posé contre le pilier, puis tombé
    porte: { img: 'pr_ist_porte', get x() { return 928 - 164 * IST.porte; }, y: 771, h: 363, ombre: 0, if: () => IST.porte > .03 },   // le battant de la porte de fer, ouvert dans la ruelle
    calendrier: { img: 'pr_ist_calendrier', x: 940, y: 610, get z() { return IST.porte ? 801 : 610; }, h: 92, n: 'le calendrier à effeuiller', at: [930, 870, 'b'], look: () => D(`Une feuille par jour. « Dimanche 2 juillet. Hier, le soleil s'est couché à 19 h 40. Aujourd'hui, à 19 h 40 aussi. »
Au dos de la feuille d'hier, il y a une recette d'aubergines, un proverbe et l'heure des vapeurs.
*set ist_couche`), take: 'Arracher le jour ? Ça porterait malheur. Et j\'ai déjà un ennemi qui vend celui de demain.', pensee: { take: 'Arracher la feuille du jour', look: 'Lire la feuille du jour > Relire l\'heure du coucher du soleil' } },
  },
  hs: {
    ruelle: { n: 'la ruelle, sous l\'arche', p: [[600, 480], [700, 420], [820, 400], [835, 480], [815, 700], [700, 690], [610, 700]], at: [770, 805, 'b'], look: 'La ruelle descend vers Sainte-Sophie. Au bout, une porte de fer. Derrière la porte, un escalier. Sous l\'escalier, la plus grande citerne de Byzance. Et devant tout ça, un homme en gris.', exit: () => istRuelle(), pensee: 'Aller vers la citerne|Regarder où mène la ruelle' },
    port: { n: 'le passage vers le port', p: [[315, 500], [450, 440], [560, 480], [560, 700], [320, 725]], at: [400, 822, 'b'], look: 'Le passage qui redescend au vapeur. On le reconnaît à l\'odeur : cannelle, cuir, puis poisson.', exit: 'ist_quai', pensee: 'Redescendre au vapeur|Regarder le passage' },
    tapis: { n: 'les tapis', p: [[0, 0], [92, 0], [135, 498], [0, 640]], look: tour('Des tapis de Konya. Le marchand m\'en a déroulé un, par amitié. Il en a déroulé quarante autres, par amitié aussi.', 'Il me jure que celui-ci vole. Je lui demande jusqu\'où. Il me répond : jusque chez vous, si vous payez le port.') },
    aiguieres: { n: 'les aiguières', p: [[95, 640], [120, 540], [190, 485], [270, 540], [280, 640]], at: [260, 872, 'b'], look: 'Du laiton martelé. Celle du milieu a l\'air d\'attendre qu\'on la frotte. J\'ai arrêté de frotter les choses pour voir.' },
    plateau: { n: 'le grand plateau', p: [[25, 745], [90, 678], [160, 745], [100, 818], [35, 800]], at: [170, 885, 'l'], look: 'Un plateau de cuivre, large comme une roue. En cas de dispute, ça ferait un gong. Ou un bouclier. Ou les deux.' },
    arche: { n: 'l\'arche rayée', p: [[260, 300], [330, 160], [520, 50], [720, 90], [830, 260], [810, 300], [700, 160], [520, 130], [380, 200], [320, 320]], look: 'Des pierres rouges, des pierres blanches. Le bazar a brûlé si souvent qu\'on a cessé de compter. On l\'a toujours reconstruit un peu trop petit.' },
    mosquee: { n: 'la mosquée, au fond', p: [[610, 330], [700, 270], [800, 300], [810, 390], [720, 440], [620, 400]], look: 'La coupole bleue dans le jour, au bout du couloir. On dirait un tableau qu\'un marchand aurait accroché là pour faire vendre.' },
    vitrail: { n: 'la fenêtre ajourée', p: [[100, 0], [200, 60], [195, 180], [105, 130]], look: 'Du plâtre découpé et du verre. Le soleil entre en petits morceaux. Les marchands de tissu adorent : ça cache les défauts.' },
    faience: { n: 'le pilier de faïence', p: [[885, 350], [995, 350], [995, 475], [885, 475]], look: 'Des carreaux d\'Iznik. Le rouge est en relief, on n\'a jamais su le refaire. Un secret perdu, et pour une fois, je n\'y suis pour rien.' },
    auvent: { n: 'l\'auvent rouge', p: [[930, 220], [1060, 130], [1920, 30], [1920, 180], [1500, 230], [940, 270]], look: 'Du velours à franges, au-dessus de dix radios. Elle l\'a racheté à un théâtre de marionnettes. Le public a changé, pas le métier.' },
    lampes: { n: 'les lampes de verre', p: [[1950, 180], [2010, 60], [2085, 180], [2030, 290], [1970, 270]], look: 'La vieille marchandise de la rue. Une bougie, du cuivre percé, et des étoiles partout. Aucune panne en trois siècles.' },
    persiennes: { n: 'le gros poste à persiennes', r: [1180, 562, 138, 70], at: [1250, 868, 'b'], look: 'Un poste allemand à persiennes. Il capte tout. C\'est à peu près ce qu\'on lui reproche.', use: istChaud('pers', 'Tiède au dos, brûlant sur le dessus. Cinq lampes, peut-être six. Celui-là travaille.'), pensee: { use: 'Poser la main sur ce poste', look: 'Regarder le gros poste' } },
    petit: { n: 'le petit poste en ogive', r: [1370, 562, 70, 70], at: [1405, 870, 'b'], look: 'Haut comme une cafetière. Il a appartenu à un imam sourd. Il l\'écoutait avec les genoux.', use: istChaud('petit', 'Chaud, et un léger tremblement. Il a un condensateur qui vieillit. Moi aussi.'), pensee: { use: 'Poser la main sur ce poste', look: 'Regarder le petit poste' } },
    cathedrale: { n: 'la cathédrale', p: [[1478, 632], [1478, 550], [1510, 516], [1560, 516], [1592, 550], [1592, 632]], at: [1536, 874, 'b'], look: () => D(F.ist_poste ? 'Ouverte, vidée. Il reste une ogive de noyer et une petite ampoule. On dirait une église après la vente.' : 'Un poste américain en forme de cathédrale. Le cadran luit doucement. C\'est le plus beau de la boutique, et personne ne l\'a acheté.'), use: () => F.ist_poste ? D('Froide, et vide. Le mensonge est au bout du comptoir, devant Leïla.') : istChaud('cath', 'Elle brille comme les autres.\n*wait 400\nElle est froide. Le bois, le dos, le dessus : froid. Une radio qui parle avec des lampes froides, ça n\'existe pas.\n*set ist_froid')(), pensee: { use: 'Poser la main sur la cathédrale', look: 'Regarder la cathédrale' } },
    rond: { n: 'le poste rond', p: [[1630, 632], [1630, 580], [1677, 556], [1724, 580], [1724, 632]], at: [1677, 878, 'b'], look: 'Un poste anglais, arrondi comme un chapeau melon. Il ne grésille jamais. Il toussote.', use: istChaud('rond', 'Chaud. On cuirait un œuf dessus. Il y a d\'ailleurs une trace d\'œuf.'), pensee: { use: 'Poser la main sur ce poste', look: 'Regarder le poste rond' } },
    haut: { n: 'le poste du haut', p: [[1808, 384], [1808, 345], [1865, 326], [1920, 345], [1920, 384]], at: [1935, 880, 'b'], look: 'Le poste de vitrine, à vingt-huit livres. Il y a une étiquette « Réservé » dessus depuis 1936.', use: istChaud('haut', 'Je me hisse sur la pointe des pieds. Chaud. Et poussiéreux. Il est réservé à la poussière.'), pensee: { use: 'Toucher le poste du haut', look: 'Regarder le poste du haut' } },
    comptoir: { n: 'le comptoir', p: [[1000, 630], [1340, 630], [1340, 830], [1000, 815]], at: [1120, 862, 'b'], look: () => D((F.ist_lettre || F.ist_ordrevu) && voie('ruse') ? 'Dessous, une machine à écrire. Le clavier est tout neuf : il a dix ans, comme l\'alphabet.' : 'Du noyer, des tiroirs, des ogives sculptées. On y vendait des parfums. Quand il fait chaud, les condensateurs sentent la violette.') },
  },
});
async function istNermin() {
  await tree('ist_rep', [
    { q: 'Je cherche Telsiz.', a: `REP: C'est moi. Nermin Telsiz.
« Sans fil. » C'est un nom de métier ?
REP: Il y a cinq ans, la loi a obligé tout le monde à choisir un nom de famille. Mon voisin a choisi « Lion ». Son frère s'est fâché, il a choisi « Vrai Lion ».
REP: Moi, j'ai choisi ce que je faisais. Au moins, on ne sera pas déçu.` },
    { q: 'Un professeur anglais m\'envoie.', a: `REP: Connais pas.
Cheveux blancs, lunettes, il s'excuse.
REP: Ah. Monsieur Rose.
*wait 500
REP: Client depuis trois ans. Il paie d'avance, il s'excuse d'avance.
Il s'est présenté comme ça ?
REP: J'ai demandé un nom, pour la facture. Il a regardé ailleurs. Puis il a dit : Rose.
LEI: C'est le nom de sa fille.
REP: Je me disais aussi. Il ne se retournait jamais quand je l'appelais.
*set ist_client` },
    { q: 'Que fait-il ici, votre monsieur Rose ?', if: () => F.ist_client, a: `REP: Vous d'abord. Tout le monde entre ici en disant qu'il s'y connaît.
REP: J'ai cinq postes allumés dans cette boutique. Il y en a un qui ment. Dites-moi lequel.
Je peux les écouter ?
REP: Non. Le menteur parle très bien. C'est même à ça qu'on le reconnaît.
*set ist_examen` },
    { q: 'Je sais lequel ment.', if: () => F.ist_examen && !F.ist_poste, keep: 1, a: () => istExamen() },
    { q: 'Où habite-t-il ?', if: () => F.ist_poste, a: () => D(`${G.s.seen['room:ist_tour'] ? 'REP: Dans la tour de Galata, sous les guetteurs du feu.\nJ\'en viens. Il y a une horloge, deux chaises, et un trou de clé.\nREP: La clé, c\'est moi qui l\'ai. Il me l\'a donnée à ressouder.' : 'REP: Il loue un étage dans la tour de Galata, sous les guetteurs du feu. Il y a une horloge. Il m\'a donné la clé à ressouder.'}
REP: Elle est prête depuis mardi. Il ne vient plus. Vous la lui portez ?
*give ist_remontoir
REP: Et dites-lui que la treizième bobine est offerte. Je n'aime pas les comptes qui tombent mal.
*pts ist_remontoir 5`) },
    { q: 'Qu\'est-ce que « la treizième heure, à la turque » ?', if: () => F.ist_adresse, a: `REP: Vous avez une montre ?
Oui.
REP: Elle est à l'heure du gouvernement. Minuit, midi, comme à Paris. C'est la loi depuis 1926.
REP: Avant, la journée finissait au coucher du soleil. À ce moment-là, tout le monde mettait sa montre à douze heures. Tous les soirs. Une heure après, il était une heure.
Et dès qu'on arrivait à douze, on recommençait.
REP: Voilà. Deux tours par jour. Ma grand-mère compte encore comme ça. Elle n'a jamais raté un bateau, ni pardonné à un ministre.
Donc, treize heures du gouvernement...
REP: Ça dépend du soleil d'hier soir. J'ai un calendrier, sur le pilier. Et vous avez des doigts.
*set ist_alaturka` },
    { q: 'Où avez-vous appris la radio ?', a: `REP: En 1928, on a changé d'alphabet. En deux mois. J'étais institutrice. Un vendredi, je savais lire. Le lundi, j'étais au niveau de mes élèves.
REP: J'ai pleuré, puis j'ai ouvert un livre d'électricité. Les mots avaient changé. Les schémas, non.
*wait 400
REP: Je me suis dit : voilà des gens sérieux.` },
    { q: 'C\'est beau, ces bobines. On dirait du tissage.', if: () => F.ist_poste, a: `REP: C'est du tissage. Quatre mille tours de fil, sans un nœud. J'ai lu un conte, petite : une guilde de tisserands, qui travaillait avec des notes à la place du fil.
Et ça finissait comment ?
REP: Quelqu'un tirait sur le mauvais.` },
    { q: 'Le vapeur, il y a un abonnement ?', a: `REP: Oui. N'en prenez pas.
C'est cher ?
REP: C'est donné. Mais pour l'arrêter, il faut une lettre. La lettre doit être déposée en personne, au bureau de l'autre rive, un jour où le bureau est ouvert.
REP: Mon mari est mort en 1934. Il a encore sa carte.` },
    { q: 'Vous avez une machine à écrire ?', if: () => (F.ist_lettre || has('ist_ordre')) && voie('ruse') && !has('ist_faux') && !F.ist_entre, keep: 1, a: () => istFaux() },
    { q: 'Comment entrer dans la citerne sans passer par la porte ?', if: () => (F.ist_lettre || F.ist_ordrevu && !F.ist_puits) && voie('equipe') && !F.ist_entre, keep: 1, a: () => istPuits() },
    { q: 'Le garde, dans la ruelle. Il est solide ?', if: () => F.ist_lettre && voie('action') && !F.ist_entre, a: `REP: Il a cassé un tabouret en s'asseyant. Il a payé le tabouret. En pièces de un.
REP: Si vous tombez, tombez à gauche. À droite, c'est de la faïence.` },
    { q: 'Je vous laisse à vos lampes.', end: 1 },
  ]);
}
async function istExamen() {
  const i = await choose(['Le gros, à persiennes.', 'La cathédrale.', 'Le rond.', 'Je continue à chercher.']);
  if (i === 3) return D('REP: Prenez votre temps. Il ment depuis mardi, il n\'est pas pressé.');
  if (i !== 1) return D(`REP: ${i ? 'Il est anglais. Il ne ment pas, il omet.' : 'Il est bruyant, pas menteur. On confond souvent.'} Recommencez.\nLes lampes d'une vraie radio chauffent. Je devrais y mettre la main.`);
  if (!F.ist_froid) return D('REP: Pourquoi ?\nIl est trop beau.\nREP: Vous avez deviné. Ici, on ne devine pas, on mesure. Avec la main, par exemple.');
  await D(`REP: Pourquoi ?
Il est allumé, et il est froid.
*wait 400
REP: Bien. Venez.
*walk 1370 906 r
*vers REP 1668 888
*gros 1500 600 1.7 700
*sfx bois
*bouge cornet 482 0 1
*set ist_poste
Elle retourne la cathédrale. Pas une lampe, pas un fil d'antenne. Une ampoule derrière le cadran, un mouvement d'horlogerie, un cylindre. Et un cornet de cuivre à double paroi, serré là-dedans comme un poing dans une poche.
*sfx metal
*bouge cornet 0 0 800
*large
*geste LEI 5`);
  if (!istDit() && !istTard()) await D(`LEI: C'est mon pavillon.
*wait 700
LEI: Il n'y avait qu'un seul plan. Chez Vale.
*wait 500
LEI: Jones ? Pourquoi touchez-vous votre chapeau ?
*pose chapeau
Ma main y était déjà. Elle a des habitudes que je ne contrôle pas.
LEI: Nous en reparlerons.
*set ist_doute`);
  else await D(`LEI: Mon pavillon.
*wait 500
Elle passe le doigt sur la soudure, tout doucement.
LEI: Sur le papier, je pouvais encore croire qu'ils ne savaient pas le construire.
LEI: Ils l'ont très bien fait. C'est ça qui me met hors de moi.`);
  await D(`REP: Votre pavillon ? Alors nous sommes deux. Les bobines sont de moi.
REP: Il m'en a commandé douze, pour la fête de la Marine. Celui-ci est le treizième, il me sert de témoin. Livraison vendredi, porte de la citerne.
LEI: Et qu'est-ce qu'il dit, ce cylindre ?
*sfx declic
*sfx radio
RAD: « Ici Radio-Ankara. Le gouvernement porte à la connaissance de la population... »
*sfx declic
REP: Ça s'arrête là. Je connais le speaker, c'est mon cousin. Mardi, le jour où on l'a gravé, il se faisait arracher une dent.
*wait 500
LEI: Douze bouches, sous la ville. Et mon pavillon pour qu'on les croie.
${G.s.seen['room:ist_tour'] ? 'LEI: Qu\'est-ce qu\'il y avait, chez lui ?\n*wait 400\nDeux chaises. Et une horloge arrêtée.\nLEI: Alors allez la remonter. Moi, je reste. Je veux savoir comment ils l\'ont accordé.' : 'LEI: Allez voir chez lui, Jones. Moi, je reste. Je veux savoir comment ils l\'ont accordé.'}
*pts ist_poste 15`);
}
async function istLeila2() {
  await tree('ist_lei2', [
    { q: 'Votre avis sur la patronne ?', a: 'LEI: Elle m\'a prêté son fer à souder sans que je demande. J\'ai connu des mariages moins intimes.' },
    { q: 'Que voyez-vous, dans ce pavillon ?', if: () => F.ist_poste, a: `LEI: Du travail soigné. La courbure est la mienne, au millimètre. Mais il est accordé trop bas.
LEI: Je l'avais fait pour des voix de mères. Celui-ci est fait pour une cloche.
Une cloche qui sonnerait quand ?
LEI: Après le douzième coup, j'imagine. Quand tout le monde s'est tu pour compter.` },
    { q: 'Et si Vale n\'était pas prisonnier ?', if: () => F.ist_poste, a: () => D(F.ist_sait ? `LEI: Pourquoi me demandez-vous ça ?
*wait 700
Pour rien. J'aime faire le tour des hypothèses.
LEI: Faites-le sans moi. Celle-là, je n'y entre pas.` : `LEI: Il les suit parce qu'ils ont quelque chose sur lui. Un homme qui s'excuse auprès des tabourets ne vend pas des naufrages.
LEI: J'ai travaillé quatorze mois à côté de lui. On ne peut pas se tromper à ce point sur quelqu'un.
*wait 500
Elle ne me l'a pas demandé. Elle me l'a dit. Ce n'est pas tout à fait pareil.`) },
    { q: 'Il sera dans la citerne, à onze heures et demie.', if: () => F.ist_lettre, a: `LEI: Il vous l'a écrit ? Il est seul ? Il va bien ?
Il veut nous parler.
*wait 400
LEI: Vous avez la tête d'un homme qui porte un vase, Jones. Qu'est-ce qu'il y avait, dans cette tour ?
*wait 600
Une horloge, et deux chaises.
LEI: D'accord. Ne me dites rien. Mais marchez devant, que je voie où vous mettez les pieds.
*set ist_vase` },
    { q: 'Je reviens.', end: 1 },
  ]);
}

/* ================= LA TOUR ================= */
R('ist_tour', {
  ch: 11, name: 'La tour de Galata', bg: 'bg_east3', amb: 'vent', music: 'mystere', sc: [810, 270, 1000, 432],
  walk: [[348, 855], [402, 815], [690, 808], [832, 812], [1280, 808], [1400, 806], [1690, 818], [1835, 842], [1925, 878], [2100, 926], [2130, 960], [2130, 1040], [6, 1040], [6, 984], [150, 952], [182, 942], [192, 905], [342, 892]],
  obs: [rond(1010, 902, 150, 15)],
  fg: [{ z: 930, p: [[1905, 642], [1960, 600], [2130, 600], [2160, 640], [2160, 930], [2135, 928], [2132, 720], [1970, 716], [1968, 868], [1936, 870], [1940, 712], [1906, 706]] }],
  entry: { def: [30, 1012, 'r'], ist_quai: [30, 1012, 'r'] },
  first: () => D(`*walk 430 930 r
Cent quarante-trois marches. ${F.ist_poste ? 'J\'ai demandé monsieur Rose aux guetteurs d\'incendie. Ils m\'ont indiqué l\'étage sans lever les yeux.' : 'J\'ai décrit Vale aux guetteurs d\'incendie. Pour eux, c\'est « monsieur Rose ». Il occupe l\'étage juste au-dessous du leur.'}
*wait 400
Il n'y a personne. Il y a une horloge grande comme un moulin, commandée par un sultan qui n'a jamais payé. Elle est arrêtée.
Et au milieu de la pièce, deux chaises face à face. Une grande et une petite.`),
  props: {
    chaises: { img: 'pr_ist_chaise', x: 1010, y: 915, h: 205, n: 'les deux chaises', at: [1200, 915, 'l'], look: tour(`La petite chaise est bleue. Dessus, on a posé un cornet de cuivre, juste à la hauteur d'une bouche d'enfant.
La grande est en face. Le bois du siège est creusé. Quelqu'un s'est assis ici bien des soirs, et a parlé avec un cornet.
*wait 700
Ou l'a écouté.`, 'Il y a une couverture pliée sur la grande chaise. On reste longtemps, quand on attend la réponse d\'un cornet.'), use: 'M\'asseoir en face ? Non. Cette place est prise. Même quand il n\'y a personne.', pensee: { use: 'M\'asseoir en face du cornet', look: 'Regarder les deux chaises > Les regarder encore' } },
    voix: { img: 'pr_ist_voix', x: 1340, y: 818, h: 239, n: 'le meuble à tiroirs', at: [1430, 850, 'l'], look: () => istTiroirs(), open: () => istTiroirs(), pensee: { open: 'Ouvrir les tiroirs > Ouvrir un autre tiroir', look: 'Lire les étiquettes des tiroirs > Relire les étiquettes' } },
    cadrans: { img: 'pr_ist_cadrans', x: 1850, y: 776, h: 96, if: () => !F.ist_horloge, n: 'les deux cadrans', at: [1745, 850, 'r'], look: () => D('Deux petits cadrans, côte à côte. À droite, l\'heure du gouvernement, bloquée sur une heure de l\'après-midi : treize heures. À gauche, un cadran avec un croissant, et des aiguilles qui pendent. Entre les deux, un trou de clé.'), use: () => istHorloge(), on: { ist_remontoir: () => istHorloge(1), ist_mot: '« La treizième heure, à la turque. » Le cadran de droite y est déjà. C\'est celui de gauche qui attend.' }, pensee: { use: 'Régler les deux cadrans', look: 'Examiner les deux cadrans' } },
    cadrans2: { img: 'pr_ist_cadrans2', x: 1850, y: 776, h: 96, if: () => F.ist_horloge, n: 'les deux cadrans', at: [1745, 850, 'r'], look: 'Treize heures à droite, cinq heures vingt à gauche. Les deux ont raison. Il suffisait de demander à chacun d\'où il compte.', use: () => istHorloge(), pensee: { use: 'Régler les deux cadrans', look: 'Examiner les deux cadrans' } },
  },
  hs: {
    escalier: { n: 'l\'escalier de la tour', p: [[0, 950], [62, 950], [62, 1080], [0, 1080]], at: [30, 1012, 'l'], exit: 'ist_quai', look: 'Il tourne dans l\'épaisseur du mur, derrière les caisses. Cent quarante-trois marches, et la dernière est plus haute que les autres. Exprès, disent les guetteurs.', son: 'pas', pensee: 'Redescendre de la tour|Regarder l\'escalier' },
    roue: { n: 'la grande roue', p: [[0, 0], [470, 0], [440, 120], [330, 260], [200, 335], [0, 340]], look: 'Trois tonnes de bronze. Une dent marque une heure. Il faudrait un sultan pour la remonter, et il n\'y en a plus depuis dix-sept ans.' },
    plafond: { n: 'la roue du plafond', p: [[940, 0], [1900, 0], [1780, 110], [1560, 155], [1400, 160], [1160, 120], [1020, 60]], look: 'Elle comptait les lunes. Le sculpteur a gravé une petite étoile sur chaque dent, là où personne ne monte. J\'aime les gens qui travaillent pour le plafond.' },
    chaudiere: { n: 'la chaudière', p: [[35, 590], [70, 540], [130, 525], [225, 580], [238, 645], [175, 660], [60, 640]], look: 'Froide. Une horloge à vapeur. L\'ingénieur était anglais, on le sent : elle devait donner l\'heure et le thé.' },
    drap: { n: 'le drap rouge', p: [[0, 645], [80, 635], [140, 665], [70, 760], [65, 855], [35, 830]], at: [200, 960, 'l'], look: 'Il couvrait les deux chaises. On l\'a retiré ce matin. Vale voulait que je les voie. Il n\'a pas eu le courage de laisser un mot dessus.' },
    coffre: { n: 'le coffre de bois', p: [[175, 760], [205, 742], [338, 748], [340, 860], [190, 885], [178, 870]], at: [290, 910, 'l'], look: 'Un coffre de marine. Pas fermé.', open: async () => { if (await trouve('aiguille_ist')) await D('*pose crouch\nDu fil, des chiffons, une poulie toute seule. Elle attend sûrement quelqu\'un.\nEt une aiguille d\'horloge, longue comme le bras, avec un croissant au bout. On l\'a emballée dans du papier de soie.'); else await D('Du fil, des chiffons, une poulie. Et au fond, deux assiettes. Une seule est ébréchée. L\'autre n\'a jamais servi.'); }, pensee: { open: 'Fouiller le coffre > Fouiller jusqu\'au fond', look: 'Regarder le coffre' } },
    corde: { n: 'la corde', p: [[0, 875], [60, 868], [160, 910], [150, 945], [0, 948]], look: 'De quoi descendre par la fenêtre en cas de besoin. Elle a encore l\'étiquette. Il y a pensé, et il est resté.' },
    baie1: { n: 'la première arche', p: [[405, 420], [540, 225], [665, 380], [690, 640], [405, 640]], look: 'La mosquée bleue et ses six minarets. À la construction, on a crié au scandale : La Mecque en avait six aussi. Le sultan a offert un septième à La Mecque. On ne se dispute plus comme ça.' },
    baie2: { n: 'le Bosphore', p: [[850, 480], [1240, 540], [1280, 580], [1280, 640], [850, 640]], look: 'L\'Europe à gauche, l\'Asie en face, et un seul couloir entre les deux. Onze navires attendent leur pilote. Vus d\'ici, on dirait des gens polis devant une porte.' },
    ville: { n: 'le vieux palais', p: [[985, 540], [1160, 440], [1280, 450], [1280, 575], [1000, 575]], look: 'Le palais de Topkapi. Quatre cents ans de sultans, de cuisines et de secrets. Aujourd\'hui, c\'est un musée, et le gardien raconte tout.' },
    baie3: { n: 'Sainte-Sophie, dans la troisième arche', p: [[1415, 400], [1500, 380], [1690, 370], [1700, 640], [1410, 640]], look: 'Elle est posée au-dessus de ses citernes comme un bateau sur une mer noire. C\'est là-dessous que tout se passe.' },
    lanterne: { n: 'la lanterne', r: [702, 110, 92, 205], look: 'Allumée en plein jour. Il travaille ici la nuit, et le matin, il oublie. Ou alors quelqu\'un avait peur du noir.' },
    sphere: { n: 'la sphère armillaire', p: [[1690, 555], [1760, 465], [1845, 540], [1840, 600], [1790, 690], [1740, 690]], at: [1730, 850, 'b'], look: 'La terre au centre, le soleil qui tourne autour. Elle s\'est trompée, mais elle est si bien faite que personne n\'a eu le cœur de le lui dire.', use: 'Je la fais tourner. Tout l\'univers grince.', pensee: { use: 'Faire tourner l\'univers', look: 'Regarder la sphère' } },
    cloche: { n: 'le mécanisme sous sa cloche', p: [[1845, 330], [1925, 245], [1990, 330], [1985, 560], [1850, 560]], at: [1850, 870, 'b'], look: 'Le cerveau de la grande horloge, sous une cloche de verre. Il est relié à tout. Il attend qu\'on lui dise l\'heure.' },
    bureau: { n: 'le bureau', p: [[1910, 650], [2160, 640], [2160, 712], [1912, 700]], at: [1985, 935, 'b'], look: () => D(has('ist_ordre') || F.ist_ordrevu ? 'Des tasses, de la craie, une photo retournée. Un bureau de professeur. C\'est ce qui me serre le cœur : c\'est un vrai bureau de professeur.' : 'De la craie, des tasses à thé vides, une photo retournée. Et une feuille tapée à la machine, toute seule au milieu, comme si elle sentait mauvais.'), take: async () => { if (F.ist_ordrevu) return D('Le reste est à lui. Je n\'ai pas envie de le lire.'); F.ist_ordrevu = 1; await D(`*sfx papier
*give ist_ordre
Un ordre de service. « Citerne. Douze pavillons en place. Relève de la garde : 11 h 30. Midi, après les douze coups de Radio-Ankara : le treizième. Ensuite, l'annonce. »
Signé K., à l'encre violette. Kessler dirige le destin avec un stylo de fantaisie.
*pts ist_ordre 5`); }, pensee: { take: 'Prendre la feuille sur le bureau', look: 'Regarder le bureau' } },
    photo: { n: 'la photo, sous le rouleau', r: [2060, 612, 60, 32], pri: 2, at: [2050, 948, 'b'], look: async () => { F.ist_photo = 1; await D('*sfx papier\nUne petite fille sur une barque noire, les pieds dans l\'eau, la bouche grande ouverte. Elle est en train de crier quelque chose à la lagune.\n*wait 500\nDerrière : « Mozia, août 1931. Elle compte les ronds. » L\'encre a coulé, à un endroit.\n*wait 500\nIl n\'y a pas de photo plus récente.'); }, pensee: 'Retourner la photo > Regarder encore la photo' },
  },
});
async function istTiroirs() {
  if (F.ist_sait) return D(istSuite('ist_tir', ['« Chien, nuit. » « Chien, inquiet. » Trois semaines de travail, d\'après le carnet. Il a dû être très fier.', '« Foule, joie. » « Foule, colère. » C\'est la même foule. Il a seulement changé la hauteur.', '« J., doute. » Mon deuxième tiroir. Il est vide aussi. Je ne savais pas que j\'en avais assez pour remplir un tiroir.']));
  await D(`Vingt-sept tiroirs. Dans chaque tiroir, des cylindres de cire. Sur chaque tiroir, une étiquette.
« Ténor, tristesse. » « Ministre, assurance. » « Vieille dame, vapeur. » « Coup de feu, tramway. »
*wait 700
« L. M., appel. » « L. M., rire. »
*wait 500
Leïla. Des mois de téléphone, rangés par humeur.
*wait 800
Une écriture ronde, pressée, avec des r comme des petites cannes. Elle corrige mes fautes de latin depuis quinze ans.
*wait 900
*pose shrug
Je cherchais la cachette d'un prisonnier. Je suis dans l'atelier du faussaire.
*pose
*wait 700
Le dernier tiroir porte mon initiale. « J., autorité. » Il est vide. Il y a un bon de sortie : « Prêté le 28 juin. K. »
On m'a emprunté.
*wait 500
*face l
*pose assis_sol
*wait 500
Je m'assois par terre. Il y a deux chaises, mais je m'assois par terre.
*wait 1200
*pose assis_sol
*wait 900
*set ist_sait
*pts ist_sait 15`);
}
/* une réplique différente à chaque fois, sans dépendre de l'objet */
const istSuite = (f, L) => { const i = F[f] || 0; F[f] = (i + 1) % L.length; return L[i]; };
async function istHorloge(cle) {
  if (F.ist_horloge) return D('Elle a donné ce qu\'elle gardait. Je lui laisse l\'heure.');
  if (!cle && !has('ist_remontoir')) return D(F.ist_poste ? 'Il manque la clé. Nermin en a une, toute neuve, qui attend son client.' : tourOnce('ist_sanscle', 'Un trou de clé, et pas de clé. Au bord, une goutte de soudure fraîche. Quelqu\'un l\'a cassée, et l\'a donnée à réparer. Il doit y avoir un spécialiste, dans cette ville.', 'Il manque la clé. Elle est chez quelqu\'un qui sait souder.'));
  if (!F.ist_remonte) { F.ist_remonte = 1; await D(`*gros 1810 690 1.8 700
*pose reach
*sfx mecanisme
La clé de Nermin entre d'un coup. Six tours. Sous la cloche de verre, quelque chose se réveille et se met à compter.
À droite, treize heures. À gauche, les aiguilles sont libres. Le mot de Vale dit : « La treizième heure, à la turque. »
*large`); }
  const ok = await essai('roues', { titre: 'Le cadran au croissant', aide: 'À droite, il est treize heures. Quelle heure est-il, au même moment, pour quelqu\'un qui compte depuis le coucher du soleil ?', roues: [['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], ['00', '10', '20', '30', '40', '50']], cible: ['5', '20'], depart: [11, 0], noms: ['heures', 'minutes'], non: 'Le mécanisme compte, hésite, et revient à zéro. Ce n\'est pas la bonne heure, ou pas le bon soleil.' });
  if (!ok) return D(F.ist_alaturka ? (F.ist_couche ? 'Douze heures quand le soleil se couche. Il s\'est couché à 19 h 40. De là, j\'avance jusqu\'à treize heures, et je recommence à un quand je passe douze.' : 'Il me manque l\'heure du coucher du soleil. Nermin a un calendrier, sur le pilier.') : 'Je ne sais pas compter à la turque. Nermin, elle, doit savoir.');
  F.ist_horloge = 1; gagne('ist_horloge', 20); await D(`*gros 1810 690 1.8 1
*sfx cloche
*sfx mecanisme
*shake 6
Cinq heures vingt à gauche, treize heures à droite. Les deux cadrans tombent d'accord, pour la première fois depuis 1926.
*large
*wait 500
Sous la cloche, un tiroir s'ouvre.
*lose ist_remontoir
*give ist_diapason
*give ist_rouleau
*give ist_lettre
Un diapason. Un cylindre de cire, avec un ruban d'enfant. Et une lettre à mon nom, avec beaucoup de ratures.
*wait 400
« L'homme que vous cherchez travaille dans cette pièce. Il a mon âge, mes lunettes et mon écriture. »
*wait 900`);
  F.ist_sait = 1; F.ist_lettre = 1; await D(`*sfx papier
« Je serai dans la citerne à onze heures et demie. Venez en colère, cela m'aidera. »
*wait 600
Ma montre dit dix heures quarante. Je suis en avance. Je suis déjà en colère.
*wait 500
Et il faut que je redescende dire bonjour à Leïla.`);
}

/* ================= LA PORTE DE LA CITERNE ================= */
async function istRuelle() {
  if (F.ist_entre) return 'ist_citerne';
  if (!F.ist_lettre) { await D('SBI: Halt.\nJe pourrais insister. Mais je ne sais ni ce qu\'il garde, ni pour qui. Vale m\'a laissé une adresse et une heure. Commençons par là.'); return null; }
  if (voie('ruse')) { if (has('ist_faux')) { await istRuse(); return null; } await D('SBI: Halt. Geschlossen.\nJe pourrais lui parler. Il n\'écoute pas. Je pourrais lui faire peur. Il en a l\'habitude. Mais si je lui donnais un ordre, par écrit... Il me faut un modèle, une machine et un peu d\'encre.'); return null; }
  if (voie('equipe')) { await D('SBI: Halt.\nLEI: Laissez, Jones. Nermin dit que personne, dans ce quartier, n\'a jamais eu besoin d\'une porte pour prendre de l\'eau.'); return null; }
  await istBagarre(); return null;
}
/* --- ruse : un ordre plus vrai que le vrai --- */
async function istFaux() {
  if (!has('ist_ordre')) return D('REP: J\'ai une machine. Qu\'est-ce que j\'écris ?\nUn ordre de Kessler.\nREP: Je n\'ai jamais rien lu de lui. Apportez-moi un modèle. Il a bien dû laisser traîner un papier, chez monsieur Rose.');
  await D(`REP: Le garde lit le turc ?
Non. Il lit les ordres.
REP: Alors il faut que ça ressemble. Dictez.`);
  const ok = await essai('faux', { titre: 'Un ordre de K.', aide: 'Cliquez sur chaque ligne pour changer de formule. L\'ordre de service trouvé dans la tour dit tout ce qu\'il faut savoir.', entete: 'ORDRE DE SERVICE', signature: 'K.', bouton: 'Signer et souffler dessus', lignes: [
    { nom: 'Objet', choix: ['Relève des douze pavillons', 'Relève des treize pavillons', 'Visite de la citerne'], bon: 0, non: 'REP: Il y en a douze en bas. Le treizième est sur mon comptoir.' },
    { nom: 'Heure', choix: ['midi juste', '11 h 30', '5 h 20, à la turque'], bon: 1, non: 'La relève est à onze heures et demie. À midi, nous n\'aurons plus besoin de papier.' },
    { nom: 'Consigne', choix: ['Rentrer. Se taire.', 'Vous pouvez disposer, merci.', 'Prière de bien vouloir rentrer.'], bon: 0, non: 'REP: Il dit merci, cet homme ?\nJamais. Recommençons.' },
    { nom: 'Encre', choix: ['noire', 'bleue', 'violette'], bon: 2, non: 'Le garde ne lit peut-être pas. Mais il voit les couleurs.' }] });
  if (!ok) return D('REP: J\'ai gâché trois feuilles. Elles sont à dix kuruş. Relisez votre modèle.');
  await D(`*sfx tampon
*give ist_faux
REP: J'ai ajouté un tampon.
Lequel ?
REP: Celui de l'abonnement au vapeur. Personne n'ose discuter avec.
*pts ist_faux 10`);
}
async function istRuse() {
  if (!has('ist_faux')) return D('SBI: Halt.');
  if (!F.ist_lettre) return D('Le papier est parfait. C\'est moi qui ne suis pas prêt. Je sais comment entrer, je ne sais pas encore qui m\'attend en bas. L\'horloge de monsieur Rose garde quelque chose, et je veux l\'avoir lu avant de descendre.');
  await D(`*pose carnet
Je ne dis rien. Je lui tends le papier en regardant ma montre, comme un homme qui a six gardes à relever et mal aux pieds.
*lose ist_faux
*wait 600
SBI: Ablösung? Jetzt?
Je hausse un sourcil.
SBI: Violett...
Il l'a dit avec respect.
*wait 400
SBI: Und wer hält die Tür?
Qui garde la porte ? Je me désigne du pouce. J'essaie d'avoir l'air de quelqu'un à qui on ne donne jamais d'explications.
*sfx verrou
Il me donne la clé. Il me donne aussi son sandwich, à moitié mangé, et une tape sur l'épaule.
*wait 400
Je m'en veux un peu, pour le sandwich.`); if (!presse()) { const g = G.room.actors.sbi; suit(g, [...route(g, 110, 885), [-170, 905]]); await wait(500); await istPasse(); }   // il rentre chez lui ; nous, on descend
  await istDedans();
}
/* --- équipe : tout le quartier a un puits dans sa cave --- */
async function istPuits() {
  if (!F.ist_eq1) { F.ist_eq1 = 1; await D(`REP: En 1545, un Français cherchait Byzance. Pierre Gilles. Il ne trouvait rien. Un jour, on lui a vendu un poisson.
Et alors ?
REP: Il a demandé d'où venait le poisson. On lui a dit : de la cave.
*wait 400
REP: Toutes les maisons du quartier ont un trou dans le plancher. On descend un seau, on remonte de l'eau. Parfois une carpe. Ça fait mille ans que les gens boivent dans la citerne sans savoir ce que c'est.
LEI: Il y a cent maisons. Laquelle est juste au-dessus d'eux ?
REP: Votre pavillon. Ils l'essaient tous les quarts d'heure. Une note, très basse. Moi, je l'entends d'ici.
LEI: Et depuis le toit de mon hôtel, je l'entendrais d'un autre côté. Nermin, vous êtes un génie.
REP: Non. Je suis ouverte le dimanche.`); }
  const ok = F.ist_puits || await essai('gonio', { titre: 'D\'où vient la note ?', aide: 'Tournez chaque cadre vers la note la plus forte (barre pleine). Puis cliquez là où les deux directions se croisent.', postes: [{ x: 150, y: 170, nom: 'Nermin, au bazar' }, { x: 250, y: 500, nom: 'Leïla, sur le toit' }], cible: [700, 250] });
  if (!ok) return D('REP: Ça, c\'est un hammam. J\'y vais le jeudi. Il n\'y a pas de citerne, et vous seriez mal reçu.');
  if (!F.ist_puits) { F.ist_puits = 1; await D('REP: La maison de la poissonnière. Évidemment.'); }
  if (!F.ist_lettre) return D('LEI: On y va ?\nPas encore. L\'horloge de la tour garde quelque chose. Je veux savoir ce que Vale a à dire avant de tomber chez lui dans un seau.\nREP: Prenez votre temps. Ça fait mille ans que le trou est là.');
  await D(`*wait 300
*noir
*sfx bois
Une cuisine, une nappe à fleurs, un tapis. Sous le tapis, une trappe. La poissonnière tient la corde du seau comme on tient une laisse.
LEI: Je passe la première. Je suis plus légère, et je sais me taire.
*wait 400
REP: Si vous voyez une grosse carpe avec une cicatrice, c'est Mahmut. On ne touche pas à Mahmut.`);
  await istDedans();
}
/* --- action : le garde de la ruelle. Il sort de l'arche, Indy est en face de lui, Leïla leur laisse la place --- */
const IST = { porte: 0 }, ISTPILIER = [[853, 405], [853, 684], [837, 694], [837, 806], [1000, 812], [1060, 822], [1060, 405]];
async function istBagarre() {
  const g = G.room.actors.sbi, h = G.hero, vu = !presse(); if (vu) loadAll(['pr_ist_sonne_0', 'pr_ist_sonne_1', 'pr_ist_sonne_2', 'pr_ist_poing_0', 'pr_ist_plateau2', ...sheetNames('ab_sbire')]);
  await D('SBI: Halt.'); await Promise.all([walkTo(955, 866, 'l', true), wait(250).then(() => vers('SBI', 700, 858)), vers('LEI', 1135, 886)]); g.fixe = 1; g.flip = false; h.dir = 'l';
  await D(`Je voudrais visiter.
SBI: Nein.
J'insiste.
*wait 300`); g.pose = 6; h.pose = 'ist_poing'; await vers('LEI', 1290, 884); const lei = G.room.actors.lei; lei.fixe = 1; lei.flip = true;
  await D(`*pose ist_poing
Il lève les poings. Je lève les miens. Leïla recule de trois pas. Entre gens bien élevés, on fait de la place.`); h.pose = 'ist_poing';
  const ok = await essai('bagarre', { adv: 'ab_sbire', ko: 'sol', nom: 'Le garde de la ruelle', force: 2, fond: 'bg_east1', x: 828, apres: 'istanbul' }); g.pose = null;
  if (ok) {
    h.sonne = 0; if (vu && !g.ko) { h.dir = 'l'; h.pose = 'ist_frappe'; await wait(90); sfx('coup'); shake(12); eclat(g.x + 60, g.y - 330); await wait(160); await tombe('SBI', 'sol'); h.pose = null; }   // l'épreuve l'a laissé par terre ; si on l'a passée, il tombe maintenant
    laisseAuSol(G.room.actors.assomme, g);
    const P = G.room.props.plateau; if (vu) { P.fx = {}; anime('plateau', { dx: -99, dy: 76, rot: -172 }, 620); await wait(600); } F.ist_assomme = 1; sfx('metal'); shake(8); poussiere(806, 912);
    await D(`Il tombe d'un bloc. Un grand plateau de cuivre tombe avec lui. Le bazar entier entend le gong. Trois boutiques ferment pour déjeuner.`); await walkTo(g.x + 128, g.y - 46, 'l', true); await D(`*pose crouch
*sfx verrou
Je prends la clé à sa ceinture. Nermin n'a pas levé les yeux. Elle soude.`);
  } else {
    if (vu) {   // il se relève trop tôt
      h.sonne = 0; h.dir = 'l'; [h.x, h.y] = [Math.max(h.x, g.x + 235), g.y + 8]; g.fixe = 1; g.flip = false; h.pose = 'ist_sonne'; cadreVers(cadreGros((h.x + g.x) / 2 + 20, 690, 1.5), 450); await wait(500); h.pose = 'ist_poing'; g.pose = 6; await wait(650); g.pose = 7; await wait(90); sfx('coup'); shake(14); const x0 = h.x; h.pose = 'ist_touche'; eclat(h.x - 40, h.y - 330);
      await istGlisse(330, u => { h.x = x0 + 46 * u; h.pose = 'ist_touche'; }); h.pose = 'ist_sonne'; sfx('bois'); poussiere(h.x, h.y); g.pose = null;
    }
    await D(`*pose ist_sonne
*wait 350
Je vois des étoiles, un croissant, et le plafond.`);
    if (vu) { cadreVers(null, 500); h.dir = 'l'; const tient = istTient(() => { h.pose = 'ist_sonne'; }); await suit(g, [[g.x, g.y], [h.x - 96, h.y + 2]]); tient(); h.pose = null; h.dir = 'l'; }
    await Promise.all([D('Il me ramasse par le col, il ouvre la porte de fer, et il me jette en bas de l\'escalier. Pour m\'enfermer.'), vu && (async () => {   // il le traîne jusqu'à la porte, dans la ruelle, derrière le pilier
      await wait(300); const mene = istTient(() => { h.x = Math.max(786, Math.min(h.x, g.x + 96)); h.y = Math.min(h.y, g.y - 4); h.dir = 'l'; h.pose = null; if (h.x > 786) h.drive = G.time; }); await suit(g, [[g.x, g.y], [780, 806], [684, 798]]); mene(); await istPorte(1, 480); g.flip = false; await wait(200);
      g.pose = 7; await wait(90); sfx('coup'); shake(10); await istGlisse(420, u => { h.x = 786 + 176 * u; h.y = 790 - 26 * Math.sin(u * Math.PI); h.dir = 'l'; h.pose = 'ist_touche'; }); h.cache = 1; h.y = 790; h.pose = null; sfx('eboulis'); await wait(350); g.pose = null; await wait(150); sfx('bois'); await wait(260); sfx('coup'); })()]);
    await D(`*wait 300
C'est exactement là que je voulais aller. Je ne le lui dis pas. Il a l'air si content.
*set ist_jete`); if (vu) { await istPorte(0, 380); sfx('coup'); await wait(250); } }
  g.pose = null; if (ok) await istPasse(); g.fixe = lei.fixe = 0; await istDedans();
}
/* la porte de fer de la ruelle : son battant s'ouvre depuis le pilier ; on passe devant lui, puis derrière le pilier */
async function istPorte(v, ms) { const a = IST.porte; sfx('porte'); await istGlisse(ms, u => { IST.porte = a + (v - a) * doux(u); G.room.props.porte.fx = { sx: { v0: IST.porte, v1: IST.porte, t: 0, d: .001 } }; }); }
function istTient(f) { let on = !presse(); (function q() { if (!on) return; f(); requestAnimationFrame(q); })(); return () => { on = 0; }; }
async function istPasse() {
  if (presse()) return; const h = G.hero, l = G.room.actors.lei; l.fixe = 0; h.pose = null; await Promise.all([walkTo(800, 790, 'r', true), wait(250).then(() => istPorte(1, 480)), wait(500).then(() => vers('LEI', 905, 850))]);
  await Promise.all([istGlisse(620, u => { h.x = 800 + 150 * u; h.y = 790; h.dir = 'r'; h.drive = G.time; }), suit(l, [[l.x, l.y], [800, 792]])]); h.cache = 1; await suit(l, [[800, 792], [950, 790]]); l.cache = 1; }
const istGlisse = (ms, f) => new Promise(r => { const t0 = G.time; (function q() { const u = presse() ? 1 : Math.min(1, (G.time - t0) / ms * 1000); f(u); if (u < 1) requestAnimationFrame(q); else r(); })(); });
async function istDedans() { await fade(1); G.hero.cache = 0; G.room.actors.lei && (G.room.actors.lei.cache = 0); IST.porte = 0; F.ist_entre = 1; gagne('ist_entre', 15); lose('ist_ordre'); await go('ist_citerne', 'def'); }

/* ================= LA CITERNE ================= */
/* ici le son voyage : chaque phrase fait courir des anneaux dorés sur l'eau */
function istRonds(c) {
  const h = G.hero, hh = depthH(h.y), voit = G.talk || F.ist_chante; if (!voit) return; c.save(); c.beginPath(); for (const [x, y, w, k] of [[284, 606, 306, 196], [722, 652, 370, 150], [1216, 650, 58, 152], [1536, 640, 150, 162], [1892, 650, 204, 152]]) c.rect(x, y, w, k); c.clip(); c.beginPath(); c.rect(0, 0, 2160, 1080); c.rect(h.x - hh * .18, h.y - hh * 1.02, hh * .36, hh * 1.02); c.rect(785, 510, 150, 372); c.clip('evenodd');
  c.strokeStyle = '#ffd98a'; c.lineWidth = 3; const X = G.talk ? { VAL: 860, LEI: 1720, KES: 480, DIS: 860 }[G.talk.code] ?? h.x : 860, t0 = G.talk ? G.talk.t0 : 0; for (let i = 0; i < 12; i++) { let a = G.time - t0 - i * .45; if (!G.talk) a = ((G.time * .8 + i * .5) % 6); if (a < 0 || a > 6) continue; const r = 30 + a * 210; c.globalAlpha = .7 * (1 - a / 6) * Math.min(1, a * 4); c.beginPath(); c.ellipse(X, 730, r, r * .13, 0, 0, 7); c.stroke(); } c.restore(); c.globalAlpha = 1;
}
R('ist_citerne', {
  ch: 11, name: 'La citerne aux colonnes', bg: 'bg_east2', amb: 'citerne', music: () => F.ist_aveu && !F.ist_tu ? 'mystere' : 'temple', sc: [830, 355, 985, 440],
  walk: [[40, 834], [2125, 832], [2130, 985], [40, 985]], draw: c => istRonds(c),
  obs: [rond(440, 890, 190, 14), rond(1575, 890, 70, 10)],
  fg: [{ z: 2000, p: [[0, 1005], [300, 1008], [900, 1004], [1300, 1008], [2160, 1006], [2160, 1080], [0, 1080]] }],
  entry: { def: [2115, 900, 'l'], ist_bazar: [2115, 900, 'l'] },   // l'escalier est à droite, hors du cadre
  async first() {
    await D('*dehors lei\n*walk 1900 872 l'); await D(voie('ruse') ? 'L\'escalier descend longtemps. En haut, un homme en gris rentre chez lui, avec le sentiment du devoir accompli. En bas, il fait frais.' : voie('equipe') ? '*sfx splash\nLe seau nous dépose l\'un après l\'autre. L\'eau est froide et très propre. Quelque chose d\'énorme me frôle la jambe, et passe son chemin. Bonjour, Mahmut.' : F.ist_jete ? '*sfx eboulis\nCinquante-deux marches. Je les ai toutes comptées, avec le dos. Leïla descend derrière moi, sur ses pieds, en évitant de rire.' : 'La clé tourne sans bruit. L\'escalier descend longtemps. Leïla me tend un mouchoir, pour la lèvre.');
    await D(`*entre LEI 1720 900 l 2125,905
*wait 600
Vingt-huit rangées de douze colonnes. Un lac, sous une ville. Justinien l'a fait construire pour son palais, et puis on l'a perdue. On a perdu une chose de cent quarante mètres de long.
*wait 400
Une goutte tombe, quelque part. Elle arrive jusqu'à nous. Elle fait le tour, elle revient, elle s'excuse.
*sfx goutte
*wait 700
Au bout de la plateforme, douze pavillons de cuivre. Et devant, tout seul, un vieux monsieur qui compte sur ses doigts.
LEI: Il n'est pas attaché.
*wait 500
LEI: Il n'est même pas surveillé.
*wait 500
LEI: Ils doivent le tenir par autre chose. Allez-y sans moi, Jones. Si on le menace, il n'osera rien dire devant moi. Je me branche sur leur ligne, je saurai ce qu'ils préparent.
*vers LEI 1668 902
*bouge ecoute 0 -90 1
*set ist_casque
*bouge ecoute 0 0 320
*sfx bois
*wait 300
*vers LEI 1720 900
*geste LEI 7
Elle met son casque. Elle me fait signe d'y aller. Elle me sourit, pour m'encourager.`);
  },
  actors: {
    val: { c: 'VAL', x: 860, y: 880, also: ['pj_vale', 'pr_ist_valedisque', 'pr_ist_poing'], img() { return F.ist_donne && !F.ist_etui && !this.va ? 'pr_ist_valedisque' : 'pj_vale'; }, talk: () => F.ist_aveu ? istVale2() : istAveu(), look: () => D(F.ist_aveu ? 'Il est plus petit que ce matin. Ou alors il se tient enfin à sa taille.' : 'Il a redressé son nœud papillon, comme les jours d\'examen. Il a deux chaussettes différentes. Il s\'est donc habillé tout seul.'), pensee: 'Aller parler à Vale > Reparler à Vale|Regarder Vale', on: { disque: () => istDonne(), ist_diapason: () => D(F.ist_aveu ? 'VAL: Pas à moi. Sur le bâti des pavillons. C\'est lui qui doit l\'entendre.' : 'VAL: Vous l\'avez trouvé. Alors vous avez lu la lettre.\nOui.\nVAL: Alors vous pouvez commencer.'), ist_rouleau: `VAL: Vous l'avez écouté ?
Non.
VAL: C'est le premier. Il dit « Bonne nuit, papa ». C'est moi qui l'ai fait. Il m'a fallu deux ans.
VAL: Gardez-le. Je connais la fin.`, boite: 'VAL: Il manque une lame. Je sais. Je n\'ai jamais voulu la remplacer. Elle la chantait elle-même, la dernière note. Très fort. Très faux.', ist_lettre: 'VAL: Elle est mal tournée, cette lettre. J\'en ai fait douze.', fouet: 'Non. Pas lui.', '*': 'VAL: Plus tard, Jones.' } },
    lei: { c: 'LEI', x: 1720, y: 900, flip: true, manies: [7], if: () => HEADLESS || G.s.seen['room:ist_citerne'], pose: () => F.ist_tu ? 0 : F.ist_aveu || !F.ist_casque ? null : 7, talk: () => istLeila3(), look: () => D(F.ist_tu ? 'Elle a posé le casque. Elle se frotte les oreilles, comme on se frotte les yeux.' : F.ist_aveu ? 'Elle travaille. Ses mains ne tremblent pas. Je ne sais pas ce que ça lui coûte.' : 'Elle a mis son casque. Elle me fait signe : allez-y, allez-y. Elle a confiance.'), pensee: 'Rejoindre Leïla|Regarder Leïla', on: { disque: () => D(F.ist_aveu ? 'LEI: À lui. Il est le seul à savoir le tenir. Ne me le faites pas répéter.' : 'LEI: Montrez-le-lui. Ça lui fera plaisir.'), ist_diapason: 'LEI: Sur le bâti, devant les pavillons. Je prendrai la note au vol.', '*': 'LEI: Pas maintenant.' } },
  },
  props: {
    pavillons: { img: 'pr_ist_pavillons', x: 440, y: 905, h: 230, n: 'les douze pavillons', at: [690, 905, 'l'], look: () => D(F.ist_tu ? 'Douze bouches ouvertes, et rien à dire. Nermin descendra avec un marteau.' : 'Douze pavillons à double paroi, tournés vers l\'eau. L\'eau portera le son aux colonnes, les colonnes aux caves, les caves aux maisons. Toute la ville entendra la même chose, et chacun croira que ça vient de chez lui.'), use: () => istPavillons(), on: { ist_diapason: () => istPavillons(1), disque: 'Il faut quelqu\'un pour le tenir. Quelqu\'un qui sache.', fouet: 'VAL: Non ! Si un seul se décroche, les onze autres partent. Il l\'a prévu. Je l\'ai prévu.', '*': 'Ça ne les ferait pas taire.' }, pensee: { use: 'Régler les pavillons', look: 'Examiner les douze pavillons' } },
    ecoute: { img: 'pr_ist_ecoute', x: 1575, y: 900, h: 125, if: () => F.ist_casque || F.ist_aveu, n: 'le poste d\'écoute', at: [1470, 905, 'r'], look: () => D(F.ist_aveu ? 'J\'ouvre son carnet. Elle a tout noté, au crayon, d\'une écriture régulière : la fréquence, les heures, les noms. Et puis, plus rien pendant une demi-page.' : 'Une caisse, trois lampes, un câble qui part vers les pavillons. Elle a installé ça en deux minutes, sans un bruit. Le carnet est déjà prêt.'), pensee: 'Regarder le poste d\'écoute de Leïla' },
    etui: { img: 'pr_ist_etui', x: 1085, y: 905, h: 76, n: 'l\'étui de feutre', if: () => F.ist_etui && !F.ist_enmain, at: [1010, 890, 'r'], look: 'Du feutre vert, deux serrures, et la place exacte du disque. Il l\'a fait lui-même. L\'intérieur est mieux fini que l\'extérieur.', use: () => istChoix(), pensee: { use: 'Choisir à qui confier le disque', look: 'Regarder l\'étui' } },
  },
  hs: {
    sortie: { n: 'le passage noir', p: [[1895, 640], [1895, 420], [1960, 310], [2040, 300], [2095, 400], [2095, 700], [1990, 740]], at: [2112, 900, 'r'], look: 'L\'eau continue là-dessous, sans lampe. L\'escalier est juste à droite, dans l\'ombre. C\'est par là que nous sommes entrés, et c\'est par là que nous sortirons.', exit: async () => { if (F.ist_aveu && !F.ist_tu) { await D('Midi approche. Si je remonte maintenant, je l\'entendrai comme tout le monde.'); return null; } if (F.ist_tu) { await D('Pas avant d\'avoir décidé pour le disque. Vale attend. Leïla fait semblant de ne pas attendre.'); return null; } return 'ist_bazar'; }, pensee: 'Remonter au bazar|Regarder le passage' },
    grosse: { n: 'la grosse colonne', p: [[1300, 200], [1480, 200], [1500, 690], [1530, 800], [1280, 800], [1310, 690]], at: [1400, 850, 'b'], look: tour('Du marbre de récupération. Elle vient d\'un temple, le chapiteau d\'un autre, la base d\'un troisième. Les architectes de Justinien faisaient leurs courses chez les dieux au chômage.', 'Je pose l\'oreille dessus. J\'entends la ville marcher.') },
    gauche: { n: 'la colonne de gauche', p: [[45, 190], [235, 190], [235, 680], [275, 800], [0, 800], [40, 680]], look: 'Un pêcheur y a gravé un poisson, un amoureux un prénom, un contrôleur des eaux une date. Quatorze siècles de gens qui n\'avaient rien à faire là.' },
    milieu: { n: 'les colonnes du milieu', p: [[600, 310], [700, 310], [715, 650], [590, 650]], look: 'On chuchote au pied de celle-ci, et on entend tout au pied de celle-là, à trente mètres. C\'est écrit dans les guides. Je l\'avais lu. Je n\'y ai pas pensé.' },
    fond: { n: 'les colonnes, au loin', p: [[780, 320], [860, 320], [1080, 340], [1090, 580], [780, 590]], look: 'Elles rapetissent jusqu\'à la nuit. On a l\'impression qu\'il en pousse encore, au bout.' },
    chapiteau: { n: 'le grand chapiteau', p: [[1260, 90], [1320, 20], [1540, 40], [1500, 190], [1310, 200]], look: 'Des feuilles d\'acanthe, sculptées pour être vues par le soleil. Elles sont ici depuis l\'an 532. Quelqu\'un devrait s\'excuser.' },
    lampe1: { n: 'la lampe de gauche', p: [[375, 230], [450, 140], [525, 230], [500, 300], [450, 335], [400, 300]], look: 'Une lampe à pétrole, installée pour les visiteurs. En été, on fait le tour en barque pour quelques kuruş. Aujourd\'hui, la barque est en réparation. Les hommes en gris l\'ont réparée à la hache.' },
    lampe2: { n: 'la lampe de droite', p: [[1670, 250], [1735, 135], [1805, 250], [1780, 300], [1735, 335], [1690, 300]], look: 'La flamme penche un tout petit peu, à chaque mot. Celle de l\'autre bout penche aussi, une seconde plus tard.' },
    lampe3: { n: 'les petites lampes, au loin', r: [990, 385, 75, 95], look: 'Quelqu\'un les a allumées ce matin, une par une, en barque. Il a dû trouver ça beau. Il a toujours trouvé beau tout ce qu\'il allait gâcher.' },
    voutes: { n: 'les voûtes de brique', p: [[700, 150], [900, 30], [1100, 150], [1080, 160], [900, 80], [720, 160]], look: 'De la brique et du mortier de tuile. Au-dessus, il y a une rue, un tramway, et un vendeur de pain rond qui ne se doute de rien.' },
    tirants: { n: 'les tirants de fer', r: [250, 150, 850, 16], look: 'Des barres de fer d\'une colonne à l\'autre. Je pourrais y accrocher mon fouet. Je n\'ai personne à impressionner ici, à part une carpe.' },
    eau: { n: 'l\'eau noire', p: [[290, 640], [590, 670], [1080, 670], [1260, 660], [1260, 800], [290, 800]], pri: .5, at: [1060, 860, 'b'], look: tour('Un mètre d\'eau, et la nuit dessous. Chaque mot y laisse un anneau. Il part de celui qui parle et il va jusqu\'à celle qui écoute.', 'Une ombre passe entre deux colonnes. Grosse, lente, avec une cicatrice. Il est ici chez lui depuis plus longtemps que nous tous.') },
    mousse: { n: 'la mousse', p: [[1280, 730], [1530, 730], [1530, 805], [1280, 805]], look: 'La marque de l\'eau. Certaines années, elle est montée jusqu\'aux chapiteaux. On n\'a rien su, là-haut. Le pain était un peu humide.' },
    dalles: { n: 'les dalles', r: [1000, 910, 300, 70], look: 'Entre deux dalles, une craie bleue écrasée. Il a tracé la place de chaque pavillon, puis il l\'a effacée avec sa manche. Il efface toujours avec sa manche.' },
  },
});
/* --- l'aveu --- */
async function istAveu() {
  music('emotion'); await D(`*walk 1010 885 l
*wait 500
VAL: Vous êtes venu en colère ?
*wait 500`);
  const i = await choose(['C\'est vous.', 'Ne rien dire.', 'Votre café était froid.']);
  await D(i === 0 ? `C'est vous. Les voix. Toutes.
*wait 700
VAL: Oui.
*wait 500
VAL: C'est curieux. Je m'étais préparé à un mot beaucoup plus long.` : i === 1 ? `*wait 1600
VAL: Vous avez raison. C'est à moi de le dire.
*wait 700
VAL: C'est moi. Les voix. Toutes. L'homme que vous cherchez, c'est moi.` : `VAL: Il est toujours froid, quand j'arrive à ce que je voulais dire.
*wait 700
VAL: C'est moi, Jones. Les voix. Toutes. C'est moi.`);
  await D(`*wait 700
Je le savais depuis une heure. Ça ne m'aide pas du tout.
VAL: Le coup de feu de Lisbonne. Le ténor. Le ministre. Le naufrage. Une vieille dame qui avait peur en vapeur. Le chien, aussi. Le chien m'a pris trois semaines.
Il a failli y avoir cent douze morts, à La Goulette.
VAL: Je l'ai appris par le journal. Je lis les journaux à l'envers, maintenant. Je commence par regarder si c'est moi.
*wait 600
Comment on en arrive là ?
VAL: Doucement.
*wait 500
VAL: Au début, c'était un jouet. On découpe une voix en miettes. On range les miettes. Et puis on apprend à la machine à finir les phrases.
VAL: Elle se trompait. Elle se trompait avec beaucoup de politesse. Alors tous les soirs, je la corrigeais.
*wait 500
VAL: Un soir, elle a dit : « Bonne nuit, papa. » Je ne le lui avais pas demandé.
*wait 1300
Rose.
*geste VAL 6
VAL: Elle avait neuf ans. Cette voix-là, elle ne dure pas, Jones. Une année, et elle s'en va. Je voulais seulement l'entendre encore une fois.
Où est-elle, maintenant ?
*wait 1200
VAL: Elle ne me parle plus.
*wait 900
VAL: Ça arrive. À cet âge.
*wait 900
Il y avait une question à poser juste après celle-là. Je l'ai vue passer. Je ne l'ai pas posée.
*wait 600
VAL: Kessler a payé l'électricité. Puis les bobines, puis l'atelier. Pendant deux ans, il n'a rien demandé. C'est comme ça qu'on achète les gens polis.
VAL: Sa première commande, c'était un testament. Un mort qui lisait ses dernières volontés. Tout le monde a pleuré. Le neveu a tout eu.
Et vous n'avez rien dit.
VAL: J'ai dit que le timbre était un peu sec.
*wait 800
VAL: C'est moi qui vous ai envoyé le billet. Je ne sais pas m'arrêter tout seul. J'ai cherché, dans mon carnet d'adresses, un homme qui casse ce qu'on lui confie.`);
  const j = await choose(['Le frapper.', 'Ouvrir la main.']); F.ist_poing = j === 0 ? 'colonne' : 'baisse';
  if (j === 0) await D(`*pose ist_poing
Mon poing part tout seul. Il l'attendait depuis Lisbonne.
*wait 300
VAL: Une seconde.
Il enlève ses lunettes. Il les plie, il les met dans sa poche.
VAL: Allez-y. Je vous vois moins bien, mais ça devrait aller.
*wait 900
C'est très difficile de frapper un homme qui vous aide à viser.
*walk 1212 862 r
*pose ist_coup
*sfx coup
*shake 8
*wait 250
Je frappe la colonne. Elle a quatorze siècles, elle en a vu d'autres. Ma main, non.
*pose
*walk 1010 885 l
VAL: ... Merci.
Ne me remerciez pas !
Pas, pas, pas, dit la citerne.`);
  else await D(`*wait 700
J'ouvre la main. Elle est restée fermée depuis Lisbonne, elle a du mal.
J'ai traversé toute la Méditerranée avec ce coup de poing. Et au bout, il n'y a personne. Il y a un vieux monsieur qui a froid aux pieds.
VAL: Vous ne me frappez pas ?
Je suis trop fatigué pour vous rendre service.`);
  await D(`*wait 700
VAL: Leïla ne doit pas savoir. Pas comme ça. Je le lui dirai moi-même. Je choisirai les mots.
*music
*wait 1600
LEI: Huit cents périodes ?
*wait 1500
*face r
Elle est à l'autre bout de la plateforme. Elle n'a pas élevé la voix. La citerne nous l'apporte, posée sur l'eau.
*wait 800
La citerne lui a apporté tout le reste.`);
  await D(`*wait 500
*vers LEI 1230 895
VAL: Leïla...
LEI: C'est une question technique. Le pavillon. Vous l'avez accordé sur huit cents périodes, avant de le baisser ?
*wait 700
VAL: Oui. Huit cents.
LEI: C'est moi qui avais choisi. Les petits de La Marsa n'entendent pas les aigus. À huit cents, ils pouvaient reconnaître leur mère.
*wait 1000
LEI: J'ai fait quatorze essais. Je vous les apportais le soir. Au dernier, vous avez dit : « C'est le plus beau silence que j'aie jamais entendu. »
VAL: Je le pensais.
LEI: Je sais. C'est ça que je n'arrive pas à ranger.
*wait 900
LEI: À La Goulette, la voix qui annonçait le naufrage sortait de mon pavillon. À Sidi Bou Saïd, on a mis un pistolet dans le dos d'Aziz pour qu'il parle dedans. À Lisbonne, c'était ma voix. La mienne. Je vous téléphonais, le dimanche, pour savoir si vous aviez mangé.
*wait 800
LEI: J'ai démonté ces appareils un par un. Je détestais l'homme qui les avait faits. Et je me disais : en plus, il est bon.
*wait 1200
VAL: Je ne vous ai rien dit, parce que...
LEI: Parce que j'aurais arrêté.
*wait 600
VAL: Oui.
LEI: Vous saviez donc très bien ce que j'aurais répondu. Il n'y avait pas besoin de me poser la question.
*wait 1300`);
  await D(istTard() ? `LEI: Et vous, Jones. Vous le saviez ce matin, avec votre calque.
Je savais qu'il y avait un plan. Je ne savais pas qui l'avait vendu.
LEI: Vous me l'avez montré en retard. Mais vous me l'avez montré.
*wait 400
LEI: Aujourd'hui, ça fait de vous le meilleur des deux. Ne prenez pas ça pour un compliment.` : istDit() ? `LEI: Vous, Jones, vous me l'aviez montré. Le soir même.
Ça ne vous a pas aidée.
LEI: Non. Mais il y a encore quelqu'un, dans cette citerne, à qui je peux demander l'heure.` : `LEI: Et vous, Jones. « Le papier d'emballage. »
*wait 700
Oui.
LEI: Vous le saviez depuis six jours.
Je savais qu'il y avait un plan. Je ne savais pas comment vous le dire.
*wait 900
LEI: C'est exactement la phrase qu'il vient de commencer.
*wait 900
Je cherche quelque chose à répondre. Il n'y a rien. Même l'écho se tait.
*set ist_blesse`);
  await D(`*wait 700
LEI: Quelle heure est-il ?
Onze heures cinquante-deux.
*wait 400
LEI: Alors je serai en colère à midi cinq. Qu'est-ce qu'il dit, votre treizième coup ?
*music mystere
VAL: Les... Les Détroits sont fermés. Par ordre du gouvernement. Avec la voix du speaker d'Ankara. Il y a onze navires dans le Bosphore. Ils feront tous demi-tour en même temps.
Qui achète ça ?
VAL: Trois banques et un assureur.
LEI: Et on l'arrête comment ?
VAL: On ne peut plus. Si on coupe un fil, tout part. Il faut lui répondre. Chanter la même note, à l'envers, au même instant. Les deux s'annulent.
VAL: Il faut une mémoire pour garder la note. Le disque sait faire ça. Il faut le diapason, sur les pavillons. Et il faut une oreille meilleure que la mienne.
*wait 900
LEI: Je ne travaille pas avec vous. Je travaille contre ce que vous avez fait.
*wait 400
LEI: Aujourd'hui, c'est au même endroit. Dépêchez-vous.
*set ist_aveu
*pts ist_aveu 25
*vers LEI 1720 900`);
}
async function istVale2() {
  if (F.ist_tu) return istChoix();
  await tree('ist_val2', [
    { q: 'Pourquoi avoir caché le disque à Mozia ?', a: `VAL: C'est là qu'elle avait parlé. Je l'ai trouvé en 1931, dans le temple, et il a gardé la dernière chose qu'il a entendue.
VAL: J'y retournais tous les mois. Je l'écoutais demander quand on rentrait. Et je restais.
*wait 500
VAL: J'ai fini par avoir honte de ne pas savoir répondre.` },
    { q: 'Que tient Kessler contre vous ?', a: `VAL: Rien. C'est le plus triste.
VAL: Il a la machine. La machine a sa voix. S'il débranche, elle se tait. Il n'a même pas eu besoin de me le dire. Il a seulement posé la main sur l'interrupteur, un jour, en parlant d'autre chose.` },
    { q: 'Que dois-je faire ?', keep: 1, a: () => D(F.ist_donne ? 'VAL: Le diapason, sur le bâti des pavillons. Leïla réglera.' : 'VAL: Donnez-moi le disque. Il faut le tenir à deux mains, bien à plat, et penser à autre chose.') },
    { q: 'Plus tard.', end: 1 },
  ]);
}
async function istLeila3() {
  if (!F.ist_aveu) return D('LEI: Allez-y. Je m\'occupe de leur ligne. Et soyez gentil avec lui, Jones. Il a dû avoir très peur.');
  if (F.ist_tu) return D('LEI: Midi cinq, Jones. J\'ai demandé midi cinq. Occupez-vous du disque.');
  await tree('ist_lei3', [
    { q: 'Leïla...', a: 'LEI: Midi cinq.' },
    { q: 'Vous n\'êtes pas obligée.', a: `LEI: Il y a des gens, au-dessus, qui vont croire une voix parce qu'elle est belle. C'est moi qui l'ai rendue belle.
LEI: Donc si. Un peu.` },
    { q: 'Que dois-je faire ?', keep: 1, a: () => D(F.ist_donne ? 'LEI: Posez le diapason sur le bâti. Je vous dirai quand la ligne est plate.' : 'LEI: Donnez-lui son disque. Moi, je ne m\'approche pas.') },
    { q: 'Je vous laisse travailler.', end: 1 },
  ]);
}
async function istDonne() {
  if (!F.ist_aveu) return D('VAL: Pas tout de suite. Si je le prends maintenant, je n\'aurai plus le courage de parler.');
  if (F.ist_donne) return D('Il le tient. Il ne le lâchera pas.');
  await D(`*lose disque
Je lui tends le disque. Il s'essuie les mains sur son pantalon avant de le prendre.
*set ist_donne
*wait 900
DIS: Papa ?
*wait 1300
Il ferme les yeux.
DIS: Papa, quand est-ce qu'on rentre ?
*wait 1700
VAL: Bientôt.
*wait 900
VAL: Bientôt, ma chérie.
*wait 1300
Le passeur disait de ne pas répondre. Il disait qu'après, elle attend.
Lui, il répond. Il doit y avoir huit ans qu'il répond la même chose.
*wait 800
VAL: Celle-là, je ne l'ai pas faite. C'est la vraie. Toutes les autres, c'était pour essayer de faire aussi bien.
*wait 700
À l'autre bout, Leïla a posé la main sur ses écouteurs. Elle ne les a pas retirés.
*pts ist_donne 10`);
}
async function istPavillons(d) {
  if (F.ist_tu) return D('Ils ont fini de parler.');
  if (!F.ist_aveu) return D('VAL: N\'y touchez pas ! Pas encore. Il faut que je vous explique quelque chose avant.');
  if (!F.ist_donne) return D('Il faut d\'abord que quelqu\'un tienne la note. Vale a parlé du disque.');
  if (!has('ist_diapason')) return D('Il manque le diapason.');
  if (!F.ist_pose) { F.ist_pose = 1; await D(`*pose_la ist_diapason 632 906 34
*sfx cloche
Le diapason sur le bâti. Les douze pavillons se mettent à ronronner. Dans les mains de Vale, le disque répond, une seconde plus tard.
LEI: Je l'ai. Je vois la note. Trois boutons : la force, la hauteur, le moment. Il me faut l'inverse exact. Jones, tournez. Moi, j'écoute.`); }
  const ok = await essai('ondes', { mode: 'annule', titre: 'Le contre-chant', aide: 'Annulez le treizième coup, en orange, avec l’onde bleue. Réglez les trois boutons jusqu’à obtenir une ligne plate.', cible: [6, 4, 7], depart: [3, 7, 2], noms: ['La force', 'La hauteur', 'Le moment'] });
  if (!ok) return D('LEI: Non. On l\'entend encore. Une ville entière s\'arrêterait pour moins que ça. Recommencez.');
  F.ist_chante = 1; await D(`LEI: Plate. Elle est plate. Ne bougez plus. Personne ne respire.
VAL: Onze heures cinquante-neuf.
*wait 900
*music
RAD: « Ici Radio-Ankara. Au dernier coup, il sera midi. »
*wait 500`);
  for (let k = 0; k < 12; k++) { sfx('cloche'); await wait(430); }
  await wait(700); await art('cine_11b', `G: Douze.
G: Le treizième est sorti des pavillons. Il était énorme. Et l'autre est sorti du disque, exactement pareil, à l'envers.
G: Ils se sont rencontrés au-dessus de l'eau. J'ai vu le silence passer entre les colonnes.
LEI: Ne bougez pas. Il continue. Il parle. Ne bougez pas.
G: Quarante secondes. Le speaker d'Ankara a fermé les Détroits, et personne ne l'a entendu.
G: Au-dessus de nous, huit cent mille personnes ont réglé leur montre et sont allées déjeuner.`);
  F.ist_chante = 0; F.ist_tu = 1; gagne('ist_tu', 25); lose('ist_diapason', 'ist_lettre', 'ist_mot'); music('mystere');
  await D(`*wait 800
*sfx declic
KES: Douze coups.
*geste VAL 5
KES: J'en avais vendu treize.
*wait 500
La voix sort d'un seul pavillon, le dernier de la rangée. Elle n'est pas en colère. Elle fait un compte.
KES: Professeur, je retiendrai la différence sur la voix de votre fille. Une syllabe par heure de retard, voulez-vous ? Nous commencerons par les plus jolies.
*wait 700
KES: Docteur Jones, ne me répondez pas. J'ai déjà tout ce qu'il me faut de votre voix.
*sfx declic
*wait 900
Vale serre le disque contre sa veste, comme on couvre les oreilles d'un enfant.
VAL: Il ne ferait pas ça.
*wait 600
LEI: Midi trois.
*wait 700
VAL: Le disque. Il ne faut plus qu'il entende, et il ne faut plus qu'on l'entende. J'ai fait un étui. Du feutre, deux serrures.
*give disque
VAL: Gardez l'étui, Jones. Vide. Si on fouille quelqu'un, ce sera vous. On fouille toujours le chapeau.
VAL: Mais le disque, confiez-le à un autre. Vous, vous le prêteriez à un inconnu pour caler une porte.
*set ist_etui`);
}
async function istChoix() {
  await D('*walk 1010 890 r\n*pose crouch\n*sfx step\n*wait 300\n*set ist_enmain\n*wait 200\n*pose'); tient('disque'); await D(`L'étui vide dans ma main gauche. Le disque dans la droite. Il est tiède.
*wait 400
Vale regarde la main droite. Leïla ne la regarde pas.`);
  const i = await choose(['Confier le disque à Vale. C\'est sa fille.', 'Confier le disque à Leïla. C\'est la seule qui sache dire non.', 'Réfléchir encore.']);
  if (i === 2) { G.tenu = null; F.ist_enmain = 0; return D('VAL: Prenez votre temps. Enfin, non. Je dis ça par habitude.'); }
  F.disque = i === 0 ? 'vale' : 'leila'; gagne('ist_choix', 10);
  if (i === 0) await D(`*tend disque VAL
VAL: À moi ?
C'est votre fille.
*wait 800
VAL: Vous ne devriez pas, Jones.
Je sais.
VAL: Vous n'avez pas écouté un mot de ce que j'ai dit.
Si. C'est pour ça.
*wait 700
Il l'enveloppe dans ses deux mouchoirs. Il le met sous sa veste, du côté où l'on porte les enfants endormis.
LEI: C'est votre décision. Je la trouve mauvaise, et je la comprends. C'est épuisant.`);
  else await D(`*tend disque LEI
LEI: À moi.
Vous êtes la seule ici qui sache arrêter.
*wait 800
LEI: Je ne l'ouvrirai pas. Même pour vérifier. Surtout pour vérifier.
*wait 600
VAL: C'est ce que j'aurais choisi.
LEI: Je ne vous ai pas demandé votre avis.
*wait 700
VAL: Non. C'est juste.
*wait 500
Elle le glisse au fond de son sac, sous les lampes de rechange. Vale regarde le sac un peu trop longtemps.`);
  await ditPlan(11,F.disque === 'vale' ? 10 : 9);
  await enquete('aiguille');
  await D(`*wait 600
VAL: Alexandrie. Le docteur Fahmy l'a sous la main, et il ne sait pas que c'est une carte.
*wait 400
VAL: Je viens avec vous. Enfin, je viens derrière vous. Je lui ai emprunté un livre, en 1933. Je préférerais croiser Kessler.`);
  await ditPlan(11,6,7);
  await D(`Et les douze pavillons ?
VAL: Madame Telsiz a un marteau et une liste. Je suis en haut de la liste. Il vaut mieux que je ne sois plus là quand elle descendra.
*wait 800
*sfx goutte
LEI: Midi cinq.
*wait 900
Elle pose son casque. Elle le pose très doucement. Elle prend l'escalier.`); const l = G.room.actors.lei; l.fixe = 1; l.flip = false;   // elle nous tourne le dos jusqu'au bout
  await D(`*cam 1700
*vers LEI 1990 890
VAL: Leïla.
*wait 600
Elle s'arrête. Elle ne se retourne pas.
VAL: Vous m'aviez demandé si j'avais mangé. Tous les dimanches. Je ne vous ai jamais demandé si vous, vous aviez...
*wait 1400
LEI: Non.
*wait 500
`); await istPart('LEI', [[2110, 900], [2300, 900]]); await D(`Et la citerne répète : non. Très longtemps, de plus en plus bas.`);
  lose('ist_rouleau');
  await suivant(F.ist_blesse ? 'G: Izmir, Rhodes, Alexandrie. Vale a voyagé à l\'avant, Leïla à l\'arrière. J\'ai fait le voyage debout, au milieu, avec le courrier. Ils m\'en voulaient tous les deux, et ils avaient raison tous les deux.' : 'G: Izmir, Rhodes, Alexandrie. Vale a voyagé à l\'avant, Leïla à l\'arrière. À la nuit, elle m\'a tendu un sandwich, sans me regarder : « Portez-lui ça. Il ne mange que des biscuits. »'); l.fixe = 0; l.flip = true;
}
