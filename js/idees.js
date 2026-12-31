'use strict';
/* Mauvaises idées qui se tiennent : une clé sur la mauvaise serrure, un levier là où il ne faut pas… Elles méritent mieux qu'un objet barré.
   IDEES({ piece: { cible: { objet: 'réplique' } } }) complète les on: {} des chapitres, sans jamais en remplacer un ;
   « at » dit où se tenir quand la cible n'en avait pas besoin jusque-là. À charger après les chapitres. */
function IDEES(L) {
  for (const r in L) for (const id in L[r]) {
    const R = ROOMS[r], t = R && (R.hs[id] || R.props[id] || R.actors[id]); if (!t) throw new Error(`idées : ${r}.${id} n'existe pas`);
    t.on = t.on || {};
    for (const o in L[r][id]) { if (o === 'at') { if (t.at) throw new Error(`idées : ${r}.${id} a déjà sa place`); t.at = L[r][id].at; continue; } if (o !== 'fouet' && !ITEMS[o]) throw new Error('idées : objet inconnu ' + o); if (t.on[o]) throw new Error(`idées : ${r}.${id} répond déjà à ${o}`); t.on[o] = L[r][id][o]; }
  }
}
if (typeof globalThis !== 'undefined') Object.assign(globalThis, { IDEES });

IDEES({
  /* chapitre 0 */
  lis_tram: {
    banquette: { pince: "Un poinçon en forme de lune, dans du bois verni. Dans cent ans, un collègue écrira trois chapitres sur ce trou. Je m'abstiens." },
    frein: { pince: "La pince fait des trous. Je ne connais aucun frein que ça améliore." },
  },
  lis_verriere: {
    service: { cle13: "Le numéro 13 ouvre un casier, pas un musée. Ils ont tout de même pensé à ça." },
    buste: { reveil: "Auguste s'est offert un mois entier. À celui-ci, je propose un réveil. Il n'a pas l'air de trouver le compte." },
    echelle: { cable: "Attacher l'échelle, pour qu'on ne la vole pas. L'inverse de ce qu'on fait d'habitude avec une échelle dans un musée." },
  },
  lis_statues: {
    v2: { reveil: "Réveiller une dame de pierre. Elle dort debout depuis un siècle, et j'ai vu des étudiants mal le prendre au bout d'une heure." },
  },
  lis_tresor: {
    vitrine: { cable: "Attacher la vitrine. Elle n'a pas l'intention de s'en aller, et moi, si." },
  },
  lis_toits: {
    cheminee: { photo: "Cette photo prouve que j'y étais. La brûler prouverait que j'y étais, et que j'ai eu peur." },
  },
  /* chapitre 1 */
  par_cafe: {
    toile: { photo: "Je tiens la photo devant la toile peinte. De la table du fond, elles ont l'air aussi vraies l'une que l'autre. Voilà une pensée que je range avec la photo." },
    gueridon: { cuillere: "Je relis ses comptes dans la cuillère, à l'envers. On lui doit de l'argent, et le bateau rentre au port." },
  },
  par_quai: {
    porte: { cle_trefle: "Un trèfle, sur la porte de l'Institut. Les Immortels ne comptent pas sur la chance." },
    boite3: { cle_service: "La clé de l'Institut, dans le cadenas d'un bouquiniste. Elle est trois fois trop grande. Vale avait le sens de l'humour, mais pas à ce point." },
    sacs: { lanterne: "Elle vient de là. La nuit, elle empêche les cyclistes de mourir pour la défense passive. Il fait jour. Je la garde." },
  },
  par_reserve: {
    telephone: { mot_vale: "« Allô ? Un professeur en retard, ou en caisse. » La demoiselle me passerait les objets trouvés. Elle n'aurait pas tort." },
  },
  par_institut: {
    cage: { mot_vale: "« Le reste est sous clé, et la clé est classée. » Le reste, c'est ici. Pour la clé, il faudra demander aux tiroirs." },
    fichier: { cle_cage: "Les tiroirs n'ont pas de serrure. On fait confiance aux lecteurs. C'est tout le drame des bibliothèques." },
    table: { lanterne: "Lire à la lanterne rouge. Les vieux papiers n'y verraient aucun danger. Moi, je n'y verrais aucune lettre." },
  },
  /* chapitre 2 */
  par_amphi: {
    ecran: { plaques: "Je colle la plaque sur l'écran. On voit très bien le carton. Il manque une lampe et une lentille entre les deux, c'est-à-dire tout." },
    acropole: { crayon: "Un crayon sur un tableau noir. Le doyen m'a déjà vu faire pire, mais jamais devant Athènes." },
  },
  par_bureau: {
    carte: { at: [910, 775, 'b'], crayon: "Je n'écris pas sur les cartes des autres. Sur les miennes, c'est déjà assez grave." },
    tessons: { bouton: "« Rome, sept collines, sept tessons. » J'en ajoute un, noir, à quatre trous. Huitième colline, époque incertaine. Je le reprends avant qu'on me publie." },
    piles: { crayon: "Corriger les copies à sa place. Il mettait de bonnes notes à tout le monde. Il ne m'a laissé que le bout rouge, et il est usé." },
  },
  par_drouot: {
    chaises: { catalogue_par: "Je pose le catalogue sur une chaise, pour la retenir. À Drouot, une chaise retenue, c'est presque une enchère. Je le reprends." },
    baignoire: { bourse: "Quatre cents francs pour une baignoire où l'on meurt. J'en ai une à la maison où l'on a seulement froid." },
  },
  par_atelier: {
    soufflerie: { courroie: "Je pourrais la lui rendre. Le feu serait content. Mais je n'ai pas traversé Paris pour chauffer l'atelier." },
    vitrine: { cylindre: "Un vrai mensonge, au milieu de faux qui avouent. Je ne leur fais pas ça." },
  },
  /* chapitre 3 */
  par_gare: {
    guichets: { gl_valise: "La laisser à la consigne ? Le guichet est fermé, et ce qu'il y a dedans n'a pas l'air de vouloir attendre la réouverture." },
    mallesB: { gl_valise: "Une valise qui fait tic-tac, à côté d'un poulet en caoutchouc. Celui qui ouvrirait les deux ne saurait plus où rire." },
    kiosque: { photo: "La dame regarde la photo, puis moi. « Vous êtes mieux de dos. » Elle retourne à ses mots croisés." },
  },
  par_couloir: {
    strapontin: { gl_reveils: "Un réveil sous le strapontin. Il se referme déjà tout seul avec un bruit de guillotine. Inutile de lui apprendre l'heure." },
    vitre: { gl_reveils: "Les jeter par la fenêtre. Trois réveils dans un champ, à vingt-trois heures cinquante-sept. Les vaches n'ont rien fait." },
    porte1: { gl_moustache: "Glisser une moustache sous la porte. Elle a mis une heure à convaincre son miroir. Je ne vais pas tout remettre en question." },
  },
  par_toit_train: {
    aeration1: { gl_reveils: "Je laisse tomber un réveil là-dedans, et demain les journaux parlent d'une bombe. On leur mâche déjà assez le travail." },
  },
  /* chapitre 4 */
  air_tunis: {
    fontaine: { franc_voeu: "Le rendre à la fontaine. Si le vœu devait se réaliser, c'est fait. Sinon, ce n'est plus une question de monnaie." },
    pendules: { remontoir: "Un régulateur de Vienne, un œil-de-bœuf, un coucou. Je ne remonte pas un coucou que je ne connais pas." },
    etabli: { horloge_bord: "La reposer sur l'établi, et le bac repartira avec vingt minutes de mensonge. Elle reste sous mon bras." },
  },
  air_cour: {
    sante: { formulaire_sante: "Je le leur rapporte vide ? Ils me demanderaient de quoi je ne souffre pas." },
    reclam: { depeche_demain: "Réclamer contre une dépêche de demain. Le guichet me dirait de revenir quand elle sera arrivée." },
    direction: { remontoir: "Trop petite. Et on ne remonte pas une administration. On attend qu'elle s'arrête." },
    bassin: { etoffe_jaune: "La laver ? Elle déteindrait dans la conduite, et huit administrations cracheraient jaune." },
  },
  air_tour: {
    helice: { etoffe_jaune: "Un drapeau jaune sur l'hélice, visible de tout le port. En dix tours, de la charpie. Il lui faudrait un mât, et quelqu'un que cette couleur inquiète." },
    parapet: { depeche_demain: "La lâcher au vent. Elle arriverait à Malte avant le bac. Une preuve, ça se garde, surtout quand elle ment." },
  },
  air_ferry: {
    horloge: { at: [912, 900, 'b'], certificat: "L'horloge n'a pas la fièvre bleue. Elle a pire : elle est à l'heure de quelqu'un d'autre." },
    canot2: { gants_gauches: "Un pied nu dépasse, et je n'ai à lui offrir que deux mains gauches." },
  },
  /* chapitre 5 */
  air_sidi: {
    parapet: { sid_avions: "Du papier bien plié, quarante mètres de vide, un petit vent de mer. J'ai dix ans, pendant une seconde. Puis je me rappelle qu'on les a écrits pour être lus." },
    percolateur: { sid_manivelle: "Le percolateur n'a pas besoin de manivelle. Il a besoin qu'on le fasse taire." },
    glaciere: { sid_glace: "Le rendre à ses frères. Il y serait bien. Mais c'est dehors, au soleil, qu'un pain de glace trouve à qui parler." },
    fenetre: { sid_avions: "Une aviatrice ne reprend pas son courrier. Elle attend qu'on lui prouve qu'on l'a lu." },
  },
  air_cave: {
    puits: { sid_seau: "Un puits, un seau. Le geste a six mille ans, et il vient tout seul. Mais en bas, il y a un moteur électrique, et je n'ai pas soif à ce point." },
  },
  air_salle: {
    plateau: { sid_glace: "De la glace dans du thé à la menthe. Il y a des crimes qu'on ne commet pas, même chez l'ennemi." },
    ventilateur: { sid_glace: "Ajouter mon pain au baquet. Leur machine tiendrait une heure de plus. Je suis venu pour l'inverse." },
  },
  /* chapitre 6 */
  pal_chambre: {
    lit: { hot_soulier: "En Italie, un chapeau sur un lit porte malheur. Pour un soulier, je ne sais pas. Je préfère ne pas faire jurisprudence." },
    cages: { hot_journal: "Au fond d'une cage, le journal de demain ferait enfin son vrai métier. Il ne manque que l'oiseau." },
  },
  pal_hotel: {
    sibylle: { hot_journal: "Deux voyantes face à face. L'une attend une pièce, l'autre est déjà imprimée. C'est la seconde qui m'inquiète." },
  },
  pal_diner: {
    chaise: { hot_soulier: "Un soulier sur la chaise du baron. La vieille dame attend un homme entier. Je ne vais pas lui livrer un pied." },
  },
  pal_toits: {
    pigeonnier: { hot_lettre2: "Confier la lettre à un pigeon. Elle m'est adressée, et je suis là. Il ferait le tour du toit, et il me présenterait la note." },
  },
  pal_suite: {
    relief: { hot_soulier: "Je pose le soulier sur la Sicile en plâtre. Du quarante-deux. Il va de Marsala à Palerme. Des armées ont mis plus longtemps." },
  },
  pal_port: {
    citrons: { hot_lettre: "La même odeur, exactement. Ma lettre a commencé sa vie sur cette charrette. J'ai idée qu'elle voudrait finir près d'un feu." },
  },
  /* chapitre 7 */
  pal_douane: {
    tampons: { bulletin_pal: "Entré, sorti, saisi. Ces tampons-là sont faits pour les jambons. Un bulletin 22 bis se respecte : il a son service, au bout de son couloir." },
    casiers: { rouget: "Soixante-cinq cases, et un rouget dans l'une d'elles. Avant ce soir, toute la douane saurait laquelle." },
  },
  pal_bureau: {
    machine: { rouget: "Un rouget à trente à l'heure dans les murs de Palerme. Il arriverait avant sa réputation." },
  },
  pal_marche: {
    rougets: { rouget: "Le rendre à ses collègues ? Il en sait trop." },
    citrons: { citron_amer: "Je le repose au milieu des beaux. Ils se poussent un peu. Je le reprends." },
    phono: { manivelle_pal: "Elle vient de lui, je sais. Il la retrouvera. Quelque part en ville, une autre mécanique en a plus besoin." },
  },
  pal_coulisses: {
    roland: { rouget: "Roland a tenu tête à une armée. Je lui présente un rouget. Il ne baisse pas la garde." },
    toiles: { paprika_pal: "Un coucher de soleil au paprika. Le décorateur y a sûrement pensé, puis il a éternué." },
  },
  /* chapitre 8 */
  pal_garage: {
    harnais: { courroie_cir: "La raccrocher au clou. Garibaldi a tiré ce théâtre pendant dix-neuf ans. Sa sangle peut bien faire tourner une poulie." },
    scene: { masque_cir: "Mon visage sur une petite scène. J'ai déjà un comédien qui joue mon rôle. Je n'en cherche pas un second." },
  },
  pal_ruelle: {
    cierges: { brioche_cir: "Une brioche devant quatre cierges allumés. Vu du balcon, je fêterais un anniversaire." },
  },
  pal_palais: {
    clavecin: { brioche_cir: "Des miettes dans un clavecin de 1740. Il a survécu à un prince et à ses créanciers. J'éloigne la brioche." },
    cadre1: { masque_cir: "J'essaie mon visage dans le rectangle pâle. Il fait très ancêtre. Il ne me manque que le palais, et les dettes." },
  },
  pal_catacombes: {
    tarif: { plaques_cir: "Cinq plaques, cinq morts, et un loyer payable chaque année. Je préfère ne pas demander lequel est en retard." },
    m7: { brioche_cir: "Une brioche pour un cuisinier. Il la trouverait trop cuite. La mort n'a jamais rendu un cuisinier indulgent." },
  },
  pal_crypte: {
    cercueil: { brioche_cir: "Des miettes dans un cercueil. Il y dort toutes les nuits. Il m'en voudrait toute sa mort." },
    etabli: { masque_cir: "Le rendre à l'établi. Il finirait par y en avoir un troisième, et je n'arrive déjà pas à surveiller les deux premiers." },
  },
  /* chapitre 9 */
  eau_taverne: {
    ardoise: { avis_sel: "J'accroche l'avis à côté du menu. Deux textes officiels, et une faute dans chacun. Celui du thon a au moins l'excuse de la craie." },
    bonbonnes: { bonbonne_sel: "Je la pose au bout du rang. À ce rythme, Garibaldi n'aurait pas fait l'unité de l'Italie. Il l'aurait chantée." },
  },
  eau_mozia: {
    sel2: { bonbonne_sel: "Cinq litres de marsala sur trois mètres de sel. Il me faudrait une salade à la hauteur." },
    route: { laissez_sel: "Je présente mon laissez-passer à la chaussée. Elle a vingt-six siècles. Elle a vu passer des Grecs sans papiers." },
    barque: { avis_sel: "« Fermée à toute embarquation. » Je montre l'avis à la barque. Elle flotte quand même. Ça fait deux fautes." },
  },
  eau_tonnara: {
    petite: { registre: "Le brûler ? C'est la seule fois où Kessler a écrit la vérité. Ça ne chauffe pas, ça se relit." },
    pilier: { avis_sel: "L'avis ferme la lagune. Le pilier dit ce qu'elle a donné, jusqu'au quatorzième thon. Je sais lequel des deux j'aurais signé." },
  },
  /* chapitre 10 */
  eau_port: {
    bassin: { moz_casque: "Je pourrais descendre ici. Il y a un mètre d'eau. Je respirerais très bien, à genoux." },
    pressoir: { moz_cuir: "Elle vient de là. Mais le pressoir n'a plus rien à presser, et la pompe, si." },
    banc: { moz_suif: "Un banc graissé. Le prochain qui s'assoit part dans le bassin. Je garde l'idée, et le suif : il y a plus lourd à faire glisser." },
    taverne: { moz_barre: "Frapper chez la patronne avec une barre à mine. Si elle est à l'église, Dieu aussi m'entendrait." },
  },
  eau_barque: {
    volant: { moz_barre: "Une barre dans le volant, et la pompe s'arrête net. C'est un très bon sabotage. Dommage que ce soit mon air." },
    echelle: { registre: "Descendre avec le registre de Kessler. L'encre partirait, et ses reçus avec. Il serait capable de me remercier." },
  },
  eau_fond: {
    stele: { moz_notes: "Whitaker dessinait des amphores, lui aussi, mais au sec. Je compare de mémoire. Son carnet et la mer ne se fréquentent pas." },
  },
  eau_grotte: {
    galets: { moz_poisson: "Chaque visiteur laissait un caillou. Laisser un poisson de bronze, ce serait crâner. Et il a sa place plus haut, là où l'eau parle." },
  },
  eau_temple: {
    vasques: { at: [720, 905, 'b'], moz_poisson: "J'essaie la première, puis la seconde. Elles n'ont pas de bouche. Un poisson, il lui faut une bouche." },
    visage: { at: [1000, 912, 'b'], moz_poisson: "Elle a la bouche fermée, lui aussi. Ils se comprendraient. Mais il est fait pour une autre place." },
  },
  /* chapitre 11 */
  ist_quai: {
    eau: { ist_tasse: "Verser un café turc dans la Corne d'Or. Elle en a vu, des choses. Jamais rien d'aussi épais." },
    sac: { registre: "Je glisse le registre parmi les noisettes. Destination Hambourg. Kessler le recevrait avant la fin du mois. Mauvais plan, bonne adresse." },
  },
  ist_bazar: {
    calendrier: { ist_mot: "Le mot donne une heure à la turque. Le calendrier dit quand le soleil s'est couché. Ces deux-là devraient se parler. Il leur manque un cadran." },
    plateau: { ist_diapason: "La note du treizième coup, sur un gong d'un mètre, dans une rue pleine de verres de lampe. Je me retiens." },
  },
  ist_tour: {
    sphere: { ist_remontoir: "Remonter le ciel avec une clé d'horloge. Des gens ont essayé. On les a brûlés, ou on leur a donné une chaire." },
    cloche: { ist_diapason: "Le diapason contre une cloche de verre. Elle répondrait une seule fois, et en morceaux." },
  },
  ist_citerne: {
    eau: { ist_diapason: "J'approche le diapason de l'eau. Un anneau part, touche les colonnes, et revient. Ici, on ne parle à personne en particulier. Je le range." },
    grosse: { ist_lettre: "Glisser la lettre dans une fente de la colonne. Elle y tiendrait mille ans. C'est à peu près le temps qu'il lui faudrait pour me la dire en face." },
  },
  /* chapitre 12 */
  alx_terrasse: {
    chat: { alx_livre: "Je lui montre le Traité des échos. Il s'assoit dessus. C'est la plus ancienne forme de critique littéraire." },
  },
  alx_bibliotheque: {
    panierd: { alx_papyrus: "À la première lecture, j'étais arrivé à « omelette ». Ça ne suffit pas pour le ranger en cuisine." },
    absents: { carnet_vale: "Une étagère pour les livres perdus. Celui de Vale est là, bien au chaud. C'est l'auteur qui s'égare." },
  },
  alx_fouilles: {
    microscope: { alx_papyrus: "Je vois des fibres, de l'encre, et un cheveu. Un scribe d'Alexandrie perdait les siens. Enfin une certitude." },
  },
  alx_hypogee: {
    miroir: { alx_miroir: "Le miroir du dentiste devant celui du pharaon. L'un cherche la carie, l'autre le soleil. Je les sépare avant qu'ils se comparent." },
    lutrin: { alx_papyrus: "Je pose le papyrus sur le lutrin. Il glisse. Ce lutrin porte déjà sa phrase, gravée dans la pierre. C'est elle qu'il veut qu'on lise." },
    tablettes: { alx_carte: "« H. Jones. Lecteur. N'emporte rien. » Devant ces tablettes, c'est la première fois que la phrase me coûte." },
  },
  /* chapitre 13 */
  feu_quai: {
    barque: { feu_etain: "Boucher le trou avec un tuyau d'orgue. Nous coulerions quand même, mais en mesure." },
    ponton: { feu_fil: "Recoudre un ponton avec du fil d'antenne. Leïla capterait les poissons." },
  },
  feu_auberge: {
    cafetieres: { feu_cafetiere: "La remettre entre ses deux sœurs ? J'ai promis qu'elle sonnerait midi. Une cafetière n'entend pas ça tous les jours." },
    grande: { feu_etain: "Frapper la grande cloche avec un tuyau d'étain. La cloche ne sentirait rien. Le tuyau ne sentirait plus rien." },
    table: { feu_cire: "De la cire, en juillet, sur une table où l'on pose les plats chauds. Je le reprends, à deux mains." },
  },
  feu_sentier: {
    tuyaux: { feu_etain: "Le rendre au tas. Il gémit déjà quand je le plie. Avec les autres, ça ferait un chœur." },
  },
  feu_forge: {
    coulee1: { feu_cire: "Mille degrés, et un cylindre de cire. Je recule de trois pas, et je ne dirai à personne que je me suis approché." },
  },
  feu_crete: {
    coulee: { feu_cafetiere: "Du café sur une coulée de lave. C'est prêt tout de suite. Le plus long, ensuite, c'est de retrouver la cafetière." },
  },
  /* chapitre 14 */
  rou_couvent: {
    puits: { rou_petite: "Une orange au frais, à côté du vin de messe. Le premier frère qui remonte la ficelle crie au miracle, et moi je n'ai plus d'orange." },
    scriptorium: { rou_partition: "Un moine copie là-dedans depuis 1911. Cinq pages sans une note, il me les rendrait avant la soupe. Il me dirait chut aussi." },
    oranger: { rou_petite: "La remettre sur sa branche. J'ai connu des conservateurs qui promettaient ça, avec des frises." },
  },
  rou_barrage: {
    camion: { rou_petite: "Une orange dans l'échappement, et il ne démarre plus. Il ne démarre déjà plus. Quelqu'un a eu l'idée avant moi." },
    muret: { registre: "Cacher le registre de Kessler entre deux pierres. Dans mille ans, un collègue le trouverait. Il n'en croirait pas un mot." },
  },
  rou_gare: {
    bureau: { rou_cle: "Elle vient de ce clou. La rendre maintenant, ce serait de l'honnêteté mal placée." },
    voie2: { at: [1450, 790, 'b'], rou_cle: "Le cadenas est sur l'aiguille. Les wagons, eux, ne sont retenus que par l'habitude." },
    tour: { rou_etui: "Remplir l'étui au château d'eau. Un violoncelle mouillé, passe encore. Mon fouet, jamais." },
  },
  rou_camp: {
    feu: { rou_partition: "Cinq pages de silence. Elles brûleraient sans un bruit. Frère Angelo, lui, en ferait." },
  },
  vil_train: {
    wagons: { rou_drapeau: "Agiter le drapeau vers l'arrière. Les treize wagons s'arrêteraient volontiers. C'est à la locomotive qu'il faut demander." },
  },
  /* chapitre 15 */
  ter_village: {
    avis: { ter_ordre: "Un ordre pour constater, et quatre avis pour confirmer. D'habitude, deux papiers officiels se contredisent. Là, ils se soutiennent. C'est ce qui m'inquiète." },
    olivier: { ter_noyau: "Je rends le noyau à la famille. Dans deux cents ans, il fera de l'ombre. J'espérais quelque chose pour ce soir." },
  },
  ter_bureau: {
    tiroirs: { ter_cle_coffre: "Les tiroirs ne ferment pas à clé. Il n'y range que ce qu'il veut bien qu'on trouve." },
  },
  ter_carreau: {
    puits: { ter_plan_mine: "Sur le plan, c'est un trait. En vrai, c'est un trou. Le dessinateur n'a pas voulu inquiéter." },
  },
  ter_puits: {
    lueur: { ter_carbure: "Tout le carbure dans l'eau du fond. De quoi éclairer la mine entière. Une seule fois." },
  },
  ter_galerie: {
    etais: { at: [500, 806, 'b'], ter_barre: "Faire levier sur ce qui tient le plafond. J'ai eu des étudiants qui raisonnaient comme ça. J'ai gardé leurs copies." },
    poutre: { at: [980, 806, 'b'], ter_barre: "Celle-ci porte la montagne, et neuf prénoms. Je ne vais pas lui demander un effort de plus." },
  },
  ter_sanctuaire: {
    trone: { ter_carton: "Je pose l'invitation sur le trône d'Hadès. « On vendra demain. » Lui, il n'a jamais eu besoin de faire de la réclame." },
  },
  ter_temple: {
    tete: { ter_lampe_allumee: "Il dort depuis vingt-cinq siècles. Je baisse la lampe. On ne réveille pas un collègue qui a porté un toit." },
  },
  /* chapitre 16 */
  vil_grille: {
    grille: { ter_carton: "Je présente l'invitation à la grille. Elle est en fer, elle ne lit pas. Il doit y avoir quelqu'un de plus instruit dans ce mur." },
  },
  vil_cuisine: {
    fourneau: { vil_farine: "De la farine en nuage, sur un feu vif. J'ai vu un moulin partir comme ça. On a retrouvé l'âne, il n'a rien voulu dire." },
  },
  vil_vente: {
    coussins: { vil_plateau: "Du champagne sur le velours. Quatre taches, et demain vaudrait déjà moins cher. L'idée est bonne. Le serveur, lui, n'irait pas loin." },
  },
  vil_miroirs: {
    petits: { at: [1106, 882, 'b'], vil_cle_miroir: "Il n'y a pas de serrure, dans les petits. Je m'y vois chercher, sous neuf angles. Aucun n'est le bon." },
    malle: { photo: "Glisser la photo parmi ses costumes. Elle me montre de dos. C'est encore là qu'il est le plus ressemblant. Je la garde." },
  },
  vil_laboratoire: {
    carte: { catalogue: "J'ouvre le catalogue à côté de la mer. Chaque faille rouge a son numéro de lot. J'aurais préféré ne pas savoir lire une carte." },
  },
  vil_cave: {
    puits: { catalogue: "Noyer demain, en treize lots. C'est tentant. Mais c'est la seule preuve que quelqu'un l'avait mis en vente." },
  },
  vil_jardin: {
    couronnes: { catalogue: "Les rubans sont vides, et le catalogue est plein. Je ne les présente pas l'un à l'autre." },
  },
  vil_gare: {
    semaphore: { vil_casquette: "J'accroche la casquette au bras du signal. Il a tout de suite pris de l'autorité. Je la lui retire." },
    train: { vil_casquette: "Je salue la locomotive, casquette sur la tête. Elle attend un ordre, pas un costume." },
  },
  /* chapitre 17 */
  etn_refuge: {
    caisses: { etn_granit: "Le remettre avec les autres. Un caillou de plus, personne ne le verrait. Un caillou de moins non plus. C'est bien pour ça que je garde celui-ci." },
  },
  etn_bois: {
    fenetre: { etn_granit: "Casser un carreau avec un faux granit. La porte est à trois pas, et elle est ouverte. J'ai pris de mauvaises habitudes." },
  },
  etn_glaciere: {
    paille: { etn_lampe2: "Une flamme nue, un mètre de paille sèche. La glace tiendrait un bon moment. Nous, moins." },
  },
  etn_honorine: {
    forge: { etn_cires: "Douze voix de cire devant une forge. Elles avoueraient tout, d'un seul coup, et on n'aurait plus personne à interroger." },
  },
  etn_observatoire: {
    sismo1: { etn_granit: "Je laisse tomber le caillou au pied de la table. Le plancher tremble. L'aiguille, non. Je n'ai jamais vu un instrument aussi peu curieux." },
  },
  etn_cratere: {
    soufre: { etn_lampe2: "Du soufre pur, et une flamme. Je l'ai fait une fois en cours. J'ai eu une salle vide, et une lettre du doyen." },
  },
  etn_escalier: {
    inscription: { etn_lampe2: "J'approche la lampe. Le premier signe est une flamme. La sienne n'a pas vacillé depuis deux mille quatre cents ans. La mienne sent l'ail." },
  },
  /* chapitre 18 */
  etn_pont: {
    tablier: { tre_pierre: "Un balustre pour réparer un pont pareil. J'ai vu des budgets de restauration calculés comme ça." },
    amour: { catalogue: "« Demain, en treize lots. » J'ai vérifié deux fois. L'Amour n'y est pas. Kessler n'a pas dû trouver le prix." },
  },
  etn_portes: {
    cables: { tre_eau: "Verser l'eau sur les câbles. Ils ont une gaine de caoutchouc. Moi, non." },
    table: { tre_tasse: "Je pose la tasse dans un des cercles. Elle y va presque. Je n'ai jamais vu une porte antique s'ouvrir sur un presque." },
  },
  etn_colonne: {
    the: { tre_tasse: "La reposer sur la table. Le service serait complet, et moi bien élevé. Il est un peu tard pour commencer." },
  },
  etn_orgue: {
    registres: { etn_essai: "« Vieillard », « enfant », « marchand », « veuve ». Je cherche le bouton de Kessler. Il a rangé tout le monde, sauf lui." },
  },
  etn_coeur: {
    flammes: { etn_cires: "Un feu qui ne brûle rien, paraît-il. Je ne vais pas le vérifier avec de la cire. Il y a des gens dedans." },
  },
  /* chapitre 19 */
  epi_plage: {
    barque: { epi_seau: "Je me penche avec le seau. Il n'y a rien à vider. C'est la première barque, depuis Mozia, qui n'a pas besoin de moi pour ça." },
    chevaliers: { epi_cuirasse: "Rendre sa cuirasse à Roland. Celui-ci est peint, il en a déjà une. La sienne n'a jamais pris un coup. Ça se voit." },
    figuier: { epi_mer: "Arroser un figuier de Barbarie à l'eau de mer. Il a déjà toutes ses épines. Je ne vais pas lui donner une raison." },
  },
  epi_musee: {
    statue: { photo: "Je lui montre la photo impossible. C'est la seule, ici, à qui je peux la montrer sans qu'elle demande qui l'a prise." },
    soleil: { epi_platre: "Sous le projecteur, le plâtre a tout à fait l'air de bronze. C'est à ça que sert un projecteur." },
    tel: { catalogue: "« Allô ? C'est pour annuler demain. Les treize lots, oui. » Je raccroche avant que quelqu'un réponde." },
  },
});
