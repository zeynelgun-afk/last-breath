/* ---------- Ayrıntılı eller: parmaksız deri eldiven, tırnaklar, ceket kolu ---------- */
const skM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62}),hv=(x,y,z,f)=>.5+.5*Math.sin(x*f+Math.sin(z*f*1.3)*1.7)*Math.sin(y*f*1.1+Math.sin(x*f*.7)*1.3);
hand.children.filter(o=>o.isMesh&&o.material.isMeshStandardMaterial&&(o.material.color.getHex()===0xa87a5c||o.material.roughness===1)).forEach(o=>hand.remove(o));
function mkHandG(SK,GL,tips,a,b){const f=sdf(SK.concat(GL)),fg=sdf(GL),o=nets(f,a,b,isTouch?.003:.0021),c=[];
  for(let i=0;i<o.p.length;i+=3){const x=o.p[i],y=o.p[i+1],z=o.p[i+2];let r,g,bl;
    if(fg(x,y,z)<.0016){const w=hv(x,y,z,70),k=w>.6?(w-.6)*2:0,s=.75+.4*hv(x,y,z,260);r=(.07+.09*k)*s;g=(.047+.06*k)*s;bl=(.03+.035*k)*s;if(fg(x,y,z)>.0006){r*=.45;g*=.45;bl*=.45;}}
    else{const s=.8+.35*hv(x,y,z,150),d=hv(x+.3,y,z,55);r=.4*s;g=.235*s;bl=.165*s;if(d>.72){const k=(d-.72)*2;r*=1-k;g*=1-k;bl*=1-k;}
      for(const t of tips){const D=Math.hypot(x-t[0],y-t[1],z-t[2]);if(D<.0074&&o.n[i]*t[3]+o.n[i+1]*t[4]+o.n[i+2]*t[5]>.45){if(D>.0058){r=.1;g=.075;bl=.06;}else{r=.55;g=.44;bl=.37;}}}}
    c.push(r,g,bl);}
  o.c=c;return geoOf(o);}
function mkArmG(SL,a,b){const f=sdf(SL,(x,y,z)=>.0024*Math.sin(z*85+Math.sin(x*60)*1.5+y*40)),o=nets(f,a,b,.0055),c=[];
  for(let i=0;i<o.p.length;i+=3){const x=o.p[i],y=o.p[i+1],z=o.p[i+2],s=.6+.7*hv(x,y,z,30),w=hv(x,y,z,140)>.8?1.5:1;c.push(.05*s*w,.062*s*w,.052*s*w);}
  o.c=c;return geoOf(o);}
// El iskeleti (sağ el, el uzayı): +X başparmak tarafı, +Y parmak ucu yönü, +Z avuç içi. Ölçüler yetişkin erkek eli: boy ~19 cm, en ~8,6 cm, bilek ~5,8 cm.
// Sap X ekseni boyunca avuçtan geçer; parmaklar eklem eklem, sapa değene kadar bükülür (eklem sınırları: 83°, 106°, 69°).
function handPose(o){const ay=o.ay,az=o.az,yc=o.yc||.072,zc=.0125+az,SK=[],GL=[],tips=[],MX=[.03,.009,-.012,-.031],MY=[.092,.096,.089,.078],BX=[.017,.006,-.005,-.016],FS=[1,1.03,.96,.84],
    LN=[[.045,.026,.022],[.048,.03,.023],[.045,.028,.022],[.035,.02,.02]],lim=[1.45,1.85,1.2],
    hit=(y0,z0,y1,z1,r)=>{const sy=1/(ay+r),sz=1/(az+r),a=(y0-yc)*sy,b=(z0-zc)*sz,u=(y1-yc)*sy-a,v=(z1-zc)*sz-b;let t=-(a*u+b*v)/(u*u+v*v||1);t=t<0?0:t>1?1:t;return Math.hypot(a+u*t,b+v*t)<=1;};
  MX.forEach((x,i)=>{const s=FS[i],R=[.0098*s,.009*s,.0088*s,.0082*s,.008*s,.0068*s],fx=i===0&&o.idx;let y=MY[i],z=0,th=0;
    SK.push([[BX[i],.012,0],[x,y,0],.0105,.0105,.012],[[x,y-.002,-.0035],[x,y-.002,-.0035],.0104*s,.0104*s,.006]);GL.push([[BX[i],.012,0],[x,y,0],.0123,.0123,.012]);
    for(let j=0;j<3;j++){const L=LN[i][j],r0=R[j*2],r1=R[j*2+1];let a=lim[j];if(fx)a=o.idx[j];else for(let q=0;q<=lim[j];q+=.025)if(hit(y,z,y+Math.cos(th+q)*L,z+Math.sin(th+q)*L,(r0+r1)/2)){a=q;break;}
      th+=a;const c=Math.cos(th),sn=Math.sin(th),y1=y+c*L,z1=z+sn*L;SK.push([[x,y,z],[x,y1,z1],r0,r1,.003]);if(j)SK.push([[x,y-sn*.001,z+c*.001],[x,y-sn*.001,z+c*.001],r0+.0005,r0+.0005,.004]);
      if(!j)GL.push([[x,y,z],[x,y+c*L*.42,z+sn*L*.42],r0+.0017,r0+.0015,.004]);if(j===2)tips.push([x,y1-c*.004,z1-sn*.004,0,sn,-c]);y=y1;z=z1;}});
  // başparmak: tabancada namlu boyunca ileri uzanır, diğer tutuşlarda sapı karşı yönden sarar
  const T=[[.024,.022,.006]],TR=[.0152,.013,.0118,.0106,.0102,.0086];
  if(o.thumb==='fwd'){const zt=zc+az+.0118;T.push([.041,.047,zt*.62],[.0435,.079,zt],[.0435,.106,zt+.0015]);}
  else{let y=.022,z=.006,x=.024,th=1.95;[.042,.034,.028].forEach((L,j)=>{let a=[.75,.85,.7][j];for(let q=0;q<=1.5;q+=.025)if(hit(y,z,y+Math.cos(th-q)*L,z+Math.sin(th-q)*L,TR[j*2+1])){a=q;break;}th-=a;y+=Math.cos(th)*L;z+=Math.sin(th)*L;x+=[.021,.006,.002][j];T.push([x,y,z]);});}
  for(let j=0;j<3;j++)SK.push([T[j],T[j+1],TR[j*2],TR[j*2+1],j?.004:.012]);GL.push([T[0],T[1],TR[0]+.0018,TR[1]+.0018,.012],[T[1],T[1].map((v,k)=>v+(T[2][k]-v)*.3),TR[2]+.0016,TR[2]+.0015,.004]);
  {const t=T[3],d=Math.hypot(t[1]-yc,t[2]-zc)||1,u=T[2];tips.push([t[0]-(t[0]-u[0])*.15,t[1]-(t[1]-u[1])*.15,t[2]-(t[2]-u[2])*.15,0,(t[1]-yc)/d,(t[2]-zc)/d]);}
  SK.push([[.03,.072,.001],T[1],.0072,.0085,.014],[[-.024,.016,.006],[-.032,.062,.004],.0125,.011,.012],[[.011,.006,0],[.011,-.014,0],.0185,.0185,.012],[[-.011,.006,0],[-.011,-.014,0],.0185,.0185,.012]);
  GL.push([[.03,.072,.001],T[1],.0088,.0101,.014],[[-.024,.016,.006],[-.032,.062,.004],.0143,.0128,.012],[[.011,.006,0],[.011,-.01,0],.0207,.0207,.012],[[-.011,.006,0],[-.011,-.01,0],.0207,.0207,.012]);
  const a=[9,9,9],b=[-9,-9,-9];for(const q of SK.concat(GL))for(const p of[q[0],q[1]])for(let k=0;k<3;k++){const r=Math.max(q[2],q[3])+.006;a[k]=Math.min(a[k],p[k]-r);b[k]=Math.max(b[k],p[k]+r);}
  return{geo:mkHandG(SK,GL,tips,a,b),yc,zc};}
const HP={},CYL=r=>({ay:r,az:r,thumb:'wrap',key:'c'+r}),PGR={ay:.019,az:.0125,yc:.061,idx:[.38,.95,.3],thumb:'fwd',key:'pg'},PSU={ay:.03,az:.0215,yc:.067,thumb:'fwd',key:'ps'};
// eli yerleştir: H sapın başparmak yönü, F bilekten parmak köklerine doğru, p sapın merkezi, el bilekten dirseğe. Sol el sağ el gibi tarif edilir, sonra x'te aynalanır.
function grab(par,ps,H,F,p,el,mir,cx=-.001){const hp=HP[ps.key]||(HP[ps.key]=handPose(ps)),X=new V3(...H).normalize(),Y=new V3(...F);Y.addScaledVector(X,-Y.dot(X)).normalize();const Z=new V3().crossVectors(X,Y),e=new V3(...el).normalize(),
    d=[e.dot(X),e.dot(Y),e.dot(Z)],m=(t,r0,r1,k)=>[d.map(v=>v*t[0]),d.map(v=>v*t[1]),r0,r1,k],SL=[m([.008,.05],.0295,.031,.008),m([.035,.33],.031,.044,.02)],a=[9,9,9],b=[-9,-9,-9];
  for(const q of SL)for(const pt of[q[0],q[1]])for(let k=0;k<3;k++){a[k]=Math.min(a[k],pt[k]-.065);b[k]=Math.max(b[k],pt[k]+.065);}
  const f=new THREE.Group();for(const ge of[hp.geo,mkArmG(SL,a,b)]){const me=new THREE.Mesh(ge,skM);me.castShadow=false;f.add(me);}
  const C=[cx,hp.yc,hp.zc];f.matrix.makeBasis(X,Y,Z).setPosition(p[0]-(X.x*C[0]+Y.x*C[1]+Z.x*C[2]),p[1]-(X.y*C[0]+Y.y*C[1]+Z.y*C[2]),p[2]-(X.z*C[0]+Y.z*C[1]+Z.z*C[2]));f.matrixAutoUpdate=false;
  if(mir){const o=new THREE.Group();o.scale.x=-1;o.add(f);par.add(o);return o;}par.add(f);return f;}
// çubuk tutuşu (direksiyon, gidon, çıkıntı): d1 kolun yönü, d2 çubuğun yönü
const FISTS={p:[.016,1],h:[.0175,1]};
function hold(par,k,d1,d2,p,mir){return grab(par,CYL(FISTS[k][0]),d2.map(v=>-v),d1.map(v=>-v),p,d1,mir);}
grab(hand,CYL(.021),[0,0,-1],[-.95,.3,0],[0,0,.012],[.75,-.4,.5]);

/* ---------- Ateşli silahlar: tabanca, pompalı, piyade tüfeği ---------- */
const woodM=new THREE.MeshStandardMaterial({map:woodTex,bumpMap:woodTex,bumpScale:.002,roughness:.8,color:0xa09080});
const blackM=new THREE.MeshStandardMaterial({color:0x2a2c2e,roughness:.4,metalness:.85,envMap:envM,envMapIntensity:.55,bumpMap:rustT,bumpScale:.0003}),polyM=new THREE.MeshStandardMaterial({color:0x1d1e1f,roughness:.8,metalness:.05,bumpMap:rustT,bumpScale:.0009});
const GM={},bxg=(a,b,c)=>new THREE.BoxGeometry(a,b,c),cyg=(r,l,n=16)=>new THREE.CylinderGeometry(r,r,l,n),prt=(L,m,par)=>{const o=new THREE.Mesh(mrg(L),m);o.castShadow=false;par.add(o);return o;},holeM=new THREE.MeshBasicMaterial({color:0x020202});
const GD=/*@@GUN@@*/,scopeM=new THREE.MeshStandardMaterial({color:0x1b1c1e,roughness:.5,metalness:.7,envMap:envM,envMapIntensity:.45}),lensM=new THREE.MeshStandardMaterial({color:0x0b1c2c,roughness:.08,metalness:1,envMap:envM,envMapIntensity:1.6}),
  gpart=(k,m,par)=>{const d=GD[k],bin=(t,C)=>{const b=atob(t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer);},p=bin(d.p,Int16Array),n=bin(d.n,Int8Array),pp=new Float32Array(p.length),nn=new Float32Array(n.length);
    for(let i=0;i<p.length;i++){pp[i]=p[i]*GD.sc;nn[i]=n[i]/127;}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pp,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(new THREE.BufferAttribute(bin(d.i,Uint16Array),1));
    const o=new THREE.Mesh(g,m);o.castShadow=false;par.add(o);return o;};
{const keep=gun.fl;gun.clear();gun.add(keep);gun.fl=keep;
  const tg=(y,z)=>[new THREE.TorusGeometry(.017,.003,6,18),mx(0,y,z,0,1.5708,0,1.25,1,1)];
  // tabanca: polimer gövdeli, sürgülü
  {const g=GM.pist=new THREE.Group(),sl=g.sl=new THREE.Group();g.add(sl);
    gpart('slide',blackM,sl);gpart('slide2',blackM,sl);gpart('frame',polyM,g);gpart('steel',scopeM,g);gpart('hole',holeM,g);gpart('lens',lensM,g);
    grab(g,PGR,[0,.955,-.295],[0,0,-1],[0,-.05,.014],[.38,-.66,.65],0,.009);grab(g,PSU,[0,.82,-.57],[0,-.57,-.82],[0,-.06,.012],[.55,-.62,.56],1,.009);g.mz=-.165;g.my=.014;g.pos=[.1,-.126,-.37];g.ry=.13;g.rz=-.05;g.ads=[0,-.0565,-.215];g.zoom=3.4;g.scope=1;}
  // pompalı
  {const g=GM.shot=new THREE.Group(),pm=g.pump=new THREE.Group();g.add(pm);
    prt([[cyg(.0115,.56),mx(0,.022,-.4,1.5708)],[cyg(.0105,.4),mx(0,-.004,-.34,1.5708)],[bxg(.036,.056,.2),mx(0,.008,-.03)],[bxg(.006,.006,.006),mx(0,.036,-.67)],tg(-.035,.03),[cyg(.013,.02),mx(0,-.004,-.545,1.5708)]],blackM,g);
    prt([[cyg(.0098,.004),mx(0,.022,-.6805,1.5708)],[bxg(.002,.02,.05),mx(.0185,.012,-.04)]],holeM,g);
    prt([[bxg(.032,.05,.24),mx(0,-.03,.2,-.14)],[bxg(.03,.07,.04),mx(0,-.05,.085,-.45)],[bxg(.034,.1,.02),mx(0,-.045,.325,-.1)]],woodM,g);
    prt([[cyg(.0235,.14,12),mx(0,-.002,-.3,1.5708)],...[-.35,-.32,-.29,-.26].map(z=>[cyg(.0245,.008,12),mx(0,-.002,z,1.5708)])],woodM,pm);
    grab(pm,CYL(.0235),[0,0,-1],[-.8,.6,0],[0,-.002,-.3],[.5,-.6,.62],1);grab(g,PGR,[0,.9,-.43],[0,0,-1],[0,-.05,.085],[.38,-.66,.65],0,.009);g.mz=-.71;g.my=.022;g.pos=[.115,-.13,-.3];g.ry=.16;g.rz=0;g.ads=[0,-.052,-.3];g.zoom=1.25;}
  // piyade tüfeği
  {const g=GM.rif=new THREE.Group();
    prt([[bxg(.03,.05,.2),mx(0,0,-.02)],[bxg(.034,.04,.22),mx(0,.002,-.23)],[cyg(.008,.22),mx(0,.008,-.44,1.5708)],[cyg(.011,.05),mx(0,.008,-.56,1.5708)],[bxg(.006,.03,.008),mx(0,.035,-.33)],[bxg(.014,.012,.14),mx(0,.031,-.02)],[bxg(.006,.02,.008),mx(0,.045,.04)],[cyg(.006,.2),mx(0,.022,-.25,1.5708)],tg(-.036,.03)],blackM,g);
    prt([[cyg(.0058,.004),mx(0,.008,-.5855,1.5708)],[bxg(.002,.016,.05),mx(.0155,.008,-.03)]],holeM,g);
    prt([[bxg(.022,.11,.045),mx(0,-.075,-.055,.28)],[bxg(.026,.07,.036),mx(0,-.055,.07,-.4)],[bxg(.028,.05,.2),mx(0,-.006,.2)],[bxg(.03,.085,.02),mx(0,-.02,.305)],...[-.3,-.26,-.22,-.18,-.14].map(z=>[bxg(.036,.03,.012),mx(0,.002,z)])],polyM,g);
    grab(g,CYL(.021),[0,0,-1],[-.8,.6,0],[0,.002,-.23],[.5,-.6,.62],1);grab(g,PGR,[0,.92,-.39],[0,0,-1],[0,-.055,.07],[.38,-.66,.65],0,.009);g.mz=-.62;g.my=.008;g.pos=[.105,-.125,-.28];g.ry=.16;g.rz=0;g.ads=[0,-.064,-.24];g.zoom=1.7;}
  for(const k in GM){gun.add(GM[k]);GM[k].visible=false;}gun.fl.scale.setScalar(1.25);}
function gunPick(k){const g=new THREE.Group(),o=new THREE.Group();for(const c of GM[k].children)if(c.isMesh)o.add(c.clone());if(GM[k].sl)for(const c of GM[k].sl.children)o.add(c.clone());if(GM[k].pump)o.add(GM[k].pump.children[0].clone());o.rotation.z=1.5708;o.position.set(0,.02,k==='pist'?-.04:.2);g.add(o);return g;}

/* ---------- Yakın dövüş silahları ---------- */
const WPN={sopa:{n:'Çivili sopa',acc:'Çivili sopayı al',d:14,dm:1,st:.8,kb:3.2},boru:{n:'Demir boru',acc:'Demir boruyu al',d:24,dm:1,st:1.5,kb:4.6},balta:{n:'Yangın baltası',acc:'Yangın baltasını al',d:18,dm:2,st:.8,kb:3},pala:{n:'Pala',acc:'Palayı al',d:22,dm:2,st:.7,kb:2.6},levye:{n:'Levye',acc:'Levyeyi al',d:40,dm:1,st:1.3,kb:4}};
const WG={},wrapM=M.cloth.clone();wrapM.color.set(0x5e564c);
{const cy=(a,b,l,n=14)=>new THREE.CylinderGeometry(a,b,l,n),part=(L,m)=>{const o=new THREE.Mesh(mrg(L),m);o.castShadow=false;return o;},grp=(k,...ms)=>{const g=new THREE.Group();g.add(...ms);WG[k]=g;};
  const nails=[];for(let i=0;i<6;i++)nails.push([cy(.0022,.0022,.1,6),mx(0,0,-.43-i*.024,0,0,i*1.1+.4)],[cy(.005,.005,.003,8),mx(Math.sin(-(i*1.1+.4))*.05,Math.cos(i*1.1+.4)*.05,-.43-i*.024,0,0,i*1.1+.4)]);
  grp('sopa',part([[cy(.017,.031,.66),mx(0,0,-.25,1.5708)],[new THREE.SphereGeometry(.031,12,8),mx(0,0,-.58,0,0,0,1,1,.5)]],woodM),part([[cy(.0188,.0188,.2,14),mx(0,0,-.03,1.5708)],[cy(.0215,.0215,.012,14),mx(0,0,.074,1.5708)]],wrapM),part(nails,gunM));
  grp('boru',part([[cy(.0165,.0165,.64,16),mx(0,0,-.24,1.5708)],[cy(.0225,.0225,.05,16),mx(0,0,-.5,1.5708)],[cy(.0235,.0235,.03,6),mx(0,0,-.555,1.5708)],[cy(.02,.02,.1,14),mx(0,.035,-.56)],[cy(.0245,.0245,.022,6),mx(0,.09,-.56)]],gunM),part([[cy(.0182,.0182,.2,14),mx(0,0,-.03,1.5708)]],wrapM));
  const s=new THREE.Shape();s.moveTo(.475,.026);s.lineTo(.545,.026);s.lineTo(.55,-.03);s.quadraticCurveTo(.575,-.07,.6,-.13);s.quadraticCurveTo(.52,-.15,.43,-.13);s.quadraticCurveTo(.46,-.07,.47,-.03);s.lineTo(.475,.026);
  const hg=new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:true,bevelThickness:.004,bevelSize:.004,bevelSegments:1});hg.translate(0,0,-.01);hg.rotateY(Math.PI/2);
  grp('balta',part([[cy(.0165,.019,.66,12),mx(0,0,-.25,1.5708,0,0,1,1,1.25)]],woodM),part([[hg]],M.red),part([[new THREE.BoxGeometry(.006,.012,.19),mx(0,-.137,-.515,-.02)]],gunM));
  const bs=new THREE.Shape();bs.moveTo(.1,.02);bs.lineTo(.5,.03);bs.quadraticCurveTo(.56,.02,.585,-.02);bs.lineTo(.56,-.036);bs.lineTo(.1,-.022);bs.lineTo(.1,.02);const bg=new THREE.ExtrudeGeometry(bs,{depth:.003,bevelEnabled:true,bevelThickness:.0012,bevelSize:.006,bevelSegments:1});bg.translate(0,0,-.0015);bg.rotateY(Math.PI/2);
  grp('pala',part([[cy(.016,.0175,.2,12),mx(0,0,-.01,1.5708,0,0,1,1,1.2)],[new THREE.BoxGeometry(.012,.06,.014),mx(0,0,-.098)]],woodM),part([[bg]],blackM));
  grp('levye',part([[cy(.0115,.0115,.64,10),mx(0,0,-.24,1.5708)],[cy(.0115,.006,.1,10),mx(0,.04,-.585,.95)],[cy(.0115,.005,.05,10),mx(0,-.012,.1,2)]],M.red),part([[cy(.013,.013,.2,12),mx(0,0,-.03,1.5708)]],wrapM));}
const mel=new THREE.Group();cam.add(mel);mel.visible=false;
{grab(mel,CYL(.0175),[0,0,-1],[0,-1,0],[0,0,-.088],[.12,.45,.89]);grab(mel,CYL(.0175),[0,0,-1],[-.98,-.2,0],[0,0,0],[.65,.13,.755],1);for(const k in WG)mel.add(WG[k]);}
function melMesh(k){const g=new THREE.Group(),o=WG[k].clone();o.visible=true;o.rotation.z=1.5708;o.position.set(0,.03,.25);g.add(o);return g;}
// tırmanırken çıkıntıyı tutan iki el
const clh=new THREE.Group();cam.add(clh);clh.visible=false;hold(clh,'p',[.2,-1,.12],[1,0,0],[.2,0,0]);hold(clh,'p',[.2,-1,.12],[1,0,0],[.2,0,0],1);
