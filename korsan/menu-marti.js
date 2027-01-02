/* ===== MENÜ MARTILARI: Gemini videosundan kesilmiş gerçek kanat çırpışı (img/marti.webp, 76 kare) =====
   Her kuş kendi boyunda, hızında ve yolunda uçar; kanat çırparken yükselir, süzülürken alçalır. Uzaktakiler küçük, yavaş ve soluktur.
   Üretim: korsan/menu-video/marti_yap.py. Gece menüsünde martı yok. */
(()=>{const sc=document.getElementById('scene'),B=document.body;if(!sc)return;
const CW=188,CH=154,N=10,KF=24,EN=.125; // kare ölçüsü, sütun, kare/sn, en büyük kuşun eni (sahne enine oranla)
const CIRP=[...Array(33).keys()],R=(a,b,n=1)=>{const o=[];for(let i=a;i<=b;i++)for(let k=0;k<n;k++)o.push(i);return o},rnd=(a,b)=>a+Math.random()*(b-a);
// süzülme: açıl, kanatlar açık bir süre salın (ileri geri), yeniden çırpmaya dön (çırpmanın 4. karesine bağlanır)
const suz=tur=>{const o=[...R(33,45),...R(46,61,2)];for(let i=0;i<tur;i++)o.push(...R(50,60,2).reverse(),...R(51,61,2));return[...o,...R(62,63,2),...R(64,75)]};
const az=matchMedia('(prefers-reduced-motion:reduce)'),g=document.createElement('div');g.id='kgull';sc.appendChild(g);
const K=[];let im=null,raf=0,son=0,sira=0,ilk=true;
const gorunur=()=>!az.matches&&B.classList.contains('inmenu')&&!B.classList.contains('gece')&&!B.classList.contains('hkstory')&&!B.classList.contains('hkplay')&&!document.hidden;
// gökyüzünün ekranda görünen aralığı (telefonda sahnenin üstü kesilir), sahne boyuna oranla
const gok=()=>{const r=sc.getBoundingClientRect(),u=Math.max(0,-r.top/r.height);return[u+.02,.31]};
// uzak kuş yakındaki bayrağın önünden geçmesin: sağ tarafta bayrağın altından uçar
const ust=(q,a)=>q.z>.7||q.x<.42?a:q.x>.68?.29:a+(.29-a)*(q.x-.42)/.26;
function kus(z,yon,x,y){const c=document.createElement('canvas');c.width=CW;c.height=CH;c.style.width=EN*z*100+'%';g.appendChild(c);
 K.push({c,t:c.getContext('2d'),z,yon,x,y,vy:0,hiz:(.022+.05*z)*rnd(.9,1.12),tempo:rnd(.95,1.12),dizi:CIRP,k:rnd(0,33),cirp:0,hedef:Math.round(rnd(2,5)),kare:-1,faz:rnd(0,6)})}
function surU(){const[a,b]=gok(),yon=Math.random()<.6?1:-1,z=Math.random()<.25?rnd(.75,1):rnd(.38,.62),n=!B.classList.contains('gfxlo')&&z<.62&&Math.random()<.35?(Math.random()<.5?3:2):1,y=yon>0&&z<.7?rnd(.295,.33):rnd(a+.02,b-.05);
 for(let i=0;i<n;i++)kus(z*rnd(.9,1.08),yon,yon>0?1.03+i*.1*z+(i?rnd(0,.02):0):-.03-EN*z-i*.1*z-(i?rnd(0,.02):0),y+(i?(i%2?1:-1)*rnd(.015,.035):0))}
// yon 1: sola uçar (resimdeki yön), -1: sağa
function ciz(q,n){const t=q.t;t.globalCompositeOperation='source-over';t.clearRect(0,0,CW,CH);t.drawImage(im,n%N*CW,(n/N|0)*CH,CW,CH,0,0,CW,CH);
 const u=(1-q.z)*.26;if(u>.02){t.globalCompositeOperation='source-atop';t.fillStyle=`rgba(150,205,245,${u.toFixed(2)})`;t.fillRect(0,0,CW,CH)}}
function kare(ts){raf=0;if(!gorunur())return;const dt=Math.min(.06,(ts-son)/1000||.016);son=ts;const W=sc.offsetWidth,H=sc.offsetHeight,[a,b]=gok();
 sira-=dt;const cok=B.classList.contains('gfxlo')?2:5;if(sira<=0&&K.length<cok-1){surU();sira=rnd(4,11)}
 for(let i=K.length-1;i>=0;i--){const q=K[i],u=ust(q,a);q.k+=dt*KF*q.tempo;
  while(q.k>=q.dizi.length){q.k-=q.dizi.length; // dizi bitti: çırpmaya devam mı, süzülme mi
   if(q.dizi!==CIRP){q.dizi=CIRP;q.k+=3;q.cirp=0;q.hedef=Math.round(rnd(2,6))}
   else if(++q.cirp>=q.hedef&&q.y<Math.max(b-.07,u+.03)){q.dizi=suz(Math.round(rnd(0,2)))}}
  const s=q.dizi!==CIRP,hv=q.y<u?Math.min(.06,.02+(u-q.y)*.9):s?.016:q.y>u+.03?-.018:.002;q.vy+=(hv*(.5+q.z)-q.vy)*dt*1.4;q.y=Math.min(b+.02,q.y+q.vy*dt);
  q.x-=q.yon*q.hiz*(s?1.06:1)*dt;if(q.x<-.06-EN||q.x>1.35){q.c.remove();K.splice(i,1);continue}
  const n=q.dizi[q.k|0];if(n!==q.kare){q.kare=n;ciz(q,n)}
  const en=EN*q.z*W,sh=s?Math.sin(ts/900+q.faz)*.012:Math.sin((q.k/33)*6.283-.62)*.03,sal=q.sal=(q.sal||0)+(sh-(q.sal||0))*Math.min(1,dt*9); // gövde kanat vuruşuyla hafif iner çıkar
  const eg=Math.atan2(q.vy*H*1.1,q.hiz*W)*-57.3*.8;
  q.c.style.transform=`translate3d(${(q.x*W).toFixed(2)}px,${(q.y*H+sal*en-en*.4).toFixed(2)}px,0) scaleX(${q.yon}) rotate(${eg.toFixed(2)}deg)`}
 raf=requestAnimationFrame(kare)}
function bak(){if(!im||raf||!gorunur())return;if(ilk){ilk=false;const[a,b]=gok();kus(.6,1,.72,.3);kus(.42,1,.9,.32);sira=rnd(2,5)}son=performance.now();raf=requestAnimationFrame(kare)}
new MutationObserver(bak).observe(B,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',bak);az.addEventListener&&az.addEventListener('change',()=>{g.style.display=az.matches?'none':'';bak()});
const bas=()=>setTimeout(()=>{const i=new Image();i.src='img/marti.webp';i.decode().then(()=>{im=i;bak()}).catch(()=>{})},900);if(document.readyState==='complete')bas();else addEventListener('load',bas);
})();
