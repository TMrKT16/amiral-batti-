/* Mürekkep (yalnız Efendi paketinde): onaylı kol dalgası (murekkep_oynat.py ile aynı bükme, 3 sn döngü) + göz kırpma, bakınma, küçük numaralar */
(function(){const {ss,tepe,agir,don,kay,olc,D}=HC,M=Math,sin=M.sin,PS=3;
HC.ekle('murekkep',{goz:[[214.5,188,28.5,31.5,[.64,.47,.72]],[347.5,188,28.5,31.5,[.64,.47,.72]]],egil:[5,4,1.8,4.4],
 num:Object.defineProperty({kikir:1.6,sis:1.7},'puskur',{value:PS}), // puskur kendiliğinden seçilmesin diye gizli, sadece HC.puskur başlatır
 kur(R){const n=R.X.length,W=R.H*1.022,H=R.H,K=[];
  for(let i=0;i<n;i++)K.push([(R.X[i]-R.W/2)/W,R.Y[i]/H]);
  const bas=agir(R,(x,y)=>ss(318,262,y)*(1-ss(150,175,M.abs(x-281)))),yuz=agir(R,(x,y)=>M.exp(-((x-281)**2/9000+(y-200)**2/4200))),ip=agir(R,(x,y)=>ss(318,370,y)*(1-ss(384,400,y))*(1-ss(46,62,M.abs(x-282)))),kafa=agir(R,(x,y)=>ss(210,60,y)),hep=agir(R,()=>1),ust=agir(R,(x,y)=>ss(R.H,R.H*.4,y));
  const u=(x,y,t)=>{const dy=(y-.7)*H/W,d=M.hypot(x,dy),side=M.tanh(x/.05),ax=M.abs(x),yan=ss(.14,.5,ax)*ss(.38,.58,y),on=ss(.72,.93,y)*ss(.05,.16,ax)*(1-ss(.17,.42,ax)*.6);
   const f=t-5*d-.8*M.atan2(dy,ax)+side*.7,th=side*yan*(.21*sin(f)+.03*sin(2*f+1)),g=t+side*1.3-6*ax,nef=.008*sin(t),k=1-ss(.45,.75,y);
   return[-dy*th+on*.02*sin(g)-x*nef*k*1.2,x*th+on*.02*M.min(sin(g+1.2),.35)+nef*k]};
  return(t,h)=>{const q=h.num,s=q.puskur?q.puskur*PS:0,sik=s?ss(0,.42,s)*(1-ss(.46,.56,s)):0,at=s>.46&&s<1.1?sin((s-.46)/.64*M.PI):0,gul=s?ss(1.75,1.95,s)*(1-ss(2.6,2.95,s)):0,kk=q.kikir?tepe(q.kikir,.12,.75):gul,ne=q.sis?tepe(q.sis,.35,.6):sik*1.1,z=kk*M.abs(sin(t*13)),f=t*M.PI*2/3;
   // python resmi ters yönde örnekler (hedef → kaynak); aynı hareket için tersini üç adımda bul
   for(let i=0;i<n;i++){const [x,y]=K[i];let a=x,b=y;for(let k=0;k<3;k++){const v=u(a,b,f);a=x-v[0];b=y-v[1]}R.x[i]+=(a-x)*W;R.y[i]+=(b-y)*H}
   HC.olc(R,kafa,281,230,ne*.10-z*.02,ne*.06+z*.02);don(R,ip,282,318,D*(3.5*sin(t*1.9)+kk*7*sin(t*13)));
   kay(R,yuz,-h.bas*1.4,ne*4);don(R,bas,281,300,D*h.bas);kay(R,bas,0,2.2*sin(f+.8)-z*7-ne*5);
   if(s){h.kapak=M.max(sik,gul*.9);olc(R,hep,281,R.H*.8,sik*.07-at*.06,-sik*.10+at*.08);kay(R,ust,sik*sin(t*60)*2,0);kay(R,hep,0,-at*52)}}}});
/* dokununca: şişip sıkışır, zıplarken mürekkep püskürtür, bulutun içinden kıkırdayarak çıkar. bit: bitince çağrılır */
HC.puskur=(pi,bit)=>{const a=HC._a(),ust=pi.offsetParent;if(!a||a.ad!=='murekkep'||!ust||!pi.classList.contains('canli'))return false;
 HC.numara('puskur');const h=pi.offsetHeight,cx=pi.offsetLeft,cy=pi.offsetTop+h*.62,R=(p,q)=>p+M.random()*(q-p);
 const koy=(res,z,K,o)=>{const e=document.createElement('div');e.style.cssText=`position:absolute;left:${cx}px;top:${cy}px;width:${z}px;height:${z}px;margin:${-z/2}px 0 0 ${-z/2}px;pointer-events:none;${res?`background:url(img/murekkep-${res}.webp) 50%/contain no-repeat`:'background:#2b1750;border-radius:50%'}`;ust.append(e);
  e.animate(K,{fill:'both',...o}).onfinish=()=>e.remove()};
 const bulut=(z,x,y,sure,gec)=>{const d=R(-50,50),T=(k,b,n)=>`translate(${x*k}px,${y*k}px) scale(${b}) rotate(${d+n}deg)`;koy('bulut',z,[{transform:T(0,.15,0),opacity:0,easing:'cubic-bezier(.1,.7,.3,1)'},{transform:T(.7,.85,8),opacity:1,offset:.16},{transform:T(1,1.05,22),opacity:.96,offset:.55,easing:'ease-in'},{transform:T(1.25,1.3,38),opacity:0}],{duration:sure,delay:gec})};
 setTimeout(()=>{bulut(h*1.15,0,-h*.12,1400,0);for(let i=0,o=R(0,6);i<8;i++){const q=o+i/8*6.283+R(-.25,.25);bulut(h*R(.5,.8),M.cos(q)*h*R(.36,.52),M.sin(q)*h*R(.3,.42)-h*.1,R(1150,1650),R(0,120))}
  for(let i=0;i<14;i++){const q=-M.PI/2+R(-1.5,1.5),v=h*R(.6,1.15),x=M.cos(q)*v,y=M.sin(q)*v;koy('',h*R(.035,.08),[{transform:'scale(.5)',opacity:1},{transform:`translate(${x*.75}px,${y*.8}px) scale(1.1)`,opacity:1,offset:.45,easing:'ease-in'},{transform:`translate(${x}px,${y+h*.75}px) scale(.6)`,opacity:0}],{duration:R(800,1150),easing:'ease-out'})}
  try{window.KS&&KS.play('kraken-murekkep','fx',{v:.6})}catch(e){}},480);
 setTimeout(()=>bit&&bit(),PS*1000);return true}
})();
