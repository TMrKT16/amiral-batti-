/* ===== MAÇ SONU VİDEOLARI: kazanınca/kaybedince korsan (SV) ve hayvan (SP) canlanır (Gemini videosu, zemini silinmiş) =====
   video/<kaptan|hayvan>-<ad>-<zafer|yenilgi>.mp4: üst yarısı renk, alt yarısı saydamlık (mac-sonu-video/kaptan_kes.py ve hayvan_kes.py üretir), durmadan başa döner.
   kutu: duran resmin boyuna oranla [ortadan sol, en, boy, alttan taşan].
   Video hazır değilse, düşük grafikte ya da "hareketi azalt" açıksa eski resim kalır. */
(function(){
const KV={'kizilsakal-zafer':[-.4414,.8966,1.0321],'kizilsakal-yenilgi':[-.3878,.8956,1.0561],
 'firtina-zafer':[-.4598,.9229,1.0918],'firtina-yenilgi':[-.3786,.7585,1.0513],
 'genc-zafer':[-.4489,.7869,1.0579],'genc-yenilgi':[-.3037,.7077,1.0148],
 'yasli-zafer':[-.4361,.8136,1.0331],'yasli-yenilgi':[-.3739,.8011,1.0147],
 'efendi-zafer':[-.4814,1.0074,1.1495],'efendi-yenilgi':[-0.3972,0.7875,1.0277]};
const HV={'maymun-zafer':[-.6388,1.2562,1.1625,.0725],'kedi-zafer':[-.4725,1.0275,1.0912,.0687],'iguana-zafer':[-.49,.975,1.08,.065],'papagan-zafer':[-.7975,1.5525,1.125,.065],'murekkep-zafer':[-.6688,1.335,1.095,.0725],
 'maymun-yenilgi':[-0.5262,0.9712,1.0875,0.0725],'kedi-yenilgi':[-0.4912,1.17,1.11,0.0725],'iguana-yenilgi':[-0.4525,0.9,1.1138,0.0687],'papagan-yenilgi':[-0.8313,1.635,1.1025,0.0725],'murekkep-yenilgi':[-0.6613,1.32,1.11,0.0725]};
const B=document.body,az=matchMedia('(prefers-reduced-motion:reduce)'),HEP=[];
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 px;
void main(){float a=smoothstep(.05,.95,texture2D(s,vec2(v.x,clamp(v.y*.5+.5,.5+px.y,1.-px.y))).r);gl_FragColor=vec4(texture2D(s,vec2(v.x,min(v.y*.5,.5-px.y))).rgb*a,a);}`;
/* onek: dosya adı başı; sec: yerini aldığı resim; orta, alt, boy: o resmin sahnedeki yeri (%); yedek: video oynayamazsa çağrılır */
function oynatici(V,{onek,sec,sinif,orta,alt,boy}){const D={},kotu={};let gl=null,cv,px,olu=false,sira=0,simdi='';
function kur(){cv=document.createElement('canvas');cv.className=sinif;cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return false;
 const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(P,h)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return false;gl.useProgram(P);px=gl.getUniformLocation(P,'px');
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();olu=true;dus()});return true}
const olur=()=>!olu&&!az.matches&&!B.classList.contains('gfxlo');
// savaş başlayınca çağrılır ki maç bitene kadar insin; iki korsandan fazlası bellekte tutulmaz
const hazirla=ad=>{if(!V[ad]||!olur())return null;if(D[ad])return D[ad];if(Date.now()-(kotu[ad]||0)<20000)return null;
 const v=document.createElement('video');v.muted=v.playsInline=v.loop=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';D[ad]=v;
 const url=`video/${onek}-${ad}.mp4?v=1`,at=()=>{if(D[ad]===v){delete D[ad];kotu[ad]=Date.now();if(simdi===ad)dus()}},duz=()=>{v.onerror=at;v.src=url;v.load()};
 fetch(url).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.onerror=duz;v.src=URL.createObjectURL(b);v.load()}).catch(duz);return v};
const birak=ad=>{const v=D[ad];if(!v)return;delete D[ad];v.onerror=null;const u=v.src;v.pause();v.removeAttribute('src');v.load();if(u.startsWith('blob:'))URL.revokeObjectURL(u)};
// tuval gerçekten dolmadan duran resim gizlenmez (iPhone ilk karede boş görüntü verebiliyor)
const dolu=()=>{const w=cv.width,p=new Uint8Array(w*4);gl.readPixels(0,cv.height*.3|0,w,1,gl.RGBA,gl.UNSIGNED_BYTE,p);let n=0;for(let i=3;i<p.length;i+=4)if(p[i]>200)n++;return n>w*.15};
const dus=()=>{const o=simdi;S.dur();if(o&&S.yedek)S.yedek()};
const S={yedek:null,get calan(){return!!simdi&&!!D[simdi]&&D[simdi].readyState>=3},hazirla:c=>{for(const ad of Object.keys(D))if(!ad.startsWith(c+'-'))birak(ad);hazirla(c+'-zafer');hazirla(c+'-yenilgi')},
 bosalt(){if(!simdi)for(const ad of Object.keys(D))birak(ad)},
 hazir:ad=>!!D[ad]&&D[ad].readyState>=3,
 dur(){sira++;simdi='';for(const k in D)D[k].pause();if(cv){cv.classList.remove('acik');cv.remove()}document.querySelector(sec)?.classList.remove('vid')},
 oynat(ad){S.dur();const v=hazirla(ad),k=V[ad],im=document.querySelector(sec);if(!v||!im)return false;
  if(!gl)try{if(!kur())olu=true}catch(e){olu=true}if(olu)return false;
  simdi=ad;const ben=sira;let ilk=true,son=-1;cv.style.cssText=`left:calc(${orta}% + ${k[0]*boy}cqh);bottom:${alt-(k[3]||0)*boy}cqh;width:${k[1]*boy}cqh;height:${k[2]*boy}cqh`;im.after(cv);
  try{v.currentTime=0}catch(e){}const oyna=()=>{const p=v.play();if(p&&p.catch)p.catch(()=>{})};oyna();v.oncanplay=()=>{if(ben===sira&&v.paused&&!document.hidden)oyna()};
  const kare=()=>{if(ben!==sira)return;if(olu){dus();return}if(!B.classList.contains('kendon')){S.dur();return}
   if(v.readyState>=2&&v.currentTime!==son){son=v.currentTime;try{const w=v.videoWidth,h=v.videoHeight/2;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h);gl.uniform2f(px,1/w,.5/h)}
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(ilk&&dolu()){ilk=false;cv.classList.add('acik');im.classList.add('vid')}}catch(e){olu=true}}
   requestAnimationFrame(kare)};
  requestAnimationFrame(kare);return true}};
HEP.push(()=>{if(simdi&&D[simdi])D[simdi].play().catch(()=>{})});return S}
window.SV=oynatici(KV,{onek:'kaptan',sec:'#kend .kcap',sinif:'kcapv',orta:43.75,alt:0,boy:87});
window.SP=oynatici(HV,{onek:'hayvan',sec:'#kend .kani',sinif:'kpetv',orta:70.5,alt:34.8,boy:34.3});SP.yedek=()=>window.SH&&SH.bagla();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)HEP.forEach(f=>f())});
})();
