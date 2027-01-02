'use strict';
/* CHAPITRE 15 — MESSINE. Le train des ombres. Du 15 juillet 1939 au matin jusqu'au 16 juillet à l'aube.
   Le monastère (l'étui et la poule), le barrage (deux ordres, choix F.train), la gare de Fiumelento (la chèvre, la voie 2), le camp, puis la nuit (F.rou_nuit),
   verrou selon la voie, et le train (F.rou_tu : à partir de là, Indy et Leïla se tutoient). */
CH[14] = {
  titre: 'Le train des ombres', lieu: 'Messine et la ligne de Catane', ville: 'Messine', date: '15 juillet 1939', image: 'cine_14a', debut: 'rou_couvent', entree: 'def',
  but: () => F.rou_tu ? 'Voir ce que ce train transporte, et en descendre vivants.' : F.rou_voie ? 'Monter, cette nuit, dans un train qui n\'existe pas.' : F.train ? 'Libérer la voie 2 de la petite gare, sans que le chef s\'en mêle.' : 'Rejoindre la gare de Fiumelento sans être reconnu.',
  resume: 'Deux inspecteurs attendent Indy à Messine. Frère Angelo peut lui faire une place parmi ses musiciens. Il reste à retrouver un train qui circule toutes les nuits et ne figure sur aucun horaire.',
  acquis: { f: { train: 'registre', rou_tu: 1, rou_etiquettes: 1, rou_amiral: 0, rou_mineurs: 1 }, inv: [] },
  async intro() {
    music('gare');
    await art('cine_14a', `N: Messine, 15 juillet 1939, quatre heures et demie du matin. Le passeur nous a déposés sur le quai et il est reparti sans éteindre son moteur. Il a dit que c'était la dernière fois. Il l'a dit deux fois.
*sfx train
N: Sur un mur de la gare, une affiche. Mille lires de récompense.
G: Ils ont réussi le chapeau. Pour le visage, ils offrent mille lires à qui trouvera mieux.
LEI: On a dû dicter votre signalement au téléphone.
G: À qui ?
LEI: À un enfant. Pressé.
*wait 400
N: Deux inspecteurs remontent le quai, un carnet à la main. Ils s'arrêtent devant chaque chapeau. Bientôt le mien.`);
    await enquete('chaise');
    await go('rou_couvent', 'def');
  },
};
C('GAM', 'Un gamin', '#ffe6a0', null); C('MEC', 'Le mécanicien', '#c8d0a8', null);

/* ---------- objets ---------- */
I('rou_etui', 'l\'étui du violoncelle', { look: tour('Il pèse vingt livres à vide. Dedans : mon fouet, ma lampe, quelques plumes. C\'est l\'étui le plus honnête de Sicile, il ne prétend pas contenir de la musique.', 'Il sent la colophane et la poule. J\'ai fini par trouver que ça se marie bien.'), use: 'J\'ouvre ? Non. Tant qu\'il est fermé, je suis musicien.' });
I('rou_orange', 'l\'orange énorme', { look: 'Une orange grosse comme une tête de bébé. Deux livres, au bas mot. Elle doit avoir sa propre marée.', use: 'Je n\'ai pas trois jours devant moi.' });
I('rou_petite', 'la petite orange', { look: 'Une orange de taille ordinaire. Elle n\'impressionnera personne, et surtout pas une professionnelle.', use: 'Je la garde. On a toujours besoin d\'une orange.' });
I('rou_partition', 'l\'œuvre de frère Angelo', { look: tour('« Pour violoncelle seul. » Cinq pages de portées, et pas une note. En haut, une indication : « Très lent ».', 'Page trois, une rature. Il a donc hésité.'), use: 'Je la joue mentalement. Je me trompe à la deuxième page.' });
I('rou_affiche', 'mon portrait', { look: tour('Un chapeau, un nez, un fouet, deux épis de maïs au bout des bras. J\'ai compté les doigts. Cinq d\'un côté. De l\'autre, il a continué.', 'Dans le coin, un timbre de vingt centimes et le cachet de la préfecture. C\'est ce qu\'il y a de plus ressemblant.'), use: 'Je me compare. Non. Vraiment non.' });
I('rou_cle', 'la clé de l\'aiguille', { look: 'Une clé carrée, lourde comme un marteau. Sur la plaque de laiton : « Voie 2. Ne pas ». La suite est usée.' });
I('rou_drapeau', 'le drapeau rouge', { look: 'Le drapeau rouge de réserve. Le chef l\'a repassé. Devant ça, n\'importe quel mécanicien freine d\'abord et réfléchit ensuite.', use: 'Pas ici. On ne brandit pas un drapeau rouge en Italie sans une locomotive en face.' });
I('rou_supplement', 'le supplément vert', { look: () => D(`« Supplément à l'horaire. Train 913. Passage à ${rouHeure()}. Voie 2. Arrêt de service : huit minutes. » L'encre est encore fraîche. Il n'a jamais rien existé de plus officiel.`), use: 'Je ne suis pas chef de gare. Sur moi, ça ne fait aucun effet.' });
I('rou_miroirs', 'les réflecteurs du théâtre', { look: 'Quatre réflecteurs de fer-blanc, polis au blanc d\'Espagne. Ils ont éclairé la mort de Roland six cents fois.' });
I('rou_disque', 'le disque d\'Anna Weiss', { look: '« Weiss, Anna. Colmar, boulangerie. Usage : faire signer les fils. »\n*wait 500\nJ\'ai relu la dernière ligne. Elle dit bien ça.', use: 'Ce n\'est pas à moi de l\'écouter.' });
const rouHeure = () => F.train === 'imite' ? '23 h 49' : '23 h 57';
X('rou_partition', 'rou_etui', () => D('Je glisse l\'œuvre dans l\'étui. Je la ressors. Sans elle, je suis un homme avec une boîte.'));
X('rou_affiche', 'rou_orange', () => D('Côte à côte, la ressemblance est meilleure qu\'avec moi.'));

RELIQUE('tari', 14, 'le tarì du roi Roger', 'Une piécette d\'or frappée à Messine vers 1140, sous un roi normand. D\'un côté, une croix. De l\'autre, une inscription en arabe. À l\'époque, on trouvait plus simple d\'écrire dans toutes les langues que d\'en interdire une.');
RELIQUE('gantelet', 14, 'le gantelet de Roland', 'Une main de laiton, longue comme un pouce, perdue par une marionnette sicilienne. Elle tient encore quelque chose. L\'épée est partie avec un enfant de Taormine.');
COUPURE('journal_mes', 14, 'Le journal du 15 juillet 1939', 'Paris a fêté hier le cent cinquantième anniversaire de la prise de la Bastille. Des soldats anglais ont défilé sur les Champs-Élysées. On les a applaudis pour le pas et pour l\'intention.\nLe comte Ciano visite l\'Espagne. Il y aura des taureaux.\nLe peintre Alphonse Mucha est mort à Prague. Il laisse des saisons, des fleurs et des dames qui n\'ont jamais été pressées.\nÀ l\'Exposition de New York, une maison d\'automobiles promet que, vers 1960, les voitures se conduiront toutes seules. Le conducteur pourra lire. On ne dit pas quoi.');

/* ---------- objectifs et indices ---------- */
OBJ(14, 'etui', 'Récupérer l\'étui du violoncelle', () => 1, () => F.rou_nid, ['L\'étui est resté ouvert sous les arcades. Il est habité.', 'Perpétue couve tout ce qui est rond, et elle préfère toujours le plus gros. Frère Angelo la connaît bien.', 'Décroche la plus grosse orange avec le fouet, puis pose-la dans le panier de paille. Perpétue déménagera.']);
OBJ(14, 'siffle', 'Se renseigner sur le train de Kessler', () => !F.train, () => F.rou_siffle, ['Quelqu\'un écoute le ciel depuis ce matin, sous un cyprès.', 'Leïla connaît l\'heure du train, et même sa voix.', 'Demande à Leïla : « Et le train de Kessler ? » Retiens comment il siffle, ça peut servir devant un homme qui en rêve.']);
OBJ(14, 'barrage', 'Passer le barrage', () => F.rou_descendre || G.s.seen['room:rou_barrage'], () => F.train, ['Le carabinier laisse passer les musiciens. Encore faut-il jouer.', 'Frère Angelo a une œuvre pour violoncelle seul, faite pour ceux qui n\'ont pas de violoncelle. Ensuite, il faudra aider le carabinier à choisir entre ses deux ordres.', 'Demande sa partition à frère Angelo. Devant le carabinier, dis que tu es musicien : ne rien faire, lever un doigt, tourner la page. Puis imite le train, ou montre-lui dans le registre l\'entrée du 20 juin.']);
OBJ(14, 'gare', 'Rejoindre la petite gare', () => F.train, () => G.s.seen['room:rou_gare'], ['Le barrage ne barre plus rien.', 'Le carabinier attend depuis des semaines de lever sa barrière pour quelqu\'un.', 'Au barrage, prends la route de la gare.']);
OBJ(14, 'horaire', 'Comprendre comment un train se met à exister', () => voie('ruse') && G.s.seen['room:rou_gare'] && !F.rou_nuit, () => F.rou_num && F.rou_article, ['Le chef de gare regarde tous les soirs un train qui n\'est pas dans l\'horaire. Ça le rend malheureux.', 'Il répond à tout, pourvu qu\'on lui parle de trains : le prochain, celui de 23 h 57, et ce qu\'il faudrait pour l\'y inscrire.', 'Demande au chef de gare le prochain train, puis le train de 23 h 57, puis : « Et s\'il était dans l\'horaire ? »']);
OBJ(14, 'voie2', 'Libérer la voie 2', () => G.s.seen['room:rou_gare'], () => F.rou_voie, ['Le chef ne quitte son poste que si un train est en retard. Aucun train n\'est jamais en retard.', 'La chèvre du barrage a suivi. Elle ne mange que du papier timbré. Il y en a sur mon portrait.', 'Demande au chef de gare si la voie 2 est toujours aussi chargée. Prends l\'affiche, pose-la sur la voie. La chèvre arrête le 17 h 12, le chef part à sa rencontre. Prends alors la clé et le drapeau dans son bureau, puis ouvre l\'aiguille et range les wagons.']);
OBJ(14, 'monter_r', 'Monter dans le train, par la ruse', () => F.rou_voie && voie('ruse'), () => F.rou_tu, ['Le chef de gare est le seul homme de Sicile à qui ce train obéirait. Mais pour lui, il n\'existe pas.', 'Il entrerait dans l\'horaire avec une feuille verte. Frère Angelo a une presse, et du papier vert.', 'Demande du papier à frère Angelo, puis imprime : train 913, 23 h 57 (ou 23 h 49 si tu as imité la locomotive), voie 2, huit minutes. Donne la feuille au chef de gare, cette nuit.']);
OBJ(14, 'monter_e', 'Monter dans le train, tous ensemble', () => (F.rou_voie || F.rou_voie2) && voie('equipe'), () => F.rou_tu, ['Il faut un feu vert pour le mécanicien, et de quoi occuper quarante hommes.', 'Le théâtre a une rampe, avec des miroirs. Frère Angelo a une œuvre pendant laquelle personne n\'ose bouger.', 'Une fois la voie 2 libre, va au camp. Parle du concert à frère Angelo, prends les réflecteurs de la rampe, puis sers-t\'en cette nuit sur le fanal de l\'aiguille.']);
OBJ(14, 'monter_a', 'Monter dans le train, à ma façon', () => (F.rou_voie || F.rou_voie2) && voie('action'), () => F.rou_tu, ['Un train qui prend une voie de garage ralentit. Un peu.', 'Le bras du château d\'eau passe juste au-dessus de la voie 2. Parles-en à Leïla, près du feu.', 'Une fois la voie 2 libre, va au camp et dis à Leïla que tu peux monter en marche. Puis, cette nuit, grimpe au château d\'eau.']);
OBJ(14, 'spectacle', 'Tenir mon rôle dans la mort de Roland', () => G.s.seen['room:rou_camp'] && !F.rou_nuit, () => F.rou_spectacle, ['Il manque un traître, et j\'ai la tête de l\'affiche.', 'Les marionnettes attendent sur la petite scène, à l\'arrière du camion.', 'Sers-toi des marionnettes. Aucune réponse n\'est mauvaise. Écoute surtout l\'enfant, à la fin.']);
OBJ(14, 'garde', 'Donner au garde une raison de se taire', () => F.rou_tu, () => F.rou_weiss, ['Il fredonne une berceuse, et il lui manque la fin.', 'Son nom est cousu dans le col de son manteau. Les caisses sont rangées par ordre alphabétique.', 'Lis l\'étiquette du manteau, cherche à la lettre W dans les caisses, puis donne-lui le disque.']);
OBJ(14, 'descendre', 'Quitter le train au bon endroit', () => F.rou_weiss, () => F.rou_fin, ['Avant de partir, on peut encore faire du désordre. Et il y a une petite caisse, à part.', 'Leïla a une idée pour les étiquettes. Écoute aussi les quatre disques. Pour arrêter un mécanicien, il existe une couleur.', 'Parle des disques à Leïla, écoute la petite caisse, puis colle le drapeau rouge à la vitre de la cabine.']);

/* ================= LE MONASTÈRE ================= */
R('rou_couvent', {
  ch: 14, name: 'Sainte-Marie-des-Nuages', bg: 'bg_rou_couvent', amb: 'couvent', music: 'palerme', sc: [780, 246, 1046, 699],
  walk: [[190, 848], [250, 832], [500, 805], [700, 799], [900, 799], [960, 808], [1230, 808], [1360, 818], [1400, 840], [1865, 840], [1905, 802], [2040, 780], [2260, 780], [2700, 804], [2765, 850], [2722, 900], [2715, 1046], [190, 1046]],
  obs: [pave(585, 858, 835, 886), pave(1062, 848, 1182, 874)],
  fg: [{ z: 2000, p: [[0, 0], [150, 0], [60, 120], [35, 210], [150, 215], [150, 330], [100, 340], [98, 850], [125, 885], [130, 925], [175, 945], [175, 1080], [0, 1080]] }, { z: 2000, p: [[2770, 0], [2858, 0], [2858, 1080], [2728, 1080], [2728, 910], [2780, 890], [2775, 840], [2805, 815], [2805, 330], [2750, 280], [2750, 200], [2795, 180]] }],
  entry: { def: [1230, 930, 'f'], rou_barrage: [2600, 880, 'l'] },
  first: `Sainte-Marie-des-Nuages. On monte deux heures dans le brouillard, et le monastère est au-dessus. Il y a des vocations qui commencent par un mal de jambes.
ANG: Bien dormi ?
Trois heures. Comme un accordéon.
ANG: C'est le lit de Calogero. Il s'en plaignait aussi.
*wait 300
*enquete eauTrain
*enquete horaire
*set rou_siffle
En arrivant, j'avais laissé l'étui ouvert sous les arcades, pour l'aérer. Maintenant, il me regarde.`,
  actors: {
    ang: { c: 'ANG', x: 445, y: 905, manies: [6], talk: () => rouAngelo(), look: tour('Frère Angelo. Soixante-dix ans, des sandales, un violon. Je mens depuis vingt ans. Je donnerais cher pour savoir le faire avec cette douceur.', 'Il accorde son violon avant de jouer. Ça ne change rien, mais ça montre du respect.'), pensee: 'Parler à frère Angelo|Observer frère Angelo', on: { rou_petite: 'ANG: Celles de l\'arbre du fond sont meilleures. Celles-ci sont surtout décoratives.', rou_orange: 'ANG: La Présidente ! Vous avez décroché la Présidente ! ... Non, non, c\'est très bien. Elle allait finir par tuer quelqu\'un.', rou_etui: 'ANG: Portez-le comme on porte un oncle endormi. Avec affection, et loin des portes.', rou_partition: 'ANG: Je ne peux pas vous aider. Chacun doit trouver son tempo.', '*': 'ANG: Vous êtes bien aimable. J\'ai fait vœu de ne rien posséder, et ma cellule est déjà pleine.' } },
    lei: { c: 'LEI', x: 2130, y: 880, flip: true, pose: 6, if: () => !F.train, talk: () => rouLeila(), look: 'Leïla a accroché son antenne à un cyprès. Le cyprès se tient droit. Il n\'a jamais eu autant de conversation.', pensee: 'Parler à Leïla|Regarder Leïla écouter le ciel', on: { rou_orange: 'LEI: C\'est une orange, ou vous avez décroché le soleil ?', rou_partition: 'LEI: Je la connais. C\'est ce que donne la radio de Rome quand on coupe le son.', '*': 'LEI: Après. Je suis en train d\'écouter quelqu\'un respirer.' } },
  },
  props: {
    orange: { img: 'pr_rou_orange', x: 1192, y: 408, h: 34, z: 1, if: () => !F.rou_cueilli },
    poule: { img: 'pr_rou_poule', x: 710, y: 884, h: 204, n: 'la poule', if: () => !F.rou_nid && !F.rou_envol, at: [860, 905, 'l'], look: tour('*set rou_vupoule\nUne poule blanche, installée dans l\'étui du violoncelle. Elle couve deux œufs, une boule de pétanque et une poignée de porte.', 'Elle me regarde comme si c\'était moi qui étais dans son étui.'), take: tour('*set rou_vupoule\n*sfx coup\nAïe.', '*sfx coup\nElle frappe toujours au même endroit. C\'est une méthode.', 'J\'ai affronté des gens armés jusqu\'aux dents. Aucun n\'avait un bec.'), on: { rou_orange: 'Par terre, elle n\'en voudra pas. Il lui faut un nid à la hauteur. J\'ai vu un panier plein de paille, au pied du grand oranger.', rou_petite: 'Elle regarde l\'orange. Elle regarde sa boule de pétanque. Elle garde la boule.', fouet: 'Contre une poule ? Il y a des moines qui me regardent.' }, pensee: { take: 'Prendre la poule sous le bras > Réessayer, avec humilité > Réessayer quand même', look: 'Regarder qui dort dans l\'étui' } },
    etuivide: { img: 'pr_rou_etuivide', x: 710, y: 884, h: 204, if: () => F.rou_envol && !F.rou_etuipris },
    perpetue: { img: 'pr_rou_perpetue', get x() { return rouVol(0); }, get y() { return rouVol(1); }, get h() { return rouVol(2); }, z: 885, ombre: 0, if: () => F.rou_envol && !F.rou_nid },
    nid: { img: 'pr_rou_nid', x: 1122, y: 872, h: 99, n: 'le panier de paille', if: () => !F.rou_nid, at: [1122, 910, 'b'], look: 'Un panier rond, de la paille fraîche. Un nid très convenable. Il lui manque un argument.', on: { rou_orange: () => rouNid(), rou_petite: 'Perpétue tend le cou, évalue l\'orange, et se rassoit. Elle a des critères.' } },
    nidpoule: { img: 'pr_rou_nidpoule2', x: 1122, y: 872, h: 108, n: 'Perpétue', if: () => F.rou_nid, at: [1122, 910, 'b'], look: tour('Assise sur deux livres d\'orange, les yeux mi-clos. Je n\'ai jamais été aussi satisfait de quoi que ce soit.', 'Dans trois semaines, il y aura une déception. Ou un miracle. Elle est au bon endroit.') },
  },
  hs: {
    grosse: { n: 'la plus grosse orange', r: [1156, 368, 74, 80], if: () => !F.rou_cueilli, at: [1165, 832, 'b'], look: 'Deux livres, peut-être plus. La branche plie. Les moines ont mis une corde autour du tronc, et un petit écriteau : « Ne pas s\'asseoir dessous ».', take: 'Trop haut. Il me faudrait un bras de plus, et plus long.', on: { fouet: async () => { F.rou_cueilli = 1; await D('*sfx bois\n*pose reach\nLa branche se redresse avec un soupir. L\'orange tombe dans mes bras. Je recule de deux pas.\n*give rou_orange\n*pts rou_orange 5\nANG: La Présidente !'); } }, pensee: { take: 'Cueillir la plus grosse orange', look: 'Évaluer la plus grosse orange' } },
    oranger: { n: 'le grand oranger', p: [[870, 270], [1000, 40], [1240, 20], [1430, 90], [1520, 180], [1480, 300], [1360, 400], [1240, 390], [1130, 660], [1050, 650], [1130, 430], [1000, 380], [880, 350]], at: [1230, 840, 'b'], look: 'Trois cents ans, des oranges en toute saison. Frère Angelo dit que c\'est un miracle modeste. L\'abbé dit que c\'est le fumier.', take: async () => { if (has('rou_petite')) return D('Une suffit. C\'est le jardin des autres.'); await D('J\'en cueille une, sur la branche basse. Taille réglementaire.\n*give rou_petite'); }, pensee: { take: 'Cueillir une orange à portée de main', look: 'Admirer le grand oranger' } },
    scriptorium: { n: 'la porte du scriptorium', r: [255, 466, 188, 322], at: [335, 840, 'b'], look: 'Fermée à clé depuis 1911. Dedans, un moine copie un livre de chants. Il en est à la lettre C. On lui glisse la soupe et on ne pose pas de questions.', open: tour('*sfx porte\n*ouvre scriptorium .4\nVOI: Chut.\n*sfx porte\n*referme', '*sfx porte\n*ouvre scriptorium .25\nVOI: J\'ai dit chut.\n*sfx porte\n*referme', 'Je pose la main sur la poignée.\n*wait 500\nVOI: Non.') },
    tympan: { n: 'le moine de pierre', p: [[242, 440], [252, 350], [300, 285], [360, 266], [420, 288], [470, 350], [478, 455]], look: 'Un scribe, au-dessus de la porte. Le sculpteur l\'a fait sourire. Il devait copier un passage sur le vin.' },
    lierre: { n: 'le lierre', p: [[190, 20], [470, 30], [460, 130], [330, 70], [250, 180], [210, 300], [150, 620], [105, 600], [120, 250]], look: 'Il tient le mur, ou le mur le tient. Les moines ont décidé de ne pas vérifier.' },
    colonne: { n: 'la colonne torsadée', p: [[525, 310], [655, 310], [630, 400], [635, 690], [665, 790], [520, 790], [550, 690], [550, 400]], look: tour('De la mosaïque arabe, sur une colonne grecque, dans un cloître normand. Les ouvriers ne parlaient pas la même langue. On ne voit pas où sont les disputes.', 'Je passe la main dessus. Huit siècles, et pas un carreau qui bouge. Je connais des pays qui tiennent moins bien.') },
    arcades: { n: 'l\'ombre des arcades', p: [[660, 330], [760, 230], [830, 280], [760, 390], [740, 700], [680, 730]], look: 'Vingt degrés de moins qu\'au soleil. C\'est là que se prennent les décisions importantes, comme la sieste.' },
    clocheton: { n: 'la petite fenêtre', r: [840, 60, 80, 105], look: 'Une cellule. Frère Angelo dit qu\'il y a un lit, un clou, et un caleçon qui sèche. La vie contemplative.' },
    galerie: { n: 'la galerie du fond', p: [[1120, 410], [1450, 390], [1530, 450], [1450, 470], [1440, 710], [1160, 710], [1170, 500]], look: 'On y marche en rond depuis 1150. Personne n\'est jamais arrivé, et c\'était prévu.' },
    puits: { n: 'le puits', p: [[1435, 610], [1825, 610], [1820, 760], [1875, 780], [1870, 825], [1380, 825], [1375, 775], [1440, 750]], at: [1620, 868, 'b'], look: tour('Je me penche. Il fait frais, et très noir. Une bouteille pend au bout d\'une ficelle, juste au-dessus de l\'eau.', 'ANG: C\'est du vin de messe !\nIl y a marqué « Marsala ».\nANG: C\'est pour les messes longues.'), use: async () => { if (!F.rou_puits) { F.rou_puits = 1; gagne('rou_puits', 5); return D('Je crie mon nom dans le puits.\n*wait 900\nVOI: ... ones... nes...\nIl a gardé la fin. Depuis Mozia, je n\'aime plus beaucoup qu\'un trou me réponde.'); } return D('Je lui ai déjà dit mon nom. Il a de la mémoire.'); }, pensee: { use: 'Crier dans le puits', look: 'Se pencher au-dessus du puits' } },
    poulie: { n: 'la poulie', r: [1588, 300, 90, 330], look: 'Une roue de fer, une corde neuve. Elle grince en si bémol. Frère Angelo s\'accorde dessus, ce qui explique le violon.' },
    nuages: { n: 'la mer de nuages', p: [[1560, 540], [1700, 480], [1830, 570], [1960, 530], [2080, 560], [2080, 640], [1840, 660], [1830, 600], [1560, 600]], look: 'La Sicile est dessous. D\'ici, elle n\'a ni police, ni gare, ni affiches. Je comprends mieux qu\'on fasse des vœux.' },
    chateau: { n: 'le château d\'en face', p: [[1800, 330], [1860, 280], [1960, 230], [2060, 260], [2100, 310], [1960, 340]], look: 'Un château, sur l\'autre pic. Le baron et l\'abbé sont fâchés depuis quatre cents ans. Ils se saluent quand même, à la longue-vue.' },
    citronnier: { n: 'le petit oranger', p: [[1935, 490], [2060, 370], [2200, 260], [2330, 310], [2430, 480], [2300, 520], [2200, 640], [2130, 640], [2150, 540], [2000, 520]], look: 'L\'arbre du fond. Oranges petites, laides, excellentes. Les moines n\'en parlent pas aux visiteurs.' },
    cloche: { n: 'la cloche du campanile', p: [[2500, 240], [2570, 220], [2630, 260], [2630, 390], [2500, 390]], look: 'Une vraie cloche, qui sonne sept heures à sept heures. Je l\'ai écoutée, ce matin. Elle descend, à la fin. Comme toutes les autres.' },
    cypres: { n: 'le cyprès', p: [[2660, 640], [2650, 520], [2670, 455], [2700, 560], [2695, 640]], look: 'Très droit, très noir, un fil de cuivre autour de la taille. Il capte Rome sans y mettre de passion.' },
    balustrade: { n: 'la balustrade', p: [[1840, 650], [2030, 650], [2030, 720], [2270, 700], [2270, 650], [2780, 640], [2780, 780], [2350, 740], [1840, 730]], look: 'Des colonnettes, et huit cents mètres de vide. On vient y réfléchir. On ne vient pas s\'y appuyer.' },
    route: { n: 'le chemin qui descend', p: [[2640, 800], [2770, 850], [2725, 900], [2725, 1010], [2600, 940]], at: [2660, 880, 'r'], exit: async () => {
      if (!has('rou_etui') && !F.rou_sansetui) { F.rou_sansetui = 1; await D('ANG: Sans l\'étui ? Un homme sans violoncelle, c\'est très suspect. Allez voir, si vous voulez. Mais ne dites pas que vous êtes musicien, on vous croirait.\nEt ensuite ?\nANG: Ensuite, on vous demanderait de jouer.'); }
      if (!F.rou_vignes && !F.train) await D(`*geste LEI 2
*face l
LEI: Jones ! La gare, de l'autre côté du barrage. Je coupe par les vignes avec le poste dans mon panier.
Et si on vous fouille ?
LEI: Il faudra d'abord éplucher les courgettes.
*set rou_vignes`);
      return 'rou_barrage';
    }, pensee: 'Descendre dans les nuages' },
  },
});
/* Perpétue change de nid d'un coup d'aile : de l'étui au panier, à la taille qu'elle a dans chacun */
const VOL = { t: null }, rouVol = i => { const u = VOL.t == null ? 0 : presse() ? 1 : Math.max(0, Math.min(1, (G.time - VOL.t) / .95)); return i === 0 ? 742 + (1118 - 742) * u : i === 1 ? 850 + 2 * u - Math.sin(u * Math.PI) * 150 : 109 - 37 * u; };
async function rouNid() {
  await D(`*pose_la rou_orange 1122 812 20
*lose rou_orange -
Je dépose l'orange dans la paille, et je m'éloigne en sifflotant.
*walk 1400 905 l
*gros 700 800 2
Dans l'étui, Perpétue se lève. Elle regarde sa boule de pétanque. Elle regarde l'orange. Quelque chose se défait en elle.`); VOL.t = null; F.rou_envol = 1; F.rou_perpetue = 1; const P = D('*gros 1000 780 1.8 800'); VOL.t = G.time; sfx('step'); await P; await D('*wait 200\n*sfx step'); F.rou_nid = 1; await D(`*enleve rou_orange
*wait 700
*large
ANG: Elle a tenu trois jours, pour la boule. C'était de l'amour.
Ce n'en est plus ?
ANG: C'est la chair, monsieur. Elle est faible, et l'orange est grosse.
*walk 880 905 l
*set rou_etuipris
*give rou_etui -
Je récupère l'étui. J'y couche mon fouet et ma lampe. Reste le chapeau.
ANG: Gardez-le. Un musicien sans chapeau, où voulez-vous qu'on mette les sous ?
*pts rou_etui 15`);
}
async function rouAngelo() {
  await tree('rou_ang', [
    { q: 'Pourquoi m\'avoir aidé, à la gare ?', a: `ANG: Il y avait deux policiers qui cherchaient un homme seul. Et moi, je cherchais un violoncelle.
ANG: J'ai trouvé que ça faisait beaucoup de solitude pour un même quai.` },
    { q: 'Où est passé le vrai Calogero ?', a: `ANG: Il nous a quittés lundi.
Je suis désolé.
ANG: Elle est couturière. Ils ont l'air très heureux.
*wait 400
ANG: Depuis, nous sommes un quatuor à trois. Ce n'est pas un trio, monsieur. Un trio ne regrette personne.` },
    { q: 'Vous jouez bien ?', a: `*geste ANG 6
ANG: Mal. Depuis quarante ans. Une année, j'ai pris des leçons, et l'église s'est vidée.
Vous étiez devenu bon ?
ANG: Supportable. Les gens ne priaient plus.
*geste ANG 4
ANG: Avant, ils priaient pour que je m'arrête. Avec une ferveur, monsieur !` },
    { q: 'L\'étui est occupé.', if: () => F.rou_vupoule && !F.rou_nid, a: `ANG: Ah. C'est Perpétue. Elle a emménagé vers sept heures, avec ses affaires. Elle couve tout ce qui est rond.
Tout ?
ANG: Elle ne compte pas. Elle compare. Quand elle trouve plus gros, elle change. L'an dernier, elle a couvé l'évêque.
*wait 400
Pardon ?
ANG: Son chapeau. Il l'avait posé.
*set rou_perpetue` },
    { q: 'Il nous faut descendre à la petite gare.', a: `ANG: Il n'y a qu'une route, et un barrage dessus. Le carabinier est un brave garçon. Il a reçu deux ordres contraires, et il essaie d'obéir aux deux. Il ne dort plus.
ANG: Les musiciens passent. Il est très respectueux. Il demande seulement qu'on lui joue quelque chose.
Je ne sais pas jouer du violoncelle.
ANG: Ça tombe bien, il n'y en a pas.
*set rou_descendre` },
    { q: 'Et s\'il me demande vraiment de jouer ?', if: () => F.rou_descendre && !F.rou_partition1, a: `ANG: Ne jouez pas. Mais avec conviction.
*geste ANG 7
ANG: Tenez. C'est de moi. Pour violoncelle seul.
Il n'y a rien d'écrit.
ANG: C'est ce qui la rend difficile. Il faut compter. Surtout, il faut tourner les pages. C'est là que les gens comprennent qu'il se passe quelque chose.
Ça dure longtemps ?
ANG: Quatre minutes et demie. Au début, j'avais écrit cinq. C'était trop bavard.
*set rou_partition1
*give rou_partition
*pts rou_partition 5` },
    { q: 'Vous risquez gros, à nous cacher.', a: `ANG: J'ai pris l'Orient-Express, une fois. En juillet quatorze. Dans le compartiment voisin, des gens très bien se disputaient un oiseau en or.
ANG: Je me suis dit : il va arriver quelque chose. J'avais raison. Et je n'en ai parlé à personne, parce que ça ne me regardait pas.
*wait 600
ANG: Depuis, je m'occupe de ce qui ne me regarde pas.` },
    { q: 'Je vous laisse vous accorder.', end: 1 },
  ]);
}
async function rouLeila() {
  await tree('rou_lei', [
    { q: 'Qu\'est-ce qu\'on dit de nous, là-haut ?', a: `LEI: De vous. Toutes les heures, entre le cours du citron et la météo. « Individu dangereux et cultivé. »
Cultivé ?
LEI: Ils insistent surtout sur dangereux.` },
    { q: 'Je devais annoncer quelque chose à la radio, cette semaine.', a: `LEI: C'est fait. Mardi soir, après la météo. Je l'ai noté.
LEI: « Ici le docteur Jones. Je renonce à mes recherches. J'avais tort sur tout, et je prie la maison Kessler de m'excuser. »
*wait 400
Et on m'a cru ?
LEI: Presque. Un professeur de Padoue a téléphoné pour vous contredire. D'après lui, vous vous trompez en disant que vous vous êtes trompé.
Et vous ?
LEI: Vous demandiez pardon deux fois en une phrase. J'ai éteint.` },
    { q: 'Et le train de Kessler ?', a: `LEI: Il quitte Messine tous les soirs, vers onze heures. Il n'est affiché nulle part. Il ne prend ni voyageurs ni courrier.
LEI: Mais une locomotive, ça boit. Il s'arrête à Fiumelento, une gare de campagne, à 23 h 57. Le temps d'un seau, et il repart vers l'Etna.
LEI: Je connais même sa voix. Un long, deux courts, un long. Puis deux coups de vapeur, et il remonte dans les aigus. Le mécanicien siffle toujours pareil.
*set rou_siffle` },
    { q: 'Vale est dedans ?', a: `LEI: Cette nuit, quelqu'un a essayé un micro sur leur fréquence. « Un, deux, trois. »
*wait 400
LEI: C'était lui.
On le forçait à parler ?
LEI: Il a fait recommencer le technicien. Deux fois.
*wait 500
LEI: C'est lui qui donnait les ordres.` },
    { q: 'Comment passerez-vous le barrage ?', a: `*set rou_vignes
LEI: Par les vignes, avec un panier. Je mets le poste au fond et une courgette par-dessus.
Et si on vous arrête ?
LEI: On n'arrête jamais une femme qui porte une courgette. On lui dit comment la cuire.` },
    { q: 'La cloche est bien cachée ?', if: () => has('cloche'), a: `LEI: Contre vous, dans la poche intérieure. Je l'entends quand vous montez un escalier.
${F.feu_midi ? 'J\'ai noué un mouchoir autour du battant.' : 'Le battant est noué.'}
LEI: Je sais. Je l'entends quand même.` },
    { q: 'Je vous laisse au ciel.', end: 1 },
  ]);
}

/* ================= LE BARRAGE ================= */
/* La chèvre va où elle veut : de point en point, au petit trot, à la taille de l'endroit. Rend la durée du trajet ; l'image suit l'horloge du jeu, les répliques se disent pendant ce temps. */
const CHEVRE = { L: null, lieu: null };
function rouTrotte(L, v = 250) { let t = 0; const T = [0]; for (let i = 1; i < L.length; i++) T.push(t += Math.hypot(L[i][0] - L[i - 1][0], (L[i][1] - L[i - 1][1]) * 1.6) / v); Object.assign(CHEVRE, { L, T, t: G.time, lieu: G.s.room }); return t * 1000; }
const rouTrotFini = async () => { while (CHEVRE.L && !presse() && G.time < CHEVRE.t + CHEVRE.T[CHEVRE.T.length - 1]) await wait(120); };
function rouChevreEn(lieu, i, base) {   // i : 0 pour x, 1 pour y, 2 pour la taille
  if (!CHEVRE.L || CHEVRE.lieu !== lieu) return base[i]; const { L, T } = CHEVRE, t = presse() ? 1e9 : G.time - CHEVRE.t; let k = 1; while (k < L.length - 1 && t > T[k]) k++; const u = Math.max(0, Math.min(1, (t - T[k - 1]) / (T[k] - T[k - 1] || 1))), p = L[k - 1], q = L[k], y = p[1] + (q[1] - p[1]) * u, r = ROOMS[lieu], ty = y => { const s = r.sc; return Math.max(30, s[1] + (s[3] - s[1]) * (y - s[0]) / (s[2] - s[0])); }, h = base[2] * ty(y) / ty(base[1]);
  return i === 0 ? p[0] + (q[0] - p[0]) * u : i === 2 ? h : y - (t < T[T.length - 1] ? Math.abs(Math.sin(t * 9)) * h * .06 : 0);
}
R('rou_barrage', {
  ch: 14, name: 'Le barrage', bg: 'bg_rou_barrage', amb: 'route', music: 'voyage', sc: [670, 285, 1000, 470],
  walk: [[290, 874], [240, 794], [420, 750], [700, 697], [900, 686], [1580, 680], [1700, 690], [1900, 696], [2260, 696], [2300, 686], [2520, 670], [2700, 670], [2790, 690], [2700, 722], [2682, 785], [2612, 850], [2608, 900], [2555, 938], [2450, 978], [2432, 1046], [440, 1046], [385, 965], [292, 922]],
  obs: [pave(565, 786, 745, 810)],
  fg: [{ z: 2000, p: [[0, 832], [40, 826], [150, 850], [215, 880], [240, 930], [330, 926], [370, 965], [412, 1080], [0, 1080]] }, { z: 2000, p: [[2430, 1080], [2470, 960], [2552, 925], [2602, 932], [2705, 868], [2700, 800], [2670, 790], [2690, 720], [2740, 700], [2800, 712], [2851, 630], [2851, 1080]] }],
  entry: { def: [430, 890, 'r'], rou_couvent: [430, 890, 'r'], rou_gare: [1180, 725, 'f'] },
  first: `Une barrière, une guérite, un carabinier, une chèvre. La chèvre est attachée. Le carabinier, je ne suis pas sûr.
CAR: Halte ! Circulez !
*wait 500
Lequel des deux ?
CAR: C'est toute la question, monsieur.`,
  actors: { car: { c: 'CAR', x: 1470, y: 790, flip: true, manies: [7], talk: () => rouCarabinier(), look: tour('Un carabinier de vingt-cinq ans. Uniforme impeccable, regard d\'un homme qui a lu deux fois le même papier sans trouver la sortie.', 'Il ouvre la bouche pour arrêter quelqu\'un, la referme pour ne pas le retarder. Il fait ça depuis des semaines.'), pensee: 'Parler au carabinier > Reparler au carabinier|Observer le carabinier', on: { rou_etui: () => F.rou_concert ? D('CAR: Non, monsieur. Une fois, ça suffit. Je ne m\'en remettrais pas.') : rouConcert(), rou_partition: () => F.rou_concert ? D('CAR: Je peux garder la page trois ?\nElle est vide.\nCAR: C\'est celle que je préfère.') : rouConcert(), registre: () => F.rou_concert && !F.train ? rouRegistre() : D('CAR: C\'est un livre de comptes. Moi, j\'ai demandé du violoncelle.'), rou_affiche: 'CAR: J\'en ai déjà une. Elle ne m\'a pas aidé.', rou_petite: 'CAR: Offrir un fruit à un agent, c\'est de la corruption.\nC\'est une orange.\nCAR: Une petite, alors. Une petite corruption. Non. Reprenez-la.', '*': 'CAR: Je n\'ai pas d\'ordre à ce sujet. Vous ne savez pas comme ça fait du bien.' } } },
  props: {
    sansbarriere: { img: 'pr_rou_sansbarriere', x: 1238, y: 664, h: 180, z: 1, ombre: 0, if: () => F.rou_bar }, poteau: { img: 'pr_rou_poteau', x: 1609, y: 540, h: 56, z: 2, ombre: 0, if: () => F.rou_bar },   // la barrière du décor effacée, puis son bras, qui tourne sur son axe
    bras: { img: 'pr_rou_bras', x: 1612, y: 540, h: 60, z: 3, ombre: 0, if: () => F.rou_bar === 1 }, brasleve: { img: 'pr_rou_brasleve', x: 1465, y: 533, h: 702, z: 3, ombre: 0, if: () => F.rou_bar === 2 },
    chevre: { img: 'pr_rou_chevre', get x() { return rouChevreEn('rou_barrage', 0, [655, 806, 158]); }, get y() { return rouChevreEn('rou_barrage', 1, [655, 806, 158]); }, get h() { return rouChevreEn('rou_barrage', 2, [655, 806, 158]); }, n: 'la chèvre', if: () => !F.rou_partie, at: [820, 830, 'l'], look: tour('Une chèvre. J\'en ai connu une, en Irlande. Elle m\'a battu trois fois, et je n\'ai jamais compris comment.', 'Elle mâche quelque chose de blanc, avec un cachet violet.'), use: 'J\'approche la main. Elle baisse la tête. Je retire la main. Nous nous sommes compris.', on: { rou_partition: 'Elle arrache la dernière page, elle la mâche, elle attend. Elle a l\'air de trouver que ça manque d\'encre.', rou_petite: 'Elle détourne la tête. Pas de timbre dessus.', rou_affiche: 'Elle regarde mon portrait, puis moi. C\'est la première à voir la différence.', '*': 'Elle renifle, et elle rend son verdict : non.' }, pensee: { use: 'Caresser la chèvre', look: 'Regarder ce que mâche la chèvre' } },
  },
  hs: {
    olivier: { n: 'le vieil olivier', p: [[0, 60], [120, 0], [620, 0], [620, 40], [500, 90], [330, 130], [200, 290], [130, 420], [110, 640], [90, 820], [0, 820]], look: 'Mille ans, à vue de nez. Il a connu les Normands, les Espagnols, les Bourbons. Il n\'a jamais montré ses papiers.' },
    figuier: { n: 'les figues de Barbarie', p: [[130, 540], [110, 440], [180, 300], [290, 230], [420, 320], [600, 450], [610, 540], [500, 560], [360, 490], [250, 550]], look: () => D(F.feu_garde === 'figues' ? 'Des figues de Barbarie. Un homme en gris doit encore en rêver, à Stromboli.' : 'Mûres à point. On les cueille avec des gants, une pince et une assurance.') },
    muret: { n: 'le muret', p: [[95, 560], [200, 545], [380, 490], [500, 500], [760, 530], [760, 650], [600, 680], [250, 750], [95, 760]], at: [440, 800, 'b'], look: 'Des pierres empilées sans mortier. L\'une d\'elles est taillée. Elle vient d\'un temple, ou d\'une église, ou des deux, dans cet ordre. Quelque chose brille dans la fente.', take: async () => { if (await trouve('tari')) await D('*pose mur_bas\nUne pièce d\'or, grande comme un ongle. Une croix d\'un côté, de l\'arabe de l\'autre.\nRoger de Sicile. Il avait des ministres grecs, un géographe arabe et des moines français. Je me demande combien d\'ordres contradictoires il recevait par jour.'); else await D('Plus rien. Un lézard, très vexé.'); }, pensee: { take: 'Glisser les doigts dans la fente > Y remettre les doigts', look: 'Examiner la pierre taillée' } },
    borne: { n: 'la borne', r: [760, 448, 145, 212], look: 'Un pilier passé à la chaux. On y a gravé une distance. Pas jusqu\'où.' },
    barriere: { n: 'la barrière', r: [890, 488, 700, 45], if: () => !F.rou_bar, at: [1180, 715, 'b'], look: () => D(F.train ? 'Elle est toujours baissée, mais elle n\'y croit plus.' : 'Rouge et blanche, toute neuve. Autour, il n\'y a pas de clôture. On pourrait passer à côté. Ce serait très impoli.'), use: () => D(F.train ? 'CAR: Laissez, laissez. C\'est moi qui la lève. J\'attends ça depuis le 20 juin.' : 'CAR: Ne touchez pas ! Si elle se lève, je désobéis. Si elle reste baissée aussi.'), pensee: { use: 'Soulever la barrière', look: 'Examiner la barrière' } },
    barriere2: { n: 'la barrière levée', p: [[1295, 0], [1370, 0], [1640, 500], [1590, 535]], if: () => F.rou_bar, look: 'Elle est restée en l\'air. Elle doit trouver qu\'on y respire mieux.', pensee: 'Saluer la barrière levée' },
    contrepoids: { n: 'le contrepoids', r: [1588, 472, 115, 185], look: 'Un bloc de fonte, au bout du bras. Un enfant pourrait lever cette barrière. C\'est le carabinier qui pèse.' },
    guerite: { n: 'la guérite', r: [2045, 310, 125, 335], at: [2110, 720, 'b'], look: tour('Une chaise, une cruche, une photographie de sa mère. Au mur, deux feuilles, côte à côte. L\'une est entière.', 'Sous les deux ordres, il a commencé une lettre : « Mon capitaine, je me permets ». Il se permet depuis trois semaines.') },
    fenetre: { n: 'la fenêtre de la guérite', r: [1868, 310, 118, 158], look: 'Elle donne sur la route. Il a accroché un petit miroir au carreau, pour vérifier son air.' },
    toit: { n: 'le toit de tuiles', p: [[1785, 280], [2080, 190], [2150, 150], [2290, 260], [2240, 280], [2140, 200], [1820, 310]], look: 'Quatre-vingts tuiles. Il les a comptées, j\'en suis sûr.' },
    sacs: { n: 'les sacs de sable', p: [[1725, 520], [2030, 520], [2040, 670], [1900, 675], [1725, 650]], look: 'Des sacs de sable. Dans un pays où il n\'y a que des pierres, quelqu\'un a fait venir du sable.' },
    camion: { n: 'le camion gris', p: [[2290, 300], [2560, 265], [2700, 290], [2740, 330], [2830, 420], [2840, 600], [2640, 650], [2380, 610], [2290, 480]], at: [2480, 715, 'b'], look: 'Un camion gris, sans marque. En panne depuis trois semaines. Le carabinier l\'arrose pour qu\'il ne prenne pas la poussière.', use: tour('Je soulève la bâche.\n*sfx papier\nDe la paille, et des pochettes de papier brun. Des milliers, toutes vides, chacune avec un trou rond au milieu. Il y a de quoi habiller une ville.\n*set rou_pochettes', 'Les pochettes sont numérotées. La dernière porte le numéro 3 112. Je laisse retomber la bâche.'), pensee: { use: 'Soulever la bâche > Resoulever la bâche', look: 'Faire le tour du camion gris' } },
    bles: { n: 'les blés', p: [[1120, 480], [1400, 400], [1640, 370], [1820, 350], [1820, 480], [1650, 480], [1400, 490]], look: 'Coupés aux trois quarts. Les moissonneurs sont partis déjeuner. Ils ont laissé un épouvantail derrière la butte. Le carabinier l\'a contrôlé deux fois, à cause du chapeau.' },
    ferme: { n: 'la ferme', r: [808, 325, 135, 68], look: 'Des volets fermés, cinq cyprès, un chien qui aboie en italien.' },
    etna: { n: 'l\'Etna', p: [[640, 295], [900, 250], [1090, 225], [1240, 230], [1470, 285], [1100, 310]], look: 'Trois mille trois cents mètres, et un peu de neige en juillet. Les princes de Palerme en faisaient des sorbets. Il fume, ou c\'est un nuage. Il a le temps, il ne dira rien.' },
    village: { n: 'le village perché', p: [[1520, 290], [1640, 220], [1760, 200], [1850, 175], [1880, 230], [1780, 270], [1640, 310]], look: 'Bâti là-haut à cause des pirates. Les pirates ne viennent plus. Les escaliers sont restés.' },
    route: { n: 'la route de la gare', p: [[920, 540], [1100, 540], [1110, 470], [1200, 440], [1230, 440], [1170, 500], [1190, 540], [1560, 540], [1560, 650], [920, 650]], at: [1180, 712, 'b'], exit: async () => { if (!F.train) { await D(pick1(['CAR: Halte ! Circulez !\nJe circule.\nCAR: Halte !', 'CAR: Vous ne passerez pas. Mais prenez votre temps, je ne veux pas vous retarder.'])); return; } if (!F.rou_leve) { F.rou_leve = 1; if (!F.rou_bar) await D('*vers CAR 1535 694\n*geste CAR 4\n*set rou_bar\n*sfx metal\n*tourne bras 66 1200\nIl lève la barrière, à deux mains, comme on hisse un drapeau.'); F.rou_bar = 2; await D('CAR: Vous n\'imaginez pas ce que ça fait.'); } return 'rou_gare'; }, pensee: 'Aller à la gare' },
    retour: { n: 'le chemin du monastère', p: [[250, 800], [420, 755], [545, 730], [545, 800], [400, 870], [300, 880]], at: [350, 862, 'l'], exit: async () => { if (F.rou_voie) { await D('Deux heures de montée dans le brouillard ? Le train passe ce soir. J\'ai mieux à faire de mes genoux.'); return; } return 'rou_couvent'; }, pensee: 'Remonter au monastère' },
  },
});
async function rouCarabinier() {
  if (F.train) return tree('rou_car2', [
    { q: 'Vous dormirez, ce soir ?', a: () => D(F.train === 'imite' ? 'CAR: Je vais rêver d\'un train qui siffle avec un accent américain. Je n\'ai encore jamais fait ce rêve-là.' : 'CAR: Comme un enfant. Demain, j\'irai voir le capitaine. Je lui jouerai la page trois.') },
    { q: 'Et la chèvre ?', a: () => D(F.train === 'imite' ? 'CAR: Évadée. Complicité ferroviaire. Elle est partie vers la gare.' : 'CAR: Relaxée. Elle vous a suivi du regard. À votre place, je tiendrais mes papiers.\nElle mange vraiment n\'importe quoi ?\nCAR: Non, monsieur. Du papier timbré. J\'ai essayé le foin, elle s\'est sentie insultée.\n*set rou_timbre') },
    { q: 'Bon courage.', end: 1 },
  ]);
  await tree('rou_car', [
    { q: 'Quel est le problème, au juste ?', a: `CAR: J'ai reçu deux ordres. Numéro un : « Ne laissez passer personne, sauf. »
Sauf qui ?
CAR: Le bas de la feuille est parti.
*geste CAR 7
CAR: Il est parti dans la chèvre.
*wait 500
CAR: Numéro deux : « Ne retardez personne. » Même cachet, même signature, même jour. Le 20 juin.
Et vous faites comment ?
CAR: J'arrête tout le monde. Mais très vite.
*set rou_ordres` },
    { q: 'Pourquoi la chèvre est-elle attachée ?', if: () => F.rou_ordres, a: `CAR: Garde à vue. Destruction d'un document de l'État.
Elle a avoué ?
CAR: Elle a demandé la suite. Elle ne mange que du papier timbré, monsieur. J'ai essayé le foin. Elle s'est sentie insultée.
*set rou_timbre` },
    { q: 'Vous cherchez quelqu\'un ?', a: `*sfx papier
CAR: Cet homme-là.
*wait 600
C'est un épouvantail.
CAR: J'en ai arrêté un jeudi. Il n'a rien dit. Il a fallu le relâcher, on l'attendait dans un champ.
CAR: C'est Rome qui envoie les portraits. Le dessinateur n'a jamais vu personne. On lui lit « homme, chapeau, dangereux », et il en fait quarante dans l'heure.
CAR: Vous lui ressemblez un peu. Mais vous, vous avez des genoux.` },
    { q: 'Je suis musicien.', if: () => !F.rou_concert, keep: 1, a: () => rouConcert() },
    { q: 'Il doit bien y avoir une sortie, à vos deux ordres.', if: () => F.rou_concert, keep: 1, a: () => rouImpasse(), do: () => F.train ? 'end' : null },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function rouConcert() {
  if (!has('rou_etui')) return D('CAR: Où est l\'instrument ?\nEn réparation.\nCAR: Un musicien sans instrument, monsieur, c\'est un piéton.');
  if (!has('rou_partition')) return D('CAR: Alors jouez-moi quelque chose.\nJ\'ouvre la bouche, je la referme. Il me faudrait au moins l\'air de lire quelque chose. Frère Angelo doit avoir une idée, il en a pour tout le reste.');
  await D(F.rou_essaye ? 'CAR: Vous reprenez du début ? J\'aime bien le début.' : `CAR: Un violoncelle ! Jouez-moi quelque chose.
J'entrouvre l'étui, du côté qu'il ne voit pas. Un fouet, une lampe, une plume. Je referme.
C'est une œuvre moderne. Elle se joue l'étui fermé.
CAR: Ah. C'est de quelle école ?
De la patience.`);
  F.rou_essaye = 1; if (await choose(['Ne rien faire, avec gravité.', 'Fredonner un peu.'])) return D('CAR: Là, vous chantez. J\'ai demandé du violoncelle.');
  await D('Je pose les mains sur l\'étui. Je ferme les yeux.\n*wait 1500\nCAR: Ça a commencé ?');
  if (await choose(['Lever un doigt, sans ouvrir les yeux.', '« Presque. »'])) return D('CAR: Alors j\'attends que ça commence.\nEt voilà. J\'ai cassé le premier mouvement.');
  await D(`*wait 1200
On entend le blé. On entend la chèvre mâcher. Très loin, quelqu'un bat un tapis, et s'arrête.
*wait 1200
CAR: C'est triste.
C'est le deuxième mouvement.`);
  if (await choose(['Tourner la page.', 'Se lever et saluer.'])) return D('CAR: Déjà ? Il reste trois pages. Je les vois.\nOn ne trompe pas un homme qui compte les tuiles.');
  F.rou_concert = 1; gagne('rou_concert', 15); await D(`*sfx papier
*wait 1600
Une mouche se pose sur la guérite. Il l'entend. Je vois qu'il l'entend.
*wait 1500
Je tourne la dernière page. Je me lève, je salue.
*wait 900
*geste CAR 4
CAR: Monsieur...
CAR: Depuis le 20 juin, c'est la première fois que personne ne me demande rien.
*wait 600
CAR: Ma mère adorerait ça. Elle est sourde.
*wait 400
CAR: Donc vous êtes musicien, c'est certain. Donc je ne dois pas vous retarder.
Merci.
CAR: Et vous êtes une personne. Donc je ne dois pas vous laisser passer.
*geste CAR 7
*wait 700
CAR: On va attendre ensemble, si vous voulez bien.`);
}
async function rouImpasse() {
  if (!F.rou_dos) { F.rou_dos = 1; await D(`Il n'y a jamais d'exception ?
CAR: Une. Au dos du numéro deux. Pour le train spécial, je lève tout, tout de suite, sans réfléchir. Mais il ne passe que la nuit, là-bas, derrière la colline.
Et comment savez-vous que c'est lui ?
CAR: Il siffle. J'en rêve, monsieur.
*wait 300
Il y aurait une autre façon. Ces deux feuilles portent la même date. Et dans ma sacoche, il y a un registre où Kessler note tout ce qu'il paie.`); }
  const L = ['Imiter le train spécial.', 'Ouvrir le registre de Kessler.', 'Réfléchir encore.'], k = L[await choose(L)];
  if (k[0] === 'I') return rouImite(); if (k[0] === 'O') return rouRegistre();
  return D('CAR: Prenez votre temps. Je ne veux pas vous presser. Ni vous retenir.');
}
async function rouImite() {
  await D(F.rou_siffle ? 'Un long, deux courts, un long. Deux coups de vapeur, et il remonte. Leïla me l\'a assez décrit.' : 'CAR: Il fait... un long, deux courts, un long. Puis il souffle deux fois, et il remonte. C\'est très beau. C\'est très officiel.');
  const car = actorOf('CAR'); await D(`CAR: Le soir, je me mets là, je ferme les yeux, et je l'attends.
*vers CAR 1180 745`); tourne(car, 'l');
  await D(`Il me tourne le dos, face à la route, les yeux fermés. La guérite est vide, derrière lui.
*walk 2110 720 b
Quatre murs nus, un toit de tuiles. Là-dedans, une toux devient une locomotive.
J'ai une chaire, à Barnett. Il faudra que je m'en souvienne après.`);
  const ok = await essai('melodie', { titre: 'Faire la locomotive', aide: 'Écoutez la locomotive, puis imitez-la. Avec dignité, si possible.', inst: 'orgue', tempo: 480, touches: [{ n: 45, nom: 'Ouuuh' }, { n: 52, nom: 'Ou' }, { n: 40, nom: 'Tchh' }, { n: 64, nom: 'Hiii' }], suite: [0, 1, 1, 0, 2, 2, 3], non: 'La chèvre a relevé la tête. Elle connaît des trains, elle.' });
  if (!ok) { tourne(car); await D('*vers CAR 1470 790'); return D('CAR: Vous avez mal quelque part ?\nC\'est une toux.\nCAR: On aurait presque dit un train. Un train souffrant.'); }
  await D(`Ouuuuh. Ou, ou. Ouuuuh. Tchh. Tchh. Hiii.
*wait 500
*geste CAR 5
CAR: Il est en avance ! IL EST EN AVANCE !`); tourne(car); await D(`*cam 470
*vers CAR 1535 694
*geste CAR 4
*set rou_bar
*sfx metal`); COMMANDES.bouge('chevre', 0, -95, 380); await D(`*tourne bras 66 1000
*wait 350
*bouge chevre 0 0 240
*sfx step
*poussiere 655 806
*geste CAR 7
La barrière se lève. Le carabinier salue la route, les blés, l'horizon. La corde de la chèvre est attachée au contrepoids. Elle s'envole, reste pensive un instant, et retombe libre.`); F.rou_bar = 2; rouTrotte([[655, 806], [900, 752], [1120, 690], [1172, 600], [1130, 530], [1172, 462]]); await D(`*vers CAR 1470 790
CAR: Il ne vient pas.
*wait 700`); await rouTrotFini(); F.rou_partie = 1; CHEVRE.L = null; await D(`*cam x
*sfx sifflet
Et loin derrière la colline, une vraie locomotive répond. Un long, deux courts, un long.
CAR: ... Il vous a répondu.
Il m'a répondu.
CAR: Vous venez de lui donner la voie libre ! Il part maintenant. Il passera à la gare huit minutes plus tôt que prévu.
*wait 500
CAR: Le chef de gare va mourir.
Je baisse les mains. Je crois que je viens de changer l'horaire d'un train fantôme avec la bouche.`); F.train = 'imite'; gagne('rou_train', 15);
}
async function rouRegistre() {
  await D('*sfx papier\nLe registre de Kessler. Il y note tout. C\'est le défaut des gens sûrs d\'eux. Voyons, juin.');
  const i = await choose(['« 22 mai. Deux lampes, une échelle, un sosie. »', '« 20 juin. Capitaine F., pour fermer la route : 200. Pour l\'ouvrir : 200. »', '« 23 juin. Un bac. »', 'Refermer le registre.']);
  if (i === 3) return; if (i === 0) return D('C\'est Lisbonne. C\'est moi, cette ligne. Mais ça ne l\'aidera pas. Il a parlé du 20 juin.');
  if (i === 2) return D('*wait 500\nJe tourne la page. Trois mots. Il y avait cent douze billets.\nCe n\'est pas la bonne date. Le carabinier a dit le 20.');
  F.train = 'registre'; gagne('rou_train', 15); await D(`CAR: « Capitaine F. » C'est mon capitaine.
CAR: « Pour fermer la route, deux cents. Pour l'ouvrir, deux cents. »
*wait 900
*geste CAR 7
CAR: C'est son écriture, là. Il a signé le reçu. Il a même arrondi.
*wait 800
CAR: Alors je n'ai pas deux ordres.
Non.
CAR: J'ai un capitaine.
*wait 600
*geste CAR 4
CAR: C'est beaucoup plus simple !
*vers CAR 2085 712
*sfx papier
*wait 400
*vers CAR 790 822
*geste CAR 2
Il décroche les deux feuilles, les plie avec soin, et les offre à la chèvre. Elle commence par la signature.
CAR: Non-lieu. Vous êtes libre, madame.
*vers CAR 1470 790
CAR: Et vous, maître, passez. Passez dans les deux sens, si le cœur vous en dit.
*wait 400
CAR: Dites... Le capitaine a aussi signé pour ce soir. « Projecteurs, gare de Fiumelento. » Si vous avez besoin de quelqu'un pour retarder du monde, je crois que j'ai pris le coup.`);
}

/* ================= LA GARE ================= */
/* il arrive de hors de l'écran, à pied, par ces points */
const rouArrive = async (a, L, flip) => { [a.x, a.y] = L[presse() ? L.length - 1 : 0]; if (!presse()) await suit(a, L); [a.x, a.y] = L[L.length - 1]; a.flip = flip; };
/* les six hommes en gris du quai, la nuit : dispersés sous les projecteurs, puis en file quand le train est là */
const ROU_QUAI = [[1012, 630], [1098, 662], [1186, 628], [1262, 696], [1398, 694], [1574, 714]];
/* le départ du train rouge, sur la voie de droite : tout se déduit de X, le milieu de la porte du dernier wagon.
   etat 1 : Leïla court ; 2 : elle est à sa hauteur, le poste dans les bras ; 3 : Indy prend le poste ; 4 : elle saute ; 5 : ils sont dedans ; 6 : le train s'en va */
const WAG = { on: 0, etat: 0, X: 1500, v: 0, max: 1820, t: 0 }, rouRail = x => 640 + .235 * (x - 1515), rouM = x => depthH(rouRail(x), ROOMS.rou_gare) / 1.87, rouSeuil = (x, d = 0) => rouRail(x) + (.094 * d - 1.37) * rouM(x);   // d : à combien de mètres du milieu de la porte
const WAGIMG = { h: 1298, rail: 1031, m: 262 };   // pr_rou_wagon : hauteur de l'image, le rail sous le milieu de la porte, points par mètre
const rouPiece = n => HEADLESS || img(n).ok;   // le dessin est là, et chargé
const rouPosteEn = () => { const a = ROOMS.rou_gare.actors.lei, H = a.h || depthH(a.y, ROOMS.rou_gare) * CHARS.LEI.h, m = rouM(WAG.X), s = rouSeuil(WAG.X), u = Math.min(1, (G.time - WAG.t) / .4), A = [a.x + .16 * H, a.y - .636 * H], B = [WAG.X - .62 * m, s - .02 * m], [x, y] = WAG.etat < 3 ? A : WAG.etat < 4 ? [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u] : [WAG.X, s + 2]; return { x, y, h: .2785 * (WAG.etat < 5 ? H : 1.6 * m) }; };
const rouDevant = L => { const P = L.map(([x, y]) => [x / 2.4 + 1140, y / 2.4 + 500]), R = [[-9, -9], [-9, -8], [-8, -9]]; return { z: 656, get p() { return WAG.on ? P : R; } }; };   // un projecteur du décor, repassé devant le wagon
const rouHomme = i => ({ img: i % 2 ? 'pj_sbire2_0' : 'pj_sbire_0', get x() { return F.rou_train ? 800 + i * 70 : ROU_QUAI[i][0]; }, get y() { return F.rou_train ? 702 : ROU_QUAI[i][1]; }, get h() { return depthH(this.y, ROOMS.rou_gare) * .97; }, ombre: 1, if: () => F.rou_nuit && !WAG.on });
R('rou_gare', {
  ch: 14, name: 'La gare de Fiumelento', bgs: ['bg_rou_gare_nuit'], get bg() { return F.rou_nuit ? 'bg_rou_gare_nuit' : 'bg_rou_gare'; }, amb: 'gare', music: () => F.rou_nuit ? 'danger' : 'gare', sc: [710, 320, 1000, 505], get teinte() { return F.rou_nuit ? 'brightness(.62) saturate(.8) hue-rotate(-6deg)' : null; },
  walk: [[110, 808], [210, 771], [330, 761], [560, 741], [680, 718], [1600, 722], [1680, 745], [1788, 780], [1788, 850], [1692, 880], [1690, 972], [1600, 1036], [222, 1044], [217, 850]],
  obs: [pave(1512, 730, 1608, 752)],
  fg: [{ z: 2000, p: [[0, 0], [130, 0], [90, 110], [30, 260], [22, 500], [40, 700], [75, 832], [180, 825], [202, 868], [206, 1080], [0, 1080]] }, { z: 2000, p: [[1480, 1080], [1590, 1042], [1640, 990], [1692, 985], [1780, 1000], [1700, 912], [1698, 862], [1742, 855], [1800, 920], [1812, 800], [1850, 765], [1882, 800], [1920, 765], [1920, 1080]] },
    rouDevant([[128, 80], [150, 70], [180, 72], [185, 90], [178, 125], [168, 165], [207, 230], [110, 232], [148, 165], [142, 140], [122, 110]]), rouDevant([[250, 85], [290, 68], [325, 72], [328, 95], [315, 145], [300, 155], [298, 185], [345, 262], [343, 270], [290, 272], [225, 270], [275, 185], [272, 165], [252, 135], [243, 112]]),
    rouDevant([[435, 85], [465, 65], [530, 62], [552, 75], [552, 110], [530, 180], [505, 192], [500, 225], [570, 320], [570, 330], [540, 330], [497, 260], [495, 335], [472, 335], [472, 262], [432, 328], [404, 330], [404, 320], [465, 232], [462, 205], [440, 170], [430, 125]]),
    rouDevant([[745, 60], [790, 35], [850, 30], [890, 45], [893, 90], [880, 150], [858, 205], [835, 215], [828, 262], [812, 275], [815, 290], [905, 372], [905, 388], [868, 388], [865, 375], [806, 330], [805, 375], [785, 378], [782, 330], [738, 375], [736, 390], [695, 390], [693, 375], [775, 290], [772, 270], [745, 215], [728, 150], [718, 135], [718, 112], [732, 108]])],
  entry: { def: [330, 880, 'r'], rou_barrage: [330, 880, 'r'], rou_camp: [1650, 850, 'l'] },
  async first() {
    await D(`*sfx sifflet
CHE: En voiture !
Il n'y a pas de train.
CHE: Il est parti.
Il n'y avait personne dedans ?
*geste CHE 7
CHE: Personne. Il était à l'heure à la seconde. C'était magnifique.
*wait 400
LEI: J'ai passé le barrage. Un inspecteur m'a donné une recette de courgettes. Et vous ?
J'ai donné un concert.`);
  },
  async enter() { F.rou_partie = 1; if (F.rou_nuit && !F.rou_nuit1) { F.rou_nuit1 = 1; await rouNuit(); } },
  actors: {
    che: { c: 'CHE', x: 1150, y: 830, flip: true, manies: [7], if: () => !F.rou_cheparti, talk: () => rouChef(), look: tour('Le chef de gare. Le ventre d\'un homme sédentaire, la casquette d\'un amiral. Il regarde sa montre comme d\'autres regardent leurs enfants.', 'Il est seul, il a deux voies, un oranger et quarante ans de service. Rien n\'est jamais arrivé en retard. Rien n\'est jamais arrivé tout court.'), pensee: 'Parler au chef de gare|Observer le chef de gare', on: { rou_supplement: () => rouRuse(), rou_affiche: 'CHE: Il a une tête à voyager sans billet.', rou_etui: 'CHE: Colis encombrant. Il lui faut un billet. Demi-tarif s\'il dort.', rou_petite: 'CHE: Une orange ? Ici ?\nIl jette un regard vers la voie 2. Il a pâli.', rou_miroirs: 'CHE: Pas de théâtre sur mon quai. C\'est l\'article 12.', '*': 'CHE: Objet trouvé ? Remplissez un formulaire. Le formulaire a été perdu en 1926.' } },
    lei: { c: 'LEI', x: 690, y: 905, manies: [], talk: () => rouLeila2(), look: () => D(F.rou_nuit ? 'Elle a noué son foulard et serré les courroies du poste. Elle respire par le nez. Moi aussi, mais avec moins de style.' : 'Leïla attend, l\'air de rien. Elle a posé son panier derrière l\'oranger. La courgette fait très bien son travail.'), pensee: 'Parler à Leïla|Regarder Leïla' },
    ang: { c: 'ANG', x: 880, y: 870, manies: [6], if: () => F.rou_nuit, talk: () => D(voie('equipe') ? 'ANG: Le trio est derrière la salle d\'attente. Deux frères et une contrebasse. Dès que le fanal est au vert, je monte en scène. Je n\'ai jamais eu de public debout.' : 'ANG: Je garde le camion, le moteur et la foi. Le moteur est le plus fragile.'), look: 'Il a mis des sandales propres. C\'est sa tenue de gala.' },
    car: { c: 'CAR', x: 420, y: 868, manies: [7], if: () => F.rou_nuit && F.rou_carla, look: 'Il est en congé. Même ses bottes sont en congé : il ne les a cirées qu\'une fois.', pensee: 'Regarder le carabinier en congé' },
    indyw: { c: 'G', img: 'ha_cote', get x() { return WAG.X + (WAG.etat < 4 ? -.4 : .34) * rouM(WAG.X); }, get y() { return rouSeuil(WAG.X, WAG.etat < 4 ? -.4 : .34) - (WAG.etat < 4 ? 0 : .04 * rouM(WAG.X)); }, get h() { return (WAG.etat < 4 ? 1.87 : 1.74) * rouM(WAG.X); }, z: 500, flip: true, fixe: 1, noShadow: 1, deco: 1, look: 0, pose: () => WAG.etat < 4 ? 5 : WAG.etat < 5 ? 7 : 0, if: () => WAG.on },   // Indy dans la porte du wagon : à genoux, la main tendue, puis debout
  },
  props: {
    panneau: { img: 'pr_rou_panneau', x: 979, y: 585, h: 172, z: 1, at: [979, 748, 'b'] },   // la planche qui porte l'affiche, boulonnée au poteau
    voie2vide: { img: 'pr_rou_voie2', x: 1453, y: 586, h: 90, z: 1, ombre: 0, if: () => F.rou_voie && !F.rou_nuit }, train: { img: 'pr_rou_train', x: 1453, y: 586, h: 90, z: 1, ombre: 0, if: () => F.rou_nuit && F.rou_train && !WAG.on },   // la voie 2 une fois rangée ; la nuit, le train rouge, tous feux éteints
    h0: rouHomme(0), h1: rouHomme(1), h2: rouHomme(2), h3: rouHomme(3), h4: rouHomme(4), h5: rouHomme(5), moines: { img: 'pr_rou_moines', x: 1405, y: 738, h: 335, if: () => F.rou_nuit && F.rou_moines && !WAG.on },
    wagon: { img: 'pr_rou_wagon', get x() { return WAG.X; }, get h() { return WAGIMG.h * rouM(WAG.X) / WAGIMG.m; }, get y() { return rouRail(WAG.X) + (WAGIMG.h - WAGIMG.rail) * rouM(WAG.X) / WAGIMG.m; }, z: 400, ombre: 0, if: () => WAG.on }, poste: { img: 'pr_rou_poste', get x() { return rouPosteEn().x; }, get y() { return rouPosteEn().y; }, get h() { return rouPosteEn().h; }, get z() { return WAG.etat < 3 ? 665 : 502; }, ombre: 0, if: () => WAG.on && WAG.etat !== 2 },
    affiche: { img: 'pr_rou_affiche', x: 979, y: 566, h: 122, n: 'l\'affiche', if: () => !F.rou_affiche1, at: [979, 748, 'b'], look: tour('C\'est moi, paraît-il. J\'ai l\'air d\'un parapluie qui aurait pris un coup.', 'Mille lires. À l\'université, on m\'a proposé moins.', 'Un timbre, un cachet, une signature. Il n\'y a que le visage qui ne soit pas certifié.'), take: async () => { F.rou_affiche1 = 1; await D(F.rou_cheparti ? '*pose mur\n*sfx papier\nQuatre punaises. Je les laisse au poteau, c\'est du bien public.\n*give rou_affiche' : '*pose mur\n*sfx papier\nCHE: Vous décrochez l\'affiche ?\nElle est de travers.\nCHE: Ah. Alors d\'accord.\n*give rou_affiche'); }, geste: 0, pensee: { take: 'Décrocher mon portrait', look: 'Regarder l\'affiche' } },
    journal: { img: 'pr_rou_journal', x: 1300, y: 664, h: 28, n: 'le journal', if: () => !connait('journal_mes'), at: [1300, 750, 'b'], look: 'Le journal du jour, oublié sur la bordure du quai. Par un voyageur, donc par une erreur.', take: async () => { await trouve('journal_mes'); await D('Je n\'y suis qu\'en page six. Entre un veau à deux têtes et le cours du soufre.'); }, pensee: 'Ramasser le journal|Lire la une' },
    chevre: { img: 'pr_rou_chevre', get x() { return rouChevreEn('rou_gare', 0, [800, 850, 152]); }, get y() { return rouChevreEn('rou_gare', 1, [800, 850, 152]); }, get h() { return rouChevreEn('rou_gare', 2, [800, 850, 152]); }, n: 'la chèvre', if: () => !F.rou_chevre1, at: [900, 880, 'l'], look: tour('Elle m\'a suivi. Elle a traversé deux champs et un ruisseau pour venir se planter là, l\'air de rien.', 'Elle renifle l\'air du côté de l\'affiche. Elle a le goût des choses officielles.'), use: 'J\'essaie de la pousser. Elle a quatre pattes et des principes.', on: { rou_affiche: 'Elle goûte le coin. Elle ferme les yeux. Je le lui retire. Non, pas ici. Ça pourrait servir ailleurs.', rou_petite: 'Pas de cachet, pas d\'appétit.', '*': 'Elle attend de voir s\'il y a un timbre. Il n\'y en a pas.' }, pensee: { use: 'Pousser la chèvre', look: 'Regarder la chèvre' } },
    chevre2: { img: 'pr_rou_chevre', x: 1695, y: 676, h: 111, n: 'la chèvre, sur la voie', if: () => F.rou_chevre1 && !F.rou_voie, look: 'Elle mange mon nez. Derrière, un train attend qu\'elle ait fini.' },
    levier: { img: 'pr_rou_levier', x: 1560, y: 750, h: 153, n: 'l\'aiguille de la voie 2', at: [1450, 790, 'r'], look: () => D(F.rou_voie ? 'L\'aiguille est dégagée. En haut, le fanal tourne : rouge pour la voie 1, vert pour la voie 2. Il éclaire à peine ses propres vis.' : 'Un levier de fonte, un contrepoids, un cadenas carré. L\'aiguille envoie les trains sur la voie 2, derrière le château d\'eau. Il y a déjà du monde sur la voie 2.'), use: () => rouLevier(), on: { rou_cle: () => rouLevier(), rou_miroirs: () => rouEquipe() }, pensee: { use: 'Manœuvrer l\'aiguille', look: 'Examiner l\'aiguille' } },
  },
  hs: {
    bureau: { n: 'le bureau du chef', p: [[380, 350], [400, 290], [470, 270], [550, 300], [570, 350], [570, 690], [385, 715]], at: [480, 765, 'b'], look: 'Une carte du réseau, une lampe verte, un comptoir ciré. Au clou, une clé carrée. À côté, un drapeau rouge, repassé. Au mur, une feuille verte dans un cadre doré.', use: () => rouBureau(), geste: 0, pensee: { use: 'Entrer dans le bureau', look: 'Regarder dans le bureau' } },
    fenetre1: { n: 'la fenêtre de la salle d\'attente', r: [60, 250, 195, 295], look: 'La salle d\'attente. Six bancs, tous vides. Une pancarte : « Attendez avec exactitude ».' },
    fenetre2: { n: 'les volets', r: [652, 335, 125, 230], look: 'Il les ouvre quand le vent vient du sud. Quand il vient de la voie 2, il les ferme.' },
    bigarade: { n: 'l\'oranger en pot', p: [[165, 480], [220, 400], [285, 345], [380, 440], [350, 520], [290, 610], [325, 620], [310, 750], [215, 750], [200, 620], [250, 600]], look: 'Taillé en boule. Une orange dépassait, il l\'a mutée de l\'autre côté.' },
    bigarade2: { n: 'l\'autre oranger', p: [[765, 490], [810, 430], [860, 415], [925, 480], [890, 600], [880, 700], [810, 700], [800, 600]], look: 'Exactement le même nombre d\'oranges que l\'autre. J\'ai compté. Je me demande qui compte la nuit.' },
    toit: { n: 'la cheminée', r: [605, 20, 92, 110], look: 'Une cigogne y a fait son nid, une année. Elle est arrivée avec deux jours de retard. Il ne lui a plus adressé la parole.' },
    marquise: { n: 'la marquise', p: [[830, 240], [910, 225], [1190, 320], [1185, 355], [1000, 370], [835, 385]], look: 'De la dentelle de fonte, peinte en vert. On l\'avait commandée pour une grande gare. Elle s\'est trompée de train.' },
    quai: { n: 'le quai', p: [[900, 650], [900, 610], [1330, 582], [1600, 660], [1600, 705], [1000, 695]], look: () => D(F.rou_nuit ? 'Éclairé comme un ring. C\'est beaucoup de lumière, pour cacher quelque chose.' : 'Balayé, puis repassé. À un endroit, la pierre est creusée : deux pieds, côte à côte. C\'est là qu\'il se tient depuis quarante ans.') },
    etna: { n: 'l\'Etna', p: [[1090, 275], [1300, 205], [1390, 200], [1620, 290], [1610, 330], [1450, 350], [1350, 305], [1200, 350]], look: () => D(F.rou_nuit ? 'La nuit, il a l\'air plus près. Je sais que c\'est une illusion. Lui, je ne suis pas sûr qu\'il le sache.' : 'La fumée part vers la mer. Le chef de gare dit qu\'il fume toujours à l\'heure des trains. Je crois que c\'est le chef qui s\'y est mis.') },
    village: { n: 'le bourg', p: [[1190, 380], [1230, 340], [1350, 300], [1450, 350], [1480, 400], [1340, 430], [1200, 410]], look: 'Fiumelento. Huit cents habitants. Ils prennent le car. Le car attend les gens, lui.' },
    voie1: { n: 'la voie', p: [[1265, 535], [1330, 545], [1920, 690], [1920, 750], [1800, 730], [1640, 690], [1500, 620]], at: [1660, 780, 'b'], look: () => D(F.rou_nuit ? 'Les rails brillent sous les projecteurs. Ils tremblent déjà un peu, si on y met la main.' : 'Une voie, bien droite, jusqu\'à Catane. Le 17 h 12 ne va plus tarder. Pardon. Le 17 h 12 ne tarde jamais.'), on: { rou_affiche: () => rouChevre(), rou_petite: 'Une orange sur un rail. Le train n\'y verra pas d\'objection.' }, pensee: 'Regarder la voie' },
    voie2: { n: 'la voie 2', p: [[1296, 528], [1400, 520], [1612, 520], [1612, 600], [1480, 582], [1340, 550]], look: () => D(F.rou_voie ? 'Dégagée, sombre, bien cachée derrière le château d\'eau. On pourrait y perdre un train.' : 'Derrière le château d\'eau, quatre wagons. Des oranges, d\'après l\'étiquette. De la marmelade, d\'après le vent.') },
    tour: { n: 'le château d\'eau', p: [[1625, 200], [1710, 170], [1800, 200], [1805, 365], [1800, 580], [1610, 580], [1620, 370], [1535, 420], [1535, 365], [1620, 370]], at: [1690, 790, 'b'], look: 'Un réservoir de fonte sur une tour de pierre. Le bras de cuivre pivote au-dessus de la voie 2. Il y a une échelle, à droite. Je remarque toujours les échelles.', use: () => rouAction(), geste: 0, pensee: { use: 'Grimper au château d\'eau', look: 'Examiner le château d\'eau' } },
    laurier: { n: 'les lauriers-roses', p: [[1750, 560], [1800, 500], [1900, 495], [1920, 600], [1760, 595]], look: 'Très jolis, très toxiques. Le chef de gare les arrose à 6 h 10.' },
    route: { n: 'la route du barrage', p: [[208, 795], [340, 765], [345, 850], [260, 960], [215, 940]], at: [280, 868, 'l'], exit: async () => { if (F.rou_nuit) { await D('Ce n\'est plus le moment de s\'en aller.'); return; } return 'rou_barrage'; }, pensee: 'Retourner au barrage' },
    camp: { n: 'le chemin des oliviers', p: [[1650, 740], [1800, 778], [1800, 850], [1700, 878], [1640, 820]], at: [1730, 832, 'r'], exit: async () => { if (F.rou_nuit) { await D('Le feu est éteint, le camion est là. On ne recule plus.'); return; } if (!F.rou_voie) { await D('Des oliviers, et un endroit parfait pour attendre la nuit. Mais la nuit ne servira à rien si la voie 2 est pleine d\'oranges.'); return; } if (voie('ruse') && !(F.rou_num && F.rou_article)) { await D('Après, il fera nuit. Avant, j\'ai deux choses à demander au chef de gare : le numéro du prochain train, et ce qu\'il faudrait à l\'autre pour exister.'); return; } return 'rou_camp'; }, pensee: 'Suivre le chemin des oliviers|Chercher où attendre la nuit' },
  },
});
async function rouChef() {
  if (F.rou_nuit) return D(F.rou_vert ? 'CHE: Le 913 sera reçu voie 2. J\'ai mis mes gants.' : pick1(['CHE: Je ne vois rien. Il n\'y a rien à voir. Surtout pas quatre projecteurs.', 'CHE: À cette heure-ci, monsieur, la gare est fermée. C\'est pourquoi je suis debout devant.']));
  await tree('rou_che', [
    { q: 'Vous sifflez avant que les gens soient montés ?', a: `CHE: Naturellement. Les voyageurs, monsieur, c'est ce qui met les trains en retard.` },
    { q: 'Quel est le prochain train ?', a: `CHE: Le 17 h 12 pour Catane. Numéro 911.
Pourquoi 911 ?
CHE: Les impairs descendent, les pairs remontent. C'est le dernier de la journée. S'il en passait un autre après lui, dans le même sens, il s'appellerait 913.
CHE: Il n'en passe pas.
*set rou_num` },
    { q: 'Et le train de 23 h 57 ?', a: `CHE: Il n'y a pas de train à 23 h 57.
On m'a dit qu'il prenait de l'eau ici.
CHE: Il n'est pas dans l'horaire. S'il n'est pas dans l'horaire, il n'est pas dans ma gare.
*wait 700
*geste CHE 7
CHE: Je le regarde ne pas exister tous les soirs depuis trois semaines. Treize wagons. C'est très pénible.
*set rou_fantome` },
    { q: 'Et s\'il était dans l\'horaire ?', if: () => F.rou_fantome, a: `CHE: Je l'arrêterais. Voie 2, pour contrôle. Huit minutes. Ni sept ni neuf, c'est l'article 40.
Même plein d'hommes en gris ?
CHE: Surtout. Ils n'auraient pas de billets.
Et comment entre-t-on dans l'horaire ?
CHE: Par un supplément. Une feuille verte. Rome m'en a envoyé une, en 1931. Pour un train de dattes.
*wait 400
CHE: Je l'ai encadrée.
*set rou_article` },
    { q: 'La voie 2 est toujours aussi chargée ?', a: `CHE: Quatre wagons d'oranges. Ils sont là depuis janvier. Il leur manque un papier.
Elles doivent être dans un état...
CHE: Expressif. Par vent du nord, je ferme les volets.
On ne pourrait pas les ranger plus loin ?
CHE: Avec la clé de l'aiguille. Elle est au clou. Le clou est dans mon bureau. Et moi, je suis devant.
*set rou_voie2` },
    { q: 'Vous ne quittez jamais votre poste ?', if: () => F.rou_voie2, a: `CHE: Seulement pour un train en retard. Je vais à sa rencontre, à pied, et je lui parle.
Ça arrive souvent ?
*geste CHE 7
CHE: JAMAIS !
*wait 500
CHE: Une fois. En 1908, à cause du tremblement de terre. Il s'est excusé.
*set rou_retard` },
    { q: 'Vous avez vu l\'homme de l\'affiche ?', if: () => !F.rou_affiche1, a: `CHE: Non. S'il vient, je lui demanderai son billet.
*wait 400
CHE: Vous avez un air de famille. En moins précis.` },
    { q: 'Je ne vous retarde pas.', end: 1 },
  ]);
}
async function rouLeila2() {
  if (F.rou_nuit) return D(parVoie({ ruse: 'LEI: Donnez-lui sa feuille verte. Et ne riez pas. Pour lui, c\'est une naissance.', equipe: 'LEI: Le fanal de l\'aiguille est vert, mais on ne le voit pas à dix mètres. Vous avez les miroirs. Moi, je monte dès que le wagon passe.', action: 'LEI: Je bascule l\'aiguille, vous montez là-haut, et je vous rattrape. Enfin, vous me rattrapez.' }));
  await tree('rou_lei2', [
    { q: 'Vous voyez ce qu\'il nous faut ?', a: `LEI: De l'ombre. Cette nuit, il y aura des projecteurs sur la voie 1. Sur la voie 2, derrière le château d'eau, il fera noir.
Il suffirait que le train se trompe de voie.
LEI: Et que quatre wagons de marmelade lui laissent la place.
*set rou_voie2` },
    { q: 'Cette chèvre nous suit.', if: () => !F.rou_chevre1, a: `LEI: Elle vous suit. Moi, elle me respecte.
LEI: Vous avez remarqué ? Elle ne mange que ce qui porte un cachet. J'ai connu des douaniers comme ça.
*set rou_timbre` },
    { q: 'Ma tête vaut mille lires.', a: `LEI: Je sais. J'ai fait le calcul. Ça ne paie même pas les lampes.` },
    { q: 'Et si Vale était de leur côté ?', a: `LEI: Il a rendu la cloche.
Il a pu se tromper de bonté.
LEI: ${F.rose_veillee ? 'Vous l\'avez laissé seul avec elle toute une heure. Vous n\'y croyez pas vous-même.' : 'Vous lui avez refusé une heure avec elle, et il vous a quand même laissé dormir. Ça ne prouve rien. Mais j\'y pense.'}` },
    { q: 'Restez près de la courgette.', end: 1 },
  ]);
}
async function rouChevre() {
  if (F.rou_chevre1) return;
  if (!F.rou_voie2) return D('Mon portrait, sur la voie ? J\'y serais au moins une fois à ma place. Mais je ne vois pas encore à quoi ça m\'avancerait.');
  await D(`*pose_la rou_affiche 1752 692 46
*lose rou_affiche -
Je pose mon portrait entre les rails, avec un caillou sur le nez.
*walk 1395 772 r
*wait 300
La chèvre lève la tête. Vingt centimes de timbre, encre grasse, cachet de la préfecture.`); rouTrotte([[800, 850], [1420, 838], [1600, 752], [1695, 676]], 215); await D('Elle y va sans courir. Elle sait que personne ne le lui prendra.'); await rouTrotFini(); F.rou_chevre1 = 1; CHEVRE.L = null; await D(`*wait 500
*sfx sifflet
N: 17 h 11. Le 911 entre dans la courbe. Il voit la chèvre. La chèvre le voit.
*wait 400
N: L'un des deux freine.
*sfx vapeur
CHE: 17 h 12.
*wait 700
CHE: 17 h 12 et dix secondes.
*wait 700
*geste CHE 7
CHE: 17 H 13 !
*wait 300
CHE: Vous, là. Ne bougez pas. Ne touchez à rien. N'existez pas. Je reviens.
*sort CHE 1900,735`); F.rou_cheparti = 1; gagne('rou_chevre', 15); await D(`N: Il part à la rencontre du train, entre les rails, avec sa montre et son drapeau. On l'entend de loin.
CHE: Quarante ans ! Quarante ans, et tu me fais ça à moi ?
LEI: À qui parle-t-il ?
À la locomotive.
LEI: Elle a baissé son phare.`);
}
async function rouBureau() {
  if (F.rou_nuit) return D('Le clou est vide. J\'ai encore la clé dans la poche. Il vaut mieux ne pas lui en parler ce soir.');
  if (!F.rou_cheparti) return D('CHE: Côté public !\nJe suis côté public.\nCHE: Votre pied droit, non.');
  if (F.rou_cle1) return D('J\'ai pris ce qui était au clou. Le reste est à lui : une assiette, un verre, un calendrier. Il a barré tous les jours, à l\'avance.');
  F.rou_cle1 = 1; await D(`*sfx metal
La clé de l'aiguille, au clou. À côté, le drapeau rouge de réserve. Je prends les deux. On ne sait jamais ce qu'on aura à arrêter.
*give rou_cle
*give rou_drapeau
La feuille verte, dans son cadre : « Train de dattes. » En dessous, il a épinglé une photographie. C'est lui, plus mince, à côté du train. Il lui tient la portière.
*pts rou_cle 5`);
}
async function rouLevier() {
  if (F.rou_nuit) return D(voie('equipe') ? 'L\'aiguille est faite, le fanal est au vert. Mais de la courbe, le mécanicien n\'en verra rien. Il faudrait lui porter la lumière jusque dans l\'œil.' : 'L\'aiguille est faite : voie 2. Le reste ne dépend plus d\'elle.');
  if (F.rou_voie) return D('La voie 2 est libre. J\'ai laissé l\'aiguille sur la voie 1, pour ne pas lui faire de peine avant ce soir.');
  if (!has('rou_cle')) return D(F.rou_cheparti ? 'Un cadenas carré. La clé est dans son bureau. Et il n\'est plus devant.' : 'CHE: On ne touche pas à l\'aiguille !\nJe m\'appuyais.\nCHE: On ne s\'appuie pas sur l\'aiguille !');
  if (!F.rou_manoeuvre) { F.rou_manoeuvre = 1; await D('*sfx verrou\nLe cadenas cède. Quatre wagons d\'oranges, un wagon de citrons, un fourgon vide, et tout ce monde sur trois bouts de rails.\nLEI: C\'est comme ranger une valise.\nLes valises ne pèsent pas douze tonnes.\nLEI: Vous n\'avez jamais porté la mienne.'); }
  const ok = await essai('glissiere', { titre: 'La gare de triage', aide: 'Faites glisser les wagons sur les rails. Dégagez le passage du fourgon clair jusqu’à la sortie de droite.', plan: ['....CG', '.FFFCG', 'AA..C.', '..II..', 'D.HEEB', 'D.H..B'], noms: { A: 'fourgon', F: 'oranges', C: 'oranges', G: 'citrons', I: 'oranges', D: 'butoir', H: 'outils', E: 'oranges', B: 'sable' }, son: 'metal' });
  if (!ok) return D('*sfx metal\nDeux wagons se sont embrassés. Il en coule quelque chose d\'orange. Recommençons.');
  await D('*noir\n*enleve rou_affiche'); F.rou_voie = 1; F.rou_cheparti = 0; const che = ROOMS.rou_gare.actors.che; [che.x, che.y] = [1960, 735]; gagne('rou_voie', 15); await D(`*sfx train
*lose rou_cle -
Le dernier wagon glisse au bout de la voie et s'arrête contre le butoir avec un bruit de compote.
*wait 400
*sfx sifflet
*jour`); await rouArrive(che, [[1960, 735], [1700, 765], [1150, 830]], true); await D(`CHE: Il est reparti ! À 17 h 31. Il avait honte. Je n'ai pas insisté.
Et la chèvre ?
CHE: Elle est montée. En première. Le contrôleur lui a demandé son billet, et elle l'a mangé.
*wait 500
De mon portrait, il ne reste que les oreilles, entre deux traverses. Elles étaient ratées. Elle a du goût.
LEI: Jones ? Le camion d'Angelo est arrivé, sous les oliviers. Il y a un feu, et ça sent la soupe.
CHE: Les wagons... Ils n'étaient pas plus à gauche ?
Je ne crois pas.
*wait 400
CHE: Non. Vous avez raison. Rien ne bouge, ici.`);
}

/* ================= LE CAMP ================= */
const rouPret = () => voie('ruse') ? has('rou_supplement') : voie('equipe') ? has('rou_miroirs') : F.rou_saut;
R('rou_camp', {
  ch: 14, name: 'Le camp sous les oliviers', bg: 'bg_rou_camp', amb: 'montagne', music: 'palerme', sc: [730, 270, 1000, 455],
  walk: [[40, 795], [420, 738], [600, 748], [960, 748], [1090, 752], [1360, 760], [1500, 745], [1850, 738], [1888, 800], [1858, 878], [1780, 958], [1700, 1018], [1640, 1046], [400, 1046], [330, 1000], [202, 982], [112, 900]],
  obs: [pave(930, 782, 1092, 806), pave(1552, 778, 1772, 800), pave(1268, 905, 1852, 972)],
  fg: [{ z: 2000, p: [[0, 860], [45, 864], [90, 900], [100, 945], [160, 965], [200, 1010], [290, 1010], [350, 1050], [386, 1080], [0, 1080]] }, { z: 2000, p: [[1650, 1080], [1700, 1030], [1762, 1020], [1800, 960], [1850, 940], [1890, 880], [1920, 830], [1920, 1080]] },
    { z: 545, p: [[1430, 296], [1920, 296], [1920, 556], [1862, 556], [1862, 541], [1806, 541], [1809, 470], [1822, 440], [1800, 400], [1782, 366], [1766, 344], [1640, 337], [1530, 330], [1434, 321]] }],   // le rideau de droite et la poutre du petit théâtre : le dragon passe derrière
  entry: { def: [250, 860, 'r'], rou_gare: [250, 860, 'r'] },
  first: `Frère Angelo a garé son camion sous les oliviers. Il transporte un trio, une marmite et tout l'empire de Charlemagne.
ANG: Ce soir, Roland contre les Sarrasins ! Entrée gratuite, sortie payante !
*sfx foule
Les enfants du bourg sont déjà assis par terre. Le spectacle est à neuf heures. Le train, vers minuit.`,
  actors: {
    lei: { c: 'LEI', x: 520, y: 850, talk: () => rouFeu(), look: 'La lumière du feu lui va bien. Elle répare un casque d\'écoute avec une épingle à cheveux. Je ne lui dirai aucune des deux choses.', pensee: 'S\'asseoir près de Leïla > Revenir près du feu|Regarder Leïla' },
    ang: { c: 'ANG', x: 1220, y: 872, flip: true, manies: [6], talk: () => rouAngelo2(), look: 'Il répète la mort de Roland au violon. Roland ne se laisse pas faire.', pensee: 'Parler à frère Angelo|Écouter frère Angelo répéter' },
  },
  props: {
    pupi: { img: 'pr_rou_pupi', x: 1625, y: 540, h: 172, n: 'les marionnettes', at: [1470, 800, 'r'], look: () => D(`Roland en cuirasse, Angélique en couronne, et un troisième, tout maigre, avec un chapeau de feutre et un nez comme une manivelle.
${F.rou_spectacle ? 'Je lui ai resserré le genou. On s\'entraide.' : 'ANG: Il nous manquait un méchant. Rome nous a envoyé le dessin.'}`), use: () => rouSpectacle(), pensee: { use: 'Donner le spectacle', look: 'Examiner les marionnettes' } },
    enfants: { img: 'pr_rou_enfants', x: 1560, y: 965, h: 188, n: 'les enfants', at: [1235, 930, 'r'], look: 'Cinq enfants au premier rang. Il n\'y a qu\'un rang.', pensee: 'Regarder les enfants' },
    dragon: { img: 'pr_rou_dragonlong', x: 1716, y: 540, h: 215, z: 542, ombre: 0, if: () => F.rou_dragon },
    presse: { img: 'pr_rou_presse', x: 1010, y: 804, h: 152, n: 'la petite presse', at: [1010, 842, 'b'], look: 'Une presse à bras, grande comme un tabouret. Angelo y tire les programmes, les faire-part et, une fois, une excommunication. Pour rire.', use: () => rouImprime(), pensee: { use: 'Imprimer quelque chose', look: 'Examiner la presse' } },
    rampe: { img: 'pr_rou_rampe', x: 1662, y: 798, h: 74, n: 'la rampe', if: () => !F.rou_rampe1, at: [1662, 838, 'b'], look: 'La rampe du théâtre : une lanterne et quatre réflecteurs. Avec ça, une bougie devient un soleil, si le public y met du sien.', take: () => rouRampe(), pensee: { take: 'Emprunter les réflecteurs', look: 'Examiner la rampe' } },
  },
  hs: {
    etoiles: { n: 'la Voie lactée', p: [[650, 240], [780, 120], [900, 10], [1010, 20], [900, 150], [760, 260]], look: tour('Beaucoup d\'étoiles, et une grande traînée de lait. Les Phéniciens s\'en servaient pour rentrer chez eux. Il faut un chez-soi, pour que ça marche.', 'Une étoile filante. Je n\'ai rien demandé. J\'ai un train à prendre, je ne veux pas les fatiguer.') },
    etna: { n: 'l\'Etna', p: [[830, 340], [1060, 275], [1170, 260], [1250, 275], [1330, 300], [1270, 330], [1040, 360]], look: 'Il rougeoie. À chaque souffle, on voit le dessous de sa fumée. Dans deux jours, il se passera quelque chose là-haut. Tout le monde a l\'air d\'accord, sauf ceux qui savent quoi.' },
    bourg: { n: 'le bourg éclairé', p: [[640, 390], [700, 330], [770, 360], [850, 430], [950, 465], [940, 480], [790, 460], [650, 410]], look: 'Des fenêtres jaunes. Derrière chacune, un poste de radio, et quelqu\'un qui le croit.' },
    olivier: { n: 'l\'olivier du premier plan', p: [[0, 220], [180, 130], [260, 0], [440, 0], [300, 90], [230, 200], [90, 360], [0, 560]], look: 'Des chouettes, là-haut. Elles ne disent rien. Elles attendent la fin de la répétition.' },
    vieux: { n: 'le vieil olivier', p: [[110, 330], [300, 190], [420, 150], [600, 270], [590, 380], [480, 460], [380, 440], [290, 540], [320, 690], [170, 695], [230, 560], [170, 400]], look: tour('Creux. Un enfant tient dedans. Celui-là y est depuis dix minutes.', 'GAM: Chut. Je suis caché.\nDe qui ?\nGAM: De Gionz.\n*wait 400\nTu es très bien, là.') },
    mur: { n: 'le mur', p: [[290, 580], [500, 575], [700, 600], [640, 680], [430, 690], [300, 640]], look: 'Les spectateurs du fond. Trois chats, un âne, un adjudant à la retraite.' },
    feu: { n: 'le feu', p: [[640, 700], [720, 640], [780, 530], [840, 640], [915, 690], [880, 725], [680, 725]], at: [780, 772, 'b'], look: 'De la vigne et de l\'olivier. Une odeur d\'encens, de soupe et de vieilles vacances.', use: 'Je tends les mains. Il n\'est pas si froid que ça, l\'été. C\'est moi.' },
    calandre: { n: 'la calandre', p: [[1075, 605], [1075, 560], [1110, 515], [1185, 505], [1205, 560], [1205, 612], [1190, 656], [1105, 650]], look: 'Un vieux camion, repeint douze fois. Il démarre à la manivelle et à la prière. La manivelle est cassée.' },
    cabine: { n: 'la cabine', p: [[1215, 490], [1245, 420], [1385, 410], [1400, 420], [1400, 625], [1330, 580]], look: 'Un chapelet, un klaxon, une amende pour excès de lenteur.' },
    fronton: { n: 'le fronton', p: [[1410, 285], [1425, 250], [1510, 235], [1605, 203], [1700, 245], [1770, 278], [1770, 312], [1415, 292]], look: 'Des volutes, une marguerite rouge, de l\'or au pochoir. Vu de près, c\'est de la peinture de bateau. Vu d\'en bas, à sept ans, c\'est l\'Opéra.' },
    rideau: { n: 'le rideau', p: [[1435, 325], [1525, 330], [1490, 440], [1470, 450], [1475, 538], [1435, 538]], look: 'Du velours d\'église. Il a servi à la Passion avant de servir à Roland. Les larmes ne se voient pas, sur le rouge.' },
    panneau: { n: 'le panneau peint', p: [[1420, 545], [1855, 543], [1855, 612], [1420, 638]], at: [1500, 770, 'b'], look: 'Des fleurs, des rinceaux. Quelque chose de petit et de jaune est coincé dans la moulure, sous la scène.', take: async () => { if (await trouve('gantelet')) await D('*pose reach\nUne main de laiton, grande comme mon pouce. Un gantelet.\nANG: La main de Roland ! On la cherche depuis Taormine. Gardez-la, je lui en ai fait une en cuillère.'); else await D('Il ne reste qu\'un bonbon collé. Il est d\'époque.'); }, pensee: { take: 'Décoincer ce qui brille > Regratter la moulure', look: 'Regarder le panneau peint' } },
    roue: { n: 'la roue', r: [1742, 612, 96, 102], look: 'Quatre pneus, trois marques, deux siècles d\'espérance.' },
    gare: { n: 'le chemin de la gare', p: [[0, 700], [120, 722], [165, 765], [115, 870], [0, 850]], at: [160, 838, 'l'], exit: async () => { if (voie('ruse') && !(F.rou_num && F.rou_article)) { await D('Le chef est encore sur son quai. J\'ai des questions à lui poser, sur les trains qui existent.'); return 'rou_gare'; } if (!rouPret()) { await D(voie('ruse') ? 'Il est encore tôt. Et pour l\'instant, le chef de gare ne verra pas ce train. Il faudrait lui donner le droit de le voir.' : voie('equipe') ? 'Il est encore tôt. Il nous faut une lumière pour le mécanicien, et de quoi occuper quarante hommes. Tout ça doit être sur ce camion.' : 'Il est encore tôt. Et j\'aimerais prévenir Leïla de ce que je vais faire. Elle déteste l\'apprendre en regardant.'); return; } F.rou_nuit = 1; return 'rou_gare'; }, pensee: 'Retourner à la gare, dans le noir|Regarder vers la gare' },
  },
});
async function rouFeu() {
  await tree('rou_feu', [
    { q: 'À quoi pensez-vous ?', a: `LEI: À ma mère. Le soir, quand elle est seule, elle allume la radio. Elle ne l'écoute pas. Elle fait la cuisine à côté.
Pour avoir de la compagnie.
LEI: Pour qu'il y ait une voix dans la maison.
*wait 600
LEI: Kessler a compris ça avant moi. C'est mon métier, et il l'a compris avant moi.` },
    { q: 'Vous auriez pu rentrer à Tunis.', a: `LEI: Vous aussi. Enfin, à Barnett.
J'ai une conférence lundi.
LEI: Sur quoi ?
La prudence chez les Anciens.
*wait 400
LEI: Ils vont être déçus.` },
    { q: 'Qu\'est-ce qu\'on fait, une fois dedans ?', a: `LEI: On regarde. On compte. On vole ce qui tient dans un sac.
Et s'il y en a trop ?
LEI: Alors on fait ce que fait un bon technicien quand il ne peut pas éteindre une machine. Il la dérègle.` },
    { q: 'Il faudrait que ce train existe.', if: () => voie('ruse') && !F.rou_vert0, a: `LEI: Pour le chef de gare ?
S'il l'avait dans son horaire, il l'arrêterait devant le bon Dieu.
LEI: Alors écrivez-le-lui. Le moine a une presse. Et vous avez une assez belle collection de mauvaises habitudes.
*set rou_vert0` },
    { q: 'Il nous faut occuper quarante hommes.', if: () => voie('equipe') && !F.rou_eq0, a: `LEI: Et donner un feu vert au mécanicien. Le fanal de l'aiguille n'éclaire pas ses propres vis.
LEI: Mais regardez cette rampe. Une bougie, quatre miroirs, et les enfants jurent qu'il fait jour à Roncevaux.
Et les quarante hommes ?
LEI: Demandez à celui qui sait vider une église.
*set rou_eq0` },
    { q: 'Je peux monter en marche.', if: () => voie('action') && !F.rou_saut, a: `LEI: Dans un train.
Sur la voie 2, il devra ralentir. Quinze à l'heure. Le bras du château d'eau passe juste au-dessus.
LEI: Et vous comptez descendre du bras comment ?
Vite.
*wait 500
LEI: Moi, je bascule l'aiguille. Ensuite je cours, avec onze kilos de radio sur le dos. Le dernier wagon, Jones. La porte de gauche. Vous l'ouvrez, ou je vous en voudrai.
C'est un bon plan.
LEI: Ce n'est pas un plan. C'est une phrase avec un train dedans.
*set rou_saut
*pts rou_saut 5` },
    { q: 'Vous avez peur ?', a: `LEI: Demandez-le-moi quand on sera dedans.` },
    { q: 'Je vous laisse à votre épingle.', end: 1 },
  ]);
}
async function rouAngelo2() {
  await tree('rou_ang2', [
    { q: 'Pourquoi des marionnettes ?', a: `ANG: À la messe, les enfants dorment. Ici, quand le traître arrive derrière Roland, ils se lèvent tous pour le prévenir.
ANG: J'ai pensé qu'il y avait là quelque chose à étudier.` },
    { q: 'Il me faudrait une feuille verte.', if: () => voie('ruse') && (F.rou_vert0 || F.rou_article) && !F.rou_papier, a: `ANG: J'ai du vert. C'est le papier des Rameaux.
C'est pour faire un faux, mon frère.
ANG: Un faux train ?
Un vrai train. Un faux horaire.
*geste ANG 7
ANG: L'Église a connu des dossiers plus difficiles. Servez-vous. Mais je ne veux pas savoir quoi écrire.
*set rou_papier` },
    { q: 'Combien de temps peut-on tenir quarante hommes immobiles ?', if: () => voie('equipe') && !F.rou_concert2, a: `ANG: Avec du Vivaldi ? Une minute. Après, ils remuent les pieds.
*geste ANG 4
ANG: Avec mon œuvre...
Celle où il ne se passe rien.
ANG: Personne n'ose sortir pendant qu'il ne se passe rien, monsieur. On aurait l'air de ne pas avoir compris. Quatre minutes et demie. Cinq, si je salue lentement.
ANG: Et prenez les réflecteurs. Ce soir, Roland mourra dans la pénombre. Ça lui donnera du mystère.
*set rou_concert2
*pts rou_concert2 5` },
    { q: 'Qui est ce pantin au chapeau ?', a: `ANG: Gionz, le voleur de Lisbonne. Les petits l'adorent. Il perd toujours, mais il revient toujours aussi. Roland, lui, ne meurt qu'une fois par soir.` },
    { q: 'Vous n\'êtes pas obligé de nous accompagner.', a: `ANG: J'ai soixante-dix ans, monsieur. On ne m'a jamais obligé à rien d'aussi intéressant.` },
    { q: 'Je vous laisse tuer Roland.', end: 1 },
  ]);
}
async function rouSpectacle() {
  if (F.rou_spectacle) return D('ANG: Une fois par soir ! Après, ils ne dorment plus, et leurs mères viennent me voir.');
  await D(`*gros 1610 480 1.8
*tourne pupi 3 160
*tourne pupi 0 160
ANG: Tenez-le par la tige. Non, l'autre bout, c'est la tête.
On m'a confié le rôle du traître. Le mien.
*sfx foule
GAM: C'est Gionz !
GAM: Il a volé le disque !
ANG: « Halte, étranger ! Je suis Roland, neveu de Charlemagne ! Et toi, qui es-tu ? »`);
  await D('*tourne pupi -3 160\n*tourne pupi 0 200'); const a = await choose(['« Un professeur. »', '« Un homme qui a perdu son chemin. »', '« Le plus grand voleur du monde ! »']);
  await D(['GAM: Ouh ! OUH !\nIls n\'ont jamais sifflé un traître aussi fort. J\'ai dû réveiller un souvenir.', 'GAM: C\'est par là !\nGAM: Non, par là !\nQuarante bras tendus dans quarante directions. C\'est exactement ce que je vis depuis juin.', 'GAM: Menteur ! T\'as même pas de sac !\nIl a raison. Il manque l\'accessoire.'][a]);
  await D('*sfx tonnerre\n*tourne pupi 4 120\n*tourne pupi -4 160\n*tourne pupi 0 160\n*set rou_dragon');
  COMMANDES.bouge('dragon', 290, 0, 1); await D('*bouge dragon 0 0 1500\nANG: « Et voici le dragon ! »\nUn très long dragon. Vert. Sans pattes. On ne m\'avait pas prévenu pour le dragon.');
  const b = await choose(['Combattre.', 'Reculer lentement.', 'Lui parler latin.']);
  await D('*sfx metal\n*tourne pupi -5 120\n*bouge dragon 12 0 120\n*tourne pupi 0 200\n*bouge dragon 0 0 200'); await D(['Je donne un coup d\'épée. L\'épée reste dans le dragon. Le dragon la rend, très gentiment, à Roland.\nGAM: Il se bat pour de vrai ! Il sue !', 'GAM: Il a peur ! Gionz a peur !\nC\'est de la composition.\nLEI: Bien sûr.', 'GAM: Il lui parle ! Qu\'est-ce qu\'il dit ?\nANG: Il lui demande ses papiers.\nLe dragon n\'en a pas. Triomphe.'][b]);
  await D('GAM: Et à la fin, il est gentil ou il est méchant ?\n*wait 500\nLa question vient d\'en bas. Six ans, une dent en moins. Il attend.');
  const c = await choose(['« Il essaie d\'être utile. »', '« Demande à la dame, près du feu. »', '« Il ne sait pas encore. »']);
  F.rou_spectacle = 1; gagne('rou_spectacle', 10); await D([`GAM: C'est pas pareil.
Non. C'est souvent moins bien.`, `LEI: Il est en retard. Mais il finit par venir.
*wait 400
GAM: Comme le car.`, `GAM: Moi, je le dirai pas. Pour la fin.`][c]);
  await D(`*sfx applaudir
*bouge dragon 290 0 1100`); F.rou_dragon = 0; await D(`*large
*face f
*wait 400
GAM: Monsieur ? Tu fais aussi les voix ?
Pas très bien.
GAM: Mon oncle Peppe, il travaille au soufre, loin, à Pietrasorda. Il a téléphoné à l'épicerie, pour dire qu'il était mort.
*wait 600
Il l'a dit lui-même ?
GAM: Oui. Il a dit que c'était fini, et qu'il fallait pas venir.
*wait 500
GAM: Il a même pas toussé.
*wait 600
GAM: Il a toujours toussé.
*set rou_oncle`);
}
async function rouImprime() {
  if (!voie('ruse')) return D('« Ce soir, la mort de Roland. Apportez votre chaise. » Il a oublié l\'heure. Personne ne sera en retard.');
  if (has('rou_supplement')) return D('Un train par soir. Je ne voudrais pas désorganiser le royaume.');
  if (!F.rou_papier) return D('J\'ai l\'encre, j\'ai la presse. Il me faudrait un papier que le chef de gare respecte. Frère Angelo doit avoir ça.');
  if (!F.rou_num || !F.rou_article) return D('Je ne peux pas inventer le règlement. Le chef de gare connaît le numéro du train, la voie et la durée du contrôle.\nJe vais lui poser la question sur le quai.\n*set rou_retourne');
  if (!F.rou_vert1) { F.rou_vert1 = 1; await D(`Quatre cases. Pour une fois qu'on me demande un faux, il faut qu'il soit rigoureusement exact.
${F.train === 'imite' ? 'LEI: Il devait passer à 23 h 57. Votre coup de sifflet lui a donné huit minutes d\'avance. La durée du contrôle, elle, ne change pas.' : 'LEI: Il passe à 23 h 57. Pour l\'arrêt, fiez-vous au règlement du chef de gare.'}`); }
  const ok = await essai('roues', { titre: 'Supplément à l\'horaire', aide: F.train === 'imite' ? 'Avancez le passage de huit minutes par rapport à 23 h 57. Gardez la durée du contrôle prévue par le règlement.' : 'Réglez le numéro, le passage à 23 h 57, la voie et la durée du contrôle indiquée par le chef de gare.', roues: [['910', '911', '912', '913', '914'], ['23h41', '23h49', '23h57', '00h05'], ['1', '2', '3'], ['7 min', '8 min', '9 min', '40 min']], cible: ['913', F.train === 'imite' ? '23h49' : '23h57', '2', '8 min'], depart: [1, 0, 0, 3], noms: ['train', 'passage', 'voie', 'arrêt'], non: 'LEI: Il le lira au compas, vous savez. Une erreur, et il appelle Rome.' });
  if (!ok) return D('Autant de papier gâché. Le numéro est impair, j\'ai dégagé la bonne voie et l\'article quarante fixe la durée de l\'arrêt.');
  F.rou_vert = 1; gagne('rou_vert', 10); await D('*sfx papier\n*sfx tampon\n*give rou_supplement\nANG: Il me restait le tampon des confréries. De loin, on dirait un ministère.\nLEI: Et de près ?\nANG: De près, c\'est saint Christophe. Patron des voyageurs. Il n\'y verra que du feu, et il aura raison.');
}
async function rouRampe() {
  if (!voie('equipe')) return D('ANG: Laissez, laissez ! Sans la rampe, Roland meurt dans le noir, et les petits croient qu\'il s\'est couché.');
  if (!F.rou_concert2) return D('ANG: Doucement ! C\'est pour quoi faire ?\nPour arrêter un train.\nANG: Alors venez m\'en parler. On ne démonte pas Roncevaux sans une petite conversation.');
  F.rou_rampe1 = 1; await D('*sfx metal\n*give rou_miroirs\nQuatre miroirs, et une bougie de rechange. Roland mourra au jugé.\n*pts rou_miroirs 5');
}

/* ================= LA NUIT ================= */
async function rouNuit() {
  await D(`N: Fiumelento, ${F.train === 'imite' ? '23 h 30' : '23 h 40'}. Les projecteurs sont arrivés avant le train. Quatre, sur la voie 1. On dirait une scène d'opéra dont le ténor se fait attendre.
N: La voie 2, derrière le château d'eau, est noire comme l'intérieur d'une contrebasse.
${F.train === 'imite' ? 'CHE: Il approche ! Huit minutes d\'avance ! Un train qui n\'existe pas, et il est en avance !' : 'CHE: Je ne vois rien. Je ne vois rien, et ça approche.'}
LEI: Six hommes sur le quai. Le reste est dedans.
`);
  if (F.train === 'registre') { F.rou_carla = 1; await rouArrive(ROOMS.rou_gare.actors.car, [[-70, 846], [235, 852], [420, 868]], false); await D('CAR: Je suis en congé. J\'ai mis l\'uniforme pour qu\'on ne le remarque pas.'); }
  await D(`*wait 300
Je reprends mon fouet, et je rends l'étui à frère Angelo.
ANG: Il est plus léger.
Il reste une plume.
ANG: Calogero n'y a jamais laissé autant.
*lose rou_etui rou_partition`);
}
const rouCar = () => F.train === 'registre';
async function rouRuse() {
  if (!F.rou_nuit) return D('Pas maintenant. Il voudrait vérifier avec Rome. À minuit, Rome dort.');
  await D(`*sfx papier
CHE: Qu'est-ce que c'est ?
C'est arrivé par le 17 h 12. On a dû vous le remettre en retard.
*wait 400
CHE: C'est vert.
*wait 700
CHE: « Train 913. ${rouHeure()}. Voie 2. Contrôle. Huit minutes. »
*wait 900
CHE: Il existe.
*geste CHE 7
CHE: Il existe, monsieur ! Depuis trois semaines, je croyais que c'était moi !
*lose rou_supplement
Il enfile des gants blancs. Il rectifie sa casquette. Il a grandi de deux centimètres.
*noir
*sfx sifflet
*sfx train
N: Une locomotive rouge, treize wagons, pas une lumière. Elle arrive à pleine vitesse, comme tous les soirs, vers un quai où personne ne la voit.
*met CHE 1712 694 r
*met LEI 1500 852 l
*met ANG 560 886 r
${rouCar() ? '*met CAR 735 790 r\n' : ''}*place 1350 846 r`); geste('CHE', 6, 60); await D(`*jour
*shake 8
*sfx vapeur
N: Ce soir, il y a un homme au milieu de la voie, avec un drapeau.
VOI: Ce train ne s'arrête pas !
CHE: Il s'arrête. C'est écrit.
VOI: Qui êtes-vous ?
CHE: Je suis le chef de gare. Et vous êtes le 913. Voie 2, s'il vous plaît. Vous avez huit minutes.
*geste CHE -
*noir
*sfx train
*sfx vapeur
*set rou_train
*met CHE 1190 792 l
*wait 900
*face l
*jour
CHE: Billets.
*wait 700
VOI: Quels billets ?
CHE: Combien êtes-vous ?
VOI: Quarante. Mais nous sommes en mission...
CHE: Quarante voyageurs sans titre de transport.
*wait 500
*geste CHE 4
Je n'ai jamais vu un homme aussi heureux.
CHE: Descendez en ordre, par la gauche. Nom, prénom, provenance. J'écris lentement, je vous préviens. J'ai une belle écriture.
${rouCar() ? 'CAR: Vous avez entendu ? En file ! Et circulez ! Halte ! Circulez !\nIl a trouvé sa vocation.' : 'N: Ils sont descendus. Tous. On peut désobéir à un pape. Personne n\'a jamais désobéi à un guichet.'}
LEI: Le dernier wagon. Maintenant.`);
  await rouMonter('ruse');
}
async function rouEquipe() {
  if (!F.rou_nuit) return D('En plein jour, un miroir, c\'est un miroir. Ce soir, ce sera une voie libre.');
  if (!F.rou_mir0) { F.rou_mir0 = 1; await D(`LEI: Le fanal est au vert. Reste à le montrer au mécanicien. Il sera là-bas, dans la courbe, derrière les cyprès.
Un miroir sur la marquise, un sur la cheminée, un sur le wagon de citrons...
LEI: Et un dans les mains de frère Bonifacio, qui tremble. Il faudra en tenir compte.`); }
  const ok = await essai('miroirs', { titre: 'Un feu vert dans la courbe', aide: 'Cliquez sur les miroirs pour renvoyer la lumière du fanal vers le mécanicien.', but: 'oeil', plan: ['.#....\\.\\', '..#..\\..\\', '>..\\\\\\...', '.........', '...\\\\#...', '.....#.#*'] });
  if (!ok) return D('*sfx oiseaux\nJ\'ai éclairé une chouette. Elle a très bien vu le feu vert. Elle est partie.');
  F.rou_vertmir = 1; await D(`*lose rou_miroirs -
*sfx declic
N: Très loin, dans la courbe, un petit point vert se pose sur un hublot.
*noir
*sfx sifflet
*sfx train
*set rou_train
*set rou_moines
*met ANG 1252 780 l
*met CHE 640 884 r
*met LEI 1455 846 l
*place 1588 842 l
${rouCar() ? '*met CAR 720 790 r\n' : ''}*wait 900
N: La locomotive ralentit, hésite, et prend la voie 2. Sur le quai, quatre projecteurs éclairent un endroit où il n'y a pas de train.
*face l
*jour
VOI: Was ist los? Où est-il ? Où est ce train ?
ANG: Messieurs ! Pour vous faire patienter !`); geste('ANG', 6, 60); await D(`N: Frère Angelo est monté sur le quai, en pleine lumière. Deux moines derrière lui. Ils jouent quelque chose de vif. C'est très mauvais. Les hommes en gris descendent du train pour voir qui souffre.
VOI: Aufhören! Silence !
*wait 500
ANG: Le monsieur demande « Silence ». C'est de moi. C'est la première fois qu'on me le demande.`); geste('ANG', 1, 90); await D(`*wait 900
N: Il a baissé son archet. Il a fermé les yeux.
*wait 1600
N: Trente-huit hommes en gris, au garde-à-vous sous les projecteurs, devant trois moines qui ne jouent rien. L'un d'eux a voulu tousser. Son voisin l'a regardé.
${rouCar() ? 'CAR: Chut ! C\'est le deuxième mouvement.\n' : ''}LEI: Le dernier wagon. Et sur la pointe des pieds. Il y a une oreille par mètre carré.
*walk 1690 800 b
N: J'ai marché sur du gravier toute ma vie. Je ne savais pas que ça faisait autant de bruit.
*sfx papier
N: Il tourne la page. Nous avons fait dix pas pendant la page.
*wait 900
*noir
*sfx papier
N: Il tourne la page. Ma main est sur la porte du wagon.`);
  await rouMonter('equipe');
}
/* il grimpe pour de bon : ses pieds montent de y0 à y1 en s secondes, puis il s'y tient jusqu'au noir */
async function rouEchelle(x, y0, y1, s) {
  const h = G.hero, t0 = G.time;
  h.x = x;
  while (!presse() && G.time < t0 + s) {
    h.pose = 'echelle1';
    h.y = y0 + (y1 - y0) * (G.time - t0) / s;
    h.x = x + (h.y - y0) * .1;
    await new Promise(r => setTimeout(r, 16));
  }
  h.y = y1; h.pose = 'echelleHaut';
  ROOMS.rou_gare.noShadow = 1;
}
/* La pose tient le temps du plan. Échap peut passer jour et noir dans la même image. */
async function rouAction() {
  if (!F.rou_nuit) return D(F.rou_voie ? 'Cette nuit, peut-être. En plein jour, je n\'aurais l\'air que d\'un homme sur un réservoir.' : 'J\'ai le vertige des endroits où je n\'ai rien à faire.');
  if (!voie('action')) return D(voie('ruse') ? 'Sauter sur un train en marche ? J\'ai une feuille verte. Pour une fois, je vais prendre le guichet.' : 'Sauter ? J\'ai trois moines, quatre miroirs et une ingénieure. Ce serait vexant pour eux.');
  try {
    await D(`*walk 1770 792 r
*noir
*sfx metal
*met LEI 1470 792 r
*place 1838 590 b
*pose echelle1`);
    const haut = rouEchelle(1838, 590, 438, 7);
    await D(`*jour
Vingt-deux barreaux. Au vingtième, le vent. Au vingt et unième, le bon sens. Je continue.`);
    await haut;
    await D(`*pose echelleHaut
N: D'ici, on voit tout. Les projecteurs, les six hommes, le chef de gare qui regarde ailleurs. Et une ombre, près de l'aiguille, avec onze kilos sur le dos.
*sfx sifflet
*sfx train
*shake 8
N: Une locomotive rouge, treize wagons, tous feux éteints. Leïla bascule le levier.
*geste LEI 2
*sfx verrou
*wait 500
*noir
*sfx vapeur
*set rou_train
*wait 600
*pose echelleHaut
*jour
N: Le train prend la voie 2. Il ne s'y attendait pas. Il freine, il jure par toutes ses soupapes. Quinze à l'heure.
VOI: Halt! Falsches Gleis! Voie 1 ! VOIE 1 !
*noir`);
  } finally {
    delete ROOMS.rou_gare.noShadow;
    G.hero.pose = null;
  }
  await D(`*sfx fouet
N: La lanière s'enroule autour du bras de cuivre. Je compte les wagons qui passent sous mes bottes. Un. Deux. Trois. J'ai toujours été meilleur en histoire.
N: Je lâche au quatrième.`);
  const ok = await essai('course', { titre: 'Treize wagons', theme: 'train', fond: 'bg_course_sicile', duree: 26, graine: 9, vitesse: 1 });
  await D(ok ? `*sfx coup
N: Neuf toits. Un aqueduc très bas, un homme en gris très surpris, une cheminée que je n'avais pas demandée. Et le dernier wagon, enfin, avec sa porte à gauche.` : `*sfx coup
*shake 16
N: Au sixième wagon, le toit s'arrête avant moi. Je tombe dans le suivant. Il est ouvert, et plein de disques. J'ai interrompu une centaine de personnes d'un coup.`);
  await rouMonter('action', `${ok ? '' : 'N: Je finis le reste à quatre pattes, d\'un wagon à l\'autre, avec un éclat de baryton dans la manche.\n'}${rouCar() ? 'CAR: Halte ! Au nom de la loi ! Circulez !\nN: Derrière nous, le carabinier retarde six hommes à lui tout seul. Ils remontent en marche, et de très mauvaise humeur.\n' : ''}N: J'ouvre la porte. Le train a fini de s'excuser. Il reprend de la vitesse.`);
}
/* le départ, à la vue de tous : elle court, il tend la main, elle monte. Sans le dessin du wagon, tout se passe dans le noir */
async function rouDepart(court, prend, dedans, avant) {
  const [arrive, dispute] = court.split('@@'), a = ROOMS.rou_gare.actors.lei, h = G.hero;
  if (!rouPiece('pr_rou_wagon')) return D(avant + '\n' + arrive + dispute + '\n' + prend + '\n*sfx coup\n*wait 700\n' + dedans);
  const xy = [a.x, a.y, h.x, h.y], V = () => (WAG.X + a.x) / 2; Object.assign(WAG, { on: 1, etat: 1, X: 1500, v: 9, max: 1820 }); Object.assign(a, { x: -60, y: 870, flip: false, fixe: 1 }); h.cache = 1; geste('ANG', '-');
  (async () => {   // le wagon roule, et tout le reste avec lui
    for (let t = G.time; WAG.on; await new Promise(r => setTimeout(r, 16))) {
      const dt = Math.min(.05, G.time - t), m = rouM(WAG.X), s = rouSeuil(WAG.X); t = G.time; if (WAG.etat === 6) WAG.v += 90 * dt; WAG.X += WAG.v * dt * (WAG.etat < 5 ? Math.max(.12, Math.min(1, (WAG.max - WAG.X) / 70)) : 1); h.x = WAG.X; h.y = s; h.dir = 'l';
      if (WAG.etat === 2 || WAG.etat === 3) { a.x = WAG.X - 1.5 * m; a.y = 664 - Math.abs(Math.sin(G.time * 8.2)) * 7; } if (WAG.etat === 4) { const u = Math.min(1, (G.time - WAG.t) / .9), [A, B, w] = u < .5 ? [WAG.de, [WAG.X - .3 * m, rouRail(WAG.X) - .55 * m], u * 2] : [[WAG.X - .3 * m, rouRail(WAG.X) - .55 * m], [WAG.X - .34 * m, rouSeuil(WAG.X, -.34)], u * 2 - 1]; a.x = A[0] + (B[0] - A[0]) * w; a.y = A[1] + (B[1] - A[1]) * w - Math.sin(w * Math.PI) * (u < .5 ? 34 : 8); } if (WAG.etat > 4) { a.x = WAG.X - .34 * m; a.y = rouSeuil(WAG.X, -.34); a.h = 1.6 * m; }
      if (SCENE.zoom && SCENE.zoom.b) SCENE.zoom.b.x = cadreGros(V(), 375, SCENE.zoom.b.k).x;
    }
  })();
  await D('*jour\n*wait 300\n' + avant); const C = presse() ? null : (async () => { await suit(a, [[-60, 870], [300, 838], [700, 742], [890, 702], [910, 664], [1332, 664]], { vite: 1 }); })(); await D((presse() ? '' : '*wait 500\n') + arrive); await C;
  WAG.etat = 2; WAG.X = Math.max(WAG.X, 1332 + 1.5 * rouM(1565)); WAG.v = 24; a.z = 664; a.h = depthH(664, ROOMS.rou_gare) * CHARS.LEI.h; geste('LEI', 6, 600); if (!presse()) await cadreVers(cadreGros(V(), 375, 2.3), 600);
  await D(dispute); Object.assign(WAG, { etat: 3, t: G.time }); geste('LEI', 2, 600); await D(prend);
  Object.assign(WAG, { etat: 4, t: G.time, de: [a.x, a.y] }); a.z = 501; geste('LEI', 4, 600); if (!presse()) await wait(950); sfx('coup'); Object.assign(WAG, { etat: 5, v: 5 }); geste('LEI', '-'); await D('*wait 500\n' + dedans + '\n*sfx vapeur');
  if (!presse()) { Object.assign(WAG, { etat: 6, v: 30 }); cadreVers(null, 900); await wait(2200); } await D('*noir');
  WAG.on = WAG.etat = 0; delete a.z; delete a.h; delete a.fixe; h.cache = 0; [a.x, a.y, h.x, h.y] = xy;
}
async function rouMonter(v, avant = 'N: Je me retourne. Je suis seul. Elle est repartie chercher sa radio.') {
  F.rou_tu = 1; gagne('rou_monter', 20); await D(v === 'ruse' ? '*vers LEI 1560 800\n*walk 1690 800 b\n*noir' : '*noir');
  if (v !== 'action') await D(`*sfx vapeur
N: Je me hisse sur le dernier wagon. Et le train repart. ${v === 'ruse' ? 'Huit minutes. Ni sept ni neuf. Quarante hommes remontent en courant, leur amende à la main.' : 'Sur le quai, quelqu\'un a crié « Bravo », en allemand. Les autres ont suivi, puis ils sont remontés, un peu changés.'}`);
  await rouDepart(`N: Elle court le long du wagon, le poste dans les bras. Le quai s'arrête dans dix mètres.
@@Lâchez la radio !
LEI: Jamais de la vie !
*sfx sifflet
Leïla ! Donne-moi la main !
LEI: Prends d'abord le poste !
Ta main !
LEI: LE POSTE !
*wait 400`, `N: J'ai pris le poste. Puis la main. Il restait un mètre de quai.`, `LEI: Tu saignes.
Toi aussi.
LEI: C'est de la confiture.`, avant + '\nLEI: Jones !');
  await D(`*wait 400
N: L'odeur est montée jusqu'à nous. Les oranges de janvier. Elle avait longé les quatre wagons en courant, et pas toujours à côté.`);
  lose('rou_etui', 'rou_partition', 'rou_petite', 'rou_affiche'); music('train'); G.noir = 0; if (!HEADLESS) { G.fadeA = 1; G.plan = null; }   // du noir à l'illustration, sans revoir la gare
  await art('cine_14b', `N: Le dernier wagon était chargé de citrons. C'était pour les curieux. Dans les douze autres, on ne s'était pas donné cette peine.
*wait 500
N: Des wagons à charbon. Il n'y avait pas de charbon dedans.
LEI: Il y en a combien ?
${F.rou_pochettes ? 'G: Trois mille cent douze. J\'ai vu les pochettes, dans le camion gris.' : 'G: J\'ai arrêté de compter au troisième wagon.\nLEI: Trois mille. À peu près.'}
N: Un disque par voix. En vrac, à la pelle, comme on charge du gravier. À chaque cahot, ils se frottaient les uns aux autres, et ça faisait un bruit. Pas de la musique. Un murmure, comme une salle avant que le rideau se lève.
*wait 700
LEI: Ils ont enregistré tout le monde.
N: Au bout de la voie, la montagne attendait, la bouche ouverte.`);
  await go('vil_train', 'def');
}

/* ================= LE TRAIN ================= */
R('vil_train', {
  ch: 14, depart: 'parapet', name: 'La plate-forme de tête', bg: 'bg_vil_train', bgs: ['tr_lave', 'tr_objets', 'tr_plateforme'], amb: 'train', music: () => F.rou_weiss ? 'emotion' : 'train', sc: [771, 309, 1044, 720],
  walk: [[445, 771], [820, 775], [1160, 771], [1330, 821], [1470, 875], [1680, 960], [1795, 1015], [1795, 1044], [140, 1044], [132, 930], [208, 874], [328, 815]],
  obs: [pave(890, 806, 1132, 832), pave(528, 806, 652, 830), pave(272, 878, 388, 900)],
  fg: [{ z: 922, p: [[0, 0], [470, 0], [482, 60], [470, 125], [430, 146], [230, 170], [140, 240], [128, 262], [122, 690], [120, 912], [68, 922], [65, 700], [82, 262], [75, 190], [30, 150], [0, 360]] }, { z: 2000, p: [[1745, 0], [1920, 0], [1920, 1075], [1882, 1048], [1886, 680], [1850, 300], [1842, 130], [1805, 50]] }],
  entry: { def: [470, 960, 'r'] },
  async first() {
    await D(`N: Nous avons roulé toute la nuit sur les citrons, en attendant que les hommes en gris s'endorment. Puis nous avons remonté douze wagons. À quatre pattes, au-dessus de gens qui murmuraient.
N: À l'aube, nous sommes sur la plate-forme de tête, juste derrière la locomotive.
LEI: Baisse-toi.
*walk 664 950 r
*pose crouch
LEI: Il y a un garde. Un seul. Il regarde les laves.
*wait 400
Il fredonne.
LEI: S'il siffle, il y en a trente-neuf autres derrière. Il faut qu'il n'ait pas envie de siffler.
Tu as une idée ?
LEI: Non. Et tu es sur mon pied.
Pardon.`);
  },
  actors: {
    gar: { c: 'SBI', x: 1255, y: 882, get at() { return F.rou_weiss ? null : [968, 915, 'r']; }, get geste() { return F.rou_weiss ? undefined : 0; }, pose: () => F.rou_weiss ? 0 : null, manies: [], talk: () => rouGarde(), look: () => D(F.rou_weiss ? 'Il a mis le casque du phonographe et il ne bouge plus. On dirait qu\'il a posé un sac très lourd, et qu\'il regarde ses mains.' : 'Vingt ans, des cernes, un sifflet autour du cou. Il fredonne une berceuse. Il s\'arrête toujours au même endroit, et il recommence. Il ne connaît pas la fin.'), pensee: { talk: 'Aborder le garde > Parler au garde', look: 'Observer le garde' }, on: { rou_disque: () => rouWeiss(), rou_drapeau: 'Un drapeau rouge, devant un homme qui a un sifflet ? Non.', fouet: 'LEI: Non. Regarde-le. Il a l\'âge de tes étudiants.', '*': 'LEI: Pas ça. Il lui faut une raison, pas un cadeau.' } },
    lei: { c: 'LEI', x: 835, y: 935, manies: [], talk: () => rouLeila3(), look: 'Elle a du citron dans les cheveux, de l\'orange sur la manche et une écorchure au coude. Elle lit les étiquettes, une par une, à mi-voix. On dirait qu\'elle fait l\'appel.', pensee: 'Parler à Leïla|Regarder Leïla lire les étiquettes', on: { rou_disque: 'LEI: Colmar... Donne-le-lui. Vas-y doucement.', rou_drapeau: 'LEI: Garde-le au chaud. On en aura besoin pour descendre.', cloche: 'LEI: Pas ici. Ils sont trois mille, à écouter.' } },
  },
  props: {
    caisses: { img: 'pr_rou_caisses', x: 1010, y: 828, h: 188, n: 'les caisses de tête', at: [1010, 866, 'b'], look: tour(`Ici, on a pris la peine de les ranger. Par ordre alphabétique. Un nom, une ville, et une troisième ligne : « Usage ».
« Bellini, Carmelo. Usage : promettre. » « Costa, Rosa. Usage : appeler au secours. »`, () => D(`« Jones, H. Usage : aveux. »
LEI: « Mansour, L. Usage : rire. »
*wait 500
LEI: Ils n'ont pris que mon rire. Je ne sais même pas quand.`), `À la lettre V, une pochette vide. « Vale, R. » En travers, au crayon rouge : « Pas celle-ci. »
*wait 600
C'est son écriture. L'encre des autres est sèche depuis des semaines. Le rouge tache encore les doigts.`, 'Des bouchers, des évêques, une chanteuse, un enfant qui récite. Ils ont pris tout le monde, et ils ont trouvé à chacun une utilité.'), use: () => rouCherche(), pensee: { use: 'Chercher un nom dans les caisses', look: 'Lire les étiquettes > Lire encore > Aller jusqu\'à la lettre V > Lire au hasard' } },
    phono: { img: 'pr_rou_phono', x: 590, y: 826, h: 142, n: 'le phonographe', at: [590, 864, 'b'], look: 'Un phonographe de voyage, sur une caisse retournée. Le garde doit tester les disques, un sur cent. On lui a donné ce travail-là pour qu\'il ne s\'ennuie pas.', use: () => rouEcoute(), pensee: { use: 'Écouter un disque', look: 'Examiner le phonographe' } },
    manteau: { img: 'pr_rou_manteau', x: 1590, y: 778, h: 207, n: 'le manteau', at: [1530, 928, 'b'], look: async () => { F.rou_nom = 1; await D('Un manteau gris, plié sur la rambarde. Dans le col, une étiquette cousue à la main, au point de croix : « K. WEISS, COLMAR ».\n*wait 400\nCe ne sont pas les ateliers militaires qui font ce point-là. C\'est une mère, avant un départ.'); }, pensee: 'Regarder dans le col du manteau' },
    disque: { img: 'it_rou_disque', x: 1012, y: 936, w: 78, h: 30, ombre: 0, if: () => F.rou_sol === 1 }, disquemain: { img: 'it_rou_disque', x: 1112, y: 562, h: 70, z: 884, ombre: 0, if: () => F.rou_sol === 2 },   // le disque d'Anna Weiss, par terre, puis dans la main de son fils
    drapeau: { img: 'pr_rou_drapeau', x: 1064, y: 566, h: 150, z: 772, ombre: 0, if: () => F.rou_dra },
    petite: { img: 'pr_rou_petitecaisse', x: 330, y: 896, h: 86, n: 'la petite caisse', at: [440, 925, 'l'], look: () => D(`Une caisse à part. Quatre disques seulement. ${F.train === 'registre' ? 'Dans le registre du train, pendu au couvercle' : 'Sur le couvercle'} : « Soufrière de Pietrasorda. Quatre voix. Usage : derniers mots, pour les familles éloignées. »`), use: () => rouMineurs(), pensee: { use: 'Écouter les quatre disques', look: 'Lire le couvercle' } },
  },
  hs: {
    auvent: { n: 'l\'auvent', p: [[80, 30], [380, 0], [460, 20], [440, 100], [240, 120], [100, 130]], look: 'Des rivets, de la suie, un nid d\'hirondelle. Elle fait la ligne tous les jours, elle aussi. Sans billet.' },
    soleil: { n: 'le lever du soleil', r: [180, 280, 210, 150], look: tour('Le 16 juillet. Il se lève sur un pays où tout le monde dort encore avec sa propre voix.', 'J\'ai vu assez de levers de soleil depuis un train pour savoir qu\'ils ne promettent rien. Mais ils sont ponctuels.') },
    laves: { n: 'les champs de lave', p: [[130, 480], [250, 450], [380, 530], [380, 590], [130, 600]], look: 'La coulée de 1928. Elle a pris une ville en deux jours, assez lentement pour que les gens emportent leurs portes.' },
    cabine: { n: 'la cabine', p: [[705, 385], [955, 322], [1190, 385], [1165, 755], [735, 755], [735, 420]], at: [860, 800, 'b'], look: 'De la tôle rouge, trois mille rivets, et derrière, un homme qui conduit sans savoir ce qu\'il tire. Ou en se gardant de le demander.' },
    vitre: { n: 'la vitre du mécanicien', r: [992, 402, 136, 158], pri: 1, at: [1060, 800, 'b'], look: 'Le mécanicien. Trente ans de vapeur dans les oreilles, et du coton par-dessus. On peut crier, il conduit.', use: '*sfx verre\nJe tape au carreau. Il hoche la tête, sans se retourner. Il doit croire que c\'est une bielle.', on: { rou_drapeau: () => rouFin() }, pensee: { use: 'Taper au carreau', look: 'Regarder le mécanicien' } },
    cheminee: { n: 'la cheminée', p: [[1182, 350], [1252, 350], [1245, 470], [1300, 540], [1306, 612], [1192, 612]], look: 'Elle envoie sa fumée par-dessus nos têtes, vers les treize wagons. Les disques seront un peu enroués.' },
    voie: { n: 'la pente', p: [[1308, 560], [1328, 514], [1346, 514], [1362, 545], [1394, 612], [1308, 606]], pri: 1, look: 'La ligne monte là-dedans, en lacets. Un train chargé de charbon peinerait. Celui-ci a l\'air de ne rien peser du tout.' },
    viaduc: { n: 'le viaduc', p: [[1348, 514], [1440, 482], [1504, 450], [1870, 388], [1870, 430], [1800, 560], [1620, 580], [1584, 536], [1560, 556], [1440, 557], [1348, 536]], look: () => D(F.rou_mineurs ? 'Le viaduc. De l\'autre côté, une cheminée d\'usine, et un talus jaune. Pietrasorda. C\'est là qu\'il faut descendre.' : 'Un grand viaduc de pierre. On ralentit forcément, sur un viaduc. Même les gens pressés ont peur du vide.') },
    etna: { n: 'l\'Etna', p: [[700, 320], [1010, 225], [1220, 172], [1360, 170], [1500, 215], [1650, 262], [1850, 288], [1850, 330], [1400, 352], [1240, 330], [1000, 380], [880, 400]], look: 'Du feu en haut, de la lave froide en bas, et un petit train entre les deux. Personne n\'a l\'air de se gêner. C\'est la première fois que je le vois sans rien entre lui et moi.' },
    eruption: { n: 'le panache', p: [[1060, 40], [1300, 0], [1560, 0], [1520, 150], [1400, 180], [1290, 175], [1150, 90]], look: 'Rouge dessous, noir dessus. Il parle beaucoup, depuis quelques jours. Vale dirait qu\'il s\'éclaircit la gorge.' },
    coulee: { n: 'la coulée', p: [[1400, 190], [1480, 210], [1690, 290], [1600, 300], [1460, 250]], look: 'Une ligne orange, fine comme un trait de crayon. Au crayon rouge, donc. Je vois sa main partout, ce matin.' },
    parapet: { n: 'le garde-corps', p: [[1160, 610], [1460, 620], [1880, 650], [1880, 940], [1660, 890], [1340, 800], [1180, 750]], at: [1420, 890, 'r'], look: 'De la bonne tôle. Au-delà, le vide, puis la Sicile.', use: tour('J\'ai déjà quitté un train en marche. Celui-ci passe sur un viaduc. Je préfère les trains en marche avec du sol autour.', 'LEI: Vous comptez les arches ?\nJe compte les secondes entre deux arches.\nLEI: Et ?\nIl n\'y en a pas.'), pensee: { use: 'Sauter du train > Y repenser', look: 'Me pencher au-dessus du garde-corps' } },
    lumiere: { n: 'les carreaux de lumière', p: [[446, 936], [598, 936], [672, 1064], [486, 1064]], look: 'Le soleil passe par la carcasse de l\'auvent et dessine une fenêtre par terre. C\'est la seule de tout le train.' },
    wagons: { n: 'les treize wagons', r: [560, 980, 700, 95], at: [860, 1010, 'f'], look: tour('Derrière nous, treize wagons. De jour, on voit mieux. J\'aimais mieux la nuit.', 'Trente-neuf hommes en gris dorment entre les disques. L\'un d\'eux parle en rêvant. C\'est peut-être lui. C\'est peut-être un disque.') },
  },
});
async function rouGarde() {
  if (!F.rou_weiss) return D(F.rou_nom ? 'Lui dire quoi ? « Bonjour, monsieur Weiss, je suis dans votre train » ? Il lui faut quelque chose qui parle mieux que moi.' : 'LEI: Attends. Tu ne sais rien de lui. Même pas son nom. Tu parlerais à un uniforme, et c\'est l\'uniforme qui répondrait.');
  await tree('rou_gar', [
    { q: 'Le professeur Vale était dans ce train ?', a: `SBI: Un vieux monsieur, avec une serviette vide ? Il est descendu à Messine, au moment du départ, avec monsieur Kessler. Une voiture attendait.
On l'emmenait ?
SBI: Ils marchaient côte à côte. Je n'ai pas vu lequel suivait l'autre.
*wait 400
SBI: Avant de partir, il est venu ici. Il a cherché une lettre dans les caisses, avec un crayon rouge. Il m'a dit : « Couvrez-vous, mon garçon. » Personne ne m'avait dit ça depuis longtemps.` },
    { q: 'Où vont tous ces disques ?', a: `SBI: En haut. Sous la montagne. On les monte à dos de mulet.
Pour quoi faire ?
SBI: On nous a dit que lundi soir, dans tout le pays, chacun aurait des nouvelles de quelqu'un qu'il aime.
*wait 700
SBI: J'avais trouvé ça gentil.` },
    { q: 'Qu\'allez-vous faire ?', a: `SBI: Rentrer.
On vous laissera ?
SBI: Je dirai que ma mère me l'a demandé. Au téléphone.
*wait 500
SBI: Ils ne pourront pas dire que c'est impossible.` },
    { q: 'Prenez soin de vous.', end: 1 },
  ]);
}
async function rouCherche() {
  if (has('rou_disque') || F.rou_weiss) return D(F.rou_weiss ? 'Je pourrais en chercher d\'autres. Il y en a trois mille. Il faudrait trois mille voyages.' : 'W. Weiss, Anna. C\'est celui-là, et je l\'ai déjà sous le bras.');
  if (!F.rou_nom) return D('Des centaines de noms. Pour chercher quelqu\'un, il faudrait d\'abord savoir qui.');
  const i = await choose(['À la lettre C, comme Colmar.', 'À la lettre K.', 'À la lettre W.']);
  if (i < 2) return D(['« Carini, Caruso, Cavallo. » Pas de Colmar. Ils classent les gens, pas les villes.', '« Kaiser, Keller, Koch. » K, c\'est son prénom. Personne n\'est rangé sous son prénom, ici. C\'est même le problème.'][i]);
  gagne('rou_disque', 10); await D(`« Wagner... Weber... Weiss. »
*wait 300
« Weiss, Anna. Colmar, boulangerie. »
*give rou_disque
*wait 300
LEI: C'est écrit quoi, en dessous ?
*wait 700
« Usage : faire signer les fils. »`);
}
async function rouWeiss() {
  const gar = ROOMS.vil_train.actors.gar; F.rou_sol = 0; tourne(gar, 'r'); music('emotion'); await D(`*walk 968 915 r
*pose crouch
*wait 450`); lose('rou_disque'); F.rou_sol = 1; await D(`*sfx bois
*wait 300
Je ne m'approche pas. Je pose le disque par terre, et je le pousse du pied, jusqu'à lui.
*pose
*sfx papier
*bouge disque 172 -10 750`); tourne(gar, 'l'); geste('SBI', 5, 60); await D(`Il se retourne. Il voit le disque avant de me voir. Sa main est déjà sur le sifflet.
*wait 700`); F.rou_sol = 2; COMMANDES.bouge('disquemain', 80, 350, 1); geste('SBI', 2, 90); await D(`*bouge disquemain 0 0 420
Il lit l'étiquette. Il la relit. La main redescend.
SBI: C'est ma mère.
*wait 600
SBI: Elle m'a téléphoné, en mai. Moi, je ne voulais pas de cette place. Elle m'a dit : « Signe, Karl. C'est une bonne maison. »
Elle est à Colmar ?
SBI: Au cimetière. Depuis mars.
*wait 1100
SBI: J'avais signé avant d'y penser. Et après, j'ai cru que j'étais fou. Alors je n'en ai parlé à personne.
*wait 500
*vers LEI 1072 946`); geste('LEI', 2, 1.4); await wait(500); F.rou_sol = 3; geste('SBI', '-'); await D(`*sfx papier
*vers LEI 664 868
*geste LEI 2
*wait 700
*vers LEI 790 935`); tourne(actorOf('LEI')); await D(`N: Leïla a remonté le phonographe. Elle a posé l'aiguille, et elle est venue se remettre à côté de moi.
*sfx declic
N: Une femme chante, en alsacien, en faisant autre chose. On entend une pelle, la porte d'un four. Elle ne sait pas qu'on l'enregistre. Elle va jusqu'au bout de la berceuse.
*wait 1300
N: Il ne fredonnait plus.
*wait 700
SBI: Ils sont trente-neuf, derrière. Ils dorment jusqu'à la soufrière.
SBI: Moi, je n'ai vu personne. J'écoute.`); tourne(gar); F.rou_weiss = 1; gagne('rou_weiss', 20);
}
async function rouEcoute() {
  if (!F.rou_weiss) return D('LEI: Tu veux mettre de la musique ? À deux mètres du garde ?');
  if (F.rou_moi) return D(pick1(['Une femme qui compte des draps. Je le remets dans sa pochette. Ça ne me regardait pas.', 'Un homme qui dit bonne nuit à son chien.', 'Quelqu\'un rit, loin du micro. C\'est tout. Quelqu\'un a trouvé ça utile.']));
  F.rou_moi = 1; gagne('rou_moi', 5); await D(`« Jones, H. Usage : aveux. »
*sfx declic
VOI: « J'ai volé cette vitrine. J'ai volé toutes les vitrines. J'ai toujours été un voleur, avec des diplômes. »
*wait 600
C'est ma voix. C'est même mon rythme. Il fait la pause avant « diplômes ».
LEI: Il est très convaincant.
Il est meilleur que moi.
*wait 400
LEI: Non. Il ne tousse pas quand il ment.`);
}
async function rouMineurs() {
  if (!F.rou_weiss) return D('LEI: Pas sous son nez, Jones. Lui d\'abord.');
  if (F.rou_mineurs) return D('Quatre hommes, une seule toux. Je n\'ai pas besoin de les réécouter.');
  F.rou_mineurs = 1; gagne('rou_mineurs', 15); await D(`*sfx declic
VOI: « C'est Vanni. La galerie est tombée. C'est fini. Ne venez pas. Ne creusez pas. »
*wait 700
*sfx declic
VOI: « C'est Sarino. La galerie est tombée. C'est fini. Ne venez pas. Ne creusez pas. »
*wait 700
*sfx declic
LEI: Attends. Remets le premier.
*wait 700
LEI: Là. Juste avant « c'est fini ». Il prend son souffle. L'autre aussi. C'est le même souffle.
*wait 500
Quatre mineurs. Quatre voix. Et une seule respiration pour tous les quatre.
${F.rou_oncle ? '*wait 500\nLe troisième s\'appelle Peppe.\nLe petit, au camp. Son oncle, qui a téléphoné pour dire qu\'il était mort. « Il a même pas toussé. »\nLEI: On ne guérit pas de cette toux-là en mourant.' : 'LEI: Les gens du soufre toussent, Jones. Toute leur vie. Ceux-là ne toussent pas.'}
*wait 500
Ils n'ont jamais dit ça.
LEI: Non. Et on ne se donne pas tant de mal pour des gens que personne ne risque de retrouver.
SBI: Pietrasorda, c'est la gare après le viaduc. La soufrière est fermée depuis trois semaines.
*wait 300
SBI: On y livre encore.
*set rou_soufriere`);
}
async function rouLeila3() {
  await tree('rou_lei3', [
    { q: 'Tu avais peur, hier soir ?', a: `LEI: Oui.
Moi aussi.
LEI: Je sais. J'étais déjà en haut et tu me serrais encore la main.` },
    { q: 'On ne pourra pas tout emporter.', if: () => F.rou_weiss && !F.rou_etiquettes, a: () => rouEtiquettes() },
    { q: 'On pourrait arrêter le train, tout de suite.', if: () => F.rou_weiss, a: `LEI: Avec trente-neuf hommes derrière ? Et demain, ils en graveraient d'autres. Ils ont les moules.
LEI: Je veux savoir où ça parle. Pas seulement ce que ça dit.` },
    { q: 'Comment descend-on de là ?', if: () => F.rou_weiss, a: `LEI: Le mécanicien est sourd comme sa chaudière. Il ne croit que ses yeux.
Alors il faut lui montrer quelque chose.
LEI: Quelque chose qu'on lui a appris à craindre quand il avait quinze ans.` },
    { q: 'Tu crois que Vale a aidé à tout ça ?', a: `LEI: Il a construit la machine. Si tu pouvais en effacer une voix, une seule, tu choisirais laquelle ?
*wait 500
LEI: Moi, je sais laquelle il choisirait.` },
    { q: 'Je te laisse écouter.', end: 1 },
  ]);
}
async function rouEtiquettes() {
  await D(`LEI: Non. Mais donne-moi dix minutes, et on peut tout mélanger.
*wait 300
Les étiquettes ?
LEI: Lundi soir, un homme en gris prendra une pochette sans regarder. Il fera confiance à l'étiquette. Les gens font toujours confiance à l'étiquette.
LEI: Celle-ci, tiens. « Destinataire : un amiral. Voix de son ministre. Usage : ordre d'appareiller. » On lui met qui, à la place ?`);
  const a = await choose(['La marchande de poisson de Trapani.', 'Un ténor, un soir de rhume.', 'Le professeur Jones, cours du jeudi, sur les fibules.']); F.rou_amiral = a;
  await D([`LEI: « Elle est fraîche, ma sardine ! » À minuit, sur la passerelle.
Il appareillera peut-être quand même.
LEI: Alors ce sera pour la sardine.`, `LEI: Il tient la note onze secondes, et puis il éternue.
Un amiral respectera ça.`, `LEI: Une heure sur les épingles à cheveux romaines ?
Ce sont des agrafes. Elles servaient à tenir les manteaux.
LEI: Il dormira avant le premier siècle.`][a]);
  await D('LEI: Et celle-là. « Destinataire : un préfet. Voix d\'un informateur. Usage : arrestations. »');
  const b = await choose(['Sa propre mère.', 'Un âne.', 'Personne. Une pochette vide.']);
  F.rou_etiquettes = 1; gagne('rou_etiquettes', 15); await D([`LEI: J'ai une « Mère du préfet ». Ils pensaient à tout. « Usage : le faire venir à table. »
*wait 400
On ne discute pas avec ça.`, `LEI: Nous avons un âne ?
Lettre A. « Âne. Usage : ambiance. »
LEI: Ces gens sont vraiment très organisés.`, `LEI: Il écoutera le silence, et il cherchera ce qu'on a voulu lui dire.
Il va passer une nuit affreuse.`][b]);
  await D(`*wait 400
N: Nous en avons échangé deux cents, avant que le soleil soit tout à fait levé. Elle lisait, je collais. De temps en temps, elle riait, et elle mettait la main devant sa bouche.
N: Celui-là, ils ne l'auront pas.`);
}
async function rouFin() {
  if (!F.rou_weiss) return D('LEI: Maintenant ? Avec le garde à dix pas ? Il a un sifflet, Jones, et de très bons poumons.');
  if (!F.rou_mineurs) return D('Arrêter le train, oui. Mais où ? Je ne connais pas l\'endroit où il faut descendre. Il reste une petite caisse que je n\'ai pas écoutée.');
  if (!F.rou_etiquettes) return D('LEI: Attends. Je ne laisse pas ces trois mille disques dans cet état. Ils sont beaucoup trop bien rangés.');
  F.rou_fin = 1; music('train'); await D(`*walk 972 800 r
*pose reach
*wait 300
*set rou_dra
*sfx papier
Je déplie le drapeau rouge, et je le plaque contre la vitre.
*wait 500
*sfx vapeur
*shake 16
N: Sa main a freiné avant qu'il ait compris. C'est ce que trente ans de métier font de mieux.
N: La vitre s'est ouverte. Il a retiré le coton d'une oreille.
MEC: Qui a mis un drapeau là ?
*wait 300
${F.train === 'imite' ? `C'est moi. Un long, deux courts, un long ?
MEC: ... C'était VOUS ? Hier, derrière la colline ? Je vous ai pris pour la vieille 740 ! Quel timbre !
Vous avez eu huit minutes d'avance à cause de moi. Je suis désolé.
MEC: J'ai dormi huit minutes à Fiumelento. Je n'avais pas dormi depuis juin. Ne soyez pas désolé.` : `C'est moi.
MEC: Hier soir, un carabinier est monté sur mon marchepied. Il m'a dit : « Halte. Circulez. Et demandez-vous ce que vous transportez. »
*wait 300
MEC: Je me le demande depuis. Qu'est-ce que je transporte ?
LEI: Des gens.
*wait 600
N: Il a retiré le coton de l'autre oreille. Il a écouté derrière lui, longtemps.`}
MEC: Je ne peux pas m'arrêter. Ils me fusilleraient. Mais sur un viaduc, un mécanicien sérieux peut avoir un doute.
LEI: Un doute de combien ?
MEC: Quatre à l'heure. Pendant deux cents mètres.
*wait 400
*noir
N: Il a eu un très beau doute. Nous sommes descendus au milieu, le poste d'abord. Karl Weiss regardait la montagne. Il a levé la main, à peine, sans se retourner.
*sfx train`);
  await suivant('N: Et le train a fait le tour par la vallée, puis il est reparti vers la montagne, avec ses trois mille voix, dont deux cents dans le désordre.\nLEI: Tu entends ?\nNon.\nLEI: Un village de mineurs, un dimanche matin. Et pas un bruit. Même pas une toux.');
}
