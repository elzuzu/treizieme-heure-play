'use strict';
/* CHAPITRE 4 — LE RAPIDE DE MARSEILLE. 21 juin 1939, gare de Lyon et train de nuit. Deux valises, deux trains, deux Jones. Première fois que la voie choisie décide de la route. */
C('KIO', 'La marchande de journaux', '#f0c0a0', null); C('TLA', 'La dame du 1', '#e8b8e0', null); C('TGA', 'Le monsieur du 2', '#e8d090', null); C('TPR', 'La demoiselle du 3', '#b8d8f0', null); C('TCO', 'Le perroquet', '#a8f0a0', null);
CH[3] = {
  titre: 'Le rapide de Marseille', lieu: 'Gare de Lyon', ville: 'Paris', date: '21 juin 1939, 20 h 52', image: 'cine_03a', debut: 'par_gare', entree: 'def',
  but: () => G.s.room === 'par_gare' ? (F.p3_ouverte ? 'Monter dans le train de Marseille. Le bon, de préférence.' : 'Un inconnu m\'a rendu une valise qui n\'est pas à moi. Elle fait tic-tac.') : !F.p3_liste ? 'Il est dans cette voiture. Quatre portes. Savoir qui dort derrière chacune.' : !F.p3_fuite ? 'Le faux Jones est au compartiment 4. Il faut l\'en faire sortir.' : 'Il est sur le toit, avec la valise. Naturellement.',
  resume: 'Un bateau doit couler à La Goulette, à l\'aube du 23. Indy et Leïla prennent le rapide de Marseille, puis l\'hydravion de Tunis. À la gare, un monsieur très poli a pris Indy pour son sosie, et lui a confié une valise.',
  garde: [], acquis: { f: { fjo_doute: 1, temoin: 'regarde', p3_fin: 1 }, inv: [] },
  async intro() {
    music('gare');
    await art('cine_03a', `G: Gare de Lyon, mercredi 21 juin 1939. Vingt heures cinquante-deux, si l'on en croit ma voisine de quai.
G: Un monsieur vient de me rendre ma valise, avec beaucoup de politesse. « Vous l'aviez oubliée, docteur. Bonne représentation. »
G: Le problème, c'est que je tiens encore la mienne.
LEI: Ouvrez-la.
G: J'aimerais d'abord qu'elle arrête de faire du bruit.
LEI: Il vous a pris pour l'autre. Donc l'autre voyage ce soir.
G: Dans le même train que nous. J'espère au moins qu'il a une place assise.`);
    await go('par_gare', 'def');
  },
};

/* ---------- objets ---------- */
I('gl_valise', 'la valise de l\'autre', { look: tour('La même que la mienne, en plus propre. On a même imité l\'éraflure du coin. La mienne vient d\'un éboulement. La sienne vient d\'une lime.', 'Un cadenas à quatre chiffres. Une étiquette grise : « À n\'ouvrir qu\'à l\'heure dite. » Et ce petit bruit, là-dedans, qui n\'est pas pressé.'), open: () => p3OuvrirValise(), pensee: { open: 'Essayer d\'ouvrir la valise', look: 'Examiner la valise > Lire l\'étiquette' } });
const p3Reste = () => 3 - (F.p3_heure ? 1 : 0) - (F.p3_don || F.p3_reveilPose ? 1 : 0);
I('gl_reveils', 'les réveils', { img: 'reveil', look: tour(() => D(p3Reste() === 3 ? 'Trois réveils gris, tous à l\'heure, tous réglés pour sonner à vingt-trois heures cinquante-sept. Trois réveils, et moi qui craignais une bombe.' : p3Reste() === 2 ? 'Il m\'en reste deux. À l\'heure, tous les deux. Ils sonneront à vingt-trois heures cinquante-sept, et je ne sais pas les en dissuader.' : 'Il m\'en reste un. Il fait autant de bruit que trois.'), 'Derrière chacun, une étiquette : « Témoin. » Un réveil par témoin. Un mensonge a besoin d\'être à l\'heure.'), use: 'Je les remonte ? Non. Ils ont l\'air de savoir ce qu\'ils font, et ça m\'inquiète.' });
I('gl_role', 'le rôle', { look: tour('Six pages, d\'une belle écriture droite. « Docteur Jones : aventurier, bourru, chapeau. » On m\'a résumé en trois mots, et le troisième est un objet.', '« Scène quatre, le train. Jones ne parle à personne. » En marge, d\'une autre main, au crayon : « Dommage ! »', 'La page six s\'arrête au milieu. « Jones entre, et... » Le reste est blanc. Il doit être très malheureux.'), pensee: 'Lire mon rôle > Tourner la page > Lire la dernière page' });
I('gl_moustache', 'la moustache de rechange', { look: 'Fine, noire, avec sa petite bande de colle. C\'est la moustache que je n\'ai jamais eue.', use: () => p3Moustache(), pensee: { use: 'Me coller la moustache', look: 'Regarder la moustache' } });
I('gl_stylo', 'le stylo gris', 'Un stylo à encre grise. Toutes leurs lettres sont écrites avec. On dirait la correspondance d\'une souris très bien élevée.');
I('gl_page7', 'la page sept', 'La page sept. « Scène du toit. » L\'encre est la même, l\'écriture est presque la même, et la scène est bien meilleure que les six autres.');
X('gl_stylo', 'gl_role', () => p3PageSept());
X('gl_moustache', 'gl_role', () => D('Bourru, chapeau, moustache. Le compte y est.'));

RELIQUE('aiguille_gare', 3, 'la petite aiguille de la gare de Lyon', 'Elle est tombée de la grande horloge un soir de juin 1939. Pendant onze jours, la gare a su qu\'il était dix, vingt ou moins le quart, sans savoir de quoi. Les trains sont partis à l\'heure quand même. Personne n\'a compris.');
RELIQUE('air_paris', 3, 'l\'ampoule d\'air de Paris', 'Cinquante centimètres cubes d\'air de Paris, dans du verre soufflé. Un artiste en a rapporté une à un ami de New York, en 1919. L\'ami avait déjà tout le reste. Celle-ci n\'a jamais été ouverte. C\'est de l\'air de juin 1939.');
COUPURE('journal_par3', 3, 'Le journal du 21 juin 1939', 'La Pan American ouvrira dans une semaine la première ligne régulière de voyageurs entre New York et Marseille. Vingt-deux passagers, trois cent soixante-quinze dollars, un lit au-dessus de l\'océan.\nLe Tour de France partira le 10 juillet, sans les Italiens et sans les Allemands. Les Belges se disent favoris. Les Belges le disent tous les ans.\nCuriosité : une compagnie de chemin de fer essaie des billets dont le prix change selon l\'heure, l\'affluence et le chapeau du voyageur.');

/* ---------- objectifs et indices ---------- */
OBJ(3, 'p3_valise', 'Ouvrir la valise que je n\'ai pas demandée', () => 1, () => F.p3_ouverte, ['Le cadenas a quatre chiffres. L\'étiquette parle d\'une « heure dite ».', 'Ces gens-là ont une heure préférée. Je l\'entends depuis Lisbonne.', 'Ouvre la valise, dans la sacoche, et compose 2357.']);
OBJ(3, 'p3_train', 'Monter dans le train de Marseille', () => 1, () => G.s.seen['room:par_couloir'], ['Deux trains, et une seule pancarte, toute neuve. Demande-toi qui l\'a accrochée.', 'Les malles du train de droite sont vides. Celles du train de gauche ont de vraies étiquettes. Et le cheminot ne sifflera pas tant qu\'il n\'aura pas l\'heure.', 'Donne les réveils au cheminot, puis monte dans le train de gauche.']);
OBJ(3, 'p3_liste', 'Savoir qui dort derrière chaque porte', () => G.s.seen['room:par_couloir'], () => F.p3_liste, ['On laisse ses chaussures devant sa porte, la nuit. Et les cloisons sont minces.', 'Frappe aux quatre portes, regarde les quatre paires de chaussures, puis propose ton aide au cheminot.', 'Au 1, le témoin de profession. Au 2, le marchand d\'apéritifs. Au 3, l\'institutrice et son perroquet. Au 4, l\'acteur.']);
OBJ(3, 'p3_ruse', 'Faire sortir l\'acteur du compartiment 4', () => F.p3_liste && (F.voie || 'ruse') === 'ruse', () => F.p3_fuite, ['Il se plaignait de n\'avoir que six pages. Un acteur ne résiste pas à une page de plus.', 'La dame du 1 attend un homme à moustache. Elle a le stylo qui convient.', 'Colle-toi la moustache de rechange, frappe au 1, prends le stylo gris, sers-t\'en sur le rôle pour écrire la page sept, et glisse-la sous la porte du 4.']);
OBJ(3, 'p3_equipe', 'Faire sortir l\'acteur du compartiment 4', () => F.p3_liste && F.voie === 'equipe', () => F.p3_fuite, ['On a dit aux témoins de se lever quand ça sonnerait. L\'acteur aussi attend son signal.', 'Il y a un tableau de sonnettes au bout du couloir. Le fil le plus long va à la porte la plus lointaine.', 'Pose les réveils sur le tableau des sonnettes et relie les fils : le 1 au très long, le 2 au long, le 3 au court, le 4 au très court.']);
OBJ(3, 'p3_action', 'Faire sortir l\'acteur du compartiment 4', () => F.p3_liste && F.voie === 'action', () => F.p3_fuite, ['Il a fermé sa porte. Il n\'a sûrement pas pensé à sa fenêtre.', 'La fenêtre du couloir s\'ouvre. Le toit passe au-dessus de tous les compartiments.', 'Sers-toi de la fenêtre du couloir, cours sur le toit, et redescends chez lui.']);
OBJ(3, 'p3_toit', 'Lui reprendre la valise', () => F.p3_fuite, () => F.p3_fin, ['Il est au bout du toit. Va lui parler, à ta manière.', 'Par la ruse : tu es sa doublure, et la doublure fait les chutes. À deux : écoute les coups de sifflet de Leïla, ils sont expliqués sur la plaque du couloir. Par l\'action : tu sais faire.', 'Ruse : « Je suis votre doublure », puis « celle de la page huit ». Équipe : deux coups courts, plier les genoux ; un coup long, tenir la main courante ; un long et deux courts, me coucher. Action : gagne la bagarre.']);

/* ================= LA GARE ================= */
R('par_gare', {
  ch: 3, name: 'La gare de Lyon', bg: 'bg_par_gare', amb: 'gare', music: 'gare', sc: [760, 288, 1000, 470],
  walk: [[105, 912], [170, 886], [560, 822], [680, 806], [790, 742], [890, 698], [1100, 692], [1228, 692], [1240, 708], [1478, 708], [1484, 752], [1560, 776], [1812, 776], [1918, 758], [1934, 706], [2200, 698], [2540, 702], [2566, 728], [2790, 730], [2800, 800], [2780, 930], [2765, 1035], [115, 1035], [100, 960]],
  obs: [[[1114, 703], [1226, 703], [1230, 724], [1110, 724]]],
  fg: [{ z: 713, p: [[1124, 222], [1213, 222], [1200, 255], [1196, 590], [1212, 602], [1216, 650], [1222, 712], [1118, 712], [1126, 640], [1132, 600], [1150, 590], [1151, 256]] },
    { z: 2000, p: [[0, 0], [255, 0], [180, 90], [120, 190], [82, 330], [88, 382], [56, 440], [55, 770], [66, 860], [90, 930], [95, 1080], [0, 1080]] }, { z: 2000, p: [[2866, 0], [2690, 0], [2760, 80], [2800, 200], [2838, 290], [2824, 389], [2848, 430], [2843, 812], [2830, 868], [2800, 923], [2786, 1080], [2866, 1080]] }],
  entry: { def: [1420, 900, 'f'] },
  first: () => D(`*give gl_valise
EMP: Les voyageurs pour Marseille, voie C ! Ou voie A ! Les voyageurs pour Marseille sont priés d'être patients !
LEI: Deux trains, un seul employé, et une horloge à laquelle il manque un morceau.
Et une valise qui fait tic-tac.
LEI: Il faut l'ouvrir avant de monter. S'il y a une bombe, je préfère être en gare. Le sol est plus propre.`),
  actors: {
    emp: { c: 'EMP', x: 1010, y: 838, talk: () => p3Cheminot(), look: 'Une casquette, une lanterne, trois carnets et la sueur de six hommes. Il court même quand il est debout.', manies: [7], pensee: 'Parler au cheminot|Regarder courir le cheminot', on: { gl_reveils: () => p3DonnerHeure(), gl_valise: 'EMP: Les objets trouvés, c\'est moi. Mais je ferme à dix-huit heures, et je rouvre quand je peux.', photo: 'EMP: C\'est vous, de dos ? Je vois surtout les gens de dos. Ils partent.', gl_moustache: 'EMP: Je n\'ai même pas le temps de me la laisser pousser.', fouet: 'EMP: Si c\'est pour faire avancer les voyageurs, on a essayé, c\'est interdit.', '*': 'EMP: Mettez-le aux bagages. Les bagages, c\'est moi.' } },
    lei: { c: 'LEI', x: 1965, y: 860, flip: true, talk: () => p3LeilaGare(), look: 'Un bleu de travail propre et une petite valise de lampes. Elle voyage avec ce qui casse, pour être sûre d\'y faire attention.', on: { gl_valise: 'LEI: Quatre chiffres. Demandez-vous quel nombre ils aiment.', gl_reveils: () => D('LEI: Trois réveils, trois témoins. On leur dit : quand ça sonne, vous avez tout vu.\nLEI: Quelqu\'un, sur ce quai, attend son réveil.'), gl_moustache: () => D((F.voie || 'ruse') === 'ruse' ? 'LEI: Pas ici. Il y a des enfants.' : 'LEI: Non.'), gl_role: 'LEI: « Bourru, chapeau. » C\'est un peu court. J\'aurais mis « en retard ».', '*': 'LEI: Plus tard. Je surveille un train.' } },
  },
  hs: {
    guichets: { n: 'les guichets', p: [[150, 280], [600, 370], [620, 660], [600, 800], [160, 870]], at: [420, 880, 'b'], look: tour('Trois guichets fermés. « Adressez-vous au quai. » Sur le quai, une pancarte dit : « Adressez-vous aux guichets. »', 'Derrière la vitre du milieu, un tricot commencé en 1936. Le guichetier devait être un homme patient.'), talk: 'Il y a quelqu\'un ?\nEMP: Oui ! Moi ! J\'arrive ! Non, je n\'arrive pas !', pensee: { talk: 'Frapper au guichet', look: 'Lire ce qui est écrit aux guichets' } },
    globe: { n: 'le globe du mur', r: [150, 205, 95, 190], look: 'Il éclaire une affiche d\'avant la fusion des chemins de fer. Le nom de l\'ancienne compagnie a été barré à la main. La même personne a écrit en dessous : « Ça ira mieux. »' },
    trainA: { n: 'le train de gauche', p: [[755, 500], [830, 460], [1138, 540], [1138, 645], [880, 655], [775, 600]], at: [960, 712, 'b'], exit: () => p3TrainA(), son: 'vapeur', look: () => D(`Pas de pancarte. Mais on charge des sacs postaux, une dame pleure dans un gilet, et le mécanicien mange un œuf. C'est très convaincant.`), pensee: 'Monter dans le train de gauche|Regarder le train de gauche' },
    trainC: { n: 'le train de droite', p: [[2170, 545], [2360, 480], [2450, 465], [2560, 520], [2560, 660], [2170, 640]], at: [2370, 716, 'b'], exit: () => p3TrainC(), son: 0, look: () => D(F.p3_fauxtrain ? 'Il est revenu à sa place. Les silhouettes de carton font toujours semblant de lire.' : 'Une pancarte toute neuve : « Marseille ». La peinture colle encore. Les fenêtres sont allumées. Les voyageurs sont déjà assis, et ils lisent tous la même page.'), pensee: 'Monter dans le train de droite|Regarder le train de droite' },
    mallesA: { n: 'les malles de gauche', p: [[672, 552], [755, 552], [870, 600], [870, 700], [670, 708]], at: [800, 780, 'b'], look: 'De vraies étiquettes, collées les unes sur les autres. Dijon, Lyon, Marseille, « Fragile », « Très fragile », « Trop tard ». Une malle qui a voyagé, ça ne s\'invente pas.' },
    mallesB: { n: 'les malles du milieu', p: [[1210, 510], [1355, 505], [1480, 545], [1480, 690], [1235, 698], [1205, 560]], at: [1350, 740, 'b'], look: tour('Un couvercle ferme mal. Dessous, des chemises, un réchaud, et un poulet en caoutchouc avec une poulie au milieu. Le propriétaire doit avoir ses raisons.', 'Entre deux malles, il y a quelque chose de long, de noir et de pointu. Ce n\'est pas un parapluie.'), take: async () => { if (await trouve('aiguille_gare')) await D('*pose tire\n*sfx metal\nUne aiguille d\'horloge, longue comme mon bras. Elle s\'est décrochée, elle est tombée, et tout le monde a continué à regarder là-haut.\nEMP: Gardez-la ! Si on la remet, les gens vont savoir de combien ils sont en retard !'); else await D('Il reste le poulet. Je lui laisse sa poulie.'); }, pensee: { take: 'Tirer sur la chose pointue > Fouiller encore les malles', look: 'Regarder les malles > Regarder entre les malles' } },
    mallesC: { n: 'les malles de droite', p: [[1912, 530], [2110, 502], [2165, 550], [2170, 680], [1905, 690]], at: [2060, 745, 'b'], look: () => D(F.p3_malles ? 'Du cuir verni, et du vide dedans. Location au mois.' : 'De très belles malles. Trop belles. Aucune n\'a jamais été jetée par un porteur.'), push: () => D('*pose pousse\nElle glisse toute seule. Elle est vide. Les autres aussi.\n« Accessoires de théâtre, faubourg Saint-Denis. Location au mois. »\nLEI: Encore eux. Ils ont un compte ?\n*set p3_malles\n*pts p3_malles 5'), pensee: { push: 'Pousser une malle', look: 'Regarder les malles de droite' } },
    pile: { n: 'la grande pile de bagages', p: [[2570, 560], [2690, 475], [2830, 530], [2840, 700], [2565, 715]], at: [2650, 790, 'b'], look: tour('Derrière les malles, un Américain en chemise tachée attend l\'Orient-Express. Depuis vingt-cinq ans, me dit-il.', 'Je lui ai dit que ce n\'était pas la bonne gare. Il m\'a répondu que ce n\'était pas la bonne époque non plus, et qu\'il avait l\'habitude.') },
    horloge: { n: 'la grande horloge', r: [1408, 72, 196, 205], look: tour('Elle n\'a plus qu\'une aiguille. La grande. Elle dit : « dix ». Dix de quoi, ça, on ne sait plus.', 'Une horloge à moitié sûre d\'elle. C\'est déjà mieux que la plupart des gens qui m\'ont donné l\'heure ce mois-ci.') },
    kiosque: { n: 'le kiosque', p: [[1430, 410], [1530, 300], [1690, 200], [1860, 300], [1968, 410], [1905, 750], [1490, 750]], at: [1700, 815, 'b'], look: 'Des journaux, des bonbons, des tours Eiffel en trois tailles, et une dame qui fait des mots croisés sans lever les yeux.', talk: () => p3Kiosque(), pensee: { talk: 'Parler à la marchande de journaux', look: 'Regarder le kiosque' } },
    colonne: { n: 'la colonne de fonte', p: [[1124, 222], [1213, 222], [1196, 590], [1222, 708], [1118, 708], [1150, 590]], at: [1170, 775, 'b'], look: () => D('Une plaque émaillée, à hauteur des yeux. « Signaux du mécanicien. Deux coups courts : freinage. Un coup long : courbe. Un long, deux courts : tunnel. »\nEn dessous, au crayon : « Trois longs, trois courts, trois longs : il a encore oublié son panier. »') },
    tourE: { n: 'la tour, au loin', r: [2110, 170, 95, 235], look: 'De la gare de Lyon, on ne peut pas voir la tour Eiffel. Pourtant, elle est là. Je décide de ne plus discuter avec Paris.' },
    verriere: { n: 'la verrière', p: [[1620, 60], [2400, 60], [2400, 160], [1980, 150], [1640, 200]], look: 'Le ciel est rose. On a commencé à peindre les vitres en bleu, par le bas, pour la défense passive. Le peintre s\'est arrêté à la hauteur de son échelle.' },
    lampe: { n: 'la suspension', r: [2335, 90, 130, 110], look: 'Un papillon de nuit tourne autour. Il attend une correspondance.' },
  },
});
async function p3OuvrirValise() {
  if (F.p3_ouverte) return;
  const i = await choose(['1 9 3 9', '1 7 8 9', '2 3 5 7', '0 0 0 0', 'Laisser ce cadenas tranquille.']); if (i === 4) return;
  if (i !== 2) return D(['L\'année. Trop simple. Même eux auraient eu honte.', 'Des gens qui s\'habillent tous pareil ne choisissent pas 1789.', '', 'Zéro partout. J\'essaie toujours. La moitié du trésor de Troie a été volée comme ça.'][i]);
  F.p3_ouverte = 1; await D(`Vingt-trois heures cinquante-sept. L'heure du coup de feu.
*sfx verrou
LEI: Reculez un peu.
Pourquoi moi ?
LEI: Parce que j'ai dit « reculez » et que vous n'avez pas bougé.
*sfx tic
Trois réveils gris. Pas de bombe. Un paquet de feuilles. Et une petite moustache, dans du papier de soie.
*lose gl_valise
*give gl_reveils
*give gl_role
*give gl_moustache
« Docteur Jones : aventurier, bourru, chapeau. » C'est mon rôle. En six pages.
LEI: Il y a une réservation. Wagon-lit, voiture 7. Au nom du docteur Jones.
Parfait. Pour une fois que c'est lui qui paie.
*pts p3_ouverte 5`);
}
async function p3Cheminot() {
  await tree('p3_emp', [
    { q: 'Quel train va à Marseille ?', keep: 1, a: () => D(F.p3_quel ? 'EMP: La pancarte est voie C. Moi, je lis les pancartes. Je n\'ai pas le temps de lire les trains.' : `*set p3_quel
EMP: Voie C ! On a accroché la pancarte cet après-midi. Deux messieurs en gris. Très serviables.
Vous avez vérifié ?
EMP: Monsieur, je fais les billets, le quai, les bagages, les renseignements et le buffet. Avant les économies, on était six à ne pas savoir. Maintenant, je ne sais pas tout seul.`) },
    { q: 'À quelle heure part-il ?', if: () => !F.p3_heure, a: `EMP: À vingt et une heures dix !
Et quelle heure est-il ?
*wait 300
EMP: Voilà. Voilà le problème.
*geste EMP 3
EMP: L'horloge dit « dix ». Tant que je n'ai pas l'heure, je ne peux pas siffler. Et tant que je n'ai pas sifflé, personne ne monte. C'est le règlement. J'ai une montre. Elle est aux objets trouvés.
Et les objets trouvés...
EMP: C'est moi. Mais c'est fermé.` },
    { q: 'Où est le contrôleur ?', a: 'EMP: Pour votre billet, courez après le contrôleur. Pour votre contrôleur, courez après le train.\nEt pour le train ?\nEMP: Là, il faut un billet.' },
    { q: 'Vous êtes tout seul ?', a: `EMP: Je remplace Duval, qui remplace Martin, qui est en congés payés. Il m'a envoyé une carte postale. Il y a la mer dessus.
EMP: Je l'ai mise au buffet. Quand un client me crie dessus, je la regarde, et je lui demande s'il veut du sucre.` },
    { q: 'Nous avons deux billets.', a: 'EMP: Voiture douze. Le train en a onze.\nAlors, que fait-on ?\nEMP: Vous montez dans la sept. La douze est complète depuis lundi.' },
    { q: 'Bon courage.', end: 1 },
  ]);
}
async function p3DonnerHeure() {
  if (F.p3_heure) return D('EMP: Vingt et une heures neuf ! Merci ! Je le regarde toutes les minutes ! C\'est merveilleux, il change !');
  F.p3_heure = 1; await D(`Tenez. Il est à l'heure. C'est à peu près sa seule qualité.
*geste EMP 4
EMP: Vingt heures cinquante-neuf... Vingt heures cinquante-neuf !
EMP: Mais alors, je suis en avance ! Je ne sais pas quoi faire ! Ça ne m'est jamais arrivé !
Vous pourriez vous asseoir.
EMP: ... Non. Non, il ne faut pas commencer.
Une chose. Il sonnera à minuit moins trois. Ne l'écoutez pas.
*geste EMP 6
*sfx sifflet
EMP: En voiture ! Dans onze minutes, mais en voiture !
Il m'en reste deux.
*pts p3_heure 5`);
}
async function p3LeilaGare() {
  await tree('p3_lei', [
    { q: 'Qui était ce monsieur si poli ?', a: 'LEI: Un gris. Gants, chapeau mou, et le sourire de quelqu\'un qui a appris la phrase par cœur.\nLEI: Il vous a regardé de très près, et il vous a donné la valise quand même. Je ne sais pas si c\'est l\'autre qui est bon, ou vous qui êtes très ordinaire.' },
    { q: 'Quel train prendriez-vous ?', keep: 1, a: () => D(F.p3_fauxtrain ? 'LEI: L\'autre.' : F.p3_malles ? 'LEI: Pas celui dont on a loué les bagages.' : 'LEI: Celui dont personne ne nous dit rien. Quand on me montre une porte ouverte, je regarde celle d\'à côté.') },
    { q: 'Vous avez averti Tunis ?', a: () => D('LEI: J\'ai télégraphié au port. « Naufrage prévu vendredi. Annulez départ. » Ils ont répondu.\nQu\'est-ce qu\'ils disent ?\nLEI: « Prévu par qui ? »\n*wait 300\nLEI: Je n\'ai pas trouvé de réponse en moins de dix mots.') },
    { q: 'Vous avez déjà pris l\'hydravion ?', a: 'LEI: Deux fois. Une fois pour partir, une fois pour revenir. La seconde fois, j\'ai réparé leur radio en vol.\nElle était en panne ?\nLEI: Non. Mais elle avait un défaut, et j\'avais cinq heures.' },
    { q: 'Que ferez-vous quand tout sera fini ?', a: () => D(`LEI: Dormir. Puis démonter mes filtres, un par un. Et vous ?
${F.dette ? 'Je dois une expertise à un commissaire-priseur. J\'ai peur que ce soit le hibou.' : 'Je dois rendre des copies depuis Pâques.'}`) },
    { q: 'Je reviens.', end: 1 },
  ]);
}
async function p3Kiosque() {
  await tree('p3_kio', [
    { q: 'Que dit le journal de ce soir ?', a: 'KIO: Le début de l\'article, c\'est gratuit. Pour la suite, il faut s\'abonner.\nÀ un journal ?\nKIO: À la suite.' },
    { q: 'Je voudrais acheter le journal.', a: `KIO: Trop tard. Un monsieur très riche vient de l'acheter.
Il ne vous en reste pas un exemplaire ?
KIO: Pas un exemplaire, monsieur. Le journal. Avec les journalistes.
Et qu'est-ce qu'il va en faire ?
KIO: Il a dit qu'il ne toucherait à rien. Ils disent tous ça. Ensuite, on voit arriver la photo du bateau.` },
    { q: 'Vous avez vu un homme qui me ressemble ?', a: `KIO: Il y a un quart d'heure. Il m'a acheté un miroir de poche. Il l'a essayé avant.
De quel côté est-il parti ?
KIO: Voie A, avec une grosse valise. Il avait un foulard sur la figure. Il m'a dit qu'il avait mal aux dents, et il a souri pour me montrer qu'elles étaient belles.
*set p3_voieA` },
    { q: 'Un mot vous résiste ?', a: () => p3MotsCroises() },
    { q: 'Bonsoir, madame.', end: 1 },
  ]);
}
async function p3MotsCroises() {
  await D('KIO: « On l\'attend toujours, il n\'arrive jamais. » Six lettres. J\'avais mis « Martin ».');
  for (; ;) {
    const i = await choose(['Mon train.', 'Demain.', 'Le progrès.']);
    if (i === 0) { await D('KIO: Neuf lettres... non, huit. Et il arrive, le vôtre. En morceaux, mais il arrive.'); continue; } if (i === 2) { await D('KIO: Trop long. C\'est même son principal défaut.'); continue; } break;
  }
  await D(`Demain.
KIO: De, main. Six. Ah ! C'est vrai qu'il n'arrive jamais. Le temps de le lire, c'est aujourd'hui.
KIO: Tenez. C'est de l'air de Paris, en ampoule. Mon neveu en souffle pour les Américains. Ils en rapportent chez eux, et ils disent que ça ne sent rien.`); await trouve('air_paris');
}
async function p3TrainC() {
  if (F.p3_fauxtrain) { await D('J\'ai déjà visité. Les fauteuils sont peints.'); return null; }
  if (!F.p3_ouverte) { await D('LEI: Pas avant d\'avoir ouvert cette valise. Je ne voyage pas avec un bruit que je ne connais pas.'); return null; }
  F.p3_fauxtrain = 1; await D(`« Marseille. » C'est écrit dessus.
*sfx vapeur
*sfx porte
Je m'assieds. Le fauteuil est peint sur la cloison. Je me relève.
Mon voisin lit son journal. Je lui demande l'heure. Il est en carton.
*sfx train
*wait 400
Le train démarre. Il roule trente mètres. Il s'arrête.
VOI: Dépôt ! Tout le monde descend !
Il n'y a que moi.
VOI: Alors, descendez bien !
*wait 300
LEI: C'était comment ?
Le paysage n'est pas mal. Il a un clou au milieu.
LEI: Ils ont construit un train pour vous faire rater l'autre. Je commence à être flattée pour vous.
*pts p3_fauxtrain 5`); return null;
}
async function p3TrainA() {
  if (!F.p3_ouverte) { await D('LEI: Pas avant d\'avoir ouvert cette valise. Je ne voyage pas avec un bruit que je ne connais pas.'); return null; }
  if (!F.p3_heure) { await D('EMP: Hé ! On ne monte pas ! Je n\'ai pas sifflé !\nEt pourquoi n\'avez-vous pas sifflé ?\nEMP: Parce que je n\'ai pas l\'heure !\nEt personne ne l\'a, dans cette gare. Sauf moi. J\'en ai trois.'); return null; }
  await D(`EMP: Hé ! Marseille, c'est la voie C ! C'est écrit !
Justement.
*sfx sifflet
LEI: Voiture 7. La réservation du docteur Jones. Marchez comme si le monde vous appartenait.
Je ne sais pas faire ça.
LEI: Alors marchez comme d'habitude, mais plus lentement.
*sfx vapeur
*sfx train
Une secousse, un soupir, et Paris commence à reculer.
*pts p3_trainA 5`); return 'par_couloir';
}

/* ================= LE COULOIR ================= */
const p3Porte = (n, x, o) => ({ n: 'la porte du ' + n, p: [[x - 115, 158], [x + 115, 158], [x + 115, 770], [x - 115, 770]], at: [x + 20, 812, 'b'], ...o });
const p3Souliers = (n, x, nom, look) => ({ img: 'pr_gl_souliers' + n, x, y: 806, h: 46, n: nom, at: [x - 60, 835, 'b'], look: () => D(look + `\n*set p3_s${n}`), pensee: 'Examiner ' + nom });
R('par_couloir', {
  ch: 3, name: 'La voiture 7, wagon-lit', bg: 'bg_par_couloir', amb: 'train', music: () => F.p3_fuite ? 'poursuite' : 'voyage', sc: [800, 547, 1020, 714],
  walk: [[125, 800], [1555, 800], [1645, 812], [1838, 872], [1842, 935], [1830, 1020], [125, 1020], [112, 900]],
  obs: [],
  fg: [{ z: 2000, p: [[0, 0], [170, 0], [132, 140], [92, 250], [22, 368], [42, 430], [28, 520], [48, 570], [80, 740], [86, 900], [106, 1080], [0, 1080]] }, { z: 2000, p: [[1920, 0], [1810, 0], [1850, 150], [1893, 300], [1900, 480], [1908, 560], [1878, 740], [1870, 900], [1838, 1080], [1920, 1080]] }],
  entry: { def: [240, 890, 'r'], par_toit_train: [1640, 880, 'l'] },
  first: `La nuit, la Bourgogne, et un couloir qui penche dans les virages. Il est vingt-deux heures quarante.
EMP: Billets, s'il vous p... Ah. C'est vous.
Vous faites aussi le train ?
EMP: On m'a dit : « Tant que vous y êtes. »
EMP: J'ai quatre fiches de police à remplir avant Dijon. Nom, profession, but du voyage. Ma liste a bu mon café, et le 2 se plaint déjà.
LEI: Quatre portes. L'autre Jones est derrière l'une d'elles.
Et derrière les trois autres, il y a des gens qui dorment. En principe.`,
  actors: {
    emp: { c: 'EMP', x: 520, y: 905, talk: () => p3CheminotTrain(), look: 'Il a changé de casquette. Celle-ci dit « Contrôle ». La première dépasse de sa poche.', on: { gl_reveils: 'EMP: J\'en ai déjà un. Je l\'ai mis contre mon cœur. Il fait tic, et je me dis : encore un de passé.', gl_role: 'EMP: Je ne lis plus, monsieur. Je tamponne.', gl_moustache: 'EMP: Elle vous irait bien. Le docteur du wagon-lit a la même.', gl_stylo: 'EMP: De l\'encre grise ? Sur du papier gris ? On n\'est pas près d\'être fixés.', '*': 'EMP: À déclarer à la frontière. La frontière, c\'est moi aussi, mais demain.' } },
    lei: { c: 'LEI', x: 1295, y: 915, flip: true, if: () => !F.p3_leiPartie, talk: () => p3LeilaTrain(), look: 'Elle a une main sur la cloison. Les trains lui parlent. Elle trouve celui-ci un peu enroué.', on: { gl_reveils: () => D(F.p3_liste && F.voie === 'equipe' ? 'LEI: Exactement. Un réveil, et le tableau des sonnettes. Posez-le dessus, je tiens les fils.' : 'LEI: Un réveil par témoin. Il y a donc un témoin dans cette voiture.'), gl_moustache: () => p3Moustache(), gl_role: 'LEI: Six pages. Il connaît sûrement tout par cœur. Il doit s\'ennuyer.', gl_page7: 'LEI: « Demain m\'appartient. » Vous avez honte ?\nUn peu. Mais il va adorer.', '*': 'LEI: Moins fort. Les cloisons sont en contreplaqué. Le vrai.' } },
  },
  props: {
    s1: p3Souliers(1, 432, 'les bottines du 1', 'Des bottines noires, usées en dedans. Des semelles de personne qui attend beaucoup. Un ticket de tramway est collé au talon. Lisbonne, ligne 28.'),
    s2: p3Souliers(2, 792, 'les souliers du 2', 'Des souliers bicolores. Ils sentent l\'anis. Même les lacets.'),
    s3: p3Souliers(3, 1152, 'les chaussures du 3', 'Des chaussures plates, bien cirées, de la craie dans les coutures. Et sur le bout, quatre petites marques de bec.'),
    s4: p3Souliers(4, 1500, 'les brodequins du 4', 'Des brodequins de baroudeur. Semelles neuves. Le prix est encore dessous. On les a salis avec du cirage brun, et avec beaucoup de soin.'),
    sonnettes: { img: 'pr_gl_sonnettes', x: 1566, y: 440, h: 170, n: 'le tableau des sonnettes', at: [1612, 845, 'b'], look: () => D(F.p3_fuite && F.voie === 'equipe' ? 'Les quatre volets sont tombés. Le tableau a l\'air d\'avoir tout dit.' : 'Quatre volets numérotés, quatre sonnettes, et quatre fils détachés. Un écriteau : « En dérangement. Voir l\'électricien. » L\'électricien, je crois savoir qui c\'est.'), use: () => p3Sonnettes(), on: { gl_reveils: () => p3Sonnettes(1) }, pensee: { use: 'Brancher les sonnettes', look: 'Examiner le tableau' } },
    plaque: { img: 'pr_gl_plaque', x: 880, y: 455, h: 88, n: 'la plaque émaillée', at: [880, 830, 'b'], look: tour('« Signaux du mécanicien. Deux coups courts : freinage, pliez les genoux. Un coup long : courbe, tenez la main courante. Un long, deux courts : tunnel, couchez-vous. »', '« Il est dangereux de se pencher au-dehors. » En quatre langues. L\'italien est le plus poli, l\'allemand est le plus court.'), pensee: 'Lire la plaque > Lire la suite' },
  },
  hs: {
    porte1: p3Porte(1, 335, { look: 'Derrière la vitre dépolie, une dame en bigoudis. Elle parle à son miroir. Elle a l\'air de le convaincre.', talk: () => p3Porte1(), pensee: { talk: 'Frapper au compartiment 1', look: 'Regarder par la vitre du 1' } }),
    porte2: p3Porte(2, 695, { look: 'Une forme allongée, très ronde au milieu. La vitre tremble à chaque ronflement.', talk: () => p3Porte2(), pensee: { talk: 'Frapper au compartiment 2', look: 'Regarder par la vitre du 2' } }),
    porte3: p3Porte(3, 1050, { look: 'Une ombre droite, avec un chignon. Sur son épaule, une petite ombre qui penche la tête.', talk: () => p3Porte3(), pensee: { talk: 'Frapper au compartiment 3', look: 'Regarder par la vitre du 3' } }),
    porte4: p3Porte(4, 1408, { look: () => D(F.p3_fuite ? 'La vitre est noire. La fenêtre du compartiment bat dans le vent.' : 'Un chapeau. Il salue. Il recommence. Il salue moins bas. Il a l\'air content.'), talk: () => p3Porte4(), open: () => D(F.p3_fuite ? 'Vide. Un miroir de poche sur l\'oreiller, et la fenêtre grande ouverte.' : 'Verrouillée. De l\'intérieur, avec une chaise en plus. Il a lu mon rôle : il se méfie de moi.'), on: { gl_page7: () => p3GlisserPage(), fouet: 'EMP: Pas sur le matériel, monsieur ! Le matériel, c\'est moi !' }, pensee: { talk: 'Frapper au compartiment 4', open: 'Essayer la poignée du 4', look: 'Regarder par la vitre du 4' } }),
    lampe: { n: 'l\'applique', r: [1198, 190, 75, 135], look: 'Une coquille de verre. Elle baisse un peu à chaque tunnel. On dirait qu\'elle écoute.' },
    vitre: { n: 'la fenêtre du couloir', p: [[1690, 130], [1835, 115], [1880, 470], [1655, 480], [1655, 320]], at: [1690, 868, 'b'], exit: () => p3Fenetre(), son: 0, look: () => D(F.p3_fuite ? 'Elle est ouverte. On entend courir au-dessus.' : 'Des collines, la nuit, et mon reflet. Je lève la main. Il lève la sienne. Tout va bien.'), pensee: 'Passer par la fenêtre|Regarder par la fenêtre' },
    strapontin: { n: 'le strapontin', p: [[1600, 625], [1690, 610], [1710, 515], [1805, 520], [1795, 750], [1770, 750], [1690, 680], [1600, 665]], at: [1660, 900, 'b'], look: 'Un strapontin de cuir rouge. La place des gens qui ont payé pour aller debout.', use: async () => { if (await trouve('journal_par3')) await D('Je m\'assieds sur un journal. C\'est comme ça que je me tiens au courant.\nIl date de ce soir. Quelqu\'un a découpé la page des spectacles.'); else await D('Il se referme sous moi avec un claquement sec. Nous ne nous entendrons jamais.'); }, pensee: { use: 'M\'asseoir une minute > M\'asseoir encore', look: 'Regarder le strapontin' } },
    rideau: { n: 'le rideau du wagon-restaurant', p: [[0, 0], [165, 0], [130, 140], [90, 250], [22, 368], [48, 570], [86, 900], [100, 1080], [0, 1080]], at: [170, 900, 'l'], look: 'Derrière, le wagon-restaurant. Il est fermé. Une ardoise dit : « Ce soir : hier. »', use: 'EMP: Le restaurant est fermé, monsieur ! Le cuisinier, c\'est moi !', pensee: { use: 'Écarter le rideau', look: 'Lire l\'ardoise' } },
  },
});
async function p3CheminotTrain() {
  await tree('p3_emp2', [
    { q: 'Je peux vous aider pour ces fiches ?', if: () => !F.p3_liste, keep: 1, a: () => p3Fiches() },
    { q: 'Ouvrez-moi le compartiment 4.', if: () => F.p3_liste && !F.p3_fuite, a: `EMP: Un voyageur qui a mal aux dents, monsieur, c'est sacré.
Il n'a pas mal aux dents. Il se fait passer pour moi.
EMP: Il a un billet au nom du docteur Jones. Et vous ?
*wait 300
J'ai un billet pour la voiture douze.
EMP: Alors c'est lui.` },
    { q: 'Vous dormez, parfois ?', a: `EMP: Entre Laroche-Migennes et Dijon. Douze minutes. Debout, contre l'extincteur.
EMP: Je rêve que je suis assis.` },
    { q: 'Vous aimez votre métier ?', a: `EMP: Vous allez rire. Oui.
*wait 300
EMP: Quand le train part et que tout le monde est dedans, il y a un petit silence sur le quai. Je suis le seul à l'entendre. Je l'ai pour moi tout seul.
EMP: Il dure à peu près quatre secondes. Après, quelqu'un me demande les toilettes.` },
    { q: 'Je vous laisse travailler.', end: 1 },
  ]);
}
async function p3Fiches() {
  const vus = [1, 2, 3, 4].filter(i => F['p3_k' + i] || F['p3_s' + i]).length;
  if (vus < 4) return D(vus ? `EMP: Si vous voulez. Moi, on ne me répond plus. Frappez, écoutez, et regardez les chaussures. Les gens mentent, mais pas par les pieds.` : 'EMP: Oh oui ! Je n\'ose plus frapper. La dernière fois, on m\'a demandé un sandwich, et j\'ai pleuré.\nEMP: Regardez les chaussures. Les gens mentent, mais pas par les pieds.');
  const ok = await essai('deduction', { titre: 'Quatre fiches pour Dijon', aide: 'Cliquez une case pour changer la réponse. Il y a une profession de trop.', sujets: ['Compartiment 1', 'Compartiment 2', 'Compartiment 3', 'Compartiment 4'], cases: ['Un placier en apéritifs', 'Un ministre', 'Une institutrice et son oiseau', 'Un acteur', 'Un témoin de profession'], bon: [4, 0, 2, 3], indices: ['Au 1, on n\'a « rien vu, enfin, pas encore ». Et on revient de Lisbonne.', 'Au 2, on parle de l\'eau comme d\'un sujet délicat.', 'Au 3, il y a deux voix, de la craie, et des coups de bec.', 'Au 4, on répète la même phrase, de plus en plus grave, dans des souliers neufs.', 'Aucun ministre ne laisse ses chaussures à la porte. Il aurait peur qu\'on les lui prenne.'], non: 'EMP: Non, là, le 2 va se plaindre. Le 2 se plaint toujours.' });
  if (!ok) return D('EMP: Ce n\'est pas grave. Réécoutez. Moi, j\'ai les toilettes du fond à déboucher.');
  F.p3_liste = 1; await D(`EMP: « Témoin de profession. » C'est un métier, ça ?
Depuis Lisbonne, oui. Et au 4, vous avez un acteur.
EMP: Il a signé « docteur Jones ». Il m'a même demandé si je voulais le garder, l'autographe.
Vous l'avez gardé ?
EMP: Je l'ai tamponné.
*geste EMP 5
EMP: Merci, monsieur. Vous m'avez gagné quatorze minutes. Je vais en dormir douze, et garder les deux autres pour les fêtes.
*pts p3_liste 10`);
}
async function p3Porte1() {
  if (!F.p3_liste) { F.p3_k1 = 1; return D(F.p3_k1b ? 'TLA: C\'est pour la répétition ? On m\'avait dit Tunis !' : '*set p3_k1b\n*sfx coup\nTLA: Je dors ! Je n\'ai rien vu !\n*wait 300\nTLA: Enfin... pas encore.'); }
  await tree('p3_temoin', [
    { q: 'C\'est moi. Le docteur Jones.', if: () => F.p3_moustache && !has('gl_stylo') && !F.p3_page, keep: 1, a: () => p3TemoinRuse() },
    { q: 'Vous étiez vraiment à Lisbonne ?', a: () => p3TemoinVerite() },
    { q: 'Vous n\'avez jamais peur de vous tromper ?', a: 'TLA: J\'ai une méthode. Je dis toujours que l\'homme avait un chapeau. À tous les coups, il y en a un.\nTLA: Et je pleure à la troisième question. Avant, ça fait comédie. Après, ils sont partis déjeuner.' },
    { q: 'Rendormez-vous, madame.', end: 1 },
  ]);
}
async function p3TemoinVerite() {
  await D(`TLA: Certainement, monsieur ! J'ai vu le docteur Jones tirer. J'étais au café d'en face.
Où étiez-vous, le soir du 1er juin ?
TLA: ... À Vierzon. Chez ma sœur. Mais je l'ai très bien vu.
TLA: On m'envoie un papier, je l'apprends, je prends le train. Vingt francs. Trente, s'il pleut. Celui-ci est déjà rempli : « J'ai vu, le 23 juin, à six heures cinquante-sept. »
Nous sommes le 21.
TLA: Oui, ils sont très en avance. C'est reposant.
Vous savez ce que vous aurez vu ?
TLA: Un bateau. C'est écrit : « avec émotion ».`);
  const i = await choose(['Et si, cette fois, vous regardiez pour de bon ?', 'Donnez-moi ce papier.', 'Bonne nuit, madame.']);
  if (i === 2) return D('TLA: Bonne nuit. Je ne vous ai pas vu. C\'est gratuit.');
  if (i === 1) { F.temoin = 'papier'; return D(`*sfx papier
Un papier gris passe sous la porte.
« J'ai vu, le 23 juin, à six heures cinquante-sept, le docteur Jones, sur le quai, qui riait. » Signé, tamponné, daté d'après-demain.
TLA: Et moi, qu'est-ce que je vais dire ?
Rien. Ce sera un bon début.
*pts p3_temoin 5`); }
  F.temoin = 'regarde'; await D(`*wait 400
TLA: Regarder ?
Vous serez sur le quai, vendredi, à l'aube. Regardez ce qui se passe, et racontez-le. Sans papier.
*wait 500
TLA: En vingt ans, on ne m'a jamais demandé ça.
TLA: J'ai de très bons yeux, vous savez. De loin, surtout. Je croyais que ça ne servait à rien.
*pts p3_temoin 5`);
}
async function p3Porte2() {
  F.p3_k2 = 1; if (!F.p3_k2b) return D('*set p3_k2b\n*sfx coup\nTGA: Rrrrr... Hein ? Avec de l\'eau ? Vous voulez le tuer, ce verre ?\nTGA: Rrrrr...');
  await tree('p3_garrigue', [
    { q: 'Pardon de vous réveiller.', a: 'TGA: Je ne dormais pas, je goûtais ! Garrigue, apéritifs. Anis, gentiane, quinquina. Je fais tout le littoral.\nTGA: Sans eau, c\'est un remède. Avec eau, c\'est un paysage.' },
    { q: 'Vous avez entendu votre voisin du 4 ?', a: 'TGA: Celui qui fait des vocalises ? Il a commencé à Melun. « Je n\'ai peur de rien. » À Sens, il était presque bon. À Joigny, il en a trop fait.\nTGA: À Laroche, j\'ai applaudi. Il a tapé dans la cloison. Vexé !' },
    { q: 'Il paraît que vous vous plaignez ?', a: 'TGA: Moi, me plaindre ? Le lit est court, le train est long, et il manque un glaçon. Je constate !' },
    { q: 'Bonne nuit.', end: 1 },
  ]);
}
async function p3Porte3() {
  F.p3_k3 = 1; if (!F.p3_k3b) await D(`*set p3_k3b
*sfx coup
TPR: Oui ? Coco, tais-toi. Excusez-le, monsieur. Il répète tout ce qu'il entend à travers la cloison.
TCO: « Je n'ai peur de rien ! Sauf des... sauf des... Ne me soufflez pas ! »
TPR: Il dit cela depuis Melun. Je suis institutrice, et je n'arrive pas à trouver la suite.
Des serpents.
TCO: « Des serpents ! »
TPR: Oh, merci. Il va enfin pouvoir passer à autre chose.`);
  await tree('p3_coco', [
    { q: 'Que répète-t-il d\'autre ?', a: `TPR: Des choses qu'on n'apprend pas aux enfants. Coco ? Montre au monsieur.
TCO: « Demain, je pleure de l'œil gauche ! Demain, je pleure de l'œil gauche ! »
TCO: « Les réveils, c'est pour le grand soir ! Un par témoin ! »
TPR: Vous voyez. Ça n'a aucun sens.
J'aimerais bien.` },
    { q: 'Vous allez à Tunis ?', a: 'TPR: À Marseille. Je ramène Coco à mon frère, il est douanier. Il l\'avait prêté au tribunal, comme preuve.\nEt alors ?\nTPR: Il a été cru. Pas mon frère. L\'oiseau.' },
    { q: 'Coco, qui es-tu ?', a: 'TCO: « Docteur Jones ! Archéologue ! »\nTPR: Il apprend vite.\nIl y en a donc trois, dans ce train.' },
    { q: 'Bonne nuit à tous les deux.', end: 1, s: 'Bonne nuit, mademoiselle. Bonne nuit, Coco.', a: 'TCO: « Dommage ! »' },
  ]);
}
async function p3Porte4() {
  if (F.p3_fuite) return D('Il n\'y a plus personne. Le courant d\'air répond à sa place.'); F.p3_k4 = 1;
  if (!F.p3_k4b) return D('*set p3_k4b\n*sfx coup\nVOI: Occupé ! Je suis souffrant ! Les dents !\n*wait 300\nVOI: ... « Je n\'ai peur de rien. » Non. Plus grave. « Je n\'ai peur... de rien. »\nC\'est ma voix. Avec une meilleure diction.');
  await D(F.p3_liste ? `Ouvrez. C'est moi.
FJO: Non, c'est moi !
Je suis Indiana Jones.
FJO: Eh bien, justement, moi aussi, et je suis arrivé le premier !
LEI: Il marque un point.` : 'VOI: Je vous dis que j\'ai mal aux dents !\nLaquelle ?\nVOI: ... Toutes ! Mais elles sont magnifiques !');
}
async function p3LeilaTrain() {
  await tree('p3_lei2', [
    { q: 'Comment le faire sortir ?', if: () => F.p3_liste && !F.p3_fuite, keep: 1, a: () => D(parVoie({
      ruse: !F.p3_moustache ? 'LEI: Vous vouliez leur servir de meilleurs faux que les leurs. Vous avez sa moustache, son texte et ses réveils. Il ne vous manque que son manque de goût.' : !has('gl_stylo') && !F.p3_page ? 'LEI: La dame du 1 attend un docteur à moustache. Allez vous faire attendre.' : !F.p3_page ? 'LEI: Il n\'a que six pages, et la dernière s\'arrête au milieu. Si j\'étais lui, je ne vivrais que pour la septième.' : 'LEI: Glissez-la sous la porte. Et ne soupirez pas, il reconnaîtrait un critique.',
      equipe: `LEI: On leur a dit : « Quand ça sonne, vous sortez. » Alors, faisons sonner.
LEI: Il y a un tableau de sonnettes au bout du couloir. Quatre fils arrachés. Vous posez un réveil dessus, je vous dis comment on les rebranche.
LEI: Le tableau est tout près du 4. Donc le fil du 4 est le plus court, et celui du 1 est le plus long. L'électricité est une chose honnête.`,
      action: `LEI: Sa porte est fermée. Je suppose que vous pensez à la fenêtre.
Je pense toujours à la fenêtre.
LEI: Le toit passe au-dessus de tous les compartiments. Il est humide, il est bombé, et il va à cent dix à l'heure.
Vous essayez de me décourager ?
LEI: Je vous décris le toit.` })) },
    { q: 'Et s\'il n\'était pas seul ?', a: 'LEI: J\'ai écouté la cloison. Une respiration, un miroir, et beaucoup d\'adjectifs. Il est seul.' },
    { q: 'Vous dormez bien, dans les trains ?', a: `LEI: Mon père disait qu'un train est un gros poste de radio. Ça grésille, ça siffle, et de temps en temps on reçoit une ville.
LEI: J'ai fait Tunis-Sfax toute mon enfance, la joue contre la cloison. Je connais la voix de chaque pont.` },
    { q: 'Que dira-t-on à Tunis ?', a: 'LEI: La vérité. J\'ai peur que ça ne suffise pas. La vérité n\'a pas de papier à en-tête.' },
    { q: 'J\'y vais.', end: 1 },
  ]);
}

/* ---------- la voie de la ruse ---------- */
async function p3Moustache() {
  if (F.p3_moustache) return D('Elle est dans ma poche, avec son papier de soie. Elle ne servira qu\'au bon moment. Je comprends mieux l\'humeur de cet homme.');
  if ((F.voie || 'ruse') !== 'ruse') return D(voie('equipe') ? 'LEI: Non. Nous avions dit : à deux. À deux, sans moustache.' : 'LEI: Non. Vous seriez incapable de tenir un rôle plus d\'une minute. Vous finiriez par frapper quelqu\'un.');
  if (G.s.room !== 'par_couloir') return D('LEI: Pas ici. Il y a des enfants.');
  F.p3_moustache = 1; await D(`*pose face
Je me regarde dans la vitre. J'essaie la moustache. Un peu à gauche. Un peu à droite.
*wait 400
LEI: C'est affreux. On dirait vous, en menteur.
C'est l'idée.
Elle tombe dans ma main. La colle a trop voyagé. Il faudra la tenir du bout du doigt, comme si je réfléchissais.
LEI: Alors ne la sortez que devant la porte. Personne ne vous croira si vous réfléchissez trop longtemps.
LEI: Redressez-vous. Souriez comme si on vous photographiait. Et ne finissez pas vos phrases, il ne doit pas en avoir beaucoup.
Je me fais passer pour un homme qui se fait passer pour moi. Je crois que j'ai la tête qui tourne.
*pts p3_moustache 5`);
}
async function p3TemoinRuse() {
  await D(`*sfx coup
Je pose la moustache, un doigt dessus.
C'est moi, madame. Le docteur Jones.
TLA: Encore ! ... Oh. La moustache. Pardon, docteur ! On m'avait prévenue : « Petite moustache, air satisfait. » Je n'ouvre pas, je suis en bigoudis.
TLA: Je sais tout par cœur. « Il riait, monsieur l'inspecteur. Il riait ! » Vous rirez de quel côté ?`);
  for (; ;) { const i = await choose(['Du côté de la mer.', 'Je ne ris jamais.', 'Du côté du photographe.']); if (i === 2) break; await D(i ? 'TLA: Mais c\'est dans mon texte ! Vous n\'allez pas me changer mon texte !\nQue répondrait un homme qui achète un miroir de poche ?' : 'TLA: On ne verra rien, du côté de la mer. On m\'a dit que vous étiez un professionnel.\nJe pense trop comme moi. Il faut penser comme lui.'); }
  await D(`Du côté du photographe. Toujours.
TLA: Ah, voilà un artiste ! Et mon réveil ? On m'a promis un réveil. « Quand il sonne, vous avez tout vu. »
*sfx tic
Le voici. Il me faudrait votre signature. Vous avez de quoi écrire ?
TLA: Le stylo qu'ils m'ont donné. Gardez-le, il écrit gris. J'avais l'impression de signer de la poussière.
*set p3_don
*give gl_stylo
La même encre que sur les six pages.
*wait 300
Six pages. Et la dernière s'arrête au milieu d'une phrase.
*pts p3_stylo 5`);
}
async function p3PageSept() {
  if (F.p3_page) return D('La page sept existe déjà. Une page huit, ce serait de la vanité. La mienne.');
  const ok = await essai('faux', { titre: 'La page sept', aide: 'Écrivez-lui une scène à laquelle il ne puisse pas résister. Cliquez une ligne pour la changer.', entete: 'Page sept. Scène du toit.', signature: 'La Direction', bouton: 'Sécher l\'encre',
    lignes: [{ nom: 'Décor', choix: ['Un salon bourgeois.', 'Le toit du wagon, la nuit.', 'Un désert.'], bon: 1, non: 'Il n\'y a ni salon ni désert dans ce train. Je veux qu\'il sorte.' },
      { nom: 'Costume', choix: ['En pyjama.', 'Blouson, chapeau, mains vides.', 'Blouson, chapeau, et la valise.'], bon: 2, non: 'Et la valise ? C\'est elle que je veux voir dehors.' },
      { nom: 'Action', choix: ['Il attend, de profil, dans le vent.', 'Il range ses affaires.', 'Il saute du train.'], bon: 0, non: 'Il faut qu\'il ait envie de la jouer, cette scène. Et qu\'il y survive.' },
      { nom: 'Réplique', choix: ['« Au secours. »', '« Demain m\'appartient. »', '« Bonsoir. »'], bon: 1, non: 'Il lui faut une phrase qu\'il ait envie de dire deux fois.' },
      { nom: 'Fin', choix: ['Il meurt.', 'Noir.', 'Applaudissements.'], bon: 2, non: 'Un acteur lit toujours la dernière ligne en premier.' }] });
  if (!ok) return D('Non. À sa place, je resterais au lit. Il faut écrire pour lui, pas pour moi.');
  F.p3_page = 1; await D(`« Le toit du wagon, la nuit. Il attend, de profil, dans le vent. "Demain m'appartient." Applaudissements. »
*sfx papier
LEI: C'est très mauvais.
Il va adorer.
LEI: Vous écrivez exactement comme eux.
*wait 300
Oui. C'était facile. Je n'aime pas que ce soit facile.
*lose gl_role gl_stylo
*give gl_page7
*pts p3_page 10`);
}
async function p3GlisserPage() {
  F.p3_fuite = 1; await D(`*pose crouch
*sfx papier
Je glisse la page sept sous la porte. Je frappe un coup, et je m'écarte.
*lose gl_page7
*wait 600
FJO: « Page... sept. »
*wait 400
FJO: Il y a une page sept !
FJO: « De profil, dans le vent. » Oh. Oh, mais c'est très beau. « Applaudissements » ! Ils l'ont écrit ! C'est dans le texte !
*sfx bois
*sfx vent
On entend une chaise qu'on déplace, une fenêtre qu'on baisse, et un homme qui fait des vocalises.
LEI: Il y va ? Avec la valise ?
Il y va. Il est consciencieux.
LEI: J'ai presque de la peine.
TCO: « Demain m'appartient ! Demain m'appartient ! »
*music poursuite
*pts p3_fuite 5`);
}

/* ---------- la voie de l'équipe ---------- */
async function p3Sonnettes(pose) {
  if (F.voie !== 'equipe') return D('Quatre sonnettes en panne. Si je les répare, quelqu\'un appellera le cheminot. Il ne mérite pas ça.');
  if (F.p3_fuite) return D('Il a bien travaillé. Laissons-le refroidir.'); if (!F.p3_liste) return D('LEI: On pourrait faire sonner toute la voiture. Mais j\'aimerais savoir qui va sortir de chaque porte avant de les ouvrir.');
  if (!pose && !F.p3_reveilPose) return D('LEI: Il nous faut quelque chose qui déclenche la sonnerie toute seule, à l\'heure exacte. Quelque chose qui fasse tic-tac.');
  if (!F.p3_reveilPose) { F.p3_reveilPose = 1; await D(`*sfx tic
Je cale un réveil sur le tableau. Leïla dénude les fils avec les dents.
LEI: Le marteau du réveil ferme le circuit. Le circuit fait sonner les quatre compartiments. Et tout le monde croit que c'est l'heure.
LEI: Le tableau est tout près du 4. Alors regardez la longueur des fils. Le plus court va au plus proche.
Et si je me trompe ?
LEI: Alors c'est vous qui sonnez.`); }
  const ok = await essai('branche', { titre: 'Le tableau des sonnettes', aide: 'Le tableau est à côté du compartiment 4. Reliez chaque sonnette au fil qui a la bonne longueur.', g: ['Compartiment 1', 'Compartiment 2', 'Compartiment 3', 'Compartiment 4'], d: ['Fil vert, court', 'Fil rouge, très long', 'Fil bleu, très court', 'Fil jaune, long'], bon: [1, 3, 0, 2], bouton: 'Avancer le réveil', non: 'Une seule sonnette tinte. Celle du 2. « Ce n\'est pas moi ! » dit le 2.' });
  if (!ok) return D('LEI: Reprenez. Le 1 est à l\'autre bout de la voiture. Il lui faut beaucoup de fil.');
  F.p3_fuite = 1; await D(`LEI: J'avance les aiguilles. Vingt-trois heures cinquante-six. Prêt ?
Non.
LEI: Moi non plus. Maintenant.
*sfx cloche
*shake 6
*sfx cloche
Quatre sonnettes, un réveil, et un perroquet.
TLA: C'est l'heure ! J'ai tout vu ! Il riait ! Il riait !
TGA: Quoi ? On est arrivés ? Déjà ? Il est tiède !
TCO: « Le grand soir ! Le grand soir ! »
TPR: Coco ! Les enfants dorment !
Il n'y a pas d'enfants.
EMP: Billets, s'il vous plaît ! Non ! Pardon ! Je dormais !
*wait 300
La porte du 4 s'ouvre d'un coup.
*entre FJO 1428 850 l 1475,806
*geste FJO 7
FJO: J'y suis ! J'y suis ! C'est à moi ? C'est à...
*wait 400
FJO: ... Ah. C'est vous.
C'est moi.
*sort FJO 1475,806
*sfx porte
*sfx vent
Il a claqué la porte, il a baissé sa fenêtre, et on l'entend marcher au-dessus de nos têtes. Avec la valise.
LEI: Montez. Moi, je vais au fourgon. Le chef de train a une corde qui va jusqu'au sifflet, et je vois la voie avant vous.
LEI: Écoutez les coups. Ils sont sur la plaque émaillée. Quand je siffle, vous faites ce qui est écrit, et vous ne discutez pas.
Je ne discute jamais.
LEI: Vous venez de le faire.
*vers LEI 200 930
*set p3_leiPartie
*music poursuite
*pts p3_fuite 10`);
}

/* ---------- la voie de l'action, et la fenêtre pour tous ---------- */
async function p3Fenetre() {
  if (F.p3_fuite) { if (F.voie === 'equipe' || !F.p3_monte) await D(`*sfx vent
Un pied sur le strapontin, un genou sur le cadre. Il y a toujours un moment, dans mes voyages, où je me retrouve sur le toit.
EMP: Il est dangereux de se pencher au-dehors, monsieur !
C'est pour ça que je sors entièrement.`); F.p3_monte = 1; return 'par_toit_train'; }
  if (!F.p3_liste) { await D('Avant de sortir par une fenêtre, j\'aime savoir par laquelle je vais rentrer. Il faut d\'abord trouver son compartiment.'); return null; }
  if (F.voie !== 'action') { await D(voie('equipe') ? 'LEI: Nous avions dit : à deux. À deux, on commence par l\'intérieur.' : 'LEI: Par la fenêtre ? Vous aviez dit que nous allions mentir. C\'est beaucoup moins haut.'); return null; }
  if (!F.p3_elan) { F.p3_elan = 1; await D(`Le strapontin fait une marche. La fenêtre descend jusqu'en bas.
*sfx vent
LEI: Vous avez un plan ?
Courir jusqu'au-dessus du 4. Descendre par sa fenêtre. Être surpris de le trouver là.
LEI: Et s'il y a un tunnel ?
Alors je serai surpris plus tôt.
LEI: Quand j'ai choisi les pansements, j'ai pris les grands.`); }
  const ok = await essai('course', { theme: 'train', duree: 24, vitesse: 1, fond: 'bg_par_toit_train', titre: 'Sur le toit du rapide' });
  if (!ok) { await D(`*shake 10
*sfx coup
Une aération, puis le ciel, puis une main. Leïla m'a rattrapé par la sacoche.
LEI: Vous êtes parti du mauvais côté.
Je reconnaissais le terrain.
EMP: Il est interdit de voyager sur les marchepieds, monsieur !`); return null; }
  F.p3_fuite = 1; F.p3_monte = 1; await D(`*sfx vent
Au-dessus du 4, je me couche, j'attrape la gouttière, et je me laisse basculer.
*sfx verre
*shake 8
Les pieds les premiers. Il était debout devant son miroir de poche, en train de lever un sourcil.
FJO: Vous ! Mais... on n'entre pas comme ça ! Il y a une porte !
Vous l'aviez fermée.
FJO: Évidemment que je l'avais fermée ! Vous êtes dangereux ! C'est écrit en page deux !
*sfx tic
Sur la couchette, il y a une grosse valise. Elle fait beaucoup de tic-tac. Nous la regardons tous les deux.
*wait 300
Nous l'attrapons tous les deux.
FJO: Lâchez ça ! C'est un accessoire ! On va me le retenir sur mon cachet !
Combien ?
FJO: ... Pardon ?
Combien vous paie-t-on, pour être moi ?
*wait 400
FJO: Quatre-vingts francs par jour. Et les repas.
C'est plus que moi.
Il profite de mon chagrin. Un coup de genou, un coup de valise, et il passe par la fenêtre que je viens d'ouvrir.
*sfx coup
*sfx step
Il court bien. Il court même mieux que moi. Il n'a jamais eu à le faire pour de vrai.
*music poursuite
*pts p3_fuite 10`); return 'par_toit_train';
}

/* ================= LE TOIT ================= */
R('par_toit_train', {
  ch: 3, libre: 1, name: 'Le toit du rapide', bg: 'bg_par_toit_train', amb: 'train', music: 'poursuite', sc: [765, 430, 1000, 600],
  walk: [[372, 775], [1905, 775], [1908, 868], [1850, 905], [1795, 960], [1745, 1040], [240, 1040], [205, 985], [318, 850]],
  obs: [],
  bgs: ['tr_ciel', 'tr_collines', 'tr_lointain', 'tr_sapins', 'tr_fumee', 'tr_toit'],
  entry: { def: [440, 880, 'r'], par_couloir: [440, 880, 'r'] },
  first: () => D(`*sfx vent
Vingt-trois heures quarante-huit. Le vent, la suie, et cinquante tonnes d'acier qui se dandinent sous mes pieds.
${parVoie({ ruse: 'Il est là-bas, tout au bout. De profil, dans le vent. Il tient la valise comme s\'il posait pour une statue.\nFJO: « Demain m\'appartient ! »\n*wait 300\nFJO: « Demain... m\'appartient. »', equipe: 'Il est tout au bout. Il a compris qu\'un train, ça a deux extrémités, et que je suis à l\'autre.\n*sfx sifflet\nUn coup bref. Leïla a trouvé la corde.', action: 'Il s\'est arrêté tout au bout. Devant lui, il n\'y a plus que la nuit. Il se retourne, et il lève les poings. Bien trop haut.\nFJO: Je vous préviens, j\'ai fait de l\'escrime ! Au théâtre !' })}`),
  actors: { fjo: { c: 'FJO', x: 1480, y: 868, flip: true, if: () => !F.p3_crochet, talk: () => p3SurLeToit(), look: tour('Un chapeau gris, un blouson noir, des gants, et une moustache qui bat de l\'aile. Il ne me ressemble pas du tout. Mais dans le journal, tout est en noir et blanc.', 'Il a peur du vide. Il le cache très bien. Il le cache mieux que moi.'), pensee: { talk: 'Aller lui parler', look: 'Me regarder de loin' } } },
  props: { valise: { img: 'pr_gl_valise', x: 1402, y: 882, h: 128, n: 'la valise', if: () => !F.p3_fin, at: [1230, 890, 'r'], look: 'Une grosse valise. D\'ici, on dirait qu\'elle contient une ruche.', take: () => D('Il la serre contre sa jambe. Il faut d\'abord s\'occuper de la jambe.'), pensee: { take: 'Prendre la valise', look: 'Écouter la valise' } } },
  hs: {
    trappe: { n: 'la trappe', p: [[0, 520], [45, 492], [258, 505], [165, 700], [358, 710], [298, 822], [0, 822]], at: [385, 860, 'l'], exit: () => { if (F.p3_fin) return 'par_couloir'; return D('Je ne redescends pas sans cette valise. Et j\'ai promis à Leïla de ne pas être raisonnable.').then(() => null); }, son: 'pas', look: 'La trappe de service. Je ne savais pas qu\'il y en avait une. Personne ne me dit jamais rien avant que je sorte par la fenêtre.', pensee: 'Redescendre|Regarder la trappe' },
    aeration1: { n: 'la première aération', p: [[768, 600], [885, 560], [1002, 600], [1002, 690], [755, 690]], at: [885, 800, 'b'], look: 'Une cheminée d\'aération. On entend très bien ce qui se dit dessous.', use: [() => D('TGA: Non, je ne me plains pas ! Je dis seulement qu\'il y a quelqu\'un sur mon toit !'), () => D('TPR: « Le corbeau et le renard », Coco. Une vraie récitation.\nTCO: « Maître Corbeau ! Applaudissements ! »'), () => D('TLA: « Je l\'ai vu. Je ne l\'ai pas vu. Je l\'ai vu. » Oh, je ne sais plus.')], pensee: { use: 'Écouter par l\'aération > Écouter encore', look: 'Regarder l\'aération' } },
    aeration2: { n: 'la seconde aération', p: [[1335, 605], [1430, 566], [1526, 605], [1518, 688], [1335, 688]], look: 'Une chaleur de cuisine. En bas, le cheminot se fait un œuf. Il l\'a annoncé dans tout le couloir.' },
    fumee: { n: 'la fumée', p: [[0, 60], [700, 90], [1300, 210], [1920, 340], [1920, 430], [1300, 330], [700, 290], [0, 330]], look: 'Elle passe au-dessus de nous en faisant de gros dos. J\'ai déjà un goût de charbon dans la bouche. C\'est moins mauvais que le café du buffet.' },
    montagnes: { n: 'les montagnes', p: [[0, 440], [430, 400], [800, 440], [1130, 375], [1450, 440], [1750, 415], [1920, 440], [1920, 495], [0, 495]], look: 'Des sommets blancs, en juin, au milieu de la Bourgogne. Soit je suis très fatigué, soit le décorateur du faubourg Saint-Denis travaille aussi pour la nuit.' },
    foret: { n: 'la forêt', p: [[270, 500], [1920, 500], [1920, 655], [1540, 655], [1500, 575], [1360, 575], [1320, 655], [1010, 655], [990, 575], [780, 575], [755, 655], [270, 655]], look: 'Des sapins, serrés, qui défilent. L\'un d\'eux a gardé un chapeau. Je ne suis pas le premier.' },
    tunnel: { n: 'l\'avant du train', r: [1790, 180, 130, 180], pri: 1, look: 'Quelque part devant, dans le noir, il y a un tunnel. Le règlement dit : « Couchez-vous. » C\'est la première fois que je suis d\'accord avec un règlement.' },
    voitures: { n: 'les voitures de tête', r: [1800, 660, 120, 90], look: 'Après cette tôle, un mètre de vide, puis une autre tôle. En dessous, des gens dorment. L\'un d\'eux nous a entendus. Il tape au plafond avec sa canne.' },
    branches: { n: 'les branches', r: [300, 330, 420, 110], look: 'Elles passent à la hauteur exacte d\'un chapeau. J\'enfonce le mien.' },
    tole: { n: 'le joint de tôle', p: [[520, 1060], [720, 745], [745, 745], [560, 1060]], look: 'Des rivets, un joint, de la rosée. Si je glisse, je sais au moins sur quoi.' },
  },
});
async function p3SurLeToit() {
  if (F.p3_fin) return; const v = F.voie || 'ruse';
  if (v === 'ruse') return p3ToitRuse(); if (v === 'equipe') return p3ToitEquipe(); return p3ToitAction();
}
async function p3ToitRuse() {
  if (!F.p3_tr) { F.p3_tr = 1; await D(`Je m'approche en applaudissant. Lentement, comme un connaisseur.
*sfx applaudir
FJO: Merci. Merci... Attendez. Qui êtes-vous ? On n'entre pas en scène comme ça !
Je pose la moustache, un doigt dessus. Il voit le chapeau, le blouson. La moustache. La même que la sienne.
Le reste, la suie du tunnel l'a repeint en noir. Il ne voit pas un visage. Il voit un costume.`); }
  const i = await choose(['Je suis Indiana Jones.', 'Je suis votre doublure.', 'Je suis le contrôleur.']);
  if (i === 0) return D('FJO: Encore un ! Ça fait quatre, ce soir, avec le perroquet !\nLa vérité ne marche pas. Elle n\'a jamais été très bonne au théâtre.');
  if (i === 2) return D('FJO: J\'ai un billet ! J\'en ai même deux ! Je les ai montrés deux fois !\nIl serre la valise. Il faut lui proposer quelque chose que tous les acteurs attendent.');
  await D(`*wait 300
FJO: Une... doublure ? À moi ?
La Direction trouve que vous prenez trop de risques.
*geste FJO 6
FJO: C'est vrai. C'est très vrai. J'ai toujours dit que j'en prenais trop. Vous avez la carrure. Un peu moins de présence, mais de loin, ça passera.
FJO: On m'en a déjà envoyé trois. Toutes avec un chapeau. Aucune ne s'était lavé la figure.
FJO: Une doublure pour quoi, au juste ?
Pour la chute.
FJO: Quelle chute ?`);
  const j = await choose(['Aucune. Rassurez-vous.', 'Celle-ci.', 'Celle de la page huit.']);
  if (j === 0) return D('FJO: Alors je n\'ai pas besoin de vous. Laissez-moi reprendre. « Demain... » Vous êtes dans ma lumière.\nIl faut qu\'il ait peur de la suite.');
  if (j === 1) return D('*pose pousse\nFJO: Hé ! Pas les mains ! On ne touche pas les mains, c\'est dans mon contrat !\nIl a reculé avec la valise. Il a de bons appuis, pour un homme de lettres.');
  await D(`FJO: Il y a une page huit ?
On ne vous l'a pas donnée ?
*wait 300
« Un tunnel. Le choc. Jones roule sur le toit. La valise s'ouvre. On ne retrouve qu'un chapeau. »
*wait 500
FJO: ... On ne retrouve qu'un chapeau.
C'est la doublure qui la joue. C'est moi. Passez-moi la valise, allez vous mettre au chaud, et revenez pour saluer.
FJO: Vous feriez ça ? Pour moi ?
C'est le métier.
*wait 300
Il pousse la valise entre nous. Il retire un gant et il me serre la main. Il a la paume glacée. Cinq doigts, une chevalière.
FJO: On ne vous remercie jamais assez, les doublures. On ne sait même pas vos noms.
Non. C'est vrai.
*pts p3_toit 15`); await p3FinToit();
}
const p3Coups = [
  { son: '*sfx sifflet\n*wait 200\n*sfx sifflet', dit: 'Deux coups courts.', bon: 1, ok: `Freinage. Je plie les genoux.
*sfx metal
*shake 10
Tout le train se tasse sur lui-même. Moi, je reste debout. Lui, il fait trois pas de valse et s'assied sur l'aération.
FJO: Comment saviez-vous ?
J'ai une amie à l'autre bout.`, non: '*shake 12\n*sfx coup\nLe train freine. Moi, non. Je refais la moitié du chemin sur le ventre, dans le mauvais sens.' },
  { son: '*sfx sirene', dit: 'Un coup long.', bon: 0, ok: `Courbe. J'attrape la main courante.
*sfx vent
Le wagon penche, le ciel aussi. Lui, il s'accroche à la valise. Ce n'est pas la valise qui tient au train.
Il a glissé de trois mètres vers moi. Nous n'avons jamais été aussi proches.`, non: '*shake 8\nLe toit se dérobe. Je me rattrape à un rivet. Un seul. Nous avons fait connaissance.' },
  { son: '*sfx sirene\n*wait 200\n*sfx sifflet\n*wait 200\n*sfx sifflet', dit: 'Un coup long, deux coups courts.', bon: 2, ok: `Tunnel.
*sfx souffle
Je me jette à plat ventre. Le noir passe au-dessus de moi avec un bruit de fin du monde.
*wait 600
Quand le ciel revient, il est couché aussi. Il n'a plus de chapeau. Il a l'air tout à coup d'un homme de cinquante ans qui voudrait rentrer chez lui.
FJO: J'ai vu passer une pierre. À ça. Avec une date dessus. 1849.`, non: '*sfx coup\n*shake 14\nQuelque chose de très ancien et de très dur emporte mon chapeau. Je le retrouve deux wagons plus loin. Recommençons.' },
];
async function p3ToitEquipe() {
  if (!F.p3_te) { F.p3_te = 1; await D(`Il a dix pas d'avance, et le vent dans le dos. Moi, j'ai une ingénieure pendue à une corde de sifflet.
FJO: N'avancez pas ! Je connais ce toit ! J'y suis depuis cinq minutes !
LEI: J...ones ! Éc...outez !`); }
  while ((F.p3_ci || 0) < p3Coups.length) {
    const q = p3Coups[F.p3_ci || 0]; await D(q.son + '\n' + q.dit); const i = await choose(['Tenir la main courante.', 'Plier les genoux.', 'Me coucher.']);
    await D(i === q.bon ? q.ok : q.non); if (i === q.bon) F.p3_ci = (F.p3_ci || 0) + 1; else return D('C\'était écrit sur la plaque émaillée. Deux coups courts, le frein. Un coup long, la courbe. Un long et deux courts, le tunnel. Je repars.');
  }
  await D(`Je me relève. Je lui tends la main. Il la regarde comme si c'était un accessoire.
Il la prend quand même.
FJO: Vous l'entendez, vous ? Votre amie ?
Très bien.
FJO: Moi, on ne m'a jamais rien soufflé d'aussi utile.
*pts p3_toit 15`); await p3FinToit();
}
async function p3ToitAction() {
  if (!F.p3_ta) { F.p3_ta = 1; await D(`Rendez-moi mon visage, et posez cette valise.
FJO: Jamais ! C'est le seul rôle où l'on ne m'a pas demandé d'apporter le café !
*geste FJO 5
Il jette son chapeau en arrière. Le vent le lui rend. Nous attendons qu'il ait fini.
FJO: En garde !`); }
  const ok = await essai('bagarre', { adv: 'ab_fauxjones', nom: 'Le faux Jones', force: 2, fond: 'bg_par_toit_train', x: 900, titre: 'Jones contre Jones' });
  if (!ok) return D(`*shake 10
Je me suis mis au tapis tout seul. C'est une expérience désagréable, vue des deux côtés.
FJO: J'ai gagné ? ... J'ai gagné ! Vous avez vu ? Il n'y avait personne pour voir !
Je me relève. J'ai le menton solide. Lui aussi, apparemment. On recommence.`);
  await D(`*sfx coup
*shake 8
Un droit, à la moustache. Elle s'envole. Nous la regardons partir.
*wait 400
FJO: Aïe... Vous frappez vraiment. Vous frappez vraiment les gens !
Vous aussi. Vous avez une bonne gauche.
FJO: C'est vrai ? Vous le pensez ?
*wait 300
FJO: On ne me fait jamais de compliments. On me dit : « Plus à droite. » On me dit : « Taisez-vous, vous ressemblez mieux. »
Il est assis au bord du toit, le nez rouge, sans moustache. Il a l'air de quelqu'un, tout à coup.
*pts p3_toit 15`); await p3FinToit();
}
async function p3FinToit() {
  await D(`*wait 400
*sfx tic
La valise.
FJO: Quelle heure est-il ?
*wait 300
*sfx cloche
*shake 8
*sfx cloche
Vingt-trois heures cinquante-sept. Trente réveils sonnent en même temps, dans une valise, sur le toit d'un train.
*sfx cloche
${p3Reste() > 1 ? 'Dans ma sacoche, les miens répondent.' : 'Dans ma sacoche, le mien répond.'} Et sous nos pieds, contre le cœur d'un cheminot qui dormait debout, un dernier.
FJO: Arrêtez-les ! Arrêtez-les ! Je n'ai pas appris cette partie !
Je m'assieds dessus. Il s'assied à côté. Nous attendons que ça passe.
*wait 700
C'est long, trente réveils.
FJO: C'est pour les témoins. Un chacun, dans tous les ports. On m'a dit : « Pour le grand soir. Pas celui-ci. Un autre. »
Et vendredi ? Vous avez quoi, à faire, vendredi ?
FJO: Une petite scène. Je suis sur le quai, à La Goulette, à l'aube. Un bateau coule, au loin. Je ris, et je m'en vais. Trois répliques.`);
  const i = await choose(['Il y aura cent douze personnes sur ce bateau.', 'Qui vous paie ?', 'Où est le professeur Vale ?']);
  if (i === 0) { F.fjo_doute = 1; await D(`FJO: Des figurants.
Des passagers.
FJO: Non. Non, non. On m'a montré la maquette. Elle est dans une bassine. Il y a de petites cheminées.
Cent douze billets. C'est dit sur le cylindre. Ils ont gravé la nouvelle avant l'accident.
*wait 800
Il ne dit rien. C'est la première fois.
FJO: J'ai vu ce chiffre. Sur la feuille de paie. « Cent douze. » J'ai cru que c'était la régie qui exagérait.
*wait 500
FJO: Je... Il faut que je réfléchisse. Je ne fais jamais ça debout.
*pts p3_doute 5`); }
  else if (i === 1) { F.fjo_doute = 0; await D(`FJO: Un grand monsieur très pâle. Il a une montre sans aiguilles. Je lui ai demandé l'heure, un jour. Il m'a répondu : « Celle que je veux. »
FJO: Il ne m'a jamais dit bonjour. Il me dit : « Tournez-vous. »
Et vous vous tournez.
*wait 300
FJO: Quatre-vingts francs par jour, monsieur. Et les repas. Vous vous tourneriez aussi.`); }
  else { F.fjo_doute = 0; await D(`FJO: Le vieux monsieur triste ? Il m'a fait travailler votre voix. Trois semaines. Il me reprenait sur les silences. « Jones se tait mieux que cela. »
FJO: Un matin, il m'a dit que j'avais un beau timbre, et il a pleuré. Ensuite, on l'a mis sur un bateau. Vers l'est. Je ne sais pas lequel. On m'a dit : « Tournez-vous. »`); }
  await D(`Il se lève. Il époussette son blouson noir. Il a retrouvé un peu de son menton.
Rasseyez-vous. Vous descendez avec moi à Marseille.
FJO: Ah non. Vous comprenez, il y a encore une scène, et un artiste ne...
*sfx metal
*wait 200
À l'entrée des petites gares, il y a un crochet, sur un poteau. Le train de nuit y attrape les sacs postaux sans s'arrêter.
*sfx fouet
*shake 10
FJO: Oh !
*set p3_crochet
Il fonctionne aussi dans l'autre sens.
*wait 500
FJO: On m'avait promis une doublure !
Il s'éloigne dans la nuit, pendu par la ceinture, entre deux sacs de lettres. Il a encore le réflexe de saluer.
Il est parti avec le courrier de la Côte-d'Or. En recommandé.`);
  F.p3_fin = 1; await D(`${F.voie === 'equipe' ? '*sfx sifflet\nLEI: J...ones ! Vous... êtes... là ?\nUn seul de nous deux !' : '*sfx bois\nUne tête bouclée sort de la trappe' + (F.voie === 'action' ? ', puis un sac de pansements.' : '.') + '\nLEI: Il y a combien de Jones, là-haut ?\nUn seul. Je crois que c\'est moi.' + (F.voie === 'action' ? '' : '\nLEI: Alors enlevez cette moustache.\nElle tient bien. On ne pourra pas leur reprocher la colle.')}
LEI: Et la valise ?
Trente réveils. Ils ont tout dit.
*pts p3_fin 5`); await p3Epilogue();
}
async function p3Epilogue() {
  await art('cine_03b', `N: Marseille, jeudi 22 juin, au matin. L'hydravion de Tunis quitta l'eau avec un quart d'heure de retard.
LEI: Trente réveils. Tous les mêmes, tous à l'heure. Vous savez ce que ça me rappelle ?
G: Une horlogerie.
LEI: Un émetteur. Une seule horloge, et trente personnes qui répètent.
N: Le cheminot les avait accompagnés jusqu'au ponton. Il portait les bagages. Il avait demandé, en rougissant, s'il pouvait garder le sien.
G: Il y a un homme qui me ressemble, quelque part en Bourgogne, dans un sac de lettres.
LEI: Il reviendra ?
G: Il lui reste trois répliques. Je n'ai jamais vu un acteur renoncer à trois répliques.
N: Dessous, la mer était très calme. Il restait une journée et une nuit.
LEI: Vous ne regardez pas par le hublot ?
G: Je regarde les réveils. C'est la première fois que je voudrais qu'ils aient tort.`);
  await suivant('G: Tunis. Un port, un bac, et cent douze personnes à qui il va falloir gâcher les vacances.');
}
