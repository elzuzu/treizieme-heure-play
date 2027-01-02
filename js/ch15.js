'use strict';
/* CHAPITRE 16 : LA MINE AUX OISEAUX. Soufrière de Pietrasorda (inventée), au sud de Caltanissetta. Dimanche 16 juillet 1939, du matin au soir. */
/* des voix sans planche : on les entend derrière un volet, une porte, un éboulement */
C('ASSUN', 'Agata', '#e8c0b0', null); C('TURI', 'Vanni', '#e8d29a', null); C('PEPPE', 'Peppe', '#b8d0c0', null); C('SARIN', 'Sarino', '#d0c0a8', null); C('MELO', 'Melo', '#f0b8a0', null); C('NUNZ', 'Nunzia', '#ffd9a8', null);

CH[15] = {
  titre: 'La mine aux oiseaux', lieu: 'Pietrasorda, province de Caltanissetta', ville: 'Caltanissetta', date: '16 juillet 1939, 6 h', image: 'cine_15a', debut: 'ter_village', entree: 'def',
  but: () => { const v = k => G.s.seen['room:' + k]; return v('ter_temple') ? 'Élargir la sortie pour Melo, avant que la nouvelle de demain ne devienne vraie.' : v('ter_sanctuaire') ? 'Quatre portes. Quatre hommes. Une seule bonne réponse.' : v('ter_puits') ? 'Rejoindre la quatrième galerie, celle qui n\'existe pas.' : F.ter_rocco ? 'Descendre au puits numéro trois malgré l\'homme en gris.' : 'Un village qui se tait, une enfant qui dessine des morts debout. Comprendre ce que tout le monde sait déjà.'; },
  resume: 'Quatre mineurs ont percé un mur au fond d\'une soufrière et le mur s\'est mis à chanter. On les a déclarés morts. Leur contremaître les cachait, le village se taisait, une petite fille dessinait. Ils ont entendu, par un conduit antique qui va jusqu\'à l\'Etna, des voix célèbres répéter des nouvelles qui n\'ont pas encore eu lieu.',
  acquis: { f: { ouvriers: 'blesse', ter_phrase: 1, ter_rose: 1 }, inv: ['ter_carton'] },
  async intro() {
    music('mine');
    await art('cine_15a', `N: Pietrasorda, province de Caltanissetta. Dimanche 16 juillet 1939, six heures du matin.
G: Le train ne s'arrête pas ici. Nous, si. Un viaduc, un talus jaune, et au bout du talus, un village.
G: Il y avait quatre disques, dans une petite caisse. Quatre mineurs qui annonçaient leur propre mort, avec une seule respiration pour les quatre.
N: À l'entrée du village, un enfant nous attendait. Casquette trop grande, gilet d'un autre. Il n'a pas dit bonjour. Il a levé une ardoise.
N: Quatre bonshommes sous une montagne.
LEI: Ils sont debout.
G: Et alors ?
LEI: Les morts, les enfants les dessinent couchés.
N: L'enfant m'a mis l'ardoise dans les mains et s'est sauvé. Sous la casquette, il y avait deux tresses.`);
    await enquete('craie');
    G.s.inv.push('ter_ardoise'); await go('ter_village', 'def');
  },
};

/* ---------- objets ---------- */
I('ter_ardoise', 'l\'ardoise', { look: () => D(F.ter_code ? `Le dictionnaire de Nunzia. À gauche les coups, à droite les dessins.
Un coup de fer : un homme debout. Un coup de bois : un homme couché.
Deux coups de fer, serrés : le vent. Deux coups de bois, serrés : un arbre.
Un coup de pierre : le feu. Deux coups de pierre : l'eau.
Champollion a mis vingt ans. Il n'avait pas la bonne institutrice.` : `Quatre bonshommes sous une montagne, à la craie. Ils se tiennent droits, les bras le long du corps, comme pour une photo de classe.
${F.ter_rature ? 'De l\'autre côté de la montagne, un oiseau sort, une fleur dans le bec.' : 'Il y a un bout de craie au bout de la ficelle. Une ardoise, ça sert dans les deux sens.'}`), use: `Écrire ici, à qui ? Il faudrait la poser quelque part où elle oserait venir. Un endroit où tout le monde passe et où personne n'habite.`, pensee: { use: 'Répondre à la craie', look: 'Relire le dessin' } });
I('ter_cle_direction', 'la clé de la direction', 'Une grosse clé, avec un bout de ruban noir. Même la clé porte le deuil.');
I('ter_cle_coffre', 'la petite clé nickelée', 'Une clé de coffre, avec trois poils de sanglier. Je ne pose pas de questions, je constate.');
I('ter_noyau', 'le noyau et la croûte', { look: tour(`Un noyau d'olive et une croûte de fromage au poivre. Trouvés dans une cage à chardonneret.`, `Les oiseaux de Pietrasorda mangent comme des mineurs. Ou l'inverse.`), use: `Je n'ai pas faim à ce point.` });
I('ter_plan_mine', 'le plan de la mine', { look: tour(`Quatre galeries. Sur le tableau du bureau, il n'y en avait que trois. La quatrième finit par un cercle, tracé au compas par quelqu'un qui n'en revenait pas. Dans la marge : « Ça souffle. »`, `De l'autre côté de la colline, un petit carré : « vieux temple ». Rien ne relie la mine au temple. Rien sur le papier, en tout cas.`) });
I('ter_carton', 'l\'invitation', { look: tour(`« Villa Malaspada, route d'Aci. Ce soir, onze heures. On vendra demain. » Un loup de velours est épinglé dessus.`, `J'ai cherché la virgule. « On vendra, demain. » Il n'y en a pas. C'est bien demain qu'on vend.`), pensee: 'Relire l\'invitation' });
I('ter_bon', 'le bon de livraison', `« Quatre cercueils de sapin, à lester. Livrés le 22 juin. » L'éboulement est du 24. C'est le premier accident que je vois commandé d'avance, avec remise pour la quantité.`);
I('ter_entete', 'le papier à en-tête', `Du beau papier, avec le chevalement gravé en haut. Il ne manque que le mensonge.`);
I('ter_ordre', 'l\'ordre de visite', `« Le cavaliere Lo Monaco autorise l'ingénieur Mansour à constater les décès. » L'encre a l'air d'avoir trois jours. J'ai soufflé dessus avec beaucoup de sincérité.`);
I('ter_courroie', 'la courroie', 'Une courroie de cuir, large comme la main. Quelqu\'un l\'avait cachée avec soin. Quelqu\'un de petit.');
I('ter_huile', 'la bouteille d\'huile', { look: 'L\'huile d\'olive de la mère d\'Agata. Je préviendrai le ventilateur que c\'est un honneur.', use: 'Une goutte sur le doigt. Poivrée, verte, parfaite. Le ventilateur ne saura jamais sa chance.' });
I('ter_lampe', 'la lampe à carbure', { look: () => D(F.ter_plein ? 'Le carbure est dans le réservoir du bas. Il attend de l\'eau.' : 'Deux réservoirs : la pierre en bas, l\'eau en haut. Les deux sont vides.'), use: () => D(F.ter_plein ? 'Il ne manque que l\'eau. Quelques gouttes suffiront.' : 'Une lampe sans carbure et sans eau. C\'est un chapeau en laiton.') });
I('ter_lampe_allumee', 'la lampe allumée', { look: () => D(F.ter_air2 ? 'Une flamme blanche, bien droite. L\'air est bon.' : 'De l\'eau sur une pierre, et ça fait du feu. J\'ai des étudiants qui ne me croient toujours pas.') });
I('ter_carbure', 'le carbure', 'Des cailloux gris qui sentent l\'ail. Un peu d\'eau dessus, et ils font un gaz qui éclaire. Beaucoup d\'eau dessus, et ils font la une des journaux.');
I('ter_barre', 'la barre à mine', { img: 'ter_barre2', look: 'Un mètre soixante d\'acier. Archimède demandait un levier et un point d\'appui. Il ne parlait pas des ampoules.' });
I('ter_corde', 'la corde au crochet', 'Une corde de charretier, avec un crochet. Avec ça et un moteur, je déplace un temple. Ne le dites pas à Marcus.');
X('ter_lampe', 'ter_carbure', () => { F.ter_plein = 1; return D(`*lose ter_carbure
*sfx metal
Trois cailloux dans le réservoir du bas. Maintenant, il faut de l'eau dans celui du haut. Un filet, pas une cascade.`); });
X('ter_bon', 'ter_plan_mine', () => D('Une galerie de trop sur le plan, quatre cercueils d\'avance sur le calendrier. Ces deux papiers se connaissent.'));
X('ter_noyau', 'ter_ardoise', () => D('Quatre hommes debout, et des restes de repas. Une enfant dessine, une cage confirme. Il me manque quelqu\'un pour le dire à voix haute.'));
X('ter_entete', 'ter_carton', () => D('Deux beaux papiers. L\'un vend demain, l\'autre pourrait mentir sur hier.'));

RELIQUE('ter_sifflet', 15, 'le sifflet du caruso', 'Un oiseau de terre cuite de Caltagirone, grand comme un pouce. Un enfant l\'a descendu au fond vers 1880 et l\'a caché au contremaître. Il siffle encore, un peu enroué.');
RELIQUE('ter_drachme', 15, 'l\'aigle et le crabe', 'Une monnaie d\'argent d\'Akragas, l\'actuelle Agrigente. D\'un côté un aigle, de l\'autre un crabe. L\'un regarde ailleurs, l\'autre part de côté : une monnaie de diplomates.');
COUPURE('ter_journal', 15, 'Le journal du 16 juillet 1939', 'Haut-Adige : les derniers touristes étrangers ont plié bagage. Rome parle de mesure provisoire. Berne proteste. Les hôteliers aussi, plus fort.\nÀ Londres, sir Oswald Mosley réunit ce soir ses partisans à Earls Court, au nom de la paix. On attend des dizaines de milliers de chaises.\nTour de France : repos à Royan. René Vietto garde le maillot jaune. Ni l\'Italie ni l\'Allemagne n\'ont envoyé d\'équipe.\nCuriosité : on peut désormais parier sur tout, y compris sur la date de la guerre. La cote change d\'heure en heure. On a remarqué que certains gros parieurs gagnent toujours, et toujours la veille.');

/* ---------- objectifs et indices ---------- */
/* Indy garde une pose pendant tout un passage, même quand il parle : 'crouch' baissé, 'sonne' par terre */
async function terTient(pose, txt) { const joue = () => typeof txt === 'function' ? txt() : D(txt); if (HEADLESS || presse()) return joue(); let on = 1; const h = G.hero, tic = () => { if (!on) return; if (pose === 'sonne') h.sonne = G.time; else { h.pose = pose; h.tpose = G.time; } requestAnimationFrame(tic); }; tic(); try { await joue(); } finally { on = 0; h.sonne = 0; h.pose = null; } }
const terIndices = (a, b, c) => Object.defineProperty([a, b, ''], 2, { get: c, enumerable: true });
OBJ(15, 'ardoise', 'Comprendre le dessin de l\'ardoise', () => 1, () => F.ter_vivants, ['Quatre morts, quatre cages. Et pourtant, l\'enfant les dessine debout. Regarde ce que contiennent les cages, pas ce qu\'elles prouvent.', 'Un oiseau ne mange ni olive ni fromage. Quelqu\'un, dans ce village, reconnaîtra sa propre cuisine.', 'Fouille les cages du carreau, montre le noyau et la croûte à Agata, derrière son volet entrouvert. Puis montre-les à Rocco, quand il y aura assez de bruit pour qu\'il parle.']);
OBJ(15, 'direction', 'Fouiller la direction', () => 1, () => F.ter_coffre, ['La porte est fermée. Le premier étage, moins. Et une femme de ménage sait toujours où est la clé.', 'La clé de la porte est derrière la seule pierre sèche de l\'abreuvoir. Celle du coffre, dans une gueule que personne n\'a envie de visiter.', 'Prends la clé derrière la pierre du bout de la fontaine (ou grimpe à l\'olivier). Dans le bureau, glisse la main dans la gueule du sanglier, puis ouvre le coffre.']);
OBJ(15, 'air', 'Remettre l\'air dans la mine', () => G.s.seen['room:ter_carreau'], () => F.ter_ventilo, ['On n\'arrête pas le ventilateur d\'une mine vide avec autant de soin. Leïla a un avis.', 'Il manque une courroie et un peu d\'huile. L\'enfant du hangar range bien ses affaires. Agata a de l\'huile, mais il faut lui dire pour quoi faire.', 'Examine d\'abord le ventilateur avec Leïla. Puis, sur la fontaine, avec l\'ardoise : barre l\'homme en gris, puis dessine une courroie. Prends-la au seuil du hangar. Demande l\'huile à Agata. Donne les deux au ventilateur.']);
OBJ(15, 'rocco', 'Faire parler Rocco', () => F.ter_vivants && !F.ter_rocco, () => F.ter_rocco, ['Le contremaître écoute le sol tous les quarts d\'heure. On n\'écoute pas des morts.', 'Quelqu\'un a laissé des restes au fond d\'une cage. Et Rocco ne parlera que si un bruit couvre sa voix.', 'Fouille les quatre cages du carreau, remets le ventilateur en marche, puis montre à Rocco le noyau et la croûte.']);
OBJ(15, 'descendre', 'Descendre au puits malgré l\'homme en gris', () => F.ter_rocco, () => G.s.seen['room:ter_puits'], terIndices('Rocco ne descend personne à l\'aveugle. Il lui faut le vrai plan. Et il faut régler la question du monsieur au cadenas.', 'Le plan est dans le coffre de la direction. Pour le reste, reparle à Rocco : il a son idée sur ta façon de faire.', () => (F.ter_ruse || F.ter_equ || voie('action') ? '' : has('ter_plan_mine') ? 'Reparle à Rocco, maintenant que tu as le plan de la mine. ' : 'Prends le plan de la mine dans le coffre de la direction, et reparle à Rocco. ') + parVoie({ ruse: 'Prends le papier à en-tête sur le sous-main du directeur et écris l\'ordre avec sa plume : date du jeudi 13 juillet (il est parti le vendredi), troisième galerie (la quatrième n\'existe pas), ingénieur Mansour, constat pour l\'assurance. Donne-le à l\'homme en gris.', equipe: 'Va demander à Agata de venir au puits avec les autres. Une fois le garde parti, équilibre le contrepoids : le curé, le sac de soufre et le seau font cent cinquante kilos.', action: 'Reparle à Rocco près du treuil. Il veut une vraie bagarre, devant témoin. Gagner ou perdre revient au même : tu finiras au fond.' })));
OBJ(15, 'galerie', 'Avancer jusqu\'aux quatre', () => G.s.seen['room:ter_puits'], () => G.s.seen['room:ter_sanctuaire'], ['De la lumière d\'abord, de l\'air ensuite, un passage enfin.', 'Une lampe à carbure veut des cailloux et de l\'eau. L\'air se perd dans les tuyaux de la galerie. L\'éboulement demande un levier.', 'Mets le carbure dans la lampe, remplis-la au filet d\'eau du puits. Dans la galerie, règle les vannes, prends la barre à mine et sers-t\'en sur l\'éboulement.']);
OBJ(15, 'porte', 'Choisir la bonne porte', () => G.s.seen['room:ter_sanctuaire'], () => F.ter_porte, ['Ils disent eux-mêmes où ils sont. Il suffit de les écouter et de savoir lire.', 'Écoute le rail, dans la galerie, puis relis l\'ardoise. Trois debout, un couché, et deux choses qu\'ils ont autour d\'eux. Compare avec le seuil de chaque porte.', 'Du vent et un arbre : c\'est la quatrième porte, celle des racines. Frappe, puis rejoue l\'air de Nunzia.']);
OBJ(15, 'quatre', 'Écouter les quatre', () => F.ter_porte, () => G.s.seen['room:ter_temple'], ['Quatre hommes debout, et vingt-deux jours de silence à rattraper.', 'La nuit, ils ont entendu quelqu\'un parler. Et leur oiseau, lui, a trouvé la sortie.', 'Parle aux quatre : demande-leur qui parlait, puis par où est sorti l\'oiseau. Ensuite, dis-leur qu\'on sort.']);
OBJ(15, 'melo', 'Sortir Melo', () => G.s.seen['room:ter_temple'], () => F.ter_ouvert, ['Un tambour de colonne bloque la dalle. Trop lourd pour moi, pas pour un moteur. Mais le moteur a un propriétaire.', 'L\'homme en gris obéit aux voix, suit les bruits et craint pour ses pieds. Le géant a une oreille creuse, les colonnes ont un écho, et j\'ai un fouet.', 'Parle dans l\'oreille du géant, frappe sur une colonne, ou vise la caisse au fouet. Ensuite, prends la corde du camion, accroche-la au tambour et démarre.']);

/* ================= LE VILLAGE ================= */
R('ter_village', {
  ch: 15, name: 'Pietrasorda', bg: 'bg_ter_village', amb: 'montagne', music: 'mine', sc: [700, 158, 1060, 400],
  walk: [[215, 820], [720, 802], [860, 785], [1040, 800], [1600, 800], [1760, 745], [2050, 706], [2540, 695], [2670, 696], [2660, 775], [2590, 800], [2530, 870], [2520, 950], [2400, 985], [2260, 1050], [490, 1060], [420, 985], [300, 985], [280, 915], [225, 880]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [222, 0], [222, 67], [144, 166], [67, 366], [55, 555], [44, 733], [70, 770], [115, 785], [133, 830], [133, 888], [205, 888], [225, 918], [262, 940], [280, 1000], [345, 995], [411, 980], [440, 1005], [488, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 685], [2790, 745], [2680, 780], [2615, 790], [2555, 850], [2538, 900], [2545, 945], [2500, 965], [2430, 975], [2395, 1005], [2310, 1030], [2255, 1055], [2235, 1080], [2858, 1080]] }],
  entry: { def: [640, 880, 'r'], ter_bureau: [520, 830, 'f'], ter_carreau: [2320, 730, 'l'] },
  first: `LEI: Trente fenêtres, et pas un chat.
Il est six heures du matin, un dimanche.
LEI: Justement. Dans un village sicilien, à six heures, il y a déjà une vieille dame qui balaie devant chez elle, et deux autres qui la jugent.
*sfx bois
LEI: Tu as entendu ? Tous les loquets en même temps.
« Pietrasorda ». La pierre sourde. On ne pourra pas dire qu'ils ne nous ont pas prévenus.`,
  actors: {
    lei: { c: 'LEI', x: 1010, y: 862, flip: true, manies: [7], if: () => !G.s.seen['room:ter_carreau'], talk: () => terLeilaVillage(), look: 'Nous avons échangé deux cents étiquettes cette nuit, sauté d\'un train ce matin, et elle a l\'air reposée. Il y a des injustices qu\'on renonce à comprendre.', pensee: 'Demander son avis à Leïla|Vérifier si elle est aussi fatiguée que moi', on: { ter_ardoise: 'LEI: Rends-la-lui. Avec une réponse dessus. C\'est à ça que sert le bout de craie.', '*': 'LEI: Garde ça pour quelqu\'un qui se tait. Moi, je parle déjà.' } },
  },
  props: {
    avis: { img: 'pr_ter_avis', x: 562, y: 640, h: 74, n: 'les avis de deuil', at: [600, 822, 'b'], near: 1, look: tour(`Quatre avis bordés de noir. Vanni Cascio, trente-neuf ans. Rosario Bellomo, dit Sarino, cinquante et un. Giuseppe Vitale, dit Peppe, quarante-quatre. Carmelo Cascio, dit Melo, vingt ans.
« Morts à la troisième galerie, le 24 juin, jour de la Saint-Jean. » Signé par la direction, avec ses regrets et son tampon.`, `L'encre a bavé sur celui du bas. Il pleuvait, ou quelqu'un l'a lu de très près.
Il n'a pas plu ici depuis avril.`), pensee: 'Lire les avis de deuil > Relire les noms' },
    sortie: { img: 'pr_ter_femme', x: 954, y: 570, h: 76, z: 2, ombre: 0, if: () => F.ter_sortie && !F.ter_rue }, rue1: { img: 'pr_ter_femmesg', x: 1290, y: 890, h: 288, if: () => F.ter_rue && !F.ter_femmes }, rue2: { img: 'pr_ter_femmesg', x: 780, y: 846, h: 252, if: () => F.ter_rue && !F.ter_femmes }, rue3: { img: 'pr_ter_femme', x: 1540, y: 886, h: 256, if: () => F.ter_rue && !F.ter_femmes },   // Agata frappe en face, puis la rue se remplit
    agata: { img: 'pr_ter_agata', x: 1646, y: 586, h: 86, z: 1, ombre: 0, if: () => F.ter_assunta && !F.ter_sortie },   // sa fenêtre grande ouverte, et elle
    oiseau: { img: 'pr_ter_chardonneret', x: 1262, y: 640, h: 17, n: 'le chardonneret', if: () => !F.ter_envole, at: [1262, 822, 'b'], look: () => D(`*set ter_vuoiseau
Un chardonneret. Il pose une fleur rose sur la pierre, il boit, il reprend sa fleur. On n'est pas plus poli.
Une fleur de laurier-rose. Je regarde autour de moi : du soufre, de la poussière, un bougainvillier. Pas un laurier.
*pts ter_vuoiseau 5`), take: `*set ter_envole
*sfx oiseaux
Il s'envole. Droit vers la colline d'en face, sans hésiter. Lui, au moins, sait où il habite.`, pensee: { take: 'M\'approcher doucement de l\'oiseau', look: 'Regarder ce qu\'il a dans le bec' } },
    courroie: { img: 'it_ter_courroie', x: 2600, y: 706, h: 38, n: 'la courroie sur le seuil', if: () => F.ter_courroiela && !F.ter_courroieprise, at: [2590, 722, 'b'], geste: 'crouch', look: 'Une courroie de cuir, roulée très proprement. On me fait confiance. C\'est lourd, une confiance de cette taille.', take: () => D(`*set ter_courroieprise
*give ter_courroie
Dans le noir du hangar, deux yeux vérifient que je la prends dans le bon sens.
Merci.
*sfx bois
Un coup. J'en conclus : « De rien. »`) },
  },
  hs: {
    olivier: { n: 'l\'olivier', p: [[0, 0], [222, 0], [222, 67], [144, 166], [67, 366], [55, 555], [44, 733], [0, 760]], at: [240, 850, 'l'], look: 'Un olivier plus vieux que le village. Une branche passe à un pas du premier étage de la direction. Les architectes ne pensent jamais aux oliviers.', use: () => F.ter_dir ? D('La porte est ouverte, maintenant. Je garde l\'olivier pour les grandes occasions.') : terGrimper(), pensee: { use: 'Grimper à l\'olivier', look: 'Suivre les branches des yeux' } },
    volets: { n: 'les volets de l\'étage', r: [278, 144, 94, 189], look: 'Deux volets verts. Le loquet pend. On a fermé la porte à double tour et oublié le reste, comme toujours.', at: [330, 830, 'b'], on: { fouet: 'Le fouet attrape le loquet et le volet s\'entrebâille. Reste à monter jusque-là. L\'olivier a de meilleures épaules que moi.' } },
    barreaux: { n: 'la fenêtre à barreaux', r: [255, 433, 110, 215], at: [310, 830, 'b'], near: 1, look: tour('Un bureau de directeur. Du cuir, de l\'acajou, et un sanglier qui me regarde comme si j\'étais en retard.', 'Personne à l\'intérieur. Juste le sanglier. Il tient bien la maison.') },
    direction: { n: 'la porte de la direction', r: [420, 505, 98, 197], at: [510, 822, 'b'], son: 'porte', look: () => D(F.ter_dir ? 'La direction. Ouverte au public, depuis ce matin.' : 'Une porte verte à deux battants, repeinte cette année. C\'est la seule peinture fraîche du village.'), exit: () => F.ter_dir ? 'ter_bureau' : D('*sfx porte\nFermée. Je pourrais l\'enfoncer. Mais dans une rue aussi silencieuse, on m\'entendrait jusqu\'à Palerme.').then(() => null), on: { ter_cle_direction: async () => { F.ter_dir = 1; await D('*sfx verrou\n*lose ter_cle_direction\nLa clé tourne sans un bruit. La serrure est huilée. Quelqu\'un fait très bien le ménage, ici.'); await go('ter_bureau'); }, fouet: 'La porte n\'a rien fait. C\'est ce qu\'il y a derrière qui m\'intéresse.' }, pensee: 'Entrer à la direction|Regarder la seule porte repeinte' },
    marches: { n: 'les maisons de la rue haute', r: [760, 344, 262, 430], at: [900, 802, 'b'], look: 'Du linge rentré à la hâte. Une pince à linge est restée sur les marches.', use: tour('*sfx porte\nPersonne. Mais derrière cette porte, quelqu\'un retient sa respiration avec beaucoup de métier.', 'À côté, pareil. C\'est un village entier qui joue à cache-cache, et il manque quatre joueurs.'), pensee: { use: 'Frapper à une porte > Frapper à la suivante', look: 'Regarder le linge' } },
    fontaine: { n: 'la fontaine', r: [1200, 588, 370, 200], at: [1380, 828, 'b'], look: tour('Un abreuvoir à mules, un filet d\'eau claire. Tout le monde passe par ici, un jour ou l\'autre.', 'Sur la pierre, les seaux ont creusé trois ronds. Trois siècles de conversations. Ce matin, on n\'entend que l\'eau.'), use: 'L\'eau a un léger goût d\'allumette. Les mules ne se plaignent pas. Personne ne se plaint, ici, et c\'est bien ce qui m\'inquiète.', on: { ter_ardoise: () => terCraie(), '*': 'Le laver ? Non. Ce village n\'aime pas qu\'on efface les traces. Moi non plus.' }, pensee: { use: 'Boire à la fontaine', look: 'Regarder la fontaine' } },
    pierre: { n: 'la pierre du bout', r: [1106, 690, 90, 92], at: [1150, 824, 'b'], near: 1, look: () => D(F.ter_clevue ? 'La seule pierre sèche de l\'abreuvoir. Elle a rendu ce qu\'elle gardait.' : 'Toutes les pierres de l\'abreuvoir suintent. Celle-ci est sèche, et ses bords sont usés. On la déplace souvent.'), take: () => F.ter_clevue ? D('Il n\'y a plus qu\'une araignée. Je la laisse à son deuil.') : D(`*set ter_clevue
*pose crouch
*sfx pierre
La pierre vient toute seule. Derrière, une clé, enveloppée dans un ruban noir.
*give ter_cle_direction
On ne m'a rien dit. Je n'ai rien trouvé.`), pensee: { take: 'Tirer sur la pierre > Regarder encore derrière', look: 'Toucher les pierres une à une' } },
    volet: { n: 'le volet entrouvert', r: [1632, 488, 136, 242], at: [1668, 800, 'b'], look: () => D(F.ter_assunta ? 'Le volet est grand ouvert. Agata aussi, à sa manière.' : 'Une porte verte, un volet fermé aux trois quarts. Dans le quart qui reste, il y a un œil.'), talk: () => terAssunta(), on: { ter_noyau: () => terFromage(), ter_ardoise: 'ASSUN: Elle dessine bien. Elle n\'a jamais su dessiner les morts.', ter_bon: `ASSUN: Quatre cercueils. Le 22.
*wait 500
ASSUN: Le 22, j'ai fait des pâtes aux fèves. Il en a repris deux fois.`, ter_cle_direction: 'ASSUN: Je ne connais pas cette clé. Vous la remettrez à sa place, quand vous aurez fini de ne pas l\'avoir trouvée.', ter_carton: 'ASSUN: C\'est pour cela qu\'il avait fait repasser son habit. Et puis il a eu peur, et il a pris le train dans l\'autre sens.', '*': 'ASSUN: Je n\'ai besoin de rien. Merci. Reprenez-le vite.' }, pensee: { talk: 'Parler au volet > Reparler au volet', look: 'Croiser le regard derrière le volet' } },
    temple: { n: 'le temple sur la colline', r: [1637, 92, 176, 88], look: tour('Un temple dorique, tout seul sur la colline d\'en face. Vingt-cinq siècles, et pas un visiteur.', 'Il y a du vert, là-haut, et une ligne rose. La fumée du soufre ne va pas jusque-là.') },
    terril: { n: 'le terril', r: [1822, 400, 184, 240], look: 'Un siècle de soufre, moins le soufre. Rien ne pousse à moins d\'un quart de lieue, à part ce bougainvillier, qui doit avoir des relations.' },
    galerie: { n: 'la vieille galerie', r: [2012, 477, 165, 158], at: [2100, 724, 'b'], look: tour('L\'ancienne entrée. C\'est par là que passaient les carusi, les enfants porteurs. Sept ans, huit ans. Vingt-cinq kilos sur le dos pour les petits, soixante-dix pour les grands. Et l\'escalier.', 'Le père touchait une avance. L\'enfant la remboursait en portant. On appelait ça le « secours mort ». Je n\'invente pas le nom.', 'En 1893, les mineurs ont demandé qu\'on n\'embauche plus avant quatorze ans. On leur a répondu que l\'idée était généreuse.'), use: 'Noyée à dix pas de l\'entrée. On a arrêté la pompe en même temps que le reste.', pensee: { use: 'Entrer dans la vieille galerie', look: 'Regarder l\'ancienne entrée > Compter les marches > Me souvenir de Grotte' } },
    puits: { n: 'le chevalement du puits', r: [2290, 22, 360, 460], look: 'Le puits numéro trois. La roue ne tourne pas. Dans un pays de mines, une roue arrêtée, tout le monde la regarde et personne n\'en parle.' },
    chemin: { n: 'le chemin du carreau', r: [2190, 585, 330, 110], at: [2360, 722, 'b'], exit: 'ter_carreau', look: 'Le chemin de la mine. Les ornières sont fraîches. Pour un lieu en deuil, on y roule beaucoup.', pensee: 'Aller au carreau de la mine|Lire les ornières' },
    hangar: { n: 'le hangar', r: [2542, 500, 158, 176], at: [2600, 722, 'b'], look: 'Une remise à outils, noire comme un four. Quelqu\'un y tape un air, tout bas. Du fer, du bois, un seau.', use: () => terHangar(), on: { ter_ardoise: 'Entrer là-dedans avec l\'ardoise ? Elle est cachée. Le principe, c\'est qu\'on ne la trouve pas.' }, pensee: { use: 'Frapper trois coups au hangar > Répondre encore', look: 'Écouter le hangar' } },
    figuier: { n: 'les figuiers de Barbarie', r: [2704, 538, 154, 150], look: 'Des figues de Barbarie. Trente épines par bouchée. Il faut avoir très faim ou très envie d\'avoir raison.' },
  },
});
async function terLeilaVillage() {
  await tree('ter_lei1', [
    { q: 'Tu crois que l\'enfant se trompe ?', a: `LEI: Un enfant se trompe sur les mains, sur les oreilles, sur la taille du chien. Pas là-dessus.
LEI: Laisse-lui un endroit où répondre. Pas toi planté devant elle, avec ton chapeau. Un endroit.
LEI: La fontaine, par exemple. Tout le monde y passe, personne n'y habite.` },
    { q: 'Tu as déjà vu un village se taire comme ça ?', a: `LEI: Avril 38, à Tunis. J'étais venue voir ma mère. Le lendemain des tirs, sa rue s'est tue. D'un seul coup, du bas jusqu'en haut.
Quelqu'un avait donné la consigne ?
LEI: Personne. On avait tous vu la même chose, et chacun attendait que l'autre l'ait vue aussi.
*wait 300
LEI: C'est long, une rue qui attend.` },
    { q: 'Les quatre voix du train, ce sont eux ?', a: `LEI: Quatre voix, quatre avis de deuil. Oui.
Sur le mur, la direction dit qu'ils sont morts. Sur les disques, ils le disent eux-mêmes.
LEI: Les affiches, c'était pour juin. Les disques, c'est pour demain soir.
*wait 400
LEI: On ne fait pas répéter une nouvelle quand tout le monde la croit. Quelqu'un, ici, a cessé d'y croire.` },
    { q: 'Tu veux que je porte le poste ?', a: `LEI: Onze kilos. Tu as lâché une momie dans un escalier, à Louxor.
Qui t'a raconté ça ?
LEI: Toi. Cette nuit. En dormant.` },
    { q: 'Faisons le tour.', end: 1 },
  ]);
}
async function terGrimper() {
  F.ter_dir = 1; gagne('ter_olivier', 5); await D(`*pose mur_haut
J'ai fait ça à douze ans, chez un voisin, pour des prunes.
*sfx bois
*wait 300
La branche se plaint. Moi aussi. Nous arrivons à un accord.
*noir
*sfx bois
*wait 300
*sfx coup
*shake 8
Le volet était seulement poussé. Le parquet, lui, était plus bas que prévu. L'escalier aussi.
*sfx coup
*wait 180
*sfx coup
*wait 180
*sfx coup
*wait 350`); await go('ter_bureau', 'volet');
}
async function terHangar() {
  if (F.ter_besoin && F.ter_rature && !F.ter_courroieprise) { F.ter_courroiela = 1; return D(`Je frappe trois coups. Puis je demande, à la pierre, si par hasard elle n'aurait pas vu une courroie.
*wait 500
*sfx bois
Quelque chose glisse sur le sol, jusqu'au seuil. Du cuir.`); }
  const deja = F.ter_air; F.ter_air = 1; await D(deja ? `*sfx bois
*sfx metal
Le même air. Il s'arrête toujours au même endroit, comme une phrase dont on attend la fin.` : `Je frappe trois coups contre le montant.
*sfx bois
*wait 500
*sfx bois
Trois coups me répondent. Puis l'air reprend. Du fer, du bois, un seau. Sept notes.
Et il s'arrête. Ça ne sonne pas comme une fin. On dirait quelqu'un qui tient une porte et qui attend.
*pts ter_air 5`);
}
/* l'ardoise sur la fontaine : on dessine, on tourne le dos, elle répond */
async function terCraie() {
  if (!F.ter_tableau) { F.ter_tableau = 1; await D(`*sfx papier
Je pose l'ardoise sur le bord de la fontaine, avec la craie. Et maintenant, qu'est-ce qu'on dit à quelqu'un qui ne parle pas ?`); }
  await tree('ter_craie', [
    { q: 'Dessiner une oreille.', mute: 1, a: `Une oreille. Pour dire que j'écoute. Je tourne le dos et je compte jusqu'à vingt.
*face f
*wait 600
*sfx papier
À douze, la craie grince derrière moi. Puis des pieds nus, qui repartent.
Elle a ajouté une bouche à côté de l'oreille. Et elle a barré la bouche.
Compris. Il y a des matins où je signerais.` },
    { q: 'Dessiner un homme en gris, et le barrer.', mute: 1, a: `Un bonhomme carré, avec des bottes. Je le raye trois fois, pour éviter les malentendus.
*face f
*wait 600
*sfx papier
Elle l'a rayé aussi. Dix-sept fois. J'ai compté.
Et à côté, elle a dessiné un oiseau qui sort de la montagne. Pas du côté du puits. De l'autre. Il a une fleur dans le bec.
*set ter_rature
Un oiseau ne creuse pas. S'il est sorti par là, c'est qu'il y a un trou.
*pts ter_rature 10` },
    { q: 'Dessiner un chat, pour être aimable.', mute: 1, a: `*face f
*wait 600
*sfx papier
Elle a corrigé les oreilles, ajouté les moustaches, et mis une note en bas. Quatre sur dix.
J'ai connu des jurys de thèse plus indulgents.` },
    { q: 'Dessiner une courroie de ventilateur.', mute: 1, if: () => F.ter_besoin && !F.ter_courroieprise && !F.ter_courroiela, keep: 1, a: () => D(F.ter_rature ? `Une roue, une autre roue, et une bande qui passe autour.
*face f
*wait 600
*sfx papier
Elle a dessiné une fourchette à côté. Elle croit que c'est une saucisse.
J'ajoute de la fumée, un moteur, et Leïla. Elle comprend grâce à Leïla.
*set ter_courroiela
*sfx bois
Trois coups, du côté du hangar. Quelqu'un vient de poser quelque chose sur le seuil.` : `Une roue, une autre roue, une bande autour.
*face f
*wait 600
Rien. Pas un bruit. Elle ne sait pas encore pour qui je travaille. Il faudrait commencer par là.`) },
    { q: 'Dessiner quatre bonshommes et un point d\'interrogation.', mute: 1, if: () => F.ter_vivants && !F.ter_code, a: () => terDico() },
    { q: 'Reprendre l\'ardoise.', mute: 1, end: 1 },
  ]);
}
const terDico = () => D(`Quatre bonshommes debout, et un point d'interrogation. Pour dire : je te crois, et maintenant ?
*face f
*wait 900
*sfx papier
J'ai eu le temps de compter jusqu'à deux cents. Quand je me retourne, il n'y a plus de montagne. Il y a un dictionnaire.
Un coup de fer, et un homme debout. Un coup de bois, et un homme couché. Le vent, l'arbre, le feu, l'eau : chacun a ses coups.
*set ter_code
La langue du fond. Les mineurs s'en servent quand les lampes sont mortes. Elle la lit couramment. Personne n'avait pensé à le lui demander.
*pts ter_code 10`);
async function terArdoiseAgata() {
  if (F.ter_nunzia) return;
  await D(`*pose reach
ASSUN: Cette ardoise... C'est celle de Nunzia, ma fille. La ficelle, c'est un lacet de son père.
*set ter_nunzia`);
}
async function terAssunta() {
  if (F.ter_equ && !F.ter_femmes) return terAppel();
  if (!F.ter_a1) { F.ter_a1 = 1; await D(`ASSUN: Il n'y a personne.
C'est ce que je vois. Bonjour, personne.
ASSUN: Je ne vous ai pas vus. Ni vous, ni la dame. Et je ne vous demande pas si vous avez soif, la fontaine est devant vous.`); }
  await terArdoiseAgata();
  await tree('ter_ass', [
    { q: 'Pourquoi l\'enfant ne parle-t-elle pas ?', a: `ASSUN: Elle s'habille avec les affaires de son père.
ASSUN: Avant, elle parlait tellement que les voisins nous l'empruntaient pour les veillées. Depuis la Saint-Jean, plus un mot. Elle tape.
Elle tape quoi ?
ASSUN: Leur air. Vanni le tapait sur son seau, en rentrant. Elle répondait sur la casserole. La dernière note, c'était lui. Toujours.
ASSUN: Alors elle s'arrête juste avant.
*set ter_air` },
    { q: 'Que s\'est-il passé, à la Saint-Jean ?', a: `ASSUN: Ils étaient quatre, à l'équipe du matin. Vanni. Sarino. Peppe. Et le petit frère de Vanni, Melo, qui a vingt ans.
ASSUN: La montagne est descendue. C'est ce que dit le papier.
ASSUN: On nous a rendu quatre cercueils, déjà cloués. Interdit d'ouvrir. J'ai porté le mien avec mes frères. J'ai porté des sacs de farine plus lourds.
Vous l'avez dit à quelqu'un ?
ASSUN: Je le dis à un étranger, par la fente d'un volet. C'est un début.` },
    { q: 'Pourquoi tout le monde se tait ?', a: `ASSUN: Personne ne se tait. Nous n'avons rien à dire, tous ensemble.
*wait 500
ASSUN: La nuit, ça tape. Sous le village. Moi, je l'entends.
ASSUN: Ma voisine a les yeux rouges, et elle ne me dit rien non plus. Alors je me dis que je deviens folle, et que c'est à moi de le cacher.` },
    { q: 'Comment entre-t-on à la direction ?', if: () => !F.ter_dir && !F.ter_clevue, a: `ASSUN: On n'entre pas. Le cavaliere Lo Monaco est parti vendredi matin, avec trois valises. Pour se reposer. On ne savait pas qu'il s'était fatigué.
ASSUN: Moi, j'y fais le ménage. Et je ne vous dirai jamais que je range la clé derrière la seule pierre sèche de l'abreuvoir.
Je ne vous l'ai pas demandé.
ASSUN: C'est bien pour ça que je ne vous l'ai pas dit.
*set ter_vendredi` },
    { q: 'Votre directeur, il est loin ?', if: () => (F.ter_dir || F.ter_clevue) && !F.ter_vendredi, a: `ASSUN: Il est parti vendredi matin, avec trois valises. Pour se reposer. On ne savait pas qu'il s'était fatigué.
*set ter_vendredi` },
    { q: 'Il y a des lauriers-roses, par ici ?', if: () => F.ter_vuoiseau, a: `ASSUN: Ici ? La fumée tue même les orties. Il n'y en a qu'au vieux temple, de l'autre côté de la colline.
ASSUN: Pourquoi ?
À cause d'un chardonneret. Il en avait une fleur dans le bec.
*wait 400
ASSUN: Une plume blanche, à la queue ?
Oui.
ASSUN: Il est à Vanni. Il l'emmenait au fond, dans sa cage. Ce matin-là aussi.
*set ter_oiseauturi
Un oiseau descend dans une mine, la mine se ferme, et l'oiseau boit à la fontaine. Je n'en dis pas plus. Elle non plus. Mais nous comptons tous les deux.
*pts ter_oiseauturi 5` },
    { q: 'Il me faudrait un peu d\'huile.', if: () => F.ter_besoin && !F.ter_huileprise, a: `ASSUN: Pour la salade ?
Pour un ventilateur.
*wait 500
ASSUN: On l'entendait d'ici. Jour et nuit, comme quelqu'un qui dort dans la pièce à côté. Vendredi, il s'est arrêté. Je n'ai plus fermé l'œil.
*set ter_huileprise
*give ter_huile
ASSUN: C'est la bonne. Celle de ma mère. Vous direz au ventilateur qu'il a de la chance.` },
    { q: 'Merci, personne.', end: 1, s: 'Merci, personne.' },
  ]);
}
async function terFromage() {
  if (F.ter_assunta) return D('ASSUN: Gardez-le. Montrez-le à Rocco. Je veux qu\'il le voie.');
  await terArdoiseAgata();
  F.ter_vivants = 1; await D(`*pose reach
Je déplie mon mouchoir devant la fente.
ASSUN: Un noyau. Une croûte.
ASSUN: C'est mon pecorino. Le poivre, je le mets entier. Les autres l'écrasent.
Ça vient d'une cage à oiseau, pendue au carreau.
*wait 500
ASSUN: Tous les soirs, Rocco passe me demander du pain et du fromage. Pour ses poules.
Et alors ?
ASSUN: Rocco n'a pas de poules.
*wait 700
*sfx bois
*set ter_assunta
Le volet s'ouvre en grand. Elle est plus jeune que sa voix. Elle porte du noir depuis vingt-deux jours, et il est déjà usé aux coudes.
ASSUN: Dites-le. Moi, je n'ai pas le droit de me tromper.
On ne remonte pas quatre cages d'un puits où quatre hommes sont morts écrasés. Et on ne les remplit pas de fromage pour des morts.
ASSUN: Ne le dites pas à la petite. Pas avant d'être sûr.
C'est elle qui me l'a dit. Ce matin, à six heures.
*sfx bois
Derrière Agata, au-dessus, un autre volet s'ouvre. Puis un autre, en face. Personne ne parle. Mais ça s'ouvre.
*pts ter_assunta 15`);
}
async function terAppel() {
  await D(`Il faudrait que vous veniez au puits. Pas seule.
ASSUN: Je n'ai rien entendu, la nuit.
Je sais. Votre voisine non plus.
*wait 700
*sfx porte
*noir
*sfx porte
*set ter_sortie
*wait 400
*gros 960 500 2.6 1
*jour
Elle sort. Elle traverse la rue. Elle frappe trois coups à la porte d'en face, et elle attend, très droite.
*sfx bois
*wait 260
*sfx bois
*wait 260
*sfx bois
*wait 400
ASSUN: Concetta. Moi aussi, je les entends.
*wait 800
*sfx porte
*wait 600
*noir
*sfx porte
*large 1
*set ter_rue
*place 1720 900 l
*jour
Une porte s'ouvre. Puis celle d'à côté. Personne ne crie. Elles descendent la rue, et la rue se remplit derrière elles, en noir, sans un mot.
La dernière referme sa porte, revient sur ses pas, et la laisse ouverte.
ASSUN: Professeur, vos chaussures font un bruit de gendarme. Marchez derrière.
*noir`);
  F.ter_femmes = 1; await go('ter_carreau', 'def'); await terFemmes();
}

/* ================= LE BUREAU ================= */
R('ter_bureau', {
  ch: 15, bgs: ['pr_combine', 'pr_combine_doigts', 'pr_ter_telsans'], name: 'La direction', bg: 'bg_ter_bureau', amb: 'hotel', music: 'mystere', sc: [745, 527, 1055, 755],
  walk: [[235, 748], [400, 748], [440, 790], [640, 786], [1290, 786], [1420, 782], [1515, 745], [1880, 752], [1900, 1000], [1880, 1055], [60, 1055], [40, 930], [150, 800]],
  obs: [],
  fg: [{ z: 780, p: [[424, 515], [455, 504], [500, 508], [532, 556], [560, 580], [620, 580], [650, 600], [652, 700], [645, 755], [626, 755], [622, 702], [580, 705], [576, 774], [560, 774], [552, 702], [512, 700], [508, 745], [498, 745], [496, 700], [474, 700], [462, 763], [450, 763], [456, 690], [440, 560]] }],
  entry: { def: [260, 960, 'r'], ter_village: [260, 960, 'r'], volet: [170, 950, 'r'] },   // il sort de l'escalier, côté porte
  first: `Du cuir, de l'acajou, du silence. Dehors, on respire du soufre. Ici, on a même pensé à mettre un rideau.
Le directeur s'est réservé la seule pièce du village d'où l'on voit la mine sans la sentir.`,
  props: {
    journal: { img: 'pr_journal', x: 760, y: 545, h: 40, n: 'le journal du jour', if: () => !connait('ter_journal'), at: [760, 812, 'b'], look: 'Le journal de ce matin. Le directeur est parti vendredi, mais son abonnement continue. Personne n\'a jamais réussi à l\'arrêter.', take: async () => { if (await trouve('ter_journal')) await D('Un pays qui expulse, un meeting pour la paix, un cycliste qui se repose. Et des gens qui parient sur la date. J\'en connais un qui la vend.'); }, pensee: 'Prendre le journal du jour|Lire les titres' },
    telephone: { get img() { return auTel('telephone') ? 'pr_ter_telsans' : 'pr_ter_telephone'; }, fil: [34, 18], x: 690, y: 540, h: 62, n: 'le téléphone', at: [690, 812, 'b'], look: 'Le seul téléphone de Pietrasorda. Il sert à commander des cigares et à ne pas appeler de médecin.', use: tour(`*walk 850 812 l
*decroche telephone
*sfx declic
TEL: Centrale de Caltanissetta. Encore la villa, cavaliere ?
Hum. Oui. La villa.
*wait 300
TEL: Allô ? Ici la cuisine ! Si c'est pour me réclamer cent choux de plus, c'est non ! J'ai deux mains et un four qui penche !
C'est pour quelle heure, déjà ?
TEL: Onze heures du soir ! Et dites à vos messieurs masqués qu'on n'entre pas dans une cuisine avec une cape !
*sfx declic
*raccroche
Des messieurs masqués et des choux à la crème. La journée sera longue, mais la soirée s'annonce habillée.
*set ter_tel
*pts ter_tel 5`, `*walk 850 812 l
*decroche telephone
*sfx declic
TEL: La villa ne répond plus, cavaliere. J'entends seulement quelqu'un qui casse des œufs avec colère.
*raccroche`), pensee: { use: 'Décrocher le téléphone > Rappeler la villa', look: 'Regarder le téléphone' } },
  },
  hs: {
    coffre: { n: 'le coffre-fort', if: () => HEADLESS || !(G.fadeA > .9),   /* pas pendant le noir de l'arrivée : le moteur croirait qu'Indy en sort, et le refermerait derrière lui */
      r: [20, 200, 335, 540], at: [300, 762, 'l'], look: () => D(F.ter_coffre ? 'Vide. Il ne reste que l\'odeur du papier neuf.' : 'Un coffre de la taille d\'un confessionnal. Le grand volant impressionne les visiteurs. C\'est la petite serrure, en dessous, qui travaille.'), open: () => terCoffre(), on: { ter_cle_coffre: () => terCoffre(), ter_cle_direction: 'Trop grosse. Les vrais secrets ont de petites serrures.', fouet: 'Le coffre pèse deux tonnes. Il ne s\'en apercevrait pas.' }, pensee: { open: 'Ouvrir le coffre > Vérifier qu\'il est bien vide', look: 'Étudier le coffre' } },
    tableau: { n: 'le grand tableau', r: [400, 0, 750, 398], look: tour('Une coupe de la montagne, à l\'huile. Un filon d\'or en forme d\'arbre, et trois galeries, si petites qu\'il faut le nez dessus. Il n\'y a jamais eu d\'or à Pietrasorda. Le peintre était payé au compliment.', 'Tout en bas, un trait de crayon qui n\'est pas du peintre. Une quatrième galerie. Elle va jusqu\'à une petite croix, et la croix a été gommée.'), pensee: 'Regarder le tableau > Regarder le bas du tableau' },
    sanglier: { n: 'le sanglier', r: [1200, 50, 215, 262], at: [1390, 800, 'b'], look: tour('Un sanglier. Il a l\'air surpris, comme tous ceux qu\'on a invités au mur sans leur demander.', 'Une défense est jaune, l\'autre est polie par des doigts. Personne ne caresse un sanglier par affection.'), take: () => F.ter_gueule ? D('Il n\'a plus rien à me dire. Moi non plus. Quittons-nous bons amis.') : D(`*set ter_gueule
*pose mur_haut
Je monte sur le fauteuil des visiteurs. La main dans la gueule d'un sanglier : j'ai eu des entretiens d'embauche plus rassurants.
*sfx metal
*give ter_cle_coffre
Une petite clé, accrochée à une molaire. Tous les directeurs cachent leur clé dans l'animal qu'ils n'ont pas tué eux-mêmes.
*pts ter_gueule 10`), pensee: { take: 'Glisser la main dans la gueule > Vérifier l\'autre molaire', look: 'Dévisager le sanglier > Regarder ses défenses' } },
    livres: { n: 'les livres', r: [440, 415, 225, 76], at: [470, 800, 'b'], look: 'Le code minier de 1927, un traité de savoir-vivre, et dix faux dos de cuir. Derrière les faux dos, du cognac.', take: tour(`*sfx papier
Le registre des dépenses. Des centaines de factures : bougies, dynamite, cigares. Aucune ne mentionne un salaire.
Il doit exister un autre livre, pour les détails.`, 'Au 14 juillet : « Villa Malaspada, disques vierges, seize caisses, étiquetées conserves de tomates. » La mine sert de boîte aux lettres. Voilà pourquoi on y livrait encore.'), pensee: { take: 'Feuilleter le registre des dépenses > Lire la dernière page', look: 'Lire le dos des livres' } },
    fauteuil: { n: 'le fauteuil du directeur', r: [785, 400, 200, 122], at: [900, 812, 'b'], look: 'Un trône de cuir capitonné. Le directeur d\'une mine est celui qui s\'en tient le plus loin.', use: 'Je m\'assois. D\'ici, on voit très bien les fours, et pas du tout les gens. Le meuble est placé exprès.' },
    tiroirs: { n: 'les tiroirs du bureau', r: [640, 560, 630, 200], at: [1000, 812, 'b'], open: tour('Des pastilles pour la gorge. Onze boîtes. Il respire l\'air de ses ouvriers quatre minutes par jour, et il s\'inquiète.', '« Location de la lampe : huit lires par mois, renouvelée d\'office. Pour résilier, se présenter en personne au fond. » Je connais des clubs de lecture qui fonctionnent comme ça.', 'Un éventail, une photo de lui avec un ministre, une photo de lui sans le ministre. La seconde est plus récente.'), look: 'Un bureau large comme un billard. Tout y est rangé. Rien n\'y est écrit.', pensee: { open: 'Ouvrir un tiroir > Ouvrir le deuxième > Ouvrir le dernier', look: 'Regarder le bureau' } },
    sousmain: { n: 'le sous-main', r: [835, 515, 235, 34], at: [950, 812, 'b'], look: 'Du papier à en-tête, épais comme du drap. Et sur le buvard, à l\'envers, la même signature essayée vingt fois. « Lo Monaco. » Il s\'entraînait à être important.', take: () => F.ter_papier ? D('J\'ai ce qu\'il me faut. Le reste servira à allumer un cigare.') : D('*set ter_papier\n*give ter_entete\nTrois feuilles. J\'ai rarement tenu un aussi beau point de départ pour un mensonge.'), pensee: { take: 'Emprunter du papier à en-tête', look: 'Lire le buvard à l\'envers' } },
    plume: { n: 'la plume et l\'encrier', r: [1085, 425, 85, 116], at: [1120, 812, 'b'], look: 'Une plume d\'oie. En 1939. Il doit garder la perruque au premier étage.', use: () => terFaux(), pensee: { use: 'Écrire quelque chose de faux', look: 'Admirer la plume d\'oie' } },
    minerai: { n: 'le bloc de soufre', r: [1185, 385, 122, 106], look: 'Du soufre natif, cristallisé dans sa gangue. Une merveille. Un enfant a dû mettre une heure à le remonter, et le directeur une seconde à le poser là.' },
    visiteur: { n: 'le fauteuil des visiteurs', r: [430, 510, 215, 262], at: [600, 808, 'l'], look: 'On a raccourci les pieds de deux centimètres, pour que le visiteur se sente petit.', use: 'Je m\'assois. Je me sens surtout mal assis.' },
    fenetre: { n: 'la fenêtre', r: [1595, 0, 290, 510], at: [1700, 790, 'b'], look: tour('Les fours. On brûle du soufre pour faire fondre du soufre. La fumée part avec le vent, et le vent va chez les voisins.', 'Près du puits, un homme en gris. Il ne fait rien. C\'est même son métier.') },
    rideau: { n: 'le rideau', r: [1452, 0, 130, 690], look: 'Du velours grenat. Il sent l\'allumette, comme tout le reste. L\'argent n\'a pas d\'odeur, mais les rideaux, si.' },
    porte: { n: 'la sortie', r: [0, 770, 90, 300], at: [120, 960, 'l'], exit: 'ter_village', son: 'porte', pensee: 'Ressortir dans la rue' },
  },
});
async function terCoffre() {
  if (F.ter_coffre) return D('Trois étages de vide. Même le vide a l\'air d\'avoir coûté cher.');
  if (!has('ter_cle_coffre')) return D('Fermé à clé. Le directeur est parti sans son coffre, mais il n\'a pas laissé la clé sur la porte. Un homme aussi prudent la garde sous un œil de confiance.');
  F.ter_coffre = 1; await D(`*sfx verrou
*lose ter_cle_coffre
*sfx grille
*ouvre coffre
À l'intérieur, une seule chemise. Pour un coffre de deux tonnes, c'est maigre.
*give ter_plan_mine
Le plan de la mine. Le vrai. Celui-ci a quatre galeries.
*give ter_bon
Un bon de livraison. « Quatre cercueils de sapin, à lester. Livrés le 22 juin. »
*wait 500
L'éboulement est du 24.
*give ter_carton
Et une invitation, sur un carton qui coûte plus cher qu'une lampe de mineur. « Villa Malaspada. Ce soir, onze heures. On vendra demain. »
Le directeur avait sa place. Il a préféré mettre trois valises entre lui et ce rendez-vous.
*pts ter_coffre 15`);
}
async function terFaux() {
  if (F.ter_ordrefait) return D('J\'ai déjà signé Lo Monaco une fois aujourd\'hui. Deux fois, ça devient une carrière.');
  if (!F.ter_ruse) return D('J\'ai l\'encre et la conscience tranquille. Il me manque une raison d\'écrire.');
  if (!has('ter_entete')) return D('Il me faut du papier de la maison. Il y en a sur le sous-main.');
  const ok = await essai('faux', { titre: 'Un ordre de visite', aide: 'Cliquez chaque ligne pour changer la formule. L\'homme en gris lit mal l\'italien, mais il lit les dates.', entete: 'Direction des soufrières de Pietrasorda', signature: 'Lo Monaco', bouton: 'Signer Lo Monaco', lignes: [
    { nom: 'Objet de la visite', choix: ['Rouvrir la mine lundi', 'Constater les décès, pour l\'assurance', 'Curiosité scientifique'], bon: 1, non: 'Rouvrir ? S\'instruire ? Cet homme garde un puits fermé. Il n\'y a que l\'argent des morts qui passe les cadenas.' },
    { nom: 'Fait à Pietrasorda, le', choix: ['16 juillet', '22 juin', '13 juillet'], bon: 2, non: 'Le directeur est parti vendredi 14 au matin, avec trois valises. Et avant le 24 juin, il n\'y avait officiellement aucun mort.' },
    { nom: 'Lieu du constat', choix: ['La quatrième galerie', 'La troisième galerie', 'Partout où c\'est utile'], bon: 1, non: 'Les avis de deuil disent la troisième. Nommer la quatrième, c\'est avouer qu\'on sait.' },
    { nom: 'Personne autorisée', choix: ['L\'ingénieur L. Mansour et son porteur', 'Le docteur Jones', 'Un ami de la famille'], bon: 0, non: 'Mon nom est affiché dans toutes les gares de Sicile. Avec un mauvais dessin, mais quand même.' },
  ] });
  if (!ok) return D('Je chiffonne la feuille et je la mets dans ma poche. On ne laisse pas traîner ses brouillons chez les gens.');
  F.ter_ordrefait = 1; await D(`*sfx tampon
*lose ter_entete
*give ter_ordre
La signature penche comme sur le buvard. Même la prétention est ressemblante.
Vale a passé huit ans à fabriquer des voix. Moi, il me suffit de dix minutes et d'une plume d'oie. Je ne sais pas lequel de nous deux doit s'inquiéter.
*pts ter_ordrefait 15`);
}

/* ================= LE CARREAU ================= */
R('ter_carreau', {
  ch: 15, name: 'Le carreau de la mine', bg: 'bg_ter_carreau', bgs: ['pr_ter_ventilateur'], amb: 'vent', music: 'mine', sc: [745, 258, 1060, 445],
  walk: [[215, 800], [440, 770], [690, 748], [1130, 725], [1500, 692], [1860, 684], [2100, 690], [2400, 674], [2560, 654], [2740, 664], [2770, 690], [2720, 735], [2690, 800], [2650, 870], [2590, 905], [2550, 1000], [2500, 1052], [410, 1056], [345, 935], [235, 915], [205, 860]],
  obs: [pave(1845, 700, 2075, 726)],
  fg: [{ z: 2000, p: [[0, 545], [60, 590], [130, 600], [200, 606], [130, 650], [225, 668], [130, 680], [175, 720], [198, 775], [150, 745], [155, 820], [110, 790], [150, 840], [205, 880], [225, 920], [300, 928], [340, 965], [365, 1040], [380, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 600], [2820, 650], [2800, 700], [2765, 720], [2745, 790], [2712, 850], [2698, 878], [2640, 895], [2600, 920], [2575, 985], [2560, 1030], [2520, 1080], [2856, 1080]] }],
  entry: { def: [330, 880, 'r'], ter_village: [330, 880, 'r'] },
  first: `Le carreau. Un contremaître, un homme en gris, et quatre cages vides.
LEI: Pas un bruit. Même pas le ventilateur.
ROC: C'est fermé ! La mine est fermée, le deuil est fermé, et c'est dimanche !
Il crie fort, pour quelqu'un qui n'est qu'à dix pas. Il doit vouloir qu'on l'entende d'ailleurs.`,
  actors: {
    roc: { c: 'ROC', x: 1690, y: 756, flip: true, talk: () => terRocco(), look: tour('Rocco, le contremaître. Le village l\'évite, et il fait tout pour. Tous les quarts d\'heure, il s\'arrête et il écoute le sol.', 'De la terre fraîche aux genoux, un dimanche. Il jardine, ou il se couche par terre la nuit.'), pensee: 'Parler au contremaître > Insister|Observer le contremaître', on: { ter_noyau: () => terAveu(), ter_plan_mine: () => F.ter_rocco ? terVerrou() : D('ROC: Rangez ça. Tout de suite. Il a des yeux, lui.'), ter_bon: 'ROC: Moins haut, avec ce papier. C\'est moi qui ai signé le reçu.', ter_ardoise: `ROC: C'est la petite de Vanni.
*wait 400
ROC: Elle dessine bien. Trop bien.`, ter_huile: 'ROC: C\'est l\'huile d\'Agata. Elle vous l\'a donnée ? À moi, elle ne donne même plus le bonjour.', '*': 'ROC: Je n\'ai rien demandé.' } },
    sbi: { c: 'SBI', x: 1250, y: 800, if: () => !F.ter_sbiparti, talk: () => terGarde(), look: tour('La même vareuse que les autres, en grosse laine. Par trente-huit degrés. La discipline, c\'est de la cuisson lente.', 'Il s\'est placé exactement dans l\'ombre du chevalement. Quand l\'ombre tourne, il tourne.'), pensee: 'Tenter une conversation|Étudier l\'homme en gris', on: { ter_ordre: () => terRuse(), ter_noyau: 'SBI: Nein, danke.\nIl croit que je lui offre à manger. C\'est presque gentil.', ter_carton: 'Lui montrer qu\'on est invités chez son patron ? Gardons la surprise.', ter_bon: 'Le lui montrer, ce serait lui apprendre qu\'on sait. Je préfère qu\'il s\'ennuie.', fouet: () => D(voie('action') && F.ter_rocco ? 'Rocco secoue la tête. Il a une meilleure idée, et elle va me faire plus mal.' : 'Devant tout le monde, en plein soleil, avec trente autres à portée de téléphone ? J\'ai fait mieux. J\'ai fait pire aussi.'), '*': 'SBI: Nein.' } },
    lei: { c: 'LEI', x: 2145, y: 770, flip: true, manies: [7], talk: () => terLeilaCarreau(), look: 'Elle tourne autour du ventilateur comme un médecin autour d\'un lit.', pensee: 'Demander à Leïla ce qu\'elle en pense|La laisser examiner la machine', on: { ter_courroie: 'LEI: Sur la machine, Indy. Pas sur moi.', ter_huile: 'LEI: Sens-moi ça. On ne devrait pas faire ça à une huile pareille. Verse-la sur le palier.', '*': 'LEI: Je n\'ai que deux mains, et elles sont noires.' } },
  },
  props: {
    cages: { img: 'pr_ter_cages', x: 560, y: 800, h: 215, n: 'les quatre cages', at: [560, 838, 'b'], near: 1, look: tour(`*set ter_vucages
Quatre cages d'osier, quatre étiquettes. Vanni, Sarino, Peppe, Melo. Ici, chacun descendait avec son oiseau. Quand l'oiseau se tait, on remonte.
Les portes sont ouvertes. Vides toutes les quatre.`, 'Si ces hommes sont sous la montagne, leurs cages devraient y être aussi. Quelqu\'un les a remontées, une par une, avec soin.', 'L\'osier est éraflé sur les côtés, toujours à la même largeur. On les a fait passer par un trou trop juste. Souvent.'), take: () => F.ter_noyaupris ? D('J\'ai pris ce qu\'elles avaient à dire.') : D(`*set ter_noyaupris
*set ter_vucages
Pas une plume, pas une graine. Mais au fond de la cage de Vanni...
*give ter_noyau
Un noyau d'olive, et une croûte de fromage. Je ne suis pas spécialiste des oiseaux. Mais celui-là avait un appétit d'homme.
*pts ter_noyau 10`), pensee: { take: 'Fouiller les cages > Refouiller les cages', look: 'Examiner les cages > Me demander qui les a remontées > Regarder l\'osier' } },
    femmesg: { img: 'pr_ter_femmesg', x: 800, y: 772, h: 259, if: () => F.ter_femmes }, femmesd: { img: 'pr_ter_femmesd', x: 1758, y: 722, h: 234, if: () => F.ter_femmes }, tricot: { img: 'pr_ter_tricoteuse', x: 1398, y: 818, h: 194, if: () => F.ter_femmes },   // les femmes du village
    ventilo: { get img() { return F.ter_courroie_mis ? 'pr_ter_ventilateur' : 'pr_ter_sanscourroie'; }, x: 1960, y: 726, h: 174, n: 'le ventilateur', at: [1960, 752, 'b'], look: () => D(F.ter_ventilo ? 'Il ronfle comme un oncle après le repas. Je n\'ai jamais entendu un aussi beau bruit.' : `*set ter_besoin
Le ventilateur de la mine. L'axe est grippé, et la courroie a disparu.
LEI: Disparu, non. On l'a retirée. Regarde, les agrafes sont intactes. Il me faut une courroie large comme la main, et de l'huile.`), use: () => D(F.ter_ventilo ? 'LEI: N\'y touche pas. Il marche, donc tu n\'y touches pas.' : '*set ter_besoin\nJe pousse la roue. Elle refuse.\nLEI: Une courroie et de l\'huile, Indy. Pas de la persuasion.'), on: { ter_courroie: () => terMachine('ter_courroie'), ter_huile: () => terMachine('ter_huile'), fouet: 'Le fouet, en guise de courroie ? J\'ai tenu onze secondes, une fois, sur un moulin à café. Je n\'ai plus jamais été invité.' }, pensee: { use: 'Faire tourner la roue à la main', look: 'Examiner le ventilateur' } },
  },
  hs: {
    lampisterie: { n: 'la lampisterie', r: [436, 405, 60, 232], at: [640, 800, 'l'], look: 'La lampisterie. On y prend sa lampe le matin, on l\'y rend le soir. C\'est comme ça qu\'on sait qui n\'est pas remonté.', open: 'Fermée. Le gardien des lampes n\'a plus rien à garder.' },
    fenetre: { n: 'la fenêtre de la lampisterie', r: [250, 372, 106, 178], at: [330, 840, 'b'], near: 1, look: 'Quarante crochets numérotés, trente-six lampes. À côté des quatre crochets vides, à la craie, le prix des lampes perdues. Retenu sur la dernière paie. Avec le total.' },
    fours: { n: 'les fours', p: [[616, 340], [700, 311], [1155, 311], [1155, 530], [616, 530]], look: tour('On met le minerai, on allume, on attend. Un quart du soufre brûle pour faire fondre le reste. La direction appelle ça le rendement. Les arbres avaient un autre mot.', 'Ils fument encore. Un four à soufre ne s\'arrête pas pour un deuil. Il ne s\'arrête pas non plus pour un dimanche.') },
    bacs: { n: 'les bacs de soufre', r: [700, 545, 420, 150], look: 'Le soufre refroidit en pains jaunes, comme du beurre. Il partira en allumettes, en engrais, en poudre à canon. Cette année, surtout en poudre.' },
    puits: { n: 'le puits numéro trois', p: [[1140, 660], [1290, 22], [1440, 22], [1587, 660]], at: [1420, 735, 'b'], look: () => D(F.ter_sbiparti ? 'Le puits est libre. Il en sort un air tiède qui sent l\'allumette.' : 'Une grille, une chaîne, un cadenas neuf. Et la clé du cadenas dans la poche d\'un homme en gris.'), use: () => F.ter_rocco && has('ter_plan_mine') ? terVerrou() : D(F.ter_sbiparti ? 'Pas sans Rocco au treuil.' : `SBI: Halt. Niemand geht runter.
« Personne ne descend. » Il l'a dit sans méchanceté, comme on donne l'heure.`), on: { fouet: 'Par-dessus la grille, devant lui ? Il compterait les tours.' }, pensee: { use: 'M\'approcher du puits > Essayer encore d\'approcher', look: 'Regarder le cadenas' } },
    treuil: { n: 'le treuil', r: [1700, 405, 150, 135], at: [1800, 716, 'b'], look: 'Le treuil du puits. Le câble est graissé de frais. Pour une mine fermée depuis trois semaines, on l\'aime beaucoup.', use: () => D('ROC: On ne touche pas à mon treuil !\nIl l\'a dit trop vite. Un homme qui protège une machine arrêtée protège autre chose.') },
    etna: { n: 'l\'Etna', r: [1660, 20, 300, 220], look: tour('L\'Etna, à vingt lieues. La seule cheminée du pays qui ne paie pas d\'impôts.', 'Il fume par bouffées. Une bouffée, un temps, une bouffée. On dirait qu\'il respire. J\'aurais préféré ne pas le remarquer.') },
    perche: { n: 'le village perché', r: [1985, 85, 305, 130], look: 'En Sicile, on construit en haut pour voir venir les ennuis. On les voit très bien. Ils viennent quand même.' },
    wagonnet: { n: 'le wagonnet', r: [2104, 483, 249, 168], at: [2300, 706, 'b'], look: 'Un wagonnet plein. Personne ne l\'a vidé depuis le 24 juin. Les choses non plus n\'ont pas été prévenues.', push: 'Une tonne de soufre. Je le salue, et je n\'insiste pas.' },
    haute: { n: 'la galerie haute', r: [2520, 300, 270, 310], at: [2640, 690, 'b'], look: 'La galerie du premier niveau. Épuisée depuis vingt ans. On y range les étais, les rats et les promesses.', use: 'Elle finit à trente mètres, sur un mur et un crucifix. Les mineurs descendaient plus bas.' },
    filons: { n: 'les filons', p: [[2360, 60], [2480, 120], [2500, 470], [2370, 470]], look: 'Du soufre à fleur de roche. C\'est beau, vu d\'ici. Dans les poumons, la poussière porte un autre nom. La moitié du village tousse comme on dit bonjour.' },
    agave: { n: 'l\'agave', r: [0, 545, 200, 170], look: 'Un agave. Il fleurit une seule fois, puis il meurt. C\'est le seul, ici, à choisir sa date.' },
    village: { n: 'le chemin du village', r: [0, 720, 215, 190], at: [235, 860, 'l'], exit: 'ter_village', pensee: 'Retourner au village' },
  },
});
async function terLeilaCarreau() {
  await tree('ter_lei2', [
    { q: 'Que dit ce ventilateur ?', if: () => !F.ter_ventilo, a: `LEI: Qu'il allait très bien, et qu'on l'a fait taire. L'axe est grippé, la courroie a été retirée. Proprement. Sans un coup de couteau.
*set ter_besoin
LEI: Trouve-moi une courroie large comme la main, et un peu d'huile. Je fais le reste.
Et pourquoi remettre de l'air dans une mine vide ?
LEI: Quand une mine est vide, on revend la machine au poids. On ne cache pas la courroie.` },
    { q: 'Tu parles allemand, maintenant ?', a: `LEI: J'écoute leur radio toutes les nuits depuis six ans. À force, j'ai l'accent du bulletin météo.
Et qu'est-ce qu'il annonce ?
LEI: Du beau temps. Ça m'inquiète depuis six ans aussi.` },
    { q: 'Le contremaître nous cache quelque chose.', if: () => !F.ter_rocco, a: `LEI: Il a envie de parler. Regarde sa bouche : il commence une phrase, il jette un œil au monsieur en gris, et il avale.
LEI: Dans ce silence, on entendrait une mouche signer son nom. Donne-lui du bruit.` },
    { q: 'Je te laisse avec ton malade.', end: 1 },
  ]);
}
async function terGarde() {
  await tree('ter_sbi', [
    { q: 'Vous travaillez à la mine ?', a: `SBI: Ich bewache.
Vous gardez quoi ?
*wait 300
SBI: Den Schatten.
« L'ombre. » Il est sincère. Il ne la quitte pas d'une semelle.` },
    { q: 'Personne ne descend, donc.', a: `SBI: Niemand geht runter. Befehl.
Et si quelqu'un remonte ?
*wait 600
*geste SBI 5
SBI: Dafür habe ich keinen Befehl.
Il n'a pas d'ordre pour ça. Il y réfléchit encore. J'ai peut-être abîmé quelque chose.` },
    { q: 'Vous venez d\'où ?', a: `SBI: Cottbus. Da ist es kühler.
Il y fait plus frais. C'est la première phrase personnelle qu'il prononce depuis vendredi. Ça lui fait drôle, à lui aussi.` },
    { q: 'Bonne garde.', end: 1 },
  ]);
}
async function terMachine(o) {
  F.ter_besoin = 1; lose(o); F[o + '_mis'] = 1; if (!(F.ter_courroie_mis && F.ter_huile_mis)) return D(o === 'ter_huile' ? '*sfx goutte\nLEI: Doucement. Là, dans le palier. Voilà. Elle tourne à la main, maintenant. Il ne manque que la courroie.' : '*sfx mecanisme\nLEI: Parfaite. Même largeur, mêmes agrafes. C\'est la sienne. Il manque encore de l\'huile, l\'axe est soudé par la rouille.');
  F.ter_ventilo = 1; await D(`LEI: Recule. Tu es dans ma lumière.
*walk 1800 800 r
*sfx mecanisme
*bouge ventilo 3 0 80
*bouge ventilo -2 0 80
*sfx moteur
*poussiere 1870 620
*bouge ventilo 3 0 70
*bouge ventilo -2 0 70
*bouge ventilo 2 0 70
*bouge ventilo 0 0 70
*shake 6
Le ventilateur tousse, crache un nid de guêpes, et se met à ronfler.
SBI: Was machen Sie da?
LEI: Wartung.
« Entretien. » Il hoche la tête et retourne à son ombre. Il y a des gens qu'un seul mot rassure, pourvu qu'il soit dans leur langue.
*wait 500
*sfx metal
*wait 260
*sfx metal
*wait 260
*sfx metal
LEI: Dans la gaine. Tu as entendu ?
Trois coups. Très loin, très bas.
LEI: Une tôle qui travaille ne compte pas jusqu'à trois.
Rocco a entendu aussi. Il regarde son treuil avec une attention que le treuil ne mérite pas.
*pts ter_ventilo 15`);
}
async function terRocco() {
  if (F.ter_rocco) return has('ter_plan_mine') ? terVerrou() : D(`ROC: Le plan, professeur. Le vrai. Il est dans le coffre du cavaliere. Sans lui, je vous descends dans un trou, et je vous y laisse.
Vous n'avez pas la clé du coffre ?
ROC: Il disait que la clé était « entre de bonnes dents ». Je n'ai jamais su s'il plaisantait.`);
  if (F.ter_ventilo && has('ter_noyau')) return terAveu();
  if (F.ter_ventilo && !F.ter_r1) { F.ter_r1 = 1; await D(`ROC: Vous avez remis l'air.
*wait 400
ROC: Vous ne savez pas ce que vous avez fait.
Expliquez-moi.
ROC: Montrez-moi d'abord ce que vous avez compris. Je ne parle pas aux gens qui devinent.`); }
  await tree('ter_roc', [
    { q: 'Quatre hommes sont morts ici.', a: `ROC: C'est affiché. Quand c'est affiché, c'est vrai.
L'homme en gris regarde ailleurs avec beaucoup d'attention.` },
    { q: 'Qui a remonté leurs cages ?', if: () => F.ter_vucages, a: `*geste ROC 5
ROC: Le vent.
Il a refait les nœuds ?
ROC: C'est un vent de Sicile. Il est adroit.` },
    { q: 'Il paraît que vous élevez des poules.', if: () => F.ter_assunta, a: `ROC: Moins fort.
Elles vont bien ?
*wait 500
ROC: Elles n'ont rien mangé depuis vendredi.` },
    { q: 'Vous écoutez quoi, quand vous regardez vos pieds ?', a: `ROC: Mes pieds.
Et qu'est-ce qu'ils disent ?
ROC: Je n'ai jamais appris leur langue. On ne l'apprend pas aux contremaîtres.` },
    { q: 'On ne peut pas parler ailleurs ?', if: () => !F.ter_ventilo, a: `ROC: Ailleurs, on me suit. Ici, on m'entend. Depuis que ce ventilateur s'est tu, on entendrait un homme changer d'avis.
Il a presque souri. Il voudrait du bruit, et il n'a pas le droit d'en faire.` },
    { q: 'Bon dimanche, contremaître.', end: 1 },
  ]);
}
async function terAveu() {
  if (F.ter_rocco) return D('ROC: Rangez ça. Vous allez me redonner faim pour eux.');
  if (!F.ter_ventilo) return D(`*geste ROC 5
Il a vu la croûte. Il devient de la couleur de ses fours.
ROC: Pas ici. Pas dans ce silence.
*wait 300
ROC: C'EST FERMÉ, J'AI DIT !
Il lui faudrait du bruit. Un gros bruit régulier, de ceux auxquels on ne fait plus attention.`);
  F.ter_rocco = 1; F.ter_vivants = 1; music('emotion'); await D(`*pose reach
ROC: Regardez le treuil. Montrez-moi un boulon. Et parlez au boulon.
Je montre un boulon.
ROC: Le 21 juin, ils ont cassé un mur, à la quatrième. Derrière, il y avait une salle, avec un trône. Et le mur s'est mis à chanter.
ROC: Le cavaliere a écrit à quelqu'un. Le lendemain, des hommes en gris sont venus, avec de l'argent et une date. « Vous aurez un accident pour la Saint-Jean. »
Et c'est à vous qu'on a donné l'ordre.
ROC: Fermer la galerie. Avec l'équipe dedans. Les cercueils étaient déjà dans la cour.
*wait 700
ROC: Alors j'ai fait un accident. Un beau. J'ai mis la charge vingt mètres trop loin, et j'ai pleuré devant tout le monde. La nuit, je leur descends du pain par le trou d'aération. Dans les cages. Elles passent juste.
Vingt-deux jours.
ROC: J'attendais que les autres s'en aillent. Ils ne s'en vont pas. Vendredi, ils ont coupé l'air et mis celui-là sur le puits. Deux nuits que je n'ai rien pu descendre.
*wait 400
ROC: Agata ne me salue plus. C'est bien. Si elle me saluait, ils comprendraient.
*geste ROC 3
ROC: Un treuil, ça se graisse le dimanche, monsieur !
L'homme en gris a bâillé. Continuez.
*pts ter_rocco 15`); music('mine');
  await D(has('ter_plan_mine') ? `ROC: Je peux vous descendre. Mais il me faut le vrai plan. Il est dans le coffre du...
Celui-ci ?
*wait 400
ROC: Vous auriez fait un très mauvais directeur.` : `ROC: Je peux vous descendre. Mais pas à l'aveugle. Il me faut le vrai plan. Il est dans le coffre du cavaliere, et la clé est « entre de bonnes dents ». C'est ce qu'il dit toujours.`);
}

/* ---------- le verrou : descendre au puits, une façon par voie ---------- */
async function terVerrou() {
  if (voie('ruse')) return F.ter_ordrefait ? (has('ter_ordre') ? D('ROC: Donnez-lui votre papier. Moi, je vais protester. Je proteste très bien.') : null) : terRuse1();
  if (voie('equipe')) return terEquipe1(); return terAction();
}
/* ruse : un ordre écrit, une ingénieure, un porteur */
async function terRuse1() {
  if (F.ter_ruse) return D('ROC: Du papier de la direction, l\'encre du cavaliere, et une date où il était encore là. Il est parti vendredi. Et pas un mot de la quatrième : sur leurs papiers, elle n\'existe pas.');
  F.ter_ruse = 1; await D(`ROC: Vous avez le plan. Moi, j'ai le treuil. Et lui, il a le cadenas.
LEI: Il obéit à quoi, ce garçon ?
ROC: Au papier. Avant-hier, il a laissé passer le curé sur présentation d'un certificat de baptême. C'était le mien.
LEI: Alors il lui faut un ordre de visite. Signé du directeur, pour un ingénieur du Corps des mines.
Je n'ai pas une tête d'ingénieur.
LEI: Toi, non.
*wait 300
ROC: Attention à la date. Le cavaliere a filé vendredi matin. Et attention à la galerie. Sur leurs papiers, la quatrième n'existe pas.`);
}
async function terRuse() {
  if (!F.ter_rocco) return D('Pas avant d\'avoir quelqu\'un au treuil.');
  await D(`*pose reach
SBI: Was ist das?
LEI: Inspection. Corps des mines. Vous tenez la feuille à l'envers.
Il la retourne. Elle était à l'endroit. Il ne le saura jamais.
SBI: Wo ist der Ingenieur?
Il demande où est l'ingénieur.
LEI: C'est moi.
*geste SBI 5
SBI: Nein. Der Ingenieur.
LEI: Dis-lui que l'ingénieur, c'est moi, et que toi, tu portes les lampes.
Sie ist der Ingenieur. Ich trage die Lampen.
*wait 400
SBI: Ach so.
Il me regarde avec une grande pitié. Je crois que nous venons de devenir amis.
SBI: Niemand geht runter. Befehl.
LEI: Monsieur, j'ai quatre morts sans certificat. Sans certificat, l'assurance ne paie pas. Si elle ne paie pas, elle enquête. Elle envoie des experts. Onze. Avec des appareils photographiques.
Je traduis. J'ajoute un comptable.
*geste SBI 5
SBI: Einen Buchhalter?
LEI: Qu'est-ce qu'il a ?
Il a peur du comptable.
*geste ROC 3
ROC: Moi, je proteste ! Personne ne descend dans ma mine un dimanche !
LEI: Contremaître, votre câble date de l'autre guerre, vos lampes fuient et votre bretelle est décousue. On commence par quoi ?
*wait 400
ROC: ... Par le câble.
Rocco joue très bien l'homme écrasé. Il s'entraîne depuis trois semaines.
SBI: Zwei Stunden.
*sfx verrou
Deux heures. Il ouvre le cadenas lui-même. Il nous tient la grille. Il me tend même une lampe que j'avais oubliée, avec un petit signe entre porteurs.
*lose ter_ordre
*sfx mecanisme
LEI: Tu portes très bien les lampes.
J'ai une thèse là-dessus.
*pts ter_verrou 20`);
  await terDescendre();
}
/* équipe : tout le village, et un contrepoids */
async function terEquipe1() {
  if (F.ter_femmes) return terFemmes();
  if (F.ter_equ) return D('ROC: Je ne peux pas le leur demander, moi. Elles me jetteraient leurs seaux. Agata, elle, on l\'écoute.');
  F.ter_equ = 1; await D(`ROC: Un homme seul, il le renvoie. Dix hommes, il téléphone, et ils arrivent à trente.
LEI: Et quarante femmes ?
*geste ROC 5
ROC: Quelles femmes ? Elles ne sortent plus. Elles ne se parlent plus.
LEI: Elles ont toutes entendu taper, la nuit. Il suffit que l'une d'elles le dise la première.
Je connais un volet à qui parler.`);
}
async function terFemmes() {
  if (!F.ter_sbiparti) {
    await D(`Quarante femmes en noir. Elles s'installent sur les rails, devant les marches, le long des bacs. Elles regardent l'homme en gris. Elles ne font rien d'autre.
SBI: Was wollen die?
Elles ne veulent rien. Elles regardent.
*wait 800
SBI: Sie sollen weggehen. Bitte.
Une très vieille dame ouvre un pliant, sort une chaussette et se met à tricoter.
SBI: Ist das ein Streik?
Non. C'est un dimanche.
*wait 900
*vers SBI 1110 812
Il change d'ombre. Elles tournent la tête, toutes ensemble. Il change encore.
*vers SBI 1290 806
SBI: Ich... muss telefonieren.
*sort SBI village vite
*set ter_sbiparti
Il a tenu onze minutes. Il va téléphoner. Il est parti sans demander où était le téléphone, et il a laissé la clé sur le cadenas.
ROC: Agata, je voulais te dire...
ASSUN: Tu me le diras quand ils seront en haut.
*pts ter_femmes 10`);
    await D(`ROC: Le moteur du treuil s'entend jusqu'à Caltanissetta. On fera comme nos pères : on charge l'autre bout du câble, et ça descend tout seul.
ROC: Vous deux, les lampes, le plateau : cent cinquante kilos. Il me faut le même poids en face. Au kilo.
ASSUN: Avec quoi ?
ROC: Avec ce que vous avez.
Elles ont tout apporté. Même le curé.`);
  }
  const ok = await essai('balance', { titre: 'Le contrepoids', aide: 'Sur le plateau de gauche, Indy, Leïla et les lampes : cent cinquante kilos. Chargez celui de droite pour qu\'il pèse exactement autant.', cible: 150, objet: 'nous deux', poids: [{ nom: 'l\'enclume', p: 64 }, { nom: 'le curé', p: 91 }, { nom: 'la meule', p: 47 }, { nom: 'un sac de soufre', p: 38 }, { nom: 'la tricoteuse', p: 52 }, { nom: 'un seau de pierres', p: 21 }] });
  if (!ok) await D(`ROC: Laissez, je fais à l'œil. Mon père faisait à l'œil.
Il est mort de quoi, votre père ?
ROC: Montez, professeur.`);
  await D(`*sfx mecanisme
Le plateau hésite, puis il glisse, sans un bruit. Nous descendons. De l'autre côté du câble, le curé monte vers le ciel, un seau dans les bras. Il dit que c'est dans l'ordre des choses.
ASSUN: Professeur ! Le pain !
Elle me lance un torchon noué, encore tiède.
ASSUN: Et dites à Vanni que...
*wait 600
ASSUN: Non. Ne lui dites rien. J'ai vingt-deux jours de choses à lui dire, je veux les dire moi-même.
*pts ter_verrou 20`);
  await terDescendre();
}
/* action : une vraie bagarre, devant un connaisseur */
async function terAction() {
  await D(`ROC: Il ne me lâche pas des yeux. Il faudrait que je sois très fâché contre vous.
Je fais cet effet-là sans effort.
ROC: Alors frappez-moi.
Pardon ?
ROC: Quand je crie. Et pour de bon. Ce garçon a boxé, ça se voit à ses oreilles. Si on triche, il le saura.
LEI: Vous êtes sérieux, tous les deux ?
*wait 300
LEI: Oui. Évidemment.
*geste ROC 3
ROC: VOLEUR ! Il a touché à mon treuil !
*geste SBI 4
SBI: Ach. Endlich.
*vers SBI 1385 812
« Enfin. » Il s'installe sur une caisse. Je crois que nous sommes sa première distraction depuis vendredi.
ROC: On va te montrer ce qu'on fait aux fouineurs, à Pietrasorda !`);
  const ok = await essai('bagarre', { adv: 'ab_rocco', nom: 'Rocco', force: 2, fond: 'bg_ter_carreau', x: 700, ko: 0, titre: 'Une explication entre gens de métier', renonce: 'Tomber dignement' });
  COMMANDES.met('ROC', G.hero.x + (ok ? 84 : 150), G.hero.y - 3, 'l'); tourne(actorOf('ROC'), 'l');   // il est encore tout contre lui
  await (ok ? D(`*sfx coup
Il me serre contre lui, front contre front. De loin, ça doit ressembler à de la haine.
ROC: Plus fort. Il regarde.
Je fais ce que je peux.
ROC: Ma grand-mère frappait mieux que ça.
*sfx coup
*shake 10
*wait 400
ROC: ... Voilà. Celle-là, elle l'aurait saluée.
Il recule de trois pas, il secoue la tête, et il m'attrape par le col pendant que je m'excuse.`) : terTient('sonne', `*sfx coup
*shake 14
Je suis par terre. Je n'ai pas eu à faire semblant.
Rocco se penche sur moi, le poing levé, l'air épouvantable.
ROC: Pardon. Ça va ?
Le ciel tourne. C'est joli.
ROC: Restez couché. Il est content.`));
  await D(`*geste ROC 3
ROC: Au fond ! Les fouineurs, je les envoie compter les pierres !
SBI: Ja! Runter mit ihm!
*sfx verrou
« Personne ne descend », disait-il ce matin. Il suffisait de tomber. Il ouvre le cadenas lui-même : il ne veut pas rater la fin.
SBI: Und die Frau?
ROC: Elle a touché au ventilateur !
LEI: Je descends toute seule, merci. J'ai vu comment vous aidez les gens.
ROC: La tête ?
Elle sonne encore.
ROC: Bien. Je vous aime bien, professeur. J'ai visé à côté.
*noir
*sfx grille
*sfx mecanisme
Le plateau s'enfonce. Rocco se penche au-dessus de nous. Il a une lèvre fendue et l'air plus jeune de dix ans.
*pts ter_verrou 20`);
  await terDescendre();
}
async function terDescendre() {
  if (!F.ter_code) await D(`*sfx papier
Au moment où le plateau s'ébranle, une petite main passe entre les barreaux et reprend l'ardoise dans ma sacoche. Trois traits de craie, dix, trente. Elle me la rend juste à temps.
Il n'y a plus de montagne. À la place, un dictionnaire. Un coup de fer : un homme debout. Un coup de bois : un homme couché. Et ainsi de suite.
*set ter_code
La langue du fond. Celle qu'on tape quand les lampes sont mortes.`);
  lose('ter_noyau', 'ter_plan_mine', 'ter_bon', 'ter_entete', 'ter_ordre', 'ter_huile', 'ter_courroie', 'ter_cle_direction', 'ter_cle_coffre'); await go('ter_puits', 'def');
}

/* ================= LE PUITS ================= */
R('ter_puits', {
  ch: 15, name: 'Le puits grec', bg: 'bg_ter_puits', bgs: ['pr_ter_lampes2'], amb: 'mine', music: 'crypte', sc: [825, 325, 1060, 470],
  walk: [[15, 832], [345, 836], [700, 828], [1395, 824], [1445, 812], [1700, 850], [1815, 862], [1810, 900], [1780, 972], [1690, 1035], [1640, 1056], [310, 1056], [250, 1036], [120, 1026], [15, 985]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 1000], [70, 1002], [100, 1012], [115, 1028], [180, 1032], [255, 1044], [275, 1062], [290, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 795], [1860, 850], [1835, 905], [1810, 955], [1770, 975], [1720, 1030], [1690, 1060], [1680, 1080], [1920, 1080]] }],
  entry: { def: [950, 890, 'f'], ter_galerie: [1590, 890, 'l'] },
  async first() {
    await D(`*sfx metal
*wait 300
${parVoie({ ruse: 'LEI: Pose les lampes, porteur.\nElles sont à sec toutes les deux. Personne n\'a vérifié, pas même l\'ingénieur.', equipe: 'LEI: Le curé est arrivé ?\nÀ en juger par les cloches, oui.', action: 'LEI: Fais voir ta mâchoire.\nElle bouge.\nLEI: Elle bougeait déjà trop avant.' })}
Des colonnes. Doriques. À quatre-vingts mètres sous une soufrière.
Ils ont creusé leur puits dans un puits grec, et ils l'ont noté sur le plan. « Vieilles pierres. »
LEI: Tu vas pleurer ?
Un peu. Plus tard. Trouvons d'abord de la lumière.`);
  },
  actors: { lei: { c: 'LEI', x: 1180, y: 900, flip: true, manies: [7], talk: () => terLeilaPuits(), look: 'Elle ferme les yeux pour mieux entendre. Moi, quand je fais ça, je m\'endors.', pensee: 'Parler à Leïla|La regarder écouter', on: { ter_lampe: 'LEI: Du carbure en bas, de l\'eau en haut. Pas l\'inverse, si tu tiens à tes sourcils.', '*': 'LEI: Plus tard. J\'écoute.' } } },
  props: {
    lampes: { get img() { return F.ter_lampeprise ? 'pr_ter_lampes2' : 'pr_ter_lampes'; }, x: 610, y: 856, h: 190, n: 'le râtelier des lampes', at: [610, 892, 'b'], look: () => D(F.ter_lampeprise ? 'Il reste deux lampes, et beaucoup de crochets.' : 'Trois lampes à carbure, laissées par la dernière équipe. Réservoirs secs, réflecteurs astiqués. On rend toujours un outil propre.'), take: () => F.ter_lampeprise ? D('Une par personne. C\'est la règle, et le loyer est de huit lires.') : D('*set ter_lampeprise\n*give ter_lampe\nLa plus cabossée. Elle a déjà survécu à quelqu\'un.') },
    couffin: { n: 'le petit couffin', img: 'pr_ter_couffin', x: 450, y: 510, h: 66, if: () => !connait('ter_sifflet'), at: [560, 852, 'b'], look: 'De l\'autre côté du vide, un couffin d\'enfant, coincé au pied d\'une colonne. Quelqu\'un l\'a mis là pour qu\'on ne le trouve pas. Ça marche depuis soixante ans.', use: 'Trop loin pour mon bras. Pas pour dix pieds de cuir.', on: { fouet: async () => { await D('*bouge couffin 40 -90 220\n*bouge couffin 110 300 380\n*sfx bois'); if (await trouve('ter_sifflet')) await D(`Le couffin fait un petit saut et me tombe dans les bras.
Des cailloux, un bout de ficelle, et un oiseau de terre cuite. Un sifflet. Il y a un trou pour la bouche et un pour le doigt.
*sfx sifflet
*wait 400
LEI: Il devait avoir sept ans.
À peu près.`); else await D('Je lui ai laissé la ficelle et les cailloux. On ne sait jamais, s\'il repasse.'); } }, pensee: { use: 'Attraper le petit couffin', look: 'Regarder ce couffin d\'enfant' } },
    bidon: { img: 'pr_ter_bidon', x: 745, y: 850, h: 72, n: 'le bidon de carbure', at: [760, 888, 'b'], geste: 'crouch', look: 'Un bidon bien fermé. À cause de l\'humidité. Ce qu\'il y a dedans n\'aime l\'eau que lorsqu\'on les présente correctement.', take: () => F.ter_carbureprise ? D('Trois cailloux font six heures. Je ne compte pas m\'installer.') : D('*set ter_carbureprise\n*sfx metal\n*give ter_carbure\nTrois cailloux gris. Ça sent l\'ail et la punition.') },
  },
  hs: {
    ciel: { n: 'le jour, tout là-haut', r: [600, 0, 350, 150], look: 'Un rond de jour, tout là-haut. Des hommes ont levé la tête vers lui tous les matins de leur vie. Il n\'a jamais été à eux.' },
    plateau: { n: 'le plateau', r: [755, 455, 403, 165], at: [960, 850, 'b'], look: 'Quatre planches, quatre cordes. L\'ascenseur des petites gens.', use: 'Remonter ? Nous venons d\'arriver, et je n\'ai encore rien cassé.' },
    poulies: { n: 'la potence', r: [1010, 80, 320, 260], look: 'Une potence et deux poulies de bois. Les Grecs avaient les mêmes. Les accidents aussi devaient être les mêmes.' },
    lueur: { n: 'la lueur verte', r: [620, 640, 620, 165], at: [900, 846, 'b'], look: 'Le fond est vert. De l\'eau, du soufre et du cuivre, éclairés par on ne sait quoi. C\'est magnifique, et je n\'y tremperais pas un doigt.', use: `*sfx pierre
Je lâche un caillou.
*wait 1100
*sfx eau
Trois secondes. L'eau est à quarante-cinq mètres.
LEI: Et ce matin, elle était plus bas. Regarde la trace sur la pierre.`, pensee: { use: 'Lâcher un caillou', look: 'Me pencher au-dessus du vide' } },
    colonnes: { n: 'les colonnes du puits', r: [340, 150, 290, 200], look: tour('Un tambour, un tambour, un tambour. Pas une goutte de mortier. Celui qui a taillé ça ne pensait pas à un puits. Il pensait à un instrument.', 'Les colonnes sont creuses. On entend l\'air passer dedans.') },
    encoches: { n: 'les encoches du pilier', r: [1405, 640, 64, 150], at: [1460, 846, 'b'], near: 1, look: 'Des encoches au couteau, une par an, avec des initiales. Comme sur le chambranle de toutes les cuisines du monde. Sauf qu\'ici, elles ne montent presque pas.' },
    batons: { n: 'les bâtons gravés', r: [70, 500, 180, 180], at: [180, 856, 'b'], near: 1, look: tour('Des bâtons gravés dans la roche, par paquets de cinq. Un bâton, un voyage. Celui-là en a fait trente-deux dans la journée. Il a signé d\'un oiseau.', 'Il n\'a pas compté le trente-troisième. Je préfère croire qu\'il a eu congé.') },
    filet: { n: 'le filet d\'eau', r: [262, 620, 76, 195], at: [300, 856, 'b'], look: 'L\'eau suit une rigole taillée il y a vingt-cinq siècles. La pompe est arrêtée. L\'eau, elle, n\'a pas reçu l\'ordre.', use: 'Tiède, avec un goût d\'œuf et de clou. Je la réserve à la lampe.', on: { ter_lampe: () => F.ter_plein ? D(`*sfx goutte
*lose ter_lampe
*give ter_lampe_allumee
*sfx feu
Un filet d'eau, un sifflement, une étincelle. La flamme est blanche et ronde.
LEI: Une lampe qui marche à l'eau.
J'ai mis des années à le faire croire à mes étudiants.
*pts ter_lampe 10`) : D('De l\'eau sur du vide, ça fait de l\'eau. Il faut d\'abord les cailloux.'), ter_carbure: 'Directement dans l\'eau ? J\'ai vu un homme le faire, à Assouan. Il a retrouvé ses sourcils à Louxor.' }, pensee: { use: 'Goûter l\'eau du puits', look: 'Suivre le filet d\'eau' } },
    colonne: { n: 'la colonne du bout', r: [1405, 320, 92, 260], look: 'Celle-ci est entière. Au sommet, un collier de bronze, vert de gris. On y fixait quelque chose. Une membrane, peut-être.' },
    escalier: { n: 'l\'escalier de pierre', p: [[1430, 808], [1430, 772], [1500, 660], [1650, 570], [1860, 565], [1800, 640], [1740, 770], [1710, 838]], at: [1590, 888, 'b'], look: 'Il monte d\'une vingtaine de marches, tourne derrière la colonne et replonge vers la quatrième galerie.', exit: () => { if (has('ter_lampe_allumee')) return 'ter_galerie'; return D('Derrière la colonne, il fait noir comme dans un encrier. Il me faut une lampe. Une qui marche.').then(() => null); }, pensee: 'Prendre l\'escalier vers la quatrième galerie|Regarder où va l\'escalier' },
  },
});
async function terLeilaPuits() {
  await tree('ter_lei3', [
    { q: 'Tu entends quelque chose ?', a: `LEI: L'air. Il monte d'en bas et il file par l'escalier, bien régulier. Il y a une note dedans. Un la, un peu bas.
Tu reconnais les notes du vent ?
LEI: Je reconnais tout ce qui parle sans qu'on le lui ait demandé.` },
    { q: 'Comment ils ont tenu, là-dessous ?', a: `LEI: En comptant. Quand on ne voit rien, on compte. Les gouttes, les pas, les coups. Mon grand-père a passé quarante jours en cellule, en 1911, après le Jellaz. Il en est sorti avec la table de dix-sept.
LEI: Il s'en servait au marché. Personne n'osait vérifier.` },
    { q: 'Tu saurais allumer une de ces lampes ?', if: () => !has('ter_lampe_allumee'), a: `LEI: Du carbure dans le réservoir du bas, de l'eau dans celui du haut. La goutte tombe sur la pierre, la pierre fait du gaz, et le gaz brûle.
LEI: Le bidon est là. Et l'eau, il suffit d'écouter où elle coule.` },
    { q: 'On continue.', end: 1 },
  ]);
}

/* ================= LA QUATRIÈME GALERIE ================= */
const terCoups = `*pose crouch
J'écoute, l'oreille sur le rail.
*sfx metal
*wait 520
*sfx metal
*wait 520
*sfx metal
*wait 520
Un coup de fer. Un autre. Un autre. Bien séparés.
*sfx bois
*wait 700
Un coup de bois, tout seul.
*sfx metal
*wait 140
*sfx metal
*wait 700
Deux coups de fer, serrés.
*sfx bois
*wait 140
*sfx bois
*wait 600
Deux coups de bois, serrés.
LEI: Et ça recommence. Toujours la même phrase.
*set ter_message`;
R('ter_galerie', {
  ch: 15, name: 'La quatrième galerie', bg: 'bg_ter_galerie', amb: 'mine', music: 'mine', sc: [760, 410, 1060, 590],
  walk: [[60, 790], [410, 766], [640, 762], [790, 756], [1290, 756], [1440, 768], [1825, 778], [1825, 850], [1795, 890], [1770, 940], [1690, 958], [1590, 1020], [1550, 1052], [250, 1052], [215, 1030], [140, 1000], [115, 900], [60, 862]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 660], [18, 700], [28, 780], [38, 862], [98, 892], [112, 960], [125, 1000], [160, 1004], [205, 1036], [235, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 500], [1895, 640], [1880, 690], [1845, 735], [1833, 790], [1838, 870], [1818, 890], [1800, 940], [1775, 950], [1720, 960], [1655, 985], [1605, 1020], [1585, 1055], [1560, 1080], [1920, 1080]] }],
  entry: { def: [180, 880, 'r'], ter_puits: [180, 880, 'r'], ter_sanctuaire: [1030, 800, 'f'] },
  first: `La quatrième galerie. Celle qui n'est sur aucun papier.
LEI: Indy. La flamme.
Elle était blanche. Elle devient bleue, et elle rapetisse.
LEI: Le ventilateur souffle, là-haut. Mais l'air n'arrive pas jusqu'ici. Il se perd dans les tuyaux.
Ne parlons pas trop.
LEI: C'est toi qui dis ça.`,
  actors: { lei: { c: 'LEI', x: 420, y: 850, manies: [7], talk: () => terLeilaGalerie(), look: 'Elle tient sa lampe à hauteur des genoux, là où le mauvais air arrive d\'abord. Je n\'aurais pas pensé aux genoux.', pensee: 'Parler à Leïla|Regarder comment elle tient sa lampe', on: { ter_ardoise: 'LEI: C\'est elle qui a raison, et c\'est nous qui avons mis trois heures.', '*': 'LEI: J\'ai les mains prises, Indy.' } } },
  props: {
    vannes: { img: 'pr_ter_vannes', x: 690, y: 768, h: 268, n: 'les tuyaux d\'air', at: [690, 806, 'b'], look: () => D(F.ter_air2 ? 'Le manomètre s\'est réveillé. L\'aiguille tremble, mais elle est debout.' : 'De la tôle, des coudes, trois vannes. L\'air entre par la gauche et sort par tous les trous, sauf le bon. On a desserré les coudes un par un.'), use: () => terTuyaux(), pensee: { use: 'Remettre les tuyaux dans le bon ordre > Vérifier les tuyaux', look: 'Examiner les tuyaux' } },
    barre: { img: 'pr_ter_barre2', x: 1395, y: 778, h: 292, n: 'la barre à mine', if: () => !F.ter_barreprise, at: [1390, 812, 'b'], look: 'Une barre à mine, posée contre l\'étai. Il y a encore la trace des mains sur l\'acier.', take: '*set ter_barreprise\n*give ter_barre\nUn mètre soixante d\'acier. Le sac se plaint. Il a l\'habitude.' },
    eboulis: { img: 'pr_ter_eboulis2', x: 1072, y: 768, h: 292, n: 'l\'éboulement', if: () => !F.ter_deblaye, at: [1030, 812, 'b'], look: tour('Des blocs, des étais brisés. Vingt mètres trop loin, disait Rocco. Il a bien visé : de ce côté-ci, la voûte n\'a pas une fissure.', 'Une poutre claire dépasse, en travers. Tout le tas s\'appuie sur elle. Si elle vient, le reste suit.'), push: () => terEboulis(), on: { ter_barre: () => terEboulis(), fouet: 'Le fouet s\'enroule autour de la poutre. La poutre s\'en moque. Il faut un levier.' }, pensee: { push: 'Dégager l\'éboulement', look: 'Étudier l\'éboulement > Chercher la pièce qui tient tout' } },
  },
  hs: {
    tunnel: { n: 'le tunnel', if: () => F.ter_deblaye, r: [800, 260, 460, 480], at: [1030, 790, 'b'], exit: 'ter_sanctuaire', look: 'Le passage est ouvert. Il en vient un air tiède, avec un bourdonnement au fond, comme une ruche très grave.', pensee: 'Suivre la galerie jusqu\'au bout|Écouter le bourdonnement' },
    rail: { n: 'le bout du rail', r: [760, 742, 130, 40], at: [860, 806, 'b'], near: 1, look: () => D(terCoups + (F.ter_ecoute ? '' : `\n*set ter_ecoute\nJ'ai l'ardoise de Nunzia. Il est temps d'apprendre à lire.\n*pts ter_message 5`)), use: `*sfx metal
Je frappe un coup sur le rail.
*wait 700
*sfx metal
Un coup répond. Quelqu'un vient de comprendre qu'il n'est plus seul. J'ai la gorge un peu sèche. C'est le soufre.`, pensee: { use: 'Frapper sur le rail', look: 'Coller l\'oreille au rail > Réécouter les coups' } },
    echelle: { n: 'l\'échelle', r: [100, 70, 300, 690], at: [250, 806, 'b'], look: 'Une échelle, et du vrai soleil tout en haut. Ce serait trop simple.', use: '*pose mur_haut\n*sfx grille\nUne grille neuve, un cadenas neuf, et de l\'autre côté, la semelle d\'une botte. Je redescends avec dignité.' },
    etais: { n: 'les étais', r: [425, 120, 165, 625], look: 'Du châtaignier, calé au coin de bois. Un étai prévient avant de casser : il chante. Les mineurs écoutent leur plafond toute la journée. C\'est toujours lui qui a le dernier mot.' },
    poutre: { n: 'la poutre maîtresse', r: [590, 35, 780, 125], look: tour('Quelqu\'un a gravé une date dans la poutre : 12 novembre 1881. Gessolungo. Un coup de grisou, soixante-cinq morts, dont dix-neuf enfants.', 'Neuf d\'entre eux sont enterrés sans nom. Personne ne savait comment ils s\'appelaient. Sous la date, il y a neuf prénoms, au couteau. On leur en a trouvé.'), pensee: 'Lire la poutre > Lire les prénoms' },
    cristaux: { n: 'les cristaux de soufre', r: [320, 300, 160, 200], at: [440, 806, 'b'], near: 1, look: tour('Des cristaux gros comme le poing. Et entre deux, une petite bille orangée.\n*pose shock\n*wait 500\nNon. Pas encore.\n*wait 400\nDu soufre. Rond, par hasard. J\'ai eu très peur.', 'Du soufre. Rien que du soufre. Je vérifie quand même.'), take: 'Un caillou qui sent l\'œuf pourri, dans une sacoche où je range mon déjeuner ? Non.', pensee: { take: 'Ramasser un cristal', look: 'Regarder briller les cristaux > Vérifier la petite bille' } },
    conduit: { n: 'le grand conduit', r: [1500, 80, 400, 500], at: [1650, 812, 'b'], look: tour('Un conduit parfaitement rond, plus haut que moi, cerclé de bois par les mineurs pour qu\'il ne s\'effrite pas. Il part tout droit vers le nord-est.', 'Les parois sont polies. Pas par l\'eau : par le vent. Vingt-cinq siècles de vent dans le même sens.'), use: () => terConduit(), pensee: { use: 'Écouter dans le conduit > Écouter encore', look: 'Mesurer le conduit' } },
    vapeur: { n: 'la vapeur', r: [1430, 545, 190, 110], look: 'Une haleine tiède, toutes les huit secondes. Ce matin, l\'Etna fumait au même rythme. Je préfère ne pas faire le calcul.' },
    filon: { n: 'le filon', r: [1700, 600, 165, 145], look: 'Du soufre pur, épais comme un matelas. De quoi nourrir le village un an. Ou le directeur, une semaine.' },
    retour: { n: 'le retour vers le puits', r: [0, 400, 92, 330], at: [90, 830, 'l'], exit: 'ter_puits', pensee: 'Revenir au puits' },
  },
});
async function terLeilaGalerie() {
  await tree('ter_lei4', [
    { q: 'Qu\'est-ce que tu entends, dans ces coups ?', if: () => F.ter_ecoute, a: `LEI: Quelqu'un qui n'espère plus, mais qui a promis de continuer.
LEI: Pour le sens, demande à l'ardoise. Elle est de la maison.` },
    { q: 'Ce conduit, il va où ?', a: `LEI: Nord-est. Avec ta boussole et ma mauvaise foi, je dirais : l'Etna.
C'est à vingt lieues.
LEI: Dans l'air, une voix se perd en cent mètres. Dans un tube bien lisse, elle ne trouve pas où s'arrêter.` },
    { q: 'Tu n\'as pas peur, sous la terre ?', a: `LEI: Si.
*wait 300
LEI: Mais ici, au moins, personne ne me coupe la parole.` },
    { q: 'Reprenons.', end: 1 },
  ]);
}
async function terTuyaux() {
  if (F.ter_air2) return D('L\'air passe. Je n\'y touche plus. J\'apprends.');
  const ok = await essai('tuyaux', { titre: 'L\'air de la quatrième', aide: 'Clic : tourner un coude. L\'air entre par la gauche. Il doit ressortir par la droite, vers l\'éboulement.', nx: 8, ny: 4, graine: 15, son: 'souffle', couleur: '#cfe8dc' });
  if (!ok) return D('La flamme baisse encore. Un instant, je m\'assois. Deux instants.\nLEI: Debout. On recommence.');
  F.ter_air2 = 1; await D(`*sfx souffle
*wait 400
Ça siffle, ça tremble, et ça souffle. De l'air frais, avec un petit goût d'huile d'olive.
La flamme se redresse. Blanche.
LEI: Respire. Pour une fois, c'est gratuit.
*pts ter_air2 10`);
}
async function terEboulis() {
  if (!F.ter_air2) return D('Trois pierres, et je vois des étoiles en plein jour. Il n\'y a pas assez d\'air ici pour travailler. Les tuyaux d\'abord.');
  if (!has('ter_barre')) return D('À mains nues, j\'en ai pour trois semaines. Il me faut un levier.');
  const ok = await essai('glissiere', { titre: 'La poutre qui tient tout', aide: 'Les pièces glissent dans leur longueur. Sortez la poutre claire par la droite, et le tas descendra tout seul.', plan: ['..FFFK', '..BBBK', 'AAJI..', 'DDJI.H', 'GGGICH', '..EEC.'], son: 'bois' });
  if (!ok) return D('LEI: Doucement. Ce tas a tué quatre personnes, officiellement. N\'en ajoute pas deux.');
  await D(`*lose ter_barre
*pose tire
*sfx bois
*bouge eboulis 4 0 120
*bouge eboulis 0 0 120
La poutre vient. Le tas réfléchit. Puis il descend. Du bon côté.
*walk 820 850 r
*sfx eboulis
*shake 18
*poussiere 960 760
*poussiere 1072 760
*poussiere 1180 760
*bouge eboulis 0 60 260
*poussiere 1072 700
*fond eboulis 0 420
*set ter_deblaye
LEI: Tu savais qu'il tomberait par là ?
J'espérais très fort.
Et derrière, plus un coup. Le silence. Ils ont entendu, eux aussi. Ils ne savent pas encore si c'est une bonne nouvelle.
*pts ter_deblaye 15`);
}
async function terConduit() {
  if (F.ter_rose) return D('*sfx souffle\nVOI: ... noch einmal, bitte ...\nQuelqu\'un, au bout, fait répéter quelqu\'un. Il n\'est jamais content.');
  F.ter_rose = 1; await D(`LEI: Tais-toi une minute.
*sfx souffle
*wait 700
VOI: ... noch einmal, bitte. Noch einmal.
« Encore une fois, s'il vous plaît. » C'est loin. Très loin. Et c'est quelqu'un de poli.
*wait 500
ENF: Papa, quand est-ce qu'on rentre ?
*wait 900
LEI: C'est elle.
Rose Vale est morte en 1931. Sa voix vient de passer devant nous, dans un tuyau, comme quelqu'un qui cherche la sortie.
LEI: Alors Vale est au bout. Et il la laisse parler.
*wait 300
LEI: On ne travaille pas pour Kessler avec cette voix-là dans la pièce. Sauf si c'est elle qu'il vous a donnée en échange.
*pts ter_rose 10`);
}

/* ================= LE SANCTUAIRE ================= */
const terPorte = (n, r, x, look, i) => ({ n, r, at: [x, i === 3 ? 800 : 802, 'b'], near: 1, look, use: () => terFrapper(i), on: { ter_ardoise: 'Je compare l\'ardoise et la porte. Des coups d\'un côté, un seuil de l\'autre. C\'est par terre qu\'il faut lire.', fouet: 'La pierre est là depuis vingt-cinq siècles. Le fouet date de 1912. Un peu de respect.' }, pensee: { use: 'Frapper à ' + n, look: 'Examiner le seuil' } });
/* l'eau de la première porte gagne la mosaïque : son bord avance de x0 à x1 en d secondes */
const TERRIVE = [[51, 772], [76, 786], [92, 800], [110, 814], [98, 828], [104, 842], [119, 856], [115, 870], [143, 884], [157, 898], [155, 912], [181, 926], [169, 940], [159, 954], [166, 968], [127, 982], [116, 996], [101, 1010], [51, 1024], [48, 1038], [16, 1052], [-27, 1066], [-22, 1080]], terEau = { x0: -300, x1: -300, t: 0, d: 1 };
const terBord = () => terEau.x0 + (terEau.x1 - terEau.x0) * Math.max(0, Math.min(1, (G.time - terEau.t) / terEau.d)), terMonte = (x, d) => Object.assign(terEau, { x0: terBord(), x1: x, t: G.time, d });
R('ter_sanctuaire', {
  ch: 15, name: 'La salle qui chante', bg: 'bg_ter_sanctuaire', bgs: ['pr_ter_eauhaute'], amb: 'temple', music: () => F.ter_porte ? 'emotion' : 'crypte', sc: [790, 262, 1060, 415],
  walk: [[112, 780], [620, 784], [1310, 784], [1800, 778], [1815, 795], [1780, 845], [1735, 900], [1650, 945], [1590, 1000], [1530, 1052], [225, 1052], [170, 945], [115, 925], [110, 850]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 620], [30, 628], [62, 655], [70, 695], [94, 755], [90, 830], [98, 880], [100, 938], [150, 942], [178, 985], [205, 1040], [222, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 700], [1875, 745], [1832, 790], [1805, 850], [1790, 865], [1755, 915], [1735, 938], [1690, 950], [1650, 990], [1620, 1030], [1580, 1080], [1920, 1080]] }],
  entry: { def: [250, 900, 'r'], ter_galerie: [250, 900, 'r'] },
  first: `*wait 400
Une salle ronde. Quatre portes. Un trône. Et au-dessus du trône, un trou rond, où il manque quelque chose de très grand.
LEI: Un pavillon. Comme sur un gramophone.
Les Grecs ont mis un dieu en dessous. C'est ce qu'on fait quand on ne comprend pas l'appareil.
*sfx metal
*wait 300
*sfx metal
LEI: Ça tape. Derrière une des portes.
Laquelle ?
LEI: Toutes. La salle fait tourner le son, on ne peut rien localiser. C'est même construit pour ça.
Alors il faudra leur demander.`,
  actors: { lei: { c: 'LEI', x: 700, y: 860, manies: [7], if: () => !F.ter_seuls, talk: () => terLeilaSalle(), look: 'Elle chuchote. Même elle. Il y a des pièces qui vous apprennent la politesse.', pensee: 'Parler tout bas à Leïla|Regarder Leïla écouter', on: { ter_ardoise: 'LEI: Trois debout, un couché, et après ? Ils ne parlent pas d\'eux, à la fin. Ils parlent de l\'endroit.', '*': 'LEI: Pas maintenant.' } } },
  props: { ouverte: { img: 'pr_ter_porteouverte', x: 1712, y: 738, h: 336, z: 1, ombre: 0, if: () => F.ter_porte || F.ter_entrouvre }, rayon: { img: 'pr_ter_rayon', x: 1650, y: 900, h: 500, z: 2, ombre: 0, if: () => F.ter_fente }, eau: { img: 'pr_ter_eaubasse', x: 960, y: 1080, h: 308, z: 3, ombre: 0, get clip() { const x = terBord(); return [[-10, 772], ...TERRIVE.map(p => [p[0] + x, p[1]]), [-10, 1080]]; }, if: () => F.ter_fente && !F.ter_noyee }, rive: { img: 'pr_ter_eaurive', get x() { return terBord() + 78; }, y: 1082, h: 312, z: 4, ombre: 0, if: () => F.ter_fente && !F.ter_noyee }, noyee: { img: 'pr_ter_eauhaute', x: 960, y: 1080, h: 520, z: 5, ombre: 0, if: () => F.ter_noyee },   // l'eau, d'abord sur la mosaïque, puis à la barbe du dieu
    melo: { img: 'pr_ter_melo', x: 1640, y: 880, h: 191, if: () => F.ter_seuls && !F.ter_noyee }, quatre: { img: 'pr_ter_quatremineurs', x: 1716, y: 795, h: 275, n: 'les quatre', if: () => F.ter_porte && !F.ter_seuls, at: [1500, 850, 'r'], look: tour('Vanni, Sarino, Peppe, Melo. Trois debout, un couché. Elle les avait dessinés avec la bonne barbe.', 'Ils ont rentré leurs chemises avant d\'ouvrir. Vingt-deux jours sous terre, et ils ont rentré leurs chemises.'), talk: () => terQuatre(), on: { ter_ardoise: `*pose reach
Je tends l'ardoise à Vanni. Il passe le pouce sur la craie, sans l'effacer.
TURI: Elle m'a fait les oreilles trop grandes.
*wait 400
TURI: Non. C'est vrai qu'elles sont grandes.`, '*': 'SARIN: Gardez, monsieur. On n\'a plus de poches.' }, pensee: { talk: 'Parler aux quatre mineurs > Leur parler encore', look: 'Les regarder, tous les quatre' } } },
  hs: {
    p1: terPorte('la première porte', [90, 240, 310, 515], 250, 'Le seuil est noir d\'humidité. Une langue d\'eau passe dessous, lentement, comme si elle avait toute la vie.', 0),
    p2: terPorte('la deuxième porte', [440, 285, 295, 465], 590, 'La pierre est tiède et jaunie. Ça sent l\'allumette. Derrière, quelque chose brûle depuis longtemps, sans se presser.', 1),
    p3: terPorte('la troisième porte', [1210, 280, 290, 470], 1360, 'Un courant d\'air froid passe sous le vantail et fait bouger mon pantalon. Le seuil est nu, balayé par le vent. Rien d\'autre.', 2),
    p4: { ...terPorte('la quatrième porte', [1545, 235, 310, 520], 1700, 'Un courant d\'air, là aussi. Et des racines, grosses comme le pouce, qui ont poussé sous le seuil. Il y a un arbre, quelque part au-dessus.', 3), if: () => !F.ter_porte },
    trone: { n: 'le trône', r: [845, 360, 235, 330], at: [960, 806, 'b'], look: tour('Un trône vide, avec un dieu barbu sculpté dans le dossier. Hadès, sans doute. C\'est en Sicile qu\'il a enlevé Perséphone, à deux pas d\'ici. Il a l\'air de regretter le bruit.', 'L\'assise est usée. On s\'est installé contre sa barbe. Souvent. Pour écouter plus haut.'), use: 'M\'asseoir ? J\'ai perdu un ami à cause d\'une chaise de ce genre.' },
    niche: { n: 'le grand trou rond', r: [828, 88, 264, 262], look: () => D(F.ter_phrase ? 'C\'est par là qu\'un amiral anglais répétait sa bataille, quarante fois par nuit.' : 'Rond, évasé, lisse. L\'embouchure d\'un tuyau d\'orgue long de vingt lieues. Ce qui parle à l\'autre bout doit arriver ici tout frais.') },
    gradins: { n: 'les gradins', r: [620, 690, 220, 85], look: 'Trois marches, usées par les genoux. On venait poser des questions. On repartait avec du vent. Les oracles n\'ont pas beaucoup changé.' },
    mosaique: { n: 'la mosaïque', r: [560, 880, 800, 170], at: [960, 860, 'f'], near: 1, look: 'Des galets blancs et noirs, posés en vagues. Deux spirales se croisent devant le trône. J\'ai vu ce dessin dans du sable, une fois, sur une plaque de cuivre qu\'on frottait avec un archet. C\'est le portrait d\'un son.' },
    jour: { n: 'le trou d\'aération', r: [380, 0, 270, 130], look: tour('Un trou entre deux dalles, barré de racines. Il y passe une cage à oiseau, pas un homme. C\'est par là que Rocco nourrissait ses poules.', 'Vendredi, des hommes en gris ont crié par ce trou que tout était fini et qu\'on pouvait sortir. Avec un accent. On comprend que personne n\'ait bougé.'), pensee: 'Regarder d\'où vient le jour > Écouter ce qui en descend' },
    dieu: { n: 'l\'inscription du linteau', r: [1095, 560, 100, 120], at: [1140, 806, 'b'], near: 1, look: 'Du grec, très usé. « Celui qui parle ici est entendu là-bas. » Le graveur n\'a pas précisé où. C\'est pourtant le renseignement important.' },
    racines: { n: 'les racines', r: [1862, 520, 58, 180], look: 'Des racines de laurier-rose, grosses comme des câbles. Elles descendent chercher l\'eau. Si elles sont passées, l\'air passe. Si l\'air passe, un oiseau passe.' },
    retour: { n: 'la galerie', r: [0, 640, 92, 290], at: [130, 900, 'l'], exit: 'ter_galerie', pensee: 'Retourner dans la galerie' },
  },
});
async function terLeilaSalle() {
  await tree('ter_lei5', [
    { q: 'Comment savoir derrière quelle porte ils sont ?', if: () => !F.ter_porte, a: () => D(F.ter_ecoute ? 'LEI: Ils l\'ont dit. Trois fer, un bois : ça, c\'est eux. Et après : deux fer, deux bois. Ce sont les choses qu\'ils ont autour d\'eux.\nLEI: Relis l\'ardoise, et regarde les seuils.' : 'LEI: Ici, les coups viennent de partout. Mais dans la galerie, le rail les porte tout droit. Va écouter le rail.') },
    { q: 'Tu crois que Kessler est venu ici ?', a: `LEI: Il a envoyé quelqu'un mesurer. Regarde le mur, il y a des traits de crayon, avec des fréquences.
LEI: Il a compris avant nous. Ce n'est pas une tombe, c'est un cornet acoustique.` },
    { q: 'Et si on restait un peu ?', if: () => F.ter_porte, a: `LEI: Dans une salle qui entend tout ce qui se dit à vingt lieues ?
LEI: Je rêve d'un endroit où personne n'écoute, Indy. Une plage. Avec du vent.` },
    { q: 'Je réfléchis.', end: 1 },
  ]);
}
async function terFrapper(i) {
  if (F.ter_porte) return D('Elle peut attendre deux mille ans de plus.');
  if (!F.ter_message) return D('LEI: Si tu frappes au hasard, tu vas leur faire peur. Écoute d\'abord ce qu\'ils disent. Le rail, dans la galerie : c\'est là que les coups arrivent droit.');
  if (i === 0) return D('*sfx pierre\n*wait 500\n*sfx eau\nC\'est l\'eau qui répond. De l\'autre côté, il y a la mine noyée. Si j\'ouvre, nous prenons un bain, et le trône avec.');
  if (i === 1) return D('*sfx pierre\nLa pierre me brûle les doigts. Un feu de soufre, ça couve pendant des années. Personne ne frappe derrière celle-là. Personne ne pourrait.');
  if (i === 2) return D('*sfx pierre\n*wait 700\nÇa sonne creux, très loin, et ça ne répond pas.\nLEI: Du vent, d\'accord. Mais ils ont dit autre chose, après le vent.');
  if (!F.ter_essai) { F.ter_essai = 1; await D(`Du vent, et un arbre. C'est ici.
*sfx pierre
Je frappe. De l'autre côté, tout s'arrête.
*wait 800
LEI: Ils ont peur. Des gens en gris ont dû frapper, eux aussi.
Il faut leur dire quelque chose que Kessler ne sait pas.
LEI: Cet air. Celui que la petite tape dans le hangar.
Une porte qui s'ouvre avec quelques notes. Un tisserand m'avait raconté ça, autrefois. J'ai cru qu'il exagérait.`); }
  const ok = await essai('melodie', { titre: 'L\'air de Nunzia', aide: 'Sept coups. Écoutez-les, puis frappez-les dans l\'ordre. Elle ne joue jamais la dernière note.', touches: [{ n: 48, nom: 'le seau' }, { n: 55, nom: 'le bois' }, { n: 60, nom: 'le fer' }, { n: 64, nom: 'la casserole' }], suite: [0, 2, 2, 1, 2, 3, 1], inst: 'cloche', tempo: 430, montre: 1, non: 'Non. Derrière la porte, quelqu\'un a soupiré.' });
  if (!ok) return D('Pas de réponse. Je reprends mon souffle. Une chanson mal jouée, c\'est un inconnu qui frappe.');
  music('emotion'); await D(`*wait 900
Rien.
*wait 1100
*sfx metal
LEI: La dernière note.
Elle est venue de l'autre côté de la pierre.
*wait 500
*sfx mecanisme
*sfx pierre
TURI: Qui vous a appris ça ?
Quelqu'un avec une casquette trop grande.
*wait 700
TURI: Elle a mangé, ce matin ?
Je ne sais pas. Elle m'a surtout corrigé un dessin.
TURI: Alors elle va bien.
*walk 1500 850 r
*sfx mecanisme
*sfx pierre
*shake 4
*poussiere 1712 740
*set ter_entrouvre
*wait 700
*noir
*sfx pas
*set ter_porte
*jour
La porte s'ouvre. Ils sont quatre. Ils clignent des yeux devant ma lampe comme devant un soleil.
${F.ter_femmes ? 'Je dénoue le torchon d\'Agata. Vanni reconnaît le nœud avant le pain. Il partage en quatre, sans regarder, au gramme près.\n' : ''}SARIN: Vous êtes de la police ?
Archéologue.
PEPPE: Il est en avance. On n'est pas encore morts.
*pts ter_porte 20`);
}
async function terQuatre() {
  await tree('ter_4', [
    { q: 'Dans quel état êtes-vous ?', a: `SARIN: Entiers. Trois et demi, si on compte la jambe de Melo.
MELO: La jambe vous salue.
MELO: J'ai voulu monter au trou d'aération par mes propres moyens. Les moyens ont cassé.
TURI: Mon frère est maçon. Il croit qu'un mur, ça vous aime.` },
    { q: 'Qu\'est-ce que vous avez trouvé, ici ?', a: `TURI: On a cassé un mur, et le mur s'est mis à chanter. Peppe est tombé à genoux.
PEPPE: J'avais glissé.
SARIN: Il avait glissé à genoux, les mains jointes.
TURI: Et le soir, dans le grand trou rond, on a entendu parler. Des gens importants. Ça se reconnaît : ils attendent qu'on se taise.` },
    { q: 'Qui parlait ?', a: `SARIN: J'ai fait six ans en Pennsylvanie, dans le charbon. J'ai gardé l'anglais. C'était un Anglais. Un amiral. Il disait toujours la même phrase.
*wait 500
SARIN: « À tous les navires. L'ennemi a ouvert le feu sur l'escadre. »
PEPPE: Quarante fois par nuit. On a cru que l'enfer apprenait ses leçons.
SARIN: Il la disait mieux chaque soir.
PEPPE: Et derrière, un monsieur poli : « Noch einmal, bitte. » J'ai travaillé onze ans dans la Ruhr. Le patron croit qu'on ne comprend rien. C'est notre seul avantage.
LEI: Depuis quand ?
SARIN: Depuis la Saint-Jean.
LEI: Un amiral annonce depuis trois semaines une bataille qui n'a pas eu lieu.
TURI: On l'a gravée au mur, avec la date et nos quatre noms. Si on ne remontait pas, il fallait que quelqu'un sache qu'on l'avait entendue avant.
*set ter_phrase
Ces quatre-là ont signé la seule preuve qui tienne : une nouvelle, et la date où elle était encore fausse.
*pts ter_phrase 10` },
    { q: 'C\'est Rocco qui nous envoie.', a: `*wait 400
TURI: Il nous a jeté une montagne sur la porte.
Vingt mètres trop loin. Exprès.
*wait 600
SARIN: Je le disais, moi, que c'était trop mal visé pour lui.
TURI: Il nous doit vingt mètres de galerie à déblayer.
TURI: Je lui paierai à boire avant.` },
    { q: 'Par où est sorti l\'oiseau ?', a: `TURI: Le dixième jour, j'ai ouvert la cage. J'ai dit : s'il trouve, on trouvera. Il est parti derrière nous, dans les racines.
TURI: Il revient, des fois. Avec une fleur. Je crois qu'il se moque.
TURI: Au bout, il y a une dalle. À trois, elle bouge d'un doigt. On n'est jamais arrivés au deuxième.
*set ter_dalle
Un doigt à trois. À cinq, avec un peu de mauvaise humeur, ça peut faire une main.` },
    { q: 'On sort d\'ici. Tous.', if: () => F.ter_phrase && F.ter_dalle, keep: 1, do: async () => { await terSortir(); return 'end'; } },
    { q: 'Soufflez un peu.', end: 1 },
  ]);
}
async function terSortir() {
  await D(`*sfx eau
LEI: La première porte. L'eau passe par-dessus le seuil, maintenant.
PEPPE: La pompe est arrêtée. La mine rend l'eau. Il fallait bien que ça arrive un dimanche.
*walk 1660 800 r
*noir
*sfx pas
Un boyau, des racines, des marches taillées pour des gens plus petits que moi. Et au bout, la dalle.
*sfx pierre
*shake 14
Un doigt. Trois. Une main. Puis elle se coince contre quelque chose, dehors, et plus rien à faire.
*place 1500 868 r
*met LEI 1340 862 r
*set ter_fente`); terMonte(575, presse() ? .01 : 11); await D(`*jour
*wait 400
Un trait de soleil. Sarino ferme les yeux. Peppe jure en allemand, très doucement.
TURI: Nous, on passe. On a maigri exprès. Mais pas Melo. Pas avec cette jambe raide.
MELO: Allez-y. Je garde la maison.
*sfx eau
En bas, l'eau vient de trouver la première marche.`);
  const i = await choose(['Je reste avec Melo. Leïla fait sortir les trois autres.', 'Nous sortons élargir le trou. Melo attend ici, une heure, tout seul.']);
  F.ouvriers = i === 0 ? 'blesse' : 'secours'; gagne('ter_choix', 10);
  if (i === 0) { await D(`Leïla, emmène-les. Moi, je reste.
LEI: L'eau monte.
Je sais nager. J'ai même un diplôme.
LEI: Une heure. Après, je redescends te chercher moi-même, et tu n'aimeras pas le ton.
*vers LEI 1600 806
*noir
*sfx pas
*set ter_seuls
*place 1530 884 r
*wait 500`); terMonte(900, 7); await terTient('crouch', `*jour
*wait 700
*sfx eau
MELO: Vous avez une femme, professeur ?
J'ai un chapeau.
MELO: Moi, avant la mine, j'étais maçon. Deux hivers à la villa Malaspada, du côté d'Aci. Des monstres en pierre plein le mur. C'est moi qui ai refait le monte-plats.
MELO: Il tient soixante-dix kilos. J'ai essayé avec mon cousin. On est restés coincés entre deux étages. On avait une tourte, on n'a pas crié tout de suite.`); terMonte(1290, 9); await terTient('crouch', `*sfx eau
Et pour entrer, dans cette villa ?
MELO: Par la grille, si on est riche. Sinon, la petite porte verte, à droite. L'anneau se tourne à l'envers. Je l'ai monté un lundi.
*wait 900`); await D(`*noir
*sfx eau
N: Une heure passa, puis une autre. L'eau prit la mosaïque, puis la barbe du dieu. Pour qu'il ne dorme pas, je lui ai raconté Troie. Il était pour les Troyens.
*set ter_noyee`); G.hero.cache = 1; await D(`*jour
*sfx splash
*wait 900
Une attelle, son foulard rouge, un barreau d'échelle. Je le prends sur mon dos, et nous montons vers le trait de soleil. Il s'excuse à chaque marche. Il y en a quarante.
*noir`); G.hero.cache = 0; }
  else await D(`On revient. Avec une corde, un brancard et de quoi pousser.
MELO: On me l'a déjà dit, ça. Une fois.
*wait 600
Je détache ma montre.
Elle s'est arrêtée dans le puits. Gardez-la. Tant que je ne suis pas revenu la chercher, il ne s'est pas passé une minute.
*wait 300
MELO: C'est une montre qui ne marche pas, professeur.
C'est la seule à qui je fasse confiance.
TURI: Petit. Chante. Qu'on t'entende d'en haut.
MELO: Je chante faux.
SARIN: On sait. Comme ça, on sera sûrs que c'est toi.
*vers LEI 1640 800
*noir
*sfx pas
Nous rampons vers le jour. Derrière nous, dans le noir, Melo chante. C'est épouvantable. Je n'ai jamais rien entendu d'aussi rassurant.`);
  await go('ter_temple', 'def');
}

/* ================= LE TEMPLE ================= */
const TERVEILLE = tour('Il porte ses caisses une par une, en marchant sur des œufs. Il a choisi le côté du camion qui est à l\'ombre.', 'Il a peur de sa propre cargaison. Un homme qui a peur obéit au premier bruit venu.');
/* un personnage arrive à pied par ces points, même s'ils sont hors du sol où l'on marche */
const terArrive = async (a, L, flip) => { [a.x, a.y] = L[presse() ? L.length - 1 : 0]; if (!presse()) await suit(a, L); [a.x, a.y] = L[L.length - 1]; a.flip = flip; };
/* le tambour bascule de la dalle, roule devant le camion, hésite et se couche contre les rochers, au bout de la rangée : un tour tous les 503 pixels (pi fois son diamètre) */
let terRoule = 0;
async function terRouleTambour() {
  const P = ROOMS.ter_temple.props, va = (x, ms) => { for (const [k, c] of [['flanc', { dx: x }], ['roue', { dx: x, rot: x * 360 / 503 }]]) { const f = P[k].fx || (P[k].fx = {}); for (const q in c) f[q] = { v0: valeurFx(f[q], q), v1: c[q], t: G.time, d: ms / 1000 }; } return new Promise(r => setTimeout(r, presse() ? 0 : ms)); };
  P.flanc.fx = P.roue.fx = null; for (const x of [1440, 1520, 1600]) COMMANDES.poussiere(x, 846, 1.6); shake(18); sfx('eboulis'); terRoule = 1;
  await va(930, 2700); sfx('pierre'); COMMANDES.poussiere(2490, 860); await va(872, 560); await va(906, 480);
  terRoule = 2; for (const x of [2400, 2480, 2550]) COMMANDES.poussiere(x, 860, 1.5); shake(16); sfx('eboulis'); await new Promise(r => setTimeout(r, presse() ? 0 : 500));
}
R('ter_temple', {
  ch: 15, name: 'Le vieux temple', bg: 'bg_ter_temple', bgs: ['pr_ter_camiond', 'pr_ter_tambourcorde', 'pr_ter_tambourroue', 'pr_ter_tambourflanc'], amb: 'montagne', music: () => F.ter_libre ? 'temple' : 'danger', sc: [790, 292, 1050, 445],
  walk: [[215, 805], [760, 800], [1000, 804], [1500, 800], [1900, 790], [2480, 782], [2510, 800], [2480, 890], [2450, 945], [2385, 965], [2300, 1035], [620, 1048], [480, 1035], [395, 985], [350, 940], [225, 895]],
  obs: [{ si: () => 1, p: [[1392, 766], [1634, 766], [1664, 842], [1356, 842]] }, { si: () => F.ter_camionla, p: pave(1755, 790, 2375, 824) }],
  fg: [{ z: 2000, p: [[0, 562], [85, 580], [185, 620], [197, 650], [196, 700], [178, 800], [172, 850], [155, 880], [158, 905], [260, 925], [350, 952], [365, 1000], [355, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 420], [2800, 470], [2775, 520], [2700, 580], [2702, 660], [2695, 720], [2600, 725], [2570, 745], [2545, 830], [2525, 895], [2488, 915], [2485, 950], [2420, 965], [2395, 1030], [2390, 1080], [2858, 1080]] }],
  entry: { def: [1330, 870, 'r'] },
  async first() {
    const melo = F.ouvriers === 'blesse';
    await D(`On sort par une fente entre deux pierres, de profil, en rentrant le ventre.
Le soleil. Il est déjà bas. Nous sommes descendus le matin, et il doit être sept heures du soir. Au fond, personne ne tient les comptes.
Un géant couché, des colonnes par terre, des lauriers-roses en fleur, et la mer tout au bout. C'est donc ici que l'oiseau faisait ses courses.
${melo ? `Melo est juste dessous, le dos contre la dalle. L'eau s'est arrêtée à la vingtième marche. Pour l'instant.
LEI: Baisse-toi ! Il est arrivé juste derrière nous. On n'a jamais pu descendre au village.` : `LEI: Sarino, Peppe, Vanni : derrière les colonnes. Vite.
Pourquoi vite ?`}`);
    await terTient('crouch', `*vers LEI 860 830${melo ? '\nQui ça ?' : ''}
*sfx moteur
LEI: Lui.`);
    const sbi = ROOMS.ter_temple.actors.sbi; F.ter_camionla = 1; COMMANDES.dehors('sbi'); COMMANDES.bouge('camion', 1100, 0, 1);
    await terTient('crouch', '*cam 1700\n*sfx moteur\n*bouge camion 0 0 2600\n*sfx porte'); sbi.parti = 0; await terTient('crouch', () => terArrive(sbi, [[2085, 838], [1900, 850]], true));
    await terTient('crouch', `Un camion gris, un homme en gris, des caisses. ${parVoie({ ruse: 'C\'est mon ami, le porteur.', equipe: 'Il a dû trouver un téléphone.', action: 'Il a l\'air de bonne humeur. C\'est la bagarre de ce matin.' })}
SBI: Dynamit. Vorsicht. Vorsicht.
Il se parle à lui-même. Il recommande la prudence.
LEI: Il va faire sauter le temple. Avec Melo dessous.
*cam x`);
  },
  actors: {
    lei: { c: 'LEI', x: 1000, y: 850, manies: [7], talk: () => terLeilaTemple(), look: 'Elle a du soufre dans les cheveux et une racine sur l\'épaule. Je ne lui dis pas. Je dois être pire.', pensee: 'Chuchoter avec Leïla|Compter les feuilles dans ses cheveux', on: { ter_corde: 'LEI: Un bout au tambour, l\'autre au camion. Et tu passes la première, pas la marche arrière.', '*': 'LEI: Plus tard. Regarde ce qu\'il fait.' } },
    sbi: { c: 'SBI', x: 1900, y: 850, flip: true, if: () => F.ter_camionla && !F.ter_libre, look: TERVEILLE, talk: 'Le tutoyer de loin, avec un briquet et trente kilos de dynamite entre nous ? Non. Il faut lui trouver une occupation.', on: { fouet: () => terLibre('action'), ter_corde: 'L\'attacher, oui. Mais il faudrait d\'abord qu\'il pose sa caisse.', '*': 'Il a les mains pleines de dynamite. Ne lui donnons rien.' }, pensee: { talk: 'Aller lui parler', look: 'Observer le transporteur > Observer encore' } },
    attache: { c: 'SBI', x: 520, y: 806, ko: { fl: true }, fixe: 1, if: () => F.ter_libre && F.ter_libremode === 'action', look: 'Il est à l\'ombre, attaché par ses bretelles. Il a l\'air de trouver ça réglementaire.', pensee: 'Vérifier les bretelles' },   // voie action : il reste attaché du côté des colonnes, loin du camion
  },
  props: {
    oiseau: { img: 'pr_ter_chardonneret', x: 1570, y: 554, z: 827, h: 19, n: 'le chardonneret', if: () => !F.ter_ouvert, look: 'Le chardonneret de Vanni. Il chante, juste au-dessus de la dalle. Tant qu\'il chante, l\'air est bon. C\'est la première chose qu\'on apprend ici.' },
    dalle: { img: 'pr_ter_dalle', x: 1514, y: 846, h: 190.8, z: 799, ombre: 0, if: () => F.ter_attache && !F.ter_ouvert }, corde: { img: 'pr_ter_cordemolle', x: 1553, y: 889, h: 155.3, z: 802, ombre: 0, if: () => F.ter_attache && !F.ter_tire && !F.ter_ouvert }, tendue: { img: 'pr_ter_cordetendue', x: 1618, y: 741, h: 82, z: 803, ombre: 0, if: () => F.ter_tire && !F.ter_ouvert && !terRoule },
    flanc: { img: 'pr_ter_tambourflanc', x: 1536, y: 858, h: 182, z: 866, ombre: 0, if: () => terRoule === 1 }, roue: { img: 'pr_ter_tambourroue', x: 1560, y: 858, h: 164, z: 867, ombre: 0, if: () => terRoule === 1 }, couche: { img: 'pr_ter_tambourseul', x: 2484, y: 856, h: 178, z: 852, ombre: 0, if: () => terRoule === 2 || F.ter_ouvert },   // le tambour qui roule, puis couché au bout de la rangée
    tambour: { get img() { return F.ter_attache ? 'pr_ter_tambourcorde' : 'pr_ter_tambour'; }, x: 1514, y: 846, h: 190.8, z: 800, ombre: 0, n: 'le tambour de colonne', if: () => !F.ter_ouvert && !terRoule, at: [1500, 868, 'b'], look: () => D(F.ter_attache ? 'La corde est passée deux fois autour, crochet dedans. Il ne manque que des chevaux. Ou un moteur.' : 'Un tambour de colonne. C\'est lui qui bloque la dalle. Une tonne et demie, à vue de nez, et il a pris ses habitudes.'), push: tour('*pose pousse\nIl ne me remarque même pas.', '*pose pousse\nLEI: Ton dos, Indy.\nMon dos ne me parle plus.'), on: { ter_corde: () => { if (!F.ter_libre) return D('Pas sous le nez d\'un homme qui tient de la dynamite.'); F.ter_attache = 1; return D('*lose ter_corde\n*sfx metal\nDeux tours, le crochet dans une cannelure. Le tailleur de pierre avait prévu ma visite, avec vingt-cinq siècles d\'avance.'); }, fouet: '*sfx fouet\nLe fouet tient bon. C\'est moi qui glisse.', ter_ardoise: 'Il ne sait pas lire.' }, pensee: { push: 'Pousser le tambour > Pousser encore', look: 'Évaluer le tambour' } },
    trou: { img: 'pr_ter_trou', x: 1509, y: 846, h: 299.9, z: 800, ombre: 0, n: 'le passage', if: () => F.ter_ouvert, at: [1322, 872, 'r'], look: 'Un trou noir, des racines, et quelqu\'un qui respire. Il est temps.' },
    camion: { get img() { return F.ter_tire ? 'pr_ter_camiond' : 'pr_ter_camion'; }, x: 2060, y: 822, h: 425, n: 'le camion gris', if: () => F.ter_camionla, at: [1690, 862, 'r'], near: 1, look: () => D(!F.ter_libre ? 'Un camion gris, sans plaque. Tant que son propriétaire est à côté, je le regarde de loin.' : F.ter_demain ? 'Le journal de demain est toujours sur le siège. Il commence à dater.' : `*set ter_demain
Sur le siège, un journal. Daté du 17 juillet. « Éboulement au vieux temple. Aucune victime. »
Demain matin, tout le pays lira ça. Kessler a déjà vendu la nouvelle. Il ne restait qu'à envoyer quelqu'un la rendre vraie.
*pts ter_demain 5`), take: () => { if (!F.ter_libre) return D('Il a les yeux partout, sauf sur ses pieds. Occupons-nous d\'abord de lui.'); if (F.ter_cordeprise) return D('Le reste, c\'est de la dynamite. J\'ai promis au doyen.'); return D('*set ter_cordeprise\n*give ter_corde\nUne corde de charretier, sous la bâche. Avec un crochet.'); }, use: () => terCamion(), pensee: { take: 'Fouiller l\'arrière du camion', use: 'Démarrer le camion', look: 'Regarder dans la cabine' } },
    melo: { img: 'pr_ter_melo', x: 1712, y: 892, h: 212, if: () => F.ter_melodehors },   // assis au soleil, sa jambe dans son attelle
    casquette: { img: 'pr_ter_casquette', x: 556, y: 683, h: 32, n: 'la casquette', if: () => !F.ter_ouvert, at: [560, 826, 'b'], near: 1, look: 'Une casquette rapiécée, un bout de craie. Elle est arrivée avant nous. Elle a suivi l\'oiseau, elle. Personne ne lui avait dit que c\'était impossible.' },
  },
  hs: {
    colonnade: { n: 'la colonnade', p: [[172, 205], [215, 165], [610, 0], [718, 0], [716, 60], [702, 120], [690, 452], [180, 442]], at: [700, 830, 'b'], look: 'Des colonnes debout, sur deux rangs. Le son y rebondit de l\'une à l\'autre et revient avec un petit retard, comme un élève à qui on souffle.', use: () => F.ter_libre ? D('*sfx pierre\n*wait 300\n*sfx pierre\nTrois coups me répondent. Elle est toujours là. Elle attend.') : terLibre('equipe'), pensee: { use: 'Frapper trois coups sur une colonne', look: 'Écouter l\'écho de la colonnade' } },
    degres: { n: 'les degrés', p: [[132, 446], [690, 458], [694, 476], [668, 560], [576, 592], [132, 500]], at: [540, 830, 'b'], look: 'Des marches hautes comme mon genou. Le temple était pour le dieu, et le dieu avait de grandes jambes.' },
    tete: { n: 'la tête du géant', r: [716, 584, 160, 140], at: [860, 840, 'b'], look: tour('Un télamon. Il portait le toit du temple sur ses avant-bras, avec ses frères. Le toit est tombé, et il s\'est couché, comme après une longue journée.', 'L\'oreille est percée. Profond. Il en sort un filet d\'air, et le bruit des bottes de l\'homme en gris, qui est à trente mètres.'), use: () => terOreille(), pensee: { use: 'Parler dans l\'oreille du géant', look: 'Regarder le géant > Regarder son oreille' } },
    coude: { n: 'le coude du géant', p: [[666, 700], [670, 545], [698, 452], [760, 448], [812, 476], [900, 494], [885, 548], [800, 540], [738, 600], [714, 690]], at: [740, 836, 'b'], near: 1, look: 'Un bras épais comme une barque, replié derrière la tête, comme un homme qui fait la sieste. Au creux du coude, dans la fente entre deux blocs, quelque chose de rond et de gris.', take: async () => { if (await trouve('ter_drachme')) await D('*pose reach\nUne monnaie d\'argent. Un aigle d\'un côté, un crabe de l\'autre. Akragas, cinquième siècle avant notre ère.\nQuelqu\'un a voulu payer le géant. Il a gardé la pièce, et il n\'a rien promis.'); else await D('Il n\'a plus que de la mousse au creux du bras. Et une patience infinie.'); }, pensee: { take: 'Glisser les doigts dans la fente du coude', look: 'Regarder le bras du géant' } },
    pied: { n: 'le pied du géant', r: [1785, 545, 116, 218], look: 'Un seul pied. L\'autre manque. Aucune trace de cassure. On dirait qu\'il est parti en avant.' },
    lauriers: { n: 'les lauriers-roses', p: [[1108, 350], [1180, 230], [1330, 172], [1470, 200], [1600, 330], [1590, 405], [1440, 485], [1400, 508], [1290, 500], [1190, 430]], look: tour('Des lauriers-roses, hauts comme des maisons. Superbes, et mortels de la racine à la fleur. L\'oiseau ne les mange pas. Il les apporte.', 'Le vent sent la mer, la résine et presque pas le soufre. Derrière les colonnes, trois hommes sont en train de respirer très lentement, pour faire durer.') },
    mer: { n: 'la mer', r: [1640, 260, 520, 230], look: 'La mer d\'Afrique, avec le soleil posé dessus. Les gens d\'ici la voient tous les soirs. Beaucoup n\'y sont jamais allés. C\'est à trois heures de mule, et il faut un jour de congé.' },
    acropole: { n: 'le temple d\'en face', r: [2260, 285, 430, 155], look: 'Un autre temple, sur l\'autre colline. Quand un dieu n\'écoutait pas, on allait se plaindre au voisin.' },
    dominos: { n: 'les colonnes couchées', r: [1900, 605, 790, 140], at: [2280, 830, 'b'], look: 'Couchées dans l\'herbe, un matin de tremblement de terre. Les tambours sont restés en rang, dans l\'ordre. On dirait un saucisson de dieu, coupé et jamais servi.' },
    chemin: { n: 'le chemin du village', r: [2560, 440, 130, 200], at: [2440, 830, 'r'], exit: async () => { await D('Pas sans Melo.'); return null; }, look: 'Derrière les lauriers, un sentier de chèvres. On le devine plus qu\'on ne le voit. De l\'autre côté de la colline, il y a le village.', pensee: 'Rentrer au village|Regarder le sentier' },
  },
});
async function terLeilaTemple() {
  await tree('ter_lei6', [
    { q: 'Comment on s\'en débarrasse ?', if: () => !F.ter_libre, a: `LEI: Il est seul, il a chaud, et il a peur de sa dynamite. Il obéit à la première voix qui a l'air sûre d'elle.
LEI: Ce temple renvoie les sons comme il veut. Sers-t'en. Ou alors fais comme d'habitude, et vise bien.` },
    { q: 'Et Melo ?', if: () => !F.ter_ouvert, a: () => D(F.ouvriers === 'blesse' ? 'LEI: Il respire. Il demande si on a fini de regarder le paysage.' : 'LEI: Il chante toujours. Je n\'aurais jamais cru dire ça : pourvu que ça dure.') },
    { q: 'La petite est ici.', a: `LEI: Je sais. Elle m'a tiré la manche, tout à l'heure. Quand je me suis retournée, il n'y avait personne.
LEI: Son père est derrière la troisième colonne, et elle derrière la septième. Aucun des deux ne sait que l'autre est là. Finissons vite, Indy.` },
    { q: 'J\'y vais.', end: 1 },
  ]);
}
async function terOreille() {
  if (F.ter_libre) return D('Je lui souhaite une bonne nuit. Ça résonne jusqu\'au bout du temple. Quelqu\'un rit, derrière une colonne. Un petit rire, sans la voix.');
  const i = await choose(['« Zurück zur Villa. Zu Fuß. »', 'Un simple bonjour.', 'Me taire.']); if (i === 2) return D('Pour une fois.');
  if (i === 1) return D('*sfx souffle\nVOI: Bonjour.\n*geste SBI 5\nSBI: ... Guten Tag?\nMa voix est sortie à l\'autre bout du temple, plus grave et mieux habillée. Il a répondu à une colonne. C\'est très prometteur.');
  return terLibre('ruse');
}
/* éloigner l'homme en gris : trois façons, au choix */
async function terLibre(m) {
  if (F.ter_libre) return D('Il est occupé.');
  if (m === 'ruse') await D(`Je colle ma bouche à l'oreille de pierre, et j'imite quelqu'un que je n'aime pas.
*wait 300
VOI: Zurück zur Villa. Zu Fuß.
La voix sort entre deux colonnes, à trente mètres d'ici. Plus grave, plus lente. Kessler, en mieux.
*geste SBI 5
SBI: Herr Kessler? Zu Fuß?
VOI: Es ist eine Übung.
*wait 700
SBI: Jawohl.
« À pied. C'est un exercice. » Il pose sa caisse, il claque des talons devant une colonne, et il part vers Catane. Cent dix kilomètres.
*sort SBI chemin
LEI: Tu n'as pas honte ?
Il a pris le côté à l'ombre. Il est heureux.
*wait 300
LEI: Une voix sans visage, et un homme obéit. C'est exactement ce que Kessler vend.
Je sais. Je n'ai pas aimé que ça marche.`);
  else if (m === 'equipe') await D(`*sfx pierre
*wait 260
*sfx pierre
*wait 260
*sfx pierre
Trois coups sur la pierre.
*wait 600
*sfx pierre
Trois coups répondent, du fond de la colonnade. Je connais cette main.
*geste SBI 5
SBI: Wer ist da?
Trois coups, plus loin. Il suit. Trois coups, encore plus loin. Il suit toujours.
*sort SBI chemin
SBI: Hallo?
Une tresse passe derrière un laurier. L'homme en gris la suit, avec ses bottes, son pistolet et sa bonne volonté. Elle connaît tous les trous de cette colline. Lui va en découvrir un.
*sfx eboulis
SBI: ... Hilfe?
LEI: Une citerne ?
Vide. Il ne risque rien. Il est même à l'ombre.
*wait 300
*sfx pierre
Un coup, très sec. En langue du fond, je crois que ça veut dire « et voilà ».`);
  else await D(`Je vise la caisse. Pas l'homme : la poignée.
*pose fouet
*sfx fouet
*wait 200
*sfx bois
SBI: Mein Fuß!
LEI: De la DYNAMITE, Indy !
Elle est stable.
LEI: Tu en étais sûr ?
Maintenant, oui.
Il saute sur un pied, il tourne, et il rencontre mon poing à mi-chemin. J'ai retenu le coup. Lui aussi, je crois : il avait surtout envie de s'asseoir.
*walk 1822 862 r
*sfx coup
*tombe SBI
*wait 700
*noir
Je l'attache à une colonne avec ses bretelles. Côté ombre. Je ne suis pas un monstre.`);
  if (m === 'action') { G.hero.x = 1690; G.hero.y = 868; }
  F.ter_libre = 1; F.ter_libremode = m; gagne('ter_libre', 15); music('temple');
  await D((m === 'action' ? '*jour\n' : '') + 'Le camion est à nous, avec tout ce qu\'il y a dedans. Et le tambour nous attend.');
}
async function terCamion() {
  if (!F.ter_libre) return D('Sous son nez ? Il a de la dynamite dans les bras. Je préférerais qu\'il ne sursaute pas.');
  if (!F.ter_attache) return D('Le moteur tourne rond. Mais pour l\'instant, il ne tire rien. Il faudrait l\'atteler à ce tambour.');
  const h = G.hero, tirer = (dx, ms) => Promise.all(['camion', 'tendue', 'tambour'].map(k => COMMANDES.bouge(k, dx, 0, ms)));   // le camion, la corde et le tambour avancent ensemble
  await D('*noir\n*sfx porte\n*wait 300\n*sfx moteur\n*wait 700'); F.ter_tire = 1; h.cache = 1; [h.x, h.y] = [1760, 900]; G.camFixe = 1860;   // le camion fait demi-tour, la corde passe à l'arrière, Indy est au volant
  await D(`*jour
*sfx moteur
*shake 10
Première. La corde se tend. Le géant me regarde faire.`); sfx('eboulis'); COMMANDES.poussiere(1514, 840); await tirer(16, 500); await tirer(10, 260); COMMANDES.bouge('camion', 60, 0, 900);
  await Promise.all([terRouleTambour(), D('Le tambour bascule, roule, hésite, et va se coucher au bout de la rangée, contre les autres. Vingt-cinq siècles qu\'elles tombent l\'une après l\'autre. J\'ai fourni la suivante.')]);
  await D('*noir'); COMMANDES.bouge('camion', -40, 0, 1); terRoule = 0; F.ter_ouvert = 1; h.cache = 0; [h.x, h.y, h.dir] = [1322, 872, 'r']; G.camFixe = null; await D(`*sfx pierre
*wait 500
*jour
La corde repart, autour de la dalle cette fois. La dalle se lève comme un couvercle et s'adosse aux jambes du géant. Il n'a rien contre.
*sfx sirene
Trois coups de klaxon. Toute la vallée connaît ce chiffre, maintenant.
*pts ter_ouvert 15`);
  if (F.ouvriers === 'blesse') { await D(`*walk 1400 850 r
*noir
*sfx pas
*wait 300`); h.cache = 1; await D(`*jour
Je redescends quatre marches. Melo me tend les bras, comme un enfant qu'on sort du bain.
MELO: Vous aviez dit cinq minutes.
J'ai compté en minutes siciliennes.
*noir
*sfx pas
*wait 500
*set ter_melodehors`); h.cache = 0; await D(`*place 1560 884 r
*jour
MELO: Je marche. Aidez-moi, mais je marche. Il y a du monde qui regarde.`); }
  else { await D(`*sfx pas
*entre ROC 1690 880 l chemin
Des pas sur le sentier. Rocco, un brancard sur l'épaule, et tout un village en noir derrière lui.
ROC: Poussez-vous, professeur. C'est moi qui les ai mis là.
*vers ROC 1640 866
*noir
*sfx pas
*wait 400`); const roc = actorOf('ROC'); if (roc) roc.parti = 1;   // il est sous la dalle
    await D(`*jour
Il descend seul. La chanson s'arrête au milieu d'une fausse note. On n'entend plus rien, pendant assez longtemps.
MELO: Le brancard, c'est non. Je sors debout. Il y a du monde qui regarde.
*noir
*sfx pas
*wait 500
*set ter_melodehors
*wait 100`); if (roc) roc.parti = 0; await D(`*met ROC 1860 872 l
*jour
MELO: Votre montre, professeur. Elle marche très bien. Il ne s'est pas passé une minute.
Il a fait quatre pas. Au cinquième, Rocco l'a couché sur le brancard, et il a râlé jusqu'au village.`); }
  await terFin();
}
async function terFin() {
  music('emotion'); await D('*noir'); G.noir = 0; if (!HEADLESS) { G.fadeA = 1; G.plan = null; }   // du noir à l'illustration, sans revoir le temple
  F.ter_melodehors = 1; G.hero.x = 1560; G.hero.y = 884; G.hero.dir = 'r'; COMMANDES.met('LEI', 1400, 862, 'r'); if (!actorOf('ROC')) await appear('_ROC', { c: 'ROC', x: 1860, y: 872 }); COMMANDES.met('ROC', 1860, 872, 'l'); tourne(actorOf('ROC'), 'l');
  await art('cine_15b', `N: Ils sont sortis comme on sort de l'église, sans courir, les yeux à demi fermés à cause du soleil.
N: Tout un village montait la colline, en noir, sans parler. Puis quelqu'un a crié un prénom. Puis tout le monde.
N: Nunzia n'a pas crié. Elle a marché jusqu'à son père, elle a levé la tête, et elle l'a examiné longtemps.
NUNZ: T'as maigri.
N: C'était le premier mot depuis vingt-deux jours. Vanni a mis un moment à trouver le sien.
TURI: Et toi, t'as grandi. Je t'avais dit de m'attendre.
*plan b
N: Agata s'est arrêtée devant Rocco. Elle lui a donné une gifle, puis elle l'a serré dans ses bras.
ASSUN: Tes poules mangent comme quatre.`);
  music('mine'); await D(`ROC: Cette invitation, à la villa. Elle est au nom du patron ?
Il faudra que je la lui rende.
ROC: Le plus tard possible.
*enquete gonds
${F.ouvriers === 'blesse' ? 'MELO: La porte verte, professeur. L\'anneau, à l\'envers !' : 'ROC: Ce soir, je serai derrière le mur de cette villa, avec six hommes et une échelle. J\'ai perdu quatre hommes trois semaines. Je ne vais pas en perdre un cinquième.'}
LEI: Il nous reste quatre heures, un camion gris et un costume à trouver.
Un costume ?
LEI: C'est une soirée masquée, Indy. Pas une soirée en cuir.`);
  await suivant('G: Catane. Une villa pleine de monstres. Les pires n\'étaient pas sur le mur.');
}
