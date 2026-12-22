/* ---------- Islak asfalt, su ---------- */
M.asphalt.roughness=.5;M.asphalt.metalness=.12;M.asphalt.envMap=envM;M.asphalt.envMapIntensity=.3;M.water.envMap=envM;M.water.envMapIntensity=1.3;M.pave.roughness=.72;
{const PG=new THREE.CircleGeometry(1,18);for(let i=0;i<70;i++){const r=R()<.5,c=[6,24,42,60,78,96,114][R()*7|0],u=rr(5,126),x=r?u:c+rr(-2.4,2.4),z=r?(c>78?78:c)+rr(-2.4,2.4):Math.min(u,76);
  const w=new THREE.Mesh(PG,M.water);w.rotation.x=-Math.PI/2;w.rotation.z=R()*3;w.position.set(x,.006+i*.00004,z);w.scale.set(rr(.5,1.6),rr(.35,1),1);w.receiveShadow=true;scene.add(w);}}

/* ---------- Araçlar: siyah kas arabası ve motosiklet ---------- */
FISTS.h=[.0175,1];
const carK=new THREE.MeshStandardMaterial({color:0x0a0b0d,roughness:.2,metalness:.9,envMap:envM,envMapIntensity:1.2}),chromeM=new THREE.MeshStandardMaterial({color:0xdfe2e4,roughness:.1,metalness:1,envMap:envM,envMapIntensity:1.8}),
  tireM=new THREE.MeshStandardMaterial({color:0x040404,roughness:.9}),tanM=new THREE.MeshStandardMaterial({color:0x9a7850,roughness:.75}),lampM=new THREE.MeshBasicMaterial({color:0x2a2620}),tailM=new THREE.MeshBasicMaterial({color:0x3a0604}),
  winM=new THREE.MeshStandardMaterial({color:0x26303a,roughness:.04,metalness:.7,transparent:true,opacity:.2,envMap:envM,envMapIntensity:1,depthWrite:false});
const vp=(L,m,par,sh=1)=>{const o=prt(L,m,par);o.castShadow=!!sh;o.receiveShadow=true;return o;};
const cyX=(r,l,n=20)=>{const g=new THREE.CylinderGeometry(r,r,l,n);g.rotateZ(1.5708);return g;},cyZ=(r,l,n=16)=>{const g=new THREE.CylinderGeometry(r,r,l,n);g.rotateX(1.5708);return g;},dot=(r,x,y,z)=>[new THREE.CircleGeometry(r,16),mx(x,y,z,0,Math.PI)];
function ext(pts,w,bev=.03){const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);return g;}
const VS={car:{n:'Araba',lbl:'Arabaya bin',max:19,acc:7.5,r:1.15,L:2.6,pts:[-1.3,0,1.3],eye:[-.4,1.52,.3],cap:4,sx:2.1,sz:5,h:1.2,lamp:[0,.95,-2.6]},
  moto:{n:'Motosiklet',lbl:'Motosiklete bin',max:16,acc:9,r:.55,L:1.3,pts:[0],eye:[0,1.5,.36],cap:1,sx:.8,sz:2.1,h:.9,lamp:[0,.98,-.9]}};
function wheelG(par,x,y,z,r,w){const g=new THREE.Group();vp([[cyX(r,w,26)],...[...Array(12)].map((_,i)=>[bxg(w*1.04,.05,.09),mx(0,Math.cos(i*.5236)*r,Math.sin(i*.5236)*r,i*.5236)])],tireM,g);vp([[cyX(r*.5,w+.02,14)],[cyX(r*.12,w+.08,8)]],chromeM,g);g.position.set(x,y,z);par.add(g);return g;}
function mkCar(){const g=new THREE.Group(),o={g};
  vp([[ext([[.78,.62],[.78,1.15],[2.2,1.13],[2.42,1.04],[2.42,.74],[2.28,.62]],1.78)]],carK,g);
  vp([[ext([[-2.3,.62],[-2.45,.76],[-2.45,1.08],[-2.3,1.16],[-.86,1.16],[-.86,.62]],1.78)]],carK,g);
  vp([[bxg(.07,.52,1.7),mx(-.9,.89,.04)],[bxg(.07,.52,1.7),mx(.9,.89,.04)],[bxg(1.8,.05,1.7),mx(0,.64,.04)],[bxg(1.66,.06,1.08),mx(0,1.77,.23)],
    [bxg(.07,.76,.07),mx(-.8,1.46,-.52,.66)],[bxg(.07,.76,.07),mx(.8,1.46,-.52,.66)],[bxg(.07,.62,.07),mx(-.8,1.46,.3)],[bxg(.07,.62,.07),mx(.8,1.46,.3)],[bxg(1.66,1.14,.05),mx(0,1.46,1.24,-1.03)],
    ...[-.5,-.25,0,.25,.5].map(u=>[bxg(1.5,.03,.1),mx(0,1.47+u*.5,1.2-u*.84,-1.03+.5)])],carK,g);
  vp([[bxg(1.56,.74,.012),mx(0,1.46,-.525,.66)]],winM,g,0);
  vp([[bxg(.46,.3,.66),mx(0,1.29,-1.4)],[bxg(.6,.24,.5),mx(0,1.54,-1.42)],[cyX(.08,.56),mx(0,1.26,-1.79)],[cyX(.06,.5),mx(0,1.4,-1.76)],[bxg(2.04,.2,.12),mx(0,.68,-2.52)],[bxg(.07,.52,.07),mx(-.46,.94,-2.55)],[bxg(.07,.52,.07),mx(.46,.94,-2.55)],[cyX(.03,1),mx(0,1.2,-2.55)],
    [bxg(1.9,.14,.1),mx(0,.7,2.5)],[cyZ(.05,1.7),mx(-.97,.6,.1)],[cyZ(.05,1.7),mx(.97,.6,.1)],...[-.64,-.4,.4,.64].map(x=>[cyZ(.1,.05),mx(x,.93,-2.43)])],chromeM,g);
  vp([dot(.07,-.19,1.54,-1.672),dot(.07,0,1.54,-1.672),dot(.07,.19,1.54,-1.672),...[-.85,-.68,-.2,.2,.68,.85].map(x=>dot(.04,x,.68,-2.582))],holeM,g,0);
  vp([[bxg(1.5,.26,.03),mx(0,.92,-2.44)],[bxg(1.72,.2,.3),mx(0,1.08,-.62)],[cyZ(.024,.34),mx(-.4,1.14,-.52,.5)],[cyX(.05,2.1),mx(0,.47,-1.5)],[cyX(.05,2.1),mx(0,.47,1.5)]],polyM,g);
  vp([...[-.4,.4].flatMap(x=>[[bxg(.56,.14,.56),mx(x,.82,.3)],[bxg(.56,.66,.12),mx(x,1.2,.62,.12)]])],tanM,g);
  vp([...[-.64,-.4,.4,.64].map(x=>[cyZ(.082,.02),mx(x,.93,-2.462)])],lampM,g,0);vp([[bxg(.46,.1,.03),mx(-.6,1.02,2.47)],[bxg(.46,.1,.03),mx(.6,1.02,2.47)]],tailM,g,0);
  o.fw=[-1.04,1.04].map(x=>{const s=new THREE.Group();s.position.set(x,.47,-1.5);g.add(s);wheelG(s,0,0,0,.47,.4);return s;});wheelG(g,-1.04,.47,1.5,.47,.4);wheelG(g,1.04,.47,1.5,.47,.4);
  const sw=new THREE.Group(),iw=o.wheel=new THREE.Group();sw.position.set(-.4,1.2,-.38);sw.rotation.x=-.5;sw.add(iw);g.add(sw);
  vp([[new THREE.TorusGeometry(.17,.016,8,30)],[bxg(.32,.03,.014)],[bxg(.03,.17,.014),mx(0,-.085,0)],[cyZ(.04,.03)]],polyM,iw,0);
  hold(iw,'p',[.12,-.45,.88],[.59,-.81,0],[.137,.1,0]);hold(iw,'p',[.12,-.45,.88],[.59,-.81,0],[.137,.1,0],1);return o;}
function mkMoto(){const g=new THREE.Group(),st=new THREE.Group(),o={g,stg:st};st.position.set(0,0,-.5);g.add(st);
  wheelG(g,0,.34,.72,.34,.14);wheelG(st,0,.34,-.3,.34,.12);
  vp([[bxg(.26,.3,.46),mx(0,.52,.02)],[cyZ(.03,1.05),mx(0,.72,.14,-.22)],[cyZ(.025,.8),mx(0,.5,.4,.12)],[bxg(.05,.3,.05),mx(0,.6,.5)],[cyX(.012,.34),mx(0,.3,.1)]],blackM,g);
  vp([[new THREE.SphereGeometry(1,18,12),mx(0,.92,-.1,0,0,0,.17,.14,.32)],[bxg(.16,.03,.52),mx(0,.72,.8,-.22)]],carK,g);
  vp([[bxg(.26,.08,.56),mx(0,.86,.44)]],tanM,g);vp([[cyZ(.04,.95),mx(.17,.38,.42)],[cyZ(.05,.2),mx(.17,.38,.95)]],chromeM,g);vp([[bxg(.1,.05,.02),mx(0,.74,1.06)]],tailM,g,0);
  vp([[cyg(.022,.9),mx(-.09,.72,-.14,.36)],[cyg(.022,.9),mx(.09,.72,-.14,.36)],[bxg(.24,.04,.08),mx(0,1.08,-.01)],[cyg(.05,.03),mx(0,1.14,-.05,.9)]],blackM,st);
  vp([[cyX(.0165,.76),mx(0,1.12,.02)],[cyZ(.1,.13),mx(0,.98,-.24)],[bxg(.14,.03,.3),mx(0,.7,-.3)]],chromeM,st);vp([[cyZ(.085,.02),mx(0,.98,-.31)]],lampM,st,0);
  hold(st,'h',[.12,-.35,.9],[1,0,0],[.3,1.12,.02]);hold(st,'h',[.12,-.35,.9],[1,0,0],[.3,1.12,.02],1);return o;}
function vpark(c){const S=c.S,s=Math.abs(Math.sin(c.a)),co=Math.abs(Math.cos(c.a)),hx=(s*S.sz+co*S.sx)/2,hz=(co*S.sz+s*S.sx)/2;Object.assign(c.sol,{x0:c.x-hx,x1:c.x+hx,z0:c.z-hz,z1:c.z+hz});c.v=c.st=0;c.g.position.set(c.x,0,c.z);c.g.rotation.set(0,c.a,0);}
const VEH=[['car',88.5,33.8,1.5708,'Otopark'],['moto',58.2,53.5,0,'Tamirhane'],['moto',32,107.5,2.2,'Çiftlik'],['moto',163.6,90.6,.4,'Benzinlik']].map(d=>{const S=VS[d[0]],c=Object.assign(d[0]==='car'?mkCar():mkMoto(),{k:d[0],S,x:d[1],z:d[2],a:d[3],hx:d[1],hz:d[2],ha:d[3],at:d[4],v:0,st:0,sol:{h:S.h,tall:false,solid:false}});solids.push(c.sol);scene.add(c.g);vpark(c);return c;});
function enter(c){if(P.car||P.cl||mode!=='play')return;P.car=c;Object.assign(c.sol,{x0:-99,x1:-99,z0:-99,z1:-99});P.out=P.mo=false;P.crouch=false;P.slide=0;P.y=0;P.vy=0;P.air=0;P.yaw=c.a;P.pit=-.06;G.drv=1;let n=0;
  for(const s of SV)if((s.st==='follow'||s.st==='cower')&&Math.hypot(s.x-c.x,s.z-c.z)<10){if(n<c.S.cap){s.st='ride';s.r.g.visible=false;n++;}else{s.st='wait';say(s.n+' sığmadı, burada bekliyor.',3);}}
  sfx.vstart();noise(c.x,c.z,30,8);if(!n||c.S.cap>1)say(isTouch?c.S.n+'. Sol çubuk gaz ve direksiyon, Kullan ile in.':c.S.n+'. W gaz, S fren ve geri, A D direksiyon, E in.'+(n?' Yanındakiler de bindi.':''),5);lampM.color.setRGB(3.2,3,2.4);tailM.color.setRGB(1.8,.1,.06);hud();}
function leave(){const c=P.car;if(!c)return;vpark(c);P.car=null;const fx=-Math.sin(c.a),fz=-Math.cos(c.a),lx=-Math.cos(c.a),lz=Math.sin(c.a),w=c.S.sx/2+.55,l=c.S.sz/2+.55;let ok=0;
  for(const[a,b]of[[w,0],[-w,0],[0,-l],[0,l]]){const o={x:c.x+lx*a+fx*b,z:c.z+lz*a+fz*b},x0=o.x,z0=o.z;collide(o,.27,0);if(Math.hypot(o.x-x0,o.z-z0)<.06){P.x=o.x;P.z=o.z;ok=1;break;}}
  if(!ok){P.x=c.x+lx*w;P.z=c.z+lz*w;collide(P,.27,0);}P.vx=P.vz=0;P.y=0;
  for(const s of SV)if(s.st==='ride'){s.st='follow';s.x=P.x+rr(-.9,.9);s.z=P.z+rr(-.9,.9);collide(s,.27);s.r.g.visible=true;}
  lampM.color.setHex(0x2a2620);tailM.color.setHex(0x3a0604);if(A.eg)A.eg.gain.setTargetAtTime(0,A.c.currentTime,.15);fl.angle=.45;fl.distance=17;sfx.draw(0);hud();}
function drive(dt){const c=P.car,S=c.S;let th=cl((K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)-tj.y,-1,1),sx=cl((K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0)+tj.x,-1,1);if(noteOpen||G.wake<2.2)th=sx=0;
  if(th>0)c.v+=S.acc*th*dt*(1-Math.max(0,c.v)/S.max);else if(th<0)c.v+=(c.v>.3?S.acc*2.2:S.acc*.6)*th*dt;c.v*=Math.exp(-dt*(th?.12:.7));c.v=cl(c.v,-S.max*.3,S.max);if(!th&&Math.abs(c.v)<.15)c.v=0;
  c.st=lerp(c.st,sx,1-Math.exp(-dt*7));const rate=c.v/S.L*Math.tan(.6/(1+Math.abs(c.v)*.11)*c.st);c.a-=rate*dt;P.yaw-=rate*dt;
  let sp=Math.abs(c.v);P.yaw+=Math.atan2(Math.sin(c.a-P.yaw),Math.cos(c.a-P.yaw))*(1-Math.exp(-dt*1.1*Math.min(1,sp/5)));
  const fx=-Math.sin(c.a),fz=-Math.cos(c.a);c.x+=fx*c.v*dt;c.z+=fz*c.v*dt;let hit=0;
  for(const o of S.pts){const q={x:c.x+fx*o,z:c.z+fz*o},x0=q.x,z0=q.z;collide(q,S.r,0);const dx=q.x-x0,dz=q.z-z0;if(dx||dz){c.x+=dx;c.z+=dz;hit=Math.max(hit,Math.hypot(dx,dz));}}
  c.x=cl(c.x,4.6,WX-4.6);c.z=cl(c.z,4.6,WX-4.6);G.cr=(G.cr||0)-dt;
  if(hit>.012){if(sp>5&&G.cr<=0){G.cr=.6;sfx.crash();G.shake=Math.min(.8,sp*.05);noise(c.x,c.z,32,10);if(sp>11){P.hp=Math.max(5,P.hp-(sp-11)*2);G.hurt=.6;hud();}}c.v*=Math.max(0,1-hit*14);sp=Math.abs(c.v);}
  for(const q of ZB)if(q.st!=='gone'&&q.st!=='dead')for(const o of S.pts){const dx=q.x-c.x-fx*o,dz=q.z-c.z-fz*o,d=Math.hypot(dx,dz)||1;if(d>=S.r+.3)continue;
    if(sp>4.5){q.hp-=sp>8?9:2;c.v*=S.cap>1?.94:.8;G.shake=Math.max(G.shake,.35);sfx.zhit([q.x,1,q.z]);if(q.hp<=0)zkill(q);else{q.st='stun';q.t=1.1;q.kx=dx/d*sp*.6;q.kz=dz/d*sp*.6;q.atk=0;}}
    else{q.x+=dx/d*(S.r+.3-d);q.z+=dz/d*(S.r+.3-d);}break;}
  P.x=c.x;P.z=c.z;P.y=0;P.vx=fx*c.v;P.vz=fz*c.v;P.mv=0;P.air=0;P.sta=Math.min(100,P.sta+11*dt);
  c.g.position.set(c.x,0,c.z);c.g.rotation.set(0,c.a,S.cap>1?c.st*sp*.004:cl(-c.st*sp*.04,-.5,.5));if(c.fw)for(const w of c.fw)w.rotation.y=-c.st*.45;if(c.wheel)c.wheel.rotation.z=-c.st*.55;if(c.stg)c.stg.rotation.y=-c.st*.35;
  c.g.updateMatrixWorld(true);ld.set(S.eye[0],S.eye[1],S.eye[2]).applyMatrix4(c.g.matrixWorld);const sh=G.shake*(SET.shake==='on'?.04:.006),vb=Math.sin(T*33)*.002*(1+sp*.2);
  cam.position.set(ld.x,ld.y+vb,ld.z);P.pit=cl(P.pit,-.9,.9);cam.rotation.set(P.pit+rr(-sh,sh),P.yaw+rr(-sh,sh),c.g.rotation.z*.7);
  G.vn=(G.vn||0)-dt;if(G.vn<0){G.vn=.4;noise(c.x,c.z,14+sp*1.6,6);}
  if(A.on){const a=A.c,t=a.currentTime;if(!A.eo){A.eg=a.createGain();A.eg.gain.value=0;const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=520;f.connect(A.eg);A.eg.connect(A.m);A.eo=[1,1.5,.5].map((m,i)=>{const o=a.createOscillator(),g=a.createGain();o.type=i?'square':'sawtooth';g.gain.value=i?.25:1;o.m=m;o.connect(g);g.connect(f);o.start();return o;});}
    const hz=(S.cap>1?30:44)+sp*(S.cap>1?5.5:8)+Math.max(0,th)*12+Math.sin(T*27)*1.5;for(const o of A.eo)o.frequency.setTargetAtTime(hz*o.m,t,.07);A.eg.gain.setTargetAtTime(.13+Math.max(0,th)*.06,t,.1);}}

/* ---------- Kan gölü ---------- */
const SPL=[];let spi=0;const onp=v=>((v-8)%18+18)%18<14;
function splat(x,z){const i=spi++%16;let m=SPL[i];if(!m)m=SPL[i]=decal(bloodT,x,0,z,1.8,1.8,'f');m.position.set(x,(z>81||z<77&&onp(x)&&onp(z)?.09:.013)+i*.0005,z);m.rotation.z=R()*6.3;m.scale.setScalar(rr(.7,1.15));}

/* ---------- Görüntü: ay gölgesi, parlama ---------- */
{const s=moonL.shadow;s.camera.left=s.camera.bottom=-46;s.camera.right=s.camera.top=46;s.camera.near=1;s.camera.far=170;s.bias=-.0008;s.normalBias=.06;s.mapSize.set(2048,2048);scene.add(moonL.target);fl.shadow.camera.far=34;}
const BL={on:true,a:null,b:null,w:0,h:0,q:new THREE.Scene(),m:new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()},th:{value:0}},depthTest:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'varying vec2 v;uniform sampler2D t;uniform vec2 d;uniform float th;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.4).rgb+texture2D(t,v-d*1.4).rgb)*.194;c+=(texture2D(t,v+d*3.3).rgb+texture2D(t,v-d*3.3).rgb)*.121;c+=(texture2D(t,v+d*5.2).rgb+texture2D(t,v-d*5.2).rgb)*.054;c+=(texture2D(t,v+d*7.1).rgb+texture2D(t,v-d*7.1).rgb)*.016;c=min(max(c-th,0.),vec3(6.));gl_FragColor=vec4(c,1.);}'})};
BL.q.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),BL.m));
function gfx(){const q=SET.q,hi=!isTouch&&q!=='low'&&q!=='mid',ul=q==='ultra',ms=ul?4096:2048,fs=ul?2048:1024;moonL.castShadow=hi;
  for(const[l,n]of[[moonL,ms],[fl,fs]])if(l.shadow.mapSize.x!==n){l.shadow.mapSize.set(n,n);if(l.shadow.map){l.shadow.map.dispose();l.shadow.map=null;}}BL.on=q!=='low';}
function bloom(){if(!BL.on){U.bs.value=0;return;}const w=Math.max(8,rt.width>>2),h=Math.max(8,rt.height>>2);if(BL.w!==w||BL.h!==h){BL.w=w;BL.h=h;for(const k of['a','b']){if(BL[k])BL[k].dispose();BL[k]=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false});}}
  const u=BL.m.uniforms,ps=(s,d,x,y,th)=>{u.t.value=s.texture;u.d.value.set(x/w,y/h);u.th.value=th;renderer.setRenderTarget(d);renderer.render(BL.q,pc);};
  ps(rt,BL.a,1,0,1.15);ps(BL.a,BL.b,0,1,0);ps(BL.b,BL.a,2.4,0,0);ps(BL.a,BL.b,0,2.4,0);U.bl.value=BL.b.texture;U.bs.value=.32;}
