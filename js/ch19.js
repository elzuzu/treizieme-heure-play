'use strict';
/* CHAPITRE 20, ÉPILOGUE. Le silence d'après. Une plage à l'aube du 18 juillet 1939, puis le musée de Marcus, à Princeton, le 28 septembre (pleine lune).
   Plage : faire marcher un poste sans pile (zinc, cuivre, eau de mer), trouver la fréquence où personne ne parle (F.epi_ecoute), partir.
   Musée : le courrier (F.epi_lu), les quatre rayons de la vitrine (F.epi_vu), éteindre le soleil (F.epi_nuit), fermer la caisse, et un coup de téléphone. */
POSES.tient = POSES.reach; GESTES.tient = GESTEST.tient = 'donne'; MAIN0.tient = MAIN0.donne;   // un objet gardé dans la paume, sans que le bras retombe pendant la réplique
const epiFin = () => F.fin || 'silence', epiPar = o => o[epiFin()];
CH[19] = {
  titre: `Le silence d'après`, lieu: `Une plage, au pied de l'Etna`, ville: 'Etna', date: `18 juillet 1939, à l'aube`, image: 'cine_19b', debut: 'epi_plage', entree: 'def', garde: [],
  but: () => G.s.room === 'epi_musee' ? epiTunis() ? `Lire la lettre de Leïla, postée à Tunis.` : !F.epi_lu ? `Lire le courrier de l'été.` : !F.epi_vu ? `Regarder ce que nous avons rapporté.` : !F.epi_nuit ? `Éteindre le soleil.` : `Fermer la caisse.` : F.epi_ecoute ? `Dire au revoir, et prendre le chemin du village.` : F.epi_pile ? `Retrouver la fréquence que Kessler se réservait.` : `Faire marcher le poste du bateau.`,
  resume: 'Au matin, l’orgue de l’Etna s’est tu. Sur la plage, Leïla veut encore écouter la radio. Le poste du bateau n’a plus de pile.',
  acquis: {},
  async intro() {
    if (!F.fin) F.fin = 'silence';
    if (epiFin() === 'silence') lose('disque');
    else if (!has('disque')) give('disque', 1);
    if (epiFin() === 'preuves') lose('cloche');
    else if (!has('cloche')) give('cloche', 1);
    music('epilogue'); await go('epi_plage', 'def');
  },
};

/* ---------- objets ---------- */
I('epi_seau', 'le seau de zinc', { look: `Un seau de pêcheur, cabossé, en zinc. Il a contenu des poulpes. Il s'en souvient.`, use: `Je le porte à l'épaule. Il me va moins bien que le fouet.` });
I('epi_mer', `le seau d'eau de mer`, { look: `De l'eau, du sel, du zinc autour. Il manque un second métal, et la patience d'un Italien.`, use: `Me laver la figure ? J'ai peur de ce qu'il y a dessous.`, pensee: { use: 'Me rincer le visage', look: `Regarder l'eau dans le seau` } });
I('epi_cuirasse', `la cuirasse de Roland`, { look: `Du cuivre battu à la main, avec un soleil au milieu. Elle a reçu quatre mille coups d'épée. Tous exprès.`, use: `Taille douze ans. Je rentre le ventre. Non.`, pensee: { use: 'Essayer la cuirasse', look: `Regarder la cuirasse de cuivre` } });
I('epi_platre', 'le moulage', { look: `Un plat de bronze du cinquième siècle, avec douze alvéoles. En plâtre. Peint par le monsieur qui a fait la mer. Il a ajouté une fêlure, « pour le naturel ».`, use: `Je tape dessus avec l'ongle. Ça fait « poc ». Le vrai faisait autre chose.`, pensee: { use: 'Tapoter le moulage', look: 'Regarder le moulage de près' } });
X('epi_cuirasse', 'epi_mer', () => epiPile());
X('epi_cuirasse', 'epi_seau', () => D(`Un seau de zinc, une cuirasse de cuivre, et rien entre les deux. C'est un mariage de raison. Il leur faut de l'eau salée.`));

/* ---------- objectifs ---------- */
OBJ(19, 'poste', 'Faire marcher le poste', () => F.epi_poste, () => F.epi_pile, [`La pile est morte. Leïla se contenterait d'un tout petit peu de courant.`, `Deux métaux différents, et de l'eau salée entre les deux. Il y a du zinc sur le sable, de l'eau plus qu'il n'en faut, et du cuivre sur le dos d'un chevalier.`, INDICE(() => `Prends le seau, remplis-le dans la mer. Parle à Nino pour emprunter la cuirasse de Roland${F.cale === 'cylindres' && !F.opr_excuse && !F.epi_excuse ? ` : il attend des excuses, et des vraies` : ''}. Mets la cuirasse dans le seau plein.`)]);
OBJ(19, 'rien', `Trouver le silence`, () => F.epi_pile, () => F.epi_ecoute, [`Tout le monde parle, ce matin. Cherche la place vide.`, `Cherche après le bulletin anglais, dans le haut de la bande.`, `Place l'aiguille sur la graduation 90, au-delà de Daventry, puis confirme.`]);
OBJ(19, 'partir', 'Partir', () => F.epi_ecoute, () => F.epi_parti, [`Il y a des gens à saluer.`, `Vale et Nino sont encore là. Après, ce sera plus long.`, `Prends le chemin du village, au fond de la plage.`]);
OBJ(19, 'courrier', 'Lire le courrier', () => G.s.seen['room:epi_musee'], () => F.epi_lu, [`Tout l'été est arrivé par la poste.`, `La pile de lettres est sur le banc, sous la fenêtre de droite.`, `Lis quatre envois, puis ouvre la lettre de Tunis qui apparaît en tête de liste.`]);
OBJ(19, 'vitrine', 'Regarder la vitrine', () => G.s.seen['room:epi_musee'], () => F.epi_vu, [`Marcus a rangé tout ce que j'ai rapporté.`, `La grande vitrine du milieu a quatre rayons.`, `Regarde un des quatre rayons de la grande vitrine. Tu peux aussi l'ouvrir, pour voir chaque objet de près.`]);
OBJ(19, 'nuit', 'Fermer la caisse', () => F.epi_lu && F.epi_vu, () => F.epi_nuit && F.epi_caisse, [`On ne range pas un secret en plein soleil.`, `Le soleil du musée est un projecteur, derrière la fenêtre.`, `Sers-toi de la grande fenêtre pour éteindre le soleil. Ensuite, sers-toi de la caisse.`]);

/* ================= LA PLAGE ================= */
R('epi_plage', {
  ch: 19, name: 'La plage, au lever du jour', bg: 'bg_epi_plage', amb: 'plage', music: 'epilogue', sc: [730, 215, 1000, 430], fx: [['glow', 710, 465, 190, 'rgb(255,190,110)']],
  walk: [[345, 795], [640, 770], [700, 715], [1300, 700], [1900, 700], [2040, 722], [2080, 738], [2735, 742], [2700, 795], [2550, 835], [2470, 930], [2330, 955], [2260, 1000], [2195, 1045], [570, 1045], [540, 995], [470, 945], [420, 895], [330, 860]],
  obs: [pave(110, 690, 655, 768), pave(700, 790, 860, 812), { p: pave(1330, 735, 1510, 752), si: () => F.etn_cloche }, { p: pave(1502, 786, 1630, 808), si: () => F.etn_cloche }],
  fg: [{ z: 2000, p: [[0, 770], [70, 775], [130, 805], [175, 835], [230, 805], [280, 815], [320, 860], [300, 900], [370, 915], [420, 905], [470, 955], [540, 1020], [560, 1080], [0, 1080]] }, { z: 2000, p: [[2200, 1080], [2260, 1012], [2330, 962], [2480, 952], [2520, 900], [2540, 830], [2700, 800], [2745, 745], [2745, 640], [2858, 560], [2858, 1080]] }],
  /* le sable mouillé change de ton d'un coup vers x = 935 : on y arrive en fondu */
  sol(c) { c.save(); c.globalCompositeOperation = 'multiply'; for (let y = 684; y < 868; y += 4) { const k = .145 * lisse(684, 712, y) * (1 - .7 * lisse(745, 782, y)) * (1 - lisse(835, 866, y)); if (k < .004) continue; const g = c.createLinearGradient(655, 0, 943, 0), v = q => Math.round(255 * (1 - k * q)); g.addColorStop(0, '#fff'); g.addColorStop(.94, `rgb(${v(1)},${v(1)},${v(.6)})`); g.addColorStop(1, '#fff'); c.fillStyle = g; c.fillRect(655, y, 288, 4); } c.restore(); },
  entry: { def: [1000, 880, 'l'] },
  first: () => epiMatin(),
  actors: {
    lei: { c: 'LEI', x: 610, y: 838, talk: () => epiLeila(), look: tour(`Elle a du sel dans les cheveux et une tache de cambouis sur la joue. Elle surveille un poste mort, les poings sur les hanches. Je ne l'ai jamais vue aussi tranquille.`, `Elle regarde le large. De temps en temps, elle penche la tête, par habitude, comme si quelqu'un allait lui parler.`), pensee: 'Parler à Leïla > Reparler à Leïla|Regarder Leïla', on: { epi_mer: () => epiMetal(), epi_cuirasse: () => epiMetal(), epi_seau: `LEI: Du zinc. Ça m'intéresse. Mais il faut qu'il ait à boire. De l'eau salée.`, cloche: `LEI: Garde-la bien fermée. Je l'aime beaucoup. De loin.`, disque: `LEI: Tu l'as porté tout le long de l'escalier. Il ne dit plus rien, et tu le tiens encore comme s'il dormait.`, '*': `LEI: Non, ça, ça ne fait pas de courant.` } },
    val: { c: 'VAL', x: 1290, y: 800, manies: [], talk: () => epiVale(), look: () => D(epiPar({ preuves: `Il est debout, sa sacoche à la main, à côté d'un carabinier. On dirait deux voyageurs qui attendent le même autocar.`, silence: `Il regarde la mer. Sa sacoche est vide, et il ne la pose pas.`, rose: `Il a encore la paume ouverte. Il ne pleut plus depuis dix minutes. Il attend, par politesse.` })), pensee: 'Parler à Vale > Reparler à Vale|Regarder Vale', on: { cloche: `VAL: Non, Jones. Elle est très bien où elle est. Avec quelqu'un qui n'a rien à lui demander.`, disque: () => D(epiPar({ preuves: `VAL: Il a été très clair. Je n'aurais pas dit mieux. J'ai même dit pire.`, silence: `Je n'ai plus de disque.`, rose: `VAL: Vous pouvez l'exposer. Dites qu'on ne sait pas à quoi il servait. C'est vrai, au fond.` })), '*': `VAL: C'est gentil, Jones. Mais je voyage léger.` } },
    car: { c: 'CAR', x: 1420, y: 806, flip: true, manies: [], if: () => epiFin() === 'preuves', talk: tour(`CAR: Il s'est rendu, monsieur. À la radio. C'est la première fois qu'on m'arrête quelqu'un d'aussi loin.
Vous n'êtes pas pressé ?
CAR: On m'a dit : « sans se presser ». C'était dans la déclaration. Je respecte la déclaration.`, `CAR: Il m'a demandé d'écouter ma propre voix, dans le poste. J'ai une très vilaine voix. Je suis content de le savoir.
VAL: Elle est très bien, brigadier. Elle est à vous.`), look: `Le brigadier Cannavò. Il a mis ses gants blancs. Il en a proposé un à Vale, pour la fraîcheur.`, pensee: 'Parler au brigadier' },
    nin: { c: 'NIN', x: 2010, y: 795, flip: true, talk: () => epiNino(), look: tour(`Nino visse des chevaliers sur des tringles. Il a monté son théâtre ici cette nuit, tout seul. Il dit qu'après une nuit pareille les gens auront besoin de quelque chose de vraiment faux.`, `Il parle à Roland pendant qu'il lui remet le bras. Roland ne répond pas. C'est ce qu'on lui demande.`), pensee: 'Parler à Nino > Reparler à Nino|Regarder Nino travailler', on: { epi_mer: `NIN: Pas près de Roland, dottore. Il rouille au moral.`, '*': `NIN: Ça ne tient pas sur une tringle.` } },
  },
  props: {
    radio: { img: 'pr_epi_radio', x: 778, y: 812, h: 132, n: 'le poste du bateau', at: [860, 850, 'l'], look: () => D(F.epi_pile ? F.epi_ecoute ? `Il est allumé. Il ne dit rien. Je n'ai jamais vu un poste avoir l'air aussi content.` : `Un seau, une cuirasse, deux fils. Une petite lampe orange, faible comme un ver luisant. Il marche.` : `*set epi_poste
Un poste de pêcheur, sur une caisse à poissons. Une seule lampe, des écouteurs réparés avec du fil à filet. Deux fils pendent dans son dos.
LEI: La pile est morte. À vingt-trois heures cinquante-sept, comme les montres.`), use: () => epiRadio(), on: { epi_mer: () => epiMetal(), epi_seau: () => D(`*set epi_poste\nLEI: Un seau vide, c'est un tambour. Avec de l'eau de mer dedans, c'est déjà la moitié d'une pile.`), epi_cuirasse: () => epiMetal(), cloche: `Je crois qu'il en a assez entendu.`, '*': `Ce n'est pas ça qui lui manque.` }, pensee: { use: () => F.epi_pile ? 'Tourner le bouton du poste' : 'Allumer le poste', look: 'Examiner le poste' } },
    seau: { img: 'pr_epi_seau', x: 1080, y: 772, h: 64, n: 'le seau', if: () => !has('epi_seau') && !has('epi_mer') && !F.epi_pile, at: [1080, 810, 'b'], geste: 'crouch', look: `Un seau de pêcheur, oublié par la marée, ou par le pêcheur. En zinc.`, take: () => { give('epi_seau'); return D(`*pose crouch\nJ'emprunte un seau. Je le note. Depuis Alexandrie, je note.`); }, pensee: { take: 'Ramasser le seau', look: 'Regarder le seau' } },
    fils: { img: 'pr_epi_fils', x: 855.3, y: 801.7, h: 33.7, z: 829, ombre: 0, if: () => F.epi_pile },
    pile: { img: 'pr_epi_pile', x: 895, y: 830, h: 83.9, n: 'la pile de Leïla', if: () => F.epi_pile, at: [930, 865, 'l'], look: `Du zinc, du sel, et le plastron d'un paladin. Un volt et quelque chose. L'homme qui a inventé ça l'a fait avec des pièces de monnaie et du carton mouillé. Napoléon l'a nommé comte.` },
    enfants: { img: 'pr_epi_enfants', x: 1420, y: 752, h: 88, n: 'les enfants', if: () => F.etn_cloche, at: [1420, 800, 'b'], look: `Trois enfants du village. Ils regardent le volcan. Ils attendent qu'il recommence.`, pensee: 'Regarder les enfants' },
    grandmere: { img: 'pr_epi_grandmere', x: 1566, y: 808, h: 168, n: 'la grand-mère', if: () => F.etn_cloche, at: [1440, 850, 'r'], look: `La grand-mère du village. Elle tricote, et elle surveille son fauteuil.`, pensee: 'Regarder la grand-mère' },
    meubles: { img: 'pr_epi_meubles', x: 1690, y: 780, h: 215, n: 'les meubles du village', if: () => F.etn_cloche, at: [1690, 830, 'b'], look: tour(`Des matelas, une pendule, un fauteuil avec un tricot dessus. Le village a dormi sur la plage. À cause de ma cloche.
*wait 300
Ils ont trouvé ça très réussi. Ils pensent recommencer l'année prochaine.`, `La pendule est arrêtée à onze heures cinquante-sept. La grand-mère a dit qu'elle avait bien raison.`), take: `Une grand-mère m'a prévenu hier : la première personne qui touche au fauteuil remonte le fauteuil.`, pensee: { take: `S'asseoir dans le fauteuil`, look: 'Regarder les meubles sur le sable' } },
  },
  hs: {
    barque: { n: 'la barque', p: [[95, 595], [400, 560], [600, 520], [650, 480], [665, 560], [570, 760], [400, 750], [130, 705]], at: [560, 830, 'b'], look: tour(`Bleue, blanche, rouge. Elle avait un œil peint de chaque côté de la proue, pour voir où elle allait. Le sel les a effacés. Elle y va de mémoire.`, `Son nom est peint à l'arrière : « Pazienza ». Quelqu'un a ajouté dessous, à la craie : « et encore ».`), use: `Partir en mer ? Le passeur a dit que c'était la dernière fois. Il l'a dit onze fois. Je préfère ne pas vérifier.`, pensee: { use: 'Pousser la barque', look: 'Regarder la barque' } },
    cabine: { n: 'la cabine', r: [180, 455, 215, 145], at: [470, 835, 'l'], look: `Une boussole, une image de sainte Agathe, et un calendrier de 1937. Le patron ne l'a pas changé. Il dit que 1937 lui convenait.` },
    mer: { n: 'la mer', p: [[660, 510], [1130, 505], [1600, 565], [1560, 640], [1000, 690], [670, 690]], at: [1000, 730, 'b'], look: tour(`Deux flottes devaient se rentrer dedans, cette nuit, quelque part là-derrière. Elles ont mouillé à l'heure prévue. Un amiral a écrit dans son journal de bord : « Rien à signaler. »
*wait 400
C'est la plus belle phrase que je connaisse.`, `Elle fait toujours le même bruit. Personne ne l'a jamais accusée d'être un enregistrement.`), use: `*pose crouch\n*sfx eau\nJe mets les mains dedans. Elle est tiède. C'est bête, mais je lui dis bonjour.`, on: { epi_seau: () => { lose('epi_seau'); give('epi_mer'); return D(`*pose crouch\n*sfx eau\nUn seau d'Ionienne. Je garde le crabe, il a l'air au courant de quelque chose.\n*wait 400\nNon. Je relâche le crabe.`); }, epi_mer: `Il est plein. La mer aussi.`, epi_cuirasse: `Roland, dans la mer ? Il coulerait en criant. Il lui faut un récipient.`, disque: `Le rendre à la mer ? J'y ai pensé dans l'escalier. Elle le rapporterait. Elle rapporte tout, il suffit d'attendre.`, cloche: `Non. J'ai promis de la rapporter. Enfin, je l'ai pensé très fort.` }, pensee: { use: `Mettre les mains dans l'eau`, look: 'Regarder le large' } },
    soleil: { n: 'le soleil', p: [[640, 500], [650, 430], [710, 400], [770, 430], [780, 500]], look: tour(`Il est à l'heure. Lui, on ne peut pas l'imiter. Quelqu'un essaiera.`, `Une journée neuve. Il y a dedans des gens qui avaient payé pour une autre.`) },
    etna: { n: `l'Etna`, p: [[1450, 260], [1700, 160], [1790, 140], [1860, 140], [2070, 230], [2060, 330], [1900, 300], [1560, 340]], look: tour(`Elle fume, tout doucement, avec un peu de neige sur les épaules. En juillet. On jurerait qu'elle n'a rien dit de la nuit.`, `Onorina a mis du linge à sécher là-haut. Je ne le vois pas. Je sais qu'il y est.`) },
    village: { n: 'le village', p: [[1490, 520], [1510, 420], [1720, 350], [1820, 270], [1850, 340], [2000, 320], [2070, 330], [2060, 400], [1850, 460], [1640, 520]], at: [1960, 730, 'b'], look: () => D(F.etn_cloche ? `Le village est vide. Ils sont tous sur la plage, avec leurs matelas. C'est ma faute. Ils m'ont offert du café.` : `Les volets s'ouvrent l'un après l'autre. Une radio s'allume. On entend une réclame pour du savon. Je n'ai jamais été aussi content d'entendre une réclame pour du savon.`), exit: () => epiPartir(), pensee: 'Prendre le chemin du village|Regarder le village' },
    rochers: { n: 'les rochers', p: [[1590, 610], [1660, 560], [1780, 555], [1880, 580], [2040, 600], [2040, 625], [1620, 625]], at: [1800, 730, 'b'], look: `Un cyclope les a jetés sur Ulysse, qui partait en se moquant de lui. Il a visé à la voix. Il avait perdu son œil, et il avait encore confiance dans ses oreilles.
*wait 300
On ne raconte jamais l'histoire dans ce sens-là.` },
    olivier: { n: `l'olivier`, p: [[0, 60], [130, 160], [300, 60], [240, 220], [170, 330], [130, 500], [120, 700], [0, 760]], look: `Huit cents ans. Il a vu passer les Normands, les Espagnols, Garibaldi et un cirque. Il penche vers la mer. Il écoute, lui aussi.` },
    figuier: { n: 'le figuier de Barbarie', p: [[20, 1000], [40, 820], [110, 830], [230, 800], [320, 870], [260, 960], [150, 1010]], at: [420, 940, 'l'], look: () => D(F.etn_mule ? `Il est en fleur. La dernière fois que j'en ai touché un, c'était pour séduire une mule.` : `Il est en fleur. Je le félicite de loin.`), take: () => D(F.etn_mule ? `J'ai encore des épines d'hier. Je garde un bon souvenir de la mule, pas du figuier.` : `Des épines si fines qu'on ne les voit pas. J'ai eu assez de surprises pour cette semaine.`) },
    theatre: { n: 'le théâtre de Nino', p: [[2100, 700], [2095, 300], [2130, 220], [2350, 130], [2620, 210], [2690, 270], [2690, 700]], at: [2300, 790, 'b'], look: tour(`Un soleil en bois doré, un rideau rouge, deux chevaliers peints. L'affiche dit : « Ce soir, la fin du monde. Demain, relâche. »`, `Au dos du décor, au charbon, Nino a noté tout ce que sait faire une marionnette. Donner, prendre, ouvrir, fermer, pousser, tirer, parler, regarder, se servir de.
NIN: Neuf verbes ! Avec ça, on raconte n'importe quoi !
*wait 300
Je me suis senti compris.`), use: `Je passe la tête entre les rideaux. La salle est immense. Elle va jusqu'à la Grèce.`, pensee: { use: 'Passer la tête entre les rideaux', look: 'Admirer le théâtre' } },
    chevaliers: { n: 'les chevaliers peints', p: [[2090, 590], [2090, 340], [2130, 330], [2170, 420], [2170, 595]], at: [2150, 790, 'b'], look: `Roland à gauche, Renaud à droite. Ils se regardent de travers depuis 1920, à cause d'une cousine.` },
    bougainvillier: { n: 'le bougainvillier', p: [[2620, 60], [2560, 0], [2856, 0], [2856, 440], [2790, 280], [2700, 160]], look: `Rose à en être indiscret. C'est la seule chose, sur cette plage, qui ait bien dormi.` },
  },
});
async function epiMatin() {
  await D(`*cam 700
*enquete cheval
*wait 700
*cam 1500
N: Nous étions ${epiFin() === 'preuves' ? 'cinq' : 'quatre'} sur une plage${F.etn_cloche ? ', plus un village entier avec ses matelas' : ''}. Je ne compte pas les chevaliers.
*cam x
*wait 500
LEI: Tu entends ?
Les vagues.
LEI: Oui. Et après ?
*wait 600
Rien.
LEI: Moi non plus.
*wait 400
LEI: C'est ça que je voudrais vérifier. Il y a un poste, dans ce bateau. Viens m'aider.
*set epi_poste
*wait 300
${epiPar({ preuves: `N: Un peu plus loin, Vale parlait avec un brigadier. Ils avaient l'air de chercher lequel des deux emmenait l'autre.`, silence: `N: Un peu plus loin, Vale regardait la mer. Il avait gardé une main dans sa poche. Celle où il n'y avait rien.`, rose: `N: Un peu plus loin, Vale tendait la main à la pluie. Il y avait eu trois gouttes. Il voulait être sûr de n'en manquer aucune.` })}`);
}
const epiLeila = () => tree('epi_lei', [
  { q: 'Que faut-il à ce poste ?', if: () => !F.epi_pile, keep: 1, mute: 1, a: () => D(`*set epi_poste\nLEI: ${has('epi_mer') ? `Tu as le zinc et le sel. Il me manque du cuivre. Du beau, du rouge. ${has('epi_cuirasse') ? 'Et tu en as sous le bras.' : 'Il y a un chevalier, là-bas, qui en porte plus que nous.'}` : has('epi_seau') ? 'Du zinc. Bien. Remplis-le dans la mer, et trouve-moi du cuivre.' : 'Un volt suffira. Plonge deux métaux différents dans l\'eau salée, je te fais une pile.'}`) },
  { q: 'Tu n\'as pas dormi.', a: `LEI: J'ai essayé. Dès que je ferme les yeux, je compte les fréquences. Comme d'autres comptent des moutons. Les miens parlent tous.
*wait 400
Et ce matin ?
LEI: Ce matin, ils se taisent. Alors j'écoute s'ils reviennent. On ne s'endort pas, quand on écoute.` },
  { q: 'Que vas-tu faire, maintenant ?', a: () => D(`LEI: Aller voir ma mère. Lui dire que je n'étais pas à la plage.
Tu es à la plage.
*wait 500
LEI: ... C'est vrai.
*wait 400
LEI: Mince. Elle va croire que je dis toujours la vérité.
*wait 500
LEI: ${epiPar({ preuves: `Et puis je vais écrire comment on fait. Comment on reconnaît une voix fabriquée. Le professeur a donné le cours. Il faut bien que quelqu'un imprime le manuel.`, silence: `Et puis je vais redevenir quelqu'un qui répare les radios des gens. Une par une. Avec un ticket.`, rose: `Et puis je vais refaire des cornets. Des petits. Pour les sourds. L. M., en bas à droite, et cette fois je signerai en entier.` })}`) },
  { q: 'Tu ne me demandes pas si je regrette ?', if: () => epiFin() === 'rose', a: `LEI: J'avais dit que je ne te le demanderais pas.
*wait 500
LEI: Je peux te dire ce que moi, je pense. Il y a des gens qui auraient dû être arrêtés ce matin, et qui prennent un café à Catane. Et il y a un vieux monsieur, là-bas, qui regarde le ciel.
*wait 500
LEI: Je n'arrive pas à être fâchée. J'essaie depuis l'escalier.` },
  { q: 'Tu crois que nous avons bien fait ?', if: () => epiFin() !== 'rose', a: () => D(epiPar({ preuves: `LEI: La moitié des gens pensent que c'était une pièce de théâtre. Un monsieur de Bari a téléphoné pour dire que Kessler jouait faux.
*wait 400
Et l'autre moitié ?
LEI: L'autre moitié a peur. C'est normal, la vérité fait ça aussi. Mais elle, elle a une adresse. On peut y retourner.`, silence: `LEI: On a cassé la plus belle chose que j'aie jamais entendue.
*wait 500
LEI: Je ne sais pas si c'est bien. Je sais que je dormirai mieux que si on l'avait posée dans une vitrine, avec une petite serrure.` })) },
  { q: 'Pour le calque, à Istanbul...', if: () => F.ist_blesse, a: () => D(F.alx_pardon ? `LEI: C'est pardonné. Depuis le phare. Tu as déjà oublié ?
Non. Je vérifiais.
*wait 400
LEI: ... Tu fais des progrès.` : `Je l'avais dans la poche, et je ne te l'ai pas dit. J'ai attendu le bon moment pendant six jours.
*wait 500
LEI: Et là, c'est le bon moment ?
*pose assis_sol
*wait 500
Je ne sais pas. Je suis assis dans le sable, à côté d'une caisse à poissons.
*wait 600
LEI: Alors oui.
*wait 500`) },
  { q: 'Merci, Leïla.', if: () => F.epi_ecoute, a: `LEI: De quoi ?
De tout l'été. Du pont, surtout.
*wait 500
LEI: Le pont, on avait dit qu'on n'en parlait pas.
De quel pont ?
*wait 400
LEI: Voilà.` },
  { q: 'Je reviens.', end: 1, mute: 1 },
]);
const epiVale = () => tree('epi_val', [
  { q: 'Vous auriez pu partir.', if: () => epiFin() === 'preuves', a: `VAL: J'y ai pensé. J'avais même un très bon train. Mais il m'aurait fallu une autre voix, et je n'en ai plus une seule d'avance.
*wait 400
CAR: Il m'a demandé si la cellule était calme. J'ai dit : trop. Il a dit : parfait.` },
  { q: 'Que leur direz-vous ?', if: () => epiFin() === 'preuves', a: `VAL: La vérité. Lentement. J'ai remarqué qu'ils écrivent à la main.
VAL: Et puis je leur apprendrai. À écouter. Il y a toujours un endroit où ça respire mal, Jones. On peut l'entendre. Je l'ai laissé dans chacune. Je crois que je voulais que quelqu'un le trouve.` },
  { q: 'Vous n\'entendez plus rien ?', if: () => epiFin() === 'silence', a: `VAL: Si. La mer. Mais elle parle toute seule, c'est permis.
*wait 600
VAL: Je l'ai cherchée, ce matin, en me réveillant. La phrase. D'habitude, elle est là avant moi. Il n'y avait qu'une mouche.
*wait 500
VAL: J'ai écouté la mouche. Elle était très bien.` },
  { q: 'Où irez-vous ?', if: () => epiFin() === 'silence', a: `VAL: À Stromboli. On m'y doit un petit déjeuner. Donna Carmela m'a dit qu'il y avait un harmonium à l'église, et que personne n'osait le réparer, parce qu'il n'a jamais marché.
VAL: C'est un bon instrument, un instrument qui n'a jamais marché. Il n'a pas de souvenirs.` },
  { q: 'Il ne pleut plus.', if: () => epiFin() === 'rose', a: `VAL: Non. C'était une petite averse. Elle avait dit : « Il va pleuvoir. » Elle n'avait pas dit combien.
*wait 700
VAL: Vous savez, tout le monde a fait parler ce disque de l'avenir. Des rois, des prêtres, monsieur Kessler. Et la seule prédiction qu'il ait jamais faite, c'était la météo. Avec huit ans de retard.` },
  { q: 'Où irez-vous ?', if: () => epiFin() === 'rose', a: `VAL: Je rentre. J'ai dit que je rentrais.
*wait 500
VAL: J'ai une maison, Jones. Avec une chambre que je n'ai pas ouverte. Je crois que les volets sont coincés. Il me faudra une échelle.
LEI: Je vous enverrai un tournevis, professeur.
VAL: Le petit ?
LEI: Le petit.` },
  { q: 'Et Kessler ?', a: `VAL: J'y pense aussi. Ça m'ennuie de penser à lui, mais quelqu'un doit le faire.
*wait 500
VAL: Il a répondu, vous comprenez. Tout le monde voudrait répondre. Il fallait seulement attendre que la question soit pour soi.` },
  { q: 'Vous avez mangé, professeur ?', a: `*wait 700
VAL: Non.
*wait 400
VAL: Vous savez que c'est elle qui me demandait ça ? Leïla. Tous les dimanches.
Je sais. Je lui rends service.
*sfx papier
VAL: Une olive. Merci. Je la garde pour onze heures.` },
  { q: 'Au revoir, professeur.', end: 1, a: `VAL: Au revoir, Jones.
*wait 400
VAL: Vous l'avez dit en descendant, à la fin. C'est très bien. Les gens qui se revoient le disent en montant. C'est une chose que je n'ai jamais réussi à imiter.` },
]);
const epiNino = () => tree('epi_nin', [
  { q: 'Il me faudrait un peu de cuivre.', if: () => F.epi_poste && !has('epi_cuirasse') && !F.epi_pile, keep: 1, a: () => epiCuivre() },
  { q: 'Que jouez-vous, ce soir ?', a: `NIN: « La Treizième Heure, ou le Marchand de tonnerre » ! Je l'ai écrite cette nuit, en clouant le rideau.
Et comment ça finit ?
NIN: Le méchant s'excuse.
*wait 400
NIN: Je sais, dottore. Personne n'y croira. Mais les petits, ils aiment bien.` },
  { q: 'Votre frère chante toujours ?', a: () => D(voie('equipe') ? `NIN: Depuis minuit moins trois ! Personne n'a osé lui dire que c'était fini ! À Palerme, ils ont fermé les fenêtres.` : `NIN: Ce matin, il a chanté juste. Une note. Il a eu tellement peur qu'il s'est recouché.`) },
  { q: 'Roland n\'a plus de moustache.', if: () => connait('moustache_roland'), a: `NIN: On la lui a volée ! À Palerme ! Vous vous rendez compte ? Une moustache de 1874 !
*wait 500
C'est... affreux.
NIN: Qui peut faire une chose pareille ?
*wait 400
LEI: Un collectionneur, sûrement.
Elle l'a dit de très loin. Elle a une excellente oreille, elle aussi.` },
  { q: 'Roland a une tête neuve ?', if: () => F.bobine === 'paladin', a: `NIN: L'autre avait trop de choses en tête. Mon oncle ne l'a pas vendue. Cent lires ! Je vais lui trouver une place au calme.
Loin ?
NIN: Très loin. Avec des timbres.` },
  { q: 'Bonne représentation.', end: 1, a: `NIN: Ne dites pas ça ! Dites « des coups de bâton » !` },
]);
async function epiCuivre() {
  if (F.cale === 'cylindres' && !F.opr_excuse && !F.epi_excuse) {
    await D(`NIN: Du cuivre.
*wait 500
NIN: La musique d'abord, hein, dottore ? Encore une fois.
*wait 600
Il n'a pas levé les yeux. Au large de Tunis, en juin, j'ai choisi une caisse, et je l'ai laissé dans une cale avec une chaîne au pied. Il a eu le temps d'y réfléchir. Moi aussi.`);
    const i = await choose([`« J'avais besoin de ces cylindres. »`, `« Je vous achète la cuirasse. »`, `« Je vous ai laissé là-dedans. J'ai eu tort. »`]);
    if (i === 0) return D(`NIN: Oui. Je sais. Vous me l'avez déjà dit, ce jour-là. Vous l'avez dit à la caisse.`);
    if (i === 1) return D(`NIN: Roland n'est pas à vendre. Il a déjà été dans une vente. Il n'aime pas ça.`);
    F.epi_excuse = 1; await D(`*wait 900
NIN: Répétez.
J'ai eu tort.
*wait 600
NIN: Encore une fois. Pour Turi. Il ne me croira pas.
J'ai eu tort, Turi.
*wait 500
Il a revissé une épée. Il a pris son temps. Il l'a revissée deux fois.
NIN: Bon. Ça, au moins, c'était dit par quelqu'un.
*pts epi_excuse 10`);
  }
  give('epi_cuirasse'); await D(`NIN: ${F.epi_excuse ? 'Prenez Roland. Son plastron.' : 'Pour vous, dottore ? Le plastron de Roland !'} Du cuivre de Messine, battu par mon grand-père. Il entre en scène à neuf heures.
Vous l'aurez à huit.
NIN: Et sans bosse ! Enfin, sans nouvelle bosse. Les autres, il les a gagnées.`);
}
function epiMetal() {
  F.epi_poste = 1; if (F.epi_pile) return D(`Il marche. On ne touche plus à rien.`); if (has('epi_mer') && has('epi_cuirasse')) return epiPile();
  return D(has('epi_mer') ? `LEI: Zinc et eau salée. C'est une soupe. Il me faut un second métal. Du cuivre.` : has('epi_seau') ? `LEI: Le cuivre, oui. Et le seau, c'est du zinc. Il ne manque que de l'eau salée. Elle est juste derrière toi.` : `LEI: Du cuivre. Très beau. Tout seul, il ne fera rien. Il lui faut du zinc, et de l'eau de mer entre les deux.`);
}
async function epiPile() {
  F.epi_pile = 1; lose('epi_mer', 'epi_cuirasse'); gagne('epi_pile', 15); await D(`*pose crouch
Le plastron entre dans l'eau, avec un petit soupir. Des bulles montent le long du soleil.
LEI: Un fil sur Roland. Un fil sur le seau. Ne bouge plus.
*sfx etincelle
*wait 400
LEI: Un volt. Un tout petit volt.
Ça suffit ?
LEI: Pour écouter Rome, non. Pour ce que je cherche, oui.
*wait 300
*sfx radio
LEI: Assieds-toi. Tu te souviens de la fréquence que Kessler se réservait, tout en haut de la bande ? Écoute.
*pose assis_sol
*wait 1400`);
}
async function epiRadio() {
  F.epi_poste = 1; if (!F.epi_pile) return D(`*sfx declic\nRien.\nLEI: C'est le mauvais rien. Celui-là, c'est la pile.\n*wait 300\nLEI: Trouve-moi du zinc, du cuivre et de l'eau salée. Je m'occupe du reste.`);
  if (F.epi_ecoute) return D(`Je l'ai laissé où il était. On ne déplace pas ce genre de choses.`);
  G.hero.pose = 'assis_sol'; const ok = await essai('radio', { titre: 'La place vide', aide: `Retrouvez la fréquence de Kessler en haut de la bande, au-delà de Daventry.`, depart: 14, cible: 5, non: `LEI: Non, là, il y a quelqu'un. Laisse-le tranquille.`, entreStations: 'Entre deux fréquences. Cherchez au-delà de Daventry.', bouton: `S'arrêter ici`, stations: [
    { f: 22, nom: 'Radio-Rome', texte: 'Un, deux, un, deux. La gymnastique du matin. Le monsieur a passé une excellente nuit.' },
    { f: 36, nom: 'Radio-Marseille', texte: 'La criée. Le rouget est en hausse. Aucun navire n\'est signalé perdu.' },
    { f: 49, nom: 'Tunis', texte: 'Quelqu\'un accorde un oud. Derrière lui, un vrai coq, qui n\'a pas été invité.' },
    { f: 60, nom: 'Entre deux', texte: 'Huit personnes se disent bonne nuit. Aucune ne raccroche.' },
    { f: 74, nom: 'Daventry', texte: 'Le bulletin météorologique, pour les bateaux. Vent faible. Visibilité bonne. Répété deux fois.' },
    { f: 90, nom: '', texte: 'La treizième fréquence. Aucune voix. Rien que le souffle régulier du poste.' }] });
  if (!ok) return D(`LEI: Passe le bulletin anglais. Encore un peu vers la droite.`);
  F.epi_ecoute = 1; gagne('epi_ecoute', 20); music('emotion');
  await art('cine_19b', `*wait 900
LEI: Là.
*wait 1500
N: Nous avons écouté.
*wait 1200
LEI: La treizième. Il l'avait gardée pour lui tout seul.
Et maintenant ?
LEI: Maintenant, c'est libre.
*wait 1200
N: Il y a plusieurs sortes de silence. J'en ai connu dans des tombes, qui voulaient dire « sortez ». J'en ai connu dans des amphithéâtres, qui voulaient dire « on n'a pas lu le livre ». Celui-là ne voulait rien dire. Il se reposait.
*wait 900
LEI: Quand j'étais petite, je croyais que la radio était vide, la nuit. Que les gens rentraient chez eux, et qu'ils éteignaient en partant.
*wait 700
LEI: Ma mère disait que non. Elle disait qu'il restait toujours quelqu'un pour garder la place.
*wait 1000
Leïla ?
LEI: Mmh.
Ça ne va pas durer.
LEI: Non.
*wait 600
LEI: L'été, peut-être.
*wait 1200`);
  await D(`*noir
N: Elle a posé la tête contre le poste. J'ai enlevé mon chapeau, je ne sais plus pourquoi. Au loin, un pêcheur a crié quelque chose à un autre, et l'autre lui a répondu. C'étaient deux voix ordinaires. Elles venaient de deux bouches.
*pose assis_sol
*wait 500
*jour
*wait 900
N: Nous ne nous sommes pas levés tout de suite.
*wait 1200`);
  music('epilogue');
}
async function epiPartir() {
  if (!F.epi_ecoute) return D(F.epi_poste ? `LEI: Tu t'en vas ?\nJe regardais.\nLEI: Aide-moi d'abord avec ce poste. Après, on ira prendre un café. Un vrai, avec des gens.` : `Pas tout de suite. Rien ne presse. Je me répète cette phrase, elle est neuve.`);
  const i = await choose([`Prendre le chemin du village.`, `Rester encore un peu.`]); if (i) return D(`Encore un peu. Le café attendra. Pour une fois, tout attendra.`);
  F.epi_parti = 1; await D(`*wait 300
LEI: Indy ? Tu as une dent contre les adieux ?
J'en ai fait un, une fois. J'ai manqué le train.
*wait 400
LEI: Alors à dimanche.
*wait 500
N: Elle l'a dit comme quelqu'un qui a l'intention de vérifier.
*sfx pas
*wait 700
N: Nous sommes montés par le chemin du village. Derrière nous, le poste était resté allumé. Il a écouté la mer toute la journée, je crois, jusqu'à ce que Nino vienne reprendre sa cuirasse.
*wait 900
N: C'était un bel été. Il a duré encore quarante-cinq jours.`);
  music('mystere'); await card('Soixante-douze jours plus tard', 'Le musée de Marcus', 4200, 'Princeton, New Jersey. 28 septembre 1939, le soir.');
  await enquete('soleil');
  await insertRecit('journal', 'Une coupure dans le courrier', 'Princeton · 28 septembre 1939', 'bg_epi_musee', [], `*sfx papier
N: Dans la première enveloppe, un journal du premier septembre. La guerre.
*wait 1300`);
  await go('epi_musee', 'def');
}

/* ================= LE MUSÉE ================= */
const EPIGROUPES = [{ n: `Lisbonne, Paris`, de: 0, a: 3, s: 'coq' }, { n: 'Tunis, Palerme', de: 4, a: 8, s: 'galere' }, { n: `Les îles et l'Orient`, de: 9, a: 13, s: 'ibis' }, { n: `La Sicile d'en bas`, de: 14, a: 18, s: 'montagne' }];
const epiRel = i => Object.values(RELIQUES).filter(r => r.ch >= EPIGROUPES[i].de && r.ch <= EPIGROUPES[i].a).sort((a, b) => a.ch - b.ch), epiLa = id => trouvees().includes(id);
/* un mot sur chaque relique rapportée */
const EPIMOT = {
  jeton_tram: `MAR: Un jeton de tramway. Tu l'as payé ?\nLe receveur me l'a donné. Il a dit que j'en avais plus besoin que lui.`,
  azulejo: `MAR: Il a survécu au tremblement de terre de 1755.\nEt quelqu'un l'a recollé, très patiemment. On voit encore son pouce, dans la colle.`,
  enseigne: `MAR: Un petit saint de plomb. Il fallait le jeter dans la Seine en rentrant de voyage.\nJe ne suis pas encore rentré, à l'époque.`,
  deburau: `MAR: J'ai écouté le disque du mime. Trois fois. C'est son meilleur rôle.`,
  lot58: `MAR: Et sous le drap ?\nPersonne ne sait.\nMAR: On pourrait soulever.\n*wait 400\nMarcus. C'est la seule pièce de ce musée qui ne nous ait jamais menti.`,
  suie: `MAR: Une voix de 1860, dessinée sur de la suie. Et personne ne sait la lire ?\nPas encore. Laisse-la dans le noir. Quelqu'un finira bien par trouver comment on écoute un dessin.`,
  aiguille_gare: `MAR: Tu as rapporté l'heure de la gare de Lyon.\nSeulement la petite aiguille. La grande a refusé de me suivre.`,
  air_paris: `MAR: De l'air de Paris. Juin 1939.\n*wait 500\nNe l'ouvre jamais.`,
  sicle_tanit: `MAR: Une monnaie de Carthage, dans un état superbe.\nElle travaillait. Elle pesait du safran. Ça conserve.`,
  exvoto_bac: `MAR: « Merci. 1919. » C'est tout ce qui reste du bateau ?\nIl reste cent douze personnes. Le bateau, c'était l'emballage.`,
  carreau_qallaline: `MAR: Un très beau chat.\nC'est un lion.\n*wait 300\nMAR: Il le sait ?`,
  sifflet_oiseau: `MAR: J'ai soufflé dedans. Un merle est entré par la verrière. Il est toujours là, quelque part au-dessus des Étrusques.`,
  tampon_bourbon: `MAR: J'ai tamponné toutes mes factures avec. « Royaume des Deux-Siciles ». Le fournisseur de cire a accepté.`,
  menu_massimo: `MAR: Un menu de 1897. Et au dos, onze danses avec le même monsieur.\nJ'ai cherché son nom dans le registre des mariages.\n*wait 400\nMAR: Et ?\nElle en a épousé un autre. C'est lui qui a gardé le menu.`,
  carte_sibylle: `MAR: « Vous cherchez loin ce que vous avez déjà dans la poche. »\n*wait 300\nC'étaient mes lunettes.`,
  moustache_roland: `MAR: Et ceci ? On dirait une moustache.\nC'est une moustache.\nMAR: Elle n'appartient à personne ?\n*wait 500\nPas que je sache.`,
  de_prince: `MAR: Un dé qui tombe toujours sur le six. J'ai joué contre le conservateur du Metropolitan. Nous avons un Tiepolo jusqu'à Noël.`,
  dent_dragon: `MAR: La dent de dragon est une dent de cachalot. J'ai mis les deux sur la notice. Les enfants ne lisent que la première.`,
  hamecon_sel: `MAR: Attention, il pique encore.\nJe sais. Il a gardé un morceau de mon pouce, comme échantillon.`,
  medaille_rais: `MAR: Un saint Antoine pour attraper des thons. Il ne s'occupait pas des objets perdus ?\nIl faut croire que les thons l'étaient.`,
  perle_mozia: `MAR: Quel regard ! Elle me suit dans toute la pièce.\nElle surveillait une ville entière. Tu l'ennuies un peu.`,
  appeau_mozia: `MAR: Un appeau à sarcelles. Un homme cherchait des canards, et il a trouvé des Phéniciens.\nLe contraire arrive aussi. On n'en fait pas de musée.`,
  jeton_ist: `MAR: Bon pour une traversée du Bosphore.\nAller simple. Je l'ai gardé pour un jour où je serai fatigué.`,
  aiguille_ist: `MAR: Elle marquait douze heures au coucher du soleil.\nTous les soirs, la journée finissait à l'heure. Nous avons corrigé ça.`,
  chat_alx: `MAR: Le chat est faux, je suppose ?\nEntièrement. Mais lis ce qu'il y a dedans. Un journal de Manchester de 1898. Personne n'avait gardé ce numéro, sauf le chat.`,
  tesson_alx: `MAR: Un élève puni. « Je n'effacerai plus le nom des autres. » Dix fois.\nNeuf. Regarde bien la dernière.`,
  oreille: `MAR: Une oreille en argent. Pour guérir la sienne ?\nOu pour que le saint écoute mieux. J'ai pensé à la porter, certains jours.`,
  obsidienne: `MAR: Six mille ans, et elle coupe encore. Je m'en suis servi pour ton courrier. Celui que la censure avait oublié.`,
  tari: `MAR: Une croix d'un côté, de l'arabe de l'autre. Un roi normand. On devait être bien, à sa table.\nOn y parlait trois langues. On se disputait dans une quatrième.`,
  gantelet: `MAR: La main de Roland. Sans l'épée.\nUn enfant de Taormine a l'épée. Il s'en sert. Nous avons la partie la moins utile.`,
  ter_sifflet: `MAR: Celui-ci est enroué.\n*wait 400\nUn gamin l'a caché au fond d'une soufrière, en 1880. Il soufflait dedans quand le contremaître remontait. C'était sa journée à lui, ça, dix secondes.\n*wait 500\nMAR: Je le mets devant.`,
  ter_drachme: `MAR: Un aigle et un crabe.\nL'un regarde ailleurs, l'autre part de côté. Je pensais l'envoyer au ministère.`,
  vil_elephant: `MAR: Un éléphant de lave. Un magicien se promenait dessus et payait en or. Le lendemain, l'or redevenait caillou.\nIl avait des clients très bien. Ils ne se plaignaient jamais : il aurait fallu dire qu'ils avaient signé.`,
  vil_esclave: `MAR: Le menteur de la comédie. Il trompe tout le monde pendant cinq actes, et à la fin tout s'arrange.\nEn vrai, c'est plutôt l'inverse. Mais il a une bonne tête.`,
  jeton_neige: `MAR: « Bon pour une charge de neige. » Un évêque vendait de la neige ?\nIl avait le monopole. L'hiver était gratuit, on payait l'été.`,
  livre_etna: `MAR: Il est monté à la course, dans la tempête, porté par son seul courage.\nLis la ligne du dessous.\nMAR: « À dos de mulet. Le guide. »\n*wait 300\nMAR: Je vais encadrer la ligne du dessous.`,
  anneau_cola: `MAR: Il est à qui, cet anneau ?\nÀ un roi, qui l'avait jeté. Puis à un garçon, qui n'a pas pu le rapporter.\n*wait 400\nMAR: Je mets « prêté », alors.`,
  montre_k: `MAR: Elle n'a pas d'aiguilles. On la remonte quand même ?\nNon.\n*wait 500\nMAR: Je l'ai remontée, Indy. Par habitude. Pardon.`,
};
/* ce qu'on voit derrière la vitre : une image composée une fois pour toutes, puis refaite à la nuit */
if (!HEADLESS) { IMG.epi_collection = toile(425, 200); IMG.epi_collection.ready = Promise.resolve(); }
function epiCollection() {
  if (HEADLESS) return; const c = IMG.epi_collection, x = c.x;
  const peint = () => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.filter = 'none'; x.clearRect(0, 0, 425, 200); if (F.epi_nuit) x.filter = 'brightness(.6) saturate(.6)';
    for (let r = 0; r < 4; r++) { const y = 56 + r * 44, g = x.createLinearGradient(0, y - 6, 0, y + 40); g.addColorStop(0, '#4c6b58'); g.addColorStop(.25, '#2f4d40'); g.addColorStop(1, '#1f362d'); x.fillStyle = g; x.fillRect(6, y - 6, 413, r === 3 ? 18 : 44); x.fillStyle = '#c9a563'; x.fillRect(6, y - 6, 413, 1.5); }
    for (let g = 0; g < 4; g++) epiRel(g).slice(0, 12).forEach((r, k) => {
      const cx = 26 + g * 104 + (k % 3) * 32, y = 54 + Math.floor(k / 3) * 44; x.fillStyle = epiLa(r.id) ? '#f1e4c2' : '#b9ad8e'; x.fillRect(cx - 9, y + 1, 18, 6); if (!epiLa(r.id)) return;
      const i = img('it_' + r.id); if (i.ok) { const h = 34, w = Math.min(34, h * i.width / i.height); x.drawImage(i, cx - w / 2, y - h, w, h); } else { cercle(x, cx, y - 15, 13, '#c49a4a', '#3a2410', 2); signe(x, EPIGROUPES[g].s, cx, y - 15, 8, '#3a2410'); }
    });
    if (F.epi_cloche && !F.epi_reprise) { const i = img('it_cloche'); x.fillStyle = '#f1e4c2'; x.fillRect(393, 187, 18, 6); if (i.ok) x.drawImage(i, 391.6, 152, 20.8, 34); }   // la petite cloche, tout au bout
  };
  peint(); { const i = img('it_cloche'); if (i.ready) i.ready.then(peint); } for (const id of trouvees()) if (RELIQUES[id]) { const i = img('it_' + id); if (i.ready) i.ready.then(peint); }
}
const epiVitrine = g0 => jeu('vitrine', {
  titre: 'La vitrine de Marcus', aide: 'Cliquez sur un objet pour lire sa notice. Quatre rayons, dans l\'ordre du voyage.', imgs: ['jeu_bois', 'jeu_papier', ...Object.keys(RELIQUES).filter(epiLa).map(i => 'it_' + i)],
  verifie() { const n = EPIGROUPES.reduce((s, _, i) => s + epiRel(i).length, 0); if (n !== Object.keys(RELIQUES).length) throw new Error('vitrine : une relique sans rayon'); },
  init(S) { S.g = g0; S.k = epiRel(g0).findIndex(r => epiLa(r.id)); }, C: i => [330 + (i % 6) * 252, 318 + Math.floor(i / 6) * 208],
  clic(S, x, y) { const k = epiRel(S.g).findIndex((_, i) => { const [a, b] = this.C(i); return Math.abs(x - a) < 118 && Math.abs(y - b) < 102; }); if (k >= 0) { S.k = k; sfx(epiLa(epiRel(S.g)[k].id) ? 'verre' : 'click'); } },
  boutons: EPIGROUPES.map((q, i) => [q.n, S => { S.g = i; S.k = epiRel(i).findIndex(r => epiLa(r.id)); sfx('click'); }]),
  dessine(c, S) {
    const L = epiRel(S.g); matiere(c, 'jeu_bois', 150, 170, 1620, 510); const g = c.createLinearGradient(0, 200, 0, 660); g.addColorStop(0, '#35584a'); g.addColorStop(1, '#1b3028'); c.fillStyle = g; c.fillRect(190, 208, 1540, 434);
    L.forEach((r, i) => { const [x, y] = this.C(i), la = epiLa(r.id); if (S.k === i) { c.fillStyle = 'rgba(255,226,160,.16)'; c.fillRect(x - 120, y - 102, 240, 204); }
      if (la) { const im = img('it_' + r.id); if (im.ok) { const e = Math.min(150 / im.width, 142 / im.height); c.save(); c.shadowColor = '#000a'; c.shadowBlur = 16; c.shadowOffsetY = 8; c.drawImage(im, x - im.width * e / 2, y - 14 - im.height * e / 2, im.width * e, im.height * e); c.restore(); } else { cercle(c, x, y - 14, 56, laiton(c, x, y - 14, 56), '#2a1507', 5); signe(c, EPIGROUPES[S.g].s, x, y - 14, 32, '#2a1507'); } }
      c.fillStyle = la ? '#f1e4c2' : '#a99d80'; c.fillRect(x - 116, y + 66, 232, 30); const nom = la ? Maj(r.nom) : (CH[r.ch] && CH[r.ch].lieu || 'Perdu en route').split(',')[0]; let q = 20; c.font = plumeF(q); while (q > 13 && c.measureText(nom).width > 214) c.font = plumeF(--q); plume(c, nom, x, y + 82, q, la ? '#2b1a0e' : '#5a4e38', 'center'); });
    matiere(c, 'jeu_papier', 300, 700, 1320, 226, 4); const r = L[S.k]; c.font = plumeF(27);
    if (!r) plume(c, 'Rien ici. Les étiquettes attendent.', 960, 810, 29, '#5a4e38', 'center'); else if (epiLa(r.id)) { plume(c, Maj(r.nom), 380, 748, 32, '#8a3a1a', 'left', 1); let y = 792; c.font = plumeF(26); for (const l of coupe(c, r.texte, 1150)) { plume(c, l, 380, y, 26, '#2b1a0e', 'left'); y += 34; } } else { plume(c, 'Étiquette vide', 380, 748, 32, '#8a3a1a', 'left', 1); plume(c, `Il y avait quelque chose à trouver là-bas : ${CH[r.ch] ? CH[r.ch].titre : 'en route'}.`, 380, 796, 27, '#5a4e38', 'left'); }
  },
});
const epiHsRayon = i => ({ n: `le rayon « ${EPIGROUPES[i].n} »`, r: [808 + i * 103, 462, 102, 186], at: [860 + i * 100, 835, 'b'], near: 1, look: () => epiRayon(i), use: async () => { F.epi_vu = 1; await epiVitrine(i); }, open: async () => { F.epi_vu = 1; await epiVitrine(i); }, on: { cloche: () => epiCloche(), disque: `Pas ici. Marcus le voudrait, et moi aussi. C'est bien pour ça.`, epi_platre: `Un faux au milieu des vrais ? Il se ferait remarquer. Il est trop propre.`, '*': `La vitrine est pleine. Presque.` }, pensee: { look: `Regarder le rayon « ${EPIGROUPES[i].n} » > Continuer avec ce rayon`, use: 'Ouvrir la vitrine et lire les notices' } });
/* la caisse : fermée, ouverte le temps d'y ranger le disque, puis fermée avec ses deux cadenas */
function epiCouvercle() { return F.epi_ouverte ? 'pr_epi_caisse' : F.epi_caisse ? 'pr_epi_caissec' : 'pr_epi_caissef'; }
/* la déchirure de l'autre toile : le vrai ciel, un morceau de lune, les bords qui rebiquent. Et son rayon, très pâle, qui part de toute sa hauteur. Dessinés une fois pour toutes. */
let epiLuneVue = null;
function epiLune() {
  if (epiLuneVue) return epiLuneVue; const T = toile(256, 800), t = T.x, R = toile(960, 540), r = R.x, trace = (x, P) => { x.beginPath(); P.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); };
  t.scale(4, 4); t.translate(-1470, -196); t.lineJoin = 'round';
  const G0 = [[1501, 211], [1499, 224], [1497, 236], [1497.6, 247], [1493.6, 259], [1492.6, 272], [1489.8, 285], [1491.4, 298], [1490.6, 311], [1494.6, 324], [1495, 338], [1498.4, 354], [1502.6, 379]], D0 = [[1504, 360], [1506.4, 346], [1506, 334], [1509.6, 319], [1508.6, 305], [1509.8, 291], [1507, 277], [1507.8, 264], [1504.4, 249], [1504.8, 235], [1502.6, 223]];
  trace(t, [...G0, ...D0]); t.save(); t.clip(); const n = t.createLinearGradient(0, 211, 0, 377); n.addColorStop(0, '#0b1226'); n.addColorStop(1, '#141e3a'); t.fillStyle = n; t.fillRect(1470, 196, 64, 200);
  const h = t.createRadialGradient(1500, 294, 5, 1500, 294, 40); h.addColorStop(0, 'rgba(170,190,240,.6)'); h.addColorStop(1, 'rgba(120,150,220,0)'); t.fillStyle = h; t.fillRect(1470, 196, 64, 200);
  t.fillStyle = '#eef2fc'; t.beginPath(); t.arc(1501.4, 294, 8.2, 0, 7); t.fill(); t.fillStyle = 'rgba(176,190,224,.6)'; t.beginPath(); t.ellipse(1499.4, 291.6, 2.6, 1.8, .5, 0, 7); t.ellipse(1503.4, 297.6, 1.8, 1.3, .3, 0, 7); t.fill(); t.restore();
  trace(t, [...G0, ...D0]); t.strokeStyle = '#0a1122'; t.lineWidth = 1.7; t.stroke();
  /* deux pans de toile rebiquent vers la pièce : l'envers est écru, avec son ombre dessous */
  const pan = (d, C, x0, x1, pli) => { const p = new Path2D(d); t.save(); t.translate(1.6, 2.6); t.fillStyle = 'rgba(8,14,32,.45)'; t.fill(p); t.restore(); const g = t.createLinearGradient(x0, 0, x1, 0); C.forEach((c, i) => g.addColorStop(i / (C.length - 1), c)); t.fillStyle = g; t.fill(p); t.strokeStyle = '#0a1122'; t.lineWidth = 1.6; t.stroke(p); t.strokeStyle = 'rgba(20,28,54,.55)'; t.lineWidth = .8; t.stroke(new Path2D(pli)); };
  pan('M1497 238 C1494 248 1482 254 1477.5 272 C1476.4 279 1480.6 280 1481.4 285 C1480 291 1484.4 299 1490.8 309 L1490.2 298 L1489.6 285 L1492.4 272 L1493.4 259 Z', ['#8d8f9f', '#a7a8b4', '#5f6480'], 1477, 1496, 'M1494 252 C1489 259 1485 266 1484 278 M1489.4 270 C1487 276 1486.4 282 1487.4 290');
  pan('M1509.6 306 C1513 312 1521.6 318 1523 329 C1521 333 1517.6 333 1516.6 337 C1513 341 1510 346 1505.8 356 L1506.4 346 L1506 334 L1509.6 319 Z', ['#565b78', '#989aa8', '#7f8294'], 1505, 1523, 'M1511 317 C1514 321 1516 325 1516.4 330');
  t.strokeStyle = '#0a1122'; t.lineWidth = .9; t.stroke(new Path2D('M1501 212 L1500.4 204 M1502.8 378 L1504.6 388 M1497.4 247 L1493 243 M1508.8 304 L1513 300'));   // la toile file aux deux bouts
  r.scale(.5, .5); r.filter = 'blur(5px)'; const g = r.createLinearGradient(1500, 290, 1190, 1010); g.addColorStop(0, 'rgba(176,198,250,.3)'); g.addColorStop(.35, 'rgba(160,186,246,.15)'); g.addColorStop(1, 'rgba(150,178,240,.07)');
  r.fillStyle = g; trace(r, [[1500, 216], [1502, 372], [1300, 1000], [1090, 1000]]); r.fill(); r.fillStyle = 'rgba(160,186,246,.09)'; r.beginPath(); r.ellipse(1195, 992, 128, 20, 0, 0, 7); r.fill();
  return epiLuneVue = { trou: T, rayon: R };
}
/* il décroche : le combiné est dans sa main tant qu'il garde la pose */
const epiEnLigne = () => F.epi_ligne && G.hero.pose === 'chapeau';
/* un genou à terre, la main à hauteur du couvercle : la descente « crouch » arrêtée à mi-chemin */
POSES.epi_genou = POSES.crouch;
function epiGenou(oui) { if (HEADLESS || !FILM.prof || !FILM.prof.crouch) return; if (oui) { FILM.prof.epi_genou = { ...FILM.prof.crouch, n: 2 }; planches.set('prof_epi_genou', feuille('prof_crouch')); } else delete FILM.prof.epi_genou; }
R('epi_musee', {
  ch: 19, tenue: 'prof', depart: 'tel', name: 'Le musée de Marcus', bg: 'bg_epi_musee', bgs: ['pr_epi_caisse', 'pr_epi_caissec', 'pr_epi_telsans', 'pr_epi_combine', 'it_cloche'], amb: 'musee', music: () => F.epi_nuit ? 'emotion' : 'epilogue', sc: [710, 320, 1000, 540], fx: [['dust', 30, '255,240,200']],
  get filter() { return F.epi_nuit ? 'brightness(.6) saturate(.6)' : null; },
  walk: [[335, 768], [420, 748], [690, 738], [700, 792], [795, 818], [1262, 800], [1268, 735], [1345, 724], [1700, 724], [1868, 738], [1872, 850], [1790, 905], [1690, 935], [1640, 1045], [300, 1045], [260, 960], [180, 850], [180, 818], [310, 800]],
  obs: [pave(1395, 868, 1580, 900), pave(1255, 768, 1330, 784)],
  fg: [{ z: 790, img: 'epi_collection', x: 800, y: 455 }],
  /* la nuit : un voile bleu, et la vraie lune par la déchirure de la toile */
  draw(c) { if (!F.epi_nuit) return; if (F.epi_ligne && (G.hero.pose === 'chapeau' || G.hero.pose === 'reach')) G.hero.tpose = Math.max(G.hero.tpose || 0, G.time - 1); c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = '#8ea4dc'; c.fillRect(0, 0, 1920, 1080); const L = epiLune(); c.globalCompositeOperation = 'screen'; c.drawImage(L.rayon, 0, 0, 1920, 1080); c.globalCompositeOperation = 'source-over'; c.drawImage(L.trou, 1470, 196, 64, 200); c.restore(); },
  entry: { def: [620, 930, 'r'] },
  enter: () => epiCollection(), first: () => epiMarcus(),
  actors: {},
  props: {
    horloge: { img: 'pr_epi_horloge', x: 905, y: 192, h: 54, z: 1, ombre: 0, if: () => !F.epi_nuit },
    horlogen: { img: 'pr_epi_horlogen', x: 905, y: 192, h: 54, z: 1, ombre: 0, if: () => F.epi_nuit },
    sandale: { img: 'it_etn_sandale', x: 108, y: 640, h: 34, z: 1, ombre: 0, if: () => F.etn_sandale === 'musee' },
    paquet: { img: 'pr_epi_paquet', x: 1470, y: 783, h: 34.7, z: 903, ombre: 0, if: () => epiFin() === 'silence' && !F.epi_paquet && !has('epi_platre') && !F.epi_caisse },
    caisse: { get img() { return epiCouvercle(); }, get x() { return epiCouvercle() === 'pr_epi_caisse' ? 1488 : 1470.8; }, y: 902, get h() { return epiCouvercle() === 'pr_epi_caisse' ? 165 : 147.7; }, n: 'la caisse', geste: 0, at: [1295, 912, 'r'], look: () => D(`Une caisse en bois blanc, de la paille, deux anneaux pour un cadenas. Aucune inscription. ${epiPar({ preuves: `Elle attend un disque qui a dit tout ce qu'il savait, une fois.`, silence: `Elle attend un disque en plâtre.`, rose: `Elle attend un plat de bronze qui n'a plus rien à dire.` })}`), use: () => epiCaisse(), on: { disque: () => epiCaisse(), epi_platre: () => epiCaisse(), cloche: `Pas là-dedans. Elle, je veux qu'on puisse la voir. Et vérifier qu'elle se tait.` }, pensee: { use: 'Ranger le disque dans la caisse', look: 'Examiner la caisse' } },
    courrier: { img: 'pr_epi_courrier', x: 1500, y: 640, h: 34, z: 720, n: 'le courrier', at: [1500, 790, 'b'], near: 1, look: () => D(`Sept pays sur les timbres. Pour trois d'entre eux, la censure a eu l'amabilité de recoller les enveloppes.`), use: () => epiCourrier(), take: () => epiCourrier(), open: () => epiCourrier(), pensee: { use: () => epiTunis() ? 'Ouvrir la lettre de Tunis' : 'Lire le courrier > Lire une autre lettre', take: 'Prendre la pile de lettres', open: 'Ouvrir une enveloppe', look: 'Regarder la pile de lettres' } },
    combine: { img: 'pr_epi_combine', x: 1280.5, y: 618, h: 178, z: 836, ombre: 0, if: () => epiEnLigne() },
    tel: { get img() { return epiEnLigne() ? 'pr_epi_telsans' : 'pr_epi_tel'; }, get x() { return epiEnLigne() ? 1292.6 : 1294; }, y: 782, get h() { return epiEnLigne() ? 208.9 : 214; }, n: 'le téléphone', at: [1330, 835, 'l'], look: `Il est noir, il est lourd, et il a l'air de savoir quelque chose. Tous les téléphones ont cet air-là, depuis juin.`, use: () => D(F.epi_nuit ? `*set epi_ligne
*pose chapeau
Je décroche. La tonalité. Un bruit honnête, qui ne prétend pas être quelqu'un.` : `Appeler qui ? Tous les gens que je connais m'ont écrit.`), pensee: { use: 'Décrocher le téléphone', look: 'Regarder le téléphone' } },
  },
  hs: {
    rayon0: epiHsRayon(0), rayon1: epiHsRayon(1), rayon2: epiHsRayon(2), rayon3: epiHsRayon(3),
    mer: { n: () => F.epi_nuit ? 'la fenêtre éteinte' : 'la mer', p: [[330, 170], [400, 120], [590, 150], [675, 140], [675, 560], [330, 560]], at: [505, 790, 'b'], look: () => D(F.epi_nuit ? `Une toile peinte, dans le noir. De près, on voit les coups de pinceau. De loin, on entendrait presque les vagues.` : epiTour('epi_mer', [`La mer, par la fenêtre. Un petit port blanc, des nuages d'été. À Princeton, New Jersey. C'est une toile. Marcus l'a commandée à un décorateur de théâtre.
MAR: C'est la seule chose fausse que je tolère dans un musée !
Il l'a dit de derrière. Il est en train de régler le soleil.`, `Le petit port existe. Le peintre l'a copié sur une carte postale. Je connais la carte postale. Elle était fausse aussi.`])), talk: () => F.epi_nuit ? D(`Marcus est rentré. La mer ne répond plus.`) : epiMer(), use: () => epiSoleil(), pensee: { talk: 'Parler à Marcus, derrière la mer > Reparler à la mer', use: () => F.epi_nuit ? 'Rallumer le soleil' : 'Éteindre le soleil', look: 'Regarder par la fenêtre' } },
    mer2: { n: () => F.epi_nuit ? `l'autre fenêtre` : `l'autre mer`, p: [[1330, 185], [1380, 180], [1590, 190], [1655, 190], [1655, 515], [1330, 515]], at: [1450, 790, 'b'], look: () => D(F.epi_nuit ? `Celle-ci a une fente dans la toile. La vraie lune passe par la fente. Elle est pleine.` : `La même mer, vue de l'autre côté. Le peintre a oublié le village. Marcus dit qu'il est caché par la colline.
MAR: Il EST caché par la colline !`), use: () => F.epi_nuit ? D(`Je colle un œil à la fente. Le garage, une poubelle, et au-dessus, la lune. De ce côté-ci, personne n'a rien peint. C'est très réussi quand même.`) : epiSoleil(), pensee: { use: () => F.epi_nuit ? 'Regarder par la fente' : 'Éteindre le soleil', look: `Regarder par l'autre fenêtre` } },
    relief: { n: 'les trois femmes', p: [[755, 220], [1040, 230], [1035, 385], [760, 380]], at: [900, 835, 'b'], look: epiTourF('epi_rel', [`Trois femmes, main dans la main. L'une file, l'autre mesure, la troisième coupe. Le sculpteur leur a donné le même visage, pour qu'on ne sache pas laquelle est laquelle.`, `Je les ai vues tout l'été, ces trois-là. Une fois en marbre, une fois en vrai. Elles vendaient du poisson.`]) },
    buste: { n: 'le buste', p: [[1125, 400], [1130, 240], [1190, 198], [1255, 250], [1262, 400]], at: [1210, 835, 'b'], look: epiTourF('epi_bus', [`Alexandre le Grand. Ou un coiffeur d'Antioche qui avait la même coupe. Marcus a mis « Alexandre » : on s'arrête plus longtemps.`, `Il regarde la vitrine. Il a toujours aimé les choses des autres.`]) },
    statue: { n: 'la dame sans tête', p: [[1705, 590], [1712, 270], [1860, 230], [1884, 260], [1884, 600]], at: [1770, 800, 'b'], look: `Aphrodite. Il lui manque la tête et les deux bras. C'est la seule personne de cette pièce qui n'ait jamais répété une rumeur.` },
    vases: { n: 'les vases', p: [[60, 640], [70, 220], [160, 190], [300, 235], [295, 640]], at: [330, 830, 'l'], look: () => D(`Quatre vases d'Agrigente, deux voyages, une dispute à la douane.${F.etn_sandale === 'musee' ? `
*wait 300
Et sur la planche du bas, une sandale de bronze. Pointure quarante. La notice dit : « Attribuée à un philosophe. Donnée par Onorina Grasso, qui a l'autre pied. »
Les gens rient, ils lisent, puis ils s'approchent très près.` : F.etn_sandale === 'rendue' ? `
*wait 300
Il reste une place vide, sur la planche du bas. La notice dit : « Une sandale. Elle est chez elle. » C'est moi qui l'ai écrite. Marcus n'a pas compris, mais il l'a encadrée.` : ''}`) },
    plafond: { n: 'le plafond', p: [[0, 0], [1860, 0], [1850, 130], [1580, 130], [1100, 105], [700, 65], [60, 70], [0, 40]], look: () => D(connait('sifflet_oiseau') ? `Des poutres de châtaignier, et un merle. Il s'est installé au mois d'août. Il chante à la fermeture.` : `Des poutres de châtaignier. Une seule est vraie. Marcus ne sait plus laquelle, il n'ose rien y accrocher.`) },
    soleil: { n: 'les carreaux de lumière', p: [[330, 760], [590, 735], [720, 770], [690, 820], [430, 820]], if: () => !F.epi_nuit, at: [560, 850, 'b'], look: `Du soleil sur le carrelage, à neuf heures du soir. Il est chaud. Il vient d'un projecteur de deux mille watts, acheté à la faillite d'une opérette.` },
    banc: { n: 'le banc', p: [[1360, 700], [1360, 545], [1630, 545], [1680, 600], [1675, 705]], at: [1590, 790, 'b'], look: `Un banc pour regarder la mer. Des gens s'y assoient une heure. Il y a un vieux monsieur qui vient le mardi avec un chapeau de paille.`, use: () => D(F.epi_nuit ? `*walk 1500 726 r\n*pose assis\n*wait 300\nJe m'assieds un moment. On est bien, dans un musée fermé. Tout le monde est à sa place.\n*wait 700\n*pose -` : `*walk 1500 726 r\n*pose assis\n*wait 300\nJe m'assieds. La mer ne bouge pas. C'est ce que j'ai vu de plus reposant depuis la plage.\n*wait 700\n*pose -`), pensee: { use: `S'asseoir sur le banc`, look: 'Regarder le banc' } },
  },
});
function epiTour(k, L) { const n = G.s.c[k] || 0; G.s.c[k] = n + 1; return L[Math.min(n, L.length - 1)]; }
function epiTourF(k, L) { return () => D(epiTour(k, L)); }
async function epiMarcus() {
  await D(`N: Elle a commencé un vendredi, avant l'aube. Vous le savez. Je ne vais pas raconter ça comme si c'était une surprise.
*wait 700
N: Il était neuf heures du soir, à Princeton, et dans le musée il faisait grand soleil.
Marcus ?
*wait 400
MAR: Je suis là !
Où, « là » ?
MAR: Derrière la mer ! Tu sors de cours ?
À six heures. Ils voulaient tous savoir ce qui allait arriver.
MAR: Et alors ?
Je leur ai rappelé que c'était un cours d'histoire.
*wait 500
*sfx mecanisme
N: Le soleil a baissé d'un cran, puis il est remonté.
MAR: Il me faut une fin d'après-midi. Je n'arrive qu'à faire midi. Tu as vu la vitrine ?
Je la vois.
MAR: Tout ce que tu as rapporté ! J'ai fait des étiquettes. ${trouvees().filter(i => RELIQUES[i]).length < Object.keys(RELIQUES).length ? `J'en ai même fait pour ce que tu n'as pas rapporté.` : `Il n'en manque pas une. Je n'ai pas l'habitude, avec toi. J'ai compté deux fois.`}
*wait 600
MAR: Indy. Tu as lu, pour le poste de radio ?
Gleiwitz.
MAR: Un petit émetteur, à la frontière. La veille. Des hommes sont entrés le soir, ils ont pris le micro, ils ont crié trois phrases en polonais. Berlin dit que la guerre vient de là.
*wait 500
On les a à peine entendus. L'émetteur était mal réglé.
MAR: Alors c'était du mauvais travail.
*wait 800
Vale a passé dix ans à fabriquer des voix que personne ne pouvait reconnaître. Il réglait les respirations une par une.
*wait 500
Ce n'était pas la peine. Ça n'avait pas besoin d'être bien fait.
*wait 900
MAR: Ton courrier est sur le banc. Lis-le ici, il y a de la lumière.`);
  if (epiFin() === 'silence') { await D(`MAR: Et j'ai mis un paquet sur la caisse, pour toi ! Le monsieur qui a peint la mer s'est donné beaucoup de mal !
*wait 300
*walk 1360 930 r
*pose reach
*wait 350
*sfx papier
*set epi_paquet
*tend epi_platre
*wait 300
N: J'ai défait le papier. Un disque de bronze, douze alvéoles. En plâtre.
*give epi_platre -
*enleve epi_platre
Pourquoi ?
MAR: Parce que trois personnes très polies sont déjà venues demander où il était. Tu m'as dit de répondre la vérité, qu'il est détruit. Aucune ne m'a cru. Alors autant qu'elles trouvent quelque chose.`); }
}
const epiMer = () => tree('epi_mar', [
  { q: 'Où en est-on, ce soir ?', a: `MAR: Varsovie a capitulé aujourd'hui. C'est dans l'édition du soir.
*wait 700
Leur radio s'est tue samedi. On dit qu'un pianiste jouait du Chopin, en direct, et que les bombes tombaient dans la rue.
MAR: J'ai cherché la fréquence, hier. Il n'y avait rien.
*wait 900
N: J'avais passé un été à défendre le silence. Je n'avais pas pensé qu'il y en avait un comme celui-là.` },
  { q: 'Et de ce côté-ci ?', a: `MAR: On écoute. Tout le monde écoute. Mon voisin a trois postes. Il dit qu'en les allumant ensemble, il finira par tomber sur la vérité.
Et ?
MAR: Et sa femme est partie chez sa sœur.` },
  { q: 'Des visites, cet été ?', a: () => D(epiFin() === 'silence' ? `MAR: Ces trois messieurs dont je t'ai parlé. Et quatre mille personnes pour la vitrine. Un petit garçon a demandé si tout était vrai. J'ai dit : tout, sauf la mer. Il a pleuré pour la mer.` : `MAR: Quatre mille personnes ! Un petit garçon a demandé si tout était vrai. J'ai dit : tout, sauf la mer. Il a pleuré pour la mer.
*wait 400
MAR: Et trois messieurs très polis, qui voulaient savoir où était le disque. Je leur ai montré les vases.`) },
  { q: 'Pourquoi une mer, Marcus ?', a: `MAR: Parce que les fenêtres donnent sur un garage.
*wait 500
MAR: Et puis les gens baissent la voix, devant la mer. Même peinte. J'ai essayé avec une forêt, ils sifflaient.` },
  { q: 'Continue ton coucher de soleil.', end: 1, a: `MAR: Je l'ai presque !
*sfx mecanisme
N: Il était midi pile.` },
]);
async function epiRayon(i) {
  F.epi_vu = 1; const T = epiRel(i).filter(r => epiLa(r.id)), M = epiRel(i).filter(r => !epiLa(r.id)), k = 'epi_r' + i, n = G.s.c[k] || 0;
  if (!T.length) return D(`« ${EPIGROUPES[i].n}. » Une belle planche de velours, et ${M.length} étiquettes toutes seules.
MAR: Tu as dû être très pressé, là-bas.
On me tirait dessus.
MAR: C'est ce que j'ai mis dans le registre.`);
  const L = T.slice(n, n + 3); G.s.c[k] = n + 3;
  if (L.length) return D((n ? '' : `« ${EPIGROUPES[i].n}. »\n`) + L.map(r => EPIMOT[r.id] || `${Maj(r.nom)}.\nMAR: Celle-ci, je l'aime beaucoup. Je ne saurais pas dire pourquoi. J'ai mis ça sur la notice.`).join('\n*wait 500\n'));
  G.s.c[k] = 0; const lieux = [...new Set(M.map(r => CH[r.ch] && CH[r.ch].lieu).filter(Boolean))];
  if (Object.keys(RELIQUES).every(epiLa)) { if (!F.epi_tout) { F.epi_tout = 1; gagne('epi_tout', 30); } return D(`MAR: Pas une étiquette vide. Dans toute la vitrine. Sais-tu que le British Museum n'a jamais réussi ça ?
Ils ont plus de vitrines.
MAR: Ils ont surtout plus d'excuses.`); }
  return D(M.length ? `Il reste ${M.length > 1 ? M.length + ' étiquettes' : 'une étiquette'} sans rien dessus. ${lieux.length ? lieux.join('. ') + '.' : ''}
MAR: Tu as laissé quelque chose là-bas.
J'ai laissé quelque chose partout, Marcus. C'est pour avoir une raison d'y retourner.` : `Ce rayon-là est complet. J'ai du mal à y croire. Je recompte.`);
}
const epiCloche = async () => { if (F.epi_cloche) return; await D(`*walk 1190 835 b
*pose mur
*wait 500
*sfx verre
*set epi_cloche`); lose('cloche'); gagne('epi_cloche', 5); epiCollection(); await D(`*pose mur
*wait 300
*pose
Je pose la cloche à côté du reste, tout au bout. J'ai noué le battant avec un lacet.
MAR: Quel son a-t-elle ?
*wait 600
Elle monte, à la fin.
MAR: Comme une question ?
Comme une question.
*wait 500
MAR: Et on n'a pas le droit de savoir laquelle.
On n'a pas le droit de répondre. C'est pire.`); };
/* ---------- le courrier ---------- */
const epiTunis = () => (F.epi_nl || 0) >= 4 && !F.epi_lu;
const epiLu = s => {
  F.epi_nl = (F.epi_nl || 0) + 1;
  const tunis = F.epi_nl === 4 && !F.epi_lu ? `\nTiens. Le cachet de Tunis. Je reconnais l'écriture de Leïla.` : '';
  return D('*sfx papier\n' + s + tunis);
};
const epiCourrier = () => tree('epi_lettres', [
  { q: 'Lisbonne.', mute: 1, a: () => epiLu(`REC: « Cher monsieur, j'ai dormi. Onze heures de suite. À mon réveil, il y avait la guerre, mais pas chez nous. Je me suis rendormi, par prudence. »
${F.police ? `REC: « La police vous remercie de votre appel du 1er juin. Elle vous interdit aussi le territoire. Les deux papiers étaient dans la même enveloppe. »` : `REC: « Votre affiche est toujours collée dans mon tram. La main est trop grande. Les enfants lui ont dessiné un parapluie. »`}
${F.lis_treize ? `GAR: « Depuis votre passage, la cloche du cloître sonne treize coups, le samedi. J'ai cherché la panne. Il n'y a pas de panne. Elle a pris goût. »` : `GAR: « Je suis debout. Le musée aussi. On ne sait pas lequel tient l'autre. »`}
${{ ruse: `« P.-S. La dame du troisième demande qui a son drap. »`, equipe: `« P.-S. Quelqu'un cherche une planche. »`, action: `« P.-S. On a retrouvé une dent sur les toits. Personne ne la réclame. »` }[F.lis_style] || ''}`) },
  { q: 'Paris.', mute: 1, a: () => epiLu(`${F.dette ? `COM: « Monsieur Jones, vous ne me devez plus rien. C'est moi qui vous dois un lot. Il est bien conservé, il ne se vend pas, et mes commis refusent de rester seuls avec lui. Il voyage séparément. »
MAR: C'est donc ça, la caisse avec des trous, dans le couloir ?
*wait 400
Oui.
MAR: Il y a quelque chose dedans qui me regarde.
C'est le hibou, Marcus. Je savais que ce serait le hibou.` : `COM: « L'étude disperse le mobilier de la salle six. Le lot 12 est la chaise où vous vous êtes assis. Elle est légèrement brûlée. Souhaitez-vous enchérir ? »`}
*sfx papier
${{ engage: `FJO: « Cher maître. Je suis chef de gare, dans la compagnie de Mr Thorne. Un petit rôle : je dis une phrase, et tout le monde part. On ne m'avait jamais obéi. »`, arrete: `FJO: « Cher maître. J'ai été vous pendant onze jours, à la prison de Catane. J'ai refusé de parler. J'ai refusé la soupe. À la fin, ils m'ont relâché : le vrai, disaient-ils, se serait déjà évadé. »`, battu: `FJO: « Cher maître. Ma lèvre est guérie. À Vesoul, un critique a écrit que mon coup de poing manquait de vérité. Je lui ai envoyé le certificat du médecin. »` }[F.vil_double] || `FJO: « Cher maître. Vingt-deux jours de cachet restent dus, plus un chapeau. On me répond que mon employeur n'a plus de voix. Pourriez-vous signer à sa place ? Je peux aussi signer à la vôtre. »`}
${F.fjo_doute ? `FJO: « P.-S. J'ai pris l'habitude de demander qui mourait, avant d'accepter un rôle. Je travaille beaucoup moins. Je dors. »` : `FJO: « P.-S. J'ai gardé le rire. Dites-moi si vous en avez besoin. »`}
${F.temoin === 'regarde' ? `*sfx papier
TLA: « Docteur Jones, j'ai regardé. Pour de bon. J'ai mis quatre pages : la couleur de l'eau, le nombre de barques, le petit qui pleurait. La police a refusé ma déposition. Elle est trop précise, c'est suspect. J'ai commencé un cahier. »` : F.temoin === 'papier' ? `*sfx papier
TLA: « Vous avez gardé mon papier. Sans lui, je ne sais plus ce que j'ai vu. J'ai dû y aller moi-même. C'est extrêmement fatigant. Je continue. »` : ''}`) },
  { q: 'Malte.', mute: 1, a: () => epiLu(`CAP: « Vous me devez un bateau. Je joins un modèle réduit, pour les proportions. »
*wait 400
CAP: « Les cent douze vont bien. J'ai reçu cent onze cartes postales. Le dernier ne sait pas écrire. Il m'a envoyé un fromage. »
*wait 400
CAP: « On m'a proposé de transporter des soldats. J'ai dit que je ne savais plus flotter. »`) },
  { q: 'Une enveloppe sans expéditeur.', if: () => F.bobine === 'monsieur', mute: 1, a: () => epiLu(`HMO: « Cette lettre n'existe pas. »
*wait 400
HMO: « Ligne quarante, il y avait mon chef. J'ai donc envoyé mon rapport au chef de mon chef. Il était ligne quarante et un. J'ai continué. Ligne soixante, il ne restait que moi à qui l'adresser. Je l'ai reçu. Je l'ai lu. Il est accablant. »
*wait 500
HMO: « J'ai voulu démissionner. C'est impossible : il n'y a pas de dossier à mon nom. On continue donc de me payer. »
*wait 400
HMO: « Je vous rends la bobine. Le jeune homme aux chaussures est chez sa tante, à Cefalù. J'ai coupé la marge, et j'ai noté : rien. Vous ronflez toujours. »
*wait 500
N: Dans l'enveloppe, il y avait un petit rouleau de film, et une plume de poule.`) },
  { q: 'Le colis de Palerme.', if: () => F.bobine === 'paladin', mute: 1, a: () => epiLu(`N: Une tête de bois, dans un journal. Il lui manquait la moustache. Elle avait l'air soulagée d'être arrivée.
NIN: « Roland en sait trop pour la Sicile. Trois tours à gauche, et il vous racontera tout. »
*sfx tic
*wait 400
N: Le film était dedans. Deux ans de comptes : un naufrage, un chapeau, des ministres au mois. Je l'ai regardé devant l'ampoule. Sur le bord, là où il y avait trois noms et vingt-cinq lires, il n'y avait plus que des rayures.
NIN: « Le bord, c'est moi. Avec un clou. Peppe n'a jamais eu de cravate. »
*wait 500
MAR: Tu veux que je l'expose ?
La tête, oui. Mets-la près de la porte. Il a l'habitude de monter la garde.`) },
  { q: 'Palerme.', mute: 1, a: () => epiLu(`${F.tano === 'preuve' ? `BIA: « Le disque de Tano est arrivé. Vous aviez dit que vous le rendriez, et vous l'avez rendu. C'est très mal vu, dans notre métier. Je l'ai écouté une fois. Il chante trop fort. Il a toujours chanté trop fort. »
*wait 300
BIA: « Maintenant, c'est une casserole. »` : `BIA: « Avec le disque de Tano, le fondeur m'a fait une casserole. Quand l'eau bout, elle tient le la. J'ai le meilleur café de Palerme, et je pleure dedans. Venez. »`}
${F.cire === 'vivant' ? `*sfx papier
GRA: « J'ai signé trente-sept visages, par-derrière, avec la date. Les journaux de Milan en ont publié neuf. On me salue dans la rue. Moi qui n'aimais que les gens immobiles. »` : `*sfx papier
Un pot de confiture d'oranges. Sur l'étiquette, une très belle écriture : « Feu Ceraulo, Trapani. »`}
*sfx papier
NIN: « Le méchant s'est excusé tous les soirs, tout l'été. Les petits applaudissent. Hier, un monsieur en gris est resté après la fin. Il a demandé si c'était difficile. »`) },
  { q: 'Trapani, la douane.', if: () => F.page, mute: 1, a: () => epiLu(F.page === 'arrachee' ? `DOU: « Je vous renvoie la page. Je l'avais rangée au troisième acte, et chaque fois que j'arrivais au troisième acte, je m'arrêtais. »
DOU: « Remettez-la à sa place. J'ai écrit mon nom en entier au dos, avec l'adresse. Comme ça, on saura où me trouver. »
*wait 500
N: Il avait joint une lettre de Quaglia. Elle tenait en une ligne.
QUA: « Quarante, quarante et un, quarante-deux. J'ai dormi. »` : `DOU: « J'ai écrit à Rome, monsieur. Une vraie lettre, sans faute. Rome a répondu qu'il n'existait pas de registre, pas de moulins, et pas de brigadier Cantalupo. »
DOU: « J'ai donc rendu la casquette. L'orchestre de Trapani me prend le dimanche. Je joue du triangle. On m'a dit de commencer par écouter. »
*wait 400
QUA: « Page quarante et une : conforme. »`) },
  { q: 'Sidi Bou Saïd.', mute: 1, a: () => epiLu(F.aziz === 'preuve' ? `AZI: « Salma demande si c'est à cause de la radio qu'on a changé de maison. J'ai dit oui. Elle a demandé si les gens nous avaient crus. J'ai dit : quelques-uns. Elle a dit : alors ça va. »
*wait 500
AZI: « Moi, je relis chaque mot trois fois avant de l'envoyer. Je suis devenu très lent. On me fait de plus en plus confiance. »` : `AZI: « Salma a perdu une dent. Elle l'a échangée contre un gâteau, puis elle a revendu la moitié du gâteau. Ma mère dit qu'elle finira ministre. »
*wait 400
AZI: « Je fais toujours mes bulletins à la main. J'ai essayé une phrase que personne n'attendait. Il y a eu un silence, et puis quelqu'un a applaudi, en morse. »
*wait 400
N: Au milieu de la page, il y avait un petit trou rectangulaire, coupé aux ciseaux. La censure. En France aussi, maintenant.
AZI: « S'il manque quelque chose, c'était la météo. »`) },
  { q: 'Istanbul et Alexandrie.', mute: 1, a: () => epiLu(`REP: « Les morceaux de pavillons font une excellente clôture. Mes poules n'aiment pas l'acoustique. Si c'est pour me remercier, c'est mardi. »
*sfx papier
${F.archive === 'princeton' ? `FAH: « Mes quarante et une caisses sont donc chez vous. Je dors mal. Voici onze pages de recommandations. La première dit de ne pas les ouvrir. Les dix autres expliquent comment. »
MAR: Elles sont à la cave ! J'ai mis des gants pour les regarder ! De loin !` : `FAH: « J'ai muré la porte moi-même, avec de très vilaines briques. Le quartier trouve ça affreux. C'est ce que je voulais. Les rouleaux ont deux mille ans, ils peuvent attendre que les gens se calment. »`}
FAH: « On nous demande d'éteindre toutes les lampes, le soir, à cause des avions. Toutes, sauf une. Elle a un canard dessus. Je ne peux pas l'éteindre : elle est chez vous depuis trois ans. »
*wait 500
Elle part demain. Je l'ai dit en mars 1936, aussi. Mais demain, elle part.`) },
  { q: 'Stromboli.', mute: 1, a: () => epiLu(`${F.feu_midi ? `CRM: « Ils se parlent. Tous les jours, à partir de midi, et ça ne s'arrête plus. Rapportez-nous un peu de silence, si vous en avez de trop. »` : F.feu_promis ? `CRM: « Vous aviez promis de nous sonner midi. On a attendu, avec les volets ouverts. À la fin, Pietro a tapé sur une casserole. Ça n'avait pas du tout la même note. On s'est dit bonjour quand même. »
*wait 600
N: J'ai lu celle-là deux fois.` : `CRM: « Le volcan va bien. Les gens aussi, chacun chez soi. Si vous repassez, sonnez quelque chose. »`}
CRM: ${epiFin() === 'silence' ? `« Le professeur a réparé l'harmonium de l'église. Il ne marche toujours pas, mais maintenant c'est exprès. ${F.rose_veillee ? 'Il vous remercie encore pour l\'heure que vous lui avez laissée.' : 'Il dit que vous avez bien fait de ne pas lui laisser la petite.'} »` : `« Dites au professeur que son lit est fait. »`}`) },
  { q: 'Pietrasorda.', mute: 1, a: () => epiLu(`${F.ouvriers === 'secours' ? `ROC: « Melo marche. Il marche même trop. Il m'a donné votre montre à renvoyer, et puis il l'a reprise. Il dit qu'elle marche mieux avec lui. »` : `ROC: « Melo boite encore. Il raconte à tout le monde qu'un Américain lui a récité une guerre entière dans le noir, pour qu'il ne dorme pas. Il connaît la fin. Il préfère le cheval. »`}
${F.rou_oncle ? `*wait 300
N: L'oncle Peppe, le mineur, celui qui avait téléphoné à l'épicerie pour dire qu'il était mort, est rentré voir sa famille. Il a toussé à table. Tout le monde s'est levé pour applaudir.` : F.rou_mineurs ? `*wait 300
N: Les quatre voix du train, celles qui devaient faire leurs adieux, sont rentrées chez elles. Elles se plaignent de la soupe.` : ''}
ROC: « La mine est fermée. Pour de vrai, cette fois. On a tous retrouvé du travail au jour. On a mal aux yeux. »`) },
  { q: 'Messine.', mute: 1, a: () => epiLu(F.train === 'imite' ? `CHE: « Le train qui n'existe pas est toujours à l'horaire. Je n'ose pas le retirer. L'autre soir, je l'ai annoncé, par nostalgie. La chèvre est montée sur le quai. »
*wait 400
CHE: « Je l'ai nommée adjointe. Elle ne mange que les réclamations. »` : `CHE: « Le carabinier a joué la page trois à son capitaine. Il a été muté en Sardaigne dans la journée. Il écrit qu'il y a la mer, des moutons, et pas de capitaine. »
*wait 400
CHE: « La chèvre l'a suivi. Elle avait ses papiers. Plus maintenant, mais elle les avait. »`) },
  { q: 'Catane.', mute: 1, a: () => epiLu(`${F.vente === 'accuse' ? `N: Une coupure du journal local. Un banquier et un assureur ont écrit au procureur, le même jour, pour se dénoncer l'un l'autre. Le procureur les a trouvés tous les deux très bien renseignés.` : F.vente === 'enchere' ? `N: Une facture de la villa. « Au fauteuil six : trois minutes de silence, le 17 juillet, à 23 h 57. » ${epiPar({ preuves: `En travers, au crayon : « Livré », rayé, puis « Non livré », rayé aussi. Le commissaire-priseur n'avait pas de mot pour ce qui est arrivé.`, silence: `En travers, au crayon, de la main du commissaire-priseur : « Livré. »`, rose: `En travers, au crayon, de la main du commissaire-priseur : « Livré. Avec une minute en plus, que personne n'a payée. »` })}` : `N: Un prospectus. La villa est à louer. « Belle acoustique. »`}
${F.etn_huber === 'parti' ? `*sfx papier
SBI: « Je me suis inscrit à la faculté de géologie. Il y a beaucoup plus de trois sortes de roches. C'est merveilleux. Huber. »` : F.etn_huber === 'battu' ? `*sfx papier
SBI: « Je garde un très mauvais souvenir de votre basalte. Je suis maintenant dans les jouets. Huber. »` : ''}
*sfx papier
GUI: ${F.etn_sandale === 'musee' ? `« La montagne a rendu l'autre sandale, au mois d'août. Elle s'ennuie déjà. Je lui ai expliqué que sa sœur était en Amérique, avec de la lumière dessus. Elle n'a rien dit. Vous m'aviez promis d'écrire. »
*wait 400
N: J'ai pris un crayon. J'ai commencé par « Chère Onorina ». C'est toujours ce qu'il y a de plus difficile.` : `« La montagne a rendu l'autre, au mois d'août. Les deux sandales sont sur l'étagère. On me demande de les vendre. Je réponds qu'elles attendent quelqu'un. »`}
GUI: « La dame n'a plus rien dit depuis juillet. Elle fume. Je crois qu'elle est contente d'avoir parlé. »
${F.etn_cloche ? `*wait 300
GUI: « Le curé vous envoie la note de la corde. »` : ''}`) },
  { q: 'Le professeur Vale.', mute: 1, a: () => epiLu(epiPar({
    preuves: `VAL: « Cher Jones. La cellule donne sur une cour. Le mardi et le jeudi, je fais cours. Au début, il n'y avait que le brigadier Cannavò. Maintenant, on a dû apporter des bancs. »
VAL: « J'imite quelqu'un, et ils doivent me dire où j'ai triché. Ils se trompent de moins en moins. Hier, un gardien a trouvé en trois mots. Je n'ai jamais été aussi fier d'être pris. »
*wait 500
VAL: « On me demande de parler, à présent, à la radio. J'ai dit : quand vous voudrez, mais en direct. »`,
    silence: `VAL: « Cher Jones. Il ne se passe rien, ici, et je n'en perds pas une minute. »
VAL: « Les enfants de l'île m'apprennent à siffler. Je n'ai aucun don. L'autre jour, en rentrant, je me suis surpris à fredonner l'air de la boîte. Je suis allé jusqu'au bout. »
*wait 600
VAL: « La treizième, je l'ai faite fausse. Je crois que c'est la bonne. »`,
    rose: `VAL: « Cher Jones. J'ai ouvert les volets. Il y avait un chapeau de paille sur le lit. Je l'ai donné à la petite des voisins. Il lui va très mal, elle ne veut plus l'enlever. »
VAL: « La BBC a rassemblé des gens dans un manoir, près d'Evesham. On y écoute toutes les radios du monde, jour et nuit. Je leur dis lesquelles respirent. C'est un métier, figurez-vous. »
*wait 600
VAL: « Il pleut beaucoup. Je n'ai rien contre. »` })) },
  { q: `Les coupures de presse.`, if: () => trouvees().some(i => COUPURES[i]), mute: 1, a: () => { const n = trouvees().filter(i => COUPURES[i]).length; return D(`*sfx papier
${n > 1 ? `Marcus les a collées dans un cahier. ${n} matins de cet été-là.` : `Marcus en a collé une dans un cahier. Le reste du cahier est blanc.`}
*wait 500
${connait('journal_lis') || connait('journal_par') || connait('journal_par2') || connait('journal_tunis') ? `Je relis le début. Un paquebot, neuf cents passagers, aucun port. Puis quatre pays, qui se les sont partagés. On a dit que l'histoire finissait bien.
*wait 700
J'ai regardé une carte, ce matin. Trois de ces quatre pays touchent à l'Allemagne.
*wait 900
MAR: ... Tu voudrais que j'écrive à quelqu'un ?
J'ai écrit. À tout le monde. Je vais recommencer.` : `C'est drôle, un vieux journal. On sait déjà ce qu'ils ne savent pas, et on a envie de crier.`}`); } },
  { q: 'La lettre de Tunis.', prioritaire: true, if: epiTunis, a: async () => { F.epi_lu = 1; gagne('epi_lu', 10); await D(`*sfx papier
*wait 500
LEI: « Indy. J'ai ouvert un atelier, rue de l'Ancienne-Douane. Réparation de radios. Au-dessus de la porte, j'ai peint : ON VÉRIFIE. Les gens croient que c'est mon nom de famille. »
LEI: « Ma mère s'est installée dans la boutique. Elle demande à chaque client qui lui a dit ce qu'il raconte, et si ce monsieur l'avait vu. Le quartier est devenu extrêmement calme. »
*wait 600
LEI: « ${epiPar({ preuves: `J'ai fini le manuel. Quarante pages. « Comment reconnaître une voix. » J'en ai vendu trois. Je les ai vendus aux bons. J'ai reconnu leurs questions.`, silence: `On m'a demandé des plans de cornets. Trois messieurs, très bien habillés, avec une carte postale de la tour Eiffel. J'ai dit que je ne savais faire que des passoires.`, rose: `J'ai dessiné un cornet pour un petit garçon sourd, à deux rues d'ici. Il a écouté la mer. Il a demandé si elle s'arrêtait, des fois.` })} »
*wait 600
LEI: « Le soir, quand je ferme, je laisse un poste allumé, sur notre fréquence. Il n'y a toujours personne. C'est la seule chose qui n'ait pas changé cet été. »
*wait 700
LEI: « Je passe par Naples. Il n'y a plus que les bateaux neutres qui gardent leurs lumières. »
LEI: « Je rentre dimanche. »
*wait 500
N: Il y avait une flèche, et trois mots dans la marge.
LEI: « Vérifie le paquebot. »
*wait 900
N: J'ai vérifié. Un paquebot italien, attendu à New York le 1er octobre. C'était un dimanche.
*wait 1500`); } },
  { q: 'Reposer le courrier.', end: 1, mute: 1, a: '*wait 750' },
]);
/* ---------- la nuit, la caisse, le téléphone ---------- */
async function epiSoleil() {
  if (F.epi_nuit) return D(`Je pourrais le rallumer. Mais il est tard, même pour un projecteur.`);
  if (!F.epi_lu || !F.epi_vu) return D(`MAR: Laisse-le encore un peu ! ${epiTunis() ? 'Tu as laissé la lettre de Tunis sur le banc !' : !F.epi_lu ? 'Il te reste du courrier sur le banc !' : 'Tu n\'as pas regardé ma vitrine !'}
Il a raison. Ce n'est pas tous les soirs qu'il fait jour.`);
  if (await choose(['Éteindre le soleil.', 'Le laisser encore un peu.'])) return D(`MAR: Merci ! J'allais réussir le crépuscule !`);
  if (has('cloche')) await epiCloche();
  await D(`Marcus ? Je ferme.
MAR: Alors je rentre ! Fais attention à la mer en sortant, elle n'est pas sèche !
*sfx pas
*sfx porte
*wait 500`);
  F.epi_nuit = 1; music('emotion'); if (!HEADLESS && !G.fast) await fade(1, 300); epiCollection(); await go('epi_musee', [G.hero.x, G.hero.y, 'r']);
  await D(`*sfx declic
*wait 900
N: Un interrupteur, et tout l'été s'est éteint.
*wait 700
N: Derrière la toile, il y avait la vraie fenêtre, la vraie nuit, et une lune pleine qui attendait son tour.`);
}
async function epiCaisse() {
  if (epiTunis()) return D(`MAR: Attends, Indy. Tu as oublié la lettre de Tunis, sur le banc.`);
  if (!F.epi_lu) return D(`MAR: Pas encore ! Lis d'abord ton courrier ! Après, tu seras de mauvaise humeur !`);
  if (!F.epi_vu) return D(`MAR: Et la vitrine ? J'y ai passé tout le mois d'août !`);
  if (!F.epi_nuit) return D(`MAR: En plein soleil ? On voit tout de la rue ! Éteins d'abord !
Il parle du projecteur. Il a raison. On ne range pas un secret à midi.`);
  epiGenou(1); await D(`*walk 1295 912 r
*pose epi_genou
*wait 500
*sfx bois
*set epi_ouverte
*wait 500
Je soulève le couvercle. De la paille, une odeur de sapin.
Il ne manque que l'étiquette.`);
  const i = await choose([`« Fibules. Deuxième type. »`, `« Bronze. Sans intérêt. »`, `« Ne pas ouvrir avant quatre-vingt-sept ans. »`]);
  await D([`Personne n'a jamais ouvert une caisse de fibules de son plein gré. J'ai des preuves. J'enseigne.`, `Il n'y a que deux mots pour éloigner un musée. Je les ai mis côte à côte.`, `*wait 400\nQuatre-vingt-sept ans. J'ai compté large. D'ici là, les gens auront appris à se méfier d'une voix.\n*wait 600\nOu ils l'auront désappris. Je ne sais pas pourquoi j'ai choisi ce chiffre.`][i]);
  F.epi_caisse = 1; F.epi_ouverte = 0; lose('disque', 'epi_platre'); gagne('epi_caisse', 15);
  await art('cine_19a', `*wait 700
N: ${epiPar({ preuves: `Je l'ai posé dans la paille. Il avait tout dit, une nuit de juillet, à la moitié d'une mer qui n'écoutait pas. Il était léger. On aurait cru qu'il était soulagé.`, silence: `J'ai posé le plâtre dans la paille. Quelque part, des hommes très sérieux allaient traverser un océan pour cette caisse, et tendre l'oreille. J'espérais qu'ils auraient la politesse d'attendre longtemps.`, rose: `Je l'ai posé dans la paille. Un plat de bronze, douze trous. Il avait donné une minute à quelqu'un, et il n'en avait gardé aucune pour lui. J'ai connu des rois qui ne pouvaient pas en dire autant.` })}
*wait 900
*sfx verrou
N: Un cadenas. Un second, pour le principe.
*wait 700
N: Marcus m'a proposé un entrepôt, à Washington. Un grand. Il paraît qu'on y met les choses, et qu'on ne les retrouve plus. J'ai dit que j'y réfléchirais. C'est loin, et on finit toujours par y ranger ce qu'on n'aurait pas dû.
*wait 900`);
  epiGenou(0); await epiAppel();
}
async function epiAppel() {
  music('mystere'); await D(`*noir
*place 1400 940 l
*pose assis_sol
*wait 900
*jour
*wait 500
N: J'ai relu quelques lettres, assis par terre, à la lune. Je n'ai pas vu passer l'heure.
*wait 700
*pose -
N: Je cherchais mon chapeau.
*wait 500
*sfx tic
*wait 500
*sfx tic
*wait 500
*sfx tic
*wait 700
${connait('montre_k') ? `N: Ça venait de la vitrine. La montre de Kessler. Marcus l'avait remontée. Sans aiguilles, on ne voit pas qu'elle marche. On l'entend.
*wait 700
` : `N: Ça venait du mur. L'horloge de Marcus. Je ne l'avais jamais remarquée. Le jour, elle est très discrète.
*wait 700
`}N: Vingt-trois heures cinquante-sept. Je n'ai pas eu besoin de regarder.
*wait 900
*sfx mecanisme
*sfx tic
*sfx mecanisme
N: Et le téléphone a sonné.`);
  const i = await choose(['Décrocher.', 'Le laisser sonner.']);
  if (i) await D(`*wait 700
*sfx mecanisme
*wait 700
*sfx mecanisme
N: J'ai compté. J'ai cette mauvaise habitude, depuis Lisbonne.
*wait 700
N: Douze. J'ai mis mon chapeau.
*wait 1200
*sfx mecanisme
*wait 900
N: Treize.`);
  else { await D(`*walk 1330 835 l
*set epi_ligne
*pose reach
*wait 350
*sfx declic
*pose chapeau
Musée.
*wait 1100
KES: Docteur Jones.
*wait 800
N: Polie. Reposée. Une montagne la lui avait prise. J'étais là. Je l'ai vu ouvrir la bouche, et il n'en est rien sorti.
Kessler ?
*wait 600
KES: C'est exact.
*wait 500
KES: Nous préparons un catalogue. Pour après.
Où êtes-vous ?
*wait 600
KES: Nous préparons un catalogue. Pour après.
*wait 900
N: Il ne disait jamais les choses deux fois.
*wait 700
Quelle heure est-il, Kessler ?
*wait 1400
KES: Je vous remercie d'avance.
*sfx declic
*wait 1200
N: Il avait des doubles. Quelqu'un, quelque part, les avait retrouvés, et il avait appris à s'en servir. Il n'y avait plus personne derrière la voix. Ça ne la gênait pas pour téléphoner.`); await D(`*pose reach
*wait 350
*sfx declic`); }
  music('epilogue'); if (epiFin() === 'rose') { await D(`*wait 1000
N: Dehors, il s'est mis à pleuvoir. Une vraie averse, avec du vent. La lune est restée au milieu, comme si ça ne la regardait pas.
*wait 800
*walk 1190 835 b
*pose mur
*wait 500
*sfx verre
*set epi_reprise`); epiCollection(); G.hero.dir = 'r'; tient('cloche'); G.tenu.leve = 1; G.hero.pose = 'tient'; }   // elle vient de la vitrine, pas de la sacoche : il relève la main, et la garde ainsi une minute
  await D(`${epiPar({ preuves: `*wait 1000
*walk 1330 835 l
*set epi_ligne
*pose reach
N: J'ai gardé la main sur l'appareil. Puis j'ai fait un numéro, à New York. Un journaliste. Il avait vérifié les dates, en juillet, une par une. Ils étaient trois.
*wait 600
*pose chapeau
TEL: Allô ? Vous savez l'heure qu'il est ?
*wait 600
Oui. Prenez un crayon.
*wait 700
N: Je l'ai entendu chercher. C'est un très joli bruit, quelqu'un qui cherche un crayon.
*pose reach
*wait 350
*sfx declic
*pose`, silence: `*wait 1000
*walk 1385 930 r
*pose crouch
N: Je suis retourné vers la caisse. J'ai posé l'oreille contre le bois. J'ai écouté longtemps.
*wait 1200
N: Rien. Un beau rien, bien plein, comme sur la plage.
*wait 700
N: Ils pouvaient garder leurs doubles. La première voix, celle de l'homme qui comptait ses amphores, je l'avais encore. Pas sur un disque. Je m'en souvenais, c'est tout.
*wait 600
Dix-sept.
*wait 500
Dix-huit.`, rose: `*pose tient
N: J'ai rouvert la vitrine. J'ai pris la petite cloche dans ma main. Je ne l'ai pas fait sonner. Je l'ai tenue une minute, montre en main, au chaud.
*wait 900
N: Une minute, c'est très long, quand on ne la demande pas à quelqu'un.` })}
*wait 1000
N: Ensuite, j'ai pris mon chapeau, et je suis rentré. ${epiPar({ preuves: `Il y avait de la lumière dans deux fenêtres. Je me suis demandé ce qu'ils écoutaient, et s'ils avaient demandé qui parlait.`, silence: `La rue était vide. Mes pas faisaient un bruit de pas. J'ai trouvé ça très convaincant.`, rose: `Tout de suite.` })}`);
  await finDuJeu(epiFin(), epiPar({ preuves: `Trois de plus qu'hier`, silence: `Le silence d'après`, rose: 'Tout de suite, ma chérie' }), epiPar({ preuves: `La vérité a été dite une fois, à voix haute. La moitié du monde l'a prise pour un faux de plus. Trois personnes ont pris un crayon.`, silence: `Il ne reste rien du disque, ni aveux, ni preuve, ni voix. Personne ne s'en servira plus. Personne ne saura.`, rose: `Une minute d'août 1931 a été rendue à son propriétaire. Elle a coûté tout le reste. Il a plu trois gouttes.` }));
}
