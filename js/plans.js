'use strict';
// Le décor, les objets et la parole partagent la même horloge. Les repères
// numérotés sont aussi des cibles, en plus des boutons et des touches 1 et 2.
function ciblePlan(x,y) {
  const q=G.enCours;
  if(!q?.prendre) return -1;
  return (q.cibles||[]).findIndex(([a,b])=>Math.hypot(x-a,y-b)<105);
}
function dessineEnquete(c,q) {
  const t=Math.max(0,G.time-q.debut), agit=q.action!=null, a=q.action;
  const u=agit?Math.max(0,Math.min(1,(G.time-q.instant)/.84)):0, k=u*u*(3-2*u);
  const pi=Math.PI, or='#f3c774', craie='#ffe6ad', encre='#382319', rouge='#913523', noir='#170f0d', vert='#225453';
  const fond=img(q.fond), photo=q.images.map(img);
  c.save(); c.textBaseline='middle'; c.lineJoin=c.lineCap='round';
  const rect=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
  const trait=(f,b,...p)=>{c.strokeStyle=f;c.lineWidth=b;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
  const rond=(x,y,r,f,b=0)=>{c.beginPath();c.arc(x,y,r,0,pi*2);if(b){c.strokeStyle=f;c.lineWidth=b;c.stroke()}else{c.fillStyle=f;c.fill()}};
  const txt=(v,x,y,h=35,f=encre,w=700,align='center',style='bold')=>{
    c.textAlign=align;c.fillStyle=f;c.font=style+' '+h+'px '+(style==='italic'?'Georgia,serif':FONT);c.fillText(v,x,y,w)
  };
  const groupe=(x,y,angle,fn)=>{c.save();c.translate(x,y);c.rotate(angle);fn();c.restore()};
  const nuance=(y,h,...couleurs)=>{const p=c.createLinearGradient(0,y,0,y+h);couleurs.forEach((f,i)=>p.addColorStop(i/(couleurs.length-1),f));return p};
  const halo=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');rect(x-r,y-r,2*r,2*r,g)};
  const ombre=()=>{c.shadowColor='#0e0806cd';c.shadowBlur=28;c.shadowOffsetY=18};
  function objet(i,x,y,h,r=0,flip=1) {
    const im=photo[i]; if(!im?.ok)return;
    const w=im.width*h/im.height;
    groupe(x,y,r,()=>{ombre();c.scale(flip,1);c.drawImage(im,-w/2,-h/2,w,h)});
  }
  function papier(x,y,w,h,r,f,teinte) {
    groupe(x,y,r,()=>{
      c.save();ombre();rect(-w/2,-h/2,w,h,teinte||nuance(-h/2,h,'#cda878','#f7e2b4','#d7b17b'));c.restore();
      c.strokeStyle='#44260e7a';c.lineWidth=2;c.strokeRect(11-w/2,11-h/2,w-22,h-22);
      for(let i=0;i<120;i++)rect((i*133.9)%w-w/2,(i*76.9)%h-h/2,2+i%5,2,'#511f1516');
      f();
    });
  }
  // Cartouche au pochoir, cachet d’atelier et filets typographiques.
  function tampon(n,x,y,w=282,col=rouge) {
    groupe(x,y,-.094,()=>{c.strokeStyle=col;c.lineWidth=4;c.strokeRect(-w/2,-33,w,66);txt(n,0,1,35,col,w-22)});
  }
  function poincon(x,y,r,f=rouge){
    rond(x,y,r,f,4);rond(x,y,r*.8,f,2);
    groupe(x,y,0,()=>{trait(f,5,-.43*r,-.1*r,0,-.48*r,.43*r,-.1*r,.28*r,.37*r,-.28*r,.37*r,-.43*r,-.1*r);rond(0,0,.12*r,f)});
  }
  function fiche(x,y,w,r,titre,lignes,pied,teinte) {
    const h=214+lignes.length*55;
    papier(x,y,w,h,r,()=>{
      txt(titre,0,61-h/2,37,encre,w-64);trait('#7c4531',3,32-w/2,99-h/2,w/2-32,99-h/2);
      lignes.forEach((l,i)=>txt(l,0,148-h/2+i*55,36,encre,w-78,'center','italic'));
      if(pied)tampon(pied,10,h/2-65,Math.min(366,w-78));
    },teinte);
  }
  function mer(y,col){
    rect(0,y,W,H-y,nuance(y,H-y,col,'#07151f'));
    for(let i=0;i<136;i++){
      const b=y+7+i*7%370,x=i*139%W+22*Math.sin(t*1.6+i);
      trait(i%5?'#d2eeeb35':'#e8bf805e',3,x,b,x+20+i%9*6,b+Math.sin(t+i)*3);
    }
  }
  function cadran(x,y,h,m,r=150) {
    rond(x,y,r+22,'#372715');rond(x,y,r+12,'#b88444');rond(x,y,r+7,'#5c3b22');rond(x,y,r,'#f0d9a7');
    for(let i=0;i<60;i++)groupe(x,y,i*pi/30,()=>trait(encre,i%5?2:6,0,7-r,0,(i%5?16:26)-r));
    for(let i=1;i<=12;i++){const z=i*pi/6;txt(i,x+Math.sin(z)*(r-47),y-Math.cos(z)*(r-47),27)}
    groupe(x,y,(h+m/60)*pi/6,()=>trait(encre,10,0,10,0,-r*.51));groupe(x,y,m*pi/30,()=>trait(rouge,7,0,13,0,-r*.8));rond(x,y,10,encre);
  }
  function onde(x,y,r) {
    rect(x-r,y-68,r*2,136,'#0e211ef5');rect(x-r,y-2,r*2,3,'#95a78d75');
    for(let i=-r;i<=r;i+=7){let m=Math.sin(t*3+i*.016)**8*45+4;
      const h=m*(.55+.42*Math.cos(i+t*2));rect(x+i,y-h,4,2*h,'#e1c574')}
  }
  function velours(x,w,y=0) {
    for(let i=0;i<w;i+=58){
      const a=c.createLinearGradient(x+i,0,x+i+58,0); a.addColorStop(0,'#330f0e');a.addColorStop(.58,'#852a20');a.addColorStop(1,'#380f0e');
      rect(x+i,y,58,720,a);rond(x+i+29,y+715,29,'#bd8641');rond(x+i+29,y+709,28,'#621a16');
    }
  }
  function forme(f,...p){
    c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);
    c.closePath();c.fillStyle=f;c.fill();
  }
  function paquebot(x,y,dir) {
    groupe(x,y,dir*.012*Math.sin(2*t),()=>{
      c.scale(dir,1);
      for(let i=0;i<6;i++){rond(-96-i*28, -115-i*14-9*Math.sin(i+t*2),20+i*5,'#b7bdc220')}
      trait('#dbc69e',3,-216,-24,-105,-158,143,-19,163,-122,231,-36);
      trait('#1a191a',6,-105,-6,-105,-165);trait('#1a191a',5,163,-6,163,-130);
      rect(-92,-114,41,99,'#904833');rect(-92,-116,41,18,'#1d2023');
      rect(-153,-41,310,38,'#82766b');rect(-40,-69,123,32,'#9a8b72');
      rect(-47,-78,145,10,'#1d2528');
      for(let i=0;i<7;i++)rect(-32+i*16,-60,10,14,i%4?craie:'#392f28');
      forme('#191c20',-254,-29,117,-21,254,-45,216,31,-205,31);
      trait('#964733',9,-211,29,217,29);
      for(let i=0;i<18;i++)rond(-189+i*22,-2,4,i%3?'#8a7764':or);
      trait('#acccc79c',5,-315,41,-214,32,221,32,246,27,291,41);
      const col=dir===1?'#ff542dfd':'#36f9afee';
      halo(163,-128,73,col);rond(163,-128,11,col);rond(163,-128,5,craie);
    })
  }
  function cheval(x,y) {
    groupe(x,y,-1.19*(1-k)+Math.cos(t*2)*.024,()=>{
      const bois=nuance(-120,240,'#f8c67b','#bb7240','#63311a');
      for(const i of [-1,1])for(const j of [-1,1]){
        groupe(i*93,56,j*(.32+.09*Math.sin(t*3)),()=>{
          trait('#703d26',27,0,0,8,73,0,126);trait('#ce8e49',15,0,0,8,73,0,126);
          rond(8,73,9,or);rect(-13,119,39,23,encre)
        });
      }
      trait('#572416',32,-106,1,-156,10,-177,88,-199,109);
      c.fillStyle=bois;c.beginPath();c.ellipse(0,21,144,65,0,0,pi*2);c.fill();
      forme('#542a1a',22,2,50,-113,119,-149,106,-91,81,-19);
      forme(bois,43,9,80,-117,102,-162,116,-130,139,-159,147,-114,205,-51,182,-28,117,-66,131,25);
      trait('#76211a',9,80,-107,157,-44,187,-75);rond(128,-104,9,noir);rond(131,-106,3,craie);
      forme(rouge,-65,-32,63,-32,47,41,-4,66,-65,34);poincon(0,6,28,or);
      for(let i of [-1,1])rond(i*95,35,11,or);
    })
  }
  if(fond.ok){
    const z=Math.max(W/fond.width,H/fond.height)*(1.012+.025*Math.min(t/18,1)),w=fond.width*z;
    c.drawImage(fond,(W-w)*(.5+.09*Math.sin(t*.23)),(H-fond.height*z)*.4,w,fond.height*z)
  } else rect(0,0,W,H,noir);
  rect(0,0,W,H,nuance(0,H,'#090705bd','#10090265','#1a0d07b0'));
  const vignette=c.createRadialGradient(960,485,370,960,485,1120);
  vignette.addColorStop(0,'#12070700');vignette.addColorStop(1,'#130903c4');rect(0,0,W,H,vignette);
  let pts=[[605,490],[1315,490]];
  const centre=()=>{pts=[[960,545]]};
  switch(q.id){
    case 'rayure':
      objet(0,545,494,475,t*.84+k*3);rond(545,494,143,'#f2d278a8',2);
      trait('#bb904c',15,285,238,408,319,445,385);rond(445,385,12,craie);
      onde(552,757,272);
      objet(1,1190-70*k,460,472,-.112,1-.82*Math.sin(k*pi)*(a===1));
      papier(1420,633,485,192,.096,()=>{txt('Sorbonne',0,-36,48,encre,410,'center','italic');txt('19 JUIN  •  PARIS',0,35,38,rouge)});
      if(a===1 && k>.4)poincon(1260,688,42);
      break;
    case 'loge':
      rect(214,205,1490,604,'#301b13d9');
      for(let i=0;i<5;i++)rect(230,193+i*42-134*k,1460,39,nuance(193+i*42-134*k,39,'#98683c','#341811'));
      rect(188,746,1544,48,'#7d4d29');objet(0,587+92*k,576-55*k,364,-.2);
      papier(1190,556-54*k,615,319,.055,()=>{
        trait('#845539',4,-304,-155,0,47,304,-155);rond(0,43,33,rouge);rond(0,43,21,or,2);
        txt('Dr Jones',0,105,46,encre,360,'center','italic');
      });if(k>.45)fiche(1229,449,480,-.14,'Café de l’Institut',['La table du fond'],'6 H 00');
      break;
    case 'billet':
      centre();objet(0,937,402,310);
      for(const i of [-1,1])groupe(960+i*121*(1-k),594,.06*i*(1-k),()=>{
        c.beginPath();c.moveTo(0,-160);for(let y=-152;y<180;y+=18)c.lineTo(y%37,y);
        c.lineTo(i*426,190);c.lineTo(i*426,-162);c.closePath();c.clip();
        papier(0,0,840,315,0,()=>{txt('CAFÉ DE L’INSTITUT',0,-65,59);txt('19 juin • six heures',0,22,45,rouge);txt('La table du fond',0,96,36,encre,700,'center','italic')});
      });break;
    case 'cours':
      for(const i of [-1,1]){
        const x=960+(i===1?1:-902)+i*(100+708*k);
        rect(x,163,900,664,nuance(163,664,'#4d2715','#7b492b','#35190e'));
        c.strokeStyle='#ae7442';c.lineWidth=9;c.strokeRect(x+53,209,788,566);
        rond(x+(i===1?100:800),539,31,'#dcaa52');
      }
      if(k<.7)fiche(649-580*k,470,490,-.043,'AMPHITHÉÂTRE',['Cours du Dr Jones'],'9 HEURES');
      objet(0,1254-300*k,580,267+70*k,.18-k*.25);break;
    case 'planParis':
      papier(960,499,1290,580,-.031,()=>{
        for(let i=0;i<18;i++){let x=i*77-664;trait('#a17f607a',8,x,-250,x+86,258);if(i%3===0)trait('#9b7959a8',5,-620,i*31-228,621,i*33-224)}
        trait('#679895',49,-620,120,-210,43,30,95,314,-15,624,-89);
        trait('#81452c',4,-315,100,362,-96);
        for(const [x,y,s,z] of [[-315,100,'SORBONNE','Bureau de Vale'],[362,-96,'DROUOT','Vente à 14 h']]){
          rond(x,y,14,rouge);rect(x-163,y-90,326,63,'#f2dbac');txt(s,x,y-57,39);rect(x-156,y+28,312,48,'#f3dfb7');txt(z,x,y+50,36,encre,294,'center','italic');
        }
        if(agit)rond(a?362:-315,a?-96:100,21+16*k,rouge,6)
      });pts=[[447,643],[1527,343]];break;
    case 'carbone':
      objet(0,1286,519,485,.11);
      fiche(764,454,706,-.093,'DÉPOSITION  •  Copie',['Vendredi 23 juin, à 6 h 57','Je soussignée, témoin…','au port de La Goulette'],'VU DE MES YEUX','#acc2c4');
      fiche(1350+70*k,630,447,.123,'VOITURE VII',['Mercredi 21 juin'],'Dijon');
      break;
    case 'quai':
      fiche(660,530,658,-.087,'COMPAGNIE DU BAC',['Heure du port …………','Heure à bord …………'],'112 PASSAGERS');
      groupe(1302,485,.065,()=>{
        rond(0,0,226,'#24190fcc');rond(0,0,204,'#ab957d',6);
        for(const x of [-162,162])for(const y of [-162,162]){rond(x,y,13,'#d1ab64');rond(x,y,9,'#231407')}
      });objet(0,1302+180*k,484-66*k,408,-.03);
      if(k>.4)fiche(1080,565,536,.072,'RÉPARATION',['Horloge du bord'],'Souk de Tunis');
      break;
    case 'embarquement': {
      // Le quai est cadré sur la passerelle. Le premier garde-corps passe devant les jambes.
      if(!fond.ok)break;
      const avance=Math.max(0,Math.min(1,(t-.65)/4.65)), marche=avance>0 && avance<1;
      const x=199-103*avance, y=233-59*avance, h=61-11*avance;
      groupe(-140,-236,0,()=>{
        c.scale(4.6,4.6);
        c.drawImage(fond,0,0,900,340);
        c.fillStyle='#1b0d0760';c.beginPath();c.ellipse(x+5,y,16,2,.32,0,2*pi);c.fill();
        const image=marche?2+Math.floor(t*9)%8:avance===1&&F.cale==='nino'?1:0;
        objet(image,x,y-h/2,h,0,marche||F.cale!=='nino'?-1:1);
        c.save(); c.beginPath();
        for(const [ax,ay,bx,by] of [[78,145,182,199],[78,157,182,212],[77,145,77,174],[100,158,100,187],[127,171,127,203],[154,185,154,219],[182,199,182,236]]){
          c.moveTo(ax-1.25,ay);c.lineTo(bx-1.25,by+1);c.lineTo(bx+1.25,by-1);c.lineTo(ax+1.25,ay-1);c.closePath()
        }
        c.clip();c.drawImage(fond,0,0,900,340);c.restore();
        groupe(343,198,-.027,()=>{
          rect(-42,-11,84,22,'#402517');rect(-41,-10,82,20,'#e4bd78');
          for(const x of [-38,38])for(const y of [-7,7])rond(x,y,1.3,'#714531');
          txt('PALERMO',0,0,11,encre,69)
        });
      });
      break;
    }
    case 'volet':
      for(let i=0;i<10;i++){const x=315+i*70;rect(x,201,63,600,nuance(201,590,'#21536b','#367d93','#122738'))}
      for(let i=0;i<3;i++)trait(i===1?'#f3bd73':'#a76232',6,330,285+i*6,587,338+i*6+Math.sin(t*10)*5,913,303+i*6,1122,500);
      groupe(612,559,-.06,()=>{
        txt('7  ×  6  =  42',0,-50,39,'#fff2c6e6',355,'center','italic');
        txt('7  ×  7  =  49',0,8,39,'#fff2c6e6',355,'center','italic');
        txt('7  ×  8  =',-26,66,39,'#fff2c6e6',355,'center','italic')
      });
      objet(0,978,597,285,.22);
      fiche(1357,514,458,.076,'LA RONDE',['Soir      •      deux','Nuit      •      deux','Sieste   •    relève'],k>.4?'DEMAIN':'23 JUIN');break;
    case 'relais':
      centre();objet(0,667+Math.sin(t)*7,477-90*k,483,-.1-.21*k);
      fiche(1225,522,665,.09,'POSTE AÉRIENNE',['Tunis    —    Palerme','Grand Hôtel  •  Suite 23'],'19 HEURES');break;
    case 'erratum':
      for(let i=0;i<2;i++)groupe(633+i*657+(i?-34:32)*k,476+i*48,(i?.105:-.14)*(1-k),()=>{
        fiche(0,0,706,0,'LA GAZZETTA',['Un vol à Palerme',i?'Au théâtre, à 19 h 30':'Suite 23, à 22 heures'],i?'RECTIFICATIF':'PREMIÈRE ÉDITION');
        if(!i&&k>.35)trait(rouge,6,-208,37,212,9);
        if(i&&k>.55){c.strokeStyle=rouge;c.lineWidth=5;c.beginPath();c.ellipse(0,20,242,36,-.02,0,2*pi);c.stroke()}
      });break;
    case 'massimo':
      velours(-294-447*k,852);velours(1378+447*k,852);
      objet(0,1156+272*k,654,267,.023);
      for(let i=0;i<4;i++)rond(815,476,57+i*33+Math.sin(t*6)*7,'#f6d89685',4);
      break;
    case 'plomb':
      objet(0,1095+183*k,502,530);
      trait('#f2c98e',7,712,439,659,355,515,381,555,520+98*k);
      groupe(555,526+98*k,.13*Math.sin(t*2),()=>{
        rond(0,0,112,'#41352e');rond(0,0,105,'#afae96');rond(0,0,87,'#4e483c',4);
        txt(a===0?'19':'1 ·',0,0,88,'#534e46');trait('#211e1b',13,52,-99,38,-62,73,-17,38,39,65,81);
      });break;
    case 'signature':
    case 'renaud': {
      const tourne=q.id==='renaud';
      objet(tourne?1:0,586+111*k,467,447,-.15);
      objet(tourne?0:1,1330-92*k,471,560,.105,1-(tourne?2*k:0));
      for(const i of [-1,1]){
        const x=953+i*(184-k*91);
        rond(x,595,109,'#e9c992');poincon(x,595,84,rouge);
      }
      if(k>.7)fiche(955,388,516,.05,tourne?'ROCCAVIVA':'CERAULO',[tourne?'Sous le palais':'Derrière l’oreille'],tourne?'PALERME':'RENAUD');
      break;
    }
    case 'chargement':
      centre();objet(0,718,513,537);
      fiche(1155+99*k,544-90*k,533,.109,'MARSALA',['Transport au frais','Chargement à 10 h'],'LUNDI 26');
      cadran(563,654,9,45,124);break;
    case 'thon':
      objet(0,677,481,524,-.097);objet(1,1318,387,346,.11);
      papier(1180,585,759,360,-.032,()=>{
        txt('CERAULO   •   COMMANDES',0,-120,35);
        trait(encre,3,-331,-81,331,-81);trait(encre,2,-331,14,331,14);
        for(const [x,s,v] of [[-239,'Visage','A. Vale'],[-47,'Moulage','12 mars'],[189,'Embarquement','—']]){
          txt(s,x,-33,29,encre,241);txt(v,x,58,37,rouge,215,'center','italic')
        }
        for(const x of [-147,53])trait(encre,2,x,-81,x,91);
        if(k>.4)txt('Registre   •   Thonerie de Marsala',0,125,32,rouge)
      });break;
    case 'enseigne':
      objet(0,1352+69*k,628,346);objet(1,572,645,305,-.16);
      groupe(695,138,.034*Math.sin(t*2.5),()=>{
        for(const x of [-224,224])trait('#191211',8,x,-165,x,135);
        rect(-324,128,648,276,'#5d3118');rect(-308,142,616,246,'#184446');
        groupe(0,232,0,()=>{
          c.fillStyle='#dcb779';c.beginPath();c.ellipse(-10,0,141,48,0,0,pi*2);c.fill();
          trait('#dcb779',24,183,-42,130,0,183,42);rond(-111,-8,8,vert);
        });txt('TAVERNA  •  SALINE',0,330,43,craie,560)
      });break;
    case 'soupes':
      rect(319,241,1290,523,'#392410');rect(341,260,1247,486,nuance(260,490,'#2a7170e0','#0a2a33da'));
      objet(0,612+45*Math.sin(t*3),449+44*k,265,.5+.3*Math.sin(t*3));
      for(let i=0;i<7;i++){
        const x=425+((t*69+i*239)%1050), y=341+i%4*98+18*Math.cos(i+t*2);
        c.fillStyle=i%2?'#f2ae55':'#d08851';c.beginPath();c.ellipse(x,y,52,21,.032,0,pi*2);c.fill();
        trait(c.fillStyle,11,x-66,y-15,x-47,y,x-66,y+15);rond(x+33,y-4,4,noir);
      }
      groupe(1240,554-152*k,.04,()=>{for(let x of [-55,55]){rond(x,0,48,'#efdeb0',6);rond(x+8,-6,7,'#070e11')};trait(or,6,-9,0,9,0)});
      trait('#e3ffff28',45,620,263,431,743);trait('#e3ffff22',104,1454,263,1250,743);
      break;
    case 'gue':
      rect(1285,201,90,680,'#67452b');rect(1285,548,90,25,'#e4e1c6');
      for(let i=0;i<10;i++)rect(1285,246+i*40,36,5,craie);
      groupe(652,332,.24-k*.22,()=>{trait('#b2844a',27,0,-118,0,282+182*k);trait('#936331',74,0,276+182*k,0,406+182*k)});
      mer(614-199*k+Math.sin(t*1.7)*9,'#327575c9');
      objet(0,1485,431,245,.14);break;
    case 'dessin':
      halo(1189,455,650,'#ffe77baa');objet(1,1340,465,398,-.04);
      objet(0,712+129*k,488,520,-.09+.17*k);
      if(k>.45)fiche(1104,599,696,.061,'GALATA',['2 juillet, sur le quai','Je vous dois un café.'],'VALE');
      break;
    case 'aiguille':
      rect(348,267,1224,422,nuance(267,422,'#9c6336','#4e2b17','#2c140c'));
      for(let i=0;i<2;i++){
        const x=681+561*i;
        rect(x-240,312,480,312,'#180f07');rect(x-228,324,456,288,nuance(324,288,'#a48756','#f9d999','#cb9154'));
        for(let j=-10;j<=10;j++)groupe(x,559,j*.077,()=>trait(j>6?rouge:encre,4,0,-210,0,j%2?-187:-173));
        groupe(x,559,(i?.27:-.11)+.21*Math.sin(t*(i?10:6))*(i?1:1-k)-(i?0:.65*k),()=>trait(rouge,6,0,0,0,-202));
        rond(x,559,19,encre);txt(i?'II':'I',x,501,41);
      }
      objet(0,1111+132*k,697,189,.06);objet(1,559,677,231,-.15);break;
    case 'calque':
      objet(0,692,483,525);
      groupe(696+94*(1-k),475-52*(1-k),-.8*(1-k),()=>{
        rect(-279,-273,558,546,'#eedfbb88');rond(0,0,210,encre,4);
        for(let i=0;i<12;i++)groupe(0,0,i*pi/6,()=>rond(0,-211,21,encre,4));
        rond(0,0,47,rouge,7);trait(rouge,5,0,51,0,94);
        rect(-126,94,252,50,'#f6e3b9ed');txt('STROMBOLI',0,120,33,rouge);
      });
      // Les deux symboles restent dans le champ après la superposition.
      trait(or,4,749,476,947,476,1046,385);
      papier(1321,465,562,433,.04,()=>{
        trait(encre,6,-207,67,-79,-90,-33,-83,13,-93,203,67,-207,67);
        trait(rouge,6,-33,-106,-68,-147,-28,-137,-18,-169,10,-132,47,-149,15,-103);
        txt('LA MONTAGNE',0,116,34,encre);
        txt('pour émettre',0,161,31,rouge,370,'center','italic')
      });
      objet(1,1057-361*k,633-158*k,221-129*k,.12-.12*k);
      if(k>.54){
        rect(487,754,418,104,'#160c08bf');
        txt('LA CLOCHE',695,785,34,craie);txt('pour la faire taire',695,831,30,or,365,'center','italic')
      }
      break;
    case 'noeud':
      objet(1,1300,494,491,.18);objet(0,670,455,515,-.1+.064*Math.cos(t));
      groupe(711,669,.15,()=>{
        for(const i of [-1,1]){rond(55*i,0,52,'#743121',20);rond(55*i,0,44,'#df9669',3);trait('#793521',24,0,0,i*53,105)}
        rond(0,0,26,rouge)
      });
      if(k>.45)fiche(1176,551,605,.09,'LE DISQUE',[F.disque==='vale'?'L’imperméable de Vale':'Sous les lampes de Leïla'],'INTACT');break;
    case 'chaise':
      objet(0,250+((t*184)%2540)-520,321,143);
      for(let i=0;i<4;i++)groupe(525+i*286,535,i===3?-.1*k:0,()=>{
        for(let x of [-77,77])trait('#7b5028',22,x,-128,x,191);
        rect(-94,-127,188,86,'#965f30');rect(-106,44,212,38,'#573218');txt(i+1,0,-86,46,craie);
      });
      objet(2,568,555,345,-.19);objet(1,1345-260*k,532-50*k,457+47*k,-.12+.15*k);
      pts.reverse();break;
    case 'eauTrain':
      objet(0,652,429,350,-.06);objet(1,1249,452,437,.1);
      onde(662,677,311);
      for(let i=0;i<4;i++){
        const n=[166,68,68,166][i];rect([973,1171,1270,1371][i],662,n,28,(t*2)%4>=i?'#ffdf7e':'#937348');
      }break;
    case 'horaire':
      papier(909,499,1096,521,-.037,()=>{
        txt('REGISTRO  •  SERVIZIO ACQUA',0,-175,41);
        const noms=['MESSINA','FIUMELENTO','CATANIA'];
        noms.forEach((n,i)=>{
          const y=99*i-57;trait('#976639',2,-487,y-49,487,y-49);
          txt(n,-454,y,36,encre,375,'left');txt(i===1?'23 h 57':'—',61,y,37,rouge);
          txt(i===1?'En service':'Hors service',310,y,34,encre,269,'center','italic');
        });
        if(agit){c.strokeStyle=rouge;c.lineWidth=6;c.beginPath();c.ellipse(0,41,497,62,0,0,k*2*pi);c.stroke()}
      });objet(0,1487,508,487,.14);break;
    case 'craie':
      objet(0,682,488,581,-.053);for(let i=0;i<4;i++)objet(1,1222+i*64,379+i*76,254,.29-.11*i);
      if(k>.24)for(let i=0;i<Math.ceil(4*k);i++){rond(461+i*150,748,28,vert);txt(i+1,461+i*150,750,31,craie)}
      break;
    case 'gonds':
      objet(0,692,499,478,-.081,Math.abs(1-2*k));objet(1,1286,513,454,.145);
      if(k>.4)papier(959,488,780,478,.034,()=>{
        for(let x=-301;x<-8;x+=32){
          trait(encre,7,x,106,x,-142);trait(encre,4,x-6,-136,x,-156,x+6,-136)
        }
        for(const y of [-111,72])trait(encre,9,-315,y,5,y);
        rect(93,-112,189,219,vert);rect(109,-95,157,185,'#316462');
        for(const y of [-75,60])rect(242,y,53,18,encre);
        rond(144,13,17,or,6);trait(encre,4,-339,107,338,107);
        txt('Grille',-154,160,32,encre);txt('Petite porte',185,160,32,vert)
      });break;
    case 'lots':
      papier(662,518,547,473,-.048,()=>{txt('LOT  XII',0,-168,43);txt('Un ordre à la flotte',0,172,37,encre,425,'center','italic')});
      objet(0,662,507,219,-.067,1-(a===0?2*k:0));
      fiche(1263,497,563,.048,'LOT  XIII',['La première phrase','Émetteur de l’Etna'],'17 • 23 H 57');break;
    case 'vignes':
      groupe(613,599,0,()=>{
        rond(0,0,184,'#1b1c18');rond(0,0,163,'#6d685b',17);
        for(let i=0;i<8;i++)groupe(0,0,i*pi/4,()=>trait('#6d685b',21,0,0,0,-155));
        rond(0,0,32,'#ad9264');trait('#30241e',34,-420,188,705,188);
        for(let i=-9;i<10;i++)trait('#739256',7,i*17,189,i*17+Math.sin(i)*14,143+i%6*6)
      });
      rect(921,253,668,390,'#362217');
      c.save();c.beginPath();c.rect(946,280,617,337);c.clip();
      if(fond.ok)c.drawImage(fond,940-((t*307)%640),244,1533,442);
      for(let i=0;i<2;i++){const x=918+i*640+((t*307)%640);trait('#492d1b',19,x,632,x-45,482,x+32,423,x+14,358);
        for(let h=0;h<6;h++)rond(x-87+h*32,382-9*(h%3),29,'#45602d')}
      c.restore();objet(0,1435-131*k,613,310,.112);
      break;
    case 'phares':
      rect(0,0,W,H,'#030b2092');objet(0,556,541,448,-.176);
      for(let i=-1;i<=1;i++){
        const r=(t*.19+.3+i*.065)%1,x=1109+Math.sin(7*r)*133+i*(110+345*k),y=298+389*r;
        for(const s of [-1,1]){halo(x+s*34,y,73,'#fff598cb');rond(x+s*34,y,9+6*r,'#fff7d2')}
      }if(k>.62)onde(1110,681,396);break;
    case 'appels':
      objet(1,638,453,460,-.108);
      for(let i=0;i<6+18*k;i++)trait('#c97b45',3,523-i,341+i*6,730-i,309+i*6);
      trait('#d38e4e',5,555,436,841,720,1143,696,1357,529);objet(0,1329,477,348);
      if(k>.43)fiche(927,534,641,.069,'ESSAI À 17 HEURES',['Premier relevé sur la place','Puis le bois et l’observatoire'],'TROIS RELEVÉS');break;
    case 'large':
      rect(0,0,1920,1080,'#00122dc4');mer(386,'#16383f');
      for(const i of [-1,1]){
        const x=960+i*(443-895*k), y=439+i*85+Math.sin(t*2)*6;
        paquebot(x,y+68,-i)
      }
      objet(0,471,731,164,.065);pts=[[407,724],[1459,506]];break;
    case 'cheval':
      objet(0,432,607,319);objet(2,1561,612,295,.04);
      rect(640,212,696,503,'#201812dd');velours(611-115*k,174,60);velours(1172+115*k,174,60);
      objet(1,1053,373+Math.sin(t*3)*12,271,.07*Math.sin(t*3));
      cheval(875,539+12*(1-k));
      rect(566,719,806,67,'#65311c');txt('TEATRO DEI PUPI',964,753,37,craie);
      pts=[[816,613],[1322,427]];break;
    case 'journal':
      papier(971,528,1098,538,-.035,()=>{
        txt('LE JOURNAL',0,-185,74,encre,886);
        trait(encre,5,-492,-128,492,-128);trait(encre,2,-492,-120,492,-120);
        txt('Vendredi 1ᵉʳ septembre 1939',0,-78,36,encre,804,'center','italic');
        trait(encre,3,-492,-37,492,-37);
        txt('LA GUERRE',0,38,85,rouge,928);
        txt('Les troupes allemandes entrent en Pologne',0,118,44,encre,961,'center','italic');
        for(let i=0;i<3;i++)for(let z=0;z<6;z++)rect(-488+i*332,169+z*10,282+(i*7+z*13)%24,4,'#53391f99')
      });break;
    case 'soleil':
      objet(1,1264,521,428,.08);objet(0,1372,561,300,.16);
      groupe(648,546-99*k,.13*t+k,()=>{
        for(let i=0;i<16;i++)groupe(0,0,pi*i/8,()=>{trait('#c7913e',18,0,161,0,235+i%3*11);rond(0,239,6,or)});
        rond(0,0,186,'#bd7c30');rond(0,0,172,'#f5bf5a');rond(0,0,152,'#cd9238',5)
      });
      papier(1022,624,476,225,-.089,()=>{txt('Princeton, N.J.',0,-46,45,encre,365,'center','italic');tampon('28 • IX • 1939',13,41,345)});break;
  }
  rect(0,0,W,212,nuance(0,212,'#0c0806ed','#1009079a','#140c0600'));
  txt(q.moment,95,62,31,or,1580,'left');
  txt(q.lieu,91,129,62,'#fff0ce',1740,'left','italic');
  trait(or,3,96,182,251,182);
  // Garder les chiffres en marge des billets, des dates et des noms.
  const marges={
    cours:[[392,590],[1360,517]],carbone:[[473,350],[1454,372]],quai:[[342,609],[1518,339]],
    volet:[[397,435],[1568,661]],relais:[[1551,403]],erratum:[[315,309],[1582,386]],
    plomb:[[494,417],[1315,490]],chargement:[[1430,408]],thon:[[515,582],[1613,672]],
    enseigne:[[477,327],[1315,490]],soupes:[[527,623],[1420,455]],
    horaire:[[402,353],[1408,608]],lots:[[550,518],[1502,433]],
    calque:[[492,527],[1487,532]],aiguille:[[474,460],[1426,460]],phares:[[498,608],[1435,485]]
  };
  q.cibles=(marges[q.id] || pts).slice(0,q.options.length);
  if(q.prendre)q.cibles.forEach(([x,y],i)=>{
    const sur=q.sur===i;
    rond(x,y,40+3*Math.sin(t*4),sur?or:'#130c09ba');rond(x,y,34,or,3);
    txt(i+1,x,y,35,sur?encre:craie);
  });
  c.restore();
}
