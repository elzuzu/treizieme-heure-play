'use strict';
/* CHAPITRE 1 — LISBONNE. Le mort du dernier tram. Nuit du 1er au 2 juin 1939 (pleine lune). Chapitre modèle : les autres suivent la même forme. */
CH[0] = {
  titre: 'Le mort du dernier tram', lieu: 'Lisbonne', ville: 'Lisbonne', date: '1er juin 1939, 23 h 57', xy: [232, 640], image: 'cine_00a', debut: 'lis_tram', entree: 'def',
  but: () => G.s.room === 'lis_tram' ? 'Un billet à mon nom, daté de demain. Comment le faire accepter ce soir ?' : F.lis_radio ? 'Descendre vers le dépôt. Leïla m’attend à Paris le 19 juin.' : F.lis_photo ? 'Sortir d\'ici avec la photo.' : 'Trouver ce que Vale a caché au musée, avant les hommes en gris.',
  resume: 'Le professeur Vale, spécialiste des sons anciens, donne rendez-vous à Indy dans un musée fermé. Quand Indy arrive, Vale a disparu. Dans une vitrine que personne n\'avait ouverte depuis un siècle, une photo montre Indy en train d\'ouvrir cette vitrine.',
  garde: ['billet'], acquis: { f: { police: 0, lis_photo: 1 }, inv: ['photo'] },
  async intro() {
    music('mystere');
    await art('cine_00a', `N: Lisbonne, 1er juin 1939. Vingt-trois heures cinquante-sept.
G: Ce matin, un enfant m'a remis un billet de tram. Mon nom était écrit dessus. La date aussi. Celle de demain.
G: Le professeur Vale étudie les sons d'autrefois. Il est distrait, brillant, et il ne paie jamais ses verres.
G: Il n'a jamais été en avance de sa vie. Alors en avance d'un jour...
*plan b
N: Derrière le tram, une voiture grise monte la rue. Elle a oublié d'allumer ses phares.`);
    G.s.inv.push('billet'); await go('lis_tram', 'def');
  },
};

/* ---------- objets ---------- */
I('billet', 'le billet de Vale', { look: () => D(F.lis_valide ? 'Un trou en forme de lune, bien net. Me voilà officiellement en règle avec demain.' : `« Dr Jones. Dernier tram. » La date est celle du 2 juin. Nous sommes encore le premier.
Un croissant de lune est dessiné en pointillé, là où le receveur doit poinçonner.`) });
I('pince', 'la pince du receveur', { look: 'Elle fait un trou en forme de lune. Enfin un métier où l\'on sait ce qu\'on produit.', use: 'Clac. Un confetti en forme de lune. J\'arrête, c\'est amusant et c\'est comme ça que ça commence.' });
I('reveil', 'le réveil de Vale', { look: () => D(F.lis_reveil ? 'Un réveil ouvert. Il s\'est arrêté à minuit moins trois. Je n\'aime pas les réveils qui ont le sens du théâtre.' : `Un gros réveil de voyage. Il fait tic-tac deux fois plus fort qu'un réveil honnête.
Quelque chose bouge à l'intérieur. Le fond se dévisse.`), open: () => F.lis_reveil ? D('Il n\'y a plus que des ressorts, là-dedans.') : D('*sfx mecanisme\nLe fond se dévisse. Pas de dynamite. Une petite clé, collée avec de la cire.\n*set lis_reveil\n*give cle13\n*sfx declic\nEt le tic-tac s\'arrête. Il était là pour couvrir le bruit de la clé. Vale, vous pensez à tout, sauf à prévenir.'), pensee: { open: 'Dévisser le fond, très doucement > Chercher encore dans les ressorts', look: 'Écouter ce réveil trop bruyant' } });
I('cle13', 'la clé numéro 13', 'Une petite clé plate, numéro 13. Une clé de vestiaire. Vale n\'a jamais été superstitieux. Moi, je commence.');
I('crochet', 'le crochet de fer', 'Un crochet de levage, lourd comme un remords. On ne porte pas ça dans une poche de manteau par hasard.');
I('cable', 'le câble de service', 'Huit mètres de câble souple. Les électriciens l\'ont oublié dans le hall. Je le rendrai, disons, plus tard.');
I('grappin', 'le grappin', 'Un crochet, un câble, un nœud de chaise. Dix ans de scoutisme résumés en un objet.');
I('photo', 'la photo impossible', { garde: 1, look: tour('Moi, de dos, devant une vitrine ouverte. Mon chapeau, mon blouson, ma main sur l\'enveloppe. Sauf que la photo était DANS l\'enveloppe.', 'Au dos, un tampon de la Sorbonne et une date : 19 juin. Et dans un coin, un poinçon à sec, grand comme un ongle : un visage sans yeux. Quelqu\'un a photographié l\'avenir. Ou quelqu\'un ment très bien.') });
X('crochet', 'cable', () => D('*lose crochet cable\n*give grappin\n*sfx metal\nUn nœud de chaise, un tour mort. Ça tiendra un sénateur.'));
X('billet', 'pince', () => D('Je pourrais le poinçonner moi-même. Mais le receveur a une tête à compter ses trous.'));

RELIQUE('jeton_tram', 0, 'le jeton du premier tram', 'Un jeton de 1901, année où les tramways de Lisbonne sont devenus électriques. Les mules, dit-on, ont fêté ça.');
RELIQUE('azulejo', 0, 'le carreau rescapé', 'Un azulejo bleu, fendu en deux et recollé. Au dos, une date à la pointe : 1755. Il a survécu au tremblement de terre et à trois ménages.');
COUPURE('journal_lis', 0, 'Le journal du 1er juin 1939', 'À La Havane, le paquebot Saint-Louis attend toujours au large. Ses neuf cents passagers ont fui l\'Allemagne. Aucun port ne veut signer.\nLe Danemark signe avec Berlin un pacte de non-agression. Copenhague se dit rassurée. La Norvège et la Suède ont préféré ne pas l\'être.\nCuriosité : à New York, une machine parle avec une voix fabriquée. Elle répond à tout avec aplomb. Les visiteurs assurent qu\'elle se trompe avec beaucoup de politesse.');

/* ---------- objectifs et indices ---------- */
OBJ(0, 'billet', 'Faire valider un billet de demain', () => 1, () => F.lis_valide, ['Le receveur ne discute pas avec le règlement, mais il est prêt à croire ce qu\'il entend.', 'Pour lui, demain commence aux douze coups de la cathédrale. Elle est en retard. Le tram, lui, a une cloche. Encore faut-il que le receveur soit loin.', 'Dans l\'ordre : dis au receveur qu\'une voiture nous suit sans phares, il sortira noter son numéro. Appuie sur la pédale de la cloche et choisis douze coups. Ramasse la pince sous la grande banquette et rends-la-lui. Donne-lui enfin le billet.']);
OBJ(0, 'arret', 'Descendre au musée', () => F.lis_valide, () => G.s.seen['room:lis_verriere'], ['Le musée n\'est pas un arrêt. Un tram peut quand même s\'arrêter.', 'Il y a un frein, et quelqu\'un qui a envie de se débarrasser de moi.', 'Demande l\'arrêt au receveur, ou tourne toi-même le volant du frein.']);
OBJ(0, 'vestiaire', 'Trouver ce que Vale a laissé au vestiaire', () => G.s.seen['room:lis_verriere'], () => has('crochet') || F.lis_manteau, ['Ce réveil est bien lourd pour un réveil.', 'La clé est cachée dans le réveil.', 'Ouvre le réveil dans la sacoche, puis sers-toi de la clé 13 sur les casiers.']);
OBJ(0, 'tresor', 'Entrer dans la salle du Trésor', () => has('crochet') || F.lis_manteau, () => G.s.seen['room:lis_tresor'], ['Le vestiaire est vide, maintenant. Et de la lumière passe sous une porte.', 'Un musée se visite dans l\'ordre : le hall, la galerie, le Trésor.', 'Ramasse le câble des monteurs, dans le hall. Passe la porte de la galerie, traverse la galerie jusqu\'au bout, à droite, et entre dans la salle du Trésor.']);
OBJ(0, 'cadran', 'Atteindre ce qui se cache derrière le soleil', () => G.s.seen['room:lis_tresor'], () => F.lis_soleil, ['Le disque du soleil est trop haut pour moi. Pas pour un outil.', 'Un crochet dans le manteau de Vale, un câble oublié par les monteurs.', 'Assemble le crochet et le câble, puis lance le grappin sur le disque du soleil.']);
OBJ(0, 'ronde', 'Trouver l\'ordre du cadran', () => F.lis_soleil, () => F.lis_ouvert, ['Les statues de la galerie veillent. Enfin, pas toutes.', 'Celles qui baissent les yeux dorment : il ne faut pas les compter. Le gardien connaît la comptine.', 'De gauche à droite : le soleil, la lune, le coq. Et la dernière répète la première : le soleil.']);
OBJ(0, 'enveloppe', 'Prendre ce que protège la vitrine', () => F.lis_ouvert, () => F.lis_photo, ['La vitrine est posée sur une balance. Ce qu\'on prend d\'un côté, il faut le rendre de l\'autre.', 'Il faut le poids d\'une brique. J\'ai un réveil bien lourd dans la sacoche.', 'Pose le réveil de Vale sur les plateaux de la balance, puis prends l\'enveloppe dans la vitrine. On peut aussi la prendre sans contrepoids, à condition de courir.']);
OBJ(0, 'fuite', 'Quitter le musée par les toits', () => F.lis_photo, () => F.lis_sbire, ['Il est grand, il est fort, et il regarde ses pieds.', 'La corde à linge, la planche ou les poings : chacun son style.', 'Un coup de fouet sur le drap, ou l\'attirer sur la passerelle de planches, ou se battre.']);
OBJ(0, 'radio', 'Écouter la voix des toits', () => F.lis_sbire, () => F.lis_radio, ['Quelqu\'un parle, là-haut, et il vient de dire mon nom.', 'La voix sort de la lucarne éclairée.', 'Approche-toi de la lucarne éclairée et pousse la fenêtre : le poste est derrière.']);
OBJ(0, 'depot', 'Redescendre des toits', () => F.lis_radio, () => false, ['J\'en ai assez entendu. La rue est en bas, et moi en haut.', 'Il y a une échelle, tout au bout des toits.', 'Prends l\'échelle de fer, à droite : elle descend vers le dépôt des tramways.']);

/* ================= LE TRAM ================= */
R('lis_tram', {
  ch: 0, depart: 'sortie', arret: () => F.lis_arret, name: 'Le dernier tram', bg: 'bg_lis_tram', amb: 'tram', music: 'mystere', sc: [768, 535, 1000, 775],
  walk: [[180, 912], [930, 822], [1080, 812], [1440, 775], [1840, 768], [1850, 900], [1790, 1000], [140, 1000]],
  obs: [rond(662, 872, 26, 8), rond(1121, 806, 18, 6)],
  fg: [{ z: 870, p: [[648, 0], [677, 0], [677, 800], [706, 872], [618, 872], [649, 800]] }, { z: 806, p: [[1110, 0], [1134, 0], [1134, 755], [1155, 810], [1088, 810], [1110, 755]] }, { z: 752, p: [[1413, 90], [1435, 90], [1435, 712], [1450, 756], [1397, 756], [1413, 712]] }, { z: 2000, p: [[0, 0], [150, 0], [100, 60], [92, 170], [48, 215], [45, 880], [70, 910], [100, 1000], [104, 1080], [0, 1080]] }, { z: 2000, p: [[1800, 0], [1920, 0], [1920, 1080], [1812, 1080], [1830, 1000], [1868, 945], [1868, 210], [1826, 170]] }],
  entry: { def: [860, 880, 'r'] },
  first: () => F.lis_valide ? null : D(`*face l
*wait 500
La voiture grise est toujours là. Elle garde ses distances, comme un créancier.
*face r`),
  actors: { rec: { c: 'REC', x: 1420, y: 812, flip: true, if: () => !F.lis_regarde, talk: () => parlerReceveur(), look: 'Il regarde sa montre toutes les dix secondes. Soit il est en retard, soit il attend quelque chose.', pensee: 'Discuter horaires avec le receveur > Insister auprès du receveur|Observer le receveur', on: { pince: () => D(`*pose reach
*lose pince
REC: Ma pince ! Dix-neuf ans qu'on travaille ensemble.
*set lis_pince
REC: Vous comprenez, sans elle, je ne suis qu'un homme en casquette.`), billet: () => donnerBillet(), reveil: 'REC: Ah non. Il est à vous, maintenant. Je dors enfin.', '*': 'REC: Je poinçonne les billets, monsieur. Le reste, je le confisque.' } } },
  props: {
    pince: { img: 'it_pince', x: 548, y: 846, h: 46, n: 'la pince sous la banquette', if: () => !F.lis_ramasse, at: [560, 892, 'b'], geste: 'crouch', look: 'Quelque chose brille sous la banquette. Un outil, avec deux mâchoires.', take: () => D('*set lis_ramasse\n*give pince\nUne pince de receveur. Elle a dû rouler jusqu\'ici au dernier virage.'), pensee: 'Ramasser ce qui brille là-dessous|Me pencher pour mieux voir' },
    journal: { img: 'pr_journal', x: 330, y: 700, h: 56, n: 'le journal oublié', if: () => !connait('journal_lis'), at: [380, 905, 'b'], look: 'Le journal du jour. Enfin, d\'hier, dans trois minutes.', take: async () => { await trouve('journal_lis'); await D('Le monde va mal, mais il va mal en bon portugais. Je garde la page.'); }, pensee: 'Ramasser le journal du jour|Lire les gros titres d\'ici' },
  },
  hs: {
    voiture: { n: 'la vitre du milieu', r: [470, 70, 170, 400], at: [560, 890, 'b'], look: () => D(F.lis_regarde ? 'Le receveur est penché dehors, le carnet à la main. La voiture grise ralentit. Lui, il écrit quand même.' : `Je me penche. Une voiture grise nous suit, sans phares. Quatre silhouettes. Personne ne parle, à l'intérieur.
Dans cette ville, il y a deux sortes de gens qui roulent la nuit sans lumière. Je n'ai pas de rendez-vous avec les deux.`), pensee: 'Regarder qui nous suit > Vérifier que la voiture est toujours là' },
    lanterne: { n: 'le réverbère', r: [150, 160, 165, 215], look: tour('Il défile, avec sa petite lumière jaune. À cette vitesse, un piéton nous doublerait. Un piéton âgé.', 'Dix mètres, un réverbère. Dix mètres, un réverbère. Je comprends qu\'on devienne poète, ou receveur.') },
    balcon: { n: 'le balcon', r: [288, 215, 105, 210], look: 'Si près qu\'on pourrait arroser les géraniums. Quelqu\'un l\'a sûrement fait, un soir de fête.' },
    chateau: { n: 'le château', r: [815, 290, 205, 140], look: tour('Le château Saint-Georges. Phéniciens, Romains, Maures, Portugais : tout le monde a trouvé que c\'était une bonne idée d\'habiter en haut.', 'J\'y ai fouillé en 1931. J\'ai trouvé un puits, une amphore, et le chien du directeur. Le chien m\'avait trouvé d\'abord.') },
    banquette: { n: 'la grande banquette', r: [90, 495, 780, 215], look: 'Bois verni, pieds de fonte. Conçue par quelqu\'un qui n\'avait jamais été assis.', use: tour('*pose assis\n*wait 1200\n*pose\nJe m\'assois. Je me relève. Mon dos vient de me rappeler son âge.', 'Une fois suffisait.'), at: [420, 890, 'r'], geste: 0, pensee: 'M\'asseoir une seconde > Retenter la banquette|Regarder la grande banquette' },
    petite: { n: 'la petite banquette', r: [1065, 520, 385, 130], at: [1290, 818, 'b'], look: 'Il y a une fente entre le siège et le dossier. Les fentes de banquette sont les tombeaux les moins pillés du monde.', take: async () => { if (await trouve('jeton_tram')) await D('*pose reach\nDes miettes, un bouton... et un jeton de 1901. Première année du tramway électrique.\nÇa, c\'est de l\'archéologie. Petite, mais propre.'); else await D('Il ne reste que les miettes.'); }, pensee: { take: 'Glisser la main entre le siège et le dossier > Récupérer les miettes', look: 'Examiner la fente du siège' } },
    plafonnier: { n: 'le plafonnier', r: [1440, 0, 160, 85], look: 'Il baisse chaque fois qu\'on monte. La montagne ou la lumière : il faut choisir.' },
    barre: { n: 'la barre de laiton', p: [[720, 0], [1420, 195], [1420, 225], [700, 20]], look: 'Polie par quarante ans de mains inquiètes.' },
    rue: { n: 'la rue devant nous', r: [1560, 205, 225, 245], look: 'La rue monte si raide que les maisons ont l\'air de s\'accrocher les unes aux autres. Le musée est là-haut, après le deuxième virage.' },
    frein: { n: 'le volant du frein', r: [1608, 438, 135, 145], at: [1790, 792, 'l'], look: 'Le frein à main. Un volant de bronze, et entre lui et le bas de la colline, toute la confiance du monde.', use: () => descendre('frein'), pensee: { use: 'Tourner le frein moi-même', look: 'Regarder ce qui nous retient de redescendre' } },
    manette: { n: 'la manette de vitesse', r: [1755, 420, 85, 330], at: [1740, 800, 'r'], look: 'Deux positions : lent, et très lent.', use: () => D(F.lis_regarde ? 'Deux positions : lent, et très lent.' : 'REC: On ne touche pas ! La dernière fois, nous sommes arrivés à l\'heure. J\'ai dû écrire un rapport.') },
    pedale: { n: 'la pédale de la cloche', r: [1660, 640, 75, 92], at: [1650, 806, 'r'], look: 'La cloche du tram. On appuie du pied, et tout le quartier sait que vous existez. Elle a un son grave, presque digne.', use: () => sonner(), geste: 'crouch', pensee: 'Appuyer sur la pédale de la cloche|Regarder la pédale' },
    arriere: { n: 'la plate-forme arrière', if: () => F.lis_regarde, r: [0, 230, 110, 650], at: [200, 930, 'l'], look: 'Il est dehors, porte fermée, avec le vent et les roues. Il n\'entendrait pas un orchestre. Une cloche, peut-être. Mais laquelle ?', use: 'Le rappeler maintenant ? Pour une fois que personne ne garde la cloche...', pensee: 'Rappeler le receveur|Regarder ce que fait le receveur' },
    sortie: { n: 'la plate-forme', r: [1840, 330, 80, 420], at: [1800, 850, 'r'], look: 'La plate-forme avant. Le pavé défile. Lentement, mais il est dur.', use: () => descendre('saut'), pensee: 'Sauter en marche|Regarder défiler le pavé' },
  },
});
async function parlerReceveur() {
  await tree('lis_rec', [
    { q: 'Vous avez vu le professeur Vale ?', a: `REC: Le vieux monsieur aux cheveux blancs ? Il est descendu au musée, il y a une heure.
REC: Il m'a demandé l'heure. Je la lui ai donnée. Il a répondu : « Non, la vraie. »
C'est bien lui.
REC: Il m'a laissé un paquet pour vous. Un paquet qui fait tic-tac. Je n'aime pas garder ça, monsieur. J'ai une femme et un syndicat.
*set lis_paquet` },
    { q: 'Je viens chercher le paquet.', if: () => F.lis_paquet && !F.lis_valide, keep: 1, a: () => D(`REC: Avec plaisir ! Votre billet, d'abord. Validé.
${F.lis_pince ? 'REC: J\'ai ma pince. Il ne manque que le bon jour.' : 'REC: Et pour valider, il me faut ma pince. Elle a roulé au virage de la Graça. Quelque part par terre.\nREC: Et moi, par terre, je n\'y vais plus. C\'est écrit dans mon certificat médical.'}`) },
    { q: 'Voici mon billet.', if: () => has('billet') && !F.lis_valide, keep: 1, a: () => donnerBillet() },
    { q: 'Une voiture nous suit, sans phares.', if: () => !F.lis_minuit, do: () => 'end', a: () => D(`*geste REC 5
REC: Sans phares ? Dans MA montée ?
*geste REC 3
REC: C'est interdit par l'article quarante et un ! Je vais noter le numéro.
REC: Je sors sur la plate-forme arrière. Avec ce vent et ces roues, toutes les cloches se ressemblent. Alors écoutez la cathédrale pour moi.${F.lis_douze ? '' : `
REC: Douze coups, c'est demain. Tant qu'ils n'ont pas sonné, c'est encore aujourd'hui. C'est simple.
*set lis_douze`}
REC: Continuez sans moi. Ne touchez à rien. Surtout pas à la cloche.
*geste REC -
*sort REC -190,960
*set lis_regarde
*sfx porte
On devrait toujours m'expliquer précisément ce que je ne dois pas faire.`) },
    { q: 'Pourquoi regardez-vous l\'heure sans arrêt ?', if: () => !F.lis_minuit, a: `REC: Ma montre retarde. Celle du dépôt avance. Alors je me fie aux douze coups de la cathédrale.
REC: Douze coups, c'est demain. Tant qu'ils n'ont pas sonné, c'est encore aujourd'hui. C'est simple.
Et si la cathédrale se trompe ?
REC: Alors tout Lisbonne se trompe avec elle, et personne ne s'en aperçoit.
*set lis_douze` },
    { q: 'Vous n\'avez pas peur, la nuit ?', a: `REC: Des voleurs ? Non. Ils prennent le dernier tram, comme tout le monde. Ils paient, eux.
REC: Des messieurs en gabardine qui posent des questions, oui. Ma sœur a répondu, une fois. Elle a mis huit mois à rentrer.
*wait 400
REC: Je n'ai rien dit.
Et je n'ai rien entendu.` },
    { q: 'Vous pouvez m\'arrêter au musée ?', if: () => F.lis_valide, a: () => descendre('demande') },
    { q: 'Je vous laisse travailler.', end: 1, s: 'Je vous laisse travailler.' },
  ]);
}
async function donnerBillet() {
  if (F.lis_valide) return D('REC: Il est validé. Un trou suffit. Deux, c\'est du vandalisme.');
  if (!F.lis_minuit) { await D(`*pose reach
REC: Voyons... Dr Jones. Dernier tram. C'est bien le dernier tram.
REC: Mais il est daté du 2 juin. Nous sommes le premier.
Dans trois minutes, il sera valable.
REC: Dans trois minutes, nous aurons dépassé le musée. Je suis désolé. Je n'accepte pas l'avenir, monsieur. Personne n'a de monnaie dessus.`); if (!F.lis_douze) await D('REC: Quand la cathédrale sonnera ses douze coups, on en reparlera.\n*set lis_douze'); return; }
  if (!F.lis_pince) return D('REC: Il est minuit passé, il est valable ! Mais sans ma pince, je ne peux rien prouver. Elle a roulé sous une banquette.');
  await D(`*pose reach
${F.lis_treize ? 'REC: Treize coups. Je les ai comptés. C\'est demain, et même un peu plus.' : 'REC: Douze coups. Je les ai comptés. C\'est demain.'}
*sfx declic
REC: Et voilà. Une lune bien nette.
*set lis_valide
*give reveil
REC: Le paquet du vieux monsieur. Prenez, prenez. Il me donne des palpitations.
Un réveil. Il pèse le poids d'une brique.
REC: Si vous le voyez, dites-lui qu'il me doit un café. Et une nuit de sommeil.
*pts lis_valide 10`);
}
/* il revient de la plate-forme arrière, hors de l'écran à gauche, jusqu'à son poste */
async function receveurRentre() {
  const a = ROOMS.lis_tram.actors.rec; if (!presse()) [a.x, a.y] = [-190, 960]; a.parti = 0; F.lis_regarde = 0; sfx('porte');
  if (!presse()) { await planchePrete(a, 'm'); await suit(a, [[-190, 960], [165, 975], ...trajet(165, 975, 1420, 812)]); } [a.x, a.y] = [1420, 812]; a.flip = true;
}
async function sonner() {
  if (F.lis_minuit) return D('J\'ai déjà avancé la nuit de trois minutes. N\'abusons pas.');
  if (!F.lis_regarde) return D(`*sfx cloche
REC: Hé ! C'est moi qui sonne. Vous voulez réveiller le ministère ?
Il me surveille. Il faudrait qu'il regarde ailleurs, et de préférence loin.`);
  const n = await choose(['Un seul coup, discret.', 'Douze coups, bien espacés.', 'Treize coups. Pour voir.']);
  if (n === 0) return D('*sfx cloche\nREC: Une heure ? Déjà ? Non, non, je rêve.\nUn seul coup, ça fait une heure du matin. Il me faut minuit.');
  for (let i = 0; i < (n === 2 ? 13 : 12); i++) { sfx('cloche'); await wait(i < 3 ? 520 : 260); }
  F.lis_minuit = 1; if (n === 2) { F.lis_treize = 1; gagne('lis_treize', 5); }
  await D(n === 2 ? 'REC: Onze... douze... treize ?\nREC: La cathédrale a bu, ce soir.' : 'REC: Dix... onze... douze.');
  await receveurRentre();
  await D(`REC: Minuit ! Vous avez entendu ? Elle sonne tout près, cette nuit.
C'est le vent.
On fabrique ${n === 2 ? 'treize' : 'douze'} coups de cloche, et un homme honnête change de jour. Je me demande si Vale voulait que je comprenne ça.
*pts lis_minuit 10`);
}
async function descendre(m) {
  if (!F.lis_valide) return D(m === 'saut' ? 'Sauter sur du pavé mouillé, dans une pente, devant une voiture grise ? Gardons ça pour quand j\'aurai épuisé les mauvaises idées.' : F.lis_regarde ? 'M\'arrêter maintenant ? Pas sans le paquet de Vale.' : `REC: On ne s'arrête pas ici ! Le musée n'est pas un arrêt.
Et je n'ai pas encore le paquet de Vale.`);
  if (m === 'frein') { gagne('lis_frein', 5); await D('*pose touche\n*wait 300\n*sfx mecanisme\n*shake 10\n*set lis_arret\nREC: Qu\'est-ce que vous faites ?!\nJe descends. Mettez-le dans le rapport.'); }
  else if (m === 'saut') { gagne('lis_saut', 5); await D('REC: Pas en marche ! C\'est l\'article douze !\nJe connais surtout l\'article treize : ne jamais écouter l\'article douze.\n*walk 1822 850 r\n*saute G 2010 930\n*sfx coup'); G.hero.hidden = true; await D('*vers REC 1770 850\n*wait 200'); }
  else await D(`REC: Ce n'est pas un arrêt.
Vous avez dit que ce paquet vous empêchait de dormir. Moi aussi, je peux rester.
REC: ... Arrêt facultatif ! Tout le monde descend !
*sfx mecanisme
*shake 8
*set lis_arret`);
  if (F.lis_arret) ambiance(null);
  await D(`REC: Monsieur Jones ! Le vieux monsieur m'a dit autre chose. « S'il y a un mort au musée, dites à Jones que ce n'est pas moi. »
REC: Je croyais que c'était de l'humour anglais.`);
  await art('cine_00c', `*sfx cloche
G: Un musée fermé, une porte ouverte. Je n'aime pas qu'on me facilite le travail.
G: La voiture grise n'a pas pris le tram. Elle est garée devant, tous feux éteints, comme chez elle.`);
  await go('lis_verriere', 'def');
}

/* ================= LE HALL DU MUSÉE ================= */
R('lis_verriere', {
  ch: 0, name: 'Le hall du musée', bg: 'bg_lis_hall', bgs: ['pr_lis_tel', 'pr_lis_telsans', 'pr_lis_combine', 'pr_lis_manteau', 'pr_lis_casiers_ouvert'], amb: 'nuit', music: 'mystere', sc: [862, 370, 1000, 509],
  walk: [[60, 870], [1860, 870], [1860, 1045], [60, 1045]],
  obs: [pave(380, 858, 512, 893), pave(560, 860, 876, 884), pave(862, 860, 988, 903), pave(1015, 860, 1470, 914), pave(1396, 860, 1540, 888)],
  fg: [],
  entry: { def: [356, 902, 'f'], lis_statues: [1645, 896, 'f'] },
  battants: { escalier: { r: [1555, 450, 181, 402], c: 'g', part: .3, fond: '#33291a' } },
  first: `*walk 520 962 r
*sfx verre
*wait 500
*sfx tir
*pose shock
*wait 750
*sfx tir
*wait 550
Deux coups de feu. Avec le même petit craquement, juste avant.
*pose
À côté, quelqu'un traîne quelque chose de lourd. Puis une porte. Puis plus rien.
VOI: ... schnell. Und vergessen Sie den Hut nicht.
« Vite. Et n'oubliez pas le chapeau. » Ils sont arrivés avant moi.`,
  /* il décroche le téléphone du comptoir : le combiné reste dans sa main tant qu'il garde la pose */
  draw() { if (lisEnLigne()) G.hero.tpose = Math.max(G.hero.tpose || 0, G.time - 1); },
  props: {
    traces: { img: 'pr_lis_traces', x: 1010, y: 992, h: 130, z: 1, ombre: 0 },
    casiers: { get img() { return F.lis_manteau ? 'pr_lis_casiers_ouvert' : 'pr_lis_casiers'; }, x: 718, y: 880, h: 420, n: 'les casiers du vestiaire', at: [786, 925, 'b'], look: () => D(F.lis_manteau ? 'Vingt casiers. Dix-neuf vides, et un sandwich. Je n\'insiste pas.' : 'Un vestiaire à casiers. Le numéro 13 est fermé. Les autres sont vides, sauf le 4, où quelqu\'un a oublié un sandwich en mars.'), open: () => has('cle13') ? ouvrir13() : D('Le 13 est fermé à clé. Je pourrais forcer. Mais ça ferait du bruit, et je ne suis pas seul dans ce musée.'), on: { cle13: () => ouvrir13(), pince: 'Une pince à lunes contre une serrure ? Non.' }, pensee: { open: 'Ouvrir le casier 13 > Vérifier encore le casier 13', look: 'Passer les casiers en revue' } },
    manteau: { img: 'pr_lis_manteau', x: 924, y: 785, h: 251, z: 900, ombre: 0, n: 'le manteau de Vale', if: () => F.lis_manteau, at: [1040, 935, 'l'], look: 'Il est troué dans le dos, et bien rond. Il pend à l\'échelle comme quelqu\'un qui aurait renoncé à monter.', take: 'Je lui laisse sa dignité.', pensee: { look: 'Regarder encore ce trou bien rond', take: 'Emporter le manteau' } },
    tel: { get img() { return lisEnLigne() ? 'pr_lis_telsans' : 'pr_lis_tel'; }, x: 1190, y: 690, h: 34, z: 915, ombre: 0, n: 'le téléphone', at: [1262, 918, 'l'], look: 'Le téléphone du gardien. Un seul numéro au mur : la police. Quelqu\'un l\'a barré, puis réécrit.', use: () => D(F.police ? 'Ils ont déjà mon opinion. Je garde mon nom.' : 'Pas avant de savoir à qui je vais gâcher la nuit.'), pensee: { use: 'Décrocher le téléphone', look: 'Regarder le téléphone du gardien' } },
    combine: { img: 'pr_lis_combine', x: 1220, y: 700, h: 200, z: 919, ombre: 0, if: () => lisEnLigne() },
    cable: { img: 'pr_cable', x: 926, y: 946, h: 72, n: 'le rouleau de câble', if: () => !F.lis_cable, at: [1010, 966, 'l'], geste: 'crouch', look: 'Les électriciens ont laissé leur échelle et un rouleau de câble. La confiance règne.', take: () => D('*pose crouch\n*wait 250\n*set lis_cable\n*give cable\nHuit mètres de câble souple. Un archéologue qui refuse une corde devrait changer de métier.') },
  },
  hs: {
    imposte: { n: 'l\'imposte', r: [180, 170, 330, 155], look: 'Du ciel de nuit, découpé en parts de tarte. Au moins, personne n\'est entré par là.' },
    service: { n: 'la grande porte', r: [90, 175, 485, 700], at: [356, 902, 'b'], look: tour('Ouverte, et pas forcée : la serrure n\'a pas une rayure. Celui qui est entré avait la clé. Ou un ami à l\'intérieur.', 'La rue, le lampadaire, la voiture grise. Le capot fait encore tic, tic. Il refroidit.'), exit: async () => { await D(F.lis_choix ? 'Le tram est reparti. La voiture grise aussi. Moi, je n\'ai pas fini.' : 'Le tram est reparti. La voiture grise, non. Je reste.'); }, son: 0 },
    echelle: { n: 'l\'échelle', r: [872, 206, 104, 692], at: [930, 925, 'b'], look: 'Une échelle contre le mur d\'un musée, la nuit. Il fut un temps où ça aurait inquiété quelqu\'un.', use: 'Le troisième barreau craque déjà. Elle tient debout par habitude. Je ne monte pas, et je ne l\'emmène nulle part.', pensee: { use: 'Grimper, pour voir', look: 'Me demander à qui est cette échelle' } },
    tableau: { n: 'le grand tableau', r: [991, 277, 365, 253], look: 'Une bataille navale. On reconnaît l\'école hollandaise à la fumée, et le restaurateur à la mouette qui louche.' },
    comptoir: { n: 'le comptoir d\'accueil', r: [1022, 669, 440, 240], at: [1200, 935, 'b'], look: tour('Le comptoir des billets. Fermé depuis dix-sept heures. Entrée libre le dimanche, et cette nuit pour les hommes en gris.', 'Le registre des visiteurs. Dernière signature : A. Vale. L\'heure est écrite, puis barrée. Il a corrigé son arrivée comme une copie.'), pensee: 'Lire le registre des visiteurs' },
    lampeverte: { n: 'la lampe du gardien', r: [1306, 580, 78, 100], at: [1330, 935, 'b'], look: 'L\'abat-jour est tiède. Quelqu\'un lisait ici, il y a dix minutes.', use: 'Allumer ? Autant leur envoyer un faire-part.', pensee: { use: 'Allumer la lampe', look: 'Toucher l\'abat-jour' } },
    buste: { n: 'le buste', r: [1398, 478, 134, 180], at: [1465, 925, 'b'], look: tour('Un empereur. Le nez est refait. Les empereurs perdent toujours le nez en premier, et l\'empire juste après.', 'Copie du dix-neuvième siècle, mais bonne copie. L\'étiquette dit « Auguste ». Le sculpteur, lui, dit « mon beau-frère ».'), push: 'S\'il tombe, il réveille tout le quartier. Et l\'assurance.', pensee: { push: 'Le pousser, juste pour voir s\'il tient', look: 'Dater ce nez refait' } },
    taches: { n: 'les traces au sol', p: [[380, 895], [560, 930], [900, 945], [1420, 935], [1600, 890], [1650, 900], [1560, 960], [1150, 985], [700, 978], [400, 930]], at: [1240, 990, 'b'], near: 1, look: tour('Deux longues rayures sur le marbre, de la galerie jusqu\'à la rue. Des talons. On a traîné un homme par ici, et il ne s\'est pas débattu.', 'Un homme qu\'on traîne perd toujours quelque chose. Un bouton, une chaussure... Là, rien. Quelqu\'un a balayé derrière lui.'), pensee: 'Lire les traces sur le marbre > Relire les traces' },
    escalier: { n: 'la porte de la galerie', r: [1487, 330, 317, 530], at: [1645, 896, 'b'], exit: 'lis_statues', son: 'porte', look: 'De la lumière, derrière l\'imposte. Un musée fermé qui oublie d\'éteindre, ça n\'existe pas.', pensee: 'Entrer dans la galerie des Veilleuses|Regarder la lumière sous la porte' },
  },
});
const lisEnLigne = () => F.lis_ligne && G.hero.pose === 'chapeau';
const ouvrir13 = async () => {
  if (F.lis_manteau) return D('Le 13 est vide. Le 4 a toujours son sandwich.');
  await D(`*walk 664 905 b
*pose mur_bas
*wait 350
*sfx verrou
*lose cle13 -
*wait 250
*sfx porte`); F.lis_manteau = 1;
  /* il sort le manteau, le tient par le col, et le pend à un barreau de l'échelle */
  const m = ROOMS.lis_verriere.props.manteau, h = G.hero; if (!presse()) { const dx0 = [0, 0]; m.suit = () => [h.x + dx0[0], h.y - 8]; anime('manteau', { a: 0 }, 1); h.pose = null; h.dir = 'b'; await wait(300); m.fx = null; h.dir = 'r'; const t0 = G.time; while (!presse() && G.time < t0 + .25) { dx0[0] = 46 * (G.time - t0) / .25; await wait(16); } dx0[0] = 46; await D('*walk 986 918 r'); h.dir = 'b'; dx0[0] = -34; h.pose = geste1('mur_haut'); await wait(200); const [x, y] = m.suit(); m.suit = null; m.fx = null; anime('manteau', { dx: x - m.x, dy: y - m.y }, 1); await anime('manteau', { dx: 0, dy: 0 }, 480); m.fx = null; }
  await D(`*wait 150
*walk 1040 935 l
*gros 930 680 1.75
Le manteau de Vale. Je reconnais les coudes : il corrigeait ses copies avec.
Il est troué dans le dos. Une balle ?
*wait 300
Non. Pas de sang, pas de poudre. Une brûlure parfaitement ronde, comme faite avec une pièce chauffée.
On a voulu que ce manteau ait l'air du manteau d'un mort.
*large
*pose touche
*wait 300
Et dans la poche... un crochet de fer, avec un mot. « Le soleil se décroche. »
*give crochet
*pts lis_manteau 10`);
};

/* ================= LA GALERIE DES VEILLEUSES ================= */
const VEILLEUSE = (n, x, w, look, o = {}) => ({ n, r: [x, 255, w, 540], at: [x + w / 2, 850, 'b'], look, near: 1, ...o });
R('lis_statues', {
  ch: 0, name: 'La galerie des Veilleuses', bg: 'bg_lis_statues', amb: 'nuit', music: 'mystere', sc: [800, 322, 1000, 520],
  walk: [[70, 818], [2470, 818], [2520, 760], [2830, 760], [2800, 860], [2690, 1000], [2650, 1050], [140, 1050], [115, 990], [40, 870]],
  obs: [pave(1300, 805, 1490, 826)],
  fg: [],
  entry: { def: [230, 850, 'r'], lis_verriere: [230, 850, 'r'], lis_tresor: [2600, 830, 'l'] },
  battants: { porte: { r: [80, 436, 176, 354], c: 'g', part: .24, fond: '#141d18' } },
  actors: { gar: { c: 'GAR', img: 'pj_gardien_assis', x: 1232, y: 880, flip: true, fixe: 1, parle: [1], manies: [2], at: [1010, 905, 'r'], talk: () => parlerGardien(), look: 'Le gardien de nuit. Une bosse, un bandage fait avec son écharpe, et le regard d\'un homme qui a vu passer son propre musée.', pensee: 'Aider le gardien blessé > Reparler au gardien|Regarder sa blessure', on: { reveil: 'GAR: Un réveil... Le professeur en avait un aussi. Il a dit : « Tant qu\'il fait tic-tac, ils croiront qu\'il est important. »', photo: 'GAR: Mais... c\'est vous. C\'est cette nuit. Qui a pris cette photo ? Il n\'y avait personne.', billet: 'GAR: Le dernier tram ? Il est passé il y a longtemps. Non ? Ah. Ma tête.', '*': 'GAR: Gardez, monsieur. J\'ai déjà assez de mal à porter ma tête.' } } },
  props: { valise: { img: 'pr_lis_valise', x: 306, y: 812, h: 86, n: 'la valise', at: [390, 850, 'l'], look: () => D(F.police ? '« H. KESSLER. » Écrit bien droit. Même son étiquette se tient au garde-à-vous.' : 'Une valise, poussée derrière la porte. Le musée étiquette tout. Celle-là, il ne l\'a pas étiquetée lui-même.'), take: 'Elle est fermée à clé, elle est lourde, et j\'ai un train à prendre. Trois raisons de la laisser.', pensee: { look: 'Lire l\'étiquette de la valise', take: 'Emporter la valise' } },
    uniforme: { img: 'pr_uniforme', x: 1600, y: 905, h: 74, n: 'l\'uniforme gris', at: [1600, 945, 'b'], near: 1, look: tour('Un uniforme gris, jeté en boule. Neuf. Les plis du magasin y sont encore. Un vrai soldat n\'a jamais de plis neufs.', 'On a décousu les insignes avant de l\'abandonner. Soit ils ont honte, soit ils ont l\'habitude.'), take: () => D('*sfx papier\nDans la poche : une facture d\'un costumier de Paris. « Location, douze jours, trois uniformes, deux chapeaux. »\nDes acteurs ? Non. Des gens qui veulent qu\'on se souvienne d\'uniformes.\n*set lis_facture\n*pts lis_facture 5'), pensee: { take: 'Fouiller les poches de l\'uniforme > Refouiller les poches', look: 'Examiner ce tas de drap gris' } } },
  hs: {
    v1: VEILLEUSE('la première Veilleuse', 442, 145, () => D('Elle regarde droit vers la suivante, les yeux grands ouverts.\nSur le socle, un soleil gravé.\n*set lis_v1')),
    v2: VEILLEUSE('la deuxième Veilleuse', 715, 145, () => D('Celle-ci baisse la tête. Paupières closes. Elle dort debout, comme les étudiants du premier rang.\nSur le socle, une vague.\n*set lis_v2')),
    v3: VEILLEUSE('la troisième Veilleuse', 992, 165, () => D('Elle guette vers la droite. Bien réveillée.\nSur le socle, une lune.\n*set lis_v3')),
    socle: { n: 'le socle vide', r: [1310, 612, 175, 200], at: [1400, 862, 'b'], near: 1, look: tour('Un socle sans statue. L\'inscription dit : « Celle qui écoute ». Elle manque depuis 1839, et personne n\'a réclamé.', 'La pierre est usée au centre. On s\'est agenouillé ici, longtemps, l\'oreille contre le marbre.', '*pose mur_bas\n*wait 500\nJe colle l\'oreille. Rien. Une sorte de rien très attentif.'), use: 'Monter dessus ? J\'ai déjà joué la statue, à Tanis. Je ne tiens pas la pose.' },
    v4: VEILLEUSE('la quatrième Veilleuse', 1665, 145, () => D('Bras croisés, regard vers la gauche. Elle attend quelqu\'un qui a une bonne excuse.\nSur le socle, un coq.\n*set lis_v4')),
    v5: VEILLEUSE('la cinquième Veilleuse', 1945, 160, () => D('Tête penchée, yeux fermés. Elle fait la révérence en dormant. C\'est du métier.\nSur le socle, une étoile.\n*set lis_v5')),
    v6: VEILLEUSE('la dernière Veilleuse', 2240, 130, () => D('Elle regarde droit devant, éveillée. Mais son socle est usé : le signe a disparu.\nSous mes doigts, il reste une phrase. « La dernière répète la première. »\n*set lis_v6')),
    comptine: { n: 'la plinthe gravée', r: [1500, 640, 160, 150], at: [1580, 850, 'b'], near: 1, look: () => D('Une comptine, gravée par le sculpteur :\n« Quatre veillent, deux sommeillent.\nLa nuit se lit comme on la marche,\nde la porte jusqu\'à l\'arche. »\n*set lis_comptine\nUne ronde de nuit. On ne compte que celles qui veillent.'), pensee: 'Déchiffrer la plinthe > Relire la comptine' },
    lune2: { n: 'la lune à la fenêtre', r: [1430, 30, 115, 125], look: 'Elle est passée derrière les arbres, puis elle est revenue. Comme les hommes de la voiture grise, j\'imagine.' },
    f1: { n: 'la haute fenêtre', r: [640, 0, 285, 460], look: 'Des barreaux solides. Ce musée craint les voleurs de l\'extérieur. C\'est une erreur de débutant.' },
    rayons: { n: 'les rayons de lune', p: [[1250, 478], [1575, 478], [1585, 606], [1216, 606]], look: 'La lumière tombe de biais, et elle s\'arrête aux épaules. Pour voir leurs yeux, il faut s\'approcher de chacune. Le sculpteur y tenait.' },
    damier: { n: 'le damier du sol', r: [1700, 900, 620, 130], look: tour('Noir, blanc, noir, blanc. J\'ai connu un sol comme ça, en Crète. Il fallait sauter les noirs.', 'Je marche sur un carreau noir. Rien ne s\'écroule. Je suis presque déçu.') },
    lampe: { n: 'la lampe', r: [140, 105, 125, 145], look: 'La seule lampe allumée de la galerie. Un musée la nuit, c\'est comme une bibliothèque : on éclaire surtout la sortie.' },
    porte: { n: 'la porte du hall', r: [70, 335, 195, 455], at: [200, 835, 'b'], exit: 'lis_verriere', son: 'porte', pensee: 'Retourner dans le hall' },
    arche: { n: 'la salle du Trésor', p: [[2500, 700], [2500, 300], [2600, 200], [2760, 200], [2840, 320], [2840, 780], [2500, 780]], at: [2660, 800, 'r'], exit: 'lis_tresor', look: 'La rotonde du Trésor. Tout brille, là-dedans. C\'est rarement bon signe.', pensee: 'Entrer dans la salle du Trésor|Regarder ce qui brille' },
  },
});
async function parlerGardien() {
  if (!F.lis_gardien) { F.lis_gardien = 1; await D(`*pose crouch
Doucement. Ne vous levez pas trop vite.
GAR: Je suis debout. C'est le musée qui penche.
GAR: Des hommes en gris. Quatre. Ils ont emporté le corps du professeur. Sous un drap. Je n'ai vu que ses cheveux.
Vous l'avez vu mort ?
GAR: J'ai vu un drap. Et j'ai entendu un coup de feu.
Un coup de feu. Pas de trou de balle, pas de sang, pas d'odeur de poudre. Vous l'avez entendu d'où ?
GAR: De partout. C'est bizarre, maintenant que vous le dites. Comme à l'opéra.`); }
  await tree('lis_gar', [
    { q: 'Que cherchait le professeur, ici ?', a: `GAR: La vitrine du Trésor. Elle est vide depuis toujours. Il restait devant des heures.
GAR: Il disait : « Elle n'est pas vide. Elle attend. »
GAR: Il parlait aussi au socle, là. Celui qui n'a pas de statue. Il lui demandait pardon.` },
    { q: 'Parlez-moi des Veilleuses.', a: `GAR: Six dames de marbre et une place vide. Je fais ma ronde avec elles depuis vingt-deux ans.
GAR: On apprend la comptine aux nouveaux gardiens. « Quatre veillent, deux sommeillent. » Ça veut dire : ne compte pas celles qui dorment.
GAR: Mon prédécesseur en comptait sept. Il a pris sa retraite tôt.
*set lis_comptine` },
    { q: 'Leur chef, à quoi ressemblait-il ?', a: `GAR: Grand, très pâle, un long manteau de cuir. En juin !
GAR: Poli. Il s'est excusé avant de me frapper. Et il regardait sa montre. Une montre sans aiguilles.
Sans aiguilles ?
GAR: Je lui ai demandé l'heure. Il a dit : « Celle que je veux. »` },
    { q: 'Ce coup de feu, vous en êtes sûr ?', if: () => F.lis_facture || F.lis_manteau, a: `GAR: Sûr, sûr... Il y avait un petit bruit avant. Comme une aiguille qu'on pose sur un disque.
Un phonographe.
GAR: On m'a assommé avec un coup de feu enregistré ?
Non. On vous a assommé avec une matraque. Le disque, c'était pour vos souvenirs.
*pts lis_phono 5` },
    { q: 'Je m\'occupe d\'eux. Que voulez-vous que je fasse ?', if: () => !F.lis_choix, a: () => choixPolice(), do: () => F.police ? 'end' : null },
    { q: 'Reposez-vous.', end: 1 },
  ]);
}
async function choixPolice() {
  await D(`GAR: Il y a le téléphone, dans ma loge. Ils sont partis vers la gare, je les ai entendus. Prévenez la police, monsieur. Ou alors ils reviendront.
La police politique de ce pays commence toujours par interroger celui qui téléphone. Mais si personne n'appelle, ces hommes traversent la ville tranquillement.`);
  const i = await choose(['Appeler la police, et leur mettre les gabardines aux trousses.', 'Ne prévenir personne, et suivre leur piste moi-même.']); F.lis_choix = 1; F.police = i === 0 ? 1 : 0;
  if (i === 0) {
    await ditPlan(0,5);
    await D('*walk 210 838 b\n*sfx porte'); await go('lis_verriere', 'lis_statues');
    await D('*walk 1262 918 l\n*pose touche\n*wait 450'); F.lis_ligne = 1;
    await D(`*pose chapeau
*gros 1240 620 1.5
*sfx radio
TEL: Votre nom ?
Un citoyen qui dort mal. Quatre hommes en gris, gare du Rossio, avec un corps qui n'en est pas un.
TEL: Votre NOM ?
*sfx declic
*pose touche
*wait 250
*pose
*large
Dans une demi-heure, deux agents fouilleront leurs bagages. Dans une heure, ils me chercheront, moi.
*walk 1645 896 b`); F.lis_ligne = 0; await go('lis_statues', 'lis_verriere');
    await D(`GAR: Ils ont oublié une valise en partant ! Là, derrière la porte. Il y a un nom dessus. KESSLER.
*walk 392 850 l
*pose crouch
*wait 300
Je connais ce nom. Il achète des antiquités pour des gens qui n'aiment que les leurs.`);
  } else await D(`Je préfère qu'ils se croient seuls.
GAR: Alors prenez ceci. Je l'ai arraché à sa manche, au grand pâle.
*recoit bouton GAR
Un bouton de cuir, et un fil avec une étiquette de tailleur. « H. Kessler. »
Kessler. Il achète des antiquités pour des gens qui n'aiment que les leurs.
GAR: Vous le connaissez ?
Il m'a proposé un poste, un jour. J'ai répondu avec une chaise.`);
}

/* ================= LA SALLE DU TRÉSOR ================= */
R('lis_tresor', {
  ch: 0, name: 'La salle du Trésor', bg: 'bg_lis_tresor', amb: 'nuit', music: 'mystere', sc: [768, 349, 1045, 717],
  walk: [[160, 806], [430, 778], [740, 768], [1200, 768], [1430, 778], [1810, 822], [1880, 870], [1850, 960], [1800, 1045], [110, 1045], [30, 900], [90, 815]],
  obs: [[[745, 750], [1195, 750], [1115, 822], [975, 832], [830, 822]]],
  fg: [{ z: 2000, p: [[0, 0], [130, 0], [100, 60], [60, 110], [55, 190], [20, 290], [8, 480], [8, 820], [20, 940], [55, 1000], [60, 1040], [100, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 880], [1898, 960], [1868, 990], [1862, 1040], [1822, 1080], [1920, 1080]] }],
  entry: { def: [330, 850, 'r'], lis_statues: [330, 850, 'r'] },
  draw(c) {
    if (!F.lis_etiquette || F.lis_choix || F.lis_ouvert) return;
    // Sous la charnière, dans le gros plan du cadran.
    c.save(); c.translate(1079, 311); c.rotate(.19);
    c.strokeStyle='#b99b68'; c.lineWidth=2;
    c.beginPath(); c.moveTo(-19,-31); c.quadraticCurveTo(-30,15,7,0); c.stroke();
    c.fillStyle='#ead6a2'; c.fillRect(1,-13,139,29);
    c.strokeStyle='#906a48'; c.setLineDash([3,2]); c.strokeRect(4,-10,133,23);
    c.fillStyle='#38261c'; c.font='bold 17px Georgia'; c.textAlign='center'; c.fillText('H. KESSLER',70,8); c.restore();
  },
  first: `Une vitrine vide, montée sur une balance. Des disques de bronze au mur.
Quelqu'un a construit une pièce entière pour protéger du vide. Ou pour nous le faire croire.`,
  props: {
    dessous: { img: 'pr_lis_cadran', x: 960, y: 410, h: 260, z: 1, ombre: 0, if: () => !F.lis_soleil },
    disque: { img: 'pr_lis_disque', x: 960, y: 410, h: 260, z: 3, ombre: 0, get part() { return F.lis_soleil ? .12 : 1; } },
    vitre: { img: 'pr_lis_vitre', x: 751, y: 636, h: 296, z: 860, ombre: 0, if: () => F.lis_ouvert },
    fenouverte: { img: 'pr_lis_fenouverte', x: 1630, y: 620, h: 430, z: 3, ombre: 0, if: () => F.lis_evasion },
    enveloppe: { img: 'pr_lis_enveloppe', x: 1002, y: 586, h: 52, z: 4, ombre: 0, if: () => F.lis_ouvert && !F.lis_photo },
    poids: { img: 'it_reveil', x: 823, y: 724, h: 36, z: 4, ombre: 0, if: () => F.lis_poids },
    grille: { img: 'pr_lis_grille', x: 220, y: 742, h: 600, z: 2, ombre: 0, clip: [[150, 742], [150, 300], [165, 240], [198, 196], [236, 206], [270, 262], [291, 330], [291, 742]], if: () => F.lis_alarme },
    cadran: { img: 'pr_lis_cadran', x: 960, y: 410, h: 260, z: 2, ombre: 0, n: 'le cadran caché', if: () => F.lis_soleil, at: [846, 868, 'b'], look: 'Quatre tambours de bronze. Soleil, lune, coq, étoile, vague. On dirait une machine à sous pour astrologues.', use: () => ouvrirCadran(), pensee: 'Tourner les tambours du cadran|Regarder les signes du cadran' },
  },
  hs: {
    soleil: { n: 'le disque du soleil', geste: 0, if: () => !F.lis_soleil, r: [838, 160, 245, 190], at: [700, 868, 'b'], look: tour('Le soleil. Les autres disques sont cloués. Celui-ci a une charnière sur le côté, et un anneau tout en haut.', 'L\'anneau est à trois mètres du sol. « Le soleil se décroche. » Encore faut-il l\'atteindre.'), use: 'Trop haut. Et si je grimpe sur la vitrine, je descends avec.', on: { grappin: () => D(`*walk 640 872 r
*gros 800 420 1.45
*grappin 960 166
Accroché du premier coup. Je préviens tout de suite les étudiants : ça n'arrive jamais.
*pose tire
*sfx mecanisme
*shake 6
*pivote disque .12 1100
*set lis_soleil
*corde -
*gros 960 300 1.6
Le soleil pivote. Derrière, un cadran à quatre tambours.
${F.lis_choix ? '' : `*set lis_etiquette
*gros 1100 320 2.4 550
Un morceau de doublure, pris dans la charnière. L'étiquette du tailleur est encore dessus. « H. Kessler. »
Kessler. Il achète des antiquités pour des gens qui n'aiment que les leurs.`}
*large
*lose grappin -
*pts lis_soleil 10`), fouet: 'Trop haut, et le cuir glisse sur le bronze. Il me faudrait un crochet.', cable: 'Un câble sans crochet, c\'est une ficelle prétentieuse.', crochet: 'Lancé tout seul, le crochet va traverser la vitrine. Il lui faut une corde.' }, pensee: 'Atteindre l\'anneau du soleil|Examiner le disque du soleil' },
    lion: { n: 'le disque du lion', r: [495, 192, 220, 260], look: 'Un lion passant. Bronze espagnol, dix-septième. Il a l\'air de quelqu\'un qui a perdu ses clés.' },
    pegase: { n: 'le disque du cheval ailé', r: [1205, 188, 225, 262], look: 'Pégase. Les chevaux qui volent, ça finit toujours mal pour le cavalier. J\'en parle à mes assurances.' },
    disque4: { n: 'le disque du fond', r: [1855, 140, 65, 320], look: 'On n\'en voit que la moitié. Un personnage tient une coupe. Un vainqueur, ou un serveur.' },
    vitrine: { n: 'la vitrine', r: [752, 345, 428, 262], get at() { return F.lis_ouvert ? [846, 868, 'r'] : [1122, 868, 'l']; }, look: () => D(F.lis_photo ? 'Vide, cette fois pour de vrai.' : F.lis_ouvert ? 'Ouverte ! Une enveloppe est sortie du socle. Avec mon nom dessus. Bien sûr.' : 'Un coussin, du verre, et rien. Mais ce rien est posé sur une balance. On ne pèse pas le vide pour le plaisir.'), use: () => prendreEnveloppe(), on: { fouet: 'Casser la vitrine ? Belle idée. Elle a trois siècles et moi, une réputation.' }, pensee: 'Prendre ce que la vitrine protège|Regarder dans la vitrine' },
    plateau: { n: 'les plateaux de la balance', r: [765, 612, 415, 122], at: [1130, 850, 'b'], look: tour('La vitrine repose sur un fléau. Si on enlève quelque chose, le plateau remonte. Et je parie que le plafond, ou une grille, descend.', 'J\'ai déjà rencontré ce système. La dernière fois, j\'avais mal estimé le sable.'), use: () => D(has('reveil') ? 'Il faut un poids. Quelque chose de lourd, que je ne regretterai pas.' : 'Tout est en équilibre. N\'y touchons plus.'), on: { reveil: () => { if (F.lis_poids) return; if (!F.lis_reveil) return D('*pose pense\nIl a le bon poids. Mais quelque chose bouge à l\'intérieur, et je n\'abandonne pas un réveil qui a encore un secret. Je l\'ouvre d\'abord.'); return D(`*walk 740 866 r
*pose_la reveil 823 724 13
*sfx metal
*lose reveil -
*set lis_poids
*enleve reveil
Je pose le réveil sur le plateau. Une brique qui donne l'heure : Vale ne laissait rien au hasard.
Le fléau descend d'un cheveu et s'arrête. Cette fois, je n'ai pas lésiné.
*pts lis_poids 10`); }, crochet: 'Trop léger d\'un rien. Je connais ce genre de rien.', '*': 'Pas assez lourd. Il faudrait le poids d\'une brique.' }, pensee: 'Toucher aux plateaux|Étudier la balance' },
    rayon: { n: 'le rayon de lune', p: [[1180, 560], [1590, 210], [1590, 330], [1190, 690]], look: 'La lune éclaire juste la vitrine. À minuit pile, un 1er juin. L\'architecte devait être insupportable en société.' },
    fenetre: { n: 'la fenêtre', r: [1600, 40, 235, 545], at: [1690, 850, 'b'], look: () => D(F.lis_photo ? 'Les toits. C\'est par là.' : 'Elle donne sur les toits d\'Alfama. Le loquet est simple. Bon à savoir : j\'ai rarement quitté un musée par la porte.'), use: () => F.lis_photo ? fuir() : D('Pas encore. Je n\'ai pas fini d\'abîmer cette pièce.'), pensee: { use: 'Sortir par la fenêtre', look: 'Repérer une sortie de secours' } },
    pilastre: { n: 'le pilastre', r: [425, 95, 75, 660], look: 'Du faux marbre peint. Très bien fait. Dans cette histoire, même les murs mentent.' },
    dalles: { n: 'le sol', r: [560, 880, 330, 120], look: 'Pas une dalle ne bouge. Je les ai toutes essayées. Oui, c\'est devenu une manie.' },
    arche: { n: 'la galerie', p: [[140, 760], [140, 260], [220, 180], [300, 260], [300, 750]], at: [250, 830, 'l'], exit: () => { if (F.lis_alarme) return D('*sfx grille\nLa grille est descendue jusqu\'au sol. Les bottes sont de l\'autre côté, et elles s\'énervent.').then(() => null); if (F.lis_photo) return D('*sfx step\nDes bottes, dans la galerie. Beaucoup de bottes. Pas par là.').then(() => null); return 'lis_statues'; }, pensee: 'Retourner à la galerie des Veilleuses' },
  },
});
async function ouvrirCadran() {
  if (F.lis_ouvert) return D('Le cadran a dit ce qu\'il avait à dire.');
  if (!F.lis_v1 && !F.lis_comptine) await D('Quatre tambours, cinq signes. Six cent vingt-cinq combinaisons. Les statues de la galerie portaient des signes, elles aussi.');
  const S = ['etoile', 'soleil', 'vague', 'lune', 'coq'], ok = await essai('roues', { titre: 'La ronde de nuit', aide: 'Quatre signes, dans l\'ordre de la ronde. Faites tourner les tambours, puis essayez.', roues: [S, S, S, S], cible: ['soleil', 'lune', 'coq', 'soleil'], depart: [0, 2, 0, 4], non: 'Le cadran revient en arrière. Une des dames dormait.' });
  if (!ok) return; gagne('lis_cadran', 15); await D('*sfx mecanisme\nSoleil, lune, coq, soleil. Une nuit complète.\n*walk 846 868 r\n*gros 980 520 1.7\n*fond enveloppe 0 1\n*bouge enveloppe 0 34 1\n*bouge vitre 136 0 1\n*pivote vitre .04 1\n*set lis_ouvert\n*sfx declic'); anime('vitre', { dx: 0, sx: 1 }, 700); await D('*wait 450\n*fond enveloppe 1 200\n*bouge enveloppe 0 0 700\nLe socle de la vitrine s\'ouvre. Une enveloppe monte sur le coussin, toute seule, comme un plat sous cloche.\n*large');
}
async function prendreEnveloppe() {
  if (F.lis_photo) return D('Je n\'ai plus rien à y prendre. C\'est réciproque.'); if (!F.lis_ouvert) return D('Il n\'y a rien à prendre. Pas encore.');
  if (!F.lis_poids) { const i = await choose(['Tant pis pour la balance. Je prends l\'enveloppe, et je cours.', 'Attendre : il manque un contrepoids.']); if (i === 1) return D('Le fléau tremble déjà. Il faut un poids sur le plateau, et quelque chose de lourd.'); }
  await D(`*pose touche
*wait 450
*set lis_photo
*sfx papier
*give photo
L'enveloppe porte mon nom. Dedans, une photographie.
*pose shock
C'est moi. De dos, la main sur la vitrine ouverte. Le chapeau, le blouson, l'enveloppe.
*pose
Cette photo a été prise ce soir. Et elle m'attendait dans un meuble fermé depuis cent ans.
Je déteste déjà ce voyage.`);
  if (F.lis_poids) await D('*wait 300\nEt le plafond reste où il est. J\'ai fait des progrès.\n*sfx step\nDes pas, dans la galerie. Ils sont revenus. La fenêtre, vite.');
  else { await D('*bouge grille 0 -600 1\n*set lis_alarme\n*bouge grille 0 0 450\n*sfx eboulis\n*shake 24\n*poussiere 220 745\nLe fléau remonte. La grille descend. J\'aurais dû mieux estimer le poids. Encore.\n*sfx sirene\nLa fenêtre !'); }
}
async function fuir() { await D(`*walk 1671 850 b\n*pose mur_haut\n*wait 350\n*sfx verrou\n*set lis_evasion\n*wait 200\nVOI: Der Hut! Er ist da!\n${F.lis_treize ? 'Treize coups, et voilà le treizième invité.\n' : ''}Je reconnais l'accent. Je leur laisse la porte.`); if (!presse()) { await grimpe(1671, 700, 700); G.hero.y = 592; G.hero.pose = 'mur_bas'; await wait(420); } await go('lis_toits'); }

/* ================= LES TOITS ================= */
R('lis_toits', {
  ch: 0, name: 'Les toits d\'Alfama', bg: 'bg_lis_toits', amb: 'toits', music: () => F.lis_sbire ? 'mystere' : 'poursuite', sc: [805, 415, 1000, 570],
  walk: [[130, 925], [700, 830], [1040, 818], [1170, 814], [2080, 858], [2210, 884], [2430, 884], [2590, 968], [2730, 968], [2725, 1048], [200, 1048], [190, 985]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [160, 0], [110, 70], [76, 170], [70, 815], [105, 850], [105, 925], [178, 935], [182, 1080], [0, 1080]] }, { z: 2000, p: [[2750, 0], [2851, 0], [2851, 1080], [2738, 1080], [2738, 960], [2792, 910], [2796, 160], [2770, 60]] }],
  entry: { def: [1560, 900, 'l'] },
  async first() {
    await D('*wait 300\nLisbonne, de nuit, vue d\'en haut. Dans une autre vie, je m\'arrêterais pour regarder.');
    await D('*face l\n*cam 1040\n*sfx step\n*wait 500\n*dehors sbi\n*set lis_poursuite\n*entre SBI 640 880 r -140,960\n*cam x\nSBI: Halt! Die Fotografie!\nUn homme en gris, entre la lucarne et moi. Et l\'échelle est à l\'autre bout. Il va me rattraper.');
  },
  /* la fenêtre s'ouvre vers l'intérieur : le poste est sur une table, au fond de la chambre (art/tools/lucarne_chambre.py) */
  battants: { fenetre: { r: [337, 253, 176, 352], coins: [[337, 253], [513, 269], [513, 583], [338, 605]], c: 'gd', part: .05, duree: .8, clair: 1, fond: '#2a1a0e', dedans: (c, r) => { const i = img('pr_lis_chambre'); if (i.ok) c.drawImage(i, ...r); }, if: () => F.lis_fenetre } },
  bgs: ['pr_lis_chambre'],
  props: {
    sansdrap: { img: 'pr_lis_sansdrap', x: 884, y: 534, h: 220, z: 1, ombre: 0, if: () => F.lis_drapvole },
    drapvol: { img: 'pr_lis_drapvol', x: 881, y: 534, h: 220, z: 2000, ombre: 0, if: () => F.lis_drapvole && !F.lis_fantome },
  },
  actors: {
    sbi: { c: 'SBI', x: 640, y: 880, manies: [6], if: () => F.lis_poursuite && !F.lis_sbire && !F.lis_fantome, talk: () => D('SBI: Die Fotografie. Geben Sie sie her.\nIl veut la photo. Moi aussi. C\'est tout le problème.'), look: 'Cent kilos de muscles et une seule idée. Il regarde ses pieds : les toits ne lui plaisent pas.', use: () => combat(), pensee: { talk: 'Essayer la conversation', use: 'Régler ça à l\'ancienne', look: 'Le jauger de loin' }, on: { fouet: () => D('Il est trop loin. Mais il est juste à côté de la corde à linge.'), photo: 'La lui donner ? Il lit déjà mal la situation.', '*': 'SBI: Nein.' } },
    assomme: { c: 'SBI', x: 1010, y: 890, ko: { fl: true }, fixe: 1, if: () => F.lis_sbire && F.lis_style === 'action' && !G.tmpActors._SBI, look: 'Il dort. Il ronfle en allemand. Je ne savais pas que c\'était possible.', pensee: 'Vérifier qu\'il respire' },
    fantome: { c: 'SBI', img: 'pj_drap', n: 'le fantôme', x: 640, y: 880, manies: [], parle: [0], pose: 0, fixe: 1, if: () => F.lis_fantome && !F.lis_sbire, look: 'Cent kilos de lessive.', pensee: 'Regarder le fantôme' },
    drap: { c: 'SBI', img: 'pj_drap', n: 'le fantôme', x: 850, y: 862, manies: [], parle: [1], pose: 1, fixe: 1, if: () => F.lis_sbire && F.lis_style === 'ruse', look: 'Le fantôme s\'est assis contre le mur. Il réfléchit à sa carrière.', pensee: 'Regarder le fantôme' },
  },
  hs: {
    linge: { geste: 0, n: 'la corde à linge', p: [[560, 300], [780, 280], [1130, 310], [1130, 480], [930, 525], [810, 510], [660, 490], [560, 430]], at: [1180, 880, 'l'], look: () => D(F.lis_drap ? 'Il manque un drap. La lessive de cette dame aura une histoire.' : 'Des draps, une nappe, une corde tendue entre deux poteaux. L\'homme en gris est juste dessous.'), use: 'Voler du linge ? Non. L\'emprunter à distance, peut-être.', on: { fouet: () => { if (F.lis_sbire) return D('Je laisse le reste du linge à sa propriétaire.'); return D(`*set lis_drapvole
*tourne drapvol -24 420
*bouge drapvol -230 170 420
*sfx papier
*set lis_fantome
La corde lâche. Le drap tombe. Pile sur lui.
SBI: Mmmpf!
Un fantôme de cent kilos, qui cherche la sortie sur un toit.
*vers SBI 470 915
*wait 250
*vers SBI 800 862
*sfx coup
*shake 8
*poussiere 800 700
Il l'a trouvée. C'était un mur.
*set lis_drap`).then(() => sbireFini('ruse')); } }, pensee: 'Attraper le linge|Regarder la lessive au clair de lune' },
    planche: { n: 'la passerelle de planches', r: [1045, 605, 1150, 80], at: [1500, 860, 'b'], look: 'Des planches posées entre deux murs, pour les ramoneurs. Une seule vis de chaque côté. Et il en manque une.', use: () => { if (F.lis_sbire) return D('Je ne passe pas dessus. J\'ai vu les vis.'); return D(`Monter là-dessus ? Moi, non. Mais lui...
*pose chapeau
Hé ! Vous voulez la photo ? Venez la chercher. Par le raccourci.
SBI: Ja. Ich komme.
*vers SBI 1130 846
*wait 200
*saute SBI 1360 642 420
*sfx bois
SBI: ... Es wackelt.
Oui. Ça bouge. Il manque une vis.
*pose tire
*sfx eboulis
*shake 16
*chute SBI 625
*wait 300
Une bâche de marchand, un étage plus bas. Il vivra. Il aura des opinions sur moi.
*set lis_planche`).then(() => sbireFini('equipe')); }, on: { fouet: 'Le fouet s\'enroule autour de la planche. Il suffirait que quelqu\'un soit dessus.' }, pensee: 'Faire quelque chose d\'imprudent avec ces planches|Compter les vis' },
    lucarne: { n: 'la lucarne éclairée', r: [325, 245, 200, 380], at: [610, 880, 'l'], look: () => D(F.lis_fenetre ? 'Une chambre vide, et un poste allumé sur une table. Personne n\'est venu l\'éteindre.' : F.lis_sbire ? 'Des rideaux tirés, de la lumière, et un poste qui grésille derrière. On dirait qu\'il m\'appelle.' : 'Une chambre, des rideaux tirés, et une radio qui parle toute seule derrière. L\'homme en gris est devant.'), use: () => F.lis_sbire ? radioLisbonne() : D('Il faudrait d\'abord que ce monsieur se pousse.'), pensee: { get use() { return F.lis_fenetre ? 'Écouter encore le poste' : 'Pousser la fenêtre'; }, look: 'Regarder par la lucarne' } },
    cheminee: { n: 'la cheminée', r: [620, 30, 180, 520], at: [760, 860, 'b'], look: 'Deux pots de terre cuite, encore tièdes. Quelqu\'un fait cuire son pain pour demain. Le vrai demain.', use: 'Me cacher derrière ? Il m\'a vu y penser.' },
    briques: { n: 'les briques descellées', r: [2350, 700, 130, 100], at: [2370, 920, 'b'], look: 'Le crépi est tombé. Une brique est plus propre que les autres.', take: async () => { if (await trouve('azulejo')) await D('*pose mur_bas\nDerrière la brique, un carreau de faïence bleu. Fendu, recollé. Une date : 1755.\nL\'année où la ville est tombée. Quelqu\'un a sauvé un carreau, et l\'a rangé là où il ne risquait plus rien.'); else await D('Une cachette ne sert qu\'une fois.'); }, pensee: { take: 'Tirer sur la brique propre', look: 'Examiner le mur' } },
    chateau: { n: 'le château illuminé', r: [860, 170, 390, 130], look: 'Le régime l\'a restauré l\'an dernier. Un peu trop. Il a l\'air plus ancien qu\'avant.' },
    eglise: { n: 'les deux clochers', r: [1595, 290, 105, 130], look: () => D(F.lis_minuit ? '*sfx cloche\nLa cathédrale sonne minuit. Pour de bon, cette fois. Pardon, monsieur le receveur.' : 'Les vrais douze coups viendront de là.') },
    fleuve: { n: 'le Tage', r: [1850, 380, 620, 170], look: 'Le Tage au clair de lune. Des bateaux attendent des passagers qui attendent des visas. Lisbonne est devenue une salle d\'attente.' },
    lune: { n: 'la lune', r: [2210, 35, 125, 115], look: 'Témoin numéro un. Elle ne dira rien.' },
    tuiles: { n: 'les tuiles', p: [[100, 210], [400, 30], [440, 60], [280, 230], [100, 235]], look: 'Des tuiles rondes, à la romaine. Elles glissent comme à Rome.' },
    ville: { n: 'les toits de la ville basse', r: [1180, 480, 640, 110], look: 'Des centaines de fenêtres. La moitié sont éteintes parce qu\'on dort. L\'autre moitié, parce qu\'on écoute la radio étrangère.' },
    echelle: { n: 'l\'échelle de fer', r: [2590, 475, 160, 460], at: [2560, 975, 'r'], look: 'Elle descend vers le dépôt des tramways.', exit: async () => { if (!F.lis_sbire) { await D('Descendre une échelle avec cent kilos de colère au-dessus de la tête ? Non. Il faut d\'abord le calmer.'); return; } if (!F.lis_radio) { await D('J\'entends une voix, dans la lucarne. Une radio. Et elle vient de dire mon nom.'); return; } await finLisbonne(); }, son: 0, pensee: 'Descendre vers le dépôt|Regarder où mène l\'échelle' },
  },
});
async function combat() {
  if (F.lis_sbire) return; await D('*pose shrug\nVous savez, je suis professeur.\nSBI: Gut. Ich mag keine Schule.');
  const ok = await essai('bagarre', { adv: 'ab_sbire', nom: 'L\'homme en gris', force: 1, fond: 'bg_lis_toits', x: 1010 });
  if (ok) { F.lis_combat = 1; await D('*sfx coup\nCours terminé. Il y aura un examen.'); return sbireFini('action'); }
  await D('*shake 10\nJ\'ai mal compté ses bras. Il en a au moins trois.\nBon. Réfléchissons : il est sous une corde à linge, et il manque une vis à cette passerelle.');
}
async function sbireFini(m) { F.lis_sbire = 1; F.lis_style = m; { const A = ROOMS.lis_toits.actors; A.assomme.x = A.sbi.x; A.assomme.y = A.sbi.y; } gagne('lis_sbire', 15); music('mystere'); await D('*wait 400\n*sfx radio\nRAD: ... ones ?... Jones ? ... répondez...\nLa lucarne. Derrière les rideaux, un poste de radio vient de prononcer mon nom.'); }
async function radioLisbonne() {
  if (F.lis_radio) F.lis_fenetre = 1;   // parties enregistrées avant que la fenêtre s'ouvre
  if (F.lis_radio) return D('RAD: ... et maintenant, la météo marine.\nElle a repris une voix normale. Dommage.');
  F.lis_radio = 1; await D(`*pose reach
*wait 250
*sfx bois
*set lis_fenetre
*wait 900
*gros 440 480 2.1
*sfx radio
*wait 700
*gros 540 560 1.45 900
RAD: Jones ? Si vous entendez ceci, vous êtes sur un toit, près d'une radio, et quelqu'un vient d'essayer de vous tuer.
C'est une émission enregistrée ?
RAD: Non. C'est une habitude que j'ai de vous, sans vous connaître. Je m'appelle Leïla Mansour. Je travaille avec le professeur Vale.
Travaille ? Pas travaillait ?
RAD: J'ai écouté le coup de feu. Je l'ai écouté neuf fois. Il y a un souffle avant, et un craquement tous les trois quarts de seconde. C'est un disque, Jones. On ne tue personne avec un disque.
RAD: Pas encore.
Où êtes-vous ?
RAD: Loin. Bientôt à Paris. Regardez au dos de la photo. Il y a un lieu et une date. Le professeur les a mis là pour vous.
RAD: Une dernière chose. Faites arrêter votre montre.
Pourquoi ?
RAD: Parce que chaque fois que quelqu'un vous donnera l'heure, il voudra quelque chose.
*sfx declic
*large
*pts lis_radio 10`);
  await enquete('rayure');
}
async function finLisbonne() {
  sfx('grille'); await ditPlan(0,4); await D('*walk 2606 962 b'); music('mystere');
  if (!presse()) { G.hero.hf = depthH(962); G.hero.y = 930; for (const y of [1010, 1100, 1190]) { sfx('step'); await grimpe(2643, y, 700, [[2200, -100], [2950, -100], [2950, 905], [2800, 915], [2753, 929], [2631, 941], [2525, 859], [2200, 700]]); } }
  await art('cine_00b', `G: « Sorbonne, 19 juin. » Dix-huit jours à attendre. Ou à chercher.
G: J'ai cherché. Porto, Madrid, Biarritz. Trois hôtels, trois Vale, aucun vrai.
N: Le matin du 19 juin, sous la pluie, j'entrai dans Paris avec une photo de moi-même.`);
  await suivant('G: Paris. Une ville où l\'on sait développer une photo.');
}
