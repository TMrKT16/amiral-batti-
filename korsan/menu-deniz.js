/* ===== MENÜ DENİZİ: ana menünün arkasında kesintisiz dönen gerçek deniz videosu =====
   Video hazır olana kadar (ya da açılmazsa) eski resim ve #ksea kalır. Ufuktaki gemi (#kship), martılar ve hayvan videonun üstündedir.
   Üretim: korsan/menu-video/gunduz_yap.py.
   Gece (Efendi): gece_yap.py. Fenerler ve ay ışığı videonun içinde, o yüzden video açıkken gece.js'in fenerleri gizlenir (korsan.css sonu). */
(()=>{const sc=document.getElementById('scene'),B=document.body,V={gun:'video/menu-gunduz.mp4?v=1',gece:'video/menu-gece.mp4?v=1'};if(!sc)return;
const az=matchMedia('(prefers-reduced-motion:reduce)'),D={};let hazir=false,acik='';
const olur=()=>!az.matches&&!B.classList.contains('gfxlo')&&!(navigator.connection&&navigator.connection.saveData);
const gorunur=()=>B.classList.contains('inmenu')&&!B.classList.contains('hkstory')&&!B.classList.contains('hkplay')&&!document.hidden;
function yap(ad){const v=D[ad]=document.createElement('video');v.className='mdeniz';v.muted=v.loop=v.playsInline=true;v.disablePictureInPicture=true;
 for(const a of ['muted','loop','playsinline','aria-hidden'])v.setAttribute(a,a==='aria-hidden'?'true':'');v.preload='auto';
 const u=V[ad],duz=()=>{v.onerror=()=>{v.onerror=null;v.classList.remove('acik');v.bozuk=true;bak()};v.src=u;bak()};
 // resim gerçekten akmaya başlamadan gösterme (iPhone ilk karede boş görüntü verebilir)
 v.addEventListener('timeupdate',()=>{if(!v.oynadi&&v.currentTime>.08&&v.readyState>=2){v.oynadi=true;bak()}});
 const k=sc.querySelector('#ksea')||sc.querySelector('.sbg');k.after(v);
 fetch(u).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.onerror=duz;v.src=URL.createObjectURL(b);bak()}).catch(duz)}
function bak(){if(!hazir)return;const ad=B.classList.contains('gece')?'gece':'gun',g=olur()&&V[ad]?ad:'';if(g&&!D[g]&&gorunur())yap(g);
 for(const n in D){const v=D[n],s=n===g&&!v.bozuk;v.classList.toggle('acik',s&&!!v.oynadi);
  if(s&&gorunur()&&v.src){if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{})}}else if(!v.paused)v.pause()}
 const o=g&&D[g]&&D[g].oynadi&&!D[g].bozuk?g:'';if(o!==acik){acik=o;clearTimeout(bak.z);if(o)bak.z=setTimeout(()=>B.classList.add('denizvar'),900);else B.classList.remove('denizvar')}}
new MutationObserver(bak).observe(B,{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',bak);az.addEventListener&&az.addEventListener('change',bak);
// düşük pil modunda kendiliğinden başlamaz: ilk dokunuşta yine dene
document.addEventListener('pointerup',()=>{const v=D[acik||'gun'];if(v&&v.paused)bak()},{passive:true});
const bas=()=>setTimeout(()=>{hazir=true;bak()},1500);if(document.readyState==='complete')bas();else addEventListener('load',bas)})();
