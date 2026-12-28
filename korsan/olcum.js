/* GEÇİCİ: açılıştaki donmayı telefonda bulmak için. Yalnız adresin sonunda ?olcum varsa yüklenir; hiçbir yere bilgi göndermez, sonucu ekrana yazar. */
(function(){
const bas=performance.now(),is=[],bos=[];let icte=0;
const say=(ad,f)=>function(...a){const t=performance.now();icte++;try{return f.apply(this,a)}finally{icte--;const d=performance.now()-t;if(d>25&&!icte)is.push([t,d,ad])}};
const sar=(o,k,ad)=>{if(o&&typeof o[k]==='function')o[k]=say(ad||k,o[k])};
for(const G of [window.WebGLRenderingContext,window.WebGL2RenderingContext])if(G)for(const k of ['texImage2D','readPixels','getProgramParameter','linkProgram','compileShader','drawElements','drawArrays','bufferData'])sar(G.prototype,k);
sar(HTMLCanvasElement.prototype,'getContext','tuval');sar(CanvasRenderingContext2D.prototype,'drawImage');sar(CanvasRenderingContext2D.prototype,'getImageData');
for(const k of ['load','play','pause'])sar(HTMLMediaElement.prototype,k,'video '+k);
for(const k of ['AudioContext','webkitAudioContext']){const C=window[k];if(!C)continue;sar(C.prototype,'decodeAudioData','ses çöz');sar(C.prototype,'resume','ses aç');sar(C.prototype,'suspend','ses kapat');
 window[k]=new Proxy(C,{construct:(T,a)=>say('ses kur',()=>new T(...a))()})}
sar(Storage.prototype,'setItem','kayıt');
// zamanlayıcı ve olaylar: hangi parça uzun sürdü
const adla=f=>{const m=/\/([\w-]+\.js|korsan\/?)[^:]*:(\d+)/.exec((new Error().stack||'').split('\n').slice(2).join('\n'));return (f.name||'')+' '+(m?m[1]+':'+m[2]:'')};
for(const k of ['setTimeout','setInterval','requestAnimationFrame']){const e=window[k];window[k]=function(f,...a){return typeof f==='function'?e.call(window,say2(k+' '+adla(f),f),...a):e.call(window,f,...a)}}
function say2(ad,f){return function(...a){const t=performance.now();try{return f.apply(this,a)}finally{const d=performance.now()-t;if(d>45)is.push([t,d,ad])}}}
let son=bas;const kare=window.requestAnimationFrame,q=()=>{const n=performance.now();if(n-son>140)bos.push([son,n-son]);son=n;kare(q)};kare(q);
const dok=[];addEventListener('pointerdown',()=>dok.push(Math.round(performance.now()/100)/10),true);
let kutu=null;const yaz=()=>{if(!kutu){kutu=document.createElement('pre');kutu.style.cssText='position:fixed;inset:6px 54px auto;z-index:99999;margin:0;max-height:94vh;overflow:auto;background:rgba(0,0,0,.88);color:#fff;font:11px/1.35 monospace;padding:8px;border-radius:8px;white-space:pre-wrap;user-select:none';kutu.onclick=()=>kutu.remove();document.body.append(kutu)}
 const sn=x=>(x/1000).toFixed(1);kutu.textContent='ÖLÇÜM (ekran görüntüsünü Claude\'a gönder, kapatmak için dokun)\nDonmalar: '+(bos.map(([t,d])=>`${sn(t)}. sn'de ${sn(d)} sn`).join(' | ')||'yok')+'\nDokunma: '+(dok.join(' ')||'yok')+'\nUzun işler:\n'+is.sort((a,b)=>b[1]-a[1]).slice(0,16).sort((a,b)=>a[0]-b[0]).map(([t,d,ad])=>`${sn(t)}  ${Math.round(d)} ms  ${ad}`).join('\n')};
setTimeout(yaz,25000);
})();
