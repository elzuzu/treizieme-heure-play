'use strict';
/* Gros plans jouables. Chaque pièce est datée et classée dans la sauvegarde
   après sa découverte. Les chiffres renvoient aux prises de paroles.js.
   Une action de rechange mène à la même preuve par un geste différent. */
const PLANS_ENQUETE = {};
function enqueteDef(id, ch, lieu, moment, fond, images, avant, gestes, apres, piece, constat) {
  PLANS_ENQUETE[id] = { id, ch, lieu, moment, fond, images:images.split(' ').filter(Boolean), avant, gestes, apres, piece, constat };
}
const gestePlan = (titre, son, ...dit) => ({titre,son,dit});
const faitPlan = id => !!G.s?.enquete?.[id];
const parolePlan = (ch,k) => REPLIQUES_PLAN[ch][k];
async function ditPlan(ch,...indices) {
  for(const i of indices.flat()) {
    if(i == null) continue;
    const s=parolePlan(ch,i), p=s.indexOf(' ');
    await say(s.slice(0,p),s.slice(p+1));
  }
}
const ecritPlan = q => typeof q==='function' ? q() : q;
{
  const a=gestePlan, p=enqueteDef;
  p('rayure',0,'La lucarne d’Alfama','Lisbonne · après minuit','bg_lis_toits','pr_lis_disque it_photo',[],
    [a('Réécouter le coup de feu','radio',3),a('Retourner la photographie','papier')],
    i=>[...(i===1?[6]:[]),0,1,2], 'Le coup de feu et la photo', 'Le coup de feu est enregistré. Vale pourrait être vivant. Le 19 juin, à la Sorbonne, demander l’heure de la part de Leïla.');
  p('loge',1,'La loge de la Sorbonne','Paris · 19 juin, 5 h 30','bg_par_institut','it_photo', [4],
    [a('Présenter la photo au guichet','papier'),a('Demander l’heure de la part de Leïla','bois')],
    [0,1,2,8,3], 'Le pli décollé', 'Un autre Jones a ouvert mon pli et filé au café de l’Institut. Le billet déchiré me donne rendez-vous à six heures.');
  p('billet',1,'À la table du fond','Café de l’Institut · six heures','bg_par_cafe','pr_tasses',[],
    [a('Rapprocher les deux moitiés du billet','papier')],[5,6], 'Le billet du café','Les déchirures coïncident. La femme de la radio a rencontré un autre Jones.');
  p('cours',2,'Devant le grand amphithéâtre','Sorbonne · 20 juin, 9 h 04','bg_par_amphi','it_cylindre', [0,1],
    [a('Ouvrir le battant pour voir qui parle','porte'),a('Suivre les regards des étudiants','pas')],
    [4], 'Le cours usurpé','La salle écoute ma voix. La chaire est vide. Qui a mis ce phonographe en marche ?');
  p('planParis',2,'La sortie de la Sorbonne','Paris · vente à quatorze heures','bg_par_bureau','',[2],
    [a('Repérer le bureau au bout du couloir','papier'),a('Repérer Drouot sur le plan','papier')],[],
    'Deux adresses','Le bureau de Vale est sur place. À Drouot, de l’autre côté de Paris, on disperse ses biens à quatorze heures.');
  p('carbone',3,'Voiture sept','Le rapide de Marseille · mercredi soir','bg_par_couloir','it_gl_valise',[6],
    [a('Lire à travers la copie carbone','papier',4),a('Interroger la dame du premier compartiment','bois',0,1,2,3)],
    [5], 'Déposition datée de vendredi','Le témoin répète ce soir ce qu’il doit jurer avoir vu vendredi à La Goulette. Il faut arriver avant lui.');
  p('quai',4,'Le guichet de La Goulette','22 juin · avant de gagner Tunis','bg_air_ferry','it_horloge_bord',[],
    [a('Présenter le bulletin au guichet','papier',0,1),a('Interroger le mousse sur les vis vides','bois')],
    [2,6,4,3,5], 'Le reçu de réparation','On a retiré l’horloge du bac. L’horloger du souk doit savoir pourquoi. Leïla cherche une preuve dans la cour, derrière la porte bleue.');
  p('volet',5,'Le volet au fil de cuivre','Sidi Bou Saïd · 23 juin au soir','bg_air_sidi','it_sid_cylindre', [0,1],
    [a('Écouter la ronde derrière le volet','pas'),a('Relever les heures de garde','papier')],
    [2,3,7], 'Le fil témoin','Une enfant est derrière la grille. À la relève de la sieste, nous pourrons entrer et la faire sortir.');
  p('relais',5,'La route du port','24 juin · après le bulletin','bg_air_sidi','it_sid_avions',
    [],()=>F.aziz==='preuve'?[a('Faire transmettre le signalement de la voiture','morse',4)]:[a('Vérifier la famille et l’adresse avec Aziz','papier',5)],
    [6], 'La suite 23',()=> (F.aziz==='preuve' ? 'Le cousin de Leïla suit la voiture au port.' : 'Salma et sa mère sont à l’abri.')+' Les ordres venaient du Grand Hôtel de Palerme. Vol postal de 19 h.');
  p('erratum',6,'Les toits du Grand Hôtel','Palerme · dimanche 25 juin','bg_pal_toits','',[],
    [a('Superposer les deux éditions à la lumière','papier',3),a('Demander à Nino de situer les théâtres','pas')],
    i=>[0,1,2,...(F.cale==='cylindres'?[4]:[])], 'Deux éditions','Le vol prévu à la suite 23 est déplacé au théâtre à 19 h 30. Le grand théâtre répète à 17 h. Nino travaille au petit.');
  p('massimo',7,'La répétition du Teatro Massimo','Palerme · 17 h','cine_07a','pr_hot_caisse',[0,1],
    [a('Écarter la frange qui tremble','grille',3),a('Suivre les machinistes du regard','pas')],
    [2], 'Le ténor boit, sa voix continue','Les hommes en gris ont remballé la source du chant. La caisse va à la douane, puis au petit théâtre.');
  p('plomb',7,'Le départ des caisses','Teatro Massimo · côté cour','bg_pal_douane','pr_hot_caisse',[],
    [a('Lire le numéro sur le plomb brisé','metal',4),a('Suivre les porteurs jusqu’au guichet','pas')],
    [], 'Un pli diplomatique',i=>i===0?'Le plomb porte le numéro 19. Retrouver la caisse correspondante à la douane.':'Les porteurs l’ont déposée à la douane. Chercher son numéro dans les casiers ou auprès de l’inspecteur.');
  p('signature',8,'Au dos de la lune','Dans les coulisses · après la représentation','bg_pal_coulisses','it_photo pr_rou_pupi',[],
    [a('Comparer le relevé avec la photo de Lisbonne','papier',7),a('Montrer le poinçon à Nino','bois',14)],
    [0,1,2,3,4], 'Le chevalier de Ceraulo','Le poinçon est celui de la photo de Lisbonne. Ceraulo a marqué Renaud derrière l’oreille. Le théâtre ambulant dort au garage de Nino. Rendez-vous à huit heures.');
  p('renaud',8,'Le théâtre ambulant','Garage de Nino · 26 juin, 8 h','bg_pal_garage','pr_rou_pupi it_photo',[8],
    [a('Faire pivoter la tête de Renaud','bois'),a('Appliquer le relevé du poinçon','papier',14)],
    ()=>[5,6,15,9,16,...(F.opr_glace&&F.hot_carte_trous?[10]:[])], 'Le cachet de Roccaviva',
    ()=> 'Ceraulo travaillait sous le palais. Donna Assunta, au balcon de la ruelle, a suivi son enterrement. Il reçoit jusqu’à 11 h.'+(F.opr_glace&&F.hot_carte_trous?' La carte et les livraisons de glace nous donnent une piste à Marsala.':''));
  p('chargement',8,'Le bon sous la corde','Palais Roccaviva · le chargement','bg_pal_palais','pr_cir_caisses',[],
    [a('Déplier le bon de livraison','papier')],()=>[11,...(!F.cir_camion?[13]:[])], 'Chargement à dix heures','Marsala. Les caisses partent à 10 h, avant la fin des visites à 11 h. Il faut sortir avec le graveur et ses preuves.');
  p('thon',8,'Le carnet incomplet','Retour au garage de Nino','bg_pal_garage','it_carnet_cire it_courroie_cir',[],
    [a('Relever l’adresse du comptable','papier'),a('Comparer la carte de Turi et le carnet','papier')],
    ()=>[...(!F.cir_entenduTuri?[17,18]:[]),12], 'Les comptes du thon','Le carnet indique quand les visages ont été moulés. Sur quels bateaux sont-ils partis ? Le registre est à la thonerie de Marsala. Turi y a été emmené. Nino tient à venir.');
  p('enseigne',9,'La taverne des Salines','Marsala · 26 juin, 15 h','bg_eau_taverne','pr_ter_camion it_registre',[6],
    [a('Reconnaître le thon de l’enseigne','bois'),a('Confier le théâtre et la mule à Nino','pas')],
    [7,8], 'Le comptable de la thonerie','Le comptable déjeune ici. Nino garde le camion. Leïla vérifie la chaussée. Nous nous retrouverons aux salines.');
  p('soupes',9,'La voix derrière la vitre','Taverne des Salines','bg_eau_taverne','it_cuillere',[0,1],
    [a('Suivre la cuillère derrière l’aquarium','eau'),a('Chercher les lunettes du second client','bois',2)],
    [3,4,5],'Le second couvert','Le second client chuchote derrière l’aquarium. De qui se cache-t-il ?');
  p('gue',9,'La chaussée de Mozia','Salines · la marée monte','bg_eau_mozia','it_laissez_sel',[],
    [a('Sonder le gué avec la rame','eau',9),a('Comparer le niveau à la marque de sel','eau',11)],
    [10], 'La route submergée','Leïla a pu passer avant la montée de l’eau. Quaglia doit garder ses papiers au sec. Le brigadier surveille Bellafirma. Le passeur veut garder sa bonbonne.');
  p('dessin',10,'À bord de la Santa Pazienza','Retour de plongée · 26 juin','bg_eau_barque','it_moz_dessin pr_moz_lampe',[0,1],
    [a('Éponger le dessin','papier'),a('Le présenter à la lampe','bois',4)],
    [2,3], 'Un café avec Vale','Au dos du dessin, Vale me donne rendez-vous le 2 juillet sur le quai de Galata. Il promet le café. Je veux des explications.');
  p('aiguille',11,'Le poste de la citerne','Istanbul · midi passé','bg_east2','pr_etn_casque_pose it_disque',[0,1],
    [a('Couper le pavillon de la citerne','click'),a('Passer le casque à Vale','mecanisme')],
    [2,8,3,4,5,11], 'Une autre station','La citerne se tait. Un autre émetteur fonctionne encore. Fahmy conserve la carte à Alexandrie, sans le savoir.');
  p('calque',12,'La carte de Fahmy','Alexandrie · le soleil tombe','bg_east4','it_disque it_cloche',[0,1],
    [a('Tourner le calque sur le disque','papier'),a('Essayer le symbole de la montagne','metal')],
    [4,6,2,3,5], 'L’alvéole centrale','Le dessin de la cloche correspond au trou du disque. Stromboli pour la fondre, la montagne ensuite. Fahmy prévient le passeur de Mozia.');
  p('noeud',13,'La cloche muette','Stromboli · avant le départ','bg_feu_quai','it_cloche it_sacoche',[],
    ()=>[a('Examiner le nœud du battant','bois'),a(F.disque==='vale'?'Dérouler l’imperméable de Vale':'Vérifier le sac de Leïla','papier',F.disque==='vale'?5:4)],
    [0,1,2,3], 'Ce que Vale a laissé',()=> (F.disque==='vale'?'Le disque était sous le lit, dans son imperméable.':'Le disque est toujours sous les lampes de Leïla.')+' Vale a laissé la cloche et noué son battant. Est-il parti de son plein gré ?');
  p('chaise',14,'La quatrième chaise','Messine · 15 juillet, 4 h 30','cine_14a','pr_rou_train it_rou_etui it_rou_affiche',[9,0,1],
    [a('Prendre la poignée de l’étui','bois',2,3),a('Essayer de rendre le violoncelle','pas',10,2,3)],
    [16,17], 'Le violoncelle de Calogero','Deux inspecteurs cherchent un homme seul. Il manquait un musicien à Angelo. Son étui m’a permis de passer avec le groupe jusqu’au couvent.');
  p('eauTrain',14,'La feuille des cheminots','Sainte-Marie-des-Nuages · cinq heures plus tard','bg_rou_couvent','pr_rou_poste it_rou_partition',[4,5],
    [a('Faire rejouer le sifflet de la locomotive','train'),a('Chercher les prises d’eau sur la ligne','papier')],
    [6,11], 'Le train clandestin','La locomotive demande de l’eau à 23 h 57. Le train ne figure sur aucun horaire. Une seule grue à eau fonctionne sur cette ligne.');
  p('horaire',14,'L’arrêt d’eau','Entre Messine et Catane · ce soir','bg_rou_couvent','it_rou_etui',[],
    [a('Comparer la feuille de service au billet','papier'),a('Repérer la seule grue en service','metal')],
    ()=>[7,8,12,F.aziz==='famille'?13:14,15], 'Fiumelento · 23 h 57','Fiumelento, seul arrêt d’eau. La voix au micro ressemble à celle de Vale. Passer le barrage en musicien pour vérifier qui se trouve à bord.');
  p('craie',15,'L’ardoise de l’enfant','Pietrasorda · 16 juillet, six heures','bg_ter_village','it_ter_ardoise it_rou_disque',[],
    [a('Compter les silhouettes sur l’ardoise','bois'),a('Rapprocher l’ardoise des quatre avis de décès','papier')],[],
    'Les quatre mineurs','Les disques les donnent pour morts. La petite les dessine debout sous la montagne. Retrouver ceux qui les ont vus en dernier.');
  p('gonds',15,'Le verso de l’invitation','À la sortie de la mine','bg_ter_temple','it_ter_carton it_ter_ardoise',[0,1,2,3,4],
    [a('Retourner l’invitation pour Melo','papier'),a('Lui tendre la craie de la petite','bois')],
    ()=>[7,8,F.ouvriers==='secours'?5:6], 'Le croquis de Melo','Melo a travaillé à la villa Malaspada. La porte verte est à droite, son anneau se tourne à l’envers. Invitation pour 23 h. Rocco vérifie les galeries.');
  p('lots',16,'Les deux derniers lots','Villa Malaspada · vente privée','bg_vil_vente','pr_air_bateau',[],
    [a('Faire pivoter le bateau du lot douze','mecanisme'),a('Montrer à Leïla la page du lot treize','papier')],
    [6,7], 'La première phrase','Le lot 12 donne un ordre à la flotte. Le lot 13 vend le choix du premier faux message. Il doit partir le 17 à 23 h 57, de l’Etna.');
  p('vignes',16,'Le marchepied','Gare de la villa · 17 juillet, 1 h 15','bg_vil_gare','it_etn_cadre',[0,1],
    [a('Examiner l’herbe sous la roue','pas',8),a('Regarder revenir la vigne tordue','mecanisme')],
    [2,3,4,5], 'La fausse gare','Le train ne bouge pas. Tromper les quarante gardes avec le décor pour gagner la route avant eux.');
  p('phares',17,'La bifurcation du volcan','17 juillet · deux heures du matin','cine_17a','it_etn_cadre',[0,1,2,3],
    ()=>[parVoie({ruse:a('Recopier le numéro de mission du convoi','papier',17),equipe:a('Prendre le casque pour aider Leïla','radio',21),action:a('Franchir le talus pour voir les véhicules','pas',18)}),a('Écouter l’essai au casque','radio',20)],
    [4,5,6,7,8], 'L’essai de 17 heures','Plusieurs voitures ont franchi le barrage. La prochaine émission d’essai est à 17 h. Monter le cadre, prévenir nos amis et viser la coupole.');
  p('appels',17,'La halte dans les vignes','Sur la route de l’Etna · à l’aube','bg_etn_refuge','pr_rou_poste it_etn_cadre',[10],
    [a('Bobiner les quarante mètres de cuivre','mecanisme'),a('Envoyer les rendez-vous de repli','morse')],
    ()=>[F.cale==='nino'?11:12,9,16], 'Le rendez-vous de la plage',
    ()=> (F.cale==='nino'?'Nino suit le câble et descendra par la route de service.':'Nino va directement à la plage par la côte.')+' '+(F.aziz==='famille'?'Aziz vient à la poste.':'Aziz peut répondre de Tunis.')+' La coupole sert de repère. Trois relevés doivent localiser l’orgue.');
  p('large',18,'Les deux navires','Méditerranée · après 23 h 57','bg_eau_barque','pr_etn_casque_pose',[],
    ()=>[a(voie('equipe')?'Prendre le casque de Leïla':'Rétablir l’écoute de la passerelle','radio',0),a('Surveiller les deux feux de position','eau')],
    [1,2,3,6,4,5,7,8], 'La confirmation','Les deux navires se sont croisés. L’ordre n’a pas provoqué la collision. Le disque, au cœur, conserve encore les voix. Reste à décider de leur sort.');
  p('cheval',19,'Le théâtre sur le sable','18 juillet · cinq heures du matin','bg_epi_plage','pr_ter_camion pr_rou_pupi pr_epi_radio',()=>[6,F.cale==='nino'?7:8],
    [a('Aider Nino à relever son cheval','bois'),a('Écarter la toile du castelet','pas')],[0,1,2,3,4,5],
    'Le point de repli',()=> (F.cale==='nino'?'Nino est descendu par la route de service.':'Nino a rejoint la côte avec son théâtre.')+' Leïla veut écouter la radio du bateau. Qu’a-t-on entendu de notre nuit ?');
  p('soleil',19,'Le soleil de carton','Princeton · 28 septembre, neuf heures du soir','bg_epi_musee','it_epi_mer pr_epi_caisse',[10,11],
    [a('Remonter le soleil de la vitrine','mecanisme',9),a('Lire le cachet du premier pli','papier')],[],
    'Le courrier de l’été','À Princeton, le courrier dit ce que sont devenus nos témoins. Ce qui reste des preuves a sa place dans la vitrine.');
}
function consignePlan(id,s,geste) {
  const p=PLANS_ENQUETE[id];
  const notes=G.s.enquete ||= {};
  if(notes[id])return;
  const t=typeof p.constat==='function'?p.constat(s):p.constat;
  notes[id]={choix:s,texte:t,geste};
  G.log.push([p.piece,t]);
}
function avecPlan(id) { return G.s.enquete?.[id]?.choix; }
function choisirPlan(q) {
  if(presse())return G.choixEnquete?.(q.id,q.options)??0;
  return new Promise(resolve=>{
    const opts=q.options.map(v=>v.titre);
    q.prendre=i=>{
      if(!q.prendre||!q.options[i])return;
      q.prendre=null; G.choosing=null; UI.choices(null);
      document.getElementById('choices').classList.remove('indicesPlan');
      resolve(i);
    };
    G.choosing={opts,r:q.prendre}; UI.choices(opts,q.prendre);
    document.getElementById('choices').classList.add('indicesPlan');
  });
}
function passerPlan(){
  if(!G.enCours?.prendre)return false;
  G.skip=true; G.enCours.prendre(0);return true;
}
async function enquete(id) {
  if(faitPlan(id))return;
  const p=PLANS_ENQUETE[id];
  if(!p)throw Error('Plan inconnu '+id);
  return projettePlan(p);
}
// Ces deux inserts se déroulent sans choix et ne produisent aucune note.
async function insertRecit(id,lieu,moment,fond,images,recit){
  return projettePlan({id,lieu,moment,fond,images,gestes:[],recit});
}
async function projettePlan(p){
  const id=p.id;
  const q={...p,options:ecritPlan(p.gestes),debut:G.time,action:null};
  const visible=!presse(), ancien=G.plan, noir=G.noir, alpha=G.fadeA;
  let ui;
  try {
    if(visible){
      ui=document.getElementById('ui').style.display;
      await Promise.all([fade(1,220),loadAll([p.fond,...p.images])]);
      G.noir=0; G.lieuDit=null; G.hover=null; G.enCours=q; UI.show(false);
      q.debut=G.time; G.plan=c=>{dessineEnquete(c,q);drawTalk()};
      await fade(0,360);await wait(460);
    }
    if(p.recit){
      await D(p.recit);
      return;
    }
    if(id==='signature')await ditPlan(7,5,6,7);
    if(id==='volet'){
      await ditPlan(5,8);
      sfx('verrou'); await wait(420);
      await ditPlan(5,9);
    }
    await ditPlan(p.ch,ecritPlan(p.avant));
    const i=await choisirPlan(q);
    q.action=i; q.instant=G.time;
    if(!presse()){sfx(q.options[i].son);await wait(710)}
    if(id==='aiguille'){
      sfx('radio'); await wait(280); sfx('morse'); await wait(850);
    }
    await ditPlan(p.ch,q.options[i].dit);
    await ditPlan(p.ch,typeof p.apres==='function'?p.apres(i):p.apres);
    consignePlan(id,i,q.options[i].titre);
    if(G.onEnquete)G.onEnquete(id,i);
    if(visible&&!G.skip)await waitSkippable(1000);
  } finally {
    if(visible){
      await fade(1,240); G.plan=ancien;G.enCours=null;G.noir=noir;
      UI.show(ui!=='none'); await fade(alpha,260);
    }
  }
}

function nomPlan(c) {
  const id=G.enCours.id;
  if(c==='RAD') return id==='rayure'?'Leïla · à la radio':id==='large'?'La passerelle · par radio':'La station d’essai · par radio';
  const voix={
    SSA:'Une enfant · derrière le volet',CON:'Le concierge · à la loge',CTR:'Un professeur · à la porte',TLA:'La dame du premier compartiment',
    AGU:'L’employé du port',ASA:'Sadok · le mousse',MEC:'Un machiniste · en coulisses',QUA:id==='gue'?'Quaglia':'Une voix derrière l’aquarium',
    INS:'L’inspecteur · sur le quai',ANG:'Frère Angelo · avec les musiciens',OST:'La patronne · en cuisine'
  };
  return voix[c];
}
function repereCourant(ch) {
  const s=G.s, id=s.room, salle=G.room?.name;
  const heures={
    lis_toits:'2 juin 1939, après minuit',
    par_atelier:'20 juin 1939, le soir', par_drouot:'20 juin 1939, la vente de 14 h',
    par_couloir:'21 juin 1939, après 22 h 40', air_ferry:'23 juin 1939, à l’aube',
    pal_toits:'25 juin 1939, au lever du jour', pal_crypte:'26 juin 1939, avant 10 h',
    eau_mozia:'26 juin 1939, dans l’après-midi', eau_tonnara:'26 juin 1939, le soir',
    ist_citerne:F.ist_tu?'2 juillet 1939, après midi':'2 juillet 1939, avant midi',
    alx_hypogee:'7 juillet 1939, le soir', rou_couvent:'15 juillet 1939, dans la matinée',
    rou_gare:'15 juillet 1939, avant 23 h 57', vil_train:'Nuit du 15 au 16 juillet 1939',
    vil_gare:'17 juillet 1939, après 1 h 15', epi_musee:'Princeton · 28 septembre 1939, 21 h'
  };
  const jour = [null,'19 juin','20 juin','21 juin','22–23 juin','24 juin','25 juin','25 juin','26 juin','26 juin','26 juin','2 juillet','7 juillet','13–14 juillet','15 juillet','16 juillet','Nuit du 16 au 17 juillet','17 juillet','Nuit du 17 au 18 juillet','18 juillet'];
  let date=heures[id] || (id===ch.debut || !jour[s.act] ? ch.date : jour[s.act]+' 1939');
  if(id==='feu_quai' && F.feu_fini) date='14 juillet 1939';
  return [salle||ch.lieu,date].filter(Boolean).join(' · ');
}
