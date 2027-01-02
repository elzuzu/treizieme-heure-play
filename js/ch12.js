'use strict';
/* CHAPITRE 13 — ALEXANDRIE. La bibliothèque des absents. Vendredi 7 juillet 1939, du matin au coucher du soleil. Drapeaux et objets en alx_. */
const alxIndices = (a, b, c) => { const L = [a, '', '']; [b, c].forEach((o, i) => Object.defineProperty(L, i + 1, { enumerable: true, get: () => typeof o === 'string' ? o : parVoie(o) })); return L; };
/* une réplique différente à chaque fois, liée à un drapeau */
const alxSuite = (f, L) => { const i = F[f] || 0; F[f] = (i + 1) % L.length; return L[i]; };

/* joue f(u), u de 0 à 1, en ms ; « passer » va droit à la fin */
const alxJoue = (ms, f) => new Promise(r => { if (presse()) { f(1); return r(); } const t0 = G.time; (function q() { const u = presse() ? 1 : Math.min(1, (G.time - t0) / ms * 1000); f(u); if (u < 1) requestAnimationFrame(q); else r(); })(); });

CH[12] = {
  titre: 'La bibliothèque des absents', lieu: 'Alexandrie', ville: 'Alexandrie', date: '7 juillet 1939, au matin', image: 'cine_12a', debut: 'alx_terrasse', entree: 'def',
  but: () => F.alx_carteok ? 'Décider du sort des tablettes.' : G.s.seen['room:alx_hypogee'] ? 'Rendre la lumière au soleil de pierre, avant que l\'autre se couche.' : F.alx_innocent ? 'Descendre sous la dalle avant le coucher du soleil.' : F.alx_fahparti ? 'Rejoindre Fahmy sur son chantier.' : F.alx_ouvert ? 'Trouver, chez Fahmy, une carte qu\'il ne sait pas avoir.' : 'Obtenir la confiance d\'un homme à qui on n\'a jamais rien rendu.',
  resume: 'Vale parle d\'une carte des orgues de pierre, à Alexandrie. Elle est chez le docteur Fahmy, qui tient la liste de tous ceux qui lui ont emprunté quelque chose. Vale est sur la liste. Indy aussi.',
  acquis: { f: { archive: 'alexandrie' }, inv: [] },
  async intro() {
    music('alexandrie');
    await art('cine_12a', `N: Alexandrie, vendredi 7 juillet 1939. La ville a possédé tous les livres du monde. Elle a gardé la vue sur la mer.
G: Le docteur Fahmy surveille ses caisses lui-même, une main dessus. Il paraît qu'ici, une caisse qu'on quitte des yeux finit dans un musée étranger, avec un joli éclairage.
FAH: Vos mains, docteur Jones.
G: Je les montre. Vides, des deux côtés.
FAH: C'est aussi ce que disait le précédent.`);
    await go('alx_terrasse', 'def');
  },
};

/* ---------- objets ---------- */
I('alx_livre', 'le livre emprunté', { look: tour('« Traité des échos et des lieux qui répondent. » Tampon : « Bibliothèque Fahmy, à rendre le 9 novembre 1933. » C\'était un jeudi.', 'Vale a corrigé l\'auteur dans les marges, au crayon rouge. À la page cent douze, il y a une tache. De la confiture d\'abricot.') });
I('alx_carte', 'la carte de lecteur', { look: () => D(`« H. Jones. Lecteur. N'emporte rien. »
${F.alx_pointe ? 'Au dos, un tampon violet : « Sortie, 7 juillet, 16 h 20. »' : 'La deuxième phrase est soulignée. Au dos, une case vide : « Sortie ».'}`) });
I('alx_papyrus', 'le papyrus illisible', { look: () => F.alx_lu ? D(ALX_TEXTE) : D('Un soleil, un ibis, une galère, et des colonnes de grec qui se marchent sur les pieds. J\'essaie de lire.\n« ... la dans galères deux. Omelette. »\nNon. Pas omelette. Mais ce n\'est pas loin. Chaque lettre regarde du mauvais côté.'), pensee: { look: 'Essayer de lire le papyrus > Relire le papyrus' } });
I('alx_miroir', 'le miroir de dentiste', 'Un petit miroir rond, au bout d\'une tige. Leïla s\'en sert pour voir derrière les lampes. Il montre tout à l\'envers, et il sent la soudure.');
I('alx_appel', 'la feuille des appels', { look: tour(`« Vendredi, 16 h 20. Appel du docteur Jones, pour le chef de chantier. Une opératrice d'abord : Parlate, Catania.
« Cher ami, ici le docteur Jones. Renvoyez vos hommes. Mes équipes prennent la suite. Je vous rendrai tout. » »`, '« Parle deux minutes sans reprendre son souffle. Derrière lui, on tousse beaucoup, comme dans un amphithéâtre. Très poli. »\nLe chef de chantier est consciencieux. Il a aussi noté le temps qu\'il faisait.'), pensee: 'Lire la feuille des appels > Lire les remarques du chef de chantier' });
I('alx_releve', 'le relevé de la carte', 'Deux galères, une cloche, une montagne qui fume. Il a appuyé si fort que le crayon a traversé la feuille. Près du sommet, un rond, et quatre petits signes autour. Il a mis un point d\'interrogation, puis il l\'a gommé.');
const ALX_TEXTE = `« Quand le soleil se couche, le phare le rend à la terre.
Ouvre la terre à ses pieds. Descends.
Toi qui n'as plus de livres, tu liras sur le mur.
Deux galères se regardent. Entre elles, la montagne respire. »`;
X('alx_papyrus', 'alx_miroir', () => alxLire());
X('alx_livre', 'alx_carte', () => D('Le livre a six ans de retard. La carte est à mon nom. Je vais éviter de les présenter l\'un à l\'autre.'));

RELIQUE('chat_alx', 12, 'le chat momifié', 'Un chat égyptien de la XXVIe dynastie, garanti par le vendeur. À l\'intérieur, un journal de Manchester de 1898. Le chat est faux, mais le journal devient intéressant.');
RELIQUE('tesson_alx', 12, 'le devoir d\'écolier', 'Un tesson de poterie. Un élève d\'Alexandrie y a copié dix fois « Je n\'effacerai plus le nom des autres ». À la neuvième ligne, il a remplacé « des autres » par « du maître ».');
COUPURE('journal_alx', 12, 'Le journal du 7 juillet 1939', 'À Londres, plusieurs journaux réclament M. Churchill au gouvernement. M. Chamberlain lit d\'autres journaux.\nDans la nuit de samedi à dimanche, le sud de l\'Angleterre éteindra toutes ses lumières, pour essayer.\nÀ Wimbledon, deux Américains se disputent la finale. À Paris, on donne ce soir le nouveau film de Jean Renoir, « La Règle du jeu ». On annonce une comédie.\nAu cercle anglais d\'Alexandrie, on prend des paris sur tout : la température, le prochain ministre, la date de la guerre. Le secrétaire précise que c\'est très surveillé, puisque tout est noté.');

/* ---------- objectifs ---------- */
OBJ(12, 'confiance', 'Obtenir la confiance de Fahmy', () => !F.alx_lampe && !F.alx_valelivre, () => F.alx_ouvert, ['Il a une liste. Deux noms m\'intéressent sur cette liste, et l\'un des deux est le mien.', 'Vale se cache à l\'hôtel, derrière la porte verte, avec un livre de 1933. Et moi, je dois une réponse au sujet d\'une lampe. La vraie.', 'Dis à Fahmy que c\'est le professeur Vale qui vous envoie : il réclame son livre. Frappe alors à la porte verte de l\'hôtel, demande le livre à Vale et rends-le. Présente-toi aussi à Fahmy, puis parle-lui de la lampe et dis la vérité : elle est dans une vitrine, à Princeton.']);
OBJ(12, 'page12', 'Rendre le livre de la page douze', () => F.alx_valelivre, () => F.alx_rendu, ['Un exemplaire unique, emprunté un lundi de 1933. L\'emprunteur est venu avec nous, et il n\'est pas fier.', 'Un rideau a des lunettes, au rez-de-chaussée de l\'hôtel.', 'Frappe à la porte verte, demande le livre à Vale, puis donne-le à Fahmy.']);
OBJ(12, 'page41', 'Répondre de la lampe au canard', () => F.alx_lampe, () => F.alx_vrai, ['Page quarante et un, c\'est moi. Il attend une réponse depuis trois ans.', 'Il a un tampon pour les excuses. Il n\'en a pas pour la vérité.', 'Reparle à Fahmy de la lampe au canard, et dis-lui où elle est : dans une vitrine, à Princeton, avec mon nom dessous.']);
OBJ(12, 'signes', 'Apprendre à lire les images de Fahmy', () => F.alx_ouvert && !F.alx_mots, () => F.alx_s1 && F.alx_s2 && F.alx_s3 && F.alx_s4, ['Un ibis, un œil, une flamme : ici, on écrivait aussi pour ceux qui ne savaient pas lire.', 'Fahmy a fait des fiches. Et une figure, sur la tour de son chantier, tient un phare dans la main.', 'Lis plusieurs fiches, dans la caisse à côté de lui, à la bibliothèque. Puis regarde deux fois la figure au phare, sur le chantier.']);
OBJ(12, 'papyrus', 'Trouver la carte que Fahmy ne sait pas avoir', () => F.alx_ouvert, () => has('alx_papyrus') || F.alx_lu, ['Un seul document lui résiste. Il l\'a rangé quelque part, là où il pensait qu\'il allait.', 'Il y a lu « retourner », « ouvrir » et « verser ». Qu\'est-ce qu\'on range avec ça ?', 'Demande à Fahmy s\'il a un texte qu\'il n\'a jamais su lire. Puis fouille le panier de droite, à côté de la jarre rouge : cuisine et divers.']);
OBJ(12, 'miroir', 'Lire le papyrus', () => has('alx_papyrus') || F.alx_lu, () => F.alx_lu, ['Chaque lettre regarde du mauvais côté.', 'Il me faut quelque chose qui remette le monde à l\'endroit. Leïla en a un. La grosse boule dorée en est un autre.', 'Demande à Leïla son miroir de dentiste et sers-t\'en sur le papyrus. Ou approche le papyrus de la sphère armillaire.']);
OBJ(12, 'appel', 'Prouver que je ne me suis pas téléphoné', () => G.s.seen['room:alx_fouilles'], () => F.alx_innocent, ['J\'ai donné un ordre que je n\'ai pas donné. Le chef de chantier a tout noté.', 'Le téléphone de campagne, sous la tente, a une feuille d\'appels. Ma carte de lecteur a un tampon.', 'Prends la feuille près du téléphone, lis-la, puis parle à Fahmy. L\'heure : ma carte. Le souffle : une machine. La toux : la Sorbonne. Catania : la Sicile. « Je rendrai tout » : ce matin, j\'ai dit le contraire.']);
OBJ(12, 'dalle', 'Passer sous la dalle', () => G.s.seen['room:alx_fouilles'], () => G.s.seen['room:alx_hypogee'], alxIndices('Deux hommes en gris gardent la dalle, par ordre du docteur Jones.', { ruse: 'Ils obéissent à ma voix. Pas à la mienne : à l\'autre. Il suffirait de l\'imiter.', equipe: 'Le chantier donne sur la mer. Fahmy connaît une cale, sous la tour. Il faut une barque, et tout le monde dedans.', action: 'Il y a une grue, un bloc de deux tonnes et une corde. Et moi, j\'ai un fouet.' }, { ruse: 'Sers-toi du téléphone de campagne : branche le combiné sur la ligne grise, la pile au rouge, la terre au noir. Puis réponds comme la fausse voix : poli, ravi, sûr de tout.', equipe: 'Demande à Fahmy s\'il y a un autre chemin. Pour la barque, Vale ne peut rester seul ni avec Fahmy, ni avec Leïla : c\'est lui qui passe d\'abord, qui revient au milieu, et qui repasse à la fin.', action: 'Sers-toi du fouet sur le crochet de la grue, au-dessus du chantier. Clique quand l\'aiguille passe dans la zone claire, trois fois.' }));
OBJ(12, 'mots', 'Lire les mots gravés', () => G.s.seen['room:alx_hypogee'], () => F.alx_mots, ['Des images, pour ceux qui n\'ont plus de livres.', 'Fahmy a des fiches, dans sa bibliothèque : l\'ibis, l\'œil, la flamme. Et le relief de la tour montre une main qui donne un phare.', 'Le livre a brûlé. Lis la lumière. Le phare donne la lumière.']);
OBJ(12, 'lumiere', 'Rendre la lumière au soleil de pierre', () => F.alx_mots, () => F.alx_carteok, ['Le dernier rayon entre par le trou. Il tombe à côté.', 'Il y a un grand miroir de bronze, à gauche, et d\'autres dans les murs. Ils pivotent.', 'Sers-toi du miroir de bronze et bascule les petits miroirs, un par un, en suivant le rayon jusqu\'au centre.']);
OBJ(12, 'archive', 'Décider du sort des tablettes', () => F.alx_carteok, () => F.archive, ['Des centaines de livres qu\'on croyait brûlés. Il ne faut pas les perdre deux fois.', 'Quelqu\'un, dans cette salle, les attend depuis vingt-deux ans.', 'Parle à Fahmy, devant les tablettes, et choisis où elles iront.']);

/* ================= LA TERRASSE ================= */
R('alx_terrasse', {
  ch: 12, name: 'La terrasse de l\'hôtel du Phare', bg: 'bg_east6', amb: 'plage', music: 'alexandrie', sc: [766, 271, 1030, 678],
  walk: [[196, 902], [205, 866], [400, 822], [500, 822], [610, 818], [650, 775], [830, 766], [1200, 772], [1640, 780], [2030, 786], [2060, 815], [2140, 818], [2140, 1030], [60, 1030], [60, 950], [170, 938]],
  obs: [rond(1450, 893, 125, 15)],
  fg: [{ z: 745, p: [[650, 390], [732, 390], [732, 688], [744, 698], [744, 744], [646, 744], [646, 698], [656, 688]] }, { z: 802, p: [[273, 300], [368, 330], [368, 806], [298, 818], [273, 818]] }, { z: 933, p: [[0, 450], [40, 448], [92, 500], [130, 560], [200, 610], [215, 680], [196, 737], [158, 742], [166, 800], [140, 925], [80, 934], [36, 928], [12, 830], [26, 735], [0, 735]] }],
  entry: { def: [900, 850, 'r'], alx_bibliotheque: [640, 850, 'r'], alx_fouilles: [2060, 890, 'l'] },
  first: `FAH: Asseyez-vous. Pas sur les caisses.
Je m'assois sur l'air. C'est la politesse locale, avec les archéologues étrangers.
LEI: La carte, Jones. Demandez-lui la carte.
FAH: Tout le monde me demande une carte. Personne ne me demande de mes nouvelles.`,
  actors: {
    fah: { c: 'FAH', x: 1175, y: 872, manies: [7], if: () => !F.alx_ouvert, talk: () => alxFahmy1(), look: tour('Tarbouche impeccable, complet crème, lunettes cerclées. Il monte la garde devant ses caisses. Il a dû y dormir : il y a un oreiller.', 'Sur la caisse du dessus, un registre. Il est épais. La page de gauche dit « Emprunté ». La page de droite dit « Rendu ». La page de droite est très propre.'), pensee: 'Parler au docteur Fahmy > Reparler à Fahmy|Observer le docteur Fahmy', on: { alx_livre: () => alxRendre(), carnet_vale: 'FAH: Rangez cela. Je reconnais l\'écriture. Elle a gâché six de mes marges.', boite: 'FAH: Suisse, vers 1930. Ce n\'est pas à moi. Voyez, je suis honnête.', disque: 'FAH: Un étui vide. Il existe donc quelqu\'un à qui l\'on vole aussi.', perle: 'FAH: Phénicienne. Elle vient d\'où ?', '*': 'FAH: Est-ce à moi ?\nNon.\nFAH: Alors nous n\'avons rien à nous dire là-dessus.' } },
    val: { c: 'VAL', x: 246, y: 800, h: 322, deco: 1, look: 0, colle: 1, fixe: 1, flip: false, noShadow: 1, manies: [], if: () => !F.alx_vufouilles },   // derrière le rideau : on ne voit que ses lunettes
    dehors: { c: 'LEI', x: 1790, y: 862, manies: [7], deco: 1, look: 0, if: () => F.alx_pointe && !F.alx_vufouilles },   // elle attend, prête à partir pour le chantier
    lei: { c: 'LEI', x: 790, y: 850, manies: [7], if: () => !F.alx_ouvert, talk: () => alxLeila1(), look: () => D(F.ist_blesse ? 'Elle s\'est mise à l\'ombre. Elle me parle. C\'est déjà ça. Elle met des points à la fin de ses phrases.' : 'Elle s\'est mise à l\'ombre. Elle compte les mâts, derrière le fort. Elle recompte, au cas où il y en aurait un de moins.'), pensee: 'Parler à Leïla|Regarder Leïla', on: { alx_livre: 'LEI: Vous le lui avez pris ? Il vous a parlé ?\nUn peu.\nLEI: Il a mangé ?', disque: 'LEI: Fermez-moi cet étui. On dirait une bouche.', '*': 'LEI: Montrez-le au docteur. Il aime bien savoir ce qu\'il y a dans les poches des gens.' } },
  },
  props: {
    rideau: { img: 'pr_alx_rideau', x: 211, y: 840, h: 470, z: 801, ombre: 0 }, rideau2: { img: 'pr_alx_rideau2', x: 211, y: 840, h: 470, z: 933.5, ombre: 0 },
    caisses: { img: 'pr_alx_caisses', x: 1450, y: 905, h: 212, n: 'les caisses de Fahmy', at: [1330, 925, 'r'], look: () => D(F.alx_ouvert ? 'Il a laissé ses caisses sans surveillance. Personne n\'y touchera : tout l\'hôtel croit à un piège.' : 'Deux caisses, douze clous neufs, aucun nom de destination. Elles ne partent pas. Elles attendent que les autres partent.'), use: 'FAH: Vous n\'avez pas les mains assez propres.\nJe viens de vous les montrer.\nFAH: Je parlais au figuré.', pensee: { use: 'M\'approcher des caisses', look: 'Regarder les caisses de Fahmy' } },
    chat: { img: 'pr_alx_chat', x: 1712, y: 706, h: 44, n: 'le chat', at: [1700, 800, 'b'], look: 'Un chat couleur de sable, sur le meilleur fauteuil. On l\'adorait, il y a trois mille ans. Il n\'a pas été prévenu du changement.', use: '*sfx chat\nJe tends la main. Il la regarde, il l\'accepte, il se rendort. Je fais désormais partie du personnel.', pensee: { use: 'Caresser le chat', look: 'Regarder qui occupe le fauteuil' } },
    journal: { img: 'pr_journal', x: 975, y: 664, h: 24.0, n: 'le journal, sur la table', if: () => !connait('journal_alx'), at: [975, 790, 'b'], look: 'Un journal en français. À Alexandrie, on se dispute en six langues et on lit les nouvelles en deux.', take: async () => { await trouve('journal_alx'); await D('Je le plie. Le chat m\'a vu, il ne dira rien.'); }, pensee: 'Prendre le journal|Lire les titres' },
  },
  hs: {
    porte: { n: 'la porte verte de l\'hôtel', p: [[75, 330], [165, 330], [360, 360], [362, 800], [275, 810], [172, 830], [165, 740], [75, 560]], at: [350, 853, 'l'], look: () => D(has('alx_livre') || F.alx_rendu ? 'La porte est entrouverte. Quelqu\'un respire derrière, avec toute la discrétion d\'un éléphant.' : 'Les chambres du rez-de-chaussée. Un rideau bouge. Il n\'y a pas de vent, et le rideau a des lunettes.'), use: () => alxVale(), open: () => alxVale(), pensee: { use: 'Frapper à la porte verte > Frapper encore', look: 'Regarder derrière la porte verte' } },
    auvent: { n: 'l\'auvent', p: [[70, 0], [230, 0], [545, 235], [535, 300], [350, 230], [160, 165]], look: 'Le même rouge et blanc qu\'à Marsala. La Méditerranée est un seul café, avec plusieurs caissiers.' },
    fanal: { n: 'la lanterne de l\'entrée', p: [[205, 280], [240, 240], [280, 290], [262, 355], [240, 380], [218, 350]], look: 'Allumée en plein jour. L\'hôtel tient à ce que ça se sache.' },
    fleurs: { n: 'les hibiscus', p: [[0, 560], [110, 560], [215, 650], [195, 735], [160, 760], [165, 830], [140, 925], [40, 930], [10, 830], [25, 735]], at: [225, 912, 'l'], look: 'Des hibiscus dans une jarre de la taille d\'un sous-lieutenant. Au fond, sous les feuilles, il y a une paire d\'oreilles.', take: async () => { if (await trouve('chat_alx')) await D('*pose reach\nUn chat. En bandelettes. Il y a encore l\'étiquette du marchand : « Époque ancienne. Ni repris, ni échangé. »'); else await D('Des feuilles, de la terre, une fourmi qui rentre chez elle. Je la laisse passer.'); }, pensee: { take: 'Tirer sur les oreilles', look: 'Regarder dans la jarre' } },
    galerie: { n: 'la galerie de la bibliothèque', p: [[520, 260], [600, 150], [690, 260], [700, 390], [650, 400], [650, 700], [600, 700], [560, 540], [520, 540]], at: [650, 830, 'b'], look: 'Au bout de la galerie, une maison carrée, les pieds dans l\'eau. La bibliothèque de Fahmy. On dit qu\'il y garde des livres qui n\'existent pas.', exit: async () => { if (!F.alx_ouvert) { await D('FAH: Où allez-vous ?\nVoir vos livres.\nFAH: Vous êtes à la page quarante et un, docteur Jones. Commencez par sortir de cette page.'); return null; } return 'alx_bibliotheque'; }, pensee: 'Aller à la bibliothèque|Regarder au bout de la galerie' },
    bougainvillier: { n: 'le bougainvillier', p: [[540, 0], [740, 0], [860, 200], [870, 350], [820, 390], [780, 240], [680, 130], [540, 130]], look: 'Il tombe du premier étage comme un châle. L\'hôtel affirme qu\'il date de Cléopâtre. L\'arrosoir aussi.' },
    palmier: { n: 'le palmier', p: [[960, 610], [1000, 330], [1030, 170], [1060, 190], [1010, 420], [985, 610]], look: 'Il penche vers la mer depuis cinquante ans. Tout le monde ici penche un peu vers la mer.' },
    fauteuils: { n: 'les fauteuils d\'osier', p: [[835, 630], [930, 640], [1010, 660], [1110, 630], [1105, 740], [850, 740]], at: [980, 800, 'b'], look: 'Deux fauteuils, une table, un vase. Hier soir, deux officiers anglais y ont joué la guerre aux échecs. Personne n\'a gagné. Ils recommencent dimanche.', use: async () => { await walkTo(897, 746, 'r', true); await D(`*pose assis
*sfx bois
Je m'assois. L'osier gémit.${F.alx_ouvert ? '' : ' Fahmy tourne une page de son registre. J\'ai l\'impression qu\'il vient d\'y noter le fauteuil.'}
*pose`); await walkTo(980, 800, 'b', true); }, geste: 0, pensee: { use: 'M\'asseoir une minute', look: 'Regarder les fauteuils' } },
    corniche: { n: 'la corniche', p: [[850, 370], [1020, 370], [1300, 420], [1700, 470], [1700, 495], [1100, 495], [850, 470]], look: tour('Vingt kilomètres de façades, des Grecs, des Italiens, des Syriens, des Anglais, des Juifs, des Arméniens, et aussi des Égyptiens. Fahmy tient à ce « aussi ».', 'Sur la plage, une dame se fait photographier devant la mer. Puis devant le fort. Puis devant la mer. Elle n\'a pas encore regardé la mer.') },
    fort: { n: 'le fort', p: [[1705, 490], [1705, 455], [1770, 430], [1890, 435], [1905, 490]], look: 'Le fort de Qaitbay. Il est bâti sur les ruines du phare, avec les pierres du phare. À Alexandrie, on ne détruit rien. On emprunte.' },
    phare: { n: 'le petit phare', r: [1980, 415, 70, 78], look: 'Un petit phare moderne. L\'ancien faisait cent mètres. On racontait qu\'il avait un miroir capable d\'attraper le soleil. On racontait beaucoup de choses. Certaines étaient vraies, on ne sait plus lesquelles.' },
    baie: { n: 'la baie', p: [[1110, 510], [1190, 520], [1210, 610], [1110, 620], [1020, 600]], look: 'Derrière le fort, dans l\'autre port, des cuirassés anglais. L\'Égypte est indépendante depuis 1922, puis encore plus indépendante depuis 1936. Les bateaux sont toujours là. Ils n\'ont peut-être pas reçu le courrier.' },
    felouque: { n: 'la felouque', p: [[1790, 570], [1885, 450], [1905, 575], [1890, 592], [1805, 590]], look: 'Une voile, deux hommes, et des pastèques. Elle va passer entre les cuirassés sans les regarder. Elle était là avant.' },
    vase: { n: 'le vase de la balustrade', p: [[1998, 530], [2060, 505], [2130, 540], [2110, 615], [2025, 615]], look: 'Une plante dans une copie de vase grec, posée sur une copie de colonne romaine. La plante est vraie.' },
    sol: { n: 'le carrelage', r: [600, 880, 420, 130], look: 'Rouge, blanc, rouge, blanc. Un échiquier. Fahmy est sur une case blanche. Je crois qu\'il l\'a choisie.' },
    escalier: { n: 'l\'escalier de la corniche', p: [[2030, 800], [2080, 700], [2160, 690], [2160, 1000], [2070, 1000]], at: [2050, 900, 'r'], look: 'La terrasse continue derrière le palmier, puis quelques marches descendent vers la route de la plage. Le chantier de Fahmy est au bout, au pied d\'une vieille tour.', exit: async () => { if (!F.alx_fahparti) { await D('Au bout de cette route, il y a le chantier de Fahmy. Sans Fahmy, il n\'y a que des trous. Je n\'aime pas tomber sans être présenté.'); return null; } if (!F.alx_vufouilles) { await D('LEI: Cinq kilomètres. On marche.\nIl fait trente-six degrés.\nLEI: Alors on marche à l\'ombre.\nIl n\'y a pas d\'ombre. Nous marchons quand même. Elle a une demi-longueur d\'avance, elle ne la rend pas.\n*sort LEI 2280,885'); F.alx_vufouilles = 1; } return 'alx_fouilles'; }, pensee: 'Partir pour le chantier|Regarder où mène l\'escalier' },
  },
});
async function alxFahmy1() {
  await tree('alx_fah1', [
    { q: 'Docteur Fahmy ? Indiana Jones.', a: `FAH: Je sais. Page quarante et un.
Il ouvre le registre sans chercher.
FAH: « Jones, H. Une lampe à huile, époque ptolémaïque, un canard sur le manche. Empruntée le 3 mars 1936, pour deux semaines. »
*wait 500
FAH: Je vous écoute.
C'est-à-dire...
FAH: Non. Prenez votre temps. J'en ai pris trois ans.
*set alx_lampe` },
    { q: 'Nous cherchons une carte.', a: `FAH: La dernière fois, c'était un obélisque.
Il est où ?
FAH: À New York, dans un parc. On nous l'a emprunté en 1880. Il pleut dessus.
FAH: Son jumeau est à Londres. Au moins, ils n'ont pas à se disputer.` },
    { q: 'C\'est le professeur Vale qui nous envoie.', a: `*geste FAH 3
FAH: Vale ! « Traité des échos et des lieux qui répondent. » Emprunté un lundi, à rendre un jeudi. En 1933.
FAH: Un exemplaire unique. J'ai écrit dix-neuf lettres. Il a répondu à toutes. Il s'excusait. C'est très joli, une excuse. Ça ne se range pas sur une étagère.
*set alx_valelivre` },
    { q: 'Et votre directeur, il ne peut pas vous aider ?', a: `FAH: Le Service des antiquités de l'Égypte est dirigé par un chanoine français. Un homme savant, et très aimable.
FAH: Avant lui, c'était un Français. Et avant, un Français. Quatre-vingt-un ans. On m'explique que nous ne sommes pas encore tout à fait prêts.
*wait 500
FAH: J'ai une thèse de la Sorbonne et un parapluie. Je ne vois plus ce qu'il pourrait me manquer.` },
    { q: 'On a fait jouer les trompettes de Toutânkhamon ?', a: `FAH: En avril, pour la radio anglaise. Un trompette de hussards a soufflé dedans. L'une des deux s'est fendue pendant la répétition.
FAH: Elles s'étaient tues pendant trois mille ans. Elles se portaient très bien.
LEI: Je l'ai écouté, à Tunis. C'était affreux. J'ai pleuré.
FAH: Vous, mademoiselle, vous pouvez vous asseoir sur une caisse.` },
    { q: 'La lampe au canard...', if: () => F.alx_lampe && !F.alx_vrai, keep: 1, do: async () => { await alxLampe(); return F.alx_ouvert ? 'end' : 0; } },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function alxLampe() {
  const i = await choose(['Elle est bloquée à la douane.', 'Je vous l\'envoie dès mon retour.', 'Elle est dans une vitrine, à Princeton. Avec mon nom dessous.', 'Laisser la lampe tranquille.']);
  if (i === 3) return D('FAH: Elle est très tranquille. C\'est vous qui ne l\'êtes pas.');
  if (i < 2) return D(`FAH: ${i ? '« Dès mon retour. » Neuvième fois. J\'ai un tampon.' : 'Depuis trois ans. Pauvre canard.'}
*sfx tampon
Il l'inscrit dans une troisième colonne, très étroite. Elle s'appelle « Réponses ». Elle est presque pleine.
Il attend peut-être quelque chose de plus rare.`);
  F.alx_vrai = 1; await D(`*wait 700
FAH: Avec votre nom.
En petit.
FAH: En petit.
*wait 700
FAH: Les visiteurs l'aiment ?
Les enfants. À cause du canard.
*wait 900
Il ne met pas de tampon. Il pose son crayon.
FAH: Quarante et un emprunteurs, docteur Jones. Vous êtes le premier qui réponde à la question. C'est encore pire que ce que j'imaginais.
*wait 400
FAH: Cela fait du bien.
*pts alx_vrai 15`);
  await alxOuvre();
}
async function alxRendre() {
  if (F.alx_rendu) return;
  F.alx_rendu = 1; await D(`*pose reach
*lose alx_livre
Je pose le livre sur le registre.
*wait 900
Il ne le touche pas tout de suite. Il remet ses lunettes d'aplomb. Il vérifie le dos, les coins, la couture.
FAH: Le tampon est encore là.
Il l'ouvre. Il sent le papier. Il va directement à la page cent douze.
*wait 500
FAH: Qu'est-ce que c'est ?
De l'abricot.
*wait 700
FAH: Où est-il ?`);
  const i = await choose(['Je l\'ai trouvé dans un train.', 'Derrière la porte verte. Il a peur de vous.']);
  await D(i === 0 ? `FAH: Dans un train.
*wait 500
FAH: Docteur Jones, il y a une paire de lunettes derrière ce rideau depuis ce matin. Je n'ai rien dit. J'attendais de voir ce que vous diriez.
Et ?
FAH: Vous êtes un bon ami et un mauvais témoin. Ce sont deux colonnes différentes.` : `FAH: De moi ?
*wait 500
Il retire ses lunettes. Il les essuie. Il est flatté, je crois. Personne n'a peur de lui, d'habitude. C'est même tout son problème.
FAH: Dites-lui qu'il peut sortir. Dites-lui aussi que je n'ai pas encore décidé si je lui parlerai.`);
  gagne('alx_rendu', 15); await alxOuvre();
}
async function alxOuvre() {
  if (!F.alx_vrai || !F.alx_rendu) return D(F.alx_vrai ? 'FAH: Voilà pour votre page. Il en reste une autre qui me tient à cœur. La douzième. Un traité sur les échos.\n*set alx_valelivre' : 'FAH: Voilà pour la page douze. Nous n\'avons toujours pas parlé de la vôtre. Il y a un canard dessus.\n*set alx_lampe');
  await D(`*wait 500
FAH: Deux lignes dans la colonne de droite, le même matin.
Il écrit « Rendu ». Il écrit « Avoué ». Il souffle sur l'encre.
FAH: Ma bibliothèque est au bout de la galerie. Vous regarderez avec les yeux. Vous n'emporterez rien. Vous pointerez en sortant.
*give alx_carte
FAH: C'est la première carte de lecteur que je donne à un étranger depuis 1933. Ne me la perdez pas. Je l'ai découpée moi-même.
*pts alx_ouvert 10`);
  await Promise.all([alxPart('FAH', [[800, 772], [762, 738], [695, 708]]), wait(700).then(() => alxPart('LEI', [[800, 772], [762, 738], [695, 708]]))]); F.alx_ouvert = 1;
}
/* il s'en va : il passe derrière un pilier ou sort du cadre, et ne revient pas ; personne ne s'efface à vue */
async function alxPart(c, L, vite) { const a = actorOf(c); if (!a) return; if (!presse()) await suit(a, [...route(a, ...L[0]), ...L.slice(1)], { vite }); if (G.tmpActors['_' + c] === a) vanish('_' + c); else a.parti = 1; }
async function alxVale() {
  if (F.alx_ouvert) return D('VAL: Il est parti ?\nOui.\nVAL: Il était fâché ?\nIl a senti le papier du livre.\n*wait 500\nVAL: Oh. Alors c\'est pire. Il était content.');
  if (has('alx_livre')) return D('VAL: Allez-y sans moi. Si on me cherche, je suis sous le lit. Je n\'y suis pas encore, mais je m\'y prépare.');
  await D('*sfx bois\n*wait 300\nVAL: Il n\'y a personne.\nProfesseur.\nVAL: Ah, c\'est vous. Il est toujours là ? Il a toujours le registre ?');
  await tree('alx_val', [
    { q: 'Sortez de là.', a: `VAL: J'ai regardé Kessler dans les yeux pendant deux ans. Celui-là, je ne peux pas. J'ai mangé de la confiture au-dessus de son exemplaire unique.` },
    { q: 'Rendez-moi ce livre.', if: () => F.alx_valelivre, a: async () => {
        await D(`*wait 700
VAL: J'ai voulu le renvoyer vingt fois. Mais page cent douze, on explique comment un lieu garde une voix. J'ai gardé la page. Après, j'ai gardé le livre autour de la page.
*wait 700
VAL: Tenez. Page cent douze. Si vous pouviez ne pas la lui montrer en premier.
*recoit alx_livre VAL
*give alx_livre
Le livre passe par la fente de la porte. Sa main le suit un instant, puis elle rentre.
*pts alx_livre 10`); } },
    { q: 'Leïla vous a parlé ?', a: () => D(`VAL: Elle m'a fait porter un sandwich. Il était très bon. J'ai pleuré dedans, il était un peu salé.
*wait 400
VAL: Elle n'a rien dit, non. ${F.disque === 'vale' ? 'Elle a seulement regardé ma veste, à l\'endroit du disque.' : 'Je l\'entends vérifier ses lampes, le soir, à travers le mur. Elle les compte.'}`) },
    { q: 'Votre machine, elle a ma voix ?', a: `VAL: Ils ont pris votre cylindre. Le cours de la Sorbonne, le 20 juin. Une heure quarante, avec les questions du public. C'est une matière splendide.
Splendide ?
VAL: Pardon. C'est une catastrophe. C'est une catastrophe splendide.
*set alx_sorbonne` },
    { q: 'Restez là.', end: 1, s: 'Restez là. Et éloignez ces lunettes du rideau.' },
  ]);
}
async function alxLeila1() {
  await tree('alx_lei1', [
    { q: 'Nous sommes fâchés ?', if: () => F.ist_blesse, a: `LEI: Non. Je vous parle. Je fais des phrases complètes.
*wait 400
LEI: Vous m'avez protégée comme on protège un vase. J'ai trente-deux ans, un brevet et un fer à souder. J'aurais préféré qu'on me protège comme une collègue.
C'est comment ?
LEI: On lui dit la vérité, et on lui tient la lampe.` },
    { q: 'Vous dormez ?', if: () => !F.ist_blesse, a: `LEI: Quatre heures. Ensuite, je répare quelque chose. Cette nuit, c'était la radio du bar. Elle marchait très bien. Elle marche encore mieux.` },
    { q: 'Vous ne dites rien à Vale.', a: `LEI: Je cherche la première phrase. J'en ai trouvé onze. Elles sont toutes trop courtes.
*wait 500
LEI: Je l'entends, à travers la cloison. Il rapproche sa chaise de la porte, et puis il la recule. Toute la nuit.` },
    { q: 'Tous ces bateaux de guerre...', a: `LEI: La flotte anglaise est passée de Malte à Alexandrie. Le barman dit que c'est pour le climat.
LEI: Il a rentré ses verres en cristal.` },
    { q: 'Le docteur Fahmy vous aime bien.', a: `LEI: Il m'a demandé ce que j'avais déjà emprunté dans ma vie. J'ai dit : un tournevis, en 1931. Je l'ai rendu.
LEI: Il s'est levé pour me serrer la main.` },
    { q: 'Je retourne à mon canard.', end: 1 },
  ]);
}

/* ================= LA BIBLIOTHEQUE ================= */
R('alx_bibliotheque', {
  ch: 12, name: 'La bibliothèque des absents', bg: 'bg_east5', amb: 'bibliotheque', music: 'mystere', sc: [760, 335, 1000, 480],
  walk: [[70, 806], [275, 796], [620, 758], [900, 760], [1090, 764], [1230, 756], [1450, 756], [1600, 770], [1720, 774], [1890, 796], [2140, 810], [2140, 1035], [40, 1035], [40, 835]],
  obs: [rond(1090, 934, 115, 14), rond(330, 906, 48, 9)],
  fg: [{ z: 2000, p: [[0, 0], [90, 0], [82, 90], [92, 140], [62, 210], [60, 500], [0, 510]] }],
  entry: { def: [440, 806, 'f'], alx_terrasse: [440, 806, 'f'] },
  first: `De l'encre, du bois ciré, et le bruit de la mer qui tourne une page.
FAH: À gauche, les livres que j'ai. À droite, ceux que je n'ai pas.
Il y en a beaucoup plus à droite.
FAH: L'ancienne bibliothèque avait cinq cent mille rouleaux. Je note les titres que je retrouve, dans une citation, dans une insulte, dans une liste de courses. Un titre, une fiche, une place sur l'étagère.
*wait 500
FAH: On ne peut pas leur rendre leurs pages. On peut leur garder leur chaise.`,
  actors: {
    fah: { c: 'FAH', x: 760, y: 856, flip: true, manies: [6], if: () => !F.alx_fahparti, talk: () => alxFahmy2(), look: 'Dehors, il surveille. Ici, il baisse la voix et il range ses mains. Il est chez lui, et c\'est lui l\'invité.', pensee: 'Parler à Fahmy > Reparler à Fahmy|Regarder Fahmy', on: { alx_papyrus: () => D(F.alx_lu ? 'FAH: Je n\'ose plus le toucher.' : 'FAH: Voilà. Mon ennemi. Six ans que je le lis, et qu\'il ne se laisse pas faire.'), alx_carte: 'FAH: Gardez-la. C\'est pour la pointeuse, en sortant.', alx_miroir: 'FAH: Un instrument de dentiste. Vous comptez me faire parler ?', '*': 'FAH: Ce n\'est pas un objet à montrer dans une bibliothèque. Ici, on montre ses mains.' } },
    lei: { c: 'LEI', x: 1500, y: 866, flip: true, manies: [7], if: () => !F.alx_pointe, talk: () => alxLeila2(), look: 'Elle s\'est arrêtée devant les fiches des livres perdus. Elle en lit une, elle revient en arrière, elle la relit.', pensee: 'Parler à Leïla|Regarder Leïla', on: { alx_papyrus: () => alxPreteMiroir(), alx_carte: 'LEI: « N\'emporte rien. » Il vous a bien compris.', '*': 'LEI: Plus bas. Il y a des gens qui n\'ont jamais été lus, ici.' } },
  },
  props: {
    fiches: { img: 'pr_alx_fiches', x: 1090, y: 948, h: 165, n: 'les fiches de Fahmy', at: [930, 945, 'r'], look: tour('*set alx_s1\n« Ibis : le livre. C\'est l\'oiseau de Thot, qui a inventé l\'écriture, et donc les ennuis. »', '*set alx_s2\n« Œil : lis. J\'ai longtemps hésité avec : surveille. »', '*set alx_s3\n« Flamme : a brûlé. Celui-là, à Alexandrie, personne ne demande de traduction. »', '« Amphore, terre, serpent : voir plus tard. » La fiche est datée de 1929.'), pensee: 'Lire les fiches de Fahmy > Lire une autre fiche > Lire encore une fiche > Lire la dernière fiche' },
    pointeuse: { img: 'pr_alx_pointeuse', x: 330, y: 916, h: 290, n: 'la pointeuse', at: [420, 905, 'l'], look: () => D(F.alx_pointe ? 'Seize heures vingt. Elle avance de zéro minute. Fahmy la règle sur le soleil.' : 'Une pointeuse d\'usine, achetée à une filature qui fermait. Tout lecteur pointe en sortant. Il y a eu trois lecteurs depuis janvier. Les deux autres, c\'était Fahmy.'), use: () => alxPointe(), on: { alx_carte: () => alxPointe() }, pensee: { use: 'Pointer en sortant', look: 'Regarder cette drôle de pendule' } },
  },
  hs: {
    parapet: { n: 'le parapet, vers la terrasse', p: [[265, 610], [610, 600], [615, 710], [270, 740]], at: [440, 805, 'b'], look: 'On entre et on sort par la fenêtre. Dehors, une planche, et la mer dessous. La porte est condamnée par la section « Histoire romaine ».', exit: async () => { if (F.alx_fahparti && !F.alx_pointe) { await D('Il m\'a demandé une chose. Une seule. Pointer en sortant. La machine est juste là.'); return null; } return 'alx_terrasse'; }, pensee: 'Enjamber le parapet, vers la terrasse|Regarder par où on sort' },
    phare: { n: 'le phare, par la fenêtre', p: [[110, 500], [150, 480], [165, 370], [180, 330], [200, 370], [215, 480], [255, 500]], look: 'Vu d\'ici, il a l\'air ancien. C\'est l\'effet de la bibliothèque : tout ce qu\'on regarde par la fenêtre prend deux mille ans.' },
    voiles: { n: 'la mer, par la fenêtre', p: [[370, 350], [520, 350], [520, 590], [370, 590]], look: 'Autrefois, tout navire qui entrait au port devait déclarer ses livres. On les saisissait, on les copiait, et on rendait la copie. Fahmy appelle ça « l\'âge d\'or ».' },
    jarre: { n: 'la jarre verte', p: [[60, 580], [140, 572], [160, 640], [130, 775], [80, 778], [45, 650]], at: [130, 830, 'b'], look: '« Épopées. » Trois rouleaux et beaucoup de poussière. Les héros se conservent mal.', open: () => alxFouille('Des héros, des tempêtes, des chevaux. Ni soleil, ni ibis.'), pensee: { open: 'Fouiller la jarre des épopées', look: 'Lire l\'étiquette de la jarre verte' } },
    panierg: { n: 'le panier de gauche', p: [[155, 680], [170, 635], [255, 635], [265, 690], [255, 770], [160, 770]], at: [230, 830, 'b'], look: '« Lois et règlements. » Le panier est plein. C\'est le seul.', open: () => alxFouille('Une amende pour un âne mal garé, sous Ptolémée IV. Rien qui ressemble à un bateau.'), pensee: { open: 'Fouiller le panier des lois', look: 'Lire l\'étiquette du panier de gauche' } },
    seau: { n: 'le seau à rouleaux', p: [[1110, 580], [1115, 510], [1195, 505], [1192, 670], [1120, 675]], at: [1150, 800, 'b'], look: '« Médecine. » Un remède contre la calvitie : graisse d\'hippopotame et patience.', open: () => alxFouille('Des purges, des onguents, et un traité du sommeil que je lis en bâillant. Pas d\'ibis.'), pensee: { open: 'Fouiller la médecine', look: 'Lire l\'étiquette du seau' } },
    panierd: { n: 'le panier de droite', p: [[1605, 675], [1620, 630], [1705, 632], [1712, 680], [1700, 748], [1615, 748]], at: [1660, 822, 'b'], look: '« Cuisine et divers. » Le premier bibliothécaire d\'Alexandrie avait déjà cette rubrique. Il y rangeait les gâteaux, et tout ce qu\'il n\'avait pas compris.', open: () => alxPanier(), pensee: { open: 'Fouiller la cuisine et les divers', look: 'Lire l\'étiquette du panier de droite' } },
    jarrer: { n: 'la jarre rouge', p: [[1710, 610], [1725, 568], [1790, 568], [1805, 620], [1785, 748], [1730, 750]], at: [1760, 826, 'b'], look: '« Navigation. » C\'est là que j\'aurais rangé un bateau.', open: () => alxFouille('Des vents, des récifs, le prix d\'un pilote. Des bateaux partout, mais ils avancent tous dans le bon sens.'), pensee: { open: 'Fouiller la navigation', look: 'Lire l\'étiquette de la jarre rouge' } },
    table: { n: 'la table inclinée', p: [[850, 480], [1010, 485], [1090, 580], [890, 580]], at: [960, 800, 'b'], look: 'Le ciel d\'Alexandrie, il y a deux mille ans. Il est à peu près au même endroit. Les étoiles n\'empruntent rien.' },
    lampe: { n: 'la lampe', p: [[780, 500], [812, 445], [845, 500], [830, 580], [795, 580]], look: 'Une lampe à pétrole. Il y a un seau de sable derrière la porte, un autre dehors, et un troisième sous son lit. On apprend, dans cette ville.' },
    tabouret: { n: 'le tabouret', p: [[905, 635], [1055, 630], [1050, 740], [910, 740]], at: [980, 800, 'b'], look: 'Le siège du lecteur. Le cuir est neuf. Il a sept ans.' },
    sphere: { n: 'la sphère armillaire', p: [[1195, 390], [1240, 260], [1340, 222], [1450, 270], [1495, 350], [1470, 440], [1350, 500], [1230, 470]], at: [1330, 805, 'b'], look: 'Des cercles de laiton, et au milieu une boule dorée, polie comme un miroir. J\'y vois un professeur avec un très gros nez, et une bibliothèque à l\'envers.', use: 'Je la fais tourner d\'un doigt. Fahmy tousse. J\'arrête le ciel.', on: { alx_papyrus: () => alxLire(1) }, pensee: { use: 'Faire tourner le ciel', look: 'Me regarder dans la boule dorée' } },
    cartes: { n: 'la grande carte du ciel', p: [[1110, 60], [1455, 30], [1455, 230], [1340, 215], [1200, 300], [1110, 290]], look: 'Des constellations dessinées par quelqu\'un qui avait le temps. Il manque une étoile, à gauche. Fahmy a mis une fiche à la place.' },
    absents: { n: 'les étagères des absents', p: [[1690, 200], [1860, 120], [1880, 600], [1780, 610], [1690, 560]], at: [1850, 830, 'b'], look: tour('Une fiche par livre perdu. « Aristote, De la comédie. » Un petit espace vide, à la bonne largeur. « Sappho, livres un à neuf. » Un long espace vide.', '« Platon, Hermocrate. Annoncé, jamais retrouvé, peut-être jamais écrit. » Il lui a quand même gardé la place. On ne sait jamais, m\'a dit Fahmy, il y a des gens qui cherchent.', '« Anonyme, L\'Art d\'insulter son adversaire à l\'épée. Il ne reste que les insultes. Les réponses sont perdues. » C\'est bien la vie.'), pensee: 'Lire les fiches des livres perdus > Lire une autre fiche > En lire une dernière' },
    echelle: { n: 'l\'échelle', p: [[2020, 250], [2115, 220], [2010, 780], [1905, 775]], at: [1960, 850, 'b'], look: 'Elle roule. Un étudiant est monté dessus en 1934, on l\'a poussé un peu fort. Il a traversé la philosophie en quatre secondes.', use: 'Fahmy a dit : avec les yeux. L\'échelle, ce serait avec les pieds. Je m\'abstiens, et ça me coûte.', pensee: { use: 'Faire un tour d\'échelle', look: 'Regarder l\'échelle' } },
  },
});
async function alxFahmy2() {
  await tree('alx_fah2', [
    { q: 'Y a-t-il ici un texte que vous n\'avez jamais su lire ?', a: `*wait 600
FAH: Un seul. Vous êtes indiscret.
FAH: Un papyrus, trouvé près de la tour, en 1933. J'y ai vu un soleil, un ibis, un bateau. J'ai pensé : un voyage.
FAH: Et puis j'ai déchiffré trois verbes. « Retourner. » « Ouvrir. » « Verser. »
*wait 500
Et ?
FAH: J'ai pensé à autre chose. J'ai fait des essais. Ma femme ne veut plus voir un œuf.
*set alx_verbes` },
    { q: 'Où l\'avez-vous rangé ?', if: () => F.alx_verbes && !has('alx_papyrus') && !F.alx_lu, a: `FAH: Là où sa nature l'appelait. Un bibliothécaire ne donne pas la place d'un livre, docteur Jones. Il donne l'envie de la trouver.` },
    { q: 'Emprunter, à Alexandrie, c\'est une tradition ?', a: `FAH: Hélas. Ptolémée voulait les tragédies d'Athènes. Les originaux. Les Athéniens ont demandé une caution : quinze talents d'argent. Une fortune.
Il a rendu les livres ?
FAH: Il a gardé les livres, et il a perdu la caution. En souriant.
*wait 400
FAH: C'est la première amende de bibliothèque de l'histoire. Vous voyez, c'est nous qui avons commencé. Je n'en suis que plus sévère.` },
    { q: 'Comment trouve-t-on une tombe, dans cette ville ?', a: `FAH: Avec un âne. En 1900, à Kom el-Chougafa, un âne a disparu dans un trou. Au fond du trou, il y avait les plus belles catacombes du pays.
FAH: Dans le rapport, l'âne n'est pas cité. J'ai écrit pour protester.` },
    { q: 'Le pilote qui a vu une ville sous l\'eau ?', a: `FAH: Aboukir, 1933. Un aviateur anglais regarde par-dessus bord, il voit des colonnes. Il aurait pu vouloir les emporter. Il a prévenu le prince Toussoun, qui a envoyé un plongeur.
FAH: Le plongeur a remonté une tête d'Alexandre. Elle est ici, au musée. À deux rues. Je vais la voir le dimanche. Je lui dis : tu vois, c'est possible.` },
    { q: 'Je regarde avec les yeux.', end: 1 },
  ]);
}
async function alxLeila2() {
  await tree('alx_lei2', [
    { q: 'Vous cherchez quelque chose ?', a: `LEI: Il a fait une fiche pour un traité d'acoustique. « Ctésibios, Des machines qui chantent. » Perdu.
*wait 400
LEI: C'est le livre que j'aurais voulu lire à quinze ans. Je ne savais pas qu'il me manquait.` },
    { q: 'Tous ces livres disparus, ça ne vous rend pas triste ?', a: `LEI: Non. Quelqu'un leur a gardé une place. Vous connaissez beaucoup de gens qui font ça ?
*wait 700
LEI: Moi, oui. J'en connais un. Il s'est trompé de méthode.
Elle a parlé de lui sans serrer les dents.
*set alx_douce` },
    { q: 'Auriez-vous un miroir ?', if: () => has('alx_papyrus') && !has('alx_miroir') && !F.alx_lu, a: () => alxPreteMiroir() },
    { q: 'Je vous laisse lire.', end: 1 },
  ]);
}
async function alxPreteMiroir() {
  if (F.alx_lu) return D('LEI: Le phare rend le soleil à la terre. C\'est la plus jolie définition d\'un relais que j\'aie jamais lue.');
  if (has('alx_miroir')) return D('LEI: Vous avez mon miroir. Il se tient par le manche.');
  await D(`LEI: Faites voir. Tiens. Les « e » sont à l'envers.
En grec, ils font ce qu'ils veulent.
LEI: Pas à ce point-là. On dirait un buvard. J'ai un miroir de dentiste, pour voir derrière les lampes. Je vous le prête.
*give alx_miroir
LEI: Je dis « prête », Jones. Il nous entend.`);
}
const alxFouille = t => { sfx('papier'); return D(F.alx_verbes ? t : `${t}\nEt je ne sais même pas ce que je cherche. Fahmy, lui, sait forcément ce qui lui résiste.`); };
async function alxPanier() {
  if (has('alx_papyrus') || F.alx_lu) return D('Trois recettes de gâteau au miel, et une facture. Je laisse le miel.');
  if (!F.alx_verbes) return alxFouille('Des gâteaux au miel, une sauce de poisson, un éloge du fromage.');
  await D(`*pose crouch
*sfx papier
Gâteau au miel. Gâteau au miel sans miel. Et, entre deux verres, un petit papyrus très sombre. Un soleil, un ibis, une galère.
FAH: Vous l'avez cherché parmi les recettes ?
« Retourner, ouvrir, verser. »
*wait 400
FAH: Ma femme sera soulagée d'apprendre que je ne suis pas seul.
*give alx_papyrus
FAH: Vous me le rendrez.
Vous êtes à un mètre.
FAH: Je le dis à tout le monde.
*pts alx_papyrus 10`);
}
async function alxLire(boule) {
  if (F.alx_lu) return D(ALX_TEXTE);
  if (G.s.room !== 'alx_bibliotheque') return D('Fahmy attend cette page depuis six ans. Je la lirai devant lui.');
  F.alx_lu = 1; await D(`${boule ? '*pose reach\nJ\'approche le papyrus de la boule dorée. Le reflet est rond et bossu, mais il est dans le bon sens.' : '*pose carnet\nLe petit miroir glisse le long des lignes. Les lettres se retournent, l\'une après l\'autre.'}
« Quand le soleil se couche, le phare le rend à la terre. »
*wait 500
FAH: Pardon ?
« Ouvre la terre à ses pieds. Descends. Toi qui n'as plus de livres, tu liras sur le mur. »
« Deux galères se regardent. Entre elles, la montagne respire. »
*wait 900
FAH: À l'envers.
C'est un modèle, pour un graveur. On écrivait à l'envers, on pressait sur la cire, et l'inscription sortait à l'endroit.
FAH: Six ans.
*wait 600
FAH: Avec des œufs.
*wait 900
FAH: « À ses pieds. » Les pieds du phare. Ma tour ! Il y a un phare gravé sur ma tour, et une dalle devant, que je n'ai jamais pu soulever. La grue est montée d'hier.
*geste FAH 5
FAH: Le soleil se couche à dix-neuf heures cinq. Je pars devant. Rejoignez-moi. Et pointez !
*pts alx_lu 15`);
  const gene = Math.abs(G.hero.x - 1000) < 260 && G.hero.y > 780;   // devant le tabouret, Indy cacherait Fahmy : il s'écarte
  await Promise.all([alxCourt([[470, 815], [1090, 796]]), gene && walkTo(1290, 868, 'l'), D('Il part en courant. Il revient, il remet le tabouret droit, il repart en courant.')]); { const f = G.room.actors.fah; if (!presse()) await suit(f, route(f, 440, 800), { vite: 1 }); } await alxFenetre('FAH'); F.alx_fahparti = 1;
}
/* par la fenêtre, comme tout le monde : un pied sur le parapet, puis la planche, derrière. Dessiné en dernier : sans teinte de lieu, le cache du moteur rogne aussi tout ce qui est dessiné après lui */
async function alxFenetre(c) { const a = actorOf(c); if (!a) return; const x = a.x, y = a.y; await saute(c, 440, 602); a.z = 1990; await chute(c, 598); for (const k of ['z', 'h', 'masque', 'noShadow']) delete a[k]; a.x = x; a.y = y; }
/* Fahmy file vers la fenêtre, revient au tabouret, le redresse */
async function alxCourt(L) { const a = G.room.actors.fah; for (const p of L) { if (presse()) { [a.x, a.y] = p; continue; } await suit(a, [[a.x, a.y], p], { vite: 1 }); } if (!presse()) { a.flip = true; geste('FAH', 2, .9); sfx('bois'); await wait(800); } }
async function alxPointe() {
  if (F.alx_pointe) return D('Déjà fait. Seize heures vingt. Je suis officiellement sorti, avec les mains vides.');
  if (!F.alx_fahparti) return D('On pointe en sortant. Je n\'ai pas fini d\'entrer.');
  const miroir = has('alx_miroir'); await D(`*sfx tampon
« Sortie, 7 juillet, 16 h 20. »
*vers LEI 570 880
LEI: Vous respectez un règlement ?
Je le visite.
${miroir ? '*tend alx_miroir LEI\n*lose alx_miroir\nLEI: Mon miroir. Merci. Vous voyez, ce n\'est pas douloureux.\n' : ''}*pts alx_pointe 5
*vers LEI 440 800`); await alxFenetre('LEI'); F.alx_pointe = 1;
}

/* ================= LES FOUILLES ================= */
R('alx_fouilles', {
  ch: 12, bgs: ['pr_combine', 'pr_combine_doigts', 'pr_alx_telcampsans'], name: 'Le chantier de la tour', bg: 'bg_east4', amb: 'vent', music: 'alexandrie', sc: [810, 325, 1000, 465],
  walk: [[212, 912], [290, 876], [440, 836], [620, 810], [1000, 800], [1500, 820], [1880, 840], [2010, 846], [2140, 850], [2140, 1040], [60, 1040], [60, 925]],
  obs: [pave(1812, 896, 2056, 948)],
  bgs: ['pr_alx_sansbloc', 'pr_alx_sansdalle', 'pr_alx_sanspalan', 'pr_alx_palan', 'hi_elingue_0'],
  fg: [{ z: 1, get img() { return F.alx_bloc ? 'pr_alx_sansbloc' : null; }, x: 1414, y: 193, p: [[0, 0], [1, 0], [0, 1]] },   // la grue sans son bloc : premiers plans plutôt qu'accessoires, pour garder les couleurs du décor
    { z: 1, get img() { return ALX.palan ? 'pr_alx_sanspalan' : null; }, x: 1444, y: 110, p: [[0, 0], [1, 0], [0, 1]] },   // et sans son palan, tant qu'il se balance
    { z: 3, get img() { return F.alx_dalle || ALX.tape ? 'pr_alx_sansdalle' : null; }, x: 1800, y: 886, p: [[0, 0], [1, 0], [0, 1]] },   // le lit vide de la dalle
    { z: 8, p: [[640, 698], [652, 698], [653, 739], [768, 740], [776, 758], [815, 757], [824, 765], [836, 758], [885, 760], [894, 756], [932, 758], [939, 757], [943, 743], [952, 736], [967, 723], [972, 712], [1031, 711], [1035, 698], [1045, 691], [1055, 681], [1100, 678], [1102, 665], [1127, 659], [1129, 652], [1290, 652], [1290, 800], [640, 800]] },   // le muret et les rochers, devant la barque
    { z: 910, p: [[0, 700], [45, 695], [140, 712], [146, 762], [200, 764], [205, 885], [122, 908], [60, 905], [0, 880]] }],
  entry: { def: [700, 870, 'r'], alx_terrasse: [700, 870, 'r'], alx_hypogee: [1740, 900, 'l'] }, draw: c => { alxGerbes(c); alxRame(c); },
  first: `*set alx_vufouilles
Dix-huit heures. Le soleil est à une main de la mer. Le chantier est vide. Pas un ouvrier, pas un âne.
*wait 400
Si. Deux hommes en gris, près de la dalle.
FAH: N'avancez pas, docteur Jones.
Qu'est-ce qui se passe ?
*geste FAH 3
FAH: Je vous ai donné une carte de lecteur. Je vous ai donné mon papyrus. Vous m'avez donné deux heures.
FAH: Et puis vous avez téléphoné.`,
  actors: {
    fah: { c: 'FAH', x: 905, y: 862, flip: true, manies: [7], talk: () => alxFahmy3(), look: () => D(F.alx_innocent ? 'Il tient le registre contre lui. Il a ajouté une colonne, tout à droite. Elle s\'appelle « Excuses présentées par moi-même ».' : 'Il a rouvert le registre à la page quarante et un. Il a repris son crayon. Ça me fait plus de peine que je ne l\'aurais cru.'), pensee: 'Parler à Fahmy > Reparler à Fahmy|Regarder Fahmy', on: { alx_appel: () => alxPreuve(), alx_carte: () => alxPreuve(), '*': 'FAH: Pas maintenant.' } },
    lei: { c: 'LEI', x: 462, y: 874, manies: [7], talk: () => alxLeila3(), look: 'Elle a déjà ouvert la boîte du téléphone de campagne. Elle renifle les fils. Elle dit qu\'on sent quand une ligne a menti.', pensee: 'Parler à Leïla|Regarder Leïla', on: { alx_appel: 'LEI: « Sans reprendre son souffle. » Montrez cette phrase au docteur. C\'est la seule qui ne soit pas de vous.', '*': 'LEI: Le soleil descend, Jones.' } },
    s1: { c: 'SBI', x: 1640, y: 872, flip: true, if: () => !F.alx_dalle || ALX.vol, talk: () => alxGarde(), look: 'Un guide touristique dépasse de sa poche. Le marque-page est à « Pyramides ». Personne ne lui a dit qu\'elles étaient à deux cents kilomètres.', pensee: 'Parler au lecteur du guide|Observer le lecteur du guide' },
    s2: { c: 'SBR', x: 1795, y: 908, flip: true, manies: [], if: () => !F.alx_dalle || ALX.vol, talk: () => alxGarde(), look: 'Un homme en gris, les mains toutes propres. Il a été ouvrier pendant une heure et demie, et il trouve que c\'est bien assez.', pensee: 'Parler aux hommes en gris > Leur ordonner de partir|Observer les hommes en gris' },
    val: { c: 'VAL', x: 262, y: 968, manies: [7], deco: 1, look: 0, if: () => F.alx_eq1 && !F.alx_dalle },   // voie équipe : il a fini par sortir de derrière son palmier
  },
  props: {
    tel: { get img() { return auTel('tel') ? 'pr_alx_telcampsans' : 'pr_alx_telcamp'; }, x: 195, y: 690, h: 66, n: 'le téléphone de campagne', at: [330, 880, 'b'], look: () => D(F.alx_innocent && voie('ruse') ? 'Trois bornes, trois fils. Le mode d\'emploi est collé dans le couvercle : « Noir, à la terre. Rouge, à la pile. Gris, ne pas toucher : ligne du chantier. »' : 'Un téléphone de l\'armée, dans une boîte de bois. À côté, le cahier d\'appels du chef de chantier.'), take: () => alxFeuille(), use: () => alxTelephone(), pensee: { use: 'Me servir du téléphone', take: 'Prendre la feuille des appels', look: 'Examiner le téléphone de campagne' } },
    tel2: { img: 'pr_alx_telcamp', x: 1708, y: 874, h: 62, ombre: 1 },   // leur poste à eux, celui qui sonne près de la dalle
    bloc2: { get img() { return ALX.nu ? 'pr_alx_blocsol' : 'pr_alx_bloc'; }, get x() { return ALX.x; }, get y() { return ALX.y; }, get h() { return ALX.h; }, get z() { return ALX.h > 172 ? 990 : 2; }, ombre: 0, if: () => F.alx_bloc && !F.alx_dalle },
    palan: { img: 'pr_alx_palan', x: 1469, y: 198, h: 88, z: 989, ombre: 0, if: () => !!ALX.palan }, surbloc: { img: 'hi_elingue_0', x: 1485, y: 297, h: 165, z: 991, ombre: 0, if: () => !!ALX.sur },   // tout se balance ensemble : le palan, le bloc, et Indy debout dessus
    // la barque de la voie équipe, dans l'anse : la coque, puis son bord devant les jambes
    barque: { img: 'pr_alx_barque', get x() { return ALX.bx; }, get y() { return 748 + ALX.by; }, h: 59, z: 4, ombre: 0, if: () => ALX.bar }, barqueav: { img: 'pr_alx_barqueav', get x() { return ALX.bx; }, get y() { return 748 + ALX.by; }, h: 59, z: 6, ombre: 0, if: () => ALX.bar },
    blocsol: { img: 'pr_alx_blocsol', x: 1772, y: 962, h: 104, ombre: 1, if: () => F.alx_bloc && F.alx_dalle },
    bascule: { img: 'pr_alx_dalle', get x() { return alxLevier(1932, 923)[0]; }, get y() { return alxLevier(1932, 923)[1] + 38; }, h: 76, z: 905, ombre: 0, if: () => ALX.tape },   // la même dalle, quand elle bascule
    puits: { img: 'pr_alx_puits', x: 1935, y: 950, h: 150, n: 'la dalle ouverte', if: () => F.alx_dalle, at: [1935, 985, 'b'], look: 'La dalle est debout. Dessous, des marches descendent dans le noir. Le noir sent l\'encens et la pierre froide.', exit: 'alx_hypogee', son: 'pas', pensee: 'Descendre sous la dalle|Regarder sous la dalle' },
  },
  hs: {
    dalle: { n: 'la dalle', p: [[1820, 915], [1880, 898], [2030, 902], [2052, 935], [1985, 948], [1880, 940]], if: () => !F.alx_dalle, at: [1780, 960, 'r'], look: 'Une dalle de calcaire, grande comme une porte. Un petit soleil est gravé dans un coin, presque effacé. Fahmy l\'a mesurée, dessinée, tapotée. Elle n\'a jamais répondu.', use: () => alxDalle(), pensee: { use: 'Soulever la dalle', look: 'Regarder la dalle' } },
    grue: { n: 'la grue', p: [[1430, 60], [1480, 42], [1740, 110], [1740, 150], [1560, 110], [1485, 90], [1480, 190], [1460, 190], [1455, 90]], at: [1500, 860, 'b'], look: () => D(F.alx_bloc ? 'Elle a fait sa journée.' : 'Une grue de bois, montée hier. La flèche tourne d\'un doigt quand le vent s\'en mêle. Au bout, un crochet, une corde, et un bloc.'), use: () => alxGrue(), on: { fouet: () => alxGrue() }, pensee: { use: 'Me servir de la grue', look: 'Examiner la grue' } },
    bloc: { n: 'le bloc suspendu', if: () => !F.alx_bloc, p: [[1430, 295], [1470, 205], [1515, 295], [1518, 345], [1475, 358], [1430, 345]], at: [1500, 860, 'b'], look: 'Deux tonnes de calcaire, au bout d\'une corde. On l\'a accroché là pour essayer la grue. Et puis on m\'a obéi, et tout le monde est rentré.', on: { fouet: () => alxGrue() } },
    treuil: { n: 'le treuil', p: [[2030, 640], [2150, 620], [2160, 800], [2100, 820], [2010, 780]], at: [2010, 870, 'r'], look: 'Le tambour, la manivelle, soixante mètres de chanvre. Il faut quatre hommes. Il en reste deux, et ce ne sont pas les bons.', use: () => D(F.alx_dalle ? 'Il a fait sa journée.' : 'SBI: Hände weg!\nPas touche, donc. Il a au moins appris ça, comme ouvrier.'), pensee: { use: 'Tourner le treuil', look: 'Regarder le treuil' } },
    echafaudage: { n: 'l\'échafaudage', p: [[1570, 230], [1780, 150], [1790, 330], [1960, 440], [1960, 500], [1640, 530], [1560, 500]], look: 'Du bois, des cordes, et la foi du charpentier. Il tient depuis mars. Personne n\'a voulu savoir comment.' },
    relief: { n: 'la figure au phare', p: [[1800, 220], [1850, 200], [1900, 270], [1910, 200], [1945, 110], [1985, 220], [1975, 280], [1890, 330], [1880, 410], [1805, 410]], at: [1840, 868, 'b'], look: tour('*set alx_s4\nUne figure debout. Elle tend la main, et sur la main, il y a un phare. Fahmy a noté : « La main ouverte : donne. Jamais : prends. J\'ai vérifié deux fois. »', 'Au-dessus du phare, un soleil et ses rayons. Le même signe pour les deux : la lumière. Celle d\'en haut et celle qu\'on allume.'), pensee: 'Regarder la figure gravée > Regarder ce qu\'elle tient' },
    faucon: { n: 'le faucon', p: [[1985, 310], [2030, 290], [2090, 380], [2085, 490], [2020, 495], [2040, 420]], look: 'Horus. Il regarde la mer depuis vingt-deux siècles. Il a vu arriver tout le monde, et repartir presque tout.' },
    colonnade: { n: 'les colonnes', p: [[1140, 480], [1160, 340], [1280, 290], [1400, 230], [1410, 310], [1370, 560], [1250, 560], [1240, 640], [1140, 650]], look: 'Le portique. Un tremblement de terre a pris le toit, un couvent a pris les dalles, un consul a pris les statues. Il restait les colonnes : trop lourdes.' },
    tambour: { n: 'la colonne tombée', p: [[1315, 740], [1400, 650], [1500, 645], [1480, 700], [1460, 780], [1340, 785]], at: [1400, 860, 'b'], look: 'Une colonne couchée. Les tailleurs de pierre l\'ont signée sur la tranche, là où personne ne regarde. « Nikias a fait celle-ci, et pas l\'autre. »' },
    chapiteau: { n: 'le chapiteau', p: [[1600, 655], [1770, 650], [1740, 740], [1730, 775], [1640, 775], [1635, 730]], at: [1690, 862, 'b'], look: 'Des feuilles de lotus et d\'acanthe, mélangées. Un architecte grec, un sculpteur égyptien, et un client pressé. Ça donne Alexandrie.' },
    amphores: { n: 'les deux amphores', p: [[1230, 720], [1320, 712], [1320, 788], [1235, 788]], at: [1270, 858, 'b'], look: 'Du vin de Rhodes, année du consulat d\'on ne sait plus qui. Vides. Il y a quelque chose au fond de la petite.', take: async () => { if (await trouve('tesson_alx')) await D('*pose crouch\nUn tesson, avec dix lignes d\'une petite écriture appliquée. Un écolier. Le même devoir, dix fois. Fahmy me le laisse : il en a une caisse. Les écoliers non plus n\'ont pas changé.'); else await D('Du sable, un scorpion. Je repose le scorpion.'); }, geste: 'crouch', pensee: { take: 'Regarder au fond de l\'amphore', look: 'Regarder les amphores' } },
    theodolite: { n: 'le théodolite', p: [[535, 580], [585, 575], [585, 640], [620, 795], [560, 700], [525, 790], [548, 640]], at: [570, 850, 'b'], look: 'Je regarde dans la lunette. Elle est braquée sur la terrasse de l\'hôtel. Fahmy surveillait ses caisses d\'ici, à cinq kilomètres.', pensee: 'Regarder dans la lunette' },
    tente: { n: 'la tente', p: [[60, 390], [320, 355], [495, 515], [400, 540], [250, 480], [160, 480], [60, 500]], look: 'Une toile de l\'armée, une table, une lampe. Il y a passé quatorze étés. Il y a aussi une photo de sa femme, qui tient un œuf et qui ne sourit pas.' },
    microscope: { n: 'le microscope', p: [[300, 590], [330, 580], [335, 660], [300, 665]], at: [350, 880, 'b'], look: 'Il sert à regarder la poussière. Dans ce métier, la poussière, c\'est le témoin principal.' },
    soleil: { n: 'le soleil', r: [634, 514, 84, 80], look: 'Il lui reste moins d\'une heure. « Quand le soleil se couche, le phare le rend à la terre. » Je n\'ai jamais eu un rendez-vous aussi précis avec quelqu\'un d\'aussi vieux.' },
    ville: { n: 'la ville, au loin', p: [[600, 630], [650, 590], [760, 580], [960, 560], [1040, 540], [1130, 580], [1120, 645], [760, 640]], look: 'Alexandrie, à cinq kilomètres. Les façades sont roses pour dix minutes. Derrière le fort, même les cuirassés doivent être roses. Ils doivent détester ça.' },
    retour: { n: 'le chemin de la corniche', p: [[640, 740], [760, 740], [900, 765], [900, 790], [640, 790]], at: [720, 835, 'b'], look: 'Le chemin qui longe l\'eau, jusqu\'à l\'hôtel.', exit: async () => { if (!F.alx_innocent) { await D('Si je m\'en vais maintenant, j\'aurai l\'air d\'un homme qui a téléphoné.'); return null; } await D('Le soleil n\'attendra pas que j\'aille prendre un café.'); return null; }, pensee: 'Retourner à l\'hôtel|Regarder le chemin' },
  },
});
/* deux gerbes d'eau, très loin, au pied des colonnes */
const alxEau = [];
function alxGerbes(c) {
  for (const [x, y, t] of alxEau) { const u = (G.time - t) / 1.1; if (u < 0 || u > 1) continue; c.save(); c.globalAlpha = 1 - u * u; c.strokeStyle = '#1d4a55'; c.fillStyle = '#e9f4ee'; c.lineWidth = 1.2;
    for (let j = 0; j < 9; j++) { const a = (j - 4) * .17, v = 84 - Math.abs(j - 4) * 9, X = x + Math.sin(a) * v * 1.2 * u, Y = y - v * 2.4 * u * (1.05 - u); c.beginPath(); c.arc(X, Math.min(y, Y), 5.2 - 2.6 * u, 0, 7); c.fill(); c.stroke(); }
    c.beginPath(); c.ellipse(x, y, 10 + 34 * u, 2 + 5 * u, 0, 0, 7); c.strokeStyle = '#e9f4ee'; c.lineWidth = 2; c.stroke(); c.restore(); }
}
/* le bloc de la grue (angle de sa corde, puis sa place en vol) ; vol : les deux gardes sont en l'air */
const ALX = { x: 1471, y: 364, h: 171, palan: 0, sur: 0, nu: 0, vol: 0, tape: 0, bar: 0, bx: 0, by: 0, sens: 1, coup: 0 };
/* la dalle tourne autour de son bord gauche, d'un angle ALX.tape : où va ce qui était en x, y */
const alxLevier = (x, y) => { const t = ALX.tape * Math.PI / 180, X = x - 1858, Y = y - 940; return [1858 + X * Math.cos(t) + Y * Math.sin(t), 940 - X * Math.sin(t) + Y * Math.cos(t)]; };
/* le palan, le bloc et Indy pendent à la poulie du haut (1470, 108), d'un seul tenant. a : l'angle ; à droite, la charge vient aussi vers nous et grandit d'autant */
const ALXPOULIE = [1470, 108], alxTourne = (p, a) => { p.fx = { rot: { v0: -a, v1: -a, t: 0, d: .001 } }; };
const alxPend = (a, quoi = 7) => { const P = G.room.props, r = a * Math.PI / 180, s = 1 + .4 * Math.max(0, a / 50) ** 1.3, met = (p, dist, cote, h) => { const X = ALXPOULIE[0] + s * (dist * Math.sin(r) + cote * Math.cos(r)), Y = ALXPOULIE[1] + s * (dist * Math.cos(r) - cote * Math.sin(r)); alxTourne(p, a); return [X, Y + h * s / 2, h * s]; };
  ALX.a = a; ALX.s = s; if (quoi & 1) [P.palan.x, P.palan.y, P.palan.h] = met(P.palan, 46, -1, 88); if (quoi & 2) [ALX.x, ALX.y, ALX.h] = met(P.bloc2, 170.5, 1, 171); if (quoi & 4) [P.surbloc.x, P.surbloc.y, P.surbloc.h] = met(P.surbloc, 107, 15, 165); };
async function alxGarde() {
  await D(alxSuite('alx_gn', [`SBI: Herr Doktor Jones! Alles nach Plan!
Il me salue. Il est content de me voir. Il a reçu mes instructions, elles étaient très claires.
Vous devez partir.
SBI: Ha! Das haben Sie auch gesagt.
J'avais prévenu, paraît-il, que quelqu'un viendrait me contredire.`, `SBI: « Wenn ich etwas anderes sage, glauben Sie mir nicht. »
« Si je dis autre chose, ne me croyez pas. » C'est très fort. Je me suis interdit de me croire.`]));
}
async function alxFahmy3() {
  if (!F.alx_innocent) return tree('alx_fah3', [
    { q: 'Je n\'ai téléphoné à personne.', a: `FAH: Le chef de chantier vous a eu au bout du fil. C'était votre voix. Je l'ai fait décrire. « Grave, fatiguée, un peu de poussière. »
C'est ma voix.
FAH: Vous voyez.` },
    { q: 'Qu\'est-ce que j\'ai dit, exactement ?', a: `FAH: De renvoyer les hommes. Que vos équipes prendraient la suite. Et ces messieurs sont arrivés dans la demi-heure, avec un camion.
FAH: Tout est noté sur le cahier, à côté du téléphone. Mon chef de chantier note tout. C'est moi qui l'ai formé.` },
    { q: 'Je peux prouver que ce n\'était pas moi.', if: () => has('alx_appel'), keep: 1, a: () => alxPreuve() },
    { q: 'Laissez-moi une minute.', end: 1, s: 'Laissez-moi une minute.' },
  ]);
  if (F.alx_carteok) return;
  await tree('alx_fah4', [
    { q: 'Y a-t-il un autre chemin ?', if: () => !F.alx_dalle, keep: 1, a: () => voie('equipe') ? alxCale() : D(`FAH: Par la mer, il y a une cale. Il faudrait une barque, et un homme de confiance pour la tenir.
${voie('ruse') ? 'Je préfère qu\'on m\'ouvre la porte. Ils obéissent à ma voix, après tout.' : 'Trop long. Il y a deux tonnes de pierre au-dessus de leurs têtes, et personne ne semble y penser.'}`) },
    { q: 'Vous m\'en voulez encore ?', a: `FAH: J'ai cru une voix parce qu'elle était agréable. À mon âge.
FAH: J'aurais dû me méfier. Vous n'êtes jamais agréable plus d'une minute.` },
    { q: 'Le soleil baisse.', end: 1 },
  ]);
}
async function alxLeila3() {
  await tree('alx_lei3', [
    { q: 'Vous, vous me croyez ?', a: `LEI: Bien sûr.
Pourquoi ?
LEI: Cette voix a dit « Je vous rendrai tout ». Et elle a dit « cher ami ».
*wait 400
LEI: Je vous connais depuis dix-huit jours, Jones. Vous n'avez jamais fini une phrase gentille.` },
    { q: 'Comment font-ils ?', a: () => D(`LEI: Ils ont des heures de vous. ${F.alx_sorbonne ? 'La Sorbonne, avec les questions du public.' : 'Votre cours à la Sorbonne, sans doute. Il y avait une machine sous le pupitre.'} Ils coupent, ils recollent. La salle est restée collée derrière les mots.
LEI: Et ça ne respire pas. C'est ce qu'elle a de plus réussi, et c'est ce qui la trahit. Vous, vous respirez tout le temps. On vous entend venir.`) },
    { q: 'On continue.', end: 1 },
  ]);
}
async function alxFeuille() {
  if (has('alx_appel') || F.alx_innocent) return D('J\'ai la bonne page. Le reste du cahier parle d\'un âne.');
  await D(`*sfx papier
*give alx_appel
« Seize heures vingt. Appel du docteur Jones. » Il a tout noté, même les silences. Ou plutôt : l'absence de silences.
*pts alx_appel 5`);
}
async function alxPreuve() {
  if (F.alx_innocent) return D('FAH: J\'ai dit que je vous croyais. Je ne le dirai pas trois fois.');
  if (!has('alx_appel')) return D('FAH: « Je n\'ai pas téléphoné » n\'est pas une preuve. C\'est une phrase. Il me faut des détails, docteur Jones. Je suis archéologue.\nLe chef de chantier a pris des notes, à côté du téléphone.');
  const ok = await essai('deduction', { titre: 'La voix qui n\'était pas la mienne', aide: 'Cinq détails de l\'appel, cinq explications. Cliquez une case pour changer la réponse.', sujets: ['L\'heure : 16 h 20', 'Il ne respire jamais', 'On tousse derrière lui', '« Parlate, Catania »', '« Je vous rendrai tout »'], cases: ['L\'appel vient de Sicile', 'C\'est une machine', 'J\'ai avoué le contraire', 'Ma carte est tamponnée', 'Mon cours à la Sorbonne'], bon: [3, 1, 4, 0, 2], indices: ['La pointeuse de la bibliothèque est réglée sur le soleil.', 'Deux minutes de phrases, d\'un seul trait.', 'Le 20 juin, j\'ai parlé devant huit cents personnes, à Paris.', 'Les opératrices italiennes annoncent toujours la ville.', 'Ce matin, au sujet d\'un canard, je n\'ai rien promis.'], non: 'FAH: Il y a un détail qui ne va pas avec son explication. Je ne corrige pas les copies à moitié justes.' });
  if (!ok) return;
  F.alx_innocent = 1; await D(`*lose alx_appel
FAH: « Seize heures vingt. » Votre carte aussi. Vous étiez devant ma pointeuse.
*wait 600
FAH: Et vous m'avez dit la vérité ce matin. Un homme qui avoue le canard ne promet pas de tout rendre l'après-midi.
*wait 700
FAH: Docteur Jones, je vous dois...
*sfx cloche
Le téléphone.
*pts alx_innocent 15`);
  await alxMoiMeme();
}
async function alxMoiMeme() {
  music('danger'); await D(`*walk 330 880 l
*decroche tel
*wait 300
Allô ?
TEL: Bonjour, docteur Jones.
Qui est à l'appareil ?
*wait 500
TEL: Vous-même.
*wait 1200
C'est ma voix. C'est ma voix après une bonne nuit.
TEL: Je suis ravi de pouvoir vous aider. Avez-vous une question ?
*wait 400
Où êtes-vous ?
TEL: C'est une excellente question. Je vous remercie de me l'avoir posée.
*wait 600
Leïla s'est approchée. Elle regarde le combiné, puis ma bouche. Elle vérifie que je ne parle pas.
TEL: Vous êtes fatigué. Rentrez chez vous. Vous l'avez dit à la Sorbonne, le 20 juin. J'ai seulement changé l'ordre des mots.
Je n'ai jamais dit ça.
TEL: Vous avez tout à fait raison, et je vous prie de m'excuser. Vous l'avez pourtant dit.
*wait 700
*sfx declic
KES: Elle est mieux que vous, n'est-ce pas ? Elle ne se fâche jamais.
Kessler.
KES: Je l'écoute le soir. J'ai l'impression de travailler avec vous. Vous êtes un collaborateur délicieux.
*wait 500
KES: La semaine prochaine, vous annoncerez quelque chose à la radio, docteur Jones. Vous serez très convaincant. Je voulais que vous soyez le premier informé.
*sfx declic
*raccroche
*wait 500
FAH: Qui était-ce ?
Moi. J'étais très bien.`); music('alexandrie');
  await D(`LEI: Le soleil, Jones.
*wait 300
Il reste une demi-heure, deux hommes en gris et une dalle. ${voie('ruse') ? 'Et ils ont l\'ordre d\'obéir à cette voix-là.' : voie('equipe') ? 'FAH: Il y a peut-être un autre chemin. Mais il faudrait que nous soyons plusieurs. Et de bonne humeur.' : 'Et là-haut, deux tonnes de pierre qui ne demandent qu\'à descendre.'}`);
}
async function alxDalle() {
  if (!F.alx_innocent) return D('FAH: Éloignez-vous de cette dalle !\nJ\'aimerais d\'abord ne plus être mon propre complice.');
  return D(voie('ruse') ? 'SBI: Nein, nein, Herr Doktor! Sie haben gesagt: zu lassen!\nJ\'ai dit de la laisser fermée. Alors il faut que je dise autre chose. Moi, enfin, l\'autre moi. Au téléphone.' : voie('equipe') ? 'Elle pèse une tonne et demie, et elle a deux gardes. Fahmy parlait d\'un autre chemin.' : 'À la main ? Non. Elle pèse une tonne et demie. Il me faut quelque chose qui en pèse deux. Ça tombe bien.');
}
/* --- ruse : imiter sa propre imitation --- */
async function alxTelephone() {
  if (!F.alx_innocent && !(voie('ruse') && has('alx_appel') && !F.alx_ligne)) return D(F.alx_ligne ? 'La ligne est prête. Mais Fahmy me regarde comme on regarde un téléphone. Il faut d\'abord qu\'il me croie.' : has('alx_appel') ? 'FAH: Vous avez assez téléphoné pour aujourd\'hui.' : 'FAH: Encore ?\nIl y a une feuille, à côté. Commençons par lire ce que j\'ai dit.');
  if (!F.alx_innocent) await D('FAH: Vous avez assez téléphoné pour aujourd\'hui.\nJe ne téléphone pas. Je répare.\nLEI: C\'est moi qui répare. Lui, il tient les fils.');
  if (F.alx_dalle) return D('Il n\'y a plus personne au bout. J\'aurais aimé me dire au revoir.');
  if (!voie('ruse')) return D(voie('equipe') ? 'Appeler qui ? Tous ceux dont j\'ai besoin sont ici. Même celui qui se croit caché derrière un palmier.' : 'J\'ai assez parlé avec moi-même. Passons aux arguments lourds.');
  if (!F.alx_ligne) {
    const ok = await essai('branche', { titre: 'La ligne du chantier', aide: 'Tirez un fil de chaque borne de gauche vers la bonne borne de droite. Le mode d\'emploi est collé dans le couvercle.', g: ['Le combiné', 'La pile', 'La terre'], d: ['Le fil noir', 'Le fil gris', 'Le fil rouge'], bon: [1, 2, 0], bouton: 'Tourner la manivelle' });
    if (!ok) return D('LEI: « Noir, à la terre. Rouge, à la pile. Gris, ne pas toucher. » C\'est donc celui-là qu\'il faut toucher. Les militaires sont des gens très clairs.');
    F.alx_ligne = 1; if (!F.alx_innocent) return D('*sfx etincelle\nLEI: Vous êtes sur leur poste, près de la dalle. Quand vous voudrez.\nFAH: Quand JE voudrai. Et je n\'ai pas fini de vous en vouloir.');
    await D(`*sfx etincelle
LEI: Vous êtes sur leur poste. Souvenez-vous : vous n'êtes pas vous. Vous êtes l'autre.
Poli. Ravi. Sûr de tout.
LEI: Et ne respirez pas.`);
  }
  const { s1, s2 } = G.room.actors; [s1, s2].forEach(a => tourne(a, 'r'));
  try { return await alxImite(); } finally { await raccroche(); [[s1, 1], [s2, 1]].forEach(([a, f]) => { tourne(a); a.flip = !!f; }); }
}
async function alxImite() {
  await D(`*walk 330 880 l
*decroche tel
Je parle tout bas, la main en cornet autour du combiné. Le vent du large fait claquer la toile. À dix mètres, on ne m'entendra que dans l'écouteur.`);
  await D('*sfx cloche\nPrès de la dalle, une boîte sonne. L\'homme au guide décroche. Il me tourne le dos. Je suis à dix mètres.\nSBI: Ja? Wer spricht?\nQui parle.');
  const a = await choose(['Euh... C\'est Jones.', 'Ici le docteur Jones. Je suis ravi de vous entendre.', 'Devinez.']);
  if (a !== 1) return D('*wait 400\nSBI: ... Das ist der Echte!\n« C\'est le vrai ! » Il raccroche, vexé. J\'hésite trop, je suis trop bref. La machine, elle, est toujours enchantée.');
  await D('SBI: Ah! Herr Doktor! Sollen wir den Stein bewachen?\nFaut-il continuer à garder la pierre.');
  const b = await choose(['Non ! Surtout pas !', 'Attendez, je réfléchis.', 'C\'est une excellente question. Ouvrez-la, puis allez voir les pyramides.']);
  if (b !== 2) return D('*wait 400\nSBI: ... Er denkt nach. Das ist der Echte!\nJ\'ai réfléchi. Ou j\'ai crié. L\'autre ne fait ni l\'un, ni l\'autre. Il félicite, puis il ordonne.');
  await D('SBI: Aber... Sie haben gesagt, wir sollen Ihnen nicht glauben, wenn...\nJe leur avais dit de ne pas me croire si je changeais d\'avis.');
  const c = await choose(['Vous avez tout à fait raison. Je ne me suis pas trompé. Ouvrez.', 'C\'est vrai, c\'est embarrassant.', 'Qui est sûr de quoi que ce soit, mon vieux ?']);
  if (c !== 0) return D('*wait 400\nSBI: ... Er zweifelt! Das ist der Echte!\nJ\'ai douté. Une seconde. C\'est à ça qu\'ils me reconnaissent.');
  await D(`*wait 700
SBI: Jawohl, Herr Doktor!
Il raccroche. Il est rassuré. J'ai dit deux choses contraires avec une assurance parfaite.
*raccroche
*cam 1500`); await Promise.all([vers('SBR', 1990, 872), vers('SBI', 1775, 905)]);
  await D(`*wait 300
*noir
*sfx mecanisme
*sfx pierre
*shake 14
Ils s'y mettent tous les deux. Le treuil, la corde, la dalle. Ils soulèvent en vingt minutes ce que Fahmy tapote depuis quatorze ans.
*sfx moteur
Et ils partent vers le sud, dans leur camion, avec le guide touristique.
*set alx_dalle
*jour
*wait 1100
*cam x
FAH: Ils n'arriveront pas avant demain matin.
LEI: Qu'est-ce que ça fait, d'être aussi sûr de soi ?
*wait 500
C'est reposant. J'aurais pu leur faire faire n'importe quoi.
*wait 400
Je raccroche assez vite.
*pts alx_voie 20`);
}
/* --- équipe : Vale, Fahmy, Leïla et une barque trop petite --- */
/* il arrive à pied par le bord gauche, hors de la zone de marche : « *entre » ne sait pas partir de là */
async function alxValeVient() {
  const v = G.room.actors.val, but = [262, 968]; if (presse()) { [v.x, v.y] = but; F.alx_eq1 = 1; return; }
  await loadAll(sheetNames('pj_vale')); [v.x, v.y] = [-95, 958]; v.flip = false; F.alx_eq1 = 1; G.hero.dir = 'l'; await planchePrete(v, 'm'); await suit(v, [[v.x, v.y], but]); v.flip = false;
}
async function alxCale() {
  if (!F.alx_eq1) { await D(`FAH: Sous la tour, côté mer, il y a une cale antique. Le fond du mur sonne creux. Je n'ai jamais su où, je n'ai pas assez d'oreille.
LEI: Moi, j'ai l'oreille. Mais il faut quelqu'un qui sache écouter la pierre. Un spécialiste des lieux qui répondent.
*wait 900
Elle ne l'a pas nommé. Personne ne l'a nommé.
FAH: Celui de la page cent douze.
*wait 500
Je me retourne. Derrière le troisième palmier, il y a une paire de lunettes. Elle nous suit depuis l'hôtel.`); await alxValeVient(); await D(`VAL: Je passais.
*wait 600
*noir
*sfx splash
Une felouque de pêcheur, à deux places. Moi à la rame, un passager devant. De l'autre côté de l'anse, il y a la cale.
*jour
FAH: Je ne reste pas seul avec cet homme. Je pourrais lui parler de la confiture.
LEI: Je ne reste pas seule avec lui non plus.
*wait 500
VAL: Je peux nager.
FAH: Non !
LEI: Non !
Ils sont donc d'accord sur un point.`); }
  const ok = await essai('traversee', { titre: 'La barque des gens fâchés', aide: 'Cliquez un passager pour l\'embarquer ou le débarquer, puis traversez. Vale ne peut rester seul ni avec Fahmy, ni avec Leïla.', passagers: ['Vale', 'Fahmy', 'Leïla'], conflits: [[0, 1, 'FAH: Page cent douze, professeur. Parlons-en. Jones ! Revenez !'], [0, 2, 'LEI: Je ne reste pas seule avec lui. Pas encore.']], places: 1, rives: ['La plage', 'La cale'] });
  if (!ok) return D('FAH: Nous n\'allons pas passer la soirée sur l\'eau. Le soleil descend, et moi, je m\'échauffe.');
  /* les sept passages, vus du muret : la barque sort à gauche, disparaît derrière les rochers à droite, et revient */
  await D('*noir'); const h = G.hero, { s1, s2, val, fah, lei } = G.room.actors, vues = !presse(); h.cache = 1; for (const a of [val, fah, lei]) a.parti = 1; [h.x, h.y] = [880, 850];
  if (vues) { ALX.bar = 1; ALX.bx = 560; await loadAll(sheetNames('ha_cote')); G.tmpActors._rame = { c: 'G', img: 'ha_cote', id: '_rame', x: 560, y: 716, h: 58, z: 5, noShadow: 1, deco: 1, fixe: 1, pose: 7 }; cadreVers(cadreGros(970, 665, 3), 1); }
  await D('*jour'); const compte = D('Vale. Retour à vide. Fahmy. Retour avec Vale. Leïla. Retour à vide. Vale encore.');
  if (vues) { for (const [sens, qui] of [[1, 'VAL'], [-1], [1, 'FAH'], [-1, 'VAL'], [1, 'LEI'], [-1]]) await alxPassage(sens, qui, 1150); }
  await compte; const der = vues && alxPassage(1, 'VAL', 4600); await D('VAL: J\'ai traversé trois fois. J\'ai l\'impression d\'être une chèvre.'); await der;
  /* là-haut, les deux gardes sont assis sur la dalle ; on frappe dessous */
  await D('*noir'); ALX.bar = 0; for (const k of ['_rame', '_passe']) vanish(k); [h.x, h.y] = [1180, 900]; const G2 = [[s1, 1850, 926, true], [s2, 1988, 934, false]];
  for (const [a, x, y, fl] of G2) { [a.x, a.y] = [x, y]; a.fixe = 1; a.flip = fl; if (vues) a.ko = { t: G.time - 9, fl }; } if (vues) { await loadAll(sheetNames('ab_sbire')); cadreVers(cadreGros(1520, 760, 1.5), 1); }
  const toc = async () => { sfx('bois'); poussiere(1850, 940); poussiere(2030, 940); await alxJoue(240, u => { for (const [a, , y] of G2) a.y = y - 13 * Math.sin(Math.PI * u); }); await wait(260); };
  await D('*jour\nIls sont tous les trois debout dans la cale, à un mètre l\'un de l\'autre. Ils regardent le mur. C\'est plus facile de regarder un mur ensemble.'); await toc();
  await D('VAL: Plus à gauche.'); if (s1.ko) s1.ko.fl = false; await toc(); await D('LEI: Plus bas.'); if (s2.ko) s2.ko.fl = true; await toc();
  await D(`*wait 300
VAL: Là.
LEI: Là.
*wait 700
Ils l'ont dit en même temps. Elle a failli sourire. Elle a rattrapé ça juste avant le bord.
*sfx pierre
*shake 16`); const dit = D('Fahmy a poussé. Une dalle pivote, à l\'intérieur du mur. Et là-haut, dans l\'escalier, celle du chantier se soulève toute seule, comme l\'autre plateau d\'une balance.');
  await Promise.race([dit, wait(4600)]); sfx('boom'); shake(20); if (vues) cadreVers(null, 800); await alxCatapulte(); await dit;
  await D(`FAH: Mes deux gardes étaient assis dessus.
VAL: Je tiens la barque. Allez-y. Je suis très bon pour attendre.
*set alx_valebarque
*pts alx_voie 20
*noir`); h.cache = 0; await go('alx_hypogee', 'def');
}
/* un passage : Indy rame à l'arrière, son passager est devant */
async function alxPassage(sens, qui, ms) {
  const g = G.tmpActors._rame; vanish('_passe'); const p = qui && (G.tmpActors._passe = { c: qui, id: '_passe', x: 560, y: 716, h: 56, z: 5, noShadow: 1, deco: 1, fixe: 1, manies: [] }); sfx('eau'); ALX.sens = sens;
  await alxJoue(ms, u => { ALX.bx = sens > 0 ? 560 + 560 * u : 1120 - 560 * u; ALX.by = Math.sin(G.time * 5) * 1.2; ALX.coup = u * Math.max(2, Math.round(ms / 700)) * 2 * Math.PI; if (g) { g.pose = Math.sin(ALX.coup) > 0 ? 6 : 7; g.x = ALX.bx - sens * (g.pose === 6 ? 32 : 24); g.y = 716 + ALX.by; g.flip = sens < 0; } if (p) { p.x = ALX.bx + sens * 22; p.y = 716 + ALX.by; p.flip = sens < 0; } });
}
function alxRame(c) {
  if (!ALX.bar) return; c.save(); c.beginPath(); c.rect(652, 600, 296, 139); c.clip(); c.lineCap = 'round'; const s = ALX.sens, x = ALX.bx - s * 14, y = 692 + ALX.by, a = Math.sin(ALX.coup) * 17, l = Math.cos(ALX.coup) * 3;   // la rame, dehors, devant la coque
  for (const [w, k] of [[3.4, '#2a160c'], [2, '#b98348']]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(x - a, 727 + l); c.stroke(); c.lineWidth = w + 2.2; c.beginPath(); c.moveTo(x - a * .8, 720 + l); c.lineTo(x - a, 727 + l); c.stroke(); } c.restore();
}
/* la dalle bascule autour de son bord gauche et lance les deux gardes dans la mer, loin derrière. En tombant de l'autre côté, elle ouvre le puits. */
POSES.lancer = ['hi_lancer', 0]; ASSIS.lancer = 1; POSES.tombe_droit = ['hi_tombe', 0]; ASSIS.tombe_droit = 1;
async function alxCatapulte(suite) {
  const { s1, s2 } = G.room.actors;
  if (!presse()) {
    ALX.vol = 1; const P = [s1, s2].map(a => [a, a.x, a.y]); await loadAll(['ab_sbire', 'ab_sbire2', 'pj_sbire_air', 'pj_sbire2_air'].flatMap(sheetNames)); geste('SBI', '-'); geste('SBR', '-'); for (const [a, b] of [[s1, 'ab_sbire'], [s2, 'ab_sbire2']]) { a.h = depthH(a.y) * .91; a.img = b; a.pose = 6; a.ko = null; a.noShadow = 1; a.z = 935; }   // ils perdent l'équilibre
    await alxJoue(420, u => { ALX.tape = 52 * u * u + .01; G.room.props.bascule.fx = { rot: { v0: -ALX.tape, v1: -ALX.tape, t: 0, d: .001 } }; if (suite) suite(); P.forEach(([a, x, y]) => { [a.x, a.y] = alxLevier(x, y); }); });
    F.alx_dalle = 1; ALX.tape = 0; sfx('pierre'); poussiere(1935, 930); P.forEach(p => { p[1] = p[0].x; p[2] = p[0].y; }); [[s1, 'pj_sbire_air'], [s2, 'pj_sbire2_air']].forEach(([a, b]) => { a.img = b; a.pose = 0; a.h *= 1.11; a.y -= a.h * .3; });   // puis ils partent sur le dos, les bottes en l'air
    await alxJoue(720, u => P.forEach(([a, x, y], i) => { const v = Math.min(1, u * (1.12 - i * .12)); a.x = x - 150 * v; a.y = y - 1000 * v * (1.35 - .35 * v); }));
    await wait(350); P.forEach(([a], i) => { a.h = 58; a.z = 1; a.masque = 716 + i * 10; }); let eau = 0;   // loin derrière, ils retombent dans la mer
    await alxJoue(1050, u => P.forEach(([a], i) => { const v = Math.max(0, Math.min(1, u * 1.18 - i * .18)); a.x = 872 - i * 66 - 62 * v; a.y = 90 + 690 * v * v; if (a.y > a.masque && !(eau & 1 << i)) { eau |= 1 << i; alxEau.push([a.x, a.masque, G.time]); sfx('splash'); } }));
  }
  F.alx_dalle = 1; ALX.vol = ALX.tape = ALX.nu = 0; for (const [a, x, y] of [[s1, 1640, 872], [s2, 1795, 908]]) { a.x = x; a.y = y; a.h = a.z = a.masque = undefined; a.fixe = a.noShadow = 0; a.flip = true; a.ko = null; delete a.img; delete a.pose; }
}
/* --- action : deux tonnes de bonne volonté --- */
async function alxGrue() {
  if (!F.alx_innocent) return D('FAH: Et maintenant, la grue !\nChaque chose en son temps. D\'abord, je dois redevenir un honnête homme.');
  if (F.alx_dalle) return D('Elle a fait sa journée.');
  if (!voie('action')) return D(`Lâcher deux tonnes de pierre sur un chantier de fouilles, devant l'archéologue ? ${voie('ruse') ? 'J\'ai une voix toute neuve au téléphone. Essayons d\'abord de m\'obéir.' : 'Fahmy vient à peine de me pardonner un canard. Demandons-lui plutôt s\'il existe un autre chemin.'}`);
  await D('Le fouet jusqu\'au crochet. Le crochet jusqu\'au bloc. Le bloc jusqu\'au bord de la dalle. Et moi, quelque part au milieu.\nFAH: Vous n\'allez pas faire ça.\nSi.\nFAH: J\'ai une assurance contre l\'incendie, contre le vol et contre les consuls. Je n\'ai rien contre vous.');
  const ok = await essai('lance', { titre: 'Deux tonnes, à la main', aide: 'Cliquez (ou espace) quand l\'aiguille passe dans la zone claire : attraper le crochet, se balancer, lâcher.', cible: .7, large: .15, vitesse: 1.9, n: 3, non: 'Le bloc passe au-dessus de tout le monde, dit bonjour et revient. On recommence.' });
  if (!ok) return D('SBI: Was macht er da oben?\nIls me regardent avec intérêt. L\'un des deux propose un avis.');
  F.alx_bloc = 1; alxPend(0); const h = G.hero, { s1, s2, lei, fah } = G.room.actors, vu = !presse(); if (!HEADLESS) loadAll(['hi_lancer', 'hi_elingue', 'hi_tombe', 'pj_sbire_lit', 'pj_sbire_air', 'pj_sbire2_air', 'ab_sbire', 'ab_sbire2'].flatMap(sheetNames)); await Promise.all([walkTo(1296, 872, 'r', true), vers('SBI', 1878, 884), vers('SBR', 1985, 880)]);
  for (const a of [s1, s2]) { a.fixe = 1; a.flip = false; a.colle = 1; } if (vu) { s1.img = 'pj_sbire_lit'; s1.pose = 0; }   // ils sont revenus à leur poste, derrière la dalle ; ils nous tournent le dos, et l'un a rouvert son guide
  for (const a of [lei, fah]) { a.fixe = 1; a.flip = false; }   // eux deux ne le quittent pas des yeux
  h.dir = 'r'; if (vu) {   // le bras part en arrière, puis tout en haut : la mèche monte jusqu'à l'anneau
    h.pose = 'fouet1'; await wait(260); h.pose = 'fouet2'; await wait(180); h.pose = 'lancer'; const H = depthH(h.y), m = [.38, .965]; sfx('fouet'); SCENE.corde = { x: 1470, y: 193, x0: h.x + m[0] * H, y0: h.y - m[1] * H, t: G.time, d: .4, vol: 1, crochet: 0, cuir: 1, main: m }; await wait(400);
    Object.assign(SCENE.corde, { vol: 0, fixe: 1, tend: 1, t: G.time }); eclat(1470, 193); }
  await D('*sfx bois\nUn. Le crochet.');
  /* un élan jusque sous la grue, puis il monte au fouet, main sur main, jusque sur le bloc */
  if (!presse()) {
    const x0 = h.x, y0 = h.y, H0 = depthH(y0); G.room.noShadow = 1; h.z = 992; Object.assign(SCENE.corde, { main: null, incl: .95 }); sfx('vent'); cadreVers(cadreGros(1640, 420, 1.4), 1900);
    await alxJoue(800, u => { const e = u * u * (3 - 2 * u); h.pose = 'balance'; h.hf = H0 + (235 - H0) * e; h.x = x0 + (1470 - x0) * e; h.y = y0 + (640 - y0) * e + Math.sin(e * Math.PI) * 22; });
    h.dir = 'b'; Object.assign(SCENE.corde, { main: [0, .98], incl: null }); let n = 0; await alxJoue(1250, u => { const k = Math.floor(u * 6); if (k !== n) { n = k; sfx('step'); } h.pose = k % 2 ? 'echelle2' : 'echelle1'; h.hf = 235 - 87 * u; h.y = 640 - 343 * u; h.x = 1470 + 12 * u; });
    SCENE.corde = null; h.cache = 1; [h.x, h.y] = [1485, 297]; ALX.palan = ALX.sur = 1; sfx('bois');
  }
  /* debout sur le bloc, il le met en branle : chaque balancement va plus loin, au-dessus de l'échafaudage, puis au-dessus des deux gardes */
  const T = 2.5; let ph = 0, av = 0, der = G.time; const pousse = ok => new Promise(r => { if (presse()) return r(); der = G.time; (function q() { if (presse() || ok()) return r(); const dt = Math.min(.05, G.time - der), c0 = Math.sin(ph); der = G.time; ph += dt * 2 * Math.PI / T; av = Math.min(50, av + dt * 7.5); const c = Math.sin(ph); if (c0 * c < 0) sfx('vent'); alxPend(c > 0 ? av * c : av * .62 * c); h.x = G.room.props.surbloc.x; h.y = G.room.props.surbloc.y; h.hf = ALX.s * 146; requestAnimationFrame(q); })(); }), prochain = f => Math.ceil((ph / 2 / Math.PI) - f) * 2 * Math.PI + f * 2 * Math.PI;
  let fini = 0; const dit = D('*sfx vent\nDeux. L\'élan. L\'échafaudage passe sous mes bottes, puis deux nuques rasées, puis un guide touristique ouvert à la page « Pyramides ».').then(() => { fini = 1; });
  await pousse(() => fini && av > 38); await dit;
  /* les gardes l'entendent : un pas en arrière, et les voilà debout sur la dalle */
  delete s1.img; delete s1.pose; s1.flip = s2.flip = true; geste('SBI', 5, 9); geste('SBR', 5, 9); fini = 0; const recule = async (a, x, y, ms) => { await wait(ms); const [ax, ay] = [a.x, a.y]; await alxJoue(300, u => { a.x = ax + (x - ax) * u; a.y = ay + (y - ay) * u - 26 * Math.sin(Math.PI * u); }); sfx('pas'); };
  const cri = Promise.all([D('SBI: Achtung!'), recule(s1, 1950, 918, 380), recule(s2, 2022, 922, 560)]).then(() => { fini = 1; }); await pousse(() => fini); await cri;
  let but = prochain(.02); await pousse(() => ph >= but); but = prochain(.25); let tient = null; const trois = D('Trois.').then(() => { if (tient) h.pose = tient; }); await pousse(() => ph >= but);
  /* il lâche tout au bout du balancement : le bloc file vers le bord de la dalle, et lui saute de l'autre côté */
  if (!presse()) {
    alxPend(ALX.a); const P = G.room.props, [bx, by, bh, a0, hx0, hy0, h0, t0] = [1470 + 215 * ALX.s * Math.sin(ALX.a * Math.PI / 180), 108 + ALX.s * (215 * Math.cos(ALX.a * Math.PI / 180) + 37), 74 * ALX.s, ALX.a, P.surbloc.x, P.surbloc.y, 146 * ALX.s, G.time], H1 = depthH(884); sfx('rate'); sfx('metal'); cadreVers(null, 420); ALX.sur = 0; ALX.nu = 1; [ALX.x, ALX.y, ALX.h] = [bx, by, bh]; [h.x, h.y, h.hf, h.dir, h.cache, h.pose] = [hx0, hy0, h0, 'r', 0, tient = 'tombe_droit'];
    (function vide() { const t = G.time - t0; if (t > 4.5 || G.room.props !== P) { ALX.palan = 0; return; } alxPend(a0 * Math.cos(t * 2 * Math.PI / 1.7) * Math.exp(-t * .9), 1); requestAnimationFrame(vide); })();   // la poulie vide se balance encore, puis se calme
    const saut = alxJoue(780, u => { h.x = hx0 + (1500 - hx0) * u; h.y = hy0 + (884 - hy0) * u * u - 60 * u * (1 - u); h.hf = h0 + (H1 - h0) * u; }).then(() => { h.pose = tient = 'chute'; h.hf = h.z = null; G.room.noShadow = 0; sfx('pas'); poussiere(1500, 888); });
    await alxJoue(540, u => { ALX.x = bx + (1776 - bx) * u; ALX.y = by + (962 - by) * u * u; ALX.h = bh + (104 - bh) * u; alxTourne(P.bloc2, a0 * (1 - u)); }); geste('LEI', 5, 2.4); geste('FAH', 5, 3); void saut;
  }
  /* deux tonnes sur un bord : la dalle bascule sous leurs bottes, comme l'autre plateau d'une balance, et les lance en l'air */
  sfx('boom'); sfx('eboulis'); shake(34); poussiere(1800, 950);
  await alxCatapulte(); await trois; tient = null; SCENE.corde = null; ALX.sur = 0; G.room.noShadow = 0; [h.x, h.y, h.dir, h.cache, h.hf, h.z] = [1500, 884, 'r', 0, null, null]; for (const a of [lei, fah]) delete a.fixe; for (const a of [s1, s2]) delete a.colle; fah.flip = true; delete lei.flip;
  await D(`*pose
*wait 700
Le bloc est tombé juste au bord de la dalle. Elle s'est levée d'un coup. Les deux hommes en gris étaient debout de l'autre côté. Ils ne sont plus nulle part.
LEI: Ils sont dans la mer.
FAH: Le bloc est intact ?
Je vais très bien, merci.
FAH: Je l'ai mesuré ce matin, ce bloc.
*wait 400
FAH: Il est intact. Vous aussi, je suppose.
*pts alx_voie 20`);
}

/* ================= L'HYPOGEE ================= */
R('alx_hypogee', {
  ch: 12, name: 'Le livre de lumière', bgs: ['pr_alx_nuit'], get bg() { return F.alx_couche ? 'pr_alx_nuit' : 'bg_east7'; }, get teinte() { return F.alx_couche ? 'brightness(.62) saturate(.8) hue-rotate(-6deg)' : null; }, amb: 'crypte', music: () => F.alx_carteok ? 'emotion' : 'temple', sc: [860, 330, 1000, 430],
  walk: [[100, 864], [430, 864], [860, 858], [1480, 858], [1880, 866], [2050, 866], [2050, 882], [1888, 888], [1890, 897], [2130, 900], [2130, 995], [40, 995], [40, 900], [282, 898], [292, 886], [100, 880]],   // derrière chaque colonne, un passage : l'escalier à gauche, le couloir de la mer à droite
  obs: [rond(620, 914, 78, 12)],
  fg: [{ z: 890, p: [[0, 40], [340, 40], [345, 140], [235, 262], [245, 790], [280, 826], [281, 884], [0, 885]] }, { z: 890, p: [[2160, 30], [1835, 40], [1832, 140], [1940, 270], [1935, 790], [1898, 830], [1896, 885], [2160, 885]] }, { z: 2000, p: [[0, 1002], [380, 1002], [780, 1008], [1100, 1004], [2160, 1004], [2160, 1080], [0, 1080]] }],
  entry: { def: [140, 872, 'r'], alx_fouilles: [140, 872, 'r'] },
  async first() {
    await D('*dehors lei\n*dehors fah\n*wait 500\n*walk 455 905 r');
    const amis = Promise.all([entre('LEI', 860, 885, 'r', '140,872'), wait(900).then(() => entre('FAH', 1500, 895, 'l', '140,872'))]);
    await D(`Quarante marches. Et en bas, un soleil.
*wait 500
Douze mètres de haut, tout en bronze, avec des planètes autour. Personne n'est entré ici depuis l'incendie. Il n'a pas l'air de s'être ennuyé.`);
    await amis; await D(`FAH: ...
Il cherche un mot. Il a une thèse, six langues, et quatorze étés d'avance. Il ne trouve pas.
LEI: La lumière vient du trou, là-haut. Mais le soleil se couche. Il devrait éclairer la mer, pas le sol.
FAH: Le phare le rend à la terre. Il y a un miroir dans ma tour. Il y a encore un miroir dans ma tour !
*wait 500
Le rayon descend jusqu'à nous, orange, assez épais pour qu'on s'y appuie. Il tombe à côté. À trois mètres du centre.`);
  },
  actors: {
    fah: { c: 'FAH', x: 1500, y: 895, flip: true, manies: [7], if: () => HEADLESS || G.s.seen['room:alx_hypogee'], talk: () => alxFahmy5(), look: () => D(F.alx_carteok ? 'Son beau complet est gris de poussière. Il lit les tablettes une par une, à voix basse. Il leur dit bonjour.' : 'Il marche sur la pointe des pieds. Il touche les murs du dos de la main, pour ne rien leur prendre.'), pensee: 'Parler à Fahmy > Reparler à Fahmy|Regarder Fahmy', on: { alx_papyrus: 'FAH: Il disait vrai. Ils disent presque toujours vrai. C\'est nous qui tenons la page à l\'envers.', '*': 'FAH: Plus tard. Laissez-moi regarder encore.' } },
    lei: { c: 'LEI', x: 860, y: 885, manies: [7], if: () => HEADLESS || G.s.seen['room:alx_hypogee'], talk: () => alxLeila5(), look: 'Elle a posé la main sur le bronze. Elle dit qu\'il ronronne. Très bas, comme le disque.', pensee: 'Parler à Leïla|Regarder Leïla', on: { '*': 'LEI: Regardez donc le soleil. On n\'en voit pas deux comme ça.' } },
    val: { c: 'VAL', x: 1770, y: 900, flip: true, manies: [7], if: () => F.alx_niche, talk: 'VAL: La barque est au bout du couloir. Je crois que je l\'ai attachée.', look: 'Il essuie ses lunettes. Il essaie de tenir peu de place.', pensee: 'Parler à Vale|Regarder Vale' },
  },
  props: {
    couronne: { img: 'pr_alx_couronne', x: 1150, y: 716, h: 576, z: 1, ombre: 0, if: () => F.alx_carteok && !F.alx_niche }, bille: { img: 'pr_alx_bille', x: 1424, y: 542, h: 48, z: 2, ombre: 0, if: () => F.alx_carteok && !F.alx_niche },   // les rayons, quand ils tournent
    miroir: { img: 'pr_alx_miroir', x: 620, y: 926, h: 235, n: 'le miroir de bronze', at: [735, 915, 'l'], look: () => D(F.alx_carteok ? 'Il a fait passer le jour. Il peut dormir.' : 'Un miroir de bronze, large comme une roue de charrette, sur un pivot. Il y en a d\'autres dans les murs, des petits, cachés entre les pierres. Ils se regardent tous en biais.'), use: () => alxMiroirs(), pensee: { use: 'Faire pivoter les miroirs', look: 'Examiner le miroir de bronze' } },
    lutrin: { img: 'pr_alx_lutrin', x: 1345, y: 880, h: 188, n: 'le lutrin de pierre', at: [1265, 905, 'r'], look: () => D(F.alx_mots ? '« Le livre a brûlé. Lis la lumière. Le phare donne la lumière. »' : 'Un lutrin de pierre, sans livre. Une seule ligne de signes : un ibis, une flamme, un œil... Pas de grec, pas d\'égyptien. Des images, pour quelqu\'un qui viendrait de loin, ou de très tard.'), use: () => alxMots(), pensee: { use: 'Traduire la ligne gravée', look: 'Regarder le lutrin' } },
    tablettes: { img: 'pr_alx_tablettes', x: 1155, y: 850, h: 190, n: 'les tablettes de bronze', if: () => F.alx_niche, pri: 2, at: [1060, 895, 'r'], look: tour('Des centaines de tablettes de bronze, minces comme des cartes. Sur chacune, un titre, un auteur, et la première phrase du livre. Rien d\'autre.', '« Sappho, livre quatre. » « Ctésibios, Des machines qui chantent. » Quelqu\'un, le soir de l\'incendie ou le lendemain, a gravé tout ce dont il se souvenait.', '« Hermocrate, de Platon. » Et la première phrase. Je la lis deux fois. Je la garde pour moi. J\'ai connu des gens qui ont coulé un continent pour moins que ça.'), pensee: 'Lire les tablettes > Lire une autre tablette > En lire une dernière' },
  },
  hs: {
    trou: { n: 'le trou du plafond', p: [[360, 65], [430, 15], [540, 30], [600, 20], [700, 15], [750, 60], [600, 110], [500, 160], [400, 100]], at: [470, 895, 'b'], look: () => D(F.alx_couche ? 'Un carré de nuit, avec des étoiles dedans. Quelqu\'un parle, au bord. Il a ma voix.' : 'Un carré de ciel, encore bleu, avec la corde du chantier au bord. C\'est par là que l\'âne serait tombé, si on avait eu un âne.'), pensee: 'Regarder le trou du plafond' },
    escalier: { n: 'l\'escalier, derrière la colonne', p: [[236, 330], [288, 345], [300, 720], [262, 760], [250, 790], [244, 790]], pri: 2, at: [300, 876, 'l'], look: 'Quarante marches, dans le noir. Fahmy les a comptées aussi. Il en a trouvé trente-neuf, et il veut recompter.', exit: async () => { await D(F.alx_carteok ? 'Pas par là. Il y a quelqu\'un, là-haut, qui parle avec ma voix.' : 'Remonter ? Le soleil n\'attend pas. Et demain, il faudrait recommencer avec d\'autres hommes en gris.'); return null; }, pensee: 'Remonter vers le chantier|Regarder l\'escalier' },
    rayon: { n: 'le rayon', p: [[400, 120], [520, 170], [760, 440], [900, 640], [820, 640], [600, 420]], look: () => D(F.alx_carteok ? 'Il s\'est éteint. Le soleil est couché. Il a été à l\'heure, lui.' : 'De la poussière qui danse dans du feu. Il a rebondi sur un miroir plus vieux que le Colisée avant d\'arriver ici. Il ne s\'en vante pas.') },
    soleil: { n: 'le soleil de bronze', p: [[1055, 430], [1085, 350], [1155, 325], [1225, 350], [1255, 430], [1225, 500], [1155, 525], [1085, 500]], at: [1150, 890, 'b'], look: () => D(F.alx_carteok ? 'Il a tourné. Il brille encore un peu, tout seul. Il n\'est pas pressé de s\'éteindre.' : 'Une boule de bronze large comme une voiture. Elle est percée de trous minuscules. Des centaines. Ça ne sert à rien, sauf si la lumière entre par-derrière.'), use: 'Je pousse. Autant pousser le jour lui-même. Il lui faut de la lumière, pas des muscles.', pensee: { use: 'Pousser le soleil', look: 'Examiner le soleil de bronze' } },
    rayons: { n: 'les rayons du soleil', p: [[860, 430], [1060, 400], [1060, 460], [900, 570], [1090, 510], [1150, 690], [1210, 510], [1440, 430], [1250, 400], [1390, 280], [1220, 350], [1150, 170], [1080, 350], [920, 280], [1040, 400]], look: 'Vingt-quatre rayons. Un par lettre de l\'alphabet grec. La bibliothèque entière tenait dans vingt-quatre signes. Moi, j\'ai du mal à tenir dans une valise.' },
    anneau: { n: 'la planète à l\'anneau', p: [[1510, 450], [1560, 395], [1620, 395], [1660, 398], [1610, 450], [1570, 460]], look: 'Une planète avec un anneau. Personne n\'a vu cet anneau avant 1655, et il a fallu une lunette. Fahmy me regarde. Je regarde Fahmy. Nous décidons ensemble qu\'on l\'a bosselée.' },
    planetes: { n: 'les autres planètes', p: [[1365, 190], [1405, 155], [1440, 195], [1430, 400], [1440, 660], [1405, 695], [1380, 670], [1420, 500]], look: 'Des boules de bronze sur des cercles. Celle-ci a la marque d\'un pouce. Quelqu\'un l\'a posée à la main, il y a deux mille ans, et il a appuyé pour être sûr.' },
    cadre: { n: 'le grand cercle', p: [[640, 430], [700, 200], [860, 60], [900, 80], [740, 220], [690, 430], [740, 650], [900, 810], [850, 830], [690, 660]], look: 'Le bord du disque. Il y a un jeu d\'un cheveu entre le bronze et le mur. Une chose pareille n\'a pas été faite pour décorer. Elle a été faite pour tourner.' },
    lotusg: { n: 'la colonne de gauche', p: [[0, 60], [180, 30], [345, 140], [235, 260], [245, 800], [280, 885], [0, 885]], at: [200, 930, 'b'], look: 'Des pétales peints, orange et verts. La couleur est restée. En bas, un petit graffiti : un phare qui sourit. Il y a toujours un enfant.' },
    lotusd: { n: 'la colonne de droite', p: [[1835, 140], [2000, 30], [2160, 40], [2160, 885], [1895, 885], [1935, 790], [1940, 270]], at: [2000, 930, 'b'], look: 'La sœur de l\'autre. Les ouvriers ont fait la gauche le lundi et la droite le vendredi. Ça se voit aux feuilles.' },
    blocsg: { n: 'les blocs tombés', p: [[480, 800], [510, 650], [630, 690], [715, 720], [715, 830], [600, 850], [480, 840]], look: 'Un morceau du plafond. Il est tombé à côté de tout. Même les tremblements de terre ont respecté ce mur.' },
    blocsd: { n: 'l\'autre éboulis', p: [[1600, 770], [1690, 730], [1830, 690], [1840, 790], [1880, 800], [1870, 850], [1610, 850]], at: [1700, 905, 'b'], look: 'Des dalles gravées, cassées. Fahmy les caresse du regard. Il fait déjà la liste des fiches.' },
    fond: { n: 'les colonnes du fond', p: [[290, 340], [480, 350], [460, 460], [470, 700], [340, 760], [360, 450]], look: 'Une salle derrière la salle, et une autre derrière. Il y en a pour cinquante ans de travail. Fahmy en a cinquante-quatre. Il refait le calcul.' },
    sol: { n: 'les taches de lumière', p: [[680, 875], [1210, 860], [1900, 890], [1930, 970], [1300, 930], [700, 910]], pri: .3, if: () => !F.alx_couche, look: 'La lumière dessine des carreaux sur les dalles. Elle glisse vers l\'est, un doigt par minute. C\'est la seule horloge de cette histoire à qui je fasse confiance.' },
  },
});
async function alxFahmy5() {
  if (F.alx_carteok) return alxArchive();
  await tree('alx_fah5', [
    { q: 'Vous allez bien ?', a: `FAH: J'ai creusé quatorze étés au-dessus de cette pièce. J'ai mangé mes sandwichs dessus.
*wait 500
FAH: Je vais très bien, docteur Jones. Je suis seulement un peu vexé.` },
    { q: 'Que disent les signes ?', if: () => !F.alx_mots, a: `FAH: L'ibis, l'œil, la flamme : j'ai les fiches. Vous les avez lues, j'espère. Vous étiez là pour ça.
FAH: Les autres sont sur ma tour. La main qui donne. Le phare. Et le soleil, qui veut toujours dire la même chose.` },
    { q: 'Qui a construit ça ?', a: `FAH: Des bibliothécaires.
Vous en êtes sûr ?
FAH: Tout est rangé.` },
    { q: 'Au travail.', end: 1 },
  ]);
}
async function alxLeila5() {
  if (F.alx_carteok) return D(F.archive ? 'LEI: Le bateau, Jones.' : 'LEI: C\'est à lui qu\'il faut parler. Regardez-le. On dirait qu\'il a retrouvé sa famille, et qu\'on lui demande où la loger.');
  await tree('alx_lei5', [
    { q: 'Il ronronne vraiment ?', a: `LEI: Très bas. Comme à Mozia, comme dans la citerne. Ces gens-là construisaient des oreilles partout.
LEI: Moi aussi, vous me direz.` },
    { q: 'Votre avis sur ces miroirs ?', a: `LEI: Un rayon, c'est un signal. Suivez-le depuis le début. Quand il se perd, c'est toujours au dernier endroit où il allait bien.` },
    { q: 'Je m\'y mets.', end: 1 },
  ]);
}
async function alxMots() {
  if (F.alx_mots) return D('« Le livre a brûlé. Lis la lumière. Le phare donne la lumière. »');
  const ok = await essai('traduction', { titre: 'Pour ceux qui n\'ont plus de livres', aide: 'Cliquez un signe, puis le mot. Les fiches de Fahmy en donnent trois, le relief de la tour donne les autres.', phrase: ['ibis', 'flamme', 'oeil', 'soleil', 'tour', 'main', 'soleil'], mots: { ibis: 'le livre', flamme: 'a brûlé', oeil: 'lis', soleil: 'la lumière', tour: 'le phare', main: 'donne' }, leurres: ['le roi', 'cache', 'la mort'] });
  if (!ok) return D('FAH: L\'ibis, c\'est Thot. Thot, c\'est l\'écriture. Et la main ouverte donne, docteur Jones. Elle donne. Je sais que c\'est un mot difficile pour vous.');
  F.alx_mots = 1; await D(`« Le livre a brûlé.
Lis la lumière.
Le phare donne la lumière. »
*wait 900
FAH: Ils savaient. Ils savaient que nous viendrions sans rien.
*wait 700
FAH: Ils n'ont pas écrit « n'entrez pas ». Ils n'ont pas écrit « malheur à celui qui ». Ils ont écrit : tiens, lis quand même.
*wait 500
Il cherche ses lunettes. Elles sont sur son nez. Elles sont mouillées.
*pts alx_mots 15`);
}
async function alxMiroirs() {
  if (F.alx_carteok) return D('Le soleil est couché. Il a tout dit.');
  if (!F.alx_mots) return D('Je peux les faire tourner. Mais vers quoi ? La réponse est sûrement écrite quelque part. C\'est une bibliothèque, après tout. Il y a un lutrin.');
  const ok = await essai('miroirs', { titre: 'Le dernier rayon', aide: 'Clic : basculer un miroir. Le rayon entre par le haut. Amenez-le jusqu\'au soleil de bronze, au centre.', plan: ['.v.\\../..#.', '....#...#..', '#/\\.......\\', '.\\....*....', '../\\..\\....', '..#../...#\\', '....\\......'], but: 'soleil' });
  if (!ok) return D('LEI: Le vrai soleil touche l\'eau, Jones. Suivez le rayon depuis le début. Un miroir à la fois.');
  F.alx_carteok = 1; gagne('alx_lumiere', 25); await D(`*sfx declic
Le rayon saute d'un miroir à l'autre. Il fait le tour de la salle, il hésite, il entre dans la boule de bronze.
*wait 900
*fond couronne 0 1
*fond couronne 1 700
*sfx mecanisme
*sfx pierre
*shake 10`);
  await Promise.all([anime('couronne', { rot: 90 }, 5200), D('Et le soleil se met à tourner. Tout seul. Sans un grincement, après deux mille ans.')]);
  await art('cine_12b', `G: La lumière est sortie par les trous. Des centaines de points, sur le mur d'en face. Et les points ont fait un dessin.
G: Deux galères, en miroir, qui se regardent. Entre elles, une montagne avec une plume de fumée.
FAH: Un crayon. Vite. Un crayon !
G: Il a dessiné pendant quatre minutes, sans regarder sa feuille. Le soleil s'est couché. Le mur s'est éteint. Il dessinait encore.`);
  F.alx_couche = 1; await D(`*wait 600
*give alx_releve
FAH: La première galère est à l'ouest de la Sicile. À côté, une oreille. « Ici, on écoute. »
Mozia.
FAH: La seconde est au nord, sur une petite île ronde. Il y a une cloche, et un poisson. « Ici, on fait taire. » Strongylè. La Ronde.
LEI: Stromboli.
*wait 500
Et la montagne ?
FAH: Pas de nom. Un masque, la bouche ouverte. « Ici, on parle. »
*wait 500
FAH: Il y a aussi une porte, près du sommet. Un rond, avec quatre petits signes autour.
Où ça ?
*geste FAH 6
FAH: Je préfère ne pas dire à quoi cela me fait penser. Je suis un savant.
Il rougit. J'ai vu des archéologues mentir, tousser et s'enfuir. Rougir devant un volcan, jamais.`);
  await alxFausse();
}
/* la fausse voix d'Indy appelle ses amis */
async function alxFausse() {
  await D(`*wait 700
*sfx pierre
*wait 500
VOI: Leïla ? Docteur Fahmy ? Remontez. C'est moi. Tout va bien.
*music danger
*wait 1200
Ça vient d'en haut, du trou. C'est ma voix. Et moi, je suis en bas, la bouche fermée.
*wait 500
Leïla me regarde. Elle regarde le trou. Elle met un doigt sur mes lèvres.
LEI: Jones ? C'est vous ?
VOI: Oui, Leïla. Je suis ravi de vous entendre.
LEI: J'ai une question. Vous m'avez demandé pardon, pour ce que vous m'avez caché à Mozia ?
*wait 700
${F.moz_plan === 'tu' ? '' : 'Je ne lui ai rien caché, à Mozia.\n'}VOI: C'est une excellente question. Je vous présente mes excuses les plus sincères, pour l'ensemble de la situation.
*wait 1000
LEI: Voilà. Ce n'est pas vous.
Comment le savez-vous ?
LEI: C'était une très belle excuse. Sans une faute.
*wait 700`);
  if (F.ist_blesse) await D(`Leïla. Pour le calque. J'aurais dû... Enfin, je... C'est que...
*wait 600
LEI: Oui ?
*pose chapeau
Voilà.
*wait 900
LEI: Vous voyez. Celle-là, elle est de vous.
*wait 400
Elle retire son doigt de mes lèvres. Je crois qu'elle vient de me pardonner. Je n'ose pas vérifier.
*set alx_pardon`);
  else await D(`Elle retire son doigt de mes lèvres.
LEI: Continuez à parler comme vous parlez. Mal. C'est à ça qu'on vous retrouvera.
*set alx_pardon`);
  await D(`*wait 500
VOI: Vous avez dix minutes. Ensuite, je refermerai la dalle. Je vous remercie de votre compréhension.
*wait 500
${F.alx_valebarque ? 'FAH: Si la dalle se referme, notre passage se referme avec elle.' : 'FAH: Il n\'y a qu\'un escalier.'}
*wait 700
*sfx pierre
*shake 8
*gros 1150 640 1.45 700
*tourne couronne 180 1500
*sfx mecanisme
*bouge tablettes 0 0 1
*fond tablettes 0 1
*set alx_niche
*dehors val
*fond tablettes 1 900
Le soleil de bronze n'avait pas fini de tourner. Il s'arrête, il recule d'un pas. Derrière lui, une niche. Dans la niche, des étagères. Et derrière la colonne, l'odeur de la mer.
*large 600
*sfx splash
*wait 500
*entre VAL 1770 900 l 2030,874
VAL: Il y a quelqu'un ?
*wait 400
${F.alx_valebarque ? 'Vale. Il devait tenir la barque. Il l\'a attachée au bout du couloir, avec sa lanterne dedans.' : 'Vale. Il a laissé une felouque au bout du couloir inondé, avec sa lanterne dedans.'}
VAL: J'ai entendu votre voix sortir d'un haut-parleur, sur la plage. J'ai su que ce n'était pas vous. Elle finissait ses phrases.
VAL: Je me suis dit que, pour une fois, je pourrais arriver avant.
*wait 900
LEI: Vous avez ramé ? Tout seul ?
*wait 500
VAL: Très mal.
*wait 700
C'est la première phrase qu'elle lui adresse depuis cinq jours. Il la range dans sa poche, avec ses lunettes.
*music emotion
FAH: Attendez. Attendez, tous.
*vers FAH 1262 893
Il est devant la niche. Il tient une lame de bronze, mince comme une carte.
*wait 700
FAH: Ce sont les titres. Ce sont tous les titres.`);
}
async function alxArchive() {
  if (F.archive) return D('FAH: Montez dans cette barque, docteur Jones. Avant que je vous demande de porter quelque chose.');
  await D(`FAH: Un titre, un auteur, la première phrase. Des centaines. Quelqu'un s'est assis ici, après l'incendie, et il a gravé tout ce dont il se souvenait.
*wait 700
FAH: Vingt-deux ans que j'invente des chaises pour des absents. Et ils étaient là. Sous mes sandwichs.
*wait 900
FAH: Je peux les cacher ailleurs, ici, dans ma ville. J'ai une cave, un cousin, et une réputation d'homme ennuyeux.
FAH: Ou bien votre ami Marcus, à Princeton. Une chambre forte. Un océan au milieu.
*wait 500
FAH: Il y a des cuirassés dans la baie. On a rentré les verres en cristal. Je ne suis pas idiot, docteur Jones. Qu'est-ce que vous feriez ?`);
  const i = await choose(['Gardez-les à Alexandrie. Elles sont chez elles.', 'Envoyez-les à Princeton. Le temps que ça passe.', 'Lui demander ce qu\'il veut, lui.']);
  if (i === 2) return D('FAH: Moi ? Je voudrais avoir trente ans de moins, et une porte qui ferme.\n*wait 400\nFAH: Je vous demande votre avis parce que vous n\'avez rien à y gagner. C\'est nouveau, pour nous deux.');
  F.archive = i === 0 ? 'alexandrie' : 'princeton'; gagne('alx_archive', 15);
  if (i === 0) await D(`FAH: Chez elles.
*wait 900
FAH: Vous venez de me conseiller de garder quelque chose. Un étranger. Dans un hypogée. Vous avez de la fièvre ?
J'ai un canard sur la conscience.
*wait 600
Il ouvre son registre. Il arrache la page quarante et un. Il la plie en quatre, et il la met dans ma poche.
FAH: Le canard, vous pouvez le garder encore un peu. Les enfants l'aiment bien.
FAH: Et ceci, c'est le relevé de la carte. L'original. Je vous le prête.
*wait 500
FAH: Je vous le prête, docteur Jones.
Il l'a dit deux fois. La deuxième, c'était pour s'habituer.`);
  else await D(`*wait 900
FAH: Un océan au milieu.
Il ouvre son registre. Une page blanche. Il écrit longtemps, puis il me tend le crayon.
FAH: « Emprunté : la mémoire de la bibliothèque d'Alexandrie. Par : Jones, H. » Signez ici.
*pose carnet
Et là, « Retour prévu » ?
*wait 700
FAH: Mettez : quand ce sera fini.
Quand quoi sera fini ?
*wait 500
FAH: Vous le savez très bien.
*wait 800
Je signe. J'ai signé des centaines de reçus dans ma vie. C'est le premier que j'ai l'intention de respecter.
FAH: Pour la carte, vous la recopierez. Je garde l'original. Et je compte mes crayons.`);
  await enquete('calque');
  await D(`*wait 500
VOI: Il vous reste une minute. Merci de votre patience.
*wait 400
FAH: Quel homme insupportable.
C'est moi.
FAH: Vous, on s'y fait.
*wait 500
LEI: Docteur, venez avec nous.
FAH: Mademoiselle, je connais tous les pêcheurs de cette plage, et ces messieurs ne gardent qu'un escalier. Allez faire taire ce monsieur. Il me donne mauvaise réputation au docteur Jones.`);
  await Promise.all([alxPart('VAL', [[2110, 880], [2300, 885]]), wait(500).then(() => alxPart('LEI', [[2110, 880], [2300, 885]])), walkTo(1880, 900, 'r')]);
  await D(`*noir
*sfx splash
*wait 700
La felouque est trop petite pour nous trois. Leïla s'assoit à l'avant. Vale recule jusqu'à l'arrière. Je rame au milieu.
*wait 500
C'est une barque de quatre mètres. Ils n'ont pas pu se mettre plus loin l'un de l'autre. C'est déjà beaucoup plus près qu'hier.`);
  lose('alx_releve', 'alx_carte', 'alx_papyrus');
  await suivant(`G: ${F.archive === 'alexandrie' ? 'Fahmy est resté sur le quai, avec sa lanterne. Il ne faisait pas signe. Il comptait ce que nous emportions. Il a fini par sourire : le compte était juste.' : 'Fahmy est resté sur le quai, avec sa lanterne et son registre. Il a noté l\'heure de notre départ. Je crois que c\'était de l\'affection.'} Le passeur de Mozia nous attendait à Marsala. Il avait juré de ne plus jamais nous conduire nulle part. Il avait déjà défait l'amarre.`);
}
