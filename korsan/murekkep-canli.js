/* Mürekkep (yalnız Efendi paketinde): onaylı kol dalgası (murekkep_oynat.py ile aynı bükme, 3 sn döngü) + göz kırpma, bakınma, küçük numaralar */
(function(){const {ss,tepe,agir,don,kay,olc,D}=HC,M=Math,sin=M.sin;
HC.ekle('murekkep',{goz:[[214.5,188,28.5,31.5,[.64,.47,.72]],[347.5,188,28.5,31.5,[.64,.47,.72]]],egil:[5,4,1.8,4.4],
 num:{kikir:1.6,sis:1.7},
 kur(R){const n=R.X.length,W=R.H*1.022,H=R.H,K=[];
  for(let i=0;i<n;i++)K.push([(R.X[i]-R.W/2)/W,R.Y[i]/H]);
  const bas=agir(R,(x,y)=>ss(318,262,y)*(1-ss(150,175,M.abs(x-281)))),yuz=agir(R,(x,y)=>M.exp(-((x-281)**2/9000+(y-200)**2/4200))),ip=agir(R,(x,y)=>ss(318,370,y)*(1-ss(384,400,y))*(1-ss(46,62,M.abs(x-282)))),kafa=agir(R,(x,y)=>ss(210,60,y));
  const u=(x,y,t)=>{const dy=(y-.7)*H/W,d=M.hypot(x,dy),side=M.tanh(x/.05),ax=M.abs(x),yan=ss(.14,.5,ax)*ss(.38,.58,y),on=ss(.72,.93,y)*ss(.05,.16,ax)*(1-ss(.17,.42,ax)*.6);
   const f=t-5*d-.8*M.atan2(dy,ax)+side*.7,th=side*yan*(.21*sin(f)+.03*sin(2*f+1)),g=t+side*1.3-6*ax,nef=.008*sin(t),k=1-ss(.45,.75,y);
   return[-dy*th+on*.02*sin(g)-x*nef*k*1.2,x*th+on*.02*M.min(sin(g+1.2),.35)+nef*k]};
  return(t,h)=>{const q=h.num,kk=q.kikir?tepe(q.kikir,.12,.75):0,ne=q.sis?tepe(q.sis,.35,.6):0,z=kk*M.abs(sin(t*13)),f=t*M.PI*2/3;
   // python resmi ters yönde örnekler (hedef → kaynak); aynı hareket için tersini üç adımda bul
   for(let i=0;i<n;i++){const [x,y]=K[i];let a=x,b=y;for(let k=0;k<3;k++){const v=u(a,b,f);a=x-v[0];b=y-v[1]}R.x[i]+=(a-x)*W;R.y[i]+=(b-y)*H}
   HC.olc(R,kafa,281,230,ne*.10-z*.02,ne*.06+z*.02);don(R,ip,282,318,D*(3.5*sin(t*1.9)+kk*7*sin(t*13)));
   kay(R,yuz,-h.bas*1.4,ne*4);don(R,bas,281,300,D*h.bas);kay(R,bas,0,2.2*sin(f+.8)-z*7-ne*5);}}});
})();
