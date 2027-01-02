'use strict';
/* CHAPITRE 17 : L'HOMME QUI VENDAIT DEMAIN. Villa Malaspada (inventée), route d'Aci, au-dessus de Catane. Dimanche 16 juillet 1939, de dix heures et demie du soir à deux heures du matin. Nouvelle lune.
   Grille > cuisine (monte-plats > cave) > vente (F.vil_masques, puis Kessler, puis F.vente) > miroirs (verrou selon la voie, F.vil_verrou) > laboratoire (Vale, la voix, l'ordre F.vil_ordre) > cave ou jardin > gare de contreplaqué.
   Traces pour la suite : vente 'accuse' | 'enchere', vil_double 'arrete' | 'engage' | 'battu', vil_troupe, vil_bras (Indy a retenu Vale un instant). */
C('HUI', 'La bouche de pierre', '#d8cfc0', null); C('CHAU', 'Le chauffeur', '#c8d8b8', null);
C('LION', 'Le Lion', '#ffd890', null); C('RENA', 'Le Renard', '#f0a878', null); C('COQ', 'Le Coq', '#ff9f90', null); C('CHOU', 'La Chouette', '#e4e0f0', null); C('BELI', 'Le Bélier', '#d8d0b0', null);
C('THO', 'Barnaby Thorne', '#b8d0f0', null); C('ODI', 'Odile Fauvel', '#f0b8d0', null); C('CIC', 'Ciccio', '#c8f0b8', null);

CH[16] = {
  titre: 'L\'homme qui vendait demain', lieu: 'Villa Malaspada, près de Catane', ville: 'Catane', date: '16 juillet 1939, 22 h 30', image: 'cine_16a', debut: 'vil_grille', entree: 'def', garde: ['ter_carton'],
  but: () => F.vil_parti ? 'Éteindre le soleil, et partir.' : F.vil_ordre ? 'Occuper quarante hommes en gris jusqu\'au matin, dans une gare qui n\'existe pas.' : F.vil_vale ? 'Sortir du laboratoire. Quarante hommes attendent derrière la porte.' : F.vil_verrou && G.s.room === 'vil_laboratoire' ? 'Vale est ici. Lui faire expliquer ce qu’il prépare avec Kessler.' : F.vil_verrou ? 'Trouver Vale, de l\'autre côté du miroir.' : F.vente ? 'Reprendre à l\'autre Jones la clé du miroir.' : F.vil_masques ? 'Apprendre ce que Kessler vend, exactement.' : G.s.seen['room:vil_cuisine'] ? 'Servir le champagne, et découvrir qui se cache sous quel masque.' : 'Entrer à la villa, sans être annoncé.',
  resume: 'Dans une villa gardée par des monstres de pierre, cinq acheteurs masqués se disputent la nouvelle de demain. Kessler ne prédit rien : il promet, puis il fait livrer. Demain, à 23 h 57, sous l\'Etna, un orgue de pierre parlera avec des voix volées. Vale y travaille. Il a suivi la seule voix qu\'il voulait entendre.',
  acquis: { f: { vente: 'accuse', vil_double: 'engage', vil_troupe: 1 }, inv: ['catalogue'] },
  async intro() { music('villa'); await go('vil_grille', 'def'); },
};

/* ---------- objets ---------- */
I('vil_veste', 'la veste de serveur', { look: tour('Une veste blanche, taille enfant de chœur. Les boutons ferment si je renonce à respirer.', 'Elle a craqué dans le dos. Désormais, je ne quitte une pièce qu\'à reculons.'), use: 'Je la porte. Elle me porte aussi, à sa façon : par les aisselles.' });
I('vil_plateau', 'le plateau', { look: 'Cinq coupes, une serviette. À l\'horizontale, si possible.', use: 'Boire le champagne des clients ? Pas avant qu\'ils aient fini de se méfier.' });
I('vil_farine', 'le sac de farine', { look: 'Dix kilos de farine. C\'est inscrit au tampon. Enfin une personne, dans cette maison, qui met le bon chiffre sur l\'emballage.', use: 'Je n\'ai rien à paner.' });
I('vil_moule', 'le moule dans sa serviette', { look: tour('Un moule à kouglof, en cuivre, dans une serviette nouée. La taille d\'une petite cloche. Le poids d\'une petite cloche.', 'Quelqu\'un qui attendrait une cloche pourrait s\'y tromper. Le temps d\'un nœud.'), use: 'Je le garde fermé. C\'est fermé qu\'il a de la valeur.' });
I('vil_texte', 'les six pages', { look: tour(`Page un. « Jones n'a peur de rien, sauf des serpents. (Un temps avant : serpents.) » L'acteur a souligné « un temps » deux fois.
Page trois. « À Berlin, on lui offre un poste. Jones : Je ne suis pas à vendre, monsieur. (Il se tourne vers le public.) »
Je n'ai jamais dit ça. J'avais une chaise à la main, j'étais occupé.`, `Page six. « Une gare, au fond du jardin. L'aube. Jones avoue. On emmène Jones. Fin. »
*set vil_gare
*wait 300
Je me suis lu jusqu'au bout. Je n'aime pas la fin.`), use: 'Répéter ? Je n\'ai jamais su mon texte.', pensee: { look: 'Lire les six pages > Lire la dernière page' } });
I('vil_cle_miroir', 'la clé au miroir', 'Une petite clé dorée, avec un miroir ovale dans l\'anneau. On s\'y voit tout petit. C\'est sans doute voulu.');
I('vil_prise', 'le disque de Leïla', { look: 'Un disque fraîchement gravé, sans étiquette. Onze minutes de Kessler, face A. Leïla répare très bien les radios. Elle les répare même quand elles marchent.', use: 'Il me faut une machine. Il y en a une, longue de quatre mètres, juste à côté.' });
I('vil_casquette', 'la casquette de chef de gare', { look: 'Rouge, avec trois galons. Au fond, une étiquette de costumier : « Opérette, tête 58 ».', use: 'Elle me va mal. Je n\'ai jamais fait partir personne à l\'heure.' });
I('catalogue', 'le catalogue de demain', { garde: 1, look: tour(`« Vente du dimanche 16 juillet. Demain, en treize lots. » Papier à la cuve, ruban noir.
« Lot 3. Naufrage du bac de La Goulette. » En marge, au crayon : « non livré ». « Lot 9. Fermeture des Détroits. Non livré. » Nous sommes une clientèle difficile.`, `« Lot 8. Nécrologie du docteur Jones. Vingt-deux lignes. Livraison : 17 juillet, après l'aube. » Adjugé douze lires.
« Lot 13. 17 juillet, 23 h 57. Sous la montagne. La première phrase. » Celui-là n'a pas de prix. Il a seulement une heure.`), pensee: 'Feuilleter le catalogue > Lire les derniers lots' });
X('vil_texte', 'photo', () => D('La photo de Lisbonne, et le rôle écrit pour elle. Sur l\'une, j\'ai six doigts. Dans l\'autre, six pages. Ils comptent large.'));
X('vil_texte', 'catalogue', () => D('« On emmène Jones. Fin. » Et de l\'autre côté : « Nécrologie, livraison après l\'aube. » Les deux papiers se répondent. Je connais quelqu\'un qui devrait les lire ensemble.'));
X('vil_moule', 'cloche', () => D('Côte à côte dans une serviette, je ne saurais plus dire. Je vais quand même les ranger dans deux poches différentes.'));

RELIQUE('vil_elephant', 16, 'l\'éléphant d\'Héliodore', 'Un éléphant de lave, grand comme une pomme : l\'emblème de Catane. Au huitième siècle, dit-on, le magicien Héliodore se promenait dessus et payait avec de l\'or qui redevenait caillou le lendemain. La ville a brûlé le magicien. Elle a gardé l\'éléphant.');
RELIQUE('vil_esclave', 16, 'l\'esclave menteur', 'Un masque de théâtre en terre cuite, gros comme une noix, modelé à Lipari il y a vingt-trois siècles. C\'est l\'esclave de comédie : il ment à tout le monde pendant cinq actes, et grâce à lui, tout s\'arrange.');
COUPURE('vil_journal', 16, 'Un journal de Paris, 16 juillet 1939', 'Paris : deux employés de grands journaux ont été arrêtés. Ils auraient reçu de l\'argent étranger pour orienter les nouvelles. Leurs journaux l\'annoncent avec beaucoup de sobriété.\nTokyo : conversations ouvertes samedi entre Londres et le Japon, au sujet du blocus de Tientsin. On se parle. On ne dit pas de quoi.\nAstronomie : nouvelle lune cette nuit. Rien à signaler, précise l\'Observatoire, qui n\'a rien vu.');

/* ---------- objectifs et indices ---------- */
const vilIndices = (a, b, c) => Object.defineProperty([a, b, ''], 2, { get: c, enumerable: true });
OBJ(16, 'entrer', 'Entrer à la villa', () => 1, () => F.vil_leiin && G.s.seen['room:vil_cuisine'], ['Leïla a une idée, et onze kilos de matériel. Il ne lui manque qu\'une panne. Pour moi, il reste la petite porte.', 'La valse vient de la radio, et la radio a une antenne. Regarde de près le joueur de luth, sur le mur. Quant à l\'anneau de la porte verte, il est usé du mauvais côté.', 'Un coup de fouet sur le joueur de luth. Demande ensuite à Leïla de se présenter à la bouche de pierre. Puis tourne l\'anneau de la porte verte vers la gauche.']);
OBJ(16, 'masques', 'Savoir qui se cache sous quel masque', () => G.s.seen['room:vil_cuisine'], () => F.vil_masques, ['On ne fait pas attention à un serveur. Encore faut-il en avoir l\'air.', 'Le pâtissier connaît ses clients par leurs assiettes. Les clients se connaissent par ce qu\'ils disent au serveur. Il faut les deux moitiés.', 'Prends la veste, demande au pâtissier qui sont ces messieurs, dis-lui que tu es prêt et prends le plateau. Sers les cinq masques. Puis parle à Leïla. Le ministre est au bout, côté porte ; le fabricant d\'obus est à moitié sourd ; le banquier n\'est jamais son voisin.']);
OBJ(16, 'bas', 'Découvrir qui mange au sous-sol', () => F.vil_assiettes, () => F.vil_com, ['Six assiettes descendent, six assiettes remontent. Il suffit de faire comme elles.', 'Le monte-plats est réglé pour soixante-dix kilos. J\'en fais quatre-vingts. Il ne faut pas maigrir, il faut tricher à l\'autre bout de la corde.', 'Prends le sac de farine et mets-le sur le monte-plats, puis descends. Demande aux trois comédiens ce que raconte leur pièce, et dis-leur la vérité.']);
OBJ(16, 'demain', 'Apprendre ce que Kessler vend', () => F.vil_masques, () => F.vente, ['Il répond à toutes les questions. C\'est même le plus inquiétant.', 'Il faut savoir deux choses : pourquoi cette heure-là, et à quel endroit.', 'Demande à Kessler « Pourquoi 23 h 57 ? » et « Où cela ? », puis laisse-le reprendre sa vente. Les deux choix mènent au catalogue.']);
OBJ(16, 'miroirs', 'Suivre Kessler', () => F.vente, () => G.s.seen['room:vil_miroirs'], ['Kessler n\'est pas resté pour les petits fours.', 'Au fond du salon, une porte n\'est plus gardée.', 'Passe la double porte du salon vert : elle mène à la galerie des miroirs.']);
OBJ(16, 'double', 'Reprendre la clé du miroir', () => F.vente && G.s.seen['room:vil_miroirs'], () => F.vil_verrou, vilIndices('L\'autre Jones a la clé. Il a aussi un rôle, une malle, et beaucoup d\'amour-propre.', 'Fouille sa malle et lis ses six pages. Puis reparle-lui : ta façon de faire est au bout de la conversation.', () => parVoie({ ruse: 'Propose de demander aux gardes lequel est le vrai, puis joue Jones plus mal que lui. Réponds comme les six pages : un temps avant les serpents, « Je ne suis pas à vendre, monsieur », et un regard vers le public.', equipe: 'Demande à Leïla d\'éteindre. Un reflet renvoie la lumière, un comédien cligne des yeux : amène le rayon jusqu\'au masque en basculant les miroirs.', action: 'Propose-lui la scène du duel. Gagné ou perdu, il voudra saluer.' })));
OBJ(16, 'labo', 'Obtenir les explications de Vale et sortir du laboratoire', () => F.vil_verrou, () => F.vil_ordre, ['La clé ouvre le grand miroir. Écoute Vale jusqu\'au bout, surtout quand il s\'en va.', '« Le jour, l\'heure, la minute. » Et la seule voix qu\'on n\'ait jamais gravée. Leïla a justement quelque chose dans un sac en papier.', 'Écoute tout ce que Vale a à dire, puis propose-lui de venir avec vous. Kessler le fait partir, et Leïla te donne son disque : pose-le sur le pupitre et copie la voix. Ouvre la porte blindée : 17 à droite, 23 à gauche, 57 à droite. Puis retourne au pupitre, et envoie tout le monde à la gare.']);
OBJ(16, 'train', 'Faire partir un train qui ne roule pas', () => F.vil_ordre, () => F.vil_parti, ['Quarante hommes assis attendent un départ. Personne ne tient mieux en place que des gens à qui l\'on annonce un départ. Il faut des professionnels.', 'Les trois comédiens de la cave cherchent un public. Pour le labyrinthe, relis le socle du griffon. Pour le départ, l\'ordre compte : Thorne l\'a appris à Leeds.', 'Engage les comédiens à la cave. Au labyrinthe : le nain, puis là où il n\'y a rien, puis celui qui creuse. À la gare, donne la casquette rouge à Thorne, puis : l\'annonce (parle-leur), le sémaphore, le sifflet de la locomotive, et le poste d\'aiguillage.']);
OBJ(16, 'soleil', 'Éteindre le soleil', () => F.vil_parti, () => false, ['Dans cette gare, il fait jour parce que quelqu\'un l\'a décidé.', 'Aube, midi, nuit : tout tient dans une manette.', 'Sers-toi du projecteur, à gauche du quai.']);

/* ================= LA GRILLE ================= */
/* l'antenne : un fil de cuivre, des cornes du dragon au manche du luth ; il passe derrière le bossu. Un coup de fouet, et il tombe */
function vilFil(c) {
  const u = !F.vil_antenne ? 0 : G.filT == null ? 1 : Math.min(1, (G.time - G.filT) / .55); if (u >= 1) return; const y = 610 * u * u, L = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; L.push([344 * (1 - t) * (1 - t) + 1060 * t * (1 - t) + 718 * t * t + 60 * u * t, 236 * (1 - t) * (1 - t) + 2 * 326 * t * (1 - t) + 281 * t * t + y * (1 - .25 * Math.abs(t - .5))]); }
  c.save(); c.lineCap = c.lineJoin = 'round'; for (const [l, k] of [[4.2, 'rgba(14,10,16,.85)'], [2, '#d98a4a']]) { c.lineWidth = l; c.strokeStyle = k; c.beginPath(); let v = 0; for (const [a, b] of L) { if (!u && a > 528 && a < 664) { v = 0; continue; } v++ ? c.lineTo(a, b) : c.moveTo(a, b); } c.stroke(); } c.restore();
}
R('vil_grille', {
  ch: 16, get tenue() { return vilTenue(); }, name: 'La grille aux monstres', bg: 'bg_vil_grille', draw: vilFil, amb: 'nuit', music: 'villa', sc: [845, 298, 1060, 400],
  walk: [[190, 885], [520, 885], [700, 880], [980, 862], [1360, 848], [2420, 848], [2735, 862], [2725, 895], [2640, 950], [2600, 1000], [2560, 1052], [400, 1052], [380, 1015], [295, 930], [215, 900]],
  obs: [pave(1000, 850, 1120, 868)],
  fg: [
    { z: 2000, p: [[0, 990], [30, 980], [70, 972], [120, 978], [152, 994], [158, 1010], [205, 998], [250, 1004], [278, 1030], [286, 1068], [268, 1048], [258, 1030], [215, 1080], [0, 1080]] },
    { z: 2000, p: [[0, 1000], [40, 900], [100, 820], [145, 775], [118, 835], [75, 900], [130, 878], [188, 859], [140, 900], [90, 945], [60, 985], [0, 1010]] },
    { z: 2000, p: [[100, 985], [150, 930], [212, 877], [196, 915], [168, 960], [230, 935], [288, 921], [245, 952], [200, 982], [150, 1000]] },
    { z: 2000, p: [[165, 1072], [260, 1032], [355, 1017], [300, 1034], [345, 1045], [386, 1080], [165, 1080]] },
    { z: 2000, p: [[2760, 825], [2800, 850], [2836, 905], [2850, 940], [2835, 822], [2864, 880], [2864, 1080], [2590, 1080], [2595, 1062], [2640, 1016], [2700, 1010], [2760, 1018], [2700, 968], [2640, 982], [2690, 952], [2740, 946], [2800, 962], [2770, 928], [2712, 903], [2770, 912], [2820, 938], [2800, 895]] },
  ],
  entry: { def: [1180, 930, 'r'], vil_cuisine: [2560, 900, 'l'] },
  first: `*sfx moteurcoupe
Nous laissons le camion gris sous un figuier, tous feux éteints.
LEI: C'est ça, la villa ?
Un prince du dix-huitième siècle. Il voulait que ses invités aient peur avant d'arriver. Après, disait-il, ils marchandaient moins.
*wait 400
Des limousines, des lanternes, une valse derrière les fenêtres. Et sur le mur, des monstres. Ce sont les seuls, ici, à montrer leur visage.
LEI: Il n'y a pas d'orchestre. C'est la radio. On n'entend personne tourner les pages.`,
  actors: {
    lei: { c: 'LEI', x: 1330, y: 905, flip: true, manies: [7], if: () => !F.vil_leiin, talk: () => vilLeilaGrille(), look: 'Elle a son bleu de travail, son poste sur la hanche et du soufre derrière l\'oreille. De nous deux, c\'est elle qui a l\'air d\'avoir rendez-vous.', pensee: 'Demander à Leïla comment elle compte entrer|Regarder Leïla', on: { ter_carton: 'LEI: Garde-le. Il n\'y a qu\'une place dessus, et je n\'ai pas la moustache du cavaliere.', '*': 'LEI: Je porte déjà onze kilos.' } },
    roc: { c: 'ROC', x: 2440, y: 892, flip: true, manies: [7], if: () => F.ouvriers === 'secours', talk: () => vilRocco(), look: 'Rocco, en veste du dimanche. Il écoute le mur, la main à plat. Le mur doit lui raconter des horreurs.', pensee: 'Parler à Rocco > Reparler à Rocco|Regarder Rocco', on: { '*': 'ROC: Gardez. J\'ai six hommes et une échelle, je n\'ai plus de main libre.' } },
  },
  props: {
    fil: { img: 'pr_vil_filsol', x: 772, y: 884, h: 30, z: 780, if: () => F.vil_antenne && !(G.time - G.filT < .5) },
    journal: { img: 'pr_journal', x: 1060, y: 866, h: 27, n: 'un journal de Paris', if: () => !connait('vil_journal'), at: [1060, 895, 'b'], geste: 'crouch', look: 'Tombé de la voiture bleue. Il vient de Paris. Il a voyagé en première, et il finit par terre, comme beaucoup.', take: async () => { if (await trouve('vil_journal')) await D('Des gens payés pour orienter les nouvelles. À Paris, on les arrête. Ici, on leur avance un fauteuil.'); }, pensee: 'Ramasser le journal|Regarder ce journal' },
  },
  hs: {
    bordeaux: { n: 'la limousine bordeaux', p: [[0, 650], [60, 612], [440, 600], [500, 650], [660, 720], [665, 800], [430, 870], [0, 830]], at: [520, 905, 'b'], look: 'Six mètres de limousine, et un chauffeur qui joue aux cartes contre lui-même. Il triche. Il s\'en est aperçu.', talk: () => vilChauffeur(), pensee: { talk: 'Parler au chauffeur > Reparler au chauffeur', look: 'Regarder la limousine' } },
    bleue: { n: 'la voiture bleue', p: [[505, 640], [700, 622], [760, 700], [950, 750], [955, 822], [700, 830], [668, 720]], at: [860, 890, 'b'], look: 'Une conduite intérieure bleue. Sur la banquette arrière, un manteau de général et un nez de clown. J\'ignore lequel des deux est le déguisement.', open: 'Fermée. Il n\'y a que le coffre d\'ouvert, et dans le coffre, des gants. Trente paires. Ce monsieur ne veut laisser de traces nulle part.' },
    dragon: { n: 'le dragon du mur', r: [122, 195, 262, 185], look: tour('Un dragon avec des oreilles de vache. Le prince dessinait lui-même ses monstres. Il était très myope.', 'On raconte qu\'il a mis des lames sous les coussins et des miroirs au plafond. Il recevait beaucoup. On ne revenait pas.') },
    luth: { n: 'le joueur de luth', r: [528, 233, 200, 145], at: [700, 905, 'b'], look: () => D(F.vil_antenne ? 'Il a cessé de capter. Il lui reste la musique.' : `Un bossu qui joue du luth. On a tendu un fil de cuivre entre le manche et les cornes du dragon d'à côté. Ça ne date pas du prince.
*set vil_fil
LEI: Une antenne. Douze mètres, bien dégagée. C'est par là qu'entre la valse.`), use: 'Trois mètres de mur, du verre pilé au sommet. Il faudrait quelque chose de long, de souple et de mal élevé.', on: { fouet: () => vilAntenne() }, pensee: { use: 'Atteindre le joueur de luth', look: 'Regarder le joueur de luth' } },
    flute: { n: 'le joueur de chalumeau', r: [1117, 217, 195, 158], look: 'Il souffle depuis deux siècles dans un tuyau bouché. J\'ai eu des collègues comme lui.' },
    lanternes: { n: 'les lanternes', r: [1392, 340, 90, 140], look: 'Du papier huilé, une bougie. Cette nuit, il n\'y a pas de lune. Kessler a dû la réserver pour une autre occasion.' },
    bouche: { n: 'la bouche de pierre', r: [1385, 500, 108, 175], at: [1440, 885, 'b'], look: 'Un visage qui hurle. Au fond de la gorge, un tuyau de laiton. On parle à la pierre, et quelqu\'un répond, très loin, à l\'abri.', talk: () => vilBouche(), on: { ter_carton: 'Je présente l\'invitation à la bouche de pierre.\nHUI: Je ne vois rien, monsieur. Je suis un tuyau.', photo: 'HUI: Monsieur, je le répète, je suis un tuyau.' }, pensee: { talk: 'Parler à la bouche de pierre > Reparler à la pierre', look: 'Regarder dans la bouche de pierre' } },
    oreille: { n: 'l\'autre visage', r: [2286, 490, 102, 184], look: 'Son jumeau, de l\'autre côté. Celui-ci a l\'oreille percée. L\'un pose les questions, l\'autre note les réponses. Ils ne se sont jamais rencontrés.' },
    grille: { n: 'la grande grille', p: [[1570, 300], [1700, 270], [1890, 150], [2080, 270], [2222, 300], [2222, 822], [1570, 822]], at: [1890, 880, 'b'], look: 'Quatre mètres de fer forgé. Elle s\'ouvre pour les masques. Et peut-être pour les pannes.', use: 'Fermée. Je pourrais l\'escalader. Elle a des pointes partout où j\'ai de l\'affection pour moi-même.', on: { fouet: 'Franchir ça au fouet, devant deux visages qui hurlent ? J\'aurais l\'impression d\'être applaudi.' } },
    villa: { n: 'la villa', r: [1785, 45, 360, 105], look: tour('Dorée, tarabiscotée, trop de fenêtres. Toutes sont allumées.', 'Sauf trois, au ras du sol, à gauche. Derrière celles-là, il fait jour.\n*wait 400\nJe regarde le ciel, par acquit de conscience. Non. Il fait nuit.'), pensee: 'Regarder la villa > Regarder les fenêtres du bas' },
    porte: { n: 'la petite porte verte', p: [[2567, 560], [2600, 515], [2640, 500], [2680, 515], [2711, 560], [2711, 838], [2567, 838]], at: [2640, 890, 'b'], son: 0, look: () => D(F.vil_porte ? 'La petite porte. Elle s\'ouvre quand on la contrarie.' : 'La porte de service. Un anneau, pas de serrure visible. Le bois est usé en demi-cercle, à gauche de l\'anneau. À droite, la peinture est neuve.'), exit: () => vilPorte(), pensee: 'Entrer par la porte de service|Examiner l\'anneau de la porte' },
    vieux: { n: 'le joueur de flûte de Pan', r: [2712, 211, 134, 158], look: 'Un vieillard et ses sept tuyaux. Il est bien le seul, ce soir, à souffler sans rien annoncer.' },
    fleurs: { n: 'le bougainvillier', p: [[1080, 380], [1240, 390], [1230, 480], [1195, 640], [1110, 480]], look: 'Des fleurs, et dessous, des tessons de bouteille plantés dans le mortier. On soigne l\'accueil.' },
  },
});
async function vilLeilaGrille() {
  if (F.vil_antenne) return vilLeilaEntre();
  await tree('vil_lei1', [
    { q: 'Comment entre-t-on ?', a: `LEI: Toi, je ne sais pas. Moi, par la porte.
Avec quelle invitation ?
LEI: Onze kilos de poste et une trousse à outils. Personne ne demande son nom à quelqu'un qui porte quelque chose de lourd.
LEI: Il ne me manque qu'une panne.
*set vil_panne` },
    { q: 'Tu crois que Vale est là ?', a: `LEI: Écoute la valse. À la trente-deuxième mesure.
*wait 700
Je n'entends rien.
LEI: Justement. Il y a une couture, et elle ne s'entend pas. Je connais une seule paire de ciseaux qui travaille comme ça.` },
    { q: 'Et si nous sommes séparés ?', a: `LEI: On se retrouve là où personne ne nous chercherait.
C'est-à-dire ?
LEI: Si je te le dis, quelqu'un finira par y penser.` },
    { q: 'Regardons ce mur de plus près.', end: 1 },
  ]);
}
async function vilAntenne() {
  if (F.vil_antenne) return D('Le fil est déjà par terre. Je ne m\'acharne pas sur un musicien.');
  await D('La lanière attrape le fil entre deux cordes du luth. Je tire.'); G.filT = G.time; F.vil_antenne = 1; await D(`*sfx metal
*wait 700
La valse s'arrête, une jambe en l'air. Là-haut, derrière les fenêtres, on a dû lâcher des tailles.
HUI: Allô ? Allô, le salon ? Comment, plus rien ? La vente ouvre à onze heures !
LEI: Voilà ma panne. Merci.
*pts vil_antenne 10`);
}
async function vilLeilaEntre() {
  await D(`LEI: Reste dans l'ombre. Et prends l'air de quelqu'un qui n'existe pas.
*vers LEI 1585 890
*sfx declic
HUI: Nom.
LEI: La radio.
HUI: Ce n'est pas un nom.
LEI: Non. C'est ce qui ne marche pas.
*wait 400
HUI: On ne m'a pas prévenu.
LEI: Avec quoi ?
*wait 700
HUI: ... Je vous ouvre, madame.
LEI: Onze kilos, une côte, et personne ne propose de porter. Le déguisement est bon.
*vers LEI 1890 870
*noir
*sfx grille
*sfx pas
*set vil_leiin
*wait 700
*sfx grille
*jour
Elle est entrée sans mentir une seule fois. Il faudra que je lui demande comment on fait.
*pts vil_leiin 10`);
}
async function vilBouche() {
  if (F.vil_antenne && !F.vil_leiin) return vilLeilaEntre();
  await tree('vil_hui', [
    { q: 'Bonsoir.', a: `HUI: Nom.
Je parle à un caillou, et il a l'accent de Vérone.` },
    { q: 'Cavaliere Lo Monaco.', a: `HUI: Le cavaliere mesure un mètre soixante, et il a réservé le fauteuil six. Votre voix entre par le haut du tuyau, monsieur.
J'ai grandi.
HUI: Nous aurions été prévenus.
*set vil_six
Le fauteuil six sera donc vide. Je range ça dans un coin.` },
    { q: 'Docteur Jones.', a: () => D(`*wait 300
HUI: Le docteur Jones est attendu à l'aube, au fond du jardin. Vous êtes en avance.
Attendu par qui ?
HUI: Par un photographe.${F.dette ? '\n*wait 300\nHUI: J\'ai aussi un mot du commissaire-priseur. « M. Jones me doit une expertise. S\'il se présente, qu\'on le laisse se débrouiller. Il y arrive très bien. »' : ''}`) },
    { q: 'Qui êtes-vous ?', a: `HUI: L'huissier. Je suis à deux cents mètres, dans un placard, devant un pavillon de cuivre. On m'a dit que ce serait plus accueillant.` },
    { q: 'Je repasserai.', end: 1, a: 'HUI: Par ici, monsieur, personne ne repasse. Bonsoir.' },
  ]);
}
async function vilChauffeur() {
  await tree('vil_chau', [
    { q: 'Belle voiture.', a: `CHAU: Elle est à monsieur. Moi, je suis avec. Jusqu'à vendredi.
Vous partez ?
CHAU: On me renvoie. Pour un accident que j'aurai jeudi.
*wait 400
Comment le sait-il ?
CHAU: Il l'a acheté ici, le mois dernier, dans un lot.
Et vous restez ?
CHAU: Je finis ma semaine. Jeudi, je prendrai l'autobus.` },
    { q: 'Quel masque porte votre patron ?', a: `CHAU: Je n'ai pas le droit de le dire.
*wait 300
CHAU: Quinze ans que je conduis pour lui. Il m'appelle Firmin. Je m'appelle Paul. Je le lui ai dit, les premières années. Mais j'étais assis à sa gauche.
Et alors ?
CHAU: À gauche, il n'entend rien. C'est le métier qui veut ça. Ça fait du bruit, ce qu'il fabrique.
*set vil_paul` },
    { q: 'Il y a beaucoup de monde, là-dedans ?', a: `CHAU: Cinq clients. Et quarante messieurs en gris, qui ont tous acheté leur manteau le même jour.` },
    { q: 'Bonne soirée.', if: () => !F.vil_paul, end: 1, a: 'CHAU: Monsieur.\nIl a déjà rebattu ses cartes.' },
    { q: 'Bonne soirée, Paul.', if: () => F.vil_paul, end: 1, a: 'CHAU: ... Merci, monsieur.' },
  ]);
}
async function vilRocco() {
  if (!F.vil_rocdit) { F.vil_rocdit = 1; F.vil_soixante = 1; return D(`ROC: Six hommes, une échelle, derrière le figuier. Quand vous voulez.
Pas encore. Il y a quelqu'un à faire sortir d'abord.
ROC: Melo vous fait dire deux choses. Il a été maçon ici. La petite porte : l'anneau se tourne à l'envers, il l'a monté un lundi.
ROC: Et le monte-plats : soixante-dix kilos.
Pas un de plus ?
ROC: Il a essayé avec son cousin. Ils ont passé la nuit entre deux étages, avec une tourte.
Comment va-t-il ?
ROC: Il râle. Tout va bien.`); }
  await D(F.vil_leiin ? 'ROC: Elle est passée par la grande porte ? Avec ses outils ?\nOui.\nROC: Trente ans que je me demande comment on fait.' : 'ROC: J\'attends. J\'ai appris, ces trois dernières semaines.');
}
async function vilPorte() {
  if (F.vil_porte) return 'vil_cuisine';
  if (!F.vil_leiin) { await D(F.vil_antenne ? 'LEI: Moi d\'abord. S\'il m\'arrive quelque chose, je préfère que tu sois encore dehors.' : 'LEI: Attends. Si tu entres le premier et que ça tourne mal, je n\'aurai personne à envoyer. Trouvons-moi d\'abord une panne.'); return null; }
  const i = await choose(['Tourner l\'anneau à droite.', 'Tourner l\'anneau à gauche, dans le mauvais sens.', 'Frapper poliment.']);
  if (i === 0) { await D('*sfx verrou\nÇa tourne très bien. J\'entends un deuxième verrou se fermer derrière le premier. Quelqu\'un a dû trouver ça drôle.'); return null; }
  if (i === 2) { await D('*sfx bois\nVOI: C\'est fermé !\nJe vois.\nVOI: Si vous étiez du service, vous sauriez ouvrir !\nC\'est une objection solide.'); return null; }
  F.vil_porte = 1; gagne('vil_porte', 10); await D(`*sfx verrou
${F.ouvriers === 'blesse' ? 'À l\'envers. Melo l\'a monté un lundi, et depuis, toute la domesticité tourne à gauche sans poser de questions.' : 'À gauche, contre toute logique. Le bois le disait. On devrait toujours écouter l\'usure.'}`);
  return 'vil_cuisine';
}

/* ================= LA CUISINE ================= */
R('vil_cuisine', {
  ch: 16, get tenue() { return vilTenueService(); }, tenues: ['serv', 'plat'], name: 'La cuisine', bg: 'bg_vil_cuisine', amb: 'cafe', music: 'villa', sc: [768, 463, 1052, 717],
  walk: [[430, 772], [900, 768], [1110, 768], [1650, 768], [1690, 785], [1850, 800], [1868, 835], [1830, 890], [1740, 930], [1715, 1000], [1695, 1052], [235, 1052], [200, 985], [190, 905], [330, 860], [410, 805]],
  obs: [pave(470, 836, 760, 866), { si: () => !F.vil_farineprise, p: pave(1130, 782, 1225, 802) }],
  fg: [],
  entry: { def: [330, 960, 'r'], vil_grille: [330, 960, 'r'], vil_vente: [1700, 850, 'l'], vil_cave: [1005, 805, 'f'] },
  first: `PAT: Vous êtes en retard !
De combien ?
PAT: D'une carrière ! La veste est au crochet ! Ne touchez pas à la tour ! Ne respirez pas du côté de la tour ! Qui êtes-vous ?
L'extra.
PAT: C'est ce que disent toujours les gens ordinaires.`,
  actors: {
    pat: { c: 'PAT', x: 885, y: 880, flip: true, talk: () => vilPatissier(), look: tour('Un petit homme blanc, rond et furieux. Il a du sucre dans les sourcils et trois minuteries dans les poches. Aucune ne sonne à la bonne heure.', 'Il tourne autour de sa tour comme un architecte qui aurait oublié un calcul.'), pensee: 'Parler au pâtissier > Reparler au pâtissier|Observer le pâtissier', on: { ter_carton: 'PAT: Une invitation ? Vous êtes invité, ou vous travaillez ? On ne peut pas faire les deux ! J\'ai essayé !', vil_moule: 'PAT: Mon kouglof ! Non. Gardez-le. Ils n\'ont pas une tête à mériter un kouglof.', vil_farine: 'PAT: Ne la secouez pas ! Elle dort !', catalogue: 'PAT: Treize lots, et pas un dessert.', '*': 'PAT: Est-ce que ça se mange ? Non ! Alors, dehors !' } },
  },
  props: {
    babel: { img: 'pr_vil_babel', x: 615, y: 862, h: 469, n: 'la tour', at: [800, 905, 'l'], near: 1, look: tour('Sept étages de choux, une rampe de caramel en spirale. Elle penche de deux degrés vers la gauche. Le modèle aussi, paraît-il.', 'Sur chaque terrasse, le mot « demain », en sucre filé, dans une langue différente. J\'en lis cinq. Le sixième, c\'est peut-être juste un accident.'), take: tour('Un seul chou. Tout en bas.\nPAT: NON ! Celui-là est porteur !', 'Celui du haut, alors ?\nPAT: C\'est le Bon Dieu ! On n\'y touche pas non plus !', 'Je croise les mains dans le dos. C\'est une position nouvelle, pour un archéologue.'), pensee: { take: 'Prendre un chou > En prendre un autre > Résister', look: 'Admirer la tour > Lire les mots en sucre' } },
    veste: { img: 'pr_vil_veste', x: 1652, y: 570, h: 215, n: 'la veste blanche', if: () => !F.vil_vetu, at: [1650, 802, 'b'], look: 'Une veste de serveur. Elle a été coupée pour quelqu\'un de plus jeune, de plus étroit et de plus optimiste.', take: () => vilEnfile(), pensee: 'Enfiler la veste|Évaluer la taille de la veste' },
    plateau: { img: 'pr_vil_plateau', x: 1005, y: 566, h: 62, n: 'le plateau', if: () => !F.vil_plateaupris, at: [1005, 802, 'b'], look: 'Cinq coupes au frais, dans le monte-plats. Sous chacune, il y a un petit carton, face contre l\'argent.', take: () => vilPrendPlateau(), pensee: 'Prendre le plateau|Regarder les cinq coupes' },
    contrepoids: { img: 'pr_vil_farine', x: 1112, y: 742, h: 108, if: () => F.vil_contrepoids },   // les dix kilos de plus, au bout de la corde
    farine: { img: 'pr_vil_farine', x: 1178, y: 798, h: 121, n: 'le sac de farine', if: () => !F.vil_farineprise, at: [1240, 830, 'l'], geste: 'crouch', look: 'Dix kilos, fleur de farine. Il pose debout, bien droit. C\'est le seul de la maison à ne rien cacher.', take: () => D('PAT: C\'est pour quoi faire ?\nPour l\'équilibre.\nPAT: Tout est dans l\'équilibre ! Prenez !\n*set vil_farineprise\n*give vil_farine') },
  },
  hs: {
    monte: { n: 'le monte-plats', r: [915, 230, 180, 485], at: [1005, 805, 'b'], look: () => D(F.vil_contrepoids ? 'Le contrepoids pèse dix kilos de plus. Nous sommes assortis.' : `Un placard qui monte et qui descend, avec une corde et un contrepoids.${F.vil_rocdit || F.ouvriers === 'blesse' ? ' Soixante-dix kilos, pas un de plus. Melo a essayé avec son cousin et une tourte.' : ' Une plaque de cuivre : « Charge : 70 kg ».'}`), use: () => vilMontePlats(), on: { vil_farine: () => D(`*lose vil_farine
*set vil_contrepoids
*sfx bois
Dix kilos de farine dans le panier du contrepoids. Quatre-vingts d'un côté, quatre-vingts de l'autre. La physique ne fait pas de différence entre un professeur et un gratin.
*pts vil_contrepoids 10`), vil_moule: 'Trop léger. Il me manque dix kilos, pas deux livres.', fouet: 'La corde tient toute seule. Le problème, c\'est moi.' }, pensee: { use: 'Monter dans le monte-plats', look: 'Étudier le monte-plats' } },
    fourneau: { n: 'le fourneau', p: [[62, 560], [395, 555], [395, 760], [150, 875], [62, 800]], at: [420, 870, 'l'], look: 'Il ronfle, il fume, et il penche d\'un côté. Le pâtissier lui parle avec plus de douceur qu\'à moi.', open: 'PAT: ON N\'OUVRE PAS ! Il y a des choux qui réfléchissent !' },
    marmite: { n: 'la marmite', r: [212, 448, 135, 108], at: [420, 850, 'l'], look: 'Du caramel. Encore dix secondes, et ce sera du charbon. Il le sait. Il attend la neuvième.' },
    cuivres: { n: 'les casseroles', r: [665, 190, 226, 200], look: 'Rangées par taille, astiquées comme des trompettes. On pourrait y jouer un air. Nunzia le ferait.' },
    moule: { n: 'le moule à kouglof', r: [1232, 290, 80, 85], at: [1290, 802, 'b'], look: () => D(F.vil_moulepris ? 'Il ne reste que le crochet.' : 'Un moule à kouglof, en cuivre. De loin, j\'ai cru voir ma cloche. J\'ai même vérifié ma sacoche.'), take: () => F.vil_moulepris ? D('Je l\'ai déjà. On ne m\'a pas encore demandé pourquoi, et je cherche une réponse.') : D('*set vil_moulepris\n*give vil_moule\nJe le noue dans une serviette. Je ne sais pas encore à quoi il servira. J\'ai cette impression chaque fois que je vole quelque chose d\'utile.'), pensee: { take: 'Décrocher le moule', look: 'Regarder ce moule de cuivre' } },
    peches: { n: 'les pêches', r: [400, 385, 230, 150], at: [510, 800, 'b'], look: 'Une pyramide de pêches. Si j\'en prends une, tout s\'écroule. Cette villa entière est bâtie sur ce principe.', take: 'Je tends la main.\nPAT: Je les ai COMPTÉES !' },
    pommes: { n: 'les pommes', r: [710, 445, 165, 90], look: 'Rouges, parfaites, sans une tache. L\'une d\'elles est en cire. Je les soupçonne toutes.' },
    oranges: { n: 'les oranges', r: [1130, 398, 228, 135], look: 'Des oranges, en juillet. Tout, ici, arrive avant ou après son heure.' },
    figues: { n: 'les figues', r: [1362, 435, 102, 78], at: [1410, 802, 'b'], look: 'Des figues violettes. Leur saison commence demain. Ils ont dû les acheter à Kessler.', take: 'J\'en mange une. Elle est très bonne. Demain est très bon.' },
    citrons: { n: 'les citrons', r: [1468, 430, 155, 105], look: 'Des citrons gros comme des grenades. Je les préfère sur les arbres.' },
    volcan: { n: 'la fenêtre', r: [360, 80, 280, 300], look: () => D(F.vil_lieu ? 'Il a dit : « la montagne que vous voyez de la cuisine ». Je la regarde. Elle n\'est au courant de rien.' : 'L\'Etna, la nuit. Il a gardé un peu de neige, en plein juillet, comme un plastron au fond d\'une loge. Quelqu\'un, là-haut, regarde le spectacle.') },
    salon: { n: 'la porte des salons', p: [[1697, 280], [1740, 230], [1800, 214], [1868, 230], [1868, 756], [1697, 715]], at: [1790, 832, 'b'], son: 'porte', look: 'Une porte à carreaux dépolis. De l\'autre côté, des tapis, des voix basses. Le silence des gens qui comptent.', exit: () => vilVersSalon(), pensee: 'Passer au salon|Écouter à la porte du salon' },
    cour: { n: 'la porte de la cour', r: [0, 885, 135, 195], at: [220, 960, 'l'], exit: 'vil_grille', son: 'porte', look: 'Après le fourneau, une porte basse, et la cour. C\'est par là que j\'entre. C\'est par là que les gens comme moi doivent entrer.', pensee: 'Ressortir dans la cour|Regarder la porte de la cour' },
  },
});
async function vilPatissier() {
  await tree('vil_pat', [
    { q: 'Qu\'est-ce que c\'est, cette tour ?', a: `PAT: Babel. Sept étages, quatre cents choux. Ils voulaient « demain » en six langues.
Pourquoi Babel ?
PAT: Tout le monde parle, personne ne se comprend, et à la fin, ça tombe. On m'a dit que c'était une conférence sur la paix.` },
    { q: 'Qui sont ces messieurs, au salon ?', keep: 1, a: `PAT: Des estomacs ! Je ne connais pas les visages. Je connais ce qui revient dans les assiettes.
PAT: J'ai refait le plan de table trois fois. Le banquier ne s'assoit jamais à côté du fabricant d'obus. L'autre lui doit une usine, ça lui coupe la faim.
PAT: Le ministre, lui, a exigé le bout, côté porte. Pour pouvoir jurer qu'il n'a fait que passer. Il a passé deux heures sur mes profiteroles !
*set vil_i1` },
    { q: 'Et ces six assiettes, là ?', a: `PAT: C'est pour en bas. Le monte-plats. Deux fois par jour, elles descendent pleines, elles remontent vides.
Qui mange, en bas ?
PAT: On m'a répondu : « des machines ».
*wait 300
PAT: J'ai trente ans de grandes maisons, monsieur. Une machine ne redemande pas du gratin.
*set vil_assiettes` },
    { q: 'Ça vous plaît, ici ?', a: `PAT: On m'avait promis une cuisine avec vue. Regardez-la, la vue. Elle fume plus que mon four.
PAT: Et personne ne mange ! Je sors un soufflé, et on me demande ce qu'il y aura demain. Un soufflé, monsieur, ne connaît pas demain ! Il a quatre minutes !` },
    { q: 'Je suis prêt pour le service.', if: () => F.vil_vetu && !F.vil_service, a: `PAT: Le plateau est au frais, dans le monte-plats. Cinq coupes, cinq bêtes. Le sixième fauteuil s'est décommandé.
PAT: Vous servez par la droite. Vous ne regardez pas les cartons, sous les verres. Et vous n'entendez rien.
Je n'entends jamais rien. On me l'a assez reproché.
*set vil_service` },
    { q: 'Je vous laisse à votre architecture.', end: 1 },
  ]);
}
/* serveur, de la veste enfilée jusqu'à la fin de la vente */
const vilTenue = () => F.vil_vetu && !F.vil_rhabille ? 'serv' : null, vilTenueService = () => vilTenue() && F.vil_plateaupris && !F.vil_pose ? has('vil_plateau') ? 'plat' : 'vide' : vilTenue();   // en cuisine et au salon, il porte son plateau
async function vilEnfile() {
  await D('Au crochet, le blouson, le chapeau et la sacoche. Le fouet reste sous la veste. Lui et moi, on ne s\'est jamais quittés longtemps.');
  await fade(1, 260); F.vil_vetu = 1; G.hero.dir = 'f'; sfx('papier'); await wait(500); await fade(0, 260);
  await D(`*give vil_veste
*wait 300
*sfx papier
C'était la couture de l'épaule gauche. La droite tient. Il ne faut pas que je lève les deux bras en même temps.
PAT: Parfait ! Vous avez l'air d'un parapluie !
*pts vil_vetu 5`);
}
async function vilRhabille() {
  await D('Leïla a décroché mes affaires en passant. Je laisse la veste blanche au fauteuil six. De toute façon, nous étions déjà décousus.');
  await fade(1, 260); F.vil_rhabille = 1; lose('vil_veste'); sfx('papier'); await wait(500); await fade(0, 260);
}
async function vilPrendPlateau() {
  if (!F.vil_vetu) return D('PAT: Avec ce blouson ?! On va croire que je l\'ai fait livrer par la mine ! La veste !');
  if (!F.vil_service) return D('PAT: Qui vous a dit de prendre le plateau ? C\'est MOI qui dis de prendre le plateau ! Annoncez-vous !');
  F.vil_plateaupris = 1; give('vil_plateau'); gagne('vil_plateau', 5);
  await art('cine_16a', `N: Par le passe-plat, on voyait arriver les invités. Des loups, des plumes, des becs. Ils se saluaient très bas, sans se nommer.
N: Chacun était venu incognito, et chacun semblait un peu vexé qu'on ne le reconnaisse pas.
G: Personne ne regarde un serveur. Si je l'avais su plus tôt, j'aurais économisé un genou et deux passeports.
N: La veste a craqué dans le dos. Personne n'a regardé ça non plus.`);
}
async function vilVersSalon() {
  if (F.vil_plateaupris) return 'vil_vente';
  await D(F.vil_vetu ? 'PAT: Les mains vides ?! On n\'entre pas au salon les mains vides ! C\'est comme ça qu\'on devient un client !' : 'PAT: En blouson ? Au SALON ? Vous voulez qu\'on me rende mes choux ?!'); return null;
}
async function vilMontePlats() {
  if (!F.vil_plateaupris) return D('Il y a un plateau dedans, et cinq coupes. Je ne descends pas à la cave avec du champagne. J\'arriverais trop bien.');
  if (F.vil_contrepoids) { gagne('vil_descente', 5); await D(F.vil_bas ? '*noir\n*sfx bois\nJe plie ce qui se plie, et je range le reste.' : `PAT: Où va-t-il, l'extra ?!
Chercher les assiettes.
PAT: Enfin un professionnel !
*noir
*sfx bois
${vilTenue() ? 'Un homme, un fouet et une veste trop petite' : 'Un homme, une sacoche et un chapeau'}, dans un placard à gratin. Je plie ce qui se plie.`); F.vil_bas = 1; return go('vil_cave', 'def'); }
  F.vil_soixante = 1; return D(`*noir
*sfx bois
Je m'assois dedans, les genoux sous le menton.
*sfx bois
*sfx coup
Il est descendu d'un mètre, d'un coup, et il s'est coincé. Je remonte à la main, avec ce qui me reste de prestige.
*wait 300
*jour
Réglé pour soixante-dix kilos. J'en fais quatre-vingts, et c'est un chiffre diplomatique. Il faudrait alourdir l'autre bout de la corde.`);
}

/* ================= LA VENTE ================= */
const vilBete = (img, x, h, n, at, look, k) => ({ img: 'pr_vil_masque_' + img, x, y: 548, h, n, at: [at, 812, 'b'], if: () => !F.vil_vendu, look, use: () => vilSert(k), talk: () => vilSert(k), pensee: { use: 'Servir ' + n, talk: 'Tenter un mot aimable à ce monsieur', look: 'Observer ' + n } });
R('vil_vente', {
  ch: 16, get tenue() { return vilTenueService(); }, tenues: ['vide'], name: 'Le salon vert', bg: 'bg_vil_vente', amb: 'salon', music: () => F.vil_masques && !F.vil_vendu ? 'mystere' : 'villa', sc: [735, 508, 1052, 734],
  walk: [[235, 800], [420, 794], [1515, 794], [1590, 735], [1780, 748], [1830, 775], [1795, 835], [1745, 890], [1665, 965], [1690, 1000], [1650, 1052], [245, 1052], [195, 985], [135, 920], [95, 885]],
  obs: [],
  fg: [
    { z: 785, p: [[535, 523], [590, 522], [602, 508], [640, 500], [700, 502], [752, 522], [792, 522], [800, 505], [860, 498], [930, 502], [962, 523], [1000, 522], [1010, 505], [1080, 499], [1150, 505], [1180, 523], [1205, 522], [1215, 505], [1280, 498], [1350, 505], [1390, 523], [1410, 523], [1478, 562], [1492, 620], [1512, 715], [1505, 740], [1490, 746], [1466, 725], [1465, 772], [1424, 772], [1424, 722], [528, 722], [528, 772], [476, 772], [478, 720], [456, 745], [411, 718], [430, 660], [452, 580], [470, 562]] },
    { z: 2000, p: [[0, 855], [40, 852], [86, 898], [48, 885], [55, 935], [100, 928], [150, 938], [185, 985], [184, 998], [150, 965], [105, 960], [90, 1000], [150, 1012], [205, 1040], [238, 1080], [0, 1080]] },
    { z: 2000, p: [[1920, 778], [1860, 792], [1800, 840], [1870, 815], [1850, 850], [1838, 905], [1760, 903], [1705, 935], [1680, 965], [1745, 922], [1720, 978], [1775, 935], [1820, 912], [1770, 975], [1765, 998], [1700, 1030], [1655, 1080], [1920, 1080]] },
  ],
  entry: { def: [1575, 866, 'l'], vil_cuisine: [330, 900, 'r'], vil_miroirs: [1575, 866, 'l'] },
  first: `Un salon vert, une table rouge, cinq animaux en habit. Personne ne parle. Ils sont venus pour savoir, et en attendant, ils se taisent.
Devant le meuble radio, Leïla tient un tournevis comme on tient une fourchette. Elle ne m'a jamais vu.
LEI: Ton plateau. Plus haut. On voit le cuir.`,
  actors: {
    lei: { c: 'LEI', x: 330, y: 832, flip: true, manies: [7], if: () => !F.vil_vendu, talk: () => vilLeilaVente(), look: 'Elle a réparé leur poste en deux minutes. Depuis, elle le répare très lentement.', pensee: 'Parler bas à Leïla > Reparler à Leïla|Regarder travailler Leïla', on: { vil_plateau: 'LEI: Jamais pendant le service. Mais laisse-m\'en une derrière la plante.', '*': 'LEI: Pas devant eux.' } },
    com: { c: 'COM', x: 1650, y: 822, at: [1455, 862, 'r'], reste: 1, flip: true, manies: [6], talk: () => vilCommissaire(), look: tour('Le commissaire-priseur de Drouot. Le même habit, le même marteau d\'ivoire. On ne lui a pas tout dit, et il n\'a pas osé demander.', 'Il compte les cires sur la table, il compte les masques. Je crois qu\'il regrette les baignoires.'), pensee: 'Saluer le commissaire-priseur > Lui reparler|Reconnaître le commissaire-priseur', on: { vil_plateau: 'COM: Jamais avant. Beaucoup après.', catalogue: 'COM: Je l\'ai relu trois fois. On y parle de demain au passé composé. C\'est ce qui m\'a gêné d\'abord.', '*': 'COM: Je ne prends plus rien en dépôt ce soir.' } },
    kes: { c: 'KES', x: 1805, y: 846, at: [1455, 892, 'r'], flip: true, manies: [6, 7], if: () => F.vil_kesla && !F.vil_vendu, talk: () => vilKessler(), look: tour('Grand, pâle, un manteau de cuir jusqu\'aux mollets, en plein juillet. Au bout d\'une chaîne, une montre de prix. Elle n\'a pas d\'aiguilles.', 'Il se tient les mains dans le dos, penché en avant, comme on regarde un tableau. En ce moment, le tableau, c\'est moi.'), pensee: 'Affronter Kessler > Reprendre la conversation avec Kessler|Observer Kessler', on: { vil_plateau: 'KES: Merci. Je ne bois jamais ce que je sers.', disque: 'KES: Gardez-le, docteur. Vous me l\'apporterez. Vous finissez toujours par apporter les choses là où elles doivent être.', cloche: 'KES: Pas ici. Elle prendrait la poussière. J\'ai prévu un endroit.', photo: 'KES: Lisbonne. Nous vous avions rajeuni de deux ans. C\'était une politesse.', fouet: 'KES: Quarante hommes, docteur Jones. Et un très beau tapis.', vil_moule: 'Je le tiens bien serré contre moi. Il a regardé la serviette une demi-seconde de trop.', '*': 'KES: Vous êtes très aimable. Posez cela n\'importe où.' } },
  },
  props: {
    moi: { img: 'pr_vil_masque_indy', x: 1462, y: 548, h: 222, if: () => F.vil_assis }, noue: { img: 'pr_vil_serviette', x: 1428, y: 572, h: 58, z: 790, ombre: 0, if: () => F.vil_noue },   // le fauteuil six, et ce que j'y mets en jeu
    pose: { img: 'pr_vil_plateauvide', x: 985, y: 580, h: 58, z: 790, ombre: 0, if: () => F.vil_pose && !F.vil_vendu },
    lion: vilBete('lion', 492, 235, 'le Lion', 510, 'Le premier fauteuil. Une crinière dorée, des boutons de manchette assortis. Il a posé sa montre à côté de son verre, et il regarde les deux.', 1),
    renard: vilBete('renard', 672, 232, 'le Renard', 672, 'Le deuxième. Long, maigre, ganté. Il a testé son fauteuil avant de s\'asseoir. D\'abord d\'une main, ensuite de l\'autre.', 2),
    coq: vilBete('coq', 862, 238, 'le Coq', 862, 'Le troisième. Très large, très rouge, très content. Quand on parle, il tourne la tête de côté. Toujours du même.', 3),
    chouette: vilBete('chouette', 1057, 232, 'la Chouette', 1057, 'Le quatrième. Une dame, ou une voix de dame. Des gants blancs, avec de l\'encre au bout des doigts.', 4),
    belier: vilBete('belier', 1258, 228, 'le Bélier', 1210, 'Le cinquième, au bout, côté porte. Il a gardé son manteau sur les genoux. Il est assis comme on est debout.', 5),
  },
  hs: {
    radio: { n: 'le meuble radio', r: [22, 262, 318, 410], at: [300, 840, 'l'], look: () => D(F.vil_vendu ? 'Leïla a laissé un mot dans le haut-parleur : « Réparé. »' : 'Un poste de la taille d\'une armoire normande. Au fond, il y a de quoi graver un disque. Leïla l\'a remarqué avant moi, et elle a posé son chiffon dessus.'), use: 'LEI: Touche pas. J\'ai mis une heure à le remettre en panne.' },
    marine: { n: 'le tableau', r: [52, 0, 300, 262], look: 'Une vue du golfe. La signature est fausse, le cadre est vrai, et le clou est le même qu\'à Drouot. Il a dû le racheter.' },
    fauteuil: { n: 'le sixième fauteuil', r: [1362, 360, 200, 262], at: [1540, 812, 'b'], look: 'Vide. Le fauteuil du cavaliere Lo Monaco. Il a préféré trois valises.', use: () => D(F.vil_masques ? 'Pas encore. On ne s\'assoit pas avant de savoir ce qu\'on achète.' : 'Un serveur qui s\'assoit, ça se remarque.'), on: { ter_carton: 'J\'ai le carton, j\'ai le loup. J\'aurai peut-être besoin des deux. Tout à l\'heure.' }, pensee: { use: 'M\'asseoir au fauteuil vide', look: 'Regarder le fauteuil vide' } },
    coussins: { n: 'les quatre coussins', r: [572, 498, 820, 62], at: [955, 812, 'b'], look: () => D(F.vil_vendu ? 'Quatre coussins vides, et plus une seule étiquette. C\'est tout ce qui reste de demain.' : 'Quatre coussins vides. Pour chacun, une étiquette : une date, et une heure. Les disques, on les apporte à ceux qui ont payé.'), take: () => D(F.vil_vendu ? 'Ils les ont emportés. Je n\'ai plus qu\'à caresser le velours.' : 'Dix yeux de verre suivent ma main. Je redresse un gland, et je la retire.') },
    fleurs: { n: 'le bouquet', r: [410, 100, 205, 270], look: 'Des hortensias, au milieu des palmes. Les tiges sont montées sur du fil de fer. Il y a un micro dans le vase, et il s\'ennuie.' },
    bouquet: { n: 'l\'autre bouquet', r: [1330, 100, 208, 270], look: 'Le même bouquet, à une fleur près. Cette maison fait tout en deux exemplaires.' },
    fenetre: { n: 'la grande fenêtre', r: [805, 0, 320, 330], look: 'Le parc, une dépendance éclairée, des cyprès. Un homme en gris passe. Le même homme en gris repasse. J\'espère que ce sont deux hommes.' },
    galerie: { n: 'la double porte', p: [[1660, 40], [1905, 60], [1905, 655], [1660, 610]], at: [1730, 790, 'b'], son: 'porte', look: () => D(F.vil_vendu ? 'La galerie des miroirs. Kessler est passé par là.' : 'La porte de la galerie. Un homme en gris la tient fermée, de l\'autre côté. On l\'entend respirer.'), exit: () => F.vil_vendu ? 'vil_miroirs' : D('SBI: Nein. Erst nach der Auktion.\n« Pas avant la fin de la vente. » Il a répondu à travers trois centimètres de chêne. Il a l\'habitude.').then(() => null), pensee: 'Passer dans la galerie des miroirs|Écouter à la double porte' },
    office: { n: 'la porte de l\'office', r: [0, 690, 135, 390], at: [330, 850, 'l'], exit: 'vil_cuisine', son: 'porte', look: 'Derrière la plante verte, la porte de l\'office. Peinte comme le mur : le personnel est prié de sortir du décor.', pensee: 'Retourner en cuisine|Regarder la porte de l\'office' },
  },
});
const vilPaille = ['', `LION: Combien, ce plateau ?
Il n'est pas à vendre.
LION: Tout est à vendre, mon ami. Il y a seulement des gens à qui l'on n'a pas encore dit le prix.
Sous son verre, le carton : « 17 juillet, 23 h 57. Toutes les Bourses fermeront trois jours. »`, `RENA: Ce parquet est ciré.
Oui, monsieur.
RENA: Il faudrait le signaler. Quelqu'un pourrait glisser. Et quelqu'un d'autre pourrait payer.
Sous son verre : « 17 juillet, 23 h 57. Nuit calme sur toutes les mers. »`, `COQ: HEIN ?
Champagne, monsieur.
COQ: DE CE CÔTÉ-CI ! L'autre oreille est restée sur un champ de tir !
*wait 200
Le Bélier a renversé son verre. Le Coq est enchanté.
Sous le sien : « 17 juillet, 23 h 57. La guerre. »`, `CHOU: C'est pour ce soir ?
Quoi donc, madame ?
CHOU: Ne me dites pas si c'est vrai. Dites-moi à quelle heure. Je boucle à minuit.
Sous son verre : « 17 juillet, 23 h 57. La paix, signée dans la nuit. Exclusivité. »`, `BELI: Je ne suis pas ici.
Bien, monsieur.
BELI: Si l'on vous demande, je suis à la pêche.
En habit ?
BELI: Au gros.
Sous son verre : « 17 juillet, 23 h 57. Un incident. Personne ne saura qui a commencé. »`];
const vilServis = () => [1, 2, 3, 4, 5].filter(k => F['vil_s' + k]).length;
async function vilSert(k) {
  if (F.vil_masques) return D(pick1(['Il ne me voit plus. Il regarde Kessler.', 'Sa coupe est vide, et il ne s\'en est pas aperçu.', 'Ce n\'est plus le moment. On n\'interrompt pas des gens qui ont peur de rater quelque chose.']));
  if (F['vil_s' + k]) return D(['', 'LION: Déjà vu. Suivant.', 'RENA: Vous avez failli tomber, à l\'instant. J\'ai pris note.', 'COQ: MERCI, FIRMIN !', 'CHOU: J\'écris. Chut.', 'BELI: Je vous ai déjà dit que je n\'étais pas là.'][k]);
  F['vil_s' + k] = 1; gagne('vil_sert' + k, 3); await D('*pose reach\n*sfx verre\n' + vilPaille[k]);
  if (vilServis() === 5) { lose('vil_plateau'); await D(`Le plateau est vide. J'ai cinq phrases et cinq cartons en tête.
LEI: Psst.
Elle a trouvé une vis à resserrer, de mon côté.`); }
}
async function vilLeilaVente() {
  if (F.vil_masques) return D('LEI: Va lui parler. Moi, je règle le grave. Plus il parle, mieux je règle.');
  await tree('vil_lei2', [
    { q: 'Tu les reconnais ?', a: `LEI: Leurs voix, oui. J'en ai entendu trois à la radio. L'un d'eux y parle de courage tous les dimanches.
LEI: Je ne sais pas lequel est sous quel masque. Fais-les parler. Moi, je suis une vis.` },
    { q: 'Et leur poste ?', a: `LEI: Magnifique. Il reçoit, il émet, et il grave. J'ai mis un disque neuf. On ne sait jamais, si quelqu'un disait quelque chose d'intéressant.` },
    { q: 'Je crois que je sais qui est qui.', if: () => vilServis() === 5, keep: 1, do: async () => {
      if (!F.vil_i1) { await D('LEI: Tu devines, ou tu sais ? Il te manque un morceau. En cuisine, on connaît toujours les invités mieux que leurs femmes. Demande au pâtissier.'); return; }
      await vilDeduit(); return F.vil_masques ? 'end' : undefined;
    } },
    { q: 'Je retourne servir.', end: 1 },
  ]);
}
async function vilDeduit() {
  const ok = await essai('deduction', { titre: 'Qui est sous quel masque ?', aide: 'Cliquez une case pour changer la réponse. Chaque métier ne sert qu\'une fois.', sujets: ['le Lion', 'le Renard', 'le Coq', 'la Chouette', 'le Bélier'], cases: ['le fabricant d\'obus', 'le ministre', 'le banquier', 'la patronne de journaux', 'l\'assureur'], bon: [2, 4, 0, 3, 1], indices: ['De gauche à droite : le Lion, le Renard, le Coq, la Chouette, le Bélier. Le sixième fauteuil est vide.', 'Le ministre a exigé le bout, côté porte.', 'Le Coq n\'entend que d\'une oreille. L\'autre est restée sur un champ de tir.', 'Le banquier ne s\'assoit jamais à côté du fabricant d\'obus.', 'La Chouette ne demande pas si c\'est vrai. Elle demande à quelle heure.'], non: 'LEI: Non. Relis ce qu\'a dit le pâtissier sur les voisins de table.' });
  if (!ok) return D('LEI: Prends ton temps. J\'ai encore quatre vis.');
  F.vil_masques = 1; gagne('vil_masques', 20); music('mystere'); await D(`LEI: Un banquier, un assureur, des obus, un journal, un ministre. On dirait le début d'une histoire drôle.
J'ai lu les cartons, sous les verres. Même jour, même heure. La Bourse ferme. La mer est calme. C'est la guerre. C'est la paix. C'est un incident.
*wait 400
LEI: Cinq demains.
Pour une seule minute. Il y en aura quatre de déçus.
*sfx bois
*gros 900 500 1.7 700
COM: Mesdames, messieurs, la vente est ouverte. Les onze premiers lots sont partis hier, par correspondance. Restent les deux grands. On lève la main. On ne crie pas. On ne pleure qu'après.
*dehors kes
*set vil_kesla
*large 750
*entre KES 1805 846 l galerie
Je n'ai pas entendu la porte. Il est là, voilà tout. Les cinq masques se sont tournés en même temps.
KES: Bonsoir. C'est l'heure.`);
  await vilLotDouze();
}
async function vilLotDouze() {
  await D(`COM: Lot douze. Une voix. Un ministre de la Marine, ordonnant à sa flotte d'appareiller. Elle n'a jamais servi.
KES: Un exemplaire de démonstration. Il est descendu du train ce matin. Mademoiselle, je vous prie.
*geste LEI 5
Leïla pose le disque sur le plateau. Elle a regardé l'étiquette. Puis elle m'a regardé, moi.
*sfx declic
*wait 500`);
  const a = F.rou_etiquettes ? F.rou_amiral ?? 0 : -1;
  if (a < 0) await D(`DIS: « À toutes les unités. Appareillez. Ceci n'est pas un exercice. »
*wait 900
C'est une belle voix, fatiguée, honnête. On obéirait. J'ai failli.
COQ: BRAVO !
KES: Je vous remercie. Nous reprendrons dans cinq minutes. Servez du champagne.`);
  else {
    await D([`DIS: « Elle est fraîche, ma sardine ! Elle est belle ! Qui n'en veut ? »
*wait 700
CHOU: C'est un code ?
COQ: J'AI PAS COMPRIS LE CAP !
BELI: Est-ce qu'on doit appareiller ?`, `DIS: « Ô ciel, mon âme... mon âme... a... a... »
*wait 400
DIS: « ... TCHOUM ! »
*wait 700
RENA: Il a pris froid sur la passerelle. C'est couvert.
COQ: À VOS SOUHAITS, AMIRAL !`, `DIS: « ... la fibule à arc, donc, et non la fibule à disque, qui est, je le rappelle, postérieure... »
*wait 700
C'est moi. Cours du jeudi. J'avais oublié combien c'était long.
CHOU: C'est un code ?
LION: Je n'ai rien compris. C'est sûrement très cher.`][a]);
    await D(`*wait 500
Kessler n'a pas cillé. Il a seulement retiré un gant.
KES: Une erreur d'étiquette.
*wait 400
Le Renard a pris note. Il a même souligné.
LEI: Le poste est bon, monsieur. C'est ce qu'on met dedans.
KES: Merci, mademoiselle. Nous reprendrons dans cinq minutes. Servez du champagne.
*pts vil_etiquette 10`);
  }
}
async function vilCommissaire() {
  await tree('vil_com', [
    { q: 'Vous avez changé de maison.', a: () => D(`COM: Monsieur Jones. Vous faites des extras ?
Depuis une heure.
COM: On m'a engagé pour la soirée. « Une vente de manuscrits sonores. » J'ai cru que c'était de la poésie.${F.dette ? '\n*wait 300\nCOM: Vous me devez une expertise. À la date de mon choix. Restez dans la pièce, voulez-vous.' : ''}`) },
    { q: 'Vous savez ce que vous vendez ?', if: () => !F.vil_vendu, a: `COM: J'ai vendu le clou d'un tableau absent, monsieur. Je n'ai pas de préjugés.
*wait 300
COM: Mais d'habitude, l'objet manque parce qu'on l'a déjà volé. Pas parce qu'il n'est pas encore arrivé.` },
    { q: 'Vous restez, après ça ?', if: () => F.vil_vendu, a: `COM: Je range. J'ai cassé le manche de mon marteau. Quarante ans, monsieur, et il a cassé ce soir.
*wait 300
COM: Je crois que je vais retourner aux baignoires.` },
    { q: 'Bonne vente.', if: () => !F.vil_vendu, end: 1 },
    { q: 'Bonne route.', if: () => F.vil_vendu, end: 1 },
  ]);
}
async function vilKessler() {
  if (!F.vil_k1) { F.vil_k1 = 1; await D(`KES: Merci, docteur Jones. Baissez un peu ce plateau. Vous le tenez comme une tablette d'argile.
*wait 400
Il a parlé sans tourner la tête. De loin, un homme distingué demande au serveur si le champagne est frais.
Vous m'avez reconnu.
KES: J'ai passé deux ans à vous faire ressembler. La veste vous serre aux épaules.
Vous n'appelez pas vos hommes ?
KES: Vous n'avez encore rien cassé. Je suis curieux. Demandez-moi ce que vous voulez, nous avons cinq minutes.`); }
  await tree('vil_kes', [
    { q: 'Vous vendez l\'avenir ?', a: `KES: Un jour, une heure, une phrase. Pour le reste, je paie des gens afin que l'événement soit ponctuel.
C'est de la triche.
KES: Quand un horloger règle une montre avant de la vendre, est-ce qu'il triche ?` },
    { q: 'Pourquoi 23 h 57 ?', a: `KES: Parce qu'à minuit, dans toutes les capitales, les standards changent d'équipe. Pendant trois minutes, les uns mettent leur manteau, les autres l'enlèvent. Personne ne décroche.
KES: Un ordre arrive. La voix est la bonne. On veut vérifier, et ça sonne dans le vide. Que fait un officier consciencieux, pendant trois minutes ?
Il attend.
KES: Et celui d'en face, croyez-vous qu'il attende ?
*wait 700
Il a posé la question comme on propose un sucre.
*set vil_heure` },
    { q: 'Où cela ?', a: `KES: Sous la montagne que vous voyez de la cuisine. Il y a là-dessous un instrument. Il a vingt-cinq siècles, et il est accordé.
KES: Demain soir, toute la Méditerranée entendra des voix qu'elle connaît. Elles diront des choses différentes. Chacune aura l'air d'être la première.
Vous me racontez tout.
KES: Je l'ai vendu, docteur. Ce n'est plus un secret, c'est une livraison.
*set vil_lieu` },
    { q: 'Vous voulez la guerre à ce point ?', a: `KES: Vous me prêtez une passion. Je n'en ai pas.
KES: J'ai remarqué que les gens paient pour avoir peur un jour avant les autres. Alors j'ouvre un jour plus tôt.
*wait 400
KES: Regardez-les. Ils sont cinq, et ils ont chacun une raison raisonnable. J'ai cherché un méchant, au début, pour m'associer. Je n'en ai pas trouvé. Je n'en ai pas eu besoin.` },
    { q: 'Vous m\'aviez proposé un poste, à Berlin.', a: `KES: Expert en authenticité. Vous m'avez répondu avec une chaise.
Elle était fausse.
KES: Je le savais. C'est pour cela que je vous l'avais avancée.` },
    { q: 'Et moi, demain ?', a: `KES: Votre nécrologie est partie hier, avec les petits lots. Douze lires.
*wait 500
KES: J'en espérais davantage.
Qui l'a achetée ?
KES: Un admirateur. Il l'a trouvée trop courte pour le rôle.` },
    { q: 'Votre montre n\'a pas d\'aiguilles.', a: `KES: Elle est toujours juste. Il suffit que quelqu'un décide de l'heure.
Et si quelqu'un d'autre décide ?
*wait 500
Il a rangé la montre. Lentement. C'est la première question à laquelle il n'a pas répondu.` },
    { q: 'Reprenez votre vente.', if: () => F.vil_heure && F.vil_lieu, do: async () => { await vilTreize(); return 'end'; } },
    { q: 'Je vais chercher des glaçons.', if: () => !(F.vil_heure && F.vil_lieu), end: 1, a: 'KES: Il vous manque encore l\'essentiel, docteur. Revenez.' },
    { q: 'Un instant.', if: () => F.vil_heure && F.vil_lieu, end: 1, a: 'KES: Je vous en prie. J\'ai tout le temps. C\'est même mon métier.' },
  ]);
}
async function vilTreize() {
  await D(`KES: Commissaire. C'est l'heure.
*sfx bois
COM: Lot treize.
*wait 400
COM: Je lis ce qui est écrit. « Demain, vingt-trois heures cinquante-sept. La première phrase. »
KES: Treize enregistrements sont prêts, sous la montagne. L'acquéreur choisira celui qu'on entendra d'abord. Les autres viendront ensuite. Mais on ne croit jamais que le premier.
*wait 500
Les cinq fauteuils ont grincé en même temps.`);
  await enquete('lots');
  if (F.dette) await D(`COM: Avant d'aller plus loin. Monsieur Jones.
*wait 300
COM: Vous me devez une expertise. Signée, à la date de mon choix. C'est maintenant.
Que dois-je expertiser ?
COM: Ce que je suis en train de faire.
*wait 700
C'est un faux.
COM: Oui. Je le craignais.
Il pose son marteau. Il le reprend. Quarante ans de métier, ça ne se lâche pas d'un coup.
COM: Vous ne me devez plus rien, monsieur. ... La vente continue. Je le regrette déjà.
*pts vil_dette 10`);
  await D('Il reste un fauteuil vide. J\'ai le carton du cavaliere, et un loup de velours. J\'ai aussi cinq promesses incompatibles en mémoire. On ne peut pas jouer les deux.');
  const i = await choose(['Mettre le loup, m\'asseoir au fauteuil six, et enchérir.', 'Poser le plateau, et lire les cinq cartons à voix haute.']);
  F.vente = i === 0 ? 'enchere' : 'accuse'; gagne('vil_vente', 20); if (i === 0) await vilEnchere(); else await vilAccuse();
  if (vilTenue()) await D('Leïla a décroché mes affaires en passant. Je laisse la veste blanche au fauteuil six. De toute façon, nous étions déjà décousus.');
  await D('*noir\n*sfx foule\n*sfx pas\n*wait 700\n*sfx papier'); if (vilTenue()) { F.vil_rhabille = 1; lose('vil_veste'); } F.vil_vendu = 1; F.vil_assis = 0; G.hero.cache = 0; lose('ter_carton'); music('danger'); await D('*place 1455 838 f\n*jour\nIls sont partis comme ils étaient venus, sans se saluer.');
}
async function vilEnchere() {
  const vrai = has('vil_moule'), h = G.hero; await D('*walk 1540 812 f\n*noir\n*sfx pas\n*wait 400'); F.vil_assis = 1; h.cache = 1; [h.x, h.y] = [1462, 806]; await D(`*jour
Je mets le loup. Je m'assois. Personne ne proteste : à côté d'un Bélier, un serveur masqué n'a rien d'extraordinaire.
COM: Je rappelle l'usage de la maison. On ne paie pas en argent. Tout le monde en a. On met sur la table une chose qu'on ne devrait pas avoir.
LION: La clé d'un coffre qui n'est pas à moi.
RENA: La liste de trois navires qui vont couler. Je les ai assurés ailleurs.
COQ: UNE ÎLE !
CHOU: Dix ans de silence. Sur l'affaire de votre choix.
BELI: Une signature.
*wait 300
BELI: Pas la mienne.
COM: On me donne une signature. Qui dit mieux ? ... Fauteuil six ?`); if (vrai) lose('vil_moule'); F.vil_noue = 1; await D(`*sfx papier
${vrai ? 'Je pose sur le velours un paquet, dans une serviette blanche. De la taille d\'une petite cloche.' : 'Je pose sur le velours une serviette nouée. Dedans, il y a une orange. Mais elle est ronde, elle est lourde, et je la pose comme si elle pouvait sonner.'}
La treizième voix. Celle qui manque au disque.
*wait 900
Kessler n'a pas bougé. Il a seulement cessé de respirer. Je ne l'avais pas encore vu faire quelque chose qu'il n'avait pas prévu.
COM: Une fois. Deux fois...
KES: Adjugé.
*wait 300
COM: ... C'est moi qui le dis, d'habitude.
*sfx bois
COM: Adjugé, au fauteuil six !
*give catalogue -
COM: Le catalogue vaut reçu. Et quelle phrase choisissez-vous, monsieur ?
Aucune.
*wait 700
BELI: Pardon ?
À 23 h 57, je veux qu'on n'entende rien. Trois minutes. C'est mon choix, je l'ai payé.
LION: Mais ça ne rapporte rien !
C'est pour ça que personne n'y avait pensé.
*wait 700
KES: C'est noté.
*vers KES 1480 812
*geste KES 2
*wait 300`); F.vil_noue = 0; await D(`*sfx papier
Il prend le paquet. Il ne le déballe pas. Il ne déballe jamais devant les clients.
KES: Un client paie, docteur Jones. Il ne commande pas.
*sfx foule
Mon nom fait le tour de la table. Le Bélier a déjà son manteau sur le dos.
KES: La livraison se fait dans la galerie. Je vous remercie d'avance.
*sort KES galerie`);
  F.vil_paquet = vrai ? 1 : 2;
}
async function vilAccuse() {
  await D(`*walk 990 806 b
*pose reach
*sfx verre
*set vil_pose
Je pose le plateau au milieu de la table.
*walk 1050 826 l
Avant de lever la main, comparez vos cartons.
*wait 500
Le Lion est banquier. On lui a promis que la Bourse fermerait. Le Renard assure des navires : on lui a vendu une mer calme. Le Coq fabrique des obus. Il a acheté la guerre.
COQ: QUI PARLE DE MOI ?
La Chouette imprime. Elle a payé pour la paix, en exclusivité. Et au bout, un ministre qui n'est pas là s'est offert un incident.
*wait 600
Même jour. Même heure. Il n'y aura qu'une minute, et il l'a vendue cinq fois.
*sfx foule
RENA: C'est exact. J'ai le carton sous les yeux.
LION: Remboursez !
*wait 500
KES: Le docteur Jones dit la vérité.
*wait 700
Le silence est revenu d'un coup. Il n'a pas élevé la voix. Il l'a baissée.
KES: Je vous avais promis une démonstration. La voici. Que vaut la vérité, quand on peut douter de celui qui la dit ?
*sfx porte
KES: Docteur Jones, je vous prie.
*entre FJO 1470 905 l galerie
FJO: Cet homme est un imposteur ! C'est moi, Indiana Jones ! Je n'ai peur de rien, sauf des...
*wait 500
FJO: Des...
CHOU: Des serpents ?
FJO: Des serpents ! Merci, madame.
*sfx applaudir
*wait 500
Ils applaudissent. Avec leurs gants. Le Bélier s'essuie un œil sous son masque.
KES: Vous voyez. Je n'ai pas eu à vous contredire. Il suffisait que vous soyez deux.
*wait 900
J'ai déjà perdu. Rarement avec un aussi bon éclairage.
*wait 300
Mais le Renard n'applaudit pas. Il relit son carton. Et sous la table, le Lion tend la main vers celui de son voisin.
COM: Mesdames, messieurs, la vente est suspendue. Mon marteau a un doute.
*sfx foule
Dans la bousculade, un catalogue tombe. Je suis serveur. Je ramasse.
*give catalogue
KES: Reconduisez les docteurs par la galerie. Les deux. Je vous remercie d'avance.
*sort FJO galerie
*sort KES galerie`);
}

/* ================= LES MIROIRS ================= */
/* bougies soufflées : il ne reste que la lampe de poche de Leïla */
function vilLampe(c) {
  if (!F.vil_sombre) return; const a = actorOf('LEI'); if (!a) return; const x = a.x + 34, y = a.y - 190, X = 1190, Y = 770; c.save(); c.globalCompositeOperation = 'lighter'; let g = c.createLinearGradient(x, y, X, Y); g.addColorStop(0, 'rgba(255,232,170,.42)'); g.addColorStop(1, 'rgba(255,226,160,.10)'); c.fillStyle = g; c.beginPath(); c.moveTo(x, y - 5); c.lineTo(X, Y - 165); c.lineTo(X, Y + 125); c.lineTo(x, y + 5); c.fill();
  g = c.createRadialGradient(X, Y, 10, X, Y, 190); g.addColorStop(0, 'rgba(255,230,170,.42)'); g.addColorStop(1, 'rgba(255,230,170,0)'); c.fillStyle = g; c.fillRect(X - 200, Y - 200, 400, 400); c.restore();
}
R('vil_miroirs', {
  ch: 16, name: 'La galerie des miroirs', bg: 'bg_vil_miroirs', get filter() { return F.vil_sombre ? 'brightness(.3) saturate(.6)' : null; }, draw: vilLampe, eteint: () => F.vil_sombre, amb: 'salon', music: () => F.vil_verrou ? 'mystere' : 'danger', sc: [842, 246, 1052, 586],
  walk: [[140, 875], [340, 852], [560, 842], [1370, 842], [1585, 852], [1790, 876], [1790, 905], [1782, 965], [1780, 1052], [140, 1052], [132, 1005], [98, 955], [98, 905]],
  obs: [pave(1390, 890, 1570, 912)],
  fg: [{ z: 2000, p: [[0, 0], [110, 0], [126, 40], [70, 100], [42, 150], [30, 230], [18, 520], [20, 780], [28, 850], [56, 885], [56, 925], [80, 958], [78, 995], [112, 1010], [124, 1035], [124, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1812, 0], [1796, 40], [1850, 100], [1880, 160], [1894, 240], [1902, 520], [1898, 740], [1885, 770], [1892, 850], [1862, 890], [1862, 925], [1842, 950], [1842, 975], [1802, 995], [1796, 1080], [1920, 1080]] }],
  entry: { def: [330, 900, 'r'], vil_vente: [330, 900, 'r'], vil_laboratoire: [965, 890, 'f'], vil_jardin: [1620, 905, 'l'] },
  async first() {
    await art('cine_16b', `N: Une rotonde, soixante miroirs, deux cents bougies. Et au milieu, moi, qui m'attendais.
${F.vente === 'enchere' ? 'KES: Votre lot, docteur. Vous avez acheté demain, le voici. Il porte votre chapeau.' : 'FJO: Rien de personnel, monsieur. C\'est la scène du duel. Je la réclame depuis Paris.'}
N: Nous nous sommes attrapés par le col en même temps. Dix fois, dans dix glaces. J'ai frappé le premier. Un miroir est tombé, puis d'autres, par politesse.
N: Au fond, Kessler a poussé son propre reflet, comme on pousse une porte. Il y avait un escalier derrière.
KES: Finissez sans moi. C'est l'heure.
N: Le miroir s'est refermé. Et j'ai vu mon double glisser une petite clé dans ma poche. Enfin, dans la sienne.`);
    await D(`*wait 300
FJO: Pouce.
*wait 200
FJO: Il n'est plus là. On peut souffler. ${voie('action') ? 'Vous frappez toujours aussi vraiment, monsieur.' : 'Vous frappez vraiment, monsieur. C\'était écrit dans la notice.'}`);
  },
  actors: {
    fjo: { c: 'FJO', x: 1180, y: 895, flip: true, manies: [6], if: () => !F.vil_verrou && !F.vil_fjosol, talk: () => vilDouble(), look: tour('Moi, en mieux repassé. Blouson noir, chapeau gris, gants assortis : il s\'est habillé d\'après mes photos de presse. La cicatrice est du mauvais côté : on me l\'a copiée sur une photo à l\'envers. Dans la glace, en revanche, elle est parfaite. Il se regarde beaucoup dans la glace.', 'Une moustache que je n\'ai pas, une chevalière qui fait une bosse sous le gant, et une odeur de colle. Il répète quelque chose à voix basse. Je crois que ce sont mes souvenirs.'), pensee: 'Parler à l\'autre Jones > Reprendre la scène|Me regarder moi-même, de l\'extérieur', on: { photo: 'FJO: Ah ! Mon meilleur profil. Dommage pour la main. J\'ai écrit à la direction.', vil_texte: () => vilFin(), catalogue: () => vilFin(), fouet: 'FJO: Le mien est en caoutchouc. Il est plus souple. On m\'a dit que le vôtre faisait mal, c\'est vrai ?', '*': 'FJO: Un accessoire ? Je n\'en ai pas la réplique. Rangez-le.' } },
    lei: { c: 'LEI', x: 560, y: 900, manies: [7], if: () => !G.s.seen['room:vil_laboratoire'], talk: () => vilLeilaMiroirs(), look: 'Il y en a dix. Une seule s\'impatiente.', pensee: 'Parler à la bonne Leïla|Compter les Leïla', on: { catalogue: 'LEI: « Demain, en treize lots. » Je le lirai quand j\'aurai les mains propres. Pas avant.', '*': 'LEI: Laquelle de moi voulais-tu ?' } },
  },
  props: {
    assis: { img: 'pr_par_fjo_assis_m', x: 1190, y: 902, h: 204, if: () => F.vil_fjosol },   // l'autre Jones, assis par terre
    malle: { img: 'pr_vil_malle', x: 1480, y: 908, h: 242, n: 'la malle du comédien', at: [1330, 935, 'r'], look: tour('Une malle de tournée. Mon blouson de rechange, mon chapeau de rechange. Trois moustaches, épinglées sur un carton, par ordre de courage.', 'Des étiquettes de partout : Dijon, Vesoul, Romorantin. Vingt ans de sous-préfectures. Il n\'a jamais eu son nom sur l\'affiche, il a gardé les affiches quand même.'), take: () => F.vil_textepris ? D('Je pourrais prendre une moustache. J\'ai ma fierté. Elle est de l\'autre côté de la glace.') : D('*set vil_textepris\n*sfx papier\n*give vil_texte\nSix pages, cornées, tachées de café. « Jones. » C\'est court, une vie, avec un simple interligne.' + (voie('ruse') ? '\nIl y en a une septième, à part, dans du papier de soie. « De profil, dans le vent. » C\'est la mienne. Il l\'a gardée.\n*wait 500\nJe la laisse où elle est.' : '')), open: async () => { if (await trouve('vil_esclave')) await D(`Dans le tiroir à fards, enveloppé dans du coton, un petit masque de terre cuite.
${F.vil_verrou ? '' : 'FJO: C\'est mon porte-bonheur ! Un pêcheur de Lipari me l\'a vendu. Un faux, bien sûr.\nNon.\n*wait 500\nFJO: Non ?\nC\'est la seule chose authentique de cette galerie.\n*wait 400\nFJO: ... Gardez-le. Je n\'aurais pas su quoi en faire. '}`); else await D('Du coton, du fard, un peigne auquel il manque les mêmes dents qu\'au mien.'); }, pensee: { take: 'Prendre le texte du rôle > Fouiller encore la malle', open: 'Ouvrir le tiroir à fards', look: 'Regarder la malle > Lire les étiquettes' } },
  },
  hs: {
    grand: { n: 'le grand miroir', p: [[870, 610], [890, 520], [965, 470], [1045, 520], [1065, 610], [1045, 710], [965, 755], [890, 710]], at: [965, 882, 'b'], look: () => D(F.vil_verrou ? 'Le grand miroir. Près du cadre, à hauteur de main, un trou de serrure de la taille d\'une larme.' : 'Le seul miroir où je me vois sans tache. On l\'essuie souvent. Des doigts, à droite, toujours au même endroit : Kessler est passé par là.'), use: () => vilMiroir(), on: { vil_cle_miroir: () => vilMiroir(), fouet: 'Le casser ? Derrière, il y a de l\'acier. J\'aurais sept ans de malheur pour rien.' }, pensee: { use: 'Pousser le grand miroir', look: 'Examiner le grand miroir' } },
    petits: { n: 'les petits miroirs', r: [1076, 510, 60, 210], look: 'Il m\'étire. Six mois de régime et de cours de danse, en un coup d\'œil.' },
    ciel: { n: 'les miroirs du plafond', p: [[620, 0], [820, 0], [830, 90], [700, 170], [520, 100]], look: 'Le prince les a fait poser en biais. On se voit de dessus, tout petit, avec un chapeau et des ennuis. C\'est assez juste.' },
    lustre: { n: 'le lustre', r: [830, 0, 266, 265], look: tour('Trente-six bougies, et une corde pour le descendre. Je regarde la corde. Je regarde le balcon. Je pose la main sur mon genou, et nous décidons que non.', 'Mon genou n\'a pas changé d\'avis.') },
    balcon: { n: 'le balcon', r: [625, 200, 670, 280], look: 'Un balcon à rideau rouge. Les musiciens du prince y jouaient sans être vus. Il trouvait que les visages gênaient la musique.' },
    bougies: { n: 'les appliques', r: [715, 555, 88, 125], look: 'De vraies bougies, de vraies flammes. Tout le reste de la pièce est un mensonge à propos d\'elles.' },
    salon: { n: 'la première porte', r: [200, 545, 155, 300], at: [280, 885, 'b'], exit: 'vil_vente', son: 'porte', look: 'La porte du salon vert.', pensee: 'Retourner au salon vert' },
    fausse: { n: 'la deuxième porte', r: [540, 545, 160, 300], at: [620, 878, 'b'], look: 'Quatre portes identiques. Dans une maison honnête, deux suffiraient.', open: '*sfx porte\nUn placard. Neuf chapeaux comme le mien, sur neuf têtes de bois. Je referme doucement, pour ne pas les réveiller.', pensee: { open: 'Ouvrir la deuxième porte', look: 'Compter les portes' } },
    loge: { n: 'la troisième porte', r: [1228, 545, 165, 300], at: [1310, 878, 'b'], look: 'Sous la poignée, une étoile en papier doré, découpée aux ciseaux à ongles. Il se l\'est faite lui-même.', open: 'Un lit de camp, une photo de théâtre vide, un réchaud. Et une lettre commencée : « Chère maman, cette fois, c\'est le premier rôle. »\n*wait 500\nJe referme.' },
    jardin: { n: 'la quatrième porte', r: [1560, 545, 165, 300], at: [1620, 890, 'b'], son: 'porte', look: 'Elle donne sur le jardin. On sent le buis coupé.', exit: () => F.vil_ordre ? 'vil_jardin' : D('SBI: Nein.\nIls sont quatre derrière celle-ci. J\'ai compté les « Nein ».').then(() => null), pensee: 'Sortir par le jardin|Sentir l\'air du jardin' },
    sol: { n: 'le sol', r: [560, 930, 800, 90], at: [965, 900, 'f'], look: () => D(F.vil_verrou ? 'Du marbre, et un éclat de moi, tout petit.' : 'Du marbre bien ciré. J\'y trouve un éclat de miroir, pas plus grand qu\'un ongle. Il n\'y reste que mon chapeau.') },
  },
});
async function vilLeilaMiroirs() {
  await tree('vil_lei3', [
    { q: 'Tu as pu sortir du salon ?', a: `LEI: J'ai dit : « C'est réparé. » Ils m'ont donné un pourboire.
Combien ?
LEI: Douze lires. J'ai failli m'offrir ta nécrologie.` },
    { q: 'Tu nous reconnais, au moins ?', if: () => !F.vil_verrou, a: `LEI: Bien sûr. Lui, il rentre le ventre.` },
    { q: 'Comment a-t-on pu y croire ?', a: () => D(F.vente === 'accuse' ? `LEI: Ils n'y ont pas cru. Ils ont vu deux Jones, et ils ont été soulagés. Tant qu'il y en a deux, on n'a pas besoin d'écouter le bon.` : `LEI: Tu parles d'eux, ou de la serviette ?
De la serviette.
LEI: Il attend cette cloche depuis trois ans. On ne déballe pas ce qu'on attend depuis trois ans. On a trop peur.`) },
    { q: 'Leïla. Éteins tout, et garde une lampe.', if: () => voie('equipe') && !F.vil_verrou, do: async () => { await vilEquipe(); return F.vil_verrou ? 'end' : undefined; }, keep: 1 },
    { q: 'Allons-y.', end: 1 },
  ]);
}
/* lui faire lire sa propre fin */
async function vilFin() {
  if (F.vil_lu) return D('FJO: Ne me la relisez pas. J\'ai une très bonne mémoire, quand je n\'en veux pas.');
  if (!has('vil_texte')) return D('« Nécrologie du docteur Jones. Livraison : 17 juillet, après l\'aube. »\nFJO: C\'est la vôtre, monsieur. Mes condoléances.\nIl me faudrait autre chose, à mettre à côté. Son texte, par exemple.');
  F.vil_lu = 1; F.vil_gare = 1; gagne('vil_lu', 10); await D(`Page six, dernière ligne. Lisez.
FJO: « On emmène Jones. Fin. » C'est sobre. J'aurais ajouté un regard.
Et ça, c'est le catalogue. Lot huit.
*sfx papier
FJO: « Nécrologie du docteur Jones. Livraison : 17 juillet, après l'aube. »
*wait 700
FJO: C'est la vôtre.
Qui sera en gare à l'aube, avec mon chapeau, devant le photographe ?
*wait 1100
FJO: ... Ils m'ont dit qu'il y aurait des fleurs.
*wait 400
Il a retiré son chapeau. Il l'a regardé à l'intérieur, comme si c'était écrit là.`);
}
async function vilDouble() {
  await tree('vil_fjo', [
    { q: 'Donnez-moi cette clé.', a: `FJO: Elle n'est pas dans mon texte. Mais je sens que Jones refuserait.
Jones, c'est moi.
FJO: C'est ce que je dis. Vous refuseriez.` },
    { q: 'Que vous a-t-il promis ?', a: `FJO: Une dernière scène. À l'aube, dans une gare, au fond du jardin.
Il y a une gare au fond du jardin ?
FJO: Très belle. Un peu plate. J'avoue tout devant le photographe : la bombe, les amiraux. Et on m'emmène, dans la lumière du matin.
*set vil_gare` },
    { q: 'Et après la scène ?', if: () => F.vil_gare && !F.vil_lu, a: () => D(F.fjo_doute ? `*wait 500
FJO: Je me le demande aussi. Depuis le train.
FJO: Vous m'aviez dit : cent douze. J'ai lu les journaux de Tunis. Je cherchais combien de figurants. Il n'y avait pas de figurants.
*wait 500
FJO: Elle finit comment, ma dernière page ? Je veux dire : la vôtre ?
Il connaît la réponse. Il voudrait que quelqu'un la lui lise.` : `FJO: Après ? On salue.
Et après ?
FJO: On se démaquille. On dîne.
*wait 400
FJO: ... C'est vrai qu'on ne m'a rien dit, pour le dîner.
Il faudrait lui montrer ça noir sur blanc.`) },
    { q: 'Demandons aux gardes lequel de nous deux est le vrai.', if: () => voie('ruse'), do: async () => { await vilRuse(); return F.vil_verrou ? 'end' : undefined; }, keep: 1 },
    { q: 'Leïla. Éteins tout, et garde une lampe.', if: () => voie('equipe'), do: async () => { await vilEquipe(); return F.vil_verrou ? 'end' : undefined; }, keep: 1 },
    { q: 'Et si on la jouait, cette scène du duel ?', if: () => voie('action'), do: async () => { await vilAction(); return 'end'; }, keep: 1 },
    { q: 'Entracte.', end: 1, a: 'FJO: Dix minutes. Pas plus. Après, je perds mon personnage.' },
  ]);
}
/* ce que le double sait : les cent douze passagers (ch. 3), sa dernière page (lue ici), ou rien */
const vilSait = (doute, lu, rien) => F.fjo_doute ? doute : F.vil_lu ? lu : rien;
/* ruse : jouer Jones plus mal que son acteur */
async function vilRuse() {
  if (!has('vil_texte')) return D('Ils nous poseront des questions. Les bonnes réponses, je les connais, et c\'est le problème : je veux avoir l\'air de l\'acteur. Il faudrait que j\'apprenne ses six pages. Il doit les garder dans sa malle.');
  if (!F.vil_rq) { F.vil_rq = 1; await D(`Garde !
*sfx porte
*entre SBI 1690 892 l jardin
SBI: Zwei Jones?
Deux. Il nous compte. Il recompte. Ses ordres n'en prévoient qu'un.
SBI: Welcher ist der echte?
« Lequel est le vrai ? » Je connais la bonne réponse. C'est la plus dangereuse.
C'est lui. Moi, je suis le comédien.
*geste FJO 5
FJO: Pardon ?
Vingt ans de tournées. Dijon, Vesoul. Regardez-moi : un blouson fatigué, un chapeau qui a pris l'eau, et je transpire. Lui, c'est Jones.
*wait 500
FJO: ... C'est vrai que je suis assez bon.
*sfx papier
L'homme en gris sort une feuille. Trois questions, rédigées par Kessler, pour reconnaître l'original. Il faut donc que je me trompe. Et pas comme un ignorant : comme un acteur.`); }
  else await D('*entre SBI 1690 892 l jardin\nSBI: Noch einmal.\n« On recommence. » Il a retourné sa feuille.');
  const rate = async t => { await D(t + '\nSBI: ... Hm.\nIl a levé un sourcil vers moi. J\'ai répondu trop juste. Je bredouille quelque chose sur le trac, et je demande à reprendre.\n*sort SBI jardin'); };
  await D('SBI: Erste Frage. Wovor haben Sie Angst?\n« De quoi avez-vous peur ? »');
  const a = await choose(['Des serpents.', 'De rien. (Un temps.) Sauf des... (Un temps.) Serpents.', 'Des conseils de faculté.']);
  if (a !== 1) return rate(a ? 'C\'est la stricte vérité. Il l\'a senti.' : 'C\'est sorti tout seul. Trop vite. On ne feint pas une vitesse pareille.');
  await D(`J'ai tenu le second silence quatre secondes. C'était insoutenable.
FJO: Des serpents ! Des SERPENTS ! Je le savais, cette fois ! Tout de suite !
SBI: Richtig.
Il a fait une croix. Pas en face de mon nom.
SBI: Zweite Frage. Was haben Sie in Berlin geantwortet?
« Qu'avez-vous répondu, à Berlin ? »`);
  const b = await choose(['Avec une chaise.', '« Je ne suis pas à vendre, monsieur. »', 'Je n\'ai rien à répondre à un manteau.']);
  if (b !== 1) return rate(b ? 'C\'était spontané. C\'est ce qui m\'a trahi.' : 'Je revois la chaise. J\'ai dû sourire.');
  await D(`FJO: Avec une chaise ! C'est le professeur Vale qui me l'a raconté ! Une chaise Louis XV !
Louis XVI.
*wait 300
Je l'ai dit entre mes dents. Personne n'a entendu.
SBI: Richtig. Dritte Frage. Was tun Sie, wenn Sie verloren sind?
« Que faites-vous, quand vous êtes perdu ? »`);
  const c = await choose(['Je l\'admets, et je continue.', 'Je consulte une carte.', 'Je me tourne vers le public.']);
  if (c !== 2) return rate(c ? 'Une carte. Il a hoché la tête. Il m\'imagine très bien avec une carte.' : 'Il a noté la phrase. Elle lui a plu. C\'était la dernière chose à faire.');
  gagne('vil_ruse', 20);
  await D(`Je me tourne vers le public. Il y a soixante miroirs. Je salue tout le monde.
FJO: Il faut improviser, voyons ! Jones improvise toujours !
SBI: Richtig. Drei von drei.
*wait 400
Trois sur trois. Il range sa feuille, il ajuste son manteau, et il se met au garde-à-vous.
SBI: Herr Doktor Jones. Sie sind verhaftet.
*wait 700`);
  const cle = 'FJO: Tenez-moi ça, mon vieux. On ne va pas en prison avec des accessoires.', compris = `FJO: Il m'arrête.
Oui.
FJO: Moi. À votre place.
*wait 900
Il a compris. Il n'a qu'une phrase à dire, et il est libre. Il me regarde dans la glace. Pas moi : mon reflet.
FJO: C'est exact, monsieur. Je suis Indiana Jones.
*wait 500
`, serre = '\nIl me glisse la clé dans la main, sous prétexte de me la serrer.\n' + cle;
  await D(vilSait(compris + 'FJO: Je n\'ai pas été très utile à ces cent douze personnes. Laissez-moi au moins cette entrée-là.' + serre, compris + 'FJO: On m\'avait écrit une sortie, en page six. Je préfère celle-ci. Je la joue debout.' + serre, `FJO: Vous m'arrêtez ?
SBI: Jawohl, Herr Doktor.
*wait 600
FJO: Il m'a appelé docteur.
Il se redresse. Il a pris trois centimètres. En vingt ans de tournées, personne ne l'avait jamais cru à ce point.
` + cle));
  await D(`*give vil_cle_miroir
*sort FJO jardin
*sort SBI jardin
*wait 500
FJO: Dites-leur que je n'ai peur de rien !
Sa voix s'éloigne. Il y a mis le temps, juste avant « rien ». C'était parfait.
*wait 400
LEI: Tu sais que tu n'es plus recherché ? Pour la première fois depuis juin.
Je me sens nu.`);
  F.vil_double = 'arrete'; vilVerrou();
}
/* équipe : un reflet renvoie la lumière, un comédien cligne des yeux */
async function vilEquipe() {
  if (F.vil_eq) await D('*sfx souffle\n*wait 200\n*set vil_sombre\n*wait 400');
  else { F.vil_eq = 1; await D(`*walk 700 905 r
*sfx souffle
*wait 300
*set vil_sombre
Leïla tire sur la corde du lustre et souffle les bougies, rangée par rangée. Il ne reste que sa lampe de poche.
FJO: Hé ! On ne coupe pas la lumière sur un premier rôle !
La voix vient de partout. Dans le noir, il y a dix silhouettes avec un chapeau. L'une d'elles a la clé.
LEI: Lequel est le bon ?
Un miroir renvoie la lumière. Un comédien cligne des yeux.
LEI: Alors c'est simple. Je tiens la lampe, tu fais pivoter les cadres. Et toi, là-bas, ne bouge pas, je fais le point.
FJO: ... Je suis bien, là ?
LEI: Tu es très bien.`); }
  const ok = await essai('miroirs', { titre: 'Le seul qui cligne des yeux', aide: 'Clic : basculer un miroir. Amenez le rayon de Leïla jusqu\'à l\'autre Jones.', plan: ['..#.....', './\\/#.#.', '>..\\..//', '.#/..../', '..../*.\\'], but: 'masque' });
  if (!ok) return D('LEI: Tu m\'éclaires, moi.\nTu es dans dix miroirs.\nLEI: Ce n\'est pas une raison. On reprend.').then(() => { F.vil_sombre = 0; });
  gagne('vil_equipe', 20); await D(`*sfx declic
FJO: Aïe ! Par en dessous ! On n'éclaire pas quelqu'un par en dessous, on voit les raccords !
*wait 300
*walk 905 895 r`); await claque(); F.vil_fjosol = 1; await D(`*sfx coup
*shake 6
La lanière lui prend la cheville. Il fait un tour complet, très correct, et il s'assied.
FJO: C'est un guet-apens !
LEI: À deux. C'est l'avantage d'avoir un partenaire.
*wait 700
FJO: On ne m'en a jamais donné. J'avais demandé, vous savez. « Jones travaille seul. » C'est écrit en page deux.
*wait 300
Il se trompe. Enfin, la page se trompe.
LEI: Il ne sait même pas lire une boussole sans quelqu'un à qui expliquer.`);
  const toile = `
FJO: Je ne ferai pas la gare. Et je vous dirai comment elle marche. Il y a une toile, derrière le train. Elle tourne. C'est très bien fait. On jurerait qu'on part.
*set vil_toile
LEI: Vous cherchez du travail ?
FJO: Vous montez quelque chose ?
LEI: Peut-être. Gardez le costume, sauf la moustache. Il me faudra un contrôleur.`, aveu = `*wait 500
FJO: Laissez la lumière. Je voudrais dire quelque chose qui n'est pas dans mon texte.
*wait 700
`;
  await D(vilSait(aveu + 'FJO: Cent douze. Je les ai comptées, ensuite, sur la liste. Il y avait une Yvonne. Ma mère s\'appelle Yvonne.' + toile, aveu + 'FJO: « On emmène Jones. Fin. » Je l\'ai répétée trois semaines, devant cette glace. Je cherchais le ton. Je n\'ai pas cherché le sens.' + toile, `FJO: Vous me livrez à qui ?
LEI: À personne. Vous cherchez du travail ?
*wait 400
FJO: C'est un premier rôle ?
LEI: C'est une apparition. Mais on ne verra que vous. Il me faudra un contrôleur, tout à l'heure, à la gare.
FJO: Un contrôleur...
*wait 300
FJO: Il a un passé, ce contrôleur ?
LEI: Très lourd.
FJO: Je le sens déjà.`));
  await D(`*noir
*sfx pas
*sfx etincelle
*wait 400`); F.vil_fjosol = F.vil_sombre = 0; await D(`*jour
*give vil_cle_miroir
Il a donné la clé en échange d'un partenaire. Je crois qu'il y gagne.
*sort FJO jardin`);
  F.vil_double = 'engage'; vilVerrou();
}
/* action : la scène du duel, page quatre */
async function vilAction() {
  await D(`*geste FJO 3
FJO: Enfin ! Page quatre. Je la répète depuis Dijon. Je donne le premier coup, vous tombez à gauche.
Je tombe rarement à gauche.
FJO: Tout le monde tombe à gauche, monsieur ! Sinon, on ne voit pas mon profil !
LEI: Je peux m'asseoir ?
FJO: Au premier rang, madame ! Et il y a une réplique avant chaque coup. Une page entière d'insultes, elles marchent par deux. Vous dites la première, je réponds la seconde.
Je ne suis pas très bavard, quand je me bats.
FJO: C'est ce que je leur ai dit. Le personnage manque de texte.`);
  const ok = await essai('bagarre', { adv: 'ab_fauxjones', nom: 'L\'autre Jones', force: 2, fond: 'bg_vil_miroirs', x: 900, titre: 'Page quatre : le duel', renonce: 'Tomber à gauche' });
  gagne('vil_action', 20);
  await D(ok ? `*sfx coup
*shake 12
Il tombe. À gauche. Avec un quart de tour et la main sur le cœur.
*wait 500
FJO: ... C'était dans le texte ?
Non.
FJO: Ça se voit. C'était sincère.
LEI: J'ai préféré la chute. Il y avait une idée.
FJO: Merci. Merci beaucoup.` : `*sfx coup
*shake 14
Je tombe à gauche. Il avait raison : on voit mieux.
FJO: Vous voyez ! Vous voyez, quand vous voulez !
*sfx applaudir
LEI: Bravo.
*wait 300
Il s'est tourné vers la salle. Soixante miroirs, soixante triomphes. Il salue. Au troisième rappel, il se souvient que je suis là.`);
  const question = `*wait 500
FJO: Je peux vous poser une question ? Sans le personnage ?
*wait 400
`, prenez = `
*wait 900
Il a retiré sa moustache. Il l'a rangée dans son mouchoir, bien à plat.
FJO: Alors prenez-la, cette clé. Et méfiez-vous de la gare. La toile tourne, derrière le train. On jurerait qu'on part. On ne part pas.
*set vil_toile`;
  if (ok) await D('*releve FJO'); await D(vilSait(question + 'FJO: Sur le bateau, à Tunis. Ils sont descendus ? Tous ?\nTous. Avec les bagages, l\'accordéon et des réclamations.' + prenez, question + 'FJO: Ma dernière page. Vous l\'auriez jouée, vous ?\nNon.\nFJO: On m\'avait juré que vous diriez oui.' + prenez, `FJO: Prenez la clé. De toute façon, je n'ai pas de poche assez profonde pour ce rôle.
*wait 300
FJO: Et à l'aube, si vous croisez le photographe : dites-lui que j'ai la lèvre fendue. Du bon côté.`));
  await D(`*give vil_cle_miroir
*sort FJO jardin`);
  F.vil_double = 'battu'; vilVerrou();
}
function vilVerrou() { F.vil_verrou = 1; gagne('vil_verrou', 10); lose('vil_texte'); music('mystere'); }
async function vilMiroir() {
  if (!F.vil_verrou) return D('*pose pousse\nMon reflet pousse aussi. Nous sommes de force égale. Il y a une serrure, et la clé est dans la poche du mauvais Jones.');
    if (has('vil_cle_miroir')) await D('*sfx verrou\n*lose vil_cle_miroir\nJe pousse mon image. Elle s\'écarte. Elle préfère m\'attendre ici.'); return go('vil_laboratoire', 'def');
}

/* ================= LE LABORATOIRE ================= */
if (typeof OUVERTES !== 'undefined') OUVERTES.vil_laboratoire = [['vil_laboratoire', () => F.vil_coffre]];   // une fois la combinaison trouvée, la porte blindée reste ouverte
R('vil_laboratoire', {
  ch: 16, libre: 1, name: 'Le laboratoire des voix', bg: 'bg_vil_laboratoire', amb: 'laboratoire', music: () => F.vil_vale ? 'mystere' : 'emotion', sc: [700, 416, 1052, 632],
  walk: [[160, 772], [440, 742], [900, 732], [1550, 726], [1690, 700], [1850, 730], [1872, 790], [1858, 850], [1822, 910], [1785, 978], [1720, 1005], [1690, 1052], [300, 1052], [195, 1040], [140, 995], [105, 930], [62, 850]],
  obs: [],
  fg: [],
  entry: { def: [300, 900, 'r'], vil_miroirs: [300, 900, 'r'], vil_cave: [1700, 800, 'l'] },
  first: `*wait 500
Il fait jour.
*wait 500
Il est minuit passé, nous sommes sous une villa, et par la fenêtre on voit un cap, la mer, et des nuages de trois heures de l'après-midi.
LEI: C'est peint. Il y a des ampoules derrière.
VAL: Il l'a fait faire pour moi. Pour que je ne sache jamais quelle heure il est. C'est très reposant.
*wait 400
VAL: Fermez la porte, voulez-vous ? Elle dort.
*wait 900
Il est seul. Au bord du pupitre, il y a un petit écouteur de cuivre, tourné vers lui.
VAL: Je sais très bien qu'elle ne dort pas, Jones. Laissez-moi le dire une fois par jour.`,
  actors: {
    val: { c: 'VAL', x: 545, y: 812, flip: true, manies: [7], if: () => !F.vil_vale, talk: () => vilVale(), look: tour('Rasé de près, un nœud papillon neuf. On ne s\'habille pas comme ça pour une machine.', 'Ses mains tremblent, sauf quand il touche un bouton.'), pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale', on: { cloche: () => vilCloche(), boite: 'VAL: Ne l\'ouvrez pas. L\'autre voudrait finir l\'air. Elle le finit toujours. Rose, jamais.', disque: 'VAL: Vous l\'avez encore. C\'est bien. Il ne faut pas qu\'il soit ici. Ni moi, je suppose.', carnet_vale: 'VAL: Mon carnet. J\'écrivais mieux, à cette époque. J\'avais des questions.', catalogue: 'VAL: Je connais les lots. J\'en ai composé onze.', '*': 'VAL: Posez cela doucement. Tout est réglé.' } },
    lei: { c: 'LEI', x: 760, y: 872, flip: true, manies: [7], talk: () => vilLeilaLabo(), look: () => D(F.vil_vale ? 'Elle a retroussé ses manches. Je ne connais pas de meilleure nouvelle, dans une pièce fermée.' : 'Elle n\'a pas quitté l\'écouteur des yeux.'), pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla', on: { '*': 'LEI: Pas maintenant.' } },
  },
  props: {
    surcarte: { img: 'pr_lab_carte', x: 1140, y: 565, h: 180, z: 1 },   // cercles gravés et étiquettes « non livré »
    ecouteur: { img: 'pr_lab_ecouteur', x: 263, y: 516, h: 70, z: 1, if: () => !F.vil_vale }, crochet: { img: 'pr_lab_crochet', x: 263, y: 471, h: 25, z: 1, if: () => F.vil_vale },
  },
  hs: {
    pupitre: { n: 'le pupitre', p: [[0, 480], [250, 470], [440, 510], [440, 550], [100, 720], [20, 720]], at: [330, 800, 'l'], look: () => D(F.vil_copie ? 'La voix de Kessler est réglée. Il n\'y a plus qu\'à lui prêter des mots.' : 'Trois rangées de boutons. Sous chacun, une étiquette, de l\'écriture de Vale : « froid », « lenteur », « silence ». Il ne règle pas des sons. Il règle des gens.'), use: () => vilPupitre(), on: { vil_prise: () => vilPupitre(), cylindre: 'Je ne donne plus rien à manger à cette machine.', cloche: 'LEI: Pas ça. Surtout pas ça.' }, pensee: { use: 'M\'asseoir au pupitre', look: 'Lire les étiquettes du pupitre' } },
    pavillonr: { n: 'le petit écouteur', r: [238, 436, 52, 84], at: [380, 800, 'l'], look: () => D(F.vil_vale ? 'Un crochet vide, et un rond plus clair sur le bois. Il l\'a emporté.' : 'Il est poli par des doigts. Pas par des chiffons.'), use: () => D(F.vil_vale ? 'Il n\'y a plus rien à écouter.' : 'VAL: Non. S\'il vous plaît. Elle s\'habitue déjà mal à moi.') },
    coupe: { n: 'la coupe de la montagne', r: [28, 180, 370, 180], look: 'L\'Etna, tranché comme un gâteau. Les laves en rouge, et une chambre au milieu, au crayon. À côté, une main a noté : « résonance, do grave ». Ils parlent d\'un volcan comme d\'un ténor.' },
    lampes: { n: 'les lampes du pupitre', r: [95, 60, 330, 170], look: 'Trois abat-jour de cuivre, une lumière de fin d\'après-midi. Il a tout fait pour qu\'on ne soit jamais demain.' },
    fausse: { n: 'la fenêtre', r: [470, 0, 300, 370], at: [620, 790, 'b'], look: tour('La mer est immobile. Les nuages aussi. C\'est cette lumière que je voyais de la grille.', 'En bas à droite, le peintre a signé. Et il a ajouté une minuscule silhouette, sur la plage. Une petite fille, avec un seau.\n*wait 600\nVale a dû le lui demander. Ou Kessler.'), use: 'Je pose la main dessus. De la toile, tiède. Il y a une mouche, dans un coin. Elle essaie de sortir, elle aussi.', pensee: { look: 'Regarder la mer > Regarder les détails de la plage', use: 'Ouvrir la fenêtre' } },
    carte: { n: 'la mer sous verre', p: [[590, 340], [1420, 340], [1590, 560], [1400, 600], [700, 600], [450, 560]], at: [1000, 780, 'b'], look: tour('Toute la Méditerranée, en relief, avec ses failles qui rougeoient. Devant Tunis et devant le Bosphore, on a collé une étiquette : « non livré ».\nC\'est nous. Je ne suis pas mécontent.', 'Autour de la Sicile, on a gravé des cercles dans le verre, comme autour d\'un caillou jeté dans l\'eau. Le dernier cercle touche toutes les côtes.'), pensee: 'Regarder la carte en relief > Regarder les cercles' },
    cornets: { n: 'les grands pavillons', r: [768, 110, 235, 190], look: 'Un cornet à double paroi. Leïla passe devant sans le regarder. Elle sait qui l\'a dessiné.' },
    cornets2: { n: 'l\'autre pavillon', r: [1262, 105, 235, 195], look: 'Celui de gauche dit la phrase. Celui de droite l\'écoute, et corrige. À la fin, ils sont d\'accord. C\'est ce qui les distingue d\'un gouvernement.' },
    machine: { n: 'la machine', r: [1040, 65, 230, 265], look: () => D(F.vil_vale ? 'Elle ronronne toute seule. Il ne l\'a pas éteinte. Il l\'éteignait toujours.' : 'Une lampe haute comme un tonneau, dans une cage de laiton. On y entre avec trois minutes de voix. On en sort avec tout ce qu\'on voudra.') },
    applique: { n: 'la lampe grillagée', r: [1560, 170, 60, 130], look: 'Une lampe de mine. Toutes les dix secondes, elle tremble un peu, et le verre tinte. La montagne parle. C\'est la seule voix, ici, que personne n\'ait encore gravée.' },
    blindee: { n: 'la porte blindée', p: [[1690, 220], [1740, 165], [1900, 160], [1910, 640], [1690, 615]], at: [1760, 772, 'b'], son: 'grille', look: () => D(F.vil_coffre ? 'Ouverte. Une armoire de lampes, des câbles vers toutes les pièces, et un escalier qui descend.' : 'Un volant, un cadran de cent crans, et une plaque : « Haut-parleurs. Cave. » Il met sa voix sous clé.'), exit: () => vilBlindee(), on: { fouet: 'Vingt centimètres d\'acier. Le fouet a dix pieds et beaucoup de bonne volonté.' }, pensee: 'Ouvrir la porte blindée|Examiner le cadran' },
    retour: { n: 'l\'escalier du miroir', r: [0, 730, 60, 200], at: [160, 890, 'l'], exit: () => F.vil_vale && !F.vil_ordre ? D('*sfx verrou\nSBI: Keiner geht raus!\n« Personne ne sort. » Ils ont poussé un meuble contre le miroir. Lourd, à en juger par le nombre de jurons.').then(() => null) : 'vil_miroirs', pensee: 'Remonter vers la galerie des miroirs' },
  },
});
async function vilCloche() {
  await D(`*wait 400
VAL: Ne la sortez pas ici, Jones. Je vous en prie.
VAL: C'est la seule chose, dans toute cette histoire, qui n'ait jamais dit que la vérité.${F.rose_veillee ? '\n*wait 600\nVAL: Vous m\'avez laissé une heure avec elle, là-bas. C\'est la dernière que je n\'aie pas fabriquée.' : ''}`);
}
async function vilVale() {
  await tree('vil_val', [
    { q: 'Nous sommes venus vous chercher.', a: `VAL: Je sais. C'est très gentil.
VAL: Il me donne une heure, chaque soir. De dix heures à onze heures. Je lui parle, et elle répond.
*set vil_v1` },
    { q: 'Comment ça, elle répond ?', if: () => F.vil_v1, a: `VAL: J'ai fait les réponses. Trois cent douze. Avec ce qui restait d'elle.
*sfx declic
*wait 500
ENF: Bonsoir, papa. Tu as bien travaillé ?
*wait 1200
Leïla a posé la main sur le bord du pupitre. Pour tenir le pupitre, je crois.
VAL: Elle est d'accord avec moi sur tout. Rose n'était d'accord avec moi sur rien.
VAL: Quand elle mentait, elle se mordait la lèvre pour ne pas rire, et ça s'entendait. Celle-ci ne ment jamais. C'est comme ça que je sais.
*wait 700
LEI: Et vous revenez le lendemain.
VAL: À dix heures moins cinq.
*set vil_v2` },
    { q: 'À quoi travaillez-vous, le reste du temps ?', a: `VAL: Treize voix, pour lundi. Trois amiraux, deux ministres, un roi. Elles sont parties ce matin.
VAL: Elles sont bonnes. J'ai honte de vous dire à quel point elles sont bonnes.
LEI: Avec mes filtres.
VAL: C'est vous qu'on entend, dans les aigus, mademoiselle.
*wait 500
Elle n'a pas répondu. J'aurais préféré.
*set vil_v3` },
    { q: 'Vous auriez pu les rater exprès.', if: () => F.vil_v3, a: `VAL: J'ai essayé. Il écoute tout. À chaque fausse note, il retire une syllabe.
Aux amiraux ?
*wait 700
VAL: Non. Pas aux amiraux.
*wait 500
VAL: Il a commencé par « demain ». Il m'a laissé « papa » pour la fin.` },
    { q: 'Venez avec nous, professeur.', if: () => F.vil_v2 && F.vil_v3, do: async () => { await vilValePart(); return 'end'; } },
    { q: 'Je vous laisse un instant.', end: 1 },
  ]);
}
async function vilValePart() {
  await D(`*sfx declic
KES: Professeur. La voiture est prête. Prenez-la avec vous.
*wait 500
La voix sort des deux grands pavillons à la fois. Il n'a pas dit qui. Vale a déjà décroché le petit écouteur, et il l'enveloppe dans son mouchoir.`);
  if (F.vente === 'enchere') await D(F.vil_paquet === 1 ? `KES: Docteur Jones, j'ai ouvert votre paquet. C'est un moule à kouglof.
Il est d'époque.
*wait 500
KES: J'en tiendrai compte.` : `KES: Docteur Jones, j'ai ouvert votre paquet. C'est une orange.
Elle est de saison.
*wait 500
KES: J'en tiendrai compte.`);
  await D(`*vers LEI 405 850
LEI: Non.
*wait 400
Elle s'est mise devant l'escalier.
VAL: Mademoiselle Mansour.
LEI: Vous savez ce qu'elles vont dire, vos voix. Vous savez ce que des gens feront, après les avoir entendues.
VAL: Oui.
*wait 700
VAL: Je sais aussi ce qu'il y aura demain, à dix heures, si je pars avec vous. Il n'y aura rien.
*wait 900`);
  const i = await choose(['Le laisser passer.', 'Le prendre par le bras.']); F.vil_bras = i;
  await D(i === 0 ? `Je secoue la tête. Leïla me regarde longtemps. Puis elle s'écarte.
Aujourd'hui, elle a porté onze kilos de poste toute la journée. Je ne l'avais pas encore vue fatiguée.` : `Je le tiens par la manche. Il ne tire pas. Il attend, très poliment, que j'aie compris.
*wait 700
Je lâche.
VAL: Vous auriez pu me porter, vous savez. J'y pensais, ce matin. J'avais un peu peur que vous ne le fassiez pas.
*wait 800
C'était peut-être une demande. J'ai mis trop longtemps à l'entendre.`);
  await D(`*vers VAL 352 860
*vers LEI 530 880
*wait 300
VAL: Il règle toutes ses serrures sur son rendez-vous. Le jour, l'heure, la minute. C'est un homme qui n'a qu'une idée. Je trouve ça imprudent.
*wait 500
VAL: Et il ne m'a jamais laissé graver sa voix. C'est la seule dont il ait peur.
*wait 600
VAL: Bonne nuit.
*sort VAL retour
*sfx porte
*wait 700
LEI: Il vient de nous aider, ou de nous dire adieu ?
Les deux. Il a toujours été économe.
*sfx pas
*sfx verrou
SBI: Zu! Alle hierher!
*wait 300
LEI: Ils sont combien, dans cet escalier ?
Tous.
*wait 400
LEI: Bon. Tu te souviens que j'ai réparé leur poste, pendant la vente ?
Il grave, tu disais.
*give vil_prise
LEI: Onze minutes de Kessler. Face A.`);
  F.vil_vale = 1; gagne('vil_vale', 15); music('mystere');
}
async function vilLeilaLabo() {
  if (!F.vil_vale) return D('LEI: Parle-lui, toi. Si c\'est moi, je vais dire quelque chose de juste, et il ne s\'en remettra pas.');
  if (F.vil_ordre) return D('LEI: On passe par la cave. Je veux voir où vont les câbles. Et je veux un cadre.');
  await tree('vil_lei4', [
    { q: 'Tu lui en veux ?', a: `LEI: J'ai rangé la voix de mon père dans une boîte à biscuits. Un disque de foire, trente secondes. Il me demande si j'ai mis mon manteau.
*wait 500
LEI: Je ne l'ai pas écouté depuis neuf ans. Je sais où est la boîte. Alors non. Je ne lui en veux pas.` },
    { q: 'Que fait-on de ce disque ?', if: () => !F.vil_copie, keep: 1, a: `LEI: Le pupitre sait copier une voix. Il lui faut un modèle, et quelqu'un pour tourner les boutons. Pose-le dessus.` },
    { q: 'Et ensuite, comment les faire partir ?', if: () => !F.vil_ordre, keep: 1, a: () => D(F.vil_coffre ? `LEI: Les haut-parleurs sont branchés. Assieds-toi au pupitre, et donne-lui quelque chose à dire. Un endroit où aller, de préférence. Loin.` : `LEI: Une voix, si personne ne l'entend, c'est une opinion. Les haut-parleurs sont derrière cette porte blindée.
LEI: « Le jour, l'heure, la minute. » Tu as une idée ?
J'ai même le catalogue.`) },
    { q: 'Au travail.', end: 1 },
  ]);
}
async function vilPupitre() {
  if (!F.vil_vale) return D('VAL: Pas celui-là. Celui-là, c\'est un roi.');
  if (F.vil_ordre) return D('Il a dit ce qu\'il avait à dire. Je n\'ai pas envie d\'y prendre goût.');
  if (!F.vil_copie) {
    if (!has('vil_prise')) return D('Il me faut un modèle.');
    const ok = await essai('ondes', { titre: 'Le portrait de Kessler', aide: 'En orange, la voix de Kessler pendant la vente. En clair, la machine. Réglez les trois boutons jusqu\'à ce que les deux tracés se confondent.', mode: 'copie', cible: [3, 6, 8], depart: [6, 4, 5], noms: ['Froid', 'Lenteur', 'Silence'] });
    if (!ok) return D('VOI: ... Je vous remercie DE TOUT CŒUR ...\nLEI: Trop chaud. On dirait qu\'il te veut du bien.');
    F.vil_copie = 1; gagne('vil_copie', 20); return D(`*lose vil_prise
LEI: Essaie.
*sfx declic
VOI: C'est l'heure.
*wait 700
J'ai regardé derrière moi. Leïla aussi.
LEI: Elle est bonne.
*wait 400
LEI: C'est facile, hein ? Dix minutes. Je comprends mieux Vale, et ça ne m'aide pas.`);
  }
  if (!F.vil_coffre) return D('VOI: C\'est l\'heure.\nIl le dit très bien, et il ne le dit qu\'à nous. Il faut brancher les haut-parleurs. Ils sont derrière la porte blindée.');
  await D('Le micro est ouvert, dans toutes les pièces, dans tout le jardin. Quarante hommes attendent un ordre. Qu\'est-ce que Kessler leur dirait ?');
  const i = await choose(['« Allez tous vous coucher. »', '« Rassemblement à la gare. C\'est l\'heure. »', '« Vous êtes renvoyés. »']);
  if (i === 0) return D('VOI: Allez tous vous coucher.\n*wait 600\nSBI: ... Herr Kessler schläft nie.\n« Kessler ne dort jamais. » On entend qu\'ils ajoutent une armoire contre la porte.');
  if (i === 2) return D('VOI: Vous êtes renvoyés.\n*wait 500\n*sfx pas\nSBI: Das ist eine Prüfung!\n« C\'est une épreuve ! » Quarante talons claquent. Ils ont l\'air émus. Aucun n\'est parti.');
  F.vil_ordre = 1; F.vil_gare = 1; gagne('vil_ordre', 20); music('villa'); await D(`VOI: Rassemblement à la gare. C'est l'heure.
*wait 500
VOI: Je vous remercie d'avance.
*wait 700
*sfx pas
*shake 4
Quarante paires de bottes. Elles remontent, elles traversent la galerie, elles descendent au jardin. Au pas.
LEI: Il y a une gare ?
Au fond du jardin. C'était dans mon texte.
LEI: Et personne n'a demandé laquelle.
*wait 500
*sfx declic
KES: Ma voix est meilleure que moi. Professeur, vous me l'aviez caché.
VAL: Vous ne me l'aviez pas demandé.
*wait 600
KES: Gardez mes hommes, docteur Jones. Là-haut, j'en ai d'autres. C'est l'heure.
*sfx moteur
*wait 500
Une voiture démarre. Elle ne se presse pas. Il n'a jamais été aussi calme, et c'est nous qui venons de gagner.`);
}
async function vilBlindee() {
  if (!F.vil_vale) { await D('VAL: Elle est fermée. Il n\'y a que des câbles, et une cave. Je n\'ai jamais demandé à voir.'); return null; }
  if (!F.vil_coffre) {
    const ok = await essai('coffre', { titre: 'Le jour, l\'heure, la minute', aide: 'Trois nombres. Faites tourner le cadran à la souris ou aux flèches : le premier vers la droite, le deuxième vers la gauche, le troisième vers la droite. Le bon cran sonne plus sourd.', combi: [17, 23, 57] });
    if (!ok) { await D('LEI: Un homme qui n\'a qu\'une idée. Le jour, l\'heure, la minute. Il l\'a vendue à tout le monde, ce soir.'); return null; }
    F.vil_coffre = 1; gagne('vil_coffre', 15); await D(`*sfx verrou
*sfx mecanisme
*ouvre blindee
Dix-sept, vingt-trois, cinquante-sept.
LEI: Il ferme sa porte avec ce qu'il a passé la soirée à vendre.
Il n'imagine pas que quelqu'un puisse le retenir gratuitement.
*sfx etincelle
LEI: Les amplificateurs. Voilà, c'est branché. Partout : les salons, l'escalier, les niches des monstres. Il ne manque plus qu'un ordre.`); return null;
  }
  if (!F.vil_ordre) { await D('LEI: En bas, il y a encore des gardes. Je les entends jouer aux dés. Vide d\'abord la maison. Le pupitre t\'attend.'); return null; }
  return 'vil_cave';
}

/* ================= LA CAVE ================= */
R('vil_cave', {
  ch: 16, get tenue() { return vilTenue(); }, name: 'La cave', bg: 'bg_vil_cave', bgs: ['pr_vil_tableaux2'], amb: 'crypte', music: 'crypte', sc: [702, 348, 1052, 720],
  walk: [[75, 822], [300, 775], [545, 735], [900, 732], [1240, 742], [1540, 712], [1840, 702], [1862, 770], [1838, 850], [1815, 950], [1800, 992], [1735, 1015], [1700, 1052], [190, 1052], [155, 1000], [75, 980], [70, 860]],
  obs: [pave(560, 742, 730, 762), pave(1455, 752, 1690, 782)],
  fg: [{ z: 2000, p: [[0, 715], [18, 720], [24, 765], [18, 840], [48, 855], [60, 880], [60, 985], [130, 1000], [152, 1032], [172, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 660], [1878, 670], [1880, 772], [1856, 785], [1855, 865], [1832, 880], [1820, 960], [1815, 1000], [1755, 1010], [1735, 1050], [1725, 1080], [1920, 1080]] }],
  entry: { def: [900, 742, 'f'], vil_cuisine: [900, 742, 'f'], vil_laboratoire: [1700, 790, 'l'], vil_jardin: [1720, 800, 'l'] },
  first: () => D(`${F.vil_ordre ? 'LEI: Tu entends ? Il y a quelqu\'un.' : '*sfx coup\nLe placard s\'ouvre dans l\'ombre, derrière le pilier. J\'en sors par morceaux.'}
THO: « Ici l'amiral ! À tous les navires ! Ouvrez le feu ! »
CIC: Plus vite, Barnaby. On a faim.
THO: On ne déclare pas une guerre la bouche pleine, monsieur !
Trois vieilles personnes, trois brochures, et des tonneaux pour public. Voilà qui redemandait du gratin.`),
  actors: {
    lei: { c: 'LEI', x: 850, y: 860, manies: [7], if: () => F.vil_ordre && !F.vil_parti, talk: () => D(F.vil_troupe ? 'LEI: Ils nous rejoignent là-bas. L\'escalier donne sur le jardin.' : 'LEI: Quarante hommes dans une gare qui n\'existe pas. Dans dix minutes, l\'un d\'eux va se demander pourquoi. Il faudrait des gens pour les faire patienter. Des gens de métier.'), look: 'Elle suit les câbles du regard, comme on suit une conversation.', pensee: 'Parler à Leïla|Regarder Leïla' },
  },
  props: {
    comediens: { img: 'pr_vil_comediens', x: 1575, y: 775, h: 413, n: 'les comédiens', if: () => !F.vil_troupe, at: [1400, 845, 'r'], look: tour('Un grand Anglais en bicorne, une dame à châle, un Napolitain à moustache cirée. À eux trois, ils ont deux cent dix ans et une seule paire de lunettes.', 'Leurs brochures sont couvertes de notes. « Plus grave. » « Penser à la patrie. » « Ici, ne pas tousser. »'), talk: () => vilComediens(), on: { catalogue: 'THO: Un programme ! Nos noms y sont ?\nNon.\nODI: Ils n\'y sont jamais.', '*': 'CIC: C\'est à manger ?' }, pensee: { talk: 'Parler aux comédiens > Reparler aux comédiens', look: 'Regarder répéter les comédiens' } },
    tableaux: { get img() { return F.vil_cadre ? 'pr_vil_tableaux2' : 'pr_vil_tableaux'; }, x: 645, y: 760, h: 241, n: 'les tableaux', at: [780, 805, 'l'], look: () => run(F.vil_cadre ? 'Le cheval est toujours là. Sans son cadre, il respire.' : tour('Des tableaux contre le mur, face au public. Le premier est un cheval, surpris par quelque chose qui se passait derrière le peintre.', 'Un trois-mâts, un château, un aqueduc, un bouquet. Ils attendent d\'être authentifiés. Quatre maîtres, et une seule main.'), 'vil_tableaux'), take: () => D(F.vil_cadre ? 'Le cheval reste. Nous étions d\'accord.' : F.vil_ordre ? `LEI: Attends. Celui-là. Il fait combien ? Un mètre ?
C'est un cheval de maître.
LEI: Je ne prends que le tour.
*sfx bois
*set vil_cadre
Elle a démonté le cadre en quatre coups de tournevis. Le cheval nous regarde. Il a l'air soulagé.
*pts vil_cadre 5` : 'Voler un tableau, avec Kessler au-dessus ? Il croirait que je veux travailler pour lui.'), pensee: { take: 'Emporter un tableau', look: 'Regarder les tableaux > Regarder derrière le cheval' } },
  },
  hs: {
    cellule: { n: 'la cellule', p: [[50, 210], [290, 290], [430, 300], [480, 320], [480, 720], [50, 795]], at: [330, 812, 'b'], near: 1, look: tour('Une cellule toute prête. Un banc, une lampe. Sur l\'ardoise, à la craie : « Jones, 17 juillet, 2 h. » Ils ont prévu un coussin.', 'On a graissé la serrure ce soir. J\'ai du noir sur le pouce. D\'habitude, une prison attend que je sois dedans pour déteindre.'), open: tour('*sfx grille\n*ouvre cellule\nMême pas fermée. Je regarde le coussin. Le coussin me regarde.\n*sfx grille\n*referme\nJ\'attendrai mon heure.', 'Je la laisse comme je l\'ai trouvée. Je ne voudrais pas leur gâcher la surprise.'), pensee: { open: 'Ouvrir la cellule', look: 'Regarder la cellule > Toucher la serrure' } },
    foreuse: { n: 'la foreuse', r: [600, 95, 260, 440], at: [850, 800, 'b'], look: 'Une foreuse d\'atelier. Elle a percé des conduits pour les fils. Dans la rainure, il reste de la poussière de marbre : ils ont troué des statues pour les faire parler.' },
    alambic: { n: 'l\'alambic', r: [915, 270, 190, 190], look: 'De quoi distiller de l\'alcool, pour nettoyer les cires. Le niveau baisse. Le Napolitain regarde ailleurs.' },
    puits: { n: 'le puits', p: [[1035, 520], [1240, 495], [1442, 520], [1442, 650], [1240, 695], [1035, 660]], at: [1230, 800, 'b'], look: 'Un puits de vingt siècles, avec une corde neuve. L\'eau est loin. L\'air qui en monte est tiède, et il sent l\'allumette. Je connais cette odeur : j\'y ai passé la journée.', use: `Je me penche, et j'écoute.
*wait 900
*sfx metal
*wait 260
*sfx metal
*wait 260
*sfx metal
Trois coups. Très loin, très bas. À l'autre bout du conduit, quelqu'un vérifie que le monde est toujours là.
*wait 400
*sfx pierre
Je réponds. Trois coups, avec un caillou. Elle va me corriger le rythme.
*pts vil_puits 5`, pensee: { use: 'Écouter au fond du puits', look: 'Me pencher sur le puits' } },
    treuil: { n: 'le treuil du puits', r: [1195, 270, 110, 120], look: 'Du chêne, un rouleau de corde. Pas de poulet au bout. Je vérifie toujours.' },
    soupirail: { n: 'le soupirail', r: [1180, 45, 78, 155], look: 'De la lumière jaune, à une heure pareille. C\'est un projecteur, dans le jardin. Quelqu\'un éclaire la nuit par en dessous.' },
    tonneaux: { n: 'les tonneaux', r: [1432, 220, 165, 270], look: 'Marsala, 1911. Une bonne année. On ne savait pas encore.' },
    conduites: { n: 'les tuyaux', r: [470, 0, 180, 130], look: 'Un tuyau pour l\'eau, un pour l\'air, un pour les ordres. C\'est celui du milieu qui est cabossé.' },
    escalier: { n: 'l\'escalier', p: [[1540, 640], [1600, 520], [1860, 250], [1866, 685], [1540, 660]], at: [1730, 745, 'b'], look: () => D(F.vil_ordre ? 'Un palier, deux portes : la cuisine à gauche, le jardin à droite. Le garde a laissé son tabouret.' : 'Un palier, deux portes. Celle de la cuisine a un verrou de ce côté-ci. L\'autre a un homme en gris de ce côté-là.'), exit: () => vilEscalier(), pensee: 'Monter l\'escalier|Regarder où mène l\'escalier' },
  },
});
async function vilEscalier() {
  if (!F.vil_ordre) return 'vil_cuisine';
  if (!F.vil_troupe) { await D(F.vil_com ? 'LEI: Et les comédiens ? Tu leur as trouvé quarante spectateurs, et tu ne le leur dis pas ?' : 'LEI: Tu les laisses là, à répéter leur guerre ? Dis-leur au moins ce qu\'ils jouent.'); return null; }
  return 'vil_jardin';
}
async function vilComediens() {
  await tree('vil_troupe', [
    { q: 'Qui êtes-vous ?', a: `THO: Barnaby Thorne. Quarante ans de Shakespeare, dont onze devant un public.
ODI: Odile Fauvel. J'ai été la mère de tout le monde.
CIC: Ciccio. Je fais les foules.
THO: Nous répétons une pièce radiophonique. Des amiraux, des ministres, des souverains. Pas un seul rôle secondaire. Je n'avais jamais vu ça.` },
    { q: 'Que raconte-t-elle, cette pièce ?', a: `ODI: La guerre. Enfin, les trois minutes d'avant. C'est très bien observé.
Et quand la joue-t-on ?
THO: Lundi, minuit moins trois. En direct.
ODI: Nous avons demandé où placer les applaudissements. On nous a dit qu'il n'y en aurait pas.
*set vil_com1` },
    { q: 'Il y a six assiettes. Vous êtes trois.', a: `CIC: Les autres sont montés là-haut avec les disques. Moi, je mange pour eux.
THO: Au début, on nous a fait lire l'annuaire. De A à Zwicker. Toutes les syllabes, trois fois, avec trois humeurs. Et un matin, on nous a remerciés. Ils avaient tout ce qu'il leur fallait, disaient-ils. Ils n'auraient plus besoin de nous déranger.
ODI: J'ai cru que c'était un compliment.` },
    { q: 'Ce n\'est pas une pièce.', if: () => F.vil_com1 && !F.vil_com, a: `*wait 500
THO: Je vous demande pardon ?
Lundi soir, personne ne dira que c'est du théâtre. On entendra un amiral. Il dira d'ouvrir le feu.
*wait 1000
Il a retiré son bicorne. Il cherche où le poser.
THO: Je l'ai dit cent fois. J'ai demandé qu'on me laisse mettre plus de colère à la fin.
ODI: Barnaby.
THO: J'étais bon, Odile. C'est cela qui est terrible. J'étais bon.
*set vil_com
*pts vil_com 10` },
    { q: 'J\'ai un rôle pour vous. Avec du public.', if: () => F.vil_com && F.vil_ordre, do: async () => { await vilEngage(); return 'end'; } },
    { q: 'Reposez-vous.', end: 1, a: 'CIC: S\'il reste du gratin, dites-lui qu\'on l\'aime.' },
  ]);
}
async function vilEngage() {
  await D(`ODI: Combien de personnes ?
Quarante.
ODI: Assises ?
Assises. Et elles n'ont pas le droit de partir.
*wait 700
THO: C'est le public dont on rêve.
Il me faut un chef de gare, une mère en larmes, et une foule sur un quai. Jusqu'au matin.
CIC: La foule, c'est moi.
ODI: En larmes comment ? Dignes, ou à l'italienne ?
Comme pour quelqu'un que vous ne connaissez pas.
*wait 400
ODI: Ce sont les meilleures.
THO: J'ai joué un chef de gare à Leeds, en 1911. Il y a un ordre. On annonce. On lève le bras du signal. On siffle. Et seulement après, on part. Dans un autre ordre, monsieur, ce n'est pas un départ, c'est un accident.
THO: Mais pas en bicorne. On n'a jamais vu un amiral siffler un omnibus. Trouvez-moi une casquette.
*noir
*sfx pas
*wait 500
*set vil_troupe
*jour
*sfx pas
Ils sont déjà dans l'escalier. Je ne les aurais pas crus capables de courir.
*pts vil_troupe 15`);
}

/* ================= LE JARDIN ================= */
R('vil_jardin', {
  ch: 16, name: 'Le jardin des monstres', bg: 'bg_vil_jardin', amb: 'nuit', music: 'villa', sc: [660, 218, 1060, 430],
  walk: [[225, 865], [450, 848], [540, 805], [760, 792], [1160, 790], [1330, 748], [1420, 738], [1610, 738], [1750, 784], [2060, 782], [2160, 745], [2400, 702], [2610, 662], [2720, 668], [2690, 712], [2620, 745], [2600, 800], [2590, 850], [2540, 910], [2530, 960], [2430, 1010], [2395, 1052], [470, 1052], [420, 1005], [320, 962], [232, 940]],
  obs: [pave(2445, 722, 2575, 744)],
  fg: [{ z: 2000, p: [[0, 620], [60, 640], [118, 700], [150, 705], [200, 722], [205, 765], [182, 800], [172, 850], [198, 890], [214, 945], [260, 938], [305, 952], [262, 962], [320, 975], [345, 978], [372, 975], [408, 1002], [365, 995], [388, 1040], [430, 1035], [464, 1064], [420, 1055], [380, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 640], [2800, 662], [2745, 675], [2710, 715], [2645, 738], [2700, 745], [2640, 772], [2614, 815], [2680, 772], [2725, 760], [2760, 790], [2700, 850], [2650, 865], [2600, 850], [2560, 868], [2533, 902], [2600, 888], [2560, 918], [2538, 955], [2610, 922], [2660, 945], [2590, 975], [2560, 1000], [2480, 980], [2430, 1010], [2400, 1065], [2470, 1012], [2520, 1010], [2480, 1040], [2450, 1080], [2858, 1080]] }],
  entry: { def: [1690, 860, 'l'], vil_miroirs: [1690, 860, 'l'], vil_cave: [1690, 860, 'l'], vil_gare: [1490, 800, 'f'] },
  first: `Une heure du matin. Pas de lune, deux lanternes, et des monstres qui prennent toute la place.
LEI: Ils sont passés par là. Il y a de la terre partout sur les dalles.
Quarante paires de bottes entrent dans le labyrinthe. Elles ont pris tous les chemins, elles sont revenues, elles se sont croisées. Pour les suivre, il faudrait savoir lesquelles ont eu raison.`,
  actors: {
    lei: { c: 'LEI', x: 1230, y: 860, manies: [7], if: () => !F.vil_parti, talk: () => vilLeilaJardin(), look: () => D(F.vil_cadre ? 'Elle a passé la tête dans le cadre, pour avoir les mains libres. On dirait un portrait qui aurait pris une décision.' : 'Elle regarde les fils courir d\'une statue à l\'autre. Elle sait lesquels elle coupera en partant.'), pensee: 'Parler à Leïla|Regarder Leïla' },
  },
  props: {
    couronnes: { img: 'pr_vil_couronnes', x: 2510, y: 742, h: 165, n: 'les couronnes', at: [2400, 762, 'r'], look: tour('Une charrette de couronnes mortuaires. Des chrysanthèmes, tout frais. Les rubans sont vides : il reste à écrire les noms.', 'Je les compte. Je les recompte, parce que j\'aimerais me tromper. « À livrer le 18. »'), take: 'Je retourne les rubans, un par un, le côté vide contre les fleurs. Ça n\'empêchera rien. Ça m\'occupe les mains.', pensee: { take: 'Toucher aux couronnes', look: 'Regarder les couronnes > Les compter' } },
  },
  hs: {
    griffon: { n: 'le griffon', p: [[128, 560], [190, 200], [330, 140], [515, 170], [500, 560], [516, 838], [170, 830]], at: [520, 868, 'l'], near: 1, look: () => D(`Un griffon, sur un socle moussu. Il y a une inscription. Le prince avait de l'humour, et du temps.
« Qui veut voir l'aurore suive celui qui creuse, laisse crier celui qui crie, et tourne le dos à celui qui boit. »
*set vil_enigme`), pensee: 'Lire le socle du griffon > Relire le socle du griffon' },
    lanterne: { n: 'la lanterne', r: [605, 335, 78, 125], look: 'Une lanterne de cuivre, avec un haut-parleur dans le toit. C\'est par là que Kessler a envoyé quarante hommes se promener.' },
    fontaine: { n: 'la fontaine', p: [[690, 640], [780, 500], [1000, 500], [1090, 600], [1325, 700], [1300, 770], [700, 770]], at: [990, 815, 'b'], look: 'Une tête de pierre qui crache depuis deux siècles. De loin, on jurerait qu\'il boit. Il faut s\'approcher pour voir le sens de l\'eau.', use: 'L\'eau est fraîche. Je me lave la figure. La poussière s\'en va, le reste tient.' },
    ruines: { n: 'le temple, au loin', r: [1085, 165, 135, 70], look: 'Des colonnes, sur une colline. Un autre temple. Ce pays en a tellement qu\'il s\'en sert comme bornes.' },
    arche: { n: 'l\'arche de buis', p: [[1345, 690], [1340, 500], [1400, 410], [1480, 385], [1560, 405], [1622, 500], [1625, 700], [1560, 700], [1420, 690]], at: [1490, 775, 'b'], son: 0, look: () => D(F.vil_laby ? 'Le nain, puis rien, puis celui qui creuse. Je connais le chemin.' : 'L\'entrée du labyrinthe. Au-dessus du buis, au fond, le ciel est rose. C\'est à l\'est ? Non. C\'est au fond du jardin.'), exit: () => vilLabyrinthe(), pensee: 'Entrer dans le labyrinthe|Regarder par-dessus le buis' },
    villa: { n: 'la villa', p: [[1080, 420], [1360, 210], [1640, 20], [1780, 40], [1780, 330], [1640, 440]], at: [1690, 830, 'b'], exit: () => F.vil_troupe ? 'vil_miroirs' : 'vil_cave', look: 'Les fenêtres s\'éteignent une à une. Les masques s\'en vont, chacun dans sa voiture, chacun avec sa minute.', pensee: 'Retourner à la villa|Regarder la villa s\'éteindre' },
    dragon: { n: 'le dragon', p: [[1742, 770], [1800, 520], [1830, 210], [1960, 200], [2180, 340], [2050, 520], [2060, 770]], at: [1900, 815, 'b'], look: 'Il crie depuis 1715. On l\'a percé derrière la nuque, et maintenant il a un fil. Il crie toujours, mais ce n\'est plus lui qui choisit.' },
    nain1: { n: 'le grand nain', r: [2095, 400, 190, 325], at: [2190, 772, 'b'], look: 'Un nain de pierre, la pioche sur l\'épaule. Le prince voulait un cortège de mineurs. Il n\'a jamais demandé aux siens de poser.' },
    nain2: { n: 'le nain du milieu', r: [2303, 450, 118, 250], at: [2350, 745, 'b'], look: 'Le deuxième s\'est arrêté pour allumer sa pipe. En 1715. Il en est toujours à la première bouffée.' },
    nain3: { n: 'le petit nain', r: [2425, 478, 95, 195], at: [2380, 740, 'b'], look: 'Le plus petit s\'appuie sur sa pelle comme sur une canne. Le sculpteur avait vu une mine, lui.' },
    serre: { n: 'la serre', p: [[2560, 640], [2560, 380], [2650, 330], [2745, 380], [2745, 640]], at: [2650, 690, 'b'], look: tour('Une serre éclairée comme un paquebot. Des palmiers, des orchidées. Et au fond, à l\'abri des regards, des chrysanthèmes, par centaines. En juillet.', 'Il force les fleurs de novembre pour qu\'elles soient prêtes mardi. Je n\'ai rien vu de plus organisé de toute la soirée. Ni de pire.'), open: 'Fermée. Il y fait trente degrés, et on y a mis un thermomètre, un arrosoir et un calendrier.', pensee: { open: 'Entrer dans la serre', look: 'Regarder à travers la serre > Regarder au fond de la serre' } },
  },
});
async function vilLeilaJardin() {
  if (F.vil_laby) return D('LEI: Le nain, rien, celui qui creuse. J\'ai une bonne mémoire des endroits où je me suis perdue.');
  await D(F.vil_enigme ? `LEI: Celui qui creuse, celui qui crie, celui qui boit. À chaque carrefour, il doit y avoir des statues.
Et si on ne voit personne creuser ?
LEI: Alors on regarde ce qu'il faut éviter. Il reste toujours quelque chose.` : `LEI: On n'entre pas dans un labyrinthe sans avoir lu la notice. Il y a un griffon avec un socle très bavard, là-bas.`);
}
async function vilLabyrinthe() {
  if (F.vil_laby) return 'vil_gare';
  if (!F.vil_troupe) { await D(F.vil_com ? 'LEI: Et les comédiens ? Quarante spectateurs assis, et tu ne les préviens pas ?' : 'LEI: Attends. En suivant les câbles, j\'ai entendu quelqu\'un déclarer la guerre, sous la villa. Trois fois de suite, avec trois intonations. Allons voir qui c\'est, avant de nous perdre.'); return null; }
  const perdu = async t => { await D(t); return null; };
  await D('*sfx pas\nPremier carrefour. À gauche, un dragon, la gueule grande ouverte. À droite, un nain, la pioche en l\'air.');
  if (await choose(['À gauche, vers le dragon.', 'À droite, vers le nain.']) === 0) return perdu(`Un cul-de-sac. Un banc de pierre. Le dragon crie dans mon dos, ou bien c'est le vent.
LEI: « Laisse crier celui qui crie. » J'aurais dû le dire plus fort que lui.
Nous revenons à l'arche.`);
  await D('Deuxième carrefour. À gauche, un lion boit dans une vasque. En face, un griffon hurle. À droite, une allée, et rien du tout.');
  const b = await choose(['Vers le lion.', 'Vers le griffon.', 'Là où il n\'y a rien.']);
  if (b === 0) return perdu('*sfx splash\nLe lion boit. L\'allée aussi. J\'ai de l\'eau jusqu\'aux chevilles.\nLEI: On lui avait dit de lui tourner le dos.\nNous ressortons, moins dignes et plus propres.');
  if (b === 1) { await D('Le griffon hurle au-dessus d\'un banc. Et sous le banc, dans les feuilles, quelqu\'un nous regarde. Il a une trompe.'); if (await trouve('vil_elephant')) await D('LEI: Qu\'est-ce que c\'est ?\nLe seul magicien de la région qui ait laissé une preuve.'); else await D('Il n\'y a plus que des feuilles. L\'éléphant est dans ma sacoche. Il voyage moins qu\'avant, mais plus vite.'); return perdu('Et c\'est un cul-de-sac. Nous revenons à l\'arche. J\'ai connu des impasses moins rentables.'); }
  await D('Troisième carrefour. Trois nains. Le premier porte sa pioche sur l\'épaule. Le deuxième s\'appuie sur sa pelle. Le troisième a les genoux dans la terre.');
  const c = await choose(['Celui qui porte sa pioche.', 'Celui qui s\'appuie sur sa pelle.', 'Celui qui a les genoux dans la terre.']);
  if (c < 2) return perdu(['Une pioche sur l\'épaule, ce n\'est pas creuser. C\'est aller creuser, ou en revenir. Le chemin revient, lui aussi.', 'Celui-là se repose depuis deux siècles. L\'allée tourne trois fois et nous rend à l\'entrée, sans explication.'][c]);
  F.vil_laby = 1; gagne('vil_laby', 15); return 'vil_gare';
}

/* ================= LA GARE DE CONTREPLAQUÉ ================= */
/* la toile peinte : large de TOILE.w, elle passe derrière le train et recommence. Le train regarde à gauche, elle part donc vers la droite.
   Dans la trouée, entre le wagon et le signal, on voit passer le pont, puis la petite gare, puis l'âne */
const TOILE = { w: 3179 * 370 / 420, x: 60, v: 264 }, TOILECLIP = [[1092, 250], [1127, 270], [1122, 276], [1121, 338], [1173, 348], [1197, 357], [1227, 370], [1257, 383], [1293, 400], [1327, 415], [1360, 427], [1407, 435], [1487, 448], [1492, 453], [1507, 437], [1522, 430], [1520, 347], [1511, 337], [1513, 330], [1530, 326], [1560, 327], [1583, 337], [1584, 342], [1575, 355], [1573, 413], [1583, 411], [1620, 403], [1648, 403], [1646, 397], [1655, 392], [1700, 386], [1758, 397], [1757, 411], [1770, 413], [1785, 412], [1787, 406], [1800, 406], [1802, 417], [1823, 419], [1823, 410], [1837, 405], [1880, 403], [1949, 418], [1949, 437], [1968, 438], [1972, 433], [1985, 433], [1995, 440], [1997, 436], [2033, 435], [2060, 444], [2063, 455], [2082, 464], [2101, 480], [2113, 497], [2113, 571], [2148, 573], [2148, 520], [2158, 500], [2167, 520], [2167, 574], [2232, 578], [2355, 591], [2361, 591], [2361, 340], [2361, 303], [2371, 283], [2380, 264], [2391, 283], [2391, 295], [2405, 306], [2409, 319], [2405, 331], [2394, 339], [2401, 351], [2401, 608], [2444, 612], [2445, 404], [2419, 399], [2415, 385], [2455, 368], [2521, 339], [2582, 312], [2634, 291], [2637, 283], [2633, 268], [2638, 256], [2643, 244], [2648, 256], [2653, 268], [2650, 280], [2654, 289], [2690, 307], [2730, 326], [2760, 341], [2790, 357], [2815, 372], [2847, 384], [2858, 386], [2858, 336], [2838, 314], [2828, 292], [2808, 280], [2800, 262], [2790, 250]], ANE = 90 * 370 / 420, PONT = 2900 * 370 / 420;
const vilToile = () => { if (!F.vil_parti) return TOILE.x + (G.toileE == null ? 0 : 130 * Math.min(1, (G.time - G.toileE) / 1.3)); const t = G.time - (G.toileT ?? -60); return TOILE.x + TOILE.v * (t < 2 ? t * t / 4 : t - 1); };   // elle démarre en deux secondes
const vilToileEn = i => ({ img: 'pr_vil_toilegare', get x() { return ((vilToile() - 100) % TOILE.w + TOILE.w) % TOILE.w + 100 + (i ? -.5 : .5) * TOILE.w; }, y: 632, h: 370, z: 3, ombre: 0, clip: TOILECLIP });
/* attendre que ce dessin de la toile arrive dans la trouée ; un clic, et l'on n'attend plus */
const vilPasse = x => { if (presse()) return; const q = (((2165 - x - vilToile()) % TOILE.w) + TOILE.w) % TOILE.w; return waitSkippable(q / TOILE.v * 1000); };
const VITRES = [[[1800, 486], [1867, 492], [1867, 600], [1800, 598]], [[1893, 494], [1948, 499], [1948, 604], [1893, 602]], [[1969, 502], [2018, 506], [2018, 605], [1969, 604]], [[2037, 509], [2085, 513], [2085, 608], [2037, 607]]];
/* par-dessus : la fumée de la locomotive, que la toile cachait ; les rideaux du wagon ; la nuit, quand le soleil est éteint */
function vilGareDessus(c) {
  c.save(); c.beginPath(); c.rect(1400, 262, 320, 90); c.clip(); ZONES.fumee(c, null, G.time, 0, 1553, 338, 220, '225,220,225', 3, 10); c.restore(); c.globalAlpha = 1;
  if (F.vil_rideaux) VITRES.forEach(([a, b, d, e], i) => { const u = Math.max(0, Math.min(1, (G.time - (G.rideauT ?? -9) - i * .45) / .5)); if (!u) return; const B = [b[0], b[1] + (d[1] - b[1]) * u], A = [a[0], a[1] + (e[1] - a[1]) * u]; c.beginPath(); for (const p of [a, b, B, A]) c.lineTo(p[0], p[1]); c.closePath(); c.fillStyle = '#c9ad78'; c.fill(); c.strokeStyle = '#2a1c14'; c.lineWidth = 2.4; c.stroke(); c.lineWidth = 1.2; c.strokeStyle = 'rgba(80,54,30,.55)'; for (let k = 1; k < 4; k++) { const x = a[0] + (b[0] - a[0]) * k / 4; c.beginPath(); c.moveTo(x, a[1] + (b[1] - a[1]) * k / 4 + 3); c.lineTo(x, A[1] + (B[1] - A[1]) * k / 4 - 3); c.stroke(); } });
  if (F.vil_nuit) { c.save(); for (const [o, f] of [['saturation', 'rgba(128,128,128,.8)'], ['multiply', 'rgb(88,92,108)']]) { c.globalCompositeOperation = o; c.fillStyle = f; c.beginPath(); c.ellipse(523, 652, 44, 61, .1, 0, 7); c.fill(); } c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgb(82,98,150)'; c.fillRect(-60, -60, roomW() + 120, H + 120); c.restore(); }
}
/* le bras du signal : son image est centrée sur l'axe */
const vilBrasEn = (deg, ms) => COMMANDES.tourne('bras', deg, ms);
R('vil_gare', {
  ch: 16, name: 'La gare de demain', bg: 'bg_vil_gare', draw: vilGareDessus, enter() { if (F.vil_seq >= 2 || F.vil_parti) vilBrasEn(45, 0); }, amb: 'vent', music: () => F.vil_parti ? 'train' : 'gare', sc: [780, 242, 1060, 385],
  walk: [[165, 868], [700, 828], [1440, 795], [2350, 782], [2790, 786], [2745, 845], [2700, 885], [2695, 940], [2660, 985], [2620, 1035], [2540, 1052], [335, 1052], [330, 1005], [250, 935], [170, 905]],
  obs: [pave(480, 880, 650, 905), pave(1180, 905, 1300, 925), { si: () => F.vil_troupe, p: pave(1985, 838, 2190, 858) }],
  fg: [{ z: 2000, p: [[0, 60], [40, 90], [75, 200], [95, 420], [100, 700], [108, 800], [105, 848], [140, 856], [150, 880], [150, 945], [172, 925], [192, 905], [200, 935], [180, 960], [215, 985], [235, 945], [265, 940], [242, 975], [250, 1000], [320, 1002], [285, 1015], [318, 1048], [265, 1035], [300, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 760], [2790, 780], [2795, 805], [2762, 832], [2800, 845], [2858, 850], [2810, 862], [2725, 888], [2710, 930], [2705, 985], [2672, 978], [2662, 1005], [2635, 990], [2640, 1030], [2590, 1028], [2600, 1045], [2565, 1060], [2560, 1080], [2858, 1080]] }],
  entry: { def: [420, 960, 'r'], vil_jardin: [420, 960, 'r'] },
  first: () => D(`*wait 600
Le dernier buis s'écarte. Et le soleil se lève.
*wait 900
Il est une heure et quart du matin.
*wait 500
Des vignes, un petit train, l'Etna sous un ciel rose. Un quai en pierre de lave. L'air sent la peinture fraîche.
LEI: C'est ici qu'il fabrique ses photographies.
C'est ici que demain a déjà eu lieu.
*wait 300
Et dans le wagon, bien droits, leur sac sur les genoux, quarante hommes en gris attendent le départ.
SBI: Wann geht's los?
« Quand est-ce qu'on part ? » Ils ne vont pas rester sages longtemps.
*enquete vignes`),
  actors: {
    lei: { c: 'LEI', x: 860, y: 905, flip: true, manies: [7], if: () => 1, talk: () => vilLeilaGare(), look: 'Elle a la moitié du visage au soleil levant et l\'autre dans la nuit. C\'est la seule personne au monde à qui j\'aie vu ça.', pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla dans cette lumière' },
  },
  props: {
    ciel: { img: 'pr_vil_toilefond', x: 1330, y: 275, h: 135, z: 1, ombre: 0 }, toile1: vilToileEn(0), toile2: vilToileEn(1), bras: { img: 'pr_vil_bras', x: 2383.8, y: 446.4, h: 252, z: 5, ombre: 0 },
    projecteur: { img: 'pr_vil_projecteur', x: 565, y: 900, h: 315, n: 'le projecteur', at: [700, 925, 'l'], look: () => D('Le soleil. Dix mille bougies, une gélatine orange, et une manette : « Aube. Midi. Nuit. » J\'ai connu des religions moins bien outillées.'), use: () => vilEteint(), pensee: { use: 'Éteindre le soleil', look: 'Regarder le soleil de près' } },
    camera: { img: 'pr_vil_camera', x: 1240, y: 920, h: 235, n: 'l\'appareil photo', at: [1350, 945, 'l'], look: tour('Il vise le quai. Par terre, devant l\'objectif, une croix à la craie. C\'est ma place.', 'Dans le châssis, la légende est déjà tapée : « 17 juillet, à l\'aube. L\'archéologue Jones, arrêté en gare. Il a tout avoué. Il devait succomber dans la matinée. » L\'imparfait, surtout, m\'a fait quelque chose.'), take: () => D(F.vil_plaque ? 'Elle ne verra plus rien. Moi non plus, si je reste devant ce projecteur.' : '*set vil_plaque\n*sfx declic\nJ\'ouvre le châssis en plein soleil. Même un faux soleil voile une vraie plaque.\nDemain matin, il manquera une photo dans les journaux.\n*pts vil_plaque 5'), pensee: { take: 'Voiler la plaque', look: 'Regarder où vise l\'appareil > Lire la légende déjà écrite' } },
    cadre: { img: 'pr_vil_cadre', get x() { const a = actorOf('LEI'); return a ? a.x + (a.flip ? 34 : -34) : -900; }, get y() { const a = actorOf('LEI'); return a ? a.y - depthH(a.y) * .36 : -900; }, get z() { const a = actorOf('LEI'); return a ? a.y - 1 : 1; }, h: 128, ombre: 0, if: () => F.vil_porte },   // rapporté de la cave, passé sur l'épaule de Leïla
    casquette: { img: 'pr_vil_casquette', x: 1060, y: 604, h: 38, n: 'la casquette rouge', if: () => !F.vil_casq, at: [1060, 838, 'b'], look: 'Une casquette de chef de gare, sur une patère. Trois galons. Dans la vraie vie, on en met deux. Au théâtre, on a peur de ne pas voir du dernier rang.', take: '*set vil_casq\n*give vil_casquette\nElle ne pèse rien. L\'autorité, c\'est surtout de la visière.' },
    troupe: { img: 'pr_vil_comediens', x: 2085, y: 852, h: 262, n: 'la troupe', if: () => F.vil_troupe, at: [1930, 880, 'r'], look: () => D(F.vil_parti ? 'Ils ont rajeuni de vingt ans, tous les trois. Odile en est à son sixième fils.' : 'Ils se sont placés tout seuls. Odile a trouvé la lumière. Ciccio a trouvé un panier. Thorne a gardé son bicorne. Il le sait, et il en souffre.'), talk: () => vilAnnonce(), on: { vil_casquette: () => D(`*lose vil_casquette
*set vil_coiffe
Il la prend à deux mains. Il ne la met pas, il la glisse sous son bras, comme les vrais. Sa voix descend d'un demi-ton.
THO: Ah. Oui. Je le tiens. Il a une femme à Leeds, et mal aux pieds.
THO: Quand vous voudrez, monsieur. Je fais l'annonce.
*pts vil_coiffe 5`), '*': 'ODI: Ne me donnez rien, je suis en scène.' }, pensee: { talk: 'Demander l\'annonce à Thorne', look: 'Regarder la troupe' } },
  },
  hs: {
    soleil: { n: 'le soleil levant', r: [355, 150, 110, 90], look: tour('Il ne monte pas. Il bourdonne.', 'Les ombres partent dans deux directions. Un vrai soleil a plus de suite dans les idées.') },
    colonne: { n: 'la colonne à eau', p: [[345, 760], [370, 262], [440, 262], [660, 350], [670, 430], [600, 400], [430, 360], [450, 760]], look: 'De la fonte, à première vue. Je frappe : du carton bouilli. Il est peint sur quatre faces. Le peintre aussi était consciencieux.', at: [560, 850, 'l'] },
    gare: { n: 'la petite gare', r: [580, 480, 80, 150], look: 'Une fenêtre avec un rideau, et derrière le rideau, une planche. Au dos de la planche, au crayon : « Lisbonne, vitrine ». Ils réemploient.\n*wait 400\nJ\'ai enfin visité l\'endroit où l\'on m\'a photographié.' },
    porte: { n: 'la porte du guichet', r: [921, 488, 68, 217], at: [955, 838, 'b'], look: 'Une belle porte verte, une poignée de laiton, une ombre sous la poignée.', open: '*pose reach\nJ\'attrape du plat. La poignée est peinte. L\'ombre aussi. Il m\'a eu.' },
    quai: { n: 'le quai', r: [1130, 700, 320, 72], look: 'Du papier mâché, façon pierre de lave. On y a dessiné jusqu\'aux mégots.' },
    train: { n: 'le petit train', p: [[1415, 735], [1440, 590], [1522, 330], [1586, 330], [1600, 420], [1700, 390], [2105, 435], [2112, 715], [1500, 750]], at: [1720, 830, 'b'], look: () => vilRegardeTrain(), use: () => vilSiffle(), pensee: { use: 'Actionner le sifflet de la locomotive', look: 'Regarder dans le wagon > Regarder encore dans le wagon' } },
    rails: { n: 'les rails', p: [[110, 800], [1000, 770], [1000, 800], [110, 845]], at: [760, 850, 'b'], look: 'Ils sont vrais. Il y en a trente mètres. Ils commencent derrière un buisson et finissent derrière un autre.' },
    vignes: { n: 'les vignes', r: [1660, 260, 560, 125], look: 'De la toile, haute comme une maison. Le vent ne la fait pas bouger de la même façon que les feuilles. Elle est tendue entre deux rouleaux.' },
    etna: { n: 'l\'Etna', p: [[1700, 240], [2080, 95], [2250, 120], [2560, 260], [2400, 300]], look: tour('Très ressemblant. Il a même de la fumée. Elle n\'a pas bougé depuis que je la regarde.', 'Ils l\'ont peint blanc jusqu\'aux épaules. Le peintre a travaillé d\'après une carte postale de janvier. Nous sommes en juillet.', 'Le vrai est derrière nous, dans le noir. Il gronde. Je crois qu\'il est vexé.') },
    semaphore: { n: 'le sémaphore', p: [[2264, 310], [2264, 280], [2400, 270], [2410, 740], [2350, 740], [2365, 330]], at: [2370, 815, 'b'], look: 'Un bras rouge, un fil, un levier. Il commande à un train qui ne l\'a jamais vu.', use: () => vilSignal(), pensee: { use: 'Lever le bras du signal', look: 'Regarder le signal' } },
    poste: { n: 'le poste d\'aiguillage', p: [[2424, 757], [2424, 362], [2412, 345], [2636, 186], [2856, 340], [2838, 362], [2844, 757]], at: [2560, 805, 'b'], look: () => D(`Une belle cabine, avec un escalier. Dedans, un moteur et une manette. Derrière, deux rouleaux hauts comme une maison. Entre les deux, quarante mètres de toile peinte : des vignes, un pont, une gare, un âne.
*set vil_toile
En 1900, à Paris, on faisait le Transsibérien comme ça. Trois wagons immobiles, le décor qui défile, et du thé. Des gens en revenaient avec le mal du pays.`), use: () => vilDecor(), pensee: { use: 'Mettre le paysage en marche', look: 'Regarder dans la cabine' } },
    retour: { n: 'le labyrinthe', r: [40, 860, 215, 165], at: [300, 980, 'l'], exit: 'vil_jardin', pensee: 'Revenir vers la nuit' },
  },
});
async function vilLeilaGare() {
  if (F.vil_parti) return D('LEI: Tu veux bien éteindre le soleil ? On y verra mieux.');
  await tree('vil_lei5', [
    { q: 'Combien de temps avant qu\'ils se doutent ?', a: `LEI: Ils ont reçu un ordre. Ils ont un train. Tant que quelque chose a l'air de commencer, ils ne bougeront pas.
LEI: J'ai vu des gens attendre une heure devant un guichet fermé, parce qu'il y avait une affiche.` },
    { q: 'Tu as déjà fait partir un train ?', a: `LEI: Non. Mais Thorne, si. Fais ce qu'il dit, dans l'ordre où il le dit : l'annonce, le signal, le sifflet. Et le paysage en dernier.` },
    { q: 'C\'est beau, quand même.', a: `LEI: Oui.
*wait 700
LEI: C'est ce qui m'énerve le plus. Il aurait pu faire du théâtre.` },
    { q: 'En scène.', end: 1 },
  ]);
}
const vilRegardeTrain = () => D(F.vil_parti ? `Ils regardent par la fenêtre. Les vignes passent, puis un pont, puis une petite gare. L'un d'eux a posé son front contre la vitre. Il a l'air de rentrer chez lui.` : `Quarante hommes, quarante sacs. Personne ne parle. L'un d'eux a déjà sorti son billet. Il n'y a pas de billets : il a découpé son ordre de mission.${{ arrete: '\n*wait 300\nAu milieu, entre deux gardes, il y a moi. Menottes aux poignets, menton haut. Il m\'a vu. Il me fait un tout petit signe, du bout des doigts. Il est heureux.', engage: '\n*wait 300\nUn contrôleur passe dans l\'allée. Il a gardé mon blouson, il a retourné mon chapeau. Il poinçonne tout ce qu\'on lui tend, avec un passé très lourd.', battu: '\n*wait 300\nAu dernier rang, un voyageur tient une escalope sur son œil. Il est monté par habitude : il y avait un train, et de la lumière.' }[F.vil_double] || ''}`);
/* le départ : annonce, signal, sifflet, paysage */
const vilFaux = async (t, bras) => { F.vil_seq = 0; if (bras) await vilBrasEn(45, 600); await D(t + '\n*wait 200'); vilBrasEn(0, 500); await D( '\nSBI: Das ist nicht vorschriftsmäßig!\n« Ce n\'est pas réglementaire ! » Une tête sort par la fenêtre. Puis trois. On rassure, on sourit, et on reprend tout depuis l\'annonce.'); };
async function vilAnnonce() {
  if (F.vil_parti) return D('THO: Prochain arrêt, Taormine ! Dix minutes d\'arrêt, buffet !\n*wait 300\nIl me fait signe de partir. Il est en train de jouer.');
  if (!F.vil_coiffe) return D('THO: En bicorne, monsieur ? Ils vont croire qu\'ils embarquent. Je vous l\'ai dit : il me faut une casquette.\nODI: Il a refusé Hamlet, une fois, pour un problème de col.');
  if (F.vil_seq >= 1) return D('THO: On n\'annonce pas deux fois. Ça inquiète.');
  F.vil_seq = 1; await D(`*geste SBI 5
THO: EN VOITURE ! Les voyageurs pour Acireale, Taormine, Messine et le continent ! En voiture, s'il vous plaît !
*sfx foule
CIC: Addio ! Buon viaggio ! Écris ! N'écris pas ! Embrasse la tante !
ODI: Mon petit ! Tu as pris ton tricot ?
*wait 600
À la troisième fenêtre, un homme en gris a levé la main. Il ne la connaît pas. Il agite la main quand même.
*pts vil_annonce 5`);
}
async function vilSignal() {
  if (F.vil_parti) return D('Levé. Qu\'on ne le touche plus.');
  if (!F.vil_seq) return vilFaux('*sfx metal\nLe bras se lève. Un signal, pour un train que personne n\'a annoncé.', 1);
  if (F.vil_seq > 1) return D('Il est déjà levé.');
  F.vil_seq = 2; sfx('metal'); await vilBrasEn(45, 700); await D('Le bras se lève. Dans le wagon, quarante dos se redressent. Un signal, c\'est un ordre qui n\'a pas besoin de voix. Kessler aurait dû y penser.');
}
async function vilSiffle() {
  if (F.vil_parti) return D('Il souffle tout seul, maintenant. Il y croit.');
  if (F.vil_seq !== 2) return F.vil_seq > 2 ? D('Un coup suffit. Deux, c\'est une hésitation.') : vilFaux('*sfx sifflet\nUn sifflet, avant le signal.');
  F.vil_seq = 3; await D(`*sfx sifflet
*sfx vapeur
Sous le châssis, une bouteille de gaz et un pot à fumée. La locomotive siffle comme une vraie. La vapeur monte le long des vitres.
SBI: Endlich!
« Enfin ! » Quelqu'un a applaudi, et s'est arrêté.`);
}
async function vilDecor() {
  if (F.vil_parti) return D('Quarante mètres de toile, et ça recommence. D\'ici à l\'aube, ils feront mille fois le tour de la même vigne.');
  if (F.vil_seq !== 3) { G.toileE = G.time; sfx('mecanisme'); setTimeout(() => { TOILE.x += 130; G.toileE = null; }, HEADLESS ? 0 : 1400); return vilFaux('Le paysage démarre tout seul, sans annonce et sans sifflet. Quarante hommes voient partir une colline.'); }
  F.vil_seq = 4; await D('*pose reach\n*sfx mecanisme\n*shake 5'); G.toileT = G.time; F.vil_parti = 1; gagne('vil_parti', 25); music('train'); await D(`Je pousse la manette. Derrière le train, sans un bruit, les vignes se mettent à partir vers la droite.
*wait 900
Le wagon tremble un peu. C'est Ciccio, qui pousse du pied.
*sfx train
SBI: Wir fahren!`); await vilPasse(PONT); await D(`« On roule ! » Un pont passe. Une petite gare. Un âne, très réussi.
*wait 500
LEI: Ils vont où ?
Messine, je crois. Avec arrêt partout.
THO: Défense de descendre en marche !
*wait 400
LEI: Ils vont voyager toute la nuit.`); await vilPasse(ANE); await D(`L'âne repasse. Le même. Personne n'a bronché.
*wait 300
C'est la première fois qu'un train de Kessler ne transporte que des gens vivants.`);
}
async function vilEteint() {
  if (!F.vil_parti) return D('Pas encore. On n\'éteint pas le soleil sur quarante hommes éveillés. Il y en a toujours un qui a une montre.');
  music('emotion'); await D(`*pose reach
« Aube. Midi. Nuit. »
*sfx declic
*set vil_nuit
*wait 1000
Le jour se couche en une seconde. Il reste une odeur de poussière chaude, et le bruit d'un train qui ne va nulle part.
SBI: Tunnel?
*wait 400
THO: La nuit, messieurs ! La Compagnie vous souhaite un bon repos !`); G.rideauT = G.time; F.vil_rideaux = 1; await D(`*sfx papier
Les rideaux se baissent, l'un après l'autre. Des gens raisonnables.
*wait 500
J'ai éteint le soleil. Au conseil de faculté, quelqu'un me l'avait prédit.
*pts vil_eteint 10`);
  await vilFinVilla();
}
async function vilFinVilla() {
  await D(F.ouvriers === 'secours' ? `*entre ROC 1500 930 l retour
ROC: L'échelle est contre le mur. J'ai aussi dévissé les roues des limousines. Il fallait bien occuper six hommes.
Et votre avis sur la gare ?
ROC: Les étais sont peints. Dans une mine, on va en prison pour ça.` : `Le mur du jardin est haut, et le vigneron d'à côté range mal son échelle. C'est la première négligence honnête de la soirée.`);
  await D(`*walk 1000 925 l
*sort LEI retour vite
*entre PAT 1140 950 l retour
*face r
PAT: Elle est TOMBÉE !
La tour ? Je suis désolé.
PAT: Pas moi ! Ils se sont jeté mes choux à la figure, en six langues ! C'est la première fois de la soirée qu'ils se comprenaient !
*wait 400
*geste PAT 2
PAT: Je rends mon tablier. Tenez. Quatre biscuits. C'est tout ce qui a survécu.
Et vous, où allez-vous ?
PAT: Chez ma sœur ! À Syracuse ! Elle mange, elle !
*geste PAT -
*sort PAT retour vite
*face l
*set vil_porte
*entre LEI 860 905 r retour
*wait 500
${F.vil_cadre ? 'Leïla a posé le cadre sur son épaule. Elle a coupé quarante mètres de fil en passant, et les monstres se sont tus.' : 'Leïla est redescendue à la cave chercher quelque chose. Elle en revient avec un cadre doré, sans tableau, et quarante mètres de fil.\nC\'était un cheval ?\nLEI: Le cheval est resté. Il avait l\'air soulagé.'}
*wait 500
Dehors, il fait vraiment nuit. Là-haut, le volcan respire. Et sur la route qui monte, deux feux rouges s'éloignent, sans se presser.
LEI: Le faux train pour les gardes. Les deux feux rouges, là-haut, c’est la vraie voiture.
LEI: Vingt-deux heures.
Il est deux heures du matin.
LEI: Non. C'est ce qui nous reste.
*wait 700
LEI: Il emmène Vale, il emmène ses voix, et il sait que nous arrivons.
Et nous, qu'est-ce qu'on a ?
LEI: Un cadre, du fil, quatre biscuits.`);
  await suivant('G: Et un catalogue. Pour une fois, je sais exactement ce qui va se passer demain. Il ne reste plus qu\'à ne pas le livrer.');
}
