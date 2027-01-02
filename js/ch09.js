'use strict';
/* CHAPITRE 10 — LAGUNE DE MARSALA. Le prix du passage. Lundi 26 juin 1939, de trois heures à sept heures. Drapeaux : sel_… ; drapeau durable : page ('entiere' : le registre est intact, le douanier y figure ; 'arrachee' : il manque la page quarante et une). */
C('QUA', 'Le comptable', '#c8d8b0', null); C('OST', 'La patronne', '#f0c0a0', null); C('TUN', 'Turi', '#f6d890', null);
CH[9] = {
  titre: 'Le prix du passage', lieu: 'Lagune de Marsala', ville: 'Marsala', date: '26 juin 1939, trois heures de l\'après-midi', image: 'cine_09a', debut: 'eau_taverne', entree: 'def',
  but: () => has('registre') ? 'Ramener Turi et le registre à la barque.' : G.s.seen['room:eau_tonnara'] ? 'Trouver le registre de Kessler, sous les comptes du thon.' : F.sel_pass ? 'Faire passer tout le monde aux salines dans une barque de trois places.' : 'Rejoindre la thonerie fermée, au bord de la lagune. Il faut un guide, une barque et une permission.',
  resume: 'Les caisses de visages en cire partent pour une thonerie désaffectée. Turi, le frère de Nino, y a été conduit. À la taverne des Salines, le comptable de la maison a commandé une soupe.',
  garde: ['registre'], acquis: { f: { page: 'entiere' }, inv: ['registre'] },
  async intro() {
    music('lagune');
    await enquete('enseigne');
    await go('eau_taverne', 'def');
  },
};
const selSelon = o => ({ toString: () => parVoie(o) });
const selFache = () => F.cale === 'cylindres' && !F.opr_excuse;
/* On sait que la lagune est fermée : par le douanier, ou par l'avis cloué à la taverne. L'un ou l'autre suffit pour préparer la suite. */
const selSait = () => !!(F.sel_ferme || F.sel_avis || F.sel_avislu);

/* ---------- objets ---------- */
I('bonbonne_sel', 'la bonbonne', { look: 'Cinq litres de marsala, une étiquette vieillie au thé. « Bue par Garibaldi. » Elle est pleine. Il a dû la reposer.', use: 'Il est trois heures, il fait trente-quatre degrés, et j\'ai une lagune à traverser. Non.' });
I('avis_sel', 'l\'avis de fermeture', '« Ministère des Finances. Rome, le 19 juin 1939, an XVII. Il est ordonné à la lagune de rester fermée à toute embarquation, sauf service du sel et inventaire du thon. Buonocore, directeur général. »\nOn donne des ordres à une lagune. Et on écrit « embarquation ».');
I('laissez_sel', 'le laissez-passer', { look: 'Un cachet, un ruban, une signature pleine de vent. Il y a même la faute. J\'ai vu des traités de paix moins soignés.' });
I('cle_glace', 'la clé de la glacière', 'Si froide qu\'elle colle aux doigts. Au moins, je ne la perdrai pas.');
I('registre', 'le registre de Kessler', { garde: 1, look: tour('Cuir brun, papier ligné, une écriture de bon élève. Kessler achète des événements, et il garde les reçus.\n« 22 mai. Deux lampes, une échelle, un sosie. »\n« 23 juin. Un bac. »', '« 5 juin. Location, barque Santa Pazienza, avec plongeur. Barque perdue en mer. Loyer : néant. »\n« 6 juin. Plongeur, un. A refusé sa paie. »\nEn face, une croix, au milieu de la lagune.', () => D(F.page === 'arrachee' ? 'Entre la page quarante et la page quarante-deux, il reste une petite bande de papier. Elle est très droite. J\'avais une règle.' : 'Page quarante et une. « Brigadier Cantalupo P. Quarante lires par mois, pour regarder les moulins. » Je tourne la page un peu vite.'), '« V. : un kilo de café par semaine. »\nLeïla a lu cette ligne trois fois. Elle n\'a rien dit. Moi non plus.'), pensee: 'Lire le registre > Tourner la page' });
X('avis_sel', 'laissez_sel', () => D('Côte à côte, ils sont de la même famille. Le faux est plus beau. C\'est son seul défaut.'));
X('avis_sel', 'bonbonne_sel', () => D('Une bonbonne qui a menti toute sa vie, et un ministère qui ne sait pas écrire. Ils s\'entendraient bien.'));

RELIQUE('hamecon_sel', 9, 'l\'hameçon de Mozia', 'Bronze phénicien, vingt-six siècles. Le sel l\'a gardé. Il pique encore, et je suis bien placé pour le dire.');
RELIQUE('medaille_rais', 9, 'la médaille du raïs', 'Avant chaque saison de pêche, le raïs clouait cette médaille d\'étain sous l\'ancre. À force de la frotter du pouce, il a presque effacé le visage de saint Antoine. Le thon n\'a jamais été consulté.');
COUPURE('journal_sel', 9, 'Le journal du soir, 26 juin 1939', 'Les Japonais tiennent le port chinois de Swatow, pris la semaine dernière. On demande aux étrangers de partir. Pour les habitants, le communiqué ne prévoit rien.\nÀ New York, le joueur de base-ball Lou Gehrig quitte le terrain à trente-six ans, malade. Il n\'avait pas manqué une partie en quatorze ans. Il a demandé lui-même à sortir.\nCuriosité : une taxe sur les paniers, annoncée lundi, retirée mardi, doublée mercredi. Les vanniers ont demandé à être prévenus le jeudi.');

/* ---------- objectifs ---------- */
OBJ(9, 'comptable', 'Décider quelqu\'un qui connaît la thonerie', () => 1, () => F.sel_vient, ['La patronne dit qu\'il y a deux clients. Je n\'en vois qu\'un.', 'Il n\'y a pas de poisson dans l\'aquarium. Il y a pourtant quelque chose qui regarde.', 'Regarde l\'aquarium, puis parle aux lunettes. Le comptable veut des chiffres justes : il y a cinq bateaux au mur et trois tonneaux. Une fois sorti, demande-lui s\'il tient le registre de Kessler, puis invite-le.']);
OBJ(9, 'passeur', 'Payer le passeur', () => F.sel_prix || F.sel_exp || G.s.seen['room:eau_mozia'], () => F.sel_paye, ['L\'homme au bonnet, près de la barque, ne prend pas de lires. Il veut une bonbonne pleine. Il y en a quatre à la taverne.', 'La patronne en donnerait bien une à qui lui dirait laquelle est la vraie. Lis les étiquettes. Lis aussi le bateau et le tonneau.', 'Garibaldi a débarqué à Marsala le 11 mai 1860, et le royaume d\'Italie date de 1861. La bonne étiquette est la troisième. Parle à la patronne, puis donne au passeur la bonbonne qu\'elle t\'offre.']);
OBJ(9, 'lagune', 'Obtenir que la lagune s\'ouvre', () => selSait(), () => F.sel_pass, [selSelon({ ruse: 'Rome a fermé la lagune par écrit. Rome peut donc la rouvrir par écrit.', equipe: 'Au bord de l\'eau, un douanier dirige des grenouilles. Il aimerait sûrement diriger autre chose.', action: 'Il y a des moments où ce douanier ne voit plus rien du tout.' }), selSelon({ ruse: 'Il y a un faussaire à la taverne. Il est vexé, et il lui faut un modèle. L\'avis est cloué près de la porte bleue.', equipe: 'Il lui faut un orchestre. À la taverne, la patronne connaît tout le monde, et elle a des bouteilles.', action: 'Le passeur sait à quel moment on passe. Il faut le lui demander. Et l\'avoir payé.' }), selSelon({ ruse: 'Identifie d\'abord la bonbonne : le faussaire sera flatté. Prends l\'avis, demande un laissez-passer au faussaire. Copie le style de Rome, faute comprise : an XVII, inventaire du thon, « il est ordonné », « embarquation », directeur général. Puis donne-le au douanier.', equipe: 'Demande à la patronne qui surveille la lagune, puis dis-lui qu\'il te faudrait un orchestre. Ensuite, dis au douanier qu\'on l\'attend. L\'air : trois fois le tonnelet, le verre, la bouteille ; puis trois fois la basse, la bouteille, le tonnelet.', action: 'Donne d\'abord au passeur la bonne bonbonne de la patronne. Demande-lui ensuite comment on passe sans permission. Puis monte dans la barque, et suis les courants.' })]);
OBJ(9, 'barque', 'Faire traverser tout le monde', () => F.sel_pass || F.sel_paye, () => G.s.seen['room:eau_tonnara'], ['Il faut le passeur payé, la lagune ouverte et le comptable décidé. Ensuite, c\'est une question de voisinage.', 'Le brigadier ne peut rester avec rien, ni avec personne. Il faut donc qu\'il ne descende presque jamais de la barque.', 'Emmène le brigadier et Quaglia. Reviens avec le brigadier. Emmène le brigadier et Bellafirma, et reviens encore avec le brigadier. Puis le brigadier et la bonbonne.']);
OBJ(9, 'cachette', 'Trouver le registre', () => G.s.seen['room:eau_tonnara'], () => has('registre'), ['Le comptable ne sait pas où on le range. Mais il l\'entend ranger tous les soirs.', 'Des marches, un couinement rond, un écho de casserole. Il n\'y a qu\'un endroit qui fasse tout ça.', 'C\'est le couvercle rond de la grande chaudière. Il faut que le garde n\'entende rien, puis envoyer la vapeur vers la machine à glace.']);
OBJ(9, 'garde', 'Assourdir le garde', () => F.sel_couine || F.sel_fin_oreille || F.sel_turi, () => F.sel_chante, ['Il a l\'oreille fine. C\'est même ce qui le fait souffrir.', 'Le prisonnier de la glacière chantait. Depuis qu\'il se tait, le garde revit.', 'Parle à la glacière, et dis à Turi ce que son frère pense de sa voix.']);
OBJ(9, 'turi', 'Libérer le frère de Nino', () => G.s.seen['room:eau_tonnara'], () => F.sel_libre, ['Il est dans la glacière, sous les chaudières. Elle est fermée à clé. La clé n\'est pas loin.', 'Elle pend dans le dos du garde. Une fois ses oreilles bouchées, il ne se retournera plus.', 'Quand Turi chante, prends la clé au garde avec le fouet, puis ouvre la glacière.']);

/* ================= LA TAVERNE ================= */
R('eau_taverne', {
  ch: 9, libre: 1, name: 'La taverne des Salines', bg: 'bg_eau_taverne', amb: 'cafe', music: 'palerme', sc: [668, 332, 1045, 713],
  walk: [[62, 842], [482, 778], [540, 745], [760, 735], [1000, 698], [1005, 668], [1212, 668], [1235, 690], [1370, 705], [1452, 726], [1620, 772], [1885, 822], [1880, 868], [1830, 895], [1755, 1000], [1682, 1010], [1636, 1045], [215, 1045], [196, 1012], [108, 985], [80, 900]],
  obs: [],
  fg: [],
  entry: { def: [1095, 700, 'f'], eau_mozia: [1095, 700, 'f'] },
  first: `La taverne des Salines. Il fait frais, ça sent le vin et le thon.
*enquete soupes`,
  actors: {
    fau: { c: 'FAU', x: 880, y: 812, flip: true, manies: [6], if: () => !G.s.seen['room:eau_tonnara'] && !F.sel_fauquai, talk: () => selFaussaire(), look: tour('Costume blanc, panama, une main qui dessine toute seule sur la nappe. On dirait un artiste qui attend des excuses.', 'Il vient de signer l\'addition. Avec le nom du maire.'), pensee: 'Aborder l\'homme au panama > Reparler au faussaire|Observer l\'homme au panama', on: { avis_sel: 'FAU: « Embarquation »... Qu\'on m\'apporte un siège.', bonbonne_sel: 'FAU: Une œuvre mineure. J\'étais jeune, et l\'étiquette aussi.', laissez_sel: 'FAU: Ne me le rendez pas. Un artiste ne reprend pas ses enfants.', photo: 'FAU: Six doigts ! C\'est elle. C\'est la machine. Elle met des doigts partout, comme un pâtissier met du sucre.', carnet_cire: 'FAU: Ceraulo ! Un grand homme. On me dit qu\'il est mort. J\'ai fait sa couronne. Enfin, le ruban.', '*': 'FAU: C\'est un vrai. Je ne peux rien pour vous.' } },
  },
  props: {
    avis: { img: 'pr_sel_avis', x: 968, y: 474, h: 94, n: 'l\'avis', if: () => !F.sel_avis, at: [975, 725, 'b'], near: 1, look: '« Ministère des Finances. Rome, le 19 juin 1939, an XVII. Il est ordonné à la lagune de rester fermée à toute embarquation, sauf service du sel et inventaire du thon. Buonocore, directeur général. »\nEmbarquation. Avec un q.\n*set sel_avislu', take: () => D('*pose mur\n*set sel_avis\n*give avis_sel\nIl tenait par quatre clous et par la peur du ministère. Les clous ont lâché les premiers.\nOST: Laissez la lagune fermée, au moins, en partant !'), pensee: 'Décrocher l\'avis|Lire l\'avis' },
    ardoise: { img: 'pr_sel_ardoise', x: 412, y: 474, h: 140, n: 'l\'ardoise', at: [440, 815, 'b'], near: 1, look: tour('« Thon. Thon froid. Thon d\'hier. Pour ceux qui n\'aiment pas le thon : le chat. »\nJe pense qu\'il manque un mot.', 'OST: Le chat vous tient compagnie pendant que les autres mangent ! Il manque toujours un mot, je n\'ai plus de craie !'), pensee: 'Lire le menu > Relire la dernière ligne' },
    comptable: { img: 'pr_sel_comptable', x: 1400, y: 800, h: 419, n: 'le comptable', if: () => F.sel_sorti && !F.sel_quai, at: [1290, 822, 'r'], talk: () => selComptable(), look: tour('Des lunettes rondes, un gros livre serré contre lui. Il compte les issues. Il y en a une. Il recompte.', 'Le livre, ce sont les comptes du thon. Il le tient comme on tient un enfant dans une gare.'), pensee: 'Parler au comptable|Observer le comptable' },
    journal: { img: 'pr_journal', x: 640, y: 556, h: 34, n: 'le journal du soir', if: () => !connait('journal_sel'), at: [650, 765, 'b'], look: 'Le journal du soir. Il est trois heures. Ils sont pressés d\'en finir avec cette journée.', take: async () => { await trouve('journal_sel'); await D('Quelqu\'un a déjà fait les mots croisés. Il a répondu « thon » partout.'); }, pensee: 'Prendre le journal|Regarder le journal' },
  },
  hs: {
    comptoir: { n: 'le comptoir', p: [[0, 492], [486, 515], [482, 748], [40, 818], [0, 700]], at: [330, 815, 'b'], talk: () => selPatronne(), look: 'Rouge, verni par trois générations de coudes. Derrière, un rideau, une cuisine et une voix.', pensee: { talk: 'Appeler la patronne > Rappeler la patronne', look: 'Regarder le comptoir' }, on: { bonbonne_sel: 'OST: Ce qui est donné est donné ! Surtout celle-là !', avis_sel: 'OST: Gardez-le, j\'en reçois un par semaine. J\'allume le four avec.', '*': 'OST: Si ça ne se mange pas, je n\'en veux pas dans ma cuisine !' } },
    bonbonnes: { n: 'les quatre bonbonnes', r: [42, 245, 268, 142], at: [250, 832, 'b'], near: 1, look: tour('Quatre bonbonnes, quatre étiquettes jaunies. Et quatre fois Garibaldi.\nLa première : « Bue par Garibaldi à Marsala, le 5 mai 1860. »\nLa deuxième : « Royaume d\'Italie. Bue par Garibaldi à Marsala, le 11 mai 1860. »', 'La troisième : « Bue par Garibaldi à Marsala, le 11 mai 1860. Il a trouvé ça fort. »\nLa quatrième : « Bue par Garibaldi à Marsala, le 11 mai 1860. Verrerie de Milan, 1898. »\n*set sel_etiq\nIl avait soif, ou il avait des admirateurs.', 'Le 5 mai, au nom du royaume, le 11 mai et trouvé fort, le 11 mai et soufflé en 1898. Une seule tient debout.'), take: 'OST: On ne touche pas à Garibaldi !', pensee: { take: 'Prendre une bonbonne', look: 'Lire les étiquettes > Lire les deux autres étiquettes > Comparer les étiquettes' } },
    bouteilles: { n: 'les bouteilles', r: [12, 398, 302, 100], look: 'Vides, rincées, rangées par taille. Quand on passe à côté, elles se touchent un peu, et ça fait presque un air.' },
    lombard: { n: 'le grand bateau', r: [565, 122, 248, 222], at: [690, 770, 'b'], near: 1, look: 'Une plaque : « Le Lombardo, échoué dans le port de Marsala le 11 mai 1860, avec la moitié des Mille de Garibaldi. » L\'autre moitié était sur le bon bateau.\nIl y a une cheminée de moins sur le modèle. L\'artiste avait surtout vu des chalutiers.\n*set sel_date', pensee: 'Lire la plaque du grand bateau' },
    bat2: { n: 'le petit bateau vert', r: [565, 342, 135, 105], look: 'La Concetta. Coulée deux fois, repeinte trois fois.' },
    bat3: { n: 'le bateau rouge et blanc', r: [778, 292, 162, 158], look: 'La Patience de ma belle-sœur. C\'est le nom. Il est peint à l\'arrière, en toutes lettres.' },
    bat4: { n: 'le bateau jaune', r: [1262, 188, 185, 172], look: 'La Provvidenza. Chargée de lupins. En Sicile, on ne donne plus ce nom à un bateau quand on sait lire.' },
    bat5: { n: 'le petit bateau bleu', r: [1250, 360, 125, 72], look: 'Il n\'a pas de nom. Quelqu\'un a écrit dessous : « Rentré. » C\'est le plus beau des cinq.' },
    table1: { n: 'la grande table', r: [492, 548, 280, 165], at: [640, 770, 'b'], look: 'Une nappe à carreaux. On a dessiné un profil dans chaque carreau blanc. Dans chaque carreau rouge aussi, mais c\'est moins net.' },
    table2: { n: 'l\'autre table', r: [780, 545, 215, 130], look: 'Une assiette vide, un verre plein, une addition signée. L\'homme au panama mange avant de boire, et ne paie qu\'à moitié.' },
    tonneaux: { n: 'les trois tonneaux', p: [[1222, 458], [1318, 455], [1330, 440], [1448, 445], [1450, 538], [1480, 542], [1475, 695], [1385, 690], [1375, 662], [1238, 652]], at: [1330, 735, 'b'], near: 1, look: '« Maison fondée en 1858, sous le roi des Deux-Siciles. Fournisseur du royaume d\'Italie depuis le 17 mars 1861, jour de sa naissance. »\nIls n\'ont pas perdu une matinée.\n*set sel_roy', pensee: 'Lire l\'inscription des tonneaux' },
    aquarium: { n: 'l\'aquarium', p: [[1492, 240], [1620, 170], [1920, 100], [1920, 640], [1500, 602]], at: [1610, 825, 'b'], look: () => selAquarium(), talk: async () => { if (!F.sel_vu) await selAquarium(); await selLunettes(); }, pensee: { talk: 'Parler à travers l\'aquarium', look: 'Chercher le second client > Regarder les lunettes' } },
    muret: { n: 'le muret', r: [1460, 602, 440, 185], look: 'De la pierre de la lagune, pleine de coquillages. L\'aquarium est posé sur ses propres ancêtres.' },
    voute: { n: 'la voûte', r: [560, 0, 900, 110], look: 'Un ancien chai. Le vin l\'a quitté il y a vingt ans. L\'odeur a gardé la place.' },
    porte: { n: 'la porte bleue', r: [1020, 268, 162, 325], at: [1095, 695, 'b'], exit: 'eau_mozia', look: 'Bleue contre les mouches, dit-on. J\'en vois quatre, posées dessus. Elles ne sont pas d\'ici.', pensee: 'Sortir vers la lagune' },
  },
});
async function selAquarium() {
  if (F.sel_sorti) return D('Des algues, de l\'eau verte. C\'est un aquarium qui a perdu son seul intérêt.');
  if (F.sel_vu) return D('Les lunettes reculent d\'un pas. Les algues ne suffisent plus à les cacher.');
  F.sel_vu = 1; await D(`La voix vient de derrière cette vitre. Je ne vois que des algues.
*wait 500
Tiens, au fond à droite. Deux gros yeux ronds. Couverts de buée.
*wait 700
Les poissons ne portent pas de lunettes.
Monsieur, je vois vos lunettes.`);
}
async function selLunettes() {
  if (F.sel_sorti) return D('Il n\'y a plus que des algues. Et elles n\'ont pas d\'opinion.');
  await D(F.sel_calcul ? 'QUA: Je n\'ai pas bougé. Je recompte. Aidez-moi.' : `QUA: Il n'y a personne !
C'est ce que je dirais aussi.
QUA: Vous êtes en gris ?
En cuir. Et je transpire.
QUA: Je sortirai quand le compte sera juste. À travers cette vitre, monsieur, je vois tout en double.
QUA: Les bateaux, là, au mur. Combien en voyez-vous de votre côté ?
*set sel_calcul`);
  if (await choose(['Il y a quatre bateaux au mur.', 'Il y a cinq bateaux au mur.', 'Il y a six bateaux au mur.']) !== 1) return D('QUA: Non. Non, non. On m\'a dit un autre nombre, quand je suis entré. Ne me dites pas à peu près, monsieur ! C\'est avec des à-peu-près qu\'on enterre les gens !');
  await D('QUA: Cinq. Oui. Deux et trois. C\'est bien, cinq. ... Et des tonneaux ?');
  if (await choose(['Deux.', 'Trois.', 'Quatre, avec moi.']) !== 1) return D('QUA: Vous avez dit ça trop vite. Regardez-les. Ils sont là, ils ne demandent que ça !');
  const q = ROOMS.eau_taverne.props.comptable; q.clip = [[0, 0], [1484, 0], [1484, 603], [1453, 603], [1453, 1080], [0, 1080]]; q.ombre = 0;   // derrière l'aquarium et son muret, on ne le voit pas
  await D(`QUA: Trois.
*wait 500
QUA: Cinq et trois, huit. Un monsieur qui sait compter jusqu'à huit ne peut pas être envoyé par eux. Ils disent toujours « quelques-uns ».
*walk 1180 905 r
*bouge comptable 160 -85 1
*set sel_sorti
*sfx step
*bouge comptable -30 -85 1300`);
  q.clip = null; delete q.ombre; await D(`*bouge comptable 0 0 600
Il sort de derrière l'aquarium, de profil, un gros livre serré contre lui.
QUA: Ragionier Quaglia. Comptable du thon.
*pts sel_sorti 10`);
}
async function selComptable() {
  await tree('sel_qua', [
    { q: 'De quoi avez-vous peur ?', a: `QUA: De vendredi.
QUA: Je tiens les comptes de monsieur Kessler. Samedi, au milieu des frais de transport, il m'a dicté : « Quaglia, R., comptable. Décès, 30 juin. Couronne : quarante lires. »
Et vous avez écrit ?
QUA: ... Dans la colonne de droite.
*wait 500
QUA: J'ai même souligné. On souligne toujours les totaux.` },
    { q: 'Vous tenez le registre de Kessler ?', a: `QUA: Je tiens les comptes du thon. Il n'y a plus de thon depuis huit ans, mais personne ne m'a dit d'arrêter.
QUA: L'autre registre, le vrai, est à la thonerie. Je l'écris le matin, je le rends le soir. Lui, il ne sort jamais.
QUA: Je n'ai pas faussé un seul chiffre, monsieur. Ce qu'ils achetaient, je ne l'ai pas demandé. Ce n'était pas dans ma colonne.
*set sel_reg` },
    { q: 'Combien sont-ils, là-bas ?', a: `QUA: Un, la journée. À six heures, la vedette revient avec quatre autres.
QUA: Et il y a celui de la glacière. Il chantait. On me l'a fait inscrire dans les fournitures.` },
    { q: 'Venez avec nous.', if: () => G.s.seen['sel_qua:1'] && !F.sel_vient, keep: 1, a: `QUA: Là-bas ? Où ils sont ?
Sans vous, je cherche un livre dans une usine. Avec vous, je le trouve.
QUA: Quelles sont mes chances ? Un chiffre, monsieur.
Une sur deux.
*wait 500
QUA: Une sur deux ! Depuis samedi, j'en étais à zéro.
Il referme son livre.
QUA: J'attendrai près de la barque. Dites aux autres de ne pas me parler, je risque de tout avouer.
*set sel_vient
*pts sel_vient 5` },
    { q: 'Respirez.', end: 1 },
  ]);
  if (F.sel_vient && !F.sel_quai) await D('*noir\n*sfx porte\n*wait 500\n*set sel_quai\n*jour');   // il part devant, vers la barque
}
async function selFaussaire() {
  if (!F.sel_fauvu) { F.sel_fauvu = 1; await D(`FAU: Si vous venez pour un portrait, je suis en deuil.
De qui ?
FAU: De moi.
*geste FAU 7
FAU: Cavalier Oreste Bellafirma. Faussaire. Trente et un ans de métier. Vous avez sûrement admiré un de mes Titien.
Je suis professeur d'archéologie.
FAU: Alors un de mes vases.`); }
  await tree('sel_fau', [
    { q: 'Qui vous a mis en deuil ?', a: `FAU: Une machine ! Monsieur Kessler l'a fait venir de Berlin. Elle avale des images et elle en rend.
FAU: Elle a avalé les miennes. Trois mille signatures, quarante tableaux, sans me demander. Maintenant elle fait du Bellafirma à la chaîne.
C'est ressemblant ?
FAU: C'est la moyenne de moi, monsieur ! La moyenne ! Et elle ajoute un doigt.
*set sel_machine` },
    { q: 'Vous avez travaillé pour Kessler ?', a: `FAU: Huit ans. Des étiquettes, des passeports, des lettres d'amour. Et une carte, dans son registre. Une aquarelle. La seule belle page du livre.
Une carte de quoi ?
FAU: De la lagune. Il m'a fait peindre une croix au milieu, là où il n'y a rien. J'ai demandé pourquoi. On m'a répondu par une machine.
FAU: Je ne l'ai pas signée, cette carte. Je voudrais la revoir.
*set sel_carte` },
    { q: 'Ces bonbonnes, elles sont de vous ?', if: () => F.sel_bonb, a: `FAU: Les quatre.
*wait 300
Les quatre ? J'ai pourtant trouvé la vraie.
FAU: Vous avez trouvé la meilleure. Pour les trois autres, j'ai laissé une faute. Par honnêteté. La troisième, je l'ai faite un soir où j'étais amoureux.
FAU: Garibaldi buvait de l'eau, professeur. Mais allez vendre ça.
*wait 500
J'ai donné ma parole d'expert à une bouteille de l'année dernière.
FAU: Un professeur d'université ! Trompé à la main ! Vous n'imaginez pas le bien que vous me faites.
*geste FAU 7
*set sel_flatte
*pts sel_flatte 5` },
    { q: 'Il me faudrait un laissez-passer pour la lagune.', if: () => voie('ruse') && selSait() && !has('laissez_sel') && !F.sel_pass, keep: 1, a: () => selFaux() },
    { q: 'Accompagnez-nous à la thonerie.', if: () => F.sel_carte && !F.sel_fauvient, a: `FAU: Pour revoir ma carte ? J'y serais allé à la nage. Mais j'ai des chaussures neuves.
FAU: Je vous préviens, il y a un douanier. Il me cherche depuis onze ans.
Et il ne vous a pas trouvé ?
FAU: Nous jouons aux cartes le dimanche. Il me cherche en semaine.
*set sel_fauvient` },
    { q: 'Je vous laisse à votre deuil.', end: 1 },
  ]);
}
async function selPatronne() {
  await tree('sel_ost', [
    { q: 'Deux clients ? J\'en vois un.', if: () => !F.sel_sorti, a: `OST: Le panama, à la table ! Et le petit avec ses lunettes ! Il est entré à midi, il a commandé une eau plate, et il n'est pas ressorti !
Où est-il ?
OST: Près de l'eau, il a dit !` },
    { q: 'Où est la thonerie ?', a: `OST: De l'autre côté de la lagune ! Fermée depuis huit ans ! Le thon ne passe plus !
On y livre pourtant de la glace, m'a-t-on dit.
OST: Deux fois par semaine ! Le livreur dit que c'est pour un ténor ! Moi, je dis que quand un homme livre de la glace à un ténor, il faut qu'il boive moins !` },
    { q: 'Ces bonbonnes, elles se vendent ?', if: () => !F.sel_bonb, keep: 1, a: () => selExpertise() },
    { k: 'garde', q: 'Qui surveille cette lagune fermée ?', if: () => selSait() && !F.sel_pass, a: `OST: Placido ! Le brigadier ! Il surveille surtout les grenouilles ! Il leur donne le départ, et elles partent !
Il dirige des grenouilles ?
OST: On dirige ce qu'on a !
*set sel_placido` },
    { k: 3, q: 'Il me faudrait un orchestre.', if: () => voie('equipe') && (F.sel_ferme || F.sel_placido) && !F.sel_prep && !F.sel_pass, keep: 1, a: () => selCommande() },
    { k: 4, q: 'Qu\'est-ce qu\'on mange ?', a: `OST: Du thon !
Il ne passe plus.
OST: Celui-là s'est arrêté !` },
    { k: 5, q: 'Merci, madame.', end: 1 },
  ]);
}
async function selExpertise() {
  await D(F.sel_exp ? 'OST: Alors, monsieur l\'expert ? Laquelle ?' : `OST: Jamais ! C'est mon héritage ! Il y en a une vraie et trois fausses, et mon mari est mort sans me dire laquelle !
OST: Celui qui trouve la vraie, je lui en donne une des trois autres !
*set sel_exp`);
  const i = await choose(['La première.', 'La deuxième.', 'La troisième.', 'La quatrième.', 'Je n\'ai pas fini de lire.']);
  if (i === 4) return D('OST: Lisez, lisez ! Elles attendent depuis 1860 !');
  if (i === 0) return D('OST: Le 5 mai ? Mon beau-père disait que ce jour-là, il était encore à Gênes, à chercher ses bottes !\nIl faudrait savoir quel jour il a débarqué. C\'est peut-être écrit quelque part.');
  if (i === 1) return D('OST: Le royaume d\'Italie ? En 1860 ? Il n\'était pas né ! C\'est marqué sur mes tonneaux !');
  if (i === 3) return D('OST: Milan, 1898 ? Il était mort, le pauvre ! Il aurait eu du mérite !');
  F.sel_bonb = 1; await D(`Bon jour, pas de royaume, pas de verrerie. C'est la troisième.
*wait 400
OST: « Il a trouvé ça fort. » Je le savais ! Mon mari pleurait devant celle-là !
OST: Prenez la première ! C'est du bon, il est de l'année !
*give bonbonne_sel
À sa table, l'homme au panama s'est mis à tousser dans son mouchoir. Il a les épaules qui tremblent.
*pts sel_bonb 10`);
}
async function selCommande() {
  await D(`OST: Un orchestre ? Qui est mort ?
Personne.
OST: Alors ce sera plus cher !
C'est pour le brigadier.
*wait 500
La voix ne crie plus. C'est la première fois.
OST: Placido ? Oh. ... Il vient le jeudi. Il me demande de choquer deux verres, et il écoute. Vingt ans que je choque des verres pour cet homme.
OST: Prenez les bouteilles. Et le tonnelet. J'appelle le boulanger, il a un accordéon. Mes neveux ont une chaise qui grince. Pour les chœurs, il y a les saliniers.
FAU: Je ferai le public. Je l'ai déjà fait, à Milan, en 1912. J'étais quarante personnes.
*set sel_prep
*set sel_fauvient
*pts sel_prep 10`);
}
async function selFaux() {
  if (!F.sel_flatte) return D(F.sel_bonb ? 'FAU: On me demande un papier, comme à un guichet. Demandez-moi plutôt des nouvelles de mes œuvres. Il y en a quatre sur cette étagère.' : 'FAU: Allez voir la machine ! Elle fait ça très bien, il paraît ! Avec onze doigts !\nIl faudrait d\'abord que quelqu\'un admire son travail. Il doit y en avoir par ici.');
  if (!has('avis_sel')) return D('FAU: Et je copie quoi ? L\'air du temps ? Il me faut un modèle. Le ministère a une façon à lui d\'être désagréable.');
  await D(F.sel_essai ? 'FAU: Reprenons. Soyez froid. Soyez vague. Soyez Rome.' : `Je lui tends l'avis. Il le tient par les coins.
FAU: Un beau papier. Une encre pauvre. Et ça : « embarquation ». Avec un q.
On la corrige ?
FAU: Malheureux ! La machine la corrigerait ! C'est à ça qu'on la reconnaît : elle n'a jamais honte.
FAU: Un faux ne doit pas être juste. Il doit être aussi faux que le vrai. Dictez, professeur. Moi, je fais les pleins et les déliés.
*set sel_essai`);
  const ok = await essai('faux', { titre: 'À la manière de Rome', aide: 'Cliquez sur chaque ligne pour changer de formule. Tout ce que Rome aime est dans l\'avis de fermeture.', entete: 'MINISTÈRE DES FINANCES', signature: 'Buonocore', bouton: 'Sécher et sceller', lignes: [
    { nom: 'Rome, le', choix: ['26 juin 1939, an XVIII', '26 juin 1939, an XVII', '26 juin, vers trois heures'], bon: 1, non: 'FAU: Lundi dernier, ils étaient en l\'an XVII. On ne vieillit pas si vite, même là-bas.' },
    { nom: 'Formule', choix: ['Il est ordonné à ces messieurs', 'Nous serions heureux que ces messieurs', 'Prière à ces messieurs'], bon: 0, non: 'FAU: Un ministère heureux ! On vous arrêterait pour moins que ça.' },
    { nom: 'Mission', choix: ['d\'aller admirer la vue', 'de procéder à l\'inventaire du thon', 'de fouiller partout'], bon: 1, non: 'FAU: Relisez les exceptions. Il y a le sel, et il y a autre chose.' },
    { nom: 'Moyen', choix: ['avec une embarcation', 'avec un petit bateau', 'avec une embarquation'], bon: 2, non: 'FAU: Trop juste ! Personne n\'écrit comme ça, à Rome !' },
    { nom: 'Signé', choix: ['le directeur général', 'le directeur', 'un ami'], bon: 0, non: 'FAU: Il a mis trente ans à devenir général. Ne lui enlevez pas ça.' }] });
  if (!ok) return D('FAU: On fera mieux tout à l\'heure. Même Michel-Ange avait des lundis.');
  await D(`*sfx papier
FAU: Et maintenant, le ruban. Le sceau. Un peu de cendre, pour l'autorité.
Il fait sécher la feuille en la berçant. Il n'est plus en deuil du tout.
*give laissez_sel
FAU: Vous voyez ce B, à Buonocore ? Il y a trente et un ans dans ce B. Demandez à votre machine de mettre trente et un ans dans un B.
*set sel_fauvient
*pts sel_faux 15`);
}

/* ================= LES SALINES ================= */
R('eau_mozia', {
  ch: 9, name: 'Les salines, face à Mozia', bg: 'bg_eau_mozia', amb: 'lagune', music: 'lagune', sc: [740, 235, 1000, 495],
  walk: [[205, 770], [300, 742], [900, 740], [1000, 728], [1200, 733], [1500, 745], [2560, 745], [2520, 800], [2560, 860], [2580, 920], [2530, 990], [2440, 995], [2325, 1045], [400, 1045], [335, 1036], [280, 1010], [262, 950], [215, 912], [205, 850]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 620], [62, 628], [70, 692], [128, 688], [128, 730], [104, 790], [190, 792], [188, 830], [150, 868], [104, 890], [130, 912], [200, 925], [262, 975], [275, 1032], [335, 1040], [388, 1080], [0, 1080]] }, { z: 2000, p: [[2858, 530], [2826, 640], [2790, 560], [2806, 700], [2770, 760], [2700, 640], [2742, 790], [2640, 712], [2738, 830], [2572, 757], [2700, 838], [2600, 868], [2690, 872], [2650, 905], [2700, 925], [2560, 946], [2536, 1000], [2452, 990], [2340, 1045], [2318, 1080], [2858, 1080]] }],
  entry: { def: [2380, 850, 'l'], eau_taverne: [2380, 850, 'l'], eau_tonnara: [620, 850, 'r'], fin: [900, 890, 'r'] },
  first: `La lagune. Rose, plate, avec des moulins. On dirait déjà le soir.
*wait 500
Je regarde ma montre. Trois heures vingt-cinq.
LEI: Le soleil sur l'eau, c'est un mirage. Le vrai est encore haut. Regardez les ombres, sous le moulin.
*wait 400
LEI: Écoutez. Pas une vague, pas un clapot. Il y a deux mille hectares d'eau, et on dirait qu'elle retient son souffle.
Au bord de la route, un douanier lève les bras. Les grenouilles se taisent.`,
  actors: {
    lei: { c: 'LEI', x: 1010, y: 838, if: () => !F.sel_fin && !F.sel_embarque, talk: () => selLeila(), look: 'Elle a retroussé son pantalon. Elle écoute la lagune comme on écoute un moteur suspect.', pensee: 'Parler à Leïla|Regarder Leïla', on: { bonbonne_sel: 'LEI: C\'est pour boire ou pour payer ?\nPour payer.\nLEI: Dommage.', laissez_sel: 'LEI: Il a fait la faute exprès ?\nIl y tient beaucoup.\nLEI: C\'est la première fois que j\'aime un faux.', avis_sel: 'LEI: Ils ont le droit de fermer une lagune ?\nIls ont un tampon.', '*': 'LEI: J\'écoute l\'eau, Jones. Gardez-le.' } },
    pas: { c: 'PAS', x: 720, y: 800, if: () => !F.sel_fin && !F.sel_noye, talk: () => selPasseur(), look: tour('Le passeur. Un bonnet, une ceinture rouge, le regard au large. Je crois qu\'il parle. Je ne vois pas à qui.', 'Il a craché dans l\'eau, à l\'instant. Pour lui, c\'est une phrase entière.'), pensee: 'Parler au passeur > Reparler au passeur|Observer le passeur', on: { bonbonne_sel: () => selPayer(), avis_sel: 'PAS: Je ne lis pas.\n*wait 300\nPAS: Je sais. Mais je ne lis pas.', laissez_sel: 'PAS: Pas à moi. À celui qui remue les bras.', registre: 'PAS: Plus tard.', '*': 'PAS: Non.' } },
    dou: { c: 'DOU', x: 1520, y: 806, flip: true, manies: [6], if: () => !F.sel_fin && !F.sel_noye, talk: () => selDouanier(), look: tour('Un douanier en uniforme, casquette vissée, par trente-quatre degrés. Il dirige la lagune, d\'un doigt. Un moulin grince, il lui fait signe d\'attendre.', 'La main gauche retient les grenouilles. La droite encourage le vent. Il a l\'air heureux. Ça ne doit pas être dans le règlement.'), pensee: 'Aborder le douanier > Reparler au douanier|Écouter ce que dirige le douanier', on: { laissez_sel: () => selRuse(), avis_sel: 'DOU: Remettez-le où il était. C\'est un très mauvais texte, mais il est officiel.', bonbonne_sel: 'DOU: Jamais en service. En revanche, si vous vouliez bien souffler dans le goulot... Non. Rien.', '*': 'DOU: Rien à déclarer ? Alors silence, s\'il vous plaît. Nous sommes en plein adagio.' } },
    fau: { c: 'FAU', x: 1850, y: 870, flip: true, if: () => F.sel_fauquai && !F.sel_fin, talk: 'FAU: Je me tiens à cent pas du brigadier, à contre-jour. C\'est notre convention. En semaine, il ne me voit pas.', look: 'Il époussette ses chaussures neuves et regarde la lagune comme un tableau qu\'il pourrait améliorer.', pensee: 'Parler à Bellafirma|Regarder Bellafirma' },
    lei2: { c: 'LEI', x: 1400, y: 560, deco: 1, look: 0, manies: [], if: () => F.sel_embarque && !F.sel_fin },   // déjà loin sur la chaussée
    // le retour : ils sont là quand l'image s'éclaire
    leif: { c: 'LEI', x: 760, y: 860, deco: 1, look: 0, if: () => F.sel_fin }, ninf: { c: 'NIN', x: 1560, y: 900, flip: true, deco: 1, look: 0, if: () => F.sel_fin }, douf: { c: 'DOU', x: 1900, y: 860, flip: true, deco: 1, look: 0, if: () => F.sel_fin }, fauf: { c: 'FAU', x: 2060, y: 900, flip: true, deco: 1, look: 0, if: () => F.sel_fin }, pasf: { c: 'PAS', x: 350, y: 850, deco: 1, look: 0, if: () => F.sel_fin },
  },
  props: {
    // l'orchestre derrière le grand tas de sel, la vaisselle sur le muret
    orchestre: { img: 'pr_sel_orchestre', x: 2546, y: 552, h: 136, z: 3, ombre: 0, clip: [[2300, 380], [2790, 380], [2790, 548], [2750, 548], [2700, 514], [2640, 476], [2580, 440], [2552, 424], [2530, 436], [2470, 470], [2400, 508], [2325, 548], [2300, 548]], if: () => F.sel_orch }, basse: { img: 'it_bonbonne_sel', x: 1099, y: 641, h: 46, z: 4, ombre: 0, if: () => F.sel_vaisselle && !F.sel_embarque }, vaisselle: { img: 'pr_sel_vaisselle', x: 1167.5, y: 631, h: 66, z: 4, ombre: 0, if: () => F.sel_vaisselle && !F.sel_fin },
    // la barque quand elle navigue : l'eau à sa place, la coque entière, puis son bord devant les jambes
    sansbarque: { img: 'pr_sel_sansbarque', x: 435, y: 712, h: 197, z: 1, ombre: 0, if: () => F.sel_noye }, coque: { img: 'pr_sel_barque', x: 435, y: 712, h: 197, z: 500, ombre: 0, if: () => F.sel_noye }, bord: { img: 'pr_sel_barqueav', x: 435, y: 712, h: 197, z: 640, ombre: 0, if: () => F.sel_noye },
    noye: { img: 'pr_sel_noye', x: 1010, y: 596, h: 44, z: 510, ombre: 0, if: () => F.sel_noye === 2 }, casquette: { img: 'pr_sel_casquette', x: 800, y: 634, h: 26, z: 650, ombre: 0, if: () => F.sel_noye === 2 || F.sel_noye === 3 }, bonne: { img: 'it_bonbonne_sel', x: 492, y: 588, h: 46, z: 588, ombre: 0, if: () => F.sel_noye === 4 },   // au dernier voyage, la bonbonne est entre le comptable et moi
    hamecon: { img: 'it_hamecon_sel', x: 2010, y: 742, h: 15, z: 5, ombre: 0, if: () => !connait('hamecon_sel') },
    comptable: { img: 'pr_sel_comptable', get x() { return F.sel_noye === 4 ? 452 : 470; }, get y() { return F.sel_noye === 4 ? 597 : 838; }, get h() { return F.sel_noye === 4 ? 142 : 300; }, n: 'le comptable', if: () => F.sel_quai && !F.sel_fin, at: [560, 860, 'l'], talk: () => D('QUA: Onze pas jusqu\'à la barque. Je les ai faits quatre fois. Quarante-quatre. Je ne parle à personne, monsieur. Même pas à vous.'), look: 'Il tourne le dos à l\'uniforme, et il remue les lèvres. Il en est à deux cent douze.', pensee: 'Parler à Quaglia|Regarder Quaglia compter' },
    turi: { img: 'pr_sel_turi', x: 1130, y: 880, h: 330, n: 'Turi', if: () => F.sel_fin, talk: 'TUN: La donna è...\nNIN: Mobile !\nTUN: Je sais ! Je prenais mon élan !', look: 'Deux frères, un seul nez. Il a gardé la couverture, et personne n\'a osé la lui reprendre.', at: [1010, 895, 'r'] },
    quaglia2: { img: 'pr_sel_comptable', x: 560, y: 870, h: 312, n: 'Quaglia', if: () => F.sel_fin, talk: 'QUA: Huit. Je nous ai comptés. Huit !', look: 'Il serre toujours les comptes du thon contre lui. Mais il a cessé de les compter.', at: [670, 885, 'l'] },
  },
  hs: {
    barque: { n: 'la petite barque', p: [[298, 552], [350, 548], [655, 528], [665, 540], [648, 600], [360, 632], [320, 632]], at: [570, 780, 'b'], use: () => selBarque(), look: 'Une barque plate, trois places. Quatre si personne ne respire. Elle s\'appelle « La Petite ». Il doit donc y en avoir une grande.', pensee: { use: 'Monter dans la barque', look: 'Examiner la barque' } },
    borne: { n: 'la borne', r: [112, 518, 88, 78], look: 'Une borne d\'amarrage, taillée dans un bloc antique. Un temple a fini en portemanteau à bateaux.' },
    quai: { n: 'le petit quai', r: [40, 598, 215, 80], look: 'Quatre assises de tuf, à sec d\'un côté, mouillées de l\'autre. Il sépare très proprement deux façons d\'avoir chaud.' },
    soleil: { n: 'le soleil', r: [625, 395, 112, 66], look: tour('Il est posé sur l\'horizon. Il ne descend pas. Il attend quelqu\'un.', 'J\'ai planté un bâton dans le sable en arrivant. L\'ombre n\'a pas bougé. Je retire le bâton. On n\'est pas obligé de tout savoir.', 'Toujours là.'), pensee: 'Regarder le soleil > Vérifier le soleil' },
    mont: { n: 'la montagne', r: [90, 368, 400, 105], look: 'Une montagne bleue, au bout de l\'eau. Vénus y avait un temple. Les marins montaient lui dire merci, et ils redescendaient ruinés.' },
    ile: { n: 'l\'île de Mozia', r: [862, 352, 712, 128], look: tour('Mozia. Les Phéniciens y ont tenu trois siècles et demi. Denys de Syracuse a tout rasé en 397 avant notre ère. Depuis, elle vend du vin et des souvenirs.', 'De loin, on dirait une ville. C\'est la chaleur. Quand on approche, il n\'y a que des pierres et une maison d\'Anglais.') },
    route: { n: 'la chaussée', p: [[1000, 700], [1010, 650], [1330, 540], [1400, 495], [1500, 510], [1575, 555], [1560, 640], [1480, 680], [1500, 725], [1000, 725]], at: [1280, 765, 'b'], look: 'Une route phénicienne, posée dans la lagune. Presque deux kilomètres jusqu\'à la terre ferme. Les charrettes du raisin s\'en servent encore, avec de l\'eau jusqu\'aux moyeux les années humides.\nVingt-six siècles, et pas un nid-de-poule.', use: 'DOU: Halte ! La route aussi est fermée ! Elle passe par la lagune !', pensee: { use: 'Prendre la route de Mozia', look: 'Examiner la chaussée' } },
    moulin1: { n: 'le petit moulin', r: [1838, 288, 172, 208], look: 'Il tourne à l\'envers de l\'autre. Le douanier lui a déjà fait trois remarques.' },
    moulin2: { n: 'le grand moulin', p: [[2170, 170], [2240, 60], [2310, 30], [2370, 170], [2440, 20], [2510, 40], [2600, 130], [2600, 215], [2560, 330], [2450, 440], [2360, 430], [2240, 350]], look: 'Six ailes de bois. Il pompe l\'eau d\'un bassin à l\'autre, et l\'eau s\'en va en laissant ses affaires. C\'est ce qu\'on appelle le sel.' },
    sel1: { n: 'le petit tas de sel', r: [2020, 445, 250, 90], look: 'Du sel de l\'année. Il est encore rose. Il prendra l\'air de tout le monde en séchant.' },
    sel3: { n: 'le grand tas de sel', p: [[2325, 548], [2552, 425], [2750, 548]], look: 'Trois mètres de sel, montés à la pelle. L\'homme qui a fait ça doit avoir de très beaux bras, et très mal au dos.', pensee: 'Regarder le grand tas de sel' },
    sel2: { n: 'la croûte de sel', p: [[1700, 708], [1950, 700], [2320, 705], [2320, 740], [2120, 752], [2000, 752], [1700, 738]], at: [2000, 772, 'b'], geste: 'crouch', look: () => D(connait('hamecon_sel') ? 'Du sel. Et une petite coupure au pouce. Les deux ne s\'entendent pas.' : 'L\'eau s\'en va, le sel reste. Au bord, dans la croûte, il y a quelque chose de vert, gros comme un doigt.'), take: async () => { if (await trouve('hamecon_sel')) await D('*pose crouch\nJe gratte la croûte de sel, au bord du bassin.\n*wait 300\nAïe.\nUn hameçon. De bronze. Phénicien. Il attendait depuis vingt-six siècles, et c\'est moi qu\'il attrape.'); else await D('Du sel. Et une petite coupure au pouce. Les deux ne s\'entendent pas.'); }, pensee: { take: 'Gratter la croûte de sel', look: 'Regarder la croûte de sel' } },
    bassins: { n: 'les bassins roses', p: [[1600, 575], [2000, 570], [2640, 680], [2640, 735], [1640, 735], [1590, 660]], look: 'L\'eau est rose à cause d\'une algue minuscule. Leïla en a goûté. Elle a dit : « C\'est de la mer, mais on a perdu la recette. »' },
    figue: { n: 'les figues de Barbarie', p: [[60, 690], [185, 790], [180, 850], [100, 880], [60, 800]], look: 'Elles viennent du Mexique. La Sicile les a adoptées, et depuis elles piquent en sicilien.' },
    maison: { n: 'la taverne', p: [[2445, 390], [2700, 300], [2858, 295], [2858, 480], [2760, 480], [2600, 430], [2450, 480]], at: [2500, 790, 'b'], exit: 'eau_taverne', look: 'La taverne des Salines. Une porte, un toit, une odeur de thon qui vient à votre rencontre.', pensee: 'Retourner à la taverne' },
  },
});
async function selLeila() {
  await tree('sel_lei', [
    { q: 'Vous étudiez toujours les reflets ?', a: `LEI: Non. Le son, maintenant. J'ai chanté une note, tout bas, au ras de l'eau.
Et alors ?
LEI: L'eau a fait un rond.
C'est normal.
LEI: Loin, Jones. Là-bas. Au milieu.` },
    { q: 'Que dit le carnet du graveur ?', a: () => D(`LEI: Trente-sept visages livrés à la thonerie. Ensuite, plus rien. Il me faut les dates et les bateaux.
${F.cire === 'vivant' ? 'LEI: Les quatre pages de Ceraulo sont cousues dans ma doublure. Si on me fouille, il faudra aussi me recoudre.' : 'LEI: Et nous n\'avons pas de témoin. Seulement un vieux monsieur qui fait des confitures.\nVous m\'en voulez ?\nLEI: Demandez-moi en hiver.'}`) },
    { q: 'Et Vale, dans tout ça ?', a: `LEI: Il venait par ici, autrefois. Il ne m'en a jamais parlé. J'ai trouvé des factures de bateau dans un dictionnaire, à la lettre M.
M comme Mozia ?
LEI: M comme « mieux vaut ne pas demander ». C'est ce qu'il avait écrit dessus.` },
    { q: 'Vous venez en barque ?', if: () => F.sel_prix, a: `LEI: Il y a trois places, et vous avez invité tout le canton. J'irai à pied.
À pied ?
LEI: L'eau m'arrive au genou, Jones. Je me demande depuis une heure pourquoi vous cherchez une barque.
*wait 500
Il y a un comptable qui ne sait pas nager, et des chaussures neuves.
LEI: Alors bonne chance.
*set sel_apied` },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function selPasseur() {
  await tree('sel_pas', [
    { q: 'Bonjour. Belle journée.', a: `*wait 700
PAS: Non.` },
    { q: 'Vous pourriez me faire traverser ?', a: `PAS: Oui.
*wait 600
Et vous le feriez ?
PAS: Une bonbonne.
De quoi ?
PAS: Pleine.
*set sel_prix` },
    { q: 'La lagune est fermée, paraît-il.', a: `PAS: Je suis né dedans.
*wait 400
PAS: Demandez-lui, à lui. C'est lui qui tient le papier. Moi, je tiens la rame.` },
    { q: 'Vous allez souvent à la thonerie ?', if: () => F.sel_prix, a: `PAS: Avant, oui. Pour le thon.
Et maintenant ?
PAS: Ils ont leur vedette. Elle fait du bruit. Le poisson est parti. Mes fils aussi.
C'est la plus longue phrase que je lui aie entendue. Il a l'air d'avoir besoin de s'asseoir.` },
    { q: 'Je vous ai apporté une bonbonne.', if: () => has('bonbonne_sel'), keep: 1, a: () => selPayer() },
    { q: 'Et si on passait sans permission ?', if: () => voie('action') && F.sel_paye && selSait() && !F.sel_prep && !F.sel_pass, keep: 1, a: `*wait 500
Il regarde le douanier. Il regarde l'eau. Il me regarde.
PAS: Quand il ferme les yeux.
Il ferme les yeux ?
PAS: Au largo. C'est triste, alors il ferme les yeux. On a trois minutes.
Et ensuite ?
PAS: Ensuite, il y a les bouches. Les courants. Si on suit, ça pousse. Si on lutte, ça casse.
Vous l'avez déjà fait ?
PAS: Tous les soirs. Avec des cigarettes.
*set sel_prep
*pts sel_prep 10` },
    { q: 'Bonne journée.', end: 1 },
  ]);
}
async function selPayer() {
  if (F.sel_paye) return;
  F.sel_paye = 1; F.sel_prix = 1; await D(`*pose reach
*lose bonbonne_sel
Il lit l'étiquette. Il prend son temps.
PAS: La vraie ?
La fausse.
PAS: Bien. La vraie, c'est du vinaigre.
*wait 400
PAS: Elle vient avec moi. Je ne laisse pas une bonbonne toute seule.
*pts sel_paye 10`);
}
async function selDouanier() {
  if (!F.sel_ferme) { F.sel_ferme = 1; await D(`Pardon, brigadier. Docteur Jones, je voudrais...
DOU: Chut.
*geste DOU 6
Il retient le vent, d'une main. Un moulin grince. Il ferme les yeux. Les grenouilles attaquent, toutes ensemble. Il les cueille au vol, et le silence tombe.
*wait 600
DOU: Brigadier Cantalupo, Placido. Douane royale. La lagune est fermée.
C'était très beau.
DOU: ... Vous trouvez ? Les grenouilles étaient en retard. La lagune est fermée quand même.`); }
  await tree('sel_dou', [
    { q: 'Pourquoi la lagune est-elle fermée ?', a: `DOU: Ordre du ministère. Pas de barque, sauf pour le sel et l'inventaire du thon.
Et la vedette grise qui passe tous les soirs ?
*wait 500
DOU: À six heures, je regarde les moulins.
Il l'a dit en regardant ses chaussures.` },
    { q: 'Vous dirigez depuis longtemps ?', a: `DOU: Depuis l'âge de sept ans. Une fanfare est passée devant la maison. J'ai couru derrière, jusqu'à Trapani. On m'a ramené en charrette.
DOU: J'ai passé le concours du conservatoire. Ils m'ont demandé de quel instrument je jouais. J'ai dit : de tous, mais avec les bras.
Et alors ?
DOU: La douane recrutait. L'uniforme est presque le même.
*set sel_reve` },
    { q: 'Que dirigez-vous, en ce moment ?', a: `DOU: Rigoletto, acte trois. Le duc chante que la femme est légère, comme une plume au vent. C'est gai, et tout le monde va mourir.
DOU: L'aile du grand moulin fait les contrebasses. Les grenouilles, les violons. Il me manque le chant. Il me manque aussi les flûtes, les cors et le public.
*set sel_reve` },
    { q: 'Vous connaissez un certain Bellafirma ?', if: () => F.sel_fauvu, a: `DOU: Je le recherche. Activement. Depuis onze ans.
Il mange à la taverne.
DOU: Pas en semaine. En semaine, il est introuvable.` },
    { q: 'J\'ai un laissez-passer.', if: () => has('laissez_sel') && !F.sel_pass, keep: 1, do: async () => { await selRuse(); return 'end'; } },
    { q: 'Maestro, on vous attend.', if: () => voie('equipe') && F.sel_prep && !F.sel_pass, keep: 1, do: async () => { await selEquipe(); return 'end'; } },
    { q: 'Je ne vous dérange pas plus.', end: 1 },
  ]);
}
async function selBarque() {
  if (!F.sel_paye) { F.sel_prix = 1; return D('PAS: Une bonbonne.\nJ\'ai déjà un pied dans la barque.\nPAS: Une bonbonne, et l\'autre pied.'); }
  if (!F.sel_pass) { if (voie('action') && F.sel_prep) return selAction(); F.sel_ferme = 1; return D('DOU: Halte ! La lagune est fermée !\nIl n\'a même pas ouvert les yeux. Il a l\'oreille.'); }
  if (!F.sel_vient) return D('Sans le comptable, je chercherais un livre dans une usine. Il est à la taverne, ou derrière.');
  await D(F.sel_embarque ? 'PAS: On recommence.' : `${selVient()}Je compte. Un comptable. ${F.sel_fauvu ? 'Un faussaire, qui vient d\'arriver avec ses chaussures neuves.' : 'Un monsieur en panama, qui vient d\'arriver en courant. « Bellafirma, faussaire. J\'ai une carte à revoir, là-bas. »'} Un douanier, qui tient à surveiller tout ça. Et la bonbonne.
PAS: Deux à la fois. Plus vous.
QUA: Je ne peux pas rester avec l'uniforme. Je vais tout avouer. J'ai déjà commencé, tout bas.
DOU: Je ne peux pas rester avec l'homme au panama. Nous sommes lundi : si je le vois, je l'arrête.
FAU: Qu'on ne laisse pas la bonbonne avec le comptable. Quand il a peur, il compte les gorgées.
PAS: Ni avec l'autre. Il souffle dedans.
LEI: Je passe à pied pendant que l’eau est basse. Prenez le comptable et retrouvez-moi de l’autre côté.
*vers LEI 1400 560
*set sel_embarque
*geste LEI 3
Leïla est déjà partie à pied, par la chaussée. Elle fait signe que c'est par là.`);
  await enquete('gue');
  const ok = await essai('traversee', { titre: 'Trois places', aide: 'Cliquez sur les passagers pour les faire monter ou descendre. Indy peut en emmener deux. Surveillez les deux rives.', passagers: ['Quaglia', 'Bellafirma', 'le brigadier', 'la bonbonne'], conflits: [[0, 2, 'Quaglia a déjà avoué une dette de 1911. Il ne faut pas le laisser avec l\'uniforme.'], [1, 2, 'Le brigadier sort ses menottes. Bellafirma lui propose de les refaire en mieux.'], [0, 3, 'Quaglia compte les gorgées. Il en est à quatre.'], [2, 3, 'Le brigadier souffle dans le goulot pour avoir un la. On nous entendrait jusqu\'à Trapani.']], places: 2, rives: ['Les salines', 'La thonerie'] });
  if (!ok) return D('PAS: Revenez quand vous serez d\'accord entre vous.');
  /* le dernier voyage : tout le monde est à bord, le brigadier devant, le dos tourné au panama */
  await D('*noir'); F.sel_noye = 4; selDoubles(1, [['PAS', 'pas'], ['DOU', 'dou'], ['FAU', 'fau']]); for (const [c, x, y, o] of [['PAS', 345, 599, { pose: 6 }], ['FAU', 398, 598, { manies: [] }], ['DOU', 604, 588, { manies: [6] }]]) Object.assign(G.tmpActors['_' + c], { x, y, flip: false, fixe: 1, ...o });
  await D('*place 540 594 l\n*gros 560 560 1.5 1\n*jour'); const arret = selGlisse(18); if (!presse()) cadreVers(cadreGros(860, 560, 1.5), 19000);
  await D(`*sfx eau
Au dernier voyage, il y a de la place pour tout le monde, et plus personne n'ose parler.
QUA: Cinq allers et retours. Non. Trois allers, deux retours. ... Monsieur, est-ce qu'un retour qui n'a pas lieu compte pour un aller ?
Pas aujourd'hui.
DOU: Je ne vois personne en panama. Le soleil m'éblouit beaucoup.
FAU: Je suis un reflet, brigadier.
PAS: Les reflets rament.
*pts sel_traverse 15
*wait 500
*noir`); arret(); F.sel_noye = 0; selDoubles(0, [['PAS', 'pas'], ['DOU', 'dou'], ['FAU', 'fau']]); SCENE.zoom = null;
  await go('eau_tonnara', 'def');
}

/* Bellafirma arrive de la taverne, à pied, la première fois qu'on parle de lui au bord de l'eau */
const selVient = () => F.sel_fauquai ? '' : '*dehors fau\n*set sel_fauquai\n*entre FAU 1850 870 l maison\n';

/* ----- les trois façons d'ouvrir une lagune ----- */
async function selRuse() {
  if (F.sel_pass) return D('DOU: Un papier par lagune et par jour. Ne le gâchez pas.');
  F.sel_pass = 1; music('mystere'); await D(`*pose carnet
Brigadier. Ordre de Rome.
*lose laissez_sel
Il redresse son col. Il prend la feuille à deux mains et il la lit debout, en remuant les lèvres, comme une partition.
DOU: « Il est ordonné. » Fortissimo.
*wait 300
DOU: « De procéder à l'inventaire du thon. » Legato. C'est assez laid. C'est bien eux.
*wait 300
DOU: « Avec une embarquation. »
*wait 900
Il relève la tête. Une grenouille en profite. Il la fait taire du petit doigt.
DOU: Docteur Jones, je reçois des ordres de Rome depuis dix-neuf ans. Je les reconnais à l'odeur. Celui-ci sent le thon.
La taverne, sans doute. J'y ai attendu.
DOU: Et l'encre est encore tiède.`);
  const i = await choose(['Il fait trente-quatre degrés, brigadier.', 'C\'est un ordre urgent.', 'Vous préférez la version de la semaine dernière ?']);
  await D(i === 0 ? 'DOU: Trente-cinq. Mais l\'argument est recevable.' : i === 1 ? 'DOU: Rome ne connaît pas ce mot. Ils l\'écriraient avec deux r.' : 'DOU: Non. Elle n\'avait pas de ruban.');
  await D(`Il passe le pouce sur la signature.
DOU: Il y a un B, ici. À Buonocore.
C'est son nom.
DOU: J'ai vu le vrai B du directeur général. On dirait un homme assis. Celui-ci se lève. Celui-ci va danser.
*wait 700
Il sait. Je mesure la distance jusqu'à la barque. Onze pas, à peu près.
DOU: Il y a onze ans, on m'a apporté une lettre. De ma mère. Elle disait que l'uniforme m'allait bien et qu'il fallait manger.
C'est gentil.
DOU: Elle était morte depuis 1920.
*wait 800
DOU: J'ai cherché longtemps qui l'avait écrite. J'avais raconté ça un soir, aux cartes, à un ami. Il a voulu me faire plaisir. Il avait mis le même B, à « Baisers ».
*wait 600
DOU: Faux et usage de faux. Je devrais l'arrêter. Seulement, il faudrait verser la lettre au dossier.
Et vous ne voulez pas la rendre.
DOU: C'est un très beau papier.
*sfx tampon
Il sort son tampon, il souffle dessus, et il l'abat sur le ruban, bien droit.
DOU: « Vu. » C'est tout ce que j'ai le droit d'écrire. Et c'est vrai, je l'ai vu.
*wait 400
DOU: Naturellement, je monte à bord. Un inventaire exige la présence d'un douanier.
Ce n'est pas écrit.
DOU: C'est un oubli. Dites-lui de l'ajouter. ... Dites à Rome de l'ajouter.
${selVient()}Au loin, à contre-jour, un panama se soulève. Le brigadier regarde ailleurs, avec beaucoup de soin.
DOU: Et dites aussi à Rome que je mange.`);
  gagne('sel_verrou', 20); music('lagune');
}
async function selEquipe() {
  const dou = ROOMS.eau_mozia.actors.dou; F.sel_pass = 1; music('emotion');
  await D(`Brigadier. Vous avez fini, avec les grenouilles ?
DOU: Elles ne savent que le début.
*wait 300
Alors retournez-vous.
*wait 700
*sfx foule
*bouge orchestre 0 70 1
*set sel_orch`); Object.assign(dou, { fixe: 1, flip: false }); await D(`*gros 2540 490 2.4 800
*bouge orchestre 0 0 1100
Ils sont arrivés sans bruit, et ils se sont mis à l'ombre, derrière le grand tas de sel. On ne voit que les chapeaux. Le boulanger et son accordéon. Deux neveux avec une chaise. Six saliniers en rang. Et la patronne, enfin, ou presque : elle est si petite que son tonnelet a l'air de marcher tout seul.
OST: On n'a pas répété, Placido. On s'est dit que tu nous dirais.
*large 700
*geste DOU 5
DOU: Ils sont... c'est pour moi ?
Il manque des violons. On a une chaise.
DOU: Une chaise.
*wait 500
DOU: En quelle tonalité ?
*vers LEI 1275 750
*fond vaisselle 0 1
*fond basse 0 1
*set sel_vaisselle
*fond vaisselle 1 400
*gros 1200 640 1.6
Leïla a aligné les bouteilles sur le muret. Elle y verse la lagune, goutte par goutte, en tapant du doigt.
LEI: Il me manque une basse. Quelque chose de gros, avec un goulot.
${F.sel_paye ? 'Le passeur regarde sa bonbonne. Il me regarde. Il la pose devant elle, sans un mot.\nPAS: Je la prête.' : 'La patronne pose une bonbonne devant elle. Avec Garibaldi dessus.\nOST: Une fausse ! Allez-y !'}
*fond basse 1 300
*sfx verre
LEI: La basse, le tonnelet, la bouteille, le verre. Voilà. C'est presque un instrument.
*large
${selVient()}FAU: Je suis le public. Je suis très en avance, et j'ai une loge.
DOU: Rigoletto. Acte trois. Docteur Jones, vous tenez le chant.
*walk 1010 752 r
Je ne chante pas.
DOU: Je sais. J'ai des oreilles. Vous tapez.
*geste DOU 6
Il lève les deux bras. Je n'ai jamais vu un uniforme aussi bien porté.`);
  const ok = await essai('melodie', { titre: 'Rigoletto, acte trois', aide: 'Écoutez l\'air du brigadier, puis rejouez-le sur la vaisselle. Les touches 1 à 4 marchent aussi.', inst: 'boite', tempo: 430, touches: [{ n: 62, nom: 'basse' }, { n: 64, nom: 'tonnelet' }, { n: 65, nom: 'bouteille' }, { n: 67, nom: 'verre' }], suite: [1, 1, 1, 3, 2, 0, 0, 0, 2, 1], non: 'DOU: Non ! Légère ! Comme une plume ! Pas comme un piano !' });
  music('opera'); await D(ok ? `*sfx applaudir
*gros 2540 490 2.4 800
Je tape la dernière note. Les saliniers la prennent, et ils ne la rendent pas. L'accordéon entre par la droite, la chaise par la gauche. C'est faux de partout, et ça avance d'un seul pas.
*pts sel_melo 5` : `Je rate une note, puis une autre. Le brigadier n'arrête pas. Il ramasse mes erreurs une à une, il les donne à l'accordéon, qui en fait quelque chose.
*gros 2540 490 2.4 800
DOU: Continuez ! C'est faux, mais c'est ensemble !`);
  await D(`*large 700
*walk 1290 880 r
*sfx step
*entre SBI 1690 905 l maison
Un homme en gris descend le chemin. Il a entendu du bruit. Il a une main dans sa veste.
SBI: Was ist hier los? La lagune est interdite !
DOU: SILENCE !
*wait 600
Le brigadier n'a pas crié. Il a seulement baissé la main gauche. Tout le monde se tait, même la chaise. Même le moulin.
DOU: Vous. Vous êtes en retard. Le triangle.
SBI: Ich...
DOU: Mesure trente-deux. Un coup. Pas deux.
On lui met une fourchette et une cuillère dans les mains. Il regarde la fourchette. Il regarde l'orchestre. On ne lui a sans doute jamais confié quelque chose d'aussi petit.
*wait 400
Ça repart. Il compte sur ses lèvres. Il transpire. Vingt-neuf. Trente. Trente et un.
*sfx verre
*wait 900
Un coup. Un seul. Exactement là où il fallait.
*geste SBI 5
SBI: ... Es war richtig?
DOU: C'était parfait.
*sort SBI 2940,880
L'homme en gris remonte le chemin. Il tient sa fourchette contre lui. Il ne nous a plus rien demandé.
*sfx foule
*sfx applaudir
*gros 2540 490 2.4 800
FAU: BRAVO ! BIS ! REMBOURSEZ LES AUTRES !
*large 700
Le brigadier baisse les bras. Il reste un moment le dos tourné, face à la lagune.
*wait 900
DOU: Trente-huit ans, docteur Jones. Depuis cette fanfare.
OST: On remet ça jeudi, Placido. J'en ai assez de choquer deux verres.
*wait 500
DOU: La lagune est fermée. Je dois surveiller toutes les embarcations.
Il essuie sa moustache.
DOU: Un chef dirige les yeux fermés. Je n'ai donc rien vu. Mais je monte à bord : j'ai encore l'acte quatre, et il n'y en a pas. Je le ferai en route.`);
  await D('*gros 2540 490 1.9 700\n*bouge orchestre 0 70 900\n*large'); F.sel_orch = 0; dou.fixe = 0; dou.flip = true; gagne('sel_verrou', 20); music('lagune');
}
/* La barque glisse avec tout ce qu'elle porte : la coque, son bord, Indy et ses passagers */
const selFx = (x, y) => ({ dx: { v0: x, v1: x, t: 0, d: 1 }, dy: { v0: y, v1: y, t: 0, d: 1 } });
function selVogue(dx, dy, ms) {
  const P = G.room.props, h = G.hero, L = [h, ...['_PAS', '_DOU'].map(k => G.tmpActors[k]).filter(o => o && !o.rive)], A = L.map(o => [o.x, o.y]), f = P.coque.fx, x = f ? f.dx.v1 : 0, y = f ? f.dy.v1 : 0, t0 = G.time;
  const met = u => { L.forEach((o, i) => { o.x = A[i][0] + dx * u; o.y = A[i][1] + dy * u; }); P.coque.fx = P.bord.fx = selFx(x + dx * u, y + dy * u); }; if (presse() || !ms) { met(1); return Promise.resolve(); }
  return new Promise(r => (function g() { const u = Math.min(1, (G.time - t0) / ms * 1000); met(doux(u)); if (u < 1 && !presse()) requestAnimationFrame(g); else { met(1); r(); } })());
}
/* la barque chargée s'éloigne doucement pendant qu'on parle ; la fonction rendue l'arrête */
function selGlisse(vx) {
  const P = G.room.props, L = [G.hero, ...['_PAS', '_DOU', '_FAU'].map(k => G.tmpActors[k])], A = L.map(o => [o.x, o.y]); let on = !presse(), dx = 0, v = 0, t = G.time;
  (function q() { if (!on) return; const d = Math.min(.05, G.time - t); t = G.time; v += (vx - v) * Math.min(1, d * 1.2); dx = Math.min(400, dx + v * d); const y = Math.sin(t * 1.4) * 1.6 - dx * .02; L.forEach((o, i) => { o.x = A[i][0] + dx; o.y = A[i][1] + y; }); P.coque.fx = P.bord.fx = P.comptable.fx = P.bonne.fx = selFx(dx, y); requestAnimationFrame(q); })();
  return () => { on = 0; for (const k of ['coque', 'bord', 'comptable', 'bonne']) delete P[k].fx; };
}
/* le noyé vient au bout du fouet */
function selRamene(ms) {
  const p = G.room.props.noye, C = SCENE.corde, t0 = G.time; if (presse()) return Promise.resolve();
  return new Promise(r => (function g() { const u = Math.min(1, (G.time - t0) / ms * 1000), x = -270 * doux(u); p.fx = selFx(x, Math.sin(u * 14) * 2); if (C) C.x = 962 + x; if (u < 1 && !presse()) requestAnimationFrame(g); else r(); })());
}
/* le temps de la traversée, le passeur et le brigadier sont des doubles : leurs places sur la rive ne bougent pas */
function selDoubles(oui, L = [['PAS', 'pas'], ['DOU', 'dou']]) {
  for (const [c, k] of L) { const q = ROOMS.eau_mozia.actors[k]; if (oui) { G.tmpActors['_' + c] = { ...q, id: '_' + c, if: null, parti: 0, t0: null }; q.parti = 1; } else { vanish('_' + c); q.parti = 0; } }
}
async function selAction() {
  await D(`*walk 570 780 b
PAS: Attendez.
Le brigadier retient le vent. Il ralentit les grenouilles. Il penche la tête, comme si quelqu'un lui racontait un malheur.
PAS: Le largo.
*wait 500
Il a fermé les yeux.
PAS: Maintenant.`);
  await D('*noir'); F.sel_noye = 1; selDoubles(1); const pas = G.tmpActors._PAS, bri = G.tmpActors._DOU, vue = (x, y, ms) => { if (!presse()) cadreVers(cadreGros(x, y, 1.5), ms); };
  Object.assign(pas, { x: 520, y: 592, flip: false, pose: 6 }); Object.assign(bri, { rive: 1, manies: [] }); const seule = !F.sel_embarque; if (seule) await D('*met LEI 1400 880 l'); G.room.props.comptable.fx = selFx(-228, 0);   // ceux qui restent sur la rive ne cachent pas la barque
  await D('*place 395 598 r\n*gros 620 560 1.5 1\n*jour');
  let v = selVogue(130, -4, 4200); vue(720, 560, 4200); await D(`*sfx eau
On glisse. Pas un bruit. Le passeur pousse sur la rame comme on ferme une porte dans une maison où l'on dort.`); await v;
  v = Promise.all([selVogue(150, -4, 3200), vers('DOU', 1075, 738)]); vue(850, 560, 3200); await D(`*wait 500
Dix mètres. Vingt.`); await v; await D('*saute DOU 902 584 157'); bri.rive = 0; bri.flip = true;
  v = selVogue(26, 8, 260).then(() => selVogue(-26, -8, 420)); await D(`*sfx coup
*shake 5
La barque penche. Il y a quelqu'un debout à l'arrière.
DOU: Au nom du ministère des Finances !
*wait 300
Il a sauté. Depuis la chaussée. Les yeux fermés.
DOU: Vous avez raté l'entrée des bassons. J'ai entendu la rame.
PAS: Assis.
DOU: Je suis en service, je reste deb...
PAS: Les bouches.`); await v; v = selVogue(-90, 14, 380).then(() => selVogue(60, -16, 500)); await D(`*sfx eau
*shake 8
Le courant nous prend par le travers. Ce n'est plus la peine de discuter.`); await v;
  music('poursuite');
  const ok = await essai('barque', { titre: 'Les bouches de la lagune', aide: 'Utilisez les flèches ou cliquez pour avancer d’une case. Tenez compte du courant pour éviter les pieux.', plan: ['...#...v.#..', '#..v>>>..>.v', '..<..#<.#^.A', 'D.>....<.#.>', '.#..v..>^...', '^>v#..#v^#.<', '...#...#.^.>'], fond: 'jeu_carte', but: 'tour' });
  // la barque s'est arrêtée au large ; le brigadier n'est plus dedans
  F.sel_noye = 2; Object.assign(pas, { x: 545, y: 574, flip: false, pose: ok ? 6 : null }); G.hero.x = 612; G.hero.y = 578; G.hero.dir = 'r'; Object.assign(bri, { x: 1010, y: 596, z: 0, h: 60, cache: 1, fixe: 1 }); G.room.props.coque.fx = G.room.props.bord.fx = selFx(70, -18); G.room.props.casquette.fx = { dx: { v0: 60, v1: -70, t: G.time, d: 40 } }; vue(760, 540, 1);
  await D(ok ? `*sfx splash
On ressort de l'autre côté comme un noyau de cerise. La barque tourne deux fois sur elle-même, et elle s'arrête, très contente.
PAS: Bien.
De sa part, c'est une médaille.
*pts sel_course 5
*wait 400
Il manque quelqu'un.
DOU: BLOUB !` : `*sfx splash
*shake 14
On touche un pieu, on tourne, on en touche un autre. La barque part d'un côté, la rame de l'autre. Quand tout s'arrête, nous sommes à l'endroit. À peu près où nous étions.
PAS: On a appris.
*wait 400
Il manque quelqu'un.
DOU: BLOUB !`);
  await D(`Une casquette passe, à la dérive. Vingt mètres plus loin, deux bras battent la mesure. Il dirige encore, mais c'est beaucoup plus rapide.
L'eau arrive à la ceinture !
DOU: PAS À LA MIENNE ! JE SUIS DANS LE TROU !
*pose fouet
*sfx fouet`); if (!presse()) SCENE.corde = { x: 962, y: 568, t: G.time, fixe: 1, tend: 1, crochet: 0 }; v = selRamene(4200); await D(`*pose tire
La lanière s'enroule autour d'un poignet. Je tire. Le passeur me tient par la ceinture, sans lâcher sa pipe. Je n'avais pas remarqué qu'il avait une pipe.`); await v; SCENE.corde = null; F.sel_noye = 3; Object.assign(bri, { x: 690, y: 590, h: 110 });
  await D(`*sfx splash
Un brigadier, ça pèse. Mouillé, ça pèse un grade de plus.
*wait 600
Il est couché au fond de la barque. Il crache un peu de lagune, puis un petit poisson. Le poisson a l'air vexé.
DOU: Dix-neuf ans que je garde cette eau. Je ne sais pas nager.
Personne ne le savait ?
DOU: Le ministère ne l'a pas demandé.
*wait 500
DOU: Au fond du trou, docteur Jones, il y a un bruit. Un accord. Très grave. Très juste.
*wait 700
DOU: Vous me croyez ?
J'ai une amie qui va vouloir vous parler.`); v = selVogue(-70, 18, 2600); vue(600, 560, 2600); await D(`*sfx eau
Le passeur nous ramène au bord.`); await v;
  await D('*noir'); F.sel_noye = 0; selDoubles(0); SCENE.zoom = null; delete G.room.props.comptable.fx; if (seule) await D('*met LEI 1120 838 l'); await D(`*place 600 860 r
*met DOU 880 862 l
*jour
Le brigadier essore sa vareuse, la remet, la boutonne jusqu'en haut.
DOU: Je suis tenu de vous arrêter.
Bien sûr.
DOU: Le règlement interdit la traversée de la lagune. « La » traversée. Au singulier.
*wait 400
DOU: Vous l'avez faite. Elle est interdite, c'est noté, je suis très fâché. De la deuxième, il ne dit rien.
PAS: Il est malin, quand il est mouillé.
DOU: Je monte à bord. Je veux réentendre cet accord. De plus haut, si possible.
*vers DOU 1520 806`);
  F.sel_pass = 1; gagne('sel_verrou', 20); music('lagune');
}

/* ================= LA THONERIE ================= */
R('eau_tonnara', {
  ch: 9, name: 'La thonerie abandonnée', bg: 'bg_eau_tonnara', amb: 'citerne', music: 'mystere', sc: [765, 275, 1000, 495],
  walk: [[196, 800], [560, 796], [800, 772], [950, 762], [1265, 775], [1445, 772], [1700, 780], [1760, 790], [2100, 800], [2685, 806], [2690, 860], [2600, 900], [2560, 960], [2520, 1045], [230, 1045], [212, 960], [200, 880]],
  obs: [pave(768, 836, 985, 862), pave(2080, 836, 2215, 858)],
  fg: [{ z: 2000, p: [[0, 440], [24, 560], [62, 660], [110, 740], [182, 840], [180, 890], [204, 960], [208, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 0], [2620, 0], [2668, 90], [2706, 250], [2680, 262], [2690, 330], [2712, 350], [2706, 640], [2694, 850], [2620, 900], [2600, 950], [2560, 1000], [2530, 1080], [2856, 1080]] }],
  entry: { def: [1800, 815, 'r'] },
  draw(c) {
    // Le même après-midi qu'aux salines, jusque dans la cour de la conserverie.
    c.save();
    const reflet = c.createLinearGradient(0,0,0,H);
    reflet.addColorStop(0,'#d2717090'); reflet.addColorStop(.54,'#ff967456'); reflet.addColorStop(1,'#d57b830d');
    c.globalCompositeOperation = 'soft-light'; c.fillStyle = reflet; c.fillRect(0,0,roomW(),H);
    c.globalCompositeOperation = 'source-over'; c.globalAlpha = .34; c.fillRect(0,0,roomW(),H);
    const ciel = c.createLinearGradient(0,0,0,524);
    ciel.addColorStop(0, '#eb737d68'); ciel.addColorStop(.6, '#fa967c33'); ciel.addColorStop(1, '#ff9c8900');
    c.globalAlpha = 1; c.globalCompositeOperation = 'overlay'; c.fillStyle = ciel; c.fillRect(0,0,roomW(),524); c.restore();
  },
  first: `La thonerie. Des ancres au garde-à-vous, des filets qui sèchent depuis huit ans, deux chaudières grandes comme des chapelles.
Sur les murs, le même reflet rose qu'aux salines. Et sur les dalles, une piste de souliers mouillés.
*wait 300
LEI: Une demi-heure que je vous attends. J'ai eu le temps de sécher.
*vers SBI 2050 880
SBI: Halt! Was ist das? C'est fermé !
DOU: Inventaire du thon.
SBI: Il n'y a pas de thon.
DOU: Alors ce sera vite fait. Ragioniere, écrivez : zéro.
QUA: Z... zéro.
*wait 400
L'homme en gris hésite. Il regarde l'uniforme, le comptable, le gros livre. Il hausse les épaules et il retourne à sa place. Mais il écoute.
*vers SBI 1620 850`,
  actors: {
    gar: { c: 'SBI', x: 1620, y: 850, n: 'le garde', manies: [], at: [1510, 868, 'r'], if: () => !F.sel_parti, talk: () => selGarde(), look: () => D(F.sel_chante ? 'Deux boules de cire rose dans les oreilles, le nez vers la mer. Il sourit. C\'est un homme en vacances.\nDans son dos, à la ceinture, il y a une clé couverte de givre.' : tourOnce('sel_gar', 'Un homme en gris, tout seul depuis le matin. Il a des cernes. Au moindre bruit, une de ses paupières saute.', 'Une clé pend à sa ceinture, dans le dos. Elle est blanche de givre. Il ne me tourne le dos que quand rien ne fait de bruit, et il se retourne dès que je bouge.')), pensee: 'Parler au garde|Observer le garde', on: { fouet: () => selCle(), registre: 'Non. Vraiment, non.', cle_glace: 'Je ne vais pas la lui rendre.', '*': 'SBI: Was? Non. Inventaire. Dépêchez-vous.' } },
    lei: { c: 'LEI', x: 285, y: 888, if: () => !F.sel_parti, talk: () => selLeila2(), look: 'Elle fait le tour des chaudières, une main à plat sur le cuivre, comme chez le vétérinaire.', pensee: 'Parler à Leïla|Regarder Leïla', on: { registre: 'LEI: Pas ici. Dehors. Vite.', cle_glace: 'LEI: Elle est gelée. Ouvrez, Jones, il y a quelqu\'un là-dedans.', '*': 'LEI: Plus tard. J\'écoute la petite. Elle a de l\'asthme.' } },
    fau: { c: 'FAU', x: 1290, y: 905, manies: [6], if: () => !F.sel_parti, talk: () => D(has('registre') ? 'FAU: Ma carte est dedans ! Laissez-moi voir le bleu. Rien que le bleu.' : tourOnce('sel_fau2', 'FAU: Huit ans que je livre ici des étiquettes. « Thon à l\'huile. » « Thon au naturel. » Dans les boîtes, il y avait des passeports.\nFAU: À l\'huile, pour les Suisses.', 'FAU: Je ne dis rien, je ne suis pas là. Nous sommes toujours lundi.')), look: 'Il s\'est collé contre un pilier. Le brigadier s\'est placé de façon à ne pas voir le pilier. C\'est une vieille amitié.', pensee: 'Parler à Bellafirma|Regarder Bellafirma' },
    dou: { c: 'DOU', x: 2385, y: 862, flip: true, manies: [6], if: () => !F.sel_parti, talk: () => D(F.sel_chante ? 'DOU: Qui chante ? C\'est faux. C\'est faux avec une régularité ! Je n\'ai jamais entendu quelqu\'un se tromper toujours au même endroit !' : 'DOU: L\'acoustique est magnifique. Huit secondes de réverbération. Vous toussez au premier acte, on vous entend au second.'), look: 'Il claque dans ses doigts et il écoute revenir le bruit. Il a déjà placé les violons.', pensee: 'Parler au brigadier|Regarder le brigadier' },
  },
  props: {
    pupitre: { img: 'pr_sel_pupitre', x: 878, y: 862, h: 232, n: 'le pupitre du comptable', if: () => 1, at: [890, 892, 'b'], look: tour('Un boulier, un encrier, une queue de thon en guise de presse-papiers. « Comptes du thon, 1931-1939. » Huit ans de zéros, à l\'encre bleue.', 'Au mois de mars, il a mis un zéro en rouge. Une petite folie.'), pensee: 'Regarder les comptes du thon > Feuilleter les comptes du thon' },
    comptable: { img: 'pr_sel_comptable', x: 1075, y: 858, h: 324, n: 'Quaglia', if: () => !F.sel_parti, at: [985, 885, 'r'], talk: () => selComptable2(), look: 'Il est à sa place, il a taillé son crayon. De loin, c\'est un jour comme les autres. De près, le crayon tremble.', pensee: 'Parler à Quaglia > Reparler à Quaglia|Regarder Quaglia' },
    turi: { img: 'pr_sel_turi', x: 720, y: 905, get h() { const f = this.fx; return f && f.dy ? 336 * depthH(905 + valeurFx(f.dy, 'dy')) / depthH(905) : 336; }, n: 'Turi', if: () => F.sel_libre && !F.sel_parti, at: [580, 915, 'r'], talk: 'TUN: Je continue ? Je peux monter plus haut !\nJ\'en suis sûr.', look: 'Une couverture, du givre dans les cheveux, et une main sur le cœur. Il chante vers la mer. Un goéland a changé de cap.', pensee: 'Parler à Turi|Regarder Turi' },
    // la grande chaudière ouverte ; la glacière ouverte ; la herse tombée devant la vedette
    registres: { img: 'pr_sel_registres', x: 430, y: 502, h: 122, z: 1, ombre: 0, if: () => F.sel_ouvert }, couvercle: { img: 'pr_sel_couvercle', x: 430, y: 502, h: 122, z: 2, part: .2, ombre: 0, if: () => F.sel_ouvert },
    glace: { img: 'pr_sel_glace', x: 604, y: 782, h: 154, z: 1, ombre: 0, if: () => F.sel_grille }, grille: { img: 'pr_sel_grille', x: 604, y: 782, h: 154, z: 2, part: .16, ombre: 0, if: () => F.sel_grille },
    vedette: { img: 'pr_sel_vedette', x: 2576, y: 708, h: 112, z: .4, ombre: 0, clip: [[2492, 577], [2655, 577], [2655, 714], [2492, 714]], if: () => F.sel_vedette }, herse2: { img: 'pr_sel_herse', x: 2566, y: 712, h: 156, z: .6, ombre: 0, clip: [[2462, 560], [2672, 560], [2672, 713], [2462, 713]], if: () => F.sel_herse },
    chaine: { img: 'pr_sel_chaine', x: 2343, y: 770, h: 340, z: 1 },   // du tambour au haut de la herse (art/tools/details.py)
    treuil: { img: 'pr_sel_treuil', x: 2148, y: 858, h: 160, n: 'le treuil de la herse', if: () => 1, at: [2150, 890, 'b'], look: 'Une roue dentée, un cliquet, une chaîne qui monte jusqu\'à la herse. Un seul bout de fer empêche deux tonnes de descendre.\nIl y a une poulie. Pas de poulet. Je suis presque déçu.', use: 'Pas maintenant. Le garde se demanderait pourquoi l\'inventaire ferme la porte.', pensee: { use: 'Actionner le treuil', look: 'Examiner le treuil' } },
  },
  hs: {
    grande: { n: 'la grande chaudière', p: [[185, 235], [210, 170], [300, 130], [300, 0], [410, 0], [415, 130], [500, 175], [525, 240], [520, 580], [230, 570], [185, 500]], at: [450, 820, 'b'], look: 'Six mètres de cuivre. On y cuisait quarante thons à la fois. Maintenant, elle ronronne pour une machine à glace.' },
    trou: { n: 'le couvercle rond', r: [370, 380, 115, 120], at: [470, 812, 'b'], geste: 0, look: () => D(F.sel_ouvert ? 'Ouvert. Ça sent le cuir, la vapeur et la comptabilité.' : 'Un trou d\'homme, au milieu de la grande chaudière. Huit boulons, un volant. Le bord brille : on l\'ouvre souvent. Pour une chaudière qui marche, c\'est curieux.'), open: () => selCouvercle(), pensee: { open: 'Tourner le volant du couvercle', look: 'Examiner le couvercle rond' } },
    petite: { n: 'la petite chaudière', p: [[555, 330], [600, 270], [680, 265], [755, 330], [755, 600], [560, 570]], at: [690, 830, 'b'], look: 'C\'est elle qui travaille. Elle siffle, elle fuit, elle tient la note. L\'autre se contente d\'être impressionnante.' },
    tuyaux: { n: 'les tuyaux', p: [[415, 0], [505, 0], [510, 110], [660, 150], [675, 250], [610, 250], [600, 190], [470, 160], [460, 40]], look: 'Des coudes, des vannes, des raccords. Un plombier a passé ici les plus belles années de sa vie.' },
    escalier: { n: 'l\'escalier des chaudières', p: [[215, 580], [370, 570], [560, 760], [555, 785], [330, 790]], at: [450, 822, 'b'], look: 'Des marches de pierre. Je compte. Neuf.\n*set sel_neuf', pensee: 'Compter les marches' },
    glaciere: { n: 'la glacière', p: [[560, 775], [562, 660], [600, 628], [645, 650], [655, 775]], at: [605, 812, 'b'], near: 1, talk: () => selTuri(), look: () => D(F.sel_libre ? 'De la paille, des pains de glace, et une petite place au milieu, en forme d\'homme assis.' : 'Une arche fermée par une grille et une couverture. Il en sort du froid. Et un reniflement.'), open: () => F.sel_libre ? D('C\'est ouvert. Il fait meilleur dehors.') : has('cle_glace') ? selLiberer() : D('Fermée. La serrure est pleine de givre. Il me faut la clé.'), on: { cle_glace: () => selLiberer(), fouet: 'Une grille de fer. Elle a vu passer des thons de trois cents kilos.', '*': 'TUN: Ça se mange ?\nNon.\nTUN: Ça se met ?\nNon plus.' }, pensee: { talk: 'Parler à la glacière', open: 'Ouvrir la glacière', look: 'Regarder dans la glacière' } },
    arche: { n: 'la petite arche', r: [718, 645, 50, 128], look: 'Des caisses vides. Trois têtes de cire y attendaient ce matin leur expédition. Il en reste une oreille.' },
    fenetres: { n: 'les fenêtres', p: [[715, 30], [870, 30], [1040, 110], [1240, 190], [1240, 340], [1040, 290], [860, 235], [715, 200]], look: 'La lumière tombe en biais, exactement comme dans une église. Le thon y était très bien traité, à part la fin.' },
    ancre1: { n: 'la grande ancre', p: [[815, 420], [870, 420], [940, 700], [985, 630], [975, 740], [900, 745], [815, 640], [905, 700]], at: [900, 790, 'b'], look: 'Deux cents de ces ancres tenaient les filets au fond. On les posait en avril, on les relevait en juillet. Il y a un clou, sous l\'anneau de celle-ci.', take: async () => { if (await trouve('medaille_rais')) await D('*pose mur_haut\nSous l\'anneau, clouée, une petite médaille d\'étain. Saint Antoine.\nLe raïs, le chef des pêcheurs, la posait avant la saison. Le mot est arabe, le saint est de Padoue, et le thon venait de l\'Atlantique. La Sicile, c\'est ça.'); else await D('Il reste le clou. Je lui laisse le clou.'); }, pensee: { take: 'Passer la main sous l\'anneau', look: 'Regarder la grande ancre' } },
    ancres: { n: 'les autres ancres', p: [[960, 480], [1010, 480], [1090, 640], [1070, 480], [1140, 490], [1240, 540], [1290, 720], [990, 735]], look: 'Rangées par taille, comme une famille chez le photographe.' },
    pilier: { n: 'le pilier', r: [1252, 315, 185, 440], at: [1340, 805, 'b'], near: 1, look: '« 1859 : 4 112. » « 1874 : 3 860. » Puis les chiffres descendent, année après année. Le dernier : « 1931 : 14. » Et en dessous, d\'une autre main : « Merci quand même. »', pensee: 'Lire les chiffres gravés' },
    filets: { n: 'les filets', p: [[1440, 290], [1770, 390], [1780, 720], [1500, 725], [1440, 560]], at: [1600, 805, 'b'], look: 'Les derniers murs d\'une ville qu\'on construisait chaque année sous la mer. Des couloirs, des chambres, des portes. La dernière pièce s\'appelait la chambre de la mort. Ils ont au moins le mérite d\'avoir prévenu.' },
    bassin: { n: 'le bassin', p: [[1770, 770], [1990, 745], [2420, 705], [2690, 705], [2690, 788], [2200, 775]], at: [2300, 830, 'b'], look: 'Les barques entraient par là, pleines jusqu\'au bord. L\'eau est verte, elle bouge, elle clapote. Une vraie eau. Ça fait du bien.' },
    quai: { n: 'le petit quai', p: [[1770, 735], [1990, 705], [1995, 745], [1770, 772]], at: [1790, 815, 'b'], exit: async () => { await D(has('registre') ? 'J\'ai le registre. Mais il reste un homme dans la glace, et je ne repars pas sans lui.' : 'Le passeur s\'est mis à l\'ombre avec sa bonbonne. Il a dit : « À six heures. » Je n\'ai pas traversé la moitié d\'un ministère pour repartir sans le registre.'); return null; }, look: 'Quelques marches usées, un anneau, une corde neuve. La corde est aux hommes en gris.', pensee: 'Rejoindre la barque|Regarder le quai' },
    herse: { n: 'la herse', p: [[2480, 460], [2690, 460], [2690, 575], [2480, 575]], look: 'Une herse de château fort, à l\'entrée d\'une usine à poisson. Elle est levée. C\'est par là que la vedette rentre, à six heures.' },
    chateau: { n: 'le château', r: [2115, 200, 165, 95], look: 'Un château, tout là-haut. Le seigneur touchait une part sur chaque thon. Le thon n\'était pas noble, mais il payait comme un paysan.' },
    cheminee: { n: 'la cheminée', r: [2300, 120, 55, 200], look: 'Éteinte, vue de la mer. La fumée de la chaudière sort par une fenêtre, derrière. Quelqu\'un a pensé à tout. Sauf à l\'odeur.' },
  },
});
async function selComptable2() {
  await tree('sel_qua2', [
    { q: 'Où rangent-ils le registre ?', a: `QUA: Je ne sais pas ! Le soir, je le tends à ce monsieur, et je dois me tourner vers le mur.
Vous n'avez jamais regardé ?
QUA: Jamais. Mais j'entends, et je compte. Neuf pas qui montent. Un couinement, rond, quatre tours. Et un écho, comme une cuillère qui tombe dans une casserole. Une très grande casserole.
QUA: Tous les soirs. Neuf, quatre, un. Ça fait quatorze.
*set sel_echo` },
    { q: 'Que veut dire « sous les comptes du thon » ?', a: `QUA: On met mes anciens livres dessus. Neuf volumes. Si quelqu'un ouvre, il tombe sur moi.
QUA: Personne n'est jamais allé plus loin que la page trois. C'est la meilleure serrure de Sicile, monsieur.` },
    { q: 'Et vendredi, que ferez-vous ?', a: `QUA: J'avais prévu d'arroser le géranium.
*wait 500
QUA: Le cavalier Bellafirma dit qu'il peut me faire naître ailleurs. À Livourne. Il me demande quel âge je veux.
Et vous voulez quel âge ?
QUA: Le mien. Je ne sais pas en faire un autre.` },
    { q: 'Continuez d\'écrire.', end: 1 },
  ]);
}
async function selLeila2() {
  await tree('sel_lei2', [
    { q: 'Que pensez-vous de ces chaudières ?', a: `LEI: La petite fait de la vapeur. La vapeur passe dans la grande, et de là dans la machine à glace, derrière.
Pourquoi par la grande ?
LEI: C'est la question. Ce détour ne sert à rien, sauf à empêcher qu'on l'ouvre.
*set sel_vapeur` },
    { q: 'Il y a quelqu\'un dans la glacière.', if: () => F.sel_turi && !F.sel_libre, a: 'LEI: Je l\'ai entendu renifler. En do dièse, à peu près. Il faut le sortir de là, Jones. Avant la question du registre.\nEt si on n\'a le temps que pour un des deux ?\nLEI: On aura le temps.' },
    { q: 'L\'eau, ici, elle bouge.', a: 'LEI: Oui. Côté mer, elle bouge. Côté lagune, non. Il n\'y a qu\'un mur entre les deux.\n*wait 300\nLEI: Je n\'aime pas quand c\'est le mur qui a l\'air normal.' },
    { q: 'Je continue.', end: 1 },
  ]);
}
async function selGarde() {
  if (F.sel_chante) return D('Bonjour !\n*wait 500\nVotre lacet est défait.\n*wait 500\nJe vais voler votre registre.\n*wait 500\nIl me fait un petit signe amical, et il se retourne vers la mer.');
  await tree('sel_gar', [
    { q: 'Longue journée ?', a: `SBI: Trois semaines. Trois semaines avec le chanteur.
Quel chanteur ?
SBI: Dans la glace. La donna è mobile. Quatorze heures par jour. Und immer falsch! Toujours faux ! Au même endroit !
*geste SBI 5
SBI: Depuis mardi, il ne chante plus. Ach. La paix. Je dors. J'entends les mouches. J'entends tout.
*set sel_fin_oreille` },
    { q: 'Que gardez-vous ?', a: 'SBI: Rien.\nEt ça marche ?\nSBI: Personne ne l\'a volé.' },
    { q: 'Vous êtes musicien ?', if: () => F.sel_fin_oreille, a: 'SBI: Accordeur de pianos. À Leipzig.\n*wait 600\nSBI: On m\'a dit : la Sicile, le soleil. Et on m\'a donné lui.' },
    { q: 'Bon courage.', end: 1 },
  ]);
}
async function selTuri() {
  if (F.sel_libre) return D('Il n\'y a plus personne. Seulement du froid.');
  if (F.sel_chante) return D('TUN: ... QUAL PIUMA AL VENTO !\nPlus fort !\nTUN: On ne me l\'avait jamais demandé !');
  if (!F.sel_turi) { F.sel_turi = 1; await D(`Turi ?
*wait 500
TUN: Il est en vacances. Chez une tante.
Je viens de la part de Nino.
*wait 900
TUN: Nino est au fond de la mer. Ils me l'ont dit. Avec le bac.
${F.cale === 'nino' ? 'Il est à terre, avec un camion, et il parle tout le temps.' : 'Il a nagé. Il est à terre, avec un camion, et il est de très mauvaise humeur.'}
*wait 700
*sfx souffle
Derrière la couverture, quelqu'un pleure, et essaie que ça ne s'entende pas.
TUN: Il a mangé ?
De la glace aux amandes. Au petit déjeuner.
TUN: Alors il va bien.`); }
  await tree('sel_tur', [
    { q: 'On me dit que vous chantiez.', a: `TUN: Avant.
TUN: Ils m'ont mis un micro, à Palerme. J'ai chanté tout le répertoire, j'étais content. Ensuite ils ont ouvert une caisse, et la caisse a chanté avec ma voix.
TUN: Au début, elle chantait comme moi. Et puis ils l'ont corrigée.
Corrigée ?
TUN: Les fausses notes. Ils les ont enlevées, une par une. Elle ne se trompe plus. C'est magnifique.
*wait 500
TUN: Seulement, ce n'est plus personne.
*wait 400
TUN: Alors je me tais. À quoi bon ? Elle le fait mieux.
*set sel_tait` },
    { q: 'Il me faudrait un peu de bruit.', if: () => F.sel_tait && !F.sel_chante, keep: 1, a: () => selEncourager() },
    { q: 'Qui a la clé de cette grille ?', a: 'TUN: Le garde. À la ceinture, dans le dos. Il vérifie toutes les heures. Il a l\'oreille, cet homme-là : il entend fondre la glace.' },
    { q: 'Que faites-vous ici ?', a: 'TUN: Je répare la machine à glace. Quand elle marche, ils me gardent. Alors elle tombe souvent en panne, mais pas longtemps.\nVous n\'êtes pas bête.\nTUN: Ça, il ne faut pas le leur dire.' },
    { q: 'Tenez bon.', end: 1 },
  ]);
}
async function selEncourager() {
  const i = await choose(['Votre voix est magnifique, Turi.', 'La caisse chante moins bien que vous.', 'Votre frère dit que vous chantez faux.']);
  if (i === 0) return D('TUN: On voit que vous ne m\'avez jamais entendu.');
  if (i === 1) return D('TUN: Non. Elle chante mieux. C\'est gentil quand même.\nLes compliments ne prennent pas. Il voudrait des nouvelles de quelqu\'un qui l\'écoute vraiment.');
  F.sel_chante = 1; await D(`TUN: ... Il a dit ça ?
Il le dit à tout le monde. À Tunis, à Palerme, dans le camion. « Mon frère chante faux. » Il le dit avec la main sur le cœur.
*wait 900
TUN: À tout le monde.
Il a reconnu votre voix dans la caisse, parce qu'elle était fausse. Une juste, il serait passé à côté.
*wait 800
TUN: Il m'écoute, alors.
*wait 500
*sfx souffle
TUN: LA DONNA È MOBILE !
*shake 4
Une mouette tombe d'une poutre. Elle se rattrape.
TUN: QUAL PIUMA AL VENTOOO !
*geste SBI 5
SBI: Nein. Nein, nein, nein. NEIN !
Il porte les mains à sa tête. Il fouille ses poches. Il en sort deux boules de cire rose, et il se les enfonce dans les oreilles, jusqu'au poignet.
*wait 400
Puis il se tourne vers la mer. Lentement, ses épaules redescendent.
DOU: Le la ! Il l'a raté ! Exactement comme tout à l'heure ! Quel tempérament !
*pts sel_chante 10`);
}
async function selCle() {
  if (F.sel_cle) return D('Il n\'a plus rien que je veuille. Laissons-lui sa ceinture.');
  if (!F.sel_chante) return D('Il a l\'oreille d\'un chat. Il entendrait le fouet avant que je l\'aie levé. Il faudrait qu\'il n\'entende plus rien.');
  F.sel_cle = 1; await D(`*pose fouet
*sfx fouet
Ça claque comme un coup de fusil. Bellafirma se jette derrière une ancre. Le brigadier cherche qui a joué du tambour.
*wait 500
Le garde se gratte l'oreille.
La clé est au bout de la lanière. Elle fume de froid.
*give cle_glace
*pts sel_cle 10`);
}
async function selLiberer() {
  if (F.sel_libre) return;
  await D(`*walk 492 884 r
*gros 640 720 1.5
*pose reach
*lose cle_glace
*sfx verrou
*pivote grille 1 1
*set sel_grille
*sfx grille
*pivote grille .16 800
TUN: ... È DI PENSIER !
Venez. Vous êtes libre.
TUN: Je m'arrête ?
Surtout pas.
*fond turi 0 1
*bouge turi -112 -122 1
*set sel_libre
*fond turi 1 450
*bouge turi 0 0 1000
*large
Il sort de la glace, une couverture sur les épaules, du givre dans la moustache. Il a la tête de Nino, en plus large. Il cligne des yeux, il voit la mer, il remplit ses poumons.
TUN: LA DONNA È MOBIIILE !
LEI: Mon Dieu.
Quoi ?
LEI: C'est vraiment toujours au même endroit.
*pts sel_libre 10`);
  await selFini();
}
/* les neuf marches : il monte jusqu'au volant, puis il redescend. Là-haut, il garde la taille qu'il a sur l'estrade (1,36 m au-dessus du sol) */
async function selMonte(haut) {
  bornesH.set(G.room, { w: G.room.walk, a: -.045, z: 1.45 }); if (haut) { await walkTo(470, 800); await walkTo(338, 588, 'r', true); if (!presse()) await cadreVers(cadreGros(520, 560, 1.55), 700); }
  else { if (!presse()) cadreVers(null, 700); if (G.hero.y < 700) await walkTo(470, 806, 'f', true); }
}
async function selCouvercle() {
  if (F.sel_ouvert) return D('J\'ai pris ce qu\'il fallait. Le reste, c\'est du thon.');
  await selMonte(1); if (await selVolant()) { await selMonte(0); await selFini(); } else await selMonte(0);
}
async function selVolant() {
  if (!F.sel_chante) { F.sel_couine = 1; await D(`*pose tire
*sfx grille
COUIIIC.
*large 300
SBI: WAS WAR DAS?
*vers SBI 1150 930
Il a traversé la moitié de la salle avant que je lâche le volant.
DOU: Inventaire des chaudières. Deux.
QUA: D... deux.
*wait 300
*vers SBI 1620 850
L'homme en gris retourne à sa place. Il a l'oreille très fine. C'est son métier, ou son malheur.`); return; }
  await D(F.sel_purge ? 'LEI: On reprend. Toute la vapeur vers la glace, rien vers vous.' : `*pose tire
*sfx grille
COUIIIC. Le garde sourit à la mer.
*sfx vapeur
*poussiere 440 470
Un tour. Deux tours. Un jet de vapeur me siffle sous le menton.
*poussiere 440 470
LEI: Arrêtez ! Elle est sous pression ! Si vous ouvrez, on vous retrouvera à Tunis !
Et si on éteint ?
LEI: Il faudrait deux heures. On va plutôt la contourner. J'envoie la vapeur tout droit dans la machine à glace. Aidez-moi à tourner les coudes.
*set sel_purge`);
  const ok = await essai('tuyaux', { titre: 'La vapeur contourne', aide: 'Cliquez sur les tuyaux pour conduire la vapeur de la petite chaudière à la machine à glace, à droite.', nx: 7, ny: 5, graine: 23, couleur: '#f3e6d0', son: 'vapeur' });
  if (!ok) { await D('*sfx vapeur\n*poussiere 440 470\nLEI: Ça revient vers nous. Fermez, fermez !\nOn a perdu un joint et la moitié de mes cils. On recommencera.'); return; }
  await D(`*sfx vapeur
*wait 300
*sfx declic
Les tuyaux toussent, puis ils chantent. Derrière le mur, la machine à glace se met au galop.
LEI: Maintenant.
*pose tire
*sfx grille
Trois tours. Quatre.
*pivote couvercle 1 1
*set sel_ouvert
*sfx metal
*pivote couvercle .2 800
*gros 440 470 2.2
Un écho de casserole. Une très grande casserole.
*wait 400
Dedans, il fait tiède. Une étagère. Neuf gros volumes bleus : « Comptes du thon ». Je les sors un par un. Mille neuf cent trente et un. Trente-deux. Zéro. Zéro. Zéro.
Sous le neuvième, un registre brun, sans titre. Le seul qui n'ait pas de poussière.
*give registre
*large
QUA: C'est lui. C'est mon écriture. ... Je ne la reconnais pas.
*pts sel_registre 20`);
  return 1;
}
async function selFini() {
  if (!has('registre')) return D('Il reste le registre. Et Turi a du souffle, mais pas jusqu\'à demain.');
  if (!F.sel_libre) return D('J\'ai le registre. Il reste un homme dans la glace. On ne part pas sans lui.');
  await selDepart();
}

/* ================= SIX HEURES ================= */
async function selDepart() {
  music('danger'); await D(`*sfx moteur
*wait 500
*entre PAS 1870 850 r 1960,797
PAS: Vedette.
Le passeur est sur le petit quai. Je ne sais pas depuis quand.
QUA: Six heures moins dix. Ils ont dix minutes d'avance ! Ils ne sont JAMAIS en avance !
*bouge vedette 175 0 1
*set sel_vedette
*gros 2430 660 1.7 700
*bouge vedette 22 0 2200
Quatre hommes en gris, debout dans une vedette grise. Ils arrivent droit sur la herse.
*large
DOU: Six heures. D'habitude, je regarde les moulins.
*wait 600
Il se tourne vers la mer. Il la regarde bien en face.
DOU: D'ici, je ne vois aucun moulin.
*walk 2060 900 r
*pose fouet
*sfx fouet
La lanière attrape le cliquet du treuil. Je tire.
*sfx mecanisme
*bouge herse2 0 -152 1
*set sel_herse
*gros 2430 660 1.5 350
*bouge herse2 0 0 420
*sfx metal
*sfx splash
*poussiere 2520 712
*poussiere 2620 712
*shake 18
Deux tonnes de fer tombent dans l'eau, juste devant la proue. La vedette freine. Une vedette ne freine pas.
*bouge vedette 0 0 500
*sfx boom
*tourne vedette 7 200
*eclat 2500 690
*wait 600`);
  if (!HEADLESS) await appear('naufrage', { c: 'SBI', x: 2580, y: 706, h: 100, cache: 1, deco: 1, pied: 0 });   // celui qui parle est derrière la grille, pas le garde
  await D(`SBI: ... Hilfe.`); vanish('naufrage'); await D(`*large
${voie('ruse') ? 'DOU: Entrée interdite pendant l\'inventaire ! C\'est écrit !\nFAU: C\'est écrit ! Je viens de l\'écrire !' : voie('equipe') ? 'DOU: Le rideau est tombé, messieurs ! On n\'entre pas pendant l\'acte !' : 'DOU: Et ne me dites pas que vous ne savez pas nager ! On apprend très vite !'}
*wait 400
Notre garde n'a rien entendu. Il nous tourne le dos, il regarde un goéland. Il doit trouver que c'est la plus belle journée depuis trois semaines.
QUA: Il y a une autre porte, par le quai. Il leur faudra dix minutes. J'ai compté, un jour où je m'ennuyais.`);
  await selPage();
}
async function selPage() {
  music('mystere'); await D(`*vers DOU 1180 925
*walk 905 900 r
Dix minutes. Je pose le registre sur le pupitre.
Des colonnes, des dates, une écriture de bon élève.
« 22 mai. Deux lampes, une échelle, un sosie. » « 20 juin. Pour fermer la route : 200. Pour l'ouvrir : 200. » « 23 juin. Un bac. »
LEI: Il a tout noté.
QUA: J'ai tout noté. Lui, il dictait en marchant.
*wait 400
LEI: « Quaglia, R. Décès, 30 juin. » Vous l'avez vraiment souligné.
QUA: Deux fois. À la règle.
*wait 500
Je tourne la page. Quarante et une.
*wait 700
« Brigadier Cantalupo, P. Quarante lires par mois. Pour regarder les moulins. »
*wait 900
Personne ne parle. Turi chante toujours, tourné vers la mer. Le la est faux.
DOU: C'est moi.
*wait 500
Il a retiré sa casquette.
DOU: On m'a dit que c'était pour de la contrebande de cigarettes. Je n'ai pas demandé. J'aurais dû demander.
DOU: J'ai acheté une baguette. En ébène. Et le reste, en partitions. Je les lisais le soir, chez moi, fenêtre fermée.
LEI: Trente-sept visages sont passés devant vous, brigadier.
DOU: Oui, mademoiselle.
*wait 700
QUA: Un registre auquel il manque une page, monsieur, c'est un registre qui a peur. Un avocat le verra tout de suite.
FAU: Je peux la refaire sans lui. En dix minutes. Personne ne verra rien.
LEI: Moi, je le verrai.`);
  const i = await choose(['Arracher la page, et la lui donner.', 'Laisser la page à sa place.']); F.page = i === 0 ? 'arrachee' : 'entiere'; gagne('sel_choix', 10);
  await D(i === 0 ? `*wait 500
*sfx papier
J'ai pris la règle de Quaglia. Le papier fait un bruit très net.
Tenez.
DOU: Pourquoi ?
Parce que tout à l'heure, vous avez regardé du bon côté.
*wait 800
Il plie la page en quatre. Il ne la jette pas. Il la glisse dans sa partition, au troisième acte.
DOU: Je la garderai. Il faut bien que quelqu'un sache ce qu'il y avait dessus.
QUA: Quarante, puis quarante-deux.
*wait 300
QUA: Je n'ai jamais vu ça. Je ne vais pas dormir.
LEI: C'est peut-être une bonne action, Jones. C'est aussi une preuve abîmée. Nous le saurons quand il faudra la montrer.` : `*wait 700
Je lisse la page, et je la laisse où elle est.
Je suis désolé, brigadier.
DOU: Non. C'est bien.
*wait 600
DOU: Dans un orchestre, on joue aussi les mesures où l'on s'est trompé. On ne peut pas les sauter. Le public compte.
QUA: Il compte, oui.
DOU: J'écrirai à Rome. Une vraie lettre. Sans faute, si j'y arrive.
FAU: Je vous aiderai pour les fautes.
*wait 400
LEI: Vous auriez pu l'arracher. Je ne vous l'aurais pas reproché.
${F.cire === 'vivant' ? 'Si.\nLEI: ... Oui. Mais pas longtemps.' : 'Si. En hiver.\nLEI: ... Oui. En hiver.'}`);
  await D(`*sfx step
LEI: Je les fais sortir. Passez par la conserverie. Et trouvez-moi ce qu'il cherche dans cette lagune.
Deux minutes.`);
  F.sel_parti = 1; music('ondes'); await art('cine_09b', `N: La conserverie. Des carreaux cassés, des filets, une lampe à pétrole.
G: La carte de Bellafirma. Il avait raison, c'est la seule belle page.
G: La lagune, l'île, la route des Phéniciens. Et au milieu, là où il n'y a rien, une croix.
G: « 5 juin. Location, barque Santa Pazienza, avec plongeur. Barque perdue en mer. » « 6 juin. Plongeur, un. A refusé sa paie. »
*wait 500
G: On peut refuser beaucoup de choses, dans ce métier. Je n'avais encore jamais vu ça.
*wait 700
G: J'ai levé les yeux. La porte était ouverte sur la mer.
G: Il faisait nuit. Il y avait même une lune.
*wait 900
G: Ma montre disait six heures cinq.
LEI: Jones ?
G: Elle a poussé la porte. Le soleil est entré d'un seul coup, avec les mouettes.
LEI: Pourquoi restez-vous dans le noir ?
G: Je n'ai rien répondu. J'ai regardé la lampe. Je l'avais remplie en m'asseyant.
G: Elle était vide.`);
  await selFin();
}
async function selFin() {
  F.sel_fin = 1; await go('eau_mozia', 'fin'); music('emotion');
  await D(`*sfx eau
La lagune, de nouveau. Le soleil n'a pas bougé. Je ne lui demande plus rien.
Turi n'a pas arrêté de chanter depuis la thonerie. Le passeur a mis sa main sur une oreille. L'autre tient la rame.
*wait 400
Au bord de la route, Nino décharge un cageot. Il s'arrête. Il écoute.
NIN: C'est faux.
*wait 700
NIN: C'est... C'EST FAUX !
*sfx bois
Le cageot est par terre.
*vers NIN 1290 885
NIN: C'EST LUI ! C'EST LUI ! IL RATE LE LA !
TUN: NINO !
NIN: TU RATES LE LA, IMBÉCILE !
*wait 900
Ils se tiennent par la nuque, front contre front. Ils parlent tous les deux, en même temps, et ils se répondent.
TUN: Tu as maigri.
NIN: Tu es gelé.
TUN: Tu dis à tout le monde que je chante faux ?
NIN: À tout le monde !
*wait 700
LEI: J'ai du sel dans l'œil.
C'est l'endroit pour ça.
*wait 400
${selFache() ? 'NIN: Dottore. À Tunis, vous avez choisi une caisse. Je m\'étais promis de vous en vouloir jusqu\'à Noël.\n*wait 500\nNIN: Il va falloir que je trouve quelqu\'un d\'autre.' : F.cale === 'nino' ? 'NIN: Dottore. Je vous devais une cheville. Maintenant, je vous dois un frère. Je n\'aurai jamais assez de famille pour vous rembourser.' : 'NIN: Dottore. Pour le canot, on est quittes. Pour la brioche aussi. Pour lui... pour lui, il n\'y a pas de prix, alors je ne vous paierai pas.'}`);
  await D(`*geste FAU 7
FAU: Ragionier Quaglia part avec moi. Demain, il naîtra à Livourne. Veuf, optimiste, bonne vue.
QUA: J'ai demandé qu'on laisse la date de naissance. J'y tenais.
QUA: Monsieur... une chance sur deux, vous aviez dit.
Oui.
QUA: Je crois que c'était un peu plus. Je referai le calcul samedi.
*wait 400
QUA: Samedi !
*wait 300
DOU: Je ne vois toujours aucun panama. ${F.page === 'arrachee' ? 'Mais dimanche, je lui montrerai quelque chose, dans une partition.' : 'Mais dimanche, il m\'aidera à écrire une lettre.'}
FAU: Professeur ! Ce bleu, sur ma carte. Vous l'avez vu ?
Je l'ai vu.
FAU: Alors je suis vivant.
*wait 600
Il reste le passeur, la bonbonne, et une croix au milieu de l'eau.
Vous connaissez cet endroit ?
*wait 700
PAS: Oui.
Vous nous y emmenez ?
PAS: Non.
*wait 900
PAS: Pas dans celle-ci.
*wait 400
PAS: Au port. À sept heures.`);
  await suivant('N: Le port de la lagune, sept heures du soir.');
}
