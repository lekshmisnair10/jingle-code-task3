const $=id=>document.getElementById(id);
let x, cur=0, open=false, drag=null, moved=false, font="'Great Vibes'";
let deco={front:[],right:[],left:[]};
const flakes=Array.from({length:60},()=>({x:Math.random()*600,y:Math.random()*800,r:1+Math.random()*2.5,s:.4+Math.random()}));
function dot(px,py,r,c){x.fillStyle=c;x.beginPath();x.arc(px,py,r,0,7);x.fill();}
// tree drawn needle by needle
const tree=document.createElement('canvas'), bulbs=[];
tree.width=400; tree.height=500;
(()=>{
  const g=tree.getContext('2d'), R=Math.random;
  g.fillStyle='#4a2c17'; g.fillRect(183,420,34,70); g.lineCap='round';
  for(let i=0;i<5200;i++){
    const y=25+Math.pow(i/5200,.8)*415, tier=((y-25)%70)/70;
    const u=R()*2-1, px=200+u*((y-25)*.42*(.65+.45*tier)+4);
    g.strokeStyle=`hsl(${130+R()*25},${45+R()*20}%,${20+(1-u)*9+tier*8+R()*10}%)`;
    g.lineWidth=1.5+R()*1.5;
    g.beginPath(); g.moveTo(px,y); g.lineTo(px+u*14+(R()-.5)*10,y+5+R()*11); g.stroke();
  }
  for(let i=0;i<40;i++){
    const y=80+R()*350;
    bulbs.push({x:200+(R()*2-1)*(y-25)*.34,y,c:['#ffd34d','#ff5a5a','#7cc7ff','#fff'][i%4],p:R()*6});
  }
})();
function drawTree(cx,cy,h){
  const k=h/500, l=cx-200*k, t=cy-h/2;
  x.drawImage(tree,l,t,400*k,h);
  x.save();
  for(const b of bulbs){
    x.globalAlpha=.55+.45*Math.sin(Date.now()/300+b.p);
    x.shadowColor=b.c; x.shadowBlur=12; dot(l+b.x*k,t+b.y*k,6*k+1,b.c);
  }
  x.globalAlpha=1; x.shadowColor='#ffd34d'; x.shadowBlur=20;
  x.fillStyle='#ffd34d'; x.font=60*k+10+'px serif'; x.fillText('★',cx,t+24*k);
  x.restore();
}

// hand-drawn style artwork
const R=Math.random;
function branch(px,py,a,len){
  x.save(); x.translate(px,py); x.rotate(a); x.lineCap='round';
  for(let i=0;i<len;i+=3){
    for(const side of [-1,1]){
      x.strokeStyle=`hsl(${135+R()*25},35%,${18+R()*22}%)`; x.lineWidth=2.2;
      x.beginPath(); x.moveTo(i,0); x.lineTo(i+22+R()*10,side*(10+R()*22)*(1-i/len*.6)); x.stroke();
    }
  }
  x.strokeStyle='#5b3a1e'; x.lineWidth=4; x.beginPath(); x.moveTo(0,0); x.lineTo(len,0); x.stroke();
  for(let i=0;i<5;i++) dot(R()*len*.6,(R()-.5)*30,7,'#a3121f');
  x.restore();
}
function shape(points,c){
  x.fillStyle=c; x.beginPath(); points(); x.fill();
}
function bow(px,py,s,c){
  x.save(); x.translate(px,py); x.scale(s,s);
  for(const d of [-1,1]){
    x.save(); x.scale(d,1);
    shape(()=>{x.moveTo(0,0);x.bezierCurveTo(40,-70,120,-55,100,-5);x.bezierCurveTo(90,30,40,20,0,0);},c);
    shape(()=>{x.moveTo(5,8);x.bezierCurveTo(30,60,35,100,70,150);x.lineTo(42,135);x.lineTo(30,158);x.bezierCurveTo(20,100,0,60,-5,12);},c);
    shape(()=>{x.moveTo(12,-4);x.bezierCurveTo(40,-35,75,-35,70,-12);x.bezierCurveTo(55,0,35,0,12,-4);},'#0004');
    x.restore();
  }
  dot(0,0,17,c); dot(-4,-5,6,'#fff3');
  x.restore();
}
function bauble(px,py,r,c){
  x.strokeStyle='#b8933f'; x.lineWidth=2; x.beginPath(); x.moveTo(px,0); x.lineTo(px,py-r); x.stroke();
  const g=x.createRadialGradient(px-r*.35,py-r*.35,2,px,py,r);
  g.addColorStop(0,'#fff'); g.addColorStop(.3,c); g.addColorStop(1,'#2a0508');
  dot(px,py,r,g); x.fillStyle='#c9a24a'; x.fillRect(px-9,py-r-8,18,11);
}
function gift(px,py,w,c){
  x.fillStyle=c; x.fillRect(px,py,w,w*.8);
  x.fillStyle='#e8c76a'; x.fillRect(px+w*.42,py,w*.16,w*.8); x.fillRect(px,py+w*.2,w,w*.12);
  bow(px+w/2,py,w/300,'#d9ad45');
}
function snowman(px,py){
  dot(px,py,70,'#fff'); dot(px,py-95,50,'#fff'); dot(px,py-170,36,'#fff');
  x.fillStyle='#222'; x.fillRect(px-32,py-245,64,45); x.fillRect(px-48,py-204,96,10);
  for(const [a,b] of [[-12,-178],[12,-178],[0,-110],[0,-85],[0,-60]]) dot(px+a,py+b,5,'#222');
  shape(()=>{x.moveTo(px,py-167);x.lineTo(px+32,py-160);x.lineTo(px,py-155);},'#e8791e');
  x.fillStyle='#a3121f'; x.fillRect(px-40,py-140,80,18); x.fillRect(px+14,py-135,18,55);
}
function cottage(px,py){
  x.fillStyle='#9c5a33'; x.fillRect(px-90,py-90,180,100);
  shape(()=>{x.moveTo(px-115,py-85);x.lineTo(px,py-190);x.lineTo(px+115,py-85);},'#7a1524');
  shape(()=>{x.moveTo(px-70,py-126);x.lineTo(px,py-190);x.lineTo(px+70,py-126);},'#fff');
  x.save(); x.shadowColor='#ffc53d'; x.shadowBlur=25; x.fillStyle='#ffd66b';
  x.fillRect(px-70,py-60,38,38); x.fillRect(px+32,py-60,38,38); x.restore();
  x.fillStyle='#4a2414'; x.fillRect(px-20,py-55,40,65);
}
function flake(px,py,r,c){
  x.strokeStyle=c; x.lineWidth=2;
  for(let i=0;i<6;i++){x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(i*Math.PI/3)*r,py+Math.sin(i*Math.PI/3)*r);x.stroke();}
}
function ground(){
  shape(()=>{x.moveTo(0,800);x.lineTo(0,720);x.quadraticCurveTo(200,660,360,720);x.quadraticCurveTo(480,755,600,700);x.lineTo(600,800);},'#ffffffee');
}
// each layout returns where the title goes
const ART={
  bow(a){branch(300,230,-2.2,150);branch(300,230,-.9,150);branch(300,230,-1.6,120);bow(300,220,1.25,a);return 600;},
  corner(a){branch(0,0,.45,300);branch(0,0,1.1,230);bow(95,95,.8,a);bauble(470,190,42,a);bauble(540,120,28,'#c9a24a');return 430;},
  baubles(a){branch(0,10,.08,330);branch(600,10,3.06,330);bauble(150,230,52,a);bauble(250,160,36,'#e9d9b0');bauble(450,210,46,'#c9a24a');return 500;},
  snowman(a){ground();snowman(440,690);gift(60,630,110,a);branch(0,0,.55,260);bow(80,75,.6,a);return 300;},
  cottage(){ground();drawTree(100,610,280);drawTree(520,630,240);cottage(310,705);return 250;},
  gifts(a){ground();gift(80,560,170,a);gift(270,620,120,'#1f5a41');gift(400,590,140,'#b8933f');branch(600,0,2.65,260);return 270;},
  tree(){ground();drawTree(300,315,470);return 640;},
  wreath(a){for(let i=0;i<14;i++){const t=i/14*6.283;branch(300+Math.cos(t)*165,300+Math.sin(t)*165,t+1.6,85);}bow(300,465,.85,a);return 300;},
  frame(a){for(let i=0;i<14;i++){flake(65+(i%2)*470,190+Math.floor(i/2)*75,13,i%3?a:'#b8933f');}branch(0,0,.4,270);branch(600,800,3.55,240);bow(85,80,.65,a);gift(55,665,90,a);return 390;},
  santa(a){ground();drawSanta(300,520,500);gift(40,660,100,'#1f5a41');return 150;},
  globe(a){dot(300,310,215,'#bfe3ff55');x.save();x.beginPath();x.arc(300,310,212,0,7);x.clip();drawTree(230,330,330);snowman(390,455);dot(300,620,190,'#fff');x.restore();
    shape(()=>{x.moveTo(150,470);x.lineTo(450,470);x.lineTo(485,560);x.lineTo(115,560);},a);dot(220,220,26,'#ffffff77');return 645;},
  candles(a){[[200,240],[300,330],[400,190]].forEach(([px,h])=>{x.fillStyle=a;x.fillRect(px-32,520-h,64,h);
    x.save();x.shadowColor='#ffb020';x.shadowBlur=40;shape(()=>{x.moveTo(px,450-h);x.quadraticCurveTo(px+28,505-h,px,515-h);x.quadraticCurveTo(px-28,505-h,px,450-h);},'#ffd35a');x.restore();});
    branch(300,530,.12,230);branch(300,530,3.02,230);return 645;},
  stockings(a){x.fillStyle='#6b3f22';x.fillRect(30,110,540,28);[[100,a],[250,'#1f5a41'],[400,a]].forEach(([px,c])=>{
    shape(()=>{x.moveTo(px,150);x.lineTo(px+85,150);x.lineTo(px+85,370);x.quadraticCurveTo(px+75,440,px,425);x.quadraticCurveTo(px-55,390,px,350);},c);x.fillStyle='#fff';x.fillRect(px-8,138,101,48);});return 560;},
  sleigh(){dot(300,250,170,'#fff3c4');x.font='95px serif';x.fillStyle='#000';x.fillText('🦌🦌🛷',300,260);ground();cottage(150,715);drawTree(480,640,220);return 500;},
  bells(a){[[220,250,-.25],[380,250,.25]].forEach(([px,py,r])=>{x.save();x.translate(px,py);x.rotate(r);
    const g=x.createLinearGradient(-90,0,90,0);g.addColorStop(0,'#8a6316');g.addColorStop(.4,'#ffe7a0');g.addColorStop(1,'#8a6316');
    shape(()=>{x.moveTo(-95,110);x.bezierCurveTo(-45,80,-80,-100,0,-100);x.bezierCurveTo(80,-100,45,80,95,110);},g);dot(0,125,20,'#a87b20');x.restore();});
    branch(300,140,2.8,220);branch(300,140,.34,220);bow(300,140,1,a);return 570;},
  memory(a){x.save();x.translate(300,330);x.rotate(-.05);x.fillStyle='#fff';x.fillRect(-200,-230,400,480);x.fillStyle='#d8d0c4';x.fillRect(-175,-205,350,370);
    x.fillStyle='#777';x.font='30px serif';x.fillText('Add your photo',0,-20);x.restore();branch(60,60,.7,190);bow(110,100,.7,a);return 660;},
  cocoa(a){const g=x.createLinearGradient(170,0,430,0);g.addColorStop(0,'#5c0a12');g.addColorStop(.35,a);g.addColorStop(1,'#4a060d');
    x.strokeStyle=a;x.lineWidth=28;x.beginPath();x.arc(425,400,60,-1.4,1.4);x.stroke();
    shape(()=>{x.moveTo(170,300);x.lineTo(430,300);x.quadraticCurveTo(425,520,300,520);x.quadraticCurveTo(175,520,170,300);},g);
    shape(()=>x.ellipse(300,300,130,30,0,0,7),'#4a2414');[[250,295],[300,285],[345,300]].forEach(([px,py])=>dot(px,py,22,'#fff7ee'));
    x.strokeStyle='#ffffff88';x.lineWidth=7;[250,300,350].forEach(px=>{x.beginPath();x.moveTo(px,250);x.bezierCurveTo(px-35,200,px+35,170,px,110);x.stroke();});
    flake(300,410,45,'#fff');branch(300,545,.1,200);branch(300,545,3.04,200);return 645;},
  reindeer(){x.strokeStyle='#7a5330';x.lineWidth=16;x.lineCap='round';for(const d of [-1,1]){x.beginPath();x.moveTo(300+d*50,230);x.quadraticCurveTo(300+d*120,180,300+d*130,80);x.moveTo(300+d*105,170);x.lineTo(300+d*185,140);x.moveTo(300+d*125,120);x.lineTo(300+d*80,75);x.stroke();
      shape(()=>x.ellipse(300+d*125,265,55,25,d*-.4,0,7),'#8a5a34');}
    shape(()=>x.ellipse(300,330,105,140,0,0,7),'#a8714a');shape(()=>x.ellipse(300,410,75,62,0,0,7),'#e8cfae');
    for(const d of [-1,1]){dot(300+d*45,300,16,'#1a0f08');dot(295+d*45,294,5,'#fff');}
    x.save();x.shadowColor='#ff2a2a';x.shadowBlur=35;dot(300,390,32,'#d8121f');x.restore();dot(290,378,9,'#ffffffaa');return 620;},
  ginger(){x.strokeStyle='#a9642f';x.lineCap='round';x.lineWidth=75;x.beginPath();x.moveTo(165,310);x.lineTo(435,310);x.moveTo(300,330);x.lineTo(230,475);x.moveTo(300,330);x.lineTo(370,475);x.moveTo(300,280);x.lineTo(300,380);x.stroke();
    dot(300,200,88,'#a9642f');dot(268,185,11,'#3a1c0c');dot(332,185,11,'#3a1c0c');x.strokeStyle='#fff';x.lineWidth=7;x.beginPath();x.arc(300,210,40,.4,2.74);x.stroke();
    [290,335,380].forEach(y=>dot(300,y,13,'#c8102e'));bow(300,268,.45,'#1f7a4d');return 620;},
  penguin(a){ground();shape(()=>x.ellipse(300,430,140,200,0,0,7),'#17202e');shape(()=>x.ellipse(300,465,95,150,0,0,7),'#fff');
    for(const d of [-1,1]){dot(300+d*40,310,22,'#fff');dot(300+d*38,312,11,'#000');shape(()=>x.ellipse(300+d*65,625,50,18,0,0,7),'#f08a1d');}
    shape(()=>{x.moveTo(270,345);x.lineTo(330,345);x.lineTo(300,385);},'#f08a1d');x.fillStyle=a;x.fillRect(180,380,240,42);x.fillRect(350,400,45,120);
    shape(()=>{x.moveTo(210,270);x.quadraticCurveTo(300,110,430,240);x.lineTo(390,270);},a);dot(432,245,26,'#fff');return 710;},
  lantern(a){const g=x.createRadialGradient(300,320,10,300,320,260);g.addColorStop(0,'#ffcf6acc');g.addColorStop(1,'#ffcf6a00');x.fillStyle=g;x.fillRect(0,0,600,800);
    x.strokeStyle='#c9a24a';x.lineWidth=10;x.beginPath();x.arc(300,170,50,3.14,0);x.stroke();
    x.fillStyle='#ffd98a';x.fillRect(215,215,170,230);x.fillStyle='#fff';x.fillRect(280,340,40,95);dot(300,320,18,'#fff3b0');
    x.strokeRect(215,215,170,230);x.beginPath();x.moveTo(300,215);x.lineTo(300,445);x.stroke();x.fillStyle='#2b2118';x.fillRect(190,170,220,45);x.fillRect(195,445,210,40);
    branch(300,510,.15,230);branch(300,510,2.99,230);bow(300,180,.6,a);return 645;},
  church(){dot(450,130,55,'#fff3c4');for(let i=0;i<50;i++) dot((i*131)%600,(i*83)%350,2,'#fff');ground();
    x.fillStyle='#b98a6a';x.fillRect(200,520,220,190);x.fillRect(255,360,90,170);
    shape(()=>{x.moveTo(245,365);x.lineTo(300,230);x.lineTo(355,365);},'#5a1620');shape(()=>{x.moveTo(180,525);x.lineTo(310,440);x.lineTo(440,525);},'#5a1620');
    x.save();x.shadowColor='#ffb830';x.shadowBlur=30;x.fillStyle='#ffd66b';[[230,570],[365,570],[285,410]].forEach(([px,py])=>x.fillRect(px,py,28,55));x.fillRect(285,630,45,80);x.restore();
    x.fillStyle='#ffd66b';x.fillRect(297,185,6,50);x.fillRect(282,200,36,6);drawTree(90,610,250);drawTree(515,620,270);return 130;},
  joy(a){x.fillStyle=$('ct').value;x.font="230px 'Cormorant Garamond',serif";x.fillText('J',130,330);x.fillText('Y',475,330);bauble(300,335,105,a);bow(300,215,.55,'#c9a24a');branch(300,520,.1,210);branch(300,520,3.04,210);return 620;},
  aurora(){for(let i=0;i<600;i+=6){const y=150+Math.sin(i/70)*60,g=x.createLinearGradient(0,y,0,y+260);g.addColorStop(0,'#5dffb000');g.addColorStop(.4,'#5dffb066');g.addColorStop(1,'#8a6bff00');x.fillStyle=g;x.fillRect(i,y,6,260);}
    ground();for(let i=0;i<8;i++) drawTree(20+i*82,640-(i%3)*30,170+(i%3)*55);return 110;}
};
// name, layout, paper, ribbon, text
const T=`Ribbon,bow,f6efe4,7a1524,7a1524,Merry Christmas,Great Vibes
Santa Visit,santa,14264a,a3121f,fff1d0,Ho Ho Ho!,Mountains of Christmas
Snow Globe,globe,0f3d2e,a3121f,f3dfa2,Let It Snow,Dancing Script
Candle Night,candles,1a0a10,a3121f,f6e7c1,Silent Night,Cormorant Garamond
Cocoa,cocoa,ead9c4,9e1826,5a1a12,Warm Wishes,Dancing Script
Rudolph,reindeer,dcebf2,a3121f,6d1220,Jingle All the Way,Mountains of Christmas
Gingerbread,ginger,f7e3d0,a3121f,8a3b12,Sweet Holidays,Mountains of Christmas
Penguin,penguin,a8dcf0,c8102e,0d2b45,Stay Cool Yule,Mountains of Christmas
Lantern,lantern,12261f,a3121f,ffe3a1,Season's Greetings,Great Vibes
Church Night,church,101c3d,7a1524,ffeec2,Joy to the World,Great Vibes
Joy,joy,f5efe3,a3121f,1f5a41,to the World,Great Vibes
Northern Lights,aurora,07132f,a3121f,e8fff5,Magical Christmas,Dancing Script
Stockings,stockings,f3e9d8,8e1b25,6d1220,Happy Holidays,Great Vibes
Sleigh Ride,sleigh,101c3d,7a1524,ffeec2,Santa is Coming,Mountains of Christmas
Golden Bells,bells,5c0f1c,a3121f,f6e7c1,Ring in the Joy,Great Vibes
Gold Baubles,baubles,f8f1e3,a3121f,9a7426,Merry and Bright,Cormorant Garamond
Vintage Corner,corner,4a0d18,c9a24a,f6e7c1,Noel,Great Vibes
Snowman,snowman,cfe6f5,a3121f,8e1b25,Frosty Fun,Mountains of Christmas
Cosy Cottage,cottage,27315f,7a1524,ffeec2,Home for Christmas,Dancing Script
Gift Stack,gifts,f8f0e4,a3121f,7a1524,With Love,Great Vibes
Classic Tree,tree,f5efe3,7a1524,1f5a41,O Christmas Tree,Dancing Script
Holly Wreath,wreath,0f3d2e,a3121f,f3dfa2,Peace,Great Vibes
Snow Frame,frame,fbf7ef,a3121f,8e1b25,Happy New Year,Cormorant Garamond
Photo Memory,memory,e9dcc6,7a1524,6d1220,Sweet Memories,Dancing Script`.split('\n').map(r=>r.split(','));

// shaded Santa, beard drawn strand by strand
const santaArt=Object.assign(document.createElement('canvas'),{width:400,height:500});
(()=>{
  const g=santaArt.getContext('2d'), R=Math.random;
  const oval=(px,py,rx,ry,a,b)=>{const gr=g.createRadialGradient(px-rx*.3,py-ry*.4,4,px,py,Math.max(rx,ry));gr.addColorStop(0,a);gr.addColorStop(1,b);g.fillStyle=gr;g.beginPath();g.ellipse(px,py,rx,ry,0,0,7);g.fill();};
  const hair=(px,py,rx,ry,n)=>{g.lineWidth=2;for(let i=0;i<n;i++){const a=R()*6.283,r=Math.sqrt(R()),hx=px+Math.cos(a)*rx*r,hy=py+Math.sin(a)*ry*r,l=82+R()*18-r*8;
    g.strokeStyle=`hsl(30,20%,${l}%)`;g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+(R()-.5)*24,hy+10,hx+(R()-.5)*14,hy+22);g.stroke();}};
  oval(200,440,165,130,'#e0303f','#68060f');
  g.fillStyle='#161616';g.fillRect(55,455,290,35);g.fillStyle='#e2b84e';g.fillRect(172,450,56,45);
  oval(200,190,82,90,'#ffd9c2','#c98268');
  hair(200,300,112,105,2600);
  oval(165,200,24,16,'#f39a94','#f39a9400');oval(235,200,24,16,'#f39a94','#f39a9400');
  oval(170,175,9,8,'#4a6a8a','#111');oval(230,175,9,8,'#4a6a8a','#111');
  hair(170,155,24,7,90);hair(230,155,24,7,90);
  oval(200,205,21,19,'#ffc2ad','#c4665a');
  hair(160,235,52,22,450);hair(240,235,52,22,450);
  g.fillStyle='#7a1f24';g.beginPath();g.ellipse(200,250,20,9,0,0,7);g.fill();
  const gr=g.createLinearGradient(100,0,300,0);gr.addColorStop(0,'#e83a48');gr.addColorStop(1,'#70070f');
  g.fillStyle=gr;g.beginPath();g.moveTo(110,128);g.bezierCurveTo(130,10,290,10,345,150);g.lineTo(290,130);g.fill();
  oval(200,128,100,23,'#fff','#cfc8c0');oval(343,155,27,27,'#fff','#c9c2ba');
})();
function drawSanta(cx,cy,h){x.drawImage(santaArt,cx-h*.4,cy-h/2,h*.8,h);}

const cache={};
function words(t,y,size,f,max){
  x.font=`${size}px ${f}`;
  let line='';
  for(const w of t.split(/\s+/)){
    if(line&&x.measureText(line+' '+w).width>max){x.fillText(line,300,y);y+=size*1.2;line=w;}
    else line=line?line+' '+w:w;
  }
  x.fillText(line,300,y,max);
}
// night-time pine forest for the inside pages
function forest(){
  const g=x.createLinearGradient(0,0,0,800);
  g.addColorStop(0,'#07132f');g.addColorStop(.6,'#2b4a7a');g.addColorStop(1,'#a9c4e4');
  x.fillStyle=g;x.fillRect(0,0,600,800);
  for(let i=0;i<90;i++) dot((i*149)%600,(i*97)%420,i%7?1.2:2.6,'#fff');
  dot(470,110,75,'#fff3c422');dot(470,110,44,'#fff3c4');
  [['#1d3a5f',520,150],['#143047',600,200],['#0c2a2c',690,250]].forEach(([c,base,h],n)=>{
    for(let px=-20+n*25;px<640;px+=62){
      const th=h*(.7+((px*7+n*13)%50)/100);
      for(let k=0;k<4;k++){const top=base-th+k*th*.2,w=18+k*13;shape(()=>{x.moveTo(px,top);x.lineTo(px+w,top+th*.38);x.lineTo(px-w,top+th*.38);},c);}
    }
    x.fillStyle=c;x.fillRect(0,base-12,600,800);
  });
  ground();
}
// moving parts, redrawn on every frame
function alive(face){
  const t=Date.now();
  if(face==='right'){drawTree(62,690,250);drawTree(540,700,220);}
  else{drawTree(100,600,330);drawTree(505,640,250);}
  x.fillStyle='#000';x.font='44px serif';
  x.fillText('🦌🦌🛷',(t/14)%900-150,face==='left'?190+Math.sin(t/400)*20:45);
}
function paint(cv,face,i,paper,ribbon,ink){
  x=cv.getContext('2d'); x.textAlign='center'; x.textBaseline='middle';
  x.fillStyle=paper; x.fillRect(0,0,600,800);
  x.strokeStyle='#b8933f'; x.lineWidth=3; x.strokeRect(20,20,560,760);
  const k=+$('size').value, f=font+',cursive', serif="'Cormorant Garamond',serif";
  if(face==='left'){forest();cottage(300,720);return;}
  if(face==='right'){
    forest();
    x.save();x.globalAlpha=.94;x.shadowColor='#ffd98a';x.shadowBlur=35;x.fillStyle=paper;x.fillRect(55,75,490,575);x.restore();
    x.strokeStyle='#b8933f';x.lineWidth=3;x.strokeRect(68,88,464,549);
    branch(55,75,.6,130);branch(545,75,2.55,130);bow(300,80,.45,ribbon);
    x.fillStyle=ink;
    words($('title').value,185,62*k,f,420);
    if($('to').value) words('Dear '+$('to').value+',',285,34*k,serif,400);
    words($('msg').value,355,32*k,serif,390);
    if($('from').value) words('With love, '+$('from').value,585,38*k,f,400);
    return;
  }
  for(let n=0;n<45;n++) dot(30+(n*131)%540,30+(n*223)%740,3+n%6,'#c9a24a2e');
  const y=ART[T[i][1]](ribbon);
  x.fillStyle=ink;
  if(face==='front'){
    words($('title').value,y,80*k,f,500);
  }
}
function draw(){
  const look=[cur,$('c1').value,$('c2').value,$('ct').value];
  const key=look.concat(font,['size','title','to','from','msg'].map(id=>$(id).value)).join('|');
  for(const face of ['front','right','left']){
    const c=cache[face]||(cache[face]=Object.assign(document.createElement('canvas'),{width:600,height:800}));
    if(c.key!==key){paint(c,face,...look);c.key=key;}
    x=$(face).getContext('2d'); x.textAlign='center'; x.textBaseline='middle';
    x.drawImage(c,0,0);
    if(face!=='front') alive(face);
    if($('snow').checked){
      const dark=parseInt($('c1').value.slice(1,3),16)<150, t=Date.now()/30;
      for(const s of flakes) dot(s.x+Math.sin((s.y+t*s.s)/40)*8,(s.y+t*s.s)%800,s.r,dark||face!=='front'?'#ffffffdd':'#c9a24a88');
    }
    x.fillStyle='#000';
    for(const s of deco[face]){
      if(s.img){const w=s.s*2,h=w*s.img.height/s.img.width;x.save();x.shadowColor='#0007';x.shadowBlur=18;
        x.fillStyle='#fff';x.fillRect(s.x-w/2-10,s.y-h/2-10,w+20,h+20);x.restore();x.drawImage(s.img,s.x-w/2,s.y-h/2,w,h);}
      else if(s.e==='🎅') drawSanta(s.x,s.y,s.s*2.6);
      else if(s.e==='🎄') drawTree(s.x,s.y,s.s*2.4);
      else{x.fillStyle='#000';x.font=s.s+'px serif';x.fillText(s.e,s.x,s.y);}
    }
  }
  x=$('pop').getContext('2d'); x.clearRect(0,0,600,440); x.textAlign='center';
  drawTree(300,220,430); drawSanta(130,290,290);
  x.fillStyle='#000'; x.font='110px serif'; x.fillText('🎁',440,385); x.fillText('⛄',540,370);
  requestAnimationFrame(draw);
}
function mark(box,el){[...$(box).children].forEach(b=>b.classList.toggle('on',b===el));}
function add(box,html,fn){
  const b=document.createElement('button'); b.innerHTML=html; $(box).appendChild(b);
  b.onclick=()=>fn(b); return b;
}
function colours(a,b,c){$('c1').value='#'+a;$('c2').value='#'+b;$('ct').value='#'+c;}
function pick(i){
  cur=i; colours(...T[i].slice(2)); $('title').value=T[i][5]; font=`'${T[i][6]}'`;
  mark('tpl',$('tpl').children[i]); setOpen(false);
  $('book').animate([{opacity:.2,scale:.9},{opacity:1,scale:1}],400);
}
// Jingle Bells (public domain)
const F={C:262,D:294,E:330,F:349,G:392};
const tune='E1 E1 E2 E1 E1 E2 E1 G1 C1 D1 E4 F1 F1 F1 F1 F1 E1 E1 E1 E1 D1 D1 E1 D2 G2 E1 E1 E2 E1 E1 E2 E1 G1 C1 D1 E4 F1 F1 F1 F1 F1 E1 E1 E1 G1 G1 F1 D1 C4'.split(' ');
let audio,timer;
function note(f,t,d,vol,type){
  const o=audio.createOscillator(),v=audio.createGain();
  o.type=type;o.frequency.value=f;
  v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(vol,t+.015);v.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(v).connect(audio.destination);o.start(t);o.stop(t+d);
}
function music(on){
  if(on===!!audio) return;
  if(on){
    audio=new (window.AudioContext||window.webkitAudioContext)();
    const loop=()=>{
      let t=audio.currentTime+.1, beat=0;
      for(const n of tune){
        const f=F[n[0]]*2,len=+n[1],d=len*.25;
        note(f,t,d+.4,.14,'sine');note(f*2,t,d,.04,'sine');note(f*3,t,.15,.015,'sine');
        for(let i=0;i<len;i++,beat++){
          if(beat%2===0) note([131,196,175,196][(beat/2)%4],t+i*.25,.45,.09,'triangle');
          note(6200+Math.random()*900,t+i*.25,.07,.012,'square');
        }
        t+=d;
      }
      timer=setTimeout(loop,(t-audio.currentTime+.5)*1000);
    };
    loop();
  }else{clearTimeout(timer);audio.close();audio=null;}
  $('music').textContent=on?'🔊 Music on':'🔇 Music off';
}
function hearts(){
  const r=$('book').getBoundingClientRect();
  for(let i=0;i<60;i++){
    const h=document.createElement('div');
    h.className='heart';h.textContent=['❤️','💖','💕','✨','🔔','⭐'][i%6];
    h.style.cssText=`left:${r.left+Math.random()*r.width*.6}px;top:${r.top+r.height*.7}px;font-size:${16+Math.random()*28}px`;
    document.body.appendChild(h);
    h.animate([{transform:'scale(.2)',opacity:0},{opacity:1,offset:.15},{transform:`translate(${(Math.random()-.5)*360}px,${-200-Math.random()*innerHeight*.6}px) rotate(${(Math.random()-.5)*90}deg)`,opacity:0}],
      {duration:2200+Math.random()*1800,delay:700+Math.random()*1400,easing:'ease-out',fill:'both'}).onfinish=()=>h.remove();
  }
}
function setOpen(v,keep){
  document.body.classList.toggle('big',v&&!keep);
  if(v&&!keep) $('drawer').classList.add('hide');
  open=v; $('book').classList.toggle('open',v);
  $('toggle').textContent=v?'📕 Close card':'📖 Open card';
  if(v)hearts();
}
$('toggle').onclick=()=>setOpen(!open);
$('music').onclick=()=>music(!audio);

// drag decorations; a plain tap opens or closes the card
function point(cv,e){
  const r=cv.getBoundingClientRect();
  return {x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*800/r.height};
}
['front','right','left'].forEach(face=>{
  const cv=$(face);
  cv.onpointerdown=e=>{
    const p=point(cv,e); moved=false;
    drag=[...deco[face]].reverse().find(s=>Math.hypot(s.x-p.x,s.y-p.y)<s.s*.7);
    if(drag){deco[face].splice(deco[face].indexOf(drag),1);deco[face].push(drag);}
    if(drag) cv.setPointerCapture(e.pointerId);
  };
  cv.onpointermove=e=>{if(drag){moved=true;Object.assign(drag,point(cv,e));}};
  cv.onpointerup=()=>{if(!drag&&!moved) setOpen(!open); drag=null;};
  cv.onpointercancel=()=>drag=null;
});

T.forEach((t,i)=>add('tpl','<img alt="">',()=>pick(i)).title=t[0]);
function thumbs(){
  const c=Object.assign(document.createElement('canvas'),{width:600,height:800});
  const keep=[$('title').value,font,$('c1').value,$('c2').value,$('ct').value];
  T.forEach((t,i)=>{
    $('title').value=t[5]; font=`'${t[6]}'`;
    colours(...t.slice(2));
    paint(c,'front',i,'#'+t[2],'#'+t[3],'#'+t[4]);
    $('tpl').children[i].firstChild.src=c.toDataURL('image/jpeg',.6);
  });
  [$('title').value,font,$('c1').value,$('c2').value,$('ct').value]=keep;
}
const G=['Wishing you joy, peace and a sparkling New Year!','May your Christmas be filled with love and laughter.','Have a holly jolly Christmas!','Warm hugs and sweet memories this Christmas.','May the star of Christmas light up your life.','Peace on earth and happiness in your home.','To my best friend: you are my favourite gift!','Thank you for being part of our family. Merry Christmas!','Wishing you success and good health in the year ahead.','ഹൃദയം നിറഞ്ഞ ക്രിസ്മസ് ആശംസകൾ!','സ്നേഹവും സമാധാനവും നിറഞ്ഞ ക്രിസ്മസ് നേരുന്നു.'];
G.forEach(g=>add('gl',g,b=>{$('msg').value=g;mark('gl',b);setOpen(true,true);}));
[['Great Vibes','Elegant'],['Dancing Script','Handwriting'],['Mountains of Christmas','Festive'],['Cormorant Garamond','Classic'],['Nunito','Simple']].forEach(([f,n])=>
  add('fonts',n,b=>{font=`'${f}'`;mark('fonts',b);}).style.fontFamily=`'${f}'`);
[['f6efe4','7a1524','7a1524'],['5c0f1c','c9a24a','f6e7c1'],['0f3d2e','a3121f','f3dfa2'],['14264a','a3121f','ffffff'],['f6ddd8','8e2f45','6d1f33'],['111111','8e1b25','d9b65a']].forEach(c=>
  add('themes','Aa',()=>colours(...c)).style.cssText=`background:#${c[0]};color:#${c[2]};border:6px solid #${c[1]};font-size:1.4rem`);
function show(id){
  const same=$(id).classList.contains('show')&&!$('drawer').classList.contains('hide');
  $('drawer').classList.toggle('hide',same);
  document.querySelectorAll('.pane').forEach(p=>p.classList.toggle('show',p.id===id));
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.p===id&&!same));
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>show(b.dataset.p));
$('msg').onfocus=$('to').onfocus=$('from').onfocus=()=>{if(!open)setOpen(true,true);};
const target=()=>deco[open?'right':'front'];
['🎄','🎅','⛄','⭐','❄️','🎁','🔔','🦌','🍬','🕯️','❤️','🎀'].forEach(e=>
  add('stk',e,()=>target().push({e,x:80+Math.random()*440,y:open?580:150+Math.random()*100,s:80})));
$('undo').onclick=()=>target().pop();
[...$('stk').children].forEach(b=>add('stk2',b.innerHTML,()=>b.click()));
document.querySelectorAll('input[type=file]').forEach(inp=>inp.onchange=()=>{
  const file=inp.files[0]; if(!file) return;
  const img=new Image(), list=target();
  img.onload=()=>{list.push({img,x:300,y:open?560:300,s:150});URL.revokeObjectURL(img.src);};
  img.src=URL.createObjectURL(file); inp.value='';
});
const resize=k=>{const l=target(),it=l[l.length-1];if(it)it.s*=k;};
$('big').onclick=()=>resize(1.15); $('small').onclick=()=>resize(.87);
for(let i=0;i<14;i++){
  const d=document.createElement('i'); d.className='hang'; d.textContent=['🔔','⭐','🔔','🎀','❄️','🔔','🍬'][i%7];
  d.style.cssText=`${i%2?'right':'left'}:${(i%4)*6+2}px;top:${8+Math.floor(i/2)*13}%;animation-delay:-${i*.3}s`;
  document.body.appendChild(d);
}
// save what is on screen: the cover, or the open inside spread
$('save').onclick=()=>{
  const out=document.createElement('canvas');
  out.width=open?1200:600; out.height=800;
  const g=out.getContext('2d');
  if(open){g.drawImage($('left'),0,0);g.drawImage($('right'),600,0);}
  else g.drawImage($('front'),0,0);
  const a=document.createElement('a');
  a.download='christmas-card.png'; a.href=out.toDataURL('image/png'); a.click();
};
pick(0); show('p1'); thumbs(); pick(0); draw();
$('bg').onchange=()=>{
  const file=$('bg').files[0]; if(!file) return;
  const img=new Image();
  img.onload=()=>{
    const i=T.length, key='own'+i;
    ART[key]=()=>{const k=Math.max(600/img.width,800/img.height),w=img.width*k,h=img.height*k;x.drawImage(img,(600-w)/2,(800-h)/2,w,h);
      const g=x.createLinearGradient(0,450,0,800);g.addColorStop(0,'#0000');g.addColorStop(1,'#000c');x.fillStyle=g;x.fillRect(0,450,600,350);return 650;};
    T.push(['My photo',key,'f6efe4','7a1524','ffffff','Merry Christmas','Great Vibes']);
    add('tpl','<img alt="My photo">',()=>pick(i));
    $('tpl').children[i].firstChild.src=img.src;
    pick(i); $('bg').value='';
  };
  img.src=URL.createObjectURL(file);
};
document.fonts.ready.then(()=>setTimeout(()=>{const i=cur;thumbs();for(const f in cache)cache[f].key='';},600));