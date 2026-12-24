/* ---------- İnsan gövdesi: zombiler ve hayatta kalanlar aynı iskeleti kullanır ---------- */
const fold=(a,f)=>(x,y,z)=>a*Math.sin(y*f+Math.sin(x*f*.7+z*f*.5)*2)*Math.sin(x*f*.45+z*f*.6+y*f*.2);
// Kıyafet bolluğu: kumaş gövdeye yapışmaz, omuzdan ve belden aşağı düz dökülür; yaka, kol ağzı ve paçada kumaşın bittiği yerde basamak oluşur
const stp=(a,b,v)=>{const t=cl((v-a)/(b-a),0,1);return t*t*(3-2*t);},
  LS={torso:(x,y,z)=>{if(y>.44&&z>.035&&Math.abs(x)<.018+(y-.44)*.5)return 0;const l=stp(.05,.072,y)*(1-stp(.505,.53,y))*(.013+.014*(1-stp(.12,.42,y)));return l+.008*(1-stp(.03,.06,y))+fold(.0042,44)(x,y,z)*(.7+l*45);},
    up:(x,y,z)=>stp(-.156,-.142,y)*(.012+.008*cl(-y/.14,0,1))+fold(.003,60)(x,y,z),upL:(x,y,z)=>.014+.004*cl(-y/.27,0,1)+fold(.0042,52)(x,y,z),
    foL:(x,y,z)=>stp(-.255,-.24,y)*.014+fold(.004,56)(x,y,z)*stp(-.255,-.24,y),foR:(x,y,z)=>stp(-.076,-.06,y)*.02,
    th:(x,y,z)=>.012+.008*cl(-y/.42,0,1)+fold(.0045,36)(x,y,z),sn:(x,y,z)=>{const l=stp(-.395,-.378,y);return l*(.016+.012*cl(-y/.38,0,1))+fold(.004,44)(x,y,z)*l;}};
const HB=(()=>{const fing=(n,sp)=>{const q=[];for(let i=0;i<n;i++){const x=(i-(n-1)/2)*sp;q.push([[x,-.335,.005],[x*1.25,-.4,.02],.0095,.007,.006]);}return q;},
  skull=[[[0,.105,0],[0,.15,-.005],.088,.094,.03,.93,1.08],[[0,.04,.03],[0,0,.04],.062,.046,.04],[[0,.085,.094],[0,.06,.11],.011,.015,.012],[[-.085,.09,0],[-.092,.105,-.004],.012,.02,.01,.5,1],[[.085,.09,0],[.092,.105,-.004],.012,.02,.01,.5,1],
    [[-.036,.128,.078],[-.012,.126,.088],.012,.012,.012],[[.036,.128,.078],[.012,.126,.088],.012,.012,.012],[[-.05,.06,.062],[-.058,.075,.05],.016,.016,.02],[[.05,.06,.062],[.058,.075,.05],.016,.016,.02]],
  hairL=[[[-.06,.17,.02],[-.105,.2,0],.036,.018,.02],[[.05,.18,.03],[.095,.215,.02],.036,.016,.02],[[0,.19,0],[.02,.24,-.03],.05,.02,.025],[[-.03,.18,-.05],[-.075,.2,-.105],.046,.018,.02],[[.04,.17,-.06],[.085,.175,-.112],.046,.018,.02],[[0,.12,-.075],[0,.07,-.1],.062,.04,.03],[[-.07,.13,-.03],[-.1,.1,-.05],.03,.016,.02],[[.07,.13,-.03],[.102,.095,-.045],.03,.016,.02],[[-.02,.2,.05],[-.05,.2,.085],.03,.012,.02]],
  hf=sdf(skull),hair=sdf(hairL),hfh=sdf(skull.concat(hairL),(x,y,z)=>y>.1?.0045*Math.sin(x*210+y*60)*Math.sin(z*190+y*90):0),
  eyes=sdf([[[-.034,.105,.085],[-.034,.105,.085],.021,.021,.001],[[.034,.105,.085],[.034,.105,.085],.021,.021,.001]]),mouth=sdf([[[-.024,.012,.078],[.024,.012,.078],.02,.02,.01],[[0,0,.07],[.004,-.026,.07],.023,.018,.01]]);
  const hbf=sdf(skull.concat([[[.05,.175,.02],[.05,.175,.02],.05,.05,.035],[[-.055,.15,-.03],[-.055,.15,-.03],.055,.055,.035],[[0,.21,-.03],[.01,.2,.03],.045,.045,.03],[[-.04,.108,.07],[.04,.108,.07],.03,.03,.03],[[.07,.06,.03],[.07,.06,.03],.03,.03,.03]])),mouthB=sdf([[[-.03,.006,.08],[.03,.006,.08],.027,.027,.01],[[0,-.005,.075],[0,-.05,.065],.03,.026,.012]]);
  const cut=f=>(x,y,z)=>Math.max(f(x,y,z),-eyes(x,y,z),-mouth(x,y,z)),hq=isTouch?.009:.0066;
  return{eyes,mouth,mouthB,hair,hb:nets((x,y,z)=>Math.max(hbf(x,y,z),-mouthB(x,y,z)),[-.13,-.08,-.13],[.14,.28,.16],hq+.0015),
    torso:nets(sdf([[[0,0,0],[0,.13,0],.125,.12,.05,1.25,.82],[[0,.15,0],[0,.46,0],.125,.145,.06,1.28,.8],[[-.17,.47,0],[.17,.47,0],.06,.06,.05],[[0,.5,0],[0,.6,.012],.052,.048,.03]],LS.torso),[-.3,-.16,-.2],[.3,.68,.2],isTouch?.016:.012),
    up:nets(sdf([[[0,0,0],[0,-.27,0],.052,.042,.02]],LS.up),[-.095,-.33,-.095],[.095,.09,.095],.0105),upL:nets(sdf([[[0,0,0],[0,-.27,0],.052,.042,.02]],LS.upL),[-.095,-.33,-.095],[.095,.09,.095],.0105),
    ...(()=>{const L=[[[0,0,0],[0,-.25,0],.041,.031,.02],[[0,-.27,.004],[0,-.33,.008],.036,.03,.015,1,.55],[[0,-.01,0],[0,-.05,0],.048,.047,.01]].concat(fing(4,.016)),f=d=>nets(sdf(L,d),[-.09,-.43,-.09],[.09,.085,.09],.009);return{fo:f(),foL:f(LS.foL),foR:f(LS.foR)};})(),
    th:nets(sdf([[[0,0,0],[0,-.42,0],.078,.056,.03]],LS.th),[-.125,-.5,-.125],[.125,.12,.125],.013),
    sn:nets(sdf([[[0,0,0],[0,-.4,0],.054,.04,.03],[[0,-.44,-.02],[0,-.455,.13],.046,.04,.03]],LS.sn),[-.1,-.52,-.11],[.1,.095,.2],.012),
    hz:nets(cut(hf),[-.13,-.07,-.13],[.13,.27,.15],hq),hzH:nets(cut(hfh),[-.15,-.07,-.16],[.15,.29,.15],hq),hh:nets(hf,[-.13,-.07,-.13],[.13,.27,.15],.0095)};})();
const vn=(x,y,z,f)=>.5+.5*Math.sin(x*f+Math.sin(z*f*1.3)*1.7)*Math.sin(y*f*1.1+Math.sin(x*f*.7)*1.3);
function paint(o,fn){const c=[];for(let i=0;i<o.p.length;i+=3){const q=fn(o.p[i],o.p[i+1],o.p[i+2]);c.push(q[0],q[1],q[2]);}return geoOf({p:o.p,n:o.n,ix:o.ix,c});}
function variant(v){const bl=[.2,.012,.01],dk=[.07,.008,.008],mix=(a,b,t)=>a.map((u,i)=>u+(b[i]-u)*cl(t,0,1)),s=v.sd||0,zb=v.zb,sc=(c,k)=>c.map(u=>u*k),
  // kumaş: kıvrım gölgesi, kir, kan lekesi
  cloth=(c,x,y,z,gore=0)=>{let r=sc(c,.78+.3*vn(x*2+s,y*2,z*2,31));if(!zb)return r;r=mix(r,[.05,.045,.04],vn(x+s,y,z+s*2,17)*.55);const b=vn(x-s,y+s,z,9)+gore;if(b>.78)r=mix(r,b>1.05?dk:bl,cl((b-.78)*5,0,.92));return r;},
  skin=(x,y,z)=>{if(!zb)return sc(v.sk,.9+.12*vn(x,y,z,25));let c=mix(v.sk,[.3,.27,.3],vn(x*1.5+s,y,z,6)*.5);c=mix(c,bl,(vn(x+s*3,y,z,13)-.6)*3.2);if(Math.abs(vn(x*1.2+s,y*1.1,z-s,42)-.5)<(v.blind?.06:.03))c=mix(c,[.09,.03,.08],.75);if(vn(x*3-s,y*3,z*3,23)>.9)c=mix(c,dk,.8);return c;},
  vest=v.vest||0,shirt=v.sh,
  torso=(x,y,z)=>{if(y>.535||y>.44&&z>.035&&Math.abs(x)<.018+(y-.44)*.5)return skin(x,y,z);const gore=zb?cl(1.25-Math.hypot(x*1.6,y-.5,z-.1)*3.2,0,1)*(z>-.02?1:0)*.9+(v.rib?cl(1-Math.hypot(x-.07,y-.28)*9,0,1)*.8:0):0;
    if(zb&&v.rib&&z>.02&&Math.hypot(x-.07,(y-.285)*1.2)<.052)return Math.sin(y*150)>.1?[.52,.47,.36]:dk;
    if(y<.03)return y<-.02||!v.un||vn(x*3,y,z*3,40)>.62?cloth(v.pa,x,y,z,gore*.4):cloth(shirt,x,y,z,gore);
    if(y<.062&&!v.un)return z>0&&Math.abs(x)<.022?[.42,.4,.3]:[.045,.035,.028];
    if(vest){const gap=.022+Math.max(0,y-.2)*.36;if(y<.5&&y>.075&&(z<.01||Math.abs(x)>gap)&&!(zb&&vn(x*2+s,y*2,z,19)>.93))return cloth(vest,x,y,z,gore*.5);}
    if(z>0&&Math.abs(x)<.0065&&Math.sin(y*88)>.86)return[.06,.05,.045];
    return cloth(shirt,x,y,z,gore);};
  return{zb,blind:v.blind,torso:paint(HB.torso,torso),
    up:paint(v.long||v.roll?HB.upL:HB.up,(x,y,z)=>v.long||v.roll||y>-.14?cloth(shirt,x,y,z):skin(x,y,z)),
    fo:paint(v.long?HB.foL:v.roll?HB.foR:HB.fo,(x,y,z)=>v.long&&y>-.24?cloth(shirt,x,y,z):v.roll&&y>-.06?sc(cloth(shirt,x,y,z),.82):y<-.3&&zb?mix(skin(x,y,z),dk,.45+.5*vn(x*4,y*4,z*4,30)):skin(x,y,z)),
    th:paint(HB.th,(x,y,z)=>cloth(v.pa,x,y,z,zb?.12:0)),
    sn:paint(HB.sn,(x,y,z)=>y<-.38?v.so||[.035,.03,.028]:zb&&y<-.26&&vn(x*2+s,y*2,z*2,21)>.72?skin(x,y,z):cloth(v.pa,x,y,z,zb?cl(-.1-y,0,.3):0)),
    head:paint(v.blind?HB.hb:zb?(v.hair?HB.hzH:HB.hz):HB.hh,(x,y,z)=>{if(zb){const m=(v.blind?HB.mouthB:HB.mouth)(x,y,z);if(m<.004)return[.07,.005,.006];if(m<.011&&y>(v.blind?-.02:.014))return Math.sin(x*520)>-.5?[.55,.5,.38]:[.1,.02,.02];if(!v.blind&&HB.eyes(x,y,z)<.006)return[.03,.012,.014];
        if(v.hair&&HB.hair(x,y,z)<.006&&!(z>.045&&y<.165))return sc(v.ha,.6+.9*vn(x*6,y*2,z*6,60));}
      if(v.ha&&!v.hair&&(y>.165+z*.35||z<-.045&&y>(v.lh?-.02:.06)))return v.ha;
      if(!zb){if(Math.abs(Math.abs(x)-.034)<.012&&Math.abs(y-.108)<.007&&z>.07)return[.03,.02,.02];if(Math.abs(x)<.022&&Math.abs(y-.012)<.004&&z>.06)return[.3,.12,.1];return v.sk;}
      let c=skin(x,y,z);if(!v.blind&&Math.hypot(Math.abs(x)-.034,y-.105)<.034&&z>.05)c=mix(c,[.1,.04,.06],.75);c=mix(c,bl,cl((.05-y)*13,0,1)*(z>.02?1:.25)*(.6+.6*vn(x*3,y*3,z,28)));return c;})};}
const HM=new THREE.MeshStandardMaterial({vertexColors:true,color:0x8c8c8c,roughness:.86}),EYM=new THREE.MeshBasicMaterial({color:0x9aa096}),
  EYG=mrg([[new THREE.SphereGeometry(.013,8,6),mx(-.034,.105,.074)],[new THREE.SphereGeometry(.013,8,6),mx(.034,.105,.074)]]);
function rig(v){const g=new THREE.Group();g.rotation.order='YXZ';const r={g,arm:[],leg:[]},me=(ge,par,m=HM)=>{const o=new THREE.Mesh(ge,m);o.castShadow=m===HM;par.add(o);return o;},pv=(par,x,y,z)=>{const o=new THREE.Group();o.position.set(x,y,z);par.add(o);return o;};
  r.hip=pv(g,0,.92,0);r.sp=pv(r.hip,0,0,0);me(v.torso,r.sp);r.nk=pv(r.sp,0,.6,.012);me(v.head,r.nk);if(v.zb&&!v.blind)me(EYG,r.nk,EYM);
  for(const s of[-1,1]){const sh=pv(r.sp,s*.205,.455,0),el=pv(sh,0,-.27,0);me(v.up,sh);me(v.fo,el);r.arm.push({s,sh,el});const hj=pv(r.hip,s*.095,0,0),kn=pv(hj,0,-.42,0);me(v.th,hj);me(v.sn,kn);r.leg.push({s,hj,kn});}
  g.visible=false;scene.add(g);return r;}
function hpose(r,o,dt,t){o.ph+=o.sp*dt*(o.zb?2.6:3.1);const s=Math.sin(o.ph),c=Math.cos(o.ph),m=Math.min(1,o.sp/1.1),zb=o.zb,sd=o.seed||0,cr=o.cr||0,at=o.atk||0,k=1-Math.exp(-dt*12);
  r.leg.forEach((l,i)=>{const q=i?-s:s;l.hj.rotation.x=-q*(zb?.36:.5)*m-.05-cr*1.25;l.kn.rotation.x=Math.max(0,(i?1:-1)*c)*.9*m+.1+cr*1.5+(zb&&i?.15:0);});
  r.hip.position.y=.92-Math.abs(s)*.03*m-cr*.42;r.hip.rotation.z=s*.05*m*(zb?1.8:1);
  r.sp.rotation.set(zb?.3+Math.sin(t*1.3+sd)*.05+at*.35:.03+cr*.55,-s*.1*m,zb?Math.sin(sd*7)*.1+Math.sin(t*.9+sd)*.05:0);
  r.nk.rotation.set(zb?-.2+Math.sin(t*2.1+sd)*.1-at*.25-(o.K&&o.K.blind?.3+.3*Math.max(0,Math.sin(t*11+sd)*Math.sin(t*1.7+sd)):0):cr*.3,zb?Math.sin(t*.7+sd)*.3:0,zb?.3*Math.sin(sd*3)+Math.sin(t*3.3+sd)*.07:0);
  r.arm.forEach((a,i)=>{const q=i?s:-s;let X,Y,Zr=a.s*.1;if(zb){const rc=o.reach||0;X=lerp(-.2-q*.2*m,-1.3+Math.sin(t*5+i*2+sd)*.12,rc)-at*.45;Y=lerp(-.3,-.25+Math.sin(t*4+i+sd)*.1,rc)-at*.5;Zr=a.s*lerp(.14,.05,rc);}else if(cr>.6){X=-2.3;Y=-2.1;Zr=-a.s*.3;}else if(cr>.1){X=-.7;Y=-1.95;Zr=-a.s*.4;}else{X=-q*.5*m;Y=-.12-.35*m;}
    a.sh.rotation.x=lerp(a.sh.rotation.x,X,k);a.sh.rotation.z=Zr;a.el.rotation.x=lerp(a.el.rotation.x,Y,k);});
  const f=o.fall||0;r.g.position.set(o.x,.1*f-(o.sink||0),o.z);r.g.rotation.set(-1.52*f,o.a,0);}
const ZV=[{sh:[.52,.5,.44],vest:[.085,.08,.07],pa:[.11,.11,.1],sk:[.46,.47,.42],ha:[.2,.19,.17],hair:1,roll:1,sd:1},
  {sh:[.13,.19,.3],pa:[.09,.1,.14],sk:[.42,.45,.4],ha:[.07,.05,.04],hair:1,long:1,un:1,sd:2.3},
  {sh:[.5,.5,.47],pa:[.1,.09,.08],sk:[.4,.43,.4],ha:[.05,.04,.04],sd:4.1,rib:1,un:1},
  {sh:[.33,.1,.09],pa:[.12,.13,.15],sk:[.44,.44,.38],ha:[.16,.1,.05],hair:1,long:1,sd:5.7}].map(v=>variant(Object.assign(v,{zb:1})));
const SVV=[{sh:[.55,.2,.15],pa:[.1,.1,.13],ha:[.05,.04,.03]},{sh:[.75,.76,.74],pa:[.12,.14,.2],ha:[.2,.1,.05],lh:1,long:1},{sh:[.3,.42,.35],pa:[.2,.18,.16],ha:[.32,.32,.32],lh:1,long:1},
  {sh:[.4,.36,.28],vest:[.16,.13,.1],pa:[.15,.15,.15],ha:[.6,.6,.6],long:1},{sh:[.12,.2,.34],pa:[.12,.2,.34],ha:[.04,.04,.04],long:1}].map(v=>variant(Object.assign({sk:[.62,.46,.38]},v)));
const ZKV={k:variant({zb:1,sh:[.3,.31,.3],pa:[.07,.07,.08],sk:[.42,.44,.4],ha:[.05,.04,.035],hair:1,sd:7.3,rib:1,un:1}),b:variant({zb:1,blind:1,sh:[.5,.55,.55],pa:[.42,.47,.47],sk:[.5,.48,.45],un:1,sd:9.1}),i:variant({zb:1,sh:[.12,.13,.1],vest:[.06,.06,.055],pa:[.08,.075,.07],sk:[.38,.42,.36],long:1,sd:11.7,rib:1})};
