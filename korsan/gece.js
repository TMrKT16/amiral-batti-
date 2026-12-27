// Efendi'nin gece menüsü: kgece(true) geceyi açar, kgece(false) gündüze döner
window.kgece=ac=>{const sc=document.getElementById('scene');if(!sc||!!ac===document.body.classList.contains('gece'))return;document.body.classList.toggle('gece',!!ac);
 const bg=sc.querySelector('.sbg');bg.src=ac?'img/arka-gece.webp':'img/arka.webp';let k=document.getElementById('kgece');
 if(!ac){k&&k.remove();return}if(k)return;k=document.createElement('div');k.id='kgece';
 const n=(c,x,y,s='')=>`<i class="${c}" style="left:${x}%;top:${y}%;${s}"></i>`,Y=[[29,6],[38.3,5.7],[47.1,17],[50.2,10.8],[53.9,16.2],[57.4,24.3],[63.5,8.1],[86,28.4],[42,21],[61,14],[74.6,13],[45,9.6]],B=[[7,30],[14,34],[20,37],[25,35],[4,25],[30,38]];
 k.innerHTML=n('ay',69.35,27.75)+`<img class="fr" src="img/fener.webp" alt="" style="left:30.36%;bottom:${(100-578/9.44).toFixed(2)}%;height:15.05%"><img class="fr" src="img/fener.webp" alt="" style="left:91.96%;bottom:${(100-602/9.44).toFixed(2)}%;height:12.93%">`+n('fn',30.36,54.9)+n('fn b',91.96,58.3)+Y.map(([x,y],i)=>n('ys',x,y,`animation-delay:-${(i*.83).toFixed(2)}s;animation-duration:${(2.4+i%5*.7).toFixed(1)}s`)).join('')+B.map(([x,y],i)=>n('ab',x,y,`animation-delay:-${(i*1.7).toFixed(1)}s`)).join('')+'<i class="kay"></i>';
 sc.appendChild(k)};
