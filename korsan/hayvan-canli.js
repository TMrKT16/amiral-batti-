/* ===== CANLI MENÜ: ana menüdeki hayvanı (#petImg) ve kaptanı (#chImg) tek resminden oynatır =====
   Resim bir ağa (noktalara) yapıştırılır; her karede kuyruk, baş, kulak gibi bölgelerin noktaları kaydırılır.
   Asıl <img> yerinde durur (dokunma, kilit, ses onda); oynatılamayan telefonda eskisi gibi o görünür.
   Ölçüler menü resminin pikselidir. Kaptanlar: kaptan-canli.js. Yeni hayvan: HC.ekle(ad,{...}) */
(function(){
const HC=window.HC={},M=Math,sin=M.sin,PI2=M.PI*2;
const kis=(v,a,b)=>v<a?a:v>b?b:v,ss=HC.ss=(a,b,v)=>{const t=kis((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const rnd=(a,b)=>a+M.random()*(b-a),D=M.PI/180;
const tepe=(u,a,b)=>ss(0,a,u)*(1-ss(b,1,u));                      // 0→1→0: a'ya kadar kalkar, b'den sonra iner
/* noktaların hareketi: w = her noktanın payı (0-1) */
const don=(R,w,px,py,a)=>{if(!a)return;const {x,y}=R,c=M.cos(a)-1,s=sin(a);for(let i=0;i<x.length;i++){const k=w[i];if(!k)continue;const dx=x[i]-px,dy=y[i]-py;x[i]+=k*(dx*c-dy*s);y[i]+=k*(dx*s+dy*c)}};
const kay=(R,w,dx,dy)=>{const {x,y}=R;for(let i=0;i<x.length;i++){x[i]+=w[i]*dx;y[i]+=w[i]*dy}};
const olc=(R,w,px,py,sx,sy)=>{const {x,y}=R;for(let i=0;i<x.length;i++){x[i]+=w[i]*(x[i]-px)*sx;y[i]+=w[i]*(y[i]-py)*sy}};
const agir=(R,f)=>{const w=new Float32Array(R.X.length);for(let i=0;i<w.length;i++)w[i]=f(R.X[i],R.Y[i]);return w};
/* kuyruk: çizgi boyunca eklemler; aci(s) = o eklemin dönüşü, uca doğru birikir */
const zincir=(R,P,r0,r1,n=9,maske=null)=>{const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+M.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const T=L[L.length-1];
 const nk=s=>{s*=T;let i=1;while(i<P.length-1&&L[i]<s)i++;const f=(s-L[i-1])/(L[i]-L[i-1]);return[P[i-1][0]+(P[i][0]-P[i-1][0])*f,P[i-1][1]+(P[i][1]-P[i-1][1])*f]};
 const J=[];for(let k=0;k<n;k++)J.push(nk(k/n));
 const S=new Float32Array(R.X.length),W=new Float32Array(R.X.length);
 for(let i=0;i<S.length;i++){let b=1e9,bs=0;for(let k=1;k<P.length;k++){const [ax,ay]=P[k-1],vx=P[k][0]-ax,vy=P[k][1]-ay,q=kis(((R.X[i]-ax)*vx+(R.Y[i]-ay)*vy)/(vx*vx+vy*vy),0,1),d=M.hypot(R.X[i]-ax-vx*q,R.Y[i]-ay-vy*q);if(d<b){b=d;bs=(L[k-1]+q*(L[k]-L[k-1]))/T}}S[i]=bs*n;W[i]=(1-ss(r0,r1,b))*(maske?maske[i]:1)}
 const A=new Float32Array((n+1)*4);
 return aci=>{let a=0,tx=0,ty=0;for(let k=0;k<n;k++){const da=aci(k/n),[jx,jy]=J[k],c0=M.cos(a),s0=sin(a);
   // yeni dönüş, eklemin o anki yeri çevresinde
   const wx=c0*jx-s0*jy+tx,wy=s0*jx+c0*jy+ty;a+=da;const c=M.cos(a),s=sin(a);tx=wx-(c*jx-s*jy);ty=wy-(s*jx+c*jy);A.set([c,s,tx,ty],(k+1)*4)}
  A.set([1,0,0,0],0);const {x,y,X,Y}=R;
  for(let i=0;i<x.length;i++){const w=W[i];if(!w)continue;const q=M.min(S[i],n-.001),k=q|0,f=q-k,p=X[i],r=Y[i],a4=k*4,b4=a4+4;
   const x0=A[a4]*p-A[a4+1]*r+A[a4+2],y0=A[a4+1]*p+A[a4]*r+A[a4+3],x1=A[b4]*p-A[b4+1]*r+A[b4+2],y1=A[b4+1]*p+A[b4]*r+A[b4+3];
   x[i]+=w*(x0+(x1-x0)*f-p);y[i]+=w*(y0+(y1-y0)*f-r)}}};
Object.assign(HC,{don,kay,olc,agir,zincir,tepe,kis,rnd,D});

/* ---------- hayvanlar ---------- 
   goz: [merkez x,y, yarıçap x,y, kapak rengi, 1=yuvarlak pörtlek kapak]; egil: başın bakındığı açı [derece, yumuşaklık, en az/en çok bekleme sn]
   kur(R): payları bir kez hesaplar, her karede çağrılacak işlevi döndürür. t=saniye, h={bas,num:{...}} */
const TUM=HC.tum={};HC.ekle=(ad,o)=>{TUM[ad]=o};
HC.ekle('papagan',{goz:[[116.5,63.5,16.5,14.5,[.93,.86,.82]]],egil:[9.5,9,1.1,3.2],
 num:{kabar:1.5,kanat:1.3,evet:1.1},
 kur(R){const bas=agir(R,(x,y)=>ss(205,135,y)),yuz=agir(R,(x,y)=>M.exp(-((x-85)**2/3200+(y-80)**2/3600))),bag=agir(R,(x,y)=>ss(168,222,x)*(1-ss(110,135,y))),gov=agir(R,(x,y)=>ss(385,300,y)),gogus=agir(R,(x,y)=>M.exp(-((x-85)**2/6500+(y-250)**2/7000))),
  kr=agir(R,(x,y)=>{const u=((x-150)*.55+(y-190)*.83)/215,v=(x-150)*.83-(y-190)*.55;return ss(.02,.75,u)*ss(-78,-12,v)}),kl=agir(R,(x,y)=>ss(185,300,y)*(1-ss(320,350,y))*(1-ss(22,58,x))),
  ky=zincir(R,[[205,345],[250,385],[325,450]],34,60,5);
  return(t,h)=>{const n=h.num,kb=n.kabar?tepe(n.kabar,.15,.6):0,ti=kb*sin(t*46)*.8,kn=n.kanat?tepe(n.kanat,.2,.75)*(.75+.25*sin(t*17)):0,ev=n.evet?tepe(n.evet,.15,.8)*sin(n.evet*PI2*3):0;
   ky(s=>D*(1.1*sin(t*1.5-s*2)+kb*3*sin(t*24)));
   don(R,kr,150,190,-D*(1.2+1.0*sin(t*1.7)+kn*8.5+kb*4+ti*1.5));don(R,kl,40,185,D*(1+sin(t*1.7)+kn*12+kb*5+ti*2));
   olc(R,gogus,90,280,.022*sin(t*1.7)+kb*.1,.012*sin(t*1.7)+kb*.03);
   don(R,bag,166,72,D*(5*sin(t*2.3)+3*sin(t*3.7+1)));kay(R,yuz,-h.bas*.35+ev*1.5,ev*4);
   don(R,bas,112,190,D*(h.bas+ti*2));kay(R,bas,-M.abs(h.bas)*.25,1.6*sin(t*1.7+.6)-kb*2+ev*5);
   don(R,gov,130,385,D*(1.1*sin(t*.9)+h.bas*.12))}}});
HC.ekle('maymun',{goz:[[97.5,104.5,16.5,18,[.80,.50,.38]],[156,104,19.5,18.5,[.80,.50,.38]]],egil:[8.5,6,1.6,4.2],
 num:{kikir:1.6,merak:2.2},
 kur(R){const bas=agir(R,(x,y)=>ss(222,168,y)*(y>120?1-ss(262,284,x):1)),yuz=agir(R,(x,y)=>M.exp(-((x-125)**2/3400+(y-125)**2/3600))),bag=agir(R,(x,y)=>ss(225,285,x)*(1-ss(102,125,y))*ss(20,34,y)),kup=agir(R,(x,y)=>ss(132,140,y)*M.exp(-((x-234)**2+(y-152)**2)/260)),
  sk=agir(R,(x,y)=>M.exp(-((x-50)**2/420+(y-98)**2/1100))*ss(66,50,x)),gov=agir(R,(x,y)=>(x>288&&y>140?1-ss(288,300,x):1)*ss(385,250,y)),gogus=agir(R,(x,y)=>M.exp(-((x-165)**2/7500+(y-260)**2/5200))),
  ky=zincir(R,[[284,369],[325,348],[335,308],[318,260],[300,215],[308,182],[335,172],[366,190],[368,218],[356,230]],26,42,12);
  return(t,h)=>{const n=h.num,k=n.kikir?tepe(n.kikir,.12,.75):0,m=n.merak?tepe(n.merak,.2,.8):0,z=k*M.abs(sin(t*13));
   ky(s=>D*((1.9*sin(t*1.6-s*3.4)+.5*sin(t*2.7-s*5)+k*2*sin(t*9-s*4))*(.5+s)-m*1.2));
   olc(R,gogus,165,300,.02*sin(t*1.9)+z*.02,.014*sin(t*1.9)+z*.03);
   don(R,bag,226,66,D*(5*sin(t*2.2)+3*sin(t*3.6+2)+k*8*sin(t*13)));don(R,kup,234,134,D*(9*sin(t*2.1)+k*14*sin(t*13)));don(R,sk,62,98,D*(3*sin(t*2.2)+k*7*sin(t*13)));
   kay(R,yuz,-h.bas*.7,-m*3);don(R,bas,160,200,D*(h.bas+m*8));kay(R,bas,0,1.8*sin(t*1.9+.7)-z*7);
   don(R,gov,190,385,D*(.8*sin(t*.95)))}}});
HC.ekle('kedi',{goz:[[131.5,98,20.5,15.5,[.90,.56,.24]]],egil:[6.5,3.6,2,4.6],agirKirp:1,
 num:{kulak:.9,kulak2:.9,esne:2.6},
 kur(R){const bas=agir(R,(x,y)=>ss(232,172,y)),yuz=agir(R,(x,y)=>M.exp(-((x-95)**2/4200+(y-115)**2/3000))),k1=agir(R,(x,y)=>ss(72,8,y)*ss(82,62,x)),k2=agir(R,(x,y)=>ss(76,8,y)*ss(148,172,x)),kup=agir(R,(x,y)=>M.exp(-((x-206)**2+(y-82)**2)/240)*ss(188,200,x)),
  gov=agir(R,(x,y)=>ss(430,280,y)*(1-ss(292,312,x)*ss(365,385,y))),gogus=agir(R,(x,y)=>M.exp(-((x-130)**2/14000+(y-300)**2/9000))),
  ky=zincir(R,[[318,398],[334,425],[312,446],[270,449],[240,425],[224,370]],20,46,8);
  return(t,h)=>{const n=h.num,a=n.kulak?tepe(n.kulak,.1,.6)*(.6+.4*sin(n.kulak*40)):0,b=n.kulak2?tepe(n.kulak2,.1,.6)*(.6+.4*sin(n.kulak2*40)):0,e=n.esne?tepe(n.esne,.3,.7):0;
   const v=sin(t*1.35);ky(s=>D*(s<.3?.4*v:(5.2*v+2.4*sin(t*2.7+1))*ss(.3,.85,s)+.9*v));
   olc(R,gogus,130,330,.024*sin(t*1.45)+e*.03,.014*sin(t*1.45)+e*.012);
   don(R,k1,56,68,D*(1.5*sin(t*.8)-a*28+e*9));don(R,k2,184,68,D*(1.5*sin(t*.8+1)+b*28-e*9));don(R,kup,200,70,D*(7*sin(t*1.9)+b*20));
   kay(R,yuz,-h.bas*.9,-e*2.5);don(R,bas,115,205,D*(h.bas-e*3));kay(R,bas,0,2*sin(t*1.45+.6)-e*5);
   don(R,gov,140,440,D*(.7*sin(t*.7)))}}});
// iguana: gövde tek parça bir omurga gibi eğilir (baş ayrı kaymaz); kuyruğun kökü sabit, ucu kıvrılır
HC.ekle('iguana',{goz:[[110,117,21,20.5,[.49,.64,.31],1]],egil:[7,3.6,1.6,4.2],agirKirp:1,
 num:{selam:2.1,sinav:2.4,kuyruk:1.8,uzan:2.6},
 kur(R){
  const govde=agir(R,(x,y)=>y>=505?0:x>258?1-ss(352,400,y+(x-258)*.15):1-ss(425,478,y));
  const om=zincir(R,[[205,415],[190,330],[176,262],[160,212],[138,165]],900,901,8,govde);
  const ky=zincir(R,[[322,428],[340,462],[318,500],[262,517],[180,518],[110,522],[60,544]],26,42,10,agir(R,(x,y)=>M.max(ss(492,502,y),ss(300,312,x)*ss(420,440,y))));
  const gogus=agir(R,(x,y)=>M.exp(-((x-140)**2/5200+(y-335)**2/5200))),ger=agir(R,(x,y)=>M.exp(-((x-92)**2/2600+(y-262)**2/2400))),yuk=agir(R,(x,y)=>y>=505?0:1-ss(340,x>258?410:440,y));
  return(t,h)=>{const n=h.num;
   const s=n.selam?tepe(n.selam,.1,.7)*sin(n.selam*PI2*3)*(1.15-n.selam*.6):0;                 // baş sallama: büyükten küçüğe
   const v=n.sinav?tepe(n.sinav,.15,.85)*(.5-.5*M.cos(n.sinav*PI2*3)):0;                       // iguanaların göğüs kaldırması
   const q=n.kuyruk?tepe(n.kuyruk,.2,.7):0,z=n.uzan?tepe(n.uzan,.3,.7):0;
   const boyun=h.bas-s*10-v*4+z*9,bel=.9*sin(t*.8)+z*2.5-v*1.5;
   ky(k=>D*((1.1*(sin(t*1.15-k*2)-.55)-q*(1.7+1.7*sin(t*5.5-k*1.6)))*ss(0,.9,k)*1.5));
   om(k=>D*(k>.45?boyun/4:bel/4));
   olc(R,gogus,150,350,.028*sin(t*1.5),.016*sin(t*1.5));kay(R,ger,1.6*sin(t*1.5+.8)-s*3,1.2*sin(t*1.5)+s*2);
   kay(R,yuk,0,-v*15-z*7-1.2*sin(t*1.5+.5))}}});

/* ---------- çizim ---------- */
const VS='attribute vec2 p,q;uniform vec4 o;varying vec2 v;void main(){v=q;gl_Position=vec4(p*o.xy+o.zw,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D s;uniform vec4 e0,e1;uniform float us,isik,par;uniform vec3 gr;uniform vec3 k0,k1;uniform vec2 b,bak;uniform float g;
vec4 goz(vec4 c,vec2 u,vec4 e,vec3 k,float b){vec2 n=(u-e.xy)/e.zw;float d=dot(n,n);if(e.z<=0.||d>1.||b<.02)return c;
 float h=sqrt(1.-n.x*n.x),y=.12+.42*(1.-n.x*n.x),a=mix(-h,y,b),z=mix(h,y,b),f=.07;
 float kap=max(1.-smoothstep(a-f,a+f,n.y),smoothstep(z-f,z+f,n.y));
 float cz=(1.-smoothstep(.07,.19,abs(n.y-a)))*smoothstep(.02,.2,b);
 vec3 dr=k*(1.06-.16*(n.y+1.)*.5);if(us>0.)dr=k*(1.2-.42*d)+vec3(.10,.12,.08)*(1.-smoothstep(0.,.35,length(n-vec2(-.25,-.45))));
 vec3 r=mix(c.rgb,dr,kap);r=mix(r,k*.2,cz);return vec4(mix(c.rgb,r,1.-smoothstep(.86,1.,d)),c.a);}
vec2 bakis(vec2 u,vec4 e){if(e.z<=0.)return vec2(0.);vec2 n=(u-e.xy)/e.zw;return bak*e.zw*(1.-smoothstep(.12,.8,dot(n,n)));}
void main(){if(g>0.){float a=texture2D(s,v).a*g;gl_FragColor=vec4(gr*a,a);return;}
 vec4 c=texture2D(s,v-bakis(v,e0)-bakis(v,e1));c=goz(c,v,e0,k0,b.x);c=goz(c,v,e1,k1,b.y);c.rgb*=isik;
 if(par>0.){vec2 m=(v-e0.xy)/e0.zw,n=(v-e1.xy)/e1.zw;float p=exp(-dot(m,m)*.55)*(1.-b.x)+exp(-dot(n,n)*.55)*(1.-b.y);c.rgb=min(c.rgb+vec3(.55,.34,.05)*p*par*c.a,vec3(c.a));}gl_FragColor=c;}`;
/* bir <img>'i canlandırır. o: desen (hangi dosyalar), sinif (tuvalin css sınıfı), pay (kenar boşluğu), ag [sütun,satır], golge [yoğunluk, aşağı kayma], sigdir (object-fit:contain), yer: ne zaman oynasın (verilmezse ana menüde), sus: doğruysa gizlenir */
function canlandir(pi,o0){const PAY=o0.pay,[NX,NY]=o0.ag,yer=o0.yer||(()=>B.classList.contains('inmenu'));let gl,cv,U={},bufP,bufQ,bufI,NI=0,dead=false;
function gldemo(){cv=document.createElement('canvas');cv.className=o0.sinif;cv.setAttribute('aria-hidden','true');
 gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});if(!gl)return false;
 const pr=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(pr,h)}
 gl.bindAttribLocation(pr,0,'p');gl.bindAttribLocation(pr,1,'q');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
 for(const n of ['o','s','e0','e1','k0','k1','us','isik','par','gr','b','bak','g'])U[n]=gl.getUniformLocation(pr,n);
 bufP=gl.createBuffer();bufQ=gl.createBuffer();bufI=gl.createBuffer();const I=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;I.push(a,a+1,b,b,a+1,b+1)}NI=I.length;
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bufI);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;goster(false)});return true}
const doku=c=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
 for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return t};
const kucult=(im,w,h,pay)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,w*pay,h*pay,w*(1-2*pay),h*(1-2*pay));return c};
let A=null; // şu an oynayan hayvan
const S={}; // bir kez hazırlanan saklanır: geri dönünce yeniden hesaplanmaz, geçiş takılmaz
const dinlen=a=>Object.assign(a,{bas:0,hiz:0,hedef:0,basT:1,kirpT:rnd(1,2.5),kirpB:-9,bx:0,by:0,hx:0,hy:0,bakT:1.5,num:null,numT:rnd(1.5,3),son:'',gir:0});
const at=ad=>{const a=S[ad];if(a){for(const t of a.T)gl.deleteTexture(t);if(a.Qg)gl.deleteBuffer(a.Qg);delete S[ad]}};
function kurHayvan(ad,im,boy){const v=S[ad];if(v&&boy<=v.boy*1.3){A=dinlen(v);return}at(ad);A=S[ad]=hazirla(ad,im,boy)}
const hazirla=(ad,im,boy)=>{const v=dokular(ad,im,boy);return dinlen({...v,kare:v.o.kur(v.R)})};
function dokular(ad,im,boy){const o=TUM[ad],W=im.naturalWidth,H=im.naturalHeight,n=(NX+1)*(NY+1),R={W,H,X:new Float32Array(n),Y:new Float32Array(n),x:new Float32Array(n),y:new Float32Array(n)},Q=new Float32Array(n*2);
 // ağ resmin biraz dışına taşar: kenarlar kayarken kesilmesin
 for(let j=0,i=0;j<=NY;j++)for(let k=0;k<=NX;k++,i++){const u=-.05+1.1*k/NX,v=-.05+1.1*j/NY;Q[2*i]=u;Q[2*i+1]=v;R.X[i]=u*W;R.Y[i]=v*H}
 const k=M.min(1,M.max(.35,boy*1.15/H)),ince=k<.8?kucult(im,M.round(W*k),M.round(H*k),0):im,G=.12;
 const T=[kenarsiz(doku(ince),ince),doku(kucult(im,40,M.round(40*H/W),G))];
 gl.bindBuffer(gl.ARRAY_BUFFER,bufQ);gl.bufferData(gl.ARRAY_BUFFER,Q,gl.STATIC_DRAW);
 return{ad,o,R,Q,T,G,boy,P:new Float32Array(n*2)}}
// kenar pikselleri dışarı uzamasın diye dokunun çevresine 1 piksel boşluk (resmi ayrıca kopyalamak telefonu bekletiyordu)
const kenarsiz=(t,im)=>{const w=im.naturalWidth||im.width,h=im.naturalHeight||im.height,bos=new Uint8Array(M.max(w,h)*4);gl.bindTexture(gl.TEXTURE_2D,t);
 for(const [x,y,a,b] of [[0,0,w,1],[0,h-1,w,1],[0,0,1,h],[w-1,0,1,h]])gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,a,b,gl.RGBA,gl.UNSIGNED_BYTE,bos);return t};

/* t saniye anındaki kareyi çizer */
function ciz(t,dt){const a=A,o=a.o,R=a.R;
 // baş: hedefe yayla döner
 if((a.basT-=dt)<0){a.hedef=M.random()<.3?0:rnd(-1,1)*o.egil[0];a.basT=rnd(o.egil[2],o.egil[3])}
 for(let k=0;k<2;k++){a.hiz+=((a.hedef-a.bas)*o.egil[1]*o.egil[1]*.6-a.hiz*o.egil[1]*1.35)*dt/2;a.bas+=a.hiz*dt/2}
 if((a.bakT-=dt)<0){const m=M.random()<.4;a.hx=m?0:rnd(-.24,.24);a.hy=m?0:rnd(-.1,.1);a.bakT=rnd(.9,3)}
 const y=M.min(1,dt*16);a.bx+=(a.hx-a.bx)*y;a.by+=(a.hy-a.by)*y;
 if((a.kirpT-=dt)<0){a.kirpB=t;a.kirpT=M.random()<.22?.34:rnd(1.8,4.8)}
 // ara sıra küçük bir numara
 if(!a.num&&(a.numT-=dt)<0){const L=Object.keys(o.num).filter(k=>k!==a.son);a.num=a.son=L[M.random()*L.length|0];a.numB=t}
 const h={bas:a.bas,num:{}};if(a.num){const u=(t-a.numB)/o.num[a.num];if(u>=1){a.num=null;a.numT=rnd(2.5,5.5)}else h.num[a.num]=M.max(u,1e-4)}
 const ks=o.agirKirp?.34:.2,ku=(t-a.kirpB)/ks,esne=h.num.esne?tepe(h.num.esne,.3,.7):0,kirp=M.max(ku<1&&ku>=0?tepe(ku,.4,.55):0,esne,h.num.kikir?tepe(h.num.kikir,.12,.75):0);
 R.x.set(R.X);R.y.set(R.Y);a.kare(t,h);const kapak=M.max(kirp,h.kapak||0);
 // geliş: yerinde küçük bir yaylanma
 if((a.gir+=dt)<.7){const q=M.exp(-a.gir*6)*M.cos(a.gir*17)*.09;for(let i=0;i<R.x.length;i++){R.x[i]+=(R.x[i]-R.W/2)*q;R.y[i]-=(R.y[i]-R.H)*q}}
 const P=a.P;for(let i=0;i<R.x.length;i++){P[2*i]=R.x[i]/R.W;P[2*i+1]=R.y[i]/R.H}
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 const kx=2/(1+2*PAY),of=-1+PAY*kx,cizgi=(Pp,Qq,dx,dy)=>{gl.uniform4f(U.o,kx,-kx,of+dx*kx,-(of+dy*kx));gl.bindBuffer(gl.ARRAY_BUFFER,bufP);gl.bufferData(gl.ARRAY_BUFFER,Pp,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,Qq);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0)};
 // yumuşak gölge
 const G=a.G;gl.bindTexture(gl.TEXTURE_2D,a.T[1]);const gc=B.classList.contains('gece'),[gy,gk]=o0.golge;gl.uniform1f(U.g,gc?.38:gy);gl.uniform3fv(U.gr,gc?[.35,.5,.8]:[0,0,0]);gl.uniform1f(U.isik,gc?o0.gece:1);gl.uniform1f(U.par,h.par||0);const Qg=a.Qg||(a.Qg=(()=>{const b=gl.createBuffer(),q=a.Q.map(v=>G+v*(1-2*G));gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,q,gl.STATIC_DRAW);return b})());
 cizgi(P,Qg,0,gc?0:gk);gl.drawElements(gl.TRIANGLES,NI,gl.UNSIGNED_SHORT,0);
 gl.uniform1f(U.g,0);gl.uniform4f(U.e0,0,0,0,0);gl.uniform4f(U.e1,0,0,0,0);
 o.goz.forEach((e,i)=>{gl.uniform4f(U['e'+i],e[0]/R.W,e[1]/R.H,e[2]/R.W,e[3]/R.H);gl.uniform3fv(U['k'+i],e[4])});gl.uniform1f(U.us,o.goz[0][5]||0);gl.uniform2f(U.b,kapak,kapak);gl.uniform2f(U.bak,a.bx,a.by);
 gl.bindTexture(gl.TEXTURE_2D,a.T[0]);cizgi(P,bufQ,0,0);gl.drawElements(gl.TRIANGLES,NI,gl.UNSIGNED_SHORT,0)}
const numara=()=>{if(!A)return;const L=Object.keys(A.o.num);A.num=A.son=L[M.random()*L.length|0];A.numB=T0}; // dokununca: rastgele küçük bir hareket

/* ---------- menüye bağlama ---------- */
let acik=false,raf=0,T0=0,son=0;
/* iPhone bazen resmi hazır sayar ama ağa boş kopyalar: hayvan yok, sadece göz kapakları kalır.
   Bu yüzden önce resmin çözülmesi beklenir, çizilen karenin dolu olduğuna bakılır; boşsa asıl resim görünür, birkaç kez yeniden denenir. */
let hazir='',bekle='',bos=0,bosAd='',bakT=0,saglam=0; // saglam: üst üste kaç kez dolu çıktı; üçten sonra bakılmaz (ekran kartını bekletir)
const cozuldu=()=>{const u=pi.src;if(hazir===u||!pi.decode)return true;if(bekle!==u){bekle=u;pi.decode().catch(()=>{}).then(()=>{if(bekle===u)bekle='';if(pi.src===u){hazir=u;bak()}})}return false};
const dolu=()=>{const w=cv.width,p=new Uint8Array(w*4);gl.readPixels(0,cv.height>>1,w,1,gl.RGBA,gl.UNSIGNED_BYTE,p);let n=0;for(let i=3;i<p.length;i+=4)if(p[i]>200)n++;return n>w*.05};
const birak=()=>{bosAd=A?A.ad:'';if(A)at(A.ad);A=null;bos++;hazir='';if(acik)goster(false)};
const adi=()=>{const m=o0.desen.exec(pi.src);return m&&TUM[m[1]]?m[1]:null};
const olur=()=>!dead&&!(o0.sus&&o0.sus())&&!az.matches&&!B.classList.contains('gfxlo')&&!pi.classList.contains('lock')&&!pi.classList.contains('kjump')&&!!adi()&&pi.complete&&pi.naturalWidth>0;
function goster(v){if(!v&&acik){pi.style.transition='none';requestAnimationFrame(()=>requestAnimationFrame(()=>{pi.style.transition=''}))}acik=v; // resim solmadan, aynı anda yer değiştirsin
 pi.classList.toggle('canli',v);if(cv)cv.classList.toggle('acik',v)}
function yerlestir(){let w=pi.offsetWidth,h=pi.offsetHeight,x=pi.offsetLeft-w/2,y=pi.offsetTop;const s=pi.offsetParent;if(!w||!s)return 0;const W=s.offsetWidth,H=s.offsetHeight,c=cv.style;
 if(o0.sigdir){const k=M.min(w/pi.naturalWidth,h/pi.naturalHeight),a=pi.naturalWidth*k,b=pi.naturalHeight*k;x=pi.offsetLeft+(w-a)/2;y+=h-b;w=a;h=b}
 c.left=(x-w*PAY)/W*100+'%';c.top=(y-h*PAY)/H*100+'%';c.width=w*(1+2*PAY)/W*100+'%';c.height=h*(1+2*PAY)/H*100+'%';
 const r=M.min((devicePixelRatio||1)*(HC.yakin||1),HC.yakin>1?5:2.5,1500/(h*(1+2*PAY))),cw=M.round(w*(1+2*PAY)*r),ch=M.round(h*(1+2*PAY)*r);if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}return h*r}
function bak(){ // durum değişince: hangi hayvan, görünsün mü
 if(!olur()){if(acik)goster(false);return}
 if(bosAd&&bosAd!==adi()){bosAd='';bos=0}if(bos>4)return;
 if(!S[adi()]&&pi.classList.contains('sw')){if(acik)goster(false);return} // resim değişmek üzere, eskisini boşuna hazırlama
 if(!(A&&A.ad===adi())&&!cozuldu()){if(acik&&A)goster(false);return} // resim değişti: hazırlanana kadar eski karakter değil, yeni resim görünsün
 if(!gl&&!dead){try{if(!gldemo())dead=true}catch(e){dead=true}if(dead)return;pi.after(cv)}
 const boy=yerlestir();if(!boy)return;const ad=adi();
 const yeni=!A||A.ad!==ad||boy>A.boy*1.3;if(yeni){try{kurHayvan(ad,pi,boy)}catch(e){dead=true;goster(false);return}}
 cv.classList.toggle('sw',pi.classList.contains('sw'));
 if(!acik||yeni){A.gir=0;ciz(T0,0);if(!dolu()){birak();return}bakT=T0+2;saglam=0;if(!acik)goster(true)}dongu()}
const calis=()=>acik&&!document.hidden&&yer()&&!document.querySelector('.mov:not(.hidden)');
function dongu(){if(!raf&&calis())raf=requestAnimationFrame(tik)}
function tik(n){raf=0;if(!calis())return;const d=n-son;if(d>=30){son=n;const dt=M.min(d/1000,.06);T0+=dt;ciz(T0,dt);if(T0>bakT&&saglam<3){bakT=T0+4;saglam++;if(!dolu()){birak();return}}}raf=requestAnimationFrame(tik)}
new MutationObserver(bak).observe(pi,{attributes:true,attributeFilter:['class','src']});
new MutationObserver(bak).observe(B,{attributes:true,attributeFilter:['class']});
pi.addEventListener('load',bak);addEventListener('resize',()=>setTimeout(bak,60));document.addEventListener('visibilitychange',bak);
az.addEventListener&&az.addEventListener('change',bak);setInterval(()=>{if(yer()&&!document.hidden)bak()},700);
/* yandakileri (ok tuşuyla gelecek olanları) menü boştayken hazırla ki geçiş takılmasın.
   Telefonu dondurmasın diye: açılıştan epey sonra, dokunulmazken, teker teker ve iki parça hâlinde. komsu(ad): hazırlanacak adlar, yol(ad): resmi */
const bosta=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:3000}):setTimeout(f,250);
function onden(komsu,yol){setTimeout(()=>onden(komsu,yol),1500);
 if(HC.mesgul||!A||!calis()||pi.classList.contains('sw')||performance.now()-dokundu<1500)return;
 const ad=komsu(A.ad).find(x=>TUM[x]&&!S[x]);if(!ad)return;
 HC.mesgul=true;const im=new Image(),boy=A.boy;let v;im.src=yol(ad);
 (im.decode?im.decode():new Promise((a,b)=>{im.onload=a;im.onerror=b})).then(()=>new Promise(bosta)).then(()=>{v=dokular(ad,im,boy);return new Promise(bosta)})
  .then(()=>{const a=dinlen({...v,kare:v.o.kur(v.R)});if(S[ad]||dead)a.T.forEach(t=>gl.deleteTexture(t));else S[ad]=a}).catch(()=>{}).then(()=>{HC.mesgul=false})}
bak();return{bak,onden,numara,ciz,a:()=>A,tuval:()=>cv}}
HC.canlandir=canlandir;
let dokundu=0;addEventListener('pointerdown',()=>{dokundu=performance.now()},{capture:true,passive:true});
const az=matchMedia('(prefers-reduced-motion:reduce)'),B=document.body;
const pi=document.getElementById('petImg'),ki=document.getElementById('chImg');
if(pi){const p=HC.hayvan=canlandir(pi,{desen:/hayvan-(\w+)-menu\.webp$/,sinif:'pcanli',pay:.24,ag:[30,36],golge:[.3,.045],gece:.88});HC.bak=()=>{p.bak();HC.kaptan&&HC.kaptan.bak()};HC.numara=p.numara}
// kaptan verileri kaptan-canli.js'te; o dosya yüklenince başlar
HC.kaptanBasla=()=>{if(ki&&!HC.kaptan)HC.kaptan=canlandir(ki,{desen:/kaptan-(\w+)-menu\.webp$/,sinif:'kcanli',pay:.08,ag:[46,62],golge:[.36,.014],gece:1,sigdir:true})};
})();
