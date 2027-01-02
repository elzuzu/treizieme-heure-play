'use strict';
/* CHAPITRE 14 — STROMBOLI. Le fondeur de voix. Du 13 juillet 1939 après-midi au 14 juillet midi.
   Quatre moments : le jour (quai, auberge), le coucher du soleil (feu_soir : première arrivée à l'église), la nuit (feu_nuit : dès qu'on la quitte), l'aube (feu_aube : conduit, coulée, départ).
   Pour la cloche il faut : le métal (feu_alliage), le souffle (feu_souffle, verrou selon la voie), la voix (feu_voixok). */
CH[13] = {
  titre: 'Le fondeur de voix', lieu: 'Stromboli', ville: 'Stromboli', date: '13 juillet 1939', image: 'cine_13a', debut: 'feu_quai', entree: 'def',
  but: () => F.feu_fini ? 'Vale a disparu. Comprendre comment, puis quitter l\'île.' : F.feu_liste ? 'Rendre à Pietro du métal, du souffle et une voix, pour qu\'il fonde la treizième pièce.' : 'Trouver Pietro, le fondeur, sur une île où personne ne parle.',
  resume: 'Au centre du disque, il manque une pièce : une petite cloche, que seul un fondeur de Stromboli sait couler, d\'après une voix. Kessler fait sauter le ponton. Pietro réclame du métal, du souffle, et une voix que quelqu\'un attend. Vale en possède une.',
  acquis: { f: { feu_promis: 1, feu_midi: 1, rose_veillee: 1, vale_parti: 1 }, inv: ['cloche'] },
  async intro() {
    music('danger');
    await art('cine_13a', `N: Stromboli, trois heures du matin. Depuis deux mille ans, ce volcan explose tous les quarts d'heure. Les marins l'appellent le phare de la Méditerranée.
N: C'est le seul phare qui jette des pierres.
G: Au centre du disque, il y a un trou. Sur la carte de Fahmy, ce trou porte un nom d'île et un dessin de cloche.
LEI: Vous sentez cette odeur de poudre ?
G: C'est le volcan.
LEI: Les volcans sentent le soufre. La poudre, ce sont les gens.
*sfx boom
*plan b
N: Le ponton saute à la seconde où nous revenons sur nos pas. Vale dormait encore, au fond de la barque. Nous lui avons atterri dessus.
G: Être en retard, chez cet homme, c'est une méthode de survie.`);
    await go('feu_quai', 'def');
  },
};
C('CRM', 'Donna Carmela', '#ffc0a8', null);

/* ---------- objets ---------- */
I('feu_cafe', 'le café sucré', { look: 'Un café à emporter, une soucoupe par-dessus, trois sucres dedans. La cuillère ne tombe pas.', use: 'Il n\'est pas pour moi. Et il bouge.' });
I('feu_panier', 'le panier du café', { look: 'Un petit panier, une cafetière brûlante, une serviette à carreaux. Le café de Pietro. Il a plus de laissez-passer que moi.', use: 'Je ne bois pas le sésame.' });
I('feu_plaque', 'la plaque de cuivre', { look: 'Du cuivre de doublage, arraché à un pieu. Onze onces, à la louche. Les vers n\'en voulaient pas. Les explosifs, si.' });
I('feu_cafetiere', 'la petite cafetière', { look: 'Une cafetière de cuivre, grande comme deux poings. Elle a servi quatre générations. J\'ai promis qu\'elle sonnerait midi.' });
I('feu_fil', 'l\'antenne de secours', { look: 'Du fil de cuivre, nu et souple. Leïla a capté un mariage à Malte avec. Elle dit que la mariée avait raison.' });
I('feu_etain', 'le tuyau d\'étain', { look: 'Un petit tuyau d\'orgue, clair comme une écaille. Quand je le plie, il gémit. Alors je ne le plie plus.', use: 'Je l\'approche de l\'oreille et j\'appuie à peine. Crrri. Pardon, mon vieux.' });
I('feu_cire', 'le cylindre de Rose', { look: tour('Un cylindre de cire brune, dans un étui de carton. Aucune étiquette. Vale n\'en a jamais eu besoin.', 'Il ne pèse presque rien. Je le porte à deux mains.'), use: 'Non. Il en reste pour une fois.' });
I('cloche', 'la petite cloche', { garde: 1, look: () => D(!F.feu_fini ? 'Une cloche haute comme la main. Elle est encore tiède.' : F.feu_midi ? 'La treizième pièce du disque. Elle monte à la fin, comme une question. J\'ai gardé le nœud papillon dans ma poche.' : has('boite') ? 'Haute comme la main, tiède encore, le battant noué dans un nœud papillon. Je repense à sa note. Il me semble que je l\'attends depuis Mozia.' : 'Haute comme la main, tiède encore. Le battant est noué dans un nœud papillon, pour qu\'elle ne sonne pas par accident.'), use: () => D(F.feu_midi ? 'Elle a sonné midi. Je la garde pour une heure plus difficile.' : 'Pas ici. Pas pour rien.'), pensee: 'La faire sonner|La regarder de près' });
X('feu_cafe', 'feu_panier', () => D('Le café du passeur dans le panier de Pietro ? L\'un prend trois sucres, l\'autre aucun. On a déclaré des guerres pour moins que ça.'));
X('feu_plaque', 'feu_fil', () => D('Les attacher ensemble ne les fera pas fondre. Il faut une balance, et quelqu\'un qui sache s\'en servir.'));

X('cloche', 'boite', async () => {
  if (typeof roseJoue !== 'function') return; await D(F.feu_air ? 'Encore une fois.' : 'La boîte à musique s\'arrête une note trop tôt. Je dénoue le battant. Un tour de clé.'); await roseJoue(); note(72, 4, 'cloche'); await wait(1600);
  if (F.feu_air) return; F.feu_air = 1; gagne('feu_air', 15); await D('*wait 700\nTreize.\n*wait 900\nC\'était donc ça, la fin de l\'air. Elle est toute simple.\n*wait 500\nJe renoue le battant. Moins bien que lui.');
});

RELIQUE('oreille', 13, 'l\'oreille d\'argent', 'Un ex-voto en forme d\'oreille, offert à saint Vincent par un sourd guéri. Ou par quelqu\'un qui voulait que le saint écoute mieux.');
RELIQUE('obsidienne', 13, 'la lame d\'obsidienne', 'Du verre de volcan taillé à Lipari il y a six mille ans. À l\'époque, on venait de toute la Méditerranée pour en acheter. Elle coupe encore, et elle ne réclame pas d\'entretien.');
COUPURE('journal_str', 13, 'Le journal du 13 juillet 1939', 'Rome rappelle son ambassadeur à Londres, le comte Grandi. À Londres, on l\'a appris par les journaux.\nLes étrangers doivent quitter la province de Bolzano, touristes compris. Raisons politiques et militaires. Les montagnes, elles, peuvent rester.\nÀ Washington, une commission du Sénat refuse de toucher à la loi de neutralité. Douze voix contre onze. L\'Europe tient à une voix.\nLe temps : chaleur exceptionnelle. On n\'avait pas vu ça depuis l\'été dernier.');

/* ---------- objectifs et indices ---------- */
OBJ(13, 'auberge', 'Trouver où l\'on se tait à plusieurs', () => 1, () => G.s.seen['room:feu_auberge'], ['Sur ce port, personne ne répond. Ils doivent bien se taire quelque part ensemble.', 'Une porte verte, sans enseigne.', 'Entre à l\'auberge : c\'est la porte verte, à gauche du port.']);
OBJ(13, 'commande', 'Commander sans ouvrir la bouche', () => G.s.seen['room:feu_auberge'], () => F.feu_panier || F.feu_garde, ['Ici, on sonne. L\'ardoise posée sur la table explique la grammaire.', 'Le café de « celui d\'en haut » passe tous les barrages. Le passeur sait comment il le prend, et il ne le boit pas à l\'auberge.', 'Sans sucre et à emporter : se taire à la fenêtre, sonner la petite cloche, se taire encore, sonner la grande. Puis taper sur la table.']);
OBJ(13, 'escalier', 'Passer l\'homme en gris', () => F.feu_vugarde, () => F.feu_garde, ['Il applique les ordres à la lettre. Autant lui apporter la bonne lettre.', 'Personne ne monte, sauf le café. Et il cherche un homme avec un chapeau. On peut aussi s\'y prendre avec un fouet, ou avec les poings.', 'Montre-lui le panier de Pietro et ôte ton chapeau. Ou décroche d\'un coup de fouet la raquette du figuier de Barbarie qui penche au-dessus de lui. Ou bats-toi.']);
OBJ(13, 'pietro', 'Convaincre le fondeur', () => F.feu_garde, () => F.feu_liste, ['On m\'a parlé d\'une église en ruine, et de quelqu\'un qui travaille dessous.', 'Le porche de l\'église descend à la forge. Pietro refuse ce qu\'on lui commande. Il écoute ce qu\'on lui explique.', 'Entre dans la forge par l\'église, parle à Pietro du disque, puis de l\'Anglais, et demande-lui de fondre la cloche pour de bon.']);
OBJ(13, 'metal', 'Quarante onces de métal', () => F.feu_liste, () => F.feu_alliage, ['La mer en rend, les femmes en gardent, les radios en mangent.', 'Pour le cuivre : les pieux du ponton, une cafetière de l\'auberge, une antenne. Pour l\'étain : les tuyaux d\'orgue tombés devant l\'église. L\'étain pleure quand on le plie.', 'Apporte un café sucré au passeur (petite cloche, silence, grande cloche), promets à Donna Carmela de sonner midi, demande du cuivre à Leïla, choisis le tuyau clair. Sur la balance : huit onces d\'étain appellent trente-deux onces de cuivre.']);
OBJ(13, 'crete_r', 'Éloigner le guetteur de la crête, par la ruse', () => F.feu_liste && voie('ruse'), () => F.feu_verrou, ['Il n\'obéit qu\'à une voix. Nous voyageons avec un spécialiste.', 'Fais parler le guetteur sur les manières de son patron, puis trouve le fil de son téléphone près de l\'église.', 'Examine le fil gris dans les genêts, puis propose à Leïla de parler sur la ligne. Kessler dit : « C\'est l\'heure », donne une heure fausse, ordonne de descendre les disques, et remercie d\'avance.']);
OBJ(13, 'crete_e', 'Éloigner le guetteur de la crête, tous ensemble', () => F.feu_liste && voie('equipe'), () => F.feu_verrou, ['Son règlement prévoit un cas où il quitte son poste.', 'Si la ligne est coupée, il descend à pied. Demande au guetteur, puis cherche le fil près de l\'église et parles-en à Leïla.', 'Dans le plan : Leïla débranche la ligne, Vale fait la montagne au micro, le passeur s\'occupe de la vedette, Donna Carmela donne le signal.']);
OBJ(13, 'crete_a', 'Éloigner le guetteur de la crête, à ma façon', () => F.feu_liste && voie('action'), () => F.feu_verrou, ['Il surveille le chemin et la porte.', 'Il ne regarde jamais derrière lui, parce que derrière lui, il tombe des pierres.', 'Sur la crête, passe par le flanc de la coulée et cours entre les salves.']);
OBJ(13, 'orgue', 'Rendre son souffle à la montagne', () => F.feu_verrou, () => F.feu_souffle, ['Sous la cabane, il y a une fosse et des échelons.', 'L\'air entre par la galerie verte, côté mer. Il doit sortir par la galerie dorée, côté forge.', 'Entre dans la cabane, descends, et sers-toi des registres de pierre : relie l\'arrivée de gauche à la sortie de droite.']);
OBJ(13, 'voix', 'Une voix que quelqu\'un attend', () => F.feu_liste, () => F.feu_voixok, ['Vale tient sa serviette à deux mains. Il a peur de perdre ce qui reste.', 'Leïla a travaillé près de lui. Elle sait pourquoi il n\'écoute plus son cylindre.', 'Dans la forge, demande à Vale de donner son cylindre à Pietro : il refuse. Va demander pourquoi à Leïla, près de l\'église. Puis reviens dire à Vale que tu sais qu\'il ne l\'écoute plus.']);
OBJ(13, 'coulee', 'Fondre la treizième pièce', () => F.feu_alliage && F.feu_souffle && F.feu_voixok, () => F.feu_fini, ['Le métal, le souffle, la voix. Il ne manque plus rien.', 'Pietro attend dans sa forge, à côté d\'un moule vide.', 'Retourne à la forge et sers-toi du moule.']);
OBJ(13, 'depart', 'Retrouver la trace de Vale', () => F.feu_fini, () => F.feu_pars, ['Il est passé par l\'auberge. Et par la plage.', 'Les traces sont sur le sable, devant la jetée. Donna Carmela a vu quelque chose de très inhabituel.', 'Examine les traces, parle au plafond de l\'auberge, puis dis au passeur que nous partons. Et tiens ta promesse de midi.']);

/* ---------- mise en scène ---------- */
/* tête nue, le panier sur la main et le chapeau sur la cafetière (pr_feu_tetenue) : il prend la place d'Indy tant que feu_nu est posé */
const feuNu = () => ({ img: 'pr_feu_tetenue', ombre: 0, if: () => F.feu_nu, get x() { return G.hero.x; }, get y() { return G.hero.y + depthH(G.hero.y) * .0225; }, get h() { return depthH(G.hero.y) * 1.1; } });
function feuDecouvert(v) { F.feu_nu = v; G.hero.hidden = !!v; G.hero.pose = null; }

/* ================= LE QUAI ================= */
const feuNuit = () => F.feu_soir && !F.feu_aube;
R('feu_quai', {
  ch: 13, name: 'Le port de Stromboli', bgs: ['bg_feu_quai_nuit'], get bg() { return feuNuit() ? 'bg_feu_quai_nuit' : 'bg_feu_quai'; }, amb: 'ile', music: () => F.feu_fini ? 'mystere' : 'volcan', sc: [800, 209, 1000, 451], get teinte() { return feuNuit() ? 'brightness(.62) saturate(.8) hue-rotate(-6deg)' : null; },
  walk: [[60, 930], [255, 900], [500, 856], [690, 826], [1000, 814], [2010, 814], [2400, 818], [2480, 800], [2620, 812], [2690, 835], [2650, 880], [2565, 930], [2530, 965], [2430, 970], [2350, 1030], [2310, 1050], [60, 1050]],
  obs: [pave(690, 846, 1125, 884), pave(1450, 842, 1760, 872)],
  fg: [{ z: 2000, p: [[2335, 1080], [2380, 1030], [2440, 985], [2540, 978], [2582, 1000], [2590, 950], [2640, 895], [2712, 870], [2716, 800], [2762, 765], [2800, 738], [2850, 660], [2866, 640], [2866, 1080]] }],
  entry: { def: [1440, 930, 'f'], feu_auberge: [600, 872, 'f'], feu_sentier: [2520, 838, 'f'] },
  async first() {
    await D(`J'ai dormi six heures sur un filet de pêche. J'ai le dos en losanges.
LEI: Toutes les portes se sont fermées à notre passage. Poliment.
Une île où on ne claque pas la porte. On la pose.
*face l
Qui fond les cloches de l'île ?
PAS: Pietro. Et si vous voulez qu'on vous ouvre une porte, ici, dites « celui d'en haut ».`);
  },
  async enter() { if (F.feu_soir) F.feu_nuit = 1; if (F.feu_fini && !F.feu_reveil) { F.feu_reveil = 1; await feuReveil(); } },
  actors: {
    pas: { c: 'PAS', x: 1235, y: 905, flip: true, talk: () => feuPasseur(), look: tour('Le passeur. À Mozia, il avait juré que c\'était la dernière fois. Il a l\'air d\'un homme qui tient le compte de ses serments.', 'Il a passé la matinée à boucher un trou. Il en parle comme d\'un ami.'), pensee: 'Parler au passeur > Déranger encore le passeur|Observer le passeur', on: { feu_cafe: () => feuCafePasseur(), feu_panier: 'PAS: Celui-là, je n\'y touche pas. C\'est le café de celui d\'en haut. Il n\'y a pas de sucre, et il compte les tasses.', feu_plaque: 'PAS: Vendue, c\'est vendu. Même contre un café.', cloche: 'PAS: Si petite ? On a perdu un ponton pour ça ?', '*': 'PAS: J\'ai déjà un trou dans la coque. Ne me donnez pas en plus des choses à garder.' } },
    lei: { c: 'LEI', x: 2000, y: 915, flip: true, pose: () => F.feu_fini ? null : 6, if: () => !F.feu_soir || F.feu_fini, talk: () => F.feu_fini ? feuLeilaFin() : feuLeilaJour(), look: () => D(F.feu_fini ? 'Elle a refait son sac trois fois. Elle regarde le large comme on regarde un poste en panne.' : 'Leïla sèche son poste au soleil, pièce par pièce. Elle lui parle en arabe. Il répond en italien.'), pensee: 'Parler à Leïla|Regarder Leïla sécher son poste', on: { feu_cafe: 'LEI: Trois sucres ? Vous voulez me vendre quelque chose.', '*': 'LEI: Gardez. J\'ai déjà une radio qui goutte.' } },
    gar: { c: 'SBI', x: 2432, y: 868, flip: true, manies: [], if: () => !['poings', 'figues'].includes(F.feu_garde) && !F.feu_fini, talk: () => feuGarde(), use: () => feuBagarre(), look: () => D('*set feu_vugarde\nUn homme en gris au pied de l\'escalier. Il tient une feuille pliée en quatre et la relit. Voilà quelqu\'un qui ne sera jamais pris au dépourvu, sauf par la vie.'), pensee: { talk: 'Demander poliment à passer > Demander encore', use: 'Régler ça à l\'ancienne', look: 'Le jauger de loin' }, on: { feu_panier: () => feuGardePanier(), feu_cafe: `SBI: C'est le café ?
C'est un café.
SBI: Le café est dans un panier. C'est écrit. « Dans son panier. »`, fouet: 'Il est à trois mètres et il a les bottes bien plantées. En revanche, la grande raquette de cactus, au-dessus de lui, ne tient plus à grand-chose.', '*': 'SBI: Ce n\'est pas du café.' } },
  },
  props: {
    barque: { get img() { return feuNuit() ? 'pr_feu_barque_nuit' : 'pr_feu_barque'; }, x: 905, y: 882, h: 330, n: 'la barque', at: [905, 918, 'b'], look: tour('Une planche clouée sur le trou, un maillet, un bout de corde. Elle nous a sauvé la vie et elle nous le fera payer.', 'Le passeur l\'a appelée « Dernière Fois ». C\'est peint à l\'arrière. La peinture est ancienne.'), use: 'Pousser une barque rapiécée à la mer ? J\'ai lancé des fouilles avec moins que ça. On m\'a demandé un rapport.' },
    ponton: { get img() { return feuNuit() ? 'pr_feu_ponton_nuit' : 'pr_feu_ponton'; }, x: 1605, y: 870, h: 165, n: 'les débris du ponton', at: [1605, 906, 'b'], look: () => D(F.feu_plaque1 ? 'Il ne reste que du bois. On en fera des bancs, ou un autre ponton.' : 'Huit mètres de ponton, en petits morceaux. Les pieux étaient habillés de cuivre contre les vers. Le cuivre n\'a rien pu contre la poudre.\n*set feu_vucuivre'), take: () => feuCuivre(), pensee: { take: 'Arracher une plaque de cuivre', look: 'Examiner les débris du ponton' } },
    tetenue: feuNu(),
    trou: { get img() { return feuNuit() ? 'pr_feu_sansraquette_nuit' : 'pr_feu_sansraquette'; }, x: 2700, y: 552, h: 78, z: 1, ombre: 0, if: () => F.feu_raquette },
    raquette: { img: 'pr_feu_raquette', x: 2392, y: 886, h: 62, ombre: 0, if: () => F.feu_raquette },
  },
  hs: {
    olivier: { n: 'la branche d\'olivier', r: [500, 0, 380, 190], look: 'Un olivier. Il a vu plus d\'éruptions que moi de conférences, et il s\'est moins endormi.' },
    balcon: { n: 'le balcon', r: [195, 110, 275, 290], look: tour('Les volets viennent de bouger. Il n\'y a pas un souffle de vent.', 'Un rideau, une main, plus de rideau.', 'On me regarde. On me regarde même très bien, avec métier.') },
    bougain: { n: 'le bougainvillier', p: [[70, 300], [120, 255], [290, 290], [370, 380], [560, 400], [640, 385], [770, 430], [800, 510], [720, 580], [600, 470], [230, 470], [60, 480]], look: tour('Il porte le nom d\'un amiral. Celle qui l\'a sans doute cueilli s\'appelait Jeanne Baret, et faisait le tour du monde déguisée en homme.', 'On a donné à la plante le nom du chef. J\'ai connu des universités comme ça.') },
    arcades: { n: 'les arcades', r: [360, 500, 270, 280], look: 'De la chaux fraîche, un carrelage lavé ce matin. Quelqu\'un tient cette auberge. Quelqu\'un tient aussi à ce que je ne le sache pas.' },
    vasque: { n: 'la vasque', r: [110, 640, 145, 240], look: 'De la terre de volcan. On y plante un manche de pioche, il donne des câpres.' },
    porte: { n: 'l\'auberge', r: [140, 520, 215, 235], at: [580, 860, 'b'], exit: 'feu_auberge', son: 'porte', look: 'Une porte verte, sans enseigne. Les gens d\'ici savent ce que c\'est. Les autres n\'ont pas à le savoir.', pensee: 'Entrer à l\'auberge|Regarder la porte sans enseigne' },
    rocher: { n: 'le rocher au large', r: [765, 575, 115, 60], look: 'Strombolicchio. Un caillou de cinquante mètres avec un phare dessus. On dit que c\'est le bouchon du volcan, et qu\'une explosion l\'a envoyé jusque-là. J\'aime les légendes qui savent viser.' },
    mer: { n: 'la mer', r: [890, 640, 430, 140], look: () => D(feuNuit() ? 'Noire comme du café sans sucre. Au loin, une lanterne se balance. Un bateau attend quelque chose.' : 'Bleue, plate, innocente. Il y a dix heures, elle recevait des morceaux de ponton sur la tête.') },
    falaise: { n: 'la falaise', p: [[900, 600], [960, 500], [1120, 405], [1480, 300], [1480, 640], [1040, 630]], look: 'Des coulées empilées, une par siècle ou presque. Un livre d\'histoire où toutes les pages finissent par la même phrase.' },
    jetee: { n: 'la jetée de pierre', r: [1330, 640, 530, 130], look: 'Intacte. Trop haute pour une barque, trop basse pour un vapeur. On avait bâti le ponton pour ça. On avait.' },
    maisons: { n: 'le village', p: [[1420, 520], [1500, 440], [1700, 400], [1880, 360], [2100, 290], [2260, 310], [2240, 400], [2060, 500], [1900, 560], [1700, 580]], look: () => D(feuNuit() ? 'Six fenêtres allumées pour deux cents maisons. Les autres propriétaires dorment à Melbourne.' : 'Des cubes blancs, et la moitié sont vides. Après la grande éruption de 1930, les gens sont partis en Australie. Ils ont laissé les volets peints. On ne sait jamais.') },
    volcan: { n: 'le volcan', p: [[1560, 300], [1700, 200], [1850, 135], [1990, 135], [2290, 235], [2290, 265], [2050, 280], [1700, 390], [1480, 400]], look: tour('Les gens d\'ici disent « Iddu ». « Lui. » On évite de prononcer son nom. Il croirait qu\'on l\'appelle.', 'Il explose tous les quarts d\'heure, comme une pendule de mauvaise humeur. C\'est quand il est en retard qu\'on s\'inquiète.') },
    figuier: { n: 'le figuier de Barbarie', p: [[2665, 360], [2690, 250], [2770, 200], [2858, 195], [2858, 500], [2760, 540], [2655, 520], [2700, 440]], at: [2180, 878, 'r'], look: () => D(F.feu_garde === 'figues' ? 'Il lui manque une raquette. Il en reste assez pour une armée.' : 'Des raquettes grosses comme des pelles, couvertes de fruits, couverts d\'épines. La plus haute penche au-dessus de l\'escalier. Et de ce qui se trouve dessous.'), take: tour('Aïe.', 'J\'en ai encore dans le pouce. L\'érudition ne protège de rien.'), on: { fouet: () => feuFigues() }, pensee: { take: 'Cueillir une figue de Barbarie > Cueillir une autre figue, en connaissance de cause', look: 'Étudier la raquette qui penche' } },
    chaux: { n: 'le mur repeint', r: [2085, 400, 215, 170], look: 'Ce pan est plus blanc que le reste. Dessous, on devine des lettres hautes comme un homme. Quelqu\'un a peint un slogan. Quelqu\'un d\'autre a acheté de la chaux.' },
    traces: { n: 'les traces de pas', if: () => F.feu_fini, r: [1180, 935, 420, 90], at: [1390, 930, 'f'], near: 1, look: tour(`Trois hommes ont longé l'eau, sur le sable noir. Deux en bottes. Un en souliers de ville, trop grands d'une pointure.
*set feu_vutraces
Celui du milieu n'a pas traîné les pieds. Il n'a pas couru non plus.`, 'Au milieu, il y a un rectangle bien net : une serviette de cuir, posée debout. Il s\'est arrêté là. Il a regardé l\'auberge, ou la mer. Puis il a continué.'), pensee: 'Lire les traces dans le sable > Relire les traces' },
    escalier: { n: 'l\'escalier de la montagne', p: [[2300, 790], [2440, 690], [2440, 560], [2540, 430], [2690, 440], [2600, 600], [2700, 720], [2690, 800]], at: [2540, 832, 'b'], look: 'Des marches de lave, polies par des ânes. Il monte vers une église, puis vers des ennuis.', exit: async () => { if (F.feu_fini) { await D('Il n\'y a plus rien à demander à la montagne. Ce qui manque est en bas.'); return; } if (!F.feu_garde) { await D('*set feu_vugarde\nSBI: Halt. Personne ne monte.'); return; } return 'feu_sentier'; }, pensee: 'Monter vers l\'église|Regarder où mène l\'escalier' },
  },
});

async function feuPasseur() {
  if (F.feu_fini) return tree('feu_pasfin', [
    { q: 'Vous avez vu le professeur ?', a: `PAS: Vers dix heures, j'ai entendu un moteur. La vedette des hommes en gris est sortie de la grotte.
PAS: Il y avait un monsieur aux cheveux blancs, assis à l'arrière.
Attaché ?
PAS: Assis.
Il regardait l'île ?
PAS: Non. Il regardait ses mains.
*set feu_vuvedette` },
    { q: 'Votre barque flotte ?', a: 'PAS: Elle flotte. Je n\'ai pas dit combien de temps.' },
    { q: 'Nous partons.', keep: 1, a: () => feuDepart() },
    { q: 'Encore un instant.', end: 1 },
  ]);
  await tree('feu_pas', [
    { q: 'Quand pourrons-nous repartir ?', a: `PAS: Il me faut une nuit, de l'étoupe, et qu'on ne m'adresse plus la parole.
Et si on vous l'adresse quand même ?
PAS: Deux nuits.` },
    { q: 'Où est-ce que je trouve Pietro ?', a: `PAS: Moins fort. Vous voyez l'escalier, là-bas ?
PAS: Toutes les cloches des îles sortent de chez lui. Il n'est pas descendu depuis trois semaines. Un homme en gris est planté à l'escalier, et il ne laisse monter que son café.
Son café a un laissez-passer ?
PAS: Son café est attendu, monsieur. Pas vous.
*set feu_cafesu` },
    { q: 'Comment prend-il son café, celui d\'en haut ?', if: () => F.feu_cafesu, a: `PAS: Sans sucre. Il dit que le sucre rend sourd.
C'est vrai ?
PAS: Pardon ?
PAS: ... C'était pour rire. Moi, j'en prends trois.
*set feu_sanssucre` },
    { q: 'Pourquoi personne ne parle, dans cette île ?', a: `PAS: Il y a dix ans, Rome envoyait ses bavards réfléchir à Lipari, juste à côté. Avec les bavards sont venus des gens pour les écouter.
PAS: Alors les îles se sont tues. À l'auberge, on commande avec des cloches. Une cloche n'a jamais dit du mal du gouvernement.
Et si elle sonne faux ?
PAS: Ça, on l'a tous remarqué. Personne n'a témoigné.` },
    { q: 'Ce cuivre, sur les pieux, il est à qui ?', if: () => (F.feu_vucuivre || F.feu_liste) && !F.feu_plaque1, keep: 1, a: () => feuCuivre() },
    { q: 'Je vous laisse à votre trou.', end: 1 },
  ]);
}
async function feuCuivre() {
  if (F.feu_plaque1) return D('J\'ai pris la plus belle plaque. Le reste ne vaut pas une dispute.');
  if (!F.feu_veutcafe) { F.feu_veutcafe = 1; return D(`PAS: Touchez pas ! C'est une épave. Une épave appartient à celui qui l'a vue le premier.
Elle a failli me tomber dessus. Je l'ai vue avant vous.
PAS: Vous l'avez vue de trop près. Ça ne compte pas.
Combien ?
PAS: Un café. Je suis planté devant une auberge depuis l'aube et je ne sais pas sonner. Avec du sucre. Et dehors : je ne laisse pas la barque.`); }
  return D('PAS: Un café. Sucré. Ici, dehors. Après, prenez tout le cuivre que vous voudrez.');
}
async function feuCafePasseur() {
  F.feu_plaque1 = 1; await D(`*lose feu_cafe
PAS: C'est pour moi ? Vous savez sonner, vous ?
J'ai fait du solfège. On m'a demandé d'arrêter.
*geste PAS 4
PAS: Trois sucres. Il a mis les trois sucres.
PAS: Prenez une plaque. La grande, au bout. Celle-là, je la gardais pour ma tombe, mais je me sens mieux.
*sfx metal
*give feu_plaque
*pts feu_plaque 10`);
}
async function feuGarde() {
  F.feu_vugarde = 1; if (F.feu_garde) return D(F.feu_aube ? 'SBI: Le café est monté hier. Aujourd\'hui, c\'est aujourd\'hui. J\'attends une nouvelle feuille.' : 'SBI: Le café est monté. Vous êtes redescendu. Ce n\'est écrit nulle part. Continuez.');
  await tree('feu_gar', [
    { q: 'Je suis en vacances.', a: 'SBI: Moi aussi. C\'est ce qu\'on m\'a dit de répondre.' },
    { q: 'Qui a le droit de monter ?', a: `SBI: Personne. C'est écrit. « Personne ne monte, sauf le café. »
Et celui qui porte le café ?
*geste SBI 4
SBI: ... Le café ne monte pas tout seul.
*set feu_cafesu` },
    { q: 'On vous a parlé de moi ?', a: `SBI: On m'a parlé d'un homme avec un chapeau.
Et si je n'avais pas de chapeau ?
SBI: Vous seriez un homme.
Voilà la meilleure définition de moi qu'on m'ait donnée depuis longtemps.
*set feu_chapeau` },
    { q: 'Qu\'est-ce qu\'il y a, là-haut ?', a: `SBI: Une église cassée. Un collègue. Un vieux qui fait des cloches cassées.
SBI: Il en a raté dix-neuf. Monsieur Kessler les compte. Quand il compte, il ne crie pas. J'aimerais mieux qu'il crie.` },
    { q: 'Je repasserai.', end: 1 },
  ]);
}
async function feuPasser(m) { F.feu_garde = m; gagne('feu_garde', 15); }
async function feuGardePanier() {
  if (F.feu_garde) return D('SBI: Il est déjà monté, le café. Deux fois, ce serait du thé.');
  await D(`*walk 2278 882 r
SBI: Le café. Bien.
SBI: Un panier. Bien. Un homme. Bien.
*geste SBI 3
SBI: Un chapeau.`);
  const i = await choose(['Le poser sur la cafetière, comme un couvercle.', '« Tout le monde a un chapeau. »', 'Remporter le café.']);
  if (i === 2) return D('SBI: Il va refroidir. Ça aussi, je dois le noter.');
  if (i === 1) return D(`SBI: Moi, non. Lui, là-haut, non. Le curé, non.
SBI: L'homme que je cherche, oui.
*set feu_chapeau
Je marche mal en dialectique. Je devrais plutôt me séparer du chapeau. Une minute.`);
  await D('*pose chapeau\n*wait 750'); feuDecouvert(1);   // le chapeau quitte sa tête pour la cafetière
  await D(`*gros 2350 740 1.75
SBI: Un homme. Sans chapeau. Bien.
*geste SBI 3
SBI: Et ça ?
C'est le couvercle. Pietro l'aime brûlant.
*wait 700
SBI: Ce n'est pas écrit que le café a un couvercle.
C'est écrit qu'il n'en a pas ?
*wait 500
SBI: ... Montez. Tenez bien le couvercle.`); await feuPasser('cafe'); await go('feu_sentier', 'feu_quai'); F.feu_nu = 0;
}
async function feuFigues() {
  if (F.feu_garde || F.feu_fini) return D('Il a déjà donné. Au sens propre.');
  await D(`*set feu_vugarde
Je vise la queue de la raquette. Le cactus n'a rien contre moi. L'homme en gris est juste dessous.
*face r
*pose fouet
*wait 260
*bouge raquette 300 -342 1
*pose fouet3
*wait 330
*sfx fouet
*set feu_raquette
*bouge raquette 34 -252 380
*sfx coup
*geste SBI 5
*pose
*bouge raquette 0 0 260
SBI: Ah ! ... Ah ! ... AAAH !
*geste SBI 5
N: Une figue de Barbarie n'attaque jamais la première. Elle attaque ensuite pendant trois jours.
SBI: Wasser! Wasser!
*sort SBI 1290,785 vite
*sfx splash
Il est entré dans la mer tout habillé, avec sa feuille. L'encre ne tiendra pas. Techniquement, il n'a plus d'ordres.`); await feuPasser('figues');
}
async function feuBagarre() {
  if (F.feu_garde) return D('Il m\'a laissé passer. On ne frappe pas un guichet qui fonctionne.');
  if (await choose(['Frapper avant d\'avoir réfléchi.', 'Réfléchir.'])) return D('J\'ai réfléchi. Je suis plus vieux que lui, et il n\'y a qu\'un escalier. Autant garder les poings pour la fin.');
  await D('*set feu_vugarde\nJe vais monter, vous savez.\nSBI: Ce n\'est pas écrit.');
  if (await essai('bagarre', { adv: 'ab_sbire', nom: 'L\'homme à la feuille', force: 2, fond: 'bg_feu_quai', x: 2270 })) { await D('*releve SBI\n*walk 2125 905 r\n*vers SBI 2272 850\n*sfx coup\n*tombe SBI\n*wait 250\nIl s\'assoit dans le figuier de Barbarie. Il se relève. Il change d\'avis sur l\'ordre des choses, et il part vers la mer.\n*releve SBI\n*sort SBI 1290,785 vite\n*sfx splash\n*wait 300\nVOI: Bravo.\nC\'est venu d\'une fenêtre. Quand je me retourne, il n\'y a que des volets.'); return feuPasser('poings'); }
  await D('*shake 12\nIl m\'a reposé à l\'endroit exact où j\'étais. C\'est quelqu\'un de très ordonné.\nSBI: Personne. Sauf le café.\nJ\'ai compris. Je crois.\n*set feu_cafesu');
}
async function feuLeilaJour() {
  await tree('feu_leij', [
    { q: 'Le poste a survécu ?', a: `LEI: Il a bu. Il capte déjà Rome, qui parle très fort, et quelqu'un de beaucoup plus près, qui parle allemand.
LEI: Un guetteur, sur la crête. Toutes les heures il dit « Rien ». Et une voix répond : « Continuez. »
Je connais cette voix ?
LEI: Vous connaissez surtout l'effet qu'elle fait.` },
    { q: 'Ils nous ont manqués de peu.', a: `LEI: J'ai retrouvé un ressort de réveil dans mes cheveux. C'était réglé à la minute.
LEI: Ils ont manqué la barque, le professeur et nous deux. Personne n'est aussi maladroit, Jones. Ils ont visé le ponton.
Pour nous empêcher de débarquer ?
LEI: Nous avions débarqué. Pour nous empêcher de repartir.
*set feu_doute` },
    { q: 'Vous avez dormi ?', a: `LEI: Une heure. Le professeur parle dans son sommeil.
De quoi ?
LEI: Je ne sais pas. Il fait les deux voix.
*wait 500
LEI: La sienne, et celle d'une petite fille.` },
    { q: 'Le disque est à l\'abri ?', a: () => D(F.disque === 'leila' ? 'LEI: Dans mon sac, sous les lampes de rechange. On m\'a volé des bijoux, des brevets et une bicyclette. Jamais des lampes de rechange.' : 'LEI: Le professeur dort dessus. C\'est vous qui l\'avez voulu. Moi, j\'aurais choisi un coffre, ou une poule.\nUne poule ?\nLEI: Une poule prévient.') },
    { q: 'La carte de Fahmy disait autre chose ?', a: () => D((F.archive === 'princeton' ? 'LEI: Il nous a laissés la recopier. Il a compté ses crayons avant et après.' : 'LEI: Il nous a prêté l\'original. Vous lui aviez laissé les siens, ça crée des liens.') + `
LEI: Trois orgues de pierre. Mozia, qui est noyé. Celui-ci. Et le dernier, sous l'Etna, qu'il a dessiné sans oser le nommer.
LEI: À côté de Stromboli, il a écrit : « Ici, on fait taire. »`) },
    { q: 'Je vais voir si quelqu\'un nous parle.', end: 1 },
  ]);
}
async function feuLeilaFin() {
  await tree('feu_leif', [
    { q: 'Ils l\'ont emmené ?', a: `LEI: Ou il y est allé. Je n'arrive pas à choisir.
LEI: Dans un cas, j'ai peur pour lui. Dans l'autre aussi.` },
    { q: 'Et le disque ?', a: () => D(F.disque === 'leila' ? `LEI: Toujours là, sous les lampes. Il a ouvert mon sac pendant que je dormais.
Et il n'a rien pris ?
LEI: Il a rangé les lampes par taille.` : `LEI: Sous son lit, à l'auberge, roulé dans son imperméable. Il l'a caché avant de sortir.
Caché de qui ? D'eux ou de nous ?
LEI: Il n'a pas laissé d'étiquette.`) },
    { q: 'Vous saviez, pour Rose ?', a: `LEI: Je savais son âge. Le reste, on le comprend quand il ne change pas.` },
    { q: 'Je cherche encore.', end: 1 },
  ]);
}

/* ================= L'AUBERGE ================= */
const FEU_SIGNE = { p: 'la petite', G: 'la grande', '.': 'un silence' }, feuLu = () => [...(F.feu_seq || '')].map(c => FEU_SIGNE[c]).join(', ');
async function feuNote(c) {
  if (c === 'p') note(79, 1.4, 'cloche'); if (c === 'G') note(62, 2.2, 'cloche');
  if ((F.feu_seq || '').length >= 6) { F.feu_seq = ''; return D('Le plafond grince. J\'ai perdu le fil, et on me le fait savoir. Reprenons du début.'); }
  F.feu_seq = (F.feu_seq || '') + c; toast('Commande : ' + feuLu());
  if (!F.feu_sonne1) { F.feu_sonne1 = 1; await D(c === '.' ? 'Je me tais. On me dit toujours que je ne sais pas faire.\nAu-dessus, le plancher craque. On m\'a entendu me taire.' : '*wait 600\nAu-dessus de moi, une chaise racle. Quelqu\'un attend la suite.'); }
}
/* ce qui descend du plafond au bout de la ficelle : le nom de l'image, ou rien. La trappe s'ouvre avec lui */
let feuCorb = null;
async function feuDescend(im) { feuCorb = null; if (!presse()) await loadAll([im, 'pr_feu_corbeille', 'pr_feu_trappe']); COMMANDES.bouge('corbeille', 0, -505, 1); await wait(30); feuCorb = im; sfx('bois'); await wait(450); await COMMANDES.bouge('corbeille', 0, 0, 1300); sfx('bois'); }
async function feuPrend(reste) { G.hero.dir = 'l'; G.hero.pose = geste1('reach'); await wait(520); feuCorb = reste; await wait(180); G.hero.pose = null; }
async function feuRemonte() { await COMMANDES.bouge('corbeille', 0, -505, 900); feuCorb = null; sfx('bois'); }
async function feuSert(im, avant, apres, reste) { const p = feuDescend(im); await wait(700); await D(avant); await p; if (apres) { await feuPrend(reste); await D(apres); } await feuRemonte(); }
const FEU_CARTE = {
  '': () => D('J\'ai tapé sur la table sans rien commander. Au-dessus, on soupire. Un soupir de professionnelle.'),
  'p': () => feuSert('pr_feu_corb_tasse', 'Une trappe s\'ouvre dans le plafond. Un panier descend au bout d\'une ficelle. Une tasse, trois sucres.', `Je bois. C'est noir, c'est brûlant, et ça pourrait réveiller un doyen.`, 'pr_feu_corbeille'),
  '.p': () => feuSert('pr_feu_corb_tasse', `La trappe, la ficelle, la tasse. Pas un grain de sucre. Un café d'homme seul.
Il manque quelque chose pour qu'il sorte d'ici.`),
  'pp': async () => { await feuDescend('pr_feu_corb_pain'); await feuPrend('pr_feu_corbeille'); await D('Du pain, des câpres, une tomate. Je n\'avais rien mangé depuis hier. Je dis merci au plafond, la bouche pleine. Le plafond fait comme s\'il n\'avait pas entendu.'); await feuRemonte(); },
  'G': async () => { await feuDescend('pr_feu_corb_verre'); await feuPrend('pr_feu_corbeille'); await D('Un verre de malvoisie. Ça a le goût du raisin sec et de la fumée. Je repose le verre avec le respect qu\'on doit aux armes chargées.'); await feuPrend('pr_feu_corb_verre'); await feuRemonte(); },
  '.': async () => { gagne('feu_silence', 5); await D('*wait 1200\nJ\'ai commandé un silence, et on me l\'a servi tout de suite. Il est excellent.\nCRM: Celui-là, c\'est la maison qui l\'offre.'); },
  'G.G': () => D('CRM: Le vin ne sort pas. La dernière fois, il n\'est pas revenu, et mon mari non plus.'),
  'pp.G': () => D('CRM: Du pain dehors ? Pour les mouettes ? On ne nourrit pas les étrangers qui volent.'),
  'p.G': async () => { if (F.feu_plaque1 || has('feu_cafe')) return D('CRM: Encore un ? On va croire que je tiens un commerce.'); const p = feuDescend('pr_feu_corb_cafe'); await wait(500); await D(`CRM: Un café sucré, pour dehors. Il est pour l'homme à la barque ? Il est planté là depuis l'aube à me regarder comme un tableau.
CRM: Vous lui direz que les clochettes ne mordent pas.`); await p; await feuPrend('pr_feu_corbeille'); await D('*give feu_cafe -\n*pts feu_cafe 5'); await feuRemonte(); },
  '.p.G': async () => { if (has('feu_panier') || F.feu_garde === 'cafe') return D('CRM: Il en a déjà un. Deux, il ne dormirait plus, et il fondrait la nuit. On l\'entend jusqu\'ici.'); F.feu_panier = 1; const p = feuDescend('pr_feu_corb_panier'); await wait(900); await D(`CRM: ... Ça, c'est le café de Pietro.
CRM: C'est mon neveu qui le monte. Depuis que l'homme en gris est à l'escalier, mon neveu a de la fièvre tous les soirs à la même heure.
Je peux le monter.
CRM: Vous avez sonné juste. Le silence du début, les gens l'oublient toujours.`); await p; await feuPrend('pr_feu_corb_ficelle'); await D('*give feu_panier -'); await feuRemonte(); await D(`CRM: S'il refroidit, il ne boit pas. S'il ne boit pas, il ne parle pas. Et s'il parle, vous ne m'avez jamais entendue.
*pts feu_panier 15`); },
};
async function feuCommande() {
  const s = F.feu_seq || ''; F.feu_seq = ''; await D('*sfx bois'); const f = FEU_CARTE[s];
  if (!f) return D(pick1(['Rien ne descend. J\'ai dû commander quelque chose d\'impossible, ou d\'impoli.', 'Le plancher ne bouge pas. C\'est un autre genre de silence. Celui-là n\'est pas à la carte.', 'Au-dessus, quelqu\'un rit, très bas, dans sa manche. Je reprends.']));
  await f(); if (s && !F.feu_servi) { F.feu_servi = 1; await D(`CRM: Vous sonnez avec un accent.
Américain ?
CRM: Professeur. Vous appuyez sur la fin.`); }
}
R('feu_auberge', {
  ch: 13, libre: 1, name: 'L\'auberge sans enseigne', bgs: ['bg_feu_auberge_nuit'], get bg() { return feuNuit() ? 'bg_feu_auberge_nuit' : 'bg_feu_auberge'; }, amb: 'cafe', music: 'mystere', sc: [750, 445, 1000, 610], get teinte() { return feuNuit() ? 'brightness(.8) saturate(.9) sepia(.15)' : null; },
  walk: [[140, 835], [590, 775], [1605, 772], [1700, 755], [1900, 755], [1890, 855], [1765, 945], [1700, 1000], [1610, 1045], [370, 1045], [240, 990], [150, 915]],
  obs: [],
  fg: [],
  entry: { def: [1770, 830, 'l'] },
  first: `Une salle, un feu, trois cafetières. Deux cloches au mur, et personne pour dire bonjour.
Il y a quelqu'un ?
*wait 700
*sfx bois
Le plafond a craqué. Quelqu'un est assis juste au-dessus de moi et ne répond rien, avec beaucoup de soin.`,
  actors: { val: { c: 'VAL', x: 1120, y: 812, flip: false, manies: [6], if: () => !F.feu_valeici && !F.feu_fini, talk: () => feuValeJour(), look: tour('Vale est entré, et il est allé droit au seul coin de table qui ne boite pas. Pour quelqu\'un qui découvre les lieux, c\'est un beau coup de chance.', 'Il tient sa serviette contre lui. Il la tenait aussi en dormant.'), pensee: 'Parler à Vale|Observer Vale', on: { feu_panier: 'VAL: Sans sucre. Oui. Il disait que ça rend sourd.\nQui disait ça ?\nVAL: ... On le dit. En général.', feu_cafe: 'VAL: Trop de sucre pour moi. Je dors déjà si mal.', '*': 'VAL: Gardez, gardez. J\'ai les mains prises.' } } },
  props: {
    cafPetite: { img: 'pr_feu_cafetiere', x: 428, y: 437, h: 128, z: 1, if: () => !F.feu_cafetiere1 && !feuNuit() },
    petite2: { img: 'pr_feu_cafetiere_nuit', x: 428, y: 440, h: 103, z: 1, if: () => !F.feu_cafetiere1 && feuNuit() },
    ardoise: { img: 'pr_feu_ardoise', x: 790, y: 556, h: 112, n: 'l\'ardoise', at: [790, 800, 'b'], near: 1, look: () => D(`*set feu_ardoise
La carte. Il n'y a pas de prix. Il y a une grammaire.
« Café : la petite. Pain : la petite, deux fois. Vin : la grande. »
« Sans sucre : se taire d'abord. Pour emporter : se taire, puis la grande. »
« On finit en tapant sur la table. Le silence se prend à la fenêtre. Il est offert. »`), pensee: 'Lire la carte > Relire la carte' },
    trappe: { img: 'pr_feu_trappe', x: 1470, y: 110, h: 64, z: 1, ombre: 0, if: () => feuCorb },
    corbeille: { get img() { return feuCorb; }, x: 1468, y: 556, h: 488, z: 2, ombre: 0, clip: [[1330, 62], [1620, 62], [1620, 700], [1330, 700]], if: () => feuCorb },
    journal: { img: 'pr_feu_journal', x: 1400, y: 560, h: 34, n: 'le journal', if: () => !connait('journal_str'), at: [1400, 805, 'b'], look: 'Le journal du matin. Le vapeur le lance à une barque, au large. Les nouvelles n\'ont pas besoin de ponton.', take: async () => { await trouve('journal_str'); await D('Je garde la page. Il y a déjà un rond de tasse sur l\'Europe centrale.'); }, pensee: 'Prendre le journal|Lire les gros titres' },
  },
  hs: {
    plafond: { n: 'la voix du plafond', p: [[430, 0], [1700, 0], [1660, 60], [1240, 95], [640, 95], [430, 60]], at: [1330, 830, 'b'], look: () => D(F.feu_servi ? 'Des poutres, des cannes, une trappe grande comme un panier. Et derrière, une femme que je n\'ai jamais vue et qui sait déjà tout de moi.' : 'Des poutres et des cannes. Une petite trappe, bien fermée. Il y a quelqu\'un là-haut.'), talk: () => feuCarmela(), pensee: { talk: 'Parler au plafond', look: 'Regarder la trappe' } },
    petite: { n: 'la petite cloche', r: [1552, 288, 84, 108], at: [1640, 788, 'b'], look: 'Un son clair, presque poli. On doit l\'entendre jusqu\'à l\'étage, et pas plus loin.', use: () => feuNote('p'), geste: 'mur_haut', pensee: 'Sonner la petite cloche|Regarder la petite cloche' },
    grande: { n: 'la grande cloche', r: [1530, 138, 125, 142], at: [1640, 788, 'b'], look: 'Du bronze d\'ici, fondu épais. Autour de la lèvre, une marque : un P dans une flamme.', use: () => feuNote('G'), geste: 'mur_haut', pensee: 'Sonner la grande cloche|Regarder la grande cloche' },
    fenetre: { n: 'la fenêtre', r: [770, 155, 390, 320], at: [900, 795, 'b'], look: () => D(feuNuit() ? 'Il fait nuit. Le volcan, lui, a laissé la lumière.' : 'Le volcan, la mer, des hibiscus. Une vue pareille, on la fait payer. Ici, on la fait taire.'), use: () => feuNote('.'), geste: 0, pensee: { use: 'Me taire en regardant le volcan', look: 'Regarder par la fenêtre' } },
    table: { n: 'la grande table', r: [612, 545, 1005, 200], at: [1580, 800, 'b'], look: 'Quatre mètres de pin, usés aux endroits où l\'on pose les coudes. Devant le coin gauche, quelqu\'un a gravé une oreille.', use: () => feuCommande(), get pensee() { return { use: F.feu_seq ? 'Taper sur la table (' + feuLu() + ')' : 'Taper sur la table', look: 'Examiner la table' }; } },
    cadran1: { n: 'le grand cadran', r: [1272, 160, 162, 200], look: () => D(F.feu_servi ? 'Le grand, c\'est Lui. L\'aiguille monte quand la montagne retient son souffle. En ce moment, elle monte.' : 'Un cadran sans chiffres, une seule aiguille. Ce n\'est ni une horloge ni un baromètre. Elle bouge quand le volcan gronde. Un peu avant, même.') },
    cadran2: { n: 'le petit cadran', r: [1412, 295, 120, 146], look: 'Le même, en plus petit. L\'aiguille suit les vagues. Dans cette maison, on prend le pouls de la mer entre deux cafés.' },
    niche: { n: 'la niche aux jarres', r: [505, 165, 135, 165], at: [650, 800, 'b'], look: tour('Des câpres au sel, des olives. Une jarre porte une étiquette : « Pour après ».', 'Après quoi, ce n\'est pas précisé. Tout le monde a l\'air de savoir.') },
    bols: { n: 'les bols', r: [520, 405, 100, 62], look: 'Trois bols dépareillés, et un quatrième, tout petit, avec un liseré rose. Personne ne l\'a rangé. Personne ne s\'en sert.' },
    cafetieres: { get n() { return F.feu_cafetiere1 ? 'les deux cafetières' : 'les trois cafetières'; }, r: [190, 270, 262, 182], at: [420, 850, 'l'], look: () => D(F.feu_cafetiere1 ? 'Il n\'en reste que deux. Elles ont l\'air de s\'être rapprochées.' : 'La grande et la moyenne sont en fer étamé. La petite est en cuivre, sous la suie. Treize onces, je dirais.'), take: () => feuCafetiere(), pensee: { take: 'Décrocher la petite cafetière', look: 'Examiner les cafetières' } },
    feu: { n: 'le feu', r: [110, 470, 270, 170], look: 'Un feu de cheminée en plein juillet, au pied d\'un volcan. On ne peut pas reprocher à ces gens de ne pas aimer la chaleur.' },
    manteau: { n: 'le manteau de la cheminée', p: [[80, 165], [530, 260], [530, 310], [100, 215]], look: tour('Des encoches, taillées au couteau dans la poutre. Une par an, j\'imagine. Elles s\'arrêtent en 1930.', 'Non. Elles ne s\'arrêtent pas. Après 1930, elles sont juste plus petites.') },
    volets: { n: 'les volets', r: [675, 120, 95, 355], look: 'Ouverts vers l\'intérieur. De la rue, on voit qu\'il y a une auberge. De l\'auberge, on voit qui passe dans la rue.' },
    soleil: { n: 'les carrés de lumière', p: [[620, 750], [1290, 750], [1220, 785], [260, 815]], look: () => D(feuNuit() ? 'Plus de soleil. Des lueurs rouges, toutes les quinze minutes.' : 'Le soleil passe par la fenêtre et s\'arrête à la moitié de la salle. Même lui n\'ose pas s\'asseoir.') },
    porte: { n: 'la porte du port', r: [1700, 220, 220, 510], at: [1800, 775, 'b'], exit: 'feu_quai', son: 'porte', pensee: 'Sortir sur le port' },
  },
});
async function feuCafetiere() {
  if (F.feu_cafetiere1) return D('J\'en ai déjà privé une famille. Ça suffit pour aujourd\'hui.');
  if (!F.feu_liste) return D('CRM: Posez.\nJe n\'y avais pas encore touché.\nCRM: Justement.');
  if (!F.feu_promis) return D('CRM: La petite est à moi. Elle était à ma grand-mère avant d\'être à moi, et elle sera à moi après.\nIl vaudrait mieux demander.');
  F.feu_cafetiere1 = 1; await D(`*sfx metal
*give feu_cafetiere
Elle est encore chaude. On l'a frottée au citron il n'y a pas une heure, juste pour l'occasion.
CRM: Midi. Vous avez promis.
*pts feu_cafetiere 10`);
}
async function feuCarmela() {
  if (F.feu_fini) return feuAddition();
  if (!F.feu_servi) return D('Bonjour. Je cherche quelqu\'un qui...\n*wait 700\nRien. Le plafond écoute, mais il ne sert pas les bavards. Il doit y avoir une manière.');
  await tree('feu_crm', [
    { q: 'Je cherche Pietro.', a: `CRM: Le silence sur Pietro est payé jusqu'à la fin du mois.
Par qui ?
CRM: Le silence sur celui qui paie est payé aussi.
Et si je voulais l'arrêter, votre silence ?
CRM: C'est un abonnement. Il se renouvelle tout seul.
Comment fait-on pour en sortir ?
CRM: Il faut m'écrire.
À quelle adresse ?
CRM: Je ne la donne pas.` },
    { q: 'Vous ne descendez jamais ?', a: `CRM: Le 11 septembre 1930, je suis montée me changer. Il a explosé comme jamais. La mer est entrée dans les maisons.
CRM: Quand j'ai voulu redescendre, la moitié de l'île était partie pour l'Australie.
CRM: Eux, ils ont changé de continent. Moi, d'étage.` },
    { q: 'Pourquoi des cloches ?', a: `CRM: Celle de l'église est tombée la même nuit. Depuis, plus personne ne sonne midi.
CRM: On mange quand on a faim. On dort quand on est fatigué. C'est l'anarchie, monsieur.
Pietro pourrait en fondre une autre.
CRM: Il en a fondu une. Il ne trouve personne pour la monter. Il y a les hommes qu'il faut, à Melbourne.` },
    { q: 'Que disent vos cadrans ?', a: `CRM: Le grand, c'est Lui. Le petit, c'est la mer. Les gens d'autrefois écoutaient avec des tuyaux. Nous, on a mis une aiguille, c'est plus propre.
CRM: Depuis trois semaines, le grand se trompe. Il s'étouffe. Quelqu'un lui a mis la main sur la bouche.
*set feu_etouffe` },
    { q: 'Il me faudrait votre petite cafetière de cuivre.', if: () => F.feu_liste && !F.feu_promis, a: () => feuPromesse() },
    { q: 'Vous avez déjà vu mon ami ?', if: () => !F.feu_valeici, a: `CRM: L'Anglais ? Demandez-lui.
Il dit qu'il n'est jamais venu.
CRM: Alors il n'est jamais venu. Et il me doit un café depuis sept ans.` },
    { q: 'Je vous laisse à votre silence.', end: 1 },
  ]);
}
async function feuPromesse() {
  await D(`CRM: Elle a servi mon arrière-grand-père. C'est pour en faire quoi ?
Une cloche.
*sfx bois
*wait 500
CRM: Grosse ?
Comme un poing.
CRM: Et elle sonnera ?
C'est l'idée générale.
*wait 600
CRM: Alors voilà le prix. Avant de l'emporter, vous la ferez sonner midi. Une fois. Sur le port.
CRM: Il est midi depuis neuf ans, monsieur, et personne ne nous l'a dit.`);
  const i = await choose(['Promettre.', 'Expliquer que nous serons sans doute poursuivis.']);
  if (i === 1) await D('CRM: On est toujours poursuivi. Ça n\'empêche pas de sonner.\nElle a raison. J\'ai fait des choses plus longues, avec des gens derrière moi.');
  await D('Je vous le promets.\nCRM: Prenez-la, alors. Prenez-la vite, avant que je redevienne raisonnable.\n*set feu_promis\n*pts feu_promis 5');
}
async function feuAddition() {
  if (F.feu_paye) return D('CRM: Il a laissé la monnaie. Je ne sais pas quoi en faire. Personne ne laisse la monnaie.');
  F.feu_paye = 1; await D(`CRM: Votre ami a réglé.
Réglé quoi ?
CRM: Tout. Les cafés, le pain, le silence. Et un café de 1932.
*wait 900
*pose pense
Vale n'a jamais payé un verre de sa vie. J'ai vingt ans de témoins.
CRM: Il a dit : « Je ne voudrais rien oublier. » Il parlait doucement. Il avait les yeux rouges et il souriait.
Il était seul ?
CRM: Dans la salle, oui. Dehors, je n'ai pas regardé. On m'avait payée pour.
*wait 400
CRM: J'aurais dû regarder.
*pts feu_paye 10`);
}
async function feuValeJour() {
  await tree('feu_valj', [
    { q: 'Vous êtes déjà venu ici.', a: `VAL: Les îles se ressemblent toutes, quand on a le mal de mer.
Vous vous êtes assis sans regarder à la seule place qui ne boite pas.
VAL: L'instinct du vieil homme, mon cher.` },
    { q: 'Leïla dit que vous parlez en dormant.', a: `VAL: Ah.
*geste VAL 6
VAL: J'espère au moins que je suis intéressant.` },
    { q: 'À quoi sert vraiment cette treizième pièce ?', a: `VAL: Les douze alvéoles gardent les sons. Elles les rendent en désordre, par miettes, quand ça leur chante. La cloche est au centre. Quand elle sonne, le disque se tait, et il écoute.
Une serrure.
VAL: Une politesse, plutôt. Celui qui la tient peut le faire taire. Ou lui faire dire le reste.
Kessler le sait ?
VAL: Kessler croit qu'elle le fera obéir. Il n'a jamais bien vu la différence.
*set feu_sait` },
    { q: 'Venez avec moi chez Pietro.', a: `VAL: Allez-y d'abord. Je vous rejoindrai. Mon genou, l'escalier, vous savez.
VAL: Jones ? Si vous le trouvez, ne dites pas que je suis là.
*wait 300
VAL: Dites-lui que son café était très bon. Non. Ne dites rien.` },
    { q: 'Reposez votre genou.', end: 1 },
  ]);
}

/* ================= LE SENTIER ================= */
R('feu_sentier', {
  ch: 13, name: 'L\'église de la mi-pente', bgs: ['bg_feu_sentier_nuit', 'bg_feu_sentier_jour'], get bg() { return F.feu_aube ? 'bg_feu_sentier_jour' : F.feu_nuit ? 'bg_feu_sentier_nuit' : 'bg_feu_sentier'; }, amb: 'montagne', music: 'volcan', sc: [728, 239, 1045, 508], get teinte() { return F.feu_nuit && !F.feu_aube ? 'brightness(.66) saturate(.8) hue-rotate(-6deg)' : null; },
  walk: [[240, 805], [590, 748], [700, 728], [1000, 757], [1450, 757], [1530, 735], [1720, 735], [1800, 752], [2100, 768], [2650, 768], [2682, 800], [2660, 865], [2590, 930], [2330, 975], [2250, 1045], [560, 1045], [525, 960], [470, 900], [340, 850]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 505], [60, 530], [108, 640], [120, 778], [150, 760], [192, 688], [180, 800], [297, 762], [240, 858], [340, 842], [235, 925], [335, 985], [290, 905], [352, 860], [402, 880], [405, 930], [472, 908], [498, 980], [478, 1040], [505, 1080], [0, 1080]] }, { z: 2000, p: [[2260, 1080], [2300, 1012], [2350, 970], [2400, 968], [2460, 975], [2530, 948], [2590, 958], [2556, 910], [2598, 868], [2618, 822], [2650, 868], [2684, 885], [2680, 860], [2700, 790], [2762, 690], [2858, 655], [2858, 1080]] }],
  entry: { def: [2480, 830, 'l'], feu_quai: [2480, 830, 'l'], feu_forge: [1570, 790, 'f'], feu_crete: [640, 775, 'r'] },
  async first() {
    F.feu_soir = 1; await D(`Le soleil se couche à droite. À gauche, il y a de la lumière aussi. Celle-là gronde.
*wait 300
LEI: J'ai pris par les terrasses. Personne ne surveille les câpres.
Et Vale ?
LEI: À l'auberge. Il dit que son genou lui fait mal. Il se tient l'autre.`);
  },
  actors: {
    lei: { c: 'LEI', x: 1960, y: 850, flip: true, manies: [7], if: () => !F.feu_ecoute && !F.feu_fini, talk: () => feuLeilaSoir(), look: 'Elle a tendu une antenne entre deux murs de l\'église. Il y a mille ans, on y aurait vu un miracle. Elle appelle ça « un dépannage ».', pensee: 'Parler à Leïla|Regarder son antenne', on: { feu_etain: 'LEI: Joli. Avec ça et du fil, on ferait une soudure. Ou une prière.', feu_cire: `*wait 400
LEI: Il vous l'a donné.
Oui.
LEI: Ne courez pas. Ne trébuchez pas. Ne soyez pas vous, pendant dix minutes.`, '*': 'LEI: Je n\'ai que deux mains, et l\'une des deux tient l\'Allemagne.' } },
  },
  props: {
    tuyaux: { get img() { return F.feu_nuit && !F.feu_aube ? 'pr_feu_tuyaux_nuit' : 'pr_feu_tuyaux'; }, x: 1190, y: 790, h: 59, n: 'les tuyaux tombés', at: [1190, 826, 'b'], geste: 'crouch', look: () => D(F.feu_etain1 ? 'Il reste du plomb et du zinc. L\'orgue avait des voisins moins doués.' : 'Des tuyaux gris, tombés de l\'église. Un petit orgue, ou ce que l\'éruption en a laissé. Il y a plusieurs métaux là-dedans, et ils sont tous de la même couleur.'), take: () => feuTuyaux(), pensee: { take: 'Plier un tuyau près de l\'oreille', look: 'Examiner les tuyaux' } },
    disques: { img: 'pr_feu_disques', x: 990, y: 700, h: 46, z: 860, ombre: 0, if: () => feuPorte && actorOf('SBI'), get suit() { const a = actorOf('SBI'); return a && (() => [a.x + (a.flip ? -1 : 1) * depthH(a.y) * .12, a.y - depthH(a.y) * .42]); }, set suit(v) { } },
  },
  hs: {
    olivier: { n: 'le vieil olivier', p: [[0, 180], [200, 60], [330, 60], [320, 110], [200, 180], [110, 260], [40, 480], [0, 480]], look: 'Tordu par le vent, brûlé d\'un côté. Il donne encore des olives. Je le salue, d\'un vieux à l\'autre.' },
    capriers: { n: 'les câpriers', r: [30, 270, 480, 360], look: 'Des câpriers. La fleur s\'ouvre le soir et meurt le matin. Alors ici, on la mange avant. Des gens pratiques.' },
    agave: { n: 'l\'agave', r: [0, 690, 230, 280], look: 'Il attend trente ans, il fleurit une fois, et il en meurt. À la Sorbonne, on appelle ça une thèse.' },
    lacets: { n: 'le chemin de la crête', p: [[330, 590], [640, 500], [420, 300], [680, 240], [560, 170], [760, 230], [500, 310], [790, 400], [560, 460], [780, 530], [450, 600], [760, 700], [560, 720]], at: [640, 762, 'b'], look: 'Des lacets, des murets, puis plus de murets. Il monte jusqu\'à une cabane, tout en haut. On y voit une lumière.', exit: async () => { if (F.feu_aube) { await D('Le couvercle est ouvert, le guetteur est loin. Je laisse la crête à ses pierres.'); return; } return 'feu_crete'; }, pensee: 'Monter à la crête|Suivre les lacets des yeux' },
    clocher: { n: 'le clocher vide', r: [1335, 75, 165, 168], look: () => D(F.feu_servi ? 'Une arche, et du ciel dedans. La cloche est tombée le 11 septembre 1930. Depuis, il n\'est plus midi.' : 'Une arche pour une cloche, et pas de cloche. À la place, il y a ' + (F.feu_aube ? 'le matin.' : F.feu_nuit ? 'la nuit.' : 'le soir.')) },
    facade: { n: 'la façade', p: [[1200, 310], [1420, 240], [1680, 330], [1660, 580], [1600, 580], [1590, 400], [1490, 340], [1400, 400], [1390, 590], [1260, 590]], look: tour('Du crépi rouge sous du crépi blanc sous du crépi rouge. Chaque curé a eu son idée. Le volcan aussi.', 'Une plaque : « À ceux de septembre 1930 ». En dessous, on a laissé de la place.') },
    murs: { n: 'la nef sans toit', p: [[965, 370], [1060, 280], [1180, 290], [1260, 330], [1250, 530], [1100, 530], [970, 500]], look: 'On voit le ciel par les fenêtres, et la mer par la porte du fond. Comme église, c\'est réussi. Comme abri, moins.' },
    fleurs: { n: 'le buisson en fleur', r: [960, 535, 260, 110], at: [1060, 790, 'b'], look: 'Encore un câprier, enraciné dans le mur. Il y a quelque chose de brillant entre deux pierres, tout au fond.', take: async () => { if (await trouve('oreille')) await D('*pose mur_bas\nUn ex-voto. Une oreille en argent, pas plus grande que la vraie.\nQuelqu\'un a remercié le saint d\'avoir rendu l\'ouïe à un sourd. Ou bien il l\'a prié d\'écouter mieux.'); else await D('Des épines, et une odeur de câpre. J\'ai déjà ce qui brillait.'); }, pensee: { take: 'Glisser la main entre les pierres > Y remettre la main', look: 'Regarder ce qui brille là-dedans' } },
    porche: { n: 'le porche de l\'église', p: [[1420, 590], [1420, 420], [1450, 370], [1520, 370], [1555, 420], [1555, 590]], at: [1585, 760, 'b'], exit: 'feu_forge', look: 'Sous l\'autel, un escalier descend. Il en sort de l\'air chaud et des coups de marteau. Soit c\'est la forge, soit le catéchisme avait raison.', pensee: 'Descendre sous l\'autel|Écouter ce qui monte de là' },
    marches: { n: 'les marches', p: [[1440, 620], [1660, 620], [1730, 700], [1730, 722], [1480, 722]], look: 'Usées au milieu. Neuf siècles de gens qui montaient demander à la montagne de se tenir tranquille.' },
    fil: { n: 'le fil gris', r: [1640, 545, 240, 105], at: [1800, 778, 'b'], look: () => D('*set feu_fil1\nUn fil gris court dans les genêts. Un câble de campagne, tout neuf. Il descend de la crête et plonge vers la mer. Quelqu\'un, là-haut, a le téléphone.'), use: 'LEI: Jones ! Ne coupez rien. Un fil coupé, c\'est un fil dont on vient s\'occuper.', pensee: { use: 'Tirer sur le fil gris', look: 'Suivre le fil gris' } },
    muret: { n: 'le mur de pierres sèches', r: [1895, 600, 230, 120], look: 'Monté sans mortier. Il a tenu quand l\'église est tombée. Je ne ferai pas de théologie.' },
    volcan: { n: 'le volcan', p: [[1480, 210], [1700, 135], [1860, 155], [2100, 290], [2360, 380], [2480, 560], [2700, 730], [2150, 740], [1950, 560], [1700, 420]], look: tour('Vu d\'ici, il prend la moitié du ciel. Il respire court. Trois petites quintes, puis un hoquet.', () => D(F.feu_etouffe ? 'Donna Carmela dit qu\'on lui a mis la main sur la bouche. Vu d\'ici, elle a raison.' : 'Je ne suis pas médecin des montagnes, mais celle-là a quelque chose dans la gorge.')) },
    soleil: { n: () => F.feu_aube || F.feu_nuit ? 'la mer' : 'la mer et le soleil', r: [2560, 330, 290, 300], look: () => D(F.feu_aube ? 'La mer est revenue. Bleue, reposée, comme si elle avait dormi.' : F.feu_nuit ? 'Plus de soleil. La mer est là quand même : on l\'entend réfléchir.' : F.feu_servi ? 'Il faudrait un peintre. Ou un silence. Donna Carmela en vend, plus bas.' : 'Il faudrait un peintre. Je n\'ai que des adjectifs, et ils sont fatigués.') },
    rocher: { n: 'le grand rocher', p: [[2690, 850], [2770, 690], [2858, 660], [2858, 1060], [2720, 1000]], look: 'De la lave de l\'an dernier. Non : de l\'an mille. On ne se rend pas compte, elle a gardé la ligne.' },
    port: { n: 'le chemin du port', p: [[2360, 690], [2640, 735], [2680, 760], [2680, 840], [2400, 840], [2340, 770]], at: [2540, 820, 'r'], exit: 'feu_quai', pensee: 'Redescendre au port' },
  },
});
async function feuTuyaux() {
  if (F.feu_etain1) return D('J\'ai pris celui qui pleurait. Les autres peuvent rester.');
  if (!F.feu_liste) return D('Des tuyaux d\'orgue. Je les laisse à saint Vincent tant que personne ne m\'en réclame.');
  const i = await choose(['Le gros tuyau, mat et lourd.', 'Le petit tuyau clair.', 'La tôle grise, toute droite.', 'Les laisser.']);
  if (i === 0) return D(`Je le plie tout près de l'oreille.
*wait 700
Il plie sans un mot. Du plomb. ${F.feu_pleure ? 'Pietro l\'avait dit : le plomb se tait.' : 'Quel que soit le secret, il l\'emportera.'}`);
  if (i === 2) return D(`*sfx coup
Elle casse net, sans prévenir. Du zinc. ${F.feu_pleure ? 'Ça vient du toit, pas de l\'orgue.' : 'Je pose les deux moitiés côte à côte, comme si de rien n\'était.'}`);
  if (i === 3) return;
  F.feu_etain1 = 1; await D(`Je le plie, à peine.
*sfx goutte
*wait 400
Il a crié. Un petit cri fin, comme de la neige sous une botte.
${F.feu_pleure ? 'L\'étain pleure quand on le plie. Pietro n\'exagérait pas.' : 'J\'ai lu ça quelque part : l\'étain est le seul métal qui se plaint.'}
*give feu_etain
*pts feu_etain 10`);
}
async function feuLeilaSoir() {
  await tree('feu_leis', [
    { q: 'D\'où vient ce fil, dans les genêts ?', if: () => F.feu_fil1, a: `LEI: De la cabane, sur la crête. Il finit dans une grotte, au ras de l'eau. Le guetteur appelle, la vedette répond.
LEI: Je peux m'y brancher sans qu'ils le sentent. Comme un moustique bien élevé.
*set feu_ligne` },
    { q: 'Il me faut du cuivre. Vous en avez ?', if: () => F.feu_liste && !F.feu_fil2, a: `LEI: Sur moi ? Mon antenne de secours. Cinq onces.
Vous y tenez ?
LEI: J'ai eu Odessa avec, et la Crète. Et un mariage à Malte, un soir de pluie. J'ai entendu la mariée dire non.
*wait 300
LEI: Prenez-la. Elle a déjà bien vécu.
*set feu_fil2
*give feu_fil
*pts feu_fil 10` },
    { q: 'Que savez-vous de Rose ?', if: () => F.feu_liste, a: `LEI: Il m'a engagée à l'automne 1936. Dans un coin de l'atelier, il y avait une petite table, une boîte de crayons, un cahier ouvert.
LEI: Je lui ai demandé l'âge de sa fille. Il a dit : neuf ans.
*wait 500
LEI: L'automne d'après, je le lui ai redemandé. Il a dit : neuf ans.
*wait 600
LEI: Je n'ai plus posé de questions. J'ai taillé les crayons, de temps en temps.` },
    { q: 'Il a un cylindre dans sa serviette. Il refuse de le donner.', if: () => F.feu_refus && !F.feu_usure, a: `LEI: C'est de la cire, Jones. L'aiguille en emporte un peu à chaque passage. On l'écoute, on l'use.
LEI: Les premiers mois, il la passait tous les soirs, après le travail. Il croyait que je n'entendais pas. Et puis il s'est mis à la passer le dimanche. Et puis à Noël.
Et maintenant ?
LEI: Maintenant, il transporte la boîte.
*set feu_usure` },
    { q: 'On pourrait parler au guetteur sur sa propre ligne.', if: () => voie('ruse') && F.feu_liste && F.feu_ligne && !F.feu_verrou, keep: 1, a: () => feuRuse() },
    { q: 'À plusieurs, on peut lui faire quitter la crête.', if: () => voie('equipe') && F.feu_liste && F.feu_ligne && !F.feu_verrou, keep: 1, a: () => feuEquipe() },
    { q: 'Vous n\'avez pas peur, ici ?', a: `LEI: Du volcan ? Il prévient. J'ai travaillé avec des directeurs qui en faisaient moins.` },
    { q: 'Je vous laisse écouter.', end: 1 },
  ]);
}

/* derrière le câprier de la nef : on ne les voit plus, le guetteur non plus. « on » faux : ils ressortent, chacun à sa place */
let feuPorte = 0; const feuTous = () => [actorOf('LEI'), actorOf('VAL')].filter(Boolean);
async function feuCache(on) { await D('*noir'); G.hero.hidden = !!on; for (const a of feuTous()) a.cache = on ? 1 : 0; await D(on ? '*place 1130 775 f' : '*place 1800 850 r'); await D('*jour'); }
/* il descend de la crête et passe devant eux, sa caisse dans les bras ou non ; dit : ce qu'on entend quand il passe devant le câprier */
async function feuPassage(avant, dit) { await feuCache(1); await D(`*entre SBI 990 800 r lacets\n${avant}\n*vers SBI 1500 800\n${dit}\n*sort SBI 2760,825`); feuPorte = 0; }
/* s'il manque Vale (on est parti, puis revenu), il remonte du port */
const feuVale = () => actorOf('VAL') ? null : D('*entre VAL 2230 868 l port');

/* ----- verrou de la crête : la ruse ----- */
async function feuRuse() {
  if (!F.feu_style) return D('LEI: Et pour lui dire quoi ? Je sais qu\'il répond à Kessler. Je ne sais pas comment Kessler lui parle. Faites causer cet homme, il s\'ennuie.');
  if (!F.feu_ruse0) { F.feu_ruse0 = 1; await D(`LEI: Il n'obéit qu'à la voix de son patron. Et nous n'avons pas la voix de son patron.
*entre VAL 2230 868 l port
VAL: Moi, si.
*wait 500
VAL: Il me faisait venir tous les jeudis. Il parlait, j'écoutais. Je suis incapable de reconnaître son visage dans une gare. Mais je sais où il respire.
VAL: Écrivez-moi le texte, Jones. Je n'ai jamais su inventer. J'ai seulement su imiter.`); }
  const ok = await essai('faux', {
    titre: 'L\'ordre de monsieur Kessler', aide: 'Quatre phrases, et pas une que Kessler ne dirait pas. Cliquez une ligne pour changer de formule.', entete: 'À dire au téléphone, sans hausser le ton', bouton: 'Donner la feuille à Vale', lignes: [
      { nom: 'Pour commencer', choix: ['« Bonsoir, mon brave. »', '« C\'est l\'heure. »', '« Allô ? Qui est à l\'appareil ? »'], bon: 1, non: 'Kessler ne salue personne. Le guetteur l\'a dit.' },
      { nom: 'L\'heure', choix: ['« Il est dix heures du soir. »', '« J\'ai oublié ma montre. »', '« Il est treize heures. »'], bon: 2, non: 'Il donne toujours une heure, et jamais la bonne.' },
      { nom: 'L\'ordre', choix: ['« Descendez vos disques à la vedette. Laissez le couvercle. »', '« Rentrez chez vous, il est tard. »', '« Confiez tout au professeur Jones. »'], bon: 0, non: 'Le guetteur se méfierait. Il faut un ordre qui ressemble à du travail.' },
      { nom: 'Pour finir', choix: ['« Sinon, gare à vous ! »', '« Mille mercis. »', '« Je vous remercie d\'avance. »'], bon: 2, non: 'Il ne menace jamais. Il remercie, et c\'est pire.' }] });
  if (!ok) return D('VAL: Prenez votre temps. Lui le prend toujours.');
  F.feu_verrou = 'ruse'; gagne('feu_verrou', 20); await feuVale();
  await D(`*sfx declic
LEI: Vous êtes en ligne. Ne toussez pas.
Vale pose deux doigts sur sa gorge. Il ferme les yeux. Quand il ouvre la bouche, je recule d'un pas.
KES: C'est l'heure.
SBI: Jawohl, Herr Kessler.
KES: Il est treize heures. Descendez vos disques à la vedette. Laissez le couvercle. Vous ne trouverez personne à la grotte. Vous attendrez.
SBI: Et la montagne, monsieur ? Si elle parle ?
Ce n'était pas sur la feuille.
*wait 700
KES: Elle parlera aussi bien sans vous. Je vous remercie d'avance.
*sfx declic
*wait 400
VAL: Pardon. C'est très désagréable. On a l'impression que quelqu'un vous a emprunté les dents.
LEI: Cachez-vous. Il a déjà éteint sa lampe.`); feuPorte = 1;
  await feuPassage('N: L\'homme en gris descend avec une caisse de disques dans les bras. Il passe à un mètre du câprier. Le câprier retient trois respirations.', 'SBI: Trois semaines. Boum, boum, boum. Et il me remercie d\'avance.'); await feuCache(0);
  await D(`LEI: Il y a cru.
C'était mot pour mot ce que Kessler aurait dit. Avec la voix de Kessler. J'ai mis dix minutes à l'écrire.
LEI: Et ça vous gêne ?
Ce qui me gêne, c'est que j'aurais pu en écrire un autre tout de suite après.
*geste VAL 6
VAL: Vous voyez, Jones. On commence toujours par une bonne raison.
VAL: C'est la première fois que je mens sans machine. C'est beaucoup plus facile. Ne le dites à personne.
*sort VAL port`);
}
/* ----- verrou de la crête : l'équipe ----- */
async function feuEquipe() {
  if (!F.feu_reglement) return D('LEI: À plusieurs, oui. Mais il ne lâche pas son couvercle. Il doit bien exister un cas où son règlement le fait descendre. Demandez-le-lui, il adore son règlement.');
  if (!F.feu_equipe0) { F.feu_equipe0 = 1; await D(`Si sa ligne est muette, il descend faire son rapport à pied. C'est son règlement.
LEI: Il trouvera la vedette, on le remontera avec une bobine neuve, et nous aurons gagné vingt minutes.
Sauf si la vedette n'est plus là.
LEI: Et sauf si, pendant ce temps, sa machine continue d'enregistrer un volcan. Sinon, demain, quelqu'un entendra le trou.
*entre VAL 2230 868 l port
VAL: Un trou de deux heures dans un volcan, cela s'entend très bien.
LEI: Il nous faut quatre personnes. Et un signal que tout le monde connaisse.`); }
  const ok = await essai('deduction', {
    titre: 'Quatre personnes, un volcan', aide: 'Qui fait quoi ? Cliquez une case pour changer la réponse. Chaque tâche ne sert qu\'une fois.', sujets: ['Leïla', 'Vale', 'Le passeur', 'Donna Carmela'], cases: ['donner le signal', 'faire la montagne', 'perdre la vedette', 'rendre la ligne muette'], bon: [3, 1, 2, 0],
    indices: ['Donna Carmela ne quittera pas son étage. Mais ce qu\'elle a au mur s\'entend jusqu\'à l\'église.', 'Le passeur n\'approchera pas de la montagne. La mer, il en fait son affaire.', 'Vale casse tout ce qui a des fils. En revanche, aucun bruit ne lui a jamais résisté.', 'Celui ou celle qui touche au fil ne doit pas laisser de trace.'], non: 'Quelqu\'un, dans cette liste, va faire une bêtise. Relisons ce qu\'on sait d\'eux.' });
  if (!ok) return D('LEI: Il y a un nom qui n\'est pas à sa place. Avec quatre personnes, ça fait un quart de catastrophe.');
  F.feu_verrou = 'equipe'; gagne('feu_verrou', 20); await feuVale();
  await D(`N: Dix heures du soir. Chacun est à son poste.
*sfx cloche
*wait 500
*sfx cloche
CRM: Du vin pour la table du fond.
N: Sur l'île, tout le monde a compris. Il n'y a pas de table du fond.
LEI: Je débranche.
*sfx declic
SBI: Allô ? ... Allô ? Monsieur Kessler ? Hier spricht... Allô ?
VAL: Le règlement. Il va descendre.`);
  await feuPassage('Nous sommes trois derrière un câprier prévu pour un.', 'SBI: Ligne muette. Descendre. Faire rapport. À pied. C\'est du matériel allemand. Ça n\'arrive jamais.'); await feuCache(0);
  await D(`*wait 300
PAS: Au secours ! La vedette ! Elle part toute seule !
LEI: Il est bon.
PAS: Ce n'est pas moi qui l'ai détachée ! Je ne sais même pas défaire ce nœud-là ! Un nœud de chaise double !
LEI: Il est moins bon.
SBI: Halt! Boot! Halt!
*sfx splash
N: En bas, un homme en gris apprend à un bateau à s'arrêter. Le bateau est jeune.
LEI: Au micro, professeur. La machine tourne encore.
*wait 300
VAL: Boum.
LEI: Plus grave.
VAL: Boum.
LEI: Il manque les cailloux, à la fin.
VAL: Boum. Tac, tac. Toc.
*wait 400
LEI: Celui-là, je le grave et je le fais tourner en boucle. Vous avez fini, professeur.
VAL: Déjà ? J'enseigne depuis quarante ans, mademoiselle. Faire du bruit à heures fixes devant une salle vide, j'aurais tenu jusqu'à lundi.
*sort VAL port
Pour la première fois depuis Lisbonne, un plan a marché. Il avait fallu une aubergiste invisible, un marin qui ment mal et un vieux monsieur qui fait boum. D'habitude, je m'en passe, et ça se voit.`);
}

/* ================= LA FORGE ================= */
R('feu_forge', {
  ch: 13, name: 'La forge sous l\'église', bg: 'bg_feu_forge', amb: 'forge', music: () => F.feu_voixok ? 'emotion' : 'volcan', sc: [790, 330, 1000, 500],
  walk: [[125, 800], [620, 796], [1460, 796], [1825, 796], [1815, 850], [1765, 920], [1620, 995], [1555, 1045], [335, 1045], [245, 960], [130, 895]],
  obs: [pave(290, 822, 590, 846), pave(1400, 822, 1530, 846), pave(1590, 846, 1740, 872)],
  fg: [{ z: 2000, p: [[0, 600], [30, 640], [88, 770], [106, 850], [118, 916], [175, 908], [226, 950], [256, 1020], [345, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 520], [1890, 560], [1868, 700], [1836, 800], [1820, 872], [1790, 932], [1762, 962], [1640, 1002], [1560, 1080], [1920, 1080]] }],
  entry: { def: [230, 870, 'r'], feu_sentier: [230, 870, 'r'], feu_conduit: [1750, 830, 'l'] },
  enter() { F.feu_nuit = 1; },
  async first() {
    await D(`*sfx metal
FON: Vingt.
Pardon ?
*walk 905 884 r
FON: La vingtième. Ratée. ${has('feu_panier') ? 'Posez le café.' : 'Vous n\'êtes pas mon café.'}`);
    if (has('feu_panier') && F.feu_garde === 'cafe') { await D('*pose chapeau\n*wait 700'); feuDecouvert(1); await D('*wait 300\n*geste FON 2\nIl goûte. Il regarde le chapeau posé sur la cafetière. Il me regarde. Il me rend le chapeau.'); feuDecouvert(0); await D('*lose feu_panier -\n*pose_la feu_panier 1000 872 30\n*pose chapeau\n*wait 700'); }
    if (has('feu_panier') || F.feu_garde === 'cafe') await D(`${F.feu_garde === 'cafe' ? 'FON: Brûlant. C\'est la première fois depuis trois semaines. Vous êtes nouveau.' : '*lose feu_panier\nIl goûte. Il ferme les yeux. Il goûte encore, pour être sûr.\nFON: Pas de sucre. Vous savez sonner. Vous pouvez parler.'}
*pts feu_cafepietro 5`); else await D(`Je suis passé par un autre chemin.
FON: Alors parlez court. Sans café, je n'écoute que la moitié.`);
  },
  actors: {
    fon: { c: 'FON', x: 1085, y: 868, flip: true, talk: () => feuPietro(), look: tour('Pietro. Des avant-bras comme des jambes, des mains couvertes de petites brûlures. Il tient chaque cloche comme on tient un œuf.', 'Il parle au bronze avant de parler aux gens. Il attend même la réponse.'), pensee: 'Parler à Pietro|Observer le fondeur', on: { feu_etain: 'FON: Du vrai, de l\'orgue de la mi-pente. Le curé jouait comme un cochon. L\'étain n\'y était pour rien. Sur la balance.', feu_plaque: 'FON: Du cuivre de mer. Il a pris des coups, il sera solide. Sur la balance.', feu_cafetiere: `FON: ... Carmela vous a donné la petite ?
Elle veut entendre sonner midi.
*wait 500
FON: Alors cette cloche-là, on n'a pas le droit de la rater. Sur la balance.`, feu_fil: 'FON: Du cuivre qui a écouté. Ça s\'entendra dans l\'alliage. Sur la balance.', feu_cafe: 'FON: Avec du sucre ? Vous voulez que je finisse sourd ?', feu_cire: () => feuCoulee(), cylindre: 'FON: Cette voix-là annonce des malheurs. Je n\'en fais pas une cloche. On a déjà des sirènes.', photo: 'FON: Vous n\'êtes pas mal, de dos.', '*': 'FON: Ça ne fond pas, ça ne chauffe pas, ça ne chante pas. Rangez.' } },
    val: { c: 'VAL', x: 700, y: 885, manies: [6], if: () => F.feu_valeici && !F.feu_fini, talk: () => feuValeForge(), look: () => D(F.feu_voixok ? 'Il a gardé la serviette sous le bras. Elle est plate, maintenant. Il ne sait pas encore comment on la porte.' : 'Il tient sa serviette à deux mains, contre la poitrine. Dedans, il y a quatre minutes de cire.'), pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale', on: { feu_cire: 'VAL: Non. Ne me le rendez pas. Je le reprendrais.', '*': 'VAL: Pas maintenant, Jones.' } },
    lei: { c: 'LEI', x: 880, y: 905, deco: 1, if: () => F.feu_ecoute && !F.feu_fini, look: 'Elle garde la main sur le phonographe, comme on tient une porte.', pensee: 'Regarder Leïla' },
  },
  props: {
    tetenue: feuNu(),
    phono: { img: 'pr_phonographe', x: 975, y: 880, h: 119, z: 880, if: () => F.feu_phono && !F.feu_fini },
    cloches: { img: 'pr_feu_cloches', x: 440, y: 846, h: 112, n: 'les cloches ratées', at: [440, 880, 'b'], near: 1, look: tour('Fêlée. Bossue. Trouée. Une autre a trois lèvres. Il y a là-dedans un vrai travail d\'imagination.', 'Une bonne cloche se rate de vingt façons. Il en est à vingt.'), use: () => D('*sfx metal\nClonk.\nFON: Celle-là, je l\'ai ratée un dimanche. J\'en suis assez content.'), pensee: { use: 'Faire sonner une cloche ratée', look: 'Passer les cloches en revue' } },
    moule: { img: 'pr_feu_moule', x: 1465, y: 846, h: 150, n: 'le moule', at: [1465, 884, 'b'], look: () => D(F.feu_liste ? 'Un moule d\'argile en deux moitiés, cerclé de fer. Au milieu, une place vide, ronde, de la taille d\'un cylindre de phonographe.' : 'Un moule en argile, ouvert. Il est neuf et il n\'a jamais servi. C\'est curieux, pour quelqu\'un qui vient de rater vingt cloches.'), use: () => feuCoulee(), pensee: { use: 'Commencer la coulée', look: 'Regarder dans le moule' } },
    balance: { img: 'pr_feu_balance', x: 1665, y: 872, h: 200, n: 'la balance', at: [1600, 905, 'b'], look: 'Une vieille balance, graduée en onces de Sicile. Le Royaume pèse en grammes. La balance n\'est pas au courant.', use: () => feuBalance(), on: { feu_etain: () => feuBalance(), feu_plaque: () => feuBalance(), feu_cafetiere: () => feuBalance(), feu_fil: () => feuBalance() }, pensee: { use: 'Peser le métal', look: 'Examiner la balance' } },
  },
  hs: {
    pince1: { n: 'la tenaille de gauche', p: [[345, 60], [440, 25], [515, 60], [500, 160], [525, 430], [480, 430], [430, 210], [350, 430], [300, 430], [390, 160]], look: tour('Une tenaille de quatre mètres, en bronze. Aucun homme n\'a pu s\'en servir. C\'était le but : on voulait que les visiteurs se demandent qui.', 'Phénicienne. Les Grecs ont dit que c\'était à Héphaïstos. Les Grecs disaient ça de tout ce qu\'ils trouvaient trop lourd.') },
    pince2: { n: 'la tenaille de droite', p: [[1560, 80], [1610, 30], [1640, 25], [1730, 70], [1690, 170], [1775, 430], [1720, 430], [1640, 215], [1590, 430], [1550, 430], [1610, 170]], look: 'Sa jumelle. Pietro y accroche sa veste.' },
    enclume: { n: 'l\'enclume', p: [[700, 410], [880, 375], [1160, 378], [1328, 405], [1300, 460], [1200, 480], [1250, 580], [805, 580], [890, 480], [800, 460]], look: tour('Une enclume de la taille d\'un autel, ou l\'inverse. Je me demande combien de religions ont commencé par un malentendu de ce genre.', 'Les spirales gravées sur les côtés tournent vers l\'intérieur. Comme une oreille.') },
    creuset: { n: 'le creuset', r: [940, 382, 160, 44], look: () => D(F.feu_souffle ? 'Il est passé du rouge au blanc. On sent la chaleur jusqu\'ici. La montagne souffle.' : 'Le trou, au milieu de l\'enclume. C\'est là qu\'on fond. Pour l\'instant, le fond est rouge sombre, à peine. Il manque du souffle.') },
    grecque: { n: 'la frise', r: [240, 440, 325, 45], look: 'Une grecque. Elle est plus ancienne que les Grecs, mais allez leur expliquer.' },
    temple: { n: 'la porte de feu', p: [[1210, 40], [1480, 20], [1510, 190], [1420, 235], [1310, 230], [1200, 200]], look: 'Un temple bâti au bord d\'une coulée. Elle passe par la porte. On ne chasse pas un volcan. On lui fait une entrée, et on espère qu\'il s\'essuiera les pieds.' },
    pont: { n: 'le vieux pont', p: [[500, 210], [700, 195], [1190, 220], [1180, 300], [1010, 330], [960, 270], [840, 245], [720, 300], [700, 380], [600, 330]], look: 'Un pont de basalte au-dessus de rien. Les blocs tiennent par leur propre poids. J\'ai vu des carrières reposer sur le même principe.' },
    coulee1: { n: 'la coulée de gauche', p: [[60, 690], [200, 650], [450, 640], [480, 560], [640, 530], [760, 495], [740, 540], [540, 600], [520, 650], [420, 668]], at: [655, 812, 'b'], look: 'De la lave en caniveau, bien tenue, bien rangée. Mille degrés. On dirait qu\'elle a l\'habitude du monde.', use: 'Je retire ma main. Je retire même l\'idée.' },
    coulee2: { n: 'la coulée de droite', p: [[1330, 500], [1420, 520], [1590, 580], [1640, 640], [1865, 660], [1865, 685], [1560, 660], [1520, 590], [1380, 550]], look: 'Elle avance d\'un pas par minute et fait la grimace. Il lui faudrait de l\'air.' },
    cascade: { n: 'la cascade de feu', r: [1225, 240, 150, 150], look: 'Une cascade, comme à la montagne. On évitera de pique-niquer au pied.' },
    degres: { n: 'les marches', p: [[770, 600], [1290, 600], [1360, 775], [715, 775]], look: 'Huit marches. Pietro les monte cent fois par jour, un creuset au bout des bras. À soixante-quatre ans. Je ne parlerai plus de mon dos aujourd\'hui.' },
    crypte: { n: 'l\'escalier de l\'église', p: [[0, 560], [60, 690], [110, 860], [60, 900], [0, 880]], at: [175, 858, 'l'], exit: 'feu_sentier', pensee: 'Remonter vers l\'église' },
    galerie: { n: 'la galerie du fond', p: [[1870, 600], [1920, 540], [1920, 850], [1830, 860], [1845, 780]], at: [1780, 832, 'r'], look: 'Une galerie s\'enfonce dans la montagne. Il devrait en venir du vent. Il n\'en vient rien.', exit: async () => { if (!F.feu_verrou) { await D('FON: Ça monte au conduit. Fermé par en haut, mort par en bas. Trois pas là-dedans et vous vous endormez. Passez par la crête.'); return; } if (!F.feu_aube) { await D('L\'air est encore mauvais. Il faut d\'abord ouvrir par le haut, sous la cabane.'); return; } return 'feu_conduit'; }, pensee: 'Prendre la galerie du conduit|Regarder au fond de la galerie' },
  },
});
async function feuPietro() {
  await tree('feu_fon', [
    { q: 'On m\'avait parlé d\'un artiste.', a: `*sfx metal
FON: Écoutez-moi ça. Un chaudron. Vous croyez que c'est facile ?
FON: Rater une cloche, ça prend dix minutes. Rater une cloche en ayant l'air d'avoir failli réussir, c'est une semaine.
Vous le faites exprès.
FON: L'homme à la montre vide m'a commandé une cloche. Il a mis un garde à ma porte et un autre sur mon toit. Je ne sais pas dire non à quelqu'un comme ça. Alors je dis oui, et je me trompe.` },
    { q: 'Je viens pour la treizième pièce du disque.', a: `FON: La petite du milieu. Ma famille en fond une par siècle, à peu près. Quand on a trop fait parler le disque, elle se fend.
FON: La dernière s'est fendue en 1866. Mon grand-père a refusé de recommencer. Il disait que le silence faisait du bien à tout le monde.
On la fond d'après quoi ?
FON: D'après une voix. Le reste, c'est du métal.
*set feu_origine` },
    { q: 'Quelqu\'un vous l\'a déjà demandée, avant Kessler ?', if: () => F.feu_origine, a: `*geste FON 7
FON: Un Anglais. En trente-deux. Des cheveux comme une explosion. Il avait une voix dans une boîte. Une petite fille.
FON: J'ai demandé : pourquoi elle ne vient pas elle-même ? Il n'a pas répondu. Alors j'ai compris, et j'ai dit non.
Pourquoi non ?
FON: Une cloche, ça sonne pour ceux qui restent. Lui, il voulait qu'elle lui réponde.
*wait 700
FON: Il est redescendu sans son chapeau. J'avais raison. Ça ne m'a jamais servi à rien.
*set feu_anglais` },
    { q: 'Fondeur de voix, c\'est un vrai métier ?', a: `FON: J'avais un cousin tisserand. Il tissait des airs, avec quatre notes, sur une quenouille. Un matin, on a trouvé le métier vide et un cygne dans la cour.
FON: Le bronze, c'est plus sûr.` },
    { q: 'Et si vous en fondiez une bonne ?', if: () => F.feu_origine && !F.feu_liste, a: () => feuListe() },
    { q: 'Où trouver du cuivre, sur cette île ?', if: () => F.feu_liste && !F.feu_alliage, keep: 1, a: 'FON: La mer en rend, les femmes en gardent, les radios en mangent. Ici, tout le cuivre a déjà servi à quelque chose. C\'est le meilleur.' },
    { q: 'Comment reconnaît-on l\'étain ?', if: () => F.feu_liste && !F.feu_alliage, a: `FON: Avec l'oreille. Pliez-le. Le plomb se tait. Le zinc casse. L'étain pleure.
Il pleure ?
FON: Un petit cri. Tous les métaux souffrent, monsieur. Lui, il le dit.
*set feu_pleure` },
    { q: 'Je crois que nous avons tout.', if: () => F.feu_liste && F.feu_alliage && F.feu_souffle && F.feu_voixok, keep: 1, a: () => feuCoulee() },
    { q: 'Je vous laisse travailler. Enfin, rater.', end: 1, s: 'Je vous laisse travailler.' },
  ]);
}
async function feuListe() {
  F.feu_liste = 1; F.feu_pleure0 = 1; await D(`FON: Pourquoi je ferais ça ?
Parce que Kessler veut faire crier ce disque. Et que celui qui tient la cloche peut le faire taire.
*geste FON 7
*wait 500
FON: Mon grand-père disait la même chose. Il ne savait pas lire, pourtant.
FON: Bon. Il me faut trois choses.
FON: Du métal. Quarante onces. Quatre parts de cuivre pour une part d'étain. Moins d'étain, elle bourdonne. Plus d'étain, elle casse au premier chagrin.
FON: Du souffle. Mon feu, c'est la montagne qui l'attise, par le conduit. Un homme en gris a vissé un couvercle dessus, là-haut, sous la cabane. Et il s'est assis sur le couvercle.
FON: Et une voix.
Laquelle ?
FON: Une que quelqu'un attend.
*wait 600`);
  F.feu_valeici = 1; ROOMS.feu_forge.actors.val.parti = 1; await D(`VAL: J'en ai une.
*face l
*entre VAL 330 884 r crypte
Vale est debout au bas de l'escalier. Il fait noir comme dans un four, il y a trois tournants, et il n'a pas demandé son chemin.
*vers VAL 700 885`); const v = ROOMS.feu_forge.actors.val; if (G.tmpActors._VAL) rentre('VAL', G.tmpActors._VAL, v);
  await D(`FON: Vous n'avez pas remis de chapeau.
VAL: Je n'ai pas retrouvé le même.
*wait 700
FON: La petite n'est pas avec vous.
VAL: Non.
FON: Non.
*wait 900
Professeur. Rose...
VAL: Un matin de 1931, à six heures vingt. C'est la dernière fois que quelqu'un m'a donné l'heure exacte.
*wait 600
VAL: Il y a une difficulté, Jones. Cette voix, je l'ai promise.
À qui ?
VAL: À monsieur Kessler.
FON: Je savais bien que je ratais pour quelque chose.
VAL: Elle a joué à côté du disque tout un été, à Mozia, pendant que je mesurais les alvéoles. Des journées entières. Il a tout gardé. Et il ne rend qu'une phrase, parce que la cloche manque.
VAL: Kessler m'a dit : donnez-moi sa voix pour la cloche, et je vous laisserai écouter le reste.
Et vous l'avez cru.
VAL: Non. J'ai accepté. Ça n'a aucun rapport.
*pts feu_liste 15`);
}
async function feuValeForge() {
  if (F.feu_voixok) return D(pick1(['VAL: Je n\'ai pas changé d\'avis. Dépêchez-vous.', 'VAL: Vous savez ce qui est étrange ? La serviette est exactement aussi lourde.', 'VAL: Il fait bon, ici. J\'avais toujours froid aux mains, dans mon laboratoire.']));
  await tree('feu_valf', [
    { q: 'Qu\'est-ce qu\'on entend, sur ce cylindre ?', a: `VAL: Quatre minutes. Elle parle au bout de deux. Le reste, c'est son crayon.
Son crayon ?
VAL: Elle dessinait. Le papier était posé sur la table de l'appareil. On l'entend très bien. Elle appuie beaucoup.
*wait 400
VAL: Elle demande quand on rentre.
Je sais. Toute une lagune me l'a demandé.
VAL: Le disque n'a que la question. Sur la cire, il y a ma réponse.
*wait 500
Laquelle ?
VAL: « Une minute. »
Et après ?
VAL: Après, j'ai travaillé deux heures.` },
    { q: 'Donnez-le à Pietro.', if: () => !F.feu_refus, a: `FON: Attendez. Dites-lui d'abord ce que j'en fais.
FON: La cire, c'est le moule. Je l'enferme dans l'argile, je chauffe, elle fond, elle s'en va. Le bronze prend sa place. Tous les sillons, tous les creux.
VAL: Il n'y aurait plus de cylindre.
FON: Plus de cylindre.
*geste VAL 6
VAL: Alors non.
*set feu_refus` },
    { q: 'On pourrait en faire une copie avant.', if: () => F.feu_refus, a: `VAL: J'en ai fait deux cents. C'est comme ça que j'ai inventé tout ce que vous me reprochez.
VAL: Elles disent toutes la phrase. Il n'y en a pas une qui ait envie de rentrer.` },
    { q: 'Je vous le rendrai intact.', if: () => F.feu_refus, a: `FON: Ne mentez pas à un homme qui écoute pour vivre.
Il a raison. Pardon.
VAL: Ce n'est rien. Vous mentez très mal, Jones. C'est reposant.` },
    { q: 'Vous ne l\'écoutez plus, n\'est-ce pas ?', if: () => F.feu_refus && F.feu_usure, a: () => feuDon() },
    { q: 'Je reviendrai.', end: 1 },
  ]);
}
async function feuDon() {
  music('emotion'); await D(`*wait 700
VAL: Qui vous l'a dit ?
La cire s'use.
VAL: Un peu à chaque fois. On ne voit rien. Au début, elle disait « Papa ». Maintenant, il n'y a presque plus le premier « p ».
*wait 600
VAL: Il en reste pour une fois. Peut-être deux. Alors je ne l'écoute plus. Je transporte une boîte.
FON: Une cloche, ça s'use aussi.
VAL: En combien de temps ?
FON: Trois cents ans.
*wait 900
Vale regarde la serviette. Il défait la boucle. Il s'y reprend à deux fois.
VAL: Prenez-le, vous. Moi, je n'y arriverai pas.
*give feu_cire
*set feu_voixok
*pts feu_voix 20`);
  if (F.feu_alliage && F.feu_souffle) await D('FON: J\'ai le métal, j\'ai le feu. Quand vous voudrez.');
}
async function feuBalance() {
  if (F.feu_alliage) return D('Quarante onces, pas une miette de plus. On n\'y touche plus.');
  if (!F.feu_liste) return D('FON: On ne pèse pas pour s\'amuser. On pèse quand on sait pourquoi.');
  const L = [['feu_plaque', 'une plaque du ponton'], ['feu_cafetiere', 'une cafetière'], ['feu_fil', 'une antenne'], ['feu_etain', 'l\'étain']], M = L.filter(q => !has(q[0]));
  if (M.length === 4) return D('FON: Et vous voulez peser quoi ? L\'intention ?');
  if (M.length) return D(`Je pose ce que j'ai. L'aiguille bouge à peine.
FON: ${has('feu_etain') ? 'L\'étain y est. Il manque du cuivre.' : 'Pas d\'étain ? Alors ce n\'est pas une cloche, c\'est une casserole.'}
FON: Cherchez encore. Il y en a ${M.length === 1 ? 'un morceau' : 'plusieurs morceaux'} qui vous ${M.length === 1 ? 'attend' : 'attendent'}, dans cette île.`);
  if (!F.feu_huit) await D(`*sfx metal
FON: L'étain d'abord. C'est lui qui commande.
Huit onces.
FON: Et combien de cuivre pour lui tenir compagnie ?`);
  F.feu_huit = 1; const i = await choose(['Seize onces.', 'Vingt-quatre onces.', 'Trente-deux onces.', 'Quarante onces.']);
  if (i !== 2) return D(['FON: Deux pour un ? Elle se briserait si vous éternuez. J\'ai dit : quatre parts pour une.', 'FON: Trois pour un. C\'est ce qu\'on met dans les miroirs. Vous voulez vous coiffer ? Quatre parts pour une.', '', 'FON: Quarante, c\'est le total. L\'étain compris. Recommencez, avec les doigts s\'il le faut.'][i]);
  await D('Quatre fois huit.\nFON: Trente-deux. Je vous prête ma tirelire : des gros sous, des clous de barque, un anneau de harnais. Ne mettez que ce qu\'il faut.');
  const ok = await essai('balance', { titre: 'Trente-deux onces de cuivre', aide: 'Posez le cuivre sur le plateau de droite, jusqu\'à l\'équilibre exact.', cible: 32, objet: '4 × 8', poids: [{ nom: 'cafetière', p: 13 }, { nom: 'gros sous', p: 6 }, { nom: 'plaque', p: 11 }, { nom: 'clous', p: 4 }, { nom: 'antenne', p: 5 }, { nom: 'anneau', p: 3 }] });
  if (!ok) return D('FON: Prenez votre temps. Le cuivre a attendu trois mille ans.');
  F.feu_alliage = 1; gagne('feu_alliage', 15); await D(`*lose feu_plaque feu_cafetiere feu_fil feu_etain
*sfx metal
FON: Un ponton, une cafetière, une antenne, un anneau de mule. Et l'orgue du curé.
C'est un drôle de mélange.
FON: C'est l'île, monsieur. ${F.feu_souffle ? 'Il ne manque plus que la voix.' : 'Maintenant, il me faut du souffle.'}`);
}

/* ================= LA CRÊTE ================= */
R('feu_crete', {
  ch: 13, bgs: ['pr_combine', 'pr_combine_doigts', 'pr_feu_guetsans'], name: 'La crête', bg: 'bg_feu_crete', amb: 'lave', music: () => F.feu_verrou ? 'mystere' : 'danger', sc: [720, 300, 1000, 480],
  walk: [[60, 738], [230, 728], [460, 708], [800, 708], [1100, 714], [1500, 702], [1720, 692], [1790, 725], [1890, 742], [1900, 800], [1765, 855], [1710, 925], [1690, 995], [1600, 1038], [435, 1045], [375, 1000], [235, 975], [190, 915], [120, 878], [60, 868]],
  obs: [pave(760, 768, 910, 790)],
  fg: [{ z: 2000, p: [[0, 885], [85, 873], [140, 920], [200, 960], [217, 1000], [300, 978], [350, 1000], [392, 1050], [470, 1060], [500, 1080], [0, 1080]] }, { z: 2000, p: [[1520, 1080], [1600, 1018], [1700, 1000], [1732, 920], [1800, 860], [1920, 808], [1920, 1080]] }],
  entry: { def: [1700, 780, 'l'], feu_sentier: [1700, 780, 'l'], feu_conduit: [330, 760, 'r'] },
  async first() {
    await D(`*walk 1250 800 l
Trois cratères, une pluie de pierres, une cabane. Et un homme en gris qui tourne le dos au plus beau spectacle de la Méditerranée.
*gros 620 640 1.7
*wait 300
*sfx declic
*eclat 462 540
N: Il tient un appareil photo à bout de bras, l'objectif tourné vers lui. Derrière, la montagne explose. Il sourit au petit trou.`);
  },
  async enter() { F.feu_nuit = 1; if (F.feu_verrou && !F.feu_tel) { F.feu_tel = 1; await feuTelephone(); } },
  actors: { gue: { c: 'SBI', x: 560, y: 795, flip: true, manies: [], pose: 2, parle: [2], if: () => !F.feu_verrou, talk: () => feuGuetteur(), use: () => D(voie('action') ? 'De face ? Il me verrait venir depuis le tournant. En revanche, il ne regarde jamais derrière.' : 'Il a une cabane, un téléphone et vingt ans de moins. Il faut qu\'il parte de lui-même.'), look: tour('Le guetteur. Il a posé son casque d\'écoute sur la montagne et son dos contre le paysage.', 'Il a déjà pris quarante photographies. Toutes de lui. Sur certaines, avec de la chance, on verra un volcan.'), pensee: { talk: 'Aborder le guetteur > Reparler au guetteur', use: 'Le déloger moi-même', look: 'L\'observer de loin' }, on: { fouet: 'Il est assis à côté d\'un téléphone. Au premier claquement, il décroche.', feu_cafe: 'SBI: Du café ? Ce n\'est pas prévu à cette altitude.', '*': 'SBI: Pas de cadeaux. J\'ai un inventaire.' } } },
  props: {
    appareil: { get img() { return feuMain()[2]; }, get x() { return feuMain()[0]; }, get y() { return feuMain()[1] + 13; }, h: 35, z: 796, ombre: 0, if: () => feuMain()[3] },
    machine: { get img() { return auTel('machine') ? 'pr_feu_guetsans' : 'pr_feu_guet'; }, fil: [74, 34], x: 835, y: 788, h: 112, n: 'la machine du guetteur', at: [835, 826, 'b'], look: () => D(F.feu_verrou ? 'Le disque tourne à vide. Il a enregistré trois semaines de boum, et sans doute moi.' : 'Un graveur de disques, un micro, un téléphone de campagne. Il enregistre la montagne. À côté, un cahier : « 21 h 14 : boum. 21 h 31 : boum. »'), use: () => D(F.feu_verrou ? 'Je soulève l\'aiguille. La montagne a droit à un peu d\'intimité.' : 'SBI: Halt! C\'est du matériel de précision. Il note tout.'), pensee: { use: 'Toucher à la machine', look: 'Lire le cahier du guetteur' } },
  },
  hs: {
    porte: { n: 'la cabane', p: [[205, 640], [205, 325], [385, 350], [385, 620], [445, 655], [440, 690], [215, 712]], at: [330, 748, 'b'], look: () => D(F.feu_verrou ? 'La cabane est vide. Au fond, un couvercle de fonte, avec une poignée.' : 'Une seule pièce, sans toit au fond. Il y a un trou dans le sol et un couvercle dessus. C\'est par là que la montagne respirait.'), exit: async () => { if (!F.feu_verrou) { await D(F.feu_liste ? `SBI: C'est mon couvercle.
Je voulais juste le voir.
SBI: Vous l'avez vu.` : 'SBI: Halt. C\'est fermé.\nQu\'est-ce qu\'il y a dedans ?\nSBI: Un couvercle. C\'est fermé parce qu\'il y a un couvercle.'); return; } await feuCouvercle(); return 'feu_conduit'; }, son: 0, pensee: 'Entrer dans la cabane|Regarder dans la cabane' },
    fenetre: { n: 'la fenêtre de la cabane', r: [450, 395, 75, 100], look: 'Pas de vitre. Une poutre au-dessus, solide. Je remarque toujours les poutres. C\'est comme ça que d\'autres regardent les restaurants.' },
    toit: { n: 'le toit de lauzes', p: [[105, 260], [180, 175], [380, 155], [590, 365], [570, 375], [370, 200], [150, 280]], look: 'Des dalles de lave. Il y a des trous. Le voisin d\'en face jette ses cailloux n\'importe où.' },
    bombes: { n: 'les bombes de lave', p: [[800, 180], [870, 90], [1100, 20], [1100, 60], [990, 200]], look: tour('Des pierres rouges, qui montent, qui hésitent, et qui retombent. On a le temps de les voir venir. C\'est leur côté courtois.', 'Une vient de tomber à dix mètres. Le guetteur a noté l\'heure.') },
    volcan: { n: 'le cratère du fond', p: [[1100, 340], [1280, 205], [1430, 200], [1600, 320], [1500, 360], [1250, 370]], look: 'Il crache par saccades, entre deux hoquets. Il lui faudrait une bonne inspiration. Quelqu\'un est assis dessus.' },
    events: { n: 'les évents', p: [[590, 460], [700, 380], [780, 440], [1190, 450], [1100, 480], [700, 490]], look: 'De la vapeur jaune. Ça sent l\'œuf, l\'allumette et la fin du monde. Dans cet ordre.' },
    lac: { n: 'le lac de lave', p: [[930, 570], [1010, 555], [1300, 590], [1290, 615], [1010, 612]], look: 'Un lac. Il fait des vagues, très lentement. Je me suis juré, un jour, de ne plus jamais me pencher au-dessus d\'une chose pareille.' },
    coulee: { n: 'le flanc de la coulée', p: [[600, 560], [700, 565], [780, 650], [860, 632], [1100, 660], [1360, 640], [1440, 560], [1480, 640], [1180, 700], [780, 700]], at: [1120, 728, 'b'], look: () => D(F.feu_verrou ? 'Personne n\'y passe. À raison.' : 'On pourrait contourner la cabane par là. Il n\'y a pas de garde, pas de barrière, pas d\'écriteau. Seulement des pierres rouges qui tombent du ciel.'), use: () => feuAction(), pensee: { use: 'Contourner la cabane par la coulée', look: 'Étudier le flanc de la coulée' } },
    bord: { n: 'le bord du gouffre', p: [[1180, 700], [1260, 665], [1500, 665], [1700, 590], [1760, 530], [1780, 560], [1650, 650], [1480, 690]], look: 'Une bordure de rochers, à hauteur de tibia. Le strict nécessaire pour trébucher.' },
    fumee: { n: 'la fumée', r: [1130, 0, 720, 130], look: 'Elle est rouge par-dessous et noire par-dessus. Comme certains journaux.' },
    aiguille: { n: 'l\'aiguille de lave', p: [[1380, 620], [1500, 495], [1600, 490], [1780, 540], [1560, 640]], look: 'De la lave dressée, fendue de haut en bas. Le vent y siffle deux notes. Il y a trois mille ans, quelqu\'un a dû l\'entendre et demander la suite.' },
    lacets: { n: 'le chemin de l\'église', p: [[1640, 470], [1800, 420], [1780, 480], [1860, 560], [1840, 640], [1760, 700], [1540, 690], [1780, 580]], at: [1780, 748, 'r'], exit: 'feu_sentier', pensee: 'Redescendre vers l\'église' },
  },
});
/* l'appareil photo du guetteur, dans sa main ouverte (pose 2), l'objectif tourné vers lui : [x, y, image, visible] */
function feuMain() { const a = ROOMS.feu_crete.actors.gue, h = depthH(a.y, ROOMS.feu_crete) * 1.01, s = (a.fixe || Math.abs(G.hero.x - a.x) >= 520 ? a.flip : G.hero.x < a.x) ? -1 : 1, g = GESTE.SBI; return [a.x + s * .262 * h, a.y - .765 * h, s < 0 ? 'pr_feu_appareil_d' : 'pr_feu_appareil_g', vis(a) && !a.va && !a.ko && !(g && g.t > G.time)]; }
async function feuGuetteur() {
  await tree('feu_gue', [
    { q: 'Je suis touriste.', a: 'SBI: Vous avez de la chance. Moi, je suis en poste. On a la même vue, mais je dois la remplir en trois exemplaires.' },
    { q: 'Vous photographiez le volcan ?', a: `SBI: Moi. Le volcan, il est derrière.
Vous pourriez vous retourner.
SBI: Pour quoi faire ? On me verrait de dos.` },
    { q: 'Qu\'est-ce que vous enregistrez ?', a: `SBI: La montagne. Monsieur Kessler veut savoir ce qu'elle dit. Trois semaines. Elle dit boum.
SBI: Une fois, elle a dit boum boum. J'ai téléphoné. Il a répondu : « Continuez. »` },
    { q: 'Comment est-il, au téléphone, votre patron ?', a: `SBI: Correct. Il ne dit jamais bonjour. Il dit : « C'est l'heure. »
L'heure de quoi ?
SBI: Il donne une heure. Ce n'est jamais la bonne. Hier, à minuit, il a dit : « Il est treize heures. » Je n'ai pas discuté.
SBI: Puis il donne l'ordre. Et à la fin il dit : « Je vous remercie d'avance. » Très poliment. Après, j'ai froid jusqu'au matin.
*set feu_style` },
    { q: 'Vous ne quittez jamais votre couvercle ?', a: `SBI: Si monsieur Kessler l'ordonne, au téléphone, de sa voix. Autrement, jamais.
Et si le téléphone tombe en panne ?
SBI: Ligne muette : je descends faire mon rapport à pied. C'est le règlement, page neuf. Ça n'arrive pas. C'est du matériel allemand.
*set feu_reglement` },
    { q: 'Et derrière la cabane, qu\'est-ce qu\'il y a ?', a: `SBI: Rien. Des pierres chaudes qui tombent. Je ne regarde jamais derrière. Personne ne vient de là.
*set feu_derriere` },
    { q: 'Bonne nuit.', end: 1 },
  ]);
}
/* ----- verrou de la crête : l'action ----- */
async function feuAction() {
  if (F.feu_verrou) return D('J\'ai trouvé une façon plus simple d\'entrer. C\'est rare. J\'en profite.');
  if (!F.feu_liste) return D('Je cours assez souvent au milieu des pierres qui tombent. J\'aime bien avoir une raison.');
  if (!voie('action')) return D('Courir au milieu des bombes de lave ? Il y a des jours pour ça. Ce soir, je voudrais essayer de réfléchir.');
  if (!F.feu_course0) { F.feu_course0 = 1; await D(`Il surveille le chemin. Il surveille sa porte. Il ne surveille pas le volcan, parce que personne n'est assez bête pour arriver du volcan.
*wait 400
Bon.`); }
  if (!await essai('course', { titre: 'Du côté où personne ne passe', theme: 'lave', fond: 'bg_course_stromboli', duree: 24, graine: 6, vitesse: 1 })) return D('*sfx eboulis\n*shake 14\nUne pierre grosse comme un piano m\'a doublé, puis elle s\'est assise devant moi. J\'ai pris ça pour un conseil.\nLe guetteur a noté : « 22 h 04 : boum. » Il ne s\'est pas retourné. Je peux recommencer.');
  const gue = ROOMS.feu_crete.actors.gue; tourne(gue, 'l');   // il se photographie : il tourne le dos au volcan, et à Indy
  await D(`*noir
*place 742 722 l
*sfx eboulis
*jour
J'ai les semelles qui fument et un trou dans la manche. Mais je suis derrière la cabane, et lui devant.
La fenêtre n'a pas de vitre. Elle a une poutre.
*pose fouet
*wait 260
*pose fouet3
*wait 330
*sfx fouet
*wait 200`); await feuElan(655, 792, 560); await D(`*sfx coup
*shake 12
*geste SBI 5
*vers SBI 480 790
*geste SBI 5
N: Il existe une manière polie d'entrer par une fenêtre. Je ne l'ai jamais apprise.`); tourne(gue, null); await D(`SBI: Halt! Vous étiez dans le cadre !
Il venait d'appuyer. Il a lâché son règlement, son crayon et son casque. Pas l'appareil. Un professionnel.
SBI: Quarante et unième photographie. Fichue. Avec vos pieds dedans.
*geste SBI 6
*walk 1075 732 l
*vers SBI 935 740
*geste SBI 7
*wait 250
*sfx coup
*shake 8
*pose shock
*wait 350
*geste SBI 6
Il frappe comme il écrit : fort, et toujours au même endroit. À la troisième fois, je ne suis plus à cet endroit.
*walk 985 842 r
*geste SBI 7
*vers SBI 1150 712
*sfx bois
*geste SBI 5
SBI: Oh.
*chute SBI 698
*sfx eboulis
*poussiere 1150 700
Derrière moi, il y avait le bord. Derrière le bord, il y a la pente.
N: Les gens d'ici l'appellent la Sciara del Fuoco. Du sable noir, de la crête à la mer. Trop raide pour marcher, trop doux pour mourir. Il descend assis.
SBI: Das ist nicht im Reglement!
*wait 800
Il en a pour la nuit à remonter. Dans la cendre, on fait trois pas en avant et on en rend deux.
*sfx declic
*eclat 1236 652
Tout en bas, un éclair blanc.
*wait 400
Il s'est photographié.
*face l`); F.feu_verrou = 'action'; gagne('feu_verrou', 20); music('mystere'); await feuTelephone(); F.feu_tel = 1;
}
/* il se balance au bout du fouet, du rocher jusqu'au dos du guetteur */
async function feuElan(x, y, ms) {
  const h = G.hero, x0 = h.x, y0 = h.y, t0 = G.time; if (presse()) { h.x = x; h.y = y; return; } h.pose = 'balance2';
  await new Promise(r => { G._abort = r; (function f() { const u = Math.min(1, (G.time - t0) * 1000 / ms), e = u * u; h.x = x0 + (x - x0) * e; h.y = y0 + (y - y0) * e; if (u < 1 && !presse()) requestAnimationFrame(f); else r(); })(); }); h.x = x; h.y = y; h.pose = null;
}
async function feuTelephone() {
  F.feu_tel = 1; await D('*wait 500\n*sfx tic\n*sfx tic\nLe téléphone de campagne sonne. Devant une cabane vide, au bord d\'un volcan. C\'est forcément pour moi.');
  if (await choose(['Décrocher.', 'Laisser sonner.'])) return D('Il sonne treize fois. Puis il s\'arrête, comme quelqu\'un qui a eu sa réponse.\nEt j\'ai froid quand même.\n*set feu_silencek');
  await D(`*walk 1000 802 l
*pose crouch
*wait 450
*sfx declic
*decroche machine
KES: C'est l'heure, docteur Jones.
On m'avait prévenu que vous ne disiez jamais bonjour.
KES: Il est treize heures.
Il est onze heures du soir.
KES: Pour vous.
*wait 400`);
  await D(parVoie({
    ruse: `KES: Mon guetteur attend sagement dans une grotte. Il dit que je le lui ai demandé.
Vous avez été très poli.
KES: Et ma voix, comment était-elle ?
Ressemblante. Il l'a reconnue tout de suite. C'est tout le défaut de votre commerce.`,
    equipe: `KES: Mon guetteur nage derrière ma vedette. Il paraît qu'elle est partie toute seule, en criant avec un accent de Marsala.
J'ai des amis. C'est du matériel que vous n'avez pas au catalogue.
KES: Nous l'avons eu. Il se vendait mal.`,
    action: `KES: Mon guetteur vient d'arriver au bas de la montagne. Assis.
Il est vivant ?
KES: Il est enchanté. Il a une photographie.
J'espère qu'on voit le volcan.`,
  }));
  await D(`KES: Pietro a raté vingt cloches pour moi. Il n'en ratera pas pour vous. Personne ne sait rien vous refuser, docteur, c'est très agaçant.
KES: Voilà pourquoi j'ai fait sauter le ponton, et non la barque.
Vous avez besoin que je réussisse.
KES: Cela doit vous changer. Je vous remercie d'avance.
*sfx declic
*raccroche
*wait 300
Il a raccroché. Le guetteur avait raison sur un point. On a froid.
*pts feu_tel 5`);
}
async function feuCouvercle() {
  if (F.feu_aube) return; await D('*sfx pas\n*noir'); F.feu_aube = 1; await D(`*sfx metal
Vingt-quatre écrous. Kessler n'a pas fermé un conduit, il a scellé une tombe.
*wait 400
N: L'un après l'autre. Au vingt-troisième, je me suis aperçu qu'il faisait jour.
*sfx vapeur
*shake 10
Le couvercle bascule. Dessous, il y a un puits, des échelons de bronze, et la montagne qui prend sa première gorgée d'air depuis trois semaines.`);
}

/* ================= LE CONDUIT ================= */
R('feu_conduit', {
  ch: 13, name: 'L\'orgue de pierre', bg: 'bg_feu_conduit', amb: 'grotte', music: 'crypte', sc: [815, 425, 1000, 565],
  walk: [[60, 818], [480, 815], [1050, 815], [1640, 818], [1900, 818], [1888, 868], [1742, 938], [1690, 1000], [1615, 1048], [285, 1048], [245, 968], [165, 918], [60, 878]],
  obs: [pave(745, 826, 985, 850)],
  fg: [{ z: 2000, p: [[0, 820], [30, 880], [130, 895], [162, 960], [232, 968], [256, 1020], [278, 1080], [0, 1080]] }, { z: 2000, p: [[1620, 1080], [1680, 1010], [1700, 952], [1762, 930], [1890, 872], [1920, 820], [1920, 1080]] }],
  entry: { def: [1130, 850, 'l'], feu_crete: [1130, 850, 'l'], feu_forge: [1800, 850, 'l'] },
  first: `Des échelons de bronze, scellés avant la fondation de Rome. Ils ne bougent pas. J'ai connu des échelles de bibliothèque qui m'ont fait plus peur.
*wait 300
Deux galeries, des murs couverts de signes, un puits de lumière. On dirait l'intérieur d'une flûte.
*sfx vent
Et la flûte est bouchée.`,
  props: {
    registres: { img: 'pr_feu_registres', x: 865, y: 850, h: 150, n: 'les registres de pierre', at: [865, 888, 'b'], look: () => D(F.feu_souffle ? 'Les trois tirettes sont en place. La pierre vibre sous la paume, comme le flanc d\'un cheval.' : 'Trois tirettes de basalte, comme sur un orgue. Chacune fait tourner des conduits dans la roche. L\'air entre du côté de la mer. Il se perd en route.'), use: () => feuOrgue(), pensee: { use: 'Manœuvrer les registres de pierre', look: 'Comprendre les registres' } },
  },
  hs: {
    puits: { n: 'le puits de lumière', p: [[1010, 80], [1160, 10], [1340, 20], [1390, 100], [1350, 250], [1280, 300], [1160, 330], [1040, 260]], look: 'Vingt mètres de roche, et un rond de ciel bleu. J\'ai passé la nuit à dévisser un couvercle. Le matin, lui, est venu gratuitement.' },
    echelons: { n: 'les échelons de bronze', p: [[1185, 185], [1290, 185], [1240, 480], [1215, 690], [1195, 770], [1060, 770], [1100, 590], [1150, 380]], at: [1130, 842, 'b'], look: 'Neuf échelons. Le vert-de-gris s\'arrête là où on pose les mains. Pietro monte encore par ici, quand on ne visse pas de couvercle.', exit: async () => { await D('Remonter ? J\'ai vu ce qu\'il y a là-haut. Ça jette des pierres.'); }, son: 0, pensee: 'Remonter par les échelons|Examiner les échelons' },
    rayon: { n: 'le rayon de soleil', p: [[760, 370], [940, 200], [1000, 240], [830, 400]], look: 'Il tombe pile sur la montagne gravée. Une heure par jour, j\'imagine. Ces gens construisaient des pendules qu\'on ne pouvait pas voler.' },
    soleilg: { n: 'le soleil gravé', p: [[400, 280], [560, 170], [740, 210], [740, 270], [670, 330], [540, 330]], look: 'Un soleil qui se couche derrière une montagne. Ou qui se lève. Ou qui sort de dedans, ce qui expliquerait bien des choses.' },
    monts: { n: 'les trois montagnes', p: [[320, 355], [520, 320], [700, 320], [830, 390], [920, 470], [700, 440], [520, 410]], look: tour('Trois montagnes, trois tailles. La petite a les pieds dans l\'eau : Mozia. La moyenne fume : nous y sommes. La grande...', 'La grande porte une marque près du sommet. Un rond, et quatre petits signes autour. Un bouton de culotte ? Une horloge à quatre heures ? Je note. Je n\'y comprends rien, mais je note.\n*set feu_orteils') },
    vagues: { n: 'le grand fleuve', p: [[450, 440], [640, 450], [720, 520], [900, 520], [960, 550], [900, 575], [700, 560], [640, 480], [480, 480]], look: () => D(F.feu_souffle ? 'Je le lis mieux, maintenant. C\'est le chemin de l\'air : de la mer à la montagne, avec deux détours.' : 'Un fleuve à deux rives qui passe sous les montagnes. Il n\'y a pas de fleuve à Stromboli. Alors ce n\'est pas de l\'eau.') },
    arcs: { n: 'les trois arcs', r: [570, 600, 220, 115], look: 'Trois arcs, l\'un dans l\'autre. Un arc-en-ciel, dirait un touriste. Une oreille, dirait Vale. Un écho, dirait la montagne, si on lui laissait placer un mot.' },
    spirale: { n: 'la spirale', r: [1515, 225, 220, 130], at: [1560, 850, 'b'], look: 'La même spirale que sur l\'enclume. Dessous, la roche est creusée d\'une petite niche, à hauteur de genou.', take: async () => { if (await trouve('obsidienne')) await D('*pose mur_bas\nUne lame d\'obsidienne, noire, fine comme une feuille. Elle vient de Lipari. On l\'a posée là en offrande, il y a six mille ans.\nLes premiers visiteurs de cet endroit n\'avaient pas de bronze. Ils sont venus quand même. Pour écouter.'); else await D('La niche est vide. Je n\'ai rien à offrir en échange, à part ma discrétion.'); }, pensee: { take: 'Fouiller la niche sous la spirale > Refouiller la niche', look: 'Regarder la spirale' } },
    monts2: { n: 'les deux pics', p: [[1300, 495], [1440, 385], [1500, 430], [1560, 375], [1650, 415], [1530, 470]], look: 'Deux pics, dessinés par une autre main, plus pressée. L\'apprenti. Il y a toujours un apprenti.' },
    vagues2: { n: 'les petites vagues', p: [[1310, 600], [1390, 580], [1450, 535], [1530, 530], [1530, 570], [1430, 610], [1320, 640]], look: 'De l\'eau qui monte vers la montagne. Ou du vent. À cette époque, on n\'avait qu\'un mot pour les deux, et on s\'en portait bien.' },
    veine: { n: 'la veine rouge', p: [[840, 760], [860, 680], [960, 600], [1010, 590], [960, 690], [890, 750]], look: 'Du fer dans la lave. Ou de la lave dans la lave. Elle est tiède, comme un mur mitoyen.' },
    dalle: { n: 'la dalle rouge', p: [[170, 920], [420, 918], [545, 940], [400, 995], [190, 965]], look: tour('Plus rouge que les autres. Je pose le pied dessus avec beaucoup de respect.', 'Rien. Je crois que cet endroit n\'est pas piégé. C\'est très déstabilisant.') },
    mer: { n: 'la galerie de la mer', p: [[20, 770], [30, 560], [180, 410], [330, 440], [450, 600], [430, 720], [330, 790]], at: [330, 838, 'l'], look: 'Elle descend jusqu\'à l\'eau. Il en vient une odeur de sel, et une autre, plus discrète, d\'essence.', use: () => D('*sfx pas\nCent marches, puis une grotte marine. Une vedette grise est amarrée là, bien propre, sans personne à bord.\nSans clé non plus. J\'ai cherché. Kessler ne laisse rien traîner, sauf des gens.\nJe remonte. Je sais maintenant par où ils partiront.\n*set feu_grotte'), geste: 0, pensee: { use: 'Descendre jusqu\'à l\'eau', look: 'Sentir l\'air de la galerie' } },
    forge: { n: 'la galerie de la forge', p: [[1720, 760], [1720, 640], [1790, 580], [1880, 590], [1905, 740], [1900, 800]], at: [1840, 842, 'r'], exit: 'feu_forge', look: 'De la lumière chaude, et un marteau, au loin. La forge est au bout.', pensee: 'Descendre à la forge|Écouter le marteau' },
  },
});
async function feuOrgue() {
  if (F.feu_souffle) return D('L\'air passe. Je n\'y touche plus. J\'ai appris à ne pas améliorer ce qui respire.');
  const ok = await essai('tuyaux', { titre: 'Les registres de pierre', aide: 'Clic : tourner un conduit. Menez l\'air de la mer, à gauche, jusqu\'à la forge, à droite.', nx: 8, ny: 4, graine: 5, couleur: '#bfeee0', son: 'souffle' });
  if (!ok) return D('Un gargouillis, quelque part dans la roche. L\'air a pris le mauvais couloir et il s\'est assis.');
  F.feu_souffle = 1; gagne('feu_souffle', 15); await D(`*sfx pierre
*wait 300
*sfx souffle
*shake 8
Ça vient de loin. Du fond de la mer, on dirait. Le vent entre par la galerie verte, passe derrière les murs, tourne deux fois sous mes pieds.
N: Et la montagne chante. Une seule note, si basse qu'on l'entend d'abord avec les côtes.
*wait 600
*sfx feu
Au bout de l'autre galerie, la lumière passe du rouge au blanc.
FON: Ah !
On l'entend d'ici.`);
}

/* ================= LA COULÉE ================= */
async function feuCoulee() {
  if (F.feu_fini) return; const M = [!F.feu_alliage && 'le métal', !F.feu_souffle && 'le souffle', !F.feu_voixok && 'la voix'].filter(Boolean);
  if (!F.feu_liste) return D('FON: On ne touche pas au moule. Il attend quelqu\'un.');
  if (M.length) return D(`FON: Il manque ${M.length === 3 ? 'tout' : M.join(' et ')}. Une cloche, ça ne se coule pas à moitié. C'est comme sauter un ravin.`);
  if (!F.feu_ecoute) {
    music('emotion'); F.feu_ecoute = 1; ROOMS.feu_forge.actors.lei.parti = 1; await D(`FON: Tout y est. Fermez la porte.
Il n'y a pas de porte.
FON: C'est une façon de dire : taisez-vous.
*entre LEI 880 905 r crypte
*fond phono 0 1
*set feu_phono
*fond phono 1 300
*sfx bois
Leïla est descendue sans faire de bruit. Elle a apporté un petit phonographe. Personne ne le lui avait demandé.
LEI: L'aiguille est neuve. C'est la plus fine que j'aie.
VAL: Une fois. Pour régler le profil. J'ai les chiffres, mais les chiffres ne savent pas où elle respirait.
*wait 700
*sfx declic
N: Un grésillement. Puis un crayon sur du papier. Longtemps. Elle appuie beaucoup.
*wait 900
ENF: Papa, quand est-ce qu'on rentre ?
N: Et une voix d'homme, plus jeune de huit ans : « Une minute, ma chérie. »
*wait 700
N: Le crayon reprend.
*wait 900
FON: Je l'ai. Réglez, monsieur. Vite, pendant que c'est chaud.`);
  }
  const ok = await essai('ondes', { titre: 'Le profil de la cloche', aide: 'La voix de Rose, en orange. La cloche, en clair. Réglez le moule jusqu\'à ce que les deux tracés se confondent.', cible: [7, 8, 3], depart: [4, 5, 6], noms: ['Épaisseur', 'Hauteur', 'Évasement'] });
  if (!ok) return D('VAL: Presque. Elle est un peu plus... Non, ne la repassez pas. Je l\'ai encore dans l\'oreille. Recommençons.');
  gagne('feu_cloche', 25); await D(`VAL: Là. Ne bougez plus rien. Là.
FON: Donnez.
*lose feu_cire
*vers FON 1350 880
*geste FON 6
N: Pietro enferme le cylindre dans l'argile. Il chauffe. Par le petit canal, la cire s'en va, goutte à goutte. Vale la regarde partir jusqu'à la dernière.
*wait 900
Personne ne dit rien. Même le volcan saute son tour.
FON: Je coule.
*sfx feu
*sfx vapeur`);
  await art('cine_13b', `N: Un ponton, une cafetière, une antenne, l'orgue du curé. Et la place exacte d'un cylindre.
FON: Ne la touchez pas. En refroidissant, le bronze se serre. La première fois, il chante tout seul.
*wait 700
*sfx cloche
N: Une note. Claire, un peu enrouée. Elle aurait dû descendre, comme descendent toutes les cloches.
N: Elle monte.
FON: Quarante ans que je fonds. Elles descendent toutes. Celle-là pose une question.
VAL: Oui. Elle montait toujours, à la fin.
*wait 900
VAL: Tout de suite, ma chérie. On rentre tout de suite.
*wait 900
N: J'ai ôté mon chapeau. Je ne savais pas quoi faire d'autre de mes mains.`);
  await D(`FON: Elle est tiède. Vous pouvez la prendre.
*give cloche
*wait 500
VAL: Jones. Je voudrais vous demander une chose. Je sais que ce n'est pas raisonnable.
VAL: Laissez-la-moi une heure. Seul avec elle. Je ne la ferai pas sonner.`);
  const i = await choose(['« Prenez le temps qu\'il faut. »', '« Je suis désolé, professeur. Elle reste avec moi. »']); F.rose_veillee = i === 0 ? 1 : 0;
  if (i === 0) { await D(`*tend cloche VAL
*lose cloche
*wait 300
VAL: Merci. Vous êtes un très mauvais gardien. On ne vous le dit pas assez.
FON: Venez, vous deux. Je vais vous montrer comment on ne fait rien. J'ai trois semaines d'expérience.
*sort FON galerie
*sort LEI galerie
*walk 1780 832 r
*noir
*sfx pas
*wait 400`); G.hero.cache = 1; await D(`*jour
N: Nous nous sommes assis dans la galerie. Par le conduit, on entend tout. Il lui racontait 1932. Puis 1933. Les élèves, les ennuis de voisinage, un chat.
LEI: On devrait s'éloigner.
N: Nous nous sommes éloignés. Il en était à 1935.
*wait 500
*noir`); G.hero.cache = 0; }
  else await D(`*wait 700
VAL: Bien sûr. C'est ce que je ferais à votre place.
VAL: C'est même ce que j'ai fait à la mienne. J'ai toujours eu une bonne raison de dire « plus tard ».
N: Il a essuyé ses lunettes. Il les a remises. Il n'a plus regardé ma sacoche une seule fois, et j'ai fini par trouver ça plus lourd que la cloche.`);
  await D(`*noir
*wait 500
N: Pietro rangeait ses outils. Leïla dormait debout. J'ai dit : une minute. Et j'ai fermé les yeux.`);
  give('cloche', 1); F.feu_fini = 1; F.vale_parti = 1; await go('feu_quai', 'feu_sentier');   // au matin, il redescend au port par l'escalier
}
async function feuReveil() {
  await D(`N: 14 juillet 1939. Midi moins le quart.
*walk 2190 925 l
LEI: Jones ! Le professeur est avec vous ?
Je le croyais avec vous.
*wait 700
LEI: Pietro l'a cherché dans les galeries. La grotte est vide. La vedette aussi. Enfin, elle n'y est plus.
*pose pense
La cloche est dans ma sacoche. Quelqu'un a noué le battant avec un nœud papillon, pour qu'elle ne sonne pas en route.
*wait 500
${F.rose_veillee ? 'Il me l\'a rendue. Il aurait pu partir avec. Je n\'aurais rien entendu.' : 'Il a ouvert la sacoche pendant que je dormais. Il l\'a eue dans les mains. Et il l\'a remise à sa place.'}`);
}
async function feuDepart() {
  if (!F.feu_vutraces || !F.feu_paye) return D(!F.feu_vutraces ? 'LEI: Sans savoir par où il est parti ? Il y a des traces dans le sable, Jones. Vous êtes payé pour lire ce genre de choses.' : 'LEI: Et l\'auberge ? S\'il est passé dire au revoir à quelqu\'un, c\'est là.');
  await enquete('noeud');
  if (F.feu_promis && !F.feu_midi) {
    await D('LEI: Vous n\'oubliez rien ?'); const i = await choose(['Sonner midi.', 'Kessler a deux heures d\'avance. Nous partons.']);
    if (i === 0) await feuMidi(); else { F.feu_midi = 0; await D(`LEI: Vous aviez promis.
Je sais.
*wait 500
N: Nous avons poussé la barque. Derrière nous, sur le balcon, les volets sont restés ouverts. On attendait.
Il y a des silences qu'on n'offre pas. On les laisse derrière soi, c'est tout.`); }
  }
  F.feu_pars = 1; music('emotion'); await D(`PAS: Où allons-nous ?
LEI: J'ai capté la vedette pendant que vous dormiez. Trois mots : « Messine. Le train. »
Quel train ?
LEI: Il a dit « le train », comme on dit « le volcan ». Il n'y en a qu'un.
PAS: Messine, je veux bien. Mais après, c'est la dernière fois.`);
  await suivant('LEI: Vous croyez que Vale est parti chercher Kessler, ou le rejoindre ?\nJe crois qu\'il ne le sait pas lui-même. Et ça ne me rassure pas.');
}
async function feuMidi() {
  F.feu_midi = 1; gagne('feu_midi', 15); await D(`Je dénoue le nœud papillon. Je le mets dans ma poche.
*pose mur_haut
*sfx cloche
*wait 1400
N: Une note. Elle monte au-dessus du port, et elle reste en l'air un moment, comme quelqu'un qui attend qu'on lui réponde.
*wait 600
*sfx bois
N: Une persienne s'ouvre. Puis une autre.
VOI: Buongiorno.
VOI: Buongiorno, Concetta. Il est midi ?
VOI: Il est midi !
PAS: Il est midi moins dix.
LEI: Taisez-vous. Il est midi.
*sfx foule
N: En une minute, il y a eu plus de mots sur ce quai que depuis neuf ans. Ça parlait de tomates, d'un mariage, d'un cousin de Melbourne.
CRM: À table !
*wait 700
*sfx bois
N: Et dans l'auberge, on a entendu quelqu'un descendre un escalier. Une marche à la fois.`);
}
