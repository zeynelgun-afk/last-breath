/* ---------- Şehir dokuları ---------- */
function facade(base,frame,lit){const e=document.createElement('canvas');e.width=e.height=512;const t=mk(512,512,(g,w,h)=>{const r=e.getContext('2d');r.fillStyle='#000';r.fillRect(0,0,w,h);g.fillStyle=base;g.fillRect(0,0,w,h);blot(g,w,h,30,'10,9,8',30,160,.3);
  for(let i=0;i<40;i++){const x=R()*w,l=rr(40,260),y=rr(0,h),q=g.createLinearGradient(0,y,0,y+l);q.addColorStop(0,'rgba(8,7,6,.35)');q.addColorStop(1,'rgba(8,7,6,0)');g.fillStyle=q;g.fillRect(x,y,rr(2,10),l);}
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=i*128+30,y=j*171+34,W=68,H=96,on=R()<lit;g.fillStyle=frame;g.fillRect(x-5,y-5,W+10,H+10);g.fillStyle=on?'#6b5a34':'#07090c';g.fillRect(x,y,W,H);
    if(on){r.fillStyle=R()<.5?'#8a6a30':'#59624a';r.fillRect(x,y,W,H);r.fillStyle='#000';r.fillRect(x+W/2-2,y,4,H);r.fillRect(x,y+H*.42,W,3);}
    g.fillStyle=frame;g.fillRect(x+W/2-2,y,4,H);g.fillRect(x,y+H*.42,W,3);
    if(!on&&R()<.3){g.strokeStyle='rgba(150,160,170,.35)';g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.moveTo(x+W*R(),y+H*R());g.lineTo(x+W*R(),y+H*R());g.stroke();}}
    if(!on&&R()<.18){g.fillStyle='#3a2c1c';for(let k=0;k<3;k++)g.fillRect(x-3,y+12+k*30,W+6,14);}
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-5,y+H+5,W+10,6);}
  speck(g,w,h,6000,.12);});const em=new THREE.CanvasTexture(e);em.wrapS=em.wrapT=THREE.RepeatWrapping;em.encoding=THREE.sRGBEncoding;return[t,em];}
const fac=(n,b,f,l)=>{const[t,e]=facade(b,f,l);mat(n,t,9,{emissive:0xffffff,emissiveMap:e,emissiveIntensity:.55,roughness:.9});};
fac('facA','#4a332a','#241a16',.06);fac('facB','#4b4f52','#22262a',.05);fac('facC','#5a5446','#2a271f',.06);
mat('asphalt',mk(1024,1024,(g,w,h)=>{g.fillStyle='#2e3033';g.fillRect(0,0,w,h);blot(g,w,h,60,'8,8,9',40,220,.35);blot(g,w,h,30,'90,92,96',20,120,.08);for(let i=0;i<14;i++)crack(g,R()*w,R()*h,22,'rgba(4,4,5,.8)');for(let i=0;i<6;i++){g.fillStyle='rgba(18,19,21,.8)';g.fillRect(R()*w,R()*h,rr(60,160),rr(40,120));}speck(g,w,h,16000,.16);}),6,{roughness:.8});
mat('pave',tileTex('#5b5d5c','#555756',10,'#262827',.4),5,{roughness:.7});
mat('line',flat('#8f8f84','30,30,28'),2);mat('grass',flat('#27311f','6,12,4'),2,{roughness:1});mat('plank',woodTex,1.3);mat('bark',flat('#2b241c','6,4,2'),.8);mat('leaf',flat('#1b2617','4,10,2'),1,{roughness:1});
mat('carR',flat('#5c211b','20,8,6',1),1.5,{roughness:.45,metalness:.3});mat('carB',flat('#27384a','8,10,14',1),1.5,{roughness:.45,metalness:.3});mat('carW',flat('#8a8a82','40,34,24',1),1.5,{roughness:.45,metalness:.3});
mat('glassD',flat('#0b0f12','30,34,38'),1,{roughness:.12,metalness:.4});mat('yellow',flat('#8d6d18','30,20,6',1),2,{roughness:.5,metalness:.2});

/* ---------- Işık kaynakları: ateşler, lambalar ---------- */
const SRC=[],glowT=mk(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);},{clamp:1}),
  flameT=mk(64,128,g=>{for(let i=0;i<30;i++){const y=rr(30,118),x=32+rr(-14,14)*(y/118),r=rr(8,20),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,235,170,.5)');q.addColorStop(1,'rgba(255,90,10,0)');g.fillStyle=q;g.fillRect(0,0,64,128);}},{clamp:1});
function src(x,y,z,col,i=1,t=2){const fire=t===1,sp=new THREE.Sprite(new THREE.SpriteMaterial({map:fire?flameT:glowT,color:col,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));sp.position.set(x,y+(fire?.15:0),z);scene.add(sp);
  const s={x,y,z,c:new THREE.Color(col),i,t,sd:R()*9,v:1,d:0,sp,w:fire?.75:.9,hh:fire?1.15:.9};SRC.push(s);return s;}
const PL=[0,1,2,3].map(()=>{const l=new THREE.PointLight(0xffffff,0,13,1.6);scene.add(l);return l;});

/* ---------- Şehir: 66 x 66 m, üçe üç ada, aralarında altı metrelik yollar ---------- */
const WX=192,HT=3,solids=[],doors=[],INT=[];
const solid=(x,z,sx,sz,h=1)=>solids.push({x0:x-sx/2,x1:x+sx/2,z0:z-sz/2,z1:z+sz/2,h,tall:h>1.45,solid:true});
box([null,null,'asphalt',null,null,null],WX/2,-.5,WX/2,WX,1,WX);
let _tw=11;const twr=(a,b)=>a+((_tw=(_tw*16807)%2147483647)/2147483647)*(b-a);
const tower=(x0,z0,x1,z1,h,m)=>{const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;box([m,m,'coal',null,m,m],cx,h/2,cz,w,h,d);solid(cx,cz,w,d,9);
  box('concrete',cx,.4,cz,w+.14,.8,d+.14);box('concrete',cx,h+.18,cz,w+.3,.36,d+.3);for(let y=3;y<h-1;y+=3)box('concrete',cx,y,cz,w+.12,.13,d+.12);
  if(w>3.4&&d>3.4){const n=1+(twr(0,3)|0);for(let i=0;i<n;i++){const s=twr(.7,1.4);box('metal',cx+twr(-.3,.3)*w,h+.36+s*.35,cz+twr(-.3,.3)*d,s,s*.7,s*.8,twr(0,3));}if(twr(0,1)<.5)box('dark',cx+twr(-.3,.3)*w,h+1.9,cz+twr(-.3,.3)*d,.06,3.2,.06);if(twr(0,1)<.4){const x=cx+twr(-.25,.25)*w,z=cz+twr(-.25,.25)*d;cyl('metal',x,h+1.5,z,.7,1.5);for(const a of[-.5,.5])for(const b of[-.5,.5])box('dark',x+a,h+.55,z+b,.08,.75,.08);}}};
const FCS=['facA','facB','facC'],fcm=()=>FCS[R()*3|0];
for(let s=0;s<4;s++){let p=0;while(p<WX){const w=Math.min(WX-p,rr(5,10)),h=rr(9,22),m=fcm();const a=s===0?[p,0,p+w,3]:s===1?[p,WX-3,p+w,WX]:s===2?[0,p,3,p+w]:[WX-3,p,WX,p+w];if(s===1||s>1&&p>80){box('concrete',(a[0]+a[2])/2,3,(a[1]+a[3])/2,a[2]-a[0],6,a[3]-a[1]);solid((a[0]+a[2])/2,(a[1]+a[3])/2,a[2]-a[0],a[3]-a[1],9);}else tower(a[0],a[1],a[2],a[3],h,m);p+=w;}}
const BX=[9,27,45];
for(const bx of BX)for(const bz of BX)box('pave',bx+6,.03,bz+6,14,.06,14);
for(const c of[6,24,42,60,78,96,114,132,150,168,186])for(let u=4.5;u<188;u+=3){if(c<=78)box('line',u,.004,c,1.3,.01,.12);if(u<76)box('line',c,.004,u,.12,.01,1.3);}
function wall(m,x0,z0,x1,z1,y0=0,h=HT){const sx=Math.abs(x1-x0)||.2,sz=Math.abs(z1-z0)||.2;box(m,(x0+x1)/2,y0+h/2,(z0+z1)/2,sx,h,sz);if(y0<1)solid((x0+x1)/2,(z0+z1)/2,sx,sz,3);}
// kapı boşluklu duvar; ax 'x' ise duvar x boyunca uzanır ve z=c sabittir
function wallG(m,ax,c,a,b,gaps=[]){let p=a;const seg=(u,v,y0,h)=>{if(v-u<.02)return;ax==='x'?wall(m,u,c,v,c,y0,h):wall(m,c,u,c,v,y0,h);};
  for(const[g,w]of gaps.slice().sort((q,r)=>q[0]-r[0])){seg(p,g-w/2,0,HT);seg(g-w/2,g+w/2,2.3,HT-2.3);p=g+w/2;}seg(p,b,0,HT);}
function house(x0,z0,x1,z1,h,fm,wm,flm,d={}){const cx=(x0+x1)/2,cz=(z0+z1)/2;INT.push([x0,z0,x1,z1]);
  wallG(wm,'x',z0+.1,x0,x1,d.n);wallG(wm,'x',z1-.1,x0,x1,d.s);wallG(wm,'z',x0+.1,z0,z1,d.w);wallG(wm,'z',x1-.1,z0,z1,d.e);
  box([null,null,flm,null,null,null],cx,-.42,cz,x1-x0,1,z1-z0);box([fm,fm,null,'ceil',fm,fm],cx,HT+(h-HT)/2,cz,x1-x0,h-HT,z1-z0);}
const slab=(m,x0,z0,x1,z1)=>box([null,null,m,null,null,null],(x0+x1)/2,-.43,(z0+z1)/2,x1-x0,1,z1-z0);
function sign(t,x,y,z,ry,w=1.8,bg='#1c1f1e',fg='#c9c7b8',glow=0){const tx=mk(512,128,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font='700 88px "Saira Extra Condensed","Arial Narrow",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,W/2,H/2+6,W-30);blot(g,W,H,10,'0,0,0',10,60,.3);},{clamp:1});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),glow?new THREE.MeshBasicMaterial({map:tx,color:new THREE.Color(glow,glow,glow)}):new THREE.MeshStandardMaterial({map:tx,roughness:.8}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m;}
function table(m,x,z,sx,sz,h=.76){box(m,x,h,z,sx,.05,sz);for(const i of[-1,1])for(const j of[-1,1])box(m,x+i*(sx/2-.05),h/2,z+j*(sz/2-.05),.05,h,.05);solid(x,z,sx,sz,h);}
function shelf(x,z,sx,sz,h=2,fill=.7){const a=sx>sz;box('dark',x,h/2,z,a?sx:.04,h,a?.04:sz);for(let y=.12;y<h;y+=.46){box('dark',x,y,z,sx,.03,sz);const n=(a?sx:sz)/.24|0;for(let i=0;i<n;i++)if(R()<fill){const u=(i-(n-1)/2)*.24,hh=rr(.1,.3),mm=['paper','red','white','glass','cloth'][R()*5|0];for(const s of[-1,1])a?box(mm,x+u,y+.015+hh/2,z+s*sz*.26,rr(.1,.2),hh,sz*.3):box(mm,x+s*sx*.26,y+.015+hh/2,z+u,sx*.3,hh,rr(.1,.2));}}box('dark',x,h,z,sx,.03,sz);solid(x,z,sx,sz,h);}
function crate(x,z,s=.7,y=0,ry=0){box('plank',x,y+s/2,z,s,s,s,ry);if(!y)solid(x,z,s,s,s);}
function car(x,z,v,m,t=0){const L=4.2,W=1.8,sx=v?W:L,sz=v?L:W,cx=v?0:-.25,cz=v?-.25:0;box(m,x,.62-t,z,sx,.62,sz);box(m,x+cx,1.18-t,z+cz,v?W-.2:2.2,.52,v?2.2:W-.2);box('glassD',x+cx,1.16-t,z+cz,v?W-.16:2.24,.36,v?2.24:W-.16);
  for(const i of[-1,1])for(const j of[-1,1])cyl('coal',x+(v?i*(W/2-.05):j*1.3),.33-t,z+(v?j*1.3:i*(W/2-.05)),.33,.22,v?0:1.5708,v?1.5708:0);solid(x,z,sx,sz,1.4);}
function barrel(x,z,fire){cyl('dark',x,.45,z,.3,.9);solid(x,z,.6,.6,.9);if(fire)src(x,1.1,z,0xff7a2a,1.3,1);}
function lampPost(x,z,dx,dz,on){cyl('dark',x,2.5,z,.07,5);box('dark',x+dx*.6,4.95,z+dz*.6,dx?1.3:.1,.08,dz?1.3:.1);box('dark',x+dx*1.2,4.88,z+dz*1.2,.36,.1,.36);solid(x,z,.2,.2,1);if(on)src(x+dx*1.2,4.72,z+dz*1.2,0xcfd6c8,1.6,on);}
const TREES=[],th=(x,z,n)=>{const v=Math.sin(x*12.9898+z*78.233+n*37.7)*43758.5453;return v-Math.floor(v);};
function tree(x,z,s=1,k){const h=th(x,z,1);if(!k)k=z<80?(h<.5?'oakA':'oakB'):h<.42?'pine':h<.7?'oakA':h<.94?'oakB':'dead';TREES.push({x,z,k,s:k==='pine'?.72+s*.3:s*(.85+th(x,z,2)*.3),ry:th(x,z,3)*6.283,lx:(th(x,z,4)-.5)*.1,lz:(th(x,z,5)-.5)*.1,w:.9+th(x,z,6)*.25});solid(x,z,.36,.36,3);}
function bench(x,z,v){box('plank',x,.45,z,v?.45:1.6,.06,v?1.6:.45);box('plank',x+(v?-.2:0),.75,z+(v?0:-.2),v?.06:1.6,.4,v?1.6:.06);for(const i of[-1,1])box('dark',x+(v?0:i*.7),.22,z+(v?i*.7:0),v?.4:.06,.44,v?.06:.4);solid(x,z,v?.45:1.6,v?1.6:.45,.8);}
function bags(x,z,v,n=4){for(let j=0;j<2;j++)for(let i=0;i<n-j;i++){const u=(i-(n-1-j)/2)*.62;sph('cloth',x+(v?0:u),.2+j*.34,z+(v?u:0),v?.24:.34,.19,v?.34:.24);}solid(x,z,v?.5:n*.62,v?n*.62:.5,.75);}
function jersey(x,z,v,l=2){box('concrete',x,.42,z,v?.36:l,.84,v?l:.36);solid(x,z,v?.36:l,v?l:.36,.84);}
function dumpster(x,z,v){box('dark',x,.6,z,v?1.1:1.9,1.2,v?1.9:1.1);solid(x,z,v?1.1:1.9,v?1.9:1.1,1.2);}
const bloodT=mk(256,256,(g,w,h)=>{blot(g,w,h,14,'60,4,4',20,70,.75);blot(g,w,h,30,'34,2,2',4,22,.9);},{clamp:1});
const blood=(x,z,s=1.6,y=.012)=>decal(bloodT,x,y,z,s,s,'f').rotation.z=R()*6.3;

// Karakol (kuzeybatı): silah burada
tower(9,9,21,12,12,'facB');house(9,12,21,21,7,'facB','wall','floor',{s:[[15,1.5]]});wallG('wall','z',16.5,12.2,20.8,[[19,1.2]]);
table('wood',12,15.5,1.8,.8);box('dark',12,1,15.2,.5,.4,.08);bench(10,19.5,1);table('metal',19.4,13.2,1.5,.7);shelf(20.4,16.5,.5,3,2,.25);box('metal',17.2,1,13,.5,2,.9);solid(17.2,13,.5,.9,2);
sign('KARAKOL',15,2.72,21.03,0,2.2,'#16202c','#c9d2dc',.45);const alarmS=src(15,3.1,21.4,0xff2a1a,1.4,4);blood(13,18,2,.09);
// Okul (kuzey)
tower(27,9,39,13,14,'facA');house(27,13,39,21,8,'facA','wallB','ftile',{s:[[33,1.6]]});
for(let i=0;i<3;i++)for(let j=0;j<2;j++){table('plank',29.6+i*2.9,15.4+j*2.3,1.1,.6,.7);if(R()<.7)box('plank',29.6+i*2.9,.25,16+j*2.3,.4,.5,.4);}
box('coal',33,1.6,13.25,3.2,1.1,.05);table('wood',36.6,17.3,.7,1.4);sign('İLKOKUL',33,2.72,21.03,0,2.2,'#2a1d14','#d8c9a0',.4);blood(31,19.5,1.8,.09);
// Benzin istasyonu (kuzeydoğu)
slab('concrete',45,9,57,21);for(const x of[47,55])for(const z of[15,19]){box('white',x,2,z,.3,4,.3);solid(x,z,.3,.3,3);}box('white',51,4.15,17,10,.3,6);
for(const x of[49,53]){box('red',x,.8,17,.5,1.6,.8);box('dark',x,1.25,17,.52,.3,.5);solid(x,17,.5,.8,1.6);}
house(47,9,55,13,3.7,'facC','tile','ftile',{s:[[51,1.3]]});table('white',49,11.3,2.4,.6,.95);shelf(53.8,11,.5,2.6,1.9);sign('BENZİN',51,3.35,13.03,0,2.4,'#5c1812','#e8dcc0',.45);
src(51,3.85,17,0xcfd6c8,1.3,3);car(50.4,19,0,'carW');
// Market (batı)
house(9,27,21,39,6,'facC','tile','ftile',{e:[[33,1.8]]});shelf(11.5,32,.5,7);shelf(14,32,.5,7);shelf(16.6,31,.5,5);box('white',14.5,.5,27.65,7,1,.7);solid(14.5,27.65,7,.7,1);
table('wood',19.2,29.3,1,2.2,.95);box('dark',19.2,1.1,29,.4,.25,.4);for(const[x,z]of[[18.5,36.5],[19.3,37.2],[17.6,37.4]])crate(x,z,.6);
sign('MARKET',21.03,2.72,33,Math.PI/2,2.2,'#5a1d16','#e8dcc0',.45);blood(18,33,2.2,.09);
// Park (orta)
slab('grass',27,27,39,39);cyl('concrete',33,.3,33,1.6,.6);cyl('concrete',33,1.5,33,.3,2.4);solid(33,33,2.9,2.9,.6);
for(const[x,z,s]of[[29,29,1.1],[37.2,29.4,1],[29.4,37.2,.95],[37.5,37.6,1.15],[33.2,28.2,.9]])tree(x,z,s);bench(30.4,33,1);bench(35.6,33,1);
car(35.6,36.4,0,'carW');box('red',35.6,.95,36.4,4.22,.14,1.82);box('white',36.5,1.55,36.4,2.2,.5,1.7);barrel(30.6,36.2,1);blood(33.6,36.8,2.4,.075);blood(31,30.5,1.8,.075);
// Eczane (doğu)
tower(54,27,57,39,12,'facA');tower(45,27,54,29,9,'facB');tower(45,37,54,39,10,'facC');house(45,29,54,37,6,'facA','tile','ftile',{w:[[33,1.5]]});
table('white',50.4,33,.7,4,.95);shelf(53.4,33,.5,6,2.1,.8);shelf(47.5,30,2.6,.5,1.8,.5);sign('ECZANE',44.97,2.72,33,-Math.PI/2,2.2,'#0e2a1a','#7fe0a0',.6);src(44.5,2.95,33,0x40ff90,.55,3);
// Otogar (güneybatı): sarı otobüs ve bekçi kulübesi
slab('concrete',9,45,21,57);const BUS={x:15.95,z:48.4};
box('yellow',14,1.75,51,2.5,2.6,9);box('glassD',14,2.35,51,2.54,.7,8.3);box('glassD',14,2.3,46.48,2.1,.9,.06);box('coal',15.26,1.45,48.4,.04,2,1);box('dark',14,.75,51,2.52,.14,9.02);
for(const i of[-1,1])for(const j of[-1,1])cyl('coal',14+i*1.15,.5,51+j*3,.5,.3,0,1.5708);solid(14,51,2.5,9,3);
house(17,53,21,57,3.5,'facB','wallB','floor',{n:[[19,1.2]]});table('wood',20.1,56.1,1.2,.7);box('dark',20.3,.93,56.2,.3,.22,.2);box('plank',17.7,.25,56.3,.9,.5,.6);solid(17.7,56.3,.9,.6,.5);
sign('OTOGAR',19,3.05,52.97,Math.PI,2,'#1c1f1e','#c9c7b8',.4);lampPost(16.6,46.2,-1,0,2);
jersey(10.4,45.3,0,2.4);jersey(17.4,45.3,0,2.4);jersey(19.9,45.3,0,2.2);jersey(20.7,47,1,2.4);jersey(20.7,49.6,1,2.4);jersey(9.3,49,1,2.4);jersey(9.3,53,1,2.4);jersey(12,56.7,0,2.4);
// Apartman (güney)
tower(27,53,39,57,10,'facB');house(27,45,39,53,15,'facC','wallB','floor',{n:[[33,1.4]]});wallG('wallB','x',49,27.2,38.8,[[30,1.1],[36.4,1.1]]);wallG('wallB','z',33,49.1,52.8,[[51,1]]);
box('cloth',28.4,.3,51.6,1.4,.3,2);box('white',28.4,.5,52.3,1.2,.14,.5);solid(28.4,51.6,1.4,2,.5);shelf(32.5,50,.5,1.6,1.9,.4);box('cloth',36.2,.35,52.3,2,.5,.8);box('cloth',36.2,.72,52.62,2,.5,.16);solid(36.2,52.3,2,.8,.7);table('plank',35.4,50.6,.9,.6,.45);
crate(28,46.2,.8);crate(28.2,47.1,.6);crate(37.6,46.4,.7);sign('APARTMAN 7',33,2.72,44.97,Math.PI,2.2,'#2a271f','#c9c7b8',.35);blood(30.5,47.3,1.8,.09);
// Tamirhane (güneydoğu)
slab('concrete',45,45,57,47);house(45,47,57,57,6,'facB','brick','concrete',{n:[[49.5,3.4],[55,1.2]]});
car(49.5,52.2,1,'carB',-.25);for(const i of[-1,1])for(const j of[-1,1]){box('metal',49.5+i*.7,.18,52.2+j*1.2,.25,.36,.25);}shelf(56.3,51.6,.5,4.6,2.1,.5);table('metal',52.6,56.25,3,.7,.9);
for(const[x,z,n]of[[46,48.2,3],[46.8,48.1,2],[52.2,46.2,3]]){for(let i=0;i<n;i++)cyl('coal',x,.13+i*.25,z,.34,.24);solid(x,z,.68,.68,n*.25);}
sign('OTO TAMİR',49.5,2.72,46.97,Math.PI,2.6,'#1c1f1e','#d8c040',.45);src(53,2.6,51.5,0xffb060,.8,3);
// Sokaklar: terk edilmiş arabalar, barikatlar, ateşler
for(const[x,z,v,m,t]of[[14,5,0,'carR'],[30,7.3,0,'carW',.12],[43,5.2,1,'carB'],[12,25.3,0,'carB'],[35.6,24.3,0,'carR',.12],[52,24.2,0,'carW'],[24,41,1,'carW'],[47,43.2,0,'carR'],[30,60.4,0,'carB',.12],[50,59,0,'carW'],
  [5,16,1,'carW'],[7.2,34,1,'carR',.12],[5,50,1,'carB'],[25.3,15,1,'carR'],[22.7,50,1,'carW',.12],[43.3,17,1,'carB'],[40.7,31,1,'carW'],[42,52,1,'carR'],[61,14,1,'carW',.12],[58.8,34,1,'carB'],[61,50,1,'carR']])car(x,z,v,m,t||0);
src(35.6,1.5,24.3,0xff6a20,1.4,1);blood(33,25,2.6);blood(24,31,2);blood(41.5,42.5,2.2);blood(9,23.5,2);blood(55,43.5,2);blood(24.5,58,2.4);blood(60,29,2);
bags(24,36.2,0,6);jersey(22.4,37.4,0,2);jersey(25.8,37.4,0,2);bags(42,11.6,0,5);jersey(40.2,12.8,0,2);bags(59.5,41,0,5);
barrel(22.2,22.2,1);barrel(44.6,39.9,1);barrel(7.6,43.2,1);barrel(58.2,26.4,1);barrel(40.2,58.3,1);barrel(26.2,9.6,0);barrel(57.6,45.6,0);
lampPost(21.6,26.4,1,0,3);lampPost(44.4,21.6,0,1,2);lampPost(39.6,44.4,1,0,3);lampPost(8.6,8.6,1,0,0);lampPost(57.4,57.4,-1,0,0);lampPost(26.4,57.4,0,-1,3);lampPost(57.4,8.6,0,1,0);lampPost(8.6,39.6,0,1,0);
dumpster(22,13,1);dumpster(44.2,49,1);dumpster(30,43.9,0);dumpster(62,22,1);crate(4,24,.8);crate(4.6,24.9,.6);crate(38,62,.8);crate(61.5,61,.9);crate(23,61.6,.7);
//@@WORLD@@
for(const m in B){const b=B[m],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.u,2));g.setIndex(b.i);const o=new THREE.Mesh(g,M[m]);o.castShadow=o.receiveShadow=true;scene.add(o);}
const moonL=new THREE.DirectionalLight(0x8fa4c8,.1);moonL.position.set(-20,40,-30);scene.add(moonL);
const moon=new THREE.Mesh(new THREE.CircleGeometry(2.6,28),new THREE.MeshBasicMaterial({color:0xaab4bc,fog:false}));scene.add(moon);
