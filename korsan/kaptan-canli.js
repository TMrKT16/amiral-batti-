/* ===== CANLI KAPTANLAR: hayvan-canli.js'in kaptan verileri. Ölçüler kaptan-*-menu.webp pikseli ===== */
(function(){const {ss,tepe,agir,don,kay,olc,zincir,D}=HC,M=Math,sin=M.sin,PI2=M.PI*2;
const leke=(R,x0,y0,rx,ry)=>agir(R,(x,y)=>M.exp(-(((x-x0)/rx)**2+((y-y0)/ry)**2)));
/* p: boyun [x,y] dönme noktası, bas [y tam, y sıfır], sakal [x,y,rx,ry] başla gelen sarkan kısım, yuz [x,y,rx,ry], kas [[x,y]..], agiz [x,y],
      gogus [x,y], el [x,y], tel: sallanan parçalar {p:[noktalar], r:[iç,dış yarıçap], a:derece, h:hız, f:faz}, sarkac: kolye {o:[tutunma], m:[merkez], r, a} */
const insan=p=>R=>{const u=R.H/1184,[bx,by]=p.boyun;
 const sk=p.sakal,bas=agir(R,(x,y)=>M.max(ss(p.bas[1],p.bas[0],y),sk?M.min(1,1.25*M.exp(-(((x-sk[0])/sk[2])**2+((y-sk[1])/sk[3])**2)))*.85:0));
 const yuz=leke(R,...p.yuz),kas=p.kas.map(([x,y])=>leke(R,x,y,38*u,17*u)),agiz=leke(R,p.agiz[0],p.agiz[1],70*u,34*u),yanak=leke(R,p.agiz[0],p.agiz[1]-45*u,120*u,45*u);
 const ust=agir(R,(x,y)=>ss(R.H*.97,R.H*.5,y)),gov=agir(R,(x,y)=>ss(R.H,R.H*.55,y)),gogus=leke(R,p.gogus[0],p.gogus[1],250*u,150*u),omuz=agir(R,(x,y)=>ss(R.H*.62,R.H*.4,y)*ss(110*u,250*u,M.abs(x-bx))),el=leke(R,p.el[0],p.el[1],62*u,40*u);
 const tel=p.tel.map(q=>({...q,z:zincir(R,q.p,q.r[0],q.r[1],q.n||4)})),sar=(p.sarkac||[]).map(q=>({...q,w:leke(R,q.m[0],q.m[1],q.r,q.r*1.15)}));
 const hz=p.hiz||1;let once=0,sav=0;
 return(t,h)=>{const n=h.num,K=n.kas?tepe(n.kas,.2,.7):0,G=n.gul?tepe(n.gul,.12,.78):0,O=n.onay?tepe(n.onay,.15,.8)*sin(n.onay*PI2*2):0,P=n.parmak?tepe(n.parmak,.15,.85):0,N=n.derin?tepe(n.derin,.45,.6):0,Z=n.ofke?tepe(n.ofke,.25,.65):0;
  const hop=G*M.abs(sin(t*11)),nf=sin(t*1.55*hz),bs=h.bas+K*(p.kasEgim||2)+(n.merak?tepe(n.merak,.25,.7)*6:0);
  sav+=((h.bas-once)*6-sav)*.12;once=h.bas;                                      // baş dönünce saç ve kumaş biraz geriden gelir
  for(const q of tel)q.z(k=>D*(q.a*(.45+k)*(sin(t*q.h-k*2.2+(q.f||0))+.35*sin(t*q.h*1.7+(q.f||0)*2))-(q.g??1)*sav*.6+hop*q.a*.5)/2.2);
  for(const q of sar)don(R,q.w,q.o[0],q.o[1],D*(q.a*sin(t*1.7)-h.bas*.35+hop*1.2));
  kas.forEach((w,i)=>kay(R,w,0,u*(-K*(i?13:9)+Z*9-G*5)));
  if(G){olc(R,agiz,p.agiz[0],p.agiz[1],G*.07,G*.10+hop*.08);kay(R,yanak,0,-G*5*u)}
  h.kapak=M.max(G*.55,Z*.28);h.par=p.par?p.par*(.42+.3*sin(t*1.3)+.12*sin(t*3.1))+Z*1.3*p.par:0;
  kay(R,yuz,-bs*2.6*u,(O*7+Z*6-N*3)*u);don(R,bas,bx,by,D*bs);kay(R,bas,0,(1.4*sin(t*1.55*hz-.7)+O*7+Z*7-hop*5-K*3)*u);
  if(P)kay(R,el,0,-P*M.max(0,sin(t*14))*5*u);
  olc(R,gogus,p.gogus[0],p.gogus[1],.013*nf+N*.03,.009*nf+N*.02);
  kay(R,omuz,0,-(1.6*nf+N*7+hop*5)*u);kay(R,ust,0,-(3.2*nf+N*8+hop*5)*u);
  don(R,gov,R.W/2,R.H*1.04,D*(.55*sin(t*.62*hz)+h.bas*.1))}};
const NUM={kas:1.5,gul:1.7,onay:1.5,parmak:1.6};
HC.ekle('kizilsakal',{goz:[[210.5,137,12.5,6.8,[.78,.46,.33]],[267,137,12.5,6.8,[.84,.53,.38]]],egil:[2.6,3.4,2,5],num:NUM,
 kur:insan({boyun:[238,235],bas:[195,262],sakal:[238,235,62,34],yuz:[238,155,62,62],kas:[[207,118],[266,118]],agiz:[238,195],gogus:[240,330],el:[392,378],
  tel:[{p:[[165,176],[130,195],[98,224]],r:[13,24],a:7,h:2.3},{p:[[163,188],[140,212],[126,242]],r:[10,20],a:6,h:2,f:1.4},{p:[[238,225],[238,268]],r:[34,68],a:1.4,h:1.5,g:.6}]})});
HC.ekle('firtina',{goz:[[358,239,28,15.5,[.76,.45,.31]],[465,239,28,15.5,[.84,.52,.36]]],egil:[3,3.6,1.8,4.6],num:NUM,
 kur:insan({boyun:[411,440],bas:[355,480],yuz:[411,280,110,115],kas:[[352,205],[470,203]],agiz:[411,338],gogus:[415,570],el:[690,655],kasEgim:2.6,
  tel:[{p:[[268,92],[215,62],[160,72],[112,136]],r:[36,58],a:6,h:2.1},{p:[[225,300],[195,380],[112,440]],r:[34,72],a:2.6,h:1.6,f:.5},{p:[[590,300],[632,372],[702,440]],r:[34,72],a:2.6,h:1.5,f:2},
   {p:[[298,312],[298,366]],r:[17,28],a:7,h:2.6,n:2},{p:[[522,312],[522,366]],r:[17,28],a:7,h:2.6,f:.4,n:2}]})});
HC.ekle('genc',{goz:[[273.5,216,25.5,14.5,[.90,.60,.43]],[377.5,204,26.5,15.5,[.93,.64,.46]]],egil:[3.6,4.4,1.4,3.6],num:{...NUM,merak:2},
 kur:insan({boyun:[325,385],bas:[320,425],yuz:[325,225,105,110],kas:[[270,184],[375,168]],agiz:[332,292],gogus:[300,540],el:[478,622],kasEgim:3.4,
  tel:[{p:[[470,178],[522,200],[562,256]],r:[22,40],a:8,h:2.4},{p:[[472,196],[500,268],[526,336]],r:[18,34],a:7,h:2.1,f:1.2},{p:[[200,190],[176,265],[186,328]],r:[26,52],a:2.4,h:1.9,f:.8},{p:[[455,250],[470,300],[455,335]],r:[14,30],a:2.2,h:1.8,f:2.4},{p:[[352,48],[345,20],[326,3]],r:[14,30],a:5,h:2,f:.3},
   {p:[[238,276],[238,312]],r:[14,24],a:7,h:2.8,n:2},{p:[[440,258],[440,296]],r:[14,24],a:7,h:2.8,f:.5,n:2}],sarkac:[{o:[295,410],m:[292,580],r:52,a:1.6}]})});
HC.ekle('yasli',{goz:[[361,239,21,9.8,[.66,.38,.28]]],egil:[2.2,2.6,2.4,5.6],agirKirp:1,num:{...NUM,derin:3},
 kur:insan({hiz:.85,boyun:[411,430],bas:[345,470],sakal:[411,410,125,70],yuz:[411,270,110,110],kas:[[355,212],[480,206]],agiz:[411,342],gogus:[415,580],el:[690,655],
  tel:[{p:[[338,385],[336,440],[337,496]],r:[12,24],a:4.5,h:1.9},{p:[[480,385],[477,440],[476,498]],r:[12,24],a:4.5,h:1.9,f:.9},{p:[[411,430],[412,480],[413,530]],r:[24,46],a:3,h:1.6,f:.4},{p:[[290,300],[258,352]],r:[16,34],a:4,h:1.7},{p:[[540,300],[564,356]],r:[16,34],a:4,h:1.7,f:1.6},{p:[[535,312],[536,344]],r:[11,20],a:7,h:2.5,n:2}],sarkac:[{o:[450,470],m:[474,605],r:46,a:1.4}]})});
HC.insan=insan;setTimeout(HC.kaptanBasla,350); // hayvanla aynı anda değil, hemen ardından
// ok tuşuyla gelecek öteki kaptan ve hayvan, menü açılıp durulduktan sonra önden hazırlanır
const yan=L=>ad=>{const l=L(),i=l.indexOf(ad),n=l.length;return i<0||n<2?[]:[l[(i+1)%n],l[(i+n-1)%n]]};
__acl.sonra(()=>setTimeout(()=>{HC.kaptan&&HC.kaptan.onden(yan(()=>KAPI.CAPS.filter(c=>KAPI.capOpen(c))),c=>`img/kaptan-${c}-menu.webp`);
 HC.hayvan&&HC.hayvan.onden(yan(()=>KAPI.PETS.filter((p,k)=>KAPI.petOpen(k))),p=>`img/hayvan-${p}-menu.webp`)},3000));
})();
