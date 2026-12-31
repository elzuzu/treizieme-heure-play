'use strict';
/* CHAPITRE 8 — PALERME. Un ténor de trop. Dimanche 25 juin 1939, fin de journée et soir. Drapeaux : opr_… ; drapeau durable : tano ('rendue' ou 'preuve'). */
C('TEN', 'Fausto', '#f3cdb8', null, { h: 1 });
CH[7] = {
  titre: 'Un ténor de trop', lieu: 'Palerme', ville: 'Palerme', date: '25 juin 1939, fin de journée', image: 'cine_07a', debut: 'pal_douane', entree: 'def',
  but: () => F.opr_soir ? 'Le spectacle commence. Il faut décrocher la lune avant la fin du premier air.' : F.opr_cle ? 'Tout préparer dans les coulisses, puis attendre sept heures.' : F.opr_tano ? 'Rendre à Bianca la malle de Tano. Elle paie bien, et en réponses.' : 'Suivre la caisse numéro 19 et trouver d\'où sort la voix du ténor.',
  resume: 'À Palerme, le plus beau ténor d\'Italie chante la bouche fermée. Sa voix sort d\'une machine de Kessler, et elle appartient à un mort. Le journal de demain annonce qu\'Indy volera cette machine ce soir. Il s\'en voudrait de faire mentir la presse.',
  garde: [], acquis: { f: { tano: 'preuve' }, inv: [] },
  async intro() {
    music('opera');
    await art('cine_07a', `N: Palerme, dimanche 25 juin 1939, cinq heures. Répétition générale au Teatro Massimo.
N: Fausto Bellarosa est le plus beau ténor d'Italie. Il ouvre les bras, et sa voix monte jusqu'aux dernières loges.
N: Puis il ferme la bouche.
*wait 600
N: La voix continue. Quatorze secondes, montre en main.
G: Derrière le rideau, à un mètre de moi, un pavillon de cuivre. Il chante très bien. Il ne salue pas.
G: Le journal de demain m'accuse d'un vol, ce soir, au théâtre. Je me demandais quoi. Je crois que j'ai trouvé.
N: Avant les rappels, des hommes en gris ont remballé la machine. À sept heures, le ténor chante en privé pour le préfet. Pas ici. Dans le plus petit théâtre de la ville.
G: La caisse voyage sous scellés diplomatiques. Et dans ce port, même les scellés passent par la douane.`);
    await go('pal_douane', 'def');
  },
};
const oprSelon = o => ({ toString: () => parVoie(o) });

/* ---------- objets ---------- */
I('citron_amer', 'le citron cabossé', { look: 'Petit, bosselé, une feuille de travers. Il a l\'air d\'avoir des regrets.', use: 'J\'en croque un bout. Mes oreilles viennent de se rapprocher.' });
I('manivelle_pal', 'la manivelle', { look: 'La manivelle d\'un vieux phonographe. Fer forgé, poignée de buis. Un bout carré, comme toutes les autres.', use: 'Je tourne dans le vide. Le vide ne joue rien.' });
I('paprika_pal', 'le cornet de paprika', { look: 'Du paprika très fin, rouge brique. Il se glisse partout, y compris dans les poches et dans les plaies.', use: 'Atchoum. Voilà. Nous sommes fixés.' });
I('rouget', 'le rouget', { look: () => D(F.opr_poisson ? 'Un rouget, frais, tamponné sur le flanc. Légalement, il est arrivé en Italie aujourd\'hui.' : 'Un rouget. Très rouge, très voyant, posé au milieu de mon enquête. Dans un roman, je m\'en méfierais.'), use: 'Je lui demande s\'il a vu quelque chose. Il a l\'air surpris. C\'est sa tête habituelle.' });
I('bulletin_pal', 'le bulletin 22 bis', { look: () => D(F.opr_signe ? 'Cinq timbres, une signature. Il ne manque plus que l\'inspecteur.' : F.opr_timbres ? 'VU, DÉFUNT, ARTISTE, VEUVE, RENDRE. Il ne manque que la signature de la veuve.' : 'Cinq cases vides. Dans chaque case, un petit dessin pâle : un œil, une lune, un masque, une rose, une main.\nJ\'ai lu des tombes plus bavardes.') });
I('carte_tano', 'la carte aux deux fauteuils', 'Deux fauteuils à vie, au nom de Gaetano Mirabella et d\'un invité. La vie de qui, ce n\'est pas précisé.');
I('cle_souffleur', 'la clé du souffleur', 'Une grosse clé en forme de coquille. Elle ouvre ce que le public ne doit pas voir.');
I('cornet_pal', 'le pavillon de cuivre', { look: 'Le pavillon du phonographe. Bosselé, mais il porte loin.', use: 'Je crie « Hé ! » dedans. Trois personnes se retournent et une fenêtre se ferme.' });
X('citron_amer', 'rouget', () => D('Un filet d\'huile, un gril, et l\'enquête attendrait demain. Non.'));
X('paprika_pal', 'rouget', () => D('Je suis en train de cuisiner au lieu d\'enquêter.'));
X('manivelle_pal', 'cornet_pal', () => D('Il me manque la boîte, le disque et le salon qui va avec.'));

RELIQUE('tampon_bourbon', 7, 'le tampon du royaume disparu', 'Douane des Deux-Siciles, 1859. Un an plus tard, Garibaldi débarquait à Marsala et le royaume tombait. Le tampon marche encore.');
RELIQUE('moustache_roland', 7, 'la moustache de Roland', 'Crin de cheval, 1874. Elle a perdu la bataille de Roncevaux tous les soirs pendant soixante-cinq ans, sans se décoller.');
COUPURE('journal_pal25', 7, 'Le journal du 25 juin 1939', 'Le Siam change de nom : il faudra dire Thaïlande. Les fabricants de globes demandent un peu de calme.\nÀ Londres, quatre bombes ont explosé samedi dans le quartier des théâtres. Une vingtaine de blessés.\nParis cède le Hatay à la Turquie et échange avec Ankara une promesse d\'assistance.\nCuriosité : un studio présente une jeune première qui n\'existe pas. On l\'a composée avec les photographies de plusieurs actrices. Elle ne réclame aucun cachet. Les autres, si.');

/* ---------- objectifs ---------- */
OBJ(7, 'guichet', 'Retrouver la caisse numéro 19', () => 1, () => F.opr_caisse, ['Une caisse a quitté le théâtre pour le port. Au port, tout passe par la douane.', 'L\'inspecteur aime tamponner. Quelqu\'un l\'en empêche, et ça le ronge.', 'Parle à l\'inspecteur, à la douane, et dis-lui qu\'une caisse est arrivée du Teatro Massimo.']);
OBJ(7, 'caisse', 'Savoir ce que contient la caisse numéro 19', () => F.opr_caisse, () => F.opr_bloc, ['L\'inspecteur a tout écrit lui-même. Puis on lui a pris la feuille.', 'Il appuie très fort quand il est vexé. La feuille du dessous s\'en souvient.', 'Prends du paprika à l\'étal d\'épices, au marché, et répands-le sur le bloc du comptoir de la douane.']);
OBJ(7, 'theatre', 'Trouver le théâtre des pupi', () => F.opr_caisse, () => G.s.seen['room:pal_theatre'], ['Des accessoires d\'opéra, ça finit dans un théâtre.', 'Il y en a un derrière le marché.', 'Sors de la douane vers le port, traverse le marché et passe l\'arche, à droite.']);
OBJ(7, 'garde', 'Entrer dans les coulisses', () => G.s.seen['room:pal_theatre'], () => G.s.seen['room:pal_coulisses'], ['L\'homme en gris ne bougera pas pour moi. Pour la machine, peut-être.', 'Au fond de la salle, il y a un piano à cylindre. Il donnerait le signal du concert, s\'il avait sa manivelle.', 'Prends la manivelle du phonographe à l\'étal du brocanteur et mets-la sur le piano à cylindre. Si Nino t\'a à la bonne, il peut aussi s\'occuper du garde.']);
OBJ(7, 'voix', 'Trouver par où sort la voix', () => G.s.seen['room:pal_theatre'], () => F.opr_coquille, ['Quand la voix chante, tout le monde regarde le ténor. Il vaut mieux regarder ce qui bouge.', 'Une voix, c\'est de l\'air. Cinq flammes bordent la scène.', 'Mets la manivelle du phonographe, qui est chez le brocanteur, sur le piano à cylindre : la voix démarre. Regarde les lampes de la rampe, puis démonte la coquille dorée, devant celle du milieu.']);
OBJ(7, 'bianca', 'Faire parler Bianca', () => F.opr_vue, () => F.opr_tano || F.opr_cle, ['Elle sait tout et elle fait payer.', 'Son premier prix pousse sur un étal du marché. Le plus laid sera le bon.', 'Prends le citron cabossé à l\'étal de citrons et apporte-le à Bianca, au théâtre.']);
OBJ(7, 'malle', 'Rendre la malle de Tano', () => F.opr_prix2, () => F.opr_cle, ['Un mort ne peut pas signer. Sa veuve, oui, avec le bon bulletin.', 'Le bulletin veut cinq timbres. Les vieux dossiers du bureau des timbres gardent la clé des petits dessins, et la machine pneumatique répond aux questions.', 'Demande le bulletin à l\'inspecteur (parle-lui de la malle), puis va au bureau des timbres : œil = VU, lune = DÉFUNT, masque = ARTISTE, rose = VEUVE, main = RENDRE. Fais signer Bianca, rends le bulletin à l\'inspecteur et ouvre la malle au théâtre.']);
OBJ(7, 'temoin', 'Amener l\'inspecteur au spectacle', () => F.opr_cle, () => F.opr_invite, ['Si je dois voler quelque chose, autant qu\'un homme honnête regarde.', 'Il ne se faufile pas. Il lui faut une vraie place.', 'Donne à l\'inspecteur la carte aux deux fauteuils trouvée dans la malle.']);
/* ce que Bianca exigera avant de lever le rideau, et que l'indice doit donc dire */
const oprReste = () => (F.opr_cle ? '' : 'Il te faut d\'abord la clé du souffleur : elle est dans la malle de Tano. ') + (F.opr_lune ? '' : 'Regarde la lune de près, depuis les coulisses. ') + (F.opr_coquille ? '' : 'Démonte la coquille dorée, devant la scène. ') + (F.opr_invite ? '' : 'Donne à l\'inspecteur la carte aux deux fauteuils, trouvée dans la malle. ');
OBJ(7, 'lune', 'Décrocher la lune', () => F.opr_lune || F.opr_cle, () => F.opr_fini, [oprSelon({ ruse: 'La machine obéit au ténor. Il suffirait qu\'elle le comprenne de travers.', equipe: 'Leïla dit qu\'on peut faire taire un tuyau. Bianca dit qu\'elle a encore une voix.', action: 'Elle pend au-dessus de la scène. Il y a une échelle, une passerelle et un nuage.' }), oprSelon({ ruse: 'Fausto commande avec ses pieds. Les fils passent sous la trappe.', equipe: 'Il faut un second pavillon, branché sur le tuyau de plomb, sous la trappe.', action: 'Le nuage d\'orage descend avec un treuil, sous la trappe. Il lui manque une manivelle.' }), INDICE(() => oprReste() + parVoie({ ruse: 'Fais parler Fausto (une fois le garde parti), ouvre la trappe avec la clé du souffleur et croise les fils : talon gauche sur rouge, pointe gauche sur verte, talon droit sur blanche, pointe droite sur bleue. Puis dis à Bianca que tu es prêt.', equipe: 'Demande à Nino le pavillon du phonographe, ouvre la trappe avec la clé du souffleur, pose le pavillon sur le tuyau. Puis dis à Bianca que tu es prêt. Pendant le spectacle, règle les trois boutons jusqu\'au silence.', action: 'Ouvre la trappe avec la clé du souffleur et mets la manivelle sur le treuil du nuage. Puis dis à Bianca que tu es prêt. Le reste se passe là-haut, au fouet et aux poings.' }))]);

/* ================= LA DOUANE ================= */
R('pal_douane', {
  ch: 7, name: 'La douane du port', bg: 'bg_pal_douane', amb: 'hotel', music: 'palerme', sc: [750, 385, 1000, 620],
  walk: [[112, 818], [365, 778], [430, 772], [1595, 772], [1650, 745], [1790, 745], [1835, 790], [1826, 900], [1790, 1040], [110, 1040], [85, 930]],
  obs: [{ si: () => !F.opr_malle, p: pave(450, 796, 655, 818) }],
  fg: [{ z: 764, p: [[415, 545], [470, 533], [1575, 540], [1600, 546], [1590, 572], [1588, 751], [432, 754], [432, 585], [415, 560]] }, { z: 2000, p: [[0, 0], [150, 0], [96, 95], [66, 195], [92, 232], [62, 265], [48, 300], [48, 885], [72, 915], [80, 1080], [0, 1080]] }, { z: 2000, p: [[1765, 0], [1920, 0], [1920, 1080], [1822, 1080], [1832, 905], [1858, 880], [1856, 300], [1826, 215], [1850, 185], [1826, 95]] }],
  entry: { def: [1500, 880, 'l'], pal_marche: [1700, 800, 'l'], pal_bureau: [200, 880, 'r'] },
  first: `*sfx tampon
*wait 300
*sfx tampon
La douane du port. Un dimanche soir, et c'est ouvert. Ils ferment le lundi, pour ranger ce qu'ils ont tamponné le dimanche.
INS: Suivant !
Je suis seul.
INS: Alors ça ira vite. Suivant !`,
  actors: { ins: { c: 'INS', x: 1000, y: 742, if: () => !F.opr_soir, talk: () => oprInspecteur(), look: tour('L\'inspecteur du port. Moustache fine, mâchoire carrée, et l\'œil d\'un homme qui a trouvé une faute d\'orthographe dans la Bible.', 'Il a de l\'encre sur trois doigts. Chez les autres, c\'est de la négligence. Chez lui, c\'est un grade.'), at: [850, 800, 'r'], pensee: 'Passer au guichet > Revenir au guichet|Jauger l\'inspecteur', on: {
    bulletin_pal: () => oprRendreBulletin(), carte_tano: () => oprInviter(),
    rouget: () => { if (F.opr_poisson) return D('INS: Il est en règle, docteur. Ne le montrez plus, il va s\'abîmer.'); return D('INS: Poisson. Frais. Non déclaré.\n*sfx tampon\n*set opr_poisson\nINS: Voilà. Il est en règle.\nVous avez tamponné un rouget.\nINS: J\'ai fait plus vivant.\n*pts opr_poisson 3'); },
    citron_amer: 'INS: Produit agricole, un. Trop laid pour être de la contrebande. Passez.', paprika_pal: 'INS: J\'ai déjà déjeuné.', manivelle_pal: 'INS: Une manivelle seule ? Alors c\'est une pièce détachée. Détachée de quoi, je ne veux pas le savoir.', '*': 'INS: Rien à déclarer, rien à tamponner. Rangez-moi ça.' } } },
  props: {
    bloc: { get img() { return F.opr_bloc ? 'pr_opr_bloc' : 'pr_bloc_douane'; }, x: 742, y: 549, h: 38, z: 765, n: 'le bloc de bordereaux', at: [742, 800, 'b'], near: 1, look: () => D(F.opr_bloc ? 'En blanc sur rouge : une lune de cuivre, une trompe, neuf mètres de tuyau. Et trente-huit kilos.' : 'La première feuille est blanche, mais creusée. Celui qui a écrit sur la précédente avait un compte à régler.'), use: () => D(F.opr_bloc ? 'Il a dit tout ce qu\'il savait.' : 'Les creux gardent les mots. Il faudrait une poudre fine, bien colorée, qui s\'y dépose.'), on: { paprika_pal: () => oprBloc(), citron_amer: 'Du jus de citron sur un bloc officiel ? On accuserait un espion.', '*': 'Ça ne révélera rien. Il faut une poudre, et qui se voie.' }, pensee: { use: 'Chercher ce que le bloc a retenu', look: 'Examiner la feuille creusée' } },
    tampons: { img: 'pr_tampons_douane', x: 1225, y: 549, h: 82, z: 765, n: 'le manège à tampons', at: [1225, 800, 'b'], look: 'Entré, sorti, saisi, relâché, payé, perdu. La vie entière tient sur un manège.', use: tour('INS: Reposez ça. C\'est chargé.', 'INS: Docteur. On commence par un petit tampon, et on finit ministre.'), pensee: { use: 'Emprunter un tampon', look: 'Lire les tampons' } },
    malle: { img: 'pr_malle', x: 552, y: 818, h: 153, n: 'la vieille malle', if: () => !F.opr_malle, at: [715, 850, 'l'], near: 1, look: tour('Une malle de théâtre. Étiquettes de Naples, de Malte, de Tripoli. Un plomb de douane sur le fermoir, et deux ans de poussière.\n*set opr_vumalle', 'Deux lettres peintes sur le couvercle : G. M. Quelqu\'un a dessiné une petite lyre entre les deux.'), open: 'INS: Le destinataire ouvre. Le destinataire seul. Écartez-vous du destinataire.', push: 'Lourde. Des vêtements, des livres, et le poids de l\'administration.', pensee: { open: 'Faire sauter ce plomb', look: 'Lire les étiquettes de la malle' } },
  },
  hs: {
    cellule: { n: 'la cellule', r: [62, 165, 290, 590], at: [240, 835, 'b'], look: tour('La cellule des fraudeurs. Fraîche, propre, vue sur cour. J\'ai payé plus cher pour moins bien.', 'Sur le mur, quelqu\'un a gravé « innocent ». Juste en dessous, une autre main : « moi aussi ».'), open: 'INS: Vous n\'avez encore rien fait. Un peu de patience.', pensee: { open: 'Entrer dans la cellule', look: 'Visiter la cellule du regard' } },
    banc: { n: 'le banc de la cellule', r: [55, 600, 165, 110], look: 'Scellé au mur. Même ici, ils ont peur qu\'on emporte les meubles.' },
    serrure: { n: 'la serrure', r: [255, 520, 105, 60], look: 'Serrure à gorges, 1880. Quatre minutes, avec une épingle. Mais on ne force pas une cellule pour y entrer. Ça fait mauvais effet au procès.' },
    volets: { n: 'les persiennes', r: [522, 95, 100, 370], look: 'Elles découpent le soleil en tranches. En juin, il en reste toujours pour le soir.' },
    fenetre: { n: 'la vieille ville', r: [625, 235, 72, 225], look: 'Un château sur sa colline, des maisons qui montent. Phéniciens, Arabes, Normands, Espagnols, Bourbons. La douane a tamponné tout le monde.' },
    ventilo: { n: 'le ventilateur', r: [815, 60, 395, 130], look: tour('À l\'arrêt. Il lui manque une pièce.', 'INS: La pièce est arrivée en mars.\nOù est-elle ?\nINS: À la douane.') },
    casiers: { n: 'les casiers', r: [812, 200, 690, 330], look: tour('Soixante-cinq cases. Chaque bateau, chaque caisse, chaque jambon. On pourrait refaire une civilisation à partir de ce meuble. Elle ferait la queue.', 'La case 19 est vide. On l\'a époussetée exprès.\n*set opr_caisse'), at: [1160, 800, 'b'], open: 'INS: On ne touche pas aux casiers. Un archéologue est passé en 1926. Je retrouve encore des lettres au milieu des chiffres.', pensee: { open: 'Fouiller les casiers', look: 'Parcourir les casiers des yeux' } },
    comptoir: { n: 'le comptoir', r: [430, 560, 1160, 190], look: 'Du noyer. De ce côté, on attend. De l\'autre aussi, mais c\'est payé.' },
    lumiere: { n: 'les rayures de soleil', p: [[405, 210], [455, 170], [455, 500], [405, 500]], look: 'Le soleil dessine des barreaux sur le mur. Dans cette pièce, même la lumière est retenue pour vérification.' },
    porte: { n: 'la sortie sur le port', r: [1680, 165, 165, 560], at: [1745, 768, 'b'], exit: 'pal_marche', son: 'porte', look: 'Le quai, la mer, l\'odeur du goudron chaud. Le marché commence derrière.', pensee: 'Sortir vers le marché|Regarder dehors' },
    couloir: { n: 'le couloir des timbres', r: [0, 250, 78, 660], at: [135, 890, 'l'], exit: 'pal_bureau', look: 'Une flèche peinte : « Service central des timbres ». La peinture est fraîche. La flèche hésite.', pensee: 'Suivre la flèche vers le bureau des timbres|Lire le panneau du couloir' },
  },
});
async function oprInspecteur() {
  await tree('opr_ins', [
    { q: 'On m\'a dit que vous me cherchiez.', a: `INS: Jones, Henry, docteur. Signalé ce matin par votre hôtel. Vol au théâtre.
Quand ?
INS: Ce soir.
Donc je ne l'ai pas encore commis.
INS: C'est tout mon problème. J'ai un tampon « arrêté » et un tampon « relâché ». Je n'ai rien pour « pas encore ».
INS: Volez d'abord, docteur. Ensuite, passez me voir. Guichet deux.
Il n'y a qu'un guichet.
INS: Alors vous ne vous perdrez pas.` },
    { q: 'Une caisse est arrivée du Teatro Massimo.', a: `INS: Caisse numéro dix-neuf. Pli diplomatique. Défense d'ouvrir, de peser, de secouer, de demander.
INS: Dix-neuf dimanches que ça dure. Dix-neuf caisses, et pas un coup de tampon.
Ça vous chagrine.
INS: En 1911, j'ai tamponné un éléphant. Il s'est laissé faire. Et ces messieurs, non ?
INS: Le pacte avec Berlin, c'est Rome qui l'a signé. Le port de Palerme, c'est moi.
*set opr_caisse` },
    { q: 'Qu\'y a-t-il dans la caisse 19 ?', if: () => F.opr_caisse && !F.opr_bloc, a: `INS: « Accessoires d'opéra. » J'ai écrit la liste sur ce bloc, sous leur dictée. Ils ont pris la feuille. Et la copie. Et le crayon.
Vous vous rappelez le détail ?
INS: Secret professionnel. J'ai seulement le droit de vous dire que j'étais vexé, et que j'appuie fort quand je suis vexé.
Il regarde le bloc. Il regarde le plafond. C'est un homme subtil, à sa façon.` },
    { q: 'À qui est cette malle ?', if: () => (F.opr_vumalle || F.opr_prix2) && !F.opr_demande, a: `INS: À Gaetano Mirabella, ténor. Débarquée de Tripoli, avril 1937. Le destinataire doit la retirer en personne.
Il est mort.
INS: On me l'a dit. Mais il n'est pas venu le déclarer.
Et sa veuve ?
INS: Une veuve, oui. Avec un bulletin vingt-deux bis. Au fond du couloir, bureau des timbres.
*give bulletin_pal
*set opr_demande
INS: Cinq cases, cinq timbres. Ne me demandez pas lesquels. Personne ne sait plus lesquels.
Comment est-ce possible ?
INS: C'était le travail du dottor Ascoli. Trente et un ans de Service. En novembre, on l'a renvoyé. À cause de son nom.
*wait 600
INS: On ne m'a envoyé personne à sa place. Je garde sa chaise.` },
    { q: 'Et les droits de douane, ça rapporte ?', a: `INS: Lundi, trente pour cent sur les chapeaux. Mardi, suspendu. Mercredi, cinquante. Jeudi, on m'a fait rembourser le lundi.
Et aujourd'hui ?
INS: J'attends le télégramme de demain. Gardez votre chapeau sur la tête. Tant qu'il est porté, il n'est pas importé.` },
    { q: 'Voici le bulletin, avec ses timbres.', if: () => has('bulletin_pal') && F.opr_timbres, keep: 1, a: () => oprRendreBulletin() },
    { q: 'Venez au théâtre, ce soir.', if: () => F.opr_caisse && !F.opr_invite, keep: 1, a: () => has('carte_tano') ? oprInviter() : D(`INS: Je n'ai pas d'invitation. Un officier des douanes ne se faufile pas, docteur.
INS: Il franchit.`) },
    { q: 'Je repasserai.', end: 1, s: 'Je repasserai.' },
  ]);
}
async function oprBloc() {
  if (F.opr_bloc) return D('Le bloc est assez relevé comme ça.');
  await D(`*pose reach
*sfx papier
INS: Vous assaisonnez mes archives ?
C'est une méthode scientifique.
INS: Dans ma famille, on met aussi de l'ail.
*wait 400
*sfx vent
*poussiere 742 540
*set opr_bloc
*walk 640 800 r
*gros 742 540 2.4 700
Je souffle. Le rouge reste dans les creux, et les mots remontent.
« Une lune de cuivre, un mètre dix, trente-huit kilos. Une trompe. Neuf mètres de tuyau de plomb. Livrer au théâtre des pupi. Retour au quai à minuit. Bureau K. »
*large
Trente-huit kilos. C'est lourd pour un accessoire. Et c'est bien précis pour une lune.
INS: Je n'ai rien vu. J'étais en train d'éternuer.
*lose paprika_pal
*pts opr_bloc 10`);
}
async function oprRendreBulletin() {
  if (!F.opr_timbres) return D('INS: Il est vide. Un bulletin vide, docteur, c\'est de la papeterie. Le bureau des timbres est au fond du couloir.');
  if (!F.opr_signe) return D('INS: Cinq timbres ! Dans l\'ordre ! Il manque la signature de la veuve. Faites-la signer. Je ne bouge pas. Je ne bouge jamais.');
  await D(`*pose reach
*lose bulletin_pal
INS: Vu. Défunt. Artiste. Veuve. Rendre.
*wait 400
INS: Qui vous a donné l'ordre ?
Quelqu'un qui n'est plus là.
INS: ... Il va bien ?
Il écrit très lisiblement.
*sfx tampon
INS: C'est une belle qualité, chez un absent.
INS: Je fais porter la malle au théâtre. Vous transmettrez à la signora mes félicitations. Et mes condoléances. Dans l'ordre qu'elle préfère.
*noir
*set opr_malle
*sfx step
Deux porteurs, quatre tampons. La malle est partie.
*jour
*pts opr_malle 10`);
}
async function oprInviter() {
  if (F.opr_invite) return D('INS: Sept heures. J\'ai déjà repassé l\'uniforme.');
  await D(`*pose reach
*lose carte_tano
INS: Deux fauteuils. À vie.
La caisse 19 sera ouverte devant quarante personnes. J'ai pensé que ça intéresserait un mélomane.
*geste INS 5
INS: Ouverte ? En public ? Sans moi ?
Avec vous.
INS: En trente ans, docteur, on ne m'a jamais invité nulle part. Les gens croient que je vais regarder dans leurs armoires.
Et ?
INS: Et j'apporte mes tampons.
*set opr_invite
*pts opr_invite 10`);
}

/* ================= LE BUREAU DES TIMBRES ================= */
R('pal_bureau', {
  ch: 7, name: 'Le Service central des timbres', bg: 'bg_pal_bureau', amb: 'hotel', music: 'mystere', sc: [735, 370, 1000, 610],
  walk: [[130, 822], [330, 795], [495, 785], [575, 750], [690, 748], [985, 748], [1130, 722], [1590, 795], [1775, 815], [1780, 850], [1650, 900], [1585, 1035], [310, 1035], [210, 930], [170, 860]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 598], [110, 598], [60, 640], [20, 690], [80, 672], [150, 678], [100, 700], [200, 745], [120, 735], [70, 765], [130, 800], [162, 876], [115, 835], [50, 835], [100, 870], [120, 900], [165, 945], [188, 1026], [240, 1010], [285, 1055], [292, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 605], [1870, 650], [1836, 755], [1880, 720], [1900, 760], [1790, 785], [1700, 815], [1666, 866], [1750, 820], [1850, 830], [1860, 860], [1740, 890], [1650, 945], [1605, 1026], [1700, 960], [1750, 950], [1690, 1000], [1660, 1080], [1920, 1080]] }],
  entry: { def: [250, 850, 'r'], pal_douane: [250, 850, 'r'] },
  first: `Le Service central des timbres. Quatre cents tampons, des montagnes de dossiers, et personne.
*sfx souffle
Sauf une machine pneumatique, qui respire toute seule dans son coin.`,
  props: {},
  hs: {
    casier: { n: 'le mur de tampons', p: [[1105, 120], [1640, 0], [1645, 560], [1120, 560]], at: [1330, 790, 'b'], look: tour('Sous chaque manche, un mot en caoutchouc. VU, PAYÉ, REFUSER, BÉTAIL, NAVIRE, VEUVE... De quoi raconter n\'importe quelle vie, à condition de connaître l\'ordre.', 'Pas une étiquette. Ascoli savait. Quand on renvoie quelqu\'un qui sait, il reste quatre cents bouts de bois.'), use: () => oprTimbres(), pensee: { use: 'Choisir les cinq timbres du bulletin > Essayer encore les timbres', look: 'Parcourir le mur de tampons' } },
    machine: { n: 'la machine pneumatique', r: [1618, 430, 235, 360], at: [1560, 830, 'r'], look: 'On écrit, on glisse, on ferme. Le papier part dans les murs à trente à l\'heure. C\'est la seule chose rapide de ce bâtiment.', use: () => oprPneu(), pensee: { use: 'Envoyer une question dans le tuyau > Envoyer une autre question', look: 'Étudier la machine' } },
    tubes: { n: 'les tuyaux de verre', r: [1660, 30, 200, 395], look: 'Trois tuyaux : le port, la préfecture, les archives. Seul le troisième est propre à l\'intérieur. On s\'en sert.' },
    d1: { n: 'les dossiers de gauche', r: [340, 215, 220, 555], at: [470, 815, 'b'], near: 1, look: () => D('Dossier Lo Verde, apiculteur. Ses ruches étaient retenues au port, pour absence de passeport.\nSur le bulletin, trois dessins : un œil, un épi, une main.\nEt trois timbres jetés en travers : RENDRE, VU, RÉCOLTE. Les abeilles sont rentrées chez elles.\n*set opr_d1'), pensee: 'Ouvrir un dossier de cette pile > Relire le dossier de l\'apiculteur' },
    d2: { n: 'les dossiers du fond', r: [565, 395, 200, 260], at: [660, 775, 'b'], near: 1, look: () => D('Dossier Cusumano, capitaine, perdu en mer. Sa montre a été retrouvée dans un thon.\nTrois dessins : une vague, une rose, une lune.\nTrois timbres : DÉFUNT, VEUVE, NAVIRE. Elle a signé tout petit.\n*set opr_d2'), pensee: 'Ouvrir un dossier du fond > Relire le dossier du capitaine' },
    d3: { n: 'les dossiers de droite', r: [930, 325, 190, 380], at: [1010, 775, 'b'], near: 1, look: () => D('Dossier du cirque Bellucci. Un acrobate, une vache savante, un python.\nTrois dessins : un taureau, un masque, un serpent.\nTrois timbres : ARTISTE, REFUSER, BÉTAIL. Le python n\'a jamais débarqué. L\'acrobate a protesté, sur les mains.\n*set opr_d3'), pensee: 'Ouvrir un dossier de droite > Relire le dossier du cirque' },
    table: { n: 'le bureau du dottor Ascoli', r: [690, 565, 285, 160], at: [830, 790, 'b'], look: 'Un buvard, un encrier plein, une gomme taillée en biseau. Il a rangé avant de partir. Certains hommes rangent toujours avant de partir.', open: async () => { if (await trouve('tampon_bourbon')) await D('*pose mur_bas\nDans le tiroir du bas, sous des trombones, un tampon plus vieux que les autres.\nDouane du royaume des Deux-Siciles, 1859. Il n\'avait plus qu\'un an à servir. Lui non plus, on ne l\'a pas prévenu.'); else await D('Des trombones. Beaucoup de trombones. L\'empire romain tenait avec moins que ça.'); }, pensee: { open: 'Ouvrir le tiroir du bas > Fouiller encore dans les trombones', look: 'Regarder ce qu\'il a laissé' } },
    chaise: { n: 'la chaise', r: [783, 508, 105, 58], at: [900, 790, 'b'], look: 'On l\'a époussetée ce matin. Il y en a une autre pour les visiteurs, dans un coin, sous vingt kilos de papier.', use: 'Non. Elle est prise.', pensee: { use: 'M\'asseoir une minute', look: 'Regarder cette chaise si propre' } },
    palmier: { n: 'le palmier', r: [355, 105, 190, 170], look: 'Le seul employé qui pousse encore.' },
    clocher: { n: 'le clocher', r: [698, 190, 50, 190], look: 'Il sonne le quart avec dix minutes de retard. Ici, il doit falloir un timbre pour l\'heure aussi.' },
    coupole: { n: 'la coupole', r: [858, 205, 82, 170], look: 'Tuiles vertes, tambour percé. La même que sur la place, vue du côté où personne ne la peint.' },
    montagne: { n: 'la montagne', r: [752, 178, 190, 80], look: 'Il y a une sainte, dans une grotte, au-dessus de la ville. En 1624, elle l\'a sauvée de la peste. Depuis, on lui demande surtout des maris et des numéros de loterie.' },
    plante: { n: 'la plante de gauche', r: [0, 700, 190, 380], look: tour('Une plante en pot, en pleine santé. Quelqu\'un vient l\'arroser.', 'La terre est encore humide. Pas une trace de pas devant la porte. Quelqu\'un arrose, et il n\'entre pas par là.') },
    plante2: { n: 'la plante de droite', r: [1680, 790, 240, 290], look: 'La même, en plus confiant. Elle a déjà pris un tiers du bureau. Il lui manque juste un tampon.' },
    porte: { n: 'la porte vitrée', r: [105, 70, 185, 715], at: [215, 835, 'l'], exit: 'pal_douane', son: 'porte', pensee: 'Revenir au guichet' },
  },
});
async function oprPneu() {
  if (F.opr_timbres) return D(F.opr_malle ? '*sfx souffle\n« La malle est partie ? Bien. Ne rangez pas la chaise. »\nIl a l\'écriture de quelqu\'un qui se tient droit.' : '*sfx souffle\n« Vous avez appuyé un peu fort sur VEUVE. Elle ne s\'en plaindra pas. »');
  if (!has('bulletin_pal')) return D('*sfx souffle\nJ\'écris : « Il y a quelqu\'un ? » Le papier part. Il revient presque aussitôt.\n« Le Service est fermé. Revenez avec un formulaire. »\nPour un service fermé, il est rapide.');
  if (!F.opr_pneu1) return D(`*set opr_pneu1
*sfx souffle
J'écris : « Bulletin 22 bis. Quel timbre pour quel dessin ? »
*wait 700
*sfx souffle
« Le Service est fermé, monsieur. »
Une écriture à l'encre violette, penchée, parfaite. Je renvoie : « Alors qui répond ? »
*wait 700
*sfx souffle
« On m'a renvoyé de l'État. Pas des timbres. Les archives ont une porte sur la cour, et l'inspecteur a la vue basse quand il veut. »`);
  return D(`*sfx souffle
« Lisez les vieux dossiers. Et retenez deux choses. L'œil regarde, il ne rend rien. »
*wait 500
*sfx souffle
« La rose survit à la lune. C'est triste, mais c'est la procédure. »
*set opr_pneu2`);
}
async function oprTimbres() {
  if (F.opr_timbres) return D('J\'ai mes cinq timbres. N\'éveillons pas les autres.');
  if (!has('bulletin_pal')) return D('Quatre cents tampons et pas de formulaire. Je pourrais me déclarer PAYÉ, BÉTAIL et VEUVE. Je m\'abstiens.');
  if (!F.opr_d1 && !F.opr_d2 && !F.opr_d3) await D('Cinq dessins, quatre cents mots. Les vieux dossiers portent les mêmes dessins. Je ferais mieux d\'en lire quelques-uns.');
  const ok = await essai('traduction', { titre: 'Le bulletin vingt-deux bis', aide: 'Cinq dessins, cinq timbres. Cliquez un dessin, puis le timbre qui lui correspond. Les vieux dossiers et la machine pneumatique savent.', phrase: ['oeil', 'lune', 'masque', 'rose', 'main'], mots: { oeil: 'VU', lune: 'DÉFUNT', masque: 'ARTISTE', rose: 'VEUVE', main: 'RENDRE' }, leurres: ['NAVIRE', 'RÉCOLTE', 'BÉTAIL', 'REFUSER', 'TAXER'] });
  if (!ok) return D('Je range tout. À peu près. Ascoli va en entendre parler.');
  await D(`*sfx tampon
*wait 200
*sfx tampon
*wait 200
*sfx tampon
*set opr_timbres
VU. DÉFUNT. ARTISTE. VEUVE. RENDRE. Une vie, une mort et une décision, en cinq coups de caoutchouc.
*sfx souffle
Un papier tombe de la machine. « Le dernier un peu plus à droite, la prochaine fois. »
Il ne me voit pas. Il a écouté.
*pts opr_timbres 15`);
}

/* ================= LE MARCHÉ ================= */
R('pal_marche', {
  ch: 7, name: 'Le marché du port', bg: 'bg_pal_marche', amb: 'marche', music: 'palerme', sc: [775, 235, 1045, 505],
  walk: [[215, 835], [505, 835], [545, 898], [665, 912], [1195, 892], [1665, 868], [2050, 850], [2110, 845], [2540, 822], [2625, 775], [2760, 775], [2820, 800], [2700, 860], [2590, 985], [2600, 1045], [220, 1045], [175, 985]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 265], [60, 330], [104, 330], [106, 620], [140, 655], [134, 712], [152, 730], [152, 990], [200, 1012], [200, 1080], [0, 1080]] }, { z: 2000, p: [[2856, 688], [2800, 690], [2762, 735], [2810, 735], [2756, 800], [2820, 805], [2700, 865], [2605, 985], [2690, 965], [2650, 1020], [2680, 1080], [2856, 1080]] }],
  entry: { def: [380, 870, 'r'], pal_douane: [380, 870, 'r'], pal_theatre: [2640, 830, 'l'] },
  first: `Un marché, un dimanche soir. Le poisson est réveillé, les marchands beaucoup moins.
LEI: Vous avez mis du temps.
On m'a tamponné.
LEI: J'ai écouté la répétition depuis la rue. Belle voix. Avec un craquement toutes les trois secondes.
LEI: Sur un disque ordinaire, une rayure revient presque chaque seconde. Celui-ci tourne très lentement. Donc il est grand.
Grand comment ?
LEI: Comme une table. Pour quatre.`,
  actors: {
    lei: { c: 'LEI', x: 1420, y: 925, if: () => !(voie('equipe') && F.opr_prep) && !F.opr_soir, talk: () => oprLeila(), look: tour('Un casque autour du cou, une tomate à la main, un tournevis dans la poche. Elle écoute le marché comme d\'autres lisent le journal.', 'Le marchand d\'épices lui a demandé si elle réparait les postes. Il y a déjà trois personnes qui attendent.'), pensee: 'Consulter Leïla > En reparler avec Leïla|Regarder travailler Leïla', on: { rouget: 'LEI: C\'est une piste ?\nC\'est un rouget.\nLEI: Alors rangez-le avant qu\'il ne devienne une certitude.', cornet_pal: 'LEI: Bon pavillon. Sous la scène, contre le tuyau, il ferait merveille.', manivelle_pal: 'LEI: Un carré de huit. Ça va sur les phonographes, les moulins et la moitié des pianos mécaniques.', '*': 'LEI: Je n\'ai que deux mains, et l\'une tient déjà une tomate.' } },
    nin: { c: 'NIN', x: 2080, y: 878, if: () => !F.opr_soir, manies: [7], talk: () => oprNino(), look: () => D(F.cale === 'nino' ? 'Nino. La casquette de travers, le sourire aussi. Il garde l\'étal de son oncle comme on garde un secret : en le racontant à tout le monde.' : 'Nino. Il m\'a vu de loin. Il a rangé la monnaie.'), pensee: 'Saluer Nino > Reparler à Nino|Observer Nino', on: { rouget: 'NIN: Dottore, celui-là, je le connais. Il fait l\'étal depuis jeudi.', citron_amer: 'NIN: Ma grand-mère en mettait dans le café. Elle a enterré trois maris.', cle_souffleur: 'NIN: La clé de Turi ! La trappe est au fond, devant le petit océan. Attention à la troisième marche. Il n\'y en a que deux.', '*': 'NIN: Je peux vous en donner un prix. Ça ne veut pas dire que je vais le payer.' } },
  },
  props: { globe2: { img: 'pr_opr_globe', x: 2372, y: 701, h: 129, z: 1, if: () => !F.opr_vendu }, cornet: { img: 'pr_opr_cornet', x: 2178, y: 657, h: 152, z: 1, ombre: 0, if: () => F.opr_cornet } },
  hs: {
    ruelle: { n: 'la ruelle du port', r: [262, 330, 225, 480], at: [350, 855, 'b'], exit: 'pal_douane', look: 'Elle descend tout droit vers la douane. Les fraudeurs n\'ont même pas à chercher.', pensee: 'Descendre à la douane|Regarder la ruelle' },
    dome: { n: 'la coupole', r: [320, 80, 120, 220], look: 'Une coupole de pierre blonde. Les autres sont vertes, rouges ou bleues. Les Palermitains en ont tant qu\'ils se donnent rendez-vous par couleur.' },
    fleurs: { n: 'l\'hibiscus', r: [0, 0, 250, 280], look: 'De l\'hibiscus. Leïla dit que ça se boit. À Louxor aussi, on me l\'a dit, à propos de plusieurs choses.' },
    thons: { n: 'les thons', r: [595, 570, 245, 155], look: tour('Trois thons de l\'année. Le marchand soutient qu\'ils sont d\'hier. Un thon n\'a jamais contredit personne.', 'On me raconte la crise : les thoneries ferment l\'une après l\'autre. Celle de la lagune de Marsala est abandonnée depuis des années.\nPourtant, le marchand de glace y livre encore deux fois par semaine.\n*set opr_glace') },
    rougets: { n: 'les rougets', r: [838, 622, 205, 105], at: [930, 945, 'b'], look: 'Des poissons très rouges, au milieu des indices. On apprend à se méfier de cette couleur.', take: () => has('rouget') ? D('Un seul suffit. Deux, ce serait un système.') : D('*give rouget\nJ\'ai acheté un rouget. Je ne sais pas pourquoi. Il était très convaincant.'), pensee: { take: 'Acheter un poisson, au cas où > En acheter un deuxième', look: 'Regarder ces poissons trop rouges' } },
    argent: { n: 'les poissons d\'argent', r: [1045, 600, 125, 120], look: 'Des sardines longues comme la main. Ici, on les roule avec du fenouil et des raisins secs. Leïla en a déjà mangé onze.' },
    epices: { n: 'les épices', r: [1215, 585, 450, 120], at: [1290, 905, 'b'], look: 'Curcuma, paprika, fenouil, sumac. Des poudres si fines qu\'elles restent dans les plis de la main.', take: () => F.opr_bloc ? D('Le bloc a parlé. Laissons la cuisine en dehors de ça.') : has('paprika_pal') ? D('J\'en ai déjà plein les poches. Et plein le nez.') : D('*give paprika_pal\nUn cornet de paprika, le plus fin. Le marchand me demande pour quel plat. Je réponds : un formulaire.'), pensee: { take: 'Prendre un cornet de paprika > Reprendre du paprika', look: 'Regarder les poudres' } },
    bocaux: { n: 'les bocaux', r: [1240, 480, 305, 85], look: 'Piments, câpres, pistaches. Le cinquième bocal n\'a pas de nom. Le marchand le cache quand je le regarde.' },
    citrons: { n: 'les citrons', r: [1665, 550, 370, 140], at: [1850, 890, 'b'], look: tour('Des citrons énormes, lisses, sans une tache. Ils posent.', 'Tout au fond, il y en a un petit, plein de bosses. Les autres font semblant de ne pas le connaître.'), take: () => oprCitron(), pensee: { take: 'Choisir un citron > Choisir encore un citron', look: 'Examiner les citrons' } },
    phono: { n: 'le phonographe', r: [2108, 620, 105, 82], at: [2190, 868, 'b'], look: () => D(F.opr_manivelle ? 'Sans sa manivelle, il médite.' : 'Un phonographe à pavillon. Boîte de chêne, manivelle sur le côté. Une étiquette dit « marche presque ».'), take: () => oprManivelle(), pensee: { take: 'Emprunter la manivelle > Reprendre quelque chose au phonographe', look: 'Inspecter le phonographe' } },
    pavillon: { n: 'le pavillon du phonographe', if: () => !F.opr_cornet, r: [2142, 525, 98, 100], at: [2190, 868, 'b'], look: 'Un pavillon en forme de liseron. Il amplifie tout, sans choisir.', take: () => voie('equipe') && F.opr_cle ? oprCornet() : D('Un pavillon sans machine, c\'est un chapeau qui fait du bruit. Je n\'en ai pas l\'usage. Pas pour l\'instant.'), pensee: { take: 'Démonter le pavillon', look: 'Regarder dans le pavillon' } },
    livres: { n: 'les livres', r: [2207, 635, 125, 65], look: 'Dante, Dante, un manuel d\'apiculture, Dante. Le dernier est creux. Quelqu\'un y rangeait sa grappa.' },
    miroir: { n: 'le miroir doré', r: [2250, 490, 100, 150], look: tour('Un homme fatigué, avec un beau chapeau. Je le connais de vue.', 'En ce moment, il y en a un autre en ville avec la même tête. Je me demande lequel des deux dort le mieux.') },
    globe: { n: 'le globe', r: [2338, 565, 80, 135], if: () => !F.opr_vendu, look: tour('Un globe de 1937. Il a deux ans, et déjà trois pays de trop.', 'La France est usée à l\'endroit de Paris. On l\'a trop montrée du doigt.') },
    buste: { n: 'le buste', r: [2420, 555, 85, 145], look: 'Apollon, en plâtre. L\'étiquette dit : « Grec, cinquième siècle, garanti un an. »' },
    balcon: { n: 'le balcon', r: [945, 20, 400, 270], look: 'Tout à l\'heure, une vieille dame y a descendu un panier au bout d\'une corde. Il est remonté avec du pain, des sardines, et tout ce qui s\'était dit sur la place.' },
    portail: { n: 'le portail baroque', r: [1490, 0, 390, 340], look: 'Deux volutes, un écusson vide. Soit la famille s\'est éteinte, soit elle n\'a pas fini de choisir ses ancêtres.' },
    arche: { n: 'l\'arche', r: [2600, 170, 240, 600], at: [2690, 805, 'b'], exit: 'pal_theatre', look: 'Le théâtre des pupi est derrière. On y joue ce soir : « Bellarosa, en privé ». Personne au marché n\'est invité. Tout le marché est au courant.', pensee: 'Passer l\'arche, vers le théâtre|Me renseigner sur le théâtre' },
  },
});
async function oprCitron() {
  if (F.opr_tano) return D('Un seul suffisait. Mes dents s\'en souviennent, et ce n\'est même pas moi qui ai mordu.');
  if (has('citron_amer')) return D('J\'ai déjà le plus laid. On n\'améliore pas la perfection.');
  const i = await choose(['Le plus gros, tout en haut.', 'Celui qui brille.', 'Le petit cabossé, au fond.', 'Aucun.']);
  if (i === 3) return D('Je les laisse poser.');
  if (i < 2) return D(F.opr_prix1 ? 'Magnifique. Elle a dit « pas un beau ». Je le remets sur son trône.' : 'Magnifique, et à peu près aussi parfumé qu\'une bille. Je le repose.');
  return D('*give citron_amer\nLe marchand me le donne. Il dit que ça lui ferait de la peine de me le vendre.');
}
async function oprManivelle() {
  if (F.opr_manivelle) return D(voie('equipe') && F.opr_cle && !F.opr_cornet ? 'Plus de manivelle. En revanche, le pavillon se démonte.' : 'J\'ai déjà eu la manivelle. La boîte pèse vingt kilos, et elle n\'est pas mon genre.');
  if (F.cale === 'nino') { F.opr_manivelle = 1; return D(`NIN: Prenez, prenez, dottore. Mon oncle dit que c'est la seule pièce qui marche.
*give manivelle_pal
NIN: Vous me la rendez ?
Ça dépend de qui me poursuit.`); }
  if (F.opr_excuse) { F.opr_manivelle = 1; return D('NIN: Prenez-la. Et cette fois, si on doit choisir entre moi et une manivelle...\nToi.\nNIN: Je voulais l\'entendre.\n*give manivelle_pal'); }
  const i = await choose(['La prendre quand il regarde ailleurs.', 'Lui parler d\'abord.']); if (i === 1) return oprNino();
  F.opr_manivelle = 1; return D('*sfx metal\n*give manivelle_pal\nNIN: Je vous ai vu, dottore.\nJe sais.\nNIN: Je vous laisse faire. Comme ça, vous me devrez deux choses.');
}
async function oprCornet() { await D(`NIN: Le pavillon aussi ? Il restera quoi, à mon oncle ?
Une belle boîte en chêne.
NIN: Je dirai que c'est un tabouret de musicien.
*sfx metal
*set opr_cornet
*give cornet_pal`); }
async function oprNino() {
  if (!F.opr_nino) { F.opr_nino = 1; await D(F.cale === 'nino' ? `NIN: Dottore ! Regardez. Deux chevilles, et les deux sont à moi !
Tu as traversé la mer plus vite que nous.
NIN: On va plus vite sans chaîne. Je vous avais dit derrière les marionnettes, mais on nous a mis dehors. Alors je suis derrière les antiquités de mon oncle.` : `NIN: Tiens. L'homme qui préfère les cylindres.
Nino.
NIN: J'ai nagé un mille, dottore. C'est long, un mille. J'ai eu le temps de penser à vous.`); }
  await tree('opr_nin', [
    { q: 'Je te dois des excuses.', if: () => F.cale !== 'nino' && !F.opr_excuse, a: async () => { const i = await choose(['J\'ai choisi des preuves plutôt que quelqu\'un. J\'ai eu tort.', 'Ces cylindres serviront à sauver des gens.', 'Tu savais nager.']); await D(i === 0 ? `NIN: ...
NIN: Personne ne dit jamais « j'ai eu tort », ici. Il faut un permis.
NIN: Bon. Je reste fâché jusqu'à ce soir. Pour le principe.
*set opr_excuse` : i === 1 ? `NIN: Alors allez leur demander une manivelle, aux gens.
*wait 500
Tu as raison. J'ai eu tort.
NIN: Voilà. Ce n'était pas long.
*set opr_excuse` : `NIN: Je savais couler. Le reste, je l'ai appris ce matin-là.
*wait 700
Je suis désolé, Nino.
NIN: Moi aussi. J'avais des chaussures neuves.
*set opr_excuse`); gagne('opr_excuse', 5); } },
    { q: 'Ce théâtre, c\'est celui de ton frère ?', a: `NIN: Mon grand-père l'a fondé, mon père l'a ruiné, et Turi le fait marcher. Il est mécanicien. Les orages, les trappes, le cheval de Roland, c'est lui.
NIN: Il y a un mois, des messieurs en gris ont loué la salle. Il paraît que c'est un honneur. Turi a demandé s'il pouvait refuser l'honneur.
Et ?
NIN: Il est en vacances. À Trapani, chez une tante que nous n'avons pas.
Et sa voix, dans la caisse, à Tunis ?
NIN: Ils l'ont fait chanter pour régler leur machine. C'est bien fait. Depuis, elle déraille un peu dans les aigus.
*set opr_turi` },
    { q: 'Pourquoi un ténor dans un théâtre de pantins ?', a: `NIN: Moi, j'ai une idée. Chez nous, la voix vient toujours de derrière. Un seul homme fait Roland, le cheval et la princesse.
NIN: Personne ne regarde si la bouche bouge. Dans ce théâtre, elle n'a jamais bougé.
*pts opr_pupi 3` },
    { q: 'Où est la tête de Roland ?', if: () => F.bobine === 'paladin', a: `NIN: Sous l'étal, dans la marmite. Mon oncle en demande cent lires. Alors personne n'y touche.
*geste NIN 5
Et Peppe ?
NIN: Il m'a prêté sa cravate pour ce soir. Il dit qu'elle porte bonheur aux gens qu'on ne convoque pas.` },
    { q: 'J\'ai donné la bobine au monsieur du hall.', if: () => F.bobine === 'monsieur', a: `NIN: Je sais. Il s'est fait cirer les chaussures ce matin. Deux fois.
NIN: Il n'a posé aucune question à Peppe. Il lui a laissé dix lires et un conseil : aller voir une tante.
Une tante qui existe ?
NIN: À Cefalù. Avec des poules.` },
    { q: 'Et quand le public n\'aime pas ?', a: `NIN: Ça arrive. Surtout à Ganelon, le traître. On lui jette des chaussures. Turi les revend par paires.
NIN: À Gela, un monsieur a acheté le pantin de Ganelon. Très cher. Il l'a pendu à un arbre et il l'a fusillé.
On a arrêté le coupable ?
NIN: Lequel des deux ?` },
    { q: 'Un homme en gris me barre les coulisses.', if: () => G.s.seen['room:pal_theatre'] && !F.opr_demo && !F.opr_vendu && (F.cale === 'nino' || F.opr_excuse), a: () => oprVendre() },
    { q: 'Il me faut ce pavillon.', if: () => voie('equipe') && F.opr_cle && !F.opr_cornet, a: () => oprCornet() },
    { q: 'À plus tard, Nino.', end: 1 },
  ]);
}
async function oprVendre() {
  await D(`NIN: Large comment ?
Comme la porte.
NIN: Donnez-moi cinq minutes et le globe.
*vers NIN 2360 838
*sfx bois
*set opr_vendu
*sort NIN arche
*wait 700
*sfx foule
*wait 900
*entre NIN 2080 878 l arche
NIN: C'est fait. Il a acheté la Terre, dottore. Vingt lires. Il est parti la montrer à ses collègues.
Il a abandonné son poste pour un globe ?
NIN: Je lui ai dit que quelqu'un d'autre en voulait la moitié.
*pts opr_vendu 10`);
}
async function oprLeila() {
  await tree('opr_lei', [
    { q: 'Comment un disque peut-il durer un acte entier ?', a: `LEI: Un disque du commerce tient quatre minutes. Il est en gomme-laque, petit, et il tourne vite.
LEI: Ici, je parierais sur du cuivre. On grave dans la cire, on en tire un négatif, puis un positif en métal. Le père, puis la mère. Avec la mère, on fait tous les enfants.
Et la mère, on peut l'écouter ?
LEI: Quelques dizaines de fois. Elle s'use. Il faut être très pressé, ou très avare, pour la faire chanter elle-même.
*set opr_mere` },
    { q: 'Pourquoi pas au Teatro Massimo ?', a: `LEI: Trop bon théâtre. Du quatrième balcon, on entend que la voix part de la coulisse et pas du monsieur.
LEI: Dans une petite salle, tout vient de partout. Un bon menteur choisit d'abord la pièce.` },
    { q: 'On peut faire taire une voix enregistrée ?', if: () => F.opr_coquille, a: () => D(`LEI: En plein air, non. Dans un tuyau, oui.
LEI: Un Allemand a déposé le brevet il y a six ans, Paul Lueg. On écoute le bruit, on lui envoie le même à l'envers, et les deux s'annulent. Tout le monde a ri.
Pourquoi ?
LEI: Parce que ça ne marche que dans un tuyau.
*wait 300
LEI: Vous m'avez bien dit neuf mètres de plomb ?${voie('equipe') ? '\nLEI: Trouvez-moi un second pavillon et ouvrez-moi la trappe. Je m\'occupe du silence.' : ''}
*set opr_lueg`) },
    { q: 'Des nouvelles d\'Aziz ?', a: () => D(F.aziz === 'preuve' ? 'LEI: J\'ai son rapport dans mon sac. De lui, je n\'ai rien. Demandez-moi autre chose.' : 'LEI: Les siens sont à l\'abri. Il m\'a envoyé un message de trois mots. Deux disaient merci.') },
    { q: 'Vous n\'allez pas me demander d\'être prudent ?', a: `LEI: J'ai pris deux billets de train pour demain. Le vôtre est remboursable.` },
    { q: 'Je retourne au théâtre.', end: 1 },
  ]);
}

/* ================= LE THÉÂTRE DES PUPI ================= */
/* le sol de la salle, et celui de la petite scène quand on y joue (F.opr_scene) : on s'y bat sans traverser le public */
const OPRSALLE = { sc: [770, 376, 1000, 555], walk: [[62, 808], [330, 792], [905, 792], [965, 765], [985, 705], [1066, 705], [1085, 765], [1145, 792], [1738, 792], [1762, 722], [1812, 715], [1832, 790], [1826, 900], [1815, 1040], [70, 1040], [58, 900]], scene: [[690, 503], [1330, 503], [1330, 530], [690, 530]] };
/* ils sont déjà là quand la lumière revient : posés sous le noir, avant l'image. L : [[nom, personnage], …] */
// personne en double : celui du lieu qui porte le même code s'efface jusqu'au prochain changement de lieu
function oprSeuls(lieu, L) { const A = ROOMS[lieu].actors || {}; for (const k in A) if (L.some(([id, a]) => id !== k && a.c === A[k].c) && vis(A[k])) A[k].parti = 1; }
async function oprArrive(lieu, e, L) {
  const met = () => (oprSeuls(lieu, L), L).map(([id, a]) => { const p = appear(id, a); a.t0 = -9; return p; }); if (HEADLESS) { await go(lieu, e); return met(); }
  L.forEach(([, a]) => filmCharge(aimg(a))); await loadAll(L.flatMap(([, a]) => sheetNames(aimg(a)))); const av = G.tmpActors, p = go(lieu, e);
  await new Promise(r => (function f() { if (G.tmpActors !== av && G.s.room === lieu) { met(); r(); } else requestAnimationFrame(f); })()); await p;
}
/* la panique : phase 1, on court dans le noir vers la seule sortie ; phase 2, on fait la queue devant l'inspecteur. n : tampons donnés. noir : la lumière tombée ; souffle : les flammes couchées jusqu'à cette heure-là */
const OPRF = { phase: 0, t: 0, n: 0, noir: 0, voile: 0, vu: 0, souffle: 0, P: [] }, OPRGENS = [['pr_opr_fuite_1', 424, 800, 0], ['pr_opr_fuite_0', 454, 1180, .7], ['pr_cir_deuil_1', 370, 1470, 1.1], ['pr_opr_fuite_3', 456, 1290, 2.2], ['pr_opr_fuite_2', 424, 1640, 2.6]];
function oprGens(k) {
  const s = OPRF.P[k], t = G.time || 0; if (!OPRF.phase || !s || !F.opr_debout) return [0, 0, 0, 0]; const dt = Math.min(.1, t - s.t); if (dt <= 0) return [s.x, s.y, s.a, s.r]; s.t = t; if (t < OPRF.t + OPRGENS[k][3]) return [s.x, s.y, 0, 0];
  const rang = k - OPRF.n, but = rang < 0 ? -320 : 455 + rang * 158, v = rang < 0 ? 330 : OPRF.phase === 1 ? 440 : 230, loin = Math.abs(s.x - but), pas = Math.min(loin, v * dt), yb = rang < 0 ? 925 : 884 + (k % 2) * 9; s.x += Math.sign(but - s.x) * pas; s.y += Math.max(-260 * dt, Math.min(260 * dt, yb - s.y));
  s.a = 1; s.d += pas; s.r = loin > 2 ? Math.sin(s.d / 24) * (v > 300 ? 2.6 : 1.2) : OPRF.phase === 1 ? Math.sin(t * 17 + k * 2) * 1.8 : 0; return [s.x, s.y - (loin > 2 ? Math.abs(Math.sin(s.d / 24)) * (v > 300 ? 13 : 5) : 0), s.a, s.r];
}
/* la lumière tombe et revient sans changer d'écran */
function oprOmbre(c) {
  const t = G.time || 0, d = Math.min(.1, Math.max(0, t - OPRF.vu)); OPRF.vu = t; if (OPRF.phase === 1 && OPRF.noir === 1 && OPRF.voile > .985) { OPRF.t = t; OPRF.P.forEach(s => { s.t = t; }); F.opr_debout = 1; OPRF.noir = .7; } OPRF.voile += Math.max(-d * .9, Math.min(d * 2.6, OPRF.noir - OPRF.voile)); if (OPRF.voile < .01) return; c.save(); c.fillStyle = `rgba(9,6,18,${OPRF.voile})`; c.fillRect(0, 0, roomW(), H);
  const g = c.createLinearGradient(90, 200, 620, 900); g.addColorStop(0, 'rgba(255,190,110,.16)'); g.addColorStop(1, 'rgba(255,190,110,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(110, 90); c.lineTo(290, 90); c.lineTo(760, 940); c.lineTo(60, 900); c.closePath(); c.fill(); c.restore();   // le jour de la fenêtre
}
R('pal_theatre', {
  ch: 7, name: 'Le théâtre des pupi', bg: 'bg_pal_theatre', draw: c => oprOmbre(c), amb: 'theatre', music: () => F.opr_soir ? 'opera' : 'palerme', get sc() { return F.opr_scene ? [512, 322, 866, 451] : OPRSALLE.sc; }, get walk() { return F.opr_scene ? OPRSALLE.scene : OPRSALLE.walk; },
  obs: [{ si: () => F.opr_malle && !F.opr_emporte, p: pave(320, 836, 520, 858) }],
  fg: [{ z: 600, p: [[500, 0], [1480, 0], [1480, 205], [500, 205]] }, { z: 600, p: [[560, 204], [769, 204], [766, 232], [757, 250], [740, 300], [716, 342], [716, 505], [704, 506], [704, 519], [560, 519]] }, { z: 780, p: [[293, 606], [890, 606], [890, 655], [908, 662], [905, 690], [880, 694], [878, 768], [852, 768], [848, 692], [596, 692], [594, 768], [569, 768], [566, 692], [342, 692], [340, 768], [312, 768], [313, 642], [293, 612]] }, { z: 780, p: [[1158, 605], [1732, 605], [1732, 640], [1714, 645], [1714, 768], [1686, 768], [1684, 692], [1467, 692], [1466, 768], [1442, 768], [1440, 692], [1197, 692], [1195, 768], [1171, 768], [1170, 692], [1134, 690], [1134, 662], [1170, 656], [1158, 640]] }, { z: 2000, p: [[0, 0], [196, 0], [150, 120], [100, 245], [42, 345], [8, 380], [5, 480], [30, 640], [52, 840], [48, 885], [10, 920], [36, 1000], [40, 1080], [0, 1080]] }, { z: 2000, p: [[1702, 0], [1920, 0], [1920, 1080], [1828, 1080], [1862, 900], [1841, 850], [1850, 700], [1896, 500], [1842, 400], [1850, 262], [1780, 180]] }],
  entry: { def: [200, 850, 'r'], pal_marche: [200, 850, 'r'], pal_coulisses: [1700, 830, 'l'], soir: [980, 850, 'b'] },
  first: `Je cherchais un opéra. J'ai trouvé l'Opra. En sicilien, c'est le même mot, et ça désigne des marionnettes.
Des bancs, cinq lampes, une scène à la taille d'un chevalier d'un mètre vingt.
*sfx step
Et au milieu, le plus grand ténor d'Italie. Il rentre la tête dans les épaules. Il tient presque.`,
  enter: async () => { if (F.opr_malle && !F.opr_vuemalle) { F.opr_vuemalle = 1; await D('La malle est arrivée avant moi. Bianca se tient à côté. Elle ne l\'a pas touchée.'); } },
  actors: {
    bia: { c: 'BIA', x: 670, y: 846, if: () => !F.opr_cle && !F.opr_soir, talk: () => oprBianca(), look: tour('Bianca Lanza, soprano. Robe grenat, châle noir, gants. Elle regarde les bancs vides comme s\'ils lui devaient de l\'argent.', 'Sous le châle, il y a un poignard. De théâtre, j\'espère. Elle a vu que je l\'ai vu.'), pensee: 'Présenter mes hommages à Bianca > Négocier avec Bianca|Observer Bianca', on: { citron_amer: () => oprPrix1(), bulletin_pal: () => oprSigner(), rouget: 'BIA: D\'habitude, on me jette des fleurs.', paprika_pal: 'BIA: Vous voulez me faire éternuer ou pleurer ? Les deux sont au tarif de nuit.', cornet_pal: 'BIA: Encore un qui parle plus fort que moi.', '*': 'BIA: Ce n\'est pas le prix, docteur.' } },
    bia2: { c: 'BIA', x: 872, y: 512, if: () => F.opr_soir && !F.opr_fini, fixe: 1, look: 'Bianca est en scène. Elle salue le préfet d\'un demi-genou, et l\'inspecteur d\'un genou entier.', talk: 'Elle me répond du menton : les coulisses. Tout de suite.', at: [985, 800, 'b'] },
    sbi: { c: 'SBI', x: 1672, y: 806, if: () => !F.opr_demo && !F.opr_vendu && !F.opr_soir, flip: true, talk: tour('SBI: Geschlossen. Fermé. Chiuso.\nTrois langues pour une porte.', 'SBI: Le public, sept heures. Les curieux, jamais.', 'SBI: Kunst.\nDe l\'art. C\'est ce qu\'il a trouvé de plus menaçant.'), look: 'Un homme en gris, large comme la porte qu\'il garde. Il fredonne. Je ne crois pas qu\'il le sache.', pensee: 'Discuter avec la porte > Rediscuter avec la porte|Estimer le garde', on: { rouget: () => D(F.opr_poisson ? 'SBI: Er ist gestempelt.\nIl respecte tout ce qui a un tampon. Il salue le rouget. Il ne bouge pas pour autant.' : 'SBI: Was ist das?\nUn rouget.\nSBI: Hat er Papiere?'), fouet: 'Le ténor nous regarde, Bianca aussi. Ce serait un combat avec public, et je n\'ai pas répété.', '*': 'SBI: Nein.\nEn voilà un qui résume bien.' } },
    ins: { c: 'INS', x: 300, y: 866, if: () => F.opr_soir && F.opr_invite && !F.opr_fini, talk: () => oprInspecteurSoir(), look: 'L\'inspecteur, debout à l\'entrée. Il a apporté le manège à tampons. Il l\'a ciré.', pensee: 'Saluer l\'inspecteur|Admirer sa tenue' },
  },
  props: {
    ten: { get img() { return ['pr_tenor', 'pr_tenor2', 'pr_tenor3', 'pr_tenor4'][F.opr_tenpose || 0]; }, get x() { return F.opr_tenpose === 3 ? 1035 : 1075; }, y: 511, get h() { return F.opr_tenpose === 3 ? 290 : 300; }, n: 'Fausto Bellarosa', if: () => !F.opr_fini && !F.opr_parti, at: [1030, 730, 'b'], talk: () => oprTenor(), look: tour('Beau. Très beau. On ne voit que son menton. Il l\'a peut-être eu avant le reste.', 'Il tient une ardoise d\'écolier. Il a de la craie sur les manchettes.'), on: { citron_amer: 'Il écrit : « Un admirateur ! » Puis il efface, et il écrit : « Non merci. Contrat, article 5 : rien d\'acide. »', rouget: 'Il écrit : « Allergique. » Puis, plus petit : « Il est beau, quand même. »', carte_tano: 'Il lit le nom sur la carte. Il devient tout blanc sous le fard.', '*': 'Il écrit : « Non, merci. » Avec une très belle écriture.' }, pensee: 'Parler au ténor > Reparler au ténor|Admirer le menton' },
    malle: { img: 'pr_malle2', x: 420, y: 858, h: 150, n: 'la malle de Tano', if: () => F.opr_malle && !F.opr_emporte, at: [520, 895, 'l'], open: () => F.opr_cle ? D('Fausto la garde. Il n\'en parle à personne.') : oprOuvrirMalle(), look: 'Naples, Malte, Tripoli. Le plomb de la douane est coupé.', pensee: { open: 'Ouvrir la malle avec Bianca', look: 'Regarder la malle' } },
    lune: { img: 'pr_lune', x: 1190, y: 396, h: 215, z: 400, ombre: 0, if: () => F.opr_soir && F.opr_levee && !F.opr_fini },
    orage: { img: 'pr_opr_orage', x: 1075, y: 522, h: 430, z: 516, ombre: 0, if: () => F.opr_nuage && !F.opr_fini },
    lampe: { img: 'pr_opr_flamme', x: 1008, y: 525, h: 100, z: 1, ombre: 0, if: () => F.opr_demo && !F.opr_coquille && !F.opr_soir && Math.sin((G.time || 0) * 1.8) < .45 || (G.time || 0) < OPRF.souffle },
    ...Object.fromEntries([762, 881, 1128, 1250].map((x, i) => ['lampe' + i, { img: 'pr_opr_flamme', x, y: 525, h: 100, z: 1, ombre: 0, if: () => (G.time || 0) < OPRF.souffle }])),
    ...Object.fromEntries(OPRGENS.map(([n, H], k) => ['gens' + k, { img: n, get x() { return oprGens(k)[0]; }, get y() { return oprGens(k)[1]; }, get h() { return depthH(oprGens(k)[1], ROOMS.pal_theatre) * H / 480; }, ombre: 1, if: () => OPRF.phase > 0 && oprGens(k)[2] > 0 }])),
    caisse19: { img: 'pr_epi_caisse', x: 800, y: 862, h: 135, if: () => F.opr_soir && F.opr_vide && !F.opr_fini },
    journal: { img: 'pr_journal', x: 440, y: 664, h: 40, z: 785, n: 'le journal du jour', if: () => !connait('journal_pal25') && !F.opr_soir, at: [440, 815, 'b'], look: 'Le journal d\'aujourd\'hui. On finit par y tenir, à force de recevoir celui de demain.', take: async () => { await trouve('journal_pal25'); await D('Des bombes dans le quartier des théâtres, à Londres. Je choisis bien mes soirées.'); }, pensee: 'Ramasser le journal|Lire la date, d\'abord' },
    pubg: { img: 'pr_public_g', x: 600, y: 770, h: 305, z: 785, n: 'les invités du préfet', if: () => F.opr_soir && !F.opr_vide && !F.opr_debout, at: [700, 820, 'b'], look: tour('Le préfet est au premier rang, les genoux aux oreilles. Ces bancs ont été faits pour des enfants.', 'Une dame au chapeau à plumes demande où sont les loges. On lui montre une fenêtre.', 'Deux dames parient sur le contre-ut. Un monsieur chauve parie qu\'il y aura un incident à sept heures et demie. Il a l\'air bien informé.') },
    pubd: { img: 'pr_public_d', x: 1420, y: 770, h: 243, z: 785, n: 'les invités de Berlin', if: () => F.opr_soir && !F.opr_vide && !F.opr_debout, at: [1300, 820, 'b'], look: tour('Des civils. Tellement civils qu\'ils ont tous acheté le même costume.', 'Presque au bout du banc, une vieille dame minuscule, avec un chignon gris et l\'accent du quartier. Personne ne sait qui l\'a invitée. Personne n\'ose le lui demander.') },
  },
  hs: {
    piano: { n: 'le piano à cylindre', r: [62, 392, 285, 355], at: [240, 822, 'b'], look: tour(() => D(F.opr_demo ? 'Il connaît neuf airs. Le ténor en connaît zéro. C\'est donc lui, le musicien.' : 'Un piano de rue, monté sur roues. Un cylindre de bois, des milliers de clous. On tourne, il joue. Sur le côté, un trou carré : il manque la manivelle.'), 'Turi l\'a acheté à un Napolitain ruiné. Il joue la Gioconda, le Barbier, et une valse que personne n\'a jamais réclamée.'), use: () => F.opr_demo ? D('Une fausse alerte par jour, ça suffit.') : D('Rien ne tourne sans manivelle. Celle-ci a disparu en même temps que Turi.'), on: { manivelle_pal: () => oprPiano(), cle_souffleur: 'Le trou est carré, la clé est ronde. J\'ai des étudiants qui essaieraient quand même.' }, pensee: { use: 'Faire jouer ce piano', look: 'Étudier le piano de rue' } },
    lampes: { n: 'les lampes de la rampe', r: [738, 462, 530, 60], at: [1025, 740, 'b'], look: () => D(F.opr_coquille ? 'Cinq lampes, cinq flammes bien droites. Celle du milieu a fait son devoir.' : F.opr_demo ? '*pose pense\nQuatre flammes brûlent droit. Celle du milieu se couche à chaque phrase.\nCette voix a du souffle. Et il passe juste là, devant la coquille dorée.\n*set opr_flamme\n*pts opr_flamme 5' : 'Cinq lampes à pétrole, à l\'ancienne. Elles brûlent bien droit. Pas un courant d\'air dans cette salle.'), pensee: 'Observer les flammes > Observer encore les flammes' },
    coquille: { n: 'la coquille dorée', r: [955, 532, 112, 66], at: [1020, 725, 'b'], look: () => D(F.opr_coquille ? 'Derrière la coquille, une trompe de cuivre, et un tuyau de plomb qui file sous la scène.' : 'Une coquille en bois doré, au milieu de la rampe. Dans les grands théâtres, c\'est là-dessous qu\'on cache le souffleur.'), use: () => oprCoquille(), pensee: { use: 'Démonter la coquille', look: 'Examiner la coquille' } },
    castelet: { n: 'le décor de Roncevaux', r: [765, 235, 510, 225], look: 'Une ruine, une plaine, une fumée au loin. C\'est peint avec trois couleurs et beaucoup de conviction. J\'ai vu le vrai col. Il pleuvait.' },
    rideau: { n: 'le rideau rouge', r: [650, 150, 718, 85], look: 'Du velours, reprisé à chaque croisade.' },
    pal1: { n: 'le paladin de gauche', r: [532, 140, 98, 262], look: 'Roland, en peinture. Il a l\'air d\'écouter un conseil. On sait comment ça a fini.' },
    pal2: { n: 'le paladin de droite', r: [1385, 132, 98, 270], look: 'Renaud. Il a volé un cheval, un trésor et deux chapitres. Les enfants le préfèrent.' },
    fronton: { n: 'le chevalier du fronton', r: [915, 0, 150, 132], look: 'Le fondateur de la maison, dit-on, en costume. Le nez est celui de Nino, en plus martial.' },
    citronsp: { n: 'les citrons peints', r: [742, 55, 120, 75], look: () => D(F.opr_prix1 ? 'Ceux-là sont beaux. Bianca avait raison : les beaux, on les peint.' : 'Deux citrons peints, au-dessus de la scène. Ici, même Charlemagne sent un peu le verger.') },
    fenetre: { n: 'la fenêtre', r: [102, 65, 192, 330], at: [250, 822, 'b'], look: () => D(F.opr_soir ? 'Sept heures, et encore grand jour. En juin, les fantômes doivent travailler en plein soleil.' : 'Une branche, une colline, et une sortie de secours. Le loquet a cédé il y a longtemps.') },
    bancsg: { n: 'les bancs de gauche', r: [295, 565, 635, 200], if: () => !F.opr_soir, look: 'Des bancs d\'église, achetés d\'occasion. Roland y a reçu autant de prières que les saints.' },
    bancsd: { n: 'les bancs de droite', r: [1085, 565, 645, 200], if: () => !F.opr_soir, look: 'Sous le premier banc, une collection de chaussures dépareillées. Celles qui ont manqué Ganelon.' },
    porte: { n: 'la porte des coulisses', r: [1655, 285, 170, 400], at: [1782, 740, 'b'], exit: () => oprEntrerCoulisses(), son: 'porte', look: () => D(F.opr_demo || F.opr_vendu ? 'La voie est libre.' : 'Des cordes, de la poussière, une odeur de colle. Et un garde devant.'), pensee: 'Passer dans les coulisses|Regarder par la porte' },
    sortie: { n: 'le rideau de l\'entrée', r: [0, 385, 52, 640], at: [120, 880, 'l'], exit: () => F.opr_soir ? D('Partir avant le premier air ? Ce serait mal élevé. Et on m\'a annoncé dans le journal.').then(() => null) : 'pal_marche', look: 'La sortie. Une seule, et elle passe par un rideau. Je note, pour plus tard.', pensee: 'Ressortir au marché|Noter où est la sortie' },
  },
});
async function oprEntrerCoulisses() {
  if (F.opr_soir || F.opr_demo || F.opr_vendu) return 'pal_coulisses';
  await D('SBI: Nein.\nJe pourrais le déplacer. Mais il faudrait une grue, ou une bonne raison qu\'il coure tout seul.'); return null;
}
async function oprPiano() {
  if (F.opr_demo) return D('Une fausse alerte par jour, ça suffit.');
  await D(`*pose crouch
*sfx mecanisme
La manivelle du phonographe entre du premier coup. Les inventeurs se copient tous, heureusement.
*music opera
Le piano attaque la Gioconda.
*wait 500
VOI: Cieeelo... e maaaar...
La voix part aussitôt. Quelqu'un, là-haut, a cru que c'était l'heure.
Sur la scène, le ténor mangeait une olive. Il l'avale, il pose la main sur son cœur, et il attend que ça passe.`);
  if (!F.opr_vendu) await D('SBI: Nein, nein! Zu früh!\n*sort SBI porte vite\n*sfx bois\nLe garde plonge dans les coulisses, renverse quelque chose, et ressort par la cour en criant après un électricien.');
  F.opr_demo = 1; await D(`La voix remplit la salle. Impossible de dire d'où elle sort.
*gros 1008 470 1.9 700
Quand on cherche un courant d'air, on regarde une flamme.
*wait 900
*large
*pts opr_demo 10`);
}
async function oprCoquille() {
  if (F.opr_coquille) return D('Inutile d\'y remettre la tête. J\'ai vu ce qu\'il y avait à voir, et ça chante fort.');
  if (!F.opr_flamme) return D('Je ne vais pas démonter un théâtre au hasard. Surtout devant témoins.');
  F.opr_coquille = 1; await D(`*pose crouch
*sfx bois
Quatre vis, et elles ont servi souvent.
Derrière, du noir, de l'air chaud, et la gueule d'une trompe de cuivre. Un tuyau de plomb s'enfonce sous la scène.
${F.opr_bloc ? 'Neuf mètres de plomb. La liste était exacte.\n' : ''}Il en sort une voix d'homme, jeune, heureuse. Elle ne se doute de rien.
*wait 400
Je revisse. Le courant d'air a une adresse, maintenant.
*pts opr_coquille 10`); music('palerme');
}
async function oprTenor() {
  if (F.opr_soir) return D('Il écrit : « Je ne me sens pas très bien. »\nPuis il efface, il sourit au préfet, et il met la main sur son cœur. Il est professionnel jusqu\'à l\'estomac.');
  await tree('opr_ten', [
    { q: 'Vous êtes le grand Bellarosa ?', a: `Il prend l'ardoise. La craie grince.
« Contrat, article 3 : ne pas parler, ne pas fredonner, ne pas tousser. »
Et l'article 4 ?
Il retourne l'ardoise. « Sourire. »` },
    { q: 'Quelle voix, tout à l\'heure, au Massimo !', a: `« Merci. »
*wait 400
Il efface. « Je transmettrai. »` },
    { q: 'Le garde est parti. Vous pouvez parler.', if: () => F.opr_demo || F.opr_vendu, a: `Il regarde à gauche. Il regarde à droite.
TEN: ... Vraiment ?
*wait 500
TEN: Bonjour.
Sa voix ressemble à une porte de placard.
TEN: Sept mois que je n'avais pas dit bonjour ! J'étais mannequin à la Rinascente, à Milan. Les chapeaux. Un monsieur très pâle a mesuré ma mâchoire avec un compas.
TEN: Il a dit : « Le menton est parfait. Pour la voix, nous avons quelqu'un. »
*set opr_fausto` },
    { q: 'Comment la voix sait-elle quand commencer ?', if: () => F.opr_fausto, a: `TEN: C'est moi qui commande. Avec les pieds. Quatre clous sous le tapis.
TEN: Quand j'ouvre les bras, talon gauche : elle chante. Quand je salue, pointe gauche : elle s'arrête.
TEN: Quand je bois mon verre d'eau, talon droit : elle change d'air. Quand je baise la main de la signora, pointe droite : elle chante plus fort.
Et là-haut, quelqu'un voit s'allumer quatre petites lampes.
TEN: Il ne parle pas italien. Il obéit aux couleurs.
*set opr_gestes
*pts opr_gestes 5` },
    { q: 'Vous savez à qui est cette voix ?', if: () => F.opr_fausto && F.opr_tano, a: `TEN: On m'avait dit un baryton de Turin, très timide.
*wait 400
TEN: Et puis un soir, la signora Bianca s'est mise à me répondre. Mais elle ne me regardait pas, moi. Elle regardait la coquille.
TEN: Depuis, je salue la coquille aussi.` },
    { q: 'Et si tout s\'arrêtait, ce soir ?', if: () => F.opr_fausto, a: `TEN: Je rentre à Milan. J'ouvre un salon de coiffure.
TEN: On y parlera du matin au soir, docteur. De la pluie, des enfants, du voisin. Je ne me tairai plus jamais.` },
    { q: 'Je vous laisse à votre silence.', end: 1 },
  ]);
}
async function oprBianca() {
  if (!F.opr_vue) { F.opr_vue = 1; await D(`BIA: Vous êtes en avance, docteur Jones. Le vol est à sept heures et demie.
Nous nous connaissons ?
BIA: Le concierge de votre hôtel me garde le journal de demain. Page trois : « La soprano s'évanouit. »
BIA: Je ne m'évanouis jamais. Je tombe, quand c'est écrit dans le contrat.`); }
  if (F.opr_malle) return oprOuvrirMalle();
  await tree('opr_bia', [
    { q: 'Vous savez ce qui se passe ici.', if: () => !F.opr_tano, keep: 1, a: () => D(F.opr_prix1 ? 'BIA: Un citron, docteur. Laid. Je ne fais pas crédit, j\'ai chanté pour des comtes.' : `BIA: Je sais tout. C'est pour ça que c'est cher.
BIA: La première réponse coûte un citron. Pas un beau : les beaux, on les peint. Un petit, amer, cabossé. Un citron qui a vécu.
*set opr_prix1`) },
    { q: 'Voici votre citron.', if: () => has('citron_amer') && !F.opr_tano, keep: 1, a: () => oprPrix1() },
    { q: 'La deuxième réponse, combien ?', if: () => F.opr_tano && !F.opr_prix2, a: `BIA: Une malle.
BIA: Elle est à la douane depuis deux ans. Ses affaires. On me répond qu'il doit venir signer.
BIA: J'ai proposé d'amener un médium. On m'a demandé si le médium avait une procuration.
*set opr_prix2` },
    { q: 'Il manque une signature.', if: () => F.opr_timbres && !F.opr_signe, keep: 1, a: () => oprSigner() },
    { q: 'Vous avez rencontré Kessler ?', a: `BIA: Il voulait que je chante chaque voyelle séparément. Le A, le E, le I. Une matinée entière.
Pour quoi faire ?
BIA: Pour les ranger, je suppose. Je lui ai envoyé la facture par syllabes.` },
    { q: 'Quel est votre meilleur rôle ?', a: `BIA: La femme qu'on oublie de surveiller. Ils ont mis un homme à la porte des coulisses et un autre sur le toit.
BIA: Moi, ils m'ont donné un éventail.` },
    { q: 'Vous parlez bien librement.', a: `BIA: Ils n'écoutent que les mots. L'an dernier, ils ont interdit de dire « lei ». Il y avait un journal de mode qui s'appelait Lei. Il s'appelle Annabella, maintenant.
BIA: Un soir, je chanterai tout sur « la, la, la ». Vous verrez la tête du préfet. Il cherchera quoi interdire.` },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function oprPrix1() {
  if (F.opr_tano) return D('BIA: Un seul par réponse, docteur. Après, ça brûle.');
  await D(`*pose reach
*lose citron_amer
Elle mord dedans. Comme dans une pomme. Je grimace à sa place.
BIA: Fausto n'a jamais chanté. Fausto a un menton.
Et la voix ?
*wait 600
BIA: Gaetano Mirabella. Tano. Il est mort à Tripoli, il y a deux ans. Une fièvre, trois jours.
BIA: Ils ont acheté ses vieilles cires. Ils les ont recollées, nettoyées. Ils lui font chanter des choses qu'il n'a jamais apprises.
Pourquoi restez-vous ?
BIA: La première semaine, je suis venue pour les dénoncer.
*wait 500
BIA: La deuxième, je suis venue pour l'entendre.
*set opr_tano
*pts opr_tano 10`);
}
async function oprSigner() {
  if (F.opr_signe) return D('BIA: C\'est signé. Je l\'ai relu trois fois.');
  if (!F.opr_timbres) return D('BIA: Cinq cases vides et une rose. On dirait une lettre de rupture. Revenez quand ce sera rempli.');
  await D(`*pose reach
Cinq timbres. Il ne manque que la signature de la veuve.
*geste BIA 0
BIA: Je ne suis pas sa veuve.
*wait 600
BIA: On devait se marier à son retour. Il avait pris un aller-retour. J'ai gardé la moitié du billet.
*wait 400
Le timbre est déjà posé. VEUVE, à l'encre bleue, un peu de travers.
BIA: Alors, d'après ce papier...
D'après ce papier, vous étiez mariés.
*wait 800
BIA: Prêtez-moi votre stylo.
*sfx papier
BIA: Bianca Mirabella. Je l'ai écrit des centaines de fois, pour voir. Jamais sur quelque chose d'officiel.
*set opr_signe
*pts opr_signe 10`);
}
async function oprOuvrirMalle() {
  if (F.opr_cle) return; const garde = !F.opr_demo && !F.opr_vendu;
  await D(`*sfx verrou
BIA: Attendez.
*wait 900
BIA: Bon. Allez-y.
Un habit noir, des partitions, une cravate mal pliée. Et une boîte de pastilles, à moitié vide.
BIA: Il en prenait une avant chaque contre-ut. À la violette. Il disait que sans elles, il n'aurait été que baryton.
Elle en met une dans sa bouche. Je regarde le plafond, avec beaucoup d'intérêt.
BIA: Toujours aussi mauvaises.
*wait 500
BIA: Vous avez payé, docteur. Deuxième réponse. La machine est là-haut, au-dessus de la scène, et son tuyau passe dessous. Voici la clé de la trappe.
*give cle_souffleur
BIA: Et ceci était dans sa poche. Deux fauteuils à vie. J'aimerais qu'on s'en serve, une fois. Pour quelqu'un d'honnête.
*give carte_tano
BIA: Je vous attends dans les coulisses. Fausto me gardera la malle. Il n'en parlera à personne.${garde ? `
BIA: Et vous, mon ami, ma loge est au bout de la cour. Allez voir si elle y est.
*sort SBI sortie vite` : ''}
*sort BIA porte
*set opr_cle
*set opr_vendu
*pts opr_cle 10`);
}
async function oprInspecteurSoir() {
  await tree('opr_insoir', [
    { q: 'Vous avez mis l\'uniforme de gala.', a: 'INS: C\'est le même. Mais je l\'ai repassé des deux côtés.' },
    { q: 'Vous tamponnez les billets ?', a: `INS: Personne ne me l'a demandé. Personne ne me l'a interdit non plus.
*sfx tampon
INS: Le préfet a fait des histoires. Il est entré avec un tampon « jambon ».` },
    { q: 'Il me reste une place ?', a: `INS: Le docteur Jones est déjà passé. Deux places, premier rang, réservées depuis Berlin.
*wait 300
INS: Il est ressorti avant le début. Chapeau très propre. Trop propre. J'ai failli le taxer comme neuf.
Mon double est venu se faire voir. Quarante témoins jureront que j'étais là.
INS: Mais vous êtes là.
C'est ce qu'il y a de plus vexant.` },
    { q: 'Gardez l\'œil sur la caisse.', end: 1, s: 'Gardez l\'œil sur la caisse 19.', a: 'INS: Je garde surtout la porte. Tout ce qui sort passe par moi, docteur. Même les courants d\'air.' },
  ]);
}

/* ================= LES COULISSES ================= */
const oprBarreaux = () => { const L = [], G0 = y => [1580 - (y - 176) * .236, 1644 - (y - 172) * .172]; for (const y of [238, 268, 302, 345, 389, 434, 480, 524, 570, 620, 670, 722]) { const [a, b] = G0(y); L.push([[a, y - 7], [b, y - 7], [b, y + 8], [a, y + 8]]); } return L; };
R('pal_coulisses', {
  ch: 7, name: 'Les coulisses', bg: 'bg_pal_coulisses', amb: 'theatre', music: () => F.opr_soir ? 'opera' : 'mystere', get sc() { return F.opr_haut ? [240, 155, 440, 160] : [706, 353, 1040, 679]; }, get noShadow() { return F.opr_haut; },
  walk: [[112, 838], [400, 822], [600, 782], [760, 742], [1000, 712], [1430, 706], [1440, 768], [1580, 786], [1660, 818], [1750, 850], [1850, 905], [1850, 960], [1812, 1040], [100, 1040], [84, 900]],
  obs: [pave(1448, 742, 1552, 760), { si: () => F.opr_trappe, p: pave(1112, 704, 1436, 784) }],
  fg: [...[[[713, 187], [1553, 144], [1553, 152], [713, 196]], [[725, 231], [1540, 192], [1540, 198], [725, 238]], [[713, 266], [1560, 228], [1560, 262], [713, 290]], ...[[858, 187, 279], [1002, 180, 270], [1049, 178, 267], [1171, 170, 262], [1346, 160, 253], [1538, 152, 246]].map(([x, a, b]) => [[x, a], [x + 12, a], [x + 12, b], [x, b]])].map(p => ({ z: 300, p })),   // la passerelle : garde-corps et plancher, devant ceux qui y marchent
    { z: 762, p: [[1574, 175], [1588, 178], [1464, 754], [1442, 750]] }, { z: 762, p: [[1638, 170], [1652, 173], [1556, 759], [1531, 756]] }, ...oprBarreaux().map(p => ({ z: 762, p })), { z: 2000, p: [[0, 0], [196, 0], [140, 125], [62, 235], [0, 335]] }, { z: 2000, p: [[0, 335], [40, 340], [66, 500], [96, 735], [62, 785], [76, 868], [0, 950]] }, { z: 2000, p: [[1764, 0], [1920, 0], [1920, 295], [1840, 175]] }, { z: 2000, p: [[1920, 862], [1896, 905], [1862, 1000], [1834, 1080], [1920, 1080]] }],
  entry: { def: [220, 900, 'r'], pal_theatre: [220, 900, 'r'], fin: [840, 880, 'r'] },
  first: `L'envers du décor. Quinze chevaliers pendus par la tête, quatre paysages roulés, un océan de deux mètres de large.
On se sent tout de suite chez soi, quand on fait mon métier.`,
  enter: async () => { if (F.opr_soir && !F.opr_fini) await oprLever(); },
  actors: {
    bia: { c: 'BIA', x: 1010, y: 835, if: () => F.opr_cle && !F.opr_soir, talk: () => oprPlan(), look: 'Bianca écoute la salle vide. Elle a retouché son rouge. Pour qui, je ne demande pas.', pensee: 'Mettre au point la soirée > Reparler de la soirée|Regarder Bianca se préparer', on: { rouget: 'BIA: Vous l\'avez encore ? C\'est de la fidélité ou de l\'obstination ?', carte_tano: 'BIA: À quelqu\'un d\'honnête, docteur. Il doit bien en rester un, en ville. Cherchez du côté du port.', '*': 'BIA: Plus tard. Je suis en train de me taire, c\'est mon échauffement.' } },
    lei: { c: 'LEI', x: 1475, y: 838, flip: true, if: () => voie('equipe') && F.opr_prep && !F.opr_fini, talk: 'LEI: L\'amplificateur chauffe. Le pavillon est contre le tuyau. Il ne manque plus qu\'un ténor à faire taire.', look: 'Leïla surveille la trappe, un fil entre les dents. Je ne l\'ai jamais vue aussi heureuse.' },
  },
  props: {
    lune: { img: 'pr_lune', x: 1232, y: 290, h: 290, z: 700, n: () => F.opr_lune ? 'la lune de cuivre' : 'la lune', if: () => !F.opr_vide, at: [1232, 804, 'b'], look: () => oprLune(), take: () => D('Juste au-dessus de ma tête, mais trop haut pour mes bras. Trente-huit kilos, et un homme en gris assis juste derrière. Pas maintenant. Pas comme ça.'), on: { fouet: 'En plein jour, avec le machiniste qui digère à côté ? À sept heures, il aura autre chose à regarder.' }, pensee: { take: 'Attraper la lune', look: 'Regarder cette lune de plus près > Regarder tourner la lune' } },
    trappe2: { img: 'pr_opr_trappe', x: 1275, y: 792, h: 236, z: 701, ombre: 0, if: () => F.opr_trappe },
    orage: { img: 'pr_opr_orage', x: 940, y: 440, h: 430, z: 690, ombre: 0, if: () => voie('action') && F.opr_prep && !F.opr_nuage && !F.opr_fini },
    parti: { img: 'pr_opr_passerelle', x: 799.5, y: 263, h: 141, z: 1, ombre: 0, if: () => F.opr_haut || F.opr_fini },   // l'homme assis du décor s'est levé : c'est lui qui bouge, sa place est vide
    cornichon: { img: 'pr_opr_cornichon', get x() { return 779 + Math.sin((G.time || 0) * 4.6) * 5; }, get y() { return 134 - Math.abs(Math.cos((G.time || 0) * 4.6)) * 7; }, h: 24, z: 262.5, ombre: 0, if: () => F.opr_haut === 1 },
    lunesol: { img: 'pr_lune2', x: 985, y: 850, h: 345, if: () => F.opr_fini },
    conduite: { img: 'pr_conduite', x: 1735, y: 594, h: 78, n: 'la feuille de conduite', at: [1660, 880, 'r'], near: 1, look: () => D('Un tableau tapé à la machine, à l\'usage de l\'homme de là-haut.\n« Lampe blanche : jouer. Rouge : couper. Verte : plus fort. Bleue : air suivant. »\nEt en bas, souligné : « Ne pas réfléchir. »\n*set opr_conduite'), pensee: 'Lire la feuille de conduite > Relire la conduite' },
  },
  hs: {
    roland: { n: 'Roland', r: [98, 228, 136, 335], at: [230, 862, 'b'], look: 'Roland, neveu de Charlemagne. Huit kilos de fer, un mètre vingt, et une épée qui a un nom. Beaucoup de gens que je connais n\'ont pas autant de tenue.', take: async () => { if (await trouve('moustache_roland')) await D('*pose mur\nLa moustache ne tient plus que d\'un côté. Je l\'ôte avant qu\'elle ne tombe dans un orage.\nAu dos, une date au crayon : 1874. Il l\'aura perdue avec élégance.'); else await D('Il a déjà perdu sa moustache. Laissons-lui l\'épée.'); }, pensee: { take: 'Redresser sa moustache > Le laisser tranquille', look: 'Saluer Roland' } },
    renaud: { n: 'Renaud', r: [236, 258, 96, 302], look: 'Renaud de Montauban. Il s\'est fâché avec tout le monde, sauf avec son cheval.' },
    trio: { n: 'les Francs', r: [396, 288, 170, 245], look: 'Trois Francs, de face. Retournés, ce sont trois Sarrasins. Turi les change de camp à l\'entracte.' },
    petits: { n: 'les petits chevaliers', r: [590, 300, 155, 425], look: 'L\'armée au loin. Plus on est petit, plus on est nombreux. Ça se vérifie hors du théâtre.' },
    toiles: { n: 'les toiles roulées', r: [742, 335, 255, 390], at: [880, 770, 'b'], look: 'Un temple, un désert, une plage. Et la dernière : un ciel d\'orage, avec un vrai éclair en zinc, cousu à la main.', pull: () => D(voie('action') ? 'L\'orage se déplie sur un cadre de bois, avec une nacelle derrière. On y asseyait Jupiter, pour le faire descendre.\nElle tient à trois cordes, qui filent sous le plancher. Il y a un treuil, là-dessous.\n*set opr_orage' : 'Je déroule un mètre d\'orage. Il sent la colle et le tonnerre. Je le renroule, il pourrait servir.'), pensee: { pull: 'Dérouler le ciel d\'orage', look: 'Regarder les décors roulés' } },
    trappe: { n: 'la trappe', r: [1112, 714, 324, 70], at: [1265, 815, 'b'], look: () => D(F.opr_trappe ? 'Déverrouillée. Une échelle de meunier, du noir, une odeur de souris et d\'électricité.' : 'Une trappe, un gros anneau, une serrure en forme de coquille.'), open: () => oprTrappe(), on: { cle_souffleur: () => oprTrappe(), manivelle_pal: () => oprTreuil(), cornet_pal: () => oprBrancher(), fouet: 'L\'anneau tient bon. La serrure aussi. Il faudrait la clé.' }, pensee: { open: 'Ouvrir la trappe > Redescendre sous la scène', look: 'Examiner la trappe' } },
    echelle: { n: 'l\'échelle', p: [[1575, 170], [1655, 170], [1560, 762], [1440, 755]], at: [1590, 812, 'l'], look: 'Elle monte à la passerelle. Le bois est blanc au milieu des barreaux : on grimpe ici tous les jours.', use: () => D(voie('action') ? 'Je monte de trois barreaux. L\'homme en gris tousse. Je redescends de trois barreaux. Ce soir, la musique couvrira le bruit.' : 'L\'homme en gris est assis en haut, à côté de sa machine. Une échelle, c\'est l\'endroit où l\'on discute le moins bien.'), pensee: { use: 'Grimper à la passerelle', look: 'Suivre l\'échelle des yeux' } },
    passerelle: { n: 'la passerelle', r: [715, 145, 425, 145], look: () => D('Dans l\'ombre, derrière la rambarde, un homme en gris. Il est assis devant quatre petites lampes, avec un casse-croûte. Il ne regarde jamais la scène.\nPersonne n\'a dû lui dire que c\'était beau.') },
    cordes: { n: 'les tringles', r: [835, 12, 735, 130], look: 'Quatre barres, une quarantaine de cordes. Une par vent, une par ange, une par tête coupée.' },
    barres: { n: 'les tiges de fer', r: [1708, 325, 210, 225], look: 'Les pupi n\'ont pas de ficelles mais des tiges, une dans la tête, une dans la main droite. On sent tout ce qu\'ils font. Nino dit qu\'ils sentent aussi ce qu\'on pense.' },
    etabli: { n: 'l\'établi', r: [1590, 610, 328, 270], at: [1660, 880, 'r'], look: 'Un plateau de sapin, de la colle, trois tiroirs. On y a réparé plus de chevaliers qu\'à l\'hôpital de Jérusalem.', open: 'Des yeux de verre, des charnières, un nez de rechange. Les yeux me suivent, mais sans insister. Je referme.', pensee: { open: 'Ouvrir les tiroirs', look: 'Regarder l\'établi' } },
    scene: { n: 'le petit océan', r: [1000, 400, 415, 250], look: 'La mer, un château, des figuiers de Barbarie. Le seul coin de Sicile où il n\'y a pas un douanier.' },
    sortie: { n: 'le rideau vers la salle', r: [0, 335, 92, 610], at: [150, 900, 'l'], exit: 'pal_theatre', pensee: 'Retourner dans la salle' },
  },
});
async function oprLune() {
  if (F.opr_lune) return D('Elle tourne. Un tour toutes les trois secondes. On dirait qu\'elle réfléchit.');
  if (!F.opr_bloc && !F.opr_cle) return D('Une lune de cuivre, accrochée au-dessus de la scène. Très réussie. Un peu rayée, peut-être.\nJe me demande ce qu\'elle pèse.');
  await D(`Une lune de cuivre, un mètre dix. Bien ronde. Couverte de fines rayures, toutes concentriques.
*wait 300
Ces rayures n'en font qu'une. Un seul sillon, qui tourne mille fois sur lui-même.
Ils l'ont cachée devant tout le monde, au-dessus de la scène. Depuis dix-neuf dimanches, on l'applaudit quand elle se lève.
${F.opr_mere ? 'La mère, dirait Leïla. Celle qui sert à fabriquer tous les autres.\n' : ''}C'est donc elle que je vole ce soir. J'avais peur que ce soit petit et difficile à trouver.
*set opr_lune
*pts opr_lune 10`);
}
async function oprTrappe() {
  if (!has('cle_souffleur')) return D('Fermée. La serrure est en forme de coquille. Le souffleur a dû emporter la clé, avec ses secrets.');
  if (!F.opr_trappe) { await D(`*pose crouch
*sfx verrou
*wait 400
*sfx bois
*set opr_trappe
*poussiere 1275 780
La clé tourne comme si elle attendait ça.
*wait 300
Sous la scène : le tuyau de plomb, quatre fils de couleur, un treuil rouillé et la paillasse du souffleur. Tout ce qu'on ne met pas sur l'affiche.
*pts opr_trappe 5`); }
  if (F.opr_prep) return D('Tout est prêt, là-dessous. N\'y mettons plus les doigts.');
  if (voie('equipe')) return has('cornet_pal') ? oprBrancher() : D(`Le tuyau passe à hauteur de genou. C'est ici qu'on pourrait lui répondre.
${F.opr_lueg ? 'Leïla veut un second pavillon. Celui du phonographe de Nino ferait l\'affaire.' : 'Je devrais demander à Leïla comment on fait taire un tuyau. Et chercher un second pavillon.'}`);
  if (voie('action')) return has('manivelle_pal') ? oprTreuil() : D('Le treuil commande la nacelle de l\'orage. Il lui manque une manivelle. Le trou est carré, comme celui du piano.');
  return oprFils();
}
async function oprFils() {
  if (!F.opr_gestes) return D('Quatre fils, quatre clous, quatre petites lampes là-haut. Fausto commande la machine avec ses pieds.\nSi je savais quel pied fait quoi, je pourrais lui compliquer la soirée. Il faut que je le fasse parler.');
  await D(`Récapitulons. Il ouvre les bras : talon gauche. Il salue : pointe gauche. Il boit : talon droit. Il baise la main de Bianca : pointe droite.
Moi, je voudrais le silence quand il ouvre les bras. La voix quand il boit. Le tonnerre quand il salue. Et une tout autre chanson quand il baise la main.`);
  const ok = await essai('branche', { titre: 'Les pieds du ténor', aide: 'Je veux : le silence quand il ouvre les bras, plus fort quand il salue, la voix quand il boit, un autre air quand il baise la main.', g: ['Talon gauche', 'Pointe gauche', 'Talon droit', 'Pointe droite'], d: ['Lampe blanche : jouer', 'Lampe rouge : couper', 'Lampe verte : plus fort', 'Lampe bleue : air suivant'], bon: [1, 2, 0, 3], bouton: 'Refermer le boîtier', non: 'Non. Avec ces fils-là, le concert serait presque réussi.' });
  if (!ok) return D('Je remets les fils comme je les ai trouvés. Enfin, je crois.');
  await D('*sfx etincelle\n*set opr_prep\nVoilà. La machine obéira au doigt et à l\'œil. Mais pas au bon doigt.\nPauvre Fausto. Je lui enverrai des clients.\n*pts opr_prep 15');
}
async function oprBrancher() {
  if (!voie('equipe')) return D('Un pavillon de plus ? Il y a déjà une voix de trop.'); if (!F.opr_trappe) return D('La trappe est fermée. D\'abord la clé.');
  await D(`*pose crouch
*sfx metal
*lose cornet_pal
Je cale le pavillon contre le tuyau de plomb. J'envoie un gamin chercher Leïla. Elle arrive avant lui.
*dehors lei
*set opr_prep
*entre LEI 1475 838 l sortie
LEI: Poussez-vous. Pas là. Pas là non plus. Voilà, là.
LEI: Un micro pour l'écouter venir, un amplificateur pour lui répondre. À sept heures, nous lui enverrons sa propre voix, à l'envers.
Et ça suffira ?
LEI: Sur le papier, ça suffit pour un ventilateur. Un ténor, c'est un peu plus de vent.
*pts opr_prep 15`);
}
async function oprTreuil() {
  if (!voie('action')) return D('Un treuil, pour faire descendre Jupiter. Je n\'ai pas besoin de Jupiter, ce soir.'); if (!F.opr_trappe) return D('Il n\'y a rien à tourner sur cette trappe. Le reste est dessous.'); if (F.opr_prep) return D('Le treuil est armé.');
  await D(`*pose tire
*sfx mecanisme${F.opr_demo ? '\n*lose manivelle_pal' : ''}
*bouge orage 0 -330 1
*set opr_prep
*bouge orage 0 0 1800
Quarante tours. Là-haut, l'orage se déplie sans bruit et se range contre la passerelle.
C'est solide. On y asseyait Jupiter, deux anges et parfois le directeur.
Je bloque le cran avec un éclat de bois. S'il saute, l'orage descend sur la scène. Tout doucement, j'espère.${F.opr_demo ? '' : '\nLa manivelle, je la garde. Il y a un piano, dans la salle, à qui elle manque.'}
*pts opr_prep 15`);
}
const oprManque = () => !F.opr_lune ? 'BIA: Vous ne m\'avez même pas demandé ce que nous volons. Levez les yeux, docteur.' : !F.opr_coquille ? 'BIA: Vous savez par où elle sort, la voix ? Alors écoutez-la sortir. Le piano de la salle la réveille.' : !F.opr_invite ? 'BIA: Il nous faut un témoin que ces messieurs ne puissent pas acheter. J\'ai donné deux fauteuils pour ça.' : !F.opr_prep ? parVoie({ ruse: 'BIA: Et la machine obéit toujours à Fausto. Allez voir ses fils, sous la trappe.', equipe: 'BIA: Et sous la trappe, rien n\'est branché. Votre ingénieure attend son pavillon.', action: 'BIA: Et l\'orage n\'est pas monté. Le treuil est sous la trappe.' }) : null;
async function oprPlan() {
  let va = 0; await tree('opr_plan', [
    { q: 'Comment s\'y prend-on ?', a: () => D(parVoie({
      ruse: `BIA: Un ténor qui ne chante pas, on le siffle. Un ténor qui chante la bouche pleine d'eau, on s'en souvient toute sa vie.
Il faudrait que la machine se trompe.
BIA: Elle ne se trompe jamais. Mais elle obéit à Fausto, par des fils. Et les fils, docteur, ça se croise.`,
      equipe: `BIA: Après cet air, il y a un duo. Je le chante depuis vingt ans. S'il se taisait, lui, une minute, je pourrais finir seule.
Leïla dit qu'elle peut faire taire un tuyau.
BIA: Alors nous avons un silence et une voix. J'ai fait des saisons entières avec moins que ça.
BIA: Trouvez-lui un second pavillon. Le petit Nino en a un au marché.`,
      action: `BIA: Vous avez une tête à passer par le plafond.
On me le dit souvent.
BIA: Là-haut, il y a un homme, une machine et la lune. Il y a aussi l'orage de Turi. Une nacelle, trois cordes, un treuil sous la trappe. Ça porte un homme.
Quel genre d'homme ?
BIA: Un baryton.` })) },
    { q: 'Vous l\'entendrez pour la dernière fois.', if: () => F.opr_lune, a: `BIA: Je sais.
*wait 600
BIA: Vous savez ce qui me manque ? Il respirait très fort, avant les attaques. On l'entendait du troisième rang. Les critiques détestaient.
BIA: Ils l'ont enlevé. Ils ont nettoyé sa respiration.` },
    { q: 'Je suis prêt.', keep: 1, do: async () => { const m = oprManque(); if (m) return D(m); if (await choose(['Oui. Faites entrer le public.', 'Encore une minute.']) === 0) { va = 1; return 'end'; } } },
    { q: 'Je vais vérifier une chose.', end: 1 },
  ]);
  if (va) await oprSoir();
}

/* ================= LA SOIRÉE ================= */
async function oprSoir() {
  if (!HEADLESS) { loadAll(sheetNames('ab_sbire')); filmCharge('ab_sbire'); for (let i = 2; i < 5; i++) img('pr_tenor' + i); }   // l'homme assommé et les poses du ténor sont prêts avant qu'on en ait besoin
  oprFuite(0); F.opr_soir = F.opr_emporte = 1; await go('pal_theatre', 'soir'); await D(`N: Sept heures.
*sfx foule
Quarante personnes en habit, sur des bancs faits pour des enfants. Le préfet, sa femme, la femme d'un autre préfet. Et des invités de Berlin, très en civil.
*sfx tampon
INS: Billet. Suivant. Billet. Suivant.
*bouge lune 0 -230 1
*set opr_levee
*bouge lune 0 0 1800
*sfx applaudir
La lune se lève au-dessus de la scène. On l'applaudit.
Fausto me voit. Il avale sa salive. C'est tout ce que son contrat l'autorise à avaler.
J'ai encore une minute. Ensuite, je devrai être dans les coulisses.`);
}
async function oprLever() {
  await D('*sfx applaudir\nLe piano attaque. Fausto ouvre les bras.'); const f = { ruse: oprRuse, equipe: oprEquipe, action: oprAction }[F.voie] || oprRuse;
  if (!await f()) { F.opr_soir = 0; await go('pal_coulisses', 'fin'); return D('*sfx foule\nBIA: Entracte ! Un incident technique !\nElle a gagné dix minutes en se plaignant du piano.\nBIA: On recommence, docteur. Dites-moi quand vous serez prêt.'); }
  await oprPanique();
}
/* sur la petite scène, devant tout le monde */
async function oprEnScene(x, y = 512, L = []) {
  if (!HEADLESS && L.length) await loadAll(L.flatMap(([, a]) => sheetNames(aimg(a))));
  F.opr_scene = 1; const h = G.hero, la = () => { [h.x, h.y, h.dir] = [x, y, 'f']; }, met = () => { la(); for (const [id, a] of L) { appear(id, a); a.t0 = -9; } }, p = go('pal_theatre', 'soir');
  if (!HEADLESS) (function f() { if (G.s.room === 'pal_theatre') met(); else requestAnimationFrame(f); })(); await p; HEADLESS ? met() : la();   // on ne le voit pas passer par l'allée
}
/* l'orage descend des cintres, avec ses deux passagers */
async function oprDescend() {
  const h = G.hero, a = actorOf('SBI'), p = ROOMS.pal_theatre.props.orage, met = y => { h.y = y; if (a) a.y = y; };
  if (!presse()) await new Promise(r => { G._abort = r; const t0 = G.time; (function f() { const u = Math.min(1, (G.time - t0) / 3); met(170 + 342 * (1 - (1 - u) * (1 - u))); if (u < 1 && !presse()) requestAnimationFrame(f); else r(); })(); });
  met(512); p.suit = null; p.x = 1075; p.y = 522;
}
async function oprRuse() {
  F.opr_tenpose = 1; await oprEnScene(1285);
  await D(`Du bord du rideau, je vois tout.
*wait 500
Il a ouvert les bras. Rien ne sort.
*sfx foule
Il les ouvre un peu plus. Le silence aussi.
FOU: Il se concentre.`);
  F.opr_tenpose = 2; await D(`Fausto prend son verre d'eau, pour se donner une contenance. Il boit.
*shake 4
VOI: CIEEEELO... E MAAAAR !
Un contre-ut parfait, sorti d'un homme qui avale.
FOU: Bravo !
FOU: Mais comment fait-il ?
FOU: Par le nez, madame. C'est l'école de Milan.`);
  F.opr_tenpose = 0; await D(`Il pose le verre. Il salue, pour que ça s'arrête.
*shake 14`); OPRF.souffle = (G.time || 0) + 4.5;
  await D(`VOI: E MAAAAAAAAR !!
Les cinq lampes se couchent. Le préfet aussi.`);
  F.opr_tenpose = 3; await D(`Fausto attrape la main de Bianca comme une bouée, et il l'embrasse.
VOI: La donna è mobile...
BIA: Monsieur ! Vous changez d'air en plein baiser !
*sfx foule`);
  F.opr_tenpose = 0; await D(`Fausto regarde ses pieds. Il me regarde. Il regarde la fenêtre. La fenêtre gagne.
*noir
TEN: Je vais ouvrir un SALON !
*set opr_parti
*sfx bois
*wait 500
*jour
C'est la première fois que Palerme entend sa voix. On applaudit, par politesse.
*wait 600
La scène est vide. Quarante personnes attendent. Bianca se tourne vers moi.
BIA: Il nous faut un ténor.
Je ne suis pas ténor.
BIA: Lui non plus.
*sfx coup
Elle a de la poigne.`);
  G.hero.x = 1060; G.hero.dir = 'f'; await D('*wait 500\nMe voilà au milieu de la scène, sous une lune volée d\'avance.');
  const i = await choose(['Chanter l\'hymne de mon université.', 'Chanter une histoire de cow-boy.', 'Chanter une berceuse grecque.']);
  await D(i === 0 ? 'Trois couplets sur la persévérance. J\'ai oublié le deuxième. J\'ai persévéré quand même.' : i === 1 ? 'Un cow-boy, son cheval, la plaine. Le cheval meurt au deuxième couplet. À ce niveau de justesse, c\'est une délivrance pour lui.' : 'Un fragment de Sappho. Quatre vers. Le reste est perdu depuis des siècles, et toute la salle a l\'air de s\'en réjouir.');
  await D(`*wait 400
FOU: Il chante faux !
FOU: Oui. Mais il chante, lui.
La vieille dame du bout du banc a dit ça très fort. Il y a un silence.
*wait 500
Je recule d'un pas, pour saluer. Sous mon talon droit, il y a un clou.
VOI: Cieeelo... e maaaar...
La bouche fermée, les bras le long du corps, je suis magnifique.`); return true;
}
async function oprEquipe() {
  await D(`*walk 1330 822 r
*geste LEI 7 60
Au bord de la trappe, Leïla a un casque sur les oreilles, trois boutons devant elle, et le calme d'un chirurgien.
LEI: Il chante, je lui réponds la même chose à l'envers. Vous tournez, j'écoute.
Et si on se trompe ?
LEI: On aura deux ténors. Personne ne mérite ça.
VOI: Cieeelo... e maaaar...`);
  const ok = await essai('ondes', { titre: 'Faire taire un tuyau', mode: 'annule', cible: [7, 4, 6], aide: 'La voix arrive par le plomb. Réglez la force, la hauteur et le décalage jusqu\'à ce que la ligne claire devienne plate.' });
  if (!ok) { await D('LEI: Non. Là, ils sont trois.\nLa voix monte encore plus fort. Le préfet bat la mesure.'); return false; }
  await D('*wait 500\nLEI: ... Voilà.\nElle a dit ça tout bas. Il n\'y a plus rien à couvrir.'); F.opr_tenpose = 1; await oprEnScene(1250);
  await D(`Fausto a la bouche grande ouverte. Il n'en sort rien. Il l'ouvre davantage, au cas où ce serait coincé.
*wait 700
On entend une mouche. Puis l'estomac du préfet.
FOU: C'est moderne.
FOU: C'est du silence !
FOU: Oui, mais très bien tenu.
*wait 900
*music emotion`);
  F.opr_tenpose = 0; await D(`Alors Bianca commence. Sans piano, sans rien.
Après l'air vient un duo. Elle chante sa moitié, et elle laisse la place de l'autre.
*wait 900
Personne ne tousse. L'inspecteur a oublié son tampon en l'air.
Là-haut, l'homme en gris s'affole. Il pousse tout à fond. Le plomb n'est pas fait pour ça.
*sfx vapeur
LEI: Jones ! Je ne le tiens plus !
*shake 8
VOI: ... amooor...
La voix revient, énorme, et par le plus grand des hasards elle revient au bon endroit.
Tano répond à Bianca. Il a deux ans de retard, et il est juste à l'heure.
*wait 900
Elle pleure. Ça ne s'entend pas du tout.`); return true;
}
/* là-haut : lui à droite, l'homme en gris à gauche, la lune et le nuage pendus devant la passerelle */
async function oprHaut() {
  F.opr_haut = 1; stopWalk(); Object.assign(G.hero, { x: 1475, y: 238, dir: 'l', pose: null }); await appear('sbj', { c: 'SBI', x: 806, y: 262, flip: true, fixe: 1, pose: 3, noShadow: 1, manies: [] }); if (!HEADLESS) SCENE.zoom = { a: cadreGros(1130, 240, 1.85), b: cadreGros(1130, 240, 1.85), t: G.time, d: .1 };
}
/* la lanière s'enroule à la poutre, il passe derrière la lune et se pose sur le nuage */
async function oprVole() {
  const h = G.hero; if (presse()) { [h.x, h.y] = [1015, 352]; sfx('fouet'); return; }
  h.dir = 'l'; h.pose = 'fouet'; await wait(200); h.pose = 'fouet3'; await wait(260); sfx('fouet'); SCENE.corde = { x: 1245, y: 14, t: G.time, fixe: 1, tend: 1, crochet: 0 }; eclat(1245, 14); await wait(420); h.pose = 'balance'; const t0 = G.time;
  await new Promise(r => { G._abort = r; (function f() { const u = Math.min(1, (G.time - t0) / 1.05), e = u * u * (3 - 2 * u); h.x = 1475 + (1015 - 1475) * e; h.y = 238 + 114 * e + Math.sin(e * Math.PI) * 64; if (u < 1 && !presse()) requestAnimationFrame(f); else r(); })(); });
  SCENE.corde = null; [h.x, h.y, h.pose, h.dir] = [1015, 352, null, 'l']; sfx('bois'); shake(6); const p = ROOMS.pal_coulisses.props.orage; anime('orage', { dy: 9 }, 160).then(() => anime('orage', { dy: 0 }, 260));
}
/* le cran a lâché : le nuage part vers le bas avec eux deux */
async function oprLache() {
  const h = G.hero, a = actorOf('SBI'), y0 = h.y, t0 = G.time; if (presse()) return; anime('orage', { dy: 260 }, 900);
  await new Promise(r => { G._abort = r; (function f() { const u = Math.min(1, (G.time - t0) / .9), e = u * u * (3 - 2 * u); h.y = y0 + 260 * e; if (a) a.y = y0 + 260 * e; if (u < 1 && !presse()) requestAnimationFrame(f); else r(); })(); });
}
/* la scène n'est pas un sol où l'on marche : Bianca passe derrière le rideau de gauche avant le premier coup, et revient saluer après (1) */
function oprBiaSort(r) { const b = actorOf('BIA'); if (!b) return; const x = r ? 778 : 652; if (presse()) { b.x = x; return; } return suit(b, [[b.x, 512], [x, 512]], { vite: !r }).then(() => { b.flip = false; }); }
async function oprAction() {
  await D(`VOI: Cieeelo... e maaaar...
*walk 1585 800 l
*pose echelle1
*wait 300
*pose echelle2
*wait 300
*noir`); await oprHaut();
  await D(`*jour
L'échelle, la passerelle. L'homme en gris a le dos tourné. Il bat la mesure avec un cornichon.
Entre la lune et moi, quatre mètres de vide et un orage en toile peinte.
Deux gestes. Le fouet sur la poutre, puis moi sur le nuage.`);
  const ok = await essai('lance', { titre: 'Au-dessus de l\'orage', aide: 'Cliquez (ou espace) quand l\'aiguille passe dans la zone claire : d\'abord la poutre, puis le nuage.', n: 2, cible: .66, large: .15, non: 'La lanière siffle dans le vide. Le cornichon s\'arrête. Il repart.' });
  if (!ok) { await D('*noir'); F.opr_haut = 0; vanish('sbj'); SCENE.zoom = null; await D('*place 420 900 r\n*jour\n*pose chute\n*sfx bois\n*shake 12\nJe tombe sur douze Sarrasins. Ils amortissent bien, pour des gens qu\'on n\'a pas prévenus.'); return false; }
  await oprVole(); const S = actorOf('SBI');
  await D(`La poutre tient. L'orage tient. Moi, je tiens à l'orage.`); F.opr_haut = 2; if (S) { S.flip = false; S.pose = 5; }
  await D('SBI: Halt! Wer ist da?'); if (S) S.pose = null;
  await D(`*saute SBI 868 352
*sfx coup
*shake 8
Il saute sur le nuage aussi. Turi l'avait prévu pour Jupiter tout seul.
*sfx bois
Le cran lâche.
*sfx mecanisme`);
  await oprLache(); await D('*noir'); F.opr_haut = 0; F.opr_parti = F.opr_nuage = 1; const O = ROOMS.pal_theatre.props.orage; O.suit = () => [1075, G.hero.y + 10];
  await oprEnScene(985, 170, [['sbj', { c: 'SBI', x: 1165, y: 170, flip: true, fixe: 1 }]]); O.suit = () => [1075, G.hero.y + 10];
  await Promise.all([oprDescend(), D(`*sfx mecanisme
Nous descendons du ciel, assis sur un orage, devant le préfet de Palerme.`)]);
  await D(`*sfx bois
*shake 8
*place 965 524 r
*met SBI 1190 524 l
*poussiere 1075 528`); oprBiaSort(); await D(`*wait 500
FOU: Ah ! Enfin les pupi !
FOU: C'est Roland ! Et le gris, c'est Ganelon !
FOU: Traître !
*sfx bois
Une chaussure passe entre nous. Elle était pour lui. Je suis content d'avoir le bon rôle.
SBI: Was sagen sie?
Ils disent que vous perdez à la fin.`);
  const win = await essai('bagarre', { titre: 'Roland contre Ganelon', adv: 'ab_sbire', nom: 'Ganelon, en gris', force: 2, fond: 'bg_pal_theatre', x: 1000, renonce: 'Tomber avec panache' }); F.opr_combat = win ? 1 : 0;
  await D(win ? `*sfx coup
FOU: Dans les dents, Roland !
*sfx applaudir
Il recule, il trébuche sur une lampe, il s'assied dans la coquille du souffleur. Il la remplit très bien.` : `*sfx coup
*shake 10
*vers SBI 1085 524
Je vois cinq lampes. Puis dix.
FOU: Relève-toi, Roland !
*sfx metal
*shake 14
Quelque chose tombe des cintres. Huit kilos de fer et une moustache neuve. Pile sur le casque qu'il n'a pas.
*tombe SBI
NIN: Pardon ! Il m'a échappé !
${F.cale === 'nino' ? 'NIN: Roland n\'a jamais abandonné personne, dottore !' : 'NIN: Ça, c\'était pour le bateau, dottore. On est quittes.'}
L'homme en gris s'assied dans la coquille du souffleur, et il y reste.`);
  oprBiaSort(1);
  await D(`Là-dessous, la voix chante toujours. Étouffée, bien ronde. On jurerait qu'elle sort de son ventre.
FOU: Ganelon chante !
Fausto, lui, s'est caché derrière une ruine en carton. La bouche fermée. Tout le monde l'a vu.`); return true;
}
/* 1 : le noir et la course ; 2 : la queue ; 0 : la salle est vide, la lumière est revenue */
function oprFuite(p) {
  const t = G.time || 0; if (p === 1) { const v = k => i => ({ get v0() { return oprGens(k)[i]; }, get v1() { return oprGens(k)[i]; }, t: 0, d: 1 }); OPRF.t = t; OPRF.n = 0; OPRF.P = OPRGENS.map(([, , x]) => ({ x, y: 806, a: 0, r: 0, d: 0, t })); OPRGENS.forEach((_, k) => { ROOMS.pal_theatre.props['gens' + k].fx = { a: v(k)(2), rot: v(k)(3) }; }); }
  OPRF.phase = p; OPRF.noir = [0, 1, .34][p]; if (!p) F.opr_debout = 0; OPRF.souffle = p === 1 ? t + 9999 : p ? OPRF.souffle : 0; if (!p) OPRF.voile = 0;
}
async function oprPanique() {
  await D(`*wait 500
FOU: Attendez. Cette voix...
La petite dame au chignon s'est levée.
FOU: C'est Tano Mirabella !
FOU: Impossible, il est mort en trente-sept !
*wait 500
FOU: Alors il chante mieux qu'avant !
*sfx foule
*shake 12`); const saute_ = async (p, n) => { for (let i = 0; i < n && !presse(); i++) { await anime(p, { dy: i % 2 ? 0 : 20, dx: (i % 3 - 1) * 7 }, 95); } };
  await Promise.all([saute_('pubg', 16), saute_('pubd', 15), D('Un cri. Puis quarante. Le préfet passe sous le banc. Sa femme y était déjà.')]);
  oprFuite(1);
  await D(`Les lampes se couchent. Je ne vois plus que des ombres, et elles courent.
FOU: Un revenant ! Santa Rosalia, un revenant !
FOU: Tano ! Mes deux cents lires ! Tu me dois deux cents lires !
SBI: Ist das im Programm?
Quarante personnes, une seule sortie, un rideau. Et devant le rideau, un homme.
*sfx tampon`); oprFuite(2); await D(`INS: PERSONNE NE SORT SANS TAMPON !
*wait 700
Alors je vois une chose que je n'aurais pas crue. Quarante Siciliens en pleine panique s'arrêtent net. Et ils font la queue.
INS: Motif de la sortie ?
FOU: Un fantôme !
INS: Fantôme, un.
*geste INS 4 1
*sfx tampon`); OPRF.n = 1; await D(`INS: Suivant.
*wait 300
FOU: Je suis avec la dame.
INS: Lien de parenté ?
FOU: La peur !
*geste INS 4 1
*sfx tampon`); OPRF.n = 2; await D(`INS: Suivant. Ne poussez pas. Le fantôme n'a pas de billet, il passera en dernier.
*noir
*set opr_vide
*wait 600`); oprFuite(0);
  vanish('sbj'); await appear('gris1', { c: 'SBI', x: 500, y: 872, flip: true, fixe: 1 }); await appear('gris2', { c: 'GRB', x: 655, y: 858, flip: true, fixe: 1 });
  await D(`*jour
Restent deux messieurs en gris, avec une caisse vide et l'air pressé.
SBI: Diplomatengepäck!
INS: Contenu ?
SBI: ... Eine Stimme.
INS: Une voix. La voix d'un mort. Importée dix-neuf fois. Sans certificat de décès, sans taxe funéraire, et sans moi.
*sfx tampon
*wait 200
*sfx tampon
*wait 200
*sfx tampon
INS: SAISI.
*geste INS 4
Je n'ai jamais vu un homme aussi heureux.
*sfx mecanisme
*bouge lune 0 -260 1500
Un grincement, là-haut. La lune remonte. Un troisième homme en gris l'emporte par les toits, pendant qu'on tamponne en bas.
*pts opr_panique 15`);
  if (F.opr_combat) gagne('opr_combat', 5); F.opr_fini = 1; music('poursuite');
  await art('cine_07b', `G: Le fouet sur la poutre, les pieds dans le vide. Et surtout, ne pas calculer.
*sfx fouet
*wait 400
N: À sept heures trente-deux, je volai la lune.
N: Le journal s'était trompé de deux minutes.`);
  await oprFinale();
}
async function oprFinale() {
  await oprArrive('pal_coulisses', 'fin', [['_BIA', { c: 'BIA', x: 1190, y: 880, flip: true }], ['_LEI', { c: 'LEI', x: 640, y: 880 }]]); F.opr_scene = 0; music('emotion');
  await D(`*sfx metal
La lune est par terre. Trente-huit kilos. Heureusement, ça roule.
LEI: C'est bien la mère. Tout est parti d'elle. Tournez-la, je voudrais voir son dos.
Près du bord, un poinçon de graveur. Un visage sans yeux. Et un nom, à la pointe sèche : Ceraulo.
LEI: Et là, la fin du sillon. Personne n'écoute jamais la fin.
Elle pose une aiguille et elle fait tourner la lune à la main.
VOI: ... encore une fois, je vous prie. Plus de douceur sur le « a ».
*wait 500
De l'italien. Avec un accent d'Oxford.
C'est Vale. Il est vivant. Ils le font travailler.
*wait 400
LEI: Il a dit « je vous prie ».
Il est très bien élevé.
Leïla ne répond pas. Elle a retiré l'aiguille un peu vite.
*wait 600
BIA: Docteur. Cette voix. Qu'allez-vous en faire ?`);
  const i = await choose(['C\'est une preuve. Je dois la garder.', 'Elle est à vous. C\'est à vous de décider.']); F.tano = i === 0 ? 'preuve' : 'rendue';
  await D(i === 0 ? `*wait 500
BIA: Une preuve.
BIA: On l'a traité de beaucoup de choses, Tano. De braillard, de coureur, de baryton. De preuve, jamais. Il en aurait fait une histoire à table.
Je vous la rendrai, quand ce sera fini.
BIA: Tout le monde dit ça, docteur. C'est imprimé au dos des reçus.
LEI: Je la mettrai chez quelqu'un de sûr. Sous un nom idiot.
Bianca regarde le disque comme on regarde partir un bateau.` : `*wait 500
BIA: Vous perdez votre preuve.
J'en trouverai une autre. Lui, je ne crois pas qu'il ait une autre voix.
LEI: Laissez-moi dix minutes. Je relève le poinçon et la vitesse. Le reste ne nous regarde pas.
*wait 500
BIA: Demain, je la porterai chez le fondeur. Il en fera quelque chose qui ne chante pas. Des casseroles, il aurait aimé.
BIA: Ce soir, je la garde.`);
  await D(`*pts opr_tanochoix 10
*wait 500
Ce graveur, Ceraulo. Vous le connaissez ?
BIA: Maestro Ceraulo ! Le cuivre le jour, la cire la nuit. Il fait des visages pour les morts des bonnes familles. On dirait qu'ils vont vous répondre.
Je voudrais lui parler.
BIA: On l'a enterré hier matin.
Je suis désolé.
BIA: Ne soyez pas bête, docteur. Il reçoit jusqu'à onze heures.${has('rouget') ? `
*wait 400
Il me reste un rouget. Il n'aura servi à rien. J'aurais dû m'en douter à la couleur.
*lose rouget` : ''}`);
  await suivant('N: Palerme, le lendemain matin.');
}
