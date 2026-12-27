/* HİKAYE: maç içi kaptan sözleri (korsan.js'ten sonra) */
(function(){
const $=s=>document.querySelector(s);
/* ---- 2) Maç içi: kaptana özel sözler (gemi batınca) ---- */
const SAY={
 kizilsakal:{w:['Hah! Sakalıma yemin olsun!','Dibe kadar git, tayfa!',"Kızıl Sakal'dan kaçış yok!"],l:['Bunu ödeyeceksin!','Sakalım tutuştu!','Hain! Gemimi batırdın!']},
 firtina:{w:['Hesapladığım gibi.','Bir hedef daha eksildi.','Fırtına hep kazanır.'],l:['Kayıp kabul edilebilir. Devam.','Bu bir uyarıydı. Sıra bende.','Bir daha dikkatsizlik yok.']},
 genc:{w:['Vay be, batırdım!','Haritaya not ettim: bir gemi eksik!','Babam görse gurur duyardı!'],l:['Olamaz, gemim!','Ama bu haksızlık!','Tamam, sakin... Bir planım var!']},
 yasli:{w:['Bu numarayı ben icat ettim, evlat.','Yaşlı kurt hâlâ ısırır.','Acele etme, deniz bekler.'],l:['Eh, eskiden daha hızlıydım.','Bunu da gördüm, beterini de.','Gençler hep şanslıdır.']}};
function capSay(txt){const b=$('#bubMe');if(!b)return;b.textContent=txt;b.classList.remove('hidden','pop');void b.offsetWidth;b.classList.add('pop');window.kBub&&kBub(b);clearTimeout(b._t);b._t=setTimeout(()=>b.classList.add('hidden'),3800)}
const ks=window.kShot;window.kShot=(r,mine)=>{try{ks&&ks(r,mine)}catch(e){}
 if(r&&r.hit&&r.sunk&&!(window.krOn&&krOn())){const K=window.KAPI,D=((window.HKD||{})[K&&K.lang]||{}).SAY,Q=D&&D.kizilsakal?D:SAY;const eb=window.EF?EF.bol():null,L=(K&&K.curCap()==='efendi'?EF.say[eb!==null&&eb<3?'cirak':'efendi']:Q[(K&&K.curCap())||'kizilsakal']||Q.kizilsakal)[mine?'w':'l'];setTimeout(()=>capSay(L[Math.floor(Math.random()*L.length)]),2100)}};

})();
