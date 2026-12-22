Object.assign(sfx,{
  rasp(p,g=1){for(let i=0;i<3;i++)nz({ty:'bandpass',f:rr(1400,2200),f2:rr(700,1000),q:9,d:rr(.25,.5),g:.7*g,a:.08,w:i*.32,p,v:1});tn({ty:'sawtooth',f:rr(48,60),f2:40,d:1.1,g:.1*g,a:.2,p,v:1});},
  whoosh(){nz({ty:'highpass',f:600,f2:2600,d:.2,g:.4,a:.06,w:.06});},
  crack(){nz({f:1800,f2:300,d:.2,g:1});tn({f:200,f2:70,d:.15,g:.5});},
  groan(p,g=1,m=1){const f=rr(70,115)*m;tn({ty:'sawtooth',f,f2:f*rr(.7,.9),d:rr(.7,1.3),g:.16*g,a:.12,p,v:1});tn({ty:'square',f:f*2.02,f2:f*1.5,d:.8,g:.04*g,a:.15,p});nz({ty:'bandpass',f:rr(500,900),f2:rr(300,500),q:4,d:rr(.6,1.1),g:.5*g,a:.15,p,v:1});},
  zhit(p){nz({f:900,f2:200,d:.14,g:.9,p});tn({f:140,f2:60,d:.15,g:.5,p});},
  zdie(p){nz({f:700,f2:120,d:.35,g:1,p,v:1});tn({ty:'sawtooth',f:130,f2:45,d:.7,g:.25,a:.02,p,v:1});nz({f:300,d:.3,g:.9,w:.45,p});tn({f:60,f2:30,d:.3,g:.7,w:.45,p});},
  bite(){nz({ty:'bandpass',f:1800,f2:500,q:2,d:.18,g:1.4});nz({f:400,d:.12,g:1,w:.05});tn({f:110,f2:40,d:.3,g:.9});tn({ty:'sawtooth',f:300,f2:180,d:.25,g:.12,w:.02,v:1});},
  shove(){nz({f:600,f2:150,d:.18,g:.9});tn({f:95,f2:45,d:.2,g:.7});},
  engine(){const p=[14,1,49];for(let i=0;i<9;i++){nz({ty:'bandpass',f:300,q:3,d:.09,g:.9,w:i*.13,p});tn({ty:'sawtooth',f:70+i*3,f2:50,d:.1,g:.3,w:i*.13,p});}tn({ty:'sawtooth',f:38,f2:62,d:2.2,g:.45,a:.3,w:1.2,v:1});nz({f:220,d:2,g:.6,a:.3,w:1.2,v:1});},
  caralarm(p){for(let i=0;i<4;i++)tn({ty:'square',f:i%2?880:660,d:.2,g:.07,w:i*.22,p,v:1});},
  boom(){nz({f:3800,f2:90,d:.8,g:3.2,a:.001,v:1});nz({ty:'highpass',f:1200,d:.12,g:1.4,a:.001});tn({f:110,f2:24,d:.6,g:2,a:.001,v:1});nz({ty:'bandpass',f:1500,q:3,d:.07,g:.5,w:.38});nz({ty:'bandpass',f:1100,q:3,d:.08,g:.5,w:.52});},
  rshot(){nz({f:6200,f2:300,d:.3,g:2.1,a:.001,v:1});nz({ty:'highpass',f:2400,d:.06,g:1.2,a:.001});tn({f:190,f2:45,d:.22,g:1.1,a:.001,v:1});},
  crash(){nz({f:1400,f2:120,d:.6,g:2,a:.002,v:1});tn({f:90,f2:30,d:.5,g:1.3});for(const f of[431,977,1877])tn({f:f*rr(.9,1.1),d:rr(.4,.9),g:.1,v:1});nz({ty:'highpass',f:3500,d:.5,g:.35,w:.1});},
  vstart(){for(let i=0;i<6;i++){nz({ty:'bandpass',f:320,q:3,d:.08,g:.7,w:i*.11});tn({ty:'sawtooth',f:60+i*4,f2:46,d:.09,g:.25,w:i*.11});}tn({ty:'sawtooth',f:36,f2:70,d:1.1,g:.3,a:.2,w:.66,v:1});},
  help(p){for(let i=0;i<2;i++)tn({ty:'triangle',f:rr(420,520),f2:rr(300,360),d:.3,g:.12,a:.04,w:i*.38,p,v:1});}
});

/* ---------- Oyun durumu ---------- */
let mode='menu',T=0,playT=0,deaths=0,pick=[];
const P={x:18.4,z:55.6,yaw:0,pit:0,h:1.66,bob:0,vx:0,vz:0,light:false,bat:85,sta:100,tired:0,fuel:0,out:false,hp:100,guns:{pist:false,shot:false,rif:false},am:{pist:0,shot:0,rif:0},cur:'pist',aku:false,key:false,car:null,crouch:false,step:0,bot:0},K={};
Object.defineProperty(P,'gun',{get(){return P.guns.pist||P.guns.shot||P.guns.rif;},set(v){if(!v)P.guns={pist:false,shot:false,rif:false};}});Object.defineProperty(P,'ammo',{get(){return P.am[P.cur];},set(v){P.am[P.cur]=v;}});
const GUNS={pist:{n:'Tabanca',acc:'Tabancayı al',cd:.3,rng:45,rec:1,ns:32,box:5,g0:8,an:'tabanca mermisi',msg:'Polimer gövdeli tabanca, sekiz mermi. 1 ile beline koyarsın. Alarm çalıyor!'},shot:{n:'Pompalı',acc:'Pompalı tüfeği al',cd:.95,pel:8,rng:16,rec:1.9,ns:46,box:4,g0:6,an:'fişek',msg:'Pompalı tüfek, altı fişek. 3 ile çekersin. Yakından hepsini biçer. Alarm çalıyor!'},rif:{n:'Piyade tüfeği',acc:'Piyade tüfeğini al',cd:.105,auto:1,rng:70,rec:.5,ns:40,box:20,g0:30,an:'tüfek mermisi',msg:'Piyade tüfeği, otuz mermi. 4 ile çekersin. Basılı tutarsan tarar. Sesi duydular!'}};
const G={pw:0,pwt:0,w3:0,fh:0,pump:0,burst:0,lr:[],lid:1,wake:0,flash:0,next:14,amb:9,hb:0,shake:0,sub:0,alarm:0,al:0,tut:0,dr:0,hurt:0,cd:0,muz:0,rec:0,push:0,kills:0,pop:0,ft:0,wi:-1,tk:[],wv:null,final:0,ready:0,warn:0,w1:0,w2:0,eng:0,nr:99,ch:0,cut:0,ap:[0,0,0]};
U.bl={value:null};U.bs={value:0};
let sens=1,pn=null,noteOpen=false,scareT=0;
const NOTES=[['type','TELSİZ KAYDI, 03.12\n\nTahliye konvoyu gelmeyecek. Otogardaki sarı otobüs sağlam ama deposu boş, aküsü sökülmüş, anahtarı yok.\n\nDört bidon benzin: istasyonun büfesi, parktaki ambulans, itfaiye garajı, güneydeki çiftlik.\nAkü: doğudaki sanayi deposu.\nAnahtar: şoför, otoyolun güneyindeki askeri kontrol noktasına sığınmıştı.\nOtoyol kapısı elektrikle açılıyor. Kuzeydoğudaki trafo çalışmadan kimse çıkamaz.\n\nTelsize beş kişi cevap verdi: markette kasiyer, hastanede hemşire, okulda öğretmen, apartmanda yaşlı bir adam, çiftlikte usta.\n\nKarakolda tabanca, av bayiinde pompalı, kontrol noktasında tüfek var. Yürüyerek yetişemezsin: tamirhanenin önündeki motosikleti ya da otoparktaki siyah arabayı al.'],
  ['hand','Kafadan vur.\nGövdeye iki mermi gidiyor, kafaya bir.\nPompalı yakından üçünü birden indirir, uzaktan işe yaramaz.\n\nMermin yoksa sopayla vur, o da yoksa it ve kaç.\nGözü olmayanlar görmez, duyar: yanlarından eğilerek geç.\nİri olana tabanca mermisi harcama.\nKoşarsan duyarlar. Eğilirsen duymazlar.\n\nArabayla üstlerine sürersen ezersin ama motorun sesi hepsini çağırır.\nDuvara, arabanın üstüne tırman: bacağına uzanırlar ama etrafı görürsün.'],
  ['hand','Isırılanı içeri almayın dedim.\nDinlemediler.\n\nSargılar tezgâhın altında.'],
  ['hand','Çocukları servisle gönderdik. Ben anahtarları teslim etmeden çıkamam dedim. Ne aptallık.\n\nKapıyı çalan olursa açmayacağım. İnsan gibi çalmıyorlar.'],
  ['type','ACİL SERVİS, NÖBET DEFTERİ\n\n02.12 gece: 41 ısırık vakası. Ateş, sonra nabız yok, sonra kalkıyorlar.\nMorgun kapısını zincirledik.\n\nSelin Hemşire ilaç deposunda. Çıkmasın dedim.'],
  ['hand','Kepengi indirdim, alarmı kurdum.\nPompalı tezgâhın üstünde, fişekler rafta.\n\nAlan kişi bilsin: o alarm üç sokak öteden duyulur.'],
  ['type','KONTROL NOKTASI 7, SON KAYIT\n\nHat düştü. Kuzey barikatı aşıldı.\nOtobüs şoförünü içeri aldık, anahtarı masada.\nTüfek ve cephane çadırların önünde.\n\nGeri çekilme emri gelmedi. Gelmeyecek.'],
  ['hand','Kemal Usta ambarda. Kapıyı içeriden sürgüledi.\nBidonu traktör için saklıyorduk, ambarda duruyor.\n\nAvludakilere yaklaşma. Komşularımızdı.']];
const ITEMS=[['gun',19.4,.8,13.2,'pist'],['gun',87,.99,50.2,'shot'],['gun',104.6,.8,98,'rif'],
  ['fuel',54.2,.08,10.4,'İstasyon'],['fuel',34.4,.08,37.8,'Park'],['fuel',109.2,.08,10.6,'İtfaiye'],['fuel',158,.08,91.8,'Benzinlik'],['aku',127.8,.8,51,'Sanayi deposu'],['key',63.4,.8,170.4,'Köy kahvesi'],
  ['note',20.1,.8,55.95,0],['note',12.3,.8,15.6,1],['note',50.4,.99,32,2],['note',36.6,.8,17.5,3],['note',66.6,.99,37.2,4],['note',88,.99,50.3,5],['note',115,.8,104.95,6],['note',24,.8,103.8,7],
  ['ammo',19.9,.8,13.3],['ammo',20.4,.16,15.6],['ammo',11.6,.8,15.4],['ammo',36.6,.8,16.9],['ammo',19.2,.99,29.9],['ammo',35.3,.49,50.6],['ammo',52,.94,56.2],['ammo',14.6,.95,5],['ammo',52.6,.95,24.2],['ammo',49.4,.99,11.3],['ammo',36.9,.08,35.1],
  ['ammo',72.4,.8,31],['ammo',107.5,.8,10.2],['ammo',119.6,.8,121],['ammo',70.6,.09,107],['ammo',64.4,.09,36.6],['ammo',126.4,.09,46.6],
  ['ammo',86,.99,50.2,'shot'],['ammo',89,.99,50.3,'shot'],['ammo',82.6,.09,46.6,'shot'],['ammo',24.5,.8,103.6,'shot'],['ammo',40,.09,99,'shot'],['ammo',119.2,.09,53,'shot'],['ammo',105,.09,14,'shot'],['ammo',46.9,.09,55.6,'shot'],
  ['ammo',105.1,.8,98.2,'rif'],['ammo',115.9,.8,104.4,'rif'],['ammo',105.6,.09,102,'rif'],['ammo',111.8,.09,102.4,'rif'],['ammo',119.9,.8,120.6,'rif'],['ammo',100,.09,105.6,'rif'],['ammo',121,.09,105.6,'rif'],
  ['med',50.4,.99,33.8],['med',50.4,.99,34.4],['med',19.2,.99,28.6],['med',28.4,.6,51.2],['med',11.4,.8,15.7],['med',36.6,.8,17.9],['med',53.4,.94,56.3],['med',66.2,.99,37.3],['med',67.1,.99,37.1],['med',64.6,.72,31.6],['med',72,.8,31.1],['med',104.3,.8,97.7],['med',70.6,.09,109],['med',23.6,.8,103.9],
  ['batt',19.8,.8,56.3],['batt',19.2,.99,30.3],['batt',51.6,.94,56.3],['batt',48.6,.99,11.3],['batt',30,.72,15.4],['batt',73,.8,30.9],['batt',107.9,.8,10.3],['batt',127.8,.8,50.2],['batt',115,.8,104.3],
  ['mel',19.9,.02,54.6,'sopa'],['mel',51.5,.02,49.6,'boru'],['mel',18.9,.02,35.6,'boru'],['mel',28.2,.02,20.1,'balta'],['mel',10.7,.02,13.3,'balta'],['mel',31.3,.02,34.4,'sopa'],['mel',47.9,.02,31.2,'sopa'],
  ['mel',108.6,.09,16.4,'balta'],['mel',41,.09,100.5,'pala'],['mel',89.6,.09,47,'pala'],['mel',125.6,.09,52,'levye'],['mel',47.6,.09,54.6,'levye'],['mel',106.4,.09,100,'pala'],['mel',71.6,.09,36,'levye'],
  ['bot',18.8,.02,54.2],['bot',24,.02,50],['bot',40,.02,24.6],['bot',6.4,.02,30],['bot',42.6,.02,44],['bot',60,.02,20],['bot',78.5,.02,42],['bot',96,.02,26],['bot',114,.02,58],['bot',132,.02,30],['bot',150,.02,50],['bot',168,.02,22],['bot',100,.02,78.6],['bot',60,.02,76.6],['bot',140,.02,79],['bot',186,.02,40],['bot',24.4,.02,8],['bot',59.6,.02,44],
  ['bot',28,.09,92],['bot',70,.09,104],['bot',108,.09,93],['bot',156,.09,86],['bot',31,.09,140],['bot',109,.09,140],['bot',159,.09,140],['bot',56,.09,158.4],['bot',70,.09,160],['bot',24,.09,160.4],['bot',150,.09,158],['bot',120,.09,172],['bot',146,.09,173],['bot',170,.09,116],['bot',90,.09,146],['bot',125,.09,150],
  ['med',158,.99,33],['med',159,.99,33.1],['med',160,.99,32.9],['med',157.2,.99,33],['batt',161,.99,33],
  ['ammo',176,.99,47,'rif'],['ammo',177,.99,47.1,'rif'],['ammo',178,.99,46.9,'rif'],['ammo',175,.99,47,'shot'],['ammo',179,.99,47,'shot'],['ammo',174.9,.99,46.8],['ammo',179.2,.99,47.1],['mel',180,.09,52,'pala'],
  ['med',156,.99,99.6],['batt',155,.99,99.6],['ammo',157,.99,99.6],['ammo',178,.8,119.6,'shot'],['ammo',177.6,.8,119.7,'shot'],['med',178.4,.8,119.5],['mel',174,.09,116,'balta'],
  ['med',42,.8,147.4],['ammo',60,.8,146.4],['batt',74,.8,147.4],['med',48,.8,168.6],['ammo',74,.8,168.6,'shot'],['mel',60,.09,156,'sopa'],['ammo',61.4,.8,170.4,'rif'],
  ['ammo',11.4,.8,155],['med',11.4,.8,156],['mel',15,.09,155.5,'levye'],['mel',152,.09,150,'balta'],['ammo',151,.8,151],['batt',151.6,.8,151.2],['ammo',107,.8,187.4],['med',106.4,.8,187.4],['ammo',107.8,.8,187.4,'rif'],['batt',108.4,.8,187.4]];
const LBL={gun:'Tabancayı al',fuel:'Benzin bidonunu al',note:'Oku',ammo:'Mermileri al',med:'İlk yardım çantasını al',batt:'Pilleri al',aku:'Aküyü al',key:'Otobüs anahtarını al',bot:'Şişeyi al'};
function fuelMesh(){const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0x8a1c14,roughness:.5,emissive:0x2a0604}),a=new THREE.Mesh(new THREE.BoxGeometry(.3,.36,.14),m),b=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.08,10),M.dark),c=new THREE.Mesh(new THREE.TorusGeometry(.05,.012,6,14,Math.PI),M.dark);a.position.y=.18;b.position.set(.1,.4,0);c.position.set(-.04,.36,0);g.add(a,b,c);return g;}
function ammoBox(){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.BoxGeometry(.1,.05,.07),new THREE.MeshStandardMaterial({color:0x6a5a2a,roughness:.6,emissive:0x1c1606}));a.position.y=.025;g.add(a);for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.03,8),dull);b.position.set(-.025+i*.025,.065,0);g.add(b);}return g;}
function akuMesh(){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.18),new THREE.MeshStandardMaterial({color:0x16181c,roughness:.5,emissive:0x05070a})),b=new THREE.Mesh(new THREE.BoxGeometry(.3,.03,.18),new THREE.MeshStandardMaterial({color:0x9a1c14,roughness:.5,emissive:0x2a0604}));a.position.y=.1;b.position.y=.215;g.add(a,b);for(const x of[-.09,.09]){const t=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,.04,8),brass);t.position.set(x,.25,0);g.add(t);}return g;}
function keyMesh(){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.TorusGeometry(.018,.005,6,14),brass),b=new THREE.Mesh(new THREE.BoxGeometry(.008,.004,.05),brass),c=new THREE.Mesh(new THREE.BoxGeometry(.05,.004,.03),new THREE.MeshStandardMaterial({color:0xb8a020,roughness:.5,emissive:0x3a3006}));a.rotation.x=1.5708;a.position.y=.006;b.position.set(0,.006,.04);c.position.set(.04,.006,-.01);g.add(a,b,c);return g;}
const botM=new THREE.MeshStandardMaterial({color:0x2c5a38,roughness:.15,metalness:.2,transparent:true,opacity:.82,emissive:0x06140a});
function botMesh(){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.16,10),botM),b=new THREE.Mesh(new THREE.CylinderGeometry(.013,.03,.09,10),botM);a.position.y=.08;b.position.y=.2;g.add(a,b);return g;}
function addItem(t,x,y,z,ex,id){const o=t==='fuel'?fuelMesh():t==='gun'?gunPick(ex||'pist'):t==='aku'?akuMesh():t==='key'?keyMesh():t==='ammo'?ammoBox():t==='med'?medMesh():t==='batt'?battMesh():t==='mel'?melMesh(ex):t==='bot'?botMesh():noteMesh();o.position.set(x,y,z);if(t!=='note')o.rotation.y=R()*6.3;scene.add(o);const p={t,o,p:o.position,x:ex,id};pick.push(p);return p;}
function placeItems(){pick.forEach(p=>scene.remove(p.o));pick=[];G.tk=[];ITEMS.forEach((d,i)=>addItem(d[0],d[1],d[2],d[3],d[4],i));}
const drop=(t,x,z)=>addItem(t,x,.02,z,'d',-1);
const ASH=(()=>{const n=isTouch?160:420,p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=rr(-7,7);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.Points(g,new THREE.PointsMaterial({color:0x9a9a92,size:.02,transparent:true,opacity:.32,depthWrite:false}));o.frustumCulled=false;scene.add(o);return{o,p,n};})();
function ash(dt){const c=cam.position,p=ASH.p;for(let i=0;i<ASH.n;i++){const k=i*3;p[k]+=(Math.sin(T*.6+i)*.12+.1)*dt;p[k+1]-=(.16+(i%5)*.03)*dt;p[k+2]+=Math.cos(T*.5+i*1.7)*.1*dt;const x=p[k]-c.x,y=p[k+1]-c.y,z=p[k+2]-c.z;if(x>7)p[k]-=14;else if(x<-7)p[k]+=14;if(y>5)p[k+1]-=8;else if(y<-3)p[k+1]+=8;if(z>7)p[k+2]-=14;else if(z<-7)p[k+2]+=14;}ASH.o.geometry.attributes.position.needsUpdate=true;}

/* ---------- Sürü: herkes oyuncuya giden en kısa yolu aynı haritadan okur ---------- */
const flow=new Uint16Array(NW*NH);
function flowUpd(lim=150){flow.fill(65535);const s=nearFree(P.x,P.z);flow[s]=0;let h=0,t=0;Q[t++]=s;while(h<t){const k=Q[h++],d=flow[k]+1;if(d>lim)continue;const i=k%NW,j=k/NW|0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){if(!a&&!b)continue;const I=i+a,J=j+b;if(I<0||J<0||I>=NW||J>=NH)continue;const n=J*NW+I;if(flow[n]!==65535||!nav[n])continue;if(a&&b&&(!nav[j*NW+I]||!nav[J*NW+i]))continue;flow[n]=d;Q[t++]=n;}}}
function flowDir(o){let k=ci(o.x,o.z);if(flow[k]===65535){k=nearFree(o.x,o.z);if(flow[k]===65535)return null;return[(k%NW+.5)*NS,((k/NW|0)+.5)*NS];}
  let b=flow[k],bi=-1;const i=k%NW,j=k/NW|0;for(let c=-1;c<2;c++)for(let a=-1;a<2;a++){const I=i+a,J=j+c;if(I<0||J<0||I>=NW||J>=NH)continue;const n=J*NW+I;if(flow[n]<b&&!(a&&c&&(!nav[j*NW+I]||!nav[J*NW+i]))){b=flow[n];bi=n;}}
  return bi<0?null:[(bi%NW+.5)*NS,((bi/NW|0)+.5)*NS];}
flowUpd(9999);
const OUT=[];for(let k=0;k<nav.length;k++)if(nav[k]&&flow[k]!==65535){const x=(k%NW+.5)*NS,z=((k/NW|0)+.5)*NS;if(!(x<21.5&&z>44.5)&&!INT.some(r=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]))OUT.push(k);}
function spot(d0,d1){for(let i=0;i<60;i++){const k=OUT[R()*OUT.length|0],x=(k%NW+.5)*NS,z=((k/NW|0)+.5)*NS,d=Math.hypot(x-P.x,z-P.z);if(d>d0&&d<d1&&flow[k]!==65535&&(d>32||!sight(P.x,P.z,x,z)))return[x,z];}return null;}
function collide(o,r,y=0){for(let k=0;k<3;k++)for(const s of solids){if(s.h<=y+.35)continue;const x=cl(o.x,s.x0,s.x1),z=cl(o.z,s.z0,s.z1);let dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);if(d>=r)continue;if(d<1e-5){const q=[[s.x0-o.x-r,0],[s.x1-o.x+r,0],[0,s.z0-o.z-r],[0,s.z1-o.z+r]].sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))[0];o.x+=q[0];o.z+=q[1];continue;}o.x+=dx/d*(r-d);o.z+=dz/d*(r-d);}}
const inside=(x,z)=>INT.some(r=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]);
const LAIR=[[68,34,[[66,33,'b'],[72.5,35,'n'],[68,37,'n'],[73,31.5,'k']]],[122,51,[[121,51,'i'],[125,47.4,'n'],[120.4,55,'k'],[126,54,'n']]],[110,99,[[108,98,'i'],[112,102,'n'],[104.4,101,'k'],[116,99.4,'n'],[110,94.6,'b'],[119,103,'n']]],[36,102,[[40,103.4,'n'],[26,101,'n'],[33,104,'k'],[35,98,'b']]],
  [87,48,[[84.6,48,'n'],[90,47.6,'k']]],[105,13,[[106,13.4,'n'],[108,15,'b'],[101,16,'n']]],[122,15,[[121.6,16,'n'],[126.4,12.4,'k'],[119,18,'n']]],[70,108,[[70.6,110.6,'n'],[72,106.6,'n'],[66.6,109,'k']]],[116,119,[[113,118,'n'],[118.6,123.4,'b']]],[13,110,[[10,108,'n'],[17,109,'n']]],
  [159,35,[[157,36,'n'],[162,33.4,'b'],[159,41,'n']]],[177,50,[[175,50,'i'],[180,52,'n'],[173,48,'k'],[168,49.5,'n']]],[156,91,[[156,98,'b'],[150,90,'n'],[160,88,'n'],[164,95,'k']]],[176,118,[[176,117,'n'],[169,120,'b']]],
  [58,158,[[46,157,'n'],[56,160,'n'],[64,158,'k'],[72,157,'n'],[44,149.4,'b'],[62,167,'i'],[76,166,'n'],[50,166.6,'n']]],[20,163,[[14,164,'n'],[20,168,'n'],[26,160,'n'],[22,172,'b'],[12,157,'n'],[30,170,'k']]],
  [151,151,[[150,152,'i'],[147,148,'n'],[160,158,'n'],[141,153,'k']]],[136,178,[[110,178.6,'n'],[124,178.6,'n'],[134,178.4,'b'],[146,178.6,'n'],[160,178.6,'k'],[107,186,'n'],[166,173.4,'n']]]];
const KIND={n:{hp:2,dm:1,sc:1},k:{hp:2,dm:1,sc:.97,run:1},b:{hp:3,dm:2.3,sc:1.05,blind:1,spd:2.45},i:{hp:7,dm:1.8,sc:1.3,hv:1,spd:.95}};
const ZB=[...(isTouch?'nnnnnnkkbbin':'nnnnnnnnnnnnnnnnnnnnkkkkkkbbbbbiii')].map((c,i)=>{const r=rig(c==='n'?ZV[i%ZV.length]:ZKV[c]),K=KIND[c],w=K.hv?K.sc*1.12:K.sc;r.g.scale.set(w,K.sc,w);return{r,zb:1,kd:c,K,st:'gone'};});
const zs=(q,g)=>q.K.blind?sfx.rasp([q.x,1.5,q.z],g):sfx.groan([q.x,1.5*q.K.sc,q.z],g*(q.K.hv?1.4:1),q.K.hv?.55:q.K.run?1.25:1);
function zspawn(x,z,o={}){const kd=o.kd||'n',gone=ZB.filter(a=>a.st==='gone');let q=gone.find(a=>a.kd===kd)||gone.find(a=>a.kd==='n'||a.kd==='k');
  if(!q&&o.wv)q=ZB.filter(a=>!a.wv&&a.st==='idle').sort((a,b)=>Math.hypot(b.x-P.x,b.z-P.z)-Math.hypot(a.x-P.x,a.z-P.z))[0];if(!q)return null;
  Object.assign(q,{x,z,a:R()*6.3,st:o.hunt?'chase':'idle',hp:q.K.hp,run:q.K.run?1:0,v0:rr(1.05,1.65),v1:rr(2.5,3.2),ix:x,iz:z,sp:0,ph:R()*6,seed:R()*9,t:0,wt:rr(0,3),wa:-1,atk:0,reach:0,fall:0,sink:0,see:0,lost:0,hunt:o.hunt||0,gr:rr(1,6),wv:o.wv||0,kx:0,kz:0,hitd:0,ac:0});q.r.g.visible=true;hpose(q.r,q,.016,T);return q;}
function populate(){const m=Math.round(10*D().cn);for(let i=0;i<m;i++){const s=spot(15,44),r=R();if(s)zspawn(s[0],s[1],{kd:r<.14?'b':r<.3?'k':r<.35?'i':'n'});}}
function zkill(q){q.st='dead';q.t=0;q.sp=0;G.kills++;sfx.zdie([q.x,1.2,q.z]);splat(q.x,q.z);if(P.gun&&R()<.12)drop('ammo',q.x+rr(-.3,.3),q.z+rr(-.3,.3));}
function noise(x,z,r,h=5){const np=Math.hypot(x-P.x,z-P.z)<4;for(const q of ZB){if(q.st!=='idle'&&q.st!=='sus'&&q.st!=='chase')continue;const d=Math.hypot(q.x-x,q.z-z);if(d>r*(q.K.blind?1.6:1))continue;
  if(h>=30||q.wv||h>=10&&d<r*.35||q.K.blind&&np){q.hunt=Math.max(q.hunt,q.K.blind&&h<30?3.5:h);if(q.st!=='chase'){q.st='chase';q.lost=0;}}
  else if(q.st!=='chase'){if(q.st==='idle')q.t=0;q.st='sus';q.ix=x;q.iz=z;q.t=Math.max(q.t,rr(5,8)+h*.3);q.see=Math.max(q.see,.35);}}}
function hurt(q){P.hp-=rr(18,25)*D().dm*q.K.dm;G.hurt=1;G.shake=.6;hud();sfx.bite();if(P.hp<=0)scare(q);}
function zombies(dt,menu){let nr=99,nq=null,ch=0,ca=0,dm=0;
  for(const q of ZB){if(q.st==='gone')continue;
    if(q.st==='dead'){q.t+=dt;q.fall=Math.min(1,q.fall+dt*3.4);q.atk=0;if(q.t>12){q.sink+=dt*.12;if(q.t>15){q.st='gone';q.r.g.visible=false;continue;}}hpose(q.r,q,dt,T);continue;}
    if(q.st==='grab'){q.sp=0;q.atk=0;q.fall=Math.min(.45,q.fall+dt*1.2);hpose(q.r,q,dt,T);continue;}
    const dx=P.x-q.x,dz=P.z-q.z,d=menu?99:Math.hypot(dx,dz);
    if(!menu&&d>46&&!q.wv){q.r.g.visible=false;if(q.st==='chase'&&d>58){q.st='idle';q.hunt=0;}if(d>68&&q.st==='idle')q.st='gone';continue;}q.r.g.visible=true;
    let want=0,tx=0,tz=0,go=false;q.hunt=Math.max(0,q.hunt-dt);q.ac=(q.ac||0)-dt;
    if(q.st==='stun'){q.t-=dt;q.x+=q.kx*dt;q.z+=q.kz*dt;const e=Math.exp(-dt*5);q.kx*=e;q.kz*=e;q.atk=0;if(q.t<=0){q.st='chase';q.lost=0;}}
    else if(q.st==='atk'){q.t+=dt;q.atk=Math.sin(Math.min(1,q.t/.6)*Math.PI);const ta=Math.atan2(dx,dz);q.a+=Math.atan2(Math.sin(ta-q.a),Math.cos(ta-q.a))*.2;if(!q.hitd&&q.t>.3){q.hitd=1;if(d<(P.y>.4?1.9:1.45)+(q.K.hv?.35:0))hurt(q);if(mode!=='play')return;}if(q.t>.85){q.st='chase';q.atk=0;q.ac=rr(.6,1.1);}}
    else{let vis=0;if(!menu&&!G.sk){if(q.K.blind){if(d<1.3)vis=4;}else{const rng=(P.car?24:P.light?15:9)*(P.crouch?.5:1)*(G.hide?.3:1)*((P.mv||0)<.15?.8:1)*D().see*(q.st==='chase'?1.6:1);
        if(d<rng){const fa=Math.atan2(dx,dz),df=Math.abs(Math.atan2(Math.sin(fa-q.a),Math.cos(fa-q.a)));if((df<1.15||q.st==='chase'||d<(P.crouch?.8:1.5))&&(d<1.5||sight(q.x,q.z,P.x,P.z)))vis=(1-d/rng)*1.5+.2;}}}
      const sees=vis>0;
      if(q.st==='idle'||q.st==='sus'){q.see=sees?Math.min(1,q.see+dt*vis*(q.st==='sus'?1.4:1)):Math.max(0,q.see-dt*.2);
        if(q.see>=1){q.st='chase';q.lost=0;zs(q,1.4);noise(q.x,q.z,9,30);}
        else if(sees){if(q.st==='idle'&&q.see>.3){q.st='sus';q.t=rr(5,8);zs(q,.6);}if(q.st==='sus'){q.ix=P.x;q.iz=P.z;q.t=Math.max(q.t,4);}}}
      if(q.st==='sus'){q.t-=dt;const X=q.ix-q.x,Zd=q.iz-q.z,L=Math.hypot(X,Zd),sv=q.K.blind?q.K.spd:q.v0*1.2;if(q.t<=0){q.st='idle';q.wt=rr(1,3);q.wa=-1;}
        else if(L>1.3&&walkable(q.x,q.z,q.ix,q.iz)){want=sv;tx=q.ix;tz=q.iz;go=true;}
        else if(L>1.3&&Math.hypot(q.ix-P.x,q.iz-P.z)<6){const f=flowDir(q);if(f){want=sv;tx=f[0];tz=f[1];go=true;}}
        else if(L>1.3){const ta=Math.atan2(X,Zd);q.a+=Math.atan2(Math.sin(ta-q.a),Math.cos(ta-q.a))*(1-Math.exp(-dt*3));}
        else q.a+=Math.sin(T*.8+q.seed)*dt*1.3;}
      else if(q.st==='idle'){q.wt-=dt;if(q.wt<0){q.wt=rr(2,6);q.wa=R()<.4?-1:R()*6.3;}if(q.wa>=0){want=.45;tx=q.x+Math.sin(q.wa)*2;tz=q.z+Math.cos(q.wa)*2;go=true;}}
      if(q.st==='chase'){q.lost=sees?0:q.lost+dt;if(q.lost>(q.K.blind?2:5)&&q.hunt<=0&&!q.wv){q.st='sus';q.ix=P.x;q.iz=P.z;q.t=rr(7,11);q.see=.5;}
        else if(d<(P.y>.4?1.6:1.05)+(q.K.hv?.3:0)&&(sees||d<1.2)&&q.ac<=0){q.st='atk';q.t=0;q.hitd=0;zs(q,1.5);}
        else{want=(q.K.spd||(q.wv?(q.run?3.15:q.v0*1.3):q.run?3.7:q.v1))*D().sp;ch++;if(d<7&&walkable(q.x,q.z,P.x,P.z)){tx=P.x;tz=P.z;go=true;}else{const f=flowDir(q);if(f){tx=f[0];tz=f[1];go=true;}}}}}
    q.reach=lerp(q.reach,q.st==='atk'||q.st==='chase'&&d<7?1:0,1-Math.exp(-dt*4));
    if(go){const X=tx-q.x,Zd=tz-q.z,L=Math.hypot(X,Zd)||1;q.sp=lerp(q.sp,want,1-Math.exp(-dt*4));q.x+=X/L*q.sp*dt;q.z+=Zd/L*q.sp*dt;const ta=Math.atan2(X,Zd);q.a+=Math.atan2(Math.sin(ta-q.a),Math.cos(ta-q.a))*(1-Math.exp(-dt*6));}else q.sp=lerp(q.sp,0,1-Math.exp(-dt*6));
    for(const o of ZB)if(o!==q&&o.st!=='gone'&&o.st!=='dead'){const X=q.x-o.x,Zd=q.z-o.z,L=Math.hypot(X,Zd);if(L<.55&&L>1e-4){q.x+=X/L*(.55-L)*.5;q.z+=Zd/L*(.55-L)*.5;}}
    if(!menu&&d<.5&&d>1e-4){q.x-=dx/d*(.5-d);q.z-=dz/d*(.5-d);}
    collide(q,.28);hpose(q.r,q,dt,T);
    if(!menu){q.gr-=dt;if(q.gr<0&&d<22){q.gr=q.st==='chase'?rr(1.6,4.5):rr(5,13);zs(q,q.st==='chase'?1:.5);}if(d<nr){nr=d;nq=q;}if(q.st==='chase'||q.st==='atk')ca++;else if(q.see>dm)dm=q.see;}}
  G.nr=nr;G.nq=nq;G.ch=ch;G.ca=ca;G.det=dm;}
function wave(n,run,gap=.9){G.wv={left:n>900?n:Math.round(n*D().cn),t:1.5,gap,run,act:0};}
function horde(dt){G.pop-=dt;if(G.pop<0){G.pop=4;if(ZB.filter(q=>q.st!=='gone'&&q.st!=='dead').length<Math.round(10*D().cn)){const s=spot(30,44);if(s)zspawn(s[0],s[1],{kd:R()<.14?'b':R()<.2?'k':'n'});}}
  const w=G.wv;if(w){w.t-=dt;w.act=ZB.filter(q=>q.wv&&q.st!=='gone'&&q.st!=='dead').length;if(w.left>0&&w.t<0&&w.act<(isTouch?7:12)){w.t=w.gap;const s=spot(15,30);if(s&&zspawn(s[0],s[1],{hunt:999,wv:1,kd:G.final>0&&R()<.07?'i':R()<.08?'b':R()<w.run?'k':'n'}))w.left--;}
    if(w.left<=0&&!w.act){G.wv=null;if(mode==='play')say('Sokak sustu. Şimdilik.',4);}}
  LAIR.forEach((l,i)=>{if(!G.lr[i]&&Math.hypot(l[0]-P.x,l[1]-P.z)<30){G.lr[i]=1;for(const z of l[2])zspawn(z[0],z[1],{kd:z[2]});}});
  if(G.pw===1){const far=Math.hypot(P.x-TRAFO.x,P.z-TRAFO.z)>20;if(!far)G.pwt-=dt;G.far=far;if(G.pwt<=0){G.pw=2;if(G.wv)G.wv.left=0;gateCol();sfx.power();say('Elektrik geldi. Otoyol kapısının ışığı yeşile döndü.',5);save();}}
  if(G.final>0){G.final-=dt;if(G.final<=0){G.final=0;G.ready=1;if(G.wv)G.wv.left=0;sfx.power();say('Motor hazır. Otobüse bin!',5);}}
  if(G.final>0||G.ready){G.eng-=dt;if(G.eng<0){G.eng=.22;tn({ty:'sawtooth',f:rr(46,54),f2:40,d:.24,g:.14,p:[14,1,49]});}}}

/* ---------- Hayatta kalanlar ---------- */
const SV=[['Emre','Market',10.6,37.6,'Dışarısı onlarla dolu. Peşindeyim.',2.4],['Selin','Hastane',67.4,33.2,'İlaç çantamı aldım. Sen önden git.',-1.6],['Nermin','Okul',37.7,14.4,'Çocuklar gitti, ben kaldım. Gidelim.',-2.2],['Hasan','Apartman',37.6,51.4,'Yavaş yürürüm evlat, beni bırakma.',-.8],['Kemal','Çiftlik',40,102.6,'O otobüs çalışır. Aküsünü tak, deposunu doldur, yeter.',-2.3]]
  .map((d,i)=>({n:d[0],place:d[1],hx:d[2],hz:d[3],x:d[2],z:d[3],line:d[4],ha:d[5],a:d[5],r:rig(SVV[i]),st:'wait',sp:0,ph:0,cr:.3,atk:0,fall:0,t:0,zb:0,seed:i,help:2}));
function talk(s){if(s.st==='wait'){s.st='follow';say(s.n+': '+s.line,5);sfx.paper();}else{s.st='wait';say(s.n+' burada bekliyor.',2);}G.wi=-1;hud();}
function survivors(dt){for(const s of SV){if(s.st==='saved')continue;if(s.st==='ride'){s.x=P.x;s.z=P.z;continue;}const dx=P.x-s.x,dz=P.z-s.z,d=Math.hypot(dx,dz);if(d>40){s.r.g.visible=false;if(s.st!=='wait'){s.st='wait';say(s.n+' geride kaldı.',3);hud();}continue;}s.r.g.visible=true;let mv=false;
    if(s.st!=='wait'){const dg=ZB.some(q=>q.st!=='gone'&&q.st!=='dead'&&Math.hypot(q.x-s.x,q.z-s.z)<2.6);if(dg&&s.st==='follow'){s.st='cower';s.t=0;hud();}if(s.st==='cower'){if(dg){s.t=0;s.help-=dt;if(s.help<0){s.help=rr(4,7);sfx.help([s.x,1.4,s.z]);}}else{s.t+=dt;if(s.t>.6){s.st='follow';hud();}}}
      if(s.st==='follow'){const bd=Math.hypot(s.x-BUS.x-.6,s.z-BUS.z),tb=bd<11&&walkable(s.x,s.z,BUS.x+.6,BUS.z);if(bd<1.6||bd<3.2&&d<3){s.st='saved';s.r.g.visible=false;sfx.pick();G.warn=0;G.wi=-1;say(`${s.n} otobüse bindi. ${SV.filter(a=>a.st==='saved').length}/5`,4);hud();save();continue;}
        if(tb||d>1.9){mv=true;let tx=P.x,tz=P.z;if(tb){tx=BUS.x+.6;tz=BUS.z;}else if(!walkable(s.x,s.z,P.x,P.z)){const f=flowDir(s);if(f){tx=f[0];tz=f[1];}}const X=tx-s.x,Zd=tz-s.z,L=Math.hypot(X,Zd)||1;s.sp=lerp(s.sp,tb?3:Math.min(3.8,1.2+d*.8),1-Math.exp(-dt*5));s.x+=X/L*s.sp*dt;s.z+=Zd/L*s.sp*dt;const ta=Math.atan2(X,Zd);s.a+=Math.atan2(Math.sin(ta-s.a),Math.cos(ta-s.a))*(1-Math.exp(-dt*8));
          for(const o of SV)if(o!==s&&o.st!=='saved'){const X2=s.x-o.x,Z2=s.z-o.z,L2=Math.hypot(X2,Z2);if(L2<.6&&L2>1e-4){s.x+=X2/L2*(.6-L2)*.5;s.z+=Z2/L2*(.6-L2)*.5;}}collide(s,.27);}}}
    if(!mv){s.sp=lerp(s.sp,0,.2);if(d<5&&s.st!=='cower'){const ta=Math.atan2(dx,dz);s.a+=Math.atan2(Math.sin(ta-s.a),Math.cos(ta-s.a))*.06;}}
    s.cr=lerp(s.cr,s.st==='cower'?1:s.st==='wait'?.3:0,1-Math.exp(-dt*7));hpose(s.r,s,dt,T);}}

function say(t,d=4){$('sub').textContent=t;$('sub').classList.add('on');G.sub=d;}
function goal(t){if(t!==G.gt){G.gt=t;$('goal').textContent=t;}}
function hud(){document.querySelectorAll('#fuses i').forEach((e,i)=>e.className=i<P.fuel?'f':'');document.querySelectorAll('#sv i').forEach((e,i)=>e.className=SV[i].st==='saved'?'f':SV[i].st==='wait'?'':'w');$('amW').classList.toggle('hide',!P.gun&&!P.ammo);$('tG').classList.toggle('hide',!P.gun&&!P.mel);$('amW').firstElementChild.textContent=GUNS[P.cur].n;$('mlW').classList.toggle('hide',!P.mel);if(P.mel){const W=WPN[P.mel.k];$('mlN').textContent=W.n;$('mlb').style.width=P.mel.d/W.d*100+'%';$('mlW').style.opacity=P.mo?1:.45;}$('amW').style.opacity=P.out?1:.45;$('am').textContent=P.ammo;$('hpb').style.width=Math.max(0,P.hp)+'%';$('bt').textContent=P.bot;}
function reset(full){Object.assign(P,{x:18.4,z:55.6,yaw:0,pit:0,crouch:false,sta:100,tired:0,vx:0,vz:0,light:false,hp:100,y:0,vy:0,air:0,slide:0,cl:null});for(const s of SV)if(s.st==='ride'){s.st='wait';s.r.g.visible=true;}if(P.car){vpark(P.car);P.car=null;}lampM.color.setHex(0x2a2620);tailM.color.setHex(0x3a0604);if(A.eg)A.eg.gain.value=0;if(G.pw===1)G.pw=0;G.lr=[];G.burst=0;K.M0=0;
  Object.assign(G,{muz:0,rec:0,push:0,wv:null,final:0,ready:0,warn:0,alarm:0,hurt:0,cut:0,wi:-1,pop:3,ft:0,lid:1,wake:0,nr:99,ch:0});
  for(const q of ZB){q.st='gone';q.r.g.visible=false;}
  G.sw=0;G.sk=null;G.lis=0;K.KeyQ=0;for(const b of BOT){b.on=0;b.o.visible=false;}if(full){P.bot=1;P.fuel=0;P.gun=false;P.am={pist:0,shot:0,rif:0};P.cur='pist';P.aku=P.key=false;G.pw=0;G.w3=0;G.drv=0;G.strap=0;for(const c of VEH){c.x=c.hx;c.z=c.hz;c.a=c.ha;vpark(c);}P.out=false;P.mel=null;P.mo=false;G.md=0;G.dr=0;P.ammo=0;P.bat=85;G.tut=0;G.kills=0;G.w1=G.w2=0;playT=0;deaths=0;placeItems();for(const s of SV){s.st='wait';s.x=s.hx;s.z=s.hz;s.a=s.ha;s.cr=.3;s.r.g.visible=true;}}
  else{P.bat=Math.max(P.bat,50);if(P.gun)P.ammo=Math.max(P.ammo,4);for(const s of SV)if(s.st!=='saved')s.st='wait';}
  gateCol();flowUpd();populate();fovs();if(A.on){const g=A.m.gain,t=A.c.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(.85,t,.2);}U.red.value=0;U.slit.value=0;U.wh.value=0;hud();}
function gateCol(){const c=G.pw===2?0x40ff70:0xff2a1a;gateS.c.set(c);gateS.sp.material.color.set(c);}
function show(id){for(const s of['menu','pause','dead','win','set'])$(s).classList.toggle('hide',s!==id);$('hud').classList.toggle('hide',mode!=='play');$('touch').classList.toggle('hide',!(isTouch&&mode==='play'));}
function lock(){if(isTouch)return;try{const p=$('c').requestPointerLock();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
function play(){mode='play';show('');audio();lock();for(const k in K)K[k]=0;}
function pause(){if(mode!=='play')return;save();mode='pause';closeNote();show('pause');if(document.pointerLockElement)document.exitPointerLock();if(A.on)A.c.suspend();}
function openNote(n){noteOpen=true;const d=$('note').firstElementChild;d.className=n[0];d.textContent=n[1];const s=document.createElement('small');s.textContent=isTouch?'Kapatmak için dokun':'E ile kapat';d.appendChild(s);$('note').classList.remove('hide');sfx.paper();}
function closeNote(){noteOpen=false;$('note').classList.add('hide');}
function targets(){const L=[];if(G.final>0||G.ready||SV.some(s=>s.st==='follow'||s.st==='cower'||s.st==='ride'))L.push(['Otobüs',BUS.x,BUS.z]);for(const s of SV)if(s.st==='wait')L.push([s.x===s.hx&&s.z===s.hz?s.place:s.n,s.x,s.z]);
  for(const p of pick){if(p.t==='fuel')L.push(['Benzin, '+p.x,p.p.x,p.p.z]);if(p.t==='aku')L.push(['Akü, '+p.x,p.p.x,p.p.z]);if(p.t==='key')L.push(['Anahtar, '+p.x,p.p.x,p.p.z]);if(p.t==='gun')L.push([{pist:'Tabanca, Karakol',shot:'Pompalı, Av bayii',rif:'Tüfek, Kontrol noktası'}[p.x],p.p.x,p.p.z]);}
  if(G.pw<2)L.push(['Trafo',TRAFO.x,TRAFO.z]);if(!P.car)for(const c of VEH)if(c.x===c.hx&&c.z===c.hz||c.k==='car')L.push([c.S.n+(c.x===c.hx?', '+c.at:''),c.x,c.z]);if(!L.length)L.push(['Otobüs',BUS.x,BUS.z]);return L;}
function find(){if(P.car)return Math.abs(P.car.v)<3?{l:'İn',f:leave}:null;const ex=EYE,fw=new V3();cam.getWorldDirection(fw);let b=null,bs=0;const v=new V3();
  const t=(x,y,z,md,mn,l,f,w=0)=>{v.set(x-ex.x,y-ex.y,z-ex.z);const d=v.length();if(d>md)return;const c=v.dot(fw)/(d||1);if(c<mn)return;const s=c-d*.04+w;if(!b||s>bs){if(!segClear(ex.x,ex.z,lerp(ex.x,x,.8),lerp(ex.z,z,.8)))return;b={l,f};bs=s;}};
  for(const p of pick)t(p.p.x,p.p.y,p.p.z,2.3,p.t==='mel'?.78:.85,p.t==='mel'?WPN[p.x].acc:p.t==='gun'?GUNS[p.x].acc:LBL[p.t],()=>take(p),.12);
  for(const s of SV)if(s.st!=='saved'&&s.r.g.visible)t(s.x,1.3-s.cr*.4,s.z,2.6,.75,s.st==='wait'?s.n+' ile konuş':s.n+': burada bekle',()=>talk(s));
  t(BUS.x-.6,1.4,BUS.z,2.7,.55,G.ready?'Otobüse bin ve git':G.final>0?'Motor ısınıyor':P.fuel<4||!P.aku||!P.key||G.pw<2?'Otobüs':'Motoru çalıştır',bus);
  if(G.pw<2)t(TRAFO.x,1.45,TRAFO.z,2.6,.5,G.pw?'Jeneratör doluyor':'Jeneratörü çalıştır',trafo);for(const c of VEH)t(c.x,1,c.z,3.4,.3,c.S.lbl,()=>enter(c),.05);
  for(const q of ZB)if((q.st==='idle'||q.st==='sus')&&!q.K.hv&&q.r.g.visible){const X=P.x-q.x,Z=P.z-q.z,d=Math.hypot(X,Z)||1;if(d<1.7&&(X*Math.sin(q.a)+Z*Math.cos(q.a))/d<-.25)t(q.x,1.25*q.K.sc,q.z,2.1,.5,'Sessizce indir',()=>skill(q),.4);}return b;}
function trafo(){if(G.pw)return;G.pw=1;G.pwt=45;sfx.power();say('Jeneratör homurdandı. Dolana kadar yanından ayrılma.',5);wave(999,.4,1.3);noise(P.x,P.z,70,999);}
function take(p){if(p.t==='note'){openNote(NOTES[p.x]);return;}if(p.t==='bot'&&P.bot>=5){say('Daha fazla şişe taşıyamazsın.',2);return;}if(p.t==='med'&&P.hp>=100){say('Yaran yok. Sonraya bırak.',2);return;}scene.remove(p.o);pick.splice(pick.indexOf(p),1);if(p.id>=0)G.tk.push(p.id);sfx.pick();G.wi=-1;
  if(p.t==='med'){P.hp=Math.min(100,P.hp+50);say('Yaranı sardın.',2);}
  else if(p.t==='bot'){P.bot++;say(isTouch?'Boş şişe. Şişe düğmesi fırlatır, kırılan camın sesi zombileri oraya çeker.':'Boş şişe. G ile fırlat: kırılan camın sesi zombileri oraya çeker.',4);}
  else if(p.t==='batt'){P.bat=Math.min(100,P.bat+45);say('Fener pili değişti.',2);}
  else if(p.t==='mel'){if(P.mel){const o=addItem('mel',P.x-Math.sin(P.yaw)*.5,.02,P.z-Math.cos(P.yaw)*.5,P.mel.k,-1);o.d=P.mel.d;}P.mel={k:p.x,d:p.d||WPN[p.x].d};P.mo=true;P.out=false;G.md=0;say(WPN[p.x].n+(isTouch?'. Vur düğmesi savurur.':'. Sol tık savurur, 2 beline asar. Sessizdir ama bir gün kırılır.'),5);}
  else if(p.t==='ammo'){const k=GUNS[p.x]?p.x:p.x==='d'?P.cur:'pist',n=Math.max(2,GUNS[k].box*(p.x==='d'?.5:1)|0);P.am[k]+=n;say(n+' '+GUNS[k].an+(P.guns[k]?'.':'. Silahı sende yok ama lazım olacak.'),3);}
  else if(p.t==='gun'){const k=p.x,W=GUNS[k];P.guns[k]=true;P.cur=k;P.out=true;P.mo=false;G.dr=0;P.am[k]+=W.g0;say(isTouch?W.n+'. Silah düğmesi değiştirir.':W.msg,6);
    if(k==='pist'&&!G.w1){G.w1=1;G.alarm=14;G.ap=[15,3,21];wave(8,.2);noise(15,21,45,60);}
    if(k==='shot'&&!G.w3){G.w3=1;G.alarm=16;G.ap=[87,3,44.6];wave(12,.35);noise(87,48,50,60);}
    if(k==='rif'){wave(10,.5);noise(110,98,50,60);}}
  else if(p.t==='aku'){P.aku=true;say('Akü. Ağır ama otobüs onsuz çalışmaz. Raflar devrildi, duydular.',5);wave(9,.3);noise(P.x,P.z,45,40);}
  else if(p.t==='key'){P.key=true;say('Otobüsün anahtarı.',4);}
  else if(p.t==='fuel'){P.fuel++;say(P.fuel<4?`Benzin bidonu. ${P.fuel}/4`:'Dördüncü bidon. Depo dolar.',4);if(p.x==='İstasyon'&&!G.w2){G.w2=1;G.alarm=12;G.ap=[50.4,1,19];wave(10,.3);noise(51,15,45,60);setTimeout(()=>{if(mode==='play')say('Arabanın alarmı öttü. Geliyorlar.',4);},1200);}}
  hud();save();}
function bus(){if(G.ready)return win();if(G.final>0){say('Motor daha ısınmadı. Dayan.',2);return;}{const nd=[];if(P.fuel<4)nd.push(`${4-P.fuel} bidon benzin`);if(!P.aku)nd.push('akü');if(!P.key)nd.push('anahtar');if(nd.length){sfx.lock();say('Otobüs çalışmaz. Eksik: '+nd.join(', ')+'.',4);return;}if(G.pw<2){sfx.lock();say('Otoyol kapısında elektrik yok. Önce kuzeydoğudaki trafoyu çalıştır.',5);return;}}
  const o=SV.filter(s=>s.st!=='saved').length;if(o&&!G.warn){G.warn=1;say(`Dışarıda hâlâ ${o} kişi var. Onlarsız gitmek için bir daha bas.`,5);return;}
  G.final=60;sfx.engine();say('Motor öksürdü. Sesi bütün şehri uyandırdı.',5);wave(999,.45,1.4);noise(P.x,P.z,70,999);}
function draw(k=1){if(mode!=='play'||noteOpen||G.wake<2.2||G.sw>0||P.car||P.cl)return;if(k===2){if(!P.mel)return;P.mo=!P.mo;if(P.mo)P.out=false;sfx.draw(P.mo);}else{const g=['pist',0,'shot','rif'][k-1];if(!P.guns[g])return;if(P.out&&P.cur===g)P.out=false;else{if(P.out)G.dr=0;P.cur=g;P.out=true;P.mo=false;}sfx.draw(P.out);}hud();}
function cycle(){if(mode!=='play'||P.car||P.cl||G.sw>0)return;const L=['pist','shot','rif'].filter(k=>P.guns[k]);if(P.mel)L.push('mel');const n=L[(P.out?L.indexOf(P.cur):P.mo?L.indexOf('mel'):-1)+1];P.out=P.mo=false;if(n==='mel')P.mo=true;else if(n){P.cur=n;P.out=true;G.dr=0;}sfx.draw(!!n);hud();}
function hit(){if(mode!=='play'||noteOpen||G.cd>0||G.wake<2.2||P.car||P.cl||G.sk)return;if(P.gun&&P.out)return fire();if(P.mel&&P.mo)return swing();if(P.sta<12){say('Nefesin yetmiyor.',1);return;}
  G.cd=.9;P.sta-=14;G.push=1;sfx.shove();const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let n=0;
  for(const q of ZB)if(q.st!=='dead'&&q.st!=='gone'){const dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz)||1;if(d<1.75&&(dx*fx+dz*fz)/d>.2){const h=q.K.hv;q.st='stun';q.t=h?.35:1.2;q.kx=dx/d*(h?1:4.4);q.kz=dz/d*(h?1:4.4);q.atk=0;q.hunt=Math.max(q.hunt,6);n++;}}if(n){G.shake=.25;sfx.zhit();}}
function swing(){if(G.md<.8)return;if(P.sta<8){say('Nefesin yetmiyor.',1);return;}G.cd=.6;G.sw=1;G.swh=0;P.sta-=8;sfx.whoosh();}
function strike(){if(!P.mel)return;const W=WPN[P.mel.k],fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);let b=null,bd=2.1;
  for(const q of ZB)if(q.st!=='dead'&&q.st!=='gone'){const dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz)||1;if(d<bd+(q.K.hv?.3:0)&&(dx*fx+dz*fz)/d>.45){b=q;bd=d;}}if(!b)return;
  b.hp-=(b.st==='idle'||b.st==='sus')?W.dm*3:W.dm;b.hunt=Math.max(b.hunt,20);G.shake=.3;sfx.zhit();noise(P.x,P.z,5,5);fxBlood(b.x-fx*.2,1.25*b.K.sc,b.z-fz*.2,fx,fz,9);hitMark(b.hp<=0);if(b.hp<=0)zkill(b);else{const h=b.K.hv,dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz)||1;b.st='stun';b.t=W.st*(h?.35:1);b.kx=dx/d*W.kb*(h?.3:1);b.kz=dz/d*W.kb*(h?.3:1);b.atk=0;}
  if(--P.mel.d<=0){say(W.n+' kırıldı.',3);sfx.crack();P.mel=null;P.mo=false;}hud();}
function fire(){if(G.dr<.8)return;const W=GUNS[P.cur];if(!P.ammo){G.cd=.35;G.burst=0;sfx.click();say(isTouch?'Boş. Silah düğmesiyle değiştir ya da it ve kaç.':'Boş. Başka silaha geç ya da it ve kaç.',2);return;}
  P.ammo--;hud();G.cd=W.cd;G.muz=1;G.rec=W.rec;G.shake=.3*W.rec;sfx[P.cur==='shot'?'boom':P.cur==='rif'?'rshot':'shot']();noise(P.x,P.z,W.ns,12);if(W.pel)G.pump=1;if(W.auto&&isTouch&&G.burst<=0)G.burst=3;G.burst--;
  const o=cam.position,v0=cam.getWorldDirection(new V3()),hs=new Map(),ad=G.ads||0,md=G.tpd||0;G.fa=.7;fxFire();
  for(let i=0;i<(W.pel||1);i++){const v=v0.clone(),sp=W.pel?.075:W.auto?.014*(1-.6*ad):.022*(1-ad);if(sp){v.x+=rr(-sp,sp);v.y+=rr(-sp,sp)*.7;v.z+=rr(-sp,sp);}const h=Math.hypot(v.x,v.z)||1e-6,ax=v.x/h,az=v.z/h;let best=null,bf=W.rng,by=0,bsd=0;
    for(const q of ZB){if(q.st==='dead'||q.st==='gone'||!q.r.g.visible)continue;const X=q.x-o.x,Zd=q.z-o.z,f=X*ax+Zd*az,sd=Math.abs(X*az-Zd*ax),y=o.y+v.y/h*f;if(f>md&&f<bf&&sd<.3*q.K.sc&&y>.05&&y<1.84*q.K.sc&&sight(o.x,o.z,q.x,q.z)){best=q;bf=f;by=y;bsd=sd;}}
    if(best){const sc=best.K.sc,hv=best.K.hv,hd=by>1.36*sc&&bsd<.17*sc,e=hs.get(best)||{d:0,ax,az};e.d+=W.pel?(hd?1.3:.65)*(bf<7?1:bf<11?.6:.3):hd?(hv?3:9):1;hs.set(best,e);}fxShot(o,v.normalize(),bf/h/v.length(),best,!i);}
  for(const[q,e]of hs){const hv=q.K.hv;q.hp-=e.d;q.hunt=30;hitMark(q.hp<=0);if(q.hp<=0)zkill(q);else{q.st='stun';q.t=hv?.2:.55;q.kx=e.ax*(hv?.6:W.pel?4.5:2.6);q.kz=e.az*(hv?.6:W.pel?4.5:2.6);q.atk=0;sfx.zhit([q.x,1.3,q.z]);}}}
function scare(q){if(mode!=='play')return;tpOff();mode='scare';G.kz=q;closeNote();show('');scareT=0;G.cut=0;deaths++;P.light=true;if(A.on){const t=A.c.currentTime;A.ch.gain.setTargetAtTime(0,t,.02);A.ng.gain.setTargetAtTime(0,t,.02);}}
function die(){mode='dead';save();if(document.pointerLockElement)document.exitPointerLock();fovs();const n=SV.filter(s=>s.st==='saved').length;$('deadT').textContent='Dişlerini boynunda hissettin, sonra hiçbir şey.'+(n||P.fuel?` Otobüste ${n} kişi bekliyor, ${P.fuel} bidon benzin duruyor.`:'')+' Bekçi kulübesinde yeniden uyanacaksın.';show('dead');if(A.on){A.ng.gain.value=A.ch.gain.value=0;if(A.eg)A.eg.gain.value=0;}}
function win(){tpOff();PLR.r.g.visible=false;mode='win';wipe();const m=playT/60|0,s=playT%60|0,n=SV.filter(a=>a.st==='saved').length;$('winT').textContent=`Kapı ağır ağır açıldı, otobüs barikatı yarıp otoyola çıktı. ${n===5?'Beş kişinin beşi de arkanda oturuyor.':n?'Arkanda '+n+' kişi oturuyor. '+(5-n)+' kişi şehirde kaldı.':'Arkandaki koltuklar boş. Beş kişi şehirde kaldı.'} ${m} dakika ${s} saniye dayandın, ${G.kills} zombi indirdin${deaths?', '+deaths+' kez öldün':', hiç ölmedin'}. Dikiz aynasında şehir yanıyor.`;if(document.pointerLockElement)document.exitPointerLock();show('win');for(const q of ZB)q.r.g.visible=false;hand.visible=gun.visible=mel.visible=clh.visible=false;if(A.on){A.ng.gain.value=A.ch.gain.value=0;if(A.eg)A.eg.gain.value=0;}}

/* ---------- Kayıt ---------- */
/* ---------- Gizlilik: sessiz indirme, şişe, dinleme ---------- */
sfx.glass=p=>{nz({ty:'highpass',f:3200,f2:6500,q:.7,d:.3,g:.55,p});tn({ty:'triangle',f:2600,f2:900,d:.14,g:.12,p});};
sfx.spot=()=>{tn({ty:'sawtooth',f:150,f2:70,d:.8,g:.22});tn({ty:'square',f:640,f2:600,d:.28,g:.05});};
function skill(q){if(G.sk||q.st!=='idle'&&q.st!=='sus')return;G.sk={q,t:0,d:0};q.st='grab';q.atk=0;P.vx=P.vz=0;G.push=1;sfx.shove();}
const BOT=[0,1,2].map(()=>{const o=botMesh();o.visible=false;scene.add(o);return{o,on:0,vx:0,vy:0,vz:0};});
function toss(){if(mode!=='play'||noteOpen||P.car||P.cl||G.sk||G.wake<2.2)return;if(!P.bot){say('Atacak şişen yok.',1.5);return;}const b=BOT.find(b=>!b.on);if(!b)return;P.bot--;const v=cam.getWorldDirection(new V3());b.on=1;b.o.visible=true;b.o.position.copy(EYE).addScaledVector(v,.4);b.vx=v.x*14;b.vy=v.y*14+3.2;b.vz=v.z*14;G.push=.7;sfx.whoosh();hud();}
function bottles(dt){for(const b of BOT)if(b.on){const p=b.o.position;b.vy-=15*dt;p.x+=b.vx*dt;p.y+=b.vy*dt;p.z+=b.vz*dt;b.o.rotation.x+=dt*11;let hit=p.y<.06||p.x<3||p.z<3||p.x>WX-3||p.z>WX-3,zq=null;
    if(!hit)for(const s of solids)if(s.solid&&p.x>s.x0&&p.x<s.x1&&p.z>s.z0&&p.z<s.z1&&p.y<s.h){hit=true;break;}
    if(!hit)for(const q of ZB)if(q.st!=='gone'&&q.st!=='dead'&&Math.hypot(q.x-p.x,q.z-p.z)<.4&&p.y<1.85*q.K.sc){zq=q;hit=true;break;}
    if(hit){b.on=0;b.o.visible=false;sfx.glass([p.x,Math.max(.3,p.y),p.z]);fxGlass(p);noise(p.x,p.z,15,6);if(zq&&!zq.K.hv){zq.st='stun';zq.t=1.6;zq.kx=b.vx*.15;zq.kz=b.vz*.15;}}}}
const GH=(()=>{const tx=mk(64,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';try{g.filter='blur(3px)';}catch(e){}g.beginPath();g.arc(32,20,10,0,7);g.fill();g.fillRect(20,32,24,48);g.fillRect(21,78,9,44);g.fillRect(34,78,9,44);g.fillRect(11,34,7,40);g.fillRect(46,34,7,40);});
  return ZB.map(()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,color:0xbfe4ff,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));s.visible=false;s.renderOrder=20;scene.add(s);return s;});})();
{const s=document.createElement('div');s.id='btW';s.innerHTML='<div class="lab">Şişe</div><div id="bt" style="font-size:20px;line-height:1">0</div>';$('stat').insertBefore(s,$('stWrap'));
  const d=document.createElement('div');d.id='det';d.style.cssText='position:absolute;left:50%;top:15%;transform:translateX(-50%);text-align:center;font-size:13px;letter-spacing:.2em;opacity:0;transition:opacity .25s;pointer-events:none';d.innerHTML='<div id="detT"></div><div style="width:150px;height:3px;background:rgba(255,255,255,.14);margin:6px auto 0"><i id="detB" style="display:block;height:100%;width:0;background:#ffd060"></i></div>';$('hud').appendChild(d);
  if(isTouch){const b=(id,tx,r,bt,f)=>{const e=document.createElement('button');e.id=id;e.textContent=tx;e.style.cssText=`right:${r}px;bottom:${bt}px`;e.addEventListener('touchstart',ev=>{ev.preventDefault();f();},{passive:false});$('touch').appendChild(e);};b('tB','Şişe',208,230,toss);b('tL','Dinle',300,74,()=>{K.KeyQ=K.KeyQ?0:1;});}}
function stealth(dt){bottles(dt);
  if(G.sk){const k=G.sk,q=k.q;k.t+=dt;P.vx=P.vz=0;if(!k.d&&k.t>.55){k.d=1;zkill(q);G.shake=.22;sfx.zhit();}if(k.t>.95)G.sk=null;}
  G.hide=!P.car&&P.crouch&&GRASS.some(r=>P.x>r[0]&&P.x<r[2]&&P.z>r[1]&&P.z<r[3])?1:0;
  const on=K.KeyQ&&!P.car&&!P.cl&&!noteOpen?1:0;G.lis=cl((G.lis||0)+(on?dt*2.5:-dt*4),0,1);U.fade.value=1-.42*G.lis;
  ZB.forEach((q,i)=>{const s=GH[i],d=Math.hypot(q.x-P.x,q.z-P.z),v=G.lis>0&&q.st!=='gone'&&q.st!=='dead'&&d<26;s.visible=v;if(v){const sc=q.K.sc;s.position.set(q.x,.95*sc,q.z);s.scale.set(.95*sc,1.9*sc,1);s.material.opacity=G.lis*cl(1.25-d/26,0,1)*(.6+.3*Math.sin(T*5+i));s.material.color.setHex(q.st==='chase'||q.st==='atk'?0xff7a5a:q.st==='sus'?0xffe08a:0xbfe4ff);}});
  const ca=G.ca|0,dv=ca?1:G.det||0,tx=ca?'FARK EDİLDİN':dv>.3?'ŞÜPHELENDİ':dv>.02?'BİRİ BAKIYOR':G.hide?'OTLARIN İÇİNDE GİZLİSİN':G.lis>.5?'DİNLİYORSUN':'';
  if(tx!==G.dtx){G.dtx=tx;$('detT').textContent=tx;$('detT').style.color=ca?'#ff5a40':dv>.3?'#ffd060':'#c9c7b8';$('detB').style.background=ca?'#ff5a40':'#ffd060';$('det').style.opacity=tx?1:0;}$('detB').style.width=(dv*100|0)+'%';
  if(ca&&!G.wasC&&!G.wv){sfx.spot();G.shake=Math.max(G.shake,.2);}G.wasC=ca;}

const SK='last-breath-zombi';
function save(){try{localStorage.setItem(SK,JSON.stringify({v:5,bot:P.bot,fuel:P.fuel,tk:G.tk,sv:SV.map(s=>s.st==='saved'?1:0),g:P.guns,am:P.am,cur:P.cur,aku:P.aku,key:P.key,pw:G.pw===2?2:0,w3:G.w3,cv:VEH.map(c=>[c.x,c.z,c.a]),drv:G.drv,m:P.mel,h:P.hp,bat:P.bat,t:playT,d:deaths,k:G.kills,w1:G.w1,w2:G.w2}));}catch(e){}}
function load(){try{const s=JSON.parse(localStorage.getItem(SK));return s&&s.v===5&&Array.isArray(s.tk)&&Array.isArray(s.sv)?s:null;}catch(e){return null;}}
function wipe(){try{localStorage.removeItem(SK);}catch(e){}}
function cont(){const s=load();reset(true);if(s){P.fuel=s.fuel|0;P.bot=s.bot|0;for(const k in GUNS){P.guns[k]=!!(s.g&&s.g[k]);P.am[k]=s.am&&s.am[k]|0;}P.cur=GUNS[s.cur]&&P.guns[s.cur]?s.cur:['pist','shot','rif'].find(k=>P.guns[k])||'pist';P.aku=!!s.aku;P.key=!!s.key;G.pw=s.pw===2?2:0;G.w3=s.w3|0;G.drv=s.drv|0;if(Array.isArray(s.cv))s.cv.forEach((v,i)=>{const c=VEH[i];if(c&&v&&isFinite(v[0]+v[1]+v[2])){c.x=v[0];c.z=v[1];c.a=v[2];vpark(c);}});gateCol();P.mel=s.m&&WPN[s.m.k]?{k:s.m.k,d:Math.max(1,s.m.d|0)}:null;P.hp=s.h>0?Math.min(100,s.h):100;P.bat=Math.max(50,+s.bat||0);playT=+s.t||0;deaths=+s.d||0;G.kills=s.k|0;G.w1=s.w1|0;G.w2=s.w2|0;G.tut=2;
  for(const p of pick.filter(p=>s.tk.includes(p.id))){scene.remove(p.o);pick.splice(pick.indexOf(p),1);}G.tk=s.tk.slice();SV.forEach((a,i)=>{if(s.sv[i]){a.st='saved';a.r.g.visible=false;}});hud();}play();}

/* ---------- Girdi ---------- */
//@@INPUT@@
$('keysB').onclick=()=>$('keys').classList.toggle('hide');
addEventListener('keydown',e=>{if(e.code==='Tab'&&mode==='play'&&!e.repeat){const n=targets().length;G.wi=((G.wn|0)+1)%n;}});

/* ---------- Güncelleme ---------- */
// zıplama ve tırmanma: önünde tutunulacak bir şey varsa üstüne çıkar, yoksa zıplar
function jump(){if(mode!=='play'||noteOpen||G.wake<2.2||P.cl||P.car||P.air>.12)return;const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),lim=inside(P.x,P.z)?1.3:2.45;
  for(const d of[.35,.55,.75]){const X=P.x+fx*d,Z=P.z+fz*d;let b=null;for(const q of solids)if(X>q.x0&&X<q.x1&&Z>q.z0&&Z<q.z1&&(!b||q.h>b.h))b=q;
    if(!b)continue;if(b.nc)break;const up=b.h-P.y;if(up<=.35)continue;if(up>lim)break;
    P.cl={t:0,dur:.6+up*.3,y0:P.y,y1:b.h,x0:P.x,z0:P.z,x1:cl(P.x+fx*(d+.12),b.x0+.02,b.x1-.02),z1:cl(P.z+fz*(d+.12),b.z0+.02,b.z1-.02)};P.slide=0;P.crouch=false;P.sta=Math.max(0,P.sta-10);sfx.draw(0);noise(P.x,P.z,4,3);return;}
  if(P.sta<6)return;P.vy=5;P.air=.13;P.sta-=7;P.crouch=false;P.slide=0;sfx.step(.3);}
// eğilme: koşarken eğilinmez, kayma yok
function duck(){if(mode!=='play'||P.cl||P.car||P.run)return;P.crouch=!P.crouch;}
function player(dt){
  if(P.cl){const q=P.cl;q.t+=dt/q.dur;const u=cl(q.t,0,1),a=cl(u/.6,0,1),b=cl((u-.45)/.55,0,1);P.y=lerp(q.y0,q.y1,a*a*(3-2*a));P.x=lerp(q.x0,q.x1,b);P.z=lerp(q.z0,q.z1,b);P.vx=P.vz=P.vy=0;P.air=0;P.mv=.4;if(u>=1){P.cl=null;sfx.step(.3);}return;}
  let x=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+tj.x,z=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0)+tj.y;if(noteOpen||G.wake<2.2)x=z=0;const l=Math.hypot(x,z);if(l>1){x/=l;z/=l;}
  const mv=l>.1;let run=mv&&(K.ShiftLeft||K.ShiftRight||tRun)&&z<.3&&!P.tired&&!(G.ads>.3);if(run&&P.crouch)P.crouch=false;P.run=run&&P.air<.1;
  if(run){P.sta-=13*dt;if(P.sta<=0)P.tired=1;}else P.sta=Math.min(100,P.sta+11*dt);if(P.tired&&P.sta>30)P.tired=0;
  const sp=(run?4.1:P.crouch?1.5:2.2)*(G.lis>.3?.45:1)*(G.sk?0:1)*(G.ads>.5?.6:1),s=Math.sin(P.yaw),c=Math.cos(P.yaw),k=1-Math.exp(-dt*(P.slide>0?1.1:P.air>.05?2.5:11));if(P.slide>0){P.slide-=dt;x*=.25;z=0;if(P.slide<=0||Math.hypot(P.vx,P.vz)<1.6)P.slide=0;}P.vx=lerp(P.vx,(x*c+z*s)*sp,k);P.vz=lerp(P.vz,(-x*s+z*c)*sp,k);
  const ox=P.x,oz=P.z;P.x+=P.vx*dt;P.z+=P.vz*dt;collide(P,.27,P.y);let gy=0;for(const q of solids)if(q.h<=P.y+.35&&q.h>gy&&P.x>q.x0-.1&&P.x<q.x1+.1&&P.z>q.z0-.1&&P.z<q.z1+.1)gy=q.h;
  P.vy-=15*dt;P.y+=P.vy*dt;if(P.y<=gy){if(P.vy<-5.5){sfx.step(.8);noise(P.x,P.z,8,3);G.shake=Math.max(G.shake,.25);G.land=1;fxDust(P.x,P.z,7,1.6);}else if(P.air>.25){sfx.step(.4);noise(P.x,P.z,4,3);G.land=.6;}P.y=gy;P.vy=0;P.air=0;}else P.air+=dt;
  const v=Math.hypot(P.x-ox,P.z-oz)/Math.max(dt,1e-4);P.mv=lerp(P.mv||0,cl(v/2,0,1.9),k);
  if(P.air<.05&&!(P.slide>0))P.step+=v*dt;if(P.step>(run?1.15:P.crouch?.75:.82)){P.step=0;sfx.step(run?.5:P.crouch?.07:.24);if(run)fxDust(P.x,P.z,2,1);if(!P.crouch)noise(P.x,P.z,run?10:3,2);}if(P.air<.05&&!(P.slide>0))P.bob+=v*dt*(run?5.2:4.3);}
function lights(){const c=cam.position;for(const s of SRC){const f=s.t===1?.72+.28*Math.sin(T*11+s.sd)*Math.sin(T*7.3+s.sd*2)+.1*Math.sin(T*23+s.sd):s.t===3?(Math.sin(T*13+s.sd)*Math.sin(T*3.1+s.sd*3)>.6||R()<.02?.12:1):s.t===4?(G.alarm>0&&Math.sin(T*9)>0?1:0):1;s.v=lerp(s.v,f,.4);s.d=Math.hypot(s.x-c.x,s.z-c.z);s.sp.scale.set(s.w*(.75+.35*s.v),s.hh*(.75+.35*s.v),1);s.sp.visible=s.v>.08;}
  const L=SRC.slice().sort((a,b)=>a.d-b.d);for(let i=0;i<4;i++){const s=L[i],l=PL[i],k=s.v*s.i*(1-cl((s.d-14)/5,0,1));l.position.set(s.x,s.y,s.z);l.color.copy(s.c);l.intensity=k*1.5;SM.lp.value[i].set(s.x,s.y,s.z);SM.li.value[i].set(s.c.r,s.c.g,s.c.b).multiplyScalar(k);}}
const XA=new V3(1,0,0),dir=new V3(),tgt=new V3(0,0,-1),ld=new V3(),_h=new V3();
function update(dt){
  T+=dt;U.time.value=T%100;ash(dt);fx(dt);
  G.next-=dt;if(G.next<0){G.next=rr(18,45);G.flash=1;if(mode!=='menu')setTimeout(()=>sfx.thunder(),rr(500,1600));}G.flash=Math.max(0,G.flash-dt*1.7);const fv=G.flash*(Math.sin(T*47)>-.2?1:.2);
  hemi.intensity=.2+fv*.9;moonL.intensity=.2+fv*.55;{const x=Math.round(P.x/4)*4,z=Math.round(P.z/4)*4;moonL.target.position.set(x,0,z);moonL.position.set(x-28.6,39.6,z-66);}lights();moon.position.set(cam.position.x-26,36,cam.position.z-60);moon.lookAt(cam.position);
  if(mode==='menu'){if(G.ads||VW.k||PLR.r.g.visible||G.scv)tpOff();cam.position.set(18+Math.sin(T*.05)*.7,.55+Math.sin(T*.21)*.02,52.2);cam.rotation.set(.13+Math.sin(T*.17)*.008,-.1+Math.sin(T*.07)*.05,Math.sin(T*.11)*.012);zombies(dt,true);hand.visible=gun.visible=mel.visible=clh.visible=false;fl.intensity=1.1;fl.position.copy(cam.position);fl.target.position.set(31,1,35);U.lid.value=0;U.fade.value=1;near.intensity=0;return;}
  if(mode==='win'){U.wh.value=Math.min(.5,U.wh.value+dt*.4);return;}
  if(mode==='dead'){U.fade.value=lerp(U.fade.value,0,.08);return;}
  G.cd-=dt;G.muz=Math.max(0,G.muz-dt*11);G.rec=Math.max(0,G.rec-dt*3.2);G.push=Math.max(0,G.push-dt*4);near.intensity=.42+G.muz*7;near.distance=G.muz>0?11:1.9;
  if(mode==='scare'){scareT+=dt;const s=scareT,c=cam.position,fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw),q=G.kz,j=SET.shake==='on'?1:.2,calm=SET.flash==='off';
    if(!G.cut){G.cut=1;sfx.terror(false);}
    const ds=lerp(.8,.3,cl(s*2.4,0,1));q.x=c.x+fx*ds;q.z=c.z+fz*ds;q.a=Math.atan2(-fx,-fz);q.sp=0;q.atk=.6+.4*Math.sin(T*30);q.reach=1;q.fall=0;q.sink=0;q.r.g.visible=true;hpose(q.r,q,dt,T*2.5);q.r.g.updateMatrixWorld(true);const hp=q.r.nk.getWorldPosition(_h);q.r.g.position.y+=c.y-hp.y-.1;
    hand.visible=gun.visible=mel.visible=clh.visible=false;near.distance=1.9;near.intensity=1.5+(calm?0:R()*.8);fl.intensity=.5;fl.position.copy(c);fl.target.position.set(c.x+fx,c.y-.1,c.z+fz);
    cam.rotation.set(rr(-.06,.06)*j,P.yaw+rr(-.06,.06)*j,rr(-.1,.1)*j);cam.fov=baseFov()*(1+.25*Math.max(0,1-s*2)*j);cam.updateProjectionMatrix();
    U.slit.value=0;U.lid.value=0;U.red.value=cl(s*.9,.15,.8);U.ab.value=.014;U.gr.value=.2;U.fade.value=s>1?Math.max(0,1-(s-1)*6):1;if(s>1.25)die();return;}
  // oyun
  playT+=dt;G.wake+=dt;const w=G.wake;G.lid=w<.6?1:w<1.1?1-(w-.6)*.9:w<1.5?.55+(w-1.1)*1.1:w<2.6?Math.max(0,1-(w-1.5)/1.1):0;if(w>2.6){const b=(T%6.7);G.lid=b<.16?Math.sin(b/.16*Math.PI)*.9:0;}U.lid.value=G.lid;U.fade.value=1;
  if(G.tut===0&&w>2.8&&G.sub<=0&&!P.light)say(isTouch?'Karanlık. Fener düğmesine dokun.':'Karanlık. F ile feneri yak.',1);if(G.tut===1){G.tut=2;say(isTouch?'Sessiz ol. Eğilerek yürü, arkalarından yaklaşıp Kullan ile indir. Şişe atıp dikkatlerini dağıt, Dinle ile yerlerini gör.':'Sessiz ol. C ile eğil, arkalarından yaklaşıp E ile indir. Q ile dinle, G ile şişe at. Fener seni ele verir.',10);}
  if(K.M0&&P.out&&GUNS[P.cur].auto&&G.cd<=0||G.burst>0&&G.cd<=0)hit();
  if(!P.car)player(dt);G.ft-=dt;if(G.ft<0){G.ft=.25;flowUpd();}zombies(dt);if(mode!=='play')return;survivors(dt);horde(dt);stealth(dt);
  const d=G.nr;
  // kamera
  P.h=lerp(P.h,P.slide>0?.68:P.crouch?.98:1.66,1-Math.exp(-dt*(P.slide>0?16:9)));G.land=Math.max(0,(G.land||0)-dt*4);G.tilt=lerp(G.tilt||0,P.slide>0?.1:0,.2);const eh=Math.min(P.y+P.h,inside(P.x,P.z)?HT-.16:99)-Math.sin(G.land*3.14)*.1,m=P.car?0:P.mv||0,by=Math.sin(P.bob*2)*.026*m,bx=Math.cos(P.bob)*.02*m,br=Math.sin(T*(1.5+(100-P.sta)*.03))*(.004+(100-P.sta)*.00012);G.shake=Math.max(0,G.shake-dt);const sh=G.shake*(SET.shake==='on'?.05:.008),wk=cl(1-(w-1)/2.4,0,1),ps=G.push*G.push;
  if(P.car)drive(dt);else{cam.position.set(P.x+Math.cos(P.yaw)*bx,eh+by+br-wk*wk*1.1,P.z-Math.sin(P.yaw)*bx);cam.rotation.set(P.pit+rr(-sh,sh)+wk*.35-ps*.05,P.yaw+rr(-sh,sh),bx*.35+wk*.6+G.tilt);}
  view(dt);
  // fener: silah ya da sopa eldeyken çanta askısına takılır
  const armed=P.out||P.mo&&!!P.mel||!!P.cl||!!P.car;G.fh=cl(G.fh+(armed?dt:-dt)*4,0,1);const fh=G.fh*G.fh*(3-2*G.fh);if(P.light&&fh>.9&&!G.strap&&!P.car&&!P.cl){G.strap=1;say('Feneri çantanın askısına taktın. Işığı yanmaya devam ediyor.',4);}
  if(P.light&&!P.car)P.bat=Math.max(0,P.bat-.3*D().bat*dt);let li=P.light?(P.bat>15?1:lerp(.28,1,P.bat/15)):0;if(li&&P.bat<12&&R()<.05)li*=.3;
  hand.visible=!P.car&&!P.cl&&fh<.99;hand.glow.material.color.setScalar(.06+li*1.3);cam.updateMatrixWorld();gunM.envMapIntensity=.05+li*.5+G.muz*1.5;blackM.envMapIntensity=.3+li*.4+G.muz*2;cam.getWorldDirection(dir);tgt.lerp(dir,1-Math.exp(-dt*13)).normalize();
  if(P.car){const c=P.car,L=c.S.lamp;fl.intensity=3.8;fl.angle=.62;fl.distance=34;ld.set(L[0],L[1],L[2]).applyMatrix4(c.g.matrixWorld);fl.position.copy(ld);fl.target.position.set(ld.x-Math.sin(c.a)*9,ld.y-1,ld.z-Math.cos(c.a)*9);}
  else{fl.angle=.45;fl.distance=17;fl.intensity=li*lerp(2.7,2.35,fh);ld.set(lerp(.16,-.14,fh),lerp(-.14,-.34,fh),lerp(-.3,-.06,fh)).applyMatrix4(cam.matrixWorld);fl.position.copy(ld);fl.target.position.copy(ld).addScaledVector(tgt,6).add(ld.set(0,.1,0));}
  const rn=m>1.4?1:0;hand.position.set(.2+Math.cos(P.bob)*.012*m-ps*.1+fh*.06,-.19+Math.sin(P.bob*2)*.01*m+br*1.4-rn*.02-wk*.3+ps*.05-fh*.5,-.38-ps*.22+fh*.12);hand.rotation.set(.04+Math.sin(P.bob*2)*.02*m-fh*.9,.07+cl((dir.x*tgt.z-dir.z*tgt.x)*1.2,-.25,.25),Math.cos(P.bob)*.04*m);
  const free=!P.cl&&!P.car;G.dr=cl(G.dr+(P.out&&free?dt:-dt)*3.6,0,1);G.pump=Math.max(0,G.pump-dt*2.4);gun.visible=P.gun&&G.dr>0&&free&&!(G.sc>0);
  if(gun.visible){const gm=GM[P.cur],p=gm.pos,k=G.rec*G.rec,dw=1-G.dr*G.dr*(3-2*G.dr),pu=Math.sin(cl(1.25-G.pump*1.25,0,1)*Math.PI);for(const i in GM)GM[i].visible=i===P.cur;
    const ad=G.ads*G.ads*(3-2*G.ads),q=gm.ads,nb=1-ad*.88;
    gun.position.set(lerp(p[0],q[0],ad)-Math.cos(P.bob)*.01*m*nb,lerp(p[1],q[1],ad)+(Math.sin(P.bob*2+.6)*.008*m+br*1.4-rn*.02)*nb+k*.018*nb-dw*.42,lerp(p[2],q[2],ad)+k*.06+dw*.1);gun.rotation.set(.01*nb+k*.3*(1-ad*.55)-dw*1.1+(gm.pump?pu*.05:0),gm.ry*(1-ad),(gm.rz-Math.cos(P.bob)*.02*m)*nb+(gm.pump?pu*.06:0));
    gun.fl.visible=G.muz>.35;gun.fl.position.set(0,gm.my,gm.mz);gun.fl.rotation.z=T*37;if(gm.sl)gm.sl.position.z=P.ammo?.036*cl(G.rec*2.4-1.2,0,1):.034;if(gm.pump)gm.pump.position.z=pu*.085;}
  G.md=cl((G.md||0)+(P.mo&&P.mel&&free?dt:-dt)*3.6,0,1);if(G.sw>0){G.sw=Math.max(0,G.sw-dt/.5);if(!G.swh&&G.sw<.6){G.swh=1;strike();}}
  // sopa iki elle tutulur: sağ omuzdan sola doğru savrulur
  mel.visible=!!P.mel&&G.md>0&&free;if(mel.visible){for(const k in WG)WG[k].visible=k===P.mel.k;const dw=1-G.md*G.md*(3-2*G.md),s=1-G.sw,e=u=>u*u*(3-2*u),a=G.sw>0?(s<.26?e(s/.26):s<.52?1-2.15*e((s-.26)/.26):-1.15*(1-e((s-.52)/.48))):0;
    mel.position.set(.05+a*.13-Math.cos(P.bob)*.012*m,-.22+Math.sin(P.bob*2+.6)*.01*m+br*1.4-rn*.03-dw*.5+(a>0?a*.1:a*.05),-.4+(a<0?a*.06:-a*.03));mel.rotation.set(.82+(a>0?a*.25:a*.75)-dw*.9,.34-a*1.05,-.3+a*.75-Math.cos(P.bob)*.03*m);}
  // tırmanırken eller çıkıntıyı tutar, sonra aşağı iter
  clh.visible=!!P.cl;if(P.cl){const dy=Math.max(P.cl.y1-cam.position.y+.02,-.8);clh.rotation.set(-cam.rotation.x,0,0);clh.position.set(0,dy,-.42).applyAxisAngle(XA,-cam.rotation.x);}
  third(dt);
  // gerilim
  const hot=G.ch>0||G.wv?1:0,fear=Math.max(cl(1-d/8,0,1),hot*.45,P.hp<=30?.4:0);G.hurt=Math.max(0,G.hurt-dt*.8);U.slit.value=0;U.gr.value=lerp(U.gr.value,.075+fear*.1,.05);U.ab.value=lerp(U.ab.value,.0012+fear*.0035,.05);U.red.value=Math.max(lerp(U.red.value,P.hp<=30?.22:0,.05),G.hurt*.7);
  G.hb-=dt;if(fear>.12&&G.hb<0){G.hb=lerp(1.15,.42,fear);sfx.heart(.18+fear*.4);}
  if(A.on){const c=A.c,L=c.listener;if(L.positionX){L.positionX.value=P.x;L.positionY.value=P.h;L.positionZ.value=P.z;L.forwardX.value=dir.x;L.forwardY.value=dir.y;L.forwardZ.value=dir.z;L.upX.value=0;L.upY.value=1;L.upZ.value=0;}else{L.setPosition(P.x,P.h,P.z);L.setOrientation(dir.x,dir.y,dir.z,0,1,0);}
    const q=G.nq;if(q)ppos(A.np,q.x,1.5,q.z);A.ng.gain.setTargetAtTime(q&&d<12?cl(1-d/12,0,1)*.6:0,c.currentTime,.25);A.nl.frequency.setTargetAtTime(q&&sight(q.x,q.z,P.x,P.z)?3000:600,c.currentTime,.15);A.ch.gain.setTargetAtTime(G.wv||G.ch>2?.3:0,c.currentTime,G.wv?.3:.9);}
  G.amb-=dt;if(G.amb<0){G.amb=rr(9,22);const a=R()*6.3,p=[P.x+Math.cos(a)*14,1.4,P.z+Math.sin(a)*14],r=R();r<.3?sfx.clank(p):r<.5?sfx.slam(p):r<.8?sfx.groan(p,.9):sfx.far(p);}
  if(G.alarm>0){G.alarm-=dt;G.al-=dt;if(G.al<0){G.al=.95;sfx.caralarm(G.ap);}}
  // arayüz
  const ns=SV.filter(s=>s.st==='saved').length;const td=[];if(ns<5)td.push(5-ns+' kişi');if(P.fuel<4)td.push(4-P.fuel+' bidon benzin');if(!P.aku)td.push('akü');if(!P.key)td.push('otobüs anahtarı');if(G.pw<2)td.push('trafoda elektrik');
  goal(G.ready?'Otobüse bin':G.final>0?'Motor ısınıyor, dayan: '+Math.ceil(G.final):G.pw===1?(G.far?'Jeneratörün yanına dön! ':'Jeneratör doluyor, dayan: ')+Math.ceil(G.pwt):G.wv?'Sürü geliyor: '+(G.wv.left+G.wv.act):td.length?'Gereken: '+td.join(', '):'Otobüse dön, motoru çalıştır');
  const L=targets();let wi=G.wi;if(wi<0||wi>=L.length){wi=0;if(L[0][0]!=='Otobüs'){let bd=1e9;L.forEach((t,i)=>{const e=Math.hypot(t[1]-P.x,t[2]-P.z);if(e<bd){bd=e;wi=i;}});}}G.wn=wi;
  const wt=L[wi],wx=wt[1]-P.x,wz=wt[2]-P.z;$('arr').style.transform=`rotate(${Math.atan2(wx*Math.cos(P.yaw)-wz*Math.sin(P.yaw),-wx*Math.sin(P.yaw)-wz*Math.cos(P.yaw))}rad)`;const ws=wt[0]+' · '+(Math.hypot(wx,wz)|0)+' m';if(ws!==P.ws){P.ws=ws;$('wayT').textContent=ws;}
  G.sub-=dt;if(G.sub<0)$('sub').classList.remove('on');pn=noteOpen?null:find();const pt=pn?(isTouch?pn.l:'<b>E</b>'+pn.l):'';if(pt!==P.pt){P.pt=pt;$('prompt').innerHTML=pt;}
  $('bat').style.width=P.bat+'%';$('bat').style.background=P.bat<15?'var(--rust)':'';$('sta').style.width=Math.max(0,P.sta)+'%';$('stWrap').style.opacity=P.sta<99?1:0;
}
function draw3d(){TW.value=T;sky.position.copy(cam.position);SM.time.value=T;SM.pp.value.copy(cam.position);SM.fp.value.copy(fl.position);SM.fd.value.copy(fl.target.position).sub(fl.position).normalize();SM.fi.value=fl.intensity;SM.mz.value=G.muz;SM.am.value.set(.006,.0075,.009).addScalar(G.flash*.03);renderer.setRenderTarget(rt);renderer.render(scene,cam);bloom();renderer.setRenderTarget(null);renderer.render(post,pc);}
//@@TAIL@@
