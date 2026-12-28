/* ===== HAYVAN VİDEOLARI: hayvana dokununca oynayan gerçek animasyon (Gemini videosu, zemini silinmiş) =====
   video/<ad>-dokun.mp4: üst yarısı renk, alt yarısı saydamlık (video_kes.py üretir). WebGL ikisini birleştirir.
   kutu: videonun yeri, hayvanın boyuna oranla [ortadan sol, üstten, en, boy] (video_kes.py yazar). hiz: oynatma hızı.
   yol: hayvan sahnede sağa sola da gidiyorsa [videonun karesi, hayvan boyu cinsinden kayma]; korsanın arkasından geçer.
   HC.oynat(img, ad, bitince, olmazsa) → video hazır değilse false döner, çağıran canlı resme küçük bir hareket yaptırır. */
(function(){
const V=HC.videolar={papagan:{kutu:[-1.0258,-.5968,2.3516,1.6113],hiz:1.25},
 maymun:{kutu:[-.676,-.6915,1.3534,1.7891],hiz:1.2},
 kedi:{kutu:[-0.8589,-0.1081,1.7589,2.2234],hiz:1.25,
  yol:[[18,0],[27,-0.3],[31,-0.55],[63,-4.25],[69,-4.55],[73,-4.5],[76,-4.2],[116,0.22],[121,0.42],[126,0.38],[134,0]]},
 iguana:{kutu:[-1.0113,-.3452,2.5524,1.3548],hiz:1.3},
 murekkep:{kutu:[-0.9589,-0.7321,1.9071,1.8643],hiz:1.3}};
const B=document.body,az=matchMedia('(prefers-reduced-motion:reduce)'),D={};let gl=null,cv,U={},olu=false,oynuyor=false;
const VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec2 px,go;uniform vec4 gr;uniform float isik;
float A(vec2 q){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return smoothstep(.05,.95,texture2D(s,vec2(q.x,clamp(q.y*.5+.5,.5+px.y,1.-px.y))).r);}
void main(){float a=A(v),g=0.;vec3 c=texture2D(s,vec2(v.x,min(v.y*.5,.5-px.y))).rgb*isik;vec2 q=v-go;
 for(int i=0;i<8;i++){float t=float(i)*.7854;g+=A(q+vec2(cos(t),sin(t))*px*vec2(7.,14.));}g=(g+A(q)*2.)*.1*gr.a*(1.-a);
 gl_FragColor=vec4(c*a+gr.rgb*g,a+g);}`;
function kur(){cv=document.createElement('canvas');cv.className='pvideo';cv.setAttribute('aria-hidden','true');gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return false;
 const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(P,h)}
 gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))return false;gl.useProgram(P);for(const n of ['px','go','gr','isik'])U[n]=gl.getUniformLocation(P,n);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();olu=true});return true}
const olur=()=>!olu&&!az.matches&&!B.classList.contains('gfxlo');
// seçili hayvanın videosunu menü boştayken önceden indir
HC.videoHazirla=ad=>{if(!V[ad]||D[ad]||!olur())return;const d=D[ad]={v:null},v=document.createElement('video');v.muted=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';
 const url=`video/${ad}-dokun.mp4?v=1`,duz=()=>{v.onerror=()=>setTimeout(()=>{delete D[ad]},20000);v.src=url;v.load();d.v=v};
 fetch(url).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{v.onerror=duz;v.src=URL.createObjectURL(b);v.load();d.v=v}).catch(duz); // blob açılmazsa dosyanın kendisi
 if(!gl)setTimeout(()=>{if(!gl&&!olu)try{if(!kur())olu=true}catch(e){olu=true}},700)};
HC.videoGelir=ad=>!!V[ad]&&olur();HC.videoHazir=ad=>!!(D[ad]&&D[ad].v&&D[ad].v.readyState>=3);
const kay=(Y,n)=>{let i=1;while(i<Y.length-1&&Y[i][0]<n)i++;const a=Y[i-1],b=Y[i],t=Math.max(0,Math.min(1,(n-a[0])/(b[0]-a[0])));return a[1]+(b[1]-a[1])*t};
function ciz(v,k){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);const w=v.videoWidth,h=v.videoHeight/2,n=B.classList.contains('gece');
 if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.uniform2f(U.px,1/w,.5/h);gl.uniform2f(U.go,0,n?0:.045/k[3]);gl.uniform4f(U.gr,n?.35:0,n?.5:0,n?.8:0,n?.38:.3);gl.uniform1f(U.isik,n?.88:1);
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
// iPhone ilk karede bazen boş görüntü verir: tuval gerçekten dolmadan hayvan gizlenmez
const dolu=()=>{const w=cv.width,p=new Uint8Array(w*4);gl.readPixels(0,cv.height*.3|0,w,1,gl.RGBA,gl.UNSIGNED_BYTE,p);let n=0;for(let i=3;i<p.length;i+=4)if(p[i]>200)n++;return n>w*.04};
HC.oynat=(pi,ad,bit,olmaz)=>{const o=V[ad],d=D[ad],ust=pi.offsetParent;if(!o||oynuyor||!olur()||!gl||!d||!d.v||!ust){HC.videoHazirla(ad);return false}
 const v=d.v,h=pi.offsetHeight,k=o.kutu,src=pi.src,W=ust.offsetWidth,H=ust.offsetHeight,c=cv.style;oynuyor=true;let bitti=false,ilk=true;
 c.left=(pi.offsetLeft+k[0]*h)/W*100+'%';c.top=(pi.offsetTop+k[1]*h)/H*100+'%';c.width=k[2]*h/W*100+'%';c.height=k[3]*h/H*100+'%';c.transform='';{const a=pi.parentNode,q=o.yol?a.querySelector(':scope>.hero2'):null;if(cv.parentNode!==a||cv.nextSibling!==q)a.insertBefore(cv,q)}
 const son=basarili=>{if(bitti)return;bitti=true;oynuyor=false;B.classList.remove('kyerde');clearTimeout(z);v.pause();pi.classList.remove('vid');cv.classList.remove('acik');basarili?bit&&bit():olmaz&&olmaz()};
 let z=setTimeout(()=>son(false),1500); // ilk kare gelmezse canlı resme dön
 const kare=()=>{if(bitti)return;if(pi.src!==src||pi.classList.contains('sw')||!B.classList.contains('inmenu')||olu){son(true);return}
  if(v.readyState>=2){try{ciz(v,k)}catch(e){son(!ilk);return}if(o.yol){const n=v.currentTime*24,Y=o.yol;c.transform=`translateX(${(kay(Y,n)/k[2]*100).toFixed(2)}%)`;B.classList.toggle('kyerde',n>Y[0][0]&&n<Y[Y.length-1][0])}
   if(ilk&&!v.paused&&dolu()){ilk=false;cv.classList.add('acik');pi.classList.add('vid');clearTimeout(z);z=setTimeout(()=>son(true),(v.duration/o.hiz+1.5)*1000)}}
  if(v.ended||v.currentTime>=v.duration-.03){son(true);return}sira()};
 const sira=()=>requestAnimationFrame(kare);
 v.currentTime=0;v.playbackRate=v.defaultPlaybackRate=o.hiz;const p=v.play();if(p&&p.catch)p.catch(()=>son(false));sira();return true};
const pi=document.getElementById('petImg');if(!pi)return;
const bak=()=>{const m=/hayvan-(\w+)-menu\.webp$/.exec(pi.src);if(m&&V[m[1]]&&B.classList.contains('inmenu')&&!pi.classList.contains('lock'))HC.videoHazirla(m[1])};
new MutationObserver(()=>{if(performance.now()>4000)setTimeout(bak,400)}).observe(pi,{attributes:true,attributeFilter:['src','class']});
// açılışı yormasın diye menü geldikten biraz sonra
if(document.readyState==='complete')setTimeout(bak,3500);else addEventListener('load',()=>setTimeout(bak,3500));
})();
