/* ---------- Büyük dünya: doğu mahalleleri, otoyol, kırsal ---------- */
let _s=7;const sr=()=>(_s=(_s*16807)%2147483647)/2147483647,sq=(a,b)=>a+sr()*(b-a);
mat('dirt',flat('#3a2f22','10,8,4'),2,{roughness:1});mat('hay',flat('#8a7436','40,30,10'),1,{roughness:1});mat('army',flat('#3a4230','8,10,6',1),1.5,{roughness:.8});mat('tent',flat('#5a5a44','20,18,10'),1.5,{roughness:1});
mat('water',flat('#0a1216','4,8,10'),6,{roughness:.04,metalness:.7,bumpScale:.002});
const PR=new THREE.CylinderGeometry(1,1,1,3);
const paveB=(bx,bz)=>box('pave',bx+6,.03,bz+6,14,.06,14);
function quad(bx,bz){paveB(bx,bz);const a=sq(4.5,5.5),b=sq(4.5,5.5);tower(bx,bz,bx+a,bz+b,sq(9,20),fcm());tower(bx+a+2,bz,bx+12,bz+b,sq(9,20),fcm());tower(bx,bz+b+2,bx+a,bz+12,sq(9,20),fcm());tower(bx+a+2,bz+b+2,bx+12,bz+12,sq(9,20),fcm());crate(bx+a+1.4,bz+2.5,.7);crate(bx+2,bz+b+1.5,.6);}
function full(bx,bz){paveB(bx,bz);const a=sq(5,7);tower(bx,bz,bx+a,bz+12,sq(10,22),fcm());tower(bx+a,bz,bx+12,bz+12,sq(10,22),fcm());}
function rubble(bx,bz,fire){paveB(bx,bz);tower(bx,bz+8,bx+5,bz+12,sq(4,7),fcm());wall('brick',bx+5,bz+11.8,bx+12,bz+11.8,0,1.6);wall('brick',bx+11.8,bz+4,bx+11.8,bz+12,0,2.2);
  for(let i=0;i<16;i++){const s=sq(.4,1.5),x=bx+sq(1,11),z=bz+sq(.8,7.4);box('concrete',x,s*.3,z,s,s*.6,s*sq(.6,1.2),sq(0,3));if(s>.9)solid(x,z,s,s,s*.6);}if(fire)barrel(bx+8.6,bz+9.4,1);}
function park2(bx,bz){slab('grass',bx,bz,bx+12,bz+12);for(let i=0;i<7;i++)tree(bx+sq(1,11),bz+sq(1,11),sq(.9,1.2));bench(bx+6,bz+2,0);bench(bx+6,bz+10,0);}
function stalls(bx,bz){paveB(bx,bz);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const x=bx+2.5+i*3.5,z=bz+3+j*6;table('plank',x,z,2.2,1,.8);for(const a of[-1,1])for(const b of[-1,1])box('dark',x+a*1.05,1.1,z+b*.45,.05,2.2,.05);box(j?'red':'tent',x,2.25,z,2.5,.06,1.4);}crate(bx+1,bz+6,.7);crate(bx+11,bz+6.4,.8);}
function fence(x0,z0,x1,z1){const v=Math.abs(x1-x0)<.01,L=v?z1-z0:x1-x0,n=Math.max(1,Math.round(L/2));for(let i=0;i<=n;i++)box('plank',v?x0:x0+L*i/n,.55,v?z0+L*i/n:z0,.1,1.1,.1);for(const y of[.45,.9])box('plank',(x0+x1)/2,y,(z0+z1)/2,v?.05:L,.1,v?L:.05);solid((x0+x1)/2,(z0+z1)/2,v?.12:L,v?L:.12,1);}
const tentA=(x,z,v,l=3.6)=>{geo('tent',PR,x,.6,z,-Math.PI/2,0,v?0:Math.PI/2,1.7,l,1.2);solid(x,z,v?2.6:l,v?l:2.6,1.7);};
const hay=(x,z,v)=>{cyl('hay',x,.55,z,.55,1.1,v?0:1.5708,v?1.5708:0);solid(x,z,1.1,1.1,1.1);};
// doğu şehir adaları
quad(63,9);rubble(81,9,1);park2(63,45);full(63,63);stalls(81,63);quad(99,27);rubble(117,27,0);full(99,45);rubble(99,63,1);quad(117,63);full(9,63);park2(27,63);quad(45,63);
// Hastane
paveB(63,27);tower(63,27,75,30,16,'facB');house(63,30,75,39,8,'facB','tile','ftile',{s:[[69,1.8]]});wallG('tile','z',70,30.2,38.8,[[36,1.2]]);
for(const z of[31.6,34]){box('white',64.6,.5,z,2,.25,1);box('cloth',64.6,.66,z,1.9,.08,.9);solid(64.6,z,2,1,.7);}table('white',66.6,37.2,2.4,.7,.95);shelf(74.4,33,.5,5,2,.6);table('metal',72.4,31,1.6,.7);
sign('HASTANE',69,2.72,39.03,0,2.4,'#0e2a1a','#e8f0e8',.6);src(69,3.25,39.5,0x9fe0b0,1.1,3);blood(67,34,2.2,.09);blood(69,40.5,2.4);
// Otopark
slab('concrete',81,27,93,39);for(let i=0;i<5;i++)box('line',82.5+i*2.4,.075,30,.1,.01,4.4);car(83.7,30,1,'carW');car(90.9,29.6,1,'carR',.12);car(83.4,36.6,0,'carB');jersey(81.3,33,1,2.4);
box('white',92,1.2,38,1.4,2.4,1.4);solid(92,38,1.4,1.4,2.4);sign('OTOPARK',92,2,38.73,0,1.3,'#16202c','#c9d2dc',.45);
// Av bayii: pompalı tüfek burada
paveB(81,45);house(81,45,93,52,6,'facA','wall','floor',{n:[[87,1.5]]});tower(81,52,93,57,11,'facC');table('wood',87,50.2,5,.8,.95);shelf(87,51.5,8,.4,2,.3);shelf(82,48,.5,4,2,.4);shelf(92,48,.5,4,2,.4);
sign('AV BAYİİ',87,2.72,44.97,Math.PI,2.2,'#2a1d14','#d8c9a0',.45);const shopS=src(87,3.1,44.6,0xff2a1a,1.4,4);blood(85,47.5,1.8,.09);
// İtfaiye
paveB(99,9);house(99,9,111,18,7,'facA','brick','concrete',{s:[[103,3.6],[108.6,1.2]]});slab('concrete',99,18,111,21);
box('red',103,1.25,12.8,2.3,1.9,6.2);box('glassD',103,1.75,15.92,2.1,.6,.06);box('metal',103,2.28,12.2,.6,.12,4.6);for(const i of[-1,1])for(const j of[-1,1])cyl('coal',103+i*1.1,.45,12.8+j*2.1,.45,.3,0,1.5708);solid(103,12.8,2.3,6.2,2.3);
shelf(110.3,13,.5,5,2.1,.4);table('metal',107.5,10.2,2,.7);sign('İTFAİYE',105,2.72,18.03,0,2.4,'#5c1812','#e8dcc0',.5);blood(106,14,2,.09);
// Trafo: şehir kapısının elektriği
slab('concrete',117,9,129,21);wallG('metal','z',117.1,9,21,[[18,2.2]]);wallG('metal','x',20.9,117,129,[]);
for(let i=0;i<3;i++){const x=119.6+i*2.6;box('metal',x,1.1,11.6,1.6,2.2,1.3);for(const a of[-.45,0,.45])cyl('dark',x+a,2.5,11.6,.09,.7);solid(x,11.6,1.6,1.3,2.2);}
house(124,15,129,20,3.4,'facC','wallB','concrete',{w:[[17.5,1.1]]});box('dark',128.7,1.4,17.5,.14,.9,.7);box('red',128.6,1.5,17.5,.06,.3,.08);
sign('TRAFO',117,2.72,13,-Math.PI/2,2,'#8d6d18','#141413',.4);src(121,3,11.6,0x8fb8ff,1.2,3);const TRAFO={x:128.5,z:17.5};
// Sanayi deposu: akü
paveB(117,45);house(117,45,129,57,8,'facB','brick','concrete',{w:[[51,3.4]]});shelf(122,46.4,6,.5,2.4,.5);shelf(122,55.6,6,.5,2.4,.4);table('metal',127.8,51,1,2.4);
for(const[x,z,s]of[[119,47.6,.9],[119.2,48.7,.7],[120,54.2,.9],[124,49.2,.8],[124.9,49.4,.7],[124.4,53,.9]])crate(x,z,s);crate(124.4,53,.6,.9);
sign('DEPO',116.97,2.72,51,-Math.PI/2,2,'#1c1f1e','#d8c040',.45);src(123,3,51,0xffb060,.8,3);blood(120,51,2,.09);
// yeni sokaklar
for(const[x,z,v,m,t]of[[70,5,0,'carB'],[88,7.2,0,'carW',.12],[104,5,0,'carR'],[122,7,0,'carB'],[72,25.2,0,'carR'],[92,23,0,'carW'],[108,25,0,'carB',.12],[124,23,0,'carW'],[68,43,0,'carW'],[104,41,0,'carR',.12],[122,43,0,'carB'],[70,61,0,'carB'],[90,59,0,'carR'],[110,61,0,'carW',.12],[14,61.2,0,'carW'],[34,59,0,'carR'],
  [79.2,15,1,'carW'],[76.8,34,1,'carR',.12],[79,54,1,'carB'],[77,69,1,'carW'],[97.2,12,1,'carB'],[95,33,1,'carW'],[97,50,1,'carR'],[95,68,1,'carB',.12],[115,3.6,1,'carR'],[113,36,1,'carW'],[115.2,62,1,'carB'],[113,70,1,'carR'],[61.2,48,1,'carW'],[59,68,1,'carB'],[5,69,1,'carR'],[25.2,68,1,'carW'],[43,70,1,'carB'],
  [20,76.8,0,'carW'],[38,79.2,0,'carR'],[52,77,0,'carB',.12],[66,79.2,0,'carW'],[84,76.7,0,'carR'],[100.5,79.3,0,'carB',.12],[119,77,0,'carW']])car(x,z,v,m,t);
for(const[x,z,f]of[[78.6,29.5,1],[96,44.6,1],[111.6,26.4,1],[62.4,70,1],[93.4,75.4,1],[30,75.6,1],[75.4,60,0],[98.6,20,0],[57.5,66,1],[126,60.6,1]])barrel(x,z,f);
lampPost(75.6,26.4,1,0,3);lampPost(93.6,44.4,0,1,2);lampPost(111.6,21.6,1,0,0);lampPost(98.4,62.4,-1,0,3);lampPost(62.4,74.4,0,1,2);lampPost(80.4,74.4,0,1,3);lampPost(116.4,74.4,0,1,2);lampPost(44.4,74.4,0,1,0);lampPost(8.6,74.4,0,1,3);lampPost(112.4,8.6,1,0,3);lampPost(75.6,57.4,1,0,2);lampPost(26.4,81.6,0,-1,2);lampPost(106.4,81.6,0,-1,3);
for(const[x,z]of[[70,24],[88,42],[96,30],[106,60],[114,48],[60,54],[78,66],[24,70],[42,62],[70,78],[110,78],[96,8]])blood(x,z,sq(1.8,2.6));
bags(78,39.2,1,5);jersey(76.4,40.6,1,2);bags(96,57.4,1,5);dumpster(94.2,31,1);dumpster(112.2,50,1);dumpster(76,12,1);jersey(47,76.4,0,2.4);jersey(49.6,76.4,0,2.4);jersey(73,79.6,0,2.4);jersey(75.6,79.6,0,2.4);
// otoyol kapısı
box('metal',188.6,2.6,78,.4,5.2,6.6);for(let i=0;i<4;i++)box('yellow',188.38,.8+i*1.2,78,.06,.3,6.6);for(const z of[74.4,81.6]){box('concrete',187.8,3,z,1.6,6,1.2);solid(187.8,z,1.6,1.2,9);}solid(188.6,78,.4,6.6,9);
sign('ÇIKIŞ · OTOYOL',188.3,5.6,78,-Math.PI/2,5,'#0e2a1a','#e8f0e8',.5);const gateS=src(187.6,4.4,78,0xff2a1a,1.3,2);
// kırsal
slab('grass',3,81.2,189,189);for(const x of[30,110])box('dirt',x,.075,x===30?89:86,3.4,.01,x===30?16:10);
// çiftlik
house(22,98,30,105,5,'facC','wallB','floor',{e:[[101.5,1.3]]});house(36,96,44,108,7,'plank','plank','concrete',{w:[[102,3]]});
table('wood',24,103.8,1.6,.8);box('cloth',23.4,.3,99.6,1.4,.3,2);solid(23.4,99.6,1.4,2,.5);shelf(29.4,99.4,.5,2,1.9,.4);hay(42.6,97.4,1);hay(42.6,98.8,1);hay(41.2,97.6,0);hay(38,106.6,0);hay(42.4,106.4,1);
box('red',33.6,.95,112.6,1.4,.9,2.6);box('dark',33.6,1.75,113.5,1.3,.9,1);for(const i of[-1,1]){cyl('coal',33.6+i*.85,.75,113.4,.75,.4,0,1.5708);cyl('coal',33.6+i*.75,.4,111.6,.4,.28,0,1.5708);}solid(33.6,112.6,1.9,3,1.5);
fence(20,95,34,95);fence(20,95,20,110);fence(20,110,30,110);fence(46,95,46,110);fence(36,110,46,110);sign('ÇİFTLİK',30.03,2.72,101.5,Math.PI/2,1.8,'#2a1d14','#d8c9a0',.35);
for(const[x,z]of[[25,93],[18,100],[48,100],[34,116],[22,114]])tree(x,z,sq(1,1.3));barrel(33,100,1);blood(33,103,2.2,.085);
// orman ve kamp
for(let i=0;i<78;i++){const x=sq(50,94),z=sq(86,127);if(Math.hypot(x-70,z-108)<5||Math.abs(x-72)<1.6&&z<104)continue;tree(x,z,sq(1,1.7));}
tentA(68,106.4,0);tentA(72.6,110.6,1,3.2);for(const[x,z]of[[69,109.6],[71,107.6]])cyl('bark',x,.2,z,.2,1.4,1.5708,sq(0,3));src(70.2,.5,108.6,0xff7a2a,1.4,1);cyl('coal',70.2,.06,108.6,.5,.12);blood(72,107,1.8,.085);box('dirt',72,.075,95,2,.01,26);
// kontrol noktası
box('dirt',110,.076,100,26,.01,20);bags(98,96,1,6);bags(98,104,1,6);bags(104,90.4,0,6);bags(116,90.4,0,6);jersey(108,91,0,2.4);jersey(112,91,0,2.4);bags(122.4,100,1,7);
tentA(103,105,1,5);tentA(109.4,105,1,5);table('metal',115.4,104.6,2.2,.9);table('metal',104.6,98,1.6,.8);
box('army',118,1.3,96.4,2.4,1.6,6);box('army',118,1.5,93,2.3,2,1.8);box('tent',118,2.5,97.2,2.5,.9,4.4);for(const i of[-1,1])for(const j of[-1,0,1])cyl('coal',118+i*1.15,.55,96+j*2.3,.55,.36,0,1.5708);solid(118,95.8,2.4,7.6,2.6);
for(const[x,z]of[[100,108],[121,108]]){for(const a of[-1,1])for(const b of[-1,1])box('dark',x+a*.8,2.2,z+b*.8,.12,4.4,.12);box('plank',x,4.4,z,2.2,.12,2.2);box('plank',x,5,z-1.05,2.2,1.1,.08);solid(x,z,1.9,1.9,9);}
sign('KONTROL NOKTASI',110,2.2,90.1,Math.PI,4,'#1c1f1e','#c9c7b8',.4);box('dark',108.2,1.1,90.3,.1,2.2,.1);box('dark',111.8,1.1,90.3,.1,2.2,.1);src(110,3.6,97,0xcfd6c8,1.5,3);src(104,2.4,104,0xffb060,.8,3);
blood(108,95,2.6,.085);blood(114,101,2.2,.085);blood(101,100,2,.085);
// gölet ve telsiz kulesi
{const w=new THREE.Mesh(new THREE.CircleGeometry(7,40),M.water);w.rotation.x=-Math.PI/2;w.position.set(13,.085,119);w.scale.set(1,1.25,1);w.receiveShadow=true;scene.add(w);}for(const[x,z]of[[6,110],[21,112.5],[8.5,128],[19.6,127]])tree(x,z,sq(1,1.4));
for(const a of[-1,1])for(const b of[-1,1])box('metal',116+a*1.1,10,121+b*1.1,.14,20,.14);for(let y=2;y<20;y+=2.5){box('metal',116,y,119.9,2.3,.08,.08);box('metal',116,y,122.1,2.3,.08,.08);box('metal',114.9,y,121,.08,.08,2.3);box('metal',117.1,y,121,.08,.08,2.3);}
box('metal',116,22,121,.1,4,.1);solid(116,121,2.4,2.4,9);src(116,23.6,121,0xff2a1a,1.5,3);table('metal',119.6,121,1,1.6);
for(const[x,z]of[[124,112],[104,118],[98,124],[126,124]])tree(x,z,sq(1,1.5));
// gökyüzü: yıldızlar, bulutlar, ufukta yangın kızıllığı
const sky=new THREE.Mesh(new THREE.SphereGeometry(118,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,map:mk(2048,1024,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#010205');q.addColorStop(.3,'#040810');q.addColorStop(.46,'#0b1420');q.addColorStop(.5,'#1a1410');q.addColorStop(.52,'#06090d');q.addColorStop(1,'#06090d');g.fillStyle=q;g.fillRect(0,0,w,h);
  for(let i=0;i<1400;i++){const y=Math.pow(R(),1.4)*h*.47,a=rr(.15,.9)*(1-y/h*1.4);g.fillStyle=`rgba(${200+R()*55|0},${205+R()*50|0},255,${a})`;const s=R()<.06?2:1;g.fillRect(R()*w,y,s,s);}
  for(let i=0;i<5;i++){const x=R()*w,r=rr(90,220),e=g.createRadialGradient(x,h*.5,0,x,h*.5,r);e.addColorStop(0,'rgba(150,60,14,.5)');e.addColorStop(1,'rgba(150,60,14,0)');g.fillStyle=e;g.fillRect(x-r,h*.5-r,2*r,r);}
  for(let i=0;i<70;i++){const x=R()*w,y=rr(h*.12,h*.46),rx=rr(60,260),ry=rr(10,34);for(const dx of[-w,0,w]){g.save();g.translate(x+dx,y);g.scale(rx/ry,1);const e=g.createRadialGradient(0,0,0,0,0,ry);e.addColorStop(0,'rgba(22,28,38,.5)');e.addColorStop(1,'rgba(22,28,38,0)');g.fillStyle=e;g.fillRect(-ry,-ry,2*ry,2*ry);g.restore();}}},{clamp:1})}));sky.renderOrder=-2;sky.frustumCulled=false;scene.add(sky);
