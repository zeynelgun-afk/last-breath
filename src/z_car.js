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

/* ---------- Terk edilmiş arabalar: sürülen arabayla aynı kas arabası gövdesi, her biri ayrı renk, kasa ve donanımda ---------- */
const wrkM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.46,metalness:.55,envMap:envM,envMapIntensity:.6}),wrkD=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93});
function wgeo(L,rust,sd){const P=[],N=[],C=[],v=new V3(),nm=new THREE.Matrix3();
  for(const[g0,m,c,nr]of L){const g=g0.index?g0.toNonIndexed():g0,p=g.attributes.position,n=g.attributes.normal;if(m)nm.getNormalMatrix(m);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);if(m)v.applyMatrix4(m);P.push(v.x,v.y,v.z);
      const k=nr?0:cl(rust*(1.3-v.y*.9)*(.3+vn(v.x*1.3+sd,v.y*1.7,v.z*1.1+sd,5)),0,.9),d=.8+.34*vn(v.x+sd,v.y,v.z,3);C.push((c[0]*(1-k)+.2*k)*d,(c[1]*(1-k)+.085*k)*d,(c[2]*(1-k)+.035*k)*d);
      v.fromBufferAttribute(n,i);if(m)v.applyMatrix3(nm).normalize();N.push(v.x,v.y,v.z);}}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));ge.setAttribute('color',new THREE.Float32BufferAttribute(C,3));return ge;}
function mkWreck(i,x,z,v,t){const rn=(s=>()=>{s=Math.imul(s^s>>>15,2246822507)+0x9e3779b9|0;s^=s<<7;return((s^s>>>13)>>>0)/4294967296;})(i*7919+101),A=[],D=[],
    burnt=Math.hypot(x-35.6,z-24.3)<1,q=new THREE.Color().setHSL((i*.618034+.05)%1,i%6===3?.04:.22+.45*rn(),i%6===3?.2+.12*rn():i%7===5?.035:.09+.2*rn()),
    pc=burnt?[.05,.042,.036]:[q.r,q.g,q.b],q2=new THREE.Color().setHSL(rn(),.25*rn(),.12+.25*rn()),oc=[q2.r,q2.g,q2.b],chr=burnt||rn()<.35?[.2,.13,.08]:[.5,.51,.52],dark=[.02,.02,.022],glass=[.03,.04,.05],wood=[.2,.14,.08],
    rust=burnt?1.4:.15+rn()*.95,style=i%5,zc=-.85+(rn()-.5)*.24,H=1.68+rn()*.1,zf1=zc+.55,zr0=[.5,.75,.3,2,0][style],zr1=[2.1,1.3,.42,2.36,0][style],hasG=!burnt&&rn()>.3,
    pr=(pts,w,bev)=>ext(pts.map(u=>[-u[0],u[1]]),w,bev),beam=(z0,y0,z1,y1,bx,c=pc,th=.07)=>{const dz=z1-z0,dy=y1-y0;return[bxg(th,Math.hypot(dz,dy),th),mx(bx,(y0+y1)/2,(z0+z1)/2,Math.atan2(dz,dy)),c];},
    plate=(w,z0,y0,z1,y1,c,px=0)=>{const dz=z1-z0,dy=y1-y0;return[bxg(w,.014,Math.hypot(dz,dy)),mx(px,(y0+y1)/2,(z0+z1)/2,-Math.atan2(dy,dz)),c];};
  // gövde: uzun kaput, kısa bagaj
  A.push([pr([[-2.3,.62],[-2.45,.76],[-2.45,1],[-2.25,1.12],[zc,1.16],[2.2,1.16],[2.45,1.06],[2.45,.76],[2.3,.62]],1.78),0,pc]);
  if(style<4){if(hasG)A.push([pr([[zc,1.15],[zf1,H],[zr0,H],[zr1,1.15]],1.5,.01),0,glass,1]);else D.push([bxg(1.5,.3,zr1-zc-.1),mx(0,1.3,(zc+zr1)/2),dark,1]);
    A.push([pr([[zf1-.06,H-.03],[zf1+.02,H+.035],[zr0-.02,H+.035],[zr0+.06,H-.03]],1.56,.015),0,pc]);
    for(const s of[-1,1]){A.push(beam(zc+.02,1.15,zf1,H,s*.75),beam(zr0,H,zr1,1.15,s*.75));if(zr0>.7)A.push(beam(.2,1.15,.2,H,s*.75));if(style===3)A.push(beam(1.15,1.15,1.15,H,s*.75));
      if(!hasG&&rn()<.45)for(const y of[1.32,1.5])D.push([bxg(.025,.13,zr0-zf1+.5),mx(s*.77,y,(zf1+zr0)/2+.05,(rn()-.5)*.12),wood]);}
    if(style===0&&rn()<.6)for(const u of[.2,.4,.6,.8])A.push([bxg(1.5,.03,.1),mx(0,H+.04-(H-1.15)*u,zr0+(zr1-zr0)*u,-.5),pc]);}
  else{for(const s of[-1,1])A.push(beam(zc+.02,1.15,zf1-.1,H-.12,s*.75));A.push([bxg(1.56,.06,.06),mx(0,H-.12,zf1-.1),pc]);if(hasG)A.push([bxg(1.44,.5,.012),mx(0,1.4,(zc+zf1-.08)/2,.72),glass,1]);
    D.push([bxg(1.5,.02,1.7),mx(0,1.2,.35),dark,1]);for(const s of[-1,1])D.push([bxg(.5,.42,.12),mx(s*.38,1.36,.5,.15),[.16,.1,.06]]);D.push([bxg(1.4,.36,.12),mx(0,1.33,1.1,.15),[.16,.1,.06]]);}
  if(style===2){D.push([bxg(1.5,.02,1.8),mx(0,1.2,1.42),[.05,.045,.04],1]);A.push([bxg(1.6,.14,.05),mx(0,1.24,2.36),pc],[bxg(.05,.14,1.9),mx(-.8,1.24,1.42),pc],[bxg(.05,.14,1.9),mx(.8,1.24,1.42),pc]);
    if(rn()<.6)D.push([bxg(.7,.4,.6),mx(.25,1.4,1.2,0,.3),wood],[cyX(.2,.5,10),mx(-.35,1.4,1.75,0,1.2),[.1,.12,.1]]);if(rn()<.5)A.push([bxg(1.3,.07,.07),mx(0,H+.1,zf1+.25),dark],...[-.45,-.15,.15,.45].map(u=>[cyZ(.07,.05),mx(u,H+.2,zf1+.22),[.4,.4,.36],1]));}
  // ön ve arka yüz
  A.push([bxg(2,.18,.12),mx(0,.68,-2.5),chr],[bxg(1.9,.14,.1),mx(0,.7,2.5),chr]);D.push([bxg(1.5,.26,.03),mx(0,.92,-2.47),dark,1]);
  for(const u of(rn()<.55?[-.64,-.4,.4,.64]:[-.6,.6]))A.push([cyZ(u*u>.3&&u*u<.4?.13:.1,.05),mx(u,.93,-2.47),burnt||rn()<.35?dark:[.45,.45,.4],1]);
  for(const s of[-1,1])D.push([style%2?bxg(.46,.1,.03):bxg(.16,.2,.03),mx(s*(style%2?.6:.74),1.02,2.485),[.22,.02,.015],1]);
  // tekerlekler: bazısı eksik, takoz üstünde
  let miss=0;for(const s of[-1,1])for(const e of[-1,1]){const gone=!burnt&&miss<2&&rn()<.16;if(gone){miss++;D.push([bxg(.3,.3,.3),mx(s*.78,.15,e*1.5),[.17,.16,.15]],[cyX(.16,.1,10),mx(s*.84,.47,e*1.5),[.1,.07,.05]]);continue;}
    if(!burnt)D.push([cyX(.47,.34,16),mx(s*.87,.47,e*1.5),[.012,.012,.012],1]);A.push([cyX(burnt?.3:.26,.36,10),mx(s*.87,burnt?.3:.47,e*1.5),chr]);}
  // donanım
  const f=rn();if(f<.3)A.push([bxg(.46,.3,.66),mx(0,1.29,-1.4),chr],[bxg(.6,.24,.5),mx(0,1.54,-1.42),chr],[cyX(.08,.56),mx(0,1.26,-1.79),chr],[cyX(.06,.5),mx(0,1.4,-1.76),chr]);
  else if(f<.55){A.push([bxg(.6,.1,.8),mx(0,1.22,-1.5),pc]);D.push([bxg(.5,.06,.02),mx(0,1.225,-1.905),dark,1]);}
  else if(f<.72){A.push([bxg(1.6,.03,1.25),mx(0,1.19+.6*Math.sin(.95),zc-.62*Math.cos(.95),.95),pc]);D.push([bxg(1.45,.02,1.2),mx(0,1.2,zc-.72),dark,1],[bxg(.6,.2,.6),mx(0,1.22,zc-.75),[.1,.09,.08]]);}
  const g2=rn();if(f>=.55&&f<.72){}else if(g2<.3){const sc=rn()<.5?[.6,.58,.5]:[.02,.02,.02];for(const u of[-.17,.17]){A.push(plate(.2,-2.2,1.156,zc,1.196,sc,u));if(style<4)A.push([bxg(.2,.014,zr0-zf1-.04),mx(u,H+.055,(zf1+zr0)/2),sc]);if(zr1<1.6)A.push([bxg(.2,.014,2.2-zr1-.1),mx(u,1.197,(zr1+2.2)/2+.05),sc]);}}
  else if(g2<.55)A.push(plate(1.6,-2.2,1.156,zc-.04,1.196,oc));
  if(rn()<.4){const s=rn()<.5?-1:1;A.push([bxg(.02,.46,1.05),mx(s*.925,.9,(zc+.9)/2+.2),oc]);}
  if(style<2&&rn()<.4)A.push([bxg(.05,.24,.05),mx(-.6,1.3,2.2),pc],[bxg(.05,.24,.05),mx(.6,1.3,2.2),pc],[bxg(1.74,.03,.3),mx(0,1.43,2.22,.1),pc]);
  if((style===1||style===3)&&rn()<.55){for(const u of[zf1+.25,zr0-.25])A.push([bxg(1.5,.03,.04),mx(0,H+.1,u),dark]);D.push([bxg(.75,.28,.9),mx(.15,H+.26,(zf1+zr0)/2,0,.12),rn()<.5?wood:[.12,.16,.13]]);if(rn()<.5)D.push([cyX(.47,.3,14),mx(-.4,H+.27,(zf1+zr0)/2+.2,0,0,1.5708),[.012,.012,.012],1]);}
  if(rn()<.3)for(const s of[-1,1])A.push([cyZ(.05,1.7),mx(s*.95,.58,.1),chr]);
  if(rn()<.28)A.push([bxg(1.5,.06,.06),mx(0,1,-2.64),dark],[bxg(1.5,.06,.06),mx(0,.74,-2.64),dark],[bxg(.06,.5,.06),mx(-.5,.86,-2.64),dark],[bxg(.06,.5,.06),mx(.5,.86,-2.64),dark]);
  const g=new THREE.Group();for(const[L,m,r]of[[A,wrkM,rust],[D,wrkD,rust*.5]]){const o=new THREE.Mesh(wgeo(L,r,i*3.7),m);o.castShadow=o.receiveShadow=true;g.add(o);}
  g.position.set(x,-t*.8,z);g.rotation.set((rn()-.5)*.03,(v?0:1.5708)+(rn()<.5?Math.PI:0)+(rn()-.5)*.1,(rn()-.5)*.04+(miss?.03:0));g.scale.setScalar(.86);scene.add(g);g.updateMatrixWorld(true);g.traverse(o=>o.matrixAutoUpdate=false);return g;}
WRK.forEach((w,i)=>mkWreck(i,w[0],w[1],w[2],w[3]));
