'use strict';
/* CHAPITRE 5 — TUNIS ET LA GOULETTE. Cent douze billets. Du 22 juin 1939, cinq heures du soir, au 23, sept heures du matin.
   Heures : en 1939, la Tunisie a avancé ses montres le 15 avril (UTC+2). Elle a donc une heure d'avance sur Paris, Rome, Berlin et Malte. Le soleil se lève à six heures. */
const airV = () => F.voie || 'ruse';
C('AGU', 'Le guichet', '#d9cba8', null); C('APA', 'Le parfumeur', '#f0b8dc', null); C('ATA', 'Le marchand de tapis', '#f0a888', null); C('ASA', 'Sadok, le mousse', '#b8e8a8', null);
C('APM', 'Un monsieur en bretelles', '#e8d8b8', null); C('APD', 'Une dame au chapeau', '#f0c8d8', null); C('APV', 'Une voix au fond', '#c8d0c0', null); C('HPA', 'Le haut-parleur du quai', '#c8e0e8', null);

CH[4] = {
  titre: 'Cent douze billets', lieu: 'Tunis et La Goulette', ville: 'Tunis', date: 'du 22 au 23 juin 1939', image: 'cine_04a', debut: 'air_tunis', entree: 'def',
  but: () => G.s.room === 'air_ferry' ? (F.air_vide ? 'Ouvrir la cale, avant six heures cinquante-sept.' : 'Faire descendre les cent douze passagers avant l’explosion.') : 'Le bac part demain à l’aube. Il me faut une raison de le faire évacuer.',
  resume: 'Cent douze billets pour le 23 juin. Un seul départ correspond, celui du bac de Malte à l’aube. Pour empêcher le naufrage, il faut d’abord convaincre un capitaine qui n’a jamais quitté le quai à l’heure.',
  acquis: { f: { cale: 'nino' }, inv: [] },
  async intro() {
    music('medina');
    await art('cine_04a', `N: Tunis, jeudi 22 juin 1939. Cinq heures du soir, à peu près.
N: Le cylindre de Vale annonce un naufrage. « Le 23. Cent douze billets. » C'est demain.
G: Depuis que l'hydravion nous a déposés, j'ai remis ma montre à l'heure trois fois.
LEI: Gardez l'heure de Paris et ajoutez une heure. La Résidence a avancé les pendules en avril. Les horlogers en discutent encore.
N: À l'aube, un seul bateau embarque des passagers à La Goulette. Le bac de Malte. Ses cent douze places sont vendues.`);
    await enquete('quai');
    await go('air_tunis', 'def');
  },
};

/* ---------- objets ---------- */
I('remontoir', 'la clef de remontoir', 'Une petite clef de laiton, en ailes de papillon. Elle remonte le temps huit jours de suite. Pas davantage.');
I('franc_voeu', 'le franc de la fontaine', { look: 'Quelqu\'un a fait un vœu avec ce franc. J\'espère que ce n\'était pas « ne pas être volé ».', use: 'Un franc ne suffit pas pour un taxi. Ni pour un remords.' });
I('horloge_bord', 'l\'horloge du bac', { look: () => D(`Laiton, verre épais, trois trous de vis. Trente ans de sel dans les charnières.
Elle avance de vingt minutes. Quelqu'un a payé pour ça.`), use: 'La remettre à l\'heure ? Surtout pas. C\'est une pièce à conviction.' });
I('lettre_jones', 'la lettre du bienfaiteur', { look: tour(`« Cent douze passages pour Malte, à offrir aux familles de la colonie, pour la Saint-Jean. Ci-joint un chèque. » Daté de Paris, le 15 juin. Signé : Dr Henry Jones.`, 'La signature est magnifique. C\'est ce qui la trahit : la mienne ressemble à un accident.') });
I('formulaire_sante', 'le formulaire de la Santé maritime', { look: 'Un beau papier vert, avec des lignes en pointillé. Ils en ont commandé quarante, on leur en a livré quarante mille.', use: () => D(has('tampon_ancre') ? 'J\'ai le papier et le tampon. Il faut les réunir, et choisir mes mots.' : 'Sans tampon, c\'est du papier vert.') });
I('tampon_ancre', 'le tampon de la Santé maritime', { look: 'Manche de buis, encre violette, et une ancre à l\'envers. Le graveur avait dû travailler devant une glace.', use: 'Je me tamponne le dos de la main. Me voilà déclaré sain. C\'est la première fois.' });
I('bleu_methylene', 'le bleu de méthylène', { look: 'Un bleu à faire pâlir les portes de Sidi Bou Saïd. Deux gouttes, et la langue ne ment plus sur ce qu\'elle a bu.', use: 'Le goûter ? J\'ai une conférence en septembre.' });
I('clef_tour', 'la clef de la tour', 'Grande, en fer, le bout taillé en croissant de lune. Un ruban vert passé au soleil. On ne perd pas une clef pareille : on l\'abandonne.');
I('gants_gauches', 'les gants du chauffeur', { look: 'Deux gants d\'amiante. Deux mains gauches. Le magasin de la Compagnie a dû trouver ça économique.', use: 'Je les essaie. Ma main droite a l\'impression d\'être quelqu\'un d\'autre.' });
I('plan_vapeur', 'le croquis de Leïla', { look: () => D(`Trois chaudières, neuf vannes, deux manches à air. Au crayon, dans un coin : « Ne touchez pas à la dixième. »
Il n'y a pas de dixième. Je crois que c'est de l'humour.`) });
I('depeche_demain', 'la dépêche de demain', { look: tour(`« Bac de Malte perdu corps et biens ce matin, 6 h 57, au large de La Goulette. Cent douze morts. Photographies suivent. »
Datée du 23 juin. Nous sommes le 22.`, 'Pas une rature. Quand on écrit un vrai malheur, on se trompe au moins une fois.') });
I('etoffe_jaune', 'le carré d\'étoffe jaune', { look: 'Du coton jaune citron. Le marchand me l\'a donné pour ne plus le voir.', use: 'Ça ne va pas avec mon teint. Ni avec celui de personne.' });
X('formulaire_sante', 'tampon_ancre', () => airFaux());
X('horloge_bord', 'remontoir', () => D('Elle est remontée pour huit jours. Elle n\'en vivra peut-être qu\'un.'));
X('gants_gauches', 'plan_vapeur', () => D('« Tourner à droite », dit le croquis. Avec deux mains gauches. Leïla va trouver ça drôle.'));

RELIQUE('sicle_tanit', 4, 'la monnaie au cheval', 'Une pièce de Carthage. D\'un côté, une déesse. De l\'autre, un cheval devant un palmier. Un parfumeur s\'en servait pour peser le safran. Au musée, nous avons pesé la pièce.');
RELIQUE('exvoto_bac', 4, 'l\'ex-voto du bac', 'Un petit bateau d\'argent, cloué sous un banc. « Merci. 1919. » C\'est tout ce qui reste de la Concetta.');
COUPURE('journal_tunis', 4, 'Le journal du 22 juin 1939', 'Trois sous-marins perdus en moins d\'un mois : le Squalus devant la Nouvelle-Angleterre, le Thetis à Liverpool, le Phénix en Indochine. Les amirautés parlent de coïncidence.\nAstronomie : l\'été commence aujourd\'hui, un peu avant dix heures. À Tunis, la chaleur ne l\'a pas attendu.\nCuriosité : une compagnie de bateaux vend désormais le droit de monter à bord le premier. Tout le monde l\'ayant acheté, on embarque par ordre alphabétique.');

/* ---------- objectifs et indices ---------- */
OBJ(4, 'horloge', 'Obtenir l\'horloge du bac', () => 1, () => has('horloge_bord') || F.air_cap_horloge, ['Un homme en gris s\'est occupé d\'une horloge, ce matin. L\'horloger s\'en souvient très bien.', 'Il manque à l\'horloger la clef que son apprenti a perdue en jouant près de l\'eau, et l\'ordre de ses étiquettes. Chaque horloge porte des traces de la maison où elle vit.', 'Prends la clef dans la fontaine du souk et donne-la à l\'horloger. Demande-lui pourquoi ses horloges ne sont pas d\'accord, et observe-les toutes les cinq. Puis remets les étiquettes en ordre sur l\'établi : la noire à la veuve, le réveil au boulanger, le laiton au bac, le cartel au coiffeur, la pendulette au notaire.']);
OBJ(4, 'preuve', 'Trouver une preuve que le bac va sauter', () => 1, () => has('depeche_demain') || F.air_cap_depeche, ['Qui voudrait assister à un naufrage choisirait un endroit avec une belle vue.', 'La tour du Vent domine la rade. Quelqu\'un y a laissé du matériel.', 'Monte à la tour par l\'escalier du souk. Regarde l\'appareil photographique, puis fouille son étui : la dépêche de demain est dedans.']);
OBJ(4, 'idee', 'Trouver comment vider un bateau', () => has('horloge_bord') || has('depeche_demain'), () => F.air_idee, ['Je peux prouver que le bac va sauter. Ça ne fera descendre personne.', 'Leïla réfléchit mieux à l\'ombre.', 'Va dans la cour des Vents et parle à Leïla : demande-lui comment on vide un bateau dont personne ne veut descendre.']);
OBJ(4, 'p_ruse', 'Préparer une épidémie', () => airV() === 'ruse' && F.air_idee, () => airV() === 'ruse' && has('formulaire_sante') && has('tampon_ancre') && (has('bleu_methylene') || F.air_bleu), ['Un certificat, un tampon, un symptôme. Rien que de très officiel.', 'La Santé maritime a trop de formulaires et plus de tampon. Les Objets trouvés rendent ce qu\'on sait décrire. Pour le symptôme, il faut un homme qui s\'y connaisse en couleurs et en odeurs.', 'Frappe à la Santé maritime (formulaire), puis aux Objets trouvés : manche en buis, ancre à l\'envers, encre violette. Au souk, demande au parfumeur ce qui teint la langue, et dis-lui franchement ce qu\'il sent : le chameau.']);
OBJ(4, 'p_equipe', 'Avancer l\'heure de toute la ville', () => airV() === 'equipe' && F.air_idee, () => airV() === 'equipe' && F.air_tour_ok && F.air_air, ['Le règlement de la Compagnie donne un rôle très important à sept heures du matin.', 'La tour fait la loi au port. L\'horloger sait la régler, mais il a perdu la clef et il faudra le convaincre. Retiens aussi les quatre signes gravés au-dessus des arcades de la cour.', 'Rends d\'abord ses étiquettes à l\'horloger, puis demande-lui son aide. Aux Objets trouvés : clef de fer, croissant de lune, ruban vert. À la tour, sers-toi de la clef sur le coffret : il est 19 h 20, règle-le deux heures plus loin, 2-1-2-0. Regarde la frise de la cour.']);
OBJ(4, 'p_action', 'Se préparer à visiter une chaudière', () => airV() === 'action' && F.air_idee, () => airV() === 'action' && has('gants_gauches') && has('plan_vapeur') && F.air_manche_su, ['Il fait chaud, là-dessous. Et on n\'y entre pas par la porte.', 'L\'horloger connaît un chemin par le pont. La Compagnie a perdu une paire de gants. Leïla dessine très bien les vannes.', 'Parle à Leïla (croquis) et à l\'horloger (la grande manche à air). Lis le règlement affiché dans la cour, puis réclame les gants aux Objets trouvés : amiante, aucune main droite, noirs de charbon.']);
OBJ(4, 'port', 'Aller au port', () => F.air_idee && G.s.room !== 'air_ferry' && !airManque(), () => G.s.seen['room:air_ferry'], ['Tout est prêt, à terre. Le bac, lui, part à l\'aube.', 'Le train de la côte va jusqu\'à La Goulette.', 'Prends l\'escalier de la gare, au souk ou à la tour du Vent, et choisis d\'aller au port attendre la nuit.']);
OBJ(4, 'capitaine', 'Convaincre le capitaine Zammit', () => G.s.seen['room:air_ferry'], () => F.air_cap, ['Il me prend pour son bienfaiteur. Il ne croira que ce qu\'il connaît.', 'Il connaît son horloge mieux que sa femme. Et il sait lire une date.', 'Donne-lui l\'horloge du bac, puis la dépêche de demain.']);
OBJ(4, 'v_ruse', 'Vider le bac par la ruse', () => airV() === 'ruse' && F.air_cap, () => airV() === 'ruse' && F.air_vide, ['Il faut que les passagers se croient malades. Pas un seul : tous.', 'Ils boivent tous le même thé. Après quoi, un certificat bien rédigé fera le reste.', 'Essaie d\'abord de leur parler, à la porte du salon. Verse le bleu dans la fontaine à thé. Assemble le formulaire et le tampon : Institut Pasteur, fièvre bleue des ports, langue bleue, évacuation immédiate, 23 juin. Donne le certificat au capitaine.']);
OBJ(4, 'v_equipe', 'Vider le bac à l\'heure dite', () => airV() === 'equipe' && F.air_cap, () => airV() === 'equipe' && F.air_vide, ['Tout est prêt, à terre. Il manque quelqu\'un au micro du quai.', 'Quand la tour aura sonné, il faudra jouer l\'air de la Compagnie. Sinon, personne n\'écoutera l\'annonce.', 'Essaie d\'abord de parler aux passagers. Demande ensuite à Leïla de commencer, puis joue sur le carillon du steward les signes de la frise : vague, cloche, vent, cloche.']);
OBJ(4, 'v_action', 'Vider le bac à la vapeur', () => airV() === 'action' && F.air_cap, () => airV() === 'action' && F.air_vide, ['Un nuage sur le pont vaut tous les discours.', 'La grande manche à air descend droit aux chaudières. Mais quelqu\'un travaille en bas, et ce n\'est pas un chauffeur.', 'Essaie d\'abord de parler aux passagers. Appelle dans la grande manche à air, règle son compte à l\'homme qui en sort, puis descends avec les gants et envoie la vapeur vers le pont.']);
OBJ(4, 'cale', 'Ouvrir la cale', () => F.air_vide, () => F.cale && G.s.act === 4 && F.air_cale, ['Cent douze passagers sont descendus. Alors, qui tape là-dessous ?', 'Le capitaine a scrupule à casser des plombs d\'assurance. Moins qu\'avant.', 'Ouvre le panneau de cale, au milieu du pont.']);

/* ================= LE SOUK ================= */
const airHorTour = () => airV() === 'equipe' && F.air_hor_ok && has('clef_tour') || F.air_tour_ok;
const airClient = (img, n, x, h, look, f) => ({ img: 'pr_air_hor_' + img, x, y: 697, z: 883, h, n, at: [x, 930, 'b'], near: 1, if: () => f !== 'air_h3' || !has('horloge_bord'), look: () => D(look + '\n*set ' + f), pensee: 'Examiner ' + n + ' > Réexaminer ' + n });
R('air_tunis', {
  ch: 4, name: 'Le souk des horloges', bg: 'bg_air_tunis', amb: 'medina', music: 'medina', sc: [780, 325, 1000, 480],
  walk: [[90, 872], [500, 846], [700, 838], [1100, 812], [1260, 790], [1600, 766], [1880, 785], [2370, 788], [2470, 805], [2640, 850], [2735, 885], [2735, 950], [2690, 1000], [2680, 1045], [135, 1045], [115, 960], [95, 935]],
  obs: [pave(704, 852, 1056, 888)],
  fg: [{ z: 2000, p: [[0, 0], [170, 0], [60, 170], [30, 300], [35, 780], [78, 800], [85, 930], [108, 945], [125, 1080], [0, 1080]] }, { z: 2000, p: [[2620, 0], [2858, 0], [2858, 1080], [2690, 1080], [2705, 965], [2745, 945], [2745, 870], [2765, 810], [2800, 790], [2795, 500], [2740, 330], [2735, 270], [2700, 130]] }, { z: 836, p: [[588, 380], [668, 380], [668, 725], [692, 832], [568, 836], [588, 725]] }],
  entry: { def: [420, 930, 'r'], air_cour: [330, 905, 'f'], air_tour: [2560, 880, 'l'] },
  first: `*sfx cloche
*wait 500
Cinq heures.
*sfx horloge
*wait 500
Cinq heures, encore.
*sfx cloche
*wait 600
Et encore. Dans ce souk, on est en retard ou en avance selon le trottoir.
Leïla m'attend dans la cour, derrière la porte bleue. Elle a dit : « Commencez par l'horloger. C'est le seul homme de la ville qui vive de l'heure des autres. »`,
  actors: { hor: { c: 'HOR', x: 885, y: 846, if: () => !airHorTour(), at: [1150, 905, 'l'], talk: () => airHorloger(), look: tour('Soixante-dix ans, une loupe au cou, et la patience de quelqu\'un qui a vu mourir beaucoup de ressorts.', 'Il ne regarde jamais l\'heure. Il l\'écoute.'), pensee: 'Parler à l\'horloger > Reparler à l\'horloger|Observer l\'horloger', on: {
    remontoir: () => airDonneClef(), depeche_demain: `HOR: C'est tapé d'un trait, sans une faute. Les vrais malheurs s'écrivent avec des taches.`, lettre_jones: `HOR: Belle signature. Trop belle. Une main qui tremble un peu, c'est une main qui existe.`, franc_voeu: `HOR: Il vient de la fontaine ? Alors remettez-le. Un vœu, ça met du temps.`, clef_tour: `HOR: Ma clef ! Avec son ruban. Je n'osais pas la réclamer : il aurait fallu avouer que je l'avais.`, bleu_methylene: 'HOR: Je répare le temps qui passe. Pas ce que vous allez faire avec ça.', '*': `HOR: Posez, posez. Si ça ne fait pas tic-tac, je ne saurai pas l'écouter.` } } },
  props: {
    etabli: { img: 'pr_air_etabli', x: 880, y: 882, h: 196, n: 'l\'établi', at: [880, 930, 'b'], look: () => D(F.air_etiq ? 'Cinq horloges, cinq étiquettes, chacune à sa place. J\'ai rangé des musées moins bien tenus.' : 'Un établi, cinq horloges. Par terre, cinq étiquettes mélangées. Quelqu\'un a bousculé la table et n\'a rien ramassé.'), use: () => airEtiquettes(), pensee: { use: 'Remettre de l\'ordre dans ces étiquettes', look: 'Regarder l\'établi de près' } },
    h1: airClient('marbre', 'la pendule noire', 764, 92, 'Arrêtée à dix heures dix. Pas un grain de poussière : on l\'astique comme une tombe.\nPersonne ne l\'a remontée depuis longtemps. Personne n\'a oublié, non plus.', 'air_h1'),
    h2: airClient('reveil', 'le gros réveil', 834, 58, 'Six heures moins le quart. Il a trois quarts d\'heure d\'avance.\nIl y a de la farine dans les rainures. Et une bosse sur le dessus, de la taille d\'un poing.', 'air_h2'),
    h3: airClient('laiton', 'l\'horloge de laiton', 892, 66, 'Cinq heures vingt. Vingt minutes d\'avance.\nDes taches vertes sur le laiton. Je connais ce vert-là : c\'est du sel.', 'air_h3'),
    h4: airClient('cartel', 'le cartel doré', 957, 98, 'Cinq heures moins vingt. Il retarde.\nIl sent la lavande et le savon à barbe. Un cheveu est pris sous le verre. Un cheveu blond, qui n\'a rien à faire là.', 'air_h4'),
    h5: airClient('bureau', 'la pendulette', 1014, 54, 'Cinq heures. Exactement cinq heures.\nUne tache d\'encre violette sur le cuir, et une trace de tampon. Je n\'ai jamais vu un objet s\'ennuyer autant.', 'air_h5'),
    etiquettes: { img: 'pr_air_etiquettes', x: 880, y: 948, h: 60, z: 2, ombre: 0, if: () => !F.air_etiq }, etiquettes2: { img: 'pr_air_etiquettes2', x: 890, y: 724, h: 24, z: 884, ombre: 0, if: () => F.air_etiq },
    bateau: { img: 'pr_air_bateau', get x() { return 2258 + 13 * Math.sin(G.time * .5); }, get y() { return 647 + 1.4 * Math.sin(G.time * 1.1); }, h: 30, z: 3, ombre: 0 }, eclat: { img: 'pr_air_eclat', x: 2214, y: 647, h: 12, z: 2, ombre: 0, if: () => !F.air_remontoir },   // sur l'eau, et au fond
    trebuchet: { get img() { return connait('sicle_tanit') ? 'pr_air_trebuchet2' : 'pr_air_trebuchet'; }, x: 1296, y: 604, h: 54, n: 'la petite balance', at: [1330, 800, 'b'], look: () => D(connait('sicle_tanit') ? 'Le safran se pèse maintenant avec un franc de 1932. Personne ne s\'en plaindra avant deux mille ans.' : 'Une balance d\'apothicaire. Le parfumeur pèse son safran avec une vieille pièce verte. On devine un cheval, et un palmier.'), take: () => airSicle(), on: { franc_voeu: () => airSicle() }, pensee: { take: 'Emprunter cette drôle de pièce', look: 'Regarder ce qui sert de poids' } },
    etoffe: { img: 'it_etoffe_jaune', x: 1745, y: 606, h: 34, n: 'l\'étoffe jaune', if: () => !F.air_etoffe, at: [1735, 812, 'b'], look: 'Au milieu des rouges et des bruns, un carré de coton jaune citron. Il crie.', take: () => D(`ATA: Vous le voulez ? Prenez-le. Il fait peur aux tapis.
*set air_etoffe
*give etoffe_jaune
ATA: Il me reste d'un capitaine grec. Il disait que ça portait malheur. Il l'a payé, remarquez.`), pensee: 'Prendre ce carré jaune|Regarder l\'étoffe qui jure' },
  },
  hs: {
    porte: { n: 'la porte bleue', r: [165, 404, 283, 418], at: [305, 885, 'b'], exit: 'air_cour', son: 'porte', look: 'Deux mètres dix de cèdre et quatre cents clous. Derrière, la cour des Vents, où huit administrations se partagent un jet d\'eau.', pensee: 'Passer la porte bleue|Admirer la porte bleue' },
    heurtoirs: { n: 'les deux heurtoirs', r: [230, 535, 178, 110], at: [320, 885, 'b'], look: tour('Deux heurtoirs. Un grave pour les hommes, un clair pour les femmes. On sait qui frappe avant d\'ouvrir.', 'C\'est le premier système d\'identification sonore que je connaisse. Leïla dit que c\'est aussi le plus fiable.'), use: () => D('*sfx metal\nJe frappe avec le clair, pour voir.\nVOI: Entrez, madame !\nLe système n\'est pas parfait.'), pensee: { use: 'Essayer les heurtoirs', look: 'Comparer les deux heurtoirs' } },
    bougainvillier: { n: 'le bougainvillier', p: [[110, 40], [560, 0], [605, 205], [500, 215], [350, 215], [215, 350], [120, 430], [40, 450], [30, 300]], look: 'La couleur est insolente et la fleur minuscule : ce qu\'on prend pour des pétales, ce sont des feuilles. Encore un qui se fait passer pour un autre.' },
    colonne: { n: 'la colonne', r: [585, 235, 105, 490], look: tour('Chapiteau antique, fût romain, peinture de la semaine dernière. À Tunis, on ne jette pas une colonne sous prétexte que l\'empire a fermé.', 'Le peintre a signé derrière. Le Romain aussi.') },
    plateau: { n: 'le grand plateau de cuivre', r: [682, 292, 145, 165], at: [625, 885, 'b'], look: 'Un plateau à thé pour quarante personnes. Il frémit tout seul. Une vibration vient de la cour, à travers le mur.', use: tour('*sfx cloche\nUn coup d\'ongle, et tout le souk se retourne. Je salue.', '*sfx cloche\nLe même son, un peu plus grave. Il se souvient du premier coup. Le cuivre garde rancune.'), pensee: { use: 'Faire sonner le grand plateau > Recommencer', look: 'Écouter ce plateau qui frémit' } },
    pendules: { n: 'les pendules à vendre', r: [896, 325, 188, 285], at: [1060, 965, 'b'], look: 'Un régulateur de Vienne, un œil-de-bœuf, un coucou, une horloge de gare. Pas deux qui se ressemblent, pas deux qui soient d\'accord. Celles-là sont à vendre : personne ne leur a demandé l\'heure.' },
    cuivres: { n: 'les cuivres', r: [664, 460, 226, 150], at: [640, 965, 'b'], look: 'Aiguières, plateaux, cafetières. Un écriteau : « Antiquités du mois ». Au moins, c\'est daté.\nLe marchand emballe ses cafetières dans le journal du jour.', take: async () => { if (connait('journal_tunis')) return D('J\'ai déjà lu la cafetière.'); await D('*sfx papier\nJe déshabille une cafetière. Le café du Commerce attendra, les nouvelles non.'); await trouve('journal_tunis'); }, pensee: { take: 'Emprunter le journal d\'une cafetière', look: 'Regarder les cuivres' } },
    lanterne: { n: 'la lanterne', r: [980, 20, 96, 192], look: 'Un gamin me propose un pigeon grillé sur un bâton, sous cette lanterne. J\'ai déjà donné, à Alger.' },
    parfums: { n: 'l\'étal du parfumeur', r: [1240, 390, 275, 215], at: [1400, 806, 'b'], look: 'Jasmin, rose, géranium. Des flacons roses, des flacons jaunes. Un rideau, au fond. Il flotte une odeur de fleur, de cuir mouillé et de regret.', talk: () => airParfumeur(), pensee: { talk: 'Parler au rideau du parfumeur > Reparler au rideau', look: 'Respirer, prudemment' } },
    tapis: { n: 'l\'étal des tapis', p: [[1600, 340], [1790, 350], [1790, 590], [1800, 725], [1595, 725], [1590, 590]], at: [1690, 806, 'b'], look: 'Des nœuds de Kairouan, serrés comme des secrets de famille. Et un tapis « volant », avec un supplément pour l\'assurance.', talk: () => airTapis(), pensee: { talk: 'M\'approcher du marchand de tapis > Retenter ma chance', look: 'Compter les nœuds de loin' } },
    fontaine: { n: 'la fontaine', r: [1945, 470, 435, 295], at: [2160, 822, 'b'], geste: 'crouch', look: () => D(F.air_remontoir ? 'De l\'eau, des noyaux d\'olive et des vœux. Rien d\'autre ne brille.' : 'Un petit bateau de papier tourne en rond dans le bassin. Il est monté par un noyau d\'olive.\nSous lui, au fond, quelque chose de doré. En forme de papillon.'), take: () => airFontaine(), pensee: { take: 'Plonger la main dans le bassin > Fouiller encore le bassin', look: 'Me pencher sur le bassin' } },
    minaret: { n: 'le minaret', r: [2265, 160, 75, 185], look: 'Carré, à la manière du Maghreb. Le muezzin règle ses heures sur le soleil. Il est le seul, dans cette ville, à ne pas avoir touché à sa montre en avril.' },
    toits: { n: 'les terrasses blanches', r: [2060, 270, 200, 90], look: 'La médina, côté ciel. Les femmes y étendent le linge et les nouvelles. Les nouvelles sèchent plus vite.' },
    jalousies: { n: 'les jalousies vertes', r: [2465, 210, 265, 320], look: tour('On voit la rue, la rue ne vous voit pas. C\'est l\'inverse du journalisme.', 'Un volet vient de bouger. Quelqu\'un me regarde regarder.') },
    escalier: { n: 'l\'escalier de la gare', p: [[2450, 800], [2500, 660], [2620, 500], [2790, 440], [2790, 850], [2620, 830]], at: [2600, 880, 'r'], exit: () => airGare('souk'), look: 'Il monte à la gare du chemin de fer électrique. Vingt minutes jusqu\'à La Goulette, et un quart d\'heure de plus jusqu\'à la tour.', pensee: 'Prendre le train de la côte|Regarder où mène l\'escalier' },
  },
});
async function airGare(d) {
  const L = [], but = []; if (d === 'souk') { L.push('Monter à la tour du Vent, au-dessus de la rade.'); but.push('air_tour'); } else { L.push('Redescendre à la médina.'); but.push('air_tunis'); }
  L.push('Aller au port, et attendre la nuit.'); but.push('port'); L.push('Rester ici.'); but.push(null); const i = await choose(L); if (but[i] !== 'port') return but[i];
  const m = airManque(); if (m) { await D(m); return null; } const j = await choose(['Partir pour La Goulette. Je ne reviendrai pas ici.', 'Encore un moment.']); if (j) return null; await airNuit(); return null;
}
function airManque() {
  if (!has('horloge_bord')) return F.air_gris ? 'Pas sans l\'horloge du bac. Le capitaine ne me croira que si elle me croit d\'abord.' : 'Arriver au port les mains vides ? J\'ai déjà eu deux cafés et une chaise. L\'horloger en sait peut-être davantage.';
  if (!has('depeche_demain')) return 'Il me faut une preuve. Quelque chose d\'écrit, de daté et de honteux.';
  if (!F.air_idee) return 'Et une fois à bord, je fais quoi ? Il faut que j\'en parle à Leïla. Elle est dans la cour.'; const v = airV();
  if (v === 'ruse') return !has('formulaire_sante') ? 'Il me manque un formulaire de la Santé maritime. Un vrai.' : !has('tampon_ancre') ? 'J\'ai le formulaire. Sans tampon, c\'est du papier vert.' : !has('bleu_methylene') ? 'Une épidémie sans symptôme, c\'est une rumeur. Il me faut du bleu.' : null;
  if (v === 'equipe') return !F.air_tour_ok ? 'La tour n\'est pas encore réglée. C\'est tout notre plan.' : !F.air_air ? 'Leïla m\'a demandé de retenir l\'air de la Compagnie. Les quatre signes de la cour.' : null;
  return !F.air_manche_su ? 'Comment entre-t-on dans une chaufferie sans passer par la porte ? L\'horloger a réparé leur manomètre.' : !has('gants_gauches') ? 'Tourner des vannes brûlantes à mains nues ? J\'ai besoin de mes mains. J\'écris mal, mais j\'écris.' : !has('plan_vapeur') ? 'Je ne vais pas ouvrir des vannes au hasard. Leïla m\'a proposé un croquis.' : null;
}
async function airHorloger() {
  if (!F.air_hor) await D(`HOR: Ne me demandez pas l'heure. Tout le monde me demande l'heure.
Vous êtes horloger.
HOR: Et le boulanger, vous lui demandez s'il a faim ?
*set air_hor`);
  await tree('air_hor', [
    { q: 'Pourquoi vos horloges ne sont-elles pas d\'accord ?', a: `HOR: Elles ne sont pas à moi. Une horloge prend les habitudes de la maison où elle vit.
HOR: Le boulanger avance la sienne, parce que son apprenti dort comme une pierre. Le coiffeur retarde la sienne : un client pressé s'en va. Le notaire paie pour avoir l'heure juste. C'est le seul de mes clients qui s'ennuie.
HOR: La veuve Zerbib a arrêté la sienne un soir. Elle me l'apporte chaque année pour la poussière. Surtout pas pour la réparation.
Et la cinquième ?
HOR: La cinquième habite en mer.
*set air_clients` },
    { q: 'Un homme en gris est venu, ce matin ?', a: `HOR: Il m'a demandé de réparer une horloge qui marchait. Celle du bac.
Que voulait-il ?
HOR: Qu'elle avance de vingt minutes. J'ai dit : pourquoi ? Il a payé double, et il a renversé mes étiquettes en partant.
HOR: Il faut connaître Zammit, le capitaine. En trente ans, il n'a jamais quitté ce port à l'heure. Un jour, il a attendu un chien.
HOR: Votre monsieur tenait beaucoup à ce qu'il soit ponctuel demain.
Pour sauter à l'heure annoncée, il faut d'abord partir à l'heure.
*set air_gris` },
    { q: 'Je voudrais porter cette horloge au capitaine.', if: () => F.air_gris && !F.air_horloge, keep: 1, a: () => airDemandeHorloge() },
    { q: 'Qui jouait au bateau dans la fontaine ?', if: () => F.air_vu_bateau || F.air_remontoir, a: `HOR: Sadok, mon apprenti. Douze ans. Il jouait au capitaine toute la journée, avec ma clef de remontoir pour gouvernail.
HOR: Ce matin, il a cessé de jouer. Il s'est engagé comme mousse sur le bac. Il m'a dit : « Maître, les horloges ne vont nulle part. »
*wait 400
HOR: Il n'a pas tort. Mais elles rentrent dîner.
*set air_sadok` },
    { q: 'Qu\'est-ce qui ferait descendre cent douze personnes d\'un bateau ?', if: () => airV() === 'ruse' && F.air_idee, a: `HOR: La police, non. La mer, non plus. En 1911, pendant le choléra, j'ai vu un paquebot se vider en dix minutes. Un seul papier, signé de l'Institut Pasteur.
HOR: Le papier, ils s'en moquaient. Ils ont regardé leur voisin, et le voisin partait.` },
    { q: 'J\'aurais besoin de vous, cette nuit. Et de la tour.', if: () => airV() === 'equipe' && F.air_idee && !F.air_hor_ok, keep: 1, a: () => airRecrute() },
    { q: 'À quoi ressemble la clef de la tour, déjà ?', if: () => airV() === 'equipe' && F.air_hor_ok && !has('clef_tour'), keep: 1, a: 'HOR: En fer. Le panneton en croissant de lune. Un ruban vert. Ma femme l\'avait noué pour que je ne la perde pas.' },
    { q: 'Comment entre-t-on dans la chaufferie du bac, sans passer par la porte ?', if: () => airV() === 'action' && F.air_idee, a: `HOR: J'ai réparé leur manomètre, en mars. Sadok m'accompagnait. Il s'est penché sur la grande manche à air du pont, et il a disparu.
HOR: Elle tombe droit sur les chaudières. Il est ressorti noir et content. Ses mains, moins : tout est brûlant, en bas. Il a mis un mois à retenir une vis.
Il me faut des gants.
*set air_manche_su` },
    { q: 'Et pour vous, quelle heure est-il ?', a: `HOR: L'heure de fermer, si je m'écoute. L'heure du thé, si vous restez.
Et à votre montre ?
HOR: Je n'ai pas de montre. Un médecin ne se promène pas avec un malade au poignet.` },
    { q: 'Je vous laisse travailler.', end: 1 },
  ]);
}
async function airDonneClef() {
  if (!has('remontoir')) return; await D(`*pose reach
*lose remontoir
*set air_clef_ok
HOR: Ma clef ! Où était-elle ?
Au fond de la fontaine, sous un cargo.
HOR: Il a fait naufrage avec. Il faudra lui expliquer que le capitaine rend les clefs avant de couler.
*sfx mecanisme
HOR: Voilà. L'horloge du bac est remontée pour huit jours.
*pts air_clef_ok 5`); if (!F.air_etiq) await D('HOR: Il reste ces étiquettes. Je reconnais mes horloges à l\'oreille, mais ce monsieur les a fait taire en les secouant. Regardez-les, vous. Vous avez l\'œil des gens qui fouillent.\n*set air_demande');
  else await airRemise();
}
async function airDemandeHorloge() {
  if (F.air_etiq && F.air_clef_ok) return airRemise();
  await D(F.air_etiq ? 'HOR: Elle est à vous. Mais sans ma clef, elle s\'arrêtera cette nuit, et le capitaine croira que c\'est le destin. Sadok l\'a perdue près de l\'eau.\n*set air_vu_bateau' : `HOR: Volontiers. Laquelle est-ce ?
Vous ne savez plus ?
HOR: Je les reconnais à leur tic-tac. Il les a tant secouées qu'elles ont toutes le même : elles ont peur. Et mes étiquettes sont par terre.
HOR: Dites-moi à qui est chacune. ${F.air_clef_ok ? '' : 'Et retrouvez ma clef de remontoir. Sadok l\'a perdue près de l\'eau. '}Je ne confie pas une horloge à quelqu'un qui ne sait pas la regarder.
*set air_demande`); if (!F.air_clef_ok) F.air_vu_bateau = 1;
}
async function airEtiquettes() {
  if (F.air_etiq) return D('Tout est en ordre. Je n\'ose plus éternuer.'); if (!F.air_clients) return D('Cinq étiquettes : boulanger, coiffeur, notaire, veuve Zerbib, bac de Malte. Je ne sais rien de ces gens. L\'horloger, si.');
  if (![1, 2, 3, 4, 5].every(i => F['air_h' + i])) return D('Je n\'ai pas encore regardé toutes les horloges de près. On ne date pas un objet de l\'autre bout de la table.');
  const ok = await essai('deduction', { titre: 'Cinq horloges, cinq maisons', aide: 'Cliquez sur les cases pour rendre chaque horloge à son propriétaire. Cherchez les traces laissées par le métier de chacun.', sujets: ['La pendule noire', 'Le gros réveil', 'L\'horloge de laiton', 'Le cartel doré', 'La pendulette'], cases: ['le boulanger', 'le coiffeur', 'le notaire', 'la veuve Zerbib', 'le bac de Malte'], bon: [3, 0, 4, 1, 2],
    indices: ['Deux horloges avancent : le réveil et le laiton. Une retarde : le cartel. Une est juste, une est arrêtée.', 'Le boulanger avance la sienne pour réveiller son apprenti.', 'Le coiffeur retarde la sienne pour garder ses clients.', 'Celle du bac vit en mer. On vient de l\'avancer.', 'Le notaire paie pour l\'heure juste.', 'La veuve a arrêté la sienne un soir.', 'Farine, sel, lavande, encre : tout laisse des traces.'], non: 'L\'horloger tousse. Une de ces étiquettes le peine.' });
  if (!ok) return; await D('*pose crouch\n*sfx papier\n*wait 700'); F.air_etiq = 1; gagne('air_etiq', 15); await D(`*pose reach
*sfx papier
*wait 400
*pose
*walk 1150 905 l
HOR: La farine, le sel, le savon à barbe, l'encre. Et madame Zerbib.
HOR: Dix heures dix. Il est mort un mardi. Vous avez vu qu'elle l'astique.
*wait 400
Je l'ai vu.
HOR: Alors vous savez regarder une horloge.`);
  if (F.air_clef_ok) await airRemise(); else { F.air_vu_bateau = 1; await D('HOR: Il me manque ma clef de remontoir. Sadok l\'a perdue, près de l\'eau. Sans elle, celle du bac s\'arrêtera cette nuit.'); }
}
async function airRemise() {
  if (F.air_horloge) return; await D(`*set air_horloge
*give horloge_bord
HOR: Dites à Zammit que ce n'est pas moi. J'ai avancé son horloge, oui. Mais j'ai mal dormi d'avance.
HOR: Et dites à Sadok qu'il a oublié son goûter.
*pts air_horloge 10`);
}
async function airRecrute() {
  if (!F.air_etiq) return D('HOR: Cette nuit, monsieur ? Je n\'ai pas fini cette journée. Aidez-moi d\'abord à retrouver mes clients.');
  if (!F.air_horloge) return D('HOR: Finissons celle du bac. Une chose à la fois. C\'est la définition du temps.');
  await D(`Je voudrais que la tour sonne sept heures quand il en sera cinq.
HOR: ...
HOR: Vous me demandez de voler deux heures à quarante mille personnes. Pendant leur sommeil.
Je les rendrai demain.
HOR: On ne rend pas les heures, monsieur. J'ai soixante-dix ans, j'ai essayé.`);
  await D(F.air_sadok ? `Sadok est à bord du bac.
*wait 700
HOR: Alors je ne mens pas, monsieur. Je répare.` : `Votre apprenti, Sadok. Où est-il, ce soir ?
HOR: Il s'est engagé comme mousse, ce matin. Sur le...
*wait 700
HOR: Sur le bac. Alors je ne mens pas, monsieur. Je répare.
*set air_sadok`);
  await D(`HOR: Il faut ouvrir le coffret de la tour. J'avais la clef. Je l'ai perdue cet hiver, et je n'ai pas osé la réclamer : il aurait fallu avouer que je l'avais.
Comment est-elle ?
HOR: Grande, en fer. Le panneton taillé en croissant de lune. Un ruban vert. C'est ma femme qui l'avait noué, pour que je ne la perde pas.
HOR: Trouvez-la, et je vous rejoins là-haut.
*set air_hor_ok
*set air_d_clef
*pts air_hor_ok 5`);
}
async function airFontaine() {
  if (!F.air_remontoir) return D(`*set air_remontoir
*sfx goutte
*give remontoir
Une petite clef de laiton. Le bateau de papier s'est échoué dessus. Ou il l'avait à bord.
*pts air_remontoir 5`); if (!F.air_franc) return D(`*set air_franc
*sfx goutte
*give franc_voeu
Un franc. J'emprunte un vœu. Je laisserai celui de quelqu'un d'autre à la place.`); return D('J\'ai les manches mouillées et la conscience humide. Ça suffit.');
}
async function airSicle() {
  if (connait('sicle_tanit')) return D('APA: Encore vous ? Ne touchez plus à mon safran.');
  if (!has('franc_voeu')) return D(`Du bronze de Carthage. Vingt-trois siècles, et il pèse des épices.
APA: On ne touche pas à la balance ! Si vous prenez mon poids, donnez-moi un poids.
Il lui faut une autre pièce. N'importe laquelle.`);
  await D(`APA: Qu'est-ce que vous faites ?
J'échange votre vieille pièce contre une neuve.
*lose franc_voeu
APA: Elle pèse pareil ?
Un peu moins. Mais elle a cours.
APA: Alors j'y gagne. Vous n'êtes pas doué en affaires, monsieur.`); await trouve('sicle_tanit'); await D('Tanit d\'un côté, un cheval et un palmier de l\'autre. J\'ai honte. Un peu. Pas assez pour la lui rendre.');
}
async function airParfumeur() {
  await tree('air_apa', [
    { q: 'Il y a quelqu\'un, derrière ce rideau ?', a: `APA: Oui. Moi. Je ne sors pas. J'ai composé un parfum, ce matin. Il est raté, et il est sur moi.
On peut faire quelque chose ?
APA: Rester de votre côté.` },
    { q: 'Que vendez-vous de bon ?', a: `APA: Jasmin, rose, géranium. Pour les touristes, la même chose avec une étiquette en anglais.
APA: Une dame est venue tout à l'heure se faire photographier devant mes flacons. Puis devant la porte bleue. Puis devant un âne. Elle n'a rien senti. Pas même l'âne.` },
    { q: 'Il me faudrait quelque chose qui teigne la langue en bleu.', if: () => airV() === 'ruse' && F.air_idee && !has('bleu_methylene'), keep: 1, a: () => airBleu() },
    { q: 'Un homme en gris vous a acheté quelque chose ?', a: `APA: De l'eau de Cologne. De Cologne, à Tunis ! Je lui ai proposé du jasmin. Il m'a répondu que les fleurs, il préférait les envoyer.
APA: Il en a commandé cent douze bouquets. Pour demain midi. Livrés au port.
*wait 500
Il a pensé aux couronnes avant de penser aux morts.` },
    { q: 'Je vous laisse mûrir.', end: 1 },
  ]);
}
async function airBleu() {
  await D(`${F.air_apa_bleu ? 'APA: Toujours la langue bleue ?' : `APA: Enfin une question intéressante. Du bleu de méthylène. Les médecins en donnent. Deux gouttes, et la langue est bleue pour la journée.
C'est sans danger ?
APA: Le reste devient bleu aussi. Mais plus tard, et en privé.
APA: J'en ai un flacon. Je ne veux pas d'argent. Je veux la vérité.`}
APA: Vous qui êtes un homme de science : qu'est-ce que je sens ? Franchement ?
*set air_apa_bleu`);
  const i = await choose(['Le jasmin. Un très beau jasmin.', 'Un chameau qui aurait mangé un jasmin.', 'Rien. Absolument rien.']);
  if (i !== 1) return D(i ? 'APA: Rien ? Les mouches sont parties, monsieur. Même elles ont une opinion.' : 'APA: Menteur. Ma mère m\'a dit la même chose, en pleurant.');
  await D(`APA: ...
APA: Un chameau. Oui. C'est exactement ça. C'est le cuir : j'ai mis trop de cuir.
APA: Vous êtes le premier honnête homme de la journée. Glissez la main sous le rideau. Ne respirez pas.
*give bleu_methylene
*pts air_bleu 10`);
}
async function airTapis() {
  await tree('air_ata', [
    { q: 'Bonjour. Je ne veux pas de tapis.', a: `ATA: Ça tombe bien. Je ne veux pas en vendre.
Ah.
ATA: Mon père disait : « N'insiste jamais. » Il est mort riche, avec quatre cents tapis.` },
    { q: 'Celui-ci n\'est pas mal, pourtant.', a: `ATA: Non. Il est bien trop beau pour vous. Je le dis par amitié.
Combien ?
ATA: Vous voyez ? C'est ce que je craignais. Vous êtes en train de l'aimer.
Je recule d'un pas. On ne sort pas facilement de ce genre de conversation. On en ressort avec un tapis.` },
    { q: 'Vous prenez le bac, demain ?', a: `ATA: Moi ? Non. Mon beau-frère. On lui a offert la place. Un Américain, très riche, qui aime les familles.
Il n'est pas très riche.
ATA: Vous le connaissez ?
De réputation.` },
    { q: 'Je reviendrai quand je n\'aurai besoin de rien.', end: 1 },
  ]);
}

/* ================= LA COUR DES VENTS ================= */
const airPorte = (n, r, at, look, use, pensee) => ({ n, r, at, look, use, son: 'porte', pensee: pensee || { use: 'Frapper à ' + n + ' > Frapper encore', look: 'Lire la plaque de ' + n } });
R('air_cour', {
  ch: 4, name: 'La cour des Vents', bg: 'bg_air_cour', amb: 'marche', music: 'medina', sc: [750, 225, 1000, 480],
  walk: [[75, 772], [600, 756], [628, 790], [750, 812], [1165, 812], [1292, 790], [1318, 756], [1845, 772], [1850, 860], [1810, 905], [1808, 1045], [112, 1045], [108, 905], [78, 860]],
  obs: [pave(1205, 846, 1375, 866)],
  fg: [{ z: 2000, p: [[0, 0], [160, 0], [100, 80], [90, 160], [140, 205], [128, 270], [80, 330], [82, 365], [62, 375], [48, 850], [70, 870], [72, 890], [100, 915], [98, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1750, 0], [1830, 80], [1835, 155], [1778, 205], [1800, 275], [1845, 320], [1840, 365], [1862, 375], [1872, 850], [1850, 870], [1850, 890], [1818, 915], [1818, 1080], [1920, 1080]] }],
  entry: { def: [1700, 850, 'l'], air_tunis: [1700, 850, 'l'] },
  first: `Une cour, un jet d'eau, huit portes. Et au-dessus des toits, assez de tuyaux d'orgue pour une cathédrale.
*sfx vent
L'air passe dedans. On dirait que quelqu'un d'énorme réfléchit.
LEI: Vous avez mis du temps.
J'ai été retenu par un parfum.`,
  actors: { lei: { c: 'LEI', x: 1470, y: 872, flip: true, at: [1590, 890, 'l'], talk: () => airLeilaCour(), look: tour('Leïla a remis son casque autour du cou, et elle écoute quand même. Elle a l\'air de prendre le pouls du quartier.', 'Elle est revenue chez elle cet après-midi. Elle n\'en a parlé à personne. Même pas à moi.'), pensee: 'Parler à Leïla > Reparler à Leïla|Regarder travailler Leïla', on: {
    lettre_jones: `LEI: Votre signature ?
En mieux.
LEI: Alors quelqu'un, à Paris, s'entraîne à être vous. C'est un métier ingrat.`, depeche_demain: `LEI: Six heures cinquante-sept. Trois minutes avant sept heures. À Lisbonne, c'était trois minutes avant minuit.
LEI: Il aime cet intervalle. C'est le temps qu'il lui faut pour avoir eu raison.`, horloge_bord: 'LEI: Vingt minutes d\'avance. Même en partant en retard, Zammit serait en mer au moment de l\'explosion.', bleu_methylene: 'LEI: Du bleu de méthylène ? J\'en ai bu un verre par erreur, en deuxième année. Je n\'en dirai pas plus.', tampon_ancre: 'LEI: L\'ancre est à l\'envers. Personne ne vérifie jamais un tampon. On vérifie qu\'il y en a un.', gants_gauches: 'LEI: Deux mains gauches. Vous n\'aviez pas besoin d\'aide pour ça.', '*': 'LEI: Rangez ça. J\'essaie d\'entendre la mer.' } } },
  props: {
    appareil: { img: 'pr_air_enregistreur', x: 1290, y: 864, h: 150, n: 'l\'appareil de Leïla', at: [1290, 905, 'b'], look: tour('Un graveur de disques portatif. Douze kilos, « portatif » étant un mot d\'ingénieur.', 'Elle grave le vent. Elle dit qu\'il faut toujours avoir l\'original de quelque chose.'), use: () => D('LEI: Ne touchez pas au bras.\nJe n\'allais pas...\nLEI: Vous alliez.'), pensee: { use: 'Toucher au graveur de Leïla', look: 'Examiner le graveur de disques' } },
    affiche: { img: 'pr_air_affiche', x: 262, y: 632, z: 703, h: 74, n: 'le règlement de la Compagnie', at: [255, 805, 'b'], near: 1, look: tour(`« Compagnie des Bacs. Article 7. Si le bac n'a pas quitté le quai à sept heures du matin, HEURE DE LA TOUR, le prix du billet est remboursé en espèces au guichet du quai, pendant un quart d'heure. »
Dessous, au crayon : « Jamais arrivé. Zammit part tard, mais il part. »
*set air_reglement
Et encore dessous : « Perdu à bord, gants de chauffeur, amiante, noirs de charbon, deux mains gauches. S'adresser aux Objets trouvés. »
*set air_d_gants`, `Article 7 : pas parti à sept heures, heure de la tour, on rembourse. Et ces gants : amiante, noirs de charbon, deux mains gauches.`), pensee: 'Lire le règlement jusqu\'au bout > Relire le règlement' },
  },
  hs: {
    bacs: airPorte('la porte de la Compagnie des Bacs', [112, 500, 100, 245], [165, 808, 'b'], '« Compagnie des Bacs. Ouvert quand nous sommes là. »', () => airBacs()),
    sante: airPorte('la porte de la Santé maritime', [300, 405, 105, 335], [352, 800, 'b'], '« Santé maritime. Les malades sont priés de prévenir. »', () => airSante()),
    objets: airPorte('la petite porte des Objets trouvés', [464, 520, 98, 214], [512, 795, 'b'], '« Objets trouvés. » La plaque elle-même ne va pas avec la porte. Ils ont dû la trouver.', () => airObjets()),
    reclam: airPorte('la porte des Réclamations', [628, 500, 80, 230], [590, 800, 'b'], '« Réclamations. » Le bois est usé à hauteur de poing.', tour(`AGU: Vous avez déjà voyagé avec nous ?
Pas encore.
AGU: Alors vous êtes satisfait. Au suivant.`, `Je viens me plaindre d'un naufrage.
AGU: Date ?
Demain.
AGU: Nous ne prenons pas les réclamations d'avance. Les gens en abuseraient.`, 'AGU: Écrivez-nous. Nous répondons à tout, dans l\'ordre d\'arrivée. Nous en sommes à 1931.')),
    abonnements: airPorte('la porte des Abonnements', [1213, 505, 82, 225], [1335, 800, 'b'], '« Pour s\'abonner au bac : sonner. Pour se désabonner : écrire au siège, à La Valette, en latin. »', tour(`AGU: Félicitations, monsieur ! Vous venez de sonner. Vous êtes abonné.
Je n'ai rien signé.
AGU: C'est toute la beauté de la formule.`, `Je voudrais arrêter mon abonnement.
AGU: Quel dommage. Avant de nous quitter, acceptez deux mois gratuits.
Non.
AGU: C'est noté. Deux mois gratuits, puis douze.`)),
    archives: airPorte('la petite porte des Archives', [1356, 522, 98, 219], [1405, 800, 'b'], 'Le trou de la serrure siffle un la, très juste.', tour('AGU: Chut ! Je classe les courants d\'air. Vous venez de mélanger juin et juillet.', 'AGU: Le professeur anglais ? Trois jours il est resté, il y a trois ans. Il demandait si on avait gardé le vent de 1931.\n*wait 400\nAGU: Pas celui-là. J\'étais désolée pour lui.')),
    direction: airPorte('la grande porte de la Direction', [1497, 385, 106, 360], [1552, 800, 'b'], '« Direction. » La plus haute porte, et la serrure la plus propre. Personne n\'y a jamais mis de clef.', tour(`AGU: Le directeur n'est pas là.
Quand revient-il ?
AGU: Il faudrait d'abord qu'il vienne.`, 'AGU: Je lui transmettrai. Il lit tout. Enfin, je suppose. Je n\'ai jamais vu personne ressortir.')),
    rue: { n: 'la porte de la rue', r: [1703, 500, 116, 250], at: [1762, 805, 'b'], exit: 'air_tunis', son: 'porte', look: 'Elle donne sur le souk. C\'est la seule des huit qui mène quelque part.', pensee: 'Retourner au souk' },
    bassin: { n: 'le bassin', r: [720, 665, 485, 105], at: [960, 850, 'b'], look: 'L\'eau tombe, chasse l\'air dans une conduite, et l\'air monte dans les tuyaux. Un Grec d\'Alexandrie faisait déjà ça, trois siècles avant notre ère. On l\'a oublié, puis réinventé, puis oublié. L\'histoire des sciences, en somme.', use: () => airFrise(1), pensee: { use: 'Boucher un instant l\'arrivée d\'eau', look: 'Comprendre comment l\'eau joue de l\'orgue' } },
    jet: { n: 'le jet d\'eau', r: [848, 440, 230, 215], look: 'Cinq cents litres à l\'heure, pour le plaisir. L\'administration a calculé que c\'était moins cher qu\'un concierge.' },
    frise: { n: 'la frise des arcades', r: [830, 330, 260, 66], look: () => airFrise(0), pensee: 'Déchiffrer la frise > Relire la frise' },
    orgue: { n: 'le grand orgue', p: [[720, 250], [850, 130], [925, 10], [995, 10], [1090, 110], [1205, 250], [1205, 325], [720, 325]], look: tour('Du marbre creusé, haut comme un immeuble. Celui du milieu descend si bas que je l\'entends surtout avec les genoux.', 'J\'ai déjà vu des dessins de ce genre. Pas dans un palais. Dans une grotte, à côté d\'une mer qui ne faisait pas de bruit.') },
    gauche: { n: 'les tuyaux de l\'ouest', r: [400, 0, 230, 380], look: 'Ceux-là jouent quand le vent vient de la terre. Les vieux du quartier ferment alors leurs volets. Ils disent que c\'est pour la poussière.' },
    droite: { n: 'les tuyaux de l\'est', r: [1300, 0, 260, 380], look: 'Ceux-là répondent à la mer. Un quart de ton au-dessus des autres. Leïla prétend que c\'est exprès, et que ça la rend folle.' },
    ciel: { n: 'les nuages', r: [520, 10, 300, 135], look: 'Trois nuages. À Tunis, en juin, c\'est un événement. Quelqu\'un doit être en train de leur demander leurs papiers.' },
  },
});
const airFrise = b => D(`${b ? '*pose crouch\nJe pose la main sur l\'arrivée d\'eau. Le bassin hoquette.\n' : ''}Quatre signes au-dessus des arcades : une vague, une cloche, un vent, une cloche.
*sfx vent
*wait 300
${b ? 'Quatre notes tombent des toits. Grave, haut, moyen, haut.' : 'Et c\'est ce que joue l\'orgue, à chaque rafale. Quatre notes, toujours les mêmes.'}
${F.air_air ? 'Vague, cloche, vent, cloche. Je le siffle, maintenant.' : 'LEI: L\'air de la Compagnie. Au port, le haut-parleur le joue avant chaque annonce. Sans lui, les gens n\'écoutent pas : ils pensent que c\'est un particulier.'}
*set air_air`).then(() => gagne('air_air', 5));
async function airLeilaCour() {
  await tree('air_lei', [
    { q: 'Comment vide-t-on un bateau dont personne ne veut descendre ?', if: () => !F.air_idee, a: () => airIdee() },
    { q: 'Il me faudrait ce croquis des vannes.', if: () => airV() === 'action' && F.air_idee && !has('plan_vapeur'), keep: 1, a: () => D('LEI: Tenez. J\'ai mis des flèches. Ne les regardez pas de trop haut.\n*give plan_vapeur') },
    { q: 'Que faites-vous à ces tuyaux ?', a: `LEI: Je les écoute. Un bey du siècle dernier aimait la musique et détestait les musiciens. Il a fait construire un orgue qui joue seul, avec le vent et la fontaine.
LEI: Vale est venu le mesurer, il y a trois ans. J'étais son assistante. Il est resté debout ici trois jours. Le dernier soir, il pleurait. J'ai cru que c'était le pollen.
*wait 300
LEI: Il n'y a pas de pollen, à cette saison.` },
    { q: 'Pourquoi ne pas prévenir la police ?', a: `LEI: Vous avez déjà essayé.
Je suis américain. Vous seriez plus convaincante.
LEI: Le 9 avril de l'an dernier, ils ont tiré sur une manifestation. Depuis, quand un Tunisien entre au commissariat pour signaler un danger, on lui demande lequel il représente.
LEI: J'avais un cousin qui voulait seulement traverser la place, ce jour-là.
Il va bien ?
LEI: Il ne traverse plus les places.` },
    { q: 'Ça vous fait quoi, de rentrer chez vous ?', a: `LEI: Ma mère raconte à tout le quartier que je suis infirmière. C'est plus simple que d'expliquer les ondes.
LEI: À quatre heures, une voisine m'a amené un enfant sourd d'une oreille. C'était un pois chiche. Je l'ai sorti avec une pince à dénuder.
Donc, vous êtes infirmière.
LEI: Ne le dites pas à ma mère. Elle aurait raison.` },
    { q: 'Les places du bac ont été payées par le docteur Jones.', if: () => F.air_billets, a: `LEI: Vous m'aviez dit que vous étiez à découvert.
Ce n'est pas moi. C'est une lettre de Paris, avec ma signature.
LEI: Donc demain, on cherchera l'homme qui a rempli ce bateau. Et on le trouvera sur le quai, avec un fouet, en train de crier qu'il savait.
*wait 400
LEI: C'est soigné. Je déteste ça, mais c'est soigné.` },
    { q: 'Je continue mon tour des portes.', end: 1 },
  ]);
}
async function airIdee() {
  F.air_idee = 1; gagne('air_idee', 5); await D('LEI: Vous leur dites la vérité.\nJ\'ai essayé la vérité trois fois depuis l\'hydravion. On m\'a offert un café.');
  if (airV() === 'ruse') return D(`LEI: Alors, mentez. Vous avez dit à Paris que vous préfériez la ruse. Qu'est-ce qui fait fuir des gens sans qu'ils se battent ?
Une maladie.
LEI: Avec un certificat. Un vrai formulaire, un vrai tampon, un faux docteur.
Je suis docteur.
LEI: C'est bien ce que je dis.
Il faut aussi un symptôme. Quelque chose qu'ils voient sur leur voisin, et qu'ils craignent sur eux. Une langue bleue, par exemple.
LEI: Vous avez déjà fait ça ?
J'enseigne en première année.
Un formulaire, un tampon, du bleu. Le parfumeur du souk doit s'y connaître en couleurs.`);
  if (airV() === 'equipe') return D(`LEI: Vous avez lu le règlement affiché là-bas ? Article sept. Si le bac n'est pas parti à sept heures, la Compagnie rembourse.
Et alors ?
LEI: Et alors, vous connaissez quelqu'un qui reste assis quand on rembourse ?
Il part à six heures et demie.
LEI: Sauf si sept heures arrivent avant. « Heure de la tour. » Pas l'heure du soleil, pas la vôtre. Celle de la tour.
J'ai déjà fait sonner minuit trop tôt, à Lisbonne.
LEI: Et ça a marché ?
Un honnête homme a changé de jour.
LEI: Là, il faut que toute la ville en change. L'horloger réglera la tour. Moi, je prendrai le micro du quai. Et vous, retenez l'air de la Compagnie : il est gravé au-dessus des arcades. Sans ces quatre notes, personne n'écoute.`);
  return D(`LEI: Vous n'allez pas tirer cent douze personnes par le col.
Non. Mais rien ne vide une salle comme une chaudière qui se plaint.
LEI: De la vapeur plein le pont, sans blesser personne. Vous savez que c'est de la plomberie ?
J'ai une amie ingénieure.
LEI: J'en ai une aussi. Elle trouve l'idée stupide. Elle va vous dessiner les vannes.
*give plan_vapeur
LEI: Trouvez comment descendre là-dedans sans passer par la porte. Demandez à l'horloger, il a réparé leur manomètre. Et couvrez-vous les mains.`);
}
async function airBacs() {
  if (!F.air_billets) return D(`AGU: Compagnie des Bacs ! Nous sommes fermés.
Vous me répondez.
AGU: Pour vous dire que nous sommes fermés.
Qui a pris les cent douze places de demain ?
AGU: Un seul client. Un bienfaiteur ! Cent douze passages pour Malte, offerts aux familles, pour la Saint-Jean. Payés d'avance, par lettre, de Paris.
AGU: Un certain docteur Jones. De l'université.
*pose shock
*sfx papier
La lettre passe sous la porte. Le chèque était bon. C'est donc que je ne l'ai pas signé.
*give lettre_jones
*set air_billets
*pts air_billets 10`);
  await tree('air_bacs', [
    { q: 'Annulez le départ. Ce bateau va sauter.', a: `AGU: Il me faut un avis de la Santé maritime. Deuxième porte.
Et si la Santé refuse ?
AGU: Alors vous passez aux Réclamations. Quatrième porte.
Et si les Réclamations refusent ?
AGU: Alors vous revenez me voir, et je vous dis que nous sommes fermés.` },
    { q: 'Je suis le docteur Jones.', a: `AGU: Le bienfaiteur ? Ici ?
*wait 300
AGU: Dites, monsieur Jones. Pour l'an prochain, il y aurait aussi Pantelleria.` },
    { q: 'Le capitaine Zammit, quel homme est-ce ?', a: `AGU: Il part en retard, il chante en montant l'ancre et il pleure au retour. En trente ans, il n'a jamais perdu un passager.
AGU: Une fois, il en a ramené un de trop. On n'a jamais su qui c'était. Il vient encore, tous les étés.` },
    { q: 'Bonne fermeture.', end: 1 },
  ]);
}
async function airSante() {
  if (!has('formulaire_sante')) return D(`AGU: Santé maritime, j'écoute. De quoi souffrez-vous ?
Il faut retenir le bac de Malte. Il va couler.
AGU: Ce n'est pas une maladie.
C'est mortel.
AGU: Beaucoup de choses sont mortelles et ne relèvent pas de mon service. De toute façon, je n'ai plus de tampon. Perdu lundi. Manche de buis, encre violette, et il imprime une ancre à l'envers. Sans lui, je n'existe pas.
*set air_d_tampon
AGU: Prenez toujours un formulaire. Nous en avions commandé quarante. On nous en a livré quarante mille.
*sfx papier
*give formulaire_sante`);
  await tree('air_sante', [
    { q: 'Comment est ce tampon, déjà ?', if: () => !has('tampon_ancre'), keep: 1, a: 'AGU: Manche de buis. Encre violette. Il imprime une ancre à l\'envers. On nous l\'a reproché, puis on s\'y est fait.' },
    { q: 'Que faites-vous d\'un bateau contaminé ?', a: `AGU: On garde tout le monde à bord, quarante jours, avec du thé. C'est le principe de la quarantaine.
On ne les fait pas descendre ?
AGU: Quelle idée ! Pour qu'ils contaminent la ville ?
Intéressant. Le règlement dit exactement le contraire de ce qu'il me faut. Il faudra écrire autre chose.
*set air_quarante` },
    { q: 'Et si j\'avais trouvé votre tampon ?', if: () => has('tampon_ancre'), a: 'AGU: Alors rapportez-le demain. Aujourd\'hui, je me repose. Je ne me suis pas reposée depuis 1922.' },
    { q: 'Je vous laisse à votre non-existence.', end: 1 },
  ]);
}
async function airObjets() {
  if (F.air_objet) return D(tour('AGU: Un objet par personne et par jour. C\'est pour que les gens ne s\'habituent pas.', 'AGU: Si vous perdez quelque chose avant ce soir, revenez. Demain.')[F.air_objet2 ? 1 : (F.air_objet2 = 1, 0)]);
  const v = airV(), sait = F[{ ruse: 'air_d_tampon', equipe: 'air_d_clef', action: 'air_d_gants' }[v]];
  if (!sait || !F.air_idee) return D(F.air_objet_vu ? 'AGU: Vous savez ce que vous avez perdu, maintenant ?\nPas encore.\nAGU: Revenez quand ça vous manquera.' : `AGU: Objets trouvés. Décrivez.
Décrire quoi ?
AGU: Ce que vous avez perdu. Si vous le décrivez bien, c'est à vous. Si vous le décrivez mal, c'est que vous mentez.
Et si je ne sais pas encore ce que j'ai perdu ?
AGU: Alors vous êtes comme tout le monde.
*set air_objet_vu`);
  const P = { ruse: ['Un tampon. J\'y tiens énormément.', [['AGU: Le manche ?', ['En ivoire.', 'En buis.', 'En argent massif.'], 1], ['AGU: L\'encre ?', ['Noire.', 'Rouge.', 'Violette.'], 2], ['AGU: Et qu\'imprime-t-il ?', ['Une ancre à l\'envers.', 'Une ancre à l\'endroit.', 'Un petit bateau.'], 0]], 'tampon_ancre', 'AGU: Une ancre à l\'envers. C\'est lui. Vous devriez le faire réparer.'],
    equipe: ['Une clef. Elle a une valeur sentimentale.', [['AGU: En quoi ?', ['En laiton.', 'En fer.', 'En or, évidemment.'], 1], ['AGU: Le panneton ?', ['En croissant de lune.', 'En étoile.', 'Tout à fait ordinaire.'], 0], ['AGU: Un signe particulier ?', ['Un ruban rouge.', 'Mes initiales.', 'Un ruban vert.'], 2]], 'clef_tour', 'AGU: Un ruban vert. Six mois que je le regarde. Je me disais : une femme a noué ça, on viendra.'],
    action: ['Des gants. Je m\'inquiète pour eux.', [['AGU: En quoi ?', ['En chevreau.', 'En laine.', 'En amiante.'], 2], ['AGU: Combien de mains droites ?', ['Une.', 'Aucune.', 'Deux.'], 1], ['AGU: Leur état ?', ['Noirs de charbon.', 'Presque neufs.', 'Repassés.'], 0]], 'gants_gauches', 'AGU: Aucune main droite. C\'est bien vous. Toutes mes condoléances.'] }[v];
  await D('AGU: Objets trouvés. Décrivez.\n' + P[0]); let bon = 1; for (const [q, o, b] of P[1]) { await D(q); const i = await choose(o); await g(o[i]); if (i !== b) bon = 0; }
  if (!bon) return D('*wait 400\nAGU: J\'ai quelque chose d\'approchant. Mais ce n\'est pas à vous. Revenez avec de meilleurs souvenirs.');
  F.air_objet = 1; await D(`*sfx declic\n${P[3]}\n*give ${P[2]}\n*pts air_objet 10`); if (v === 'equipe') await D('Une clef en croissant de lune. L\'horloger va remonter à la tour sans attendre qu\'on l\'invite.');
}

/* ================= LA TOUR DU VENT ================= */
R('air_tour', {
  ch: 4, name: 'La tour du Vent', bg: 'bg_air_tour', amb: 'vent', music: 'mystere', sc: [760, 275, 1000, 560],
  walk: [[85, 860], [115, 815], [300, 812], [410, 778], [850, 748], [880, 760], [1285, 760], [1300, 748], [1610, 752], [1760, 758], [1880, 802], [1885, 1045], [30, 1045], [30, 905]],
  obs: [pave(1462, 806, 1552, 824)],
  fg: [{ z: 884, p: [[0, 300], [80, 298], [62, 852], [0, 884]] }, { z: 2000, p: [[1920, 180], [1840, 190], [1845, 240], [1878, 310], [1895, 850], [1920, 866]] }],
  entry: { def: [330, 860, 'r'], air_tunis: [330, 860, 'r'] },
  first: `*sfx vent
*pose chapeau
La tour du Vent. Une hélice de bronze remonte l'horloge, l'horloge sonne l'heure, et tout le port obéit.
C'est encore le bey qui détestait les musiciens. L'ingénieur était anglais, ou fou. Les archives disent les deux.
D'ici, on voit toute la rade. Si je voulais assister à un naufrage, je prendrais une place ici.`,
  actors: { hor: { c: 'HOR', x: 1165, y: 806, if: () => airHorTour(), talk: () => D(F.air_tour_ok ? tour(`HOR: Je reste. Quelqu'un doit être là quand elle sonnera. On ne ment pas à une cloche et on ne la laisse pas seule après.`, 'HOR: Dites à Sadok... Non. Dites-lui qu\'il compte bien.')[F.air_hor_dit ? 1 : (F.air_hor_dit = 1, 0)] : 'HOR: Vingt-deux ans que je n\'étais pas monté. L\'escalier a grandi. Ouvrez le coffret, monsieur. Moi, je n\'ose pas.'), look: 'Il a gardé sa calotte malgré le vent. Il écoute la tour comme on écoute une vieille amie dire du mal de quelqu\'un.', on: { clef_tour: 'HOR: Gardez-la. C\'est vous qui commettez la faute. Je me contente de vous la montrer.', '*': 'HOR: Pas maintenant. Elle va sonner la demie.' }, pensee: 'Parler à l\'horloger|Regarder l\'horloger dans le vent' } },
  props: {
    coffret: { img: 'pr_air_coffret', x: 985, y: 736, z: 742, h: 123, n: 'le coffret de la tour', at: [985, 800, 'b'], look: () => D(F.air_tour_ok ? 'Vingt et une heures vingt. La tour est en avance sur le monde entier.' : 'Un coffret de bronze, rivé au socle. C\'est lui qui dit à la cloche combien elle doit sonner. La serrure a la forme d\'un croissant de lune.'), use: () => airCoffret(), on: { clef_tour: () => airCoffret(), fouet: 'Fouetter le temps ? D\'autres ont essayé.', remontoir: 'Trop petite. Il faudrait la grand-mère de cette clef.' }, pensee: { use: 'Ouvrir le coffret de la tour', look: 'Examiner la serrure en croissant' } },
    trepied: { get img() { return F.air_vise ? 'pr_air_trepied' : 'pr_air_trepied2'; }, x: 1505, y: 818, h: 289, n: 'l\'appareil sur trépied', at: [1420, 850, 'r'], near: 1, look: () => airPhoto(), push: () => airTourne(), on: { fouet: 'Le faire tomber ? Non. Un témoin, ça se retourne.' }, pensee: { push: 'Le tourner vers le quai', look: 'Voir ce que vise cet appareil > Regarder encore dans le viseur' } },
    etui: { get img() { return has('depeche_demain') ? 'pr_air_etui2' : 'pr_air_etui'; }, x: 1650, y: 846, h: 62, n: 'l\'étui de cuir', at: [1645, 890, 'b'], geste: 'crouch', look: () => D(has('depeche_demain') ? 'Il ne reste que des châssis vides et un reçu d\'hôtel. Chambre avec vue.' : 'Un étui de photographe, resté ouvert. Entre les châssis, un papier bleu pâle.'), take: () => has('depeche_demain') ? D('J\'ai pris ce qui comptait. Les châssis sont vides.') : D(`*give depeche_demain
*set air_preuve
Un formulaire de télégramme, déjà rempli. « Bac de Malte perdu corps et biens ce matin, 6 h 57. Cent douze morts. Photographies suivent. »
Il est daté de demain.
*wait 400
Ils ont rédigé le faire-part. Il ne leur manque que les morts.
*pts air_preuve 10`), pensee: { take: 'Prendre le papier bleu', look: 'Fouiller l\'étui des yeux' } },
  },
  hs: {
    helice: { n: 'l\'hélice', p: [[540, 0], [880, 0], [1040, 150], [1010, 230], [770, 480], [600, 290], [800, 160], [570, 190]], at: [830, 800, 'b'], look: tour('Quatre pales de bronze, longues comme des barques. Elles tournent même quand il n\'y a pas de vent. Il y a toujours du vent.', 'Un chapeau est resté coincé là-haut, un jour, dit la plaque. Il a tourné six ans.'), use: 'L\'arrêter à la main ? J\'ai déjà vu un homme essayer, avec un avion. Je préfère ne pas en parler.' },
    pales: { n: 'les pales de l\'est', p: [[1180, 160], [1430, 10], [1600, 20], [1610, 250], [1400, 195], [1480, 330], [1290, 470], [1160, 250]], look: 'Elles brassent l\'air avec un bruit de grand animal qui dort. On finit par respirer en mesure.' },
    moyeu: { n: 'le moyeu', r: [1035, 105, 145, 145], look: 'Le roulement est graissé de frais. Quelqu\'un aime cette machine.' },
    colonne: { n: 'la colonne de bronze', r: [1005, 260, 155, 180], look: 'Tout descend par là : le vent, le poids, l\'heure. On pose la main dessus et on sent la minute passer.' },
    socle: { n: 'le socle', r: [1060, 450, 200, 200], look: 'Une plaque : « Offerte à la ville par S. A. le Bey, pour que nul ne soit plus jamais en retard. » Tout autour, soixante-dix ans de gens en retard ont gravé leur nom.' },
    village: { n: 'le village sur la falaise', r: [445, 470, 145, 52], look: 'Des maisons blanches au bord du vide. On doit y tomber amoureux ou dans la mer.' },
    cote: { n: 'la côte', r: [390, 330, 270, 125], look: tour('Carthage était là. Rome l\'a rasée en 146 avant notre ère, puis l\'a trouvée si bien placée qu\'elle l\'a rebâtie.', 'On raconte que les Romains ont semé du sel sur les ruines. Pas un auteur ancien n\'en parle. C\'est une invention récente. Encore une nouvelle qui a voyagé plus vite que la vérité.') },
    ilot: { n: 'l\'îlot', r: [735, 535, 85, 40], look: 'Un rocher, deux mouettes. L\'une des deux a l\'air de commander.' },
    rade: { n: 'la rade', r: [640, 575, 200, 25], look: () => D(F.air_heure ? 'Le bac passera là, demain. À six heures cinquante-sept, il sera juste au milieu du viseur.' : 'La rade de La Goulette. Le chenal passe au pied de la falaise. Tout ce qui sort du port défile sous cette tour.') },
    reflet: { n: 'le soleil sur l\'eau', r: [1490, 400, 140, 140], look: 'Une mer de carte postale. Je me méfie. Dans cette histoire, les images arrivent toujours avant les événements.' },
    phare: { n: 'le phare', r: [1758, 422, 50, 85], look: 'Deux éclats, une pause. Le gardien compte les bateaux la nuit. Demain matin, il ira se coucher juste avant.' },
    parapet: { n: 'le parapet', r: [395, 600, 440, 90], at: [620, 800, 'b'], look: 'En bas, le quai de La Goulette. Le bac est à l\'amarre : une cheminée noire et rouge, un pont de bois, du linge qui sèche. On dirait une pension de famille.', use: 'Je me penche. Je me redresse. Deux de mes trois peurs habitent en bas.' },
    pilier: { n: 'le pilier', r: [1625, 215, 120, 520], at: [1690, 800, 'b'], near: 1, look: tour('Un graffiti : « Ahmed aime Zohra, 1911 ». Dessous, une autre main : « Zohra est au courant. »', 'Plus bas : « Zohra a épousé Ahmed, 1913. » Et plus bas encore, tout petit : « Il ronfle. »'), pensee: 'Lire les graffitis > Lire la suite' },
    megots: { n: 'les mégots', r: [1560, 905, 130, 44], at: [1600, 965, 'b'], near: 1, look: tour('Onze mégots, alignés contre le mur. Un homme propre, qui s\'ennuie. Tabac blond, bout en papier d\'argent : ça s\'achète à Berlin.', 'Il est resté ici des heures. Il a répété. On ne laisse rien au hasard quand on a déjà imprimé la suite.') },
    escalier: { n: 'l\'escalier', p: [[95, 800], [130, 640], [200, 240], [240, 240], [305, 540], [300, 795]], at: [255, 850, 'l'], exit: () => airGare('tour'), look: 'Celui-ci monte à la cloche. Celui qui descend est derrière : cent quatre-vingt-douze marches. Je les ai comptées avec les genoux.', pensee: 'Redescendre|Estimer le nombre de marches' },
  },
});
const airPhoto = () => D(F.air_heure ? (F.air_vise ? 'Il vise le quai, maintenant. Demain, à six heures cinquante-sept, il dira la vérité malgré lui.' : 'La rade, au milieu du viseur. Le réveil est réglé sur six heures cinquante-sept. Je pourrais lui apprendre à regarder ailleurs.') : `Un appareil à plaques, braqué sur la rade. Personne derrière.
Un réveil est ficelé au déclencheur. Le même modèle que ceux de la valise du train. Ils achètent en gros.
*sfx tic
Il est réglé sur six heures cinquante-sept. Trois minutes avant sept heures. Toujours trois minutes avant.
*set air_heure
La photo du naufrage se prendra toute seule. L'auteur sera à table.
*pts air_heure 5`);
async function airTourne() {
  if (!F.air_heure) return D('Je ne touche pas à un appareil sans savoir ce qu\'il regarde.'); if (F.air_vise) return D('Il est bien, là. Il a une belle vue sur les vivants.');
  await D(`*pose pousse
*wait 300
*sfx bois
*set air_vise
*wait 300
Un quart de tour. Il visait la mer. Il vise le quai de La Goulette.
Si j'ai tort, ce sera la photo d'un quai vide. Si j'ai raison, ce sera celle de cent douze personnes debout, à l'heure exacte de leur mort.
*pts air_vise 10`);
}
async function airCoffret() {
  if (F.air_tour_ok) return D('N\'y touchons plus. J\'ai déjà deux heures sur la conscience.'); if (!has('clef_tour')) return D(airV() === 'equipe' && F.air_idee ? 'Fermé. Il faut une clef au bout en croissant de lune. L\'horloger doit savoir où elle est.' : 'Fermé. La serrure est en croissant de lune, et je n\'ai pas de clef pour la lune.');
  await D(`*sfx verrou
Le coffret s'ouvre. Quatre tambours gravés. Ils disent dix-neuf heures vingt.
HOR: Elle compte sur vingt-quatre heures, comme les chemins de fer. Elle sonnera ce que disent les tambours, pas ce que dit le soleil.
HOR: Vous voulez sept heures quand il en sera cinq. Alors, monsieur le professeur ? De combien doit-elle mentir ce soir ?`);
  const T = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], ok = await essai('roues', { titre: 'L\'heure de toute la ville', aide: 'La tour doit sonner sept heures quand il en sera cinq. Il est maintenant 19 h 20. Quelle heure doit-elle croire qu\'il est ?', roues: [['0', '1', '2'], T, ['0', '1', '2', '3', '4', '5'], T], cible: ['2', '1', '2', '0'], depart: [1, 9, 2, 0], noms: ['heures', 'heures', 'minutes', 'minutes'], non: 'L\'horloger ferme les yeux. Ce n\'est pas ce mensonge-là qu\'il nous faut.' });
  if (!ok) return D('HOR: Prenez votre temps. Il est encore à vous.');
  await D(`*set air_tour_ok
*sfx mecanisme
*shake 6
Vingt et une heures vingt.
*sfx cloche
HOR: Voilà. Quarante mille personnes viennent de vieillir de deux heures, et pas une ride.
En bas, un marchand rentre sa caisse en courant. Une mère appelle ses enfants. Quelqu'un crie qu'on a encore changé l'heure.
HOR: Je reste ici cette nuit. À cinq heures du matin, elle en sonnera sept. Que Dieu me pardonne, et la Compagnie aussi.
*pts air_tour_ok 15`);
}
async function airNuit() {
  music('mystere'); if (airV() === 'equipe') await D('L\'horloger est resté là-haut, avec sa calotte, une couverture et un sac de dattes.'); await D(`*noir
*sfx train
Le train électrique longe le lac, toutes fenêtres ouvertes. À La Goulette, on mange du poisson sur le trottoir. Personne n'est pressé. Nous, si.
LEI: Les passagers embarquent ce soir. Le premier train du matin arriverait trop tard : ils dorment à bord. Enfin, ils veillent.`);
  await card('La Goulette', 'Quatre heures et demie du matin', 3200, 'vendredi 23 juin 1939'); await go('air_ferry', 'def');
}

/* ================= LE BAC ================= */
const AIR_PORTE = [[246, 350], [250, 331], [262, 325], [343, 338], [343, 649], [407, 645], [407, 349], [468, 362], [478, 378], [478, 641], [407, 645], [343, 649], [246, 652]], AIR_FENETRES = [[631, 508], [693, 512], [693, 608], [780, 610], [780, 519], [828, 523], [828, 607], [823, 612], [780, 613], [780, 610], [693, 608], [688, 615], [632, 617]], airSadokDit = () => 'pr_air_sadok' + (AIRC.salut ? '3' : G.talk && G.talk.code === 'ASA' && Math.floor(G.time * 4) % 2 ? '2' : ''), AIR_CALE = [[1850, 500], [2350, 500], [2350, 906], [1850, 906]];
let airHisse = 0; const airMonte = () => airHisse ? Math.max(0, Math.min(1, (G.time - airHisse) / 1.8)) : 1;   // le pavillon jaune, du pont jusqu'en haut du hauban
R('air_ferry', {
  ch: 4, depart: 'bastingage', name: 'Le pont de la Concetta', bg: 'bg_air_ferry', amb: 'port', music: () => F.air_vide ? 'danger' : 'mystere', sc: [728, 207, 1045, 720],
  walk: [[45, 1015], [215, 972], [530, 912], [780, 892], [1045, 846], [1190, 796], [1335, 778], [1345, 738], [1480, 732], [1490, 748], [1700, 748], [1712, 736], [1990, 732], [2180, 728], [2400, 806], [2480, 850], [2560, 905], [2650, 970], [2715, 1045], [45, 1045]],
  obs: [pave(1715, 744, 1966, 790), pave(1052, 872, 1190, 890), pave(1330, 868, 1470, 888), pave(1888, 896, 2232, 953), pave(2262, 838, 2392, 856)],
  fg: [{ z: 756, p: [[1377, 448], [1398, 448], [1397, 738], [1406, 757], [1367, 757], [1377, 738]] }, { z: 787, p: [[1712, 772], [1728, 600], [1800, 575], [1808, 560], [1803, 430], [1840, 355], [1930, 306], [2005, 308], [2028, 370], [2015, 440], [1975, 496], [1940, 498], [1942, 600], [1960, 620], [1968, 772], [1960, 786], [1716, 786]] }, { z: 832, p: [[995, 370], [1018, 370], [1018, 790], [1030, 826], [980, 828], [995, 790]] }],
  entry: { def: [2008, 748, 'f'] },
  async first() {
    await D(`*walk 2150 1000 l
Quatre heures et demie. Le bac sent le charbon, l'anis et la valise.
*sfx foule
*cam 0
Derrière la porte vitrée, cent douze personnes ne dorment pas. Elles chantent.
*cam x
CAP: Monsieur Jones ? LE monsieur Jones ? Mela ! Le bienfaiteur !
*vers CAP 1960 985
CAP: Zammit, capitaine de la Concetta. Laissez-moi vous regarder. Je vous voyais plus vieux. Avec une canne.
Elle ne va pas tarder.
CAP: Cent douze places ! Pour la Saint-Jean ! Chez nous, à Malte ! Venez, ils veulent tous vous embrasser. J'ai fait une liste.
Capitaine, il faut débarquer tout le monde. Ce bateau va sauter à six heures cinquante-sept.
*geste CAP 7
CAP: Et modeste, avec ça ! Il veut annuler son cadeau !`); if (!F.air_billets) await D('Mon cadeau ?\nCAP: Votre lettre, votre chèque. Le docteur Jones, de l\'université ! Tout le quartier maltais dit une neuvaine pour vous.\nQuelqu\'un a rempli ce bateau à mon nom.\n*set air_billets'); await D('Il a déjà tourné les talons. Il va falloir autre chose que ma parole.\n*vers CAP 1560 935');
  },
  actors: {
    toni: gardeInerte({ n: 'le faux Toni', x: 2278, y: 1020, flip: true, lie: 1,
      if: () => F.air_ko && !G.tmpActors._SBI, pensee: 'Vérifier les liens du faux Toni' }),
    cap: { c: 'CAP', x: 1560, y: 935, flip: true, talk: () => airCapitaine(), look: tour('Barbe noire, casquette blanche, et un rire qui fait trembler les hublots. Il a l\'air d\'un homme à qui rien n\'est jamais arrivé. C\'est ce qui m\'inquiète.', 'Le capitaine Zammit, de La Valette. Quand il se tait, on entend le bateau.'), pensee: 'Parler au capitaine > Reparler au capitaine|Observer le capitaine', on: {
      horloge_bord: () => airCapHorloge(), depeche_demain: () => airCapDepeche(), lettre_jones: 'CAP: Je l\'ai fait encadrer, moi, la copie ! Dans la timonerie, entre saint Jean et ma belle-mère.', formulaire_sante: () => airFaux(), certificat: () => airQuarantaine(), etoffe_jaune: () => airPavillon(), bleu_methylene: 'CAP: C\'est joli. C\'est pour repeindre ?', gants_gauches: 'CAP: Les gants de Toni ! Il chauffe d\'une main depuis Pâques.', '*': 'CAP: Gardez, gardez ! Vous avez assez donné.' } },
    lei: { c: 'LEI', x: 2440, y: 968, flip: true, at: [2640, 1000, 'l'], if: () => !F.air_lei_quai, talk: () => airLeilaBac(), look: 'Elle a posé la main à plat sur le bordage. Elle écoute la coque.', pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla', on: { depeche_demain: 'LEI: Montrez-la au capitaine. Moi, je suis déjà convaincue. Ça ne sert à rien.', '*': 'LEI: Plus tard. Il y a un bruit, sous nos pieds. Deux bruits. Un seul des deux est mécanique.' } },
  },
  props: {
    // les cent douze passagers, derrière les vitres du salon ; ils chantent, ils se balancent
    foule1: { img: 'pr_air_foule1', get x() { return 364 + 3 * Math.sin(G.time * 1.9); }, y: 670, h: 230, z: 1, ombre: 0, clip: AIR_PORTE, if: () => !F.air_vide }, foule2: { img: 'pr_air_foule2', get x() { return 364 - 4 * Math.sin(G.time * 1.9 + .6); }, get y() { return 670 + 2 * Math.sin(G.time * 3.8); }, h: 270, z: 1.1, ombre: 0, clip: AIR_PORTE, if: () => !F.air_vide },
    foule3: { img: 'pr_air_foule3', get x() { return 733 + 2 * Math.sin(G.time * 1.9 + 1.5); }, y: 630, h: 150, z: 1, ombre: 0, clip: AIR_FENETRES, if: () => !F.air_vide },
    pied: { img: 'pr_air_pied', x: 1624, get y() { return 390 + 1.6 * Math.sin(G.time * 1.3); }, h: 34, z: 1, ombre: 0, if: () => !AIRC.tete && !AIRC.sadok, clip: [[1611, 330], [1680, 330], [1680, 430], [1604, 430], [1608, 384], [1611, 356]] },
    drapeau: { get img() { return 'pr_air_drapeau' + Math.floor(G.time * 7) % 6; }, get x() { return 1995 - 33 * airMonte(); }, get y() { return 340 - 90 * airMonte(); }, h: 84, z: 1, ombre: 0, if: () => F.air_jaune },
    seau: { img: 'it_sid_seau', get x() { return airVol('seau', 0, 1620); }, get y() { return airVol('seau', 1, 1012); }, get h() { return airVol('seau', 2, 104); }, z: 1012, if: () => F.air_seau || AIRC.seau },
    rame: { img: 'pr_air_rame', get x() { return airVol('rame', 0, 2130); }, get y() { return airVol('rame', 1, 1056); }, get h() { return airVol('rame', 2, 60); }, z: 1056, ombre: 0, if: () => AIRC.rame }, bache: { img: 'pr_air_bache', get x() { return airVol('bache', 0, 1425); }, get y() { return airVol('bache', 1, 945); }, get h() { return airVol('bache', 2, 170); }, z: 945, ombre: 0, if: () => AIRC.bache },
    sadok: { get img() { return airSadokDit(); }, get x() { return airVol('sadok', 0, 1430); }, get y() { return airVol('sadok', 1, 950); }, get h() { return airVol('sadok', 2, 450); }, z: 951, if: () => AIRC.sadok },
    tete: { get img() { return airSadokDit(); }, x: 1545, get y() { return 383 + 80 * Math.max(0, 1 - (G.time - (AIRC.tete ? AIRC.tete.t : 0)) * 4); }, h: 163, z: 1.2, ombre: 0, clip: [[1400, 100], [1700, 100], [1700, 350], [1612, 350], [1590, 311], [1545, 291], [1435, 246], [1400, 240]], if: () => AIRC.tete },
    horloge: { img: 'pr_air_hor_laiton', x: 912, y: 500, z: 500, h: 70, n: 'l\'horloge du bord', if: () => F.air_cap_horloge, look: 'Elle est revenue à sa place, sur ses trois vis. Elle avance toujours. Le capitaine a refusé qu\'on la corrige : « Elle a le droit de savoir. »' },
    carillon: { img: 'pr_air_carillon', x: 1120, y: 886, h: 205, n: 'le carillon du steward', at: [1120, 930, 'b'], look: () => D(airV() === 'equipe' ? 'Cinq tubes de métal, avec un signe gravé sur chacun : la terre, la vague, le vent, la cloche, le soleil. Le micro du haut-parleur pend juste au-dessus.' : 'Cinq tubes de métal. On joue quatre notes, et cent personnes se lèvent pour manger. Le plus vieux pouvoir du monde.'), use: () => airCarillon(), pensee: { use: 'Jouer du carillon > Rejouer du carillon', look: 'Regarder les tubes du carillon' } },
    samovar: { img: 'pr_air_samovar', x: 1412, y: 888, h: 345, n: 'la fontaine à thé', at: [1400, 928, 'b'], look: () => D(F.air_bleu ? 'Le thé est toujours vert. Les verres repartent par douze. Quelqu\'un en redemande.' : 'Du thé à la menthe, par vingt litres. Tout le monde en a bu, tout le monde en reprendra. C\'est offert par le docteur Jones, dit la pancarte.'), use: tour('Trop sucré. À ce stade, ce n\'est plus une boisson, c\'est un mortier.', 'J\'en reprends un. On ne sait jamais quand on mangera.'), on: { bleu_methylene: () => airVerse(), '*': 'Non. Le thé a déjà assez souffert.' }, pensee: { use: 'Me servir un thé > Me resservir', look: 'Regarder la fontaine à thé' } },
    pavillons: { img: 'pr_air_coffre_pavillons', x: 2328, y: 854, h: 105, n: 'le coffre à pavillons', at: [2270, 900, 'b'], look: 'Trente-neuf pavillons roulés, sur plusieurs couches. Il devrait y en avoir quarante. Il manque le jaune.', use: () => has('etoffe_jaune') ? airPavillon() : D('« Je manœuvre avec difficulté. » « J\'ai un plongeur en bas. » Il n\'y en a pas pour « descendez, bande d\'ânes ».'), on: { etoffe_jaune: () => airPavillon() }, pensee: { use: 'Chercher un pavillon utile', look: 'Compter les pavillons' } },
    /* la cale ouverte : ce qui est dedans est coupé au ras du bord de devant */
    trou: { img: 'pr_air_panneau2', x: 2060, y: 950, h: 335, z: 900, if: () => F.air_ouvert }, caisse: { img: 'pr_air_caisse', get x() { return F.cale === 'cylindres' ? 1672 : 2000; }, get y() { return F.cale === 'cylindres' ? 884 : 964; }, get h() { return F.cale === 'cylindres' ? 112 : 126; }, get z() { return F.cale === 'cylindres' ? 884 : 901; }, get ombre() { return F.cale === 'cylindres' ? 1 : 0; }, get clip() { return F.cale === 'cylindres' ? null : AIR_CALE; }, if: () => F.air_ouvert },
    nino: { get img() { return 'pr_air_nino' + (G.talk && G.talk.code === 'NIN' && Math.floor(G.time * 4) % 2 ? '2' : ''); }, x: 2134, get y() { return 1138 + 1.5 * Math.sin(G.time * 1.6); }, h: 470, z: 902, ombre: 0, clip: AIR_CALE, if: () => F.air_ouvert && !F.air_libre }, chaine: { img: 'pr_air_chaine', x: 2300, y: 1002, h: 30, z: 903, ombre: 0, if: () => F.air_libre },
    panneau: { img: 'pr_air_panneau', x: 2060, y: 950, h: 199, n: 'le panneau de cale', at: [1826, 985, 'r'], if: () => !F.air_ouvert, look: () => D(F.air_vide ? 'Une barre, deux plombs d\'assurance. Et des coups, dessous. Réguliers. Trois brefs, trois longs, trois brefs.' : 'Une barre de fer et deux plombs. « Compagnie générale d\'assurances. Ne pas ouvrir avant destination. » Les plombs sont neufs. La Compagnie n\'existe pas : j\'ai regardé dans l\'annuaire.'), open: () => airCale(), pensee: { open: 'Ouvrir la cale', look: 'Examiner les plombs' } },
  },
  hs: {
    salon: { n: 'la porte du salon', r: [235, 265, 300, 640], at: [400, 975, 'b'], look: () => D(F.air_vide ? 'Vide. Il reste des verres, un accordéon et une odeur d\'anis. On dirait que la fête a coulé toute seule.' : 'Un salon pour soixante, avec cent douze personnes dedans, onze valises par famille et un accordéon. Il fait chaud rien qu\'à les regarder.'), talk: () => airFoule(), pensee: { talk: 'Dire la vérité aux passagers > Réessayer la vérité', look: 'Regarder par la vitre' } },
    lampe: { n: 'la lampe du pont', r: [150, 155, 105, 142], look: 'Une ampoule dans une cage. Elle a l\'air de purger une peine légère.' },
    fenetres: { n: 'les fenêtres du salon', r: [622, 402, 232, 238], look: tour('Une petite fille dort sur trois valises, un gâteau dans les bras. Le gâteau représente un bateau.', 'Un monsieur en bretelles bat les cartes. Il gagne. À sa place, je ne voudrais pas descendre non plus.') },
    banc: { n: 'le grand banc', r: [612, 642, 440, 232], at: [820, 925, 'b'], look: 'Bois verni, pieds de fonte. Le même modèle qu\'à Lisbonne. Il doit y avoir, quelque part, une usine qui déteste le dos des gens.', use: 'Je m\'assois. Le banc vibre. La chaudière monte en pression, et moi aussi.', pensee: { use: 'M\'asseoir un instant', look: 'Regarder le grand banc' } },
    banc2: { n: 'le petit banc', r: [1080, 625, 245, 148], at: [1215, 838, 'b'], geste: 'crouch', near: 1, look: () => D(connait('exvoto_bac') ? 'Quatre petits trous de clous, sous le siège. Je leur dois bien ça.' : 'Sous le siège, un petit bateau d\'argent est cloué au bois. « Merci. 1919. » Quelqu\'un a failli se noyer, et la Concetta est passée par là.\n*set air_vu_ex'), take: async () => { if (connait('exvoto_bac')) return D('Je l\'ai déjà mis à l\'abri.'); if (!F.air_cap) return D('Voler un ex-voto ? Pas tant que ce bateau flotte.'); await D('*pose crouch\n*sfx metal\nCAP: Prenez-le. Si elle doit partir, qu\'elle ne parte pas toute.'); await trouve('exvoto_bac'); }, pensee: { take: 'Décrocher le petit bateau d\'argent', look: 'Regarder sous le petit banc' } },
    canot: { n: 'le grand canot', r: [1005, 20, 360, 340], look: tour('Une bâche, des cordages, trente places. Pour cent douze passagers. Le règlement date d\'avant l\'invention des passagers.', 'Il y a deux canots. Je fais le calcul. Je le refais. J\'arrête.') },
    canot2: { n: 'le petit canot', r: [1390, 245, 225, 195], at: [1480, 790, 'b'], look: 'La bâche se soulève et se rabaisse. Elle respire. Un pied nu dépasse.', talk: () => airSadok(), pensee: { talk: 'Parler au pied nu > Reparler au pied nu', look: 'Regarder cette bâche qui respire' } },
    passerelle: { n: 'l\'échelle de la timonerie', r: [1500, 372, 165, 365], at: [1555, 775, 'b'], look: 'Elle monte à la timonerie. Saint Jean y voyage à côté de la belle-mère du capitaine. Ils regardent chacun de son côté.', use: 'CAP: Là-haut, personne ne touche la barre, sauf moi et ma femme. Et ma femme a le mal de mer.', pensee: { use: 'Monter à la timonerie', look: 'Regarder l\'échelle' } },
    cheminee: { n: 'la cheminée', r: [1622, 0, 240, 370], look: 'Noire, rouge, blanche, et repeinte chaque année à la Saint-Jean. Elle fume déjà. Une vieille dame qui a pris de l\'avance sur sa journée.' },
    hublot: { n: 'le hublot', r: [1728, 545, 48, 50], look: 'La cuisine. Un plat de macaronis au four grand comme une porte, avec écrit dessus, en croûte : JONES.' },
    manche: { n: 'la grande manche à air', p: [[1715, 785], [1728, 600], [1803, 560], [1805, 420], [1930, 306], [2010, 310], [2028, 380], [1975, 496], [1942, 500], [1966, 785]], at: [1840, 838, 'b'], look: () => D(airV() === 'action' ? 'Un pavillon rouge, large comme un homme, tourné vers la mer. Il avale l\'air frais et le recrache sur les chaudières. Avec Sadok, une fois.' : 'Un pavillon rouge grand comme un phonographe de géant. Une haleine de charbon en sort. Quelqu\'un tousse, au fond.'), use: () => airManche(), on: { fouet: () => airManche(), gants_gauches: () => airManche(), '*': 'Je n\'y jette rien. Il y a des gens dessous. Pas forcément des amis, mais des gens.' }, pensee: { use: 'Me pencher dans la grande manche à air > Y retourner', look: 'Regarder cette énorme oreille' } },
    manche2: { n: 'la petite manche à air', r: [2052, 432, 148, 275], at: [2128, 785, 'b'], look: tour('Celle-là donne sur la cale. J\'y colle l\'oreille.\nUn air d\'opéra monte du fond. Très faux.', 'L\'air reprend. Il rate la même note, au même endroit. Ce n\'est pas un disque : un disque aurait honte.'), use: '*sfx souffle\nHé ! Il y a quelqu\'un ?\nLe chant s\'arrête. Puis la chaudière couvre tout.', pensee: { use: 'Appeler dans la petite manche', look: 'Écouter à la petite manche à air' } },
    cote: { n: 'la côte', r: [2200, 330, 440, 185], look: 'Les lumières de la côte. Les gens de là-haut dorment encore. Ils ont de la chance : ils n\'ont rien gagné.' },
    mer: { n: 'la mer', r: [2420, 520, 300, 85], look: 'Calme et tiède. Le genre de mer qu\'on oublie de craindre.' },
    bastingage: { n: 'le bastingage', p: [[2180, 605], [2850, 655], [2850, 790], [2760, 1000], [2650, 930], [2440, 800], [2180, 700]], at: [2610, 905, 'r'], look: 'De ce côté-ci, l\'eau. De l\'autre côté, la passerelle de planches et le quai. Quatre pas. Cent douze personnes refusent de les faire.', use: 'Sauter ? Je n\'ai pas encore épuisé les solutions sèches.' },
  },
});
async function airCapitaine() {
  if (F.air_vide && !F.air_cale) return D('CAP: Trente ans qu\'elle ne m\'avait pas paru aussi grande. Ouvrez ce panneau, monsieur Jones. Au diable les plombs.');
  await tree('air_cap', [
    { q: 'Ce bateau va sauter à six heures cinquante-sept.', a: `CAP: Impossible. À six heures cinquante-sept, je serai encore à quai !
L'affiche dit six heures et demie.
CAP: L'affiche, elle, peut partir. Moi, j'attends le dernier passager.` },
    { q: 'Pourquoi partez-vous toujours en retard ?', a: `CAP: Parce qu'il y a toujours quelqu'un qui court. Les autres capitaines regardent leur montre, et ils le laissent courir. Moi, je l'attends.
CAP: En trente ans, j'ai attendu deux mariées, un dentiste et un chien. Le chien venait dire au revoir.` },
    { q: 'Quelqu\'un est descendu aux machines, récemment ?', a: `CAP: Hier. Deux messieurs des assurances. Une heure en bas ! Et puis dans la cale, avec une caisse. Ils ont mis des plombs sur le panneau.
CAP: Ils étaient très bien habillés. Leurs chaussures étaient plus propres en remontant qu'en descendant. J'ai trouvé ça élégant.
CAP: Ils m'ont même prêté un chauffeur, parce que Toni était malade. Un grand blond. Il ne parle pas. Un ange.
*set air_inspecteurs` },
    { q: 'Regardez vous-même : on a touché à votre horloge.', if: () => has('horloge_bord'), keep: 1, a: () => airCapHorloge() },
    { q: 'Lisez cette dépêche.', if: () => has('depeche_demain'), keep: 1, a: () => airCapDepeche() },
    { q: 'Donnez l\'ordre de débarquer.', if: () => F.air_cap, a: `CAP: Moi ? En 1926, j'ai annulé une Saint-Jean, à cause du sirocco. Ils m'ont jeté à l'eau. Avec ma casquette.
CAP: Ma femme tenait les pieds.
CAP: Ils ne descendront pas pour moi. Ils me connaissent. Il faut que ça vienne d'ailleurs : du ciel, d'un papier ou de la chaudière.` },
    { q: 'Pourquoi l\'avoir appelée Concetta ?', a: `CAP: C'est ma mère. Large, lente, jamais malade. Elle disait : « On arrive toujours assez tôt pour ses ennuis. »` },
    { q: 'Je vais faire un tour sur le pont.', end: 1 },
  ]);
}
async function airCapHorloge() {
  if (F.air_cap_horloge) return; await D(`*pose reach
*lose horloge_bord
*set air_cap_horloge
CAP: Ma vieille ! On t'a bien soignée ?
*wait 500
CAP: Elle avance.
De vingt minutes. Un homme en gris a payé l'horloger pour ça.
CAP: Elle n'a jamais avancé de sa vie. Elle retarde de sept minutes, c'est moi qui le lui ai appris.
*geste CAP 5
CAP: Pourquoi voudrait-on que je parte à l'heure ?
*pts air_cap_horloge 10`); await airCapCroit();
}
async function airCapDepeche() {
  if (F.air_cap_depeche) return; await D(`*pose reach
*lose depeche_demain
*set air_cap_depeche
CAP: « Bac de Malte perdu corps et biens ce matin. » Ce matin ? Mais on est ce matin.
Elle a été écrite hier.
CAP: Qui écrit la mort des gens la veille ?
Quelqu'un qui a déjà vendu la nouvelle.
*pts air_cap_depeche 10`); await airCapCroit();
}
async function airCapCroit() {
  if (F.air_cap) return; if (!F.air_cap_horloge) return D('CAP: C\'est peut-être une farce. À la Saint-Jean, on en fait. Une dépêche, ça s\'imprime. Il me faudrait... je ne sais pas. Quelque chose du bateau.'); if (!F.air_cap_depeche) return D('CAP: Une horloge qu\'on avance, c\'est une mauvaise manière. Ce n\'est pas un naufrage. Vous avez autre chose ?');
  await D(`*wait 600
Il enlève sa casquette. Il a l'air plus petit, et plus vieux.
CAP: Mela. Je vous crois. Et ça ne change rien.
CAP: Ils sont cent douze. On leur a offert le voyage. Demandez à n'importe qui de renoncer à une chose qu'il a payée, il réfléchira. Mais une chose gratuite...
CAP: Allez leur parler. Vous êtes leur bienfaiteur. Moi, je n'ai pas le courage de les voir rire.
*set air_cap
*pts air_cap 10`);
}
async function airFoule() {
  if (F.air_vide) return D('Il n\'y a plus personne à convaincre. C\'est très reposant.');
  if (!F.air_cap) return D('Si le capitaine ne me croit pas, ils ne me croiront pas non plus. Commençons par lui.');
  if (F.air_foule) return D(tour(`Mesdames, messieurs...
APV: Il remet ça ! Un ban pour Jones !
*sfx applaudir
On m'applaudit. Ça n'arrive jamais à mes conférences. Ça tombe mal.`, 'APD: Il est encore plus drôle la deuxième fois.')[F.air_foule2 ? 1 : (F.air_foule2 = 1, 0)]);
  await D(`*sfx porte
*sfx foule
Mesdames, messieurs ! Écoutez-moi. Il y a une bombe à bord.
APV: Il a une belle voix.
APM: Une bombe pour quelle heure ?
Six heures cinquante-sept.
APM: Alors, on a le temps de finir la partie.
APD: On nous l'a déjà dit l'an dernier, que ce bateau coulerait. Et l'année d'avant !
Il a coulé ?
APD: Non ! Vous voyez bien !
APM: Moi, je reste. J'ai payé ma place.
C'est moi qui l'ai payée.
APM: Raison de plus. Un billet gratuit, ça ne se rembourse pas !
APD: Embrassez-le, quelqu'un !
*wait 400
*sfx porte
J'ai dit la vérité. J'ai du rouge à lèvres sur l'oreille.
*set air_foule
*pts air_foule 5`); await D({ ruse: 'Bien. La vérité a eu sa chance. Il me reste du bleu, un formulaire et une réputation de bienfaiteur.', equipe: 'Bien. La vérité a eu sa chance. Voyons ce que vaut l\'heure officielle. Leïla attend mon signal.', action: 'Bien. La vérité a eu sa chance. Passons à la chaudière. La grande manche à air est juste là.' }[airV()]);
}
async function airLeilaBac() {
  if (F.air_vide) return D('LEI: Écoutez. Ça vient de la cale. Trois brefs, trois longs, trois brefs. Celui qui tape connaît le morse.');
  await tree('air_leibac', [
    { q: 'Vous entendez quelque chose ?', a: `LEI: Deux tic-tac. Le premier, c'est la pompe. Le second est plus lent, et il est dans la cale, contre la chaudière.
LEI: Je ne peux rien couper tant qu'il y a du monde au-dessus. Si je me trompe, je ne veux pas me tromper à cent quatorze.` },
    { q: 'On y va. Prenez le micro du quai.', if: () => airV() === 'equipe' && F.air_foule && !F.air_lei_quai, a: () => airSept() },
    { q: 'Vous auriez fait autrement ?', if: () => F.air_foule, a: `LEI: J'aurais dit que la fête était finie et que le ménage restait à faire. Chez ma tante, ça vide la maison en trois minutes.` },
    { q: 'Restez près de la passerelle.', end: 1 },
  ]);
}
async function airSadok() {
  if (F.air_vide) return D('ASA: Cent douze ! Je les ai comptés trois fois. Il n\'en manque pas un. Il n\'y a que le gâteau que je n\'ai pas vu passer.');
  await tree('air_sadok', [
    { q: 'C\'est toi, Sadok ?', a: `*sfx bois
ASA: Présent ! Je ne dormais pas, je surveillais les paupières.
Ton maître dit que tu as oublié ton goûter.
ASA: ... Il est fâché ?
Il a gardé ton bateau en papier.
*wait 400
ASA: C'était un cargo.` },
    { q: 'Quel est ton travail, à bord ?', a: `ASA: Compter les passagers. Quand ils montent, et quand ils descendent. Il faut que ça fasse pareil.
C'est le meilleur métier du monde.
ASA: C'est un métier d'horloger. Mais avec des gens.` },
    { q: 'Tu as vu le nouveau chauffeur ?', a: `ASA: Le grand blond ? Il ne sait pas tenir une pelle. Et il met des boules de cire dans ses oreilles, comme s'il attendait un gros bruit.
*set air_cire` },
    { q: 'Rendors-toi.', end: 1, s: 'Reste éveillé. Je vais bientôt avoir besoin que tu comptes.' },
  ]);
}
function airPavillon() {
  if (!has('etoffe_jaune')) return D('Il manque le jaune.'); if (F.air_jaune) return; airHisse = G.time + .4; return D(`*lose etoffe_jaune
*set air_jaune
*pose tire
*sfx souffle
Le carré jaune monte à la drisse.
CAP: Le pavillon jaune ! La quarantaine !
Depuis 1934, dans le code international, il veut dire exactement le contraire : « Mon navire est sain. »
CAP: Vraiment ? Et qui le sait ?
Vous, moi, et l'homme qui a écrit le code.
CAP: Alors laissez-le là-haut. Il ne ment à personne, et tout le monde se trompe.
*pts air_jaune 5`);
}

/* ---------- la ruse : la fièvre bleue ---------- */
I('certificat', 'le certificat de la fièvre bleue', { look: '« Fièvre bleue des ports. Évacuation immédiate. » Papier vrai, tampon vrai, docteur vrai. J\'ai seulement inventé la maladie.', use: 'Il ne me manque qu\'un capitaine pour le lire à voix haute.' });
async function airVerse() {
  if (!F.air_foule) return D('Pas avant d\'avoir essayé la vérité. On ne sait jamais, ça a marché une fois, en 1936.');
  await D(`*pose reach
*sfx goutte
*lose bleu_methylene
*set air_bleu
Deux gouttes par litre, disait le parfumeur. Vingt litres. Je vide le flacon.
Le thé à la menthe était déjà vert. Il l'est un peu plus. Personne ne verra rien avant d'avoir souri.
Capitaine ! Une tournée. De la part de Jones.
*geste CAP 4
CAP: Du thé pour tout le monde ! Et vous me resservez !
*sfx foule
En dix minutes, il ne reste plus un verre propre.
*pts air_bleu2 10`); if (!has('certificat')) await D('Maintenant, il faut un nom à cette maladie. J\'ai le formulaire et le tampon.');
}
async function airFaux() {
  if (has('certificat')) return D('Il est parfait. N\'y ajoutons pas de fautes.'); if (!has('tampon_ancre')) return D('CAP: C\'est joli, ce vert. Il n\'y a rien d\'écrit.\nPas encore.'); if (G.s.room !== 'air_ferry') return D('Je le remplirai à bord. Un faux se rédige toujours au dernier moment : la date est plus fraîche.');
  const ok = await essai('faux', { titre: 'Un certificat irréprochable', aide: 'Cliquez sur chaque ligne pour changer de formule. Un seul détail faux, et cent douze personnes retournent à leurs cartes.', entete: 'RÉGENCE DE TUNIS, SANTÉ MARITIME', signature: 'Dr H. Jones', bouton: 'Tamponner', lignes: [
    { nom: 'Constaté par', choix: ['l\'Institut Pasteur de Tunis', 'la Préfecture de Tunis', 'le Ministère, à Paris'], bon: 0, non: 'Il n\'y a pas de préfet ici : c\'est un protectorat. Et Paris n\'a jamais rien constaté avant midi.' },
    { nom: 'Le mal', choix: ['fièvre de Malte', 'fièvre bleue des ports', 'mal de mer'], bon: 1, non: 'La fièvre de Malte existe. Ce capitaine l\'a eue. Elle vient du lait de chèvre, pas du voisin.' },
    { nom: 'Signe certain', choix: ['langue verte', 'grande gaieté', 'langue bleue'], bon: 2, non: 'Il faut un signe qu\'ils aient tous, et qu\'on ne puisse pas discuter.' },
    { nom: 'Mesure', choix: ['quarante jours à bord', 'évacuation immédiate du navire', 'isolement en cabine'], bon: 1, non: 'C\'est la vraie quarantaine : tout le monde reste à bord. Exactement ce que je veux éviter.' },
    { nom: 'Date', choix: ['22 juin 1939', '23 juin 1939', '24 juin 1939'], bon: 1, non: 'Il est plus de minuit. Et j\'ai assez vu de papiers datés du mauvais jour.' }] });
  if (!ok) return; await D(`*sfx tampon
*lose formulaire_sante tampon_ancre
*give certificat
Une ancre à l'envers, bien violette. C'est ce qui le rend vrai : personne n'oserait imiter ça.
*pts air_faux 15`);
}
async function airQuarantaine() {
  if (!F.air_cap || !F.air_foule) return D('Trop tôt. Il faut d\'abord que le capitaine me croie, et que les passagers aient ri de moi.'); if (!F.air_bleu) return D('CAP: « Signe certain : langue bleue. » Montrez la vôtre ? Rose. Et la mienne ? Rose aussi !\nIl a raison. Une maladie sans malades ne videra pas un bateau. Il faut d\'abord soigner leur thé.');
  await D(`*lose certificat
CAP: « Fièvre bleue des ports. » Ça existe ?
Depuis dix minutes. Lisez-le-leur. Avec votre grosse voix.
*cam 0
*vers CAP 620 955
*sfx porte
CAP: Mes amis ! Un papier de l'Institut Pasteur. « Signe certain : la langue devient bleue. »
APM: Quelle bêtise ! Regardez la mienne !
*sfx foule
*wait 500
APD: ... Monsieur Borg. Elle est bleue.
APM: La mienne ? Et la vôtre, madame, vous l'avez vue ?
Un silence. Puis, à cinq heures du matin, cent douze personnes se tirent la langue.
APV: Ils sont TOUS bleus !
APD: Ne me touchez pas ! Tu ne me touches pas non plus, Carmelo, et on est mariés !
CAP: « Évacuation immédiate. » Dans le calme ! Les femmes, les enfants et le gâteau d'abord !`);
  if (F.air_jaune) await D('APM: Et le pavillon jaune ! Regardez, là-haut ! Ils avaient hissé le pavillon jaune !\nPar courtoisie, je ne donne pas de cours sur le code de 1931.');
  await D(`*noir
*sfx porte
*sfx foule
*shake 6
La passerelle est faite pour une personne. Ils y passent à quatre de front, avec les valises. L'accordéon joue tout seul en descendant.
*set air_vide
*wait 500
*jour
*wait 700
*cam x
LEI: Et quand ils découvriront que c'était du colorant ?
Demain, chez eux, en se rasant.
*wait 300
LEI: Pas en se rasant.
*vers CAP 1560 935
CAP: Aaah. La mienne aussi ! Dites, ça part ?
Vous êtes en parfaite santé, capitaine. C'est écrit sur le pavillon.`); await airVidee('ruse');
}

/* ---------- l'équipe : sept heures à cinq heures ---------- */
async function airSept() {
  if (F.air_lei_quai) return; await D(`LEI: Le guichet du quai a un micro et une chaise. Je prends les deux.
LEI: Quand la tour sonne, jouez l'air de la Compagnie sur le carillon. Il est branché sur le haut-parleur. Ensuite, je parle.
Et si je joue faux ?
LEI: Alors je serai une dame qui crie dans la nuit. Il y en a déjà deux dans la rue.
*cam 1750
*sort LEI 1850,738
*set air_lei_quai
*cam x
*wait 600
Il est cinq heures à ma montre. Là-haut, un vieil homme retient son souffle.`); for (let i = 0; i < 7; i++) { sfx('cloche'); await wait(i < 3 ? 650 : 420); }
  await D(`*set air_sonne
*cam 0
*sfx foule
APM: Six... sept ! Sept heures ? Il fait nuit noire !
APD: Ils ont encore changé l'heure !
APM: En avril ils nous en ont pris une. Voilà qu'ils en prennent deux !
CAP: Sept heures ? D'habitude, à sept heures, je viens juste de larguer les amarres !
*cam x
Ils hésitent. Il leur faut une voix officielle. Vite, le carillon.
*pts air_sonne 10`);
}
async function airCarillon() {
  if (F.air_vide) return D('*sfx cloche\nUne note, pour personne. Elle est belle, sans la foule.'); if (airV() !== 'equipe') return D(tour('*sfx cloche\nDing. Une porte s\'ouvre.\nAPV: On mange ?\nNon.\nAPV: Ah.', 'J\'ai déjà assez d\'ennemis dans ce salon.')[F.air_ding ? 1 : (F.air_ding = 1, 0)]);
  if (!F.air_sonne) return D(F.air_foule ? 'Pas encore. Leïla doit d\'abord être au micro du quai. C\'est à elle de donner le départ.' : 'Je garde ça pour le bon moment. Voyons d\'abord si la vérité suffit.');
  const ok = await essai('melodie', { titre: 'L\'air de la Compagnie', aide: 'Quatre notes, comme sur la frise de la cour des Vents. Sans elles, personne n\'écoutera l\'annonce.', inst: 'cloche', ecoute: false, touches: [{ n: 60, signe: 'terre' }, { n: 64, signe: 'vague' }, { n: 67, signe: 'vent' }, { n: 72, signe: 'cloche' }, { n: 76, signe: 'soleil' }], suite: [1, 3, 2, 3], non: 'APV: C\'est un gamin qui s\'amuse.' });
  if (!ok) return D('La frise de la cour. Une vague, puis une cloche. La suite va me revenir : du vent, et encore la cloche.');
  await D(`*cam 0
*sfx cloche
*wait 300
HPA: Avis aux passagers du bac de Malte.
Dans le salon, les cartes s'arrêtent en l'air. C'est l'air de la Compagnie. C'est donc vrai.
HPA: Il est sept heures, heure de la tour. Le bac n'a pas quitté le quai. Conformément à l'article sept, le billet est remboursé en espèces, au guichet. Quatre-vingts francs. Pendant un quart d'heure.
*wait 600
APM: Quatre-vingts francs ? Mais je n'ai rien payé, moi.
*wait 800
*sfx foule
*shake 5
APM: Poussez-vous !
*noir
*sfx porte
*shake 8
APD: Carmelo ! Prends les enfants ! Prends ceux des voisins, aussi, on ne sait jamais !
APV: Ma belle-mère compte double ?
*set air_vide
*wait 400
*jour
J'ai vu des temples s'écrouler avec moins d'énergie.
*cam x
*geste CAP 5
CAP: Trente ans ! Jamais remboursé personne ! C'est la tour qui ment !
Oui. Chut.
*wait 300`); G.room.actors.lei.parti = 1; F.air_lei_quai = 0; await D(`*cam 1800
*wait 300
*entre LEI 2440 968 l 1850,738
LEI: Ils sont cent douze devant un guichet fermé. Ils font la queue. En ordre.
Vous leur avez dit quoi ?
LEI: Que le caissier arrivait. En ce moment, il est le seul homme de Tunis à être en retard.
*cam x`); await airVidee('equipe');
}

/* ---------- l'action : la vapeur ---------- */
async function airManche() {
  if (F.air_vide) return D('La grande manche ronronne. J\'ai refermé les vannes. Presque toutes.'); if (airV() !== 'action') return D('*sfx souffle\nHé ho ?\nUne pelle s\'arrête. Quelqu\'un respire. Puis la pelle repart, très mal.\nLe nouveau chauffeur n\'a jamais chauffé de sa vie.');
  if (!F.air_foule) return D(F.air_cap ? 'Avant de les passer à la vapeur, je leur dois une chance. Je vais essayer de leur parler.' : 'D\'abord le capitaine. On ne sabote pas la chaudière d\'un homme sans l\'avoir prévenu.');
  if (!F.air_ko) {
    await D(`*pose crouch
Hé, en bas ! Toni ! Le vrai Toni voudrait récupérer ses gants !
*wait 500
*sfx step
La pelle s'arrête. Une échelle grince.
*face l
*entre SBI 1700 885 r 1840,770
SBI: Was ist los?
Vous n'êtes pas Toni.
SBI: Ich bin... Toni.
${F.air_cire ? 'De la cire dans les oreilles. Pour quelqu\'un qui chauffe une chaudière, vous attendez un drôle de bruit.' : 'Toni est maltais, brun, et il a deux mains gauches.'}
*vers CAP 1200 965
*geste SBI 6
Il a compris le ton, à défaut des mots.`);
    const ok = await essai('bagarre', { adv: 'ab_sbire', ko: 'sol', nom: 'Le faux Toni', force: 2, fond: 'bg_air_ferry', x: 1880, apres: 'mystere' }); F.air_ko = ok ? 'gagne' : 'perdu';
    geste('SBI', '-'); if (!ok) await airSadokSauve(); const q = actorOf('SBI'), x = q ? Math.round(q.x) : 1700;
    await D(`*vers CAP ${x - 120} 890
CAP: Mon ange !
Votre ange a un couteau dans la botte et un billet de train pour Bizerte. Attachez-le au bastingage. Côté quai.
*geste CAP 1
*wait 450`);
    await D('*noir\n*sfx bois\n*sfx zip\n*wait 500'); for (const k of ['_SBI', '_ASA', '_CAP']) vanish(k); for (const k in AIRC) delete AIRC[k]; Object.assign(G.room.actors.cap, { parti: 0, x: 1560, y: 935, t0: null, t1: null });
    Object.assign(G.room.actors.lei, { x: 2160, y: 850 });
    await D('*place 1825 996 r\n*jour'); gagne('air_ko', 10);
  }
  if (!has('gants_gauches')) return D('Il me faut des gants.');
  await D(`*walk 1840 838 b
*pose fouet3
*sfx fouet
Le fouet autour du col de la manche, un gant gauche à chaque main. Et je descends.
*noir
*sfx vapeur`); G.hero.hidden = true; await airEnBas(); await D(`En bas, il fait cinquante degrés. Trois chaudières, neuf vannes, et l'odeur d'un dimanche en enfer.
D'après le croquis, il suffit d'envoyer la vapeur dans les manches à air plutôt que dans la machine. « Suffit » est souligné.`);
  const ok = await essai('tuyaux', { titre: 'La vapeur vers le pont', aide: 'Cliquez sur les vannes pour relier la chaudière de gauche aux manches à air du pont, à droite.', nx: 8, ny: 5, graine: 11, son: 'vapeur', couleur: '#eef4f2' }); if (!ok) { G.hero.hidden = false; return D('*sfx vapeur\n*jour\nTrop chaud. Je remonte respirer. La chaudière m\'attendra, elle n\'a pas de jambes.'); }
  F.air_vapeur = 1; await D(`*cam 1250
*sfx vapeur
*jour
*shake 14
*sfx sirene
Là-haut, les deux manches à air soufflent ensemble. Un nuage blanc roule sur le pont, entre dans le salon et s'assoit à toutes les tables.
APM: Qu'est-ce que c'est que ça ?
APD: Elle fume ! La chaudière fume !
APM: C'est prévu ?
*sfx sifflet
*geste CAP 5
CAP: C'EST LA PRESSION ! TOUT LE MONDE DEHORS ! LAISSEZ LES CARTES !
*sfx foule
*shake 8
Personne n'a crié « au feu ». Un nuage explique très bien.
*noir
*sfx porte
APV: Le gâteau ! Sauvez le gâteau !
Ils sortent par la porte, par les fenêtres et, pour l'un d'eux, par un hublot qui n'est pas de cet avis.
*set air_vide
*wait 400`); G.hero.hidden = false; await D(`*place 1840 838 f
*jour
*wait 500
*cam x
Je ressors de la manche à air. Noir, trempé, et content. Sadok avait raison.
LEI: Vous avez touché à la dixième vanne.
Il n'y a pas de dixième vanne.
LEI: Plus maintenant.
CAP: Ma Concetta... Elle n'avait jamais élevé la voix.`); await airVidee('action');
}
/* ce qui tombe du petit canot : d'où, vers où [x, y, taille], en combien de temps, et de combien ça monte d'abord */
const AIRC = {}, airVol = (id, k, r) => { const q = AIRC[id]; if (!q) return r; const u = Math.max(0, Math.min(1, (G.time - q.t) / q.d)), a = q.a[k], b = q.b[k]; return k === 1 ? a + (b - a) * u * u - q.m * 4 * u * (1 - u) : a + (b - a) * u; };
async function airLance(id, a, b, ms, m, r0 = 0, r1 = 0) { if (HEADLESS) return; AIRC[id] = { t: G.time, a, b, d: ms / 1000, m }; const p = G.room.props[id]; if (p) p.fx = r0 || r1 ? { rot: { v0: r0, v1: r1, t: G.time, d: ms / 1000 } } : null; await wait(ms); }
async function airSadokSauve() {
  const h = G.hero, x = Math.round(h.x) - 285, y = Math.round(h.y); h.sonne = (G.time || 0) + 9999; if (!HEADLESS) loadAll(['pr_air_sadok', 'pr_air_sadok2', 'pr_air_sadok3', 'pr_air_rame', 'pr_air_bache', 'it_sid_seau']);
  await D(`*sfx coup
*shake 12
*vers SBI ${x} ${y}`); geste('SBI', 6, 90); await D('Le pont se rapproche. Il a un bras de plus que prévu.');
  AIRC.tete = { t: G.time }; await appear('_ASA', { c: 'ASA', x: 1545, y: 330, h: 110, cache: 1, noShadow: 1 }); await D('*sfx papier\nASA: Monsieur ! Baissez-vous !');
  if (!HEADLESS) {
    sfx('zip'); await airLance('rame', [1590, 330, 16], [2130, 1056, 60], 800, 190, -384, -4); sfx('bois'); shake(4); await wait(250);
    sfx('zip'); await airLance('seau', [1585, 315, 36], [x + 12, y - 520, 92], 520, 70, 0, 200); sfx('metal'); shake(8); eclat(x + 12, y - 540); geste('SBI', '-'); airLance('seau', [x + 12, y - 520, 92], [x - 150, y + 52, 104], 560, 60, 200, 360); await tombe('SBI', 'sol');
    delete AIRC.tete; sfx('souffle'); await airLance('bache', [1560, 330, 62], [1425, 945, 170], 560, 40, -40, 0); sfx('zip'); await airLance('sadok', [1585, 400, 163], [1430, 950, 450], 560, 60, -28, 0); sfx('bois'); poussiere(1430, 952); shake(5);
  }
  F.air_seau = 1; const s = G.tmpActors._ASA; if (s) Object.assign(s, { x: 1430, y: 950, h: 450 });
  await D(`Du petit canot tombent, dans l'ordre : une rame, un seau, une bâche, et un mousse de douze ans.
SBI: Mmmpf...`); h.sonne = 0; h.dir = 'l'; await D(`*wait 250
ASA: J'ai visé avec la rame. C'est le seau qui l'a eu.
Tu veux toujours être capitaine ?
ASA: Oui. Mais avec un casque.`); AIRC.salut = 1; await wait(900); delete AIRC.salut;
}
/* la chaufferie, dessinée : trois chaudières, neuf vannes, et lui devant */
async function airEnBas() { if (G.noir) G.noir = 2; if (HEADLESS || !G.noir) return; await loadAll(['ha_cote', 'ha_dos'].flatMap(sheetNames)); if (G.noir) G.plan = c => { airChaufferie(c); drawTalk(); }; }
function airChaufferie(c) {
  const t = G.time, N = '#120807', rond = (x, y, r, f, l = 5) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = f; c.fill(); if (l) { c.lineWidth = l; c.strokeStyle = N; c.stroke(); } }, tuyau = (P, l) => { c.lineCap = 'round'; c.lineJoin = 'round'; for (const [w, k] of [[l + 10, N], [l, '#6d5a4e'], [l * .3, '#a58c76']]) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); P.forEach(([x, y], i) => c[i ? 'lineTo' : 'moveTo'](x, y - (w === l * .3 ? l * .2 : 0))); c.stroke(); } };
  c.save(); const f = c.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#1c100d'); f.addColorStop(.7, '#3a1e16'); f.addColorStop(1, '#1a0c09'); c.fillStyle = f; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 4; for (let x = 60; x < W; x += 230) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 860); c.stroke(); for (let y = 24; y < 860; y += 58) rond(x + 14, y, 5, '#4a2c22', 2); }
  c.fillStyle = '#25130e'; c.fillRect(0, 850, W, 230); c.fillStyle = N; c.fillRect(0, 846, W, 8);
  tuyau([[0, 110], [W, 110]], 44); [340, 960, 1580].forEach((x, i) => {
    const v = .8 + .2 * Math.sin(t * (6 + i) + i * 2) * Math.sin(t * 2.7 + i); tuyau([[x - 120, 330], [x - 120, 110]], 30); tuyau([[x + 120, 330], [x + 120, 110]], 30); tuyau([[x, 300], [x, 110]], 36);
    rond(x, 560, 296, '#4b3a33', 9); rond(x, 560, 262, '#5d483e', 5); for (let a = 0; a < 6.28; a += .2618) rond(x + 279 * Math.cos(a), 560 + 279 * Math.sin(a), 8, '#8a705f', 3); rond(x, 420, 46, '#e8dcc0', 7); c.save(); c.translate(x, 420); c.rotate(.9 + .25 * Math.sin(t * 3 + i)); c.fillStyle = '#a02818'; c.fillRect(-3, -36, 6, 42); c.restore();
    const g = c.createRadialGradient(x, 690, 10, x, 690, 130); g.addColorStop(0, `rgba(255,236,150,${v})`); g.addColorStop(.5, `rgba(255,130,40,${v})`); g.addColorStop(1, '#8a2410'); c.fillStyle = g; c.beginPath(); c.roundRect(x - 104, 610, 208, 150, 18); c.fill(); c.lineWidth = 9; c.strokeStyle = N; c.stroke(); for (let k = -2; k < 3; k++) { c.fillStyle = N; c.fillRect(x + k * 38 - 5, 612, 10, 146); }
    [[-120, 225], [0, 205], [120, 225]].forEach(([d, y], k) => { c.save(); c.translate(x + d, y); c.rotate(k + i); c.lineWidth = 15; c.strokeStyle = N; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.stroke(); c.lineWidth = 8; c.strokeStyle = '#c0442c'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.stroke(); for (let q = 0; q < 3; q++) { c.rotate(1.047); c.fillStyle = '#c0442c'; c.fillRect(-32, -3, 64, 6); } rond(0, 0, 9, '#e08060', 3); c.restore(); });
  });
  drawFrame('ha_dos', 0, 650, 1050, 720);
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#ff8a5c'; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'lighter'; for (const x of [340, 960, 1580]) { const l = c.createRadialGradient(x, 690, 20, x, 690, 430); l.addColorStop(0, `rgba(255,110,30,${.34 + .05 * Math.sin(t * 7 + x)})`); l.addColorStop(1, 'rgba(255,60,10,0)'); c.fillStyle = l; c.fillRect(x - 430, 260, 860, 820); }
  c.globalCompositeOperation = 'source-over'; for (let k = 0; k < 9; k++) { const u = (t * .22 + k / 9) % 1; const x = 220 + k * 190 + 40 * Math.sin(u * 5 + k), y = 260 - u * 240, r = 50 + 150 * u, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,214,190,${.34 * (1 - u) * Math.min(1, u * 5)})`); g.addColorStop(1, 'rgba(255,214,190,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); } c.restore();
}
async function airVidee(m) {
  F.air_vide = 1; F.air_style = m; gagne('air_vide', 20); music('danger'); await D(`*wait 500
ASA: Cent dix... cent onze... cent douze ! Ils sont tous descendus !
*sfx coup
*wait 300
*sfx coup
Cent douze sur le quai. Le capitaine, Leïla, Sadok et moi sur le pont.
*sfx coup
Alors, qui tape dans la cale ?`);
}
async function airCale() {
  if (!F.air_vide) return D(F.air_cap ? 'CAP: Attendez qu\'ils soient descendus. Si vous ouvrez ça maintenant et que ça saute, on saute tous.' : 'CAP: Ah non ! Les plombs de l\'assurance ! Si je les casse, la Compagnie me prend ma retraite.');
  G.hero.dir = 'r'; F.air_cale = 1; if (!HEADLESS) loadAll(['pr_air_panneau2', 'pr_air_caisse', 'pr_air_nino', 'pr_air_nino2']); await appear('_NIN', { c: 'NIN', x: 2134, y: 906, h: 238, flip: true, cache: 1, noShadow: 1 }); await D(`CAP: Les plombs de l'assurance. Si je les casse, on me prend ma retraite.
*wait 300
*sfx metal
*sfx bois
CAP: Elle attendra.
*pose tire
*sfx grille
*shake 4
*set air_ouvert
*sfx tic
*wait 500
Une cale, une odeur de cire. Et un jeune homme enchaîné à un tuyau, avec une casquette et l'air de quelqu'un qui chantait depuis longtemps.`);
  await D(`NIN: Enfin ! Trois heures que je fais le morse ! Vous êtes sourds, ou c'est l'opéra ?
C'est l'opéra. Qui êtes-vous ?
NIN: Nino. De Palerme. Je suivais une caisse qui chantait avec la voix de mon frère. Il est mécanicien au théâtre, et il chante faux. C'était donc bien lui.
NIN: Ils m'ont attrapé quand j'ai soulevé le couvercle.
La caisse est là. Douze cylindres de cire dans la paille, numérotés. Des voix volées.
LEI: Jones. Derrière la caisse.
Contre la tôle de la chaudière, six kilos d'explosif et un réveil. Encore le même modèle.
LEI: Si je coupe, il part. S'il sonne, il part. Il est vissé dans la coque. C'est du bon travail. Je voudrais bien connaître celui qui l'a fait, pour ne plus jamais lui adresser la parole.
On peut le laisser là ?
CAP: À côté, sur le quai, il y a les citernes de la marine. Et cent douze personnes.
*wait 700
*geste CAP 0
CAP: Je vais la sortir.
CAP: Elle fait six nœuds. Il lui faut une bonne heure pour être assez loin. Je largue dans dix minutes.`);
  await D(`Dix minutes. La chaîne de Nino a un cadenas gros comme le poing. La caisse pèse soixante kilos, et la passerelle est étroite.
LEI: Cette caisse, c'est tout ce qu'il nous faut. Les voix, les numéros, l'atelier.
NIN: Et moi ? Je suis dans l'inventaire ?
CAP: J'ai une hache, là-haut. Une fois en mer, je le libère. On sautera ensemble. Tu sais nager, petit ?
NIN: ... Je sais couler.
Il a des épaules de plongeur. Il ment peut-être. Mais je n'ai pas le temps de faire les deux.`);
  const i = await choose(['Libérer Nino maintenant, et laisser la caisse.', 'Sortir la caisse. Le capitaine libérera Nino en mer.']); F.cale = i ? 'cylindres' : 'nino'; gagne('air_cale', 15);
  if (!i) { await D(`*noir
*sfx metal
*wait 260
*sfx metal
*wait 260
*sfx metal
*shake 5
Il faut huit coups. Au neuvième, le cadenas s'excuse.
*set air_libre`); Object.assign(G.tmpActors._NIN || {}, { cache: 0, noShadow: 0, x: 2262, y: 985, h: undefined }); await D(`*jour
NIN: Vous avez laissé la caisse.
Elle chantait moins bien que vous.
*wait 300
NIN: Mon frère s'appelle Turi. Au théâtre, à Palerme. Si vous venez, demandez Nino, derrière les marionnettes. Je vous devrai une cheville.
LEI: Douze voix au fond de l'eau. J'espère que ce garçon retient bien les airs.`); }
  else await D(`*noir
*sfx bois
LEI: Prenez par la poignée. Pas celle-là. Pas comme ça.
*shake 5
*sfx bois
La caisse passe la planche au moment où le capitaine largue. Douze cylindres. Pas une fêlure.
*place 1800 900 l
*met LEI 1545 890 r
*met CAP 1180 935 r
*wait 400
*jour
NIN: Hé ! L'Américain !
*face r
Je me retourne. Il est debout dans la cale, la chaîne au pied. Il n'a pas l'air d'avoir peur. Il a l'air de retenir mon visage.
NIN: Vous avez sauvé la musique d'abord. Je m'en souviendrai.
LEI: ... Nous avions besoin de cette caisse.
Oui. C'est ce que j'allais dire. Je n'ai pas envie de le dire.`);
  await airFin();
}
async function airFin() {
  await D(`*noir
*music emotion
*sfx sirene
N: La Concetta quitta le quai à cinq heures quarante. Seule, sans un passager, avec du linge à la poupe et un gâteau oublié dans le salon.`);
  await D(F.cale === 'nino' ? 'N: Passé la dernière bouée, Zammit bloqua la barre, embrassa la timonerie, et rentra dans le petit canot. On rame le dos tourné à la terre. Il put la regarder s\'éloigner jusqu\'au bout.' : 'N: Passé la dernière bouée, Zammit cassa la chaîne à la hache et bloqua la barre. Il rentra à la rame. Nino refusa le canot. Il fit un mille à la nage, sortit de l\'eau, me regarda une fois et disparut entre les entrepôts.');
  G.noir = 0; if (!HEADLESS) { G.fadeA = 1; G.plan = null; }   // du noir à l'illustration, sans revoir le pont
  await art('cine_04b', `*sfx boom
G: Six heures cinquante-sept.
CAP: Trente ans. C'est la première fois qu'elle est à l'heure.
FOU: C'est lui ! C'est Jones ! Mes valises ! ${airV() === 'equipe' ? 'Mes quatre-vingts francs ! ' : ''}Ma mère m'attend à La Valette !
APM: J'avais un brelan de rois !
APD: Mon gâteau était à bord, monsieur !
G: J'ai déjà été poursuivi par des gens armés. Aucun n'avait de gâteau.
G: Cent douze personnes en colère d'être vivantes. Je n'ai jamais rien entendu d'aussi beau.
*sfx radio
N: Sur le quai, le haut-parleur grésilla. Personne n'avait touché au micro.
RAD: ... apprenons à l'instant le naufrage du bac de Malte, ce matin, au large de La Goulette. Cent douze morts. Aucun survivant.
*wait 700
N: Cent douze personnes écoutèrent l'annonce de leur mort. Pour une fois, elles se turent toutes ensemble.
APD: ... C'est nous ?
APM: Je me sens très bien, moi.
LEI: L'annonce est partie avant que la fumée ne retombe. Le signal est fort, Jones. Beaucoup trop fort.
Ça veut dire quoi ?
LEI: Que l'émetteur n'est ni à Paris ni à Rome. Il est à moins de dix kilomètres. Et la voix qui lit la nouvelle, je la connais. C'est celle du speaker de Radio-Tunis. Il est mort en mars.
${F.air_vise ? 'N: Là-haut, dans la tour, un déclencheur a claqué tout seul. L\'horloger a rapporté la plaque : cent douze personnes debout sur un quai, le poing levé, à l\'heure exacte de leur mort.\n*pts air_cliche 10' : ''}
${airV() === 'equipe' ? 'N: Vers dix heures, qui en étaient huit, l\'horloger rendit ses deux heures à la ville. Il paraît que certains refusèrent de les reprendre.' : ''}
CAP: Monsieur Jones. Vous me devez un bateau.
Je n'en ai pas.
CAP: Alors vous me devez un verre. C'est plus facile, et ça flotte aussi.
*wait 300
ASA: Capitaine ? Le prochain, on l'appellera comment ?
*wait 600
CAP: Concetta. Ma mère était têtue.`);
  await insertRecit('embarquement', 'Le départ de Nino', 'La Goulette · le quai des cargos', 'bg_pal_port', ['pj_nino_0', 'pj_nino_2', ...Array.from({length:8}, (_,i) => 'pj_nino_m_' + i)],
    F.cale === 'nino' ? `*sfx moteur_bateau
N: Au bout du quai, Nino avait trouvé une place sur un cargo pour Palerme.
NIN: Je rentre chercher Turi ! N'oubliez pas, derrière les marionnettes !
*wait 600` : `*sfx moteur_bateau
N: De l'autre côté des entrepôts, j'ai revu Nino. Il montait sur un cargo pour Palerme, trempé jusqu’aux os.
N: Je lui ai fait signe. Il a continué de monter.
*wait 600`);
  await suivant('LEI: Plein nord. Là-haut, sur la falaise, il y a un village blanc avec des portes bleues. Et beaucoup trop de fil de cuivre.');
}
