'use strict';
/* CHAPITRE 19 — SOUS L'ETNA. La treizième heure. 17 juillet 1939, de 23 h 04 à l'aube.
   Le pont (dire la vérité), les quatre portes (à chacune son contraire), la colonne (préparer le coup, selon la voie, F.tre_pret),
   l'orgue (l'affrontement, F.tre_tu, puis les quatre masques), le cœur (les douze signes, F.tre_pose, puis la fin choisie, F.fin). */
CH[18] = {
  titre: 'La treizième heure', lieu: `Sous l'Etna`, ville: 'Etna', date: '17 juillet 1939, 23 h 04', image: 'cine_18a', debut: 'etn_pont', entree: 'def',
  garde: ['etn_essai', 'etn_cires', 'etn_lampe2', 'etn_sandale'],
  but: () => !F.tre_passe ? `Rejoindre Vale de l’autre côté du pont coupé.` : F.tre_tu ? !F.tre_pose ? treizMasques() < 4 ? `Écouter les quatre masques. Retenir l'ordre des douze signes.` : `Porter le disque au cœur de la montagne.` : `Poser la cloche au centre du disque. Et décider.` : !F.tre_vu ? `Trouver la porte de l'orgue.` : F.tre_pret ? parVoie({ ruse: `Faire parler Kessler jusqu'à 23 h 57.`, equipe: `Se mettre au clavier de Kessler, à 23 h 57.`, action: `Tomber sur Kessler, à 23 h 57.` }) : parVoie({ ruse: `Faire donner le contre-ordre par Kessler, à son insu.`, equipe: `Appeler ceux qui nous attendent.`, action: `Atteindre les claviers de l’orgue par en dessous.` }),
  resume: 'L’escalier d’Empédocle débouche sur un pont interrompu en son milieu. De l’autre côté, Kessler attend le disque et la cloche. Indy vient de faire tout le trajet pour les lui apporter.',
  acquis: { f: { fin: 'silence' }, inv: [] },
  async intro() {
    for (const o of ['disque', 'cloche', 'etn_essai', 'etn_lampe2']) if (!has(o)) give(o, 1);
    music('danger');
    await art('cine_18a', `N: Vingt-trois heures quatre, sous l'Etna. J'ai tenu deux cents marches pieds nus, puis j'ai remis mes chaussures. On respecte les philosophes jusqu'au premier caillou.
N: L'escalier d'Empédocle s'arrête devant un pont. Le pont s'arrête au milieu.
N: De l'autre côté du trou, un homme en long manteau de cuir regarde une montre qui n'a pas d'aiguilles.
KES: Vous êtes en avance, docteur Jones. Je vous attendais pour le quart.
N: De l'autre main, il tient le professeur Vale par le col, penché au-dessus de la lave, comme un vêtement qu'il n'est pas sûr d'acheter.
VAL: Bonsoir, Jones. Bonsoir, Leïla. Vous avez mangé ?
LEI: Professeur, vous avez deux cents mètres de vide dans le dos.
VAL: Oui. J'essayais de parler d'autre chose.
KES: Le disque, s'il vous plaît.
G: Lâchez-le.
*wait 500
KES: Je vous laisse reformuler.`);
    await go('etn_pont', 'def');
  },
};

/* ---------- objets ---------- */
I('tre_pierre', 'le morceau de rambarde', { look: `Quinze kilos de balustre, cinquième siècle avant notre ère. Je l'ai ramassé par terre. Je le précise pour le jour où on me posera la question.`, use: `Je le fais passer d'un bras à l'autre. C'est tout ce qu'on peut en faire sans une idée.`, pensee: { look: 'Regarder le morceau de rambarde', use: 'Soupeser la pierre' } });
I('tre_tasse', 'la tasse de porcelaine', { look: `De la porcelaine de Saxe, avec un filet d'or. Il en faut, du mépris, pour descendre ça dans un volcan. Ou du thé.`, use: `Vide. Je lève quand même le petit doigt, par respect pour l'objet.` });
I('tre_eau', `la tasse d'eau verte`, { look: `L'eau de Nestis, dans une tasse de Saxe. Elle éclaire encore un peu. « Ses larmes font couler les sources des hommes. » Il y en a pour quatre gorgées.`, use: `La boire ? Une déesse a pleuré dedans. J'ai avalé pire à la cantine de l'université, mais là, j'en ai besoin.`, pensee: { use: `Boire l'eau de la lagune`, look: `Regarder l'eau dans la tasse` } });
I('tre_message', 'la cire recousue', { look: `La voix de Kessler, en cinq morceaux, tenus par du fil blanc. Leïla a cousu ça comme on recoud une poupée. Il ne dit plus du tout la même chose.` });
I('tre_jetons', 'les jetons de bronze', { look: () => D(treizNotes()), use: () => D(F.tre_disque ? `Il y a douze alvéoles sur le disque. Ça tombe bien, c'est le compte. Mais il paraît que ça ne se fait qu'au cœur.` : `Des jetons ronds, épais comme deux pièces. Ils doivent bien entrer quelque part.`), pensee: { look: 'Relire ce qu\'ont dit les masques', use: 'Compter les jetons' } });
X('tre_jetons', 'disque', () => D(`Un jeton entre dans une alvéole, avec un petit bruit de porte bien graissée. Puis il ressort. Le disque n'en veut pas. Pas ici. Pas dans cet ordre.\nVAL: C'est au cœur qu'il se remplit, Jones. Et il est maniaque.`));
X('cloche', 'disque', () => D(F.tre_tu ? `Au milieu, elle irait très bien. C'est sa place. Mais elle est tombée une fois dans la mauvaise main, ce soir. Je préfère le faire là où ça doit se faire.` : `Le disque n'est plus à moi pour le moment.`));
X('etn_essai', 'cloche', () => D(`Sa voix à lui, et la sienne à elle. Je les range dans deux poches différentes.`));
X('tre_eau', 'etn_lampe2', () => D(`Pour avoir une tasse tiède et plus de lumière ? Non.`));

RELIQUE('anneau_cola', 18, `l'anneau de Colapesce`, `Un roi de Sicile lança un anneau dans la mer pour voir si un garçon irait le chercher. Le garçon plongea, et découvrit que l'île tenait sur trois colonnes, dont une fendue. Il est redescendu la tenir. L'anneau était tombé au pied. Personne n'a rappelé le garçon.`);
RELIQUE('montre_k', 18, `la montre sans aiguilles`, `La montre de Kessler. Il disait qu'elle donnait l'heure qu'il avait vendue. Au dos, une inscription : « Karl, pour ta majorité. 1918. » Il n'avait pas ôté les aiguilles par élégance.`);
COUPURE('journal_tre', 18, 'Le journal du 18 juillet 1939, imprimé la veille', `En première page, le journal de Kessler raconte la nuit qui vient : deux flottes, une collision, trois déclarations de guerre. Il a laissé un blanc pour le nombre des noyés.
Au dos, les imprimeurs ont mis de vraies nouvelles, par habitude. M. Roosevelt reçoit ce soir à la Maison-Blanche les chefs du Sénat, pour leur parler de la neutralité. Un vieux sénateur de l'Idaho a déjà fait savoir qu'il ne croyait pas à ses rapports.
Il y a un an aujourd'hui, un aviateur parti de New York pour la Californie se posait près de Dublin. Il maintient qu'il s'est trompé de sens. On l'a applaudi.
En page quatre, un avis aux lecteurs : l'horoscope est désormais rédigé par une machine à calculer. « Aucune plainte à ce jour. »`);

/* ---------- objectifs ---------- */
OBJ(18, 'pont', 'Traverser le pont brisé', () => F.tre_pris, () => F.tre_passe, [`Trois mètres cinquante de vide. Il ne s'agit pas de sauter : quand on se vante, le trou s'agrandit.`, `Il y a une inscription sur le pilier de gauche. L'Amour écoute. Encore faut-il lui dire quelque chose qui coûte.`, `Parle à la statue de l'Amour, trois fois. Choisis chaque fois la réponse la moins flatteuse pour toi. À la troisième, laisse parler Leïla.`]);
OBJ(18, 'rive', 'Rejoindre l\'autre rive', () => F.tre_passe, () => G.s.seen['room:etn_portes'], ['Le pont a fini de discuter.', 'Après les rochers, un porche laisse passer de la lumière.', 'Prends d\'abord un morceau de pierre au bout du pont : il servira. Puis passe sur l\'autre rive.']);
OBJ(18, 'portes', `Ouvrir la porte de l'orgue`, () => G.s.seen['room:etn_portes'], () => F.tre_pn, [`Quatre portes, quatre éléments. Et une table qui dit ce qu'elles veulent.`, `« Donne à chacune ce qui lui manque. » La porte des nuages a trop d'air. Son contraire est la terre, ou la pierre.`, `Prends un morceau de rambarde sur le pont, du côté gauche. Pose-le contre la porte des nuages : il bouche l'arrivée d'air.`]);
OBJ(18, 'colonne', `Voir où mènent les câbles`, () => G.s.seen['room:etn_portes'], () => F.tre_pv, [`Les câbles de Kessler passent sous une porte. Derrière, il doit y avoir l'émetteur.`, `La porte de la vague est prise dans la glace. Un peu de feu lui ferait du bien.`, `Utilise la lampe sur la porte de la vague.`]);
OBJ(18, 'orgue', 'Voir la machine de près', () => F.tre_pn, () => F.tre_vu, ['Une porte s\'est ouverte, et derrière, ça bourdonne.', 'On dirait une cathédrale qui se racle la gorge. Kessler doit être assis devant.', 'Passe la porte des nuages.']);
OBJ(18, 'machine', `Retourner la machine de Kessler`, () => F.tre_vu && F.tre_pv && voie('ruse'), () => F.tre_pret, [`Son opérateur n'obéit qu'à sa voix. Nous avons un disque plein de sa voix.`, `Deux choses à faire au standard : changer les fils de place, puis recoudre l'essai de Kessler. On ne peut coller que des mots qu'il a dits. Réécoute le disque dans la sacoche.`, `Dis d'abord à l'opérateur que vous venez pour le sifflement. Puis, au standard : le micro de Kessler va aux haut-parleurs, les ministres à la terre, notre platine au casque de l'opérateur, et le micro de l'opérateur à l'antenne. Ensuite, pose l'essai de Kessler sur le standard : « Ici Kessler », « Quelqu'un imite ma voix », « N'obéissez à aucun ordre », « Un ordre se donne une seule fois », « Maintenant, coupez ce courant ».`]);
OBJ(18, 'appel', `Appeler les amis`, () => F.tre_vu && F.tre_pv && voie('equipe'), () => F.tre_pret, [`Un émetteur capable de parler à toute la Méditerranée peut aussi l'écouter.`, `Il faut d'abord que l'opérateur quitte sa chaise : il attend une relève depuis dix-neuf heures. Ensuite, Leïla a donné un rendez-vous sur les ondes à quelqu'un qui chante faux.`, `Parle à l'opérateur et dis-lui que tu es la relève. Puis sers-toi de l'émetteur et cherche, entre Tunis et Daventry, l'homme qui chante faux.`]);
OBJ(18, 'grimpe', `Arriver par le haut`, () => F.tre_vu && F.tre_pv && voie('action'), () => F.tre_pret, [`Kessler surveille la porte. Il ne surveille pas le plafond.`, `Quelqu'un a laissé des prises dans la colonne. Des prises en forme de mains. Il faut d'abord franchir l'eau.`, `Utilise le fouet sur l'anneau de fer de la colonne. Ensuite, sers-toi des empreintes de mains pour monter.`]);
OBJ(18, 'heure', `Tenir jusqu'à 23 h 57`, () => F.tre_pret, () => F.tre_tu, [`Tout est prêt. Il ne manque que lui.`, `L'affrontement a lieu devant l'orgue. Rejoins Kessler.`, `Va devant l'orgue et parle à Kessler : dis-lui que c'est l'heure. Par la voie des airs, grimpe plutôt par les mains de la colonne.`]);
OBJ(18, 'masques', `Écouter les quatre masques`, () => F.tre_tu, () => treizMasques() >= 4, [`L'orgue n'a pas fini de rendre. Chaque masque a encore quelque chose dans la bouche.`, `À Rome, il existe une bouche de pierre où l'on met la main. Celles-ci sont en bronze.`, `Mets la main dans le trou rond, sous chacun des quatre masques. Chacun donne trois jetons et trois phrases. Relis-les dans la sacoche.`]);
OBJ(18, 'coeur', `Poser les douze signes au cœur`, () => F.tre_tu, () => F.tre_pose, [`Le disque se remplit au cœur de la montagne, derrière la porte de la flamme.`, `La porte de la flamme brûle : il lui faut de l'eau, celle de la lagune, dans quelque chose qui se porte. Prends aussi le disque devant l'orgue. Sur place, le feu est en haut, l'air à droite, l'eau en bas, la terre à gauche.`, INDICE(() => (treizMasques() < 4 ? `Mets d'abord la main dans le trou rond, sous chacun des quatre masques de l'orgue : ils donnent les douze jetons. ` : '') + `Prends la tasse sur la table à thé, remplis-la dans la lagune, vide-la sur la porte de la flamme. Reprends le disque, devant l'orgue. Au cœur, pose le disque sur la plate-forme. À partir du haut et en tournant à droite : soleil, flamme, étoile, rose, ibis, poisson, lune, galère, scarabée, épi, montagne, coq.`)]);
OBJ(18, 'fin', `Décider`, () => F.tre_pose, () => F.fin && F.tre_fini, [`Il ne reste qu'une place, au milieu.`, `Leïla et Vale ont chacun leur avis. Tu peux les écouter avant.`, `Pose la cloche au centre du disque, puis choisis.`]);

const treizTour = (k, L) => { const n = G.s.c[k] || 0; G.s.c[k] = n + 1; return L[Math.min(n, L.length - 1)]; };
/* ---------- Leïla ---------- */
const treizMasques = () => [1, 2, 3, 4].filter(i => F['tre_m' + i]).length;
function treizPoint() {
  if (!F.tre_passe) return F.tre_lu ? `LEI: « Dis-moi ce qui te coûte. » Elle a de grandes oreilles, cette dame. Et toi, tu parles très bien quand il ne faut pas.` : `LEI: Il a traversé avec une échelle, et il a gardé l'échelle. Il doit y avoir une autre façon. Les Grecs n'auraient pas construit un pont juste pour l'air.`;
  if (!F.tre_vu) return !F.tre_pn ? `LEI: Quatre portes. ${F.tre_table ? 'À chacune son contraire. Je connais des mariages qui tiennent là-dessus.' : 'Et une table, avec quelque chose d\'écrit autour. Commençons par le mode d\'emploi.'}` : `LEI: La porte des nuages est ouverte. J'entends des câbles qui ronflent. Il est là.`;
  if (!F.tre_tu) return F.tre_pret ? `LEI: Va. Je m'occupe du reste.` : !F.tre_pv ? `LEI: Ses câbles passent tous sous la porte de la vague. Je veux voir où ils vont. ${F.tre_table ? 'Elle est gelée. Tu as une lampe.' : ''}` : parVoie({ ruse: `LEI: Son opérateur n'obéit qu'à sa voix. Et nous, on a sa voix dans ta sacoche. Il y a un standard, là-bas, devant la lagune.`, equipe: `LEI: Avec son émetteur, je peux appeler tout le monde. Le monde entier, si je veux. J'aimerais mieux nos amis. Il faut d'abord faire lever l'opérateur.`, action: `LEI: Il a mis deux hommes devant chaque porte. Il n'a mis personne au plafond. Et je t'ai vu regarder cette colonne.` });
  if (treizMasques() < 4) return `LEI: Ça parle encore, là-dedans. Dans les masques. Je n'y mettrai pas la main, mais je peux tenir ton chapeau.`;
  if (!has('disque') && !F.tre_pose) return `LEI: Le disque est toujours devant l'orgue, sur son trépied de luxe.`;
  if (!F.tre_pf) return `LEI: La porte de la flamme. Elle brûle. Il lui faut de l'eau, et ta gourde est vide depuis Messine.`;
  return F.tre_pose ? `LEI: Il manque la cloche. Prends ton temps. Je sais, c'est ridicule de dire ça ici.` : `LEI: Au cœur. Avec le disque.`;
}
const treizLeila = () => tree('tre_lei', [
  { q: 'Où en sommes-nous ?', keep: 1, mute: 1, a: () => D(treizPoint()) },
  { q: 'Il est quelle heure ?', keep: 1, mute: 1, a: () => D(F.tre_tu ? `LEI: Je ne sais pas. Ma montre s'est arrêtée à vingt-trois heures cinquante-sept.\nLa mienne n'a jamais été d'accord avec personne.` : F.tre_vu ? `LEI: Vingt-trois heures quarante. À peu près. Il y a une heure où « à peu près » ne sera plus drôle.` : F.tre_passe ? `LEI: Vingt-trois heures vingt.` : `LEI: Vingt-trois heures dix.`) },
  { q: 'Tu lui en veux toujours ?', if: () => !F.tre_tu, a: `LEI: À Vale ? Pendant deux semaines, j'ai préparé une phrase. Une très bonne. Avec un verbe à la fin.
*wait 400
LEI: Et là, il était suspendu au-dessus de la lave, et il m'a demandé si j'avais mangé.
*wait 500
LEI: Je lui en veux d'avoir gâché ma phrase.` },
  { q: 'Et si on ne remonte pas ?', if: () => F.tre_passe && !F.tre_tu, a: `LEI: J'ai laissé une lettre à ma mère. Je lui dis que je suis à la plage.
Elle va le croire ?
LEI: Non. Elle vérifie tout. D'où est-ce que tu crois que ça vient ?` },
  { q: `Tu as entendu quoi, toi ?`, if: () => F.tre_tu, a: `LEI: Moi ?
*wait 600
LEI: « Je rentre ce soir. » « Je rentre dimanche. » « Je rentre pour l'Aïd. » J'avais huit ans de retard, dans cette voix.
*wait 400
LEI: Elle n'était même pas fâchée, la montagne. Elle me les rendait, c'est tout. Comme on rend un parapluie.` },
  { q: 'Continuons.', end: 1, mute: 1 },
]);

/* ================= LE PONT DE L'AMOUR ET DE LA HAINE ================= */
/* Le pont suit nos réponses (art/tools/accessoires_ch18.py) : 0 cassé, 1 et 2 plus près, 3 les bouts se touchent, 4 la rambarde est refaite. tre_recul : il recule un instant. */
const treizK = { v: null, t: 0 }, treizVise = () => F.tre_joint ? 4 : Math.min(F.tre_v || 0, 2) - (F.tre_recul ? .35 : 0);
function treizPas() { const b = treizVise(); if (treizK.v == null || G.time < treizK.t || G.time - treizK.t > 3) treizK.v = b; else { const d = (G.time - treizK.t) / 1.6; treizK.v = Math.abs(b - treizK.v) <= d ? b : treizK.v + Math.sign(b - treizK.v) * d; } treizK.t = G.time; return treizK.v; }
const treizS = () => { const k = treizPas(); return k <= 0 ? k * 50 : k < 1 ? k * 50 : k < 2 ? 50 + (k - 1) * 32 : Math.min(115, 82 + (k - 2) * 33); }, treizBout = () => Math.max(0, Math.min(1, treizPas() - 3));
const treizCache = (x0, x1) => [[x0, 420], [x1, 420], [x1, 740], [x0, 740]];
R('etn_pont', {
  ch: 18, draw(c) { treizMeche(c); }, name: `Le pont de l'Amour et de la Haine`, bg: 'bg_etn_pont', amb: 'lave', music: () => F.tre_tu ? 'emotion' : 'mystere', get sc() { return F.tre_surpont ? [469, 98, 1000, 415] : [845, 300, 1000, 415]; }, fx: [['ember', 770, 800], ['ember', 1370, 800], ['ember', 960, 780]],
  walk: [[300, 856], [850, 856], [838, 890], [800, 945], [765, 1000], [740, 1045], [150, 1045], [170, 940], [230, 880]],
  fg: [{ z: 600, p: [[1218, 440], [1250, 440], [1252, 448], [1545, 448], [1545, 496], [1222, 496], [1222, 452], [1218, 448]] }, { z: 600, p: [[376, 452], [724, 452], [726, 442], [774, 442], [774, 496], [376, 496]] }],
  entry: { def: [480, 930, 'r'], etn_portes: [470, 890, 'r'] },
  first: () => treizEchange(), enter: () => { F.tre_surpont = 0; Object.assign(ROOMS.etn_pont.actors.lei, { x: 620, y: 890, flip: false }); },
  props: {
    faille: { img: 'pr_etn_faille', x: 1023, y: 1080, z: 2, h: 242, ombre: 0 },   // la terrasse aussi est coupée : la rive d'en face ne se gagne que par le pont
    sansg: { img: 'pr_etn_boutg_sans', x: 864.5, y: 620, z: 1, h: 171, ombre: 0, if: () => treizS() }, sansd: { img: 'pr_etn_boutd_sans', x: 1171.5, y: 709, z: 1, h: 257, ombre: 0, if: () => treizS() },
    boutg: { img: 'pr_etn_boutg', get x() { return 863.5 + treizS(); }, y: 617, z: 3, h: 163, ombre: 0, clip: treizCache(829, 1221), if: () => treizS() && treizBout() < .9 }, boutd: { img: 'pr_etn_boutd', get x() { return 1174 - treizS(); }, y: 707, z: 3, h: 250, ombre: 0, clip: treizCache(829, 1221), if: () => treizS() && treizBout() < .9 },
    traveed: { img: 'pr_etn_traveed', get x() { return 1115.5 + (1 - treizBout()) * (195 - treizS()); }, y: 528, z: 700, h: 80, ombre: 0, clip: treizCache(829, 1221), if: () => treizS() > 0 }, traveeg: { img: 'pr_etn_traveeg', get x() { return 928 - (1 - treizBout()) * (198 - treizS()); }, y: 528, z: 701, h: 90, ombre: 0, clip: treizCache(829, 1221), if: () => treizS() > 0 },
    etui: { img: 'pr_etn_etui', get x() { return treizVol(0); }, get y() { return treizVol(1); }, get h() { return treizVol(2); }, z: 1050, ombre: 0, if: () => treizJet && G.time - treizJet < (treizRoule ? 1.5 : .95) },
    pendu: { img: 'pr_etn_vale_pendu', get x() { return treizCheville()[0] - 12; }, y: 589, h: 92, z: 699, ombre: 0, clip: [[1040, 496], [1125, 496], [1136, 508], [1147, 520], [1147, 760], [1040, 760]], if: () => treizPend === 1 },
  },
  actors: {
    lei: { c: 'LEI', x: 620, y: 890, talk: () => treizLeila(), look: tour(`Elle mesure le trou des yeux. Puis elle mesure mes jambes. Elle ne fait pas de commentaire. C'est délicat.`, `Elle s'est mise à un mètre du bord. Exactement un mètre. Elle a dû poser la question à quelqu'un, un jour.`), pensee: 'Faire le point avec Leïla|Regarder Leïla' },
    kes: { c: 'KES', x: 1199, y: 469, h: 101, flip: true, manies: [], if: () => !F.tre_pris, talk: `Il est à trente mètres. Il n'a pas besoin de crier. Les voûtes le font pour lui.`, look: `Il tient Vale par le coude, comme on aide un vieux monsieur à traverser. L'autre main est dans la poche du manteau. Elle n'y cherche pas un mouchoir.`, pensee: `Répondre à Kessler, par-dessus le vide|Surveiller les mains de Kessler` },
    val: { c: 'VAL', x: 1172, y: 471, h: 92, flip: true, manies: [], if: () => !F.tre_pris, talk: `VAL: Je suis là, Jones. J'y suis même un peu trop.`, look: `Il a mis un nœud papillon propre pour descendre dans un volcan. Il tend l'oreille vers la voûte. Même maintenant, il écoute l'acoustique.`, pensee: `Appeler Vale|Voir comment va Vale` },
  },
  hs: {
    amour: { n: `l'Amour`, p: [[60, 440], [180, 160], [300, 20], [440, 60], [450, 160], [650, 155], [720, 175], [560, 230], [480, 400], [300, 375], [280, 480], [100, 640]], at: [470, 880, 'b'], near: 1, look: tour(`Une femme de vingt mètres. Des lys dans les cheveux, un lys sur le cœur, et la main tendue vers l'autre bout du pont. Elle l'attend depuis deux mille quatre cents ans. Il ne vient pas.`, `Son oreille est creusée très profond. Trop, pour un sculpteur. On voit l'entrée d'un conduit.
LEI: C'est une oreille qui marche.
*set tre_oreille`), talk: () => treizDire(), use: () => treizDire(), pensee: { talk: `Parler à l'Amour > Lui dire autre chose`, look: `Lever les yeux vers la statue > Regarder son oreille` } },
    haine: { n: 'la Haine', p: [[1235, 180], [1440, 210], [1430, 80], [1560, 30], [1790, 15], [1870, 100], [1880, 330], [1700, 380], [1520, 370], [1470, 240]], at: [800, 880, 'r'], near: 1, look: tour(`Même taille, même pierre, même geste de la main. Mais des ronces, une lance, et un serpent enroulé autour. Elle se penche vers l'autre. À y regarder de près, elle ne la repousse pas. Elle essaie de l'attraper.`, `Empédocle les a mises face à face. L'une assemble le monde, l'autre le défait. Il pensait qu'il fallait les deux. Il n'avait pas vu 1939.`), talk: () => treizRecule(F.tre_passe ? `Laissons-la bouder.` : treizTour('tre_ha', [`Vous avez une très mauvaise influence.
*sfx eboulis
*set tre_recul
*shake 6
Le pont recule d'un pas. Elle a pris ça pour un compliment.`, `Je pourrais l'insulter. J'ai eu un maître d'escrime qui se battait comme ça, avec des phrases. Mais je crois qu'elle les connaît toutes.`, `LEI: N'insiste pas. Avec celle-là, plus on répond, plus elle s'élargit.`])), pensee: { talk: 'Dire son fait à la Haine > Insister', look: 'Regarder la statue furieuse' } },
    lys: { n: 'le lys de pierre', p: [[180, 450], [235, 415], [290, 450], [270, 505], [215, 560], [200, 650], [160, 660]], look: `Un lys, haut comme une armoire. Chaque pétale est plus mince que mon doigt. Quelqu'un a passé dix ans là-dessus, dans le noir, pour que personne ne le voie.` },
    ronces: { n: 'les ronces', p: [[1620, 440], [1755, 370], [1810, 470], [1800, 570], [1700, 620], [1610, 660], [1620, 560]], look: `Des ronces de basalte. Les épines sont usées, à hauteur d'homme. On s'y est appuyé. On s'appuie toujours sur ce qui pique, quand on n'a rien d'autre.` },
    inscription: { n: `l'inscription du pilier`, r: [300, 380, 105, 270], at: [400, 880, 'b'], near: 1, look: () => D(`Du grec. Des lettres hautes comme la main, un peu mangées par la chaleur.
« Je mesure ce qu'on me dit. Dis-moi ce qui te coûte. Le reste, je l'ai déjà entendu. »
*set tre_lu
*wait 300
LEI: Un pont qui se mérite. Qui a eu cette idée ?
Un philosophe. On ne devrait jamais leur confier les ponts.`), pensee: `Lire l'inscription > Relire l'inscription` },
    trou: { geste: 0, n: () => F.tre_passe ? 'le milieu du pont' : 'le trou', r: [890, 430, 230, 110], at: [815, 875, 'r'], look: () => D(F.tre_passe ? `Les deux morceaux se touchent. À peine. Comme des gens qui se sont réconciliés le matin même.` : [`Trois mètres cinquante.`, `Deux mètres.`, `Un mètre.`][F.tre_v || 0] + ` Et en dessous, à deux cents mètres, un fleuve qui n'a pas besoin de barque.`), use: () => treizSauter(), pensee: { use: 'Prendre mon élan', look: 'Mesurer le trou' } },
    tablier: { n: 'le bout du pont', r: [780, 445, 110, 120], at: [815, 875, 'r'], geste: 'crouch', look: () => D(has('tre_pierre') || F.tre_pn ? `Les deux moitiés du pont ont été taillées séparément. C'est la rambarde qui a cassé.` : `Les bords du pont sont bien trop nets. En revanche, un morceau de la rambarde s'est détaché. Il est à mes pieds.`), take: () => { if (has('tre_pierre')) return D(`J'en ai déjà quinze kilos. Les musées appellent ça une collection.`); if (F.tre_pn) return D(`J'en ai assez pris. Il en faut pour les suivants.`); give('tre_pierre'); return D(`*sfx pierre
Un balustre cassé, posé là comme exprès. Quinze kilos.
LEI: Tu prends un souvenir ?
Il était déjà par terre.
LEI: C'est ce que disent tous les musées.`); }, pensee: { take: `Ramasser le morceau de pierre`, look: 'Examiner la cassure' } },
    chaines: { n: 'les chaînes', p: [[665, 530], [830, 560], [820, 740], [720, 735], [700, 600]], look: `Elles ne soutiennent rien. Elles relient les deux moitiés, par en dessous. Quand l'une bouge, l'autre le sait.` },
    lave: { n: 'les chutes de lave', p: [[740, 340], [780, 340], [800, 700], [1000, 690], [1010, 560], [1060, 560], [1040, 830], [760, 830]], look: tour(`De la roche fondue qui tombe en silence. On attend le bruit. Il n'arrive pas. C'est plus inquiétant qu'un bruit.`, `LEI: Onze cents degrés.\nTu l'as déjà dit tout à l'heure.\nLEI: Ça n'a pas baissé.`) },
    cone: { n: 'le petit volcan', p: [[1005, 195], [1100, 95], [1080, 20], [1200, 10], [1170, 100], [1240, 195]], look: `Un volcan, dans le volcan. Tout petit, très appliqué. La montagne a gardé un modèle.` },
    aqueducs: { n: 'les aqueducs', p: [[880, 220], [1180, 240], [1190, 390], [1000, 380], [900, 300]], look: `Des aqueducs. Il n'y passe pas d'eau. Il y passe du vent, et le vent va jusqu'à Mozia, jusqu'à Stromboli, jusqu'à une soufrière près de Caltanissetta. Toute la Sicile est percée comme une flûte.` },
    passage: { n: `l'autre rive`, p: [[1420, 840], [1490, 700], [1700, 640], [1880, 560], [1900, 700], [1780, 780], [1620, 845]], get at() { return F.tre_passe ? [440, 870, 'r'] : [820, 880, 'r']; }, look: () => D(F.tre_passe ? `Un porche, après les rochers. Il en sort une lumière d'après-midi. Il est onze heures du soir, à trois cents mètres sous terre.` : `C'est là qu'il faut aller. Entre elle et nous, il y a un philosophe.`), exit: () => F.tre_passe ? treizTraverse() : D(`Il manque toujours le milieu du pont.`), pensee: `Passer sur l'autre rive|Regarder de l'autre côté` },
    remonter: { n: `derrière les rochers, l'escalier d'Empédocle`, r: [0, 440, 170, 390], at: [240, 900, 'l'], look: `Deux cent onze marches, vers le haut. Je les ai comptées. J'aurais préféré ne pas savoir.`, exit: () => D(F.tre_tu ? `LEI: Pas par là. Tu entends ? Ça tombe, au-dessus.\nIl reste une porte que nous n'avons pas essayée.` : `Remonter ? Vale est de l'autre côté. Et il n'a pas mis sa petite laine.`), pensee: `Remonter vers le cratère|Regarder l'escalier` },
  },
});
/* le pont recule, puis il revient bouder à sa place */
const treizRecule = t => D(t).then(() => { F.tre_recul = 0; });
/* l'étui vole d'une rive à l'autre : il rapetisse avec la distance */
let treizRoule = 0, treizPend = 0, treizPendT = 0;
let treizJet = 0; const treizVol = i => { const t = G.time - treizJet; if (treizRoule) { const r = Math.min(1, t / .55), u = Math.max(0, Math.min(1, (t - .55) / .9)), x0 = G.hero.x + 34; return [x0 + (848 - x0) * r + 344 * u, 890 - 26 * r - 424 * u - Math.sin(u * Math.PI) * 150, 52 - 34 * u][i]; } const u = Math.min(1, (G.time - treizJet) / .9), [mx, my] = mainHero(), x = mx + (1192 - mx) * u, y = my + (424 - my) * u - Math.sin(u * Math.PI) * 150; return [x, y, 52 - 34 * u][i]; };
/* le fouet : de la main d'Indy à la pierre du bout du pont, et de la pierre à la cheville du professeur */
const treizCheville = () => [1115 + 5 * Math.sin((G.time - treizPendT) * 2.3), 506];
function treizMeche(c) {
  if (treizPend !== 1) return; const h = G.hero; if (h.pose === 'tire') h.tpose = Math.max(h.tpose || 0, G.time - 1.6);   // il tient bon, même quand on parle
  const mx = h.x + 28, my = h.y - 254, [ax, ay] = treizCheville(), L = [], q = [(mx + 1126) / 2, (my + 482) / 2 + 26]; for (let i = 0; i <= 24; i++) { const u = i / 24; L.push([(1 - u) ** 2 * mx + 2 * u * (1 - u) * q[0] + u * u * 1126, (1 - u) ** 2 * my + 2 * u * (1 - u) * q[1] + u * u * 482]); }
  L.push([1121, 490], [ax - 5, ay - 2], [ax + 6, ay + 1], [ax - 5, ay + 4]); c.save(); c.lineCap = c.lineJoin = 'round'; for (const [col, e] of [['#1c0f08', 3], ['#8a5529', 0]]) { c.strokeStyle = col; for (let i = 1; i < L.length; i++) { c.lineWidth = Math.max(1.8, 5 - i * .13) + e; c.beginPath(); c.moveTo(...L[i - 1]); c.lineTo(...L[i]); c.stroke(); } } c.restore();
}
/* un personnage monte ou descend derrière un bord */
async function treizHisse(a, y, ms) { const y0 = a.y, t0 = G.time; while (!presse() && G.time - t0 < ms / 1000) { a.y = y0 + (y - y0) * (G.time - t0) / ms * 1000; await hx(16); } a.y = y; }
/* on passe : la première fois on le voit, de loin, derrière la rambarde */
async function treizTraverse() {
  if (F.tre_traverse) return go('etn_portes', 'etn_pont');
  F.tre_traverse = 1; await D(`*noir
*sfx pas
*wait 500`); F.tre_surpont = 1; await D(`*place 790 469 r
*met LEI 715 469 r
*jour`); D('*vers LEI 1150 469'); await walkTo(1235, 469, 'r', true); await go('etn_portes', 'etn_pont'); F.tre_surpont = 0;
}
async function treizEchange() {
  await D(`*cam 1250
KES: Le disque, docteur Jones. Contre l'homme. C'est un tarif de fin de saison.
${F.disque === 'vale' ? `KES: J'ai déjà la clé de l'étui. Elle était dans la poche des lunettes. On cache toujours les choses à l'endroit où l'on vérifie.
VAL: Je l'ai vérifiée deux fois.` : `KES: Mademoiselle Mansour a la clé à la ceinture, entre deux tournevis. Vous la joindrez, s'il vous plaît.
LEI: Comment savez-vous...
KES: Le professeur parle en travaillant. C'est même tout son métier.`}
VAL: Ne lui donnez rien, Jones. Il va me lâcher de toute façon. Ou il ne me lâchera pas. Je n'ai jamais su lire son visage.
*cam x`);
  const i = await choose([`Lancer l'étui. Un homme vaut plus qu'un bronze.`, `Refuser. Et préparer le fouet.`]);
  F.tre_echange = i ? 'fouet' : 'donne'; lose('disque');
  if (!i) { await D('*walk 775 895 r'); if (!presse()) { await sortObjet('disque'); G.tenu = null; } treizJet = G.time; await D(`*sfx rate
*wait 900
*geste KES 2
N: L'étui de feutre a traversé le vide. Deux mille quatre cents ans, et je l'ai lancé comme une balle au champ gauche.
KES: Beau bras.
*wait 400
KES: Un marché est un marché. Allez, professeur. Vous êtes libre.
*wait 700
N: Il l'a posé doucement. Il lui a même remis son col. Il l'a posé de son côté à lui.
Professeur ?
VAL: Je suis libre, Jones. Il l'a dit.
Alors venez.
*wait 900
VAL: C'est que... elle est là-dedans, vous comprenez. Avec la cloche, ce serait complet. Il a promis de me laisser écouter le reste.
LEI: Il ment.
VAL: Oui. Mais il me laissera écouter le reste.`); }
  else { await D(`*walk 775 895 r
Non.
*wait 500
KES: Soit.
*sfx rate
N: Il a ouvert la main. Il l'a ouverte poliment, un doigt après l'autre.
*geste KES 2`); const v = ROOMS.etn_pont.actors.val; const tombe = D('*chute VAL 476'); await D('*wait 200'); await D(`*sfx fouet
*pose fouet3
*shake 10
*wait 260`); await tombe; delete v.z; Object.assign(v, { x: 1104, y: 589, h: 92, parti: 0, flip: true, cache: 1 }); treizPend = 1; treizPendT = G.time; if (!HEADLESS) G.room.props.pendu.fx = { dy: { v0: -100, v1: 8, t: G.time, d: .3 } }; await D(`*pose tire
*wait 300
*bouge pendu 0 -8 160
N: Vingt ans de pratique, et je n'ai pas réfléchi. La mèche a pris le professeur par la cheville.
VAL: C'est très haut.
Ne regardez pas !
VAL: J'ai la tête en bas, Jones. Je n'ai pas le choix.
*wait 300`); const tire = D(`*pose tire
N: J'ai tiré. Ma sacoche a glissé de mon épaule. L'étui de feutre a glissé de la sacoche. Il a roulé sur le pont, il a pris son élan, et il a sauté le trou tout seul.`); await wait(300); await COMMANDES.bouge('pendu', 0, -104, 380); treizPend = 0; Object.assign(v, { x: 1158, y: 572, masque: 474, noShadow: 1, cache: 0 }); geste('VAL', 5, 9); await treizHisse(v, 520, 300); await wait(1500); treizRoule = 1; treizJet = G.time; await tire; treizRoule = treizJet = 0; await D(`KES: Merci. C'est plus élégant que ce que j'avais prévu.
*wait 400`); const tend = D(`*geste KES 2
N: Vale s'est accroché à la rambarde. Du mauvais côté. Kessler lui a tendu une main gantée. Il l'a prise.`); await wait(2600); await treizHisse(v, 471, 600); delete v.masque; delete v.noShadow; geste('VAL', '-'); await treizValeVa(1172, 471); v.flip = true; await tend; await D(`LEI: Professeur !
VAL: Il a le disque, Leïla. Elle est dedans. Je ne peux pas... Je vous demande pardon. Je descends écouter.`); }
  await D(`*cam 1250
KES: Il me manque la cloche, je crois. Vous me l'apporterez vous-même. Vous êtes un homme qui rapporte les choses.
KES: Un conseil. Ce pont mesure ce qu'on lui dit. Avec moi, il a reculé de onze mètres.
KES: J'ai fait venir une échelle.
*sfx bois
N: Un de ses hommes l'a retirée derrière lui, l'a pliée, et l'a emportée sous le bras.
KES: Je vous remercie d'avance.
*sort VAL 1500,474
*sort KES 1500,474
*set tre_pris
*cam x
*wait 600
LEI: Il a fait venir une échelle.
Je l'avais presque trouvé impressionnant.`);
}
function treizSauter() {
  if (F.tre_passe) return D(`Plus besoin. On peut y marcher, comme des gens normaux.`);
  return treizRecule(treizTour('tre_saut', [`Trois mètres cinquante. J'ai sauté plus loin que ça, en 1936.
*sfx eboulis
*set tre_recul
*shake 8
*wait 300
Le trou s'est agrandi d'un mètre.
LEI: Tu as sauté plus loin que ça ?
... Presque aussi loin.
*sfx pierre
Il est revenu d'un demi-mètre. Il chipote.
*set tre_vante`, `*set tre_recul
Je recule. Je prends mon élan. Je cours. Le pont recule aussi. On se regarde, lui et moi.
LEI: Vous avez l'air bêtes, tous les deux.`, `LEI: Arrête. Il court mieux que toi, et il ne fume pas.`]));
}
/* trois vérités : chacune rapproche les deux moitiés */
async function treizDire() {
  if (F.tre_passe) return D(`Merci.\nLa statue ne répond pas. Mais la main tendue a l'air un peu moins fatiguée.`); const v = F.tre_v || 0;
  if (!v && !F.tre_d0) { F.tre_d0 = 1; await D(`Je mets mes mains en porte-voix. Que dit-on à une dame de vingt mètres ?
LEI: ${F.tre_lu ? 'Ce qui te coûte, il paraît.' : 'Je ne sais pas. La vérité, ça se fait encore ?'}`); }
  if (v === 0) {
    const i = await choose([`« Je suis venu sauver la paix. »`, `« Je suis venu parce que j'ai reçu un billet. »`, `« Je suis venu parce que je ne sais pas rester chez moi. »`]);
    if (i === 0) return treizRecule(`*sfx eboulis\n*set tre_recul\n*shake 10\nLe pont recule d'un bon mètre.\nLEI: Elle a l'air de trouver que c'est beaucoup, pour un seul homme.`);
    if (i === 1) return D(`*wait 700\nRien.\nLEI: C'est exact.\nC'est exact.\nLEI: Elle n'a pas demandé si c'était exact. Elle a demandé si ça coûtait.`);
    await D('*wait 500'); F.tre_v = 1; return D(`*sfx pierre
*shake 6
Les deux moitiés se rapprochent. Un mètre cinquante, à peu près.
*wait 300
Dix-huit ans que je pars. J'ai un appartement, là-bas. Le facteur le connaît mieux que moi.
LEI: Je m'en doutais. Tu as un chapeau de voyage, et tu n'as pas de chapeau.
*pts tre_v1 5`);
  }
  if (v === 1) {
    const i = await choose([`« Je fais confiance au professeur Vale. »`, `« À sa place, j'aurais fait la même chose. »`, `« Le professeur Vale est un faussaire. »`]);
    if (i === 0) return treizRecule(`*sfx eboulis\n*set tre_recul\n*shake 8\nLe pont recule.\nLEI: Moi aussi, j'aurais bien voulu.`);
    if (i === 2) return D(`*wait 700\nRien.\nC'est pourtant vrai.\nLEI: Il l'a dit lui-même, à Istanbul. C'est à lui que ça a coûté.`);
    await D(`*wait 700
Je n'ai pas de fille. Mais si j'avais une machine qui me rende la voix de quelqu'un, je tournerais la manivelle. Et je dirais que c'est pour la science.
*wait 500`); F.tre_v = 2; return D(`*sfx pierre
*shake 6
Encore un mètre. Il en reste un.
LEI: Tu l'as dit doucement.
Elle est grande. Elle n'est pas sourde.
*pts tre_v2 5`);
  }
  await D(`Il reste un mètre. J'ai donné ce que j'avais.\n*wait 400\nLeïla regarde la main de pierre. Elle ne regarde pas la mienne.`);
  const i = await choose([`« Tu n'es pas obligée. »`, `« Ça s'enjambe, un mètre. »`, `Ne rien dire.`]);
  if (i === 1) return treizRecule(`*sfx eboulis\n*set tre_recul\n*shake 6\nUn mètre vingt.\nLEI: Tu vois. Même ça, elle l'a mal pris.`);
  F.tre_v = 3; F.tre_passe = 1; gagne('tre_pont', 20); await D(`${i ? '' : 'LEI: Je sais.\n'}*wait 900
LEI: Les cornets de l'orgue. Ceux qui vont porter ses voix. C'est moi qui les ai dessinés. L. M., en bas à droite.
*wait 500
LEI: Ça, tout le monde le sait. Ce que je n'ai dit à personne, c'est que je les trouvais beaux. J'ai accroché le plan au-dessus de mon lit. Pendant deux ans.
*wait 500
LEI: Même maintenant. À Istanbul, quand Nermin a levé son marteau, j'ai regardé ailleurs. J'ai pensé : ils sont si bien faits.
*wait 900
*sfx pierre
*sfx mecanisme
*shake 12`); F.tre_joint = 1; await D(`*wait 3200
Les deux moitiés se touchent. Une poussière tombe, puis plus rien. On dirait que ça n'a jamais été cassé.
*wait 500
LEI: On ne raconte ça à personne.
On ne raconte quoi ?
*wait 300
Le pont n'a pas bougé. Il doit faire la différence.`);
}

/* ================= LES QUATRE PORTES ================= */
R('etn_portes', {
  ch: 18, name: 'La salle des quatre portes', bg: 'bg_etn_portes', amb: 'temple', music: () => F.tre_tu ? 'emotion' : 'temple', sc: [690, 285, 1000, 480], fx: [['dust', 34, '255,225,160']],
  walk: [[70, 745], [170, 702], [1795, 702], [1850, 725], [1835, 800], [1800, 890], [1750, 960], [1650, 1045], [285, 1045], [155, 985], [125, 900], [55, 830]],
  obs: [rond(960, 800, 270, 38)],
  fg: [{ z: 836, p: [[640, 636], [700, 614], [960, 606], [1230, 614], [1284, 640], [1284, 668], [1220, 688], [1195, 720], [1200, 775], [1225, 785], [1222, 818], [960, 838], [695, 815], [695, 782], [722, 770], [725, 720], [700, 686], [642, 666]] }, { z: 2000, p: [[0, 825], [80, 830], [115, 900], [140, 990], [210, 1000], [255, 1045], [270, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 770], [1850, 850], [1800, 900], [1770, 965], [1720, 990], [1660, 1050], [1645, 1080], [1920, 1080]] }],
  entry: { def: [420, 930, 'r'], etn_pont: [420, 930, 'r'], etn_colonne: [742, 725, 'f'], etn_orgue: [1210, 725, 'f'], etn_coeur: [290, 725, 'f'] },
  first: `Quatre portes de bronze, et une lumière de fin d'après-midi. Il est onze heures vingt du soir, et nous sommes sous une montagne.
LEI: D'où vient-elle ?
*pose pense
Du mica. La lueur de la lave remonte par un puits, elle rebondit sur mille petits miroirs, et elle arrive ici fatiguée et dorée.
LEI: Le feu, la mer, l'air, la terre.
Zeus, Nestis, Héra, Hadès. Comme sur les piliers. Et sous la porte de la vague, un paquet de câbles noirs, gros comme mon bras.
LEI: Du quarante millimètres. Il a tiré ça depuis le puits. Là-dessous, il y a un émetteur. Un vrai.`,
  actors: { lei: { c: 'LEI', x: 1350, y: 900, flip: true, talk: () => treizLeila(), look: `Elle a posé l'oreille sur un câble. Elle fait la grimace de quelqu'un qui goûte une soupe.`, pensee: 'Faire le point avec Leïla|Regarder Leïla' }, val: { c: 'VAL', x: 560, y: 910, manies: [], if: () => F.tre_tu, talk: () => treizVale(), look: `Il marche derrière nous. Quand on se retourne, il s'arrête, comme s'il ne voulait pas déranger.`, pensee: 'Parler à Vale' } },
  props: {   // art/tools/portes_etna.py : ils partent quand la porte cède
    gonds: { img: 'pr_tre_gonds', x: 292, y: 633, h: 314, z: 1, if: () => !F.tre_froid && !dejaOuverte('etn_portes1_flamme') }, gonds2: { img: 'pr_tre_gonds_n', x: 292, y: 631, h: 310.5, z: 1, if: () => F.tre_froid && !F.tre_pfo && !dejaOuverte('etn_portes1_flamme') },
    glace: { img: 'pr_tre_glace', x: 739, y: 693, h: 468, z: 1, if: () => !F.tre_fondu && !dejaOuverte('etn_portes1_vague') },
  },
  hs: {
    flamme: { n: 'la porte de la flamme', p: [[140, 690], [140, 420], [180, 300], [295, 232], [410, 300], [440, 420], [440, 690]], at: [290, 716, 'b'], look: () => D(F.tre_pf ? `Ouverte. Un couloir rouge, court, avec une lumière qui bouge au bout.` : `Des flammes de bronze, hautes comme moi. À deux mètres, je sens déjà mes sourcils. Les gonds sont rouges. Ils ont gonflé dans la pierre.`), use: () => treizPorte('flamme'), exit: () => treizPorte('flamme'), on: { tre_eau: () => treizOuvre('flamme'), tre_tasse: `La tasse est vide. Souffler dessus ne suffira pas.`, etn_lampe2: `Du feu sur du feu. Je connais des diplomates qui font ça.`, tre_pierre: `La pierre rougit. Je la retire. C'était la seule que j'avais.`, '*': `Ça brûlerait avant d'arriver.` }, pensee: { go: 'Passer la porte de la flamme', look: 'Examiner la porte brûlante' } },
    vague: { n: 'la porte de la vague', p: [[580, 612], [580, 440], [640, 310], [745, 252], [850, 310], [905, 430], [905, 606], [700, 608]], at: [742, 720, 'b'], look: () => D(F.tre_pv ? `Ouverte. Il en sort une lumière verte et une odeur de port.` : `Une vague qui va retomber depuis deux mille quatre cents ans. Les gonds sont pris dans la glace. De la vraie glace, bleue, épaisse comme un dictionnaire. Kessler a fait passer ses câbles par un trou de rat, à côté.`), use: () => treizPorte('vague'), exit: () => treizPorte('vague'), on: { etn_lampe2: () => treizOuvre('vague'), tre_pierre: `Taper dessus ? La glace, ça se casse avec le bruit d'un pays qui déclare la guerre. On nous entendrait.`, fouet: `*sfx fouet\nUn éclat. À ce rythme, j'ouvre à l'Épiphanie.`, '*': `Sur de la glace, il faudrait quelque chose de chaud.` }, pensee: { go: 'Passer la porte de la vague', look: 'Examiner la porte gelée' } },
    nuages: { n: 'la porte des nuages', p: [[1050, 606], [1050, 430], [1110, 310], [1210, 252], [1315, 310], [1375, 430], [1375, 685], [1285, 685], [1285, 640]], at: [1210, 720, 'b'], look: () => D(F.tre_pn ? `Ouverte. Au bout, ça bourdonne. On dirait une cathédrale qui se racle la gorge.` : `Des nuages, soufflés par personne. Devant la porte, au ras du sol, il y a une fente d'où sort un vent terrible. Il s'écrase contre les battants et il les tient fermés.`), use: () => treizPorte('nuages'), exit: () => treizPorte('nuages'), on: { tre_pierre: () => treizOuvre('nuages'), etn_lampe2: `*sfx souffle\nLa flamme se couche, et elle a bien raison.`, tre_tasse: `La tasse part toute seule. Je la rattrape au vol. De la Saxe.`, '*': `Le vent me le renvoie dans les bras. Il faudrait quelque chose de lourd, de très terrestre.` }, pensee: { go: 'Passer la porte des nuages', look: 'Examiner la porte qui souffle' } },
    montagne: { n: 'la porte de la montagne', p: [[1505, 685], [1505, 420], [1560, 300], [1655, 232], [1760, 300], [1805, 420], [1805, 690]], at: [1655, 716, 'b'], look: tour(`L'Etna, en bronze. Kessler est arrivé par là, avec ses échelles, ses caisses et son courant. Il a soudé la porte derrière lui, pour ne pas être dérangé.`, `Derrière, on entend le moteur du puits, et deux hommes qui jouent aux cartes. L'un triche. L'autre le sait.`), use: () => treizPorte('montagne'), exit: () => treizPorte('montagne'), on: { tre_pierre: `De la terre sur de la terre. Elle ne remarque même pas.`, cloche: `Pas pour frapper aux portes.`, '*': `« Donne à chacune ce qui lui manque. » À la terre, il manque l'air.` }, pensee: { go: 'Essayer la porte de la montagne', look: 'Écouter à la porte de la montagne' } },
    table: { n: 'la table ronde', p: [[640, 640], [960, 606], [1285, 640], [1220, 690], [1200, 780], [1222, 818], [960, 838], [695, 815], [725, 700]], at: [960, 860, 'b'], near: 1, look: () => D(`Trois cercles gravés, vides, et une phrase qui fait le tour. Je fais le tour aussi.
« La Haine garde les portes. L'Amour les ouvre. Donne à chacune ce qui lui manque. »
*set tre_table
*pose pense
Le feu brûle, il lui manque l'eau. L'eau gèle, il lui manque le feu. L'air ne tient pas en place, il lui manque la terre. Et la terre étouffe.
LEI: À chacune son contraire.
C'est un programme de mariage, ou de chimie.`), use: () => D(`Je pose les deux mains à plat. Le même bourdonnement que dans mes semelles, mais plus haut. Il monte depuis tout à l'heure.`), pensee: { look: 'Lire ce qui est gravé sur la table > Relire la phrase de la table', use: 'Poser les mains sur la table' } },
    cables: { n: 'les câbles', r: [880, 560, 60, 70], at: [935, 740, 'b'], look: `Six câbles noirs. Ils viennent de la porte de la montagne, ils longent le mur, et ils plongent par un trou de rat, à côté de la vague. Il y a une étiquette tous les mètres. Cet homme étiquette même ses fuites.`, use: () => D(F.tre_tu ? `Ils sont morts. On peut marcher dessus.` : `LEI: Si tu les coupes, il en a d'autres, et il saura où nous sommes. Il faut les prendre par le bout, là où ils parlent.`), pensee: { use: 'Couper les câbles', look: 'Suivre les câbles des yeux' } },
    lumiere: { n: 'la lumière dorée', p: [[120, 0], [260, 0], [560, 330], [540, 400], [60, 250], [60, 200]], look: `Elle tombe toujours au même endroit, sur la porte de la flamme. Un matin d'il y a deux mille ans, quelqu'un a dû trouver ça joli, et ne pas le noter.` },
    clef: { n: 'les clefs de voûte', r: [715, 178, 65, 78], look: `Les architectes en mettent une au sommet de chaque arc. Si on l'enlève, tout descend. C'est la pierre qui travaille le plus, et c'est la seule que personne ne regarde.` },
    piliers: { n: 'les piliers', r: [915, 185, 125, 420], look: `Un pilier entre chaque porte. À la hauteur des yeux, on a gravé des traits, dans tous les sens. Des tailles d'enfants. Il y avait des enfants, ici. Ils grandissaient de trois doigts par an.` },
    ombre: { n: `l'ombre de la table`, p: [[1200, 780], [1300, 772], [1420, 782], [1470, 800], [1400, 818], [1220, 832]], look: `Elle est plus longue que la table. Et si je lève la main, elle ne bouge pas tout de suite. Elle y réfléchit.
LEI: C'est le mica.
C'est le mica.` },
    retour: { n: 'le chemin du pont', r: [0, 200, 60, 600], at: [110, 860, 'l'], exit: 'etn_pont', look: `Le porche, et derrière lui, le pont. Il est toujours entier. J'ai vérifié deux fois.`, pensee: 'Retourner au pont' },
  },
});
function treizPorte(k) {
  if (k === 'flamme') return F.tre_pf ? go('etn_coeur', 'etn_portes') : D(`*pose shock\nJe retire ma main. J'en avais besoin entière.\nIl lui faudrait un peu d'eau.`);
  if (k === 'vague') return F.tre_pv ? go('etn_colonne', 'etn_portes') : D(`*pose pousse\n*sfx rate\nLa glace tient tout. J'ai deux empreintes de mains gelées, et rien d'ouvert.`);
  if (k === 'nuages') return !F.tre_pn ? D(`*pose pousse\n*sfx souffle\nLe vent pousse dans l'autre sens. Il ne se fatigue pas. Moi si.\nLEI: Tu peux essayer de tirer.\nJ'essaie. Ça se tire encore moins.`) : go('etn_orgue', 'etn_portes');
  return D(F.tre_tu ? `*pose pousse\nElle ne bouge pas. « Et la terre étouffe. » Il lui faudrait de l'air, beaucoup d'un coup. Le soupir d'une montagne, par exemple.` : treizTour('tre_mo', [`Il lui manque de l'air. Je souffle.\n*wait 600\nLEI: Tu viens de souffler sur une porte.\nC'était une hypothèse.`, `Soudée. Et gardée. Ce sera pour la sortie.`]));
}
async function treizOuvre(k) {
  const f = { flamme: 'tre_pf', vague: 'tre_pv', nuages: 'tre_pn' }[k]; if (F[f]) return D(`Elle est ouverte. Je ne vais pas insister.`);
  F[f] = 1; gagne(f, 10);
  if (k === 'vague') return D(`*pose reach
La petite flamme blanche, contre le gond. La glace fait d'abord semblant de ne pas comprendre.
*sfx goutte
*wait 300
*sfx goutte
*sfx eau
*set tre_fondu
Puis elle pleure, et tout s'en va d'un coup.
*sfx porte
*ouvre vague
LEI: Du carbure, un peu de patience et un chapeau pour couper le courant d'air. On devrait mettre ça au programme.`);
  if (k === 'nuages') { lose('tre_pierre'); return D(`*pose crouch
*sfx pierre
Je couche le balustre dans la fente. Il y entre comme s'il en sortait.
*wait 400
Le vent s'arrête. C'est très étrange, un vent qui s'arrête. On se penche en avant, et on n'a plus rien pour s'appuyer.
*sfx porte
*ouvre nuages
Les nuages s'écartent, sans bruit.
LEI: Tu entends ?
*sfx radio
VOI: ... Haut-parleur quatre, contrôle. Fünf, sechs, sieben.
Oui. Il a commencé ses vocalises.`); }
  lose('tre_eau'); give('tre_tasse', 1); return D(`*pose reach
*sfx vapeur
*shake 4
Quatre gorgées d'eau, sur une porte de deux tonnes. Je m'attendais à un petit bruit.
*wait 400
*set tre_froid
Tout le bronze est passé du rouge au noir, en une seule fois, avec un grand soupir de soulagement.
*sfx porte
*set tre_pfo
*ouvre flamme
LEI: Avec une tasse de thé.
Avec une déesse. La tasse aidait.`);
}

/* ================= LA COLONNE DE COLAPESCE ================= */
R('etn_colonne', {
  ch: 18, name: 'La colonne de Colapesce', bg: 'bg_etn_colonne', amb: 'lagune', music: () => F.tre_tu ? 'emotion' : 'lagune', get sc() { return treizHaut ? [0, 212, 1000, 212] : [822, 290, 1000, 425]; }, fx: [['dust', 26, '150,255,235']],
  walk: [[95, 832], [1780, 826], [1830, 850], [1825, 930], [1760, 985], [1715, 1045], [70, 1045], [60, 900]],
  obs: [pave(285, 838, 555, 872), pave(700, 848, 850, 864), pave(1590, 850, 1760, 870)],
  fg: [{ z: 2000, p: [[1920, 945], [1850, 965], [1790, 1010], [1745, 1040], [1730, 1080], [1920, 1080]] }, { z: 815, p: [[0, 500], [90, 520], [110, 600], [125, 700], [130, 765], [80, 772], [70, 800], [0, 805]] }],
  entry: { def: [220, 920, 'r'], etn_portes: [220, 920, 'r'], haut: [1290, 850, 'f'] },
  first: `Une mer. Sous une montagne. Verte, éclairée par-dessous, avec des temples dedans jusqu'au toit.
LEI: C'est la mer Ionienne ?
Un bras. Elle passe sous la côte. Elle vient voir.
*wait 400
Et au milieu, une colonne. Je cherche une comparaison. Il n'y en a pas : on ne fait pas de colonnes de cette taille, parce qu'il n'y a rien d'assez lourd à mettre dessus.
LEI: Et là, devant, trois tonnes de matériel électrique. Il a branché ça à côté de l'eau.
*wait 300
LEI: C'est très mal. C'est très bien fait, mais c'est très mal.
SBI: Chut !
Un homme en gris, debout devant l'émetteur, un casque sur les oreilles. Il ne s'est pas retourné. Il a seulement levé un doigt.`,
  actors: {
    lei: { c: 'LEI', x: 1010, y: 905, flip: true, if: () => !F.tre_pret || F.tre_tu, talk: () => treizLeila(), look: tour(`Elle a trouvé un émetteur de vingt kilowatts, refroidi à l'eau de mer. Elle essaie de le détester. Ça lui demande un effort.`, `Elle compte les lampes de l'émetteur, et elle hoche la tête à chacune. On dirait qu'elle les salue.`), pensee: 'Faire le point avec Leïla|Regarder Leïla', on: { etn_essai: () => treizCouper() } },
    lei2: { c: 'LEI', x: 890, y: 895, flip: true, if: () => F.tre_pret && !F.tre_tu, talk: tour(`LEI: Tu es encore là ? Va lui parler. Tu sais très bien énerver les gens, c'est le moment.`, `LEI: Indy. File.`), look: `Elle a pris la place de l'opérateur, ou tout comme. Elle a remonté ses manches. J'ai connu des chirurgiens moins rassurants.`, pensee: 'Parler à Leïla|Regarder Leïla' },
    ope: { c: 'SBI', x: 590, y: 868, flip: true, manies: [], if: () => !F.tre_releve && !F.tre_tu, talk: () => treizOpe(), look: tour(`L'opérateur. Casque sur les oreilles, crayon derrière, tasse vide à la main. Il écoute le vide avec beaucoup de sérieux.`, `Il a des cernes comme des valises diplomatiques. Et un petit manuel dans la poche de poitrine. Il le connaît jusqu'à la page un.`), pensee: `Parler à l'opérateur > Reparler à l'opérateur|Observer l'opérateur`, on: { fouet: `Il tourne le dos. On ne frappe pas un homme qui a un casque. C'est comme frapper quelqu'un qui dort.`, etn_essai: `Si je lui donne le disque comme ça, il écoutera un homme qui demande du thé. Il faut d'abord le faire parler autrement.`, tre_tasse: `SBI: Elle est vide.\nOui.\nSBI: La mienne aussi.\nNous partageons un moment.`, '*': `SBI: Ce n'est pas dans le manuel.` } },
  },
  props: {
    casque: { get img() { return (treizCasque() || [])[2] === 26 ? 'pr_etn_casque_pose' : (treizCasque() || [])[3] ? 'pr_etn_casque_g' : 'pr_etn_casque'; }, get x() { return treizCasque()[0]; }, get y() { return treizCasque()[1]; }, get h() { return treizCasque()[2]; }, get z() { return F.tre_casque ? 903 : F.tre_releve ? 862.5 : 868.5; }, ombre: 0, if: () => !!treizCasque() },
    tassope: { img: 'it_tre_tasse', get x() { return treizTasse()[0]; }, get y() { return treizTasse()[1]; }, h: 17, get z() { return treizTasse()[2]; }, ombre: 0, if: () => !F.tre_tu },
    fouet: { img: 'pr_etn_fouet', x: 1037.5, y: 843, h: 387, z: 790, ombre: 0, if: () => F.tre_corde && !F.tre_monte && !F.tre_tu },
    emetteur: { img: 'pr_tre_emetteur', x: 420, y: 868, h: 375, n: `l'émetteur`, at: [600, 905, 'l'], look: () => D(treizTour('tre_em', [`Une armoire de deux mètres, pleine de lampes, avec deux tuyaux qui boivent dans la lagune. Il ronronne.
LEI: Vingt kilowatts. Avec les conduits de pierre pour antenne, il couvre tout, de Gibraltar à Beyrouth.
LEI: Et il a peint les boutons en gris. Tous. Quel genre d'homme peint les boutons en gris ?`, `Une plaque : douze fréquences. En face de chacune, le nom d'une station. Radio-Rome, Tunis, Marseille, Le Caire. À 23 h 57, il parle à leur place à toutes.`])), use: () => treizEmetteur(), on: { tre_eau: `Verser de l'eau sur vingt kilowatts, à côté d'une lagune, en semelles de cuir. J'ai un collègue qui a fait ça. Il y a une bourse à son nom.`, fouet: `LEI: Non.\nJe n'ai encore rien fait.\nLEI: Tu as levé le bras. Si tu le casses, il a un second émetteur dans un camion. Il nous le faut debout.`, '*': `LEI: Ne mets rien là-dedans. S'il te plaît. Rien.` }, pensee: { use: `Se servir de l'émetteur`, look: `Examiner l'émetteur > Lire la plaque` } },
    standard: { img: 'pr_tre_standard', x: 775, y: 862, h: 200, n: 'le standard', at: [775, 905, 'b'], look: tour(`Un standard de campagne. Quarante prises, quatre fils, et une petite platine pour passer un disque sur la ligne. Tout ce qui se dit dans cette montagne passe par ici.`, `Les étiquettes sont de sa main. Majuscules, encre violette. « Micro K. » « Cires. » « Platine. » « Micro opérateur. »`), use: () => treizBranche(), on: { etn_essai: () => treizCouper(), tre_message: `LEI: Il est déjà sur la platine. N'y touche plus, il tient par un fil. C'est vraiment un fil.`, fouet: `Couper la ligne, c'est le prévenir. J'aimerais mieux la lui rendre.`, '*': `Ça ne se branche pas.` }, pensee: { use: `Toucher aux fils du standard`, look: 'Examiner le standard' } },
    the: { img: 'pr_tre_the', x: 1675, y: 868, h: 175, n: 'la table à thé', at: [1530, 890, 'r'], look: () => D(`Une table pliante, un réchaud, un service de Saxe. Et un journal plié. Il est daté de demain.${has('tre_tasse') || has('tre_eau') || F.tre_pf ? '' : ' Une des tasses est propre.'}`), take: () => { if (has('tre_tasse') || has('tre_eau')) return D(`J'ai déjà une tasse. Deux, ce serait un cambriolage.`); give('tre_tasse'); return D(`*sfx verre
J'emprunte une tasse.
LEI: Tu voles la vaisselle d'un criminel de guerre ?
La guerre n'a pas commencé. Pour l'instant, c'est la vaisselle d'un marchand d'art.`); }, open: async () => { if (!await trouve('journal_tre')) return D(`Je l'ai lu. Je n'aime pas connaître la fin.`); await D(`Un journal du 18 juillet, encore frais. Deux flottes, une collision, trois déclarations de guerre.
*wait 400
Il y a un blanc, au milieu d'une colonne. Il manque le nombre des noyés.
LEI: Il attend de savoir.
Il est consciencieux.`); }, pensee: { take: 'Emprunter une tasse', open: 'Déplier le journal de demain', look: 'Regarder la table à thé' } },
  },
  hs: {
    colonne: { n: 'la colonne fendue', p: [[965, 660], [1015, 240], [950, 130], [960, 50], [1630, 50], [1600, 110], [1530, 200], [1550, 450], [1580, 680], [1200, 690]], at: [1290, 850, 'b'], look: tour(`Trente mètres de tour. Elle monte dans la roche, et elle porte tout : la montagne, les vignes, Catane, et une dame qui fait de la soupe.
LEI: Il y avait un garçon, chez nous aussi on la raconte. Moitié homme, moitié poisson. Un roi jetait des choses dans la mer pour le voir plonger.
Colapesce. Un jour, il est remonté dire que la Sicile tenait sur trois colonnes, et qu'une des trois était fendue. Puis il est redescendu la tenir.
LEI: Et ?
Et il n'est pas remonté. Quand la terre tremble, les gens disent qu'il change d'épaule.`, `La fente part du haut et descend de travers, jusqu'aux mains. Elle s'arrête aux mains.`), use: () => treizGrimper(), on: { fouet: () => treizAnneau() }, pensee: { use: 'Grimper à la colonne', look: 'Lever les yeux sur la colonne > Suivre la fissure' } },
    mains: { n: 'les empreintes de mains', p: [[1210, 500], [1230, 450], [1310, 400], [1380, 375], [1470, 430], [1480, 560], [1490, 660], [1430, 640], [1350, 590], [1330, 480]], at: [1350, 850, 'b'], near: 1, look: tour(`Six mains, enfoncées dans la pierre, profondes de cinq centimètres. Pas sculptées. Enfoncées. Les doigts ont glissé un peu avant de tenir.
LEI: Six mains. Il était seul, ton garçon ?
Il est resté longtemps. Il a changé de prise.`, `Celles du haut ont la taille de mon chapeau. Celles du bas, celle d'un couvercle de tonneau. Il a grandi, ici.
*wait 500
Je préfère ne pas faire le calcul.`), use: () => treizGrimper(), pensee: { use: 'Mettre les mains dans les empreintes', look: 'Regarder les mains dans la pierre' } },
    anneau: { n: `l'anneau de fer`, p: [[1015, 340], [1175, 315], [1180, 470], [1040, 480]], at: [1075, 850, 'b'], look: `Une plaque de bronze, quatre rivets, et un anneau où passerait un bœuf. La chaîne part vers les temples. On a amarré la Sicile, pour le cas où.`, on: { fouet: () => treizAnneau(), '*': `C'est à quatre mètres du bord, au-dessus de l'eau. Il faudrait un bras plus long. Ou plus souple.` }, use: `Quatre mètres d'eau entre lui et moi. Je n'ai pas les bras.`, pensee: { use: `Attraper l'anneau`, look: `Examiner l'anneau de fer` } },
    chaine: { n: 'la chaîne', p: [[310, 540], [460, 610], [620, 625], [820, 560], [1000, 450], [1010, 480], [850, 590], [640, 645], [450, 635]], look: `Chaque maillon est grand comme un fauteuil. Elle n'est pas rouillée, elle est polie. Quelque chose tire dessus, de temps en temps.` },
    lagune: { n: 'la lagune', p: [[130, 640], [960, 640], [960, 690], [1590, 690], [1760, 700], [1740, 780], [900, 785], [130, 765]], at: [1230, 840, 'b'], near: 1, look: tour(`Elle est si claire qu'on ne voit pas la surface. On voit seulement les temples trembler.`, `Il y a quelque chose qui brille, au bord, entre deux algues. Petit. Rond.
*set tre_brille`), use: async () => { if (connait('anneau_cola')) return D(`Elle est froide, et très salée. Les larmes de Nestis. Elle avait de la réserve.`); await D(`*pose crouch
*sfx eau
Je plonge le bras jusqu'à l'épaule. Du sable. Une algue. Un cercle froid.
*wait 300
Un anneau d'or, avec un poisson gravé. Un roi l'a jeté là pour voir si on irait le chercher.
LEI: Et on est allé le chercher.
Il n'a jamais su que c'était un jeu.`); await trouve('anneau_cola'); }, on: { tre_tasse: () => { lose('tre_tasse'); give('tre_eau'); return D(`*pose crouch
*sfx eau
Une tasse d'eau verte. Elle éclaire le fond de la porcelaine.
LEI: Tu as soif ?
Pas moi. Une porte.`); }, tre_eau: `La tasse est pleine. C'est une tasse, pas un seau.`, cloche: `Sous l'eau, elle ne dirait rien. C'est peut-être ce qu'il lui faudrait. Mais ce n'est pas à moi de choisir.`, '*': `Ça coulerait. Tout coule, ici, et rien ne se perd. On l'a déjà vu à Mozia.` }, pensee: { use: `Plonger le bras dans l'eau`, look: `Regarder au fond de l'eau` } },
    temples: { n: 'les temples noyés', p: [[100, 340], [310, 340], [620, 260], [780, 270], [780, 390], [950, 430], [900, 500], [560, 560], [220, 630], [110, 480]], look: `Une rotonde, un viaduc, des escaliers. Rien n'est tombé. L'eau est montée, et les gens sont partis en fermant les portes. J'aimerais avoir un mois, un scaphandre et une époque plus calme.` },
    lumiere: { n: 'les rayons', p: [[380, 380], [600, 140], [700, 160], [560, 380]], look: `De la lumière, à minuit moins vingt. Elle ne vient pas d'en haut. Elle vient de l'eau.
LEI: Des animaux minuscules, qui brillent quand on les dérange.
Alors ce soir, on les dérange beaucoup.` },
    marches: { n: `l'escalier noyé`, p: [[1590, 620], [1640, 330], [1880, 250], [1880, 420], [1720, 480], [1620, 630]], look: `Un escalier qui descend dans l'eau et qui continue. Quelqu'un avait l'habitude d'arriver par là. À pied.` },
    quai: { n: 'le bord du quai', r: [130, 768, 760, 42], look: `Des blocs taillés, usés par des cordes. On a chargé des bateaux, ici. Sous une montagne. Je relis cette phrase plus tard, à tête reposée.` },
    tuyaux: { n: `la bouche d'air`, p: [[1640, 0], [1900, 0], [1900, 40], [1720, 80], [1630, 100]], look: () => D(`Au-dessus de la colonne, un trou noir, bien rond. De là descend un bourdonnement. La colonne entre dans l'orgue par le bas, comme un pied dans une chaussure.
*set tre_trou`), pensee: 'Regarder le trou au-dessus de la colonne' },
    retour: { n: 'derrière les rochers, le couloir de glace', r: [0, 500, 125, 300], at: [150, 900, 'l'], exit: 'etn_portes', look: `Le couloir de glace. Il fond gentiment.`, pensee: 'Retourner aux quatre portes' },
  },
});
/* le casque de l'opérateur suit sa tête (mesurée sur ses planches), passe dans sa main puis dans celle d'Indy, et finit posé sur le standard */
let treizHaut = 0, treizDonne = 0;
const treizVers = a => a.va ? !!a.flip : G.talk && G.talk.actor === a || Math.abs(G.hero.x - a.x) < 520 ? G.hero.x < a.x : !!a.flip;
function treizCasque() {
  if (F.tre_tu) return null; if (F.tre_releve || F.tre_casque && G.time - treizDonne > 2 && treizDonne) return [752, 669, 26, 0]; const a = G.tmpActors._SBI || ROOMS.etn_colonne.actors.ope, H = depthH(868) * 1.01, fl = treizVers(a), s = fl ? -1 : 1;
  if (F.tre_casque) { treizDonne = treizDonne || G.time; const u = doux((G.time - treizDonne - .5) / .5), w = doux((G.time - treizDonne - 1.5) / .5), [x, y] = mainDe(ROOMS.etn_colonne.actors.ope), [mx, my] = mainHero(); const px = x + (mx - x) * u, py = y + (my - y) * u + 24; return [px + (752 - px) * w, py + (669 - py) * w, .16 * H, fl]; }
  const g = GESTE.SBI, t = g ? G.time - g.t : 9, k = t < 0 ? g.i : 0; let dx = k === 2 || k === 3 ? -.027 : k ? 0 : -.02, dy = .005;
  if (g && g.i === 5) { const u = t < 0 ? doux((t + 2.45) / .4) : 1 - doux((t - .45) / .45); dx = -.02 + .055 * u; dy = .005 - .08 * u; }
  return [a.x + s * dx * H, a.y - (.8326 + dy) * H, .185 * H, fl];
}
/* sa tasse vide : dans la main qui ne bouge pas, ou sur le standard quand il fait un geste */
const treizTasse = () => { const a = G.tmpActors._SBI || ROOMS.etn_colonne.actors.ope, g = GESTE.SBI, H = depthH(868) * 1.01; return F.tre_releve || g && g.t > G.time - .9 || a.va ? [718, 667, 862.6] : [a.x + (treizVers(a) ? -1 : 1) * .117 * H, a.y - .435 * H, 868.6]; };
async function treizOpe() {
  if (!F.tre_ope) { F.tre_ope = 1; await D(`SBI: Chut. J'écoute.
*wait 500
SBI: ... Rien. Il n'y a rien. Dix-neuf heures que je suis debout ici. On m'avait dit huit.
Il a parlé sans retirer son casque. Il a dit tout ça beaucoup trop fort.`); }
  await tree('tre_ope', [
    { q: 'Qui vous donne les ordres ?', a: `SBI: La voix. Dans le casque. Monsieur Kessler dit une chose, je la fais. Il ne la dit jamais deux fois.
Et s'il la dit deux fois ?
SBI: Alors ce n'est pas lui.
*geste SBI 3
SBI: C'est dans le manuel. Page un.
*set tre_page` },
    { q: `Et si quelqu'un l'imitait ?`, if: () => F.tre_page, a: `*wait 500
SBI: Impossible. Il n'y a que nous qui faisons ça.` },
    { q: 'Vous savez ce que vous allez diffuser ?', a: `SBI: Des essais. Des voix. On m'a dit : c'est du théâtre.
*wait 400
SBI: Il y en a une qui crie « feu », en anglais. L'acteur est très bon.
LEI: Ce n'est pas un acteur. C'est un amiral. Il commandait un tir de salut.
*wait 500
SBI: Ah.
Il remonte le son, pour ne plus nous entendre.` },
    { q: 'On nous envoie régler ce sifflement.', if: () => voie('ruse') && F.tre_vu && !F.tre_tech, a: `SBI: Quel sifflement ?
LEI: Vous n'avez donc pas reçu ma note de mardi ? Celle sur les parasites dans votre casque.
*wait 400
*geste SBI 5
SBI: Enfin ! J'ai fait trois rapports ! Le quatrième fil ! Ça me rentre dans la dent !
LEI: Gardez le casque. Je vérifie les branchements.
SBI: C'est tout ce que je demande.
*set tre_tech` },
    { q: 'Je suis la relève.', if: () => !voie('ruse') && F.tre_vu, a: () => treizReleve(), do: () => 'end' },
    { q: 'Bon courage.', end: 1, a: `SBI: Chut.` },
  ]);
}
async function treizReleve() {
  gagne('tre_releve', 10); treizDonne = 0; await D(`*walk 748 902 l
*wait 400
Pour la première fois, il se retourne.
SBI: Vous n'avez pas l'uniforme.
Il n'y en a plus. Il en a donné quatre aux géologues.
*wait 500
SBI: C'est vrai. Je les ai vus. Ils avaient des cartons.
SBI: Et la dame ?
LEI: Je suis le manuel.
*wait 500
Il a réfléchi. On voyait passer les dix-neuf heures, une par une, au fond de ses yeux.
SBI: Page un, il ne dit jamais deux fois la même chose. Page deux, il n'y a pas de page deux.
*geste SBI 2
*wait 350
*sfx declic
*set tre_casque
*pose reach
Il m'a mis le casque dans les mains, encore chaud. Il a pris sa petite valise. Il a salué l'émetteur.
SBI: La théière est à moi. Le reste est à lui.
*sort SBI retour
*set tre_releve
LEI: Tu lui as rendu service, tu sais. Dans une heure, il sera le seul homme en gris de Sicile à n'avoir rien vu.`);
}
/* --- ruse --- */
async function treizBranche() {
  if (F.tre_tu) return D(`Quatre fils morts. J'en prends un, pour refermer ma sacoche.`);
  if (!F.tre_vu) return D(`LEI: Je peux tout lui débrancher. Mais je ne sais pas encore ce qui parle à quoi. Allons d'abord voir son orgue. Et sa tête.`);
  if (!voie('ruse')) return D(voie('equipe') ? `LEI: Laisse. Avec quatre fils, je peux le gêner. Avec l'émetteur, je peux appeler tout le monde.` : `LEI: Il me faudrait une heure et du silence. Tu as dix minutes et un fouet. Regarde plutôt la colonne.`);
  if (F.tre_ligne) return D(F.tre_message ? `Tout est en place. Le disque recousu attend sur la platine.` : `LEI: Les fils sont bons. Il manque ce qu'on va lui faire dire. Tu as toujours son essai de voix ?`);
  if (!F.tre_tech) return D(`SBI: Ne touchez pas au standard ! Il est réglé !\nLui, il n'écoute que ce qui siffle. Il faudrait lui donner une raison de nous laisser faire.`);
  await D(`LEI: Écoute bien. Kessler doit s'entendre dans ses haut-parleurs, sinon il se méfie. Les ministres, eux, vont à la terre : ils n'en sortiront plus. Notre platine va dans le casque de l'opérateur.
Et le quatrième fil ?
LEI: Il reste le micro de l'opérateur, et il reste l'antenne. Il faut bien que la Méditerranée écoute quelque chose.`);
  const ok = await essai('branche', { titre: 'Quatre fils', aide: `Kessler doit s'entendre. Les ministres vont à la terre. Notre platine parle à l'opérateur. Et l'antenne prend ce qui reste.`, g: ['Micro de Kessler', 'Cires des ministres', 'Notre platine', `Micro de l'opérateur`], d: [`Casque de l'opérateur`, 'Antenne', `Haut-parleurs de l'orgue`, 'Prise de terre'], bon: [2, 3, 0, 1], bouton: 'Enfoncer les fiches', non: `LEI: Non. Relis à voix basse qui doit entendre qui.` });
  if (!ok) return D(`LEI: On se calme, on respire, on recommence. C'est quatre fils, pas une constitution.`);
  F.tre_ligne = 1; gagne('tre_ligne', 15); await D(`*sfx declic
*wait 300
SBI: Ah. Ça ne siffle plus.
Il sourit. Il a un beau sourire, cet homme. On ne s'en sert pas assez.
LEI: Pose le disque d'essai sur le standard. On va faire dire à Kessler qu'il faut couper l'émission.`);
}
async function treizCouper() {
  if (!voie('ruse') || F.tre_message) return D(F.tre_message ? `C'est fait. Il ne reste de l'original que des virgules.` : `LEI: Garde-le. C'est la seule fois où il a dit la vérité devant un micro.`);
  if (!F.tre_ligne) return D(F.tre_vu ? `LEI: Attends. Si les fils sont mal placés, c'est Kessler qui va s'entendre donner des ordres. Il adorerait.` : `LEI: Pas encore. Allons d'abord voir ce qu'il fabrique.`);
  await etnaEcouter(); await D(`LEI: On ne peut coller que des mots qu'il a dits. Pas un de plus. Le reste, je le jette.
Il faut que l'opérateur coupe l'émission en croyant obéir à Kessler.`);
  const ok = await essai('faux', { titre: 'La voix de son maître', aide: `Composez cinq phrases avec les mots exacts de Kessler. Vous pouvez quitter l’épreuve pour réécouter le disque dans la sacoche.`, entete: 'Essai, K.', bouton: 'Coudre et passer au casque', lignes: [
    { nom: 'Le début', choix: ['« Ici monsieur Kessler. »', '« Ici Kessler. »', `« C'est moi, Kessler. »`], bon: 1, non: `Il n'a jamais dit ce mot-là. Il a dit son nom, très sèchement.` },
    { nom: 'Le doute', choix: ['« On imite ma voix. »', `« Quelqu'un imite ma voix. »`, '« Ma voix est fausse. »'], bon: 1, non: `Ce mot n'est pas sur la cire. Il a dit « quelqu'un imite », et il a dit « ma voix ».` },
    { nom: 'La règle', choix: [`« N'obéissez à aucun ordre. »`, `« N'écoutez plus personne. »`, `« N'obéissez à personne. »`], bon: 0, non: `Ce mot-là, il ne l'a pas dit. « N'obéissez à aucun », oui. Ensuite, on coud autre chose.` },
    { nom: 'La page un', choix: ['« Je ne répète jamais. »', '« Un client se donne une seule fois. »', '« Un ordre se donne une seule fois. »'], bon: 2, non: `L'opérateur connaît la page un par cœur. Il attend la phrase exacte.` },
    { nom: 'La fin', choix: ['« Maintenant, du thé. »', '« Maintenant, coupez ce courant. »', '« Maintenant, coupez tout. »'], bon: 1, non: `Il faut que tout s'éteigne, et il n'a pas dit « tout ». Il s'est plaint d'un courant d'air. Il suffit de retirer l'air.` }] });
  if (!ok) return D(`LEI: On réécoute, et on recommence. Je n'ai qu'une bobine de fil.`);
  F.tre_message = 1; lose('etn_essai'); give('tre_message', 1); gagne('tre_message', 20); await D(`N: Leïla a coupé la cire à la lame, au dixième de seconde. Elle a recousu les morceaux au fil blanc. Elle tirait la langue.
*sfx declic
*wait 300
KES: Ici Kessler. Quelqu'un imite ma voix. N'obéissez à aucun ordre. Un ordre se donne une seule fois. Maintenant, coupez ce courant.
*wait 500
LEI: Il y a un petit saut, à « courant ». C'était « courant d'air ».
On n'entend rien.
LEI: Moi, j'entends. Le professeur entendrait aussi.
*wait 500
*vers LEI 890 895
LEI: Je reste ici, et je le lance au bon moment. Il va demander l'antenne. Ce sera le moment. Toi, tu vas là-haut, et tu le fais parler jusqu'à vingt-trois heures cinquante-sept.
Je le fais parler de quoi ?
LEI: De lui.`); F.tre_pret = 1;
}
/* --- équipe --- */
async function treizEmetteur() {
  if (F.tre_tu) return D(`Il est chaud, il est muet, et il a l'air plus honnête comme ça.`);
  if (!F.tre_vu) return D(`LEI: Pas encore. S'il voit bouger une aiguille, là-haut, il saura. Allons d'abord voir à quoi il joue.`);
  if (!voie('equipe')) return D(voie('ruse') ? `LEI: L'émetteur obéit à l'opérateur, et l'opérateur obéit à une voix. Commençons par la voix. Le standard, à côté.` : `LEI: Je pourrais le régler autrement. Mais il a un second émetteur dans un camion, et un troisième dans la tête. C'est lui qu'il faut arrêter.`);
  if (F.tre_pret) return D(`LEI: Ils sont tous en ligne. Il y en a un qui mange. Va vite.`);
  if (!F.tre_releve) return D(`SBI: Halte ! Seul l'opérateur touche à l'émetteur !\nIl tient ses boutons comme d'autres tiennent leur chapeau, un jour de vent. Il faudrait lui offrir une bonne raison de se lever. Il en rêve depuis dix-neuf heures.`);
  await D(`LEI: J'ai donné un rendez-vous. À Palerme, à Tunis, à Istanbul, partout où je suis passée. J'ai dit : le 17, avant minuit, restez près d'un poste.
Sur quelle longueur d'onde ?
LEI: Je ne savais pas laquelle serait libre. J'ai dit : cherchez quelqu'un qui chante faux.`);
  const ok = await essai('radio', { titre: 'Le rendez-vous', aide: `Faites glisser l'aiguille. Les amis se sont retrouvés autour de quelqu'un qui chante faux.`, depart: 12, cible: 3, non: `Une vraie station. Très propre. Personne n'y chante faux.`, bouton: 'Appeler ici', stations: [
    { f: 22, nom: 'Radio-Rome', texte: 'Un ténor. Il chante juste, et il le sait. Entre deux airs, on félicite les vignes.' },
    { f: 38, nom: 'Radio-Bari', texte: 'Un orchestre à cordes, puis les nouvelles en arabe. Tout va bien partout, en deux langues.' },
    { f: 57, nom: 'Tunis', texte: 'Un oud. Un très bon oud. Quelqu\'un tourne une page.' },
    { f: 66, nom: 'Entre deux', texte: 'Du souffle. Et derrière, un homme qui chante « La donna è mobile », à côté, avec une immense sincérité.' },
    { f: 81, nom: 'Daventry', texte: 'La BBC. Un monsieur explique le cricket à l\'Empire. L\'Empire ne répond pas.' },
    { f: 93, nom: 'Le Caire', texte: 'Une chanteuse. Elle tient la même note depuis que nous écoutons. La salle pleure.' }] });
  if (!ok) return D(`LEI: Continue. C'est quelqu'un qui chante faux, mais de bon cœur. Ça s'entend entre deux stations sérieuses.`);
  gagne('tre_amis', 25); await D(`*vers LEI 890 895
*sfx radio
LEI: Ici L. M. Qui m'entend ?
*wait 700
*sfx morse
${F.aziz === 'preuve' ? `AZI: Tunis. C'est Aziz. Madame Mansour ? J'ai hésité à répondre. Puis je me suis dit que si je ne répondais plus, ils auraient gagné ça aussi.
LEI: Merci, Aziz.` : `AZI: Ici Aziz. Je suis sur la place, avec un fil de cuivre et trois carabiniers très intéressés. Je vous entends dans la fontaine.`}
${F.cale === 'cylindres' ? `NIN: Ici Nino. Celui qui chante, à Palerme, c'est mon frère. Moi, je vous écoute. Je n'ai pas dit que je vous pardonnais, dottore. J'ai dit que j'écoutais.` : `NIN: Dottore ! C'est Nino ! Celui qui chante, c'est Turi, mon frère ! On lui a dit d'arrêter, et puis on lui a dit de continuer !`}
REP: Istanbul. Nermin Telsiz. J'ai mis trente postes dans la rue. Les gens ont apporté des chaises.
FAH: Alexandrie ! Ici Fahmy ! ${F.archive === 'princeton' ? 'Mes archives sont en Amérique, je n\'ai plus rien à classer, je suis à vous toute la nuit !' : 'Je suis sous mon bureau, avec le standard de la bibliothèque. C\'est interdit. Je l\'ai écrit moi-même.'}
FON: Stromboli. On est neuf dans la cuisine. ${F.feu_midi === 0 ? 'Ils ne parlent toujours pas. Mais ils sont venus.' : 'Ils parlent tous en même temps. C\'est insupportable. Continuez.'}
CAP: Ici Zammit, en mer, sur un bateau qui flotte ! Dites-moi qui il faut couler !
ROC: ${F.ouvriers === 'secours' ? 'Rocco. On est sous vos pieds, avec les pioches. Le petit Melo a voulu venir. Il chante, lui aussi. Je vous préviens.' : 'Rocco. On a mis un cornet contre la paroi. Le petit Melo est là, sur une chaise. Il dit bonsoir au professeur.'}
*wait 600
LEI: Écoutez-moi. Dans douze minutes, un homme va parler avec douze voix volées. On ne peut pas le couper. On peut faire assez de bruit pour que personne ne l'entende.
CAP: Des injures ?
LEI: Mieux. Une chanson. Chacun une note, une seule, et on la tient.
*wait 400
NIN: Laquelle ?
*wait 700
LEI: Celle d'une petite fille. Il en manque une à la fin. On s'arrangera.
*wait 500
FAH: Je n'ai chanté qu'une fois, à mon mariage. Ma femme s'en souvient encore.
LEI: Ce sera parfait, docteur.
*wait 400
LEI: Va, Indy. Il y a quatre claviers, là-haut, et chaque touche va jusqu'à l'un d'eux. Moi, je tiens les fils. Toi, tu joues.
Je ne sais pas jouer.
LEI: Tu as trois doigts et un air de douze notes. Le reste, c'est de l'optimisme.`); F.tre_pret = 1;
}
/* --- action --- */
async function treizAnneau() {
  if (!voie('action')) return D(`*walk 1200 850 l\n*pose fouet3\n*wait 450\n*sfx fouet\nLe fouet mord l'anneau, du premier coup. Et ensuite ? Je me balance au-dessus d'une déesse pour aller serrer la main d'une colonne.\n${voie('ruse') ? 'Il y a plus simple. Il y a un standard.' : 'Il y a plus simple. Il y a un émetteur, et des amis au bout.'}`);
  if (!F.tre_vu) return D(`LEI: Avant de faire l'acrobate, tu ne veux pas savoir où ça mène ? L'orgue est derrière la porte des nuages.`);
  if (F.tre_corde) return D(`Le fouet est déjà accroché. Il ne reste qu'à monter.`);
  const ok = await essai('lance', { titre: `L'anneau de Colapesce`, aide: `Cliquez ou appuyez sur Espace quand l'aiguille passe dans la zone claire. Deux coups : un pour l'anneau, un pour le nœud.`, n: 2, cible: .66, large: .13, vitesse: 2.2, non: `La mèche claque sur le bronze et retombe dans l'eau. Je la ramène. Elle a pris du poids.` });
  if (!ok) return D(`LEI: Tu veux que j'essaie ?\nNon.\nLEI: Je demandais.`);
  gagne('tre_corde', 10); await D(`*walk 1200 850 l
*pose fouet3
*wait 450
*sfx fouet
*set tre_corde
La mèche fait deux tours et se mord la queue. Je tire. La Sicile tient bon.
LEI: Et maintenant ?
Maintenant, je monte. Il a laissé des prises.`);
}
async function treizGrimper() {
  if (F.tre_tu) return D(`Plus maintenant. Je crois qu'il préfère qu'on le laisse travailler.`);
  if (!voie('action')) return D(`Six mains, comme une échelle. Ça doit mener au plafond de l'orgue. C'est un très bon plan pour quelqu'un qui aime tomber. ${voie('ruse') ? 'Ce soir, j\'aimerais mieux qu\'il tombe, lui.' : 'Ce soir, nous sommes plusieurs, et j\'aimerais en profiter.'}`);
  if (!F.tre_vu) return D(`Une échelle de mains. Elle entre dans le plafond. Avant d'arriver chez les gens par le haut, j'aime bien savoir comment c'est en bas.`);
  if (!F.tre_corde) return D(`Quatre mètres d'eau jusqu'à la première main. L'anneau de fer est un peu plus haut. Il me faudrait quelque chose à y accrocher.`);
  if (!F.tre_pret) { await D(`*vers LEI 890 895
LEI: Attends. À vingt-trois heures cinquante-sept, il va demander l'antenne. À ce moment-là, je coupe la lumière. Cinq secondes. Tu en feras ce que tu voudras.
Cinq secondes.
LEI: Je t'ai vu perdre une bagarre en trois. Ça te laisse de la marge.`); F.tre_pret = 1; }
  if (await choose([`Monter. Il est presque l'heure.`, `Redescendre un instant.`]) === 1) return D(`LEI: Je note. Il a encore réfléchi.`);
  await D(`*walk 1030 850 b
*pose mur_haut
*wait 400`); await treizElan(); F.tre_monte = 1; const A = Object.values(ROOMS.etn_colonne.actors); for (const a of A) a.h = depthH(a.y) * (CHARS[a.c].h || 1); treizHaut = 1; ROOMS.etn_colonne.noShadow = 1;   // lui seul est loin : les autres gardent leur taille
  await D(`*place ${TREIZPRISE[0]} ${TREIZPRISE[1]} b
*pose col_main
N: Un élan, quatre mètres de vert, et la pierre dans les côtes. J'ai mis ma main dans la sienne.`); const haut = treizPrises(...TREIZPRISE, 440, 11); await D(`N: Elle m'allait. Les six. Une main, un pied, une main. Quand j'ai manqué la quatrième prise, quelque chose a tenu à ma place, pendant une demi-seconde. J'ai dit merci. On ne sait jamais.
*noir
*sfx vent
N: Puis le noir, et un tuyau de pierre, juste assez large pour un homme et son chapeau. Ça montait en vibrant. Ma cage thoracique jouait un la.
N: En haut, il y avait de la lumière rouge, et une voix, en dessous, très polie.`);
  treizHaut = 2; await haut; treizHaut = 0; for (const a of A) delete a.h; ROOMS.etn_colonne.noShadow = 0; F.tre_plafond = 1; await go('etn_orgue', [1380, 940, 'r']); await treizHeure();
}
/* pendu au fouet, il recule d'un pas, passe au-dessus de l'eau et se plaque contre la colonne, de plus en plus loin de nous */
const treizVa = (d, f) => new Promise(r => { const t0 = G.time; G._abort = r; (function g() { const u = Math.min(1, (G.time - t0) / d); f(u); if (u < 1 && !presse()) requestAnimationFrame(g); else r(); })(); });
/* contre la colonne : les bottes dans l'empreinte du bas, au-dessus de l'eau, la main gauche dans celle du haut. col_main : ce geste-là ne se relâche pas pendant une réplique */
const TREIZPRISE = [1424, 642]; POSES.col_main = ['ha_dos', 2]; GESTES.col_main = 'mur_haut';
async function treizElan() {
  const h = G.hero, x0 = h.x, y0 = h.y, H0 = depthH(h.y), [X, Y] = TREIZPRISE; if (presse()) { sfx('fouet'); [h.x, h.y] = [X, Y]; return; }
  const C = SCENE.corde = { x: 1037, y: 458, t: G.time - 1, fixe: 1, tend: 1, crochet: 0, cuir: 1, incl: .95 }; F.tre_monte = 1; [h.dir, h.pose, h.hf] = ['r', 'balance2', H0];
  await treizVa(.6, u => { const e = u * u * (3 - 2 * u); h.x = x0 - 75 * e; h.y = y0 - 24 * e; }); h.pose = 'balance'; sfx('vent');
  await treizVa(1.05, u => { const e = u * u * (3 - 2 * u) * .4 + u * u * .6; h.x = x0 - 75 + (X - x0 + 75) * e; h.y = y0 - 24 + (Y - y0 + 24) * e ** 1.7 + Math.sin(e * Math.PI) * 20; h.hf = H0 + (212 - H0) * e; C.incl = .95 - .4 * Math.max(0, (u - .8) / .2); });
  [h.x, h.y, h.hf, h.dir, h.pose] = [X, Y, 212, 'b', 'col_main']; C.main = [.2, .42]; sfx('bois'); shake(8); poussiere(X - 30, Y - 212);   // la pierre arrive, et sa main trouve l'empreinte
  await wait(260); SCENE.corde = { x: X + 40, y: Y - 105, x0: 1037, y0: 458, t: G.time, d: .42, vol: 1, crochet: 0, cuir: 1, main: [.2, .42] }; sfx('fouet'); await wait(430); SCENE.corde = null; h.hf = null;   // d'un coup de poignet, la mèche quitte l'anneau et lui revient
}
/* il lâche prise : quatre mètres, droit sur les épaules du second garde, qui plie, s'étale sous lui et bouscule son collègue. Indy reste assis dessus le temps de comprendre */
POSES.tombe_droit = ['hi_tombe', 0]; ASSIS.tombe_droit = 1; const TREIZSOUS = [1392, 946];   // où s'arrête le second garde : juste sous lui
async function treizTombe() {
  const h = G.hero, R = ROOMS.etn_orgue, a = actorOf('GST'), b = actorOf('SBI'), [X, Y] = TREIZSOUS, plat = () => { [a.x, a.y] = [X, Y]; a.ko = { t: G.time - 9, sol: 1, fl: true }; delete a.img; delete a.pose; }; F.tre_plafond = 0; if (presse()) { [h.x, h.y, h.dir, h.pose] = [X, Y - 20, 'r', null]; plat(); [b.x, b.y] = [X - 421, 990]; return D('*tombe SBI sol'); }
  F.tre_plafond = 1; if (!HEADLESS) await loadAll(['pj_sbire2_sol', 'ab_sbire2', 'ab_sbire', 'hi_tombe', 'hi_assis'].flatMap(sheetNames)); F.tre_plafond = 0;
  const S = depthH(Y), haut = Y - S * .83; [h.x, h.y, h.dir, h.pose, h.hf, h.z] = [X + 14, 0, 'r', 'tombe_droit', S, Y + 1]; R.noShadow = 1; await treizVa(.5, u => { h.y = haut * u * u; });   // ses bottes arrivent sur les épaules
  geste('GST', '-'); a.img = 'ab_sbire2'; a.pose = 5; sfx('coup'); shake(16); geste('KES', 5, 2.6); geste('VAL', 5, 2.2); let u1 = null;
  await treizVa(.2, u => { a.x = X - 26 * u; h.y = haut + (Y - 52 - haut) * u * u; if (u > .45 && !u1) { sfx('coup'); const x0 = b.x; u1 = Promise.all([tombe('SBI', 'sol'), new Promise(r => { const t0 = G.time; (function g() { const v = Math.min(1, (G.time - t0) / .3); b.x = x0 - 329 * v * (2 - v); b.y = 932 + 58 * v; v < 1 && !presse() ? requestAnimationFrame(g) : r(); })(); })]); } });   // en pliant, il pousse l'autre de l'épaule
  plat(); sfx('bois'); poussiere(X, Y); shake(10); [h.x, h.y, h.pose, h.hf, h.z] = [X + 6, Y - 44, 'assis_sol', S, Y + 1]; await u1; await wait(350);
}
/* il monte de prise en prise : ses pieds vont de y0 à y1 en s secondes, puis il tient */
async function treizPrises(x, y0, y1, s) { const h = G.hero, t0 = G.time; h.x = x; while (!presse() && treizHaut === 1 && G.time < t0 + s) { h.pose = 'echelle1'; h.y = y0 + (y1 - y0) * (G.time - t0) / s; h.x = x - (y0 - h.y) * .1; await new Promise(r => setTimeout(r, 16)); } if (!presse() && treizHaut === 1) h.pose = 'mur_haut'; }

/* ================= L'ORGUE DE PIERRE ================= */
C('KEJ', 'Une voix plus jeune', '#c8d4dc', null); C('OPE', 'L\'opérateur', '#b8e0c0', null); C('KAR', 'Karl', '#e0dcc8', null); C('GST', `L'homme en gris`, '#c0b8b0', 'pj_sbire2', { h: 1.01, manies: [6] });   // le second garde, blond
const TREIZMASQUE = [null,
  { n: 'le masque du feu', el: 'Le feu', signes: ['coq', 'soleil', 'flamme'], x: 650, dit: [['AZI', `Le coq vient juste avant le soleil. Il croit que c'est lui qui le lève.`], ['REC', `Le soleil, tout en haut. Douze coups. Je les ai comptés.`], ['FON', `La flamme juste après. Le bronze n'attend pas.`]] },
  { n: `le masque de l'air`, el: `L'air`, signes: ['etoile', 'rose', 'ibis'], x: 1160, dit: [['BOU', `La première étoile se lève à côté de la flamme. C'est noté.`], ['CRM', `La rose au milieu, entre l'étoile et l'oiseau. C'est plus joli.`], ['FAH', `L'ibis garde toujours un pied dans l'eau. C'est sa seule faiblesse.`]] },
  { n: `le masque de l'eau`, el: `L'eau`, signes: ['poisson', 'lune', 'galere'], x: 1940, dit: [['NIN', `Le poisson reste derrière l'oiseau. Comme ça, il le voit venir.`], ['CAP', `La lune, tout en bas, juste en face du soleil. C'est ce qui fait bouger mon bateau.`], ['PAS', `La galère rentre du côté de la terre. Et après, c'est la dernière fois.`]] },
  { n: 'le masque de la terre', el: 'La terre', signes: ['scarabee', 'epi', 'montagne'], x: 2445, dit: [['ROC', `Le scarabée attend la galère. Il pousse ce qu'elle décharge.`], ['ANG', `L'épi, au milieu de son champ. Il n'a besoin de personne.`], ['GUI', `Et la montagne touche au feu. Vous n'aviez pas remarqué ?`]] }];
const treizNotes = () => { const L = [1, 2, 3, 4].filter(i => F['tre_m' + i]); return `${['', 'Trois jetons', 'Six jetons', 'Neuf jetons', 'Douze jetons'][L.length]}. J'ai noté ce que disaient les masques.\n` + L.map(i => { const m = TREIZMASQUE[i]; return `${m.el}. ` + m.dit.map(d => `« ${d[1]} »`).join(' '); }).join('\n') + (L.length < 4 ? `\nIl m'en manque encore.` : `\nLe tour est complet. Il commence en haut, avec le feu, et il tourne comme une montre : le feu, l'air, l'eau, la terre.`); };
const treizHsMasque = (i, p, at) => ({ n: TREIZMASQUE[i].n, p, at: [at, 832, 'b'], look: () => D(F['tre_m' + i] ? `Il a fini. Il a l'air soulagé, pour quelqu'un qui crie depuis deux mille quatre cents ans.` : [null, `Un visage de bronze, la bouche grande ouverte. Sur son front, une flamme. Sous lui, trois claviers, et un trou bien rond, où l'on parle.`, `Celui-ci a les joues gonflées. Trois lignes de vent sur le front. Les touches sont usées au milieu. On jouait surtout des choses tristes.`, `Une femme, celle-là. Des vagues sur le front. Il y a du sel au coin de ses yeux. Du vrai.`, `Les paupières sont fermées. Un champ sur le front. Il crie comme on ronfle.`][i]), use: () => treizMain(i), on: { cloche: () => D(F.tre_tu ? `Pas ici. Une fois m'a suffi.` : `KES: Pas encore, docteur. À l'heure.`), '*': `Je ne mets rien là-dedans que je veuille revoir.` }, pensee: { use: `Mettre la main dans le trou, sous le masque`, look: `Regarder ce masque` } });
R('etn_orgue', {
  ch: 18, name: `L'orgue de pierre`, bg: 'bg_etn_orgue', amb: 'lave', music: () => F.tre_tu ? 'emotion' : 'orgue', get sc() { return treizSurMarche && G.hero.y < 800 ? [735, 160, 800, 195] : [800, 195, 1000, 395]; }, get noHero() { return !!F.tre_plafond; }, fx: [['ember', 1560, 700], ['ember', 280, 690], ['ember', 2230, 700]],
  get filter() { return F.tre_noir ? 'brightness(.5) saturate(1.3)' : null; },
  walk: [[140, 872], [505, 838], [525, 812], [2240, 808], [2290, 828], [2590, 832], [2735, 848], [2740, 885], [2640, 925], [2560, 1000], [2535, 1045], [465, 1045], [430, 1008], [330, 995], [220, 985], [205, 900]],
  obs: [pave(1440, 866, 1540, 884), pave(1625, 850, 1865, 876), { si: () => !F.tre_disque, p: pave(1300, 852, 1395, 872) }],
  fg: [{ z: 2000, p: [[0, 870], [90, 868], [160, 880], [195, 905], [200, 985], [215, 1015], [330, 1005], [410, 1040], [448, 1080], [0, 1080]] }, { z: 2000, p: [[0, 0], [60, 0], [90, 200], [60, 420], [50, 560], [90, 700], [108, 840], [90, 870], [0, 870]] }, { z: 2000, p: [[2858, 880], [2760, 880], [2690, 930], [2640, 950], [2600, 1020], [2560, 1080], [2858, 1080]] }],
  entry: { def: [330, 930, 'r'], etn_portes: [330, 930, 'r'] },
  first: () => treizArrivee(),
  actors: {
    gardeSol1: gardeInerte({ x: 971, y: 990, n: 'le premier garde',
      if: () => F.tre_tu && voie('action'), pensee: 'Examiner le premier garde' }),
    gardeSol2: gardeInerte({ c: 'GST', x: TREIZSOUS[0], y: TREIZSOUS[1], n: 'le garde blond',
      if: () => F.tre_tu && voie('action'), pensee: 'Examiner le garde blond' }),
    leia: { c: 'LEI', x: 560, y: 912, if: () => !F.tre_pret && !F.tre_tu, talk: () => treizLeila(), look: tour(`Elle regarde les cornets, au-dessus. Ses cornets. Elle a mis ses mains dans ses poches, bien au fond.`, `Elle suit les câbles des yeux, un par un, jusqu'au bout. Elle prépare quelque chose. Elle a la même tête quand elle fait un gâteau.`), pensee: 'Faire le point avec Leïla|Regarder Leïla' },
    leib: { c: 'LEI', x: 1040, y: 905, if: () => F.tre_tu, talk: () => treizLeila(), look: `Elle a remis son casque autour du cou. Il n'est branché à rien. Elle le garde quand même.`, pensee: 'Faire le point avec Leïla|Regarder Leïla' },
    kes: { c: 'KES', x: 1575, y: 905, flip: true, manies: [6], pose: () => F.tre_clochek && !F.tre_clochet ? 2 : null, if: () => !F.tre_tu, talk: () => treizKessler(), look: tour(`Le long manteau de cuir, les gants, et pas une goutte de sueur. Il fait quarante degrés. Je lui en veux surtout pour ça.`, `Il range un crayon parallèlement à un autre crayon. Puis il recule, pour voir.`), pensee: `Parler à Kessler > Reparler à Kessler|Observer Kessler`, use: () => D(voie('action') ? `Cinq mètres, un micro, deux hommes armés. Par-devant, je n'irai pas loin. Par-dessus, je ne dis pas.` : `KES: Je vous en prie. Mes hommes ont l'ordre de tirer sur mademoiselle, et non sur vous. J'ai étudié votre dossier.`), on: { fouet: `KES: Rangez cela. On va croire que nous nous disputons.`, cloche: `KES: À l'heure, docteur. Gardez-la-moi encore un peu.`, photo: `KES: Lisbonne. Un beau cliché. La main n'est pas réussie. Le retoucheur ne travaille plus pour nous.`, etn_essai: `Lui montrer que j'ai sa voix ? Il me la redemanderait. Poliment.`, etn_cires: `KES: Ah. C'était donc vous. Gardez-les, j'ai des doubles.`, '*': `KES: Non, merci. Je n'achète plus rien ce soir.` } },
    val: { c: 'VAL', x: 1215, y: 852, flip: true, manies: [7], if: () => !F.tre_tu, talk: () => treizValeAvant(), look: tour(`Il est penché sur un clavier de pierre avec un tournevis. Il écoute chaque touche avant de passer à la suivante. Son nœud papillon est neuf. Je sais où est l'ancien.`, `Il règle une machine à déclencher une guerre, et il souffle la poussière entre les touches. C'est ça, le pire. Il fait bien son travail.`), pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale travailler', on: { boite: `VAL: Il manque toujours la lame. Oui. Gardez-la, Jones. Je n'ai plus de poche qui ferme.`, cloche: `*wait 400\nVAL: Ne la faites pas sonner ici. Surtout pas ici.\n*set tre_avert`, '*': `VAL: Plus tard, si vous voulez bien.` } },
    vale: { c: 'VAL', x: 1190, y: 912, if: () => F.tre_tu, manies: [], talk: () => treizVale(), look: `Il a posé son tournevis. Il regarde ses mains, comme un homme qui vient de rendre un outil prêté.`, pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale' },
    sbi: { c: 'SBI', x: 2080, y: 870, flip: true, if: () => !F.tre_tu, talk: tour(`SBI: Vous êtes l'archéologue du journal ?
Lequel ?
SBI: Celui de demain. Page trois. Vous êtes très bien.
Qu'est-ce que j'y fais ?
SBI: Vous niez.`, `SBI: On m'a dit de tirer sur la dame, si vous bougez. Je préférerais que vous ne bougiez pas. Elle m'a aidé pour mon casque.`, `SBI: Restez tranquille, s'il vous plaît. Il n'y en a plus pour longtemps.`), look: `Un homme en gris, un fusil, et les yeux fixés sur les tuyaux. Il n'aime pas être ici. Il a l'impression qu'on l'écoute.`, pensee: `Parler au garde|Observer le garde` },
    sbi2: { c: 'GST', x: 2330, y: 880, flip: true, if: () => !F.tre_tu, talk: `Il me regarde, puis il regarde son collègue. C'est l'autre qui parle. Lui, il a le fusil du même modèle, et pas de conversation.`, look: `Le second garde. Il compte les tuyaux, lui aussi. Il a l'air d'en trouver un de plus à chaque fois.`, pensee: `Parler au second garde|Observer le second garde` },
  },
  props: {
    fusil1: treizFusil('sbi', '_SBI'), fusil2: treizFusil('sbi2', '_GST'),
    clochek: { img: 'it_cloche', get x() { return F.tre_clochet ? 1572 : mainDe(ROOMS.etn_orgue.actors.kes)[0]; }, get y() { return F.tre_clochet ? 944 : mainDe(ROOMS.etn_orgue.actors.kes)[1] + 6; }, h: 40, get z() { return F.tre_clochet ? 944 : ROOMS.etn_orgue.actors.kes.y + .5; }, ombre: 0, if: () => F.tre_clochek && !F.tre_tu },
    fusilpose: { img: 'pr_etn_fusil', x: 2098, y: 812, h: 120, z: 800, ombre: 0, if: () => F.tre_fusil },
    ...Object.fromEntries([['fusilsol', 'sbi', 1165, 962], ['fusilsol2', 'sbi2', 1395, 986]].map(([n, id, x, y]) => [n, { img: 'pr_etn_fusil_sol', x, y, h: 25, ombre: 0, if: () => F.tre_tu ? voie('action') : !!ROOMS.etn_orgue.actors[id].ko }])),   // chacun a lâché le sien
    microtete: { img: 'pr_etn_microtete', get x() { return treizMicro()[0]; }, get y() { return treizMicro()[1]; }, get h() { return treizMicro()[2]; }, get z() { return treizMicro()[3]; }, ombre: 0, if: () => F.tre_micropris && !F.tre_microjete && treizMicro()[4] },
    cymbale1: treizCymbale(-13, .2), cymbale2: treizCymbale(13, .4),
    micropied: { img: 'pr_etn_micropied', get x() { return F.tre_pied ? 1632 : 1490; }, get y() { return F.tre_pied ? 934 : 880; }, get h() { return F.tre_pied ? 172 : 157; }, n: 'le pied du micro', if: () => F.tre_micropris, at: [1410, 925, 'r'], look: `Un pied de micro, sans micro. On ne m'a jamais aussi bien écouté.`, pensee: 'Regarder ce qui reste du micro' },
    disques: { img: 'pr_etn_disques', x: 1745, y: 926, h: 74, z: 860, n: 'les disques cassés', ombre: 0, if: () => F.tre_casse, at: [1745, 945, 'b'], look: `Un amiral, un ministre, un speaker. En petits morceaux, on les distingue très mal.`, pensee: 'Regarder les morceaux par terre' },
    micro: { img: 'pr_tre_micro', x: 1490, y: 880, h: 258, n: 'le microphone', if: () => !F.tre_micropris, at: [1410, 925, 'r'], look: () => D(F.tre_tu ? `Le petit chiffon est resté noué dessus. Il a protégé le micro des postillons jusqu'au bout.` : `Un micro de radio, gros comme une tête. Kessler y a noué un petit chiffon, contre les postillons. Il va mettre le feu à la mer, et il pense aux postillons.`), use: () => D(F.tre_tu ? `Un, deux. Un, deux. Personne ne répond. C'est très bien comme ça.` : `KES: Pas encore, docteur. On vous citera demain, si vous y tenez.`), pensee: { use: 'Dire quelque chose dans le micro', look: 'Regarder le micro' } },
    platines: { img: 'pr_tre_platines', x: 1745, y: 872, h: 190, n: 'les deux platines', at: [1745, 915, 'b'], look: () => D(F.tre_tu ? F.tre_casse ? `Deux plateaux arrêtés. Les disques sont en morceaux, rangés par langue.` : `Deux plateaux arrêtés. Les voix sont toujours debout dans leur casier, rangées par langue. Elles n'ont plus rien à dire.` : `Deux plateaux, et une rangée de disques debout. « Amiral, italien. » « Ministre, anglais. » « Speaker, Marseille. »${F.etn_cires ? ` Ce sont des doubles. Un marchand sérieux ne descend jamais avec l'original.` : ''}`), take: () => D(F.tre_tu ? `Je les laisse ici. Une montagne, c'est un bon tiroir.` : `KES: Reposez cela, s'il vous plaît. C'est un amiral.`), use: () => D(F.tre_tu ? `Je ne les remets pas en marche. On vient d'avoir du silence.` : `KES: Je préfère les lancer moi-même. Il y a un ordre.`), pensee: { take: `Prendre un disque`, look: 'Lire les étiquettes des disques' } },
    disque: { img: 'pr_tre_disque2', x: 1347, y: 868, h: 190, n: 'le disque de bronze', if: () => !F.tre_disque, at: [1347, 915, 'b'], look: () => D(F.tre_tu ? `Il a fini de vibrer. Les douze alvéoles sont vides. Celle du centre aussi. Il a la taille d'une assiette, et toute la Méditerranée a tenu dedans.` : `Ils l'ont mis sur un trépied chromé, comme un trophée de tennis. Un fil fin part du centre et va jusqu'aux tuyaux. Il vibre. Il écoute déjà.`), take: () => { if (!F.tre_tu) return D(`KES: Vous venez de me l'apporter, docteur. Ne soyez pas sentimental.`); F.tre_disque = 1; give('disque'); return D(`*pose reach
Je le détache de son trépied. Il est tiède. Il pèse exactement ce qu'il pesait. J'aurais cru que ça changerait quelque chose.
VAL: Il n'est pas vide, Jones. Il a tout rendu, mais il n'a rien oublié. Il attend qu'on le remplisse.
*pts tre_disque 5`); }, pensee: { take: 'Reprendre le disque', look: 'Regarder le disque' } },
    montre: { img: 'it_montre_k', x: 1610, y: 930, h: 21, n: 'la montre', if: () => (F.tre_tu || F.tre_clochet) && !connait('montre_k'), at: [1550, 945, 'r'], geste: 'crouch', look: `Elle est tombée à l'endroit où il s'est tu. Le cadran est fendu.`, take: async () => { await D(`*pose crouch
Pas d'aiguilles. Deux petits trous, au centre. On les a retirées à la pince, avec soin.
*wait 400
Au dos, une inscription. « Karl, pour ta majorité. 1918. »`); await trouve('montre_k'); }, pensee: { take: 'Ramasser la montre de Kessler', look: 'Regarder par terre' } },
    haut1: { img: 'pr_tre_haut', x: 905, y: 832, h: 290, n: 'le haut-parleur', at: [905, 865, 'b'], look: () => D(F.tre_tu ? `Débranché. Un peu tordu. Il a entendu des choses pour lesquelles il n'était pas fait.` : `Il y en a douze comme ça, dans toute la caverne. L'orgue les écoute, et il répète dans les conduits. Kessler ne diffuse pas. Il souffle, et c'est la montagne qui parle.`) },
  },
  hs: {
    masque1: treizHsMasque(1, [[575, 420], [600, 350], [650, 338], [710, 350], [730, 420], [690, 460], [670, 530], [630, 530], [620, 460]], 670),
    masque2: treizHsMasque(2, [[1090, 430], [1110, 375], [1160, 366], [1215, 380], [1232, 430], [1200, 470], [1185, 540], [1140, 540], [1130, 470]], 1120),
    masque3: treizHsMasque(3, [[1876, 430], [1895, 380], [1940, 366], [1990, 380], [2008, 430], [1980, 470], [1965, 540], [1920, 540], [1910, 470]], 1940),
    masque4: treizHsMasque(4, [[2371, 420], [2400, 335], [2450, 322], [2510, 340], [2538, 420], [2500, 460], [2480, 530], [2430, 530], [2415, 460]], 2430),
    clavier: { n: 'les claviers', p: [[1050, 600], [1160, 545], [1265, 600], [1262, 700], [1160, 725], [1050, 700]], at: [1100, 832, 'b'], look: `Trois rangs de touches en pierre blanche. Des touches d'orgue, deux siècles avant le premier orgue. En posant le doigt, on ne pousse rien. On retient. C'est le contraire d'un piano : l'orgue parle tout le temps, et les doigts le font taire.`, use: () => { if (F.tre_tu) return D(`Je pose un doigt. Une seule note, très grave. Elle dit bonsoir, et elle s'en va.`); if (F.tre_pret && voie('equipe')) return treizHeure(); return D(`KES: Vous jouez, docteur ?\nMal.\nKES: Alors attendez qu'il n'y ait plus personne pour l'entendre. Ce ne sera pas long.`); }, pensee: { use: () => F.tre_pret && voie('equipe') && !F.tre_tu ? `Se mettre au clavier et jouer l'air de Rose` : `Poser un doigt sur le clavier`, look: `Examiner les claviers de pierre` } },
    tuyaux: { n: 'les grands tuyaux', p: [[1300, 330], [1330, 120], [1440, 0], [1740, 0], [1830, 110], [1860, 330], [1700, 350], [1560, 300], [1430, 340]], look: tour(`Des orgues de basalte. Les géologues appellent ça comme ça partout : une coulée refroidit, elle se fend en colonnes. Ici, quelqu'un a pris le mot au sérieux, et il les a percées.`, `Au bout de chaque tuyau, on a vissé un cornet de cuivre. Du beau travail. Je ne dis rien. Leïla non plus.`) },
    arche: { n: `l'arche cassée`, p: [[1385, 700], [1385, 540], [1450, 430], [1570, 390], [1690, 440], [1760, 560], [1760, 700]], look: () => D(F.tre_tu ? `Il est parti par là. Il y a un pont, au loin, au-dessus de la lave. On ne voit personne dessus. On n'entend personne non plus.` : `Derrière l'orgue, un autre pont, et un fleuve rouge. La clef de voûte pend. Elle tient par habitude.`) },
    lave: { n: 'les chutes de feu', p: [[60, 540], [100, 300], [280, 330], [390, 370], [360, 560], [240, 690], [100, 690]], look: `C'est la soufflerie. La lave chauffe l'air, l'air monte dans les tuyaux, et la montagne chante. Les anciens n'ont rien inventé d'autre que des trous au bon endroit.` },
    balustrade: { n: 'la balustrade', r: [115, 698, 350, 100], look: `Un mètre dix, comme toutes les balustrades depuis qu'il y a des gens qui se penchent.` },
    registres: { n: 'les tirettes', r: [1855, 600, 40, 80], at: [1860, 832, 'b'], look: tour(`Soixante petits boutons blancs, avec un signe chacun. Des noms de voix. « Vieillard », « enfant », « marchand », « veuve ». Deux mille ans avant Vale, quelqu'un rangeait déjà les gens par timbre.`, `Une des tirettes a été ajoutée. Elle est en os neuf. Elle porte un crayon et une rose.
*wait 400
Il a fait ça proprement. Au bon endroit, par ordre de taille.`), use: `Je ne tire sur rien qui porte un prénom.` },
    retour: { n: 'derrière les rochers, le couloir des nuages', p: [[0, 640], [80, 680], [110, 840], [165, 875], [205, 910], [205, 1000], [0, 1020]], at: [260, 925, 'l'], exit: () => go('etn_portes', 'etn_orgue'), look: `Le couloir par où nous sommes arrivés. Le balustre tient toujours. Le vent est vexé.`, pensee: 'Retourner aux quatre portes' },
  },
});
/* le fusil à la bretelle suit son garde, même quand il s'en va ; un garde à terre l'a lâché */
function treizFusil(id, tmp) {
  const qui = () => { const a = G.tmpActors[tmp], q = ROOMS.etn_orgue.actors[id]; return a ? a.t1 == null ? a : null : q.parti || q.ko || q.cache ? null : q; }, H = a => a.h || depthH(a.y) * 1.01;
  return { get img() { const a = qui(); return a && treizVers(a) ? 'pr_etn_fusil_g' : 'pr_etn_fusil'; }, get x() { const a = qui(); return a ? a.x - (treizVers(a) ? -1 : 1) * .185 * H(a) : 0; }, get y() { const a = qui(); return a ? a.y - .53 * H(a) : 0; }, get h() { const a = qui(); return a ? .6 * H(a) : 10; }, get z() { const a = qui(); return a ? a.y - .3 : 0; }, ombre: 0, if: () => !F.tre_tu && !!qui() && !(id === 'sbi' && F.tre_fusil) };
}
/* les deux derniers disques, dans la main de Vale */
function treizCymbale(dx, dz) { return { img: 'pr_etn_disque_noir', get x() { return mainDe(ROOMS.etn_orgue.actors.val)[0] + dx; }, get y() { return mainDe(ROOMS.etn_orgue.actors.val)[1] + 20; }, h: 50, get z() { return ROOMS.etn_orgue.actors.val.y + dz; }, ombre: 0, if: () => F.tre_cymbales }; }
/* la tête du micro : arrachée, elle passe la balustrade et tombe dans la lave, sous l'arche. [x, y, taille, plan, visible] */
let treizJetee = 0;
function treizMicro() { const u = treizJetee ? Math.min(1, (G.time - treizJetee) / .9) : 0; return [1490 + 135 * u, 723 - 90 * u - Math.sin(u * Math.PI) * 60 + (u > .75 ? (u - .75) * 420 : 0), 101 - 62 * u, u > .7 ? 100 : 881, u < 1]; }
/* les quatre marches devant les claviers : plus on monte, plus on est loin. Pendant qu'Indy y est, les autres gardent leur taille */
let treizSurMarche = 0; const treizTaille = y => y < 800 ? 160 + (y - 735) * .54 : 195 + (y - 800);
function treizGrade(on) { treizSurMarche = on; for (const a of Object.values(ROOMS.etn_orgue.actors)) if (on) Object.defineProperty(a, 'h', { get: () => treizTaille(a.y) * (CHARS[a.c].h || 1), configurable: true }); else delete a.h; }
async function treizMonte(x, y) { await walkTo(x, 832, 'b'); treizGrade(1); await walkTo(x, y, 'b', true); }
async function treizDescend(x) { await walkTo(x, 836, 'f', true); treizGrade(0); }
async function treizArrivee() {
  await D(`*cam 1450
N: Des colonnes de basalte, hautes comme des immeubles, rangées par taille. Quatre visages de bronze, la bouche ouverte. Une montagne entière taillée pour une seule chose : ne rien laisser perdre.
*wait 400
N: Et au milieu, un micro, un crayon bien taillé, et un homme qui a l'air d'attendre un taxi.
KES: Vous avez traversé. Il a donc fallu dire la vérité, et à deux. C'est touchant. Moi, j'ai payé l'échelle.
KES: Promenez-vous. Touchez à tout. Demain matin, on trouvera vos empreintes partout, et cela m'arrange.
*cam x
On trouvera quoi, demain matin ?
KES: Une station clandestine. Deux flottes au fond de l'eau. Et un archéologue américain, ${F.police ? 'fiché à Lisbonne' : 'en fuite depuis Lisbonne'}, recherché dans toute la Sicile. Vous nierez. Vous niez très mal.
*wait 400
LEI: C'est pour ça qu'il nous a laissés monter.
KES: Pour cela, et pour la cloche. Vous me la donnerez à l'heure. Je n'aime pas être en avance, cela fait attendre les autres.
*cam 1215
N: Vale ne s'est pas retourné. Il règle un clavier. Il a rentré la tête dans les épaules, comme un élève qui espère qu'on ne l'interrogera pas.
*cam x
*set tre_vu
LEI: Il a deux hommes armés, et un public. Ici, on ne fera rien de bon.
LEI: Mais il a dit « promenez-vous ». Et ses câbles, je sais par où ils passent.
*pose pense
${parVoie({ ruse: `Un homme qui commande par haut-parleur. Il suffirait que le haut-parleur change d'avis.`, equipe: `Il a mis toute la Méditerranée au bout d'un fil. Un fil, ça se prend par les deux bouts.`, action: `Deux portes, deux fusils. Et un plafond plein de trous, que personne ne garde.` })}`);
}
const treizKessler = () => tree('tre_kes', [
  { q: `C'est l'heure.`, if: () => F.tre_pret && !voie('action'), keep: 1, mute: 1, a: async () => { }, do: async () => { await treizHeure(); return 'end'; } },
  { q: 'À qui avez-vous vendu cette nuit ?', a: `KES: À tout le monde. C'est plus juste.
KES: Un banquier m'a acheté la panique. Un ministre, l'excuse. Un amiral, l'avancement. Aucun ne connaît les deux autres. Chacun pense que c'est sa guerre à lui.
Et vous ?
KES: Moi, je prends dix pour cent.` },
  { q: `Quelqu'un vérifiera.`, a: `KES: Naturellement. Quelqu'un vérifie toujours. Le lendemain.
*wait 400
KES: Il suffit que deux officiers se demandent, pendant trente secondes, si l'ordre est vrai. Chronométrez une collision, docteur.` },
  { q: 'Vous croyez vraiment prédire quelque chose ?', a: `KES: Je n'ai aucun talent pour les prédictions. Je paie des gens pour que les événements annoncés se produisent. C'est beaucoup plus fiable, et cela donne du travail.` },
  { q: 'Vous faites parler les gens sans leur demander.', a: `KES: Votre métier consiste à faire parler les morts, docteur Jones. Pourquoi me reprochez-vous de vous imiter ?
*wait 400
Parce que quand ils se taisent, je m'arrête.
*wait 500
KES: C'est une faiblesse commerciale.` },
  { q: 'Pourquoi pas d\'aiguilles, à cette montre ?', a: `*geste KES 6
KES: Elle était à mon frère.
Et les aiguilles ?
KES: Elles étaient à l'heure. Cela ne lui a servi à rien.
*wait 600
N: Il a remis la montre dans sa poche. C'est la seule fois où je l'ai vu regarder ailleurs avant d'avoir fini sa phrase.
*set tre_frere` },
  { q: 'Que deviendra le professeur Vale ?', a: `KES: Il écoutera. C'est le seul homme que je paie exactement ce qu'il demande.` },
  { q: 'Douze voix vous manquent, non ?', if: () => F.etn_cires, a: () => D(`KES: La glacière. Oui. ${F.etn_cires === 'brisees' ? 'On m\'a dit : douze bougies. Vous avez le sens du geste.' : 'On m\'a dit qu\'il manquait une marque sur la glace. Vous travaillez proprement.'}
KES: J'avais des doubles. Un marchand qui n'a qu'un exemplaire, on appelle cela un collectionneur.`) },
  { q: 'Et votre comédien ? Mon double ?', a: () => D(F.fjo_doute ? `KES: Il a cessé de répondre à mes télégrammes. Le dernier disait : « Je réfléchis. »
Cela arrive même à des gens bien.
KES: Dans ce métier, c'est contagieux. Vous jouerez donc votre rôle vous-même. Sans répétition.` : `KES: ${F.vil_double === 'arrete' ? `Mes hommes l'ont arrêté hier soir. Ils croyaient que c'était vous. Lui aussi, je crois.` : F.vil_double === 'battu' ? `Il a la lèvre fendue, et il ne veut plus jouer.` : `Il m'a quitté hier soir. Il joue un contrôleur, à présent.`} Il me coûtait quatre-vingts francs par jour.
Et le crochet du train postal ?
KES: Il l'a mis dans sa note de frais. « Cascade. » Vous jouerez donc votre rôle vous-même.`) },
  { q: 'Nous reviendrons.', end: 1, a: `KES: J'y compte. C'est même imprimé.` },
]);
const treizValeAvant = () => tree('tre_val', [
  { q: 'Venez avec nous, professeur.', a: `VAL: Oui. Tout de suite. J'ai encore onze touches à accorder, et je suis à vous.
*wait 600
VAL: J'ai dit « tout de suite » ?
Oui.
*wait 500
VAL: Je dis toujours ça.` },
  { q: 'Les discours de ce soir, c\'est vous ?', a: `VAL: Les mots, non. Je n'ai pas lu les mots. Je fais seulement les respirations.
*wait 400
VAL: On croit une voix à cause de ça, vous savez. Pas à cause de ce qu'elle dit. À cause de l'endroit où elle reprend son souffle.
*wait 600
VAL: C'est donc moi. Oui.` },
  { q: 'Et si quelqu\'un fait sonner la cloche ici ?', a: `VAL: Plus bas.
*wait 400
VAL: Le disque a tout gardé, Jones. Depuis le premier jour. S'il ne rend qu'une phrase, c'est qu'il lui manque la note pour commencer. Et ici, il est branché sur une montagne qui a encore meilleure mémoire que lui.
Il rendrait tout ?
VAL: À chacun. Tout ce qu'il a dit.
*wait 500
Vous l'avez expliqué à Kessler ?
VAL: Il m'a demandé si la cloche était indispensable. J'ai dit oui. Il ne m'a pas demandé à quoi.
*set tre_avert` },
  { q: 'Il vous laissera vraiment l\'écouter ?', a: `VAL: Il tient toujours ses promesses. C'est sa méthode : il annonce, et il fait arriver.
*wait 400
VAL: Je sais ce que vous pensez. J'ai pensé la même chose. Et puis j'ai descendu l'escalier quand même.` },
  { q: 'Stromboli.', if: () => F.rose_veillee !== undefined, a: () => D(F.rose_veillee ? `VAL: Vous m'avez laissé une heure avec elle. Je ne l'ai pas fait sonner. Je lui ai parlé de 1932.
VAL: Je n'ai pas eu le temps d'arriver jusqu'à aujourd'hui. Heureusement. Je n'aurais pas su comment raconter.` : `VAL: Vous ne me l'avez pas laissée. Vous aviez raison. Je l'aurais fait sonner avant que vous soyez en haut de l'escalier.`) },
  { q: 'Leïla est là.', a: `VAL: Je sais. Elle a changé de chaussures. Je l'ai entendue au bout du couloir.
*wait 500
VAL: Elle marche plus fort qu'avant. C'est bien.` },
  { q: 'Je vous laisse travailler.', end: 1, a: `VAL: Non, ne dites pas ça comme ça.` },
]);

/* ---------- 23 h 57 ---------- */
/* le disque de l'amiral, dont on a changé l'étiquette dans le train (chapitre 14) */
const treizAmiral = () => !F.rou_etiquettes ? '' : `*sfx radio
${[`VOI: Elle est fraîche, ma sardine ! Elle est belle, elle est fraîche, elle a encore l'œil !
*wait 400
N: La marchande de poisson de Trapani, sur la fréquence de la flotte. Leïla et moi, nous avions collé cette étiquette un matin, dans un train.`, `N: Une note. Très haute, très pure. Elle a tenu onze secondes.
VOI: ... Atchoum !
*wait 400
N: Le ténor enrhumé, sur la fréquence de la flotte. Leïla et moi, nous avions collé cette étiquette un matin, dans un train.`, `G: ... ce qui nous amène, messieurs, au deuxième type de fibule. L'agrafe à charnière. Il y en a quarante et un.
*wait 400
N: Mon cours du jeudi, sur la fréquence de la flotte. Je ne l'avais jamais entendu de l'extérieur. J'ai compris des choses sur mes étudiants.`][F.rou_amiral || 0]}
KES: Encore. J'avais fait vérifier les étiquettes.
VAL: Les étiquettes, oui. Et la gravure est excellente.
*sfx radio
RAD: Ici la passerelle. Ordre reçu, mais nous ne l'avons pas compris. ${['À combien, la sardine ?', 'À vos souhaits.', 'Est-ce que ce sera à l\'examen ?'][F.rou_amiral || 0]}
`;
async function treizHeure() {
  if (F.tre_heure) return; F.tre_heure = 1; music('danger'); if (voie('ruse')) await treizRuse(); else if (voie('equipe')) await treizEquipe(); else await treizAction(); await treizCloche();
}
async function treizRuse() {
  await D(`*walk 1330 940 r
KES: Vingt-trois heures cinquante-trois. Vous êtes venu seul ?
Leïla n'aime pas les discours.
*wait 300
N: Quatre minutes. Il fallait le faire parler de lui. J'ai connu des tâches plus difficiles.`);
  const i = await choose([`« Expliquez-moi votre plan. »`, `« Vous ne vous en tirerez pas. »`, `« Qui vous a appris le métier ? »`]);
  await D([`KES: Dans les romans, c'est le moment où le méchant explique tout, et où on le désarme.
Et vous ?
KES: Je vais être bref. À cinquante-sept, douze stations se taisent. À cinquante-huit, douze hommes connus parlent en même temps. À cinquante-neuf, chacun croit que l'autre a commencé.
Et à minuit ?
KES: À minuit, je vends la suite.`, `KES: Mais si. C'est le principe de la vente à terme : quand on s'aperçoit de quelque chose, je suis déjà payé.
Il y a toujours quelqu'un pour vous retrouver.
KES: Oui. Vous. Et regardez comme cela m'a été utile.`, `KES: Un téléphone.
*wait 700
KES: J'étais aux transmissions. En novembre 1918. On m'a passé une nouvelle, et je l'ai...
*wait 600
KES: Vous êtes habile, docteur. J'ai failli vous le raconter.`][i]);
  await D(`*geste KES 6
KES: Vingt-trois heures cinquante-sept. Il est treize heures, comme disent mes clients.
N: Il s'est approché du micro. Il a vérifié le petit chiffon.
KES: Opérateur. Antenne.
*sfx declic
*wait 900
VOI: Ici Kessler.
*wait 400
N: Kessler n'avait pas ouvert la bouche.
VOI: Quelqu'un imite ma voix. N'obéissez à aucun ordre. Un ordre se donne une seule fois. Maintenant, coupez ce courant.
*sfx moteurcoupe
*set tre_noir
*wait 900
N: Douze haut-parleurs sont morts, l'un après l'autre. Il n'est resté que la lumière de la lave, et la figure de Kessler dedans.
KES: Rallumez.
*sfx radio
OPE: ... Qui parle ?
KES: Moi. Rallumez.
OPE: C'est que vous l'avez déjà dit, monsieur.
KES: Puisque vous ne l'avez pas fait !
OPE: Monsieur Kessler ne dit jamais les choses deux fois. C'est page un.
*wait 300
KES: Je SUIS Kessler.
*wait 600
OPE: C'est exactement ce qu'il dirait. L'autre.
*sfx declic
N: On n'a pas raccroché. On a entendu quelqu'un souffler sur une tasse. À vingt-trois heures cinquante-sept, dans douze pays, à la place de la guerre, la Méditerranée a écouté un homme attendre que son thé refroidisse.
*wait 500
${F.rou_etiquettes ? `OPE: Page quatre. « En cas de silence prolongé, passer un disque. » Alors je passe celui du dessus. C'est marqué : amiral.
` : ''}${treizAmiral()}*wait 400
N: Les deux gardes se sont regardés. Puis ils ont regardé Kessler. Puis ils ont eu une idée, et c'est la meilleure de la soirée.
SBI: Professeur. C'est votre métier. C'est lui, ou c'est pas lui ?
KES: Vale. Dites-leur.
*wait 900
*geste VAL 3
N: Vale a posé son tournevis. Il a fermé les yeux. Il a penché la tête, comme on goûte un vin.
VAL: Redites-moi quelque chose ?
KES: Ne soyez pas ridicule.
VAL: Oui... Le timbre y est. Le débit aussi. Mais il y a une petite peur, dans les « r ». Monsieur Kessler n'a jamais eu peur.
*wait 500
VAL: C'est une bonne imitation. Moi, je l'aurais faite plus froide.
*wait 700
KES: Vale !
VAL: Vous voyez. Il n'aurait pas crié.
SBI: On va attendre le vrai.
KES: OÙ ?
SBI: Dehors.`); const autre = sort('GST', 'retour'); await D(`*sort SBI retour
*sfx pas
*wait 500
N: Il avait passé dix ans à apprendre au monde qu'une voix ne prouve rien. Le monde venait de retenir la leçon.
*pts tre_voie 30`); await autre;
}
async function treizEquipe() {
  await treizMonte(1150, 738); await D(`*wait 200
KES: Vous vous mettez au clavier ? À cette heure ?
Je n'aurai peut-être plus l'occasion.
KES: Jouez, docteur. Il faut bien un fond sonore. L'histoire a horreur des silences.
*geste KES 6
KES: Vingt-trois heures cinquante-sept. Opérateur. Antenne.
*sfx declic
*wait 600
RAD: Ici l'amirauté. À toutes les unités. Ceci n'est pas un exercice.
RAD: Achtung. Achtung.
RAD: Nous sommes au regret d'annoncer...
N: Douze voix, dans douze langues, toutes à la fois. Elles étaient parfaites. Elles respiraient au bon endroit.
${F.rou_etiquettes ? '*wait 300\nN: Toutes, sauf une.\n' : ''}${treizAmiral()}*wait 500
*pose touche_dos
N: J'ai mis un doigt sur la première touche. J'ai pensé à une boîte à musique, avec une lame cassée.
*geste VAL 5
N: À côté de moi, Vale a cessé de respirer.
VAL: Pas si vite. Elle le jouait lentement. Elle voulait que ça dure jusqu'au goûter.`);
  const A = typeof ROSE_AIR !== 'undefined' ? ROSE_AIR : [79, 76, 79, 76, 72, 74, 76, 77, 74, 67, 69, 71], N = [...new Set(A)].sort((a, b) => a - b), Q = ['Rocco', 'Pietro', 'Zammit', 'Fahmy', 'Nermin', 'Aziz', 'Nino', 'Carmela'];
  const ok = await essai('melodie', { titre: `L'air de Rose`, aide: `Chaque touche ouvre une ligne. Suivez les touches qui s’allument, puis rejouez l’air à la souris ou avec les touches 1 à 8.`, touches: N.map((n, i) => ({ n, nom: Q[i] || '' })), suite: A.map(n => N.indexOf(n)), montre: true, tempo: 640, inst: 'orgue', non: `VAL: Pas celle-là. Reprenez au début, je vous prie. Elle ne se vexait pas.` });
  await D(`${ok ? '*pose touche_dos\n' : `*vers VAL 1215 748
*pose touche_dos
N: J'ai perdu le fil au milieu. Une main s'est posée à côté de la mienne, tachée d'encre. Il a repris la mélodie, sans regarder, à l'endroit exact où je l'avais laissée tomber.
`}*sfx radio
ROC: Laaaa...
FON: Plus bas, la mine. On n'entend que vous.
FAH: J'y suis ! J'y suis, je la tiens ! Ne me parlez pas !
CRM: Et moi, je la tiens depuis tout à l'heure. Vous êtes en retard.
NIN: ${F.cale === 'cylindres' ? 'La musique d\'abord, dottore. Vous vous souvenez ? Alors en voilà.' : 'Turi, pas celle-là ! Bon. Tant pis. Reste dessus !'}
*wait 400
N: Huit notes. Puis neuf. Je n'avais que huit touches.
LEI: Indy, il y en a d'autres. Je ne sais pas qui c'est. Un chalutier. Un café, à Marseille. Une classe de Beyrouth qui ne dort pas. Ils nous entendent, et ils s'y mettent.
*wait 300
N: Derrière, les autres voix continuaient. On voyait qu'elles parlaient, au mouvement des aiguilles. On n'entendait plus qu'une chanson d'enfant, tenue par des gens qui chantaient comme ils pouvaient.
KES: Coupez-les.
SBI: Lesquels, monsieur ?
KES: Tous !
SBI: Ça s'ajoute, monsieur. J'en coupe un, il en vient trois. Il y a... il y a ma sœur, je crois.
*wait 700
N: Kessler a monté le son du ministre. Quelqu'un a chanté plus fort. Je crois que c'était Fahmy.
*wait 400
N: À vingt-trois heures cinquante-neuf, les douze disques sont arrivés au bout. Les aiguilles ont tourné dans le vide. La chanson aussi s'est arrêtée, sur la douzième note, toute droite, comme un pied levé.
*wait 900
CAP: Et la dernière ?
LEI: Il n'y en a pas. Elle est cassée.
*wait 500
FAH: Ce n'est pas grave. On l'entend quand même.`); const v = ROOMS.etn_orgue.actors.val; if (!ok) { if (!presse()) await suit(v, [[v.x, v.y], [1240, 852]]); [v.x, v.y] = [1240, 852]; } await treizDescend(1130);
  await D(`*sfx declic
*wait 500
SBI: Monsieur ? Est-ce que je peux descendre ? C'était vraiment ma sœur.
*cam 1950
*vers SBI 2080 838
*set tre_fusil
*sfx bois
N: Il a posé son fusil contre l'orgue, bien droit, pour ne pas rayer la pierre.
*cam x`); const autre = sort('GST', 'retour');
  await D(`*sort SBI retour
*pts tre_voie 30`); await autre;
}
async function treizAction() {
  await D(`*geste KES 6
KES: Vingt-trois heures cinquante-sept. Opérateur...
*sfx moteurcoupe
*set tre_noir
*wait 300`); const gardes = Promise.all([['SBI', TREIZSOUS[0] - 92, 932], ['GST', ...TREIZSOUS]].map(([c, x, y]) => vers(c, x, y).then(() => { const a = actorOf(c); if (a) { a.fixe = 1; a.flip = false; } })));   // plus de lumière : les deux gardes courent au micro, et ils s'arrêtent dos à Vale
  await D(`KES: Opérateur ?
*wait 500
VOI: L'opérateur est parti se coucher. Ici mademoiselle Mansour. Cinq secondes, Indy.`); await gardes; await treizTombe();
  await D(`N: Je suis tombé de l'octave du bas. Quatre mètres. J'avais prévu d'atterrir sur les pieds. J'ai atterri sur un garde, et je n'ai pas eu à me plaindre du changement.`); { const h = G.hero; h.pose = h.hf = h.z = null; h.y = TREIZSOUS[1] - 26; ROOMS.etn_orgue.noShadow = 0; }   // il se relève, derrière son garde
  await D(`*pose crouch
*wait 260
*pose
*vers KES 1700 918
*walk 1410 922 r
*pose reach
*wait 300
*sfx bois
*set tre_micropris
*wait 350`); treizJetee = G.time; await D(`*pose lance
*sfx fouet
N: Quatre secondes. Le micro. Je l'ai arraché de son pied, et je l'ai jeté dans la lave, avec son petit chiffon.
*set tre_microjete
N: Trois. Deux.
*wait 300
KES: Une.
*shake 6
N: Il a gardé son manteau. Il ne comptait pas rester longtemps.
KES: J'ai été champion de Leipzig, docteur Jones. En 1912. Je vous préviens par honnêteté. C'est une expérience intéressante.`);
  const ok = await essai('bagarre', { titre: `Pour l'antenne`, adv: 'ab_kessler', nom: 'Kessler', force: 3, pv: 115, fond: 'bg_etn_orgue', x: 1570 }); F.tre_casse = 1;
  if (ok) await D(`*sfx coup
*sfx bois
N: Il est tombé sur les platines. L'amiral a cassé en premier, puis le ministre, puis le speaker de Marseille. Ça faisait un bruit de vaisselle, un soir de dispute.
N: Il a essayé de se relever avec dignité. C'est très difficile. Même Rome n'y est pas arrivée.
KES: J'avais... des doubles.
VAL: Non.
*vers VAL 1560 925`); F.tre_cymbales = 1; geste('VAL', 2, 30);
  if (ok) await D(`N: Vale tenait un disque dans chaque main. Il les a regardés. Il les a cognés l'un contre l'autre, comme des cymbales, très doucement. Les deux ont cassé.`); F.tre_cymbales = 0; geste('VAL', '-');
  if (ok) await D(`*sfx verre
VAL: Je crois que c'étaient les derniers. Je suis désolé. Ils étaient assez réussis.`); else { G.hero.sonne = G.time + 600; await D(`*sfx coup
*sfx coup
N: Champion de Leipzig, 1912. Il ne mentait donc pas toujours. J'étais par terre, et je voyais une chaussure cirée prendre son élan.
*noir
*met KES 1728 922 l
*met VAL 1530 925 r
*set tre_pied
*sfx metal
*tombe KES
*wait 300
N: La chaussure n'est pas arrivée.
*jour
*geste VAL 5
N: Vale tenait encore le pied du micro. Il regardait Kessler couché dans les platines, au milieu d'un amiral en morceaux.
VAL: Je n'avais jamais frappé personne. C'est extrêmement bruyant.
*wait 400
VAL: Je crois que j'ai cassé les disques.
Tous ?
VAL: Je peux vérifier.
*sfx verre
*sfx verre
VAL: Tous.`); G.hero.sonne = 0; }   // il a dit qu'il était par terre : il y reste, le temps que Vale ait compté
  await D(`${F.rou_etiquettes ? `*wait 500
VAL: Ah. Non. Il en reste un. « Amiral, ordre d'appareiller. » Je voudrais seulement vérifier la gravure.
*geste VAL 5
${treizAmiral()}*wait 500
` : ''}*sfx declic
VOI: Indy ? Il est cinquante-neuf. L'antenne est à moi. Qu'est-ce que je diffuse ?
*wait 500
Rien.
*wait 400
VOI: Rien ?
Une minute de rien. Partout.
*wait 900
N: C'est ainsi qu'à la treizième heure, dans douze pays, il n'y a eu à la radio que du silence. Des gens se sont levés pour taper sur leur poste. D'autres ont ouvert la fenêtre.
*pts tre_voie 30`);
}

/* ---------- la cloche ---------- */
async function treizCloche() {
  F.tre_noir = 0; music('danger'); await D(`*wait 600
${voie('action') ? '*releve KES\n' : ''}KES: Assez.
*sfx arme
*shake 6
N: Un seul coup, en l'air. Toute la montagne l'a répété, tuyau après tuyau. Il tenait un pistolet tout petit. Il avait l'air de le mépriser.
*entre LEI 760 915 r retour
LEI: Indy, j'ai coupé la... Ah.
KES: Restez là, mademoiselle. Là, c'est parfait.
KES: Je n'aime pas les armes. Elles disent toujours la même chose. La cloche, docteur.
Il n'y a plus d'antenne.
KES: Les anciens n'avaient pas d'antenne. Le disque est en place. La montagne est accordée. Celui qui tient la cloche commande à tout ce qui a été dit. C'est votre ami qui me l'a appris.
*wait 500
*geste VAL 2
VAL: Donnez-la-lui, Jones.
*wait 500
N: Il l'a dit d'une voix très calme. Il n'avait pas regardé Kessler. Il avait regardé Leïla.`);
  const i = await choose([`Donner la cloche.`, `La faire sauter dans ma main. « Venez la chercher. »`, `La tenir au-dessus du vide.`]);
  lose('cloche'); await D([`*pose reach
N: Je l'ai posée sur le pupitre. Elle n'a pas fait de bruit. Elle attendait.`, `*sfx arme
N: La balle a traversé mon chapeau, à l'endroit où je n'étais pas. J'ai lâché la cloche. Elle a roulé jusqu'à lui, sans sonner, comme un chien qui change de maître.
LEI: C'était très courageux.
Merci.
LEI: Ce n'était pas un compliment.`, `N: Au-dessus de la lave. À bout de bras. C'était une excellente idée.
VAL: Jones. S'il vous plaît. Pas elle.
*wait 500
N: J'ai retiré ma main. Il y a des choses qu'on ne peut pas tenir au-dessus d'un feu devant un père.
KES: Merci, professeur.`][i]);
  await D(`KES: Vingt-trois heures cinquante-sept, docteur. Vous m'avez fait perdre une minute. Je la reprends.
*vers KES 1655 922
*set tre_clochek
*wait 400
${F.feu_midi ? 'N: Il a levé la cloche à la hauteur de son visage, entre deux doigts.' : 'N: Il a dénoué le battant, et le nœud papillon est tombé par terre. Je l\'ai ramassé. Il a levé la cloche à la hauteur de son visage, entre deux doigts.'}
VAL: Jones, Leïla. Mettez les mains sur vos oreilles. Ça ne servira à rien, mais ça occupe.
VAL: Et quoi qu'elle vous dise, ne répondez pas.
KES: Qui, « elle » ?
*wait 700
*music orgue
*sfx cloche
*wait 1500
N: Une note. Claire, un peu enrouée. Elle est montée, à la fin, comme une question.
*wait 900
N: Et la montagne a répondu.
*sfx souffle
*shake 20
N: Toutes les flammes se sont couchées du même côté. Dans les grands tuyaux, quelque chose a pris sa respiration. Quelque chose qui avait attendu son tour très longtemps.
*wait 900
REC: Douze coups. Je les ai comptés.
N: C'était le receveur du tram 28. C'était sa voix, sa fatigue, et la pluie de Lisbonne derrière.
*wait 300
GAR: Je suis debout. C'est le musée qui penche.
BOU: Je n'achète pas. Je note.
CAP: Vous me devez un bateau.
${F.feu_midi ? 'CRM: Il est midi, Concetta.\n' : ''}FON: Celle-là pose une question.
*wait 300
N: Chacun rentrait chez soi. C'est la seule façon que j'ai de le dire. L'orgue ne parlait pas. Il rendait. Chaque voix sortait d'un tuyau, traversait la caverne et s'en allait vers quelqu'un, quelque part, qui l'avait perdue.
*wait 500
N: Et puis il en est arrivé à nous.
*wait 500
G: C'est pour un musée.
G: Je reviens dans cinq minutes.
G: Je l'ai trouvé par terre.
${F.feu_promis && !F.feu_midi ? 'G: Je vous le promets.\n' : ''}*wait 400
N: C'était moi. J'ai serré les dents. Il y en avait beaucoup, et je les reconnaissais toutes.
*wait 600
G: Tout va bien, papa.
*wait 800
N: Celle-là, je l'ai dite à treize ans, dans l'Utah. Je ne sais pas comment une montagne de Sicile avait pu l'entendre. Je n'ai pas demandé. Je n'ai pas répondu.
*wait 600
N: Leïla avait fermé les yeux. Ses lèvres bougeaient, sans un son. Elle récitait la loi d'Ohm.
*wait 900
KES: Vous serez payé demain.
*wait 250
KES: Personne ne sera blessé.
*wait 180
KES: C'est pour une exposition.
*wait 120
KES: Votre famille va très bien.
KES: Vous n'aurez qu'à lire ce papier.
KES: Votre fille vous attend, professeur.
KES: Je vous remercie d'avance.
KES: Je vous remercie d'avance.
KES: Je vous remercie d'avance.
*shake 24
N: De tous les tuyaux à la fois. Dix ans de politesses. Il a d'abord souri. Il reconnaissait le travail. Puis il a cherché d'où ça venait. Puis il a mis la main sur le bronze, pour l'arrêter.
KES: C'est moi qui la tiens. Silence. SILENCE !
*wait 700
N: Et elle s'est tue. D'un coup. On a cru que c'était fini.
*wait 1300
KEJ: Karl ? C'est moi. Ça vient de tomber au téléphone.
*wait 500
N: Une voix de jeune homme. Elle riait.
KEJ: C'est signé ! La paix, idiot ! Tu peux sortir !
KAR: Tu es sûr ?
KEJ: Puisque je te le dis !
*wait 900
*sfx arme
*wait 1200
N: Un coup de feu. Très loin, très petit.
*wait 700
N: Sept novembre 1918. Ce soir-là, on avait fait taire les canons, le temps de laisser passer trois voitures. Le bruit a couru que c'était la paix. Elle était pour le onze.
N: De tous ses mensonges, c'était le premier. Et c'était le seul auquel il avait cru.
*wait 900
KES: On me l'avait dit !
*wait 300
VAL: Ne répondez pas.
KES: On me l'avait dit au téléphone, Karl ! Je ne savais pas ! Je...
*sfx souffle
*shake 16
*wait 900
N: Sa bouche a continué. Elle a fait toute la phrase. Il n'y avait plus rien dedans.
*wait 700
N: Il a mis la main à sa gorge. Il a essayé encore. La montagne lui avait rendu tout ce qu'il avait dit, et elle avait gardé le reste.
KEJ: Puisque je te le dis !
*wait 500
N: La voix s'éloignait. Elle allait vers le pont, derrière l'arche. Il a lâché la cloche. Il a lâché la montre. Il est parti derrière, en courant, les bras tendus, comme on court après quelqu'un qui n'a pas entendu.
*set tre_clochet
*vers KES 1556 812
*noir
*wait 1400
N: Il n'y a pas eu de cri. Il n'en avait plus.`);
  if (voie('action')) {
    const a = ROOMS.etn_orgue.actors;
    laisseAuSol(a.gardeSol1, a.sbi); laisseAuSol(a.gardeSol2, a.sbi2);
  }
  F.tre_tu = 1; give('cloche', 1); await go('etn_orgue', [1330, 940, 'l']); music('emotion');
  await D(`*wait 900
VAL: Elle a gardé la petite pour la fin.
*wait 300
Pardon ?
VAL: Elle ne l'a pas rendue. J'ai attendu. Tout le monde est passé, et pas elle.
*wait 700
LEI: Professeur. Donnez-moi votre bras.
VAL: Je n'ai pas fermé l'œil depuis... Est-ce que je peux m'asseoir ? Non. Non, il ne faut pas.
*wait 500
*enquete large
VAL: Jones, le disque. Il a rendu, mais il n'est pas fermé. Écoutez.
*sfx souffle
N: Au fond des masques, ça parlait encore. Bas, en désordre. La montagne en avait pris l'habitude.
VAL: Si on le laisse comme ça, elle répétera tout ce qu'on dira devant elle. Pour toujours. Et il viendra un autre monsieur, avec une autre montre.
Comment est-ce qu'on le ferme ?
VAL: Au cœur, derrière la porte de la flamme. Il faut remplir les douze alvéoles, dans l'ordre. Chaque masque a ses trois jetons, et il sait où ils vont. Puis la cloche, au milieu.
*wait 500
VAL: À ce moment-là, il fera ce qu'on lui demande. Une seule chose. Une seule fois.`);
}
async function treizMain(i) {
  const m = TREIZMASQUE[i]; if (!F.tre_tu) return D(`KES: S'il vous plaît. Il est à l'antenne dans un quart d'heure.`);
  if (F['tre_m' + i]) return D(`Il est vide. Je remercie, et je retire ma main avant qu'il change d'avis.`);
  const n = treizMasques(); await treizMonte([0, 663, 1185, 1982, 2499][i], 778); await D([`À Rome, il y a une bouche de pierre qui coupe la main des menteurs. J'ai beaucoup menti, cet été. J'y vais de la gauche.
*face b
*pose mur_haut
*wait 1000
*sfx mecanisme
*wait 300
Trois jetons ronds me tombent dans la paume. Et une voix me passe entre les doigts.`, `*face b
*pose mur_haut
*wait 1000
*sfx mecanisme
*wait 300
On s'habitue. C'est tiède, et ça vibre. Trois jetons.`, `*face b
*pose mur_haut
*wait 1000
*sfx mecanisme
*wait 300
LEI: Tu y mets le bras entier, maintenant.
Nous nous connaissons mieux.`, `*face b
*pose mur_haut
*wait 1000
*sfx mecanisme
*wait 300
Le dernier. Il me rend trois jetons, et il a l'air de vouloir me serrer la main.`][n]);
  F['tre_m' + i] = 1; give('tre_jetons', n > 0); gagne('tre_m' + i, 5); await treizDescend([0, 670, 1120, 1940, 2430][i]);
  await D(m.dit.map(d => `${d[0]}: ${d[1]}`).join('\n*wait 250\n') + (treizMasques() === 4 ? `\n*wait 600\nLEI: Douze.\nJ'ai tout noté. Il ne reste qu'à les mettre dans l'ordre.\nVAL: Le tour part d'en haut. Le feu, l'air, l'eau, la terre. Comme une montre, Jones. Une montre avec des aiguilles.` : `\nJe note. Trois jetons, trois phrases, et un ordre.`));
}
const treizVale = () => tree('tre_vale2', [
  { q: 'Comment allez-vous, professeur ?', a: `VAL: J'ai entendu la mienne aussi, vous savez. « Une minute, ma chérie. » Il y en avait des centaines. Elle me les a toutes rendues. Une par une.
*wait 500
VAL: Je n'ai pas répondu. J'ai eu du mal.` },
  { q: 'Où est-il passé ?', a: `VAL: Kessler ? Il suit une voix. Je peux vous dire que ça mène assez loin.` },
  { q: 'Vous saviez ce qui arriverait.', a: `VAL: Je savais ce qui arriverait à la cloche. À lui, non.
*wait 500
VAL: Je lui avais parlé de tout, sauf de ça. Pour une fois, j'ai menti en me taisant. C'est beaucoup plus reposant.` },
  { q: 'Le disque ne fera qu\'une seule chose ?', a: `VAL: Une seule. Dire une dernière fois ce qu'on veut entendre. Ou se taire tout à fait. Ensuite, ce sera une assiette.
*wait 500
VAL: Je ne vous donnerai pas mon avis. Vous le connaissez. Il n'est pas bon.` },
  { q: 'Avançons.', end: 1, a: `VAL: Oui. Cette fois, oui.` },
]);

/* ================= LE CŒUR ================= */
/* l'épreuve finale : douze jetons, douze alvéoles. Le tour part d'en haut et tourne comme une montre. */
const TREIZTOUR = ['soleil', 'flamme', 'etoile', 'rose', 'ibis', 'poisson', 'lune', 'galere', 'scarabee', 'epi', 'montagne', 'coq'];
const TREIZAVANT = { coq: 'soleil', flamme: 'etoile', poisson: 'lune', galere: 'scarabee' };
const treizDisque = () => jeu('treizieme', {
  titre: 'Les douze heures du disque', aide: `Placez le feu en haut, l’air à droite, l’eau en bas et la terre à gauche. Cliquez sur un jeton pour le poser ou le reprendre.`, imgs: ['jeu_bois', 'jeu_papier'], patience: 4,
  verifie() { const d = TREIZMASQUE.slice(1).flatMap(m => m.signes); if (d.length !== 12 || new Set(d).size !== 12 || TREIZTOUR.some(n => !d.includes(n)) || Object.entries(TREIZAVANT).some(([a, b]) => TREIZTOUR.indexOf(b) !== (TREIZTOUR.indexOf(a) + 1) % 12)) throw new Error('treizieme : les indices et le tour ne vont pas ensemble'); },
  init(S) { S.v = Array(12).fill(null); S.main = null; S.reste = TREIZTOUR.map((n, i) => [n, hz(i, 77)]).sort((a, b) => a[1] - b[1]).map(q => q[0]); S.note = 0; },
  A: i => { const a = -Math.PI / 2 + i * Math.PI / 6; return [960 + Math.cos(a) * 268, 545 + Math.sin(a) * 268]; }, J: i => [i < 6 ? 290 + (i % 2) * 170 : 1460 + (i % 2) * 170, 330 + Math.floor((i % 6) / 2) * 190],
  sous(S, x, y) { const i = S.v.findIndex((_, k) => { const [a, b] = this.A(k); return D2(x, y, a, b) < 62; }); if (i >= 0) return ['a', i]; const j = S.reste.findIndex((n, k) => { const [a, b] = this.J(k); return D2(x, y, a, b) < 66; }); return j >= 0 ? ['j', j] : null; },
  clic(S, x, y) { if (S.note) { S.note = 0; return; } const q = this.sous(S, x, y); if (!q) return; S.bouge = 0; S.d0 = [x, y]; const [t, i] = q; if (t === 'j') { if (S.v.includes(S.reste[i])) return; S.main = S.main === S.reste[i] ? null : S.reste[i]; sfx('click'); } else if (S.main) { const o = S.v[i]; S.v[i] = S.main; S.main = o; sfx('metal'); } else if (S.v[i]) { S.main = S.v[i]; S.v[i] = null; sfx('click'); } },
  tire(S, x, y) { if (S.d0 && D2(x, y, ...S.d0) > 40) S.bouge = 1; }, lache(S, x, y) { if (S.bouge && S.main) { const q = this.sous(S, x, y); if (q && q[0] === 'a') { const o = S.v[q[1]]; S.v[q[1]] = S.main; S.main = o; sfx('metal'); } } S.bouge = 0; S.d0 = null; },
  boutons: [['Relire les masques', S => { S.note = S.note ? 0 : 1; }], ['Tout reprendre', S => { S.v = Array(12).fill(null); S.main = null; }], ['Tourner le disque', S => { if (S.ok) return; if (S.v.includes(null)) return S.dit('Il reste des alvéoles vides.'); const n = S.v.filter((q, i) => q === TREIZTOUR[i]).length; if (n === 12) { S.ok = S.t; sfx('mecanisme'); S.finir(true, 2200); } else S.rate(n > 1 ? `Un grincement. ${n} jetons sur douze sont à leur place.` : n ? 'Un grincement. Un seul jeton est à sa place.' : 'Rien ne bouge. Pas un seul jeton à sa place.'); }]],
  dessine(c, S) {
    matiere(c, 'jeu_bois', 180, 235, 400, 625); matiere(c, 'jeu_bois', 1350, 235, 400, 625); const r = S.ok ? (S.t - S.ok) * 1.4 : 0;
    c.save(); c.translate(960, 545); c.rotate(r); const g = c.createRadialGradient(-90, -110, 20, 0, 0, 350); g.addColorStop(0, '#d9b36a'); g.addColorStop(.55, '#8f6a34'); g.addColorStop(1, '#3f2a14'); c.shadowColor = '#000c'; c.shadowBlur = 50; cercle(c, 0, 0, 350, g, '#1d0f07', 7); c.shadowColor = 'transparent';
    ['255,120,50', '170,220,235', '60,150,170', '120,150,70'].forEach((q, i) => { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 205, -Math.PI * .75 + i * Math.PI / 2, -Math.PI * .25 + i * Math.PI / 2); c.closePath(); c.fillStyle = `rgba(${q},.22)`; c.fill(); }); cercle(c, 0, 0, 205, null, 'rgba(29,15,7,.7)', 5); for (let i = 0; i < 4; i++) { const a = -Math.PI * .25 + i * Math.PI / 2; c.beginPath(); c.moveTo(Math.cos(a) * 92, Math.sin(a) * 92); c.lineTo(Math.cos(a) * 340, Math.sin(a) * 340); c.lineWidth = 3; c.strokeStyle = 'rgba(29,15,7,.45)'; c.stroke(); }
    [['flamme', 0, -148], ['vent', 148, 0], ['vague', 0, 148], ['terre', -148, 0]].forEach(([n, x, y]) => signe(c, n, x, y, 36, '#2a1507')); cercle(c, 0, 0, 84, S.ok ? '#ffe9a8' : '#1a0f08', '#1d0f07', 6); c.restore();
    c.save(); c.translate(960, 545); c.rotate(r); c.translate(-960, -545); S.v.forEach((n, i) => { const [x, y] = this.A(i), sur = !S.ok && D2(S.x, S.y, x, y) < 62; cercle(c, x, y, 54, n ? laiton(c, x, y, 54) : '#1a0f08', sur ? '#ffe39a' : '#1d0f07', sur ? 6 : 5); if (n) signe(c, n, x, y, 30, S.ok ? '#7a2a08' : '#2a1507'); }); c.restore();
    S.reste.forEach((n, i) => { if (S.v.includes(n)) return; const [x, y] = this.J(i), tenu = S.main === n; c.globalAlpha = tenu ? .35 : 1; cercle(c, x, y, 58, laiton(c, x, y, 58), D2(S.x, S.y, x, y) < 66 ? '#ffe39a' : PAL.encre, 5); signe(c, n, x, y, 33, '#2a1507'); c.globalAlpha = 1; ecris(c, n === 'flamme' ? 'la flamme' : NOMSIGNE[n] || n, x, y + 88, 24, '#fff0cc'); });
    if (S.main) { cercle(c, S.x, S.y, 54, laiton(c, S.x, S.y, 54), '#ffe39a', 5); signe(c, S.main, S.x, S.y, 31, '#2a1507'); }
    if (S.note) { matiere(c, 'jeu_papier', 340, 160, 1240, 770, 8); let y = 262; for (const m of TREIZMASQUE.slice(1)) { plume(c, m.el, 460, y, 33, '#8a3a1a', 'left', 1); y += 41; for (const d of m.dit) { c.font = plumeF(27); for (const l of coupe(c, `« ${d[1]} »`, 960)) { plume(c, l, 490, y, 27, '#2b1a0e', 'left'); y += 33; } } y += 10; } }
  },
});
R('etn_coeur', {
  ch: 18, name: 'Le cœur', bg: 'bg_etn_coeur', amb: 'lave', music: () => F.tre_pose ? 'emotion' : 'volcan', draw(c) { treizVoile(); if (treizP.m === 1 && G.hero.pose === 'haut') G.hero.tpose = Math.max(G.hero.tpose || 0, G.time - 1.6); const k = treizFeuBas(); if (k <= 0) return; c.save(); c.globalCompositeOperation = 'color'; c.fillStyle = `rgba(226,198,146,${.5 * k})`; c.fillRect(0, 0, 1920, 1080); c.restore(); }, sc: [660, 285, 1000, 455], fx: [['ember', 300, 560], ['ember', 960, 420], ['ember', 1650, 560], ['glow', 960, 500, 520, 'rgb(255,190,90)']],
  walk: [[40, 672], [560, 670], [960, 676], [1340, 670], [1860, 668], [1830, 740], [1800, 830], [1760, 875], [1700, 965], [1480, 1010], [1460, 1045], [345, 1045], [330, 1010], [230, 975], [150, 985], [130, 900], [90, 872], [25, 860]],
  fg: [{ z: .1, img: 'pr_etn_signed', x: 1245, y: 454 }, { z: .1, img: 'pr_etn_signeb', x: 859, y: 521 }, { z: .2, img: 'etn_voile', x: 0, y: 0 }, { z: 2000, p: [[0, 870], [90, 868], [130, 905], [150, 985], [215, 970], [290, 1000], [330, 1050], [355, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 870], [1780, 885], [1740, 930], [1710, 1000], [1610, 1002], [1510, 1035], [1470, 1080], [1920, 1080]] }],
  entry: { def: [420, 930, 'r'], etn_portes: [420, 930, 'r'] },
  first: () => D(`*wait 400
Un cratère. Pas celui de tout à l'heure : un autre, plus rond, plus vieux, qui n'est sur aucune carte. Il est ouvert en haut. On voit la nuit, des nuages, et de la fumée qui va les rejoindre.
*wait 300
Au milieu, une plate-forme. Et sur la plate-forme, le même dessin que là-haut, dans le cratère : le feu, l'eau, l'air, la terre. Quatre rigoles, et un creux.
*wait 300
Le bord du creux est usé. On y a posé la main, puis l'oreille. Longtemps, et toujours au même endroit.
${F.tre_tu ? `LEI: Quel âge ça a ?\nVAL: L'âge de quelqu'un qui attendait une réponse.` : `LEI: On n'a pas le disque. Qu'est-ce qu'on vient faire ici ?\nRepérer. C'est ce que je dis quand j'arrive trop tôt.`}`),
  actors: {
    lei: { c: 'LEI', x: 640, y: 800, if: () => F.tre_tu || !F.tre_pret, talk: () => F.tre_pose ? treizAvisLeila() : treizLeila(), look: `Le feu lui fait des yeux d'or. Elle a de la suie sur le nez. Je ne lui dirai pas avant demain, si demain vient.`, pensee: 'Parler à Leïla > Demander son avis à Leïla|Regarder Leïla' },
    val: { c: 'VAL', x: 1290, y: 800, flip: true, if: () => F.tre_tu, manies: [], talk: () => F.tre_pose ? treizAvisVale() : treizVale(), look: `Il s'est arrêté à trois mètres de la plate-forme. Il n'avance plus. Il a l'air d'un homme devant la grille d'une école.`, pensee: 'Parler à Vale > Demander son avis à Vale|Regarder Vale' },
  },
  props: {
    morceaux: { img: 'pr_etn_bronzecasse', x: 957, y: 503, h: 27.5, z: 1, ombre: 0, if: () => F.tre_brise && !F.tre_pousse },
    clochep: { img: 'it_cloche', x: 957, y: 493, h: 16, z: 1.5, ombre: 0, if: () => F.tre_clochep },
    caillou: { img: 'pr_etn_pierre', get x() { return treizPierre()[0]; }, get y() { return treizPierre()[1]; }, h: 24, z: 531, ombre: 0, if: () => treizP.m > 0 && !(treizP.m === 1 && G.time - treizP.t < .4) && !F.tre_pousse },
    genou1: { img: 'pr_etn_vale_genou', x: 1005, y: 501, h: 104, z: 500, if: () => treizG === 1 }, genou2: { img: 'pr_etn_vale_genou2', x: 1010, y: 501, h: 121.7, z: 500, if: () => treizG === 2 }, serviette: { img: 'pr_etn_serviette', x: 1098, y: 508, h: 42, z: 509, if: () => treizG > 0 },
    fele: { img: 'pr_etn_bronzefele', x: 957, y: 499, h: 22, z: 1, ombre: 0, if: () => F.tre_fele && !F.tre_brise },
    pose: { img: 'pr_tre_pose', x: 957, y: 499, h: 22, z: 1, n: 'le disque', if: () => F.tre_pose && !F.tre_fele, at: [960, 700, 'b'], look: `Douze signes, douze heures. Il tourne encore, si lentement qu'on en doute. Au centre, il y a un trou rond, de la taille d'une petite cloche.`, use: () => treizFin(), on: { cloche: () => treizFin(), '*': `Il ne manque qu'une chose au milieu, et elle sonne.` }, pensee: { use: `Poser la cloche au milieu`, look: 'Regarder le disque tourner' } },
  },
  hs: {
    plateforme: { n: 'la plate-forme', p: [[215, 590], [380, 480], [700, 425], [960, 416], [1250, 425], [1545, 490], [1700, 590], [1400, 645], [900, 662], [500, 640]], at: [960, 700, 'b'], look: () => D(F.tre_pose ? `Le disque est posé dans le creux, exactement. On l'avait taillé pour lui.` : `Deux marches, un cercle parfait. Au centre, un creux rond, peu profond. De la taille d'une assiette.
Je crois que nous avons l'assiette.${has('disque') ? '' : ' Enfin, que nous l\'avions.'}`), use: () => treizPoser(), on: { disque: () => treizPoser(), tre_jetons: () => treizPoser(), cloche: () => F.tre_pose ? treizFin() : D(`D'abord le disque. La cloche va dedans.`), '*': `Ce n'est pas ça qu'on attend, ici.` }, pensee: { use: `Poser le disque dans le creux`, look: 'Examiner la plate-forme' } },
    signes: { n: 'les quatre signes', p: [[470, 510], [600, 450], [860, 440], [900, 420], [1010, 420], [1060, 440], [1300, 450], [1440, 510], [1300, 522], [1060, 500], [1060, 560], [860, 560], [860, 500], [620, 522]], at: [900, 700, 'b'], look: () => D(`Une flamme, une vague, un nuage, une montagne. Les mêmes que sur le sceau du cratère, les mêmes que sur les quatre portes. De chacun part une rigole, et les quatre se rejoignent au milieu.${F.feu_orteils ? `
*wait 300
À Stromboli, sur le mur, il y avait un rond et quatre petits signes au sommet de la grande montagne. J'avais noté, et je n'y avais rien compris. Je suis content de l'avoir noté.` : ''}`), on: { disque: () => treizPoser(), tre_jetons: () => treizPoser(), '*': `Ce n'est pas ça qu'on attend, ici.` } },
    creux: { n: 'le bord usé', if: () => !F.tre_pose, p: [[870, 500], [890, 474], [960, 466], [1030, 474], [1050, 500], [960, 514]], at: [960, 700, 'b'], look: `La pierre est polie d'un seul côté. Quelqu'un s'est penché là, des années, face au volcan. Il n'apportait rien. Il écoutait.
*wait 300
Onorina dirait qu'il était poli. Il ne l'interrompait pas.`, on: { disque: () => treizPoser(), tre_jetons: () => treizPoser(), '*': `Ce n'est pas ça qu'on attend, ici.` } },
    flammes: { n: 'les flammes', p: [[60, 580], [120, 380], [420, 360], [700, 360], [700, 420], [400, 480], [220, 560]], at: [420, 700, 'b'], look: tour(`Un cercle de feu, qui ne brûle rien. Il sort des fentes, et il se tient droit. On dirait qu'il attend une consigne.`, `Quand quelqu'un parle, elles se penchent un peu vers lui. Je l'ai vérifié trois fois. Je vais peut-être parler moins.`) },
    flammesd: { n: 'le mur de feu', p: [[1250, 370], [1600, 330], [1860, 420], [1860, 580], [1700, 570], [1540, 480], [1260, 420]], look: `Mille degrés à la base, quarante devant mon nez. C'est bien réglé. Quelqu'un a dû y perdre des sourcils.` },
    cone: { n: 'le volcan', p: [[790, 245], [990, 105], [1100, 105], [1300, 240]], look: `La montagne vue de dedans. Elle crache, elle fume, elle se tient très droite. On a rarement l'occasion de voir une dame chez elle.` },
    ciel: { n: 'le ciel', p: [[260, 20], [900, 10], [900, 120], [600, 170], [420, 150], [230, 100]], look: `De vrais nuages, une vraie nuit. La lune est neuve, on ne la voit pas. Au-dessous, il y a des gens qui dorment. Ils ne sauront pas à côté de quoi.` },
    parois: { n: 'les parois', p: [[1500, 220], [1720, 100], [1840, 120], [1850, 300], [1600, 330], [1480, 300]], look: `De la roche en rubans, comme un rideau qu'on aurait figé au moment du salut.` },
    marches: { n: 'les deux marches', r: [560, 600, 700, 58], at: [900, 700, 'b'], look: `Deux marches usées au milieu. Beaucoup de gens sont montés. Je me demande combien sont redescendus contents.` },
    fissures: { n: 'les fissures du sol', p: [[480, 790], [680, 765], [900, 800], [820, 940], [560, 960]], look: `Le sol a déjà bougé, et on l'a réparé. Avec du plomb fondu, il y a très longtemps. Quelqu'un tenait à cet endroit.` },
    retour: { n: 'derrière les rochers, le couloir rouge', r: [0, 600, 40, 260], at: [70, 800, 'l'], exit: () => F.tre_pose ? D(`Il manque la cloche. Je ne vais pas laisser la montagne au milieu d'une phrase.`) : go('etn_portes', 'etn_coeur'), look: `Le couloir par où l'on arrive. Il y reste un peu de vapeur.`, pensee: 'Retourner aux quatre portes' },
  },
});
/* le disque est au milieu de la plate-forme : Indy monte les deux marches, et Vale aussi quand on l'appelle */
async function treizMilieu() { if (G.hero.y < 560) return; await walkTo(905, 690, 'b'); await walkTo(897, 524, 'r', true); }
const treizBas = () => G.hero.y < 660 ? walkTo(930, 700, 'f', true) : null;
async function treizValeVa(x, y) { const a = actorOf('VAL'); if (!a) return; if (presse()) { a.x = x; a.y = y; return; } await suit(a, [[a.x, a.y], [x, y]]); }
/* un coup de pierre sur le bronze */
/* Vale : 1 à genoux, la main à plat sur le disque ; 2 la main refermée devant lui ; 0 debout. Sa serviette reste posée à côté de lui. */
let treizG = 0;
async function treizGenou(k) { const a = actorOf('VAL'); if (!a) return; if (!presse() && (!treizG || !k)) { a.cache = 0; treizG = 0; a.flip = true; geste('VAL', 6, .4); await wait(320); } treizG = k; a.cache = k ? 1 : 0; await wait(k ? 350 : 200); }
async function treizCoup(force) {
  treizLeve(1); G.hero.dir = 'r'; G.hero.pose = 'haut'; await wait(700); treizLeve(2); G.hero.pose = 'crouch'; await wait(170); sfx('metal'); eclat(957, 486); shake(force); await wait(500);
}
/* la pierre : 1 levée à deux mains, 2 sur le disque, 3 posée par terre */
let treizP = { m: 0, t: 0, de: [840, 528] };
function treizPierre() { const p = treizP, a = [null, [893, 274], [950, 491], [838, 530]][p.m] || p.de, u = p.m === 1 ? 1 : Math.max(0, Math.min(1, (G.time - p.t) / .17)); return [p.de[0] + (a[0] - p.de[0]) * u, p.de[1] + (a[1] - p.de[1]) * u]; }
function treizLeve(m) { treizP = { m, t: G.time, de: treizP.m ? treizPierre() : [838, 530] }; }
/* fin de Rose : le feu se baisse jusqu'à une lumière d'après-midi, puis remonte. Un voile clair devant les flammes, derrière les gens ; puis tout tire vers l'or pâle */
let treizFeuT = -9, treizVoileK = 0;
function treizFeuBas() { const u = Math.max(0, Math.min(1, (G.time - treizFeuT) / 2.6)); return F.tre_basse ? u : 1 - u; }
if (!HEADLESS) { IMG.etn_voile = toile(1920, 640); IMG.etn_voile.ready = Promise.resolve(); }
function treizVoile() {
  const k = Math.round(treizFeuBas() * 30) / 30; if (HEADLESS || k === treizVoileK) return; treizVoileK = k; const x = IMG.etn_voile.x, g = x.createLinearGradient(0, 120, 0, 600);
  for (const [p, a] of [[0, 0], [.3, .66], [.58, .7], [.74, .3], [1, 0]]) g.addColorStop(p, `rgba(243,222,172,${a * k})`); x.clearRect(0, 0, 1920, 640); x.fillStyle = g; x.fillRect(0, 0, 1920, 640);
}
async function treizPoser() {
  if (F.tre_pose) return D(`Il est en place. Il manque ce qui va au milieu.`);
  if (!has('disque')) return D(F.tre_tu ? `La place est prête. Le disque est resté devant l'orgue, sur son trépied.` : `La place est prête. L'invité est chez Kessler.`);
  if (treizMasques() < 4) return D(`VAL: Pas encore, Jones. Il lui faut ses douze heures. ${treizMasques() ? `Vous n'avez que ${['', 'trois', 'six', 'neuf'][treizMasques()]} jetons.` : 'Les jetons sont dans la bouche des masques.'}\nUn disque à moitié rempli. Je n'ai pas envie de savoir ce que ça fait, à moitié.`);
  const ok = await treizDisque(); if (!ok) return D(`VAL: Ne forcez pas. Il a attendu deux mille quatre cents ans. Il attendra que vous relisiez vos notes.`);
  await treizMilieu(); await D(`*pose crouch
*wait 350
*sfx pierre
*set tre_pose
*wait 400`); lose('disque', 'tre_jetons'); gagne('tre_pose', 30); music('emotion'); await D(`Le creux avait la bonne taille. Évidemment.
*wait 500
*sfx mecanisme
*shake 6
Le disque a tourné. Un cran, puis un autre. Sans que je le touche. À chaque signe, un mot est remonté du fond de l'orgue, et il est entré dedans, comme une abeille.
*wait 700
*sfx souffle
Et tout s'est tu. Les masques, les tuyaux, la lave.
*wait 1200
LEI: Tu entends ?
Non.
LEI: Moi non plus. C'est la première fois depuis le mois de juin.
*wait 700
VAL: Il est plein. Il ne lui manque que la treizième. Quand vous poserez la cloche, il fera une chose. Celle que vous voudrez.
*wait 500
VAL: Je vais me mettre un peu plus loin. Pour ne pas peser.
*vers VAL 1560 850`); { const v = actorOf('VAL'); if (v) v.flip = true; } await treizBas();
}
const treizAvisLeila = () => tree('tre_al', [
  { q: `Qu'est-ce que tu ferais, toi ?`, a: `LEI: Moi ? J'ai l'antenne. Douze fréquences. Si le disque rend tout ce que Kessler a dit devant lui, je peux le donner à toute la Méditerranée. Ce soir. Avec les noms, les prix, les dates.
*wait 400
Ils y croiraient ?
LEI: On vient de passer un mois à leur montrer qu'une voix ne prouve rien.
*wait 400
LEI: Mais quelqu'un l'aurait dit. Au moins une fois. Avec une vraie voix.` },
  { q: 'Et si on le détruisait ?', a: `LEI: Alors personne ne recommencera avec celui-là.
Et personne ne saura.
LEI: Non.
*wait 500
LEI: Je t'ai vu devant une amphore cassée, à Mozia. Tu avais les yeux rouges. Tu as dit que c'était le sel.
C'était le sel.` },
  { q: 'Et Vale ?', a: `LEI: Tu vas lui poser la question, et il va te répondre comme un homme bien élevé.
*wait 500
LEI: Moi, je sais ce qu'il voudrait. Il ne me l'a jamais dit. C'est comme ça que je le sais.
LEI: Est-ce qu'il le mérite ? J'y pense depuis Istanbul. Je ne crois plus que ce soit une question de mérite.` },
  { q: 'Je réfléchis encore.', end: 1, mute: 1 },
]);
const treizAvisVale = () => tree('tre_av', [
  { q: `Qu'est-ce qu'il contient, exactement ?`, a: `VAL: Kessler, depuis dix ans. Ses clients, ses prix. Moi aussi, à côté, en train de dire que le timbre est un peu sec. De quoi remplir un tribunal.
*wait 500
VAL: Des marins qui comptent des amphores. Une femme qui appelle un chien. Et un été, à Mozia. Du 4 juillet au 28 août. Je n'en ai jamais entendu qu'une phrase.` },
  { q: 'Vous voudriez l\'entendre.', a: `*wait 900
VAL: Il ne rend qu'une fois, Jones. Si c'est elle, ce ne sera pas les autres. Il n'y aura plus de preuves. Et moi, j'aurai eu ce que j'ai volé à tout le monde.
*wait 500
VAL: Alors je ne vous le demande pas. Vous voyez, je ne vous le demande pas.` },
  { q: 'Et s\'il fallait le briser ?', a: `*wait 700
VAL: J'y ai pensé, une nuit. En 1934. J'avais un marteau.
*wait 500
VAL: J'ai planté un clou, à la place. Pour accrocher un tableau. Il n'y avait pas de tableau.` },
  { q: 'Merci, professeur.', end: 1, mute: 1 },
]);

/* ---------- les trois fins ---------- */
async function treizFin() {
  if (F.tre_fini) return; if (!has('cloche')) give('cloche', 1);
  await treizMilieu(); await D(`*pose crouch
La cloche est petite, dans ma main. Tiède. Un nœud papillon a laissé son pli sur le battant.
*wait 500
Une chose. Une seule fois.`);
  const i = await choose([`Tout diffuser. Que le monde entende Kessler, et qu'il en fasse ce qu'il veut.`, `Tout détruire. Que plus personne ne s'en serve.`, `La rendre à son père. Une minute.`, `Attendre encore.`]);
  if (i === 3) { await D(`Je me relève. Elle ne presse pas. Elle n'a jamais pressé personne.`); return treizBas(); }
  F.fin = ['preuves', 'silence', 'rose'][i]; F.tre_fini = 1; lose('cloche', 'etn_essai', 'tre_message', 'tre_tasse', 'tre_eau', 'tre_pierre', 'etn_lampe2'); gagne('tre_fin', 25);
  await [treizPreuves, treizSilence, treizRose][i](); await treizSortie();
}
async function treizPreuves() {
  music('final'); await D(`LEI: Tu es sûr ?
Non.
LEI: Bien. Donne-moi trois minutes.
*sort LEI retour vite
*wait 600
N: Elle a couru. On a entendu ses pas dans le couloir, puis dans la salle des portes, puis plus rien. Vale et moi, nous n'avons pas trouvé grand-chose à nous dire.
VAL: Je serai dedans, vous savez. Ma voix aussi.
Je sais.
VAL: Non, c'est bien. Il ne faut pas couper. On entend toujours les coupures.
*sfx radio
VOI: Indy ? C'est Leïla. J'ai les douze. À toi.
*face r
*pose crouch
*wait 300
*set tre_clochep
*sfx cloche
*wait 1400
N: Elle a sonné une seule fois. Puis le disque s'est mis à parler, sans se presser, et la montagne a porté chaque mot jusqu'au bout.
*wait 500
KES: Je n'ai aucun talent pour les prédictions. Je paie des gens pour que les événements annoncés se produisent.
KES: Le bac de Malte. Cent douze billets. Vous serez livré le 23.
KES: Une collision, trois déclarations. Vous préférez payer en or, ou en blé ?
VAL: Le timbre est un peu sec.
*wait 400
N: Des noms, ensuite. Des banques. Deux ministères. Un prix à côté de chaque date. Neuf minutes. Vale est resté debout tout du long. À chaque fois qu'il s'entendait, il hochait la tête, comme on répond à l'appel.
*wait 500
VOI: ${F.etn_cires === 'gardees' ? 'Je passe les cires de la glacière à la suite. L\'amiral, le speaker. Les originaux, avec les coutures et les heures. Qu\'on puisse comparer.' : 'Je n\'ai rien pour comparer. Il aurait fallu les originaux.'}
*wait 700
N: Puis le disque s'est arrêté. Il n'a pas ralenti. Il avait fini.
*sfx radio
N: Et elle a laissé la ligne ouverte. C'est là que nous avons entendu les gens.
*wait 500
FOU: ... encore un ! C'est très bien fait. On jurerait un Allemand.
FOU: Moi, je n'y crois pas. C'est trop net.
FOU: Ça vient des Anglais.
FOU: Ça vient des Italiens.
*wait 300
FOU: Tu as entendu comme il respire ? On voit bien que c'est monté.
*wait 700
N: Vale a fermé les yeux.
VAL: C'est moi qui leur ai appris ça.`);
  await D(`*wait 700
*sfx radio
CAP: Taisez-vous, tous ! C'est mon bac ! Il parle de mon bac !
${F.ouvriers ? 'ROC: Écoutez, vous autres. C\'est l\'homme à la montre. Je la reconnais, cette voix. Je l\'ai eue en face.\n' : ''}REC: Pardon, je cherche la musique... Ah. Non. Laissez. Je connais cet homme.
*wait 500
TEL: Rédaction. Oui, j'ai noté. J'ai noté les dates. Non, je ne sais pas si c'est vrai. Je vais commencer par les dates.
*wait 900
*entre LEI 700 830 r retour
N: Leïla est revenue. Elle avait couru au retour aussi. Elle a regardé mon visage, puis celui de Vale.
LEI: Combien l'ont cru ?
La moitié. La moitié de ceux qui n'ont pas éteint.
*wait 500
LEI: Et combien vérifieront ?
*wait 400
J'en ai compté trois.
*wait 700
LEI: C'est trois de plus qu'hier.
*wait 900
VAL: Leïla. Le micro, à côté de l'émetteur. Est-ce qu'il marche encore ?
LEI: Oui.
VAL: Alors je voudrais dire quelque chose. En direct. Sans essai.
*sort VAL retour
*wait 900
VAL: Ici le professeur Arthur Vale. C'est vraiment moi. Je tousse, excusez-moi, on ne peut pas enlever ça.
VAL: Les voix de ces derniers mois, c'est moi qui les ai faites. Je vais vous expliquer comment on les reconnaît. Prenez un crayon. C'est assez long.
*wait 1000
N: Il a parlé quarante minutes. C'était le meilleur cours de sa vie. Il était très clair. Il n'a oublié aucune de ses fautes.
*wait 600
N: À la fin, il a dit : « Des questions ? » Et il a attendu, longtemps, le doigt sur le bouton, que quelqu'un réponde.`);
}
async function treizSilence() {
  music('final'); await D(`*wait 500
*face l
*pose crouch
*wait 450`); treizLeve(3); await D(`*wait 250
*face r
J'ai rangé la cloche. J'ai ramassé une pierre.
*wait 700
LEI: Indy.
C'est un beau disque.
LEI: Oui.
Cinquième siècle. Peut-être sixième. Il n'y en a pas deux. Je pourrais écrire six cents pages dessus, et j'aurais à peine commencé.
*wait 500
LEI: Je peux le faire, si tu veux.
Non. Si quelqu'un doit le regretter, autant que ce soit quelqu'un du métier.
*wait 900
N: J'ai passé ma vie à ramasser des morceaux. Je sais recoller une amphore les yeux fermés. Je n'avais jamais essayé dans l'autre sens.
`); G.hero.dir = 'l'; G.hero.pose = 'crouch'; await wait(450); treizLeve(1); G.hero.dir = 'r'; G.hero.pose = 'haut'; await wait(600); await D(`*pose haut
N: J'ai levé la pierre.
*wait 700
VAL: Attendez.
*wait 300`); G.hero.dir = 'l'; G.hero.pose = 'crouch'; treizLeve(3); await wait(500); await D(`*vers VAL 1085 690`); await treizValeVa(1040, 502); await D('*wait 300'); await treizGenou(1); await D(`N: Il s'est approché. Il s'est mis à genoux, avec difficulté. Il a posé la main à plat sur le bronze, comme on touche le front d'un enfant pour voir s'il a de la fièvre.
VAL: Elle est là-dessous. À peu près ici. Entre la galère et la lune.
*wait 900
Professeur, elle n'est pas là-dessous.
*wait 700
VAL: Non. Je sais. C'est l'endroit où j'ai l'habitude de la chercher.
*wait 1000`); await treizGenou(2); await D(`*wait 300
N: Il a retiré sa main. Il l'a gardée fermée, comme s'il emportait quelque chose.
*wait 300`); await treizGenou(0); await D(`VAL: Allez-y, Jones. Et ne vous excusez pas. Je sais que vous allez vous excuser.
*wait 700
Je suis désolé.
*wait 300`); await treizCoup(14); F.tre_fele = 1; await D(`*pose crouch
*wait 500
N: Le bronze ne casse pas comme du verre. Il a fallu trois fois.`);
  await treizCoup(10); await D(`N: À la deuxième, les voix sont sorties. Toutes, et sans bruit. On les a senties passer, comme on sent passer des gens dans le noir. Une odeur de vin et de goudron. Une odeur de craie. De la pluie. Quelqu'un qui avait froid.
*wait 700`); await treizCoup(18); F.tre_brise = 1; await D(`*pose crouch
*wait 700
N: À la troisième, il n'est resté qu'une voix. La plus vieille, celle du fond. Un homme qui comptait, dans une langue que nous sommes quarante à lire, et que personne n'avait entendue depuis Carthage.
*pose
N: Il comptait des amphores. Il s'est trompé. Il a ri. Il a recommencé.
*wait 1000
N: Et puis plus rien.
*wait 1200
LEI: Tu as compris ce qu'il disait ?
Oui.
LEI: C'était important ?
*wait 500
Dix-sept. Il a dit dix-sept, et il y en avait dix-huit.
*wait 900
*noir
*set tre_pousse
*pose
*place 930 700 r
*met VAL 1150 760 l
N: Nous avons poussé les morceaux dans la lave, du bout du pied. C'est allé vite. Un peu de vert dans le rouge, et plus de vert.
*jour
*wait 500
N: Il n'y avait plus de disque, plus d'aveux, plus rien à montrer à personne. Demain, on me demanderait ce que j'avais trouvé sous l'Etna, et je dirais : une très jolie colonne.
LEI: Et Lisbonne ? Et le vol, et l'affiche ?
Je nierai. Il paraît que je nie très mal.
*wait 700
VAL: Leïla. Quelle heure est-il ?
LEI: Je ne sais pas, professeur. Tout est arrêté.
*wait 700
VAL: C'est très reposant.
*wait 1000
N: Il a ouvert la main. Il n'y avait rien dedans. Il a eu l'air de s'y attendre. Il l'a mise dans sa poche, et il est venu avec nous.
*wait 500
N: La cloche était toujours dans ma sacoche. Je ne l'avais pas posée. Personne ne me l'a fait remarquer. Je crois que tout le monde l'avait vu.
*set tre_cloche_gardee`);
}
async function treizRose() {
  music('emotion'); await D(`*wait 500
Professeur. Venez.
*wait 700
VAL: Non. Jones, non. Il y a de quoi pendre la moitié de l'Europe, là-dedans. Vous ne pouvez pas donner ça pour...
*wait 500
Vous avez une minute. Ne la passez pas à me convaincre.
*wait 900
*vers VAL 1085 690`); await treizValeVa(1036, 530); await D(`N: Il est venu. Il a enlevé ses lunettes, puis il les a remises, puis il a refait son col. Il a touché son nœud papillon. J'avais gardé l'ancien. Je le lui ai rendu.
*wait 700
LEI: Vous l'avez mis de travers.
VAL: Oui. Elle disait que c'était plus gentil comme ça.
*wait 900
N: Leïla a éteint la lampe. Je ne sais pas pourquoi. On y voyait très bien.
*face r
*pose crouch
*wait 300
*set tre_clochep
*sfx cloche
*wait 1500`); treizFeuT = G.time; F.tre_basse = 1; await D(`*wait 300
N: La note est montée, comme une question. Et le feu s'est baissé tout autour, jusqu'à n'être plus qu'une lumière d'après-midi.
*wait 900
N: Des vagues. Des cigales. Un volet qui bat. Un crayon sur du papier.
*wait 1200
ENF: Papa ?
*wait 900
N: Il n'a pas bougé.
ENF: Je t'ai fait avec un chapeau. T'as pas de chapeau, mais je l'ai fait quand même. Regarde pas, c'est pas fini.
*wait 900
VAL: Je ne regarde pas.
*wait 700
ENF: Et là, c'est moi. Je suis plus grande que toi parce que je suis devant.
*wait 600
N: Le crayon a repris. Elle fredonnait en dessinant. L'air de la boîte, les douze notes, lentement, pour que ça dure jusqu'au goûter.
*wait 1200
N: Et la treizième. Très fort. Très faux.
*wait 1400
ENF: Papa, quand est-ce qu'on rentre ?
*wait 700
N: Il y avait un blanc, sur le disque. Je savais ce qui venait après. Un homme plus jeune de huit ans allait dire : « Une minute, ma chérie. » J'ai regardé ailleurs.
*wait 900
VAL: Tout de suite.
*wait 500
N: Il l'avait dit avant l'autre. Juste avant.
VAL: Tout de suite, ma chérie. On rentre tout de suite. Prends ton chapeau.
*wait 1500
N: Le disque n'a pas répondu. Il ne répond pas, c'est du bronze. Mais l'autre voix, la jeune, celle qui demandait une minute, nous ne l'avons pas entendue. J'ai attendu. Leïla aussi. Elle n'est jamais venue.
*wait 1200
ENF: Il va pleuvoir.
*wait 1800
*sfx souffle`); treizFeuT = G.time; F.tre_basse = 0; await D(`N: Le feu est remonté, doucement. Il faisait nuit. Il n'y avait plus sur la pierre qu'un plat de bronze, avec douze trous et un treizième au milieu.
*wait 1200`);
  await D(`N: Cinquante-huit secondes. Leïla les avait comptées. Elle s'en est excusée plus tard.
*wait 900
VAL: Elle avait un rhume.
*wait 500
VAL: J'avais oublié. J'ai passé huit ans à refaire sa voix, et je n'ai jamais mis le rhume.
*wait 1000
LEI: Professeur...
VAL: Vous l'avez entendue ? La dernière note ? Je vous l'avais dit. Affreuse.
*wait 700
LEI: Affreuse.
*wait 900`); F.tre_clochep = 0; await D(`*recoit cloche VAL
N: Il a pris la cloche, et il me l'a mise dans la main. Puis il a refermé mes doigts dessus, un par un.
VAL: Je n'en ai plus besoin. Elle avait posé sa question. J'ai répondu.
*wait 1000
N: Il n'y aurait pas de procès. Pas de noms, pas de dates. Au-dessus de nous, les camions de Kessler descendaient vers Catane, avec ses registres et ses clients. On aurait pu les arrêter, en partant une minute plus tôt.
*wait 700
LEI: Tu regrettes ?
*wait 600
Demande-moi demain.
*wait 700
LEI: Demain, je ne te le demanderai pas.
*wait 700
VAL: On y va ? Je crois qu'on rentre.
*set tre_cloche_gardee`);
}
async function treizSortie() {
  music('final'); await D(`*wait 500
*sfx souffle
*wait 900
*shake 10
N: Alors la montagne a soupiré.
*wait 500
N: Un long soupir, venu de très bas. Comme quelqu'un qui a retenu quelque chose toute la journée, et qui n'a plus de raison de se gêner.
*sfx eboulis
*shake 26
LEI: Indy ? La quatrième porte. Celle de la montagne.
Il lui manquait de l'air.
LEI: Je crois qu'elle vient d'en avoir.`);
  await art('cine_18b', `N: L'orgue s'est fendu du haut en bas. Les grands tuyaux se sont tus les premiers, puis les petits. Les masques ont fermé la bouche. Je l'ai vu. Je ne l'ai mis dans aucun rapport.
*sfx eboulis
N: La porte de la montagne était ouverte, soufflée dehors avec sa serrure et ses soudures. Derrière, il y avait un escalier, des ampoules, et un courant d'air qui montait.
*sfx pas
N: Nous avons couru jusqu'au matin.
*plan b
*wait 500
LEI: Le professeur !
VAL: Je suis là. Je suis juste derrière. Je suis en avance, même.
*wait 500
N: En haut, il y avait presque du jour. Du gris, du rose, et un village qui allumait ses fours.
*wait 500
${F.fin === 'rose' ? `N: Vale s'est arrêté sur la dernière marche. Il a tendu la main, la paume vers le ciel.
*sfx goutte
*wait 700
*sfx goutte
*wait 900
VAL: Ah.
*wait 700
N: Il pleuvait. Trois gouttes, pas plus, et tièdes. Il n'y avait pas un nuage.
*wait 700
VAL: Elle avait raison.` : F.fin === 'preuves' ? `N: En bas, un homme en uniforme montait vers nous, tout seul, en relisant un papier.
VAL: C'est pour moi. Je l'ai demandé à la radio. J'ai précisé : sans se presser.` : `N: Nous nous sommes assis dans la cendre, tous les trois, et personne n'a rien dit. Nous avions un peu perdu confiance dans les mots.
*wait 700
LEI: Écoute.
Quoi ?
LEI: Un coq. Un vrai.`}
*wait 900
N: Il était quatre heures. Le 18 juillet. Quelqu'un avait vendu cette journée-là, très cher, à des gens importants. Elle a commencé sans eux.
LEI: Tu crois qu'on l'a empêchée ?
Cette nuit ? Oui.
LEI: Et l'autre ? La vraie ?
*wait 500
Celle-là n'aura pas besoin de Kessler.`);
  await suivant();
}
