import io
L=open('src/v23.html',encoding='utf8').read().split('\n')
g=lambda a,b:'\n'.join(L[a-1:b])
rd=lambda f:open('src/'+f,encoding='utf8').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:80]);return s.replace(a,b)
head=g(1,139)
i=head.index('<meta name="claude:search" content="');j=head.index('">',i)
head=head[:i]+'<meta name="claude:search" content="Birinci şahıs bakışlı 3D zombi kıyameti oyunu (first-person 3D zombie apocalypse survival horror game). Yıkık, karanlık bir şehirde el feneriyle dolaşılır: sokaklar zombilerle doludur, karakoldaki toplu tabanca bulunur, beş hayatta kalan otobüse getirilir, üç bidon benzin toplanır ve zombi dalgalarına dayanıp şehirden kaçılır. Klavye, fare ve dokunmatik ile oynanır.'+head[j:]
head=rep(head,"#goal{position:absolute;left:24px;top:20px;font:600 20px/1.25 var(--sign);color:var(--bone);opacity:.8;text-shadow:0 1px 5px #000;max-width:min(60vw,340px)}",
 "#top{position:absolute;left:24px;top:20px;max-width:min(60vw,340px)}\n#goal{font:600 20px/1.25 var(--sign);color:var(--bone);opacity:.85;text-shadow:0 1px 5px #000}\n#way{margin-top:8px;font:600 18px/1 var(--sign);color:var(--dim);text-shadow:0 1px 5px #000;display:flex;align-items:center;gap:9px}\n#arr{display:inline-block;font-style:normal;color:var(--paint);font-size:15px;line-height:1}\n#sv{display:flex;gap:5px;height:26px;align-items:flex-end}\n#sv i{width:14px;height:14px;border:1.5px solid var(--dim);border-radius:50%}\n#sv i.f{background:var(--paint);border-color:var(--paint)}\n#sv i.w{background:var(--bone);border-color:var(--bone)}")
head=rep(head,'<div id="goal"></div>','<div id="top"><div id="goal"></div><div id="way"><i id="arr">▲</i><span id="wayT"></span></div></div>')
head=rep(head,'<div id="hp"><i></i><i></i><i></i><i></i></div>','<div class="bar"><i id="hpb" style="background:var(--rust)"></i></div>')
head=rep(head,'<div><div class="lab">Sigorta</div><div id="fuses"><i></i><i></i><i></i><i></i></div></div>','<div><div class="lab">Kurtarılan</div><div id="sv"><i></i><i></i><i></i><i></i><i></i></div></div>\n    <div><div class="lab">Benzin</div><div id="fuses"><i></i><i></i><i></i><i></i></div></div>')
head=rep(head,'<button id="tS" class="hide" style="right:208px;bottom:74px">Ateş</button>','<button id="tS" style="right:208px;bottom:74px">Vur</button>')
i=head.index('  <p>Boşaltılmış araştırma');j=head.index('</p>',i)
head=head[:i]+'  <p>Şehir düştü, tahliye konvoyu gelmeyecek. Otogardaki otobüs tek çıkış yolu. Şehirde saklanan beş kişiyi bul ve otobüse getir, üç bidon benzin topla, motor ısınana kadar sürüye dayan. Silahın yok. Karakolda bir tane kalmış.'+head[j:]
head=rep(head,'>Nöbete başla<','>Hayatta kal<')
head=rep(head,'<b>E</b> kullan, saklan','<b>E</b> kullan, konuş')
head=rep(head,'<span><b>Sol tık</b> ateş</span>','<span><b>Sol tık</b> it, ateş et</span><span><b>Tab</b> hedef değiştir</span>')
head=rep(head,'<h2>Nöbet durdu</h2>','<h2>Durdu</h2>')
head=rep(head,'<h2 id="deadH">Seni gördü</h2>','<h2 id="deadH">Seni yediler</h2>')
head=rep(head,'>Yeniden uyan<','>Yeniden dene<')
head=rep(head,'<h2>Sabah oldu</h2>','<h2>Şehirden çıktın</h2>')
setup=g(140,155)
setup=rep(setup,"const DF={e:{sp:.86,see:.65,bat:.7,cn:1.6},n:{sp:1,see:1,bat:1,cn:1},h:{sp:1.1,see:1.3,bat:1.35,cn:.6}}","const DF={e:{sp:.85,see:.8,bat:.7,cn:.7,dm:.65},n:{sp:1,see:1,bat:1,cn:1,dm:1},h:{sp:1.12,see:1.25,bat:1.35,cn:1.3,dm:1.4}}")
setup=rep(setup,"scene.background=new THREE.Color(0x020303); scene.fog=new THREE.FogExp2(0x07090a,.084);","scene.background=new THREE.Color(0x06090d); scene.fog=new THREE.FogExp2(0x06090d,.033);")
setup=rep(setup,"new THREE.PerspectiveCamera(72,1,.04,60)","new THREE.PerspectiveCamera(72,1,.04,150)")
inp=g(753,782)
inp=rep(inp,"if(e.code==='KeyQ')fire();","if(e.code==='KeyQ')hit();")
inp=rep(inp,"if(e.button===0)fire();","if(e.button===0){K.M0=1;hit();}if(e.button===2)K.M2=1;")
inp=rep(inp,"addEventListener('mouseup',()=>drag=false);","addEventListener('mouseup',e=>{drag=false;if(e.button===2)K.M2=0;else K.M0=0;});addEventListener('contextmenu',e=>{if(mode==='play')e.preventDefault();});addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat)viewT();});")
inp=rep(inp,"on('tS',fire);","on('tS',hit);")
inp=rep(inp,"koş, eğil, fener, kullan","koş, eğil, fener, kullan, vur")
tail=g(873,887)
tail=rep(tail,"VER='2.3'","VER='9.1'")
inp=rep(inp,"if(e.code==='Digit1'||e.code==='Numpad1')draw();","for(const n of[1,2,3,4])if(e.code==='Digit'+n||e.code==='Numpad'+n)draw(n);")
inp=rep(inp,"on('tG',draw);","on('tG',cycle);")
inp=rep(inp,"$('start').textContent='Baştan başla'","$('start').textContent='Yeni oyun'")
head=rep(head,'family=Caveat:wght@500&display=swap','family=Caveat:wght@500&family=Jost:wght@300;400&display=swap')
head=rep(head,'    <div id="amW" class="hide">','    <div id="mlW" class="hide"><div class="lab" id="mlN"></div><div class="bar"><i id="mlb"></i></div></div>\n    <div id="amW" class="hide">')
i=head.index('<div id="menu" class="screen">');j=head.index('<div id="pause"')
keys=head[head.index('<div class="keys" id="keys">',i):head.index('</div>',head.index('<div class="keys" id="keys">',i))+6].replace('class="keys"','class="keys hide"')
keys=rep(keys,'<span><b>1</b> silahı çek, beline koy</span>','<span><b>1</b> tabanca</span><span><b>2</b> sopa, balta, pala</span><span><b>3</b> pompalı</span><span><b>4</b> tüfek</span><span><b>E</b> araca bin, in</span><span><b>W S A D</b> araç sür</span>')
keys=rep(keys,'<b>Sol tık</b> it, ateş et','<b>Sol tık</b> it, vur, ateş et')
head=head[:i]+'''<div id="menu" class="screen">
  <h1 lang="en">Last Breath</h1>
  <p class="tag">Şehir düştü. Beş kişi hâlâ nefes alıyor.</p>
  <nav class="mlist"><button id="cont" class="hide">Devam et</button><button id="start">Yeni oyun</button><button id="setM">Ayarlar</button><button id="keysB">Kontroller</button><button id="inst" class="hide">Bilgisayara kur</button></nav>
  '''+keys+'''
  <p class="foot">Kulaklıkla oyna. Ani ve yüksek ses, yanıp sönen ışık içerir. <span id="ver"></span></p>
</div>

'''+head[j:]
head=rep(head,'</style>','''#menu{background:linear-gradient(90deg,rgba(3,5,5,.92),rgba(3,5,5,.5) 42%,rgba(3,5,5,0) 78%),linear-gradient(0deg,rgba(3,5,5,.8),transparent 42%);gap:0;justify-content:center;padding-left:clamp(22px,8vw,120px)}
#menu>:first-child{margin-top:0}
#menu h1{font:300 clamp(28px,5.2vw,66px)/1.15 "Jost",var(--sign);letter-spacing:.42em;text-transform:uppercase;max-width:none;margin-bottom:10px}
#menu .tag{font:400 13px/1.6 "Jost",var(--type);letter-spacing:.24em;text-transform:uppercase;color:var(--dim);margin-bottom:clamp(26px,7vh,70px)}
.mlist{display:flex;flex-direction:column;align-items:flex-start;gap:2px;margin-bottom:24px}
.mlist button,.mlist button.sec{background:none;box-shadow:none;color:var(--bone);font:300 clamp(16px,2.1vw,21px)/1 "Jost",var(--sign);letter-spacing:.3em;text-transform:uppercase;padding:11px 0;opacity:.62;border-left:1px solid transparent;transition:opacity .25s,padding .25s,border-color .25s}
.mlist button:hover,.mlist button:focus-visible{background:none;opacity:1;padding-left:16px;border-left-color:var(--bone);outline:0}
#menu .keys{max-width:560px;margin-bottom:18px}
#menu .foot{position:absolute;left:clamp(22px,8vw,120px);bottom:20px;font-size:12px;color:var(--dim)}
</style>''')
head=rep(head,'karakoldaki toplu tabanca bulunur,','çivili sopa, demir boru ve balta gibi yakın dövüş silahları ile karakoldaki toplu tabanca bulunur, koşan, kör ve iri zombi türleri vardır,')
inp=rep(inp,"if(e.code==='KeyC'&&mode==='play')P.crouch=!P.crouch;","if(e.code==='KeyC')duck();if(e.code==='Space')jump();")
inp=rep(inp,"on('tC',()=>P.crouch=!P.crouch);","on('tC',duck);on('tJ',jump);")
inp=rep(inp,"koş, eğil, fener, kullan, vur</span>","koş, eğil, zıpla, fener, kullan, vur</span><span><b>Nişan</b> dürbün</span><span><b>Bakış</b> üçüncü şahıs</span><span><b>Engelin önünde Zıpla</b> tırman</span>")
head=rep(head,'<span><b>C</b> eğil</span>','<span><b>C</b> eğil</span><span><b>Sağ tık</b> basılı tut: nişan al, dürbün</span><span><b>V</b> birinci ya da üçüncü şahıs</span><span><b>Boşluk</b> zıpla, tırman</span>')
head=rep(head,'<button id="tC" style="right:116px;bottom:152px">Eğil</button>','<button id="tC" style="right:116px;bottom:152px">Eğil</button>\n  <button id="tJ" style="right:116px;bottom:230px">Zıpla</button>')
head=rep(head,'yle dolaşılır:','yle dolaşılır, zıplanır, arabaların üstüne tırmanılır, birinci ya da üçüncü şahıs bakışıyla oynanır, dürbünlü tabancayla nişan alınır:')
tail=rep(tail,"placeItems();","reset(true);")
head=rep(head,'<option value="high">Yüksek</option>','<option value="high">Yüksek</option><option value="ultra">Ultra</option>')
head=rep(head,'karakoldaki toplu tabanca bulunur,','tabanca, pompalı tüfek ve piyade tüfeği bulunur, siyah bir kas arabası ve motosiklet sürülür, duvarlara tırmanılır, şehir, otoyol ve kırsaldan oluşan büyük açık dünyada akü, anahtar ve benzin aranır, trafo çalıştırılır,')
game=rd('z_game.js')
game=rep(game,'//@@INPUT@@',inp);game=rep(game,'//@@TAIL@@',rd('z_v9.js')+'\n'+tail)
nav="/* ---------- Yol bulma ---------- */\nconst NS=.5,NW=WX/NS,NH=NW,nav=new Uint8Array(NW*NH).fill(1);\nfor(const s of solids)if(s.solid){const p=.27,i0=Math.max(0,Math.ceil((s.x0-p)/NS-.5)),i1=Math.min(NW-1,Math.floor((s.x1+p)/NS-.5)),j0=Math.max(0,Math.ceil((s.z0-p)/NS-.5)),j1=Math.min(NH-1,Math.floor((s.z1+p)/NS-.5));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)nav[j*NW+i]=0;}\n"+g(356,367)
out='\n'.join([head,setup,g(157,189),g(191,206),g(242,242),rep(rd('z_city.js'),'//@@WORLD@@',rd('z_world.js')+rd('z_world2.js')),g(331,338),nav,g(369,385),g(470,526),rd('z_hands.js').replace('/*@@GUN@@*/',rd('gun.json')),rd('z_people.js'),rd('z_trees.js').replace('/*@@TREES@@*/',rd('trees.json')),rd('z_car.js'),'const LAMPS=[[0,0],[0,0],[0,0],[0,0]];',g(528,542),g(544,562),g(564,613),game,g(888,len(L))])
out=rep(out,"uniform sampler2D t;uniform float time,gr,ab,lid,red,slit,fade,ex,wh;","uniform sampler2D t,bl;uniform float time,gr,ab,lid,red,slit,fade,ex,wh,bs;")
out=rep(out,"c*=ex*(1.5+slit*2.2);","c+=texture2D(bl,v).rgb*bs;c*=ex*(1.5+slit*2.2);")
out=rep(out,"Math.min(devicePixelRatio||1,isTouch?1.2:1.5)*scale","Math.min(devicePixelRatio||1,isTouch?1.2:SET.q==='ultra'?2:1.5)*scale")
out=rep(out,"SM.mesh.visible=SET.q!=='low';size();","SM.mesh.visible=SET.q!=='low';gfx();size();")
out=rep(out,"if(e.code==='KeyQ')hit();","if(e.code==='KeyG')toss();")
out=rep(out,"P.yaw-=x*.0021*sens;P.pit=cl(P.pit-y*.0021*sens*","P.yaw-=x*.0021*sens*(G.az||1);P.pit=cl(P.pit-y*.0021*sens*(G.az||1)*")
assert '<span><b>Tab</b> hedef değiştir</span>' in out
out=out.replace('<span><b>Tab</b> hedef değiştir</span>','<span><b>Q</b> basılı tut: dinle</span><span><b>G</b> şişe at</span><span><b>E</b> arkadan sessizce indir</span><span><b>Tab</b> hedef değiştir</span>')
open('index.html','w',encoding='utf8').write(out)
print('ok',len(out))
