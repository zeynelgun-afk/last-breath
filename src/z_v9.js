/* ---------- Nişan alma, dürbün, bakış açısı ---------- */
const EYE=new V3(),VW={tp:false,k:0,d:1};try{VW.tp=localStorage.getItem('lb-view')==='3';}catch(e){}
function viewT(){if(mode!=='play')return;VW.tp=!VW.tp;try{localStorage.setItem('lb-view',VW.tp?'3':'1');}catch(e){}say(VW.tp?'Üçüncü şahıs bakışı.':'Birinci şahıs bakışı.',1.5);}
const scopeEl=document.createElement('div');scopeEl.style.cssText='position:absolute;inset:0;opacity:0;background:radial-gradient(circle at 50% 50%,rgba(60,90,110,.06) 0,rgba(0,0,0,0) 30vh,rgba(0,0,0,.4) 36.5vh,#000 38vh)';
scopeEl.innerHTML='<svg viewBox="-50 -50 100 100" style="position:absolute;left:50%;top:50%;width:100vh;height:100vh;transform:translate(-50%,-50%)"><g stroke="#050505" fill="none"><path d="M-38 0H-12M12 0H38M0 12V38" stroke-width=".9"/><path d="M-12 0H-1.2M1.2 0H12M0 -38V-1.2M0 1.2V12" stroke-width=".16"/>'+[-9,-6,-3,3,6,9].map(v=>`<path d="M${v} -.7V.7M-.7 ${v}H.7" stroke-width=".14"/>`).join('')+'</g><circle r=".24" fill="#d2301f"/><circle r="38" fill="none" stroke="#000" stroke-width="1.4"/></svg>';
$('hud').insertBefore(scopeEl,$('hud').firstChild);
const hmEl=document.createElement('div');hmEl.style.cssText='position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px;opacity:0';hmEl.innerHTML='<svg viewBox="-12 -12 24 24"><path d="M-10-10L-4.5-4.5M10-10L4.5-4.5M-10 10L-4.5 4.5M10 10L4.5 4.5" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>';$('hud').appendChild(hmEl);
function hitMark(kill){hmEl.style.transition='none';hmEl.style.color=kill?'#ff4a32':'#e8e2cf';hmEl.style.opacity=1;void hmEl.offsetWidth;hmEl.style.transition='opacity .4s';hmEl.style.opacity=0;}
function view(dt){EYE.copy(cam.position);const gm=GM[P.cur],can=K.M2&&P.out&&P.gun&&!P.car&&!P.cl&&!G.sk&&G.dr>.8&&!noteOpen&&mode==='play';
  G.fa=Math.max(0,(G.fa||0)-dt);G.ads=cl((G.ads||0)+(can?dt:-dt)*5.5,0,1);const a=G.ads*G.ads*(3-2*G.ads),zf=lerp(1,gm.zoom,a);G.az=1/zf;G.sc=gm.scope&&a>.9?cl((a-.9)*12,0,1):0;
  const f=2*Math.atan(Math.tan(baseFov()*.0087266)/zf)*57.29578;if(Math.abs(cam.fov-f)>.01){cam.fov=f;cam.updateProjectionMatrix();}
  if(G.sc!==G.scv){G.scv=G.sc;scopeEl.style.opacity=G.sc;$('dot').style.opacity=G.sc>0?0:1;}
  if(a>.5&&!P.car){const k=(a-.5)*2*(P.crouch?.55:1)*(1+(P.mv||0)*2.5);cam.rotation.x+=Math.sin(T*1.13)*.0028*k+Math.sin(T*2.9)*.0008*k;cam.rotation.y+=Math.cos(T*.83)*.0024*k;}}

/* ---------- Efektler: kan, kıvılcım, toz, duman, kovan, mermi izi, yağmur ---------- */
const FXN=isTouch?260:640,FXH={value:600};
function fxPool(add){const g=new THREE.BufferGeometry(),p=new Float32Array(FXN*3),c=new Float32Array(FXN*4),s=new Float32Array(FXN);
  g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('col',new THREE.BufferAttribute(c,4));g.setAttribute('sz',new THREE.BufferAttribute(s,1));
  const m=new THREE.ShaderMaterial({uniforms:{h:FXH},transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
    vertexShader:'attribute vec4 col;attribute float sz;uniform float h;varying vec4 c;varying float f;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=min(sz*h/max(.08,-mv.z),240.);c=col;f=exp(-.00109*mv.z*mv.z);}',
    fragmentShader:'varying vec4 c;varying float f;void main(){vec2 d=gl_PointCoord-.5;float r=1.-dot(d,d)*4.;if(r<=0.)discard;'+(add?'gl_FragColor=vec4(c.rgb*c.a*r*r*f,1.);':'gl_FragColor=vec4(mix(vec3(.024,.035,.05),c.rgb,f),c.a*r*sqrt(r));')+'}'});
  const o=new THREE.Points(g,m);o.frustumCulled=false;o.renderOrder=5;scene.add(o);return{o,p,c,s,L:[],i:0};}
const FA=fxPool(true),FB=fxPool(false);
function emit(F,x,y,z,vx,vy,vz,life,s0,s1,r,g,b,a,gv=0,dg=0){const q=F.L[F.i]||(F.L[F.i]={});F.i=(F.i+1)%FXN;q.x=x;q.y=y;q.z=z;q.vx=vx;q.vy=vy;q.vz=vz;q.t=0;q.l=life;q.s0=s0;q.s1=s1;q.r=r;q.g=g;q.b=b;q.a=a;q.gv=gv;q.dg=dg;}
function fxUpd(F,dt){let n=0;const p=F.p,c=F.c,s=F.s;for(const q of F.L){if(q.t>=q.l)continue;q.t+=dt;if(q.t>=q.l)continue;const d=Math.exp(-q.dg*dt);q.vx*=d;q.vz*=d;q.vy=q.vy*d-q.gv*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;
    if(q.y<.02&&q.gv>0){q.y=.02;q.vx=q.vy=q.vz=0;q.gv=0;q.t=Math.max(q.t,q.l-.3);}const k=q.t/q.l;
    p[n*3]=q.x;p[n*3+1]=q.y;p[n*3+2]=q.z;c[n*4]=q.r;c[n*4+1]=q.g;c[n*4+2]=q.b;c[n*4+3]=q.a*(k<.06?k*16.6:1)*(1-k*k);s[n]=lerp(q.s0,q.s1,k);n++;}
  const g=F.o.geometry;g.setDrawRange(0,n);g.attributes.position.needsUpdate=g.attributes.col.needsUpdate=g.attributes.sz.needsUpdate=true;}
function fxClear(){for(const F of[FA,FB])for(const q of F.L)q.t=q.l;for(const s of SHL){s.t=0;s.o.visible=false;}for(const l of TRC)l.visible=false;for(const m of HOL)if(m)m.visible=false;}
function fxBlood(x,y,z,dx,dz,n=12){for(let i=0;i<n;i++)emit(FB,x+rr(-.08,.08),y+rr(-.1,.1),z+rr(-.08,.08),dx*rr(.5,3.2)+rr(-1.1,1.1),rr(-.3,2.8),dz*rr(.5,3.2)+rr(-1.1,1.1),rr(.5,.95),rr(.035,.065),.02,rr(.2,.34),.01,.012,.95,9.5,.6);
  for(let i=0;i<3;i++)emit(FB,x,y,z,dx*rr(.3,1.2)+rr(-.3,.3),rr(0,.5),dz*rr(.3,1.2)+rr(-.3,.3),rr(.25,.45),.1,rr(.25,.4),.2,.012,.014,.3,0,3);}
const holeT=mk(32,32,g=>{g.clearRect(0,0,32,32);const q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.28,'rgba(6,6,6,.95)');q.addColorStop(.55,'rgba(26,24,22,.5)');q.addColorStop(1,'rgba(36,34,30,0)');g.fillStyle=q;g.fillRect(0,0,32,32);},{clamp:1});
const HOL=[],holG=new THREE.PlaneGeometry(.12,.12),holM=new THREE.MeshBasicMaterial({map:holeT,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});let holi=0;
function fxImpact(x,y,z,nx,ny,nz){for(let i=0;i<7;i++)emit(FA,x,y,z,nx*rr(1,4.5)+rr(-2,2),ny*rr(1,4.5)+rr(-1,2.4),nz*rr(1,4.5)+rr(-2,2),rr(.12,.34),rr(.035,.055),.008,1,rr(.6,.85),.3,1,7,1.5);
  for(let i=0;i<4;i++)emit(FB,x,y,z,nx*rr(.3,1)+rr(-.25,.25),ny*rr(.3,1)+rr(0,.4),nz*rr(.3,1)+rr(-.25,.25),rr(.5,1),.05,rr(.2,.36),.2,.19,.18,.13,0,2.6);
  let m=HOL[holi%24];if(!m){m=HOL[holi%24]=new THREE.Mesh(holG,holM);scene.add(m);}holi++;m.position.set(x+nx*.006,y+ny*.006,z+nz*.006);m.lookAt(x+nx,y+ny,z+nz);m.visible=true;}
function fxGlass(p){for(let i=0;i<14;i++)emit(FB,p.x,Math.max(.05,p.y),p.z,rr(-2.4,2.4),rr(.4,3),rr(-2.4,2.4),rr(.4,.8),rr(.03,.05),.015,.5,.72,.6,.8,10,.5);for(let i=0;i<5;i++)emit(FA,p.x,Math.max(.05,p.y),p.z,rr(-2,2),rr(.5,2.5),rr(-2,2),rr(.15,.3),.04,.01,.7,1,.85,.9,8,1);}
function fxDust(x,z,n,k){for(let i=0;i<n;i++)emit(FB,x+rr(-.15,.15),.06,z+rr(-.15,.15),rr(-.4,.4),rr(.1,.4),rr(-.4,.4),rr(.5,.9),.08,rr(.22,.38),.18,.17,.16,.07*k,0,2.2);}
const TRC=[0,1,2,3,4,5].map(()=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(6),3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xffd9a0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));l.frustumCulled=false;l.visible=false;scene.add(l);return l;});let tri=0;
function tracer(a,b){const l=TRC[tri++%6],p=l.geometry.attributes.position;p.setXYZ(0,a.x,a.y,a.z);p.setXYZ(1,b.x,b.y,b.z);p.needsUpdate=true;l.material.opacity=.75;l.visible=true;}
const SHL=[0,1,2,3,4,5,6,7].map(()=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(.0048,.0048,.02,6),brass);o.visible=false;scene.add(o);return{o,t:0,v:new V3(),b:0};});let shi=0;
function shell(p,rt0,up0,big){const s=SHL[shi++%8];s.o.position.copy(p);s.v.copy(rt0).multiplyScalar(rr(1.3,2.1)).addScaledVector(up0,rr(1.4,2.2));s.v.x+=rr(-.3,.3);s.v.z+=rr(-.3,.3);s.t=3;s.b=0;s.o.visible=true;s.o.scale.setScalar(big?1.9:1);s.o.material=big?M.red:brass;s.o.rotation.set(R()*6,R()*6,R()*6);}
// mermi dünyada neye çarpıyor: zemin ve kutular
function rayW(o,v,max){let bt=max,nx=0,ny=1,nz=0,hit=false;if(v.y<-1e-5){const t=-(o.y-.005)/v.y;if(t>0&&t<bt){bt=t;hit=true;}}
  for(const s of solids){if(s.h<.25||s.nc)continue;let t0=0,t1=bt,ax=-1,ok=true;
    for(let i=0;i<3;i++){const p=i===0?o.x:i===1?o.y:o.z,d=i===0?v.x:i===1?v.y:v.z,lo=i===0?s.x0:i===1?-1:s.z0,hi=i===0?s.x1:i===1?s.h:s.z1;
      if(Math.abs(d)<1e-7){if(p<lo||p>hi){ok=false;break;}continue;}let ta=(lo-p)/d,tb=(hi-p)/d;if(ta>tb){const q=ta;ta=tb;tb=q;}if(ta>t0){t0=ta;ax=i;}if(tb<t1)t1=tb;if(t0>t1){ok=false;break;}}
    if(ok&&ax>=0&&t0>0&&t0<bt){bt=t0;hit=true;nx=ny=nz=0;if(ax===0)nx=v.x>0?-1:1;else if(ax===1)ny=v.y>0?-1:1;else nz=v.z>0?-1:1;}}
  return hit?{t:bt,nx,ny,nz}:null;}
const FXM=new V3(),_e1=new V3(),_mz=new V3(),_mr=new V3(),_mu=new V3(),_mf=new V3();
function muzzle(){const gm=GM[P.cur];if(VW.k>.5&&PLR.r.g.visible){PLR.r.g.updateMatrixWorld(true);return PLR.hg[P.cur].localToWorld(_mz.set(0,gm.my,gm.mz));}cam.updateMatrixWorld(true);return gun.localToWorld(_mz.set(0,gm.my,gm.mz));}
function fxFire(){const m=muzzle();FXM.copy(m);cam.getWorldDirection(_mf);_mr.setFromMatrixColumn(cam.matrixWorld,0);_mu.setFromMatrixColumn(cam.matrixWorld,1);
  for(let i=0;i<3;i++)emit(FB,m.x+_mf.x*(.05+i*.08),m.y+_mf.y*(.05+i*.08),m.z+_mf.z*(.05+i*.08),_mf.x*rr(.4,1.6)+rr(-.2,.2),_mf.y*rr(.4,1.6)+rr(.1,.45),_mf.z*rr(.4,1.6)+rr(-.2,.2),rr(.45,.9),.03,rr(.12,.2),.2,.2,.21,.07,-.25,2.6);
  for(let i=0;i<5;i++)emit(FA,m.x,m.y,m.z,_mf.x*rr(3,9)+rr(-1.5,1.5),_mf.y*rr(3,9)+rr(-1.5,1.5),_mf.z*rr(3,9)+rr(-1.5,1.5),rr(.07,.16),.035,.008,1,.8,.4,1,0,4);
  if(P.cur==='shot')G.shq=.42;else if(G.sc<1||VW.tp)shell(_e1.copy(m).addScaledVector(_mf,-.11).addScaledVector(_mu,.012),_mr,_mu);}
function fxShot(o,v,tz,q,first){const W=GUNS[P.cur],w=rayW(o,v,W.rng),e=_e1;if(q&&(!w||tz<w.t+.4)){e.copy(o).addScaledVector(v,tz);fxBlood(e.x,e.y,e.z,v.x,v.z,W.pel?5:12);}else if(w){e.copy(o).addScaledVector(v,w.t);fxImpact(e.x,e.y,e.z,w.nx,w.ny,w.nz);}else e.copy(o).addScaledVector(v,W.rng);
  if(first||R()<.35)tracer(FXM,e);}
const RNN=isTouch?300:950,RN=(()=>{const p=new Float32Array(RNN*6),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));const o=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x9db0c4,transparent:true,opacity:.17,depthWrite:false}));o.frustumCulled=false;scene.add(o);const d=[];for(let i=0;i<RNN;i++)d.push({x:R()*26,y:R()*11,z:R()*26,v:rr(15,21)});return{o,p,d};})();
function rain(dt){const c=cam.position,p=RN.p,on=SET.q!=='low';RN.o.visible=on;if(!on)return;const nr=INT.some(r=>c.x>r[0]-14&&c.x<r[2]+14&&c.z>r[1]-14&&c.z<r[3]+14);
  for(let i=0;i<RNN;i++){const d=RN.d[i];d.y-=d.v*dt;if(d.y<0){d.y+=11;d.x=R()*26;d.z=R()*26;}
    const x=c.x+((d.x-c.x)%26+39)%26-13,z=c.z+((d.z-c.z)%26+39)%26-13,y=nr&&inside(x,z)?-60:d.y,k=i*6;p[k]=x;p[k+1]=y;p[k+2]=z;p[k+3]=x+.03;p[k+4]=y+.42;p[k+5]=z+.012;}
  RN.o.geometry.attributes.position.needsUpdate=true;
  for(let i=0;i<2;i++){const x=c.x+rr(-7,7),z=c.z+rr(-7,7);if(!(nr&&inside(x,z)))emit(FB,x,.03,z,0,.5,0,.16,.04,.13,.5,.56,.62,.22,0,0);}}
function rainSnd(){if(!A.on||SET.q==='low')return;if(!A.rn){const c=A.c,b=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=c.createBufferSource();s.buffer=b;s.loop=true;const f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=4000;const g=c.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(A.m);s.start();A.rn=g;A.rf=f;}
  const ins=inside(P.x,P.z)&&!P.car,t=A.c.currentTime;A.rn.gain.setTargetAtTime(ins?.022:.05,t,.4);A.rf.frequency.setTargetAtTime(ins?650:5200,t,.4);}
function fx(dt){fxUpd(FA,dt);fxUpd(FB,dt);rain(dt);rainSnd();
  for(const l of TRC)if(l.visible){l.material.opacity-=dt*9;if(l.material.opacity<=0)l.visible=false;}
  for(const s of SHL)if(s.t>0){s.t-=dt;const p=s.o.position;if(s.b<2){s.v.y-=12*dt;p.addScaledVector(s.v,dt);s.o.rotation.x+=dt*14;s.o.rotation.z+=dt*9;if(p.y<.012){p.y=.012;s.b++;if(s.b===1){s.v.y*=-.32;s.v.x*=.4;s.v.z*=.4;tn({ty:'triangle',f:5600,f2:4100,d:.07,g:.035,p:[p.x,.1,p.z]});}else{s.o.rotation.x=1.5708;}}}if(s.t<=0)s.o.visible=false;}
  if(G.shq>0){G.shq-=dt;if(G.shq<=0){const m=muzzle();cam.getWorldDirection(_mf);_mr.setFromMatrixColumn(cam.matrixWorld,0);_mu.setFromMatrixColumn(cam.matrixWorld,1);shell(_e1.copy(m).addScaledVector(_mf,-.62),_mr,_mu,1);}}
  for(const s of SRC)if(s.t===1&&s.d<30&&R()<dt*7)emit(FA,s.x+rr(-.18,.18),s.y+rr(0,.3),s.z+rr(-.18,.18),rr(-.25,.25),rr(.6,1.7),rr(-.25,.25),rr(1,2.3),rr(.03,.05),.01,1,rr(.4,.6),.12,.9,-.35,.4);}

/* ---------- Üçüncü şahıs: oyuncunun gövdesi ve omuz üstü kamera ---------- */
const PLR={r:rig(variant({sh:[.15,.2,.17],pa:[.09,.095,.11],sk:[.6,.44,.35],ha:[.07,.05,.035],long:1})),o:{x:0,z:0,a:0,sp:0,ph:0,cr:0,seed:2},hg:{},hm:{},ax:[[0,.1,0],[0,.1,0]]};
// Oyuncunun saçı: siyah, katman katman, geriye taranmış sivri tutamlar (her tutam yassı, ucu dışa kıvrık bir koni)
{const hairM=new THREE.MeshStandardMaterial({color:0x030304,roughness:.4,metalness:0,envMap:envM,envMapIntensity:.3,flatShading:true}),L=[],C=new V3(0,.15,-.02),RR=.094;let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647,
    lock=(az,el,sw,len,rad,fl=.16)=>{const n=new V3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)),Y=new V3(...sw).addScaledVector(n,sw[3]).normalize(),Z=n.clone().addScaledVector(Y,-n.dot(Y));if(Z.lengthSq()<1e-4)Z.set(0,1,0).addScaledVector(Y,-Y.y);Z.normalize();const X=new V3().crossVectors(Y,Z),
        g=new THREE.ConeGeometry(rad,len,5,5),p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/len+.5;p.setXYZ(i,p.getX(i)*(1+.25*Math.sin(t*3.1)),t*len,p.getZ(i)*.34+fl*len*t*t);}
      L.push([g,new THREE.Matrix4().makeBasis(X,Y,Z).setPosition(C.x+n.x*RR*.8,C.y+n.y*RR*.8,C.z+n.z*RR*.8)]);};
  L.push([new THREE.SphereGeometry(.1,14,10),mx(C.x,C.y,C.z,0,0,0,.95,1,1.08)]);
  for(let k=0;k<2;k++)for(let i=0;i<9;i++){const az=Math.PI+(i-4)*.6+(rn()-.5)*.25+k*.3;lock(az,.75+k*.4+rn()*.2,[Math.sin(az)*.3,.42-k*.1,-1,.22],.17+rn()*.06,.058+rn()*.012);}   // tepe: geriye, hafif yukarı
  for(let k=0;k<3;k++)for(let i=0;i<10;i++){const az=Math.PI+(i-4.5)*.4+(rn()-.5)*.15;lock(az,.5-k*.3+rn()*.1,[Math.sin(az)*.45,.1-k*.22,-1,.3],.15+rn()*.05,.052+rn()*.01);}        // yanlar ve arka
  for(let i=0;i<8;i++){const az=Math.PI+(i-3.5)*.3;lock(az,-.35+rn()*.1,[Math.sin(az)*.3,-1,-.45,.25],.11+rn()*.04,.042,.12);}                              // ense: aşağı
  for(let i=0;i<7;i++){const az=(i-3)*.32+(rn()-.5)*.1;lock(az,.62+rn()*.15,[Math.sin(az)*.6+.25,-.5,.7,.8],i===2?.15:.1+rn()*.03,.046,.22);}                    // perçem: öne ve yana
  const hm=new THREE.Mesh(mrg(L),hairM);hm.castShadow=true;PLR.r.nk.add(hm);PLR.hair=hm;}
{const r=PLR.r,pm=new THREE.MeshStandardMaterial({color:0x0a0907,roughness:1}),pk=new THREE.Mesh(mrg([[new THREE.BoxGeometry(.25,.3,.12),mx(0,.35,-.16)],[new THREE.BoxGeometry(.22,.07,.1),mx(0,.52,-.15,.5)],[new THREE.BoxGeometry(.18,.12,.045),mx(0,.27,-.24)],[new THREE.BoxGeometry(.045,.42,.02),mx(-.1,.36,.11,.12)],[new THREE.BoxGeometry(.045,.42,.02),mx(.1,.36,.11,.12)]]),pm);pk.castShadow=true;r.sp.add(pk);
  const hb=PLR.hb=new THREE.Group();hb.matrixAutoUpdate=false;hb.matrix.makeBasis(new V3(-1,0,0),new V3(0,0,1),new V3(0,1,0)).setPosition(0,-.358,.08);r.arm[0].el.add(hb);
  const held=k=>{const o=new THREE.Group();for(const c of GM[k].children)if(c.isMesh)o.add(c.clone());if(GM[k].sl)for(const c of GM[k].sl.children)o.add(c.clone());if(GM[k].pump)o.add(GM[k].pump.children[0].clone());o.traverse(c=>{c.castShadow=true;});o.visible=false;return o;};
  hb.add(PLR.hg.pist=held('pist'));const lg=PLR.lg=new THREE.Group();r.sp.add(lg);for(const k of['shot','rif']){const g=PLR.hg[k]=held(k);g.rotation.y=Math.PI;lg.add(g);}
  for(const k in WG){const m=PLR.hm[k]=WG[k].clone();m.visible=false;m.position.set(0,-.06,.05);m.traverse(c=>{c.castShadow=true;});hb.add(m);}
  const tf=PLR.tf=new THREE.Group(),b=new THREE.Mesh(mrg([[new THREE.CylinderGeometry(.02,.02,.17,12),mx(0,-.06,-.03,1.5708)],[new THREE.CylinderGeometry(.033,.022,.05,12),mx(0,-.06,-.135,1.5708)]]),new THREE.MeshStandardMaterial({color:0x2b2d2f,roughness:.35,metalness:.6}));
  PLR.gl=new THREE.Mesh(new THREE.CircleGeometry(.03,14),new THREE.MeshBasicMaterial({color:0xfff2d0,side:THREE.DoubleSide}));PLR.gl.position.set(0,-.06,-.161);tf.add(b,PLR.gl);hb.add(tf);}
function tpOff(){cam.position.copy(EYE);PLR.r.g.visible=false;near.position.set(.1,.1,-.1);G.tpd=0;VW.k=0;G.ads=0;G.sc=0;G.scv=0;scopeEl.style.opacity=0;$('dot').style.opacity=1;}
const _tr=new V3(),_tu=new V3(),_tf=new V3(),_tt=new V3();
function third(dt){const gm=GM[P.cur],on=VW.tp&&!(gm.scope&&P.out&&P.gun&&G.ads>.3);VW.k=cl(VW.k+(on?dt:-dt)*5,0,1);const k=VW.k*VW.k*(3-2*VW.k),g=PLR.r.g;
  if(k<=.001){g.visible=false;near.position.set(.1,.1,-.1);G.tpd=0;VW.d=1;return;}
  const c=P.car,car=!!c,moto=car&&c.k==='moto',a=G.ads||0,back=(car?(moto?4.2:6.4):lerp(2.45,1.3,a))*k,side=(car?0:lerp(.52,.46,a))*k,up=(car?(moto?1:1.7):lerp(.2,.1,a))*k;
  cam.updateMatrix();const e=cam.matrix.elements;_tr.set(e[0],e[1],e[2]);_tu.set(e[4],e[5],e[6]);_tf.set(-e[8],-e[9],-e[10]);
  _tt.copy(EYE).addScaledVector(_tr,side).addScaledVector(_tu,up).addScaledVector(_tf,-back);
  const dx=_tt.x-EYE.x,dy=_tt.y-EYE.y,dz=_tt.z-EYE.z,len=Math.hypot(dx,dy,dz)||1e-6;let t=1;
  if(dy<0&&_tt.y<.3)t=Math.min(t,(EYE.y-.3)/-dy);if(!car&&inside(EYE.x,EYE.z)&&_tt.y>HT-.14&&dy>0)t=Math.min(t,(HT-.14-EYE.y)/dy);
  for(const s of solids){if(s.h<.4||s.nc||car&&s===c.sol)continue;let t0=0,t1=t,ok=true;for(let i=0;i<2;i++){const p=i?EYE.z:EYE.x,d=i?dz:dx,lo=(i?s.z0:s.x0)-.18,hi=(i?s.z1:s.x1)+.18;if(Math.abs(d)<1e-7){if(p<lo||p>hi){ok=false;break;}continue;}let ta=(lo-p)/d,tb=(hi-p)/d;if(ta>tb){const q=ta;ta=tb;tb=q;}if(ta>t0)t0=ta;if(tb<t1)t1=tb;if(t0>t1){ok=false;break;}}
    if(ok&&t0<t&&EYE.y+dy*t0<s.h+.2)t=t0;}
  t=Math.max(0,t-.1/len);VW.d=t<VW.d?t:lerp(VW.d,t,1-Math.exp(-dt*5));cam.position.lerpVectors(EYE,_tt,VW.d);const bd=back*VW.d;G.tpd=bd;near.position.set(.1-side*VW.d,-.2-up*VW.d,-.6-bd);
  if(k>.5)hand.visible=gun.visible=mel.visible=clh.visible=false;
  const o=PLR.o,r=PLR.r;g.visible=(!car||moto)&&bd>.6;if(!g.visible)return;
  if(moto){o.x=c.x;o.z=c.z;o.a=c.a+Math.PI;o.sp=0;o.cr=.5;}else{o.x=P.x;o.z=P.z;o.a=P.yaw+Math.PI;o.sp=Math.hypot(P.vx,P.vz)*(P.air>.1?.35:1);o.cr=lerp(o.cr,P.crouch?.72:0,1-Math.exp(-dt*9));}
  hpose(r,o,dt,T);g.position.y+=moto?.3:P.y;
  const s=Math.sin(o.ph),m=Math.min(1,o.sp/1.1),pit=P.pit,aim=Math.max(a,cl((G.fa||0)*3,0,1)),gunOut=P.gun&&P.out&&G.dr>.3&&!car&&!P.cl,lng=gunOut&&P.cur!=='pist',melOut=!!P.mel&&P.mo&&G.md>.3&&!car&&!P.cl,L3=(u,v,w)=>[lerp(u[0],v[0],w),lerp(u[1],v[1],w),lerp(u[2],v[2],w)];
  let A0=[s*.5*m,-.1,-.12-.35*m],A1=[-s*.5*m,-.1,-.12-.35*m],tw=0;
  if(P.cl)A0=A1=[-2.9,.1,-.2];else if(moto)A0=A1=[-1.05,.15,-.35];else if(G.sk){const u=cl(G.sk.t/.5,0,1);A0=A1=[-1.35+u*.5,.35,-.4-u*.9];}
  else if(lng){A0=L3([-.3,.02,-1.3],[-.62-pit*.45,.05,-1.62],aim);A1=L3([-.7,.5,-.8],[-1.18-pit*.8,.55,-.5],aim);}
  else if(gunOut){A0=L3([-.5,.2,-1.05],[-1.5-pit*.92,.24,-.06],aim);A1=L3([-.56,.44,-1.1],[-1.43-pit*.92,.52,-.24],aim);}
  else if(melOut){const sw=G.sw>0?1-G.sw:0,u=sw<=0?0:sw<.26?sw/.26:1-(sw-.26)/.74,f=sw>0&&sw>=.26?(sw-.26)/.74:0;A0=[lerp(-1.05,-2.35,u)+f*1.3,.3,-1.25+f*.7];A1=[lerp(-1.0,-2.2,u)+f*1.25,.62,-1.3+f*.7];tw=sw>0?(sw<.26?-.5*u:-.5+1.3*f):0;}
  else if(P.light)A0=[-.82-pit*.6,.1,-.7];
  const kk=1-Math.exp(-dt*14);[A0,A1].forEach((A2,i)=>{const X=PLR.ax[i],q=r.arm[i];for(let j=0;j<3;j++)X[j]=lerp(X[j],A2[j],kk);q.sh.rotation.x=X[0];q.sh.rotation.z=-q.s*X[1];q.el.rotation.x=X[2];});
  r.nk.rotation.x+=-pit*.55;r.sp.rotation.x+=-pit*.2+(P.run?.14:0);r.sp.rotation.y+=tw;
  if(!car&&k>.5){const fx=-Math.sin(P.yaw),fz=-Math.cos(P.yaw);fl.position.set(EYE.x+fx*.42,EYE.y-.3,EYE.z+fz*.42);fl.target.position.copy(fl.position).addScaledVector(_tf,6);}
  for(const i in PLR.hg)PLR.hg[i].visible=gunOut&&P.cur===i;PLR.lg.rotation.x=lerp(.5,-pit*.85,aim);PLR.lg.position.set(-.13,lerp(.23,.38,aim),.2);
  for(const i in PLR.hm)PLR.hm[i].visible=melOut&&P.mel.k===i;PLR.tf.visible=!gunOut&&!melOut&&!P.cl&&!moto&&!G.sk;PLR.gl.material.color.setScalar(P.light?1.4:.06);}
if(isTouch){const b=(id,tx,r,bt,f)=>{const e=document.createElement('button');e.id=id;e.textContent=tx;e.style.cssText=`right:${r}px;bottom:${bt}px`;e.addEventListener('touchstart',ev=>{ev.preventDefault();f(e);},{passive:false});$('touch').appendChild(e);};
  b('tA','Nişan',300,152,e=>{K.M2=K.M2?0:1;e.style.background=K.M2?'rgba(217,212,195,.45)':'';});b('tV','Bakış',300,230,viewT);}
