'use strict';
/* Les personnages. C(code, nom, couleur du texte, planche, options). h : taille par rapport à Indy (1,83 m). manies : poses 6 et 7 au repos ; jamais un gros objet sorti de nulle part (rame, filet, cloche, pioche, marionnette, gâteau) ni une garde de boxe. */
C('G', 'Indy', '#ffe2a0', null, { h: 1 });
C('N', '', '#f3e2ba', null);
C('LEI', 'Leïla', '#7fd6d8', 'pj_leila', { h: .95, manies: [7] });
C('KES', 'Kessler', '#c8d4dc', 'pj_kessler', { h: 1.02, manies: [6, 7] });
C('VAL', 'Vale', '#f2c98a', 'pj_vale', { h: .93, manies: [7] });
C('REC', 'Le receveur', '#a9c8ff', 'pj_receveur', { h: .94 });
C('GAR', 'Le gardien', '#d8c0a0', 'pj_gardien', { h: .93 });
C('BOU', 'La bouquiniste', '#e2a8d8', 'pj_bouquiniste', { h: .88 });
C('COM', 'Le commissaire-priseur', '#f0e0c0', 'pj_commissaire', { h: .95 });
C('EMP', 'Le cheminot', '#9fc4f0', 'pj_employe', { h: .95 });
C('HOR', 'L\'horloger', '#f0b890', 'pj_horloger', { h: .9 });
C('AZI', 'Aziz', '#a8e0a0', 'pj_aziz', { h: .95 });
C('CAP', 'Le capitaine', '#9ad0e8', 'pj_capitaine', { h: .97 });
C('CON', 'Le concierge', '#dcd0e8', 'pj_concierge', { h: .97 });
C('NIN', 'Nino', '#ffcf70', 'pj_nino', { h: .9, manies: [7] });
C('BIA', 'Bianca', '#ff9f9f', 'pj_bianca', { h: .95, manies: [7] });
C('INS', 'L\'inspecteur', '#c0d0a0', 'pj_inspecteur', { h: .97 });
C('ROC', 'Rocco', '#f0c060', 'pj_rocco', { h: .98, manies: [7] });
C('GRA', 'Le graveur', '#d0d0d8', 'pj_graveur', { h: .92 });
C('FAU', 'Le faussaire', '#d8b8f0', 'pj_faussaire', { h: .95 });
C('PAS', 'Le passeur', '#a0d8d0', 'pj_passeur', { h: .92, manies: [] });
C('DOU', 'Le douanier', '#e8d090', 'pj_douanier', { h: .93, manies: [6] });
C('REP', 'La réparatrice', '#b8e8c8', 'pj_reparatrice', { h: .9 });
C('FAH', 'Fahmy', '#ffc890', 'pj_fahmy', { h: .95 });
C('FON', 'Le fondeur', '#ffa870', 'pj_fondeur', { h: .96, manies: [6] });
C('ANG', 'Frère Angelo', '#e0c090', 'pj_angelo', { h: .91, manies: [7] });
C('CHE', 'Le chef de gare', '#90b8e0', 'pj_chefgare', { h: .94 });
C('CAR', 'Le carabinier', '#b0c0e8', 'pj_carabinier', { h: 1 });
C('PAT', 'Le pâtissier', '#fff0d8', 'pj_patissier', { h: .92, manies: [7] });
C('SBI', 'L\'homme en gris', '#c0b8b0', 'pj_sbire', { h: 1.01, manies: [] });
/* quand ils sont deux, le second est blond : img: 'pj_sbire2' (art/tools/sbire2.py), mêmes poses et mêmes films */
if (typeof META !== 'undefined') for (const k of ['pj_sbire', 'pj_sbire_air', 'pj_sbire_sol', 'pj_sbire_lit', 'pj_sbire_lit2', 'ab_sbire']) META[k.replace('sbire', 'sbire2')] = META[k];
for (const k of ['pj_sbire', 'ab_sbire']) if (FILM[k]) FILM[k.replace('sbire', 'sbire2')] = FILM[k]; ELAN.ab_sbire2 = ELAN.ab_sbire; R_POSTURE.ab_sbire2 = R_POSTURE.ab_sbire;   // il se bat et il tombe blond, aussi
C('FJO', 'L\'imposteur', '#ffd8b0', 'pj_fauxjones', { h: .99, manies: [6] });
C('GUI', 'La guide', '#c8e0a0', 'pj_guide', { h: .9 });
/* des voix sans corps : radio, haut-parleur, foule, téléphone */
C('RAD', 'La radio', '#b8e0c0', null); C('TEL', 'Au téléphone', '#c0d0f0', null); C('FOU', 'La foule', '#e8d8b8', null); C('VOI', 'Une voix', '#d8d0e8', null); C('ENF', 'Rose', '#ffd0e0', null); C('MAR', 'Marcus', '#d0e0c0', null); C('DIS', 'Le disque', '#ffe58a', null);
