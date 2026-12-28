/* ===== MAÇ SONU HAYVANLARI (videosu olmayan ya da videosu oynayamayan hayvan için yedek): kazanınca kollarını sallayıp zıplar, kaybedince iç çekip titrer =====
   Menüdeki canlı hayvan düzeni (hayvan-canli.js) kullanılır; ölçüler hayvan-<ad>-<zafer|yenilgi>.webp resminin pikselidir. */
(function(){
const HC=window.HC;if(!HC||!HC.canlandir)return;
const {ss,don,kay,olc,agir,zincir,tepe,D}=HC,M=Math,sin=M.sin,PI2=M.PI*2,YOK=[[0,0,0,0,[0,0,0]]];
const orta=(x,a,b,g=14)=>ss(a-g,a,x)*(1-ss(b,b+g,x));
/* SEVİNÇ. o.kol: [çizgi, iç/dış yarıçap, pay işlevi, yön]; o.kuyruk aynı düzen; o.bas: başın payı, bp: boyun noktası, ayak: ayak çizgisi, ek: hayvana özel */
const sevinc=o=>({goz:o.goz||YOK,egil:[6,6,.8,2.2],num:{zipla:1.5,salla:1.7,kikir:1.4},
 kur(R){const bas=agir(R,o.bas),gov=agir(R,(x,y)=>ss(o.ayak,o.ayak*.55,y)),hep=agir(R,()=>1),K=o.kol.map(([P,a,b,m,yon])=>[zincir(R,P,a,b,6,agir(R,m)),yon]),ky=o.kuyruk&&zincir(R,...o.kuyruk),ek=o.ek&&o.ek(R),mx=o.bp[0];
  return(t,h)=>{const n=h.num,s=n.salla?tepe(n.salla,.15,.8):0,k=n.kikir?tepe(n.kikir,.15,.75):0,z=n.zipla||0,at=z?M.abs(sin(z*PI2)):0,bas0=z?M.max(0,M.cos(z*PI2*2))*.5*(z<.97?1:0):0,r=t*5.2,hop=M.abs(sin(r/2));
   K.forEach(([f,yon],i)=>{const q=yon*(3.2*sin(r+i*.5)+s*3.6*sin(t*13+i*1.2)+at*4);f(u=>D*(q*(.55+.35*u)+yon*(1.2+s*2)*sin(r*1.0-u*2.2+i)))});
   if(ky)ky(u=>D*((2.4*sin(t*2.6-u*3.2)+(s+k)*2*sin(t*8-u*4))*(.4+u)));
   if(ek)ek(t,s,k,at,h);
   don(R,bas,o.bp[0],o.bp[1],D*(h.bas+2.2*sin(r/2)+k*2.5*sin(t*15)));kay(R,bas,0,-2.5*hop-k*3*M.abs(sin(t*15)));
   olc(R,gov,mx,o.ayak,-.010*hop+bas0*.04,.022*hop-bas0*.06);don(R,gov,mx,o.ayak,D*1.6*sin(r/2));
   kay(R,hep,0,-at*o.ayak*.10)}}});
/* ÜZÜNTÜ. o.bas, bp, ayak, goz, kuyruk, ek */
const uzgun=o=>({goz:o.goz,egil:[3,2.2,2.2,5],agirKirp:1,num:{iccek:2.8,titre:1.3,egik:3.2},
 kur(R){const bas=agir(R,o.bas),gov=agir(R,(x,y)=>ss(o.ayak,o.ayak*.5,y)),ky=o.kuyruk&&zincir(R,...o.kuyruk),ek=o.ek&&o.ek(R);
  return(t,h)=>{const n=h.num,i=n.iccek||0,al=i?ss(0,.32,i)*(1-ss(.36,.62,i)):0,cok=i?ss(.4,.65,i)*(1-ss(.78,1,i)):0,ti=n.titre?tepe(n.titre,.15,.7)*sin(t*52):0,e=n.egik?tepe(n.egik,.3,.7):0,nf=sin(t*1.3);
   if(ky)ky(u=>D*(1.3*sin(t*1.1-u*2.4)-cok*1.5)*(.3+u));
   if(ek)ek(t,ti,al,cok);
   don(R,bas,o.bp[0],o.bp[1],D*((o.yon||-1)*(e*5+cok*3.5)+h.bas+ti*.6));kay(R,bas,ti*1.3,1.6*nf-al*7+cok*6+e*4);
   olc(R,gov,o.bp[0],o.ayak,.010*nf+al*.022-cok*.006,.012*nf+al*.03-cok*.022);kay(R,gov,ti*1.2,0);
   h.kapak=M.max(cok*.75,e*.45)}}});

HC.ekle('papagan-zafer',sevinc({goz:[[263,70,16.5,16.5,[.93,.86,.82]]],ayak:385,bp:[275,185],
 bas:(x,y)=>ss(195,130,y)*orta(x,168,300,8)+(x>300?ss(195,130,y)*(1-ss(-34,-20,(x-290)*.59+(y-180)*.81))*(1-ss(372,392,x)):0),kol:[],
 kuyruk:[[[335,330],[400,345],[505,315]],34,52,6],
 ek(R){const sag=agir(R,(x,y)=>{const v=(x-290)*.59+(y-180)*.81;return ss(300,385,x)*(1-ss(285,303,y))*M.max(ss(-26,-8,v),ss(400,425,x))}),sol=agir(R,(x,y)=>ss(192,115,x)*(1-ss(285,303,y))),sagU=agir(R,(x,y)=>sag0(x,y)),solU=agir(R,(x,y)=>ss(130,0,x)*(1-ss(285,303,y))),bag=agir(R,(x,y)=>ss(312,372,x)*(1-ss(105,122,y))*(1-ss(376,392,x)));
  function sag0(x,y){return ss(410,546,x)*(1-ss(285,303,y))}
  return(t,s,k,at)=>{const f=t*(8+0),g=1+s*.9+at*.9,a=D*(7.5*sin(f)-3)*g,b=D*(5.5*sin(f-1.1))*g; // kanat ucu geriden gelir
   don(R,sag,300,195,a);don(R,sagU,410,150,b);don(R,sol,200,195,-a);don(R,solU,125,150,-b);don(R,bag,312,78,D*(6*sin(t*4)+3*sin(t*7)))}}}));
HC.ekle('maymun-zafer',sevinc({goz:[[162,110,17,18.5,[.80,.50,.38]],[220,112,18.5,18.5,[.80,.50,.38]]],ayak:392,bp:[195,212],
 bas:(x,y)=>ss(222,180,y)*orta(x,112,y>120?308:342,8),
 kol:[[[[138,222],[80,150],[48,92],[32,25]],44,64,(x,y)=>1-ss(96,112,x)*(1-ss(180,205,y)),1],[[[282,222],[342,150],[378,92],[402,25]],44,64,(x,y)=>y<118?ss(338,352,x):M.max(ss(312,326,x),ss(178,205,y)),-1]],
 kuyruk:[[[300,392],[345,370],[345,290],[372,236],[406,252],[405,288]],18,32,9],
 ek(R){const bag=agir(R,(x,y)=>ss(285,340,x)*(1-ss(108,122,y))*ss(35,50,y)*(1-ss(342,354,x))),kup=agir(R,(x,y)=>M.exp(-((x-290)**2+(y-156)**2)/220));return(t,s,k)=>{don(R,bag,282,78,D*(7*sin(t*4)+4*sin(t*6.6)));don(R,kup,290,138,D*(12*sin(t*5)))}}}));
HC.ekle('kedi-zafer',sevinc({ayak:488,bp:[185,205],
 bas:(x,y)=>ss(212,165,y)*orta(x,98,288,8),
 kol:[[[[105,222],[62,155],[30,88]],42,60,(x,y)=>1-ss(82,96,x)*(1-ss(165,195,y)),1],[[[262,222],[318,165],[352,115]],42,60,(x,y)=>M.max(ss(288,302,x),ss(180,205,y)),-1]],
 kuyruk:[[[300,388],[342,362],[345,295],[388,248]],26,42,8],
 ek(R){const k1=agir(R,(x,y)=>ss(62,8,y)*orta(x,105,165,8)),k2=agir(R,(x,y)=>ss(78,25,y)*orta(x,250,300,8));return(t,s,k)=>{don(R,k1,140,55,D*(4*sin(t*5.2)+k*8*sin(t*17)));don(R,k2,262,70,-D*(4*sin(t*5.2+.6)+k*8*sin(t*17)))}}}));
HC.ekle('iguana-zafer',sevinc({goz:[[205,118,17.5,17.5,[.49,.64,.31],1]],ayak:545,bp:[180,238],
 bas:(x,y)=>ss(248,195,y)*M.max(orta(x,92,262,8),y<128?orta(x,92,324,8):0),
 kol:[[[[108,252],[58,205],[35,140]],40,56,(x,y)=>1-ss(78,92,x)*(1-ss(212,240,y)),1],[[[238,258],[300,215],[345,152]],40,56,(x,y)=>M.max(ss(268,284,x)*ss(122,136,y),ss(328,340,x),ss(215,240,y)),-1]],
 kuyruk:[[[285,470],[335,458],[385,400],[355,310],[345,272],[396,262]],26,40,9]}));
HC.ekle('papagan-yenilgi',uzgun({goz:[[85,73,15.5,12.5,[.86,.74,.74]]],ayak:385,bp:[112,190],bas:(x,y)=>ss(205,140,y),
 ek(R){const bag=agir(R,(x,y)=>ss(150,195,x)*(1-ss(95,112,y))),kn=agir(R,(x,y)=>ss(152,215,x)*ss(150,290,y));return(t,ti,al,cok)=>{don(R,bag,150,65,D*(3*sin(t*1.4)));don(R,kn,165,165,-D*(al*4+M.abs(ti)*2.5+.6*sin(t*1.3)))}}}));
HC.ekle('maymun-yenilgi',uzgun({goz:[[82,118,14.5,15,[.72,.46,.36]],[141,117,15.5,15.5,[.72,.46,.36]]],ayak:360,bp:[130,205],bas:(x,y)=>ss(222,175,y),
 ek(R){const bag=agir(R,(x,y)=>ss(218,262,x)*ss(72,90,y)*(1-ss(172,190,y))*ss(212+(y-75)*.35,232+(y-75)*.35,x));return(t)=>don(R,bag,215,78,D*(3.5*sin(t*1.6)))}}));
HC.ekle('kedi-yenilgi',uzgun({goz:[[157,110,16,13,[.86,.55,.26]]],ayak:385,bp:[125,205],bas:(x,y)=>ss(222,165,y),
 kuyruk:[[[320,372],[362,395],[338,424],[282,430]],22,34,8],
 ek(R){const k1=agir(R,(x,y)=>ss(52,12,x)*orta(y,40,85,10)),k2=agir(R,(x,y)=>ss(212,255,x)*orta(y,38,95,10));return(t,ti,al,cok)=>{don(R,k1,52,58,-D*(cok*9-al*6+1.5*sin(t*1.2)));don(R,k2,215,60,D*(cok*9-al*6+1.5*sin(t*1.2+1)))}}}));
HC.ekle('iguana-yenilgi',uzgun({goz:[[132,120,17.5,14,[.47,.60,.30],1]],ayak:395,bp:[150,230],bas:(x,y)=>ss(262,185,y)*(1-ss(262,300,x)),
 kuyruk:[[[330,348],[384,400],[370,455],[250,476],[108,494]],22,36,10]}));
{const m=HC.tum.murekkep;if(m){HC.ekle('murekkep-zafer',{...m,egil:[7,6,.8,2.4],num:{kikir:1.5,sis:1.6},kur(R){const f=m.kur(R),hep=agir(R,()=>1);return(t,h)=>{f(t*1.7,h);kay(R,hep,0,-5*M.abs(sin(t*2.6)))}}});
 HC.ekle('murekkep-yenilgi',{...m,goz:[[219,193,26,25,[.62,.45,.70]],[345,193,26,25,[.62,.45,.70]]],egil:[3,2.4,2.2,5],agirKirp:1,num:{sis:3},kur(R){const f=m.kur(R);return(t,h)=>{f(t*.6,h);h.kapak=h.num.sis?tepe(h.num.sis,.4,.7)*.6:0}}})}}

/* sahneye bağlama: #kend .kani'nin yerini aynı ölçüde bir tuval alır */
let b=null;window.SH={bagla(){const im=document.querySelector('#kend .kani');if(im&&(!b||b.im!==im)){b=HC.canlandir(im,{desen:/hayvan-(\w+-(?:zafer|yenilgi))\.webp$/,sinif:'kaniv',pay:.24,ag:[34,38],golge:[.3,.045],gece:.9,yer:()=>document.body.classList.contains('kendon'),sus:()=>im.classList.contains('vid')||im.closest('.efb')!==null||!!window.SP&&SP.calan});b.im=im}b&&b.bak()},b:()=>b};
})();
