'use strict';
/* CHAPITRE 7 — PALERME. Chambre avec vue sur alibi. Dimanche 25 juin 1939, de quatre à six heures du matin. Drapeaux : hot_… ; drapeau durable : bobine ('paladin' ou 'monsieur'). */
C('HBA', 'La baronne', '#e6c8e8', null); C('HMO', 'Le monsieur au journal', '#d8d8c0', null); C('HTY', 'Le typographe', '#b8d0c8', null); C('HSI', 'La Sibylle', '#ffd890', null); C('HGA', 'Ganelon', '#d0a878', null);
const hotPret = () => F.hot_temoins && F.hot_lu && has('hot_soulier');
const hotCinq = () => F.hot_t1 && F.hot_t2 && F.hot_t3 && F.hot_t4 && F.hot_t5;
const hotSelon = o => ({ toString: () => parVoie(o) });
CH[6] = {
  titre: 'Chambre avec vue sur alibi', lieu: 'Palerme', ville: 'Palerme', date: '25 juin 1939, au petit matin', image: 'cine_06a', debut: 'pal_chambre', entree: 'def',
  but: () => F.hot_messe ? 'La première messe sonne. Monter sur les toits avec le soulier.' : F.hot_dedans ? 'Trouver la vraie photographie, et faire démentir le journal de demain.' : hotPret() ? 'Entrer dans la suite 23.' : F.hot_temoins ? 'Savoir qui a perdu ce soulier, et qui l\'attend.' : 'Savoir où j\'étais hier soir, à neuf heures.',
  resume: 'À Palerme, on glisse sous la porte d\'Indy le journal du lendemain. Il y est accusé d\'un vol qu\'il commettra ce soir, dans la suite 23. Cinq témoins l\'ont vu préparer son coup, à la même heure, dans cinq endroits différents. Lui, il dormait.',
  garde: [], acquis: { f: { bobine: 'paladin' }, inv: [] },
  async intro() {
    music('mystere');
    await art('cine_06a', `N: Palerme, nuit du 24 au 25 juin 1939. Grand Hôtel, chambre 17.
N: En Italie, le 17 porte malheur. Personne ne voulait de la chambre. Les malheurs, je les avais déjà.
*sfx papier
N: À quatre heures, on a glissé un journal sous ma porte.
G: C'est trop tôt pour les nouvelles.
N: Je ne croyais pas si bien dire. Il était daté du lendemain.
*wait 500
N: Première page, trois colonnes : « L'archéologue était un voleur. »
G: Quel archéologue ?
N: Il y avait une photographie. Je me suis trouvé bonne mine.`);
    await go('pal_chambre', 'def');
  },
};

/* ---------- objets ---------- */
I('hot_journal', 'le journal de demain', { look: async () => { if (!F.hot_article) return D(`« La Gazzetta dell'Isola. Lundi 26 juin 1939. » Nous sommes dimanche.
« Hier soir, à dix heures, le professeur américain Henry Jones a emporté une caisse de la suite 23 du Grand Hôtel. Il s'est enfui par les toits. On n'a retrouvé que son chapeau. »
« La veille, à neuf heures précises, cinq personnes l'avaient vu préparer son coup. Dans cinq endroits différents. »
L'encre colle aux doigts. Demain n'est pas encore sec.
*set hot_article`); if (!F.hot_page3) return D(`Je regarde le reste. Page deux : la récolte de citrons a été bonne. Page trois : à l'opéra, une soprano s'est évanouie.
Page quatre, la météo : « Beau. »
Ils savent tout de demain, mais pour le temps, ils restent prudents.
*set hot_page3`); return D('« On n\'a retrouvé que son chapeau. » Je relis toujours cette phrase-là. Elle ne s\'améliore pas.'); }, use: () => D(F.hot_decor ? 'Ma photographie de voleur, prise hier après-midi devant le lac peint de la baronne. La trame est si grosse qu\'on dirait une couverture.' : `J'étudie la photographie. Un chapeau, un blouson, une caisse dans les bras. J'ai l'air pressé.
Derrière moi, une grande fenêtre. Un cyprès, une demi-lune, et un lac.
Un lac. Je n'ai rien volé au bord d'un lac. Pas cette année.
*set hot_photo`), pensee: { use: 'Étudier ma photographie', look: 'Lire mon avenir > Lire le reste > Relire la fin' } });
I('hot_lettre', 'la lettre blanche', { look: 'Du papier de l\'hôtel, épais, crème, plié en quatre. « Professeur Jones », sur le pli. À l\'intérieur, rien. J\'ai aussi regardé derrière.', use: () => D(`Je la lève vers la fenêtre. De fines rayures brillantes, et une odeur.
Du citron.
À dix ans, j'écrivais comme ça à mon chien. Il fallait passer le papier au-dessus d'une bougie. Le chien n'a jamais répondu.
*set hot_citron`), pensee: { use: 'Regarder la lettre par transparence', look: 'Lire la lettre' } });
I('hot_lettre2', 'la lettre au citron', { look: '« Professeur. Dimanche, première messe, sur les toits. Apportez le talon. Un paladin. »\nLa première messe est à six heures. Le talon, je crois que je l\'ai. Le professeur, ça se discute.', use: 'Elle a tout dit. Si je la chauffe encore, elle parlera en fumée.', pensee: { use: 'Chauffer encore la lettre', look: 'Relire le rendez-vous' } });
I('hot_soulier', 'le soulier gauche', { look: tour('Un soulier gauche, cuir brun, cousu main. Sous la semelle, un chiffre : 42. Il est plus beau que les miens.', 'Je le soupèse. Il est lourd du talon. Un soulier qui a quelque chose sur la conscience.'), use: 'J\'y glisse le pied. Il me va. C\'est assez désagréable.', open: () => D(`Je toque sur le talon. Creux.
Dessous, deux vis minuscules, du travail d'horloger. Avec mon canif, je massacrerais tout, et le propriétaire le verrait.${F.hot_lu ? '\nLà-haut, quelqu\'un m\'attend à six heures. Il doit avoir les bons outils.' : ''}`), pensee: { use: 'Essayer le soulier', open: 'Ouvrir le talon', look: 'Examiner le soulier' } });
I('hot_sac', 'le sac de la baronne', { look: 'Du velours noir, un cordon, un peu de broderie. Et deux yeux ronds, dans l\'ouverture, qui ne clignent pas. Je le porte à bout de bras. J\'ai de grands bras.', use: 'Non.', open: 'Non.\n*wait 300\nNon.', pensee: { use: 'Plonger la main dans le sac > Toujours pas', open: 'Desserrer le cordon', look: 'Vérifier que le cordon est serré' } });
I('hot_ordre', 'la demande de changement de chambre', 'Le professeur Jones, de la suite 23, désire descendre à la chambre 17 avec ses bagages. Signé du professeur Jones. Tout est exact. C\'est ce qui m\'inquiète. La clé est épinglée au papier.');
I('hot_cliche', 'la vraie photographie', { look: 'Le tirage d\'origine, brillant, encore humide. On y compte les feuilles du cyprès. Et tout en bas de la lune, une signature : « Cavallaro, 1898 ».', use: 'Je me tourne vers la lumière. Le voleur est net. Le lac aussi, c\'est leur problème.', pensee: { use: 'Regarder la photographie au jour', look: 'Examiner le tirage' } });
X('hot_lettre', 'hot_journal', () => D('Une lettre qui ne dit rien et un journal qui en dit trop. Ensemble, ils font une presse ordinaire.'));
X('hot_soulier', 'hot_lettre2', () => D('« Apportez le talon. » Il y a un soulier autour. Je suppose que je peux l\'apporter aussi.'));
X('hot_journal', 'hot_cliche', () => D('La même image. Sur le journal, un gris de poussière. Sur le tirage, un lac, un cyprès et la signature du peintre.'));
X('hot_sac', 'hot_soulier', () => D('Un serpent dans une chaussure. Merci. Je n\'y avais pas encore pensé, et maintenant j\'y penserai tous les matins.'));

RELIQUE('menu_massimo', 6, 'le menu du 16 mai 1897', 'Le souper offert pour l\'ouverture du Teatro Massimo. On y avait joué Falstaff. Au dos, une main de femme a noté ses cavaliers. Un seul nom, onze fois de suite.');
RELIQUE('carte_sibylle', 6, 'la carte de la Sibylle', '« Vous cherchez loin ce que vous avez déjà dans la poche. » Imprimée à Turin en 1904, et restée coincée trente-cinq ans dans le mécanisme. Elle attendait le bon client, ou le bon coup de pied.');
COUPURE('journal_pal_matin', 6, 'Le journal d\'aujourd\'hui, 25 juin 1939', 'En France, un décret signé hier interdit les exécutions en public. À la dernière, il y avait trop de monde aux fenêtres, et trop d\'appareils photographiques.\nOn court cet après-midi le Grand Prix de Belgique, à Spa. On annonce de la pluie.\nCuriosité : une maison de Londres accepte les paris sur la date des démissions, des guerres et des mariages princiers. « Nous n\'influençons rien », dit le directeur, qui gagne beaucoup.');

/* ---------- objectifs ---------- */
OBJ(6, 'journal', 'Lire le journal de demain', () => 1, () => F.hot_article, ['On a glissé un journal sous ma porte. Il est en avance d\'un jour.', 'Il est dans ma sacoche.', 'Ouvre la sacoche et lis le journal de demain.']);
OBJ(6, 'photo', 'Trouver ce qui cloche dans la photographie', () => F.hot_article, () => F.hot_decor || F.hot_messe, ['Le journal montre le vol de ce soir. Il a bien fallu que quelqu\'un pose, et quelque part.', 'Derrière le voleur, il y a une fenêtre, un cyprès, un lac. Au Grand Hôtel, toutes les vues ne donnent pas dehors.', 'Étudie la photographie dans la sacoche, puis va dans la salle à manger et examine la grande fenêtre avec le journal.']);
OBJ(6, 'neuf', 'Savoir où j\'étais hier soir à neuf heures', () => F.hot_article, () => F.hot_temoins, ['Cinq personnes m\'ont vu à la même heure. Je dormais. Il faut leur demander ce qu\'elles ont vu, pas qui.', 'Le concierge, le monsieur au journal et Leïla sont dans le hall. La baronne est à table. Le cinquième travaille la nuit, sur le quai.', 'Interroge les cinq témoins, puis retourne voir le concierge. Le café plein : un mannequin. La moustache : le sosie. La sacoche du mauvais côté : son reflet. Celui qui ronfle : moi. La plaque de verre : une photographie.']);
OBJ(6, 'blanc', 'Lire une lettre qui ne dit rien', () => has('hot_lettre'), () => F.hot_lu, ['Une page blanche qui sent le citron n\'est pas tout à fait blanche.', 'Le jus de citron brunit à la chaleur. Quelqu\'un, ici, fait du feu en plein mois de juin.', 'Donne la lettre à la cheminée de la salle à manger.']);
OBJ(6, 'suite', 'Entrer dans la suite 23', () => F.hot_temoins, () => F.hot_dedans, [hotSelon({ ruse: 'La suite 23 est louée au professeur Jones. Je suis le professeur Jones. Il y a sûrement un formulaire.', equipe: 'Mon double connaît son rôle par cœur. Il a même appris mes peurs.', action: 'Un homme en gris surveille la porte. Personne ne surveille le volcan.' }), hotSelon({ ruse: 'Le concierge donnera la clé à celui qui remplit la fiche comme l\'autre. Pointure, vue, frayeur : tout a été dit ce matin.', equipe: 'La baronne a dans son sac de quoi vider un étage. Leïla a repéré un chariot de linge.', action: 'Depuis les toits, on voit le balcon de la suite, juste de l\'autre côté de la ruelle.' }), hotSelon({ ruse: 'Il me faut d\'abord le soulier de ma chambre et la lettre lue. Demande au concierge de changer de chambre : 42, l\'Etna, les serpents, arrivé hier à midi. Puis prends l\'ascenseur jusqu\'au deuxième.', equipe: 'Il me faut d\'abord le soulier de ma chambre et la lettre lue. Emprunte Norma à la baronne, donne le sac à Leïla, et charge l\'ascenseur de service à deux cents kilos juste.', action: 'Il me faut d\'abord le soulier de ma chambre et la lettre lue. Sur les toits, attache le fouet à la rambarde, au-dessus de la ruelle.' })]);
OBJ(6, 'dementi', 'Faire démentir le journal de demain', () => F.hot_dedans, () => F.hot_messe, ['Un journal ne se corrige pas pour faire plaisir. Il lui faut une faute, imprimée noir sur blanc.', 'Mon double sait où sont les originaux. Il parlera quand il aura lu la fin de l\'article.', 'Dans la suite, parle au sosie de la fin de l\'article, prends la troisième photographie sur le fil, puis montre-la au typographe du quai. La faute, c\'est le lac.']);
OBJ(6, 'messe', 'Être sur les toits à la première messe', () => F.hot_lu, () => F.hot_bobine, ['Quelqu\'un attend le professeur Jones et son talon. Il ne sera pas là avant la cloche.', 'La cloche sonnera quand j\'en aurai fini avec le journal.', 'Une fois le journal démenti, monte sur les toits avec le soulier gauche.']);

/* ================= LA CHAMBRE 17 ================= */
R('pal_chambre', {
  ch: 6, name: 'La chambre 17', bg: 'bg_pal_chambre', amb: 'hotel', music: 'mystere', sc: [765, 468, 1040, 718],
  walk: [[455, 835], [640, 792], [1250, 778], [1680, 778], [1890, 792], [1890, 1040], [130, 1040], [130, 880], [400, 858]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [300, 0], [235, 75], [110, 205], [55, 290], [48, 480], [25, 520], [72, 900], [76, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1740, 0], [1625, 85], [1760, 175], [1920, 185]] }, { z: 2000, p: [[1920, 955], [1820, 985], [1740, 1030], [1675, 1080], [1920, 1080]] }],
  entry: { def: [1060, 860, 'f'], pal_hotel: [1740, 850, 'l'], pal_toits: [560, 860, 'r'] },
  first: `*give hot_journal
Je l'ai lu deux fois. Il est cinq heures moins dix, le soleil se lève, et je suis recherché depuis demain.
*wait 300
Je n'ai rien volé hier. J'étais couché à neuf heures. Je suis à peu près sûr de n'avoir rien fait, et c'est rare.`,
  props: {
    soulier: { img: 'it_hot_soulier', x: 1330, y: 806, h: 38, n: 'le soulier', if: () => !has('hot_soulier') && !F.hot_bobine, at: [1240, 850, 'r'], near: 1, look: 'Un soulier, un seul, ciré comme un piano. À côté, une carte : « Le cireur du Grand Hôtel présente ses compliments au professeur Jones. »\nLes miens, je ne les confie à personne.', take: () => D(`*pose crouch
*give hot_soulier
*sfx pick
Un pied gauche. Il est lourd, pour un pied.
*pts hot_soulier 5`), pensee: { take: 'Ramasser ce soulier', look: 'Me demander à qui est ce soulier' } },
    echelle: { img: 'pr_hot_echelle', x: 542, y: 698, h: 560, z: 1, ombre: 0 },
    lettre: { img: 'it_hot_lettre', x: 178, y: 592, h: 46, z: 2, n: 'la lettre', if: () => !F.hot_lettre, at: [330, 880, 'b'], near: 1, look: 'Une feuille pliée, posée sous un demi-citron. Je n\'ai pas commandé de thé.', take: () => D(`*pose reach
*set hot_lettre
*give hot_lettre
*sfx papier
« Professeur Jones. » Quelqu'un l'a déposée hier soir, avec un presse-papiers qui se mange.
*pts hot_lettre 3`), pensee: { take: 'Prendre la lettre', look: 'Regarder ce qu\'il y a sous le citron' } },
  },
  hs: {
    rideau: { n: 'le rideau rouge', p: [[0, 0], [300, 0], [110, 205], [55, 290], [72, 900], [0, 900]], look: 'Du velours, un gland d\'or, vingt ans de poussière. Je vérifie qu\'il n\'y a pas de pieds dessous. C\'est une habitude que j\'ai prise à Lisbonne.' },
    miroir: { n: 'le miroir', r: [90, 185, 228, 370], look: tour('Pas rasé, pas peigné, pas de moustache. Un journal affirme que je suis dangereux. Je me fais plutôt de la peine.', 'Dans la glace, ma sacoche passe de l\'autre côté. Mon reflet n\'a jamais su la porter.\n*set hot_miroir') },
    coiffeuse: { n: 'la coiffeuse', r: [45, 560, 380, 245], at: [330, 880, 'b'], look: 'Peinte en crème, avec des filets d\'or et sept tiroirs. Il y a de quoi ranger un visage entier.', open: tour('Du papier à lettres, une plume, un nécessaire à couture. Et le règlement de l\'hôtel : on est prié de ne pas mourir dans les chambres sans prévenir la réception.', 'Le dernier tiroir est fermé. Une étiquette dit : « Vide. » On ne peut pas leur reprocher de ne pas prévenir.'), pensee: { open: 'Fouiller les tiroirs > Essayer le dernier tiroir', look: 'Regarder la coiffeuse' } },
    pouf: { n: 'le tabouret', r: [218, 655, 160, 145], look: 'Capitonné, framboise. Je me suis assis dessus pour enlever mes bottes. Puis j\'ai renoncé aux bottes.' },
    balcon: { n: 'le balcon', p: [[440, 400], [590, 400], [590, 715], [440, 715]], at: [560, 822, 'b'], exit: () => { if (!F.hot_echelle) { F.hot_echelle = 1; return D('Un balcon, et une échelle de fer qui monte tout droit. Pour les incendies, ou pour les clients qui ne paient pas.\n*sfx metal').then(() => 'pal_toits'); } return 'pal_toits'; }, son: 'metal', look: 'Un vrai balcon, avec un vrai vide en dessous. Une échelle de fer monte vers les toits.', pensee: 'Monter à l\'échelle, sur le balcon|Regarder le balcon' },
    chateau: { n: 'le château', r: [470, 290, 105, 110], look: 'Un château tout neuf, sur sa montagne. Il a six ans, il est rose, et on le croit normand parce qu\'il est en hauteur.' },
    fleurs: { n: 'le bougainvillier', p: [[440, 40], [590, 60], [560, 190], [470, 330], [440, 240]], look: 'Il entre par la fenêtre sans s\'annoncer. Comme le journal.' },
    persiennes: { n: 'les persiennes', r: [600, 90, 65, 625], look: 'Ouvertes toute la nuit. Quelqu\'un aurait pu m\'entendre ronfler. J\'espère même que quelqu\'un m\'a entendu ronfler.' },
    lit: { n: 'le lit à baldaquin', p: [[660, 560], [735, 80], [1140, 70], [1250, 700], [870, 755], [665, 725]], at: [900, 830, 'b'], look: tour('Quatre colonnes torses, un toit, des rideaux. J\'ai dormi dans des temples plus petits.', 'J\'ai dormi sur le couvre-lit, tout habillé, le chapeau sur la figure. On dirait que personne n\'est venu.'), use: 'Me recoucher ? Dans ce lit, j\'étais innocent. Depuis, j\'ai lu la presse.', pensee: { use: 'Me recoucher dix minutes', look: 'Regarder le lit' } },
    oreillers: { n: 'les oreillers', r: [880, 530, 260, 50], look: 'Deux oreillers en plume. Je n\'en ai utilisé qu\'un. Si on cherche un complice, il n\'est pas là.' },
    cages: { n: 'les cages', p: [[1230, 70], [1430, 40], [1640, 40], [1655, 560], [1560, 700], [1290, 660], [1235, 400]], at: [1430, 830, 'b'], look: tour('Onze cages dorées, et pas une plume. On dirait qu\'ils ont tous lu le journal avant moi.', 'Sous la plus grande, une petite plaque : « Sérénade. Gazouillis compris dans le prix. »\nJe n\'ai rien entendu. Je vais demander une remise.'), use: 'J\'en fais tourner une sur son socle. Elle grince un do. Il en faudrait dix autres pour la sérénade.', pensee: { use: 'Faire tourner une cage', look: 'Chercher un oiseau > Lire la petite plaque' } },
    papier: { n: 'le papier peint', p: [[1660, 60], [1900, 30], [1900, 235], [1690, 250], [1660, 700]], look: 'Des orangers en fleur, peints à la main, du sol au plafond. On les a aussi peints sur la porte. Hier soir, j\'ai cherché la sortie pendant dix minutes.\n*set hot_porte17' },
    plafond: { n: 'le plafond', p: [[480, 0], [1560, 0], [1330, 40], [1010, 70], [740, 30]], look: 'Des caissons dorés. J\'en ai compté quarante-huit, cette nuit, avant le journal. Après, je n\'ai plus eu besoin de compter.' },
    numero: { n: 'le numéro de la chambre', r: [1705, 290, 90, 60], look: tour('Dix-sept. En chiffres romains, XVII. On mélange les lettres, et ça donne VIXI : « j\'ai vécu ». En latin, ça se met sur les tombes.', 'Les Italiens ont peur d\'un nombre à cause d\'un jeu de lettres vieux de deux mille ans. C\'est la seule superstition qui demande des études.') },
    palmier: { n: 'le palmier en pot', p: [[1920, 955], [1820, 985], [1675, 1080], [1920, 1080]], look: 'Je l\'ai pris pour quelqu\'un, à quatre heures. Je lui ai présenté mes excuses.' },
    porte: { n: 'la porte tapissée', r: [1690, 350, 180, 410], at: [1780, 830, 'b'], exit: 'pal_hotel', son: 'porte', look: 'La porte de la chambre, déguisée en mur. Dans cet hôtel, même la sortie ne veut pas se faire remarquer.\n*set hot_porte17', pensee: 'Descendre dans le hall|Retrouver la porte dans le mur' },
  },
});

/* ================= LE HALL ================= */
R('pal_hotel', {
  ch: 6, name: 'Le hall du Grand Hôtel', bg: 'bg_pal_hotel', amb: 'hotel', music: 'palerme', sc: [770, 360, 1000, 590],
  walk: [[245, 1005], [500, 925], [775, 842], [800, 795], [930, 800], [1060, 782], [1660, 778], [1700, 842], [2265, 842], [2300, 800], [2610, 800], [2640, 860], [2590, 1040], [245, 1040]],
  obs: [pave(1080, 878, 1290, 908), pave(1365, 866, 1575, 896)],
  fg: [{ z: 884, p: [[0, 590], [640, 592], [640, 850], [205, 965], [0, 965]] }, { z: 800, p: [[638, 592], [752, 592], [752, 640], [742, 818], [638, 850]] }, { z: 2000, p: [[0, 0], [285, 0], [285, 130], [215, 90], [150, 190], [75, 330], [60, 470], [105, 505], [60, 545], [0, 560]] }, { z: 2000, p: [[0, 640], [80, 650], [150, 770], [150, 870], [205, 890], [190, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 0], [2640, 0], [2560, 95], [2690, 110], [2720, 190], [2856, 90]] }, { z: 2000, p: [[2856, 700], [2770, 740], [2700, 790], [2615, 860], [2660, 900], [2612, 935], [2650, 1080], [2856, 1080]] }],
  entry: { def: [2500, 850, 'l'], pal_chambre: [2520, 850, 'l'], pal_toits: [2500, 840, 'l'], pal_suite: [2500, 840, 'l'], pal_palier: [2500, 840, 'l'], pal_diner: [1120, 815, 'f'], pal_port: [2300, 845, 'l'] },
  first: `*sfx eau
Le Grand Hôtel. Un jet d'eau, des palmiers, une voyante en cuivre. Et un concierge qui me regarde descendre avec beaucoup de respect.
CON: Monsieur est matinal. J'espère que monsieur a passé une bonne soirée.
*wait 300
CON: Toutes.`,
  actors: {
    con: { c: 'CON', x: 455, y: 842, colle: 1, manies: [6, 7], talk: () => hotConcierge(), at: [560, 935, 'b'], look: tour('Des gants gris, une moustache cirée, le dos d\'une chaise d\'église. Il salue de deux millimètres. Il en a trois pour les princes.', 'Il écrit tout dans un registre. Quand je tousse, il écrit que j\'ai toussé.'), pensee: 'Parler au concierge > Reparler au concierge|Observer le concierge', on: {
      hot_journal: () => D('CON: Monsieur l\'a déjà lu. C\'est ennuyeux. Maintenant, il faudra que cela arrive.'),
      hot_soulier: () => D(F.hot_t1 && F.hot_paire ? 'CON: Le droit est au 23, monsieur. Il boite un peu.' : `CON: Monsieur a donné une paire à cirer, hier. Le cireur avait deux professeurs Jones sur sa liste. Il a partagé.
Une chaussure chacun.
CON: C'est un homme juste, monsieur.
*set hot_paire`),
      hot_lettre: 'CON: Une lettre blanche. La plus belle écriture que j\'aie vue ce mois-ci, monsieur.', hot_lettre2: 'CON: Je n\'ai rien lu, monsieur. J\'ai seulement remarqué qu\'il y avait un talon.',
      hot_sac: 'CON: Pas sur le comptoir, monsieur, je vous en prie. La dernière fois, elle s\'est installée au 9.', hot_cliche: 'CON: Monsieur est très ressemblant. Presque autant que l\'autre.', hot_ordre: 'CON: Tout est en règle, monsieur. L\'ascenseur attend. Moi, je regarde la fontaine.', '*': 'CON: Que monsieur garde son bien. Au Grand Hôtel, tout ce qu\'on me donne est inscrit.' } },
    lei: { c: 'LEI', x: 965, y: 880, if: () => !F.hot_chariot || F.hot_dedans, talk: () => hotLeila(), at: [812, 905, 'r'], look: tour('Elle a dormi trois heures, elle est coiffée, et elle a déjà réparé le poste de la réception. Je ne sais pas comment font les gens.', 'Elle regarde le jet d\'eau comme une chose qu\'on pourrait améliorer.'), pensee: 'Parler à Leïla > Demander conseil à Leïla|Regarder Leïla', on: {
      hot_journal: 'LEI: Votre meilleure photographie depuis Lisbonne. Dommage que ce ne soit pas vous.', hot_soulier: 'LEI: Il est lourd d\'un côté. Chez moi, un objet lourd d\'un côté, on le démonte.', hot_lettre: () => D('LEI: Du citron. Il faut chauffer. Pas trop, ou vous n\'aurez plus que l\'enveloppe.\n*set hot_citron'), hot_lettre2: 'LEI: « Un paladin. » Je ne connais pas d\'ingénieur qui signe comme ça.',
      hot_sac: () => hotEquipe(), hot_cliche: 'LEI: Quel piqué. Le menteur a un très bon objectif.', '*': 'LEI: Gardez-le. J\'ai déjà les poches pleines de vis.' } },
  },
  props: {
    fauteuil: { img: 'pr_hot_fauteuil', x: 1185, y: 905, h: 262, n: 'le fauteuil vide', at: [1185, 940, 'b'], look: tour('Un fauteuil d\'osier, une petite table, une tasse de café. Elle est pleine jusqu\'au bord. Personne n\'y a touché depuis hier.', 'Sur l\'assise, un crin de cheval et une épingle de tailleur. Celui qui était assis là perdait un peu sa garniture.\n*set hot_epingle'), use: 'Je m\'assieds. Le concierge me salue, et il se met à me parler de sa mère.', pensee: { use: 'M\'asseoir un instant', look: 'Regarder le fauteuil > Chercher ce qu\'il a perdu' } },
    monsieur: { img: 'pr_hot_monsieur', x: 1470, y: 893, h: 345, n: 'le monsieur au journal', if: () => !F.hot_messe, at: [1470, 935, 'b'], talk: () => hotMonsieur(), look: tour('Un costume clair, des souliers blancs, un journal grand ouvert. Dans le journal, deux trous ronds. Les trous me regardent.', 'Il tourne une page. Les deux trous ne sont plus en face. Il revient à la page d\'avant.'), pensee: 'Parler au journal > Reparler au journal|Regarder le monsieur qui me regarde' },
    chariot: { img: 'pr_hot_chariot', x: 1655, y: 832, h: 215, n: 'le chariot de linge', if: () => !F.hot_chariot, at: [1650, 890, 'b'], look: 'Des draps pliés, des serviettes, un plumeau. De quoi traverser n\'importe quel couloir du monde sans que personne vous voie.', push: () => D(voie('equipe') && hotPret() ? 'Il roule sans bruit. Reste à trouver qui le pousse, et ce qu\'on met dedans.' : '*sfx bois\nUne roue siffle. J\'ai fait trois mètres, et une dame m\'a demandé des serviettes.'), on: { hot_sac: () => hotEquipe(), '*': 'On va me le plier en quatre.' }, pensee: { push: 'Pousser le chariot', look: 'Inspecter le linge' } },
    matin: { img: 'pr_journal', x: 560, y: 598, h: 40, z: 802, n: 'le journal d\'aujourd\'hui', if: () => !connait('journal_pal_matin'), at: [560, 935, 'b'], look: 'Dimanche 25 juin. Un journal du jour. Dans cet hôtel, c\'est déjà un vieux papier.', take: async () => { await trouve('journal_pal_matin'); await D('CON: Celui-là, monsieur peut le garder. Il est arrivé tout à l\'heure, et il parle d\'hier. Les gens de la 23 ne le lisent même pas.'); }, pensee: { take: 'Lire le journal d\'aujourd\'hui', look: 'Vérifier la date' } },
  },
  hs: {
    comptoir: { n: 'le comptoir', p: [[205, 620], [750, 600], [740, 812], [208, 958]], look: tour('De l\'acajou, des iris en émail. Un petit carton est posé contre la lampe : « Ici, on dit voi. »', 'Depuis l\'an dernier, « lei » est défendu. Trop poli, trop étranger. Une revue de mode qui s\'appelait Lei a dû devenir Annabella. En français, tout ça donne « vous ». Je le lui ai dit. Il l\'a noté.') },
    lampe: { n: 'la grande lampe', r: [80, 322, 175, 272], look: 'Cinq fleurs de verre au bout d\'une tige de bronze. Elle est restée allumée. Ici, on ne fait pas confiance au soleil.' },
    casiers: { n: 'les casiers', r: [292, 350, 275, 240], at: [500, 945, 'b'], look: () => hotCasiers(), use: 'CON: Les clés, monsieur, c\'est moi. Le reste de l\'hôtel appartient aux propriétaires.', pensee: { use: 'Attraper une clé', look: 'Lire les numéros des casiers' } },
    vitrail: { n: 'le vitrail', p: [[150, 60], [330, 0], [560, 0], [690, 170], [700, 330], [160, 340]], look: 'Un pavot rouge, gros comme une barque. Le soleil le traverse et pose une tache sur le crâne du concierge. Il ne la fera pas remarquer.' },
    colonne: { n: 'la colonne', p: [[925, 130], [1062, 130], [1040, 200], [1040, 700], [1062, 762], [925, 762], [955, 700], [950, 200]], look: 'Du marbre jaune de Sienne. Je toque. Du plâtre jaune de Palerme.' },
    fontaine: { n: 'la fontaine', p: [[1310, 430], [1460, 430], [1455, 660], [1310, 660]], look: tour('L\'eau tombe de deux étages, très doucement. On paie un supplément pour l\'entendre.', 'Quelques pièces au fond. L\'une d\'elles vient d\'un pays qui n\'existe plus depuis l\'an dernier.') },
    palmiers: { n: 'les palmiers', p: [[1180, 60], [1480, 0], [1720, 200], [1600, 540], [1520, 580], [1480, 250], [1190, 230]], look: 'Ils ont poussé jusqu\'à la verrière. Encore dix ans, et il faudra choisir entre les palmiers et les clients.' },
    verriere: { n: 'la verrière', p: [[1060, 90], [1240, 10], [1330, 0], [1300, 90], [1130, 200]], look: 'Du fer et du verre, comme dans une gare. On s\'attend à voir entrer un train. Il serait à l\'heure, et le concierge lui demanderait son nom.' },
    sibylle: { n: 'la Sibylle', p: [[1960, 408], [2040, 408], [2050, 500], [2098, 545], [2098, 612], [1892, 612], [1892, 545], [1950, 500]], at: [1975, 880, 'b'], look: tour('Une voyante en cuivre, les yeux baissés, des rouages dans le dos. Une fente pour la pièce, une fente pour l\'avenir.', 'CON: C\'est moi qui écris les cartes, monsieur. Le mardi. Je m\'efforce de rester vague.'), use: () => hotSibylle(), pensee: { use: 'Glisser une pièce à la Sibylle > Insister > Lui donner un coup de pied discret', look: 'Regarder la voyante' } },
    boule: { n: 'la boule de cristal', r: [1966, 554, 70, 62], at: [1975, 880, 'b'], look: 'J\'y vois le hall, la tête en bas. Le concierge y marche au plafond. C\'est la première image de cette ville qui me paraisse exacte.' },
    ascenseur: { n: 'l\'ascenseur', r: [2380, 115, 270, 645], at: [2510, 830, 'b'], exit: () => hotAscenseur(), son: 'grille', look: 'Une cage dorée avec un tapis. À l\'intérieur, un écriteau : « Trois personnes, ou un ténor. »', pensee: 'Prendre l\'ascenseur|Lire l\'écriteau de l\'ascenseur' },
    escalier: { n: 'l\'escalier', p: [[2690, 200], [2856, 190], [2856, 700], [2770, 740], [2640, 800], [2640, 740]], at: [2600, 845, 'r'], exit: 'pal_chambre', son: 'pas', look: 'Il monte au premier, vers ma chambre. Le marbre est usé au milieu. Au bord aussi, c\'est le côté des gens qui rentrent sans faire de bruit.', pensee: 'Remonter à ma chambre|Regarder l\'escalier' },
    quai: { n: 'le passage du quai', r: [2255, 370, 95, 420], at: [2305, 845, 'b'], exit: 'pal_port', look: 'Un passage frais, et tout au bout, une odeur de goudron et de citron. Le quai est de l\'autre côté.', pensee: 'Sortir vers le quai|Regarder dans le passage' },
    arcades: { n: 'la salle à manger', r: [1170, 470, 130, 170], at: [1130, 815, 'b'], exit: 'pal_diner', son: 'porte', look: 'Au fond du jardin d\'hiver, une porte vitrée. Il en sort une lueur de feu de bois. On dirait qu\'il y fait nuit.', pensee: 'Aller dans la salle à manger|Regarder la lueur, au fond' },
  },
});
const hotCasiers = () => D(!F.hot_cas1 ? `*set hot_cas1
Quarante-huit cases. Au 17, il n'y a que moi. Au 23, il n'y a pas de clé, mais il y a déjà un journal pour demain soir.
CON: Le 23 est en lecture, monsieur.` : F.temoin && !F.hot_dame ? (F.temoin === 'regarde' ? `*set hot_dame
CON: J'oubliais. Une dame française a laissé ceci pour monsieur. Elle devait voir quelque chose, ce soir. Elle a rendu les vingt lires, et elle est repartie par le premier bateau.
*sfx papier
« Docteur, j'ai regardé, comme vous m'aviez dit. Il n'y avait pas de monsieur qui riait. Il y avait cent douze personnes sur un quai, très en colère, toutes vivantes. Je n'avais jamais rien vu d'aussi beau. Je garde mes yeux pour moi, maintenant. »
*wait 500
La dame du compartiment 1. Elle a de très bons yeux.
*pts hot_dame 5` : `*set hot_dame
CON: Une dame française cherche monsieur. Elle devait témoigner, ce soir, et elle n'a plus son papier. Sans papier, elle ne sait pas ce qu'elle a vu.
La dame du compartiment 1. Je l'ai toujours, son papier.
CON: Elle a demandé si, par hasard, monsieur se souvenait de ce qu'il avait fait.
*wait 400
Dites-lui que non.
CON: Elle va être soulagée, monsieur. Elle prend le bateau de sept heures.
*pts hot_dame 5`) : 'Le casier du 13 est à l\'envers. Celui du 17 aussi, depuis hier. On ne me dit rien, à moi.');
async function hotSibylle() {
  const n = F.hot_sib = (F.hot_sib || 0) + 1;
  if (n === 1) return D('*sfx tic\n*sfx mecanisme\nHSI: Un voyage vous attend.\nJe suis déjà parti.\n*sfx papier\nLa carte dit la même chose, avec une faute.');
  if (n === 2) return D('*sfx tic\n*sfx mecanisme\nHSI: Méfiez-vous d\'un homme qui vous ressemble.\n*wait 300\nElle est meilleure que je ne pensais. Je regarde sous le socle s\'il n\'y a pas quelqu\'un.');
  if (!connait('carte_sibylle')) { await D('Plus rien. Elle réfléchit. Je l\'aide un peu, du bout de la botte.\n*sfx coup\n*sfx mecanisme\nHSI: Vous cherchez loin ce que...\n*sfx tic\nUne carte tombe, jaune comme une dent. Elle devait être coincée depuis longtemps.'); return trouve('carte_sibylle'); }
  return D('*sfx tic\nHSI: Un voyage vous attend.\nElle a fait le tour de la question.');
}
/* ================= LE PALIER DU DEUXIÈME ================= */
/* échelle prise sur le gabarit (œil à 1,75 m, horizon à y 493) : 254 px par mètre à y 937, 300 à y 1017 */
R('pal_palier', {
  ch: 6, libre: 1, name: 'Le palier du deuxième étage', bg: 'bg_pal_palier', amb: 'hotel', music: 'mystere', sc: [870, 402, 1040, 584],
  walk: [[60, 898], [1870, 898], [1890, 930], [1890, 1040], [40, 1040]],
  obs: [], fg: [],
  battants: { porte: { r: [775, 405, 329, 482], c: 'gd', part: .3, fond: '#120a08' }, service: { r: [107, 425, 173, 458], c: 'g', part: .3, fond: '#120a08' } },
  entry: { def: [1706, 900, 'l'], pal_suite: [940, 902, 'f'] },
  actors: {
    sbi: { c: 'SBI', x: 700, y: 905, manies: [], if: () => !F.hot_dedans, at: [900, 925, 'l'], talk: () => hotGarde(), look: tour('Il a une chaise, et il reste debout. C\'est un homme qui se méfie du confort.', 'Il compte les fleurs du papier peint. Il arrive toujours au même nombre, et ça le rassure.'), pensee: 'Parler à l\'homme en gris > Insister auprès de l\'homme en gris|Regarder l\'homme en gris', on: { hot_soulier: 'SBI: Les chaussures, c\'est devant les portes. Pas devant moi.', '*': 'SBI: Complet. Votre affaire aussi.' } },
    lei: { c: 'LEI', x: 1640, y: 905, flip: true, fixe: 1, if: () => F.hot_chariot && !F.hot_dedans, look: 'Elle pousse des draps. Personne ne regarde quelqu\'un qui pousse des draps.', pensee: 'Regarder Leïla' },
  },
  props: {
    chaise: { img: 'pr_par_chaise', x: 580, y: 902, h: 228, n: 'la chaise du garde', at: [600, 930, 'b'], look: 'Du velours, des pieds dorés. Elle a pris la forme de quelqu\'un qui ne bouge pas beaucoup.', use: 'SBI: Elle est prise.\nIl n\'est pas dessus.\nSBI: Elle est prise debout.', pensee: { use: 'M\'asseoir à la place du garde', look: 'Regarder la chaise du garde' } },
    chariot: { img: 'pr_hot_chariot', get x() { return hotLinge()[0]; }, get y() { return hotLinge()[1]; }, h: 225, if: () => F.hot_chariot && !F.hot_dedans },
    norma: { img: 'pr_hot_norma', get x() { return hotLinge()[0] - 12; }, get y() { return hotLinge()[1] - 191; }, h: 66, get z() { return hotLinge()[1] + 1; }, ombre: 0, if: () => F.hot_norma },
    caisse: { img: 'pr_hot_caisse', get x() { const a = hotPorteur(); return a ? a.x + (a.va ? a.va.x < a.x : a.fixe && a.flip) * -68 + 34 : 947; }, get y() { const a = hotPorteur(); return a ? a.y - depthH(a.y, ROOMS.pal_palier) * .3 : 800; }, h: 124, get z() { const a = hotPorteur(); return a ? a.y + 2 : 900; }, ombre: 0, if: () => F.hot_caisse && !!hotPorteur() },
  },
  hs: {
    porte: { n: 'la suite 23', r: [775, 405, 329, 482], at: [940, 900, 'b'], exit: () => hotPorte23(), son: 'porte', look: tour('De l\'acajou verni, deux battants, deux boutons de cuivre. C\'est une porte prévue pour un seul Jones.', 'J\'écoute. De l\'autre côté, quelqu\'un bâille avec application.'), pensee: 'Entrer dans la suite 23|Écouter à la porte de la suite 23' },
    numero: { n: 'le numéro', r: [905, 352, 67, 28], at: [940, 904, 'b'], look: 'Une plaque de laiton, sans numéro dessus. Les gens qui dorment ici savent où ils sont. Moi, c\'est ce que je leur envie.', pensee: 'Lire la plaque de la porte' },
    ascenseur: { n: 'l\'ascenseur', r: [1591, 375, 224, 508], at: [1706, 900, 'b'], exit: 'pal_hotel', son: 'grille', look: 'Il attend, grille ouverte, lampe allumée. C\'est le seul à cet étage qui ait envie que je parte avec élégance.', pensee: 'Redescendre dans le hall|Regarder l\'ascenseur' },
    grille: { n: 'la grille', r: [1538, 370, 53, 516], at: [1570, 902, 'b'], look: 'Une grille dorée, repliée sur le côté. Elle chante chaque fois qu\'on la tire. L\'homme en gris connaît la chanson.', use: 'SBI: On ne joue pas avec la grille.', pensee: { use: 'Faire chanter la grille', look: 'Regarder la grille dorée' } },
    service: { n: 'l\'escalier de service', r: [107, 425, 173, 458], at: [192, 902, 'b'], look: 'Une porte plus étroite que l\'autre. Derrière, un escalier. Le personnel y monte, et tout ce que l\'hôtel préfère ne pas voir passer.', open: 'SBI: Pas par là.\nEt par où ?\nSBI: Pas non plus.', pensee: { open: 'Prendre l\'escalier de service', look: 'Regarder la petite porte' } },
    console: { n: 'la console', p: [[1208, 697], [1456, 697], [1436, 896], [1228, 896]], at: [1335, 915, 'b'], look: 'Du marbre sur des pieds dorés, trop étroit pour servir à quelque chose. Elle est là pour porter le vase.', pensee: 'Regarder la console' },
    vase: { n: 'les iris', p: [[1235, 502], [1435, 502], [1435, 585], [1356, 698], [1306, 698], [1235, 585]], at: [1335, 915, 'b'], look: 'Des iris de ce matin. Il y en a dans le vase, sur le mur et dans la ferronnerie. Le décorateur n\'avait qu\'une idée, mais il y tenait.', pensee: 'Respirer les iris' },
    fresque: { n: 'le papier peint', p: [[205, 190], [440, 190], [495, 420], [545, 500], [400, 660], [360, 660], [330, 360], [205, 340]], at: [450, 910, 'b'], look: 'Des fleurs plus grandes que moi. À force de garder cet étage, on doit se prendre pour une abeille.', pensee: 'Mesurer les fleurs du mur' },
    applique: { n: 'l\'applique', r: [577, 381, 57, 100], at: [602, 915, 'b'], look: 'La même lumière à midi et à minuit. Quand on fabrique des nouvelles, c\'est commode : il est toujours l\'heure qu\'on veut.', pensee: 'Regarder l\'heure à la lampe' },
    tapis: { n: 'le tapis rouge', r: [300, 928, 1560, 132], look: 'Un tapis épais. On n\'entend venir personne. C\'est sans doute pour ça qu\'ils ont pris cet étage.', pensee: 'Tâter le tapis de la botte' },
  },
});
/* le chariot roule devant Leïla */
const hotLinge = () => { const a = G.room && G.room.id === 'pal_palier' && actorOf('LEI') || ROOMS.pal_palier.actors.lei; return [a.x - 160, a.y + 3]; };
/* l'homme en gris qui sort avec la caisse : elle se voit en même temps que lui */
const hotPorteur = () => { const a = G.tmpActors && G.tmpActors._SBI; return a && (HEADLESS || G.time - (a.t0 || 0) > .22) ? a : null; };
const hotGarde = () => D(!F.hot_garde ? `*set hot_garde
SBI: Complet.
Je voulais seulement dire bonjour.
SBI: Complet aussi.` : `Vous êtes là depuis longtemps ?
SBI: Je ne suis pas là. L'étage est vide.
Alors je peux passer.
SBI: Non. Il est vide, et il est complet.`);
/* il se redresse derrière le chariot, puis il en fait le tour */
const hotIndyPret = async () => { if (!HEADLESS) { await loadAll(HEROIMGS.flatMap(sheetNames)); await tenuePrete(G.room); } };   // caché depuis longtemps, ses planches ont pu être rendues
async function hotLeve() {
  await hotIndyPret(); const h = G.hero, [x, y] = hotLinge(); h.cache = 0; if (presse()) { [h.x, h.y] = [1080, 925]; return; } [h.x, h.y, h.dir, h.pose] = [x - 12, y - 5, 'l', 'crouch']; await wait(450); h.pose = null; await wait(300); await walkTo(1080, 925, 'l');
}
async function hotPorte23() {
  if (G.hero.cache) hotIndyPret();
  await D(`*vers SBI 780 905
SBI: Complet.
Il se met devant la porte. Il fait la même largeur qu'elle.
*vers SBI 700 905`); return null;
}
async function hotAscenseur() {
  const i = await choose(['Deuxième étage : suite 23.', 'Tout en haut : les toits.', 'Rester ici.']);
  if (i === 1) { await D('*sfx grille\n*sfx mecanisme'); return 'pal_toits'; }
  if (i === 2) return null;
  if (F.hot_dedans) { await D('*sfx grille\n*sfx mecanisme'); return 'pal_suite'; }
  await D('*sfx grille\n*sfx mecanisme'); hotPalier(); await go('pal_palier', 'def'); return hotEtage();
}
/* chacun à sa place sur le palier avant que les portes s'ouvrent */
function hotPalier() { const A = ROOMS.pal_palier.actors; Object.assign(A.sbi, { x: 700, y: 905, flip: false }); Object.assign(A.lei, { x: 1640, y: 905, flip: true }); F.hot_caisse = 0; F.hot_norma = 0; }
async function hotEtage() {
  if (F.hot_dedans) return 'pal_suite';
  if (!F.hot_temoins) { await D(`*walk 1300 920 l
Deuxième étage. Un tapis rouge, une double porte, et devant la porte, un homme en gris.
SBI: Complet.
C'est un couloir.
SBI: Complet quand même.
*walk 1706 900 l
*sfx grille
Je redescends. Il vaudrait mieux que je sache d'abord ce que le professeur Jones a fait hier soir.
*sfx mecanisme`); return 'pal_hotel'; }
  if (!hotPret()) { await D(`*walk 1300 920 l
SBI: Complet.
Derrière cette porte, il y a un autre moi. ${!has('hot_soulier') ? 'Avant d\'aller le voir, j\'aimerais lui apporter quelque chose. Il doit bien lui manquer un soulier.' : 'Avant d\'aller le voir, j\'aimerais savoir qui lui écrit au citron, et pourquoi.'}`); return null; }
  if (voie('ruse') && has('hot_ordre')) { await hotRuse(); return 'pal_suite'; }
  await D(`*walk 1300 920 l
SBI: Complet.
${voie('equipe') ? '*vers SBI 1500 905\n' : ''}${parVoie({ ruse: 'Il ne me laissera passer qu\'avec un papier. Le concierge en a plein ses tiroirs.', equipe: 'Il a l\'oreille collée à la cage. Il compte les grincements. Il me faudrait un plan, et quelqu\'un pour en rire. Leïla est en bas.', action: 'Par la porte, ils m\'attendent. Par le balcon, on attend rarement les gens. Voyons ça d\'en haut.' })}
*vers SBI 700 905`); return null;
}
async function hotConcierge() {
  await tree('hot_con', [
    { q: 'Où étais-je, hier soir à neuf heures ?', a: `CON: Mais ici, monsieur. Dans ce fauteuil. De neuf heures à dix.
CON: J'ai parlé à monsieur pendant une heure. Du théâtre, des Anglais, de l'opération de ma mère. Monsieur ne m'a pas interrompu une seule fois.
J'ai bu mon café ?
CON: Monsieur l'a laissé refroidir, par courtoisie. Et quand la mouche s'est posée sur l'œil de monsieur, monsieur n'a pas cillé.
*wait 400
Sur mon œil.
CON: Quelle tenue, monsieur.
*set hot_t1
*pts hot_t1 3` },
    { q: 'Hier soir, vous m\'avez dit que j\'étais déjà là.', a: `CON: Monsieur est arrivé hier à midi, suite 23. Puis monsieur est arrivé hier à huit heures, sans bagages. J'ai réuni les deux fiches. Un hôtel a horreur du désordre.
Et si nous étions deux ?
CON: La police veut un nom par ligne, monsieur. Tous les soirs, une fiche par client. Deux professeurs Jones, cela ferait une ligne de trop.
*geste CON 7
CON: On m'a remis cinquante lires pour ne rien remarquer. J'ai remarqué qu'il y en avait cinquante.` },
    { q: 'D\'où vient le journal de demain ?', if: () => F.hot_article, a: `CON: Il est servi chaque nuit à la suite 23, monsieur. C'est compris dans la pension. Comme monsieur est aussi la suite 23, on en a porté un second à monsieur.
Ils se sont trompés de Jones.
CON: Le Grand Hôtel ne se trompe pas, monsieur. Il livre deux fois.
Qui l'imprime ?
CON: L'atelier est sur le quai, derrière le store rayé. Ils travaillent la nuit. Le dimanche aussi, pour être sûrs du lundi.
*set hot_quai` },
    { q: 'Ce carnet, à côté du registre, c\'est quoi ?', a: `CON: Les paris, monsieur. On parie sur tout, au Grand Hôtel. La pluie, les fiançailles, l'heure où le vieux marquis rendra l'âme. Il a mis vingt lires sur jeudi.
Et sur moi ?
CON: « Le professeur Jones volera-t-il ce soir ? » Trois contre un que oui.
Quelqu'un a parié que non ?
CON: Personne, monsieur. Mais la suite 23 joue tous les jours, et gagne tous les jours. Ces messieurs ont une chance insolente.
Ils ont surtout le journal.
*wait 300
*geste CON 6
CON: ... Je n'avais pas rapproché les deux, monsieur. Je le note, mais au crayon.
*pts hot_paris 3` },
    { q: 'La vue, au 23, elle est réelle ?', a: `CON: Réelle, monsieur ? Une vue réelle, ce sont des toits, du linge et des voisins. Nos clients viennent de loin. Nous faisons peindre.
Tout l'hôtel ?
CON: Sauf le 17. Personne n'y dort. À la 23, on a demandé l'Etna.
L'Etna est à cent soixante kilomètres.
CON: C'est ce que j'ai répondu. Le monsieur m'a dit : « Alors, peignez. » Il s'assied devant, le soir, et il le regarde. Il a payé un supplément pour la fumée.
*set hot_vueetna` },
    { q: 'Pourquoi appelez-vous mon amie mademoiselle Voïla ?', a: `CON: La première syllabe n'est plus en usage, monsieur. Depuis l'an dernier, on ne dit plus « lei ». On dit « voi ». C'est plus viril.
LEI: Je m'appelle Leïla.
CON: J'ai corrigé mademoiselle. C'est fait très proprement, à l'encre rouge.
LEI: Vous auriez pu m'appeler Annabella.
CON: Nous en avons déjà une, au 12.` },
    { q: 'J\'ai retrouvé les cinq professeurs Jones.', if: () => hotCinq() && !F.hot_temoins, keep: 1, a: () => hotDeduction() },
    { q: 'Je voudrais changer de chambre.', if: () => voie('ruse') && F.hot_temoins && !has('hot_ordre') && !F.hot_dedans, keep: 1, a: () => hotFormulaire() },
    { q: 'Vous n\'avez pas l\'air étonné de me voir.', if: () => F.hot_dedans, a: `CON: Monsieur n'est pas encore un voleur. Il est cinq heures et demie. Je reste à la disposition de monsieur jusqu'à dix heures du soir.
Et après ?
CON: Après, monsieur, je ne l'aurai jamais aimé.` },
    { q: 'Je vous laisse à votre registre.', end: 1 },
  ]);
}
async function hotDeduction() {
  await D(`CON: Cinq, monsieur ? Je n'en ai que deux, et c'était déjà trop.
Il pose sa plume. Je ne savais pas qu'elle se posait.`);
  const ok = await essai('deduction', { titre: 'Neuf heures, cinq fois', aide: 'Cliquez une case pour changer la réponse. Aucun témoin ne ment. Mais qu\'a-t-il vraiment vu ?', sujets: ['Le concierge', 'La baronne', 'Leïla', 'Le monsieur', 'Le typographe'], cases: ['Moi', 'Une photographie', 'Mon sosie', 'Un mannequin', 'Le reflet du sosie'], bon: [3, 2, 4, 0, 1], indices: ['Dans le hall : une heure sans un geste. Un café plein, un crin de cheval.', 'À table : il a mangé pour quatre. Sa moustache sentait le miel.', 'Depuis la porte : la sacoche et la montre du mauvais côté.', 'Au 17 : il dort, il a gardé son chapeau, il ronfle.', 'Sur le quai : treize centimètres sur dix-huit, un peu sombre à gauche.'], non: 'CON: Monsieur, l\'un d\'eux ne tient pas dans sa case. Je le sens aux coutures.' });
  if (!ok) return D('CON: Reprenons, monsieur. J\'ai toute la nuit, et la nuit est finie.');
  await D(`CON: Un client. Son reflet. Une plaque de verre. Un mannequin.
*wait 400
CON: Je lui ai raconté l'opération de ma mère, monsieur.
Il a gardé le secret.
CON: Et monsieur, qui dormait.
Cinq témoins, et pas un menteur. Chacun a vu quelque chose. On s'est contenté de choisir quoi.
*wait 300
*geste CON 6
*sfx tampon
CON: Cela me fait deux professeurs Jones. Je suis obligé de signaler monsieur à la police, c'est l'usage. Je le ferai dans la matinée, sans conviction.
Et la suite 23 ?
*geste CON 7
CON: Deuxième étage. Un monsieur gris devant la porte. On m'a payé pour ne pas le dire à monsieur. Je l'ai dit à la lampe.
*set hot_temoins
*pts hot_temoins 15`);
  await D(parVoie({ ruse: 'Il range la fiche du 23 dans un tiroir plein de formulaires. Il ne referme pas le tiroir.\nIl me laisse regarder le tiroir.', equipe: 'LEI: Un garde à la porte, un acteur derrière. Il faut qu\'ils aient très envie de sortir.\nLEI: Trouvez-moi une raison. Moi, je trouve le chariot.', action: 'CON: Que monsieur ne songe pas au balcon. Il donne sur la ruelle, sous les toits, et le volcan est très fragile.\nIl a l\'air de regretter chaque mot. Il en ajoute deux.\nCON: C\'est du papier.' }));
}
async function hotMonsieur() {
  if (!F.hot_mon) { F.hot_mon = 1; await D(`HMO: Cinq heures huit. Le sujet s'arrête devant le journal.
Bonjour.
HMO: Le sujet parle au journal.
Qui êtes-vous ?
HMO: Personne. Un service. Il porte quatre lettres, et mon chef lui-même ne sait pas ce qu'elles veulent dire.`); }
  await tree('hot_monsieur', [
    { q: 'Vous me surveillez depuis longtemps ?', a: () => D(`HMO: Depuis l'hydravion. J'étais deux rangs derrière. J'ai eu le mal de mer en l'air. Ce n'est pas noté.
${F.police ? 'HMO: Nous avons aussi une fiche de Lisbonne. « Est allé de lui-même à la police. » Mon chef a souligné trois fois. Il trouve cela louche.' : 'HMO: Il y a aussi une fiche de Lisbonne. « N\'a rien dit à la police. » Mon chef a souligné. Il trouve cela presque normal.'}`) },
    { q: 'Et hier soir, à neuf heures ?', a: `HMO: C'est secret.
Je voudrais seulement savoir si j'ai bien dormi.
*wait 400
*sfx papier
HMO: « Vingt et une heures. Chambre 17. Le sujet est au lit. Il a gardé son chapeau. »
HMO: « Il ronfle. Air inconnu. J'ai noté la mélodie. »
Vous étiez où ?
HMO: Derrière la porte. J'ai un pliant.
*wait 400
Vous êtes mon alibi.
HMO: C'est impossible. Je n'existe pas.
*set hot_t4
*pts hot_t4 3` },
    { q: 'Vous pourriez témoigner.', if: () => F.hot_t4, a: `HMO: Devant qui ? Si je témoigne, c'est que j'étais là. Si j'étais là, c'est qu'on vous surveillait. Or, dans ce pays, personne ne surveille personne.
C'est écrit où ?
HMO: Dans mon ordre de mission.` },
    { q: 'Et la suite 23, vous la surveillez aussi ?', a: `HMO: J'ai demandé. On m'a répondu que c'étaient des amis.
HMO: J'ai demandé de qui. On m'a changé de fauteuil.
*wait 300
HMO: Ceci n'est pas noté non plus.` },
    { q: 'Ces trous, ils vont bien avec l\'article.', a: `HMO: L'œil droit est tombé dans les mots croisés. Depuis, il me manque le sept vertical.
En combien de lettres ?
HMO: Huit. « On le croit sur parole. »
*wait 300
Essayez « imprimé ».
HMO: Sept.
Avec un s, alors.
*sfx papier
HMO: ... Le sujet est utile.` },
    { q: 'Je vous laisse lire.', end: 1 },
  ]);
}
async function hotLeila() {
  await tree('hot_lei', [
    { q: 'Où étais-je, hier soir à neuf heures ?', a: `LEI: C'est à moi que vous posez la question ?
Tout le monde a une réponse. J'en voudrais une de quelqu'un que je connais.
LEI: Dans la salle à manger. Je passais devant la porte, je vous ai vu, au fond. Un verre à la main. Vous m'avez fait un petit signe de tête.
Et vous n'êtes pas entrée.
LEI: Vous aviez l'air très content de vous. J'ai pensé que c'était privé.
*wait 400
LEI: Attendez. Votre sacoche était du mauvais côté. Et la montre aussi. J'ai mis ça sur le compte du vin.
Le mien ?
LEI: Le mien.
*set hot_t3
*pts hot_t3 3` },
    { q: 'Vous avez bien dormi ?', a: `LEI: Au 18, vue sur la mer. J'ai ouvert la fenêtre pour l'entendre. J'ai tendu la main. J'ai touché la mer.
Et alors ?
LEI: Elle était sèche. J'ai gratté l'horizon avec l'ongle. Dessous, il y a de la brique.
*set hot_vuelei` },
    { q: 'Le journal dit que je m\'enfuirai par les toits.', if: () => F.hot_article, a: `LEI: « On n'a retrouvé que son chapeau. » J'ai relu cette phrase plusieurs fois. Elle est très calme.
Ils ne parlent pas de moi. Ils parlent de l'autre.
LEI: Justement. Lui, il ne le sait pas encore.
*pts hot_chapeau 3` },
    { q: 'Qu\'est-ce que je devrais faire ?', keep: 1, a: () => D(hotConseil()) },
    { q: 'À tout à l\'heure.', end: 1 },
  ]);
}
function hotConseil() {
  if (F.hot_messe) return 'LEI: Vous avez rendez-vous au ciel, avec un soulier. Ne faites pas attendre un paladin.';
  if (F.hot_dedans) return has('hot_cliche') ? 'LEI: Vous avez l\'original. Allez voir le typographe, sur le quai. Un ouvrier fier de son travail, c\'est notre meilleure chance.' : 'LEI: Le sosie sait où sont les originaux. Parlez-lui de la fin de l\'article. Doucement, c\'est un artiste.';
  if (hotPret()) return parVoie({ ruse: 'LEI: Le registre dit que la suite 23 est à vous. Prenez l\'administration au mot. C\'est la seule chose qu\'elle ne supporte pas.', equipe: 'LEI: J\'ai un chariot, un tablier, et aucune envie d\'être aimable. Il me manque ce qui fera sortir deux hommes en courant.\nMon double a peur de ce dont j\'ai peur. C\'est écrit en page deux.\nLEI: Alors demandez-vous de quoi vous avez peur, Jones. Et qui, dans cet hôtel, en a un dans son sac.', action: 'LEI: Depuis les toits, vous verrez leur balcon. Je ne vous dis pas d\'y aller. Je vous dis que vous irez.' });
  const m = [];
  if (!F.hot_t1) m.push('le concierge'); if (!F.hot_t2) m.push('la dame qui dîne'); if (!F.hot_t3) m.push('moi'); if (!F.hot_t4) m.push('le monsieur derrière son journal'); if (!F.hot_t5) m.push('l\'atelier qui imprime tout ça, sur le quai');
  if (m.length) return `LEI: Cinq témoins. Une voix, ça se vérifie. Un témoin aussi. Il vous reste ${m.slice(0, -1).join(', ')}${m.length > 1 ? ' et ' : ''}${m[m.length - 1]}.${!F.hot_lu && has('hot_lettre') ? '\nLEI: Et chauffez-moi cette lettre. Il y a quelqu\'un qui fait du feu en juin, dans cette maison.' : ''}`;
  if (!F.hot_temoins) return 'LEI: Vous avez les cinq. Apportez-les au concierge, il a une fiche à remplir. Il en rêve la nuit.';
  if (!has('hot_soulier')) return 'LEI: Le cireur a laissé un soulier dans votre chambre. Allez le chercher. On ne perd pas un soulier sans raison.';
  return !F.hot_lettre ? 'LEI: On a déposé une lettre dans votre chambre, hier soir. Vous ne l\'avez pas vue ? Elle est sous un citron.' : 'LEI: Du papier qui sent le citron, ça se chauffe. La dame de la salle à manger a froid toute l\'année. Profitez-en.';
}
/* ---- voie de la ruse ---- */
async function hotFormulaire() {
  if (!has('hot_soulier') || !F.hot_lu) return D(`CON: Monsieur n'est pas bien, au 17 ?
Pas encore. Avant de déménager chez l'autre, je veux savoir ${!has('hot_soulier') ? 'ce qu\'il a laissé dans ma chambre.' : 'qui lui écrit au citron.'}`);
  if (!F.hot_form) { F.hot_form = 1; await D(`CON: Monsieur n'est pas bien, au 17 ?
Je suis très bien au 17. Je suis moins bien au 23.
*wait 400
*geste CON 3
CON: Je comprends. C'est la première fois que je comprends quelque chose à cette affaire. C'est très désagréable.
CON: Le professeur Jones de la suite 23 désire donc descendre au 17, avec ses bagages. Il me faut sa demande, sur papier. S'il connaît sa propre fiche, je n'ai aucune raison de douter de lui.
Et s'il se trompe ?
CON: J'aurais un doute, monsieur. Chez moi, ça dure des semaines.`); }
  const ok = await essai('faux', { titre: 'Une demande de monsieur', aide: 'Cliquez chaque ligne pour la changer. Il faut répondre comme l\'autre professeur Jones, celui de la suite 23.', entete: 'GRAND HÔTEL, CHANGEMENT DE CHAMBRE', signature: 'Pr. H. Jones', bouton: 'Remettre au concierge', lignes: [
    { nom: 'Arrivée', choix: ['Hier, à huit heures du soir', 'Hier, à midi', 'Demain matin'], bon: 1, non: 'CON: Monsieur confond avec monsieur. L\'autre est arrivé le premier.' },
    { nom: 'Pointure', choix: ['41', '42', '44, à cause du voyage'], bon: 1, non: 'CON: Nos souliers disent autre chose, monsieur. Ils le disent sous la semelle.' },
    { nom: 'Vue demandée', choix: ['La mer, si elle est calme', 'Le lac de Côme', 'L\'Etna, avec de la fumée'], bon: 2, non: 'CON: Cette vue-là est dans une autre pièce, monsieur. La 23 regarde un volcan.' },
    { nom: 'À éloigner de sa table', choix: ['Les courants d\'air', 'Les serpents', 'Les critiques'], bon: 1, non: 'CON: Ce n\'est pas ce qui l\'a fait monter sur une chaise, monsieur. La baronne en rit encore.' },
  ] });
  if (!ok) return D('CON: Je garde l\'encre au chaud, monsieur.');
  await D(`Il reste la signature.
CON: Monsieur signe toujours avec un petit fouet sous le nom.
J'imite un homme qui imite ma signature. Je me rate beaucoup moins bien que lui.
*sfx tampon
*give hot_ordre
CON: Accordé. Voici la clé. Que monsieur dise au monsieur gris de descendre les bagages lui-même. Le personnel est à la messe.
La messe est à six heures.
CON: Le personnel est très pieux, monsieur.
*pts hot_ordre 10`);
}
async function hotRuse() {
  await D(`*sfx grille
*geste SBI 5 1
*sfx bois
*bouge chaise 34 -26 130
*bouge chaise 58 0 130
*walk 1330 920 l
Le deuxième. Un tapis rouge, une double porte. L'homme en gris se lève si vite que sa chaise l'accompagne.
*vers SBI 1010 915
SBI: Monsieur Jones ! Vous étiez sorti ?
J'ai pris l'air.
SBI: Vous n'avez pas le droit de prendre l'air avant dix heures ce soir.
*wait 400
SBI: Et votre moustache ?`);
  for (; ;) {
    const i = await choose(['Elle est chez le cireur.', 'Quelle moustache ?', 'Le vrai Jones n\'en porte pas. Je progresse.']); if (i === 2) break;
    await D(i ? `SBI: Celle de sous votre nez. Elle était là hier. J'ai l'œil.
*vers SBI 1160 915
Il se penche. Il a surtout l'haleine. Il faut lui expliquer mon nez.` : `SBI: Avec le soulier ?
Il réfléchit. C'est long, et ça lui fait plisser les oreilles.
SBI: Non. On cire le cuir. Pas les poils.
C'est un homme de principes. Donnons-lui une raison professionnelle.`);
  }
  await D(`SBI: ... C'est vrai. Chez le vrai, il n'y a rien.
*vers SBI 985 915
Il recule d'un pas, il ferme un œil.
SBI: C'est très ressemblant. Avant, on voyait bien que vous étiez quelqu'un d'autre.
Merci. J'ai travaillé le regard.
SBI: Oui. On dirait qu'il vous est arrivé des malheurs.
*vers SBI 1150 915
*pose reach
*sfx papier
SBI: « Désire descendre au 17, avec ses bagages. » Au 17 ? Ça porte malheur.
Raison de plus pour y mettre les bagages en premier.
SBI: Toutes les caisses ?
Toutes. Celle du fond est lourde. Pliez les genoux.
*wait 400
SBI: Il faut que je téléphone.
Un dimanche. À cinq heures vingt. Pour demander si vous avez le droit de porter une caisse.
*wait 600
*sort SBI porte
*wait 300
*sfx coup
*wait 300
*set hot_caisse
*entre SBI 1240 920 r porte
*walk 1500 905 r
Il porte la caisse. Je lui tiens la grille.
*vers SBI 1712 866
*met SBI 1712 866 l
SBI: Le 17, c'est bien au premier ?
Au bout du couloir. Vous ne pouvez pas rater la porte.
*sfx grille
*noir
*sfx mecanisme
${F.hot_porte17 ? 'Elle est peinte comme le mur, avec des orangers. Une fois entré, il lui faudra bien une demi-heure pour la retrouver.' : 'Hier soir, j\'ai mis dix minutes à la retrouver. Elle est peinte comme le mur, avec des orangers.'}`); vanish('_SBI'); F.hot_caisse = 0;
  await D(`*jour
*walk 940 895 b
*pose mur
*sfx verrou
*ouvre porte
La clé tourne. Je suis chez moi.
*lose hot_ordre
*set hot_dedans
*pts hot_suite 20`);
}
/* ---- voie de l'équipe ---- */
async function hotEquipe() {
  if (!hotPret()) return D('LEI: Gardez-la au chaud. Il nous manque encore un morceau de l\'histoire.');
  if (!F.hot_eq1) { F.hot_eq1 = 1; await D(`LEI: Qu'est-ce que c'est ?
Norma.
LEI: Vous la tenez à bout de bras.
Elle est longue.
LEI: Le sac, Jones. Vous tenez le sac à bout de bras.
*vers LEI 1535 866
Elle a pris l'air fatigué de quelqu'un qu'on ne regarde jamais. Elle a mis quatre secondes.
LEI: J'ai traversé trois ministères avec une pile de draps. Personne ne demande où va une pile de draps.
Et moi ?
*wait 400
LEI: Il n'y a qu'un chariot.
Et Norma ?
*wait 400
LEI: Il n'y a qu'un chariot.`); }
  await D(`CON: Si je puis me permettre, mademoiselle Voïla. L'ascenseur de service grince, et le monsieur du deuxième l'écoute. Il téléphone au moindre bruit.
CON: Mais il a un contrepoids. À deux cents kilos, juste, il ne fait aucun bruit. À deux cent un, il réveille le marquis.`);
  const ok = await essai('balance', { titre: 'Deux cents kilos de silence', aide: 'Deux cents kilos juste. Leïla, le chariot, Norma et moi, nous montons forcément.', objet: 'le contrepoids', cible: 200, poids: [{ nom: 'Indy', p: 83 }, { nom: 'Leïla', p: 55 }, { nom: 'le chariot', p: 37 }, { nom: 'Norma', p: 1 }, { nom: 'les draps', p: 15 }, { nom: 'les serviettes', p: 9 }, { nom: 'la cuvette', p: 11 }, { nom: 'le plumeau', p: 2 }] });
  if (!ok) return D('*sfx grille\nL\'ascenseur pousse un cri de mouette. Là-haut, une chaise bouge. On décharge, et on recommence.');
  await D('*walk 1715 900 l\n*pose crouch\n*wait 300\n*noir'); F.hot_chariot = 1; lose('hot_sac'); await D(`Je me couche en chien de fusil sous les draps. Le sac est contre mon genou. Le cordon est serré.
*wait 400
Le cordon était serré.
*sfx mecanisme
Deuxième étage. Pas un grincement. Quelque chose de frais remonte le long de ma manche, sans se presser.`);
  hotPalier(); G.hero.cache = 1; await go('pal_palier', [1480, 905, 'l']); await D(`*sfx grille
*vers LEI 1500 905
Je n'ai pas le droit de crier. Je n'ai pas le droit de bouger. Il faut qu'elle s'endorme.`);
  for (; ;) {
    const i = await choose(['Réciter les dynasties égyptiennes.', 'Fredonner « Casta diva », tout bas.', 'Retenir ma respiration.']); if (i === 1) break;
    await D(i ? `Je ne respire plus. Elle, si. Elle s'arrête sur ma gorge pour voir ce qui se passe.
La baronne m'a dit comment elle la calme.` : `« Narmer, Aha, Djer... » Au roi Djer, elle s'enroule autour de mon poignet. Il s'est fait enterrer avec trois cents serviteurs. Lui non plus n'aimait pas être seul.
La baronne m'a parlé d'une autre berceuse.`);
  }
  await D(`Mmm mmm, mmm mmm. Elle ralentit. Elle pose la tête sur mon col. Je ne chante pas si mal.
*vers LEI 1420 905
SBI: Halte. C'est quoi, ce bruit ?
*vers SBI 1010 915
LEI: La roue.
SBI: Elle chante.
LEI: Elle grince en fa. Ouvrez, je suis en retard.
SBI: Les draps, c'est le mardi.
LEI: Alors gardez les sales. Le monsieur a eu un accident dans son lit. Vous préférez vous en occuper ?
*wait 500
*sfx porte
*ouvre porte
SBI: ... Passez.
*gros 1230 800 1.5 500
*vers SBI 1115 915
*geste SBI 2 3
*set hot_norma
Une main soulève le drap du dessus. Une main grise, avec une bague. Elle tombe sur Norma.
*wait 500
SBI: Il y a...
LEI: Oui. Elle est comprise dans le service.`); hotIndyPret(); await D(`*large
*geste SBI 5 1
*sfx coup
*shake 8
*music poursuite
FJO: C'EST QUOI ? C'est quoi ? Ce n'est pas un vrai ? Dites-moi que c'est un accessoire !
*sort SBI service vite`); await hotLeve(); await D(`Je sors des draps. Mon double est debout sur l'armoire, avec une chaussure. L'homme en gris est déjà dans l'escalier. J'entends les marches, puis moins de marches, puis le dernier palier d'un seul coup.
FJO: Vous n'avez pas peur ?
*wait 300
Si. Descendez, qu'on ait peur ensemble.
*music mystere`); const part = hx(HEADLESS ? 0 : 900).then(() => vers('LEI', 1780, 905)); await D(`LEI: Je ramène cette dame à sa table. Et je m'assieds en bas de l'escalier avec le plumeau, au cas où quelqu'un remonterait.
*walk 940 900 b`); await part; await D(`*noir
*set hot_dedans
*set hot_eqfait
*pts hot_suite 20`); F.hot_norma = 0; G.hero.cache = 0;
  await go('pal_suite', 'def');
}

/* ================= LA SALLE À MANGER ================= */
R('pal_diner', {
  ch: 6, name: 'La salle à manger', bg: 'bg_pal_diner', amb: 'hotel', music: 'emotion', sc: [752, 582, 1040, 811],
  walk: [[120, 815], [560, 752], [625, 766], [1310, 766], [1430, 752], [1890, 752], [1890, 1040], [120, 1040]],
  obs: [pave(1380, 862, 1650, 900)],
  fg: [{ z: 2000, p: [[0, 0], [90, 0], [80, 300], [40, 420], [70, 720], [0, 735]] }],
  entry: { def: [150, 910, 'r'], pal_hotel: [150, 910, 'r'] },
  sol(c) {
    // Le jour du hall passe sous le velours. Le rai se resserre quand la porte claque.
    const fin = F.hot_rideau, largeur = fin ? 18 : 73;
    c.save(); c.globalCompositeOperation = 'screen';
    const rai = c.createLinearGradient(21,726,fin ? 349 : 793,883);
    rai.addColorStop(0, '#fff8cf'); rai.addColorStop(.31, fin ? '#ffd28b55' : '#ffde9a9a'); rai.addColorStop(1, '#ffc46a00');
    c.fillStyle = rai; c.beginPath(); c.moveTo(0,736); c.lineTo(90,724);
    c.lineTo(898,820); c.lineTo(792,830 + largeur * 2); c.closePath(); c.fill();
    c.shadowBlur = 14; c.shadowColor = '#ffe4a9'; c.fillStyle = '#fff3c9';
    c.beginPath(); c.moveTo(0,736); c.lineTo(86,723); c.lineTo(74,731); c.lineTo(0,743); c.fill();
    c.restore();
  },
  first: `*sfx feu
*sfx step
J'écarte un rideau de velours. Dans mon dos, le garçon d'étage traverse encore le hall.
Ici, il est neuf heures du soir. Dans le couloir, il était cinq heures et quart.
HBA: La porte, jeune homme. Vous faites entrer le matin.
*sfx porte_bois_ferme
*set hot_rideau`,
  props: {
    baronne: { img: 'pr_hot_baronne', x: 1515, y: 898, h: 455, n: 'la baronne', at: [1260, 915, 'r'], talk: () => hotBaronne(), look: tour('Une très vieille dame en dentelle noire, dans un fauteuil à roues. Un éventail, deux yeux. Les yeux ont trente ans de moins que l\'éventail.', 'Elle a un sac à ouvrage sur les genoux. De temps en temps, l\'ouvrage se déplace tout seul.\n*set hot_vusac'), pensee: 'Parler à la baronne > Reparler à la baronne|Observer la baronne', on: {
      hot_journal: 'HBA: Le journal de demain ? Je n\'en suis qu\'à mars 1911, jeune homme.', hot_soulier: 'HBA: L\'autre avait les mêmes. Les deux. Il me les a montrés plusieurs fois.', hot_cliche: 'HBA: On voit mon éventail, là, dans le coin. Ils m\'avaient juré que non. Je suis flattée.', hot_lettre: 'HBA: Un billet au citron ! De mon temps, on brûlait la moitié de nos lettres d\'amour rien qu\'en les lisant.', hot_sac: 'HBA: Gardez-la encore un peu. Elle vous aime bien. Elle ne mord que les gens qui chantent faux.', '*': 'HBA: C\'est charmant. Remportez-le.' } },
  },
  hs: {
    rideaux: { n: 'les rideaux', p: [[0, 0], [170, 0], [110, 300], [95, 700], [0, 735]], look: 'Du velours rouge, tiré sur la porte du hall. De ce côté-ci, on ne laisse passer ni le jour, ni l\'heure.' },
    sortie: { n: 'la porte du hall', p: [[0, 330], [104, 330], [95, 700], [118, 740], [118, 935], [0, 935]], at: [170, 900, 'l'], exit: 'pal_hotel', son: 'porte', look: 'Derrière le rideau, il y a une porte, un hall et un dimanche matin.', pensee: 'Retourner au matin|Regarder la porte' },
    fenetre: { n: 'la grande fenêtre', p: [[185, 90], [520, 90], [530, 690], [150, 700]], at: [380, 800, 'b'], look: () => D(F.hot_photo && !F.hot_decor ? 'Un cyprès. Un lac. Des hortensias en pot. J\'ai déjà vu cette vue. Je l\'ai même dans ma sacoche.' : !F.hot_vuelac ? `Des cyprès, un lac, des villas éclairées. Il y a cinq minutes, il faisait jour, et il y avait la mer.
*set hot_vuelac` : 'Le lac de Côme, vu de Palerme. Par temps clair, et avec un bon peintre.'), use: () => hotLac(), open: 'HBA: N\'ouvrez pas. Derrière, c\'est la blanchisserie.', on: { hot_journal: () => hotLac(), hot_cliche: 'Le tirage, la fenêtre. On pourrait accrocher l\'un à la place de l\'autre.', '*': 'La fenêtre n\'en veut pas. Elle est peinte.' }, pensee: { use: 'Comparer avec la photographie', open: 'Ouvrir la fenêtre', look: 'Admirer la vue' } },
    lune: { n: 'la lune', r: [205, 165, 95, 70], at: [380, 800, 'b'], look: tour('Une demi-lune. Hier soir, c\'était exactement ça. Ce soir, elle aura grossi. Celle-ci, non.', 'HBA: Mon mari l\'a choisie. Il disait qu\'une pleine lune, ça ne laisse plus rien à espérer.'), use: 'Je frotte la lune avec le pouce. Elle déteint. J\'ai un peu de lune sur le pouce.\n*set hot_vuelac', pensee: { use: 'Toucher la lune', look: 'Regarder la lune > Regarder encore la lune' } },
    hortensias: { n: 'les hortensias', p: [[75, 350], [200, 350], [265, 420], [130, 460]], look: 'Roses, ronds, sans une feuille morte depuis quarante ans. Je connais des jardiniers qui auraient fini comme peintres, si on leur avait dit.' },
    chaise: { n: 'la chaise du baron', p: [[610, 395], [710, 395], [735, 600], [690, 740], [620, 725]], at: [660, 830, 'b'], look: 'Le coussin est neuf. Personne ne s\'est assis là. Sauf hier soir, et elle ne le lui a pas encore pardonné.', use: 'HBA: Pas celle-là. Il va revenir.', pensee: { use: 'M\'asseoir à table', look: 'Regarder la chaise vide' } },
    table: { n: 'la table', p: [[750, 495], [1170, 495], [1180, 690], [1090, 735], [830, 735], [740, 690]], look: 'Deux couverts, une nappe à fleurs de lys. L\'assiette de gauche a servi. Celle de droite brille.' },
    lys: { n: 'les lys', p: [[865, 300], [1015, 310], [1000, 400], [960, 490], [920, 490], [875, 400]], look: 'Des lys frais. Quelqu\'un les change chaque matin. Il doit être le seul, ici, à savoir quand c\'est.' },
    verres: { n: 'les verres', r: [865, 430, 180, 65], look: 'Des traces de cire à moustache sur le bord du premier. Mon sosie boit avec soin et laisse des preuves.' },
    fresque: { n: 'les lys peints', p: [[830, 60], [1130, 60], [1130, 330], [1030, 300], [830, 330]], look: 'Du liberty sicilien, vers 1905. Les vrais lys, sur la table, ont l\'air de poser pour ceux du mur.' },
    vaisselier: { n: 'le vaisselier', r: [1130, 130, 250, 515], at: [1240, 815, 'b'], look: 'Des assiettes debout, comme au théâtre. Au premier rang, une ligne d\'or. Au fond, les ébréchées.', open: async () => { if (connait('menu_massimo')) return D('HBA: Remettez la soupière où elle était. Elle a ses habitudes.'); await D(`*sfx bois
Derrière la soupière, un carton doré, glissé là pour qu'on ne le trouve pas. Ou pour être sûre de le retrouver.
HBA: Ah. Vous avez de longs bras.
HBA: Lisez le dos. Le seul nom, c'est lui. J'avais trente ans, on me disait finie, et on jouait Falstaff.`); await trouve('menu_massimo'); }, pensee: { open: 'Regarder derrière la soupière', look: 'Regarder la vaisselle' } },
    applique: { n: 'l\'applique', r: [1425, 145, 100, 170], look: 'Une fleur de verre jaune. Dans cette pièce, tout ce qui éclaire est une fleur, et tout ce qui est une fleur est peint.' },
    glace: { n: 'le grand miroir', p: [[1570, 0], [1790, 0], [1800, 250], [1760, 300], [1590, 290], [1560, 220]], at: [1480, 830, 'b'], look: () => D(`${!F.hot_glace ? 'Depuis la porte du hall, on ne voit pas la table. On voit ce miroir. Et dedans, la table, à l\'envers.' : 'Mon reflet porte la sacoche de l\'autre côté. La montre aussi. On passe devant, on croit voir quelqu\'un.'}
*set hot_glace`), pensee: 'Regarder dans le miroir > Regarder mieux dans le miroir' },
    cheminee: { n: 'la cheminée', p: [[1420, 290], [1920, 290], [1920, 690], [1410, 690]], at: [1690, 800, 'b'], look: 'Un grand feu, le 25 juin. La vieille dame a une couverture sur les genoux. Moi, j\'ai déjà trop de ma chemise.', use: () => has('hot_lettre') && F.hot_citron ? hotChauffe() : D('Je me chauffe les mains. Elles protestent. Il fait déjà vingt-six degrés dehors.'), on: { hot_lettre: () => hotChauffe(), hot_lettre2: 'Elle est cuite. Encore une minute, et je n\'aurai plus de rendez-vous.', hot_journal: 'Brûler demain ? J\'y pense. Mais ils en ont d\'autres, et je veux d\'abord savoir où ils se sont trompés.', hot_cliche: 'C\'est ma seule preuve. Je ne la chauffe pas.', hot_soulier: 'Un soulier au feu. Même pour un cow-boy, ce serait un dimanche triste.', hot_sac: 'HBA: Pas trop près. Elle digère.', '*': 'Ça brûlerait très bien. Je préfère m\'en servir.' }, pensee: { use: 'Me servir du feu', look: 'Regarder le feu de juin' } },
  },
});
async function hotLac() {
  if (!has('hot_journal')) return D('Il me manque de quoi comparer.');
  if (F.hot_decor) return D('Même cyprès, même lune, même coulure sous le balcon de gauche. Je ne m\'en lasse pas.');
  F.hot_photo = 1; F.hot_article = 1; await D(`*sfx papier
Je tiens le journal à côté de la vitre. Même cyprès. Même demi-lune. Même coulure de peinture, sous le balcon de gauche.
Sur la photographie, j'emporte une caisse devant cette fenêtre-ci. L'article dit : « suite 23 ».
*wait 300
HBA: C'était hier, vers trois heures. Un éclair, une fumée, et vous, très raide. On m'a priée de sortir du champ. À mon âge, on ne sait pas si c'est un compliment.
Ils ont photographié ce soir hier après-midi.
HBA: Dit comme cela, jeune homme, vous devriez vous asseoir.
À Lisbonne, ils s'étaient trompés de lune. Ici, ils se sont trompés de lac. Ils ne regardent jamais par la fenêtre.
*set hot_decor
*pts hot_decor 10`);
}
async function hotChauffe() {
  lose('hot_lettre'); F.hot_lu = 1; give('hot_lettre2'); await D(`*pose crouch
*sfx feu
Je promène la feuille au-dessus des braises. Rien. Puis une virgule. Puis tout arrive d'un coup, en brun, comme une photographie qui se souvient.
« Professeur. Dimanche, première messe, sur les toits. Apportez le talon. Un paladin. »
HBA: Une dame ?
Un chevalier.
HBA: Ah. À mon époque, ils passaient par l'escalier.
*pts hot_lu 10`);
}
async function hotBaronne() {
  await tree('hot_bar', [
    { q: 'Vous dînez à cette heure-ci ?', a: `HBA: Je n'ai pas fini. J'ai commencé le 4 mars 1911.
*wait 300
HBA: Nous étions entre le poisson et la glace. Mon mari s'est levé. Il a dit : « Je vais voir à l'office ce qu'ils font. » On ne quitte pas la table pendant qu'un homme se renseigne.
*wait 500
Il y a peut-être du monde à l'office.
HBA: C'est ce que je me dis. Le personnel a tellement baissé.` },
    { q: 'Nous avons dîné ensemble, hier soir ?', a: `HBA: À neuf heures. Vous avez mangé pour quatre et parlé pour six. Vous m'avez baisé la main deux fois. La seconde, c'était pour regarder la bague.
Et ma moustache ?
HBA: Très douce. Du poil de chat, collé au miel, je crois bien.
Il faut avoir l'esprit tordu, pour en arriver là.
*wait 300
Je n'ai pas de moustache.
HBA: Voilà ! Je me disais bien que vous aviez maigri du haut.
HBA: Et vous êtes monté sur la chaise en voyant mon sac. Un homme de votre carrure, pour une couleuvre.
*wait 500
Une quoi ?
*set hot_t2
*set hot_vusac
*pts hot_t2 3` },
    { q: 'Qu\'y a-t-il dans votre sac ?', if: () => F.hot_vusac, a: `HBA: Norma. Elle est verte, elle a onze ans, et elle n'a mordu qu'un seul homme. C'était un critique.
J'ai reculé de deux mètres. Je ne me rappelle pas l'avoir décidé.
HBA: Quand elle s'inquiète, je lui fredonne « Casta diva ». Elle n'a pas d'oreilles, la pauvre. Elle écoute avec le ventre.
HBA: C'est encore la meilleure façon d'écouter Bellini.
*set hot_norma` },
    { q: 'Pourquoi un lac ?', if: () => F.hot_vuelac || F.hot_decor, a: `HBA: Côme, premier quartier. C'était pour nos noces. Mon mari a fait venir un décorateur du Teatro Massimo. Il a peint trois semaines, et il est tombé amoureux de la cuisinière.
HBA: Après, tout l'hôtel a voulu la sienne. On m'a pris mon lac, jeune homme. On en a fait un commerce.` },
    { q: 'Le Teatro Massimo, vous y allez encore ?', a: `HBA: J'y étais le premier soir. Je n'ai plus manqué une saison, jusqu'au dessert.
HBA: On me dit qu'il y a un ténor, en ce moment. La voix d'un ange. Le concierge m'a apporté un disque. Je l'ai arrêté au bout d'une minute.
Il chantait mal ?
HBA: Il ne respirait pas. Les anges respirent, jeune homme. J'en ai épousé un.
*pts hot_tenor 3` },
    { q: 'Vous me prêteriez Norma ?', if: () => voie('equipe') && hotPret() && !has('hot_sac') && !F.hot_dedans && !F.hot_chariot, keep: 1, a: () => hotNorma() },
    { q: 'Bonne fin de repas, baronne.', end: 1 },
  ]);
}
async function hotNorma() {
  await D(`HBA: Vous ? Vous êtes blanc comme la nappe.
C'est pour rendre service à quelqu'un d'autre. Il en a encore plus peur que moi.
HBA: Alors c'est différent. Mais je ne la prête pas à un homme qu'elle n'a pas senti. Tendez la main.
*wait 500
La main ?`);
  for (; ;) {
    const i = await choose(['Tendre la main.', 'Proposer mon chapeau.', 'Proposer l\'autre main.']); if (i === 0) break;
    await D(i === 1 ? 'HBA: Elle connaît les chapeaux. Le baron en avait un.\n*wait 300\nHBA: La main, jeune homme.' : 'HBA: Elle n\'est pas droitière.\nJ\'ai épuisé mes mains.');
  }
  await D(`*pose reach
Je tends la main. Je regarde le plafond. Il est très bien peint. Il y a quatorze lys. Il y a quelque chose sur mes doigts.
*wait 700
HBA: Vous voyez. Elle vous trouve tiède.
Je confirme.
*sfx tic
*give hot_sac
HBA: Rapportez-la avant la glace.${F.hot_norma ? '' : ' Si elle s\'agite, fredonnez-lui « Casta diva ». Elle n\'a pas d\'oreilles, elle écoute avec le ventre.'} Et ne la laissez pas parler politique avec le concierge.
*pts hot_norma2 5`);
}

/* ================= LES TOITS ================= */
/* le monsieur au carnet : 0 il attend, 1 il parle, 2 il lit ou il écrit, 3 il touche son chapeau. HOTMO : largeur et hauteur de chaque dessin */
const HOTMO = [[125, 470], [175, 471], [144, 466], [151, 468]];
const hotCarnet = () => { const t = G.talk ? G.talk.text || '' : ''; return /soulève son chapeau/.test(t) ? 3 : /note|sujet|Je lis|igne quarante|carnet et me|enroule le film/.test(t) ? 2 : G.talk && G.talk.code === 'HMO' ? 1 : 0; };
R('pal_toits', {
  ch: 6, name: 'Les toits', bg: 'bg_pal_toits', amb: 'toits', music: 'palerme', sc: [830, 330, 1040, 520],
  walk: [[640, 905], [700, 858], [1230, 842], [1690, 842], [2330, 845], [2400, 875], [2730, 880], [2730, 1040], [330, 1040], [260, 960]],
  obs: [pave(1085, 876, 1300, 908)],
  fg: [{ z: 2000, p: [[0, 0], [330, 0], [140, 50], [90, 120], [75, 560], [85, 700], [180, 740], [150, 860], [285, 960], [275, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 0], [2745, 0], [2770, 110], [2760, 1080], [2858, 1080]] }],
  entry: { def: [2540, 930, 'l'], pal_hotel: [2540, 930, 'l'], pal_chambre: [610, 938, 'r'], pal_suite: [1520, 900, 'f'] },
  first: `*sfx coq
Palerme, vue d'en haut. Des coupoles rouges, des clochers, du linge. Les Arabes ont bâti, les Normands ont mis une croix dessus, et tout le monde fait sécher ses tomates.
Le soleil sort de la mer. C'est la première vue de la journée que je ne peux pas gratter avec l'ongle.`,
  enter: async () => { if (F.hot_messe && !F.hot_bobine) await hotFin(); },
  actors: { nin: { c: 'NIN', x: 1360, y: 888, if: () => F.hot_messe, manies: [7], pose: () => F.hot_ganelon ? 6 : null, talk: () => F.hot_bobine ? 0 : hotFin(), look: 'Nino.', pensee: 'Parler à Nino|Regarder Nino' } },
  props: {
    trous: { img: 'pr_hot_trous', x: 916, y: 376, h: 12, z: 2, ombre: 0, if: () => !F.hot_drap },
    drapfond: { img: 'pr_hot_drapfond', x: 938, y: 526, h: 256, z: 1.2, ombre: 0, if: () => F.hot_drap },
    monsieur: { get img() { return 'pj_monsieur_' + hotCarnet(); }, get x() { return 906 + HOTMO[hotCarnet()][0] * .28; }, y: 611, get h() { return HOTMO[hotCarnet()][1] * .56; }, z: 1.4, ombre: 0, clip: [[870, 280], [1120, 280], [1120, 521.5], [870, 521.5]], if: () => F.hot_drap === 1 },
    draptire: { img: 'pr_hot_draptire', x: 892, y: 517, h: 211, z: 1.6, ombre: 0, if: () => F.hot_drap },
    monsieur2: { get img() { return 'pj_monsieur_' + hotCarnet(); }, get x() { return 795 + HOTMO[hotCarnet()][0] * .5 * depthH(936, ROOMS.pal_toits) * .97 / 471; }, y: 936, get h() { return HOTMO[hotCarnet()][1] * depthH(936, ROOMS.pal_toits) * .97 / 471; }, ombre: 1, if: () => F.hot_drap === 2 },
    pantin: { img: 'pr_hot_pantin', x: 1192, y: 906, h: 220, n: 'le paladin démonté', at: [1400, 930, 'l'], look: tour('Un paladin de théâtre, couché sur une caisse, un bras en moins et le casque de travers. Des tournevis d\'horloger, une loupe sur un pied. Quelqu\'un répare Roland.', 'Les outils sont encore tièdes. Celui qui travaille ici va revenir.'), take: 'Je ne vole rien. Pas avant dix heures ce soir.', on: { hot_soulier: () => D(F.hot_lu ? 'Les outils sont là, la loupe aussi. Mais le rendez-vous est à la première messe, et je veux voir la tête du paladin.' : 'De petits tournevis. De petites vis sous le talon. Ce serait poli de demander d\'abord. Ce serait aussi plus instructif.'), hot_lettre2: '« Un paladin. » J\'en ai un en morceaux sous les yeux. Il doit avoir un remplaçant.', '*': 'Il lui manque un bras pour le prendre, et c\'était le bon.' }, pensee: { take: 'Emprunter un tournevis', look: 'Examiner le chevalier en morceaux' } },
  },
  hs: {
    pigeonnier: { n: 'le pigeonnier', p: [[95, 320], [450, 145], [610, 370], [540, 400], [540, 640], [340, 700], [340, 870], [200, 870], [200, 460]], at: [650, 930, 'l'], look: tour('Des pigeons voyageurs, derrière leurs grilles. Ils ont vu partir tous les messages de la ville, et ils n\'en ont jamais lu un.', 'Chaque case a un nom peint : Trapani, Messine, Naples, Tunis. La case Berlin est neuve. Elle est vide, ils n\'ont pas dû trouver de volontaire.'), use: 'Je leur demande s\'ils ont vu quelqu\'un, hier soir, à neuf heures. Ils dormaient tous. Ça fait un point commun.\n*sfx oiseaux', pensee: { use: 'Interroger les pigeons', look: 'Regarder le pigeonnier > Lire les noms des cases' } },
    linge: { n: 'le linge', p: [[680, 280], [840, 270], [820, 510], [700, 480]], look: 'Un drap du Grand Hôtel. On l\'a mis là où les clients ne regardent pas. C\'est la seule vraie vue de la maison.' },
    drap: { n: 'le drap du milieu', p: [[865, 310], [970, 310], [965, 460], [868, 455]], at: [915, 900, 'b'], look: tour('Deux petits trous ronds dans le drap, côte à côte. Les mites de Palerme travaillent par paires.', 'Je suis presque sûr que les trous étaient plus à gauche.'), use: 'HMO: Le sujet touche le linge.\n*wait 300\nJe repose le drap. On a tous besoin d\'un endroit à soi.', pensee: { use: 'Soulever le drap', look: 'Regarder les deux trous > Regarder encore les deux trous' } },
    tomates: { n: 'les tomates', p: [[620, 530], [1090, 530], [1090, 620], [560, 625]], at: [820, 900, 'b'], look: 'Des tomates ouvertes en deux, étalées sur des claies. Trois jours de soleil, et il en reste une cuillerée, noire et sévère. C\'est aussi comme ça qu\'on fait des grand-mères.', use: 'J\'en goûte une moitié. L\'autre moitié a l\'air de s\'y attendre.', pensee: { use: 'Goûter', look: 'Regarder sécher les tomates' } },
    treille: { n: 'la treille', p: [[590, 60], [900, 100], [1200, 170], [1160, 230], [1150, 610], [1100, 610], [1100, 220], [600, 210]], look: 'Une vigne qui a poussé dans un pot, au-dessus du troisième étage. Elle n\'a jamais vu la terre. On lui en a parlé.' },
    cathedrale: { n: 'la cathédrale', p: [[1205, 340], [1230, 200], [1380, 190], [1540, 270], [1540, 380], [1210, 390]], look: 'Elle a été temple, église, mosquée, puis encore église. Il y a un verset du Coran gravé sur une colonne du porche. Personne n\'a jamais eu le cœur de l\'effacer.' },
    mont: { n: 'le mont Pellegrino', p: [[1420, 350], [1640, 240], [1800, 200], [2060, 270], [2320, 345], [1900, 350], [1600, 340]], look: 'Goethe l\'a appelé le plus beau promontoire du monde. Il sortait de quatre jours de mal de mer. N\'importe quel rocher lui aurait plu.' },
    coupoles: { n: 'les coupoles rouges', p: [[1640, 540], [1730, 330], [1870, 280], [1990, 340], [2100, 540], [2100, 620], [1640, 620]], look: 'Saint-Jean-des-Ermites. Un roi normand, des maçons arabes, des moines latins. Le chantier s\'est fait dans trois langues, et la voûte tient toujours.' },
    soleil: { n: 'le soleil', r: [2130, 210, 150, 220], look: 'Cinq heures du matin, le 25 juin. Il monte de la mer. Lui, personne ne l\'a annoncé dans le journal, et il est venu quand même.' },
    rambarde: { n: 'la rambarde', p: [[1340, 650], [1690, 650], [1690, 800], [1340, 800]], at: [1510, 868, 'b'], near: 1, look: () => D(!F.hot_toile ? `Une grille de fer, et la ruelle dessous. Trois étages de linge.
De l'autre côté, un balcon. Et au-dessus du balcon, l'envers d'un grand tableau : du jute, des tasseaux, et au pinceau, « ETNA, HAUT ».
*wait 300
La suite 23. J'ai devant moi le dos du volcan.
*set hot_toile` : 'Six mètres de vide, un balcon, un volcan en toile. La rambarde est scellée au plomb. Elle tiendrait un homme. Elle en tiendrait même deux, s\'ils s\'entendaient bien.'), use: () => hotRambarde(), on: { fouet: () => hotRambarde(1), '*': 'Trois étages plus bas, quelqu\'un le recevrait sur la tête, et il aurait raison de se plaindre.' }, pensee: { use: 'Me pencher sur la ruelle', look: 'Regarder par-dessus la rambarde' } },
    muret: { n: 'le muret', p: [[1810, 640], [2335, 640], [2335, 835], [1810, 835]], look: 'Des noms gravés dans l\'enduit, des cœurs, des dates. « Nino et Turi, 1928. » Deux petites mains, à côté.' },
    figuier: { n: 'le figuier de Barbarie', p: [[0, 700], [100, 690], [180, 760], [280, 960], [270, 1080], [0, 1080]], look: 'Il pique, il ne demande rien, et il donne des fruits que tout le monde vient lui prendre. Je le comprends assez bien.' },
    fleurs: { n: 'les fleurs de l\'escalier', p: [[2480, 0], [2690, 0], [2620, 140], [2580, 300], [2560, 420], [2490, 420], [2530, 150]], look: 'Du bougainvillier. Il a fait trois étages par la façade. C\'est aussi mon intention, dans l\'autre sens.' },
    escalier: { n: 'la porte verte', p: [[2640, 120], [2760, 120], [2760, 460], [2770, 860], [2400, 855], [2620, 470]], at: [2580, 915, 'b'], exit: () => F.hot_messe && !F.hot_bobine ? null : 'pal_hotel', son: 'porte', look: 'Neuf marches, une porte verte, et l\'ascenseur derrière.', pensee: 'Redescendre dans le hall|Regarder la porte verte' },
    echelle: { n: 'l\'échelle de ma chambre', r: [345, 768, 175, 124], at: [575, 940, 'l'], exit: () => F.hot_messe && !F.hot_bobine ? null : 'pal_chambre', son: 'metal', look: 'Au pied du pigeonnier, une trappe dans le carrelage, et le haut de l\'échelle de fer. Elle descend droit sur mon balcon.', pensee: 'Redescendre dans ma chambre|Regarder l\'échelle' },
  },
});
async function hotRambarde(fouet) {
  F.hot_toile = 1;
  if (F.hot_dedans) return D(voie('action') ? 'D\'ici, on voit très bien le trou. Il a ma forme. Le chapeau est même assez réussi.' : 'Le volcan est toujours là. De dos, il a l\'air fatigué.');
  if (!voie('action')) return D(fouet ? 'Je passe le fouet autour du fer. Je regarde en bas. Trois étages. Il y a sûrement une porte, dans cet hôtel, et un moyen de se la faire ouvrir.' : 'Je me penche. La ruelle se penche aussi. Il y a sûrement plus simple.');
  if (!F.hot_temoins) return D('Je pourrais descendre sur ce balcon. Mais je ne sais pas encore qui dort derrière, ni combien. Finissons-en d\'abord avec les cinq professeurs Jones.');
  if (!hotPret()) return D(!has('hot_soulier') ? 'Avant de rendre visite à un homme qui n\'a qu\'un soulier, je devrais lui apporter l\'autre. Il était dans ma chambre.' : 'Avant de tomber chez les gens, je voudrais savoir qui leur écrit au citron.');
  if (!fouet) return D('Six mètres plus bas, un balcon. Je cherche un escalier. Il n\'y en a pas. J\'ai bien une corde à la ceinture, mais elle ne s\'appelle pas comme ça.');
  await hotAction();
}
/* ---- voie de l'action ---- */
async function hotAction() {
  if (!F.hot_course) {
    F.hot_course = 1; await D(`*pose crouch
J'enroule le fouet autour du fer. Un tour, deux tours, un nœud que j'ai appris au Tibet.
SBI: Halt!
*music poursuite
Sur la terrasse d'en face, un homme en gris se lève de son pliant. Puis un second. Ils gardaient le ciel. Je ne les croyais pas si consciencieux.
SBI: C'est lui ! C'est l'autre !
SBI: Lequel des deux ?
*wait 300
Je profite de la question. Je déroule le fouet, et je cours.`);
  } else await D('*music poursuite\nLes deux hommes en gris sont toujours là-haut. Ils discutent encore pour savoir lequel je suis. Je cours.');
  const ok = await essai('course', { titre: 'Par les toits, un peu en avance', theme: 'ruelle', fond: 'bg_course_toits', duree: 26, vitesse: 1.05, graine: 23 });
  if (!ok) return D(`*sfx coup
*shake 12
Une cheminée, un drap, une dame qui étendait le drap. Elle me fait passer par sa cuisine, et elle me remet dans l'escalier avec une tape dans le dos. J'ai mangé une olive.
*music palerme
Ils sont retournés à leurs pliants. On peut recommencer.`);
  await D(`*sfx step
Trois cheminées, une corde à linge, un curé qui répétait son sermon au milieu des pigeons. Les deux hommes en gris ont pris la corde à linge.
*wait 300
« Il s'est enfui par les toits. » Dix-sept heures trop tôt. Je déteste donner raison à la presse.
*walk 1510 862 b
*pose fouet
*wait 250
La rambarde, encore. Cette fois je ne fais pas de nœud. Un tour de cuir, un pas dans le vide.
*sfx fouet
*pose fouet3
*wait 450
*noir
*sfx vent
Deux étages de linge me regardent passer. Il y a un pantalon de carabinier, au troisième.
Le balcon arrive. Le volcan aussi. Quelqu'un l'a tendu un peu trop près.
*sfx coup
*sfx papier
*shake 16
Je suis entré dans l'Etna par le flanc nord. C'est du jute, avec beaucoup de blanc de zinc.
*set hot_dechire
*set hot_dedans
*pts hot_suite 20`);
  await go('pal_suite', 'balcon');
}

/* ================= LA SUITE 23 ================= */
R('pal_suite', {
  ch: 6, name: 'La suite 23', bg: 'bg_pal_suite', amb: 'hotel', music: 'mystere', sc: [695, 480, 1040, 780],
  walk: [[350, 775], [560, 712], [1290, 712], [1500, 700], [1890, 745], [1890, 1040], [140, 1040], [60, 900], [220, 790]],
  obs: [pave(375, 740, 520, 778), pave(1185, 782, 1295, 806)],
  fg: [{ z: 2000, p: [[0, 0], [425, 0], [390, 110], [300, 70], [210, 150], [90, 90], [0, 190]] }, { z: 2000, p: [[1920, 0], [1610, 0], [1720, 80], [1735, 185], [1830, 90], [1920, 180]] }, { z: 2000, p: [[0, 860], [120, 880], [230, 950], [175, 1000], [240, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 850], [1800, 900], [1720, 960], [1760, 1010], [1665, 1080], [1920, 1080]] }],
  entry: { def: [250, 885, 'r'], pal_hotel: [250, 885, 'r'], pal_toits: [1600, 800, 'l'], balcon: [1600, 800, 'l'] },
  first: () => hotEntree(),
  actors: { fjo: { c: 'FJO', img: 'pj_fauxpant', x: 705, y: 862, manies: [6], if: () => F.hot_dedans && !F.hot_parti, talk: () => hotSosie(), look: tour('Moi, à cinq heures du matin, mais en gris et noir, comme sur les photos. Un soulier au pied droit, une pantoufle brune à gauche, une moustache neuve. Il a mon menton. Il s\'en sert mieux.', 'Il répète un geste, pour lui tout seul. C\'est mon geste, quand je remets mon chapeau. Je ne savais pas que je le faisais.'), pensee: 'Me parler > Me reparler|Me regarder', on: {
    hot_journal: () => F.hot_p8 ? D('FJO: Non. Je l\'ai lu une fois. C\'est un texte qu\'on retient.') : hotFinArticle(), hot_soulier: 'FJO: Mon soulier ! Non. Gardez-le. Gardez-le loin de moi, et loin d\'eux.\nIl a caché quelque chose dans son talon, et il se tient comme un homme qui a caché quelque chose dans son talon.', hot_lettre2: 'FJO: « Un paladin. » C\'est un jeune homme, sur les toits. J\'y répète, le soir, pour l\'air. Il m\'a dit qu\'il avait des tournevis. Je n\'ai rien demandé.', hot_cliche: 'FJO: Je suis bien, là-dessus. Un peu coupable, c\'est voulu.', fouet: 'FJO: Attention avec ça. Le mien est en réglisse.', '*': 'FJO: Je ne peux rien accepter. C\'est dans mon contrat, page quatre.' } } },
  props: {
    malle: { img: 'pr_hot_malle', x: 448, y: 778, h: 262, n: 'la grande malle', at: [570, 830, 'l'], look: 'Une malle debout, coins de laiton, des étiquettes de partout. Aucune ne porte de nom. Un fil électrique en sort par le bas. Chez les gens normaux, c\'est une manche de chemise.', open: () => D(!F.hot_parti ? 'FJO: N\'y touchez pas ! C\'est lui !\nDans la malle, sur un petit coussin, un téléphone. Ils l\'emportent avec eux, comme d\'autres un chien.' : '*sfx declic\nLe téléphone. Je décroche. Personne. Mais quelqu\'un écoute, on l\'entend ne rien dire.\nJe raccroche. À ce jeu-là, il est très fort.'), pensee: { open: 'Ouvrir la malle', look: 'Regarder la malle' } },
    photos: { img: 'pr_hot_photos', x: 915, y: 503, h: 118, z: 700, n: 'les photographies', at: [880, 800, 'b'], look: () => D(has('hot_cliche') || F.hot_messe ? 'Il en reste quatre, un peu floues. J\'ai pris la nette.' : `Cinq tirages, pendus à un fil. Un homme, une caisse. Sur le premier, il la traîne. Sur le troisième, il s'arrête derrière elle et il regarde l'objectif, au cas où. Sur le cinquième, il s'en va.
*set hot_vuphotos`), take: () => hotPrendCliche(), pensee: { take: 'Prendre un tirage', look: 'Regarder les photographies' } },
    toile: { img: 'pr_hot_toile', x: 1775, y: 384, h: 244, z: 2, ombre: 0, if: () => F.hot_dechire },
    mannequin: { img: 'pr_hot_mannequin', x: 1412, y: 338, h: 185, n: 'le mannequin', at: [1330, 840, 'b'], look: tour('Un buste de tailleur, un blouson neuf, un chapeau posé sur rien. De loin, à contre-jour, c\'est moi. Hier soir, il a passé une heure avec le concierge. Il paraît qu\'il a beaucoup de tenue.', 'Il lui manque un peu de crin, sur le côté. Il a la même taille que moi. Il ne se tient pas voûté.'), use: () => D(`Je lui mets une tape sur l'épaule. Il me la rend, au retour du balancier.
*sfx bois
Nous n'avons rien à nous dire. Il a tout raconté au concierge.`), pensee: { use: 'Me donner une tape sur l\'épaule', look: 'Regarder mon troisième exemplaire' } },
  },
  hs: {
    armoire: { n: 'l\'armoire', p: [[10, 70], [195, 65], [320, 90], [325, 730], [40, 745]], at: [350, 860, 'l'], exit: () => hotSort(), son: 'bois', look: 'Une armoire sans fond. Derrière les manteaux, il y a le couloir du deuxième. C\'est la porte de service de la suite.', pensee: 'Sortir par l\'armoire|Regarder dans l\'armoire' },
    sismo: { n: 'le sismographe', r: [360, 290, 325, 150], at: [620, 800, 'b'], look: tour('Une plume, un rouleau de papier, une ligne tranquille. Et toutes les nuits, vers onze heures cinquante-sept, un petit tremblement, toujours le même.\nIci, à Palerme, il ne se passe rien à cette heure-là. J\'ai vérifié en dormant.', 'Il écoute quelque chose de très loin. Il a une patience de médecin.'), use: 'Je saute à pieds joints. La plume sursaute. Quelque part, un savant de Catane va téléphoner à un autre savant.', pensee: { use: 'Sauter à côté du sismographe', look: 'Lire le tracé' } },
    tableau: { n: 'le tableau', r: [460, 60, 250, 225], look: 'L\'Etna, à l\'huile, avec un village devant. Encore un volcan. Il y a des gens qui collectionnent les canards.' },
    carte: { n: 'la carte de Sicile', r: [745, 210, 305, 200], at: [840, 800, 'b'], look: tour('Une carte de l\'île. Trois petits trous d\'épingle : Palerme, la côte de Marsala, l\'Etna. On a retiré les épingles. On a oublié les trous.\n*set hot_carte_trous', 'La carte vient de l\'Institut militaire. Elle porte la mention « Exemplaire unique ». Il y en avait une autre dans le bureau du concierge.') },
    coupe: { n: 'la coupe géologique', r: [1115, 205, 195, 180], look: 'Des couches jaunes, rouges, bleues. Du calcaire, de l\'argile, de la lave. Et au crayon, au milieu de la montagne, un petit carré, avec un point d\'interrogation.' },
    relief: { n: 'le plan-relief', p: [[550, 520], [690, 400], [1140, 390], [1285, 500], [1240, 560], [600, 560]], at: [780, 800, 'b'], look: tour('La Sicile en plâtre, trois mètres de long. Quelqu\'un a mis une vraie cendre sur l\'Etna. J\'y passe le doigt : elle est fine comme de la farine.', 'Une société de géologie, disait le registre. Ça explique les cartes, les caisses et le bruit. Pour une couverture, c\'est du travail soigné.\nJe n\'y regarde pas de plus près.'), pensee: 'Examiner la maquette > Toucher le volcan' },
    pieds: { n: 'la grande table', p: [[585, 565], [1275, 565], [1230, 680], [600, 680]], look: 'Des pieds en balustre, une traverse. En dessous, une pantoufle, un noyau de pêche et six pages dactylographiées : « Jones se réveille. »' },
    caisses: { n: 'les caisses vertes', r: [1285, 325, 240, 255], at: [1420, 790, 'b'], look: () => D(voie('ruse') && F.hot_dedans ? 'Il en reste trois. Il n\'en a descendu qu\'une. Il doit être encore en train de chercher la porte.' : 'Trois caisses vertes, vides, avec de la paille. Le professeur Jones doit en voler une ce soir. Il a l\'embarras du choix.'), open: '*sfx bois\nDe la paille. On a prévu le vol, le voleur et le journal. Il n\'y a que l\'objet volé auquel personne n\'a pensé.', pensee: { open: 'Soulever un couvercle', look: 'Regarder les caisses' } },
    lustre: { n: 'la vasque', r: [925, 40, 175, 110], look: 'De l\'albâtre de Volterra. La seule chose de la pièce qui fasse exactement ce qu\'elle a l\'air de faire.' },
    rideau: { n: 'le rideau du balcon', p: [[1500, 0], [1620, 40], [1570, 400], [1590, 610], [1525, 610], [1560, 300], [1500, 90]], look: 'Rouge, frangé d\'or, comme au théâtre. On l\'ouvre, on voit un volcan. On le ferme, on range le volcan.' },
    etna: { n: () => F.hot_dechire ? 'ce qui reste de l\'Etna' : 'la vue sur l\'Etna', p: [[1690, 150], [1860, 140], [1860, 400], [1690, 400]], at: [1700, 830, 'b'], look: () => D(F.hot_dechire ? 'Je suis passé entre le cratère et la mer. À travers le trou, on voit la vraie ruelle, du vrai linge, et une dame très étonnée. C\'est beaucoup plus joli.' : 'Une belle montagne, un filet de fumée, une baie. À cent soixante kilomètres d\'ici. On sent encore la térébenthine.\nPar terre, juste en face, quatre marques de pieds de chaise. Quelqu\'un vient s\'asseoir devant.'), use: () => D(F.hot_dechire ? 'Je recolle un bout de neige avec le pouce. Il tient. Je ne garantis pas l\'éruption.' : 'Je pose la main sur le flanc sud. Ça s\'enfonce un peu. Le volcan a une couture.'), pensee: { use: 'Toucher la montagne', look: 'Regarder par la fenêtre' } },
    balustrade: { n: 'le balcon', p: [[1690, 405], [1900, 410], [1900, 640], [1690, 590]], look: () => D(F.hot_dechire ? 'Mon fouet m\'attend, pendu à la rambarde d\'en haut. Je l\'ai récupéré d\'un coup de poignet. Il y a quand même des choses que je fais bien.' : 'De la vraie pierre, devant un faux paysage. « Il passe devant la fenêtre, puis le balcon, puis les toits. » Trois mètres après la balustrade, il n\'y a plus de texte.') },
  },
});
async function hotEntree() {
  if (F.hot_eqfait) await D(`Mon double est descendu de l'armoire. Il a remis son chapeau. Il cherche une contenance, et il choisit la mienne.
FJO: Vous auriez pu frapper.
J'étais dans les draps.`);
  else if (F.hot_dechire) await D(`*sfx papier
Je me relève. J'ai de la neige sur le chapeau et un village sur l'épaule. Au milieu de la pièce, un homme à chapeau répète un bâillement.
*wait 500
*geste FJO 5
FJO: ... Vous êtes entré par le volcan.
La porte était gardée.
FJO: Il est à deux cents lires, ce volcan ! C'est moi qu'on va accuser !
C'est un peu l'idée générale.`);
  else await D(`La double porte donne dans le dos d'une armoire. J'écarte des manteaux.
Au milieu de la pièce, un homme à chapeau bâille. Il s'arrête. Il rebâille, avec un bras de plus.
FJO: « Jones se réveille. » Non. « Jones se réveille, mais il n'a pas dormi. » Voilà. Voilà, c'est ça !
Je laisse retomber les manteaux.
*geste FJO 5
FJO: Vous... On m'avait dit que la porte était gardée !
Elle l'est. Il vous cherche au 17.`);
  await D(`FJO: Je vous préviens, j'ai fait de l'escrime. Et j'ai une pantoufle.
*wait 300
Il a l'air de n'avoir pas dormi non plus. La dernière fois que je l'ai vu, il s'éloignait dans la nuit, accroché au courrier.
FJO: J'ai voyagé avec les colis, monsieur. On m'a trié deux fois.`);
}
async function hotSosie() {
  await tree('hot_fjo', [
    { q: 'Que faites-vous, ce soir à dix heures ?', a: `FJO: Une très belle scène. Je prends la caisse. Je passe devant la fenêtre, un quart de tour, l'air coupable. Puis le balcon. Puis les toits, à contre-jour.
Et après les toits ?
FJO: J'ai demandé. On m'a dit : « Vous verrez. »
C'est quoi, la distance, d'un toit à l'autre ?
FJO: ... On m'a dit que ce serait éclairé.` },
    { q: 'Et mon dîner d\'hier, il était bon ?', a: `FJO: La baronne est délicieuse. Mais son ouvrage a bougé. Je suis monté sur la chaise. Je vous assure que c'est venu tout seul.
FJO: Six semaines que je travaille votre rôle. J'ai pris votre genou, votre mauvaise humeur, et maintenant j'ai peur des serpents. Avant, j'aimais bien les bêtes.
*wait 300
On ne vous avait donné que six pages.
FJO: C'est vous. Vous débordez.
*pts hot_deborde 3` },
    { q: 'Vous avez perdu un soulier.', a: `FJO: Le gauche ! Je l'ai donné à cirer avec l'autre, comme un imbécile. Il est... orthopédique. Vous ne l'avez pas ouvert ?
Pas encore.
FJO: Ne l'ouvrez pas ici. Ne l'ouvrez pas devant eux. Et s'il m'arrive quelque chose... ouvrez-le.
*set hot_secret` },
    { q: 'À qui sont toutes ces cartes ?', a: `FJO: Des accessoires. Si quelqu'un monte, nous cherchons du soufre. J'ai deux phrases sur le soufre.
FJO: Le producteur ne vient que le soir. Il tourne la chaise vers le volcan, et il ne parle à personne. Un jour, il a dit : « On l'entendra de partout. » J'ai cru qu'il parlait de moi.
*pts hot_partout 3` },
    { q: 'Vous avez lu la fin de l\'article ?', if: () => !F.hot_p8, keep: 1, a: () => hotFinArticle() },
    { q: 'Continuez votre réveil.', end: 1 },
  ]);
}
async function hotFinArticle() {
  F.hot_p8 = 1; await D(`FJO: On m'en a lu le début. C'est élogieux. « Avec une audace incroyable. »
*sfx papier
Je lui tends le journal. Je mets le doigt sur la dernière ligne.
FJO: « Il s'est enfui par les toits. On n'a retrouvé... »
*wait 700
FJO: « On n'a retrouvé que son chapeau. »
*wait 500
FJO: C'est une image. C'est une façon de parler.
Vous connaissez une seule de leurs nouvelles qui ne soit pas arrivée ?
*wait 600
${F.fjo_doute ? `FJO: Il y en a une. Le bac. Dans le train, vous m'avez dit cent douze. J'ai pensé à ce chiffre toute la nuit, entre deux sacs de lettres. Je me suis fait répéter la nouvelle dans chaque port. Et hier matin, un marin m'a dit : « Quels morts ? Ils jouent aux cartes. »
FJO: J'ai pleuré, monsieur. En pleine rue. Sans oignon.
FJO: Alors j'ai photographié leur livre de comptes, page par page. Pour que quelqu'un sache combien ça coûte, cent douze personnes.` : `FJO: Ils me doivent quatre jours. Alors, l'autre nuit, j'ai photographié leur livre de comptes. Pour les prud'hommes. Il y avait mon nom, et une somme. Et en face, il était écrit : « Dernier versement. »
FJO: J'ai cru que c'était une augmentation.`}
C'est ce qu'il y a dans le talon.
FJO: Je n'ai rien dit ! C'est mon pied qui a parlé.
*sfx cloche
*wait 200
*sfx cloche
Un téléphone. Il sonne dans la malle.
*geste FJO 5
FJO: C'est lui. Il veut m'entendre dire : « Prêt. » Je n'y arrive plus, monsieur. J'ai la bouche en carton.
*walk 512 822 l
*pose crouch
*sfx verrou
J'entrouvre la malle, je passe le bras, je décroche.
*wait 500
TEL: Vous avez relu la scène ?
Oui.
TEL: Dix heures. La fenêtre, le balcon, les toits. Au bord, vous vous arrêtez. De profil.
Et ensuite ?
TEL: Ensuite, vous n'aurez plus besoin de texte.
*wait 900
TEL: Vous vous taisez mieux que d'habitude.
*sfx declic
*walk 930 905 l
*wait 300
FJO: Qu'est-ce qu'il a dit ?
Il aime beaucoup ma façon de me taire.
*wait 300
FJO: Ça, c'est moi qui l'ai travaillée.`);
  const i = await choose(['Venez avec moi, et racontez tout.', 'Partez. Tout de suite, et sans saluer.']);
  await D(i === 0 ? `FJO: Témoigner ? En quelle qualité ? Je suis le professeur Jones. On ne peut pas témoigner contre soi-même.
FJO: Et puis, enlevez-moi votre nom, qu'est-ce qu'il reste ? Un monsieur de quarante-deux ans qui sait tomber dans les escaliers.
*wait 400
C'est exactement ce que je dirais de moi.` : `FJO: Sans saluer ?
Sans saluer.
*wait 500
FJO: C'est la chose la plus dure qu'on m'ait demandée de toute ma carrière.`);
  await D(`Il ôte sa moustache. Il la plie dans un mouchoir.
FJO: Dans l'armoire, il y a un couloir, au fond. C'est par là qu'on me range.
FJO: La bonne photographie, c'est la troisième sur le fil. Les autres ont trop de points. Et le soulier... gardez-le. Si on ne retrouve qu'un chapeau, vous saurez pourquoi.
Où irez-vous ?
FJO: À Catane. C'est mon seul autre engagement. Je sais, c'est chez eux. Mais là-bas, au moins, j'ai une réplique jusqu'au bout.
*wait 300
FJO: Monsieur. Pour les serpents. Comment faites-vous ?
Je crie.
FJO: C'est tout ?
C'est beaucoup plus difficile à jouer que ça n'en a l'air.
Il ouvre l'armoire, il écarte les manteaux.
*sfx bois
*sort FJO armoire
*set hot_parti
*pts hot_sosie 15`);
  await D('Il est parti sur la pointe d\'un soulier et d\'une pantoufle. De dos, il me ressemblait vraiment.');
}
async function hotPrendCliche() {
  if (has('hot_cliche') || F.hot_messe) return D('J\'ai pris la nette. Les autres peuvent sécher en paix.');
  if (!F.hot_parti) return D('FJO: Ne touchez pas, c\'est encore humide !\nIl a raison, et je ne sais pas laquelle prendre. Il doit le savoir, lui. Il faudrait qu\'il ait une raison de me le dire.');
  await D(`*pose reach
*sfx papier
La troisième sur le fil. On y voit les tuiles, les cyprès, la coulure. Et sous la lune, en tout petit, le peintre a signé : « Cavallaro, 1898 ».
Ils ont pris un faux paysage pour faire une vraie photographie d'un faux moi. Et le seul qui ait signé, c'est le peintre.
*give hot_cliche
*pts hot_cliche 5`);
}
async function hotSort() {
  if (!F.hot_p8) { await D('Pas encore. Il y a dans cette pièce un homme qui porte mon chapeau, et qui n\'a pas lu la fin.'); return null; }
  return 'pal_hotel';
}

/* ================= LE QUAI ================= */
R('pal_port', {
  ch: 6, name: 'Le quai des citrons', bg: 'bg_pal_port', amb: 'port', music: 'palerme', sc: [745, 250, 1040, 490],
  walk: [[400, 860], [560, 800], [720, 772], [1275, 752], [1575, 750], [1960, 775], [2010, 812], [2440, 808], [2500, 760], [2660, 745], [2740, 750], [2700, 830], [2610, 1040], [460, 1040]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [135, 0], [95, 60], [90, 560], [112, 700], [112, 830], [62, 860], [60, 1000], [0, 1000]] }, { z: 2000, p: [[62, 850], [80, 825], [320, 825], [328, 870], [300, 985], [355, 1010], [330, 1040], [440, 1065], [450, 1080], [0, 1080], [0, 990], [80, 970]] }, { z: 2000, p: [[2858, 0], [2310, 0], [2370, 75], [2480, 60], [2560, 130], [2700, 90], [2745, 150], [2790, 500], [2740, 760], [2625, 830], [2660, 900], [2630, 1080], [2858, 1080]] }],
  entry: { def: [2560, 850, 'l'], pal_hotel: [2560, 850, 'l'] },
  first: `*sfx mecanisme
Le quai. Un paquebot blanc, des citrons, une charrette plus décorée qu'un général. Et derrière un store rayé, un bruit de machine.
Il est cinq heures et demie, un dimanche, et quelqu'un imprime.`,
  props: { typo: { img: 'pr_hot_typographe', x: 1392, y: 712, h: 213, z: 712, if: () => F.hot_typo } },
  hs: {
    paquebot: { n: 'le paquebot', p: [[95, 160], [420, 40], [640, 200], [800, 440], [740, 660], [430, 560], [100, 720]], look: tour('Le bateau de Naples. Blanc, propre, et pressé. Il part à sept heures. Avec une heure d\'avance sur ses passagers, s\'ils ont lu le journal.', 'Un steward me fait signe de monter. Sur sa liste, j\'ai une couchette pour ce soir, onze heures. Aller simple. Ils avaient même prévu ma fuite.') },
    passerelle: { n: 'la passerelle', p: [[245, 465], [290, 465], [680, 700], [690, 755], [560, 755], [245, 550]], at: [660, 830, 'l'], look: 'Au pied de la passerelle, le guichet d\'une agence. « Pour le grand voyage, demandez le rapide numéro neuf. Sinon, comptez quatre ans, à pied. » L\'employé porte un costume bleu nuit. Il est maigre comme une radiographie.', use: 'Je pourrais monter, et laisser demain se débrouiller. Je reste. J\'ai déjà payé la chambre.', pensee: { use: 'Monter à bord', look: 'Lire l\'annonce de l\'agence' } },
    bitte: { n: 'l\'amarre', r: [150, 680, 135, 95], look: 'Une corde grosse comme mon bras retient le bateau. J\'en ai connu qui retenaient moins, et qui coûtaient plus cher.' },
    grossebitte: { n: 'la grosse bitte d\'amarrage', p: [[62, 825], [325, 825], [300, 1000], [440, 1080], [60, 1080]], look: 'De la fonte, polie par cent ans de cordages. Un pêcheur s\'y est assis si longtemps qu\'on devine encore lequel.' },
    caisses: { n: 'les caisses', p: [[850, 640], [950, 525], [1100, 525], [1230, 610], [1265, 725], [850, 725]], at: [1060, 810, 'b'], look: 'Du papier journal, en rames. « Édition de mardi. » Blanches, pour l\'instant. Ils attendent les nouvelles.\n*set hot_mardi', open: 'Des feuilles vierges. J\'ai tenu mardi prochain entre mes mains, et il n\'y avait rien dessus. C\'est la première bonne nouvelle de la journée.', pensee: { open: 'Regarder dans une caisse', look: 'Lire les étiquettes des caisses' } },
    store: { n: 'le store rayé', p: [[1160, 440], [1230, 300], [1680, 300], [1640, 420]], look: 'Vert et blanc. Une enseigne est peinte dessous, à moitié cachée : « La Gazzetta dell\'Isola. Depuis 1909. Toujours première. » Le « toujours » est plus récent que le reste.' },
    atelier: { n: 'l\'atelier', p: [[1315, 440], [1570, 430], [1570, 710], [1315, 700]], at: [1505, 800, 'b'], talk: () => hotTypo(), look: 'Il fait noir là-dedans. On entend une presse, on sent l\'encre, et de temps en temps, une manche passe dans la lumière. Elle est tachée jusqu\'au coude.', on: { hot_journal: 'HTY: « Un lecteur satisfait revient à l\'atelier. »\nPas vraiment.\nHTY: « Un lecteur. »', hot_cliche: () => hotDementi(), hot_soulier: 'HTY: « Mystérieux soulier sur le quai. » Trop court. Trois lignes.', hot_sac: 'HTY: « Terreur à l\'imprimerie. » Remportez ça.', '*': 'HTY: « Objet trouvé. » Voyez les petites annonces, lundi.' }, pensee: { talk: 'Appeler dans l\'atelier > Reparler au typographe', look: 'Regarder dans l\'atelier' } },
    vitre: { n: 'la fenêtre de l\'atelier', r: [1700, 400, 95, 170], at: [1720, 815, 'b'], look: 'Des casses pleines de lettres. Le tiroir des points d\'interrogation est neuf. Celui des points d\'exclamation a été réparé trois fois.\nSur le mur, un seul cadre : « Aucun démenti depuis 1909. »\n*set hot_cadre', pensee: 'Regarder par la fenêtre de l\'atelier' },
    citrons: { n: 'les citrons', p: [[1545, 600], [1740, 580], [1945, 590], [1945, 650], [1545, 640]], at: [1740, 815, 'b'], look: tour('Deux charrettes de citrons, pour Naples. Ils sentent si fort qu\'on n\'entend plus le goudron.', 'Il en manque un, au sommet. Quelqu\'un en a fait une lettre.'), take: 'J\'en ai déjà eu un ce matin. Il m\'a donné un rendez-vous.', pensee: { take: 'Prendre un citron', look: 'Regarder les citrons' } },
    charrette: { n: 'la charrette peinte', p: [[1975, 500], [2330, 490], [2320, 620], [2450, 690], [2440, 730], [2230, 670], [2110, 770], [2010, 740]], at: [2180, 850, 'b'], look: tour('Chaque planche raconte une bataille. Roland, Renaud, des Sarrasins, un cheval rose. La roue est peinte jusqu\'au moyeu. Pour porter des oignons.', 'Sur le panneau arrière, un paladin tend un soulier à une dame. C\'est sans doute un gant. Je commence à voir des souliers partout.') },
    mont: { n: 'la montagne et le château', p: [[1700, 170], [1880, 40], [2120, 60], [2560, 200], [2560, 260], [2100, 260], [1900, 230]], look: 'Le mont Pellegrino. Un entrepreneur a posé un château dessus, pour avoir la vue. Depuis, il est dans celle de tout le monde.' },
    ville: { n: 'la ville', p: [[2130, 330], [2460, 200], [2560, 330], [2480, 520], [2130, 520]], look: 'Des palmiers, des clochers, une coupole bleue. Et pas le moindre lac. J\'ai bien regardé.\n*set hot_vuville' },
    mer: { n: 'la mer', p: [[830, 560], [1000, 560], [1000, 690], [780, 690]], look: 'Calme, bleue, mouillée. Je me suis penché pour vérifier.' },
    platane: { n: 'le vieil arbre', p: [[2790, 300], [2858, 200], [2858, 1080], [2640, 1080], [2625, 830], [2760, 780]], look: 'Un ficus énorme. Ses racines ont soulevé le trottoir, puis le banc. On a fini par déplacer la rue.' },
    rue: { n: 'la rue du Grand Hôtel', p: [[2470, 590], [2620, 590], [2780, 640], [2740, 740], [2480, 740]], at: [2620, 790, 'b'], exit: 'pal_hotel', look: 'La rue de l\'hôtel. Sur les façades, les vraies fenêtres regardent toutes la mer. Il fallait y penser.', pensee: 'Rentrer au Grand Hôtel|Regarder la rue' },
  },
});
async function hotTypo() {
  if (!F.hot_ty) { F.hot_ty = 1; await D(`Il y a quelqu'un ?
*sfx tampon
HTY: « Un visiteur à l'atelier. Stupeur chez les typographes. »
Vous êtes nombreux ?
HTY: Un.
Il parle en titres. Il a dû commencer jeune.`); }
  await tree('hot_typo', [
    { q: 'Vous imprimez le journal de demain ?', a: `HTY: « Édition de lundi. » Douze exemplaires, pour des abonnés pressés. Le gros du tirage ce soir, si tout se passe comme écrit.
Qui vous dicte les nouvelles ?
HTY: Le téléphone. La veille. Une voix calme. Jamais une faute.
Et ça ne vous étonne pas ?
HTY: Trente ans que nous courons derrière les pompiers. Maintenant, nous arrivons avant le feu. « Le moral est excellent. »
*wait 400
HTY: Enfin. Il est bon.` },
    { q: 'Où étais-je, hier soir à neuf heures ?', a: `*sfx bois
HTY: Ici. Sur mon marbre.
Allongé ?
HTY: Sur plaque de verre. Treize sur dix-huit. « Professeur américain, une caisse, une fenêtre. » Livré à neuf heures précises, par un homme en gris.
J'étais comment ?
HTY: Un peu sombre à gauche.
*set hot_t5
*pts hot_t5 3` },
    { q: 'À qui est ce journal ?', a: `HTY: « Vente surprise en mars. » Un monsieur très riche. Il trouvait qu'on parlait mal de lui.
Et maintenant ?
HTY: On n'en parle plus. Ses affaires vont beaucoup mieux. Les nôtres aussi, dit-il.
HTY: La semaine suivante, le téléphone a commencé à dicter.
*pts hot_proprio 3` },
    { q: 'Retirez cet article. Il est faux.', if: () => !F.hot_messe, keep: 1, a: () => hotDementi() },
    { q: 'Bon dimanche.', end: 1 },
  ]);
}
async function hotDementi() {
  if (F.hot_messe) return D('HTY: « Rien à signaler. » C\'est sous presse. Ne touchez à rien, c\'est beau.');
  if (!has('hot_cliche')) return D(`HTY: « Aucun démenti depuis 1909. » C'est dans le cadre. Pour en faire un, il faut une faute. Une vraie. Dans le texte ou dans l'image.
*sfx papier
Regardez l'image.
HTY: Des points. À cette taille-là, monsieur, un lac, une mer et une lessive, c'est le même gris. Apportez-moi l'original.
${F.hot_dedans ? 'Les tirages sont dans la suite 23, sur un fil.' : 'L\'original doit être chez celui qui a posé. Suite 23.'}
*set hot_veutcliche`);
  await D(`*sfx papier
Une main noire sort de l'ombre, prend la photographie, et la remonte à la lumière.
HTY: Beau tirage. Bon noir. Et la faute ?`);
  for (; ;) {
    const i = await choose(['Ce n\'est pas mon chapeau.', 'À cette heure-là, je dormais.', 'Il y a un lac à la fenêtre.', 'Je vais y réfléchir.']); if (i === 3) return; if (i === 2) break;
    await D(i ? `HTY: Témoin ?
Un monsieur qui n'existe pas.
HTY: « Témoignage écarté. »
Il faut quelque chose qu'il puisse vérifier d'ici, en mettant le nez dehors.` : `HTY: Un chapeau, un blouson, un fouet. « Le suspect a été formellement reconnu par son chapeau. » C'est à la une.
Le chapeau, tout le monde peut l'acheter. Il faut regarder derrière.`);
  }
  await D(`HTY: Un lac.
*wait 500
*set hot_typo
*wait 400
Pour la première fois, il sort de l'ombre. Je vois un nez, des lunettes, un béret de papier. Il regarde à gauche. Il regarde à droite. Il regarde la mer.
HTY: « Palerme. Mer : une. Fleuve : petit. Lac : néant. »
*wait 400
HTY: Et ce lac est signé. Cavallaro. Il a peint la chambre de ma belle-sœur. Elle a Venise.
*wait 500
HTY: Trente ans. Trente ans sans une faute, et on me fait imprimer un lac.
*sfx metal
*sfx metal
HTY: « Démenti ! Le premier depuis 1909 ! Vive émotion à l'atelier ! »
Il retire mon article à la pince, ligne par ligne. Je me regarde partir dans un seau.
HTY: Reste un trou. Quatorze lignes. Le marbre a horreur du vide.`);
  F.hot_trou = await choose(['Mettez une recette. Celle de votre mère.', '« Trouvé soulier gauche, pointure 42. »', '« Dimanche, il ne s\'est rien passé. »']);
  await D(F.hot_trou === 0 ? 'HTY: La caponata. « Révélations sur les câpres. »\n*wait 300\nHTY: Ma mère à la une. Elle va dire que je l\'ai fait exprès.' : F.hot_trou === 1 ? 'HTY: « Soulier gauche cherche soulier droit. » Rubrique mondaine. On aura des réponses. On en a toujours.' : `HTY: « Dimanche : rien. »
*wait 600
HTY: Trente ans que je rêve de ce titre.`);
  lose('hot_cliche', 'hot_journal'); await D(`HTY: Donnez-moi aussi votre exemplaire. Un numéro avec une faute, ça se détruit.
*sfx tampon
Demain, je n'aurai rien volé. Il y a comme ça des lectures qui font du bien.
*wait 400
*sfx cloche
*wait 200
*sfx cloche
Je suis déjà au bout du quai quand un téléphone sonne, dans l'atelier. Il sonne longtemps. Quelqu'un finit par décrocher.
*sfx cloche
Celle-là, c'est une vraie cloche. La première messe. On m'attend sur les toits.
*set hot_messe
*pts hot_dementi 15`);
}

/* ================= LA PREMIÈRE MESSE ================= */
async function hotFin() {
  const ami = F.cale !== 'cylindres', N = ami ? 'NIN' : 'HGA';
  music('emotion');
  await D(`*met NIN 1360 888 l
*sfx cloche
*sfx oiseaux
Six heures. Un garçon est debout devant la caisse, une casquette sur les yeux. Il compte les bras de Roland.
*walk 1530 930 l
Je pose le soulier gauche à côté du café.`);
  if (ami) await D(`*geste NIN 5
NIN: Dottore ?
Nino.
NIN: J'attendais l'autre ! Le monsieur qui se trompe de vous.
*geste NIN 7
NIN: Ne m'embrassez pas. Il y a un drap qui nous regarde. Je vous dirai bonjour ce soir, derrière les marionnettes. Là, je suis juste un garçon qui répare un bras.
Comment tu savais, pour le talon ?
NIN: Hier, il répétait ici, sur le toit. Il répète tout à voix haute. Le texte, les silences, les secrets.`);
  else await D(`*geste NIN 5
*wait 400
Nino.
*set hot_ganelon
Il ne répond pas. Il sort de la caisse un second chevalier, il le met debout, et il le tourne vers moi. Un casque cabossé, une moustache noire, un air de travers.
HGA: Il ne vous parle pas.
*wait 400
Et toi, tu es qui ?
HGA: Ganelon. Le traître. Il a pensé qu'on s'entendrait.
*wait 500
Dis-lui que je suis content de le voir. Sec.
HGA: Il a entendu. Il fait semblant de chercher une vis.
Demande-lui comment il savait, pour le talon.
HGA: L'autre répétait ici, hier. Il répète tout à voix haute. Le texte, les silences, les secrets.`);
  lose('hot_soulier', 'hot_lettre2');
  await art('cine_06b', `N: Le talon tenait par deux vis. Nino les défit avec le tournevis qui sert aux genoux des chevaliers.
N: Dedans, il y avait une bobine de film, pas plus grosse qu'un pois chiche.
*wait 400
*plan b
N: On la déroula contre le soleil, avec la loupe. Des colonnes, des dates, une petite écriture soignée.
G: Des comptes.
${N}: « 23 juin. Un naufrage : onze mille lires. Témoins : neuf cents. »
${N}: « Fleurs : soixante. »
*wait 700
N: Ils avaient commandé les fleurs avant le départ du bac.
*plan c
${N}: « 24 juin. Cinq témoins, neuf heures : cent lires. Un concierge : cinquante. »
G: Il m'avait dit la vérité. C'est rare, pour cinquante lires.
*plan d
${N}: « 25 juin. Un chapeau : trente-cinq. »
*wait 500
${N}: « Cire, blanche : quarante kilos. »
G: Des bougies ?
${N}: « 25 juin, au soir. Théâtre... » Après, c'est flou. Il a tremblé.`);
  music('mystere');
  await D(`${N}: Il y en a encore, sur le bord. Des noms, dottore.
*sfx papier
« Peppe, cireur : dix lires. Assunta, lingère : dix. Le garçon d'ascenseur : cinq. »
${ami ? 'NIN: Peppe a quatorze ans. Il a dit ce qu\'on lui a demandé de dire. Il a acheté une glace et une cravate.' : 'HGA: Il dit que Peppe a quatorze ans. Il a dit ce qu\'on lui demandait. Il a acheté une glace et une cravate.'}
HMO: Le sujet consulte un document.
*wait 300
Le drap du milieu a parlé.
*sfx papier
*set hot_drap
Il se soulève. Derrière, il y a un chapeau clair, un carnet, et le monsieur du hall, debout dans les tomates.
*walk 1000 938 l
HMO: C'est moi qui n'existe pas. Donnez-moi cette bobine. Avec ça, je peux envoyer un rapport. Un vrai. On sera bien obligé de le lire.
HMO: Et les noms du bord, on les convoquera. C'est l'usage.
${ami ? '*geste NIN 5\nNIN: Dottore. Dans ce pays, quand on convoque Peppe, il ne revient pas avec une cravate.' : 'Le pantin baisse la tête. Derrière lui, le garçon me regarde pour la première fois.'}
Une main sort du drap. Il a l'air honnête. C'est bien ce qui m'ennuie. Derrière moi, sur la caisse, la tête de Roland est à moitié dévissée. Elle sonne creux.`);
  const i = await choose(['Donner la bobine au monsieur. Il faut bien que quelqu\'un lise ces comptes.', 'Glisser la bobine dans la tête de Roland.']); F.bobine = i === 0 ? 'monsieur' : 'paladin'; F.hot_bobine = 1; gagne('hot_bobine', 15);
  if (i === 0) { await D('*noir'); F.hot_drap = 2; await D(`*jour
HMO: Merci. Je lis. « Un naufrage »... « un chapeau »...
*wait 700
HMO: Ligne quarante.
Qu'est-ce qu'il y a, ligne quarante ?
HMO: Le nom de mon chef. Cent lires par semaine. Depuis mars.
*wait 900
Il enroule le film. Il met très longtemps, pour un si petit film.
HMO: Cette bobine n'existe pas. Moi non plus. Nous allons bien nous entendre.
*sfx papier
Il arrache une page de son carnet et me la glisse dans la poche.
HMO: Ceci non plus.
« 21 h. Chambre 17. Dort. Ronfle. » C'est l'alibi le plus solide de ma vie. Je ne pourrai jamais le montrer.
*noir
*sfx papier`); F.hot_drap = 0; F.hot_ganelon = 0; await D(`*jour
Le drap retombe.
*wait 500
NIN: Et Peppe, dottore ?
*wait 700
${ami ? 'Je n\'ai rien à lui répondre. Il revisse le bras de Roland.' : 'C\'est la première fois qu\'il me parle depuis Tunis. J\'aurais préféré le pantin.'}`); }
  else { await D(`*sfx metal
*sfx tic
J'ai les mains dans le dos. Nino comprend vite. Il revisse la tête, trois tours, sans se presser. Roland a l'air de réfléchir davantage.
HMO: Le sujet a les mains vides.
J'admirais la mécanique.
HMO: Je suis obligé de vous fouiller. C'est écrit : « discrètement ».
*noir`); F.hot_drap = 2; await D(`*jour
Il me fouille discrètement. Il trouve un fouet, une plume de pigeon et un savon de l'hôtel. Il remet tout, sauf le savon.
*wait 400
HMO: Rien. Je note : rien.
Il se tourne vers Roland. Il le regarde longtemps, dans les yeux.
HMO: Il a une tête de fonctionnaire. On ne saura jamais ce qu'il y a dedans.
*wait 300
Il soulève son chapeau, à peine, et il rentre dans son drap. Il y a de la tomate sur ses souliers blancs.
*noir
*sfx papier`); F.hot_drap = 0; await D(`*jour
${ami ? 'NIN: Il a compris ?\nIl a tout noté. Il a noté : rien.' : 'HGA: ... Il dit que ce n\'était pas mal.\nPas mal comment ?\nHGA: Il dit : ne poussez pas.'}`); }
  await hotErratum(ami, N);
}
async function hotErratum(ami, N) {
  await D(`*wait 400
Nino déballe son petit déjeuner. Des beignets de pois chiches, encore brûlants, dans une feuille de journal.
${ami ? 'NIN: Prenez, dottore. Le marchand emballe avec les ratés de l\'imprimerie. Ceux-là sortent de la presse.' : 'Il en mange un. Il en mange deux. Il pousse le troisième vers moi, du bout de la lance.\nHGA: C\'est froid, de toute façon. Il dit que l\'emballage vient de sortir de la presse.'}
Entre deux taches d'huile, il y a une ligne toute neuve.
*sfx papier
« La Gazzetta dell'Isola. Édition de lundi, corrigée. »
« ${['La caponata : révélations sur les câpres.', 'Soulier gauche cherche soulier droit.', 'Dimanche : rien.'][F.hot_trou || 0]} » Et juste en dessous, en italique, dans un petit cadre :
« Erratum. À propos du vol de dimanche soir, au lieu de : à dix heures, dans la suite 23, lire : à sept heures et demie, au théâtre. Le voleur est inchangé. »
*wait 700`); if (!HEADLESS) { filmCharge('pj_leila'); await loadAll(sheetNames('pj_leila')); }
  await D(`Ils ont corrigé demain.
*entre LEI 1660 935 l escalier
LEI: Le concierge vous a signalé à la police. Il m'a chargée de vous dire que c'était sans conviction.
Lisez ça.
*wait 400
LEI: « Au théâtre. » Lequel ?
*enquete erratum
${N}: Il y en a un grand et un petit. Le grand répète à cinq heures. Un ténor. Tout Palerme veut l'entendre.
LEI: Celui qui ne respire pas ?
Qui vous a dit ça ?
LEI: La baronne. Pendant que vous étiez au ciel, j'ai ramené ${F.hot_eqfait ? 'Norma' : 'un peu de pain'} à sa table. Elle a l'oreille plus sûre que mes appareils.
*wait 300
LEI: Vous pourriez ne pas y aller. Un théâtre sans vous, ce soir, et leur journal se trompe.
Ils trouveraient un autre moi. Il en reste un en crin, au deuxième.
*wait 400
LEI: Bon. Mais cette fois, on choisit ce que vous allez voler.
*pts hot_fini 10`);
  music('palerme');
  await suivant('N: J\'avais passé vingt minutes dans une chambre qui ne parlait que d\'un volcan. J\'avais pris ça pour du décor. Il me faudrait trois semaines pour changer d\'avis.');
}
