'use strict';
/* CHAPITRE 2 — PARIS. Un négatif très positif. 19 juin 1939, au matin. Retrouver Leïla, développer le film du sosie, comprendre où l'on a photographié demain. */
CH[1] = {
  titre: 'Un négatif très positif', lieu: 'Paris', ville: 'Paris', date: '19 juin 1939, 6 h 10', image: 'cine_01a', debut: 'par_cafe', entree: 'def',
  but: () => !F.par_film_info ? 'Un autre Jones a eu mon rendez-vous. Vérifier qui est cette femme et ce qu’il lui voulait.' : F.par_photo ? 'La photo a été prise juste au-dessus de nous, dans la réserve. Il reste peut-être quelque chose du décor.' : has('film_cuve') ? 'Le film est dans sa cuve. Il me faut un bain, une lumière rouge et un peu de noir.' : F.par_ouvert ? 'Descendre à la chambre noire de Vale, sans réveiller le siffleur.' : 'Développer le film du faux Jones. La chambre noire de Vale est à l\'Institut de phonétique. Et l\'Institut est fermé.',
  resume: 'Vale a laissé une photographie impossible et un rendez-vous à Paris. Au café de l’Institut, Leïla Mansour affirme qu’elle vient de prendre un café avec le docteur Jones. Indy arrive à l’instant.',
  garde: [], acquis: { f: { par_photo: 1, par_decor: 1 }, inv: ['carnet_vale'] },
  async intro() {
    music('paris');
    await enquete('loge');
    await art('cine_01a', `N: Paris, lundi 19 juin 1939. Six heures du matin, et il pleut comme si c'était le métier de la ville.
LEI: Vous êtes en retard. Enfin, vous. L'autre était en avance.
G: J'ai compris la phrase en voyant la vitre. Il y avait deux chapeaux dans le reflet. J'en portais un seul.`);
    await go('par_cafe', 'def');
  },
};

/* ---------- objets ---------- */
I('cuillere', 'la troisième cuillère', { look: tour('Du métal argenté, bien bombé. Tenue de dos, elle montre toute une salle. Et mon nez, qui n\'en demandait pas tant.', 'Une cuillère fait un miroir. Elle montre ce qui est derrière moi, et elle remet à l\'endroit ce qu\'on a écrit à l\'envers.'), use: 'Je me regarde. Je ressemble à un professeur vu depuis une bouteille.' });
I('cle_trefle', 'la clé au trèfle', 'Une petite clé de laiton, avec un trèfle dans l\'anneau. Le faux Jones se promenait avec, et il ne savait pas ce qu\'elle ouvre. Nous avons au moins ça en commun.');
I('pellicule', 'le rouleau de film', { look: 'Un film de trente-six vues, exposé, pas encore développé. Si je l\'ouvre à la lumière, il montrera trente-six fois du brouillard.', open: 'Pas ici. Un film, c\'est comme une tombe : on ne l\'ouvre qu\'une fois, et mieux vaut avoir préparé la lampe.', pensee: { open: 'Ouvrir le rouleau, pour voir', look: 'Examiner le rouleau sans l\'ouvrir' } });
I('cuve', 'la cuve à développer', { look: tour('Une boîte ronde en bakélite, avec une spirale à l\'intérieur. On y enferme le film dans le noir, on verse les bains par le haut.', 'Sur le couvercle, Vale a gravé : « Cinq décilitres. À quatre, il manque la moitié du monde. À six, il coule sur vos chaussures. »') });
I('film_cuve', 'le film en cuve', { look: () => D('Le film est enroulé dans la spirale, à l\'abri du jour. Sur le couvercle, Vale a gravé : « Cinq décilitres. À quatre, il manque la moitié du monde. À six, il coule sur vos chaussures. »') });
const p1LireMot = () => D(`« Mon cher Jones, si vous lisez ceci, je suis en retard, ou en caisse. La chambre noire est en haut de l'escalier qui tourne.
Le reste est sous clé, et la clé est classée. Cherchez la voix de celui qui ne pouvait pas être là.
Ne regardez pas ce qu'ils montrent. Regardez ce qu'ils ont oublié de cacher. V. »
*set par_mot`);
I('mot_vale', 'le mot de Vale', { look: () => p1LireMot(), pensee: 'Relire le mot de Vale' });
I('cle_service', 'la clé de l\'Institut', 'Une grosse clé plate, polie par la poche de Vale. L\'étiquette dit : « Porte du quai. Pousser en soulevant. »');
I('policier', 'le roman cacheté', { look: () => p1LirePolicier(), pensee: 'Relire l\'enquête|Regarder la couverture' });
I('lanterne', 'la lanterne rouge', 'Une lanterne de chantier, au verre rouge. Elle prévient les gens distraits qu\'il y a un tas de sable. Dans une chambre noire, elle prévient le papier qu\'il peut dormir tranquille.');
I('cle_cage', 'la clé de la grille', 'Une clé longue comme la main, encore collante. Elle était fixée au dos d\'une fiche de catalogue. Vale classe tout, même ses cachettes.');
I('revelateur', 'le bidon de révélateur', 'Dix décilitres de révélateur, préparés par Vale. L\'odeur est exactement celle du laboratoire de Marcus, le jour où il a voulu faire du thé.');
I('tirage', 'l\'épreuve sur papier', { look: () => F.par_photo ? D('La galerie de Lisbonne, vue de trois pas trop loin. De près, un musée. De loin, une boîte.') : p1ExaminerPhoto(), use: () => F.par_photo ? D('Elle a tout dit. Il faut remonter voir la réserve.') : p1ExaminerPhoto(), pensee: { use: 'Chercher ce qui cloche sur cette photo', look: 'Regarder la photo' } });
I('carnet_vale', 'le carnet de Vale', { garde: 1, look: tour('Le cahier de Vale. Des courbes, des calculs, et un cours complet : « Les villes qu\'on entend encore ». Il écrit comme il parle : trop vite, et en s\'excusant.', '« Le bronze garde le coup qu\'on lui donne. La cire garde la voix. L\'eau ne garde rien, et c\'est peut-être la plus sage. »', 'À la dernière page, un dessin d\'enfant au crayon de couleur. Un chat, ou un piano. Vale ne m\'a jamais parlé d\'un enfant.'), pensee: 'Lire le carnet de Vale > Tourner la page > Regarder la dernière page' });
X('pellicule', 'cuve', () => D(`*sfx zip
Il faut le faire dans le noir complet. J'enfile la cuve et le film sous mon blouson, et je travaille à tâtons.
LEI: On dirait que vous vous battez avec votre estomac.
Il se défend. Voilà. Enroulé, fermé, à l'abri.
*lose pellicule cuve
*give film_cuve
*pts par_film 5`));
X('film_cuve', 'revelateur', () => D('Pas au jugé. La cuve veut cinq décilitres, et le bidon en contient dix. Il me faut les éprouvettes de la chambre noire.'));
X('cuillere', 'mot_vale', () => D('Dans la cuillère, son écriture est à l\'envers. Elle n\'est pas moins lisible.'));
X('tirage', 'photo', () => D('Je pose la photo de Lisbonne sur l\'épreuve. La même image, au même format. Mais celle de l\'enveloppe est coupée de trois doigts, sur les quatre bords. C\'est dans ces trois doigts qu\'il faut chercher.'));
X('tirage', 'cuillere', () => D('La cuillère grossit un coin de la photo, et déforme tout le reste. Comme un journal.'));

RELIQUE('enseigne', 1, 'l\'enseigne de pèlerin', 'Au quinzième siècle, les pèlerins portaient au chapeau de petits saints de plomb. Au retour, ils les jetaient dans la Seine. Celui-ci est ressorti dans un sac de sable.');
RELIQUE('deburau', 1, 'le disque du mime Deburau', 'Trois minutes de silence, attribuées au mime Deburau, mort trente et un ans avant l\'invention du phonographe. À la fin, quelqu\'un tousse. Vale, sans doute.');
COUPURE('journal_par', 1, 'Le journal du 19 juin 1939', 'Le Saint-Louis a enfin accosté, samedi, à Anvers. Quatre pays ont accepté d\'accueillir les réfugiés du paquebot. Deux cent vingt-quatre d\'entre eux sont attendus demain à Boulogne.\nAu Mans, Wimille et Veyron ont tourné vingt-quatre heures en Bugatti. 3 354 kilomètres, pour revenir au point de départ.\nAu Louvre, « L\'Indifférent » de Watteau reste introuvable. On l\'a décroché un dimanche, en plein jour, et personne n\'a rien vu. Un lecteur propose de laisser une échelle de déménageurs sous la fenêtre : la prochaine fois, on gagnera du temps.');

/* ---------- objectifs et indices ---------- */
OBJ(1, 'p1_cuillere', 'Apprendre ce que Leïla sait de l\'autre Jones', () => 1, () => has('cle_trefle') || F.par_double, ['Leïla a commandé deux cafés. Et trois cuillères.', 'Elle se sert de la troisième pour surveiller la salle. Je pourrais en faire autant avec la rue.', 'Demande à Leïla à quoi sert la troisième cuillère, puis sers-t\'en devant la grande vitre. Ensuite, choisis comment attraper l\'homme au chapeau.']);
OBJ(1, 'p1_poche', 'Savoir ce que Leïla a pris à l\'autre Jones', () => F.par_double && !F.par_film_info, () => F.par_film_info, ['Leïla a regardé l\'autre Jones de près, elle aussi. Surtout ses poches.', 'Il lui a baisé la main en se regardant dans la glace. C\'est très imprudent.', 'Parle à Leïla : demande-lui ce que voulait l\'autre, puis ce qu\'il y avait dans l\'autre poche.']);
OBJ(1, 'p1_film', 'Retrouver le film que Leïla a caché', () => F.par_film_info, () => F.par_film_pris, ['Quelqu\'un, dans ce café, reçoit tous les coups et n\'en rend aucun.', 'Il est en bois, et il porte un uniforme.', 'Ouvre le petit théâtre de Guignol, au fond du café, et fouille le gendarme.']);
OBJ(1, 'p1_boite', 'Ouvrir la boîte de Vale, sur le quai', () => G.s.seen['room:par_quai'], () => has('cle_service') || F.par_ouvert, ['La bouquiniste n\'ouvre pas à n\'importe quel Jones. Elle fait passer un examen.', 'Le roman raconte une histoire que je connais déjà. À Lisbonne aussi, tout le monde avait entendu un coup de feu.', 'Le coupable est le colonel : le coup de feu de minuit moins trois était un disque. Dis-le à la bouquiniste, puis sers-toi de la clé au trèfle sur la troisième boîte.']);
OBJ(1, 'p1_siffleur', 'Éloigner l\'homme qui siffle en bas', () => G.s.seen['room:par_reserve'], () => F.par_siffleur, ['On peut le tromper, l\'attirer, ou descendre lui parler.', 'Le téléphone du bureau, l\'oreille de Leïla, ou le monte-charge et mes poings.', 'Lis le buvard avec la cuillère, puis téléphone au poste 4. Ou demande son idée à Leïla. Ou prends le monte-charge tout de suite et bats-toi.']);
OBJ(1, 'p1_grille', 'Trouver la clé que Vale a classée', () => G.s.seen['room:par_institut'], () => F.par_cage, ['« La voix de celui qui ne pouvait pas être là. » Quelqu\'un, dans ce catalogue, ment sur son âge.', 'On n\'enregistre des voix que depuis 1877. C\'est écrit sur le phonographe.', 'Relis le mot de Vale, dans la sacoche. Puis cherche dans le grand fichier la fiche du mime Deburau, mort en 1846. La clé est collée au dos. Elle ouvre la grille.']);
OBJ(1, 'p1_negatif', 'Développer le film', () => F.par_film_pris, () => F.par_photo, ['Il faut une cuve, un bain, une lumière rouge et un escalier.', 'La cuve est dans la boîte de Vale, le bain derrière la grille, et la lumière rouge sur un tas de sable.', 'Assemble le film et la cuve, prends la lanterne sur les sacs du quai et le bidon derrière la grille, puis monte l\'escalier en colimaçon. Il faut verser cinq décilitres. Compare ensuite chaque détail de la photo avec ce que je sais de Lisbonne.']);
OBJ(1, 'p1_decor', 'Trouver l\'endroit où l\'on a photographié demain', () => F.par_photo, () => F.par_fin, ['Un monte-charge se reflète dans la vitrine. Je connais ce monte-charge.', 'Dans la réserve, des toiles sont retournées contre le mur.', 'Remonte à la réserve, retourne les châssis, puis ouvre l\'armoire.']);

/* ================= LE CAFÉ ================= */
const P1VITRES = [[460, -5], [901, -5], [901, 386], [822, 386], [822, -2], [803, -2], [803, 386], [710, 386], [710, -2], [688, -2], [688, 386], [580, 386], [580, -2], [560, -2], [560, 386], [460, 386]];   // les quatre carreaux : les montants restent devant
R('par_cafe', {
  ch: 1, name: 'Le café de l\'Institut', bg: 'bg_par_cafe', amb: 'cafe', music: 'paris', sc: [622, 400, 940, 703],
  walk: [[150, 742], [360, 712], [500, 708], [745, 690], [775, 648], [1060, 634], [1420, 622], [1450, 690], [1560, 742], [1700, 768], [1770, 800], [1700, 900], [1640, 940], [330, 940], [230, 880], [150, 800]],
  obs: [[[620, 640], [748, 640], [752, 684], [620, 690]]],
  fg: [{ z: 686, p: [[499, 482], [592, 472], [682, 478], [682, 455], [697, 436], [722, 430], [748, 438], [759, 458], [752, 500], [730, 560], [746, 666], [736, 667], [722, 575], [685, 570], [681, 680], [671, 680], [671, 572], [630, 565], [620, 650], [612, 647], [620, 560], [602, 556], [602, 640], [650, 668], [650, 676], [585, 684], [534, 674], [534, 665], [582, 640], [585, 505], [500, 497]], t: [[[690, 535], [690, 490], [703, 452], [722, 444], [742, 455], [742, 482], [722, 535]]] },
    { z: 2000, p: [[0, 825], [60, 822], [120, 828], [146, 853], [90, 852], [70, 872], [120, 890], [146, 978], [110, 960], [116, 1018], [190, 996], [254, 1026], [215, 1036], [285, 1080], [0, 1080]] },
    { z: 2000, p: [[1920, 612], [1868, 625], [1832, 690], [1890, 660], [1800, 768], [1880, 745], [1824, 840], [1920, 790], [1920, 850], [1870, 868], [1828, 955], [1880, 920], [1760, 930], [1724, 1010], [1728, 1062], [1790, 990], [1800, 1080], [1920, 1080]] }],
  entry: { def: [230, 790, 'r'], par_quai: [230, 790, 'r'] },
  first: () => p1VerifierJones(), enter: () => { if (F.par_dehors && !F.par_retour) { F.par_retour = 1; return D('Le temps que je traverse, il pleut de nouveau. Cette rue a son climat à elle.'); } },
  actors: { lei: { c: 'LEI', x: 1040, y: 720, flip: true, if: () => !F.par_dehors, talk: () => p1ParlerLeila1(), look: 'Trente-deux ans, une ceinture à outils, un casque autour du cou. Elle écoute la salle comme d\'autres lisent le journal.', pensee: 'Parler à Leïla|Observer Leïla', on: { photo: () => D('LEI: Bon cadrage. Trop bon. Dans la vie, il y a toujours un pied de chaise.'), cuillere: 'LEI: Gardez-la. Je me débrouille avec la cafetière.', pellicule: 'LEI: Pas à la lumière ! Vous ouvrez aussi les tombeaux avec un bélier ?', cle_trefle: 'LEI: Un trèfle à trois feuilles. Même leur chance est de série. Montrez-la aux gens du quai, ils connaissent toutes les serrures du quartier.', '*': 'LEI: Je n\'ai que deux mains, et l\'une tient mon café.' } } },
  props: {
    tasses: { img: 'pr_tasses', x: 592, y: 493, h: 46, n: 'les deux tasses', if: () => !F.par_cuillere, at: [440, 735, 'r'], look: () => D(p1Tasses()), take: 'La mienne est froide. L\'autre a bu le chaud. Je commence à lui en vouloir personnellement.', pensee: { take: 'Prendre ma tasse', look: 'Compter ce qu\'il y a sur la table' } },
    tasses2: { img: 'pr_tasses2', x: 592, y: 493, h: 36, n: 'les deux tasses', if: () => F.par_cuillere, at: [440, 735, 'r'], look: 'Deux tasses, et deux cuillères. Le compte est bon, maintenant.', take: 'La mienne est froide. L\'autre a bu le chaud. Je commence à lui en vouloir personnellement.', pensee: { take: 'Prendre ma tasse', look: 'Compter ce qu\'il y a sur la table' } },
    guetteur: { img: 'pr_par_guetteur', x: 637, y: 430, h: 212, z: 1, ombre: 0, clip: P1VITRES, if: () => !F.par_double && !F.par_attrape },   // il est dehors : on ne le voit que par les carreaux
    guetteur2: { img: 'pr_par_guetteur2', x: 662, y: 426, h: 200, z: 1, ombre: 0, clip: P1VITRES, if: () => F.par_attrape && !F.par_double },
    dehors: { img: 'pr_par_dehors', x: 512, y: 418, h: 204, z: 1.2, ombre: 0, clip: P1VITRES, if: () => F.par_chaise && !F.par_double },
    buee: { img: 'pr_par_buee', x: 758, y: 378, h: 172, z: 2, ombre: 0, if: () => F.par_buee && !F.par_dehors },
    chapeau: { img: 'pr_par_chapeau', x: 724, y: 463, h: 65, z: 687, ombre: 0, if: () => F.par_chaise && !F.par_double },
    guignol: { img: 'pr_par_guignol', x: 1312, y: 385, h: 78, z: 1, ombre: 0 }, gnafron: { img: 'pr_par_gnafron', x: 1366, y: 385, h: 76, z: 1, ombre: 0 }, gendarme: { img: 'pr_par_gendarme', x: 1420, y: 385, h: 78, z: 1, ombre: 0 },
    journal: { img: 'pr_journal_par', x: 905, y: 466, h: 56, n: 'le journal sur sa baguette', at: [905, 668, 'b'], if: () => !connait('journal_par'), look: 'Le journal du matin, sur sa baguette de bois. Le café le prête. Le café a tort.', take: async () => { await trouve('journal_par'); await D('Je laisse la baguette. Un voleur doit savoir s\'arrêter.'); }, pensee: 'Détacher la page du journal|Lire les titres d\'ici' },
  },
  hs: {
    porte: { n: 'la porte du quai', r: [100, 100, 165, 610], at: [190, 760, 'l'], exit: () => F.par_dehors ? 'par_quai' : D(F.par_double ? !F.par_film_info ? 'LEI: Une minute, Jones. Votre ami a oublié quelque chose ici.' : 'LEI: Attendez. Nous n\'avons pas encore le film, et je ne sors pas sans lui.' : 'LEI: Si vous sortez maintenant, il vous verra venir. Et nous aurons deux Jones sous la pluie, ce qui n\'aide personne.').then(() => null), son: 'porte', look: 'La rampe de laiton a été tordue par trente ans de clients qui avaient soif.', pensee: 'Sortir sur le quai|Regarder la porte' },
    vitre: { geste: 0, n: 'la grande vitre', p: [[455, 0], [912, 20], [912, 390], [455, 390]], at: [790, 660, 'f'], near: 0, look: () => D(F.par_double ? 'Il n\'y a plus que la pluie. Et un nez dessiné par la buée, à la hauteur exacte du mien.' : p1Reflet()), use: () => D(F.par_double ? 'Plus personne à surprendre.' : 'Si je me retourne d\'un coup, il se sauve. Il me faudrait voir derrière moi sans en avoir l\'air.'), on: { cuillere: () => p1SurprendreDouble() }, pensee: { use: 'Me retourner vers la vitre', look: 'Regarder le reflet du coin de l\'œil' } },
    applique: { n: 'l\'applique', r: [380, 118, 92, 130], look: 'Les lampes sont allumées à six heures du matin, en juin. Paris a commencé la journée par la fin.' },
    banquette: { n: 'la banquette rouge', p: [[470, 405], [980, 405], [985, 505], [850, 520], [760, 520], [500, 555], [470, 540]], at: [790, 660, 'b'], look: tour('Du velours. Quelqu\'un l\'a fouillé avant moi : les coussins sont remis à l\'envers.', 'Des amateurs. Un vrai fouilleur de banquettes laisse toujours l\'endroit plus propre qu\'il ne l\'a trouvé.'), use: 'Je glisse la main entre les coussins. Un bouton, une épingle à cheveux, et la conviction que les hommes en gris sont déjà passés.', pensee: { use: 'Glisser la main entre les coussins', look: 'Examiner le velours' } },
    gueridon: { n: 'le guéridon du milieu', r: [772, 425, 275, 195], at: [905, 668, 'b'], look: 'Un client a fait ses comptes au crayon sur le marbre. À la fin, il a tout barré et dessiné un bateau. C\'est une forme de solution.' },
    castelet: { n: 'le petit théâtre', p: [[1192, 130], [1350, 80], [1520, 115], [1520, 385], [1475, 555], [1205, 545], [1192, 385]], at: [1190, 662, 'r'], look: () => D(F.par_film_pris ? 'Le gendarme a la tête plus légère. Il n\'a pas l\'air de s\'en porter plus mal.' : 'Un castelet de Guignol, pour les enfants du dimanche. Trois marionnettes attendent derrière le rideau : Guignol, Gnafron et le gendarme.'), open: () => p1FouillerGuignol(), pensee: { open: 'Fouiller le petit théâtre', look: 'Regarder le castelet' } },
    toile: { n: 'la toile peinte', r: [1288, 215, 152, 165], at: [1330, 650, 'b'], look: tour('Un parc, des arbres, un dôme au bout de l\'allée. Trois couleurs et un peu d\'ombre. De la table du fond, on jurerait un vrai dimanche.', 'De près, la peinture s\'écaille. Il faut toujours demander à voir un paysage de près.') },
    comptoir: { n: 'le comptoir', p: [[1465, 415], [1540, 402], [1920, 402], [1920, 690], [1840, 715], [1660, 700], [1485, 640]], at: [1470, 750, 'r'], look: 'Du zinc, une barre de laiton pour les pieds, et personne derrière. Une trappe est ouverte dans le plancher. On entend rouler des tonneaux.', talk: () => p1ParlerPatron(), pensee: { talk: 'Appeler le patron par la trappe', look: 'Regarder derrière le comptoir' } },
    bouteilles: { n: 'les bouteilles', r: [1735, 130, 185, 125], look: 'La troisième en partant de la gauche a baissé d\'un doigt pendant que le patron était à la cave. Je n\'accuse personne. Je suis seulement archéologue.' },
    glace: { n: 'la glace du bar', r: [1735, 255, 185, 140], look: () => D(F.par_double ? 'Un seul Jones. Je recompte. Un seul.' : 'Elle est piquée, comme toutes les glaces de bar. On s\'y voit avec dix ans de plus. Ce matin, je me trouve plutôt ressemblant.') },
    suspension: { n: 'la suspension', r: [1555, 15, 120, 170], look: 'Un globe d\'opaline. Le patron devait le peindre en bleu, pour l\'exercice d\'alerte. Il a manqué de peinture. Ou de conviction.' },
    palmier: { n: 'le palmier en pot', r: [1740, 620, 180, 460], look: 'Il a vu plus de complots que l\'Assemblée. Il n\'a jamais rien dit, et on l\'arrose tous les jours.' },
  },
});
const p1Tasses = () => 'Deux tasses, trois cuillères. Une coquetterie, ou un message. Dans mon métier, on ne laisse jamais une cuillère de trop dans une tombe sans raison.';
const p1Reflet = () => 'La pluie, le quai, mon chapeau. Et un second chapeau, derrière le mien, qui penche un peu quand je ne bouge pas.';
async function p1VerifierJones() {
  await D(`*wait 200
LEI: Ne vous asseyez pas. J'hésite encore.
LEI: Il y a une demi-heure, Indiana Jones était à cette table. Il a bu mon café, il a ri de ses propres plaisanteries, et il est sorti sous la pluie.
J'ai fait beaucoup de choses sans m'en souvenir. Mais je me rappelle toujours le café.
LEI: C'est bien répondu. Il aurait répondu aussi bien, avec dix minutes de réflexion. Vérifions. Quelle heure est-il, docteur ?`);
  const a = await choose(['Six heures dix, à peu près.', 'Je n\'en sais rien. J\'ai arrêté ma montre.', 'Pourquoi ? Qu\'est-ce que vous voulez ?']);
  if (a === 1) await D(`LEI: Depuis quand ?
Depuis un toit de Lisbonne. Une dame me l'a conseillé, à la radio.
LEI: Et elle avait raison ?
Elle avait surtout l'air d'avoir l'habitude.
*pts par_verif 5`);
  else if (a === 2) await D(`LEI: « Chaque fois que quelqu'un vous donnera l'heure, il voudra quelque chose. » Vous m'avez écoutée. Un professeur qui écoute, je n'étais pas sûre que ça existe.
*pts par_verif 5`);
  else {
    await D(`LEI: Six heures huit. L'autre aussi m'a répondu tout de suite. Il était très fier de sa montre.
LEI: Deuxième question. À Lisbonne, j'ai écouté un coup de feu. Combien de fois ?`);
    const b = await choose(['Une fois. Un coup de feu, on comprend tout de suite.', 'Neuf fois.', 'Assez pour savoir que c\'était un disque.']);
    if (b === 0) await D(`LEI: Mauvaise réponse. Montrez-moi vos mains.
*pose face
LEI: Des cals, de la terre sous les ongles, et une cicatrice au menton. L'autre n'a même pas retiré ses gants pour boire votre café.
Alors j'ai réussi l'examen ?
LEI: De justesse, et à l'oral.`);
    else await D('LEI: C\'est vous. Lui, il m\'a demandé quel coup de feu.\n*pts par_verif 5');
  }
  await enquete('billet');
  await D(`LEI: Leïla Mansour. Enchantée, pour la deuxième fois de la matinée.
Il me ressemblait tant que ça ?
LEI: Un chapeau gris, un blouson noir qui sentait encore le magasin, des gants. Et une petite moustache.
Autrement dit, non.
LEI: On m'avait annoncé un Américain avec un chapeau. J'ai vu un chapeau.`);
}
async function p1ParlerLeila1() {
  await tree('par_lei', [
    { q: 'Une moustache ?', a: `LEI: Fine, bien peignée. J'y ai réfléchi. Je crois qu'ils ont travaillé d'après une photo de journal. Vous deviez avoir une ombre sous le nez.
Je me fais contrefaire par des gens qui lisent mal.
LEI: Personne ne leur a fait la remarque. C'est ce qui m'inquiète. Ils étaient plusieurs à la trouver ressemblante.` },
    { q: 'Pourquoi trois cuillères ?', if: () => !F.par_cuillere, a: `LEI: Une pour vous, une pour moi. La troisième, je m'en sers pour regarder derrière moi sans me retourner. Elle est bombée, on voit toute la salle.
Et qu'est-ce que vous voyez ?
LEI: De dos, vous avez l'air honnête. Prenez-la. Et allez donc tourner le dos à la vitre, tranquillement. Moi, il me connaît.
*geste LEI 3
*set par_cuillere
*give cuillere` },
    { q: 'Qu\'est-ce qu\'il vous voulait, mon double ?', a: `LEI: Il cherchait la serrure d'une petite clé. Il voulait savoir si Vale avait un coffre. Puis une malle. À la fin, il se serait contenté d'un placard.
LEI: Il tapotait sa poche à chaque question. J'ai préféré l'autre poche.` },
    { q: 'Qu\'y avait-il dans l\'autre poche ?', if: () => G.s.seen['par_lei:2'], a: `LEI: Il m'a baisé la main en s'admirant dans la glace. Il aurait mieux fait de surveiller mon autre main.
Vous lui avez fait les poches.
LEI: Une seule. J'y ai trouvé un rouleau de film. Il est revenu le chercher deux minutes après, avec un grand monsieur en gris. Ils ont retourné les banquettes.
LEI: Ils cherchaient sur moi. Je l'avais confié au seul habitué de ce café qui reçoit tous les coups et n'en rend jamais.
*set par_film_info` },
    { q: 'Où peut-on développer un film ?', if: () => F.par_film_info, a: `LEI: Vale a une chambre noire à l'Institut de phonétique. C'est la grande porte, sur le quai. J'y ai travaillé un an.
LEI: Depuis hier soir, les portes sont sous scellés. J'aimerais bien savoir ce que la police cherche dans nos enregistrements.
*set par_institut_info` },
    { q: 'Vous travailliez pour Vale ?', a: `LEI: Il voulait savoir ce qui fait qu'une voix est quelqu'un. Je lui ai construit des filtres, des amplificateurs, des têtes de gravure. Il me remerciait par écrit, trois semaines après.
À quoi servaient ces machines ?
LEI: À conserver des voix. C'est ce qu'il m'a dit.
*wait 400
LEI: J'aurais dû lui demander lesquelles.` },
    { q: 'Comment devient-on ingénieure ?', a: `LEI: Mon père réparait des postes, à Tunis. Quand je trouvais la panne, il me donnait la pièce cassée. À treize ans, j'avais assez de pannes pour monter un émetteur.
Et il marchait ?
LEI: Il marchait tellement que l'armée est venue prendre le thé.` },
    { q: 'Avez-vous déjà cru à une prophétie ?', a: `LEI: Une fois. Une femme m'a dit que j'allais perdre de l'argent. Elle a demandé cinq francs.` },
    { q: 'Et maintenant ?', keep: 1, a: () => D(!F.par_double ? 'LEI: On nous observe à travers la vitre. Vous pourriez voir qui, sans vous retourner ?' : !F.par_film_info ? 'LEI: Vous ne voulez pas savoir ce que votre double cherchait ici ?' : !F.par_film_pris ? 'LEI: Le film est toujours chez notre ami qui prend les coups. Il ne faudrait pas faire attendre la police.' : 'LEI: Sortons. Je préfère les endroits où l\'on peut courir.') },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function p1ParlerPatron() {
  if (!F.par_patron) { F.par_patron = 1; await D(`Patron ?
VOI: J'arrive ! Je remonte !
*sfx bois
Il ne remonte pas.`); }
  await tree('par_patron', [
    { q: 'Que faites-vous en bas ?', a: `VOI: Je range le vin, monsieur. On m'a dit que ma cave servirait d'abri. J'aime mieux que les bouteilles soient au courant les premières.
VOI: Cent vingt personnes, ils ont compté. Debout. Il va falloir que je serve par le haut.` },
    { q: 'Vous avez vu un homme qui me ressemble ?', a: `VOI: Je ne sais pas à quoi vous ressemblez, monsieur. Je suis à la cave.
C'est juste.
VOI: À la voix, je dirais que oui. Mais lui, il disait merci.` },
    { q: 'Je voudrais régler l\'addition.', a: `VOI: La vôtre, ou celle de tout à l'heure ? Vous avez dit que vous repasseriez payer. Un café, un croissant, et un coup de téléphone à la Sorbonne.
J'ai téléphoné à la Sorbonne ?
VOI: Pour savoir combien de personnes tiennent dans le grand amphithéâtre. Vous étiez content de la réponse.
Je paie. C'est bien la première fois que je m'offre un petit déjeuner sans y goûter.
*set par_sorbonne
*pts par_patron 5` },
    { q: 'Qui joue les marionnettes ?', a: `VOI: Mon beau-frère, le dimanche. Guignol tape sur le gendarme, les gosses hurlent, et je vends de la limonade.
VOI: Un jour, un petit a demandé pourquoi le gendarme ne se plaignait jamais. Mon beau-frère n'a pas su répondre. Il a joué du tambour.` },
    { q: 'Vous remontez ?', keep: 1, a: 'VOI: Dans une minute !' },
    { q: 'Je ne vous dérange plus.', end: 1 },
  ]);
}
async function p1FouillerGuignol() {
  if (F.par_film_pris) return D('J\'ai pris ce qu\'il cachait. Je ne vais pas en plus lui demander un autographe.');
  if (!F.par_film_info) return D('Trois marionnettes dorment sur leur planche. Je n\'ai aucune raison de les réveiller. Pas encore.');
  const i = await choose(['Fouiller Guignol.', 'Fouiller Gnafron.', 'Fouiller le gendarme.', 'Les laisser dormir.']);
  if (i === 0) return D('*gros 1366 330 1.9\n*bouge guignol 0 -16 250\n*sfx bois\n*tourne guignol -12 250\nGuignol serre un bâton. Celui-là ne reçoit pas les coups, il les distribue. Rien dans la tête, d\'ailleurs. C\'est souvent lié.');
  if (i === 1) return D('*gros 1366 330 1.9\n*bouge gnafron 0 -16 250\n*sfx bois\n*tourne gnafron 10 250\nGnafron le savetier. Un nez rouge, une bouteille cousue à la main. Il sent vraiment le vin. Il ne cache rien, il boit.');
  if (i === 3) return D('Je les laisse à leur dimanche.');
  await D(`*gros 1366 330 1.9
*bouge gendarme 0 -20 300
*sfx bois
Le gendarme. Une bosse au front, le vernis écaillé, vingt ans de coups de bâton sans une plainte.
*tourne gendarme 24 350
Sa tête est creuse. Et dans la tête...
*set par_film_pris
*give pellicule -
*tourne gendarme 0 300
*bouge gendarme 0 0 250
*large 400
LEI: Vous voyez. On peut faire confiance à la police, à condition qu'elle soit en bois.
*pts par_guignol 5`); await p1SortirDuCafe();
}
async function p1SurprendreDouble() {
  if (F.par_double) return D('La vitre est vide. Je regarde quand même. C\'est une habitude qui commence.');
  await D(`*pose face
Je tourne le dos à la vitre et je lève la cuillère, comme pour vérifier ma cravate. Je n'ai pas de cravate. Personne n'est parfait.
Le café entier tient dedans. La lampe, le comptoir. Leïla. La vitre.
Et sous la pluie, le front contre le carreau, un homme qui a presque mon chapeau. Il lit sur les lèvres.
LEI: Combien de vous voyez-vous ?
Deux. L'un des deux se rase mal.`);
  const i = await choose(['Laisser mon chapeau sur la chaise, et sortir par les cuisines.', 'Leïla l\'occupe, je m\'approche de la porte.', 'La porte. Tout de suite.']); F.par_style = ['ruse', 'equipe', 'action'][i];
  if (i === 0) {
    await D(`*walk 745 700 l
*pose chapeau
Je pose mon chapeau en haut de la chaise, un peu penché. De dehors, il a l'air de réfléchir.
*noir
*sfx porte`); G.hero.hidden = true; F.par_chaise = 1; await D(`*place 640 652 r
*bouge dehors -170 0 1
*wait 700
*jour
*wait 500`);
    await D(`*gros 690 330 1.7 700
Les cuisines, la cour, la rue. Il pleut dans mon col. L'homme regarde toujours mon chapeau, avec une admiration sincère.
*bouge dehors 24 0 1500
Je lui fais les poches comme on époussette un vase. Une petite clé.
*sfx zip
*bouge dehors 0 0 300
Bonjour.
*set par_attrape
FJO: Oh. Vous êtes... plus petit que je ne pensais.
*sfx moteur
*bouge guetteur2 420 0 700
L'autobus passait. Il a sauté sur la plate-forme et il m'a salué. Du bon geste, en plus. Il a dû s'entraîner.
*noir
*large 1
*set par_double
*place 230 775 r`); G.hero.hidden = false; await D('*jour\n*sfx porte'); }
  else if (i === 1) await D(`LEI: Regardez bien.
*walk 560 738 r
*vers LEI 850 664
*fond buee 0 1
*set par_buee
*fond buee 1 1400
Elle va jusqu'à la vitre, souffle dessus, et se met à écrire avec le doigt. À l'envers, pour qu'il lise à l'endroit.
« VOTRE... MOUSTACHE... SE... »
*bouge guetteur 78 6 900
*walk 330 782 l
Il colle son nez au carreau pour déchiffrer la suite. J'ouvre la porte.
*ouvre porte
*sfx coup
*bouge guetteur -300 0 260
*set par_double
*walk 420 792 l
*entre FJO 235 772 r porte
*geste FJO 5
FJO: Se quoi ? Se quoi ?
« Se décolle. » Vous permettez ? Vous avez quelque chose à moi dans la main.
*sfx moteur
*sort FJO porte vite
*referme porte
Il s'est sauvé dans l'autobus en se tenant la lèvre. Mais il m'a laissé une clé.
*vers LEI 965 724
*fond buee 0 900`);
  else await D(`*walk 480 796 l
*ouvre porte
*bouge guetteur -300 0 260
*set par_double
*pose fouet3
*sfx fouet
*wait 260
*entre FJO 215 772 r porte
*geste FJO 5
FJO: Attention au cuir ! Il n'est pas à moi !
Le blouson, ou la réplique ?
*pose tire
*sfx coup
*shake 8
Il tire, je tire. Ma prise tenait. Sa poche, non.
*sfx moteur
*sort FJO porte vite
*referme porte
Il a rattrapé l'autobus en courant. Il court bien. Je suis presque flatté. Et dans la poche arrachée, une petite clé.`);
  await D(`*give cle_trefle
*pts par_double 10
LEI: Alors ? De près ?
De près, il a peur. Une chevalière fait une bosse sous son gant, et il sent la colle à postiche.`); await p1SortirDuCafe();
}
async function p1SortirDuCafe() {
  if (!F.par_double || !F.par_film_pris) return; await D(`LEI: Il tenait trop à ce film pour que je le laisse à la police. Voyons ce qu'il a photographié.
LEI: Je vous attends sur le quai. La pluie s'arrête, et j'ai envie de savoir qui nous a vus sortir.
*sort LEI porte`); F.par_dehors = 1; Object.assign(G.room.actors.lei, { x: 965, y: 724 });
}

/* ================= LE QUAI ================= */
const p1ParBoite = (n, x, w, look, o = {}) => ({ n, r: [x, 498, w, 130], at: [x + w / 2, 806, 'b'], look, ...o });
R('par_quai', {
  ch: 1, name: 'Le quai de la Tournelle', bg: 'bg_par_quai', amb: 'quai_seine', music: 'paris', sc: [760, 250, 1000, 520],
  walk: [[165, 830], [250, 806], [660, 770], [1000, 772], [1960, 792], [2180, 808], [2440, 812], [2680, 838], [2760, 870], [2735, 960], [2640, 1030], [240, 1030], [150, 930]],
  obs: [pave(1190, 838, 1370, 862)],
  fg: [{ z: 2000, p: [[0, 0], [300, 0], [250, 55], [150, 150], [115, 250], [125, 285], [92, 375], [62, 560], [50, 800], [80, 930], [140, 1020], [205, 1080], [0, 1080]] },
    { z: 2000, p: [[2858, 0], [2560, 0], [2620, 75], [2695, 150], [2712, 220], [2760, 320], [2805, 380], [2835, 500], [2830, 760], [2790, 930], [2715, 1015], [2620, 1080], [2858, 1080]] }],
  entry: { def: [2560, 900, 'l'], par_cafe: [2050, 1005, 'l'], par_reserve: [420, 840, 'r'] },
  first: `*wait 300
La pluie s'est arrêtée d'un coup, comme un acteur qui attendait mon entrée. Le soleil sort derrière le pont.
Une rangée de boîtes à livres, et une seule ouverte pour l'œil : celle devant laquelle une dame écrit dans un cahier. Elle vient de regarder sa montre. Puis moi.
BOU: Six heures cinquante-deux. Homme, blouson de cuir, chapeau. Deuxième passage. Au premier, il était plus propre.`,
  actors: {
    bou: { c: 'BOU', x: 1010, y: 842, talk: () => p1ParlerBouquiniste(), look: 'Béret noir, tablier plein de livres, et l\'œil d\'un douanier à la retraite. Elle note mes chaussures.', pensee: 'Parler à la bouquiniste|La regarder me regarder', on: { policier: () => p1Accuser(), cle_trefle: () => D(F.par_permis ? 'BOU: Allez-y, je tourne le dos. J\'ai de l\'entraînement : je tourne le dos en gardant un œil.' : 'BOU: La clé, tout le monde peut l\'avoir volée. Le monsieur m\'a parlé d\'un homme qui sache lire.'), photo: 'BOU: Vous, de dos, la nuit. Mais le blouson sort du magasin. Le vôtre a vécu.', cuillere: 'BOU: Ne me regardez pas là-dedans. Je connais le truc, je l\'ai inventé.', '*': 'BOU: Je n\'achète pas. Je note.' } },
    lei: { c: 'LEI', x: 2200, y: 868, flip: true, if: () => F.par_dehors && !F.par_ouvert, talk: () => p1ParlerLeila2(), look: 'Elle compte les fenêtres de l\'Institut. Elle remue les lèvres en comptant, ce qui la rend presque humaine.', on: { policier: 'LEI: Je l\'ai lue, la dernière page. Par transparence, au soleil. Je ne vous dirai rien, ce serait tricher. Pensez à Lisbonne.', mot_vale: 'LEI: « En retard, ou en caisse. » Il plaisante quand il a peur. Le reste du temps, il parle de fréquences.', '*': 'LEI: Pas maintenant. Je compte.' } },
  },
  props: {
    caisse: { img: 'pr_par_caisse2', x: 1280, y: 862, h: 111, n: 'la caisse à cinq sous', at: [1420, 875, 'l'], near: 1, look: tour('« L\'Escrime et l\'Injure, méthode complète. » Les attaques sont dans ce volume. Les ripostes sont dans le suivant, épuisé.', '« Guide des musées, édition allégée. » On a retiré les œuvres parties en tournée. Il reste les horaires et les toilettes.', '« Voyager léger », en quatre volumes reliés plein cuir.', '« L\'Avenir pour tous », par un mage de la rue Lepic. Soldé. Il ne l\'avait pas prévu.'), pensee: 'Fouiller dans la caisse > Fouiller encore > Fouiller jusqu\'au fond' },
    ouverte: { img: 'pr_par_boite_ouverte', x: 1433, y: 632, h: 202, z: 2, ombre: 0, if: () => F.par_boite },   // la boîte de Vale, couvercle levé
    graines: { img: 'pr_par_sac_graines', x: 1376, y: 576, h: 40, z: 3, ombre: 0, if: () => F.par_boite }, bcuve: { img: 'it_cuve', x: 1420, y: 577, h: 34, z: 3, ombre: 0, if: () => F.par_boite && !F.par_vide }, bcle: { img: 'it_cle_service', x: 1460, y: 577, h: 24, z: 3, ombre: 0, if: () => F.par_boite && !F.par_vide }, bmot: { img: 'it_mot_vale', x: 1497, y: 577, h: 34, z: 3, ombre: 0, if: () => F.par_boite && !F.par_vide }, plumes: { img: 'pr_par_plumes', x: 1450, y: 576, h: 20, z: 3, ombre: 0, if: () => F.par_boite && F.par_vide },
    scelles: { img: 'pr_par_scelles', x: 288, y: 460, h: 68, z: 1, if: () => F.par_ouvert && portesAuRepos() },   // l'affiche déchirée en deux par l'ouverture
    lanterne: { img: 'pr_lanterne_rouge', x: 2318, y: 606, h: 66, n: 'la lanterne rouge', if: () => !F.par_lanterne, at: [2320, 838, 'b'], look: 'Une lanterne de chantier. La nuit, elle signale les sacs de sable aux cyclistes. En plein jour, elle signale surtout qu\'on l\'a oubliée.', take: () => D(`*set par_lanterne\n*give lanterne\nBOU: Sept heures ${F.par_ouvert ? 'vingt-cinq' : F.par_permis ? 'huit' : 'une'}. Le monsieur vole la défense passive.\nJ'emprunte. Je la rapporterai avant la nuit.\nBOU: C'est ce que je vais écrire. « Il a dit. »`), pensee: 'Emprunter la lanterne rouge|Regarder la lanterne' },
  },
  hs: {
    boite1: p1ParBoite('la première boîte', 675, 270, tour('Fermée. Sur le couvercle, une ardoise : « Poésie. Ouvre s\'il fait beau et si je suis triste. »', 'Il fait beau. Le poète doit aller bien.')),
    boite2: p1ParBoite('la boîte de la bouquiniste', 935, 320, 'Des policiers, rangés par arme. Les poisons sont à l\'ombre. Chaque livre a sa dernière page collée sous une bande de papier. Il faut payer pour savoir.', { take: 'BOU: On regarde avec les yeux. La fin, c\'est quatre sous de plus.', pensee: { take: 'Décoller discrètement une dernière page', look: 'Regarder les romans policiers' } }),
    boite3: p1ParBoite('la troisième boîte', 1250, 365, () => D(F.par_boite ? 'Vide. Il reste une odeur de tabac anglais et trois plumes de pigeon.' : '*set par_trefle\nUn cadenas de laiton, avec un trèfle gravé. Pas de nom, pas d\'ardoise. Et au pied de la boîte, des miettes : quelqu\'un vient nourrir les pigeons.'), { at: [1300, 806, 'b'], open: () => p1OuvrirBoite(), on: { cle_trefle: () => p1OuvrirBoite(), fouet: 'BOU: Monsieur ! Cette boîte a tenu pendant la crue de 1910 !\nMes excuses. Le poignet est parti tout seul.' }, pensee: { open: 'Ouvrir la boîte au trèfle > Regarder encore au fond', look: 'Examiner le cadenas' } }),
    boite4: p1ParBoite('la quatrième boîte', 1610, 330, 'Une affichette : « Fermé pour cause de Louvre. On me soupçonne, comme tout le monde. Je reviens. » Le voleur de Watteau n\'a pas encore été pris. Les bouquinistes, si, tous, un par un.'),
    porte: { n: 'la porte de l\'Institut', r: [200, 180, 205, 465], at: [430, 818, 'b'], look: () => D(F.par_ouvert ? 'Le bouton de culotte s\'est cassé en deux. J\'ai déjà brisé des sceaux plus solides, en argile, avec des malédictions.' : p1Scelles()), on: { cle_service: () => p1EntrerInstitut() }, exit: () => p1EntrerInstitut(), son: 0, pensee: 'Entrer à l\'Institut de phonétique|Lire l\'affiche et les scellés' },
    ruban: { n: 'les vitres rubanées', p: [[500, 250], [600, 250], [600, 520], [500, 520]], look: tour('Du papier collé en croix, contre le souffle des bombes. On prépare les fenêtres. Les gens, on les prévient par affiche.', 'Le ruban est posé de l\'intérieur, bien droit, sauf sur ce carreau. Celui-là, on l\'a posé en regardant dehors.') },
    porche: { n: 'la lanterne du porche', r: [325, 108, 92, 155], look: 'Elle éclaire une plaque : « Université de Paris. Institut de phonétique. Musée de la Parole. » Un musée où il n\'y a rien à voir. On devrait y envoyer davantage de monde.' },
    statue: { n: 'la dame de pierre', p: [[2060, 160], [2170, 140], [2210, 260], [2320, 290], [2320, 410], [2030, 420], [2060, 300]], look: tour('Une allégorie. L\'Histoire, ou la Patience, ou la femme du sculpteur. On l\'a entourée de sacs de sable sans lui demander son avis.', 'Elle regarde la Seine depuis 1870. Elle a vu passer deux guerres et une crue, et elle ne s\'est jamais levée. Il y a une leçon là-dedans, mais je n\'ai pas le temps.') },
    couronne: { n: 'la couronne de pierre', r: [2165, 470, 150, 115], look: 'Du laurier. Il n\'y a pas de nom au milieu. Soit on l\'a effacé, soit on attend quelqu\'un.' },
    sacs: { n: 'les sacs de sable', p: [[1905, 635], [1905, 570], [2000, 545], [2190, 565], [2420, 600], [2485, 665], [2445, 742], [2200, 742], [2185, 640]], at: [2230, 840, 'b'], look: tour('Un exercice de défense passive. On répète la guerre en costume de ville, avec du sable tiré du fleuve.', 'Du sable de Seine, avec des coquilles. Un des sacs est percé, en bas à droite. Il se vide doucement, comme un sablier qui aurait renoncé.'), take: async () => { if (await trouve('enseigne')) await D('*pose crouch\nJe passe la main sous le sac percé. Du sable, un bouchon, et un petit saint de plomb.\nUne enseigne de pèlerin. On les cousait au chapeau pour aller à Compiègne ou au Mont, et on les jetait à l\'eau au retour, pour remercier. Cinq siècles dans la vase, et le voilà mobilisé.'); else await D('Du sable. Il a déjà rendu ce qu\'il avait.'); }, pensee: { take: 'Glisser la main sous le sac percé > Retamiser le sable', look: 'Regarder les sacs de sable' } },
    cathedrale: { n: 'Notre-Dame', r: [1672, 168, 310, 235], look: 'La flèche a tout juste quatre-vingts ans. On dirait qu\'elle a toujours été là. C\'est ce que je préfère chez les restaurateurs : quand ils réussissent, on les oublie, et quand ils ratent, on m\'appelle.' },
    pont: { n: 'le pont', r: [2400, 420, 420, 170], look: 'Une dame se fait photographier devant chaque arche. Elle tourne le dos à la vue, sourit, et passe à la suivante. Son mari porte l\'appareil, les valises et la conversation.' },
    seine: { n: 'la Seine', r: [2470, 595, 340, 90], look: 'Vale m\'a dit un jour que la Seine était un la bémol. Le lendemain, il s\'est excusé. Il avait plu.' },
    platane: { n: 'le platane', p: [[0, 0], [300, 0], [150, 150], [90, 380], [50, 800], [130, 1010], [0, 1080]], look: 'Quelqu\'un a gravé deux prénoms dans l\'écorce, avec une date : demain. Ah, non. L\'an dernier. J\'ai besoin de sommeil.' },
    cafe: { n: 'le café', r: [1700, 1000, 700, 80], at: [2050, 1015, 'f'], exit: 'par_cafe', son: 'porte', look: 'De ce côté-ci de la rue, on voit très bien la table de Leïla. C\'est d\'ici qu\'il nous regardait.', pensee: 'Retourner au café|Regarder la vitre du café' },
  },
});
const p1Scelles = () => `« Fermé pour inventaire. Toute personne trouvée à l'intérieur sera inventoriée. »
Des scellés de cire rouge. ${F.par_scelles ? 'Et au milieu de la cire, l\'empreinte bien nette d\'un bouton de culotte. À quatre trous.' : 'Le cachet est curieux. Quatre petits trous en carré. Je ne connais aucun ministère à quatre trous.'}`;
async function p1ParlerLeila2() {
  await tree('par_lei2', [
    { q: 'Que regardez-vous ?', a: `LEI: Les fenêtres. J'ai travaillé derrière la troisième. Ils ont mis du ruban partout, sauf sur le soupirail. Les gens qui ont peur des bombes pensent d'abord à la cave.
Donc ceux-là n'ont pas peur des bombes.
LEI: Ils ont peur des voisins.` },
    { q: 'Vous connaissez la bouquiniste ?', a: `LEI: Elle m'a vendu un manuel de radio de 1924. Je lui ai dit qu'il était faux à la page quarante. Elle m'a rendu deux sous et elle a noté mon nom.
LEI: Depuis, elle me salue. Pas comme une cliente. Comme une suspecte de bonne famille.` },
    { q: 'Comment entre-t-on là-dedans ?', a: () => D(F.par_scelles ? 'LEI: Si le cachet est un bouton de culotte, je ne vois pas ce que la loi y trouverait à redire. Il reste la serrure. Elle, elle est vraie.' : 'LEI: Vale perdait ses clés deux fois par semaine. Il en laissait toujours une dehors, chez quelqu\'un de curieux. Cherchez quelqu\'un de curieux.') },
    { q: 'Votre avis sur ce roman ?', if: () => has('policier'), a: `LEI: Qu'est-ce que tout le monde a vu ?
Personne n'a rien vu. Ils ont entendu.
LEI: Et à Lisbonne, votre gardien, il avait vu quoi ?` },
    { q: 'À tout de suite.', end: 1 },
  ]);
}
async function p1ParlerBouquiniste() {
  await tree('par_bou', [
    { q: 'Vous notez tout le monde ?', a: `BOU: Vingt-six ans que je suis sur ce quai. J'ai commencé par les voleurs de livres. Ensuite j'ai pris goût aux passants.
BOU: Une dame du ministère m'achète mes cahiers, tous les mois. Elle les range à « romans ».
Vous êtes une espionne.
BOU: Je suis une libraire qui a de la suite dans les idées.` },
    { q: 'Qui a fermé l\'Institut ?', a: `BOU: Hier dimanche, dix-neuf heures dix. Trois messieurs en gris et un grand pâle en manteau de cuir. En juin ! Ils ont posé leurs affiches et leurs scellés.
BOU: J'ai regardé la cire de près, après. Le cachet, c'est un bouton de culotte.
*set par_scelles
BOU: Ils sont repartis à trois. Donc il en reste un à l'intérieur. Je sais compter jusqu'à quatre.
Quatre.
BOU: Le grand pâle, je ne le compte pas. Il ne marche pas, celui-là. Il se déplace.` },
    { q: 'Pourquoi cacheter la dernière page ?', a: `BOU: On paie le livre. Et si on veut connaître la fin, on paie la fin. Les gens protestent, et puis ils reviennent.
C'est malhonnête.
BOU: C'est moi qui invente la malhonnêteté, maintenant ? Il y en a un qui est venu m'acheter seulement les dernières pages. Toutes. Il voulait savoir avant les autres. Il est reparti très malheureux.` },
    { q: 'À qui est la boîte au trèfle ?', if: () => F.par_trefle || has('cle_trefle'), a: `BOU: À un vieux monsieur qui parle aux pigeons. Il signe « M. Vox ».
Vox. Vale ne s'est pas fatigué.
BOU: Il m'a dit : « Si un nommé Jones se présente, faites-lui lire ceci. S'il comprend, ouvrez-lui. S'il vous répond que c'est le jardinier, appelez les agents. »
BOU: L'autre est venu hier, avec un chapeau comme le vôtre. Il a lu la quatrième de couverture. Il a dit que c'était le jardinier.
*geste BOU 7
*give policier
*set par_test
BOU: Prenez votre temps. Moi, je note.` },
    { q: 'Je connais le coupable.', if: () => F.par_test && !F.par_permis, keep: 1, mute: 1, a: () => p1Accuser() },
    { q: 'Vous avez lu tous ces livres ?', a: `BOU: Tous. Je peux vous dire la fin de n'importe quelle conversation.
Et celle-ci ?
BOU: Vous partez sans rien acheter.` },
    { q: 'Bonne journée.', end: 1, s: 'Bonne journée, madame.' },
  ]);
}
async function p1LirePolicier() {
  await D(`« Minuit moins trois », roman. La dernière page est cachetée.
Un château, un orage, un notaire détesté. À 23 h 57, toute la maison entend le coup de feu, dans la bibliothèque. On accourt. Le notaire est mort.
À 23 h 57, le colonel jouait aux cartes au salon, devant six témoins. Il avait proposé la partie lui-même. Il collectionne les disques.
La veuve dormait. Elle est sourde. C'est la seule qui n'ait rien entendu, et tout le monde la soupçonne.
Le jardinier était seul dans la serre. Aucun témoin, de la boue aux bottes et une dette de jeu.
« Et dans la bibliothèque, note l'inspecteur, le phonographe était encore tiède. »
*set par_lu`);
}
async function p1Accuser() {
  if (F.par_permis) return D('BOU: Nous sommes d\'accord. Le colonel. Ne me racontez pas la fin, je la vends.');
  if (!F.par_lu) await p1LirePolicier();
  const i = await choose(['C\'est le jardinier.', 'C\'est la veuve.', 'C\'est le colonel.', 'Je relis encore un peu.']);
  if (i === 3) return; if (i === 0) return D('BOU: Voilà. Comme l\'autre.\n*geste BOU 3\nBOU: Le jardinier n\'a pas d\'alibi, monsieur. Dans un roman, c\'est une preuve d\'innocence. Relisez.');
  if (i === 1) return D('BOU: La pauvre femme ! Elle est sourde. C\'est la seule personne honnête de la maison : elle ne répète pas ce qu\'elle a cru entendre.\nCe qu\'ils ont cru entendre...');
  const j = await choose(['Il a payé les six témoins.', 'Il a tué avant. Le coup de feu de 23 h 57 était un disque.', 'Il a une tête de colonel.']);
  if (j === 0) return D('BOU: Six ! Avec une retraite de colonel ? Cherchez encore. Il y a un objet tiède, dans cette histoire.');
  if (j === 2) return D('BOU: Mon premier mari avait une tête de colonel. Il vendait des parapluies. Trouvez-moi mieux.');
  F.par_permis = 1; await D(`Le notaire était déjà mort avant la partie de cartes. Il a posé un disque, il est allé s'asseoir au salon, et il a attendu avec ses six témoins que l'aiguille arrive au coup de feu.
Tout le monde a entendu. Donc tout le monde jure.
BOU: Vous avez trouvé ça tout seul ?
On me l'a fait à Lisbonne, il y a trois semaines. Avec un gardien de musée dans le rôle des six témoins.
*geste BOU 4
BOU: Le monsieur aux pigeons a écrit ce livre lui-même. Il en a fait imprimer un seul. Il disait que quelqu'un finirait par en avoir besoin.
*lose policier
BOU: Allez ouvrir votre boîte. Sept heures quatre, l'homme sait lire.
*pts par_enigme 10`);
}
async function p1OuvrirBoite() {
  if (F.par_boite) return D('Des plumes et des miettes. Je les laisse aux propriétaires.');
  if (!has('cle_trefle')) return D('*set par_trefle\nUn petit cadenas à trèfle. Je pourrais le casser d\'un coup de talon, et la dame du quai pourrait le noter.');
  if (!F.par_permis) return D('BOU: Une minute ! J\'ai promis au propriétaire de n\'ouvrir qu\'à un homme qui sache lire. Vous passez me voir, d\'abord.\n*set par_trefle');
  await D(`*pose touche_dos
*sfx verrou
*lose cle_trefle
*wait 250
*sfx bois
*fond ouverte 0 1
*set par_boite
*fond ouverte 1 220
*gros 1430 560 1.7
La boîte s'ouvre. Pas de livres. Un sac de graines, une cuve de photographe, une clé, et une enveloppe à mon nom.
*give cuve -
*give cle_service -
*give mot_vale -
*set par_vide
*large 500
« Si vous lisez ceci, je suis en retard, ou en caisse. » Il avait préparé cette boîte avant Lisbonne. Il savait qu'on viendrait le prendre.
*pts par_boite 5`);
}
async function p1EntrerInstitut() {
  if (F.par_ouvert) return 'par_reserve';
  if (!has('cle_service')) { await D(F.par_scelles ? 'Le cachet ne me fait plus peur. La serrure, si. Il me faut une clé.' : 'Des scellés, une affiche, une serrure à trois tours. Forcer la porte d\'une université devant une dame qui prend des notes, c\'est choisir sa cellule.'); return; }
  if (!F.par_dehors) { await D('J\'ai la clé. Mais Leïla connaît la maison, et moi pas. Je ne vais pas entrer là-dedans sans elle.'); return; }
  if (!F.par_scelles) await D('Quatre petits trous dans la cire. Un bouton. Ces scellés ont été posés par quelqu\'un qui tenait son pantalon à la main.');
  await D(`*sfx verrou
*lose cle_service
« Pousser en soulevant. »
*face l
*pose pousse
*sfx porte
*ouvre porte
*pose
*walk 580 945 r
*geste BOU 2
BOU: Le grand en manteau de cuir a demandé la même clé, hier. « Herr Kessler », qu'ils l'appelaient.
Poli, avec une voix à vous faire remettre votre pardessus ?
BOU: J'ai boutonné le mien. En juin.
BOU: Sept heures douze. Ils entrent. Je n'ai rien vu.
Merci.
BOU: C'est ce que j'ai écrit.
*pts par_ouvert 5
*vers LEI 735 872
*face l
*sort LEI porte
*walk 430 818 b`); F.par_ouvert = 1;
  await go('par_reserve', 'par_quai');
}

/* ================= LA RÉSERVE ================= */
const P1PUITS = [[1192, 222], [1488, 222], [1488, 676], [1192, 676]];
R('par_reserve', {
  ch: 1, bgs: ['pr_combine', 'pr_combine_doigts', 'pr_par_telsans'], name: 'La réserve de l\'Institut', bg: 'bg_par_reserve', amb: 'atelier', music: 'mystere', sc: [690, 430, 900, 690],
  walk: [[185, 850], [470, 800], [640, 778], [760, 762], [1130, 708], [1440, 704], [1445, 790], [1530, 812], [1650, 850], [1700, 878], [1690, 950], [1640, 965], [230, 965], [185, 930]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 645], [105, 652], [105, 990], [156, 992], [152, 1080], [0, 1080]] }, { z: 2000, p: [[1714, 884], [1880, 866], [1920, 700], [1920, 1080], [1722, 1080], [1722, 950], [1712, 945]] }, { z: 2000, p: [[0, 0], [228, 0], [130, 130], [62, 262], [0, 350]] }, { z: 2000, p: [[1768, 0], [1920, 0], [1920, 320], [1852, 210], [1800, 100]] }],
  entry: { def: [300, 890, 'r'], par_quai: [300, 890, 'r'], par_institut: [1330, 740, 'f'] },
  first: `L'arrière-boutique de l'Institut. On y range ce qu'on n'a pas eu le courage de jeter.
LEI: Écoutez.
SBI: Hm hm hm, hm hm... hm.
Quelqu'un siffle, en bas. Par la cage du monte-charge.
LEI: Un demi-ton trop bas, et il s'arrête toujours à la même note. Il est seul, il s'ennuie, et il n'a pas d'oreille.
Il est surtout payé pour nous attendre.`,
  actors: { lei: { c: 'LEI', x: 1128, y: 745, talk: () => p1ParlerLeila3(), look: 'Elle a posé la main sur le mur, à plat. Elle écoute le bâtiment.', pensee: 'Demander l\'avis de Leïla|Regarder Leïla écouter', on: { tirage: 'LEI: Cette grille, dans le reflet. J\'ai passé un an devant cette grille.', cuillere: 'LEI: Vous vous y faites, on dirait.', '*': 'LEI: Posez ça, et baissez la voix.' } } },
  props: {
    telsans: { img: 'pr_par_telsans', x: 1742.5, y: 545, h: 75, z: 1, ombre: 0, if: () => auTel('telephone') },   // le téléphone du décor, combiné décroché
    /* le puits : sans cabine en bas ; la cabine monte derrière sa grille */
    puits: { img: 'pr_par_puits', x: 1340, y: 678, h: 456, z: 2, ombre: 0, if: () => !F.par_cabine }, cabine: { img: 'pr_par_cabine', x: 1340, get y() { return F.par_coince ? 360 : 700; }, h: 478, z: 3, ombre: 0, clip: P1PUITS, if: () => F.par_appel && !F.par_cabine }, siffleur: { img: 'pj_sbire_0', x: 1330, get y() { return F.par_coince ? 330 : 670; }, h: 395, z: 4, ombre: 0, clip: P1PUITS, if: () => F.par_passe && !F.par_cabine }, barreaux: { img: 'pr_par_barreaux', x: 1340, y: 678, h: 456, z: 5, ombre: 0, if: () => !F.par_cabine },
    /* le musée de Lisbonne, en trois toiles retournées */
    decor1: { img: 'pr_par_decor1', x: 784, y: 404, h: 109, z: 2, ombre: 0, if: () => F.par_chassis || F.par_toiles || F.par_decor }, decor2: { img: 'pr_par_decor2', x: 1056, y: 661, h: 204, z: 2, ombre: 0, if: () => F.par_toiles > 1 || F.par_decor }, decor3: { img: 'pr_par_decor3', x: 889, y: 671, h: 212, z: 2, ombre: 0, if: () => F.par_toiles > 2 || F.par_decor },
    fente: { img: 'pr_par_armoire_fente', x: 343, y: 740, h: 535, z: 2, ombre: 0, if: () => F.par_photo && !F.par_fin }, manche: { img: 'pr_par_manche', x: 374, y: 644, h: 104, z: 3, ombre: 0, if: () => F.par_decor && !F.par_fin }, ouverte: { img: 'pr_par_armoire_ouverte', x: 349, y: 782, h: 598, z: 4, ombre: 0, if: () => F.par_fin },
    toge: { img: 'pr_par_toge', x: 1190, y: 800, h: 84, if: () => F.par_toge },
    buvard: { img: 'pr_buvard', x: 1590, y: 566, h: 24, n: 'le buvard', at: [1560, 848, 'b'], near: 1, look: () => D(F.par_buvard ? `« Poste 4. Appeler toutes les heures. Mot du jour : Vergissmeinnicht. »
Vergissmeinnicht. Le myosotis. « Ne m'oublie pas. » Un beau mot de passe, pour un homme qu'on a laissé tout seul dans une cave.` : 'Quelqu\'un a séché une lettre dessus. Les mots y sont, mais à l\'envers. On dirait du hongrois.'), use: () => D(has('cuillere') && !F.par_buvard ? 'À l\'œil nu, j\'y passerais la matinée. Il me faudrait un miroir. Même petit. Même bombé.' : 'Il a bu tout ce qu\'il pouvait boire.'), on: { cuillere: () => D(`*pose reach
Je tiens la cuillère au-dessus de l'encre. Les lettres se remettent à l'endroit, une par une.
« Poste 4. Appeler toutes les heures. Mot du jour : Vergissmeinnicht. »
Vergissmeinnicht. Le myosotis, en allemand. « Ne m'oublie pas. »
LEI: Il y a un téléphone intérieur sur ce bureau. Je dis ça comme ça.
*set par_buvard
*pts par_buvard 5`), carnet: 'Le recopier à l\'envers, lettre par lettre ? Il est sept heures du matin. J\'ai une cuillère.' }, pensee: { use: 'Déchiffrer le buvard à l\'œil nu', look: 'Examiner les traces d\'encre' } } },
  hs: {
    armoire: { n: 'l\'armoire', p: [[75, 160], [330, 132], [465, 215], [440, 740], [455, 780], [240, 828], [105, 826]], at: [400, 838, 'b'], look: () => D(F.par_decor ? 'Une manche dépasse. Tout à l\'heure, elle ne dépassait pas.' : p1TourArmoire()), open: () => p1OuvrirArmoire(), pensee: { open: 'Ouvrir l\'armoire', look: 'Regarder l\'armoire' } },
    fenetre: { n: 'la fenêtre grillagée', r: [218, 0, 270, 150], look: 'Le ciel bleu, après la pluie. De l\'intérieur, le soleil arrive en petits carreaux bien rangés. C\'est un lieu administratif.' },
    fenetre2: { n: 'la petite fenêtre', r: [645, 95, 155, 140], look: 'Elle donne sur une cour. Un chat traverse la cour comme s\'il avait un rendez-vous.' },
    chassis: { n: 'les toiles retournées', p: [[648, 232], [880, 300], [1045, 370], [1135, 670], [720, 742]], at: [628, 806, 'r'], look: () => D(F.par_decor ? 'Le musée de Lisbonne, en trois morceaux. Il sèche.' : p1TourChassis()), push: () => p1RetournerChassis(), pensee: { push: 'Retourner une toile > Retourner les autres', look: 'Regarder les châssis' } },
    cadre: { n: 'le grand cadre doré', r: [680, 248, 200, 70], look: 'Bois sculpté, feuille d\'or, et rien dedans. On a volé la peinture, ou on a vendu le trou. À Paris, les deux se font.' },
    monte: { n: 'le monte-charge', r: [1160, 175, 362, 505], at: [1330, 735, 'b'], look: () => D(F.par_siffleur === 'equipe' ? 'Le puits est libre. Notre siffleur est resté là-haut, et il siffle toujours.' : F.par_siffleur ? 'Le puits est libre. Plus personne ne siffle.' : 'Une grille d\'accordéon, une cabine, un puits. Le bruit monte très bien là-dedans. Il descend donc aussi bien.'), exit: () => p1PrendreMonte(), son: 0, pensee: 'Descendre par le monte-charge|Écouter au bord du puits' },
    treuil: { n: 'le treuil', r: [1205, 25, 300, 140], look: 'Un tambour de câble, de quoi monter un piano ou un doyen. Une plaque dit : « Six cents kilos, ou huit personnes, ou un orateur. » Quelqu\'un a ajouté la fin au crayon.' },
    boitier: { n: 'le boîtier électrique', r: [1575, 345, 52, 92], at: [1440, 760, 'r'], look: 'Le courant du monte-charge passe par là. Une manette, deux positions, et une brûlure en forme de pouce.', use: () => D(F.par_siffleur === 'equipe' ? 'Si je remets le courant, notre siffleur redescend. Laissons-le là-haut, il a une belle vue.' : 'Clac, le noir. Clac, la lumière. En bas, le siffleur s\'est tu, puis il a repris. Il croit aux pannes. C\'est bon à savoir.'), pensee: { use: 'Abaisser la manette', look: 'Suivre les fils' } },
    lampe: { n: 'la lampe d\'atelier', r: [942, 20, 165, 140], look: 'Elle éclaire le milieu de la pièce et rien d\'autre. Une lampe de scène, en somme.' },
    tiroirs: { n: 'les tiroirs du bureau', r: [1682, 585, 122, 178], at: [1690, 890, 'b'], look: 'Trois tiroirs de chêne. Le dernier est mal refermé.', open: () => D(F.par_facture ? 'Des trombones, un quignon de pain, et une moustache de rechange dans un papier de soie. Je referme.' : `*sfx bois
Des trombones, un quignon de pain... et une facture d'accessoiriste, faubourg Saint-Denis.
« Contreplaqué, douze mètres carrés. Toile à ciel, bleu nuit. Deux projecteurs, en location. Une moustache. »
LEI: Une moustache. Livrée avec les planches.
« Livré le 22 mai. » Dix jours avant le billet de Vale.
*set par_facture
*pts par_facture 5`), pensee: { open: 'Fouiller les tiroirs > Rouvrir le tiroir', look: 'Regarder les tiroirs' } },
    telephone: { n: 'le téléphone', r: [1688, 474, 102, 78], at: [1660, 878, 'b'], look: 'Un poste de bakélite. Il fait le réseau de la ville et les postes intérieurs. Il est encore tiède.', fil: [-45, 14], use: async () => { try { await p1Telephoner(); } finally { await raccroche(); } }, pensee: { use: 'Décrocher le téléphone', look: 'Regarder le téléphone' } },
    lampe2: { n: 'la lampe de bureau', r: [1730, 335, 175, 135], look: 'Allumée en plein jour. L\'homme d\'en bas remonte ici toutes les heures, téléphone, et redescend. On voit ses miettes.' },
    caisse: { n: 'la caisse du premier plan', r: [1715, 866, 200, 214], look: () => D(F.par_decor ? 'Des clous, de la colle, et une moitié de sandwich de décorateur.' : 'Une caisse de menuisier. Des clous neufs, de la colle encore molle. On a bricolé quelque chose de grand, il n\'y a pas un mois.') },
    rideau: { n: 'la porte du quai', p: [[0, 0], [228, 0], [130, 130], [62, 262], [62, 640], [0, 640]], at: [230, 880, 'l'], exit: () => { if (F.par_photo && !F.par_fin) return D('Pas maintenant. Ce que nous cherchons est ici, contre un de ces murs.').then(() => null); return 'par_quai'; }, son: 'porte', look: 'Derrière le rideau, la porte du quai.', pensee: 'Ressortir sur le quai|Écarter le rideau' },
  },
});
const p1TourArmoire = () => 'Une armoire de famille, large comme une chapelle. Elle est là depuis plus longtemps que l\'Institut. La porte est fermée à clé, et la clé est à l\'intérieur, tombée de la serrure. On n\'enferme pas une clé. Sauf si on tenait à être seul.';
const p1TourChassis = () => 'Des toiles rangées face au mur. Il y a deux doigts de poussière sur les cadres du fond. Sur les trois de devant, il n\'y en a pas.';
async function p1ParlerLeila3() {
  await tree('par_lei3', [
    { q: 'Comment éloigner ce siffleur ?', if: () => !F.par_siffleur, keep: 1, a: () => p1AttirerSiffleur() },
    { q: 'Qu\'y a-t-il en bas ?', a: `LEI: Les archives. Vingt-huit ans de voix. Des poètes, des paysans, des marchands de quatre-saisons, un capitaine qu'on avait condamné à tort. Chacun a parlé trois minutes devant un pavillon, et on a rangé les disques.
LEI: Le professeur disait que c'était le seul cimetière où les gens répondent.` },
    { q: 'Vous avez l\'air soucieuse.', a: `LEI: Cette réserve était vide quand je suis partie. Et ça sent la colle.
LEI: Une université n'achète pas de colle neuve, Jones. Elle répare avec de l'ancienne.` },
    { q: 'Où en sommes-nous ?', keep: 1, a: () => D(!F.par_siffleur ? 'LEI: En haut, avec quelqu\'un en bas. Vous pouvez lui mentir, je peux l\'attirer, ou vous pouvez descendre à votre manière. Je n\'aurai pas de pansements.' : F.par_photo && !F.par_decor ? 'LEI: La photo montre cette grille. L\'appareil était donc à peu près là où je suis. Et le décor, en face. Regardez donc ces toiles.' : F.par_decor ? 'LEI: L\'armoire vient de respirer.' : 'LEI: La voie est libre. En bas, à gauche en sortant.') },
    { q: 'Continuons.', end: 1 },
  ]);
}
async function p1Telephoner() {
  if (F.par_siffleur) return D('Plus personne ne répond au poste 4. C\'est exactement ce que je voulais entendre.');
  if (!F.par_buvard) return D('*walk 1578 862 r\n*decroche telephone\n*sfx radio\nTEL: Intérieur. Quel poste ?\nIl y en a combien ?\nTEL: Quarante, monsieur. On ne donne pas de renseignements.\n*sfx declic\n*raccroche\nIl me faudrait un numéro. Quelqu\'un l\'a sûrement noté quelque part.');
  await D('*walk 1578 862 r\n*decroche telephone\n*sfx radio\nPoste 4, s\'il vous plaît.\n*wait 400\nEn bas, le sifflement s\'arrête net.\nTEL: Losung?\nIl veut le mot de passe.');
  const i = await choose(['Edelweiss.', 'Vergissmeinnicht.', 'Guten Morgen.', 'Raccrocher.']);
  if (i === 3) return D('*sfx declic\n*raccroche\nJ\'ai besoin de réfléchir. Lui aussi, sans doute.'); if (i !== 1) return D('TEL: Falsch.\n*sfx declic\n*raccroche\nLe sifflement reprend. Un peu plus fort, il me semble. Il est content d\'avoir servi.');
  await D(`Je prends la voix de Kessler. Froide, polie, un peu enrhumée par le mépris.
Vergissmeinnicht. Hier Kessler.
TEL: Herr Kessler!`);
  const j = await choose(['L\'envoyer chercher mes bagages, à l\'autre bout de Paris.', 'Lui dire de dormir.', 'Lui demander où est le professeur Vale.']);
  if (j === 1) return D('Dormez.\nTEL: ... Jetzt?\nIl hésite. Un homme pareil n\'a jamais reçu un ordre agréable. Il va se méfier.\n*sfx declic\n*raccroche\nJe raccroche avant. Il faut lui demander une corvée.');
  if (j === 2) await D('Wo ist der Professor?\nTEL: Sie haben ihn doch selbst... verschickt.\n« Vous l\'avez expédié vous-même. » Expédié. Comme un colis.\nTrès bien. Je vérifiais.\n*set par_expedie');
  F.par_siffleur = 'ruse'; await D(`Mes bagages sont à la gare d'Auteuil. Quai neuf. À pied. Et sans siffler.
TEL: Jawohl, Herr Kessler!
*sfx declic
*raccroche
*sfx step
*wait 300
*sfx porte
Des bottes, une porte de cour, puis rien. Il n'y a pas de quai neuf.
LEI: Vous avez pris sa voix.
Oui.
LEI: C'était facile ?
*wait 400
Un peu trop.
*pts par_siffleur 10`);
}
async function p1AttirerSiffleur() {
  await D(`LEI: Il siffle un refrain, et il bute toujours au même endroit. Il ne sait pas la suite. Ça doit le ronger.
LEI: Si quelqu'un la lui siffle d'en haut, il viendra se mettre dessous, dans la cabine, pour mieux entendre. C'est plus fort que lui.
Et ensuite ?
LEI: J'appuie sur le bouton, vous baissez la manette quand il est à mi-chemin du grenier. Il faut seulement tomber juste. J'ai le nez pris, c'est vous qui sifflez.
LEI: Je vous donne l'air. Cinq notes, puis la fin.`);
  const ok = await essai('melodie', { titre: 'La fin du refrain', aide: 'Leïla joue l\'air entier sur les barreaux de la grille. Écoutez, puis rejouez-le, jusqu\'aux deux notes qui lui manquent.', touches: [{ n: 60, nom: 'do' }, { n: 62, nom: 'ré' }, { n: 64, nom: 'mi' }, { n: 65, nom: 'fa' }, { n: 67, nom: 'sol' }, { n: 69, nom: 'la' }], suite: [4, 2, 3, 5, 4, 1, 0], non: 'En bas, un grognement. Même lui a entendu que c\'était faux.' });
  if (!ok) return D('LEI: Non. Là, vous venez de lui apprendre une autre erreur. Reprenez votre souffle, ou trouvez autre chose.');
  F.par_cabine = F.par_appel = F.par_passe = 0; await D(`*walk 1525 806 l
*wait 200
SBI: Hm hm hm, hm hm...
Je siffle les deux dernières notes dans le puits.
SBI: ... Ach! Das ist es!
*sfx step
*sfx grille
LEI: Il est dans la cabine.
*bouge cabine 0 470 1
*bouge siffleur 0 470 1
*set par_appel
*set par_passe
*gros 1330 470 1.5 500
*sfx mecanisme`); F.par_siffleur = 'equipe'; const monte = (dy, ms) => { anime('siffleur', { dy }, ms); return anime('cabine', { dy }, ms); }; await monte(20, 2300); monte(-190, 6000); await D(`La cabine monte. Un homme en gris nous passe devant le nez, les yeux fermés, en sifflant enfin le refrain entier. Il a l'air heureux.
*face r
*pose touche
*sfx declic
Je baisse la manette. Il s'arrête entre l'étage et le grenier.`); await monte(-340, 500); F.par_coince = 1; for (const k of ['cabine', 'siffleur']) delete G.room.props[k].fx; await D(`SBI: Hallo? ... Hallo?
LEI: Nous prendrons l'échelle du puits. Et votre mi est trop bas, monsieur. Travaillez-le, vous avez le temps.
*pts par_siffleur 10`);
}
async function p1Cabine() { if (F.par_cabine) return; await D('*bouge cabine 0 470 1\n*set par_appel\n*sfx mecanisme\n*bouge cabine 0 0 1500'); F.par_cabine = 1; }   // la cabine arrive d'en bas
async function p1PrendreMonte() {
  if (F.par_siffleur === 'equipe') { G.sortie = null; await D('*sfx grille'); return 'par_institut'; }   // la cabine est bloquée là-haut : l'échelle du puits
  if (F.par_siffleur) { await p1Cabine(); return 'par_institut'; }
  const i = await choose(['Descendre tout de suite, et m\'expliquer avec lui.', 'Chercher un moyen plus discret.']);
  if (i === 1) { await D('Il y a un téléphone sur ce bureau, et Leïla a sûrement une idée. Elle a ce regard.'); return; }
  await D(`LEI: Vous avez un plan ?
Je descends.
LEI: C'est une direction.`); await p1Cabine(); F.par_duel = 1; await go('par_institut', 'def');
}
/* en bas, seul avec le siffleur : la bagarre se joue sur place, et Leïla ne descend qu'après */
async function p1Duel() {
  await D(`*sfx grille
*wait 500
SBI: Hm hm hm... Was? Sie?
C'est faux. Je viens accorder le piano.`);
  const ok = await essai('bagarre', { adv: 'ab_sbire', ko: 'sol', nom: 'Le siffleur', force: 1, fond: 'bg_par_institut', x: 960 });
  if (!ok) {
    await D(`*shake 10
*noir
*sfx grille
*sfx mecanisme
Il m'a remis dans la cabine, il a refermé la grille et il a appuyé sur le bouton. Avec beaucoup de méthode.`); F.par_duel = 0; await go('par_reserve', 'par_institut');
    await D('LEI: Déjà ?\nIl n\'aime pas la critique. Trouvons autre chose. Ou un second avis.'); F.par_cabine = 0; F.par_appel = 1; await D('*sfx mecanisme\n*bouge cabine 0 470 1300'); F.par_appel = 0; return;
  }
  F.par_siffleur = 'action'; await D(`*sfx coup
*sfx bois
Il dort. Il siffle encore un peu, du nez.
*face l
Leïla ! Vous pouvez descendre. Prenez une corde, il y a un paquet à ficeler.
*pts par_siffleur 10
*sfx grille
*entre LEI 1455 836 l monte
*face r
*noir
*sfx zip
*wait 500`);
  const { sif, ficele, lei } = G.room.actors;
  laisseAuSol(ficele, sif);
  vanish('_LEI'); lei.y = 836;
  F.par_duel = 0;
  await D('*jour'); G.s.seen['room:par_institut'] = 1; await p1Arrivee();
}

/* ================= L'INSTITUT ================= */
R('par_institut', {
  ch: 1, name: 'Les archives de la Parole', bg: 'bg_par_institut', amb: 'institut', music: 'mystere', sc: [652, 338, 1000, 697],
  walk: [[80, 800], [290, 778], [400, 772], [530, 752], [560, 690], [660, 655], [1400, 652], [1460, 710], [1560, 745], [1700, 792], [1820, 800], [1810, 850], [1780, 940], [1740, 1000], [190, 1000], [140, 900], [90, 850]],
  obs: [pave(744, 726, 1302, 772), pave(664, 700, 840, 754), pave(1256, 700, 1396, 754)],
  fg: [{ z: 768, p: [[716, 568], [790, 540], [868, 540], [880, 548], [905, 540], [905, 440], [898, 432], [915, 414], [1000, 414], [1042, 452], [1040, 462], [920, 462], [920, 540], [1243, 540], [1330, 566], [1330, 584], [1302, 592], [1302, 768], [1256, 768], [1256, 620], [1246, 716], [806, 716], [792, 620], [792, 768], [746, 768], [746, 592], [716, 584]], t: [[[806, 622], [1246, 622], [1246, 690], [806, 690]]] },
    { z: 752, p: [[656, 497], [700, 496], [762, 508], [768, 552], [718, 566], [716, 584], [746, 592], [746, 750], [736, 740], [716, 740], [728, 650], [694, 650], [682, 752], [667, 750], [682, 640], [656, 510]] },
    { z: 752, p: [[1404, 494], [1350, 500], [1322, 512], [1318, 560], [1330, 566], [1330, 584], [1302, 592], [1302, 760], [1312, 758], [1316, 650], [1366, 650], [1382, 752], [1396, 750], [1372, 640]] },
    { z: 2000, p: [[0, 0], [205, 0], [105, 200], [60, 245], [112, 265], [108, 295], [50, 380], [42, 770], [72, 790], [72, 865], [112, 880], [116, 1000], [140, 1022], [145, 1080], [0, 1080]] },
    { z: 2000, p: [[1762, 0], [1920, 0], [1920, 1080], [1795, 1080], [1802, 1015], [1822, 1005], [1822, 895], [1865, 865], [1868, 790], [1875, 770], [1868, 300], [1885, 210], [1830, 170], [1850, 130]] }],
  entry: { def: [220, 850, 'r'], par_reserve: [220, 850, 'r'] },
  first: () => { if (F.par_duel) { delete G.s.seen['room:par_institut']; return; } return p1Arrivee(); }, enter: () => F.par_duel ? p1Duel() : null,
  actors: {
    ficele: gardeInerte({ n: 'le siffleur ficelé', lie: 1, x: 1251, y: 950, flip: true,
      if: () => !F.par_duel && F.par_siffleur === 'action',
      look: 'Il dort. Il siffle encore un peu, du nez.', pensee: 'Écouter le siffleur' }),
    sif: { c: 'SBI', x: 1080, y: 868, if: () => F.par_duel, talk: 'SBI: Was? Sie?', look: 'Le siffleur. Il me tourne le dos. Il travaille son refrain.', pensee: 'Parler au siffleur|Observer le siffleur' }, lei: { c: 'LEI', x: 1455, y: 880, flip: true, if: () => !F.par_duel, talk: () => p1ParlerLeila4(), look: 'Elle marche entre les tiroirs comme dans une rue de son enfance.', on: { mot_vale: 'LEI: « La voix de celui qui ne pouvait pas être là. » C\'est une devinette de bibliothécaire. Il faut regarder les dates.', film_cuve: 'LEI: Montez. Je tiens l\'escalier, il bouge à partir de la septième marche.', tirage: () => p1ExaminerPhoto(), carnet_vale: 'LEI: Son écriture. Il me laissait des mots sur mon établi. « Pardon pour le bruit. » Il n\'y avait jamais de bruit.', '*': 'LEI: Chut. Ils dorment.' } } },
  props: {
    casquette: { img: 'pr_par_casquette', x: 1350, y: 640, h: 26, z: 752.5, ombre: 0 }, casse: { img: 'pr_par_casse_croute', x: 1262, y: 566, h: 34, z: 769, ombre: 0 },   // ce que le siffleur a laissé
    etagere: { img: 'pr_par_etagere_vide', x: 1804, y: 622, h: 188, z: 2, ombre: 0, if: () => F.par_rayon },
    phono: { img: 'pr_phonographe', x: 1140, y: 562, h: 142, z: 769, n: 'le phonographe', at: [1140, 815, 'b'], near: 1, look: 'Un pavillon de cuivre, une plaque gravée. « Edison, 1877. Avant cette date, nul ne peut prouver qu\'il a parlé. »', use: () => p1EcouterPhono(), on: { cuillere: 'Taper dessus ? Il y a des gens qui dorment, dans ces tiroirs.' }, pensee: { use: 'Faire tourner le phonographe > Écouter autre chose', look: 'Lire la plaque du phonographe' } },
  },
  hs: {
    monte: { n: 'le passage du monte-charge', p: [[42, 550], [168, 550], [168, 770], [135, 1020], [60, 1080], [0, 1080], [0, 800]], at: [170, 840, 'l'], exit: 'par_reserve', get son() { return F.par_siffleur === 'equipe' ? 'grille' : 'mecanisme'; }, look: 'Le puits du monte-charge est derrière ce pilier.', pensee: 'Remonter à la réserve|Écouter le puits' },
    escalier: { n: 'l\'escalier en colimaçon', p: [[185, 280], [420, 100], [425, 20], [470, 20], [680, 80], [640, 200], [475, 290], [475, 690], [515, 705], [510, 735], [390, 755], [290, 750], [195, 560]], at: [480, 800, 'b'], look: 'Il monte vers la galerie. En haut, une porte peinte en noir, avec un écriteau : « Frapper. Attendre. Ne pas insister. » La chambre noire de Vale.', use: () => p1ChambreNoire(), pensee: { use: 'Monter à la chambre noire', look: 'Regarder où mène l\'escalier' } },
    lucarne: { n: 'la lucarne', r: [150, 15, 130, 140], look: 'Une lucarne au ras du quai. On voit passer des chaussures. Depuis cinq minutes, les mêmes gros souliers à lacets. La bouquiniste s\'intéresse à nous.' },
    paysans: { n: 'le fichier des patois', p: [[52, 220], [170, 230], [170, 540], [52, 545]], at: [250, 820, 'l'], look: tour('« Berry. Contes, comptines, jurons. » Trois tiroirs pour les jurons. Un travail sérieux.', '« Marchands des rues, 1911 à 1928. » Des cris qu\'on n\'entend plus : la vitrière, le marchand de mouron, l\'homme qui rempaillait les chaises. On les a enregistrés juste à temps.', '« Un vendeur de vestes en cuir, foire de Neuilly. » Trois minutes. Il paraît qu\'il répète toujours la même phrase.') },
    fichier: { n: 'le grand fichier', r: [752, 348, 620, 175], at: [1000, 672, 'b'], look: 'Le catalogue des personnes. Quatre mille tiroirs, de A à Z. Une seule de ces fiches porte la clé, au sens propre.', open: () => p1OuvrirFichier(), on: { mot_vale: async () => { if (!F.par_mot) await p1LireMot(); return p1OuvrirFichier(); } }, pensee: { open: 'Chercher dans le catalogue des voix', look: 'Regarder le grand fichier' } },
    cage: { n: 'la grille', p: [[1470, 300], [1712, 192], [1862, 210], [1868, 735], [1735, 770], [1560, 720], [1470, 690]], at: [1640, 815, 'b'], look: () => D(F.par_cage ? 'Ouverte. Vale n\'y gardait rien de cher. Il y gardait ce qui était dangereux.' : 'Une cage de fer, au milieu d\'une bibliothèque. Derrière les barreaux : un bidon, un carnet et une étagère vide. La serrure est du genre qu\'on ne discute pas.'), open: () => p1OuvrirCage(), on: { cle_cage: () => p1OuvrirCage(), fouet: 'J\'attrape le carnet du bout du fouet, il se coince entre deux barreaux, et il retombe un peu plus loin. Merci, le fouet.' }, pensee: { open: 'Ouvrir la grille', look: 'Regarder entre les barreaux' } },
    lampe: { n: 'la lampe verte', r: [872, 412, 172, 142], look: 'Tous les érudits du monde travaillent sous cette lampe. Je soupçonne qu\'il n\'y en a qu\'une, et qu\'on la déplace.' },
    table: { n: 'la table de lecture', p: [[720, 572], [790, 540], [1243, 540], [1330, 568], [1330, 584], [1290, 620], [760, 620]], at: [950, 815, 'b'], look: tour('Du chêne. On y a gravé des initiales, un cœur, et une équation. L\'équation est fausse. Le cœur, je ne sais pas.', 'Une carte postale est coincée dans une fente. « Lisbonne. Ici le temps est beau, mais il n\'est pas à l\'heure. V. » Elle n\'a jamais été postée.') },
    chaise: { n: 'la chaise du siffleur', r: [1300, 495, 105, 255], at: [1440, 800, 'l'], look: 'Un casse-croûte au pâté, une casquette, et un cahier de mots croisés. Il a mis « demain » en sept lettres, puis il a rayé.', use: () => D('*place 1352 754 l\n*pose assis\nJe m\'assois sur la chaise de l\'ennemi. Elle boite. Ça explique beaucoup de choses.\n*pose -\n*place 1440 800 l'), pensee: { use: 'Essayer la chaise', look: 'Regarder les affaires du siffleur' } },
    galerie: { n: 'la galerie', r: [745, 205, 640, 110], look: 'Encore des tiroirs. Tout au bout, sous la dernière lampe, il y a la lettre Z. Personne ne va jamais jusqu\'à la lettre Z. Il doit y faire frais.' },
    voutes: { n: 'les voûtes', p: [[700, 0], [1390, 0], [1390, 130], [1250, 60], [900, 60], [745, 140]], look: 'Du douzième siècle, au moins. Une crypte de moines qui avaient fait vœu de silence. L\'Université y a rangé le bruit.' },
    hauts: { n: 'les tiroirs du haut', p: [[1500, 60], [1780, 0], [1810, 60], [1500, 200]], look: '« Voix de personnes vivantes. Consultation interdite avant leur décès. » Il manque deux rangées entières. On les a retirées récemment, le bois est plus clair dessous.' },
  },
});
const p1Arrivee = () => D(`Des caves romanes, et des milliers de petits tiroirs. Dans chacun, une fiche. Pour chaque fiche, une voix.
${F.par_siffleur === 'action' ? 'LEI: Où l\'avez-vous rangé ?\nÀ la lettre S. Comme siffleur.' : F.par_siffleur === 'equipe' ? 'LEI: On l\'entend encore, là-haut. Il a trouvé un deuxième couplet.' : 'LEI: Votre ami a laissé sa chaise, son casse-croûte et sa casquette. Il est vraiment parti à pied.'}
C'est immense, pour des gens qui n'ont parlé que trois minutes.
LEI: Vous devriez entendre le silence, quand on éteint tout. Ici, il y en a de plusieurs sortes.`);
async function p1ParlerLeila4() {
  await tree('par_lei4', [
    { q: 'Que cherchons-nous exactement ?', a: () => D(`LEI: ${!has('mot_vale') ? 'Le bain, et de quoi s\'éclairer sans voiler le papier.' : 'Relisez son mot. La clé est classée, et ici, il n\'y a qu\'une chose qui soit classée.'}
LEI: Le bain de développement est dans la cage. Le professeur l'enfermait depuis qu'un étudiant l'avait pris pour du sirop.
L'étudiant va bien ?
LEI: Il est devenu très clair.`) },
    { q: 'Depuis quand enregistre-t-on des voix ?', a: `LEI: Edison, 1877. Il a récité une comptine à un cylindre, et le cylindre la lui a rendue. Avant, tout le monde se taisait. Ou du moins, personne ne peut prouver le contraire.
*set par_1877` },
    { q: 'Il manque des tiroirs, là-haut.', a: `LEI: Les vivants. Des ministres, des généraux, des présentateurs de la radio. Ils sont venus dire trois minutes de poésie pour la postérité.
Et quelqu'un est parti avec la postérité sous le bras.
LEI: Trois minutes, Jones. Avec trois minutes de voix, et mes filtres...
*wait 400
LEI: Avec trois minutes, je ne sais pas encore ce qu'on peut faire. J'ai peur de savoir.
*set par_vivants
*pts par_vivants 5` },
    { q: 'Vous n\'aimez pas la chambre noire ?', a: 'LEI: J\'aime les choses qui font du bruit quand elles marchent. Une photo, on ne sait jamais si elle travaille ou si elle dort.' },
    { q: 'Au travail.', end: 1 },
  ]);
}
async function p1EcouterPhono() {
  if (F.par_deburau && !connait('deburau')) { await D(`Je pose le disque du mime Deburau.
*sfx mecanisme
*wait 900
...
*wait 900
LEI: C'est très pur.
*wait 700
VOI: Hum. (Quelqu'un tousse.)
C'est Vale. Il a tenu trois minutes, à une seconde près.`); await trouve('deburau'); return; }
  if (!F.par_phono) { F.par_phono = 1; return D(`*sfx mecanisme
VOI: « Berry, comptine, numéro quarante-deux. Un, deux, trois, le renard est au bois... »
La voix d'une vieille dame, qui avait dû la tenir d'une vieille dame.
LEI: Elle est morte en 1920. Elle a encore cet accent.`); }
  await D('*sfx mecanisme\nVOI: « Du mouron pour les p\'tits oiseaux ! »\nLa rue de 1912, avec un cheval qui passe derrière. Le cheval ne savait pas qu\'il entrait dans l\'histoire.');
}
async function p1OuvrirFichier() {
  if (F.par_fiche) return D('J\'ai déjà la clé. Je pourrais lire ces fiches toute ma vie, et ce ne serait pas la plus bête des vies.');
  if (!F.par_mot) return D('Quatre mille tiroirs. Vale a laissé une piste quelque part, sinon il m\'aurait laissé une retraite.' + (has('mot_vale') ? '\nSon mot est dans ma sacoche. Je ferais bien de le relire.' : ''));
  const i = await choose(['A : Apollinaire, Guillaume. Poète.', 'B : Bernhardt, Sarah. Tragédienne.', 'D : Deburau, Jean-Gaspard. Mime.', 'D : Dreyfus, Alfred. Officier.', 'Refermer.']);
  if (i === 4) return;
  if (i === 0) return D('*sfx bois\n« Né en 1880, mort en 1918. Enregistré ici, le 24 décembre 1913. Le Pont Mirabeau, et deux autres. »\nIl a eu le temps de passer. Pas d\'autre chose dans le tiroir que son nom.');
  if (i === 1) return D('*sfx bois\n« Née en 1844, morte en 1923. Phèdre, disque du commerce, 1903. »\nOn l\'entendait du dernier rang sans machine. Rien de caché ici, sauf une photo dédicacée au concierge.');
  if (i === 3) return D('*sfx bois\n« Né en 1859, mort en 1935. Enregistré ici, en 1912. »\nPendant douze ans, on a refusé de l\'entendre. Et puis on lui a donné trois minutes. Je repose la fiche. La clé n\'est pas là, et je n\'aurais pas aimé qu\'elle y soit.');
  F.par_fiche = 1; F.par_deburau = 1; await D(`*sfx bois
« Né en 1796, mort en 1846. Enregistrement : trois minutes. »
${F.par_1877 || G.s.seen['a:par_institut.phono.look'] ? 'Mort en 1846. Et le phonographe est de 1877.' : 'Mort en 1846 ? Il aurait fallu enregistrer un mort. Et un mime, par-dessus le marché.'}
Celui-là ne pouvait pas être là. Et s'il y était, il n'aurait rien dit.
*wait 300
*sfx papier
Au dos de la fiche, de la cire, et une longue clé.
*give cle_cage
LEI: Il y a vraiment un disque, dans la pochette.
*pts par_fiche 10`);
}
async function p1OuvrirCage() {
  if (F.par_cage) return D('Il n\'y a plus que l\'étagère vide. La poussière dessine douze ronds. Douze disques, tous de la même taille.');
  if (!has('cle_cage')) return D('Fermée. Je tire, je secoue, je raisonne. La grille a fait partie d\'une prison, ou d\'une banque. Il faut la clé.');
  F.par_cage = 1; await D(`*sfx verrou
*lose cle_cage mot_vale
*sfx grille
*ouvre cage
*give revelateur
*give carnet_vale
*set par_rayon
Le bain de développement, et le carnet de Vale. « Cours du 20 juin. Les villes qu'on entend encore. »
LEI: Le 20 juin, c'est demain.
Il comptait donc être là. Ou il comptait sur quelqu'un.
*pts par_cage 5`);
}
async function p1ChambreNoire() {
  if (F.par_photo) return D('Nous avons tiré la photo qu\'il fallait. Le reste de la bobine sèche.');
  if (F.par_developpe) return D('L\'épreuve est tirée. Il faut maintenant la regarder comme si je ne l\'avais jamais vue.');
  const film = has('film_cuve'), m = []; if (!film) m.push(has('pellicule') && has('cuve') ? 'le film, enroulé dans sa cuve : ça se prépare avant, à l\'abri du jour' : has('pellicule') ? 'une cuve pour le film' : 'un film à développer'); if (!has('revelateur')) m.push('un bain de développement'); if (!has('lanterne')) m.push('une lumière rouge, parce que l\'ampoule de Vale a disparu');
  if (m.length) return D(`La chambre noire de Vale. Un évier, des pinces à linge, trois récipients gradués, et une obscurité de première qualité.
Il me manque ${m.join(' ; et ')}.`);
  await p1Rouge(); try { await p1Developper(); } finally { P1N.on = 0; await jour(); }
}
/* en haut, dans la chambre noire. v : 0 tous les deux derrière la paillasse, 1 le papier de tout près ; lum : l'heure où la lanterne s'allume */
const P1N = { on: 0, t: 0, papier: 0, v: 0, lum: 0 };
async function p1Rouge() { const n = F.par_developpe ? 1 : 0; await D('*sfx step\n*noir'); G.noir = 2; Object.assign(P1N, { on: 1, t: 0, papier: n, v: 0, lum: F.par_noire ? -9 : 0 }); if (!HEADLESS) { await loadAll(['jeu_bois', 'it_lanterne', 'it_tirage', 'it_film_cuve', 'it_cuve', 'it_revelateur', ...['ha_cote', 'pj_leila'].flatMap(sheetNames)]); G.plan = c => { p1DessineRouge(c); drawTalk(); }; } }
const p1DitN = (q, L, r) => G.talk && G.talk.code === q ? L[Math.floor((G.time - G.talk.t0) / .9) % L.length] : r;
function p1DessineRouge(c) {
  const t = G.time, v = .94 + .05 * Math.sin(t * 7) * Math.sin(t * 2.3), gros = P1N.v, lu = P1N.lum ? Math.min(1, (t - P1N.lum) / .5) : 0, [lx, ly] = gros ? [330, 650] : [960, 700];
  const montre = (n, x, y, h) => { const i = img(n); if (!i.ok) return; const w = h * i.width / i.height; c.drawImage(i, x - w / 2, y - h, w, h); }, fil = (y0, y1, y2) => { c.strokeStyle = '#d8c8a8'; c.lineWidth = gros ? 5 : 3; c.beginPath(); c.moveTo(0, y0); c.quadraticCurveTo(960, y1, W, y2); c.stroke(); };
  const mur = (h, l) => { c.fillStyle = '#6b5a4c'; c.fillRect(0, 0, W, 760); c.strokeStyle = 'rgba(20,10,6,.55)'; c.lineWidth = gros ? 4 : 2.5; for (let y = h * .6, k = 0; y < 760; y += h, k++) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); for (let x = k % 2 * l / 2; x < W; x += l) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.stroke(); } } };
  const b = img('jeu_bois'); c.save(); c.fillStyle = '#120605'; c.fillRect(0, 0, W, H);
  if (gros) {
    mur(96, 220); if (b.ok) c.drawImage(b, 130, 90, 1180, 420, 0, 620, W, 460); c.fillStyle = '#1a0b05'; c.fillRect(0, 612, W, 14); montre('it_lanterne', 330, 800, 430); montre('it_cuve', 1560, 830, 230); montre('it_revelateur', 1760, 790, 250); fil(40, 92, 30);
    const h = 700, x = 960, y = 60 + h, w = h * 237 / 330, u = P1N.t ? Math.min(1, (t - P1N.t) / 7) : 1; montre('it_tirage', x, y, h); if (u < 1) { c.fillStyle = `rgba(232,226,214,${1 - Math.max(0, u * 1.25 - .25)})`; c.fillRect(x - w * .45, y - h * .83, w * .875, h * .765); }
  } else {   // cinq cents pixels par mètre : tout est à la taille des gens
    mur(46, 108); fil(150, 196, 140); if (P1N.papier) montre('it_tirage', 960, 330, 160);
    const e = (x, y, w) => { c.fillStyle = '#2a140a'; c.fillRect(x, y, w, 16); c.fillStyle = '#7a4a28'; c.fillRect(x, y, w, 5); }; e(90, 420, 330); e(1500, 400, 330); for (const [x, y, h] of [[150, 422, 92], [226, 422, 70], [290, 422, 104], [368, 422, 80], [1560, 402, 84], [1640, 402, 108], [1716, 402, 72], [1786, 402, 96]]) montre('it_revelateur', x, y, h);
    const sou = 2 * Math.sin(t * 1.7); drawFrame('ha_cote', p1DitN('G', [1, 0], 0), 690, 1160 + sou * .5, 900); drawFrame('pj_leila', p1DitN('LEI', [2, 3, 2, 4], P1N.papier ? 0 : t % 5 < .2 ? 1 : 0), 1235, 1160 - sou * .5, 846, true);
    if (b.ok) { c.drawImage(b, 130, 90, 1180, 160, 0, 742, W, 74); c.drawImage(b, 130, 200, 1180, 300, 0, 830, W, 250); } c.fillStyle = '#1a0b05'; c.fillRect(0, 736, W, 8); c.fillRect(0, 814, W, 18);
    montre('it_lanterne', 960, 800, 150); montre('it_revelateur', 1080, 796, 116); montre(P1N.papier ? 'it_cuve' : 'it_film_cuve', 846, 802, P1N.papier ? 84 : 72);
  }
  c.globalCompositeOperation = 'multiply'; c.fillStyle = '#ff4a2c'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(lx, ly, 60, lx, ly, gros ? 1700 : 1250), m = lu ? 1 : 0; g.addColorStop(0, m ? '#ffffff' : '#5a2a24'); g.addColorStop(.35, m ? '#d88f80' : '#3a1a16'); g.addColorStop(.7, m ? '#7c3a30' : '#200c0a'); g.addColorStop(1, m ? '#2c0f0c' : '#0c0403'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.globalCompositeOperation = 'lighter'; const r = gros ? 430 : 330, l = c.createRadialGradient(lx, ly, 0, lx, ly, r * v); l.addColorStop(0, `rgba(255,70,30,${.5 * v * lu})`); l.addColorStop(1, 'rgba(255,40,10,0)'); c.fillStyle = l; c.fillRect(lx - r, ly - r, 2 * r, 2 * r); c.restore();
}
async function p1Developper() {
  if (!F.par_noire) { F.par_noire = 1; await D(`*sfx porte
La septième marche bouge. Nous voilà en haut.`); P1N.lum = G.time; await D(`*sfx declic
LEI: J'allume la lanterne. Voilà. Tout le monde a l'air d'avoir couru.
Le bidon contient dix décilitres. L'éprouvette, sept. Le gobelet, trois. Et Vale a gravé « cinq » sur la cuve.`); }
  const ok = await essai('verse', { titre: 'Le bain de révélateur', aide: 'Cliquez sur le récipient à vider, puis sur celui à remplir. Il faut cinq décilitres pour la cuve de Vale.', cap: [10, 7, 3], depart: [10, 0, 0], cible: 5, noms: ['le bidon', 'l\'éprouvette', 'le gobelet'], couleur: 'rgba(168,60,40,.8)' });
  if (!ok) return D('LEI: On ne devine pas, en chimie. On recommence, ou on repeint.');
  F.par_developpe = 1; await D(`*sfx eau
*lose film_cuve revelateur lanterne
*pts par_verse 10
LEI: Huit minutes. Ne la secouez pas comme un cocktail.
*wait 500
*sfx goutte`); Object.assign(P1N, { papier: 1, t: G.time, v: 1 }); await D('Le papier est blanc. Puis gris au milieu. Puis il y a un chapeau.\n*wait 500'); P1N.v = 0; await D(`LEI: Le vôtre.
Le sien.
*give tirage -
*place 600 846 r
*met LEI 850 856 l
*sfx step`); P1N.on = 0; await jour(); await p1ExaminerPhoto();   // la photo se regarde en bas, à la lumière
}
async function p1ExaminerPhoto() {
  await D(`*tend tirage
La salle du Trésor, à Lisbonne. Moi, de dos, la main sur la vitrine. La même photo que dans l'enveloppe, mais entière : personne n'a encore coupé les bords.
« Ne regardez pas ce qu'ils montrent. Regardez ce qu'ils ont oublié de cacher. »`);
  const ok = await essai('deduction', { titre: 'Ce qu\'ils ont oublié de cacher', aide: 'Cliquez sur une case pour changer la réponse. Chaque détail de la photo trahit une chose différente.', sujets: ['La lune, au carreau', 'Les ombres de la vitrine', 'Le bas du mur', 'Le reflet dans le verre', 'La main sur la vitrine'], cases: ['Un monte-charge', 'Une retouche au pinceau', 'Deux projecteurs', 'Une toile peinte', 'Un fournisseur parisien'], bon: [3, 2, 4, 0, 1], indices: ['Le soir du 1er juin, la lune était pleine. Ici, elle est en croissant.', 'Une seule lampe fait une seule ombre. La vitrine en a deux.', 'Une prise de porcelaine, avec un nom de rue gravé dessus : « Fg St-Denis ».', 'Derrière le photographe, des barreaux en losange, qui se plient.', 'Un, deux, trois, quatre, cinq... six doigts.'], non: 'LEI: Non. Reprenez les détails un par un, et demandez-vous d\'où ils sortent.' });
  if (!ok) return D('LEI: Gardez l\'épreuve. Vous la regarderez mieux dans cinq minutes. Moi, je commence toujours par ce qui me gêne.');
  F.par_photo = 1; await D(`Six doigts.
LEI: Montrez.
LEI: Il portait une bague, ce matin. Une chevalière. On a repeint la main pour l'effacer, et on a perdu le compte.
Celui qui a fait ça a dû regarder des milliers de mains. Il n'en a jamais serré une.
Et le film n'était pas développé. On ne repeint pas une image qu'on n'a pas encore vue.
LEI: Alors ils ont photographié leur propre épreuve, une fois corrigée. On garde toujours une copie de ce qu'on croit avoir réussi.
*wait 300
Une fausse lune, deux projecteurs, une prise du faubourg Saint-Denis. Cette photo n'a pas été prise à Lisbonne. Et elle n'a pas été prise le 1er juin.
LEI: Elle a été prise avant. Ensuite, il ne restait plus qu'à vous faire venir devant la vraie vitrine, au bon moment, avec le bon chapeau.
Je croyais ouvrir une vitrine. Je reprenais un rôle.
LEI: Et dans le reflet, cette grille en accordéon...
*wait 300
*face l
Nous sommes venus par là.
*pts par_photo 15`);
}

/* ---------- la fin : le décor, l'armoire ---------- */
async function p1RetournerChassis() {
  if (F.par_decor) return D('De face, une salle du Trésor. De profil, trois planches et un encadreur pressé.');
  if (!F.par_photo) return D(F.par_chassis ? 'Un bout de mur gris, un bout de ciel. Il y a la même chose au théâtre du Châtelet. On nous attend en bas.' : '*pose pousse\n*fond decor1 0 1\n*set par_chassis\n*sfx bois\n*fond decor1 1 250\nJe retourne la première. Pas de tableau : un pan de mur gris, peint sur du contreplaqué, avec un morceau de fenêtre. Un décor de théâtre.\nLEI: Plus tard, le théâtre, Jones. Je voudrais voir ce film.');
  F.par_decor = 0; const montre = async n => { await D(`*pose pousse\n*sfx bois${n > 1 || !F.par_chassis ? `\n*fond decor${n} 0 1` : ''}`); F.par_toiles = n; await D(`*fond decor${n} 1 260`); };
  await montre(1); await D(`La première : un mur gris, une fenêtre, une lune en croissant. Peinte.`); await montre(2); await D('La deuxième : un pilastre en faux marbre, et un soleil de bronze en carton.'); await montre(3); await D(`La troisième : la vitrine. Du verre, des tasseaux, et un tampon : « Rendre lundi ».
LEI: Lisbonne. Il y a même la poussière. Elle est peinte aussi.
On a construit un musée pour photographier un homme en train de le cambrioler. Et tout le monde aurait regardé l'homme.
*wait 500
*set par_decor
*sfx bois
*face l
LEI: Jones. L'armoire vient de grincer.
Ce sont de vieilles planches.
LEI: Les vieilles planches ne retiennent pas leur souffle.
*pts par_decor 10`);
}
async function p1OuvrirArmoire() {
  if (F.par_fin) return D('Des cintres. Ils se balancent encore.');
  if (!F.par_photo) return D('Fermée de l\'intérieur. J\'ai connu des tombes plus accueillantes, et des étudiants plus lents à sortir. Je repasserai.');
  if (!F.par_decor) return D('Elle est entrouverte, maintenant. Mais avant de fouiller les meubles, je voudrais voir ce que cachent ces toiles sans poussière.');
  music('danger'); await D('*pose touche_dos\n*sfx porte\n*wait 200'); F.par_fin = 1; await appear('_FJO', { c: 'FJO', x: 318, y: 738, h: 498, z: 742, fixe: 1, noShadow: 1, look: 'Moi.' }); await D(`*walk 600 850 l
Il y a une glace, au fond de l'armoire. J'ai mauvaise mine.
*pose chapeau
*wait 160
*geste FJO 6
J'ajuste mon chapeau. Le reflet ajuste le sien.
*wait 400
Je lève un sourcil. Le reflet aussi, avec un léger retard.
*wait 500
J'ai une moustache.
*wait 500
Je n'ai pas de moustache.`);
  const i = await choose(['Rester calme, et continuer à faire le reflet.', 'Leïla, éteignez la lumière.', 'Casser la glace.']); F.par_miroir = ['ruse', 'equipe', 'action'][i];
  if (i === 0) await D(`Je me gratte l'oreille. Il se gratte l'oreille. Je salue. Il salue. Je compte sur mes doigts, lentement : un, deux, trois, quatre, cinq.
Il compte aussi. Il s'arrête à cinq. Et il attend le sixième.
*geste FJO 5
FJO: ... Ah. Non. On me l'a dit, pour la main. Ce n'est pas moi qui ai fait la retouche.`);
  else if (i === 1) await D(`*sfx declic
*noir
LEI: C'est fait.
*wait 400
FJO: ... Il fait noir.
*sfx declic
*jour
Les reflets ne parlent pas.
*geste FJO 5
FJO: C'est très juste. J'aurais dû y penser.`);
  else await D(`*walk 495 850 l
*pose pousse
*sfx coup
*shake 8
*geste FJO 5
FJO: Aïe ! Mais vous ne préparez jamais vos gestes ?
Sept ans de malheur. Vous pourrez les facturer.`);
  await D(`*walk 640 852 l
*saute FJO 410 850 618
LEI: Je vous croyais dans l'autobus.
FJO: Je l'ai repris dans l'autre sens. J'avais oublié ma manche. La deuxième, celle avec le texte.
Qui êtes-vous ?
FJO: Indiana Jones. Docteur en archéologie. Je n'ai peur de rien, sauf des...
*wait 300
FJO: Des... Ne me soufflez pas. Je l'ai sur le bout de la langue.
Des serpents.
FJO: C'est ça ! Merci. Ce n'était pas dans le texte. On m'a donné six pages, monsieur. Six pages pour une vie ! J'ai dû inventer le reste. Franchement, le personnage manque de profondeur.
LEI: Qui vous a donné ces pages ?
*geste FJO 6
FJO: Un producteur. Très grand, très pâle. Il paie d'avance. Comprenez-moi : vingt ans de tournées, de sous-préfets, de troisièmes rôles qui entrent avec une lettre. C'est le rôle de ma vie.
C'est la mienne.
*wait 400
FJO: Oui. Je conçois que ce soit gênant.
*geste FJO 2
*bouge toge -740 -330 1
*set par_toge
*sfx coup
*bouge toge -40 -300 380
*bouge toge 0 0 260
*sort FJO -150,900 vite
*sfx porte
Il a jeté quelque chose sur Leïla et il a filé par le rideau.`);
  await D(`LEI: Laissez. Il a couru avec le mauvais bras. Regardez ce qu'il m'a lancé.
Une toge de professeur. Louée, comme le reste. Et dans la manche, une affichette.
*sfx papier
« Sorbonne, mardi 20 juin, neuf heures. Les villes qu'on entend encore. Cours public du professeur Vale, prononcé en son absence par le docteur Indiana Jones. »
Je donne un cours demain.
LEI: Vous étiez au courant ?
${F.par_sorbonne ? 'J\'ai même téléphoné pour savoir combien de places il y avait.' : 'Non. Mais mon habilleuse, oui.'}
LEI: Venez voir en haut. La dernière vue du rouleau doit être sèche.
*pts par_fin 10`); await p1FinParis1();
}
async function p1FinParis1() {
  await art('cine_01b', `N: La trente-sixième vue était une erreur. Quelqu'un avait déclenché trop tôt, ou trop tard, et de trop loin.
N: On y voyait tout le musée de Lisbonne. Quatre mètres de large, trois panneaux de bois, deux projecteurs, une échelle.
G: Et moi, assis sur une caisse, qui mange un sandwich.
LEI: Il le tient à cinq doigts. C'est la seule photo honnête du rouleau.
G: Ils ont photographié demain avec une semaine d'avance. Puis ils ont attendu que j'arrive.
LEI: Demain se fabrique, Jones. Il suffit d'un bon menuisier et d'un homme ponctuel.
G: Je n'ai jamais été ponctuel.
LEI: Alors ne changez rien. Le cours commence à neuf heures. Il faut que quelqu'un y soit avant vous.
G: Une salle pleine, un cours que je n'ai pas écrit. J'ai connu des tombeaux plus tranquilles.`);
  await ditPlan(1,7);
  await suivant();
}
