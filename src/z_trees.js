/* ---------- Ağaçlar: gövde ve dallar Blender'da büyütüldü, yapraklar kart olarak dizilir ---------- */
const TD=/*@@TREES@@*/;
const b64=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer);};
const TW={value:0};
const barkT2=mk(256,512,(g,w,h)=>{g.fillStyle='#3b332b';g.fillRect(0,0,w,h);
  const wav=(x0,A,k,ph,B,k2,p2)=>y=>x0+A*Math.sin(6.2832*k*y/h+ph)+B*Math.sin(6.2832*k2*y/h+p2);
  for(let i=0;i<90;i++){const f=wav(R()*w,rr(3,11),1+(R()*2|0),R()*6.3,rr(1,4),3+(R()*4|0),R()*6.3),dk=R()<.62;g.strokeStyle=dk?`rgba(${12+R()*14|0},${10+R()*10|0},${8+R()*8|0},${rr(.35,.8)})`:`rgba(${96+R()*40|0},${84+R()*34|0},${68+R()*26|0},${rr(.12,.3)})`;g.lineWidth=dk?rr(1.5,6):rr(2,7);
    const y0=R()*h,len=rr(.25,1)*h;for(const o of[-h,0,h]){g.beginPath();for(let y=y0;y<y0+len;y+=6){const yy=y+o;y===y0?g.moveTo(f(y),yy):g.lineTo(f(y),yy);}g.stroke();}}
  for(let i=0;i<260;i++){g.fillStyle=`rgba(${8+R()*10|0},${7+R()*8|0},6,${rr(.3,.7)})`;g.fillRect(R()*w,R()*h,rr(4,22),rr(1,2.4));}
  blot(g,w,h,26,'70,88,46',10,36,.16);blot(g,w,h,40,'150,150,128',3,10,.1);});
const barkM2=new THREE.MeshStandardMaterial({map:barkT2,bumpMap:barkT2,bumpScale:.035,roughness:.95});
const leafT2=mk(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#2a2118';g.lineWidth=2.5;for(let i=0;i<7;i++){const a=R()*6.3;g.beginPath();g.moveTo(128,128);g.quadraticCurveTo(128+Math.cos(a+.4)*50,128+Math.sin(a+.4)*50,128+Math.cos(a)*104,128+Math.sin(a)*104);g.stroke();}
  for(let i=0;i<150;i++){const a=R()*6.3,d=Math.pow(R(),.62)*100,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,l=rr(15,27),wd=l*rr(.38,.55),r=a+rr(-1.1,1.1),li=rr(13,30)*(1-d/260);
    g.save();g.translate(x,y);g.rotate(r);g.fillStyle=`hsl(${rr(84,128)},${rr(26,44)}%,${li}%)`;g.beginPath();g.moveTo(-l/2,0);g.quadraticCurveTo(0,-wd,l/2,0);g.quadraticCurveTo(0,wd,-l/2,0);g.fill();g.strokeStyle=`hsla(${rr(80,110)},30%,${li+12}%,.5)`;g.lineWidth=.8;g.beginPath();g.moveTo(-l/2,0);g.lineTo(l/2,0);g.stroke();g.restore();}},{clamp:1});
const needT=mk(256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.lineCap='round';
  // üst yarı: yatay dal, iki yana iğneler; uca doğru daralır
  g.strokeStyle='#2c231a';g.lineWidth=3;g.beginPath();g.moveTo(0,64);g.lineTo(240,64);g.stroke();
  for(let i=0;i<620;i++){const x=R()*244,k=1-x/262,sd=R()<.5?-1:1,l=rr(18,58)*k+5,a=rr(.55,1.25);g.strokeStyle=`hsla(${rr(100,150)},${rr(22,38)}%,${rr(9,22)}%,${rr(.75,1)})`;g.lineWidth=rr(1,2.1);g.beginPath();g.moveTo(x,64);g.lineTo(x+Math.cos(a)*l*.7,64+sd*Math.sin(a)*l);g.stroke();}
  // alt yarı: daldan aşağı sarkan iğneler
  for(let i=0;i<520;i++){const x=6+R()*236,k=1-Math.abs(x-110)/190,l=rr(22,112)*k;g.strokeStyle=`hsla(${rr(100,150)},${rr(20,36)}%,${rr(7,19)}%,${rr(.75,1)})`;g.lineWidth=rr(1,2.2);g.beginPath();g.moveTo(x,130);g.lineTo(x+rr(-9,9),130+l);g.stroke();}},{clamp:1});
function leafMat(tex,col){const m=new THREE.MeshStandardMaterial({map:tex,alphaTest:.3,side:THREE.DoubleSide,roughness:.9,color:col});
  m.onBeforeCompile=s=>{s.uniforms.uT=TW;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat tw=uT*1.5+instanceMatrix[3].x*.7+instanceMatrix[3].z*.9+position.y*1.1;float ta=smoothstep(1.2,6.,position.y);transformed.x+=(sin(tw)*.05+sin(tw*2.7+position.z*2.)*.018)*ta;transformed.z+=cos(tw*.8+position.x)*.04*ta;\n#endif');
    s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',THREE.ShaderChunk.normal_fragment_begin.replace(/normal = normal \* \( float\( gl_FrontFacing \) \* 2\.0 - 1\.0 \);/,'').replace(/normal = normal \* faceDirection;/,''));};
  m.dm=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:tex,alphaTest:.3});return m;}
const leafM2=leafMat(leafT2,0xb8c4a8),needM=leafMat(needT,0x56664f);
const TG={};for(const k in TD){const d=TD[k],p=b64(d.p,Int16Array),n=b64(d.n,Int8Array),u=b64(d.u,Int16Array),g=new THREE.BufferGeometry(),P=new Float32Array(p.length),N=new Float32Array(n.length),Uv=new Float32Array(u.length);
  for(let i=0;i<p.length;i++)P[i]=p[i]*d.s;for(let i=0;i<n.length;i++)N[i]=n[i]/127;for(let i=0;i<u.length;i++)Uv[i]=u[i]/1024;
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(Uv,2));g.setIndex(new THREE.BufferAttribute(b64(d.i,Uint16Array),1));
  const c=b64(d.c,Int16Array),nc=c.length/10;let lg=null;if(nc){const lp=[],ln=[],lu=[],li=[],cc=d.cc,pin=k==='pine';
    for(let i=0;i<nc;i++){const o=i*10,C=[c[o]*d.cs,c[o+1]*d.cs,c[o+2]*d.cs],A=[c[o+3]*d.cs,c[o+4]*d.cs,c[o+5]*d.cs],B=[c[o+6]*d.cs,c[o+7]*d.cs,c[o+8]*d.cs],kd=c[o+9];
      let nx=C[0]-cc[0],ny=pin?0:C[1]-cc[1],nz=C[2]-cc[2],l=Math.hypot(nx,ny,nz)||1;nx=nx/l*(pin?.6:.8);ny=ny/l*.8+(pin?.75:.45);nz=nz/l*(pin?.6:.8);l=Math.hypot(nx,ny,nz);nx/=l;ny/=l;nz/=l;
      const b=lp.length/3,uvs=kd===0?[0,0,1,0,1,1,0,1]:kd===1?[0,.5,1,.5,1,1,0,1]:kd===2?[0,0,1,0,1,.5,0,.5]:[.1,1,.1,.5,.95,.5,.95,1];
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,e],j)=>{lp.push(C[0]+A[0]*a+B[0]*e,C[1]+A[1]*a+B[1]*e,C[2]+A[2]*a+B[2]*e);ln.push(nx,ny,nz);lu.push(uvs[j*2],uvs[j*2+1]);});li.push(b,b+1,b+2,b,b+2,b+3);}
    lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));lg.setAttribute('normal',new THREE.Float32BufferAttribute(ln,3));lg.setAttribute('uv',new THREE.Float32BufferAttribute(lu,2));lg.setIndex(li);}
  TG[k]={g,lg,lm:k==='pine'?needM:leafM2,sc:k==='pine'?.82:.8};}
{const share=(g,c,r)=>{const q=new THREE.BufferGeometry();for(const a in g.attributes)q.setAttribute(a,g.attributes[a]);q.setIndex(g.index);q.boundingSphere=new THREE.Sphere(c,r);return q;},CS=40,cells={};
  for(const t of TREES){const key=t.k+'|'+(t.x/CS|0)+'|'+(t.z/CS|0);(cells[key]=cells[key]||[]).push(t);}
  const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),ee=new THREE.Euler(),touchSkip=isTouch;
  for(const key in cells){const L=cells[key],G0=TG[L[0].k];let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const t of L){x0=Math.min(x0,t.x);x1=Math.max(x1,t.x);z0=Math.min(z0,t.z);z1=Math.max(z1,t.z);}
    const c=new V3((x0+x1)/2,6,(z0+z1)/2),r=Math.hypot(x1-x0,z1-z0)/2+15;
    const mkI=(g,m,sh)=>{const o=new THREE.InstancedMesh(share(g,c,r),m,L.length);L.forEach((t,i)=>{qq.setFromEuler(ee.set(t.lx||0,t.ry,t.lz||0));const s=t.s*G0.sc;o.setMatrixAt(i,m4.compose(new V3(t.x,0,t.z),qq,new V3(s*(t.w||1),s,s*(t.w||1))));});o.castShadow=sh;o.receiveShadow=true;if(m.dm)o.customDepthMaterial=m.dm;scene.add(o);return o;};
    mkI(G0.g,barkM2,true);if(G0.lg)mkI(G0.lg,G0.lm,!touchSkip);}}
