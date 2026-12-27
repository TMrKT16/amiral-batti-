/* ===== KORSAN: savaş ekranı paneli, haritalar, hayvan tepkileri ===== */
(function(){
const $=s=>document.querySelector(s);
const A=()=>window.KAPI||{};
// 9 ada (hikaye sırası). Sıra Godot sürümüyle aynı kalmalı: online maçta harita koy kodundan bu sıraya göre çıkar.
const MAPS=['tortuga','tuz','mercan','sandik','batik','marti','yanardag','firtina','sis'];
const MAPN={"tr": ["Tortuga Limanı", "Tuz Adası", "Mercan Resifi", "Sandık Adası", "Batık Koyu", "Martı Kayalıkları", "Yanardağ Adası", "Fırtına Denizi", "Sis Kayalıkları"], "en": ["Tortuga Harbor", "Salt Island", "Coral Reef", "Chest Island", "Wreck Cove", "Gull Rocks", "Volcano Island", "Storm Sea", "Mist Rocks"], "ru": ["Гавань Тортуги", "Соляной остров", "Коралловый риф", "Остров Сундука", "Бухта Затонувших", "Скалы Чаек", "Вулканический остров", "Штормовое море", "Туманные скалы"], "de": ["Hafen von Tortuga", "Salzinsel", "Korallenriff", "Truheninsel", "Wrackbucht", "Möwenfelsen", "Vulkaninsel", "Sturmsee", "Nebelfelsen"]};
const POSE={papagan:{aim:'papagan-durbun',hit:'papagan-sevinc',miss:'papagan-saskin',fear:'papagan-korku',sad:'papagan-uzgun',win:'papagan-sevinc'}};
for(const p of ['maymun','kedi','iguana','murekkep'])POSE[p]={aim:p+'-nisan',hit:p+'-sevinc',miss:p+'-saskin',fear:p+'-korku',sad:p+'-uzgun',win:p+'-zafer'};
const SIMGE={u:'u',z:'z',k:'k',d:'d',m:'m',c:'c',h:'h'};
// panel
const kp=document.createElement('div');kp.id='kpanel';kp.innerHTML=`
<div class="kfr"><div class="kwin"><img class="kpor" id="kPor" alt=""></div><img class="kpet" id="kPet" alt=""><img class="kfrm" src="img/kaptan-cerceve.webp" alt=""><b id="kName"></b></div>
<div class="kfl" id="kFleet"></div>
<div class="kfire" id="kFire"><span></span></div>`;
const km=document.createElement('div');km.id='kmid';km.innerHTML='<div class="khour" id="kHour"><img src="img/kum-saati.webp" alt=""></div><div class="kmap" id="kMap"></div>';
document.body.append(kp,km);
const mapbg=document.createElement('div');mapbg.id='kmapbg';document.body.prepend(mapbg);
// kum saati: #tmr buraya taşınır
const tm=$('#tmr');if(tm)$('#kHour').append(tm);
let pose=null,poseT=0,last=null,curMap=null,face=null,faceT=0;const KIZ=true;
// papağan filo kartının üstüne
{const fl=$('#kFleet'),pt=$('#kPet'),w=document.createElement('div');w.className='kflw';fl.before(w);w.append(fl,pt)}
function setFace(f,ms,anim){face=f;clearTimeout(faceT);if(ms)faceT=setTimeout(()=>{face=null;paint()},ms);paint();const fr=$('.kfr');if(anim&&fr){fr.classList.remove('kf-laugh','kf-angry','kf-sad');void fr.offsetWidth;fr.classList.add(anim)}}
window.kFace=setFace;window.kPose=(k,m)=>setPose(k,m);
function setPose(k,ms){pose=k;clearTimeout(poseT);if(ms)poseT=setTimeout(()=>{pose=null;paint()},ms);paint()}
function petName(){try{return A().curPet()}catch(e){return 'papagan'}}
function capName(){try{return A().curCap()}catch(e){return 'kizilsakal'}}
function paint(){const p=petName(),c=capName();if(face&&!document.body.classList.contains('ingame'))face=null;const por=$('#kPor'),pe=$('#kPet');
 const eb=window.EF?EF.bol():null,ps=eb!==null&&eb<9?EF.yuz(eb):face?`img/kaptan-${c}-${face==='kizgin'&&!KIZ?'uzgun':face}.webp`:`img/kaptan-${c}-mini.webp`;if(!por.src.endsWith(ps))por.src=ps;
 let src;const P=POSE[p];if(pose&&P[pose])src=`img/${P[pose]}.webp`;else src=`img/hayvan-${p}-menu.webp`;
 if(!pe.src.endsWith(src)){pe.classList.remove('pop');void pe.offsetWidth;pe.src=src;pe.classList.add('pop')}
 try{const a=A();$('#kName').textContent=c==='efendi'?EF.ad():(a.CAPN[a.lang]||a.CAPN.tr)[a.CAPS.indexOf(c)]}catch(e){}}
let mapK=null,mapV='';
function mapFor(){const a=A();try{const f=window.kMapForce&&window.kMapForce();if(f)return f}catch(e){}let h=0;const k=(a.code||'')+':'+(a.me?a.me.round:0);if(k===mapK)return mapV;mapK=k;for(const ch of k)h=(h*131+ch.charCodeAt(0))>>>0;mapV=MAPS[(h>>>7)%MAPS.length];
 // Efendi'nin iki haritası: bilgisayara karşı her iki savaştan birinde gelir
 if(a.mode==='bot'&&capName()==='efendi'&&h%2)mapV=h>>>9&1?'acikdeniz':'magara';
 // adalı günlük görev varken bilgisayara karşı o ada daha sık gelsin (görev bir günde bitebilsin)
 try{const g=a.mode==='bot'&&window.kTaskMap&&kTaskMap();if(g&&Math.random()<.5)mapV=g}catch(e){}return mapV}
window.kMapName=()=>{const m=curMap||mapFor();if(EF.Y.harita[m])return EF.Y.harita[m];if(m==='kraken'||m==='kraken-e')return ({tr:"Kraken'in İni",en:"Kraken's Lair",ru:'Логово Кракена',de:'Kraken-Höhle'})[A().lang]||"Kraken'in İni";return (MAPN[A().lang]||MAPN.tr)[MAPS.indexOf(m)]};
window.kMapKey=()=>curMap||mapFor();
const FLT={tr:['Düşman filosu','Senin filon','gemi'],en:['Enemy fleet','Your fleet','ships'],ru:['Флот врага','Твой флот','кор.'],de:["Feindliche Flotte", "Deine Flotte", "Schiffe"]};
function vis(){const a=A();let h={e:0,m:0};try{h=a.hold()}catch(e){}const hid=a.hideMine||new Set();return {e:h.e,m:h.m,hid,hits:st=>new Set([...st.hits.me].filter(c=>!hid.has(c)))}}
function fleet(st){const a=A(),me=a.me,FLEET=a.FLEET,shipName=a.shipName;const el=$('#kFleet');if(!el||!me||!me.ships)return;
 const kr=!!(window.krOn&&krOn()),L=kr?EF.Y.kalan:FLT[a.lang]||FLT.tr,enemy=!!(st&&st.turn==='me'&&!st.winner)||!!(st&&st.winner&&st.winner!=='opp'&&false);
 const hd=vis();const showE=!!(st&&((st.turn==='me'&&Date.now()>=hd.m)||Date.now()<hd.e));const hit=st?hd.hits(st):new Set();
 const rows=FLEET.map(f=>{let n,dead;if(showE){dead=st.sunkOpp.has(f.id);n=dead?f.len:0}else{const s=me.ships.find(x=>x.id===f.id);n=s?s.c.filter(c=>hit.has(c)).length:0;dead=n===f.len}
  const d=document.createElement('div');d.className='kfs'+(dead?' dead':'');
  d.innerHTML=`<img src="img/${kr&&showE?'kol':'simge'}-${SIMGE[f.id]||'h'}.webp" alt="">`+Array.from({length:f.len},(_,k)=>`<i class="${k<n?'x':''}"></i>`).join('');d.title=shipName(f.id);return d});
 const left=st?FLEET.length-(showE?st.sunkOpp.size:FLEET.filter(f=>{const s=me.ships.find(x=>x.id===f.id);return s&&s.c.every(c=>hit.has(c))}).length):FLEET.length;
 const h=document.createElement('div');h.className='kflh'+(showE?' e':'');h.textContent=`${showE?L[0]:L[1]}: ${left}/${FLEET.length}`;
 el.classList.toggle('enemy',showE);el.replaceChildren(h,...rows)}

// ===== hava: fırtınada su halkaları + şimşek; gece fener ışıkları (hepsi gemilerin altında) =====
const cv=document.createElement('canvas');cv.id='kwx';document.body.prepend(cv);const cx=cv.getContext('2d');
const nl=document.createElement('div');nl.id='knight';document.body.prepend(nl);
// gece parlayan yerler: resimdeki fener, pencere, lav [x, y (resme oranla), boy, renk]
const SR='255,190,100',LV='255,110,35',MV='110,240,230';
const LAMPS={tortuga:[[.678,.555,19,SR],[.672,.09,24,SR],[.91,.355,16,SR],[.957,.33,14,SR]],tuz:[[.705,.46,20,SR],[.77,.42,19,SR]],mercan:[[.98,.345,16,SR],[.925,.33,17,SR],[.761,.635,15,MV]],
 sandik:[[.665,.22,35,SR],[.84,.18,19,SR]],batik:[[.6,.16,20,SR],[.9,.27,20,SR],[.755,.05,20,SR]],marti:[[.84,.54,24,SR],[.94,.93,19,SR]],
 yanardag:[[.765,.1,39,LV],[.72,.29,28,LV],[.65,.48,28,LV],[.708,.5,28,LV],[.94,.51,20,SR]],firtina:[[.672,.22,19,SR],[.726,.31,17,SR],[.855,.63,19,SR]],
 sis:[[.636,.245,18,MV],[.605,.335,18,MV],[.675,.65,20,MV],[.88,.7,21,MV]],kraken:[[.91,.12,21,SR],[.94,.84,21,SR]]};LAMPS['kraken-e']=LAMPS.kraken;
function lamps(){const s=Math.max(innerWidth/1916,innerHeight/821),W=1916*s,H=821*s;
 nl.innerHTML=(LAMPS[curMap]||[]).map(([x,y,b,c])=>`<i style="left:${Math.round(x*W)}px;top:${Math.round(innerHeight/2+(y-.5)*H)}px;width:${b}vmin;height:${b}vmin;margin:${-b/2}vmin;--c:${c}"></i>`).join('')}
addEventListener('resize',()=>{if(curMap)lamps()});
let rings=[],wxOn=false,flashT=0,lastT=0;
function wxLoop(t){const b=document.body.classList,on=b.contains('ingame')&&b.contains('wx-rain')&&!b.contains('gfxlo')&&!document.hidden;
 if(on){if(cv.width!==innerWidth||cv.height!==innerHeight){cv.width=innerWidth;cv.height=innerHeight}
  if(lastT&&t-lastT<30){requestAnimationFrame(wxLoop);return}// hız: yağmur halkaları saniyede ~30 kare yeter
  const dt=Math.min(50,t-(lastT||t));lastT=t;
  const want=cv.width*cv.height/9000;for(let k=0;k<3&&rings.length<want;k++)if(Math.random()<.5)rings.push({x:Math.random()*cv.width,y:Math.random()*cv.height,r:1,a:.55,m:8+Math.random()*16});
  cx.clearRect(0,0,cv.width,cv.height);cx.lineWidth=1.3;
  // halkalar saydamlığa göre 12 gruba toplanıp grup başına tek çizimle çizilir (yüzlerce ayrı çizim yerine)
  const G=[];rings=rings.filter(o=>{o.r+=dt*.022*o.m/12;o.a-=dt*.0011;if(o.a<=0)return false;const k=Math.min(11,Math.round(o.a*20));(G[k]||(G[k]=[])).push(o);return true});
  for(let k=0;k<G.length;k++){const g=G[k];if(!g)continue;cx.strokeStyle=`rgba(225,240,255,${(k/20).toFixed(2)})`;cx.beginPath();
   for(const o of g){cx.moveTo(o.x+o.r,o.y);cx.ellipse(o.x,o.y,o.r,o.r*.45,0,0,6.283);if(o.r>4){cx.moveTo(o.x+o.r*.55,o.y);cx.ellipse(o.x,o.y,o.r*.55,o.r*.25,0,0,6.283)}}cx.stroke()}
  if(t>flashT){if(flashT){const f=document.createElement('div');f.className='kflash';document.body.prepend(f);setTimeout(()=>f.remove(),600);try{window.kSfx&&kSfx('ortam-simsek')}catch(e){}}flashT=t+7000+Math.random()*9000}
  wxOn=true}else if(wxOn){cx.clearRect(0,0,cv.width,cv.height);rings=[];wxOn=false;flashT=0;lastT=0}
 requestAnimationFrame(wxLoop)}
requestAnimationFrame(wxLoop);

// ===== maç sonu sahnesi: güverte + kaptan + hayvan + kurdele/bayrak =====
const ov=$('#ov');const ke=document.createElement('div');ke.id='kend';ke.innerHTML=`<div class="kst"><img class="kbg" src="img/arka.webp" alt=""><img class="kisik" src="img/isik.webp" alt=""><img class="kcap" alt=""><img class="kani" alt=""><div class="kband"><img alt=""><b></b></div><div class="kcoins"></div></div>`;
if(ov)ov.prepend(ke);
let bannerOn=false;
function banner(on){const y=A().ysdk;if(!y||on===bannerOn)return;bannerOn=on;try{on?y.adv.showBannerAdv():y.adv.hideBannerAdv()}catch(e){}document.body.classList.toggle('kad',on)}
window.kEnd=(res,title)=>{const b=document.body;if(res!=='win'&&res!=='lose'){b.classList.remove('kendon');return}
 const w=res==='win',c=capName(),p=petName(),m=w?'zafer':'yenilgi';
 ke.className=w?'win':'lose';const eb=window.EF?EF.bol():null,ef=eb!==null&&eb<9;ke.classList.toggle('efb',ef);ke.querySelector('.kbg').src=ef?`img/bolum-${eb+1}.webp`:c==='efendi'?'img/arka-gece.webp':'img/arka.webp';ke.querySelector('.kcap').src=`img/kaptan-${c}-${m}.webp`;ke.querySelector('.kani').src=`img/hayvan-${p}-${m}.webp`;
 ke.querySelector('.kband img').src=w?'img/serit-zafer.webp':'img/bayrak-yenilgi.webp';ke.querySelector('.kband b').textContent=title;
 const co=ke.querySelector('.kcoins');co.replaceChildren();if(w)for(let k=0;k<14;k++){const i=document.createElement('i');i.style.left=(4+Math.random()*92)+'%';i.style.animationDelay=(Math.random()*1.6).toFixed(2)+'s';i.style.setProperty('--s',(0.6+Math.random()*.7).toFixed(2));co.append(i)}
 b.classList.remove('kendon');void ke.offsetWidth;b.classList.add('kendon');banner(true)};
if(ov)new MutationObserver(()=>{const vis=!ov.classList.contains('hidden');
 if(!vis){document.body.classList.remove('kendon');banner(false)}}).observe(ov,{attributes:true,attributeFilter:['class']});
// nasıl oynanır: papağan anlatıcı + konuşma balonu
{const tb=document.querySelector('.tutbox');if(tb){const bl=document.createElement('div');bl.className='tbal';bl.append($('#tutH'),$('#tutP'));tb.insertBefore(bl,tb.firstChild);tb.classList.remove('plate')}}
// ===== SESLER (Web Audio): müzik, ortam, efektler, karakter sesleri =====
const KS=(()=>{
 const DEF={mus:30,amb:25,fx:55,vo:60};
 const vol=k=>{let v=null;try{v=localStorage.getItem('abk:v_'+k)}catch(e){}return (v===null?DEF[k]:+v)/100};
 let ctx=null,bus={},buf={},raw={},loading={},mus=null,amb=null,ambK='',musK='',voiceOn=0,last={},muted=false;
 const ok=()=>{try{return A().soundOn!==false}catch(e){return true}};
 function init(){if(ctx)return ctx;try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  const m=ctx.createGain();m.connect(ctx.destination);bus.master=m;
  for(const k of ['mus','amb','fx','vo']){const g=ctx.createGain();g.gain.value=vol(k);g.connect(m);bus[k]=g}
  bus.duck=ctx.createGain();bus.duck.connect(bus.mus);bus.duckA=ctx.createGain();bus.duckA.connect(bus.amb);return ctx}
 function load(n){if(buf[n])return Promise.resolve(buf[n]);if(loading[n])return loading[n];if(!init())return Promise.reject();
  return loading[n]=(raw[n]?Promise.resolve(raw[n]):fetch('ses/'+n+'.mp3').then(r=>r.arrayBuffer()).then(a=>{if(/^(muzik|ortam)-/.test(n))raw[n]=a;return a})).then(a=>new Promise((res,rej)=>ctx.decodeAudioData(a.slice(0),res,rej))).then(b=>{
   // mp3 baş/son boşluğunu bul (döngü kesintisiz olsun)
   const d=b.getChannelData(0);let s=0,e=d.length-1;while(s<d.length&&Math.abs(d[s])<2e-4)s++;while(e>s&&Math.abs(d[e])<2e-4)e--;b._s=s/b.sampleRate;b._e=(e+1)/b.sampleRate;return buf[n]=b})}
 function resume(){if(ctx&&ctx.state!=='running'&&ctx.state!=='closed'&&!muted&&ok()&&!document.hidden)ctx.resume().catch(()=>{})}
 function play(n,ch='fx',o={}){if(!ok()||muted||!init())return;resume();
  const now=performance.now();if(ch==='fx'&&last[n]&&last[n].t>now-40)return;
  load(n).then(b=>{if(!ok()||muted)return;
   if(ch==='fx'&&last[n]&&last[n].src){try{last[n].src.stop()}catch(e){}}// aynı efekt tekrarında öncekini kes
   const src=ctx.createBufferSource(),g=ctx.createGain();src.buffer=b;g.gain.value=o.v||1;src.connect(g).connect(bus[ch]);
   src.start(ctx.currentTime+(o.d||0),b._s);if(o.dur){g.gain.setValueAtTime(o.v||1,ctx.currentTime+(o.d||0)+o.dur-.4);g.gain.linearRampToValueAtTime(0,ctx.currentTime+(o.d||0)+o.dur);try{src.stop(ctx.currentTime+(o.d||0)+o.dur+.05)}catch(e){}}if(ch==='fx')last[n]={src,t:now};if(o.on)o.on(src,g);
   if(ch==='vo'){voiceOn++;duck(true);src.onended=()=>{voiceOn--;if(!voiceOn)duck(false)}}}).catch(()=>{})}
 function duck(on){if(!ctx)return;const t=ctx.currentTime;for(const g of [bus.duck,bus.duckA]){g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(on?.3:1,t,on?.08:.4)}}
 function loopTo(cur,n,ch,fade){// döngü çalar; n boşsa durdurur
  if(cur&&cur.n===n&&!cur.dead)return cur;if(cur){if(!cur.src)cur.dead=1;const g=cur.g,t=ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+fade);try{cur.src.stop(t+fade+.05)}catch(e){}drop(cur.n,fade)}
  if(!n)return null;const me={n,g:ctx.createGain(),src:null};me.g.gain.value=0;me.g.connect(ch==='mus'?bus.duck:bus.duckA);
  load(n).then(b=>{if(me.dead)return;const src=ctx.createBufferSource();src.buffer=b;src.loop=true;src.loopStart=b._s;src.loopEnd=b._e;src.connect(me.g);src.start(0,b._s);me.src=src;
   const t=ctx.currentTime;me.g.gain.setValueAtTime(0,t);me.g.gain.linearRampToValueAtTime(1,t+fade)}).catch(()=>{});
  const stop=me.src;return me}
 function kill(o){if(o){o.dead=1;try{o.src&&o.src.stop()}catch(e){}drop(o.n,0)}}
 // biten müzik/ortam döngüsünün çözülmüş sesini bellekten at (2 dk'lık müzik ~40 MB yer tutuyor; iPhone'da sekme çökmesin). Sıkıştırılmış mp3 raw'da kalır, yeniden indirilmez.
 function drop(n,after){if(!n)return;setTimeout(()=>{if((mus&&mus.n===n&&!mus.dead)||(amb&&amb.n===n&&!amb.dead))return;delete buf[n];delete loading[n]},after*1000+500)}
 // savaşa girince kısa efektleri sırayla önceden yükle (ilk atışta ses gecikmesin)
 let pre=0;function preFx(){if(pre)return;pre=1;let c='';try{c=capName()}catch(e){}
  const L=['savas-top','savas-islik','savas-iska','savas-isabet','savas-batis','savas-sira','savas-yangin','savas-tik','savas-gecersiz'];if(c)L.push('kaptan-'+c+'-isabet','kaptan-'+c+'-batti');
  (function nx(){const n=L.shift();if(n)load(n).catch(()=>{}).then(()=>setTimeout(nx,150))})()}
 // zafer/yenilgi müziği: maç sonu ekranı kapanınca söner, yeni müziğin üstüne binmez
 let jin=null;function endJ(){const o=jin;jin=null;if(!o)return;o.dead=1;if(o.src){const t=ctx.currentTime;o.g.gain.setValueAtTime(o.g.gain.value,t);o.g.gain.linearRampToValueAtTime(0,t+.5);try{o.src.stop(t+.55)}catch(e){}}}
 let mode='';
 function tick(hiz){if(!ctx||muted)return;resume();if(!ok()){if(mus){kill(mus);mus=null}if(amb){kill(amb);amb=null}return}
  const b=document.body.classList;let m='',a='';if(jin){if(b.contains('kendon'))jin.seen=1;else if(jin.seen)endJ()}
  if(b.contains('kendon')){m='';a=''}
  else if(b.contains('ingame')){preFx();let fin=false;try{const o=A().opp;fin=A().mode==='bot'&&o&&/Kraken|Кракен/.test(o.name||'')}catch(e){}m=capName()==='efendi'?(window.krOn&&krOn()?'muzik-efendi-kraken':'muzik-efendi-savas'):fin?'muzik-final':'muzik-savas';a=b.contains('wx-rain')?'ortam-firtina':b.contains('tod-night')?'ortam-gece':'ortam-dalga'}
  else if(b.contains('gosteri')){m='';a='ortam-dalga'}
  else if(b.contains('hkstory')){const s=document.querySelector('.hkscene');m=b.contains('gece')&&(b.contains('efacik')||s&&s.classList.contains('hidden'))?'muzik-efendi-menu':'';a=b.contains('hkplay')?'':b.contains('gece')&&EF.firt&&!m?'ortam-firtina':'ortam-dalga'}
  else if(b.contains('gece')){m='muzik-efendi-menu';a='ortam-gece'}
  else {m='muzik-menu';a='ortam-dalga'}
  if(!mus||mus.n!==m){const old=mus;mus=m?loopTo(old,m,'mus',hiz||1.2):(old&&loopTo(old,'', 'mus',.6),null);if(!m&&old)old.dead=0}
  if(!amb||amb.n!==a){const old=amb;amb=a?loopTo(old,a,'amb',1.5):(old&&loopTo(old,'','amb',.6),null)}
  // ara sıra martı / gıcırtı
  if(a&&!b.contains('wx-rain')&&Math.random()<(b.contains('tod-night')||b.contains('gece')||b.contains('gosteri')?0:.012))play(Math.random()<.6?'ortam-marti':'ortam-gicirti','amb',{v:.7})}
 setInterval(()=>tick(),700);
 const first=()=>{init();resume();tick()};addEventListener('pointerdown',first,{capture:true});addEventListener('keydown',first,{capture:true});
 document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend();else{resume();tick()}});addEventListener('pageshow',()=>{resume();tick()});
 return {tick:h=>tick(h),load,play,setVol(k,v){try{localStorage.setItem('abk:v_'+k,Math.round(v*100))}catch(e){}if(bus[k])bus[k].gain.setTargetAtTime(v,ctx.currentTime,.05)},vol,
  mute(m){muted=m;if(!ctx)return;m?ctx.suspend():(ok()&&ctx.resume());if(!m)tick()},
  jingle(n){if(!ok()||muted||!init())return;if(mus){loopTo(mus,'','mus',.4);mus=null}endJ();const o=jin={seen:0};play(n,'mus',{on:(src,g)=>{if(o.dead){try{src.stop()}catch(e){}return}o.src=src;o.g=g}})},voiceBusy:()=>voiceOn>0,init}
})();
window.KS=KS;window.kMute=m=>KS.mute(m);
// oyunun SFX'lerini korsan seslerine bağla
{const S=A().SFX;if(S){const P=(n,o)=>()=>KS.play(n,'fx',o);
 Object.assign(S,{fire:w=>{const b=(w||'').slice(0,3);if(b==='tor'){KS.play('savas-ates-kayigi','fx',{v:1.6});KS.play('savas-yangin','fx',{v:1.3,d:.3,dur:2.6});return}KS.play(b==='rad'?'savas-durbun':b==='air'?'savas-salvo':'savas-top',b==='rad'?{v:1.5}:{})},
  boom:P('savas-isabet'),sunk:()=>{KS.play('savas-isabet');KS.play('savas-batis','fx',{d:.35})},splash:P('savas-iska'),ping:P('savas-sira'),
  click:P('menu-dugme'),tick:P('savas-tik',{v:.8}),plane:P('savas-islik'),place:P('savas-yerlestir'),rot:P('savas-cevir'),bad:P('savas-gecersiz'),
  msg:P('menu-mesaj'),radar:()=>{},found:P('savas-mac-bulundu'),ready:P('savas-demir'),ach:P('menu-basarim'),rank:P('menu-sandik'),coin:P('menu-para'),
  win:()=>{KS.jingle('muzik-zafer');voice('zafer',1.4,true)},lose:()=>{KS.jingle('muzik-yenilgi');voice('yenilgi',1.2,true)}})}}
// kaptan sesi: aynı anda tek ses; sıra isabet → batış → kaptan
let voT=0;
function voice(k,d,force){const now=performance.now();if(KS.voiceBusy()&&k!=='zafer'&&k!=='yenilgi')return;if(!force&&now<voT)return;voT=now+(force?0:7000);setTimeout(()=>{const eb=window.EF?EF.bol():null;if(eb===null||eb>2)KS.play(`kaptan-${capName()}-${k}`,'vo');const F={isabet:['kahkaha',2600,'kf-laugh'],batti:['kizgin',2600,'kf-angry'],zafer:['kahkaha',0,'kf-laugh'],yenilgi:['uzgun',0,'kf-sad']}[k];if(F)setFace(...F)},d*1000)}
// isabet = sevinç (ben vurunca / batırınca), battı = kızgın (benim gemim batınca)
let oppShotT=0;window.kShot=(r,mine)=>{if(window.krOn&&krOn()){try{krShot(r,mine)}catch(e){}}else if(!mine&&performance.now()-oppShotT>600){oppShotT=performance.now();try{A().SFX.fire(r.w)}catch(e){}}if(!r.hit)return;if(mine){if(r.sunk)voice('isabet',2.1,true)}else if(r.sunk)voice('batti',2.1,true)};
// menüde hayvana dokun → ses + zıplama
{const pi=$('#petImg');if(pi){pi.style.pointerEvents='auto';pi.style.cursor='pointer';pi.addEventListener('click',()=>{if(pi.classList.contains('lock'))return;if(mkBusy||pi.dataset.flap)return;KS.play('hayvan-'+petName(),'vo');
 // hazırsa gerçek animasyon (hayvan-video.js), değilse eski hareket
 const n=petName();if(HC.oynat&&HC.oynat(pi,n,()=>{mkBusy=false},()=>{mkBusy=false;petEski(pi)})){mkBusy=true;if(n==='murekkep')setTimeout(()=>{if(mkBusy&&pi.classList.contains('vid'))KS.play('kraken-murekkep','fx',{v:.6})},1150);return}petEski(pi)})}}
function petEski(pi){if(petName()==='papagan'&&!pi.dataset.flap){pi.dataset.flap=1;const a=pi.src,b='img/papagan-kanat.webp';let k=0;const t=setInterval(()=>{pi.src=(k%2===0)?b:a;k++;if(k>=9){clearInterval(t);pi.src=a;delete pi.dataset.flap}},110);return}if(window.MK_DIVE&&petName()==='maymun'){monkeyDive(pi);return}if(petName()==='murekkep'&&HC.puskur(pi,()=>{mkBusy=false})){mkBusy=true;return}petJoy(pi)}

// Maymun: dokununca yukarıdan ip sarkar, maymun ipe tutunup sallanır, denize düşer, güverteye tırmanır, ıslak/üzgün durur, sonra normale döner
let mkBusy=false;
// dokununca (papağan dışındakiler) sevinç pozuna geçip iki kez zıplar, sonra normal hale döner; iguananın sevinç resmi sağa baktığı için aynalanır
// (suya düşme animasyonu monkeyDive kapalı: window.MK_DIVE)
function petJoy(pi){if(mkBusy)return;mkBusy=true;const p=petName(),a=pi.src,im=new Image();im.src=`img/${p}-sevinc.webp`;
 const j=()=>{pi.classList.remove('kjump');void pi.offsetWidth;pi.classList.add('kjump')},bit=()=>{pi.classList.remove('kjump','kters');mkBusy=false};
 let gec=false;const poz=im.decode?im.decode().then(()=>{if(!gec&&pi.src===a){pi.src=im.src;pi.classList.toggle('kters',p==='iguana')}},()=>{}):Promise.resolve();
 Promise.race([poz,new Promise(r=>setTimeout(r,500))]).then(()=>{gec=true;const b=pi.src;j();setTimeout(()=>{if(pi.src===b)j()},700);setTimeout(()=>{if(pi.src===b)pi.src=a;bit()},1500)})}
function monkeyDive(pi){if(mkBusy)return;mkBusy=true;const sc=document.getElementById('scene');if(!sc){mkBusy=false;return}
 const mk=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;sc.appendChild(e);return e};
 const SR=()=>sc.getBoundingClientRect();
 const pr=pi.getBoundingClientRect(),s0=SR();const px=(pr.left+pr.width/2-s0.left)/s0.width*100,pt=(pr.top-s0.top)/s0.height*100,ph=pr.height/s0.height*100,pb=(pr.bottom-s0.top)/s0.height*100;
 // ip + asılı maymun (üstten dönen kol)
 const arm=mk('div','kmarm');arm.style.left=px+'%';arm.style.height=(pt+ph*0.35+6)+'%';
 const rope=document.createElement('i');rope.className='kmrope';arm.appendChild(rope);
 const hang=document.createElement('img');hang.className='kmhang';hang.src='img/maymun-asili.webp';hang.style.height=(ph/(pt+ph*0.35+6)*100*0.95)+'%';arm.appendChild(hang);
 rope.animate([{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{duration:550,easing:'cubic-bezier(.3,1.3,.6,1)',fill:'forwards'});
 const W=ms=>new Promise(r=>setTimeout(r,ms));
 (async()=>{try{
  await W(560);
  // maymun ipe sıçrar
  pi.style.visibility='hidden';hang.style.opacity='1';
  hang.animate([{transform:'translate(-50%,40%) scale(.9)'},{transform:'translate(-50%,0) scale(1)'}],{duration:260,easing:'ease-out'});
  await W(260);
  const sw=arm.animate([{transform:'rotate(0deg)'},{transform:'rotate(-16deg)'},{transform:'rotate(20deg)'},{transform:'rotate(-12deg)'},{transform:'rotate(26deg)'}],{duration:1900,easing:'ease-in-out',fill:'forwards'});
  await sw.finished;
  // bırakır: uçan maymun asılı olanın yerinden başlar
  const hr=hang.getBoundingClientRect(),s1=SR();hang.style.opacity='0';
  const fly=mk('img','kmfly');fly.src='img/maymun-saskin.webp';
  const fx=(hr.left+hr.width/2-s1.left)/s1.width*100,fy=(hr.top+hr.height/2-s1.top)/s1.height*100;
  fly.style.left=fx+'%';fly.style.top=fy+'%';fly.style.height=(hr.height/s1.height*100)+'%';
  arm.animate([{transform:'rotate(26deg)'},{transform:'rotate(0deg)'}],{duration:500,fill:'forwards'});
  rope.animate([{transform:'scaleY(1)'},{transform:'scaleY(0)'}],{duration:700,delay:200,easing:'ease-in',fill:'forwards'});
  const tx=px-3,ty=pt+5; // deniz: maymunun sol arkası, ufka yakın
  await fly.animate([{transform:'translate(-50%,-50%) scale(1) rotate(0)',offset:0},{transform:`translate(calc(-50% + ${(tx-fx)*0.5/100*SR().width}px),calc(-50% - ${0.12*SR().height}px)) scale(.75) rotate(-120deg)`,offset:.45},{transform:`translate(calc(-50% + ${(tx-fx)/100*SR().width}px),calc(-50% + ${(ty-fy)/100*SR().height}px)) scale(.5) rotate(-300deg)`,offset:1}],{duration:800,easing:'ease-in',fill:'forwards'}).finished;
  fly.remove();
  const sp=mk('div','kmsplash');sp.style.left=tx+'%';sp.style.top=ty+'%';
  try{KS.play('savas-iska','fx',{v:.9})}catch(e){}
  await W(1500);sp.remove();arm.remove();
  // güverteye tırmanır (korkuluğun arkasından yükselir)
  const box=mk('div','kmclimb');box.style.left=px+'%';box.style.top=(pb-ph*1.05)+'%';box.style.height=(ph*1.05)+'%';
  const up=document.createElement('img');up.src='img/maymun-uzgun.webp';box.appendChild(up);
  await up.animate([{transform:'translate(-50%,105%)'},{transform:'translate(-50%,40%) rotate(-6deg)',offset:.5},{transform:'translate(-50%,0) rotate(0)'}],{duration:1100,easing:'ease-out',fill:'forwards'}).finished;
  // damlalar
  for(let k=0;k<9;k++){const d=document.createElement('b');d.className='kmdrop';d.style.left=(25+Math.random()*50)+'%';d.style.top=(30+Math.random()*40)+'%';d.style.animationDelay=(k*0.28)+'s';box.appendChild(d)}
  await W(2800);
  box.animate([{opacity:1},{opacity:0}],{duration:250,fill:'forwards'});pi.style.visibility='';pi.classList.remove('kjump');void pi.offsetWidth;pi.classList.add('kjump');
  await W(260);box.remove();
 }catch(e){}finally{pi.style.visibility='';for(const e of sc.querySelectorAll('.kmarm,.kmfly,.kmsplash,.kmclimb'))e.remove();mkBusy=false}})()}
{for(const f of ['maymun-sevinc']){const i=new Image();i.src='img/'+f+'.webp'}}
{const pre=new Image();pre.src='img/papagan-kanat.webp'}
// pencere aç/kapa sesleri
document.querySelectorAll('.overlay,.mov').forEach(o=>{if(o.id==='ov')return;let was=o.classList.contains('hidden');new MutationObserver(()=>{const h=o.classList.contains('hidden');if(h!==was){was=h;KS.play(h?'menu-pencere-kapa':'menu-pencere-ac','fx',{v:.8})}}).observe(o,{attributes:true,attributeFilter:['class']})});
// her düğmeye ahşap düğme sesi (aynı anda gelen ikinci ses yutulur)
document.addEventListener('click',e=>{const b=e.target.closest('button,.mb');if(b&&!b.closest('.cell'))KS.play('menu-dugme','fx',{v:.8})},true);
// ayarlar: 4 kaydırıcı
for(const k of ['mus','amb','fx','vo']){const r=$('#v_'+k),n=$('#vn_'+k);if(!r)continue;const show=()=>{n.textContent=r.value};r.value=Math.round(KS.vol(k)*100);show();
 r.addEventListener('input',()=>{KS.init();KS.setVol(k,r.value/100);show()});r.addEventListener('change',()=>{if(k==='fx')KS.play('menu-dugme');if(k==='vo')KS.play(`kaptan-${capName()}-isabet`,'vo')})}
// maç bulundu / savaş başlıyor
{let wasG=false;setInterval(()=>{const g=document.body.classList.contains('ingame');if(g&&!wasG)KS.play('menu-gong','fx',{v:.8});wasG=g},500)}

// logo yazısı tahtanın kavisine otursun: harfler tek tek kavis üzerinde
function arc(el,A,deg){if(!el||el.dataset.arc)return;const tx=el.textContent;el.dataset.arc=1;const n=tx.length,h=(n-1)/2;el.textContent='';
 [...tx].forEach((ch,i)=>{const t=h?(i-h)/h:0,sp=document.createElement('i');sp.textContent=ch===' '?' ':ch;sp.style.transform=`translateY(${(A*t*t).toFixed(3)}em) rotate(${(deg*t).toFixed(2)}deg)`;el.append(sp)})}
document.querySelectorAll('.mlogo b,.glogo b').forEach(b=>arc(b,.22,5));
document.querySelectorAll('.mlogo span,.glogo span').forEach(b=>arc(b,.2,7));
// küçük telefonda görevler: mini düğmeye basınca ortada açılır pencere
{const T=$('#tasks'),O=$('#tOpen'),X=$('#tClose'),small=()=>matchMedia('(max-height:420px) and (orientation:landscape)').matches;
 if(T&&O){O.addEventListener('click',e=>{if(small()){T.classList.add('pop');T.classList.remove('hidden');O.classList.remove('hidden')}},true);
  X&&X.addEventListener('click',()=>{if(T.classList.contains('pop')){T.classList.remove('pop');setTimeout(()=>{T.classList.add('hidden');O.classList.remove('hidden')},0)}},true);
  document.addEventListener('pointerdown',e=>{if(T.classList.contains('pop')&&!T.contains(e.target)&&!O.contains(e.target))T.classList.remove('pop')})}}
window.kAfter=after;
function after(){const a=A(),me=a.me,lang=a.lang;if(!me){return}const st=a.sim();const over=st&&st.winner;
 const m=mapFor();if(m!==curMap){curMap=m;mapbg.style.backgroundImage=`url(img/harita-${m}.webp?v=2)`;document.body.dataset.kmap=m;lamps()}
 document.body.classList.toggle('kbattle',!!st&&document.body.classList.contains('battle'));
 fleet(st);
 if(st){const V=vis(),vh=V.hits(st),smv=[...st.sunkMe].filter(id=>{const sh=(me.ships||[]).find(x=>x.id===id);return !(sh&&sh.c.some(x=>V.hid.has(x)))}).length;const s={h:st.hits.opp.size,m:st.miss.opp.size,so:st.sunkOpp.size,hm:vh.size,sm:smv};
  if(last&&last.round===me.round){
   if(s.sm>last.sm)setPose('sad',2600);else if(s.hm>last.hm)setPose('fear',2000);
   else if(s.so>last.so||s.h>last.h)setPose('hit',2000);else if(s.m>last.m)setPose('miss',1800)}
  last={...s,round:me.round};
  const ban=$('#banner'),myTurn=st.turn==='me'&&!over&&(!ban||ban.classList.contains('my'));
  if(over)setPose(st.winner==='me'?'win':'sad',0);else if(!poseT||pose===null){pose=myTurn?'aim':null}
  const f=$('#kFire');f.classList.toggle('on',myTurn);f.querySelector('span').textContent=myTurn?(lang==='de'?"FEUER!":lang==='ru'?'ОГОНЬ!':lang==='en'?'FIRE!':'ATEŞ!'):(lang==='de'?"Warte…":lang==='ru'?'Ждём…':lang==='en'?'Wait…':'Bekle…');
 }else{last=null;pose=null}
 paint()}
// minimap: düşman/benim küçük tahtayı kmap konumuna taşı (CSS ile), tıklama mevcut koddan
})();
// ana menü: ufuktaki gemiye dokununca batar, sonra yenisi gelir (Melih 2026-12-14)
(()=>{const sc=document.getElementById('scene');if(!sc)return;
 const w=document.createElement('div');w.id='kship';w.innerHTML='<i><em class="g"></em><div class="sm">'+'<span></span>'.repeat(5)+'</div><span class="f f1"></span><span class="f f2"></span><span class="pf"></span><b></b><div class="db">'+'<span></span>'.repeat(5)+'</div></i>';sc.appendChild(w);
 let busy=false;
 const cn=document.createElement('div');cn.id='kcan';cn.innerHTML='<i class="mz"></i><i class="ball"></i>';sc.appendChild(cn);
 function fireCannon(){cn.classList.remove('shoot');void cn.offsetWidth;cn.classList.add('shoot');setTimeout(()=>cn.classList.remove('shoot'),1200)}
 function sink(){if(busy)return;busy=true;const A_=window.KAPI;fireCannon();
  try{const KS=window.KS;KS.init();KS.play('savas-top','fx',{v:.6})}catch(e){}
  // kıymıklar: her atışta farklı yöne savrulsun (gemi boyuna göre px)
  const sw=w.getBoundingClientRect().width||60;w.querySelectorAll('.db span').forEach((d,k)=>{const a=-Math.PI*(.15+.7*Math.random()),r=sw*(.25+.35*Math.random());d.style.setProperty('--x',(Math.cos(a)*r).toFixed(1)+'px');d.style.setProperty('--y',(Math.sin(a)*r).toFixed(1)+'px');d.style.animationDelay=(k*15)+'ms'});
  setTimeout(()=>{try{const KS=window.KS;KS.play('savas-isabet','fx',{v:.7});KS.play('savas-yangin','fx',{d:.3,v:.45});KS.play('savas-batis','fx',{d:1.4,v:.8})}catch(e){}w.classList.add('hit')},450);
  setTimeout(()=>w.classList.add('down'),1500);
  setTimeout(()=>{w.classList.remove('hit','down');w.classList.add('gone')},10900);
  setTimeout(()=>{w.classList.remove('gone');w.classList.add('come');setTimeout(()=>{w.classList.remove('come');busy=false},6100)},13100)}
 document.addEventListener('pointerdown',e=>{if(document.body.classList.contains('ingame'))return;
  const lob=document.getElementById('lobby');if(lob&&(lob.classList.contains('hidden')||getComputedStyle(lob).display==='none'))return;
  // sadece menünün kendisine dokununca: üstte hikaye haritası ya da başka ekran açıksa top ateş etmez
  const h=e.target;if(h!==document.body&&h!==document.documentElement&&!sc.contains(h)&&!(lob&&lob.contains(h)))return;
  if(e.target.closest('button,a,input,select,textarea,label,.overlay:not(.hidden),.mov,[role=dialog],#tasks,.ricon,.card,.tasks'))return;
  for(const el of [w,cn]){const r=el.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){sink();return}}},true);
})();
/* SADE SAVAŞ EKRANI (deneme): koordinatlar + başlıklar */
(function(){
 const T={tr:['Filom','Düşman suları'],en:['My fleet','Enemy waters'],ru:['Мой флот','Воды врага'],de:["Meine Flotte", "Feindliche Gewässer"]};
 function add(){const L=window.krOn&&krOn()?EF.Y.tahta:T[(window.KAPI&&KAPI.lang)||'tr']||T.tr;
  [['#sideMine',0],['#sideEnemy',1]].forEach(([s,i])=>{const sd=document.querySelector(s);if(!sd)return;const gw=sd.querySelector('.gw');if(!gw)return;{const tg=gw.querySelector('.ktag');if(tg){if(tg.textContent!==L[i])tg.textContent=L[i];return}}
   gw.insertAdjacentHTML('beforeend','<div class="kco kc">'+[...Array(10)].map((_,k)=>'<b>'+(k+1)+'</b>').join('')+'</div><div class="kco kr">'+[...'ABCDEFGHIJ'].map(c=>'<b>'+c+'</b>').join('')+'</div><div class="ktag">'+L[i]+'</div>')})}
 function turn(){const e=document.querySelector('#sideEnemy .board'),m=document.querySelector('#sideMine');const en=document.querySelector('#sideEnemy');if(!e||!m)return;
  const my=!e.classList.contains('dim');en.classList.toggle('kturn',my);m.classList.toggle('kturn',!my)}
 setInterval(()=>{add();turn()},400);
})();
/* ana menü: ufukta uçan martılar (deneme) */
(()=>{const sc=document.getElementById('scene');if(!sc)return;const g=document.createElement('div');g.id='kgull';
 const B=[[64,29,1.0,26,0],[71,33,.8,31,-6],[87,27,.9,23,-12],[79,35,.65,35,-3],[92,31,.7,28,-18]];
 g.innerHTML=B.map(([x,y,s,d,dl])=>`<i style="left:${x}%;top:${y}%;--s:${s};animation-duration:${d}s;animation-delay:${dl}s"><svg viewBox="0 0 40 16" style="animation-duration:${(.5+s*.25).toFixed(2)}s"><path d="M2 9 Q10 1 20 9 Q30 1 38 9" /></svg></i>`).join('');
 sc.appendChild(g)})();

/* bildirimler: yalnızca en yenisi görünsün (üst üste binmesin) */
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.classList&&n.classList.contains('toast'))document.querySelectorAll('body>.toast').forEach(t=>{if(t!==n)t.remove()})}).observe(document.body,{childList:true});
/* savaşta konuşma parşömenleri ızgarayı kapatmasın: benimki kum saati ile silahların arasında, rakibinki küçük haritanın üstünde */
window.kBub=b=>{const s=b.style,h=document.getElementById('kHour').getBoundingClientRect(),p=document.getElementById('kpanel').getBoundingClientRect(),w=document.getElementById('wbar').getBoundingClientRect(),g=document.body.classList;
 for(const k of ['left','right','top','bottom','maxWidth','fontSize','transform','width','textAlign'])s[k]='';
 if(!g.contains('battle')||!h.width||!p.width)return;
 const cx=h.left+h.width/2,me=b.id==='bubMe',alt=w.height?w.top:innerHeight-60,yer=alt-h.bottom;
 const set=(k,v)=>s.setProperty(k,v,'important');
 set('right','auto');set('bottom','auto');set('transform','none');set('width','max-content');set('max-width',Math.max(140,2*(p.left-cx-6))+'px');set('left','0px');set('top','0px');
 set('text-align','center');for(let f=innerHeight>520?20:15;f>=11;f--){set('font-size',f+'px');if(b.offsetHeight<=yer)break}
 set('left',Math.round(cx-b.offsetWidth/2)+'px');
 set('top',Math.round(me?h.bottom+Math.max(0,(yer-b.offsetHeight)/2):document.getElementById('btxt').getBoundingClientRect().bottom)+'px')};
/* dürbünden bakış: pirinç çerçeveli mercek 3x3 alanı gezer, denizi büyütür, sonra alanın tamamını içine alır */
window.kRadar=(board,cx,cy,w)=>{const L=document.getElementById('fxl'),lo=L.getBoundingClientRect(),br=board.getBoundingClientRect(),mb=document.getElementById('kmapbg'),R=1.55,Z=1.35;
 const k=document.createElement('div');k.className='kdur';k.style.cssText=`left:${cx}px;top:${cy}px;--w:${w}px`;k.innerHTML='<i class="los"></i><div class="cer"><div class="cam"><div class="dun"></div></div></div>';
 const cer=k.querySelector('.cer'),dun=k.querySelector('.dun'),m=mb.cloneNode(),b=board.cloneNode(true),cs=getComputedStyle(mb);
 m.removeAttribute('id');m.style.cssText=`position:absolute;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;background:${cs.background};filter:${cs.filter}`;
 b.removeAttribute('id');b.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));b.querySelectorAll('.aimr,.aimc,.aimx,.radar').forEach(e=>e.remove());b.classList.remove('aim','shake');
 for(const [a,v] of [['position','absolute'],['left',br.left+'px'],['top',br.top+'px'],['width',br.width+'px'],['height',br.height+'px'],['margin','0'],['transform','none']])b.style.setProperty(a,v,'important');
 dun.append(m,b);L.append(k);
 // [süre, x, y, yarıçap] kare cinsinden
 const D=[[.25,-.8,-.7,.95],[.32,.8,-.5,.95],[.32,-.7,.7,.95],[.32,0,0,R],[.2,0,0,R],[.25,0,0,R]],T=D.reduce((s,d)=>s+d[0],0),t0=performance.now();
 const kare=()=>{if(!k.isConnected)return;const t=(performance.now()-t0)/1000;if(t>=T){k.remove();return}
  let a=[0,-.8,-.7,.5],u=t,i=0;while(u>D[i][0]){u-=D[i][0];a=D[i++]}
  const d=D[i],e=(1-Math.cos(Math.PI*u/d[0]))/2,n=q=>a[q]+(d[q]-a[q])*e,x=n(1)*w,y=n(2)*w,s=n(3)/R;
  k.style.opacity=Math.min(1,t/.2,(T-t)/.25);cer.style.transform=`translate(${x}px,${y}px) scale(${s})`;
  dun.style.transform=`scale(${Z/s}) translate(${-(lo.left+cx+x)}px,${-(lo.top+cy+y)}px)`;requestAnimationFrame(kare)};kare();
 return T*1000};
/* kırmızı çarpı pencerenin köşesinde sabit: kaydırılan içeriğin dışında durur, düğmelerin üstüne binmez */
document.querySelectorAll('.mbox>.mclose,.ovbox.lb>.mclose').forEach(x=>{const k=x.parentElement,c=document.createElement('div');c.className='kcerc'+(k.classList.contains('lb')?' lb2':'');k.before(c);c.append(k,x)});
/* canlı deniz */
(()=>{const sc=document.getElementById('scene');if(!sc||document.getElementById('ksea'))return;const s=document.createElement('div');s.id='ksea';s.innerHTML='<i class="w w1"></i><i class="w w2"></i><i class="d d1"></i><i class="d d2"></i><i class="g g1"></i><i class="g g2"></i>';const bg=sc.querySelector('.sbg');bg?bg.after(s):sc.prepend(s)})();
/* hız: eski oyunun WebGL denizi korsanda gizli (#ocean display:none) ama her karede çiziliyordu; kapat */
try{const O=window.__ocean;if(O){O.stop();O.start=()=>{}}}catch(e){}
