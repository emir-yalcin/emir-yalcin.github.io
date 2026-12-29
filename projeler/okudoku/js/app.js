/* Okudoku – sayfalar ve ilerleme */
(function(){
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
/* Prototipsiz sözlük: adres çubuğundan gelen "constructor" gibi anahtarlar bulunamasın */
const ana=$('#icerik'),D=Object.assign(Object.create(null),Object.fromEntries(DERSLER.map(d=>[d.id,d])));
const A=window.Ayar,sinifVar=s=>Object.hasOwn(SINIFLAR,s),dersVar=(s,id)=>!!D[id]&&Object.hasOwn(D[id].u,s);
const {ic,kac}=Metin,M=Motif;
const oku=t=>{const [ad,k]=t.split('|');return{ad,k}};
const sinifAd=s=>SINIFLAR[s].ad;
/* --- kayıt --- */
const ANAHTAR='okudoku';let K;
try{K=JSON.parse(localStorage.getItem(ANAHTAR))||{}}catch(e){K={}}
if(typeof K!=='object'||Array.isArray(K))K={};
const nesne=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
/* Kayıt ve yedek dosyası güvenilmez veri sayılır: yalnızca beklenen biçim alınır */
function temizle(v){v=nesne(v);const o={i:{},kart:{},gun:[]};
 for(const [k,q] of Object.entries(nesne(v.i))){const [s,d,n]=k.split('/');if(!dersVar(s,d)||!D[d].u[s][n-1]||!q||!Array.isArray(q.b))continue;o.i[`${s}/${d}/${+n}`]={b:[...new Set(q.b.filter(x=>Number.isInteger(x)&&x>=0&&x<99))],t:+q.t||0,z:+q.z||0,n:+q.n||0}}
 for(const [k,q] of Object.entries(nesne(v.kart)))if(q&&/^\d{4}-\d\d-\d\d$/.test(q.g))o.kart[k]={k:Math.max(0,Math.min(5,q.k|0)),g:q.g};
 if(Array.isArray(v.gun))o.gun=v.gun.filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)).slice(-400);
 if(v.sinif&&sinifVar(v.sinif))o.sinif=v.sinif;
 const s=v.son;if(s&&dersVar(s.s,s.d)&&D[s.d].u[s.s][s.n-1])o.son={s:s.s,d:s.d,n:+s.n};
 if(v.bg&&/^\d{4}-\d\d-\d\d$/.test(v.bg.g))o.bg={g:v.bg.g,n:Math.max(0,v.bg.n|0)};
 return o}
K=temizle(K);
const yaz=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(K))}catch(e){}};
const bugun=(n=0)=>{const d=new Date();d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const gunIsle=()=>{const b=bugun();if(!K.gun.includes(b)){K.gun.push(b);K.gun=K.gun.slice(-400)}};
const seri=()=>{let n=0,i=K.gun.includes(bugun())?0:-1;while(K.gun.includes(bugun(i))){n++;i--}return n};
const hedefN=()=>K.bg&&K.bg.g===bugun()?K.bg.n:0;
const hedefIsle=()=>{const n=hedefN()+1;K.bg={g:bugun(),n};if(n===+A.v.hedef)setTimeout(()=>{bildir('Bugünkü hedefini tamamladın!');A.ses('bitti')},900)};
const halka=()=>{const h=+A.v.hedef;if(!h)return'';const n=hedefN();return `<div class="hedef-h"><svg class="halka" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20"/><circle class="d" cx="24" cy="24" r="20" pathLength="1" style="--o:${Math.min(1,n/h)}"/></svg><span>Bugün ${n}/${h} konu</span></div>`};
/* sayılar sıfırdan sayarak gelir */
const sayac=k=>$$('[data-say]',k).forEach(e=>{const h=+e.dataset.say,on=e.dataset.on||'';if(A.az()||!h){e.textContent=on+h;return}const t0=performance.now(),f=t=>{const p=Math.min(1,Math.max(0,t-t0)/1100);e.textContent=on+Math.round(h*(1-(1-p)**4));if(p<1&&e.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f)});
/* ünite bitince ilmek yağmuru */
function kutla(renk){A.ses('bitti');if(A.v.kutla!=='1'||A.az())return;const cv=document.createElement('canvas');cv.id='kutlama';document.body.append(cv);const r=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight,c=cv.getContext('2d');cv.width=W*r;cv.height=H*r;c.scale(r,r);
 const rk=[renk,'#F3B72E','#F6F1E4','#2C3A9E','#C8233A'],P=Array.from({length:130},(_,i)=>{const sol=i%2,a=(sol?-60:-120)*Math.PI/180+(Math.random()-.5)*.8,h=(.65+Math.random()*.75)*Math.min(1150,H*1.25);return{x:sol?0:W,y:H*.85,vx:Math.cos(a)*h,vy:Math.sin(a)*h,b:6+Math.random()*9,d:Math.random()*6,w:(Math.random()-.5)*11,r:rk[i%5]}});
 let s=performance.now();const t0=s;const f=t=>{const dt=Math.min(.033,(t-s)/1000);s=t;c.clearRect(0,0,W,H);const g=(t-t0)/1000;c.globalAlpha=Math.max(0,Math.min(1,(3.2-g)*1.6));for(const p of P){p.vy+=1150*dt;p.vx*=1-1.1*dt;p.vy*=1-.55*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.d+=p.w*dt;const k=Math.abs(Math.cos(p.d*1.3))*.8+.2;c.save();c.translate(p.x,p.y);c.rotate(p.d);c.scale(k,1);c.fillStyle=p.r;c.beginPath();c.moveTo(0,-p.b);c.lineTo(p.b,0);c.lineTo(0,p.b);c.lineTo(-p.b,0);c.fill();c.restore()}g<3.2?requestAnimationFrame(f):cv.remove()};requestAnimationFrame(f)}
const anah=(s,d,n)=>`${s}/${d}/${n}`;
const oran=k=>{const x=K.i[k];if(!x)return 0;return Math.min(1,(x.b.length/(x.n||1))*.7+((x.t||0)>=60?.3:0))};
const dersOran=(s,d)=>{const u=D[d].u[s];return u.reduce((a,_,i)=>a+oran(anah(s,d,i+1)),0)/u.length};
/* --- içerik yükleme --- */
const yuk={};
const yukle=id=>ICERIK[id]?Promise.resolve():yuk[id]=yuk[id]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=`icerik/${id}.js`;s.onload=ok;s.onerror=()=>{delete yuk[id];s.remove();no(new Error(id))};document.head.append(s)});
const hepsi=()=>Promise.allSettled(DERSLER.map(d=>yukle(d.id)));
const uniteler=()=>DERSLER.flatMap(d=>Object.entries(d.u).flatMap(([s,l])=>l.map((t,i)=>({d,s,no:i+1,...oku(t),u:(ICERIK[d.id]||{})[s+'/'+(i+1)]}))));
let bz;const bildir=t=>{const b=$('#bildirim');b.textContent=t;b.classList.add('ac');clearTimeout(bz);bz=setTimeout(()=>b.classList.remove('ac'),3200)};
const karistir=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sirala=['9','10','11','12','s'];

/* --- ana sayfa --- */
function evSayfa(){
 const son=K.son&&D[K.son.d]?K.son:null,ren=['#C8233A','#2C3A9E','#1F7A5C','#7A2E6E'],mo=['yildiz','cengel','kocboynuzu','goz'];
 const say=uniteler().length;
 return {baslik:'Lise dersleri, ilmek ilmek',h:`
 <div class="tezgah-alan"><canvas class="tezgah" role="img" aria-label="Kendi kendine dokunan, ortasında Okudoku yazan bir kilim. Tıklayınca başka renklerle yeniden dokunur."></canvas></div>
 ${son?`<div class="devam"><div class="sar"><div class="sol"><div class="m">${M.svg(D[son.d].motif)}</div><p><strong>${oku(D[son.d].u[son.s][son.n-1]).ad}</strong><br>${sinifAd(son.s)} ${D[son.d].ad}${seri()>1?`, ${seri()} gündür dokuyorsun`:''}</p></div>${halka()}<a class="dgm ana" href="#/unite/${son.s}/${son.d}/${son.n}">Kaldığın yerden devam et</a></div></div>`:''}
 <section class="sar giris"><h1>Oku, dene,<br>kendi kilimini doku.</h1><div><p>Lisenin dört yılı, Türkiye Yüzyılı Maarif Modeli’nin ünitelerine göre burada. Her ünitede anlatım, elinle kurcalayabildiğin deneyler ve test var. Öğrendiğin her konu kilimine bir sıra ekler.</p><div class="dugmeler"><a class="dgm ana" href="#/sinif/${K.sinif||9}">Derslere başla</a><a class="dgm ince" href="#/atolye">Deneyleri gör</a></div></div></section>
 <section class="sinif-sec" aria-label="Sınıfını seç">${[9,10,11,12].map((s,i)=>`<a href="#/sinif/${s}" style="--renk:${ren[i]}"><div class="fon">${M.svg(mo[i],'#fff')}</div><b>${s}</b><span>${DERSLER.filter(d=>d.u[s]).length} ders, ${DERSLER.reduce((a,d)=>a+(d.u[s]||[]).length,0)} ünite</span></a>`).join('')}</section>
 <section class="bolum vitrin"><div class="sar bol2 gor"><div><h2>Formülü ezberleme, sürükle</h2><p class="alt" style="margin:1rem 0">Üçgenin köşesini çek; açılar ve kenarlar nasıl değişiyor, kendin gör. Sinüs dalgasından gaz pistonuna ${Object.keys(ATOLYE).length} atölye, ünitelerin içinde seni bekliyor.</p><a class="dgm" href="#/atolye">Bütün atölyeler</a></div><div class="atolye" data-w="ucgen"></div></div></section>
 <section class="bolum"><div class="sar"><h2>Nasıl çalışır?</h2><p class="alt">Üyelik açmadan, hemen başlayabilirsin.</p><div class="yol gor"><div><div class="m">${M.svg('goz')}</div><h3>Oku</h3><p>Konular kısa parçalar hâlinde. Bitirdiğin parçayı “Dokudum” diye işaretle.</p></div><div><div class="m">${M.svg('cengel')}</div><h3>Dene</h3><p>Atölyelerle oyna, örneği adım adım aç, ünite testini çöz.</p></div><div><div class="m">${M.svg('kocboynuzu')}</div><h3>Doku</h3><p>Her ders bir motif, her ünite bir bant. Yıl sonunda elinde sana ait bir kilim olur; resim olarak indirebilirsin.</p></div></div></div></section>
 <section class="bolum" style="padding-top:0"><div class="sar"><h2>Bütün dersler</h2><p class="alt">${DERSLER.length} ders, ${say} ünite. Ünite adları resmî öğretim programıyla aynı.</p><div class="karolar">${DERSLER.map(d=>{const s=d.u[K.sinif]?K.sinif:Object.keys(d.u)[0];return karo(d,s,1)}).join('')}</div></div></section>`,
 sonra(){M.tezgah($('.tezgah'),A.v.kilim==='sira'?-1:+A.v.kilim)}};
}
const karo=(d,s,sin)=>`<a class="karo" style="--renk:${d.renk};--o:${dersOran(s,d.id)}" href="#/ders/${s}/${d.id}"><div class="m">${M.svg(d.motif,'#fff')}</div><h3>${d.ad}</h3><div class="bilgi"><span>${sin?(d.u.s?'Seçmeli':Object.keys(d.u).join(', ')+'. sınıf'):d.u[s].length+' '+d.tur.toLocaleLowerCase('tr')}</span><span>${dersOran(s,d.id)?'%'+Math.round(dersOran(s,d.id)*100):''}</span></div></a>`;
function sinifSayfa(s){
 if(!sinifVar(s))return yok();if(s!=='s'){K.sinif=s;yaz()}
 const l=DERSLER.filter(d=>d.u[s]),al=[...new Set(l.map(d=>d.alan))];
 return{baslik:sinifAd(s),h:`<div class="sbas" style="--renk:#141230"><div class="fon">${M.svg('yildiz','#C8233A')}</div><div class="sar"><h1>${sinifAd(s)}</h1><p>${SINIFLAR[s].not}</p></div></div><div class="sar" style="padding-bottom:4rem">${al.map(a=>`<h2 class="alan-ad">${a}</h2><div class="karolar">${l.filter(d=>d.alan===a).map(d=>karo(d,s)).join('')}</div>`).join('')}</div>`};
}
function dersSayfa(s,id){
 const d=D[id];if(!dersVar(s,id))return yok();
 return{baslik:`${d.ad} ${sinifAd(s)}`,renk:d.renk,h:`<div class="sbas"><div class="fon">${M.svg(d.motif,'#fff')}</div><div class="sar"><div class="kirinti"><a href="#/sinif/${s}">${sinifAd(s)}</a>${Object.keys(d.u).length>1?Object.keys(d.u).filter(x=>x!=s).map(x=>`<a href="#/ders/${x}/${id}">${x}. sınıfa geç</a>`).join(''):''}</div><h1>${d.ad}</h1></div></div><div class="sar"><div class="uniteler">${d.u[s].map((t,i)=>{const o=oku(t),r=oran(anah(s,id,i+1));return `<a class="uni gor" href="#/unite/${s}/${id}/${i+1}"><span class="no">${i+1}</span><div><h3>${o.ad}</h3><p>${o.k||''}</p></div><canvas data-bant="${r}" data-no="${i}" role="img" aria-label="Yüzde ${Math.round(r*100)} dokundu"></canvas></a>`}).join('')}</div></div>`,
 sonra(){$$('canvas[data-bant]').forEach(c=>bant(c,d,+c.dataset.bant,+c.dataset.no))}};
}
function bant(cv,d,o,no){const w=cv.clientWidth,h=cv.clientHeight,r=Math.min(2,devicePixelRatio||1);cv.width=w*r;cv.height=h*r;const c=cv.getContext('2d');c.scale(r,r);const s=h/17;let n=Math.ceil(w/s);if(n%2===0)n++;M.bantCiz(c,(w-n*s)/2,0,s,n,d,o,no)}

/* --- ünite --- */
async function uniteSayfa(s,id,no){
 no=+no;const d=D[id];if(!dersVar(s,id)||!d.u[s][no-1])return yok();
 await yukle(id);const u=ICERIK[id][s+'/'+no];if(!u)return yok('Bu ünitenin içeriği henüz eklenmedi.');
 const o=oku(d.u[s][no-1]),k=anah(s,id,no),x=K.i[k]=K.i[k]||{b:[],t:0,z:Date.now()};x.n=u.b.length;K.son={s,d:id,n:no};yaz();
 const on=d.u[s][no-2],so=d.u[s][no];
 return{baslik:`${o.ad} – ${sinifAd(s)} ${d.ad}`,renk:d.renk,okuma:1,h:`
 <div class="sbas"><div class="fon">${M.svg(d.motif,'#fff')}</div><div class="sar"><div class="kirinti"><a href="#/sinif/${s}">${sinifAd(s)}</a><a href="#/ders/${s}/${id}">${d.ad}</a><span>${o.ad.startsWith('Ek:')?'Ek ünite':no+'. '+d.tur.toLocaleLowerCase('tr')}</span><button type="button" data-odak title="Kısayol: F">Odak modu</button></div><h1>${o.ad}</h1><p>${ic(u.ozet)}</p></div></div>
 <div class="sar ders-izgara"><aside class="yan"><canvas height="150" aria-hidden="true"></canvas><ol>${u.b.map((b,i)=>`<li class="${x.b.includes(i)?'tamam':''}"><a href="#k${i}" data-git="k${i}">${ic(b.baslik)}</a></li>`).join('')}${u.k.length?'<li><a href="#kavram" data-git="kavram">Kavram kartları</a></li>':''}${u.s.length?`<li class="${x.t>=60?'tamam':''}"><a href="#test" data-git="test">Ünite testi</a></li>`:''}</ol></aside>
 <div>${u.b.map((b,i)=>`<section class="konu" id="k${i}"><h2>${ic(b.baslik)}</h2>${b.h.join('')}<div class="konu-alt"><button class="dgm ince doku-dgm ${x.b.includes(i)?'tamam':''}" data-doku="${i}" aria-pressed="${x.b.includes(i)}">${x.b.includes(i)?'Dokundu':'Bu konuyu dokudum'}</button><button class="dgm ince dinle-dgm" data-oku="${i}" aria-pressed="false">Sesli oku</button></div></section>`).join('')}
 ${u.k.length?`<section class="konu" id="kavram"><h2>Kavram kartları</h2><p>Önce tanımı içinden söyle, sonra kartı çevir.</p><div class="kartlar">${u.k.map(q=>`<button class="kart" aria-pressed="false"><span><span class="on">${ic(q.t)}</span><span class="ar">${ic(q.d)}</span></span></button>`).join('')}</div></section>`:''}
 ${u.s.length?`<section id="test"><h2 style="margin-bottom:1.1rem">Ünite testi</h2><div class="test"></div></section>`:''}
 <nav class="gezin" aria-label="Üniteler arası">${on?`<a href="#/unite/${s}/${id}/${no-1}"><small>Önceki</small>${oku(on).ad}</a>`:'<span></span>'}${so?`<a href="#/unite/${s}/${id}/${no+1}"><small>Sonraki</small>${oku(so).ad}</a>`:`<a href="#/ders/${s}/${id}"><small>Bitti</small>Ünite listesine dön</a>`}</nav></div><div class="bos"></div></div>`,
 sonra(){
  const cv=$('.yan canvas');let gos=oran(k);
  const cz=v=>{const w=cv.clientWidth;if(!w)return;const s=w/35;cv.style.height=s*17+'px';bant(cv,d,v,no-1)};cz(gos);
  const guncel=()=>{const h=oran(k);const t0=performance.now(),b=gos;gos=h;const f=t=>{const p=Math.min(1,Math.max(0,t-t0)/900);cz(b+(h-b)*(1-(1-p)**3));if(p<1&&cv.isConnected)requestAnimationFrame(f)};requestAnimationFrame(f);if(h>=.999&&b<.999){bildir('Bant tamamlandı! Kilimine eklendi.');kutla(d.renk)}};
  $$('[data-doku]').forEach(b=>b.onclick=()=>{const i=+b.dataset.doku,v=x.b.includes(i);x.b=v?x.b.filter(q=>q!==i):[...x.b,i];gunIsle();if(!v){hedefIsle();A.ses('doku')}else if(hedefN())K.bg.n--;yaz();b.classList.toggle('tamam',!v);b.setAttribute('aria-pressed',!v);b.textContent=v?'Bu konuyu dokudum':'Dokundu';$$('.yan li')[i].classList.toggle('tamam',!v);guncel()});
  $$('[data-oku]').forEach(b=>b.onclick=()=>seslendir(b,$('#k'+b.dataset.oku)));
  $('[data-odak]').onclick=()=>odak(1);
  $$('.kart').forEach(b=>b.onclick=()=>b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true'));
  if(u.s.length)test($('.test'),u.s.map(q=>({...q})),{anlik:1,bitti(p){x.t=Math.max(x.t||0,p);gunIsle();yaz();if(p>=60)$$('.yan li').at(-1).classList.add('tamam');guncel()}});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('.yan a').forEach(a=>a.dataset.git===e.target.id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}),{rootMargin:'-20% 0px -70%'});$$('.konu,#test').forEach(e=>io.observe(e));
 }};
}
/* --- odak modu ve sesli okuma --- */
const kok=document.documentElement;
function odak(a){if(a)kok.dataset.odak='';else delete kok.dataset.odak}
$('#odak-kapa').onclick=()=>odak(0);
const okuyucu=window.speechSynthesis;let okunan=null;
const sus=()=>{if(okuyucu)okuyucu.cancel();if(okunan){okunan.setAttribute('aria-pressed','false');okunan.textContent='Sesli oku';okunan=null}};
function seslendir(b,bol){
 if(okunan===b)return sus();sus();if(!okuyucu)return bildir('Tarayıcın sesli okumayı desteklemiyor.');
 const s=okuyucu.getVoices().filter(v=>/^tr/i.test(v.lang)),ses=s.find(v=>v.localService)||s[0];
 if(!ses&&okuyucu.getVoices().length)return bildir('Cihazında Türkçe ses yok. Sistem ayarlarından ekleyebilirsin.');
 const p=$$('h2,p,li,td,.formul',bol).filter(e=>!e.closest('.atolye,.konu-alt,[hidden]')).map(e=>e.textContent.trim()).filter(Boolean);
 okunan=b;b.setAttribute('aria-pressed','true');b.textContent='Durdur';
 p.forEach((t,i)=>{const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';if(ses)u.voice=ses;u.rate=+A.v.hiz;if(i===p.length-1)u.onend=()=>{if(okunan===b)sus()};okuyucu.speak(u)});
}
if(okuyucu)okuyucu.getVoices();
addEventListener('pagehide',sus);
/* --- test motoru --- */
function test(el,sorular,op){
 let i=0;const cev=[];sorular=karistir(sorular).slice(0,op.adet||99);
 sorular.forEach(q=>{q.sik=karistir(q.o.map((t,n)=>({t,d:n===0})))});
 let kalan=op.sure||0,say;
 const H='ABCDE';let onceki=0;
 const cubuk=()=>`<div class="iplik" aria-hidden="true">${sorular.map((_,n)=>`<i class="${op.anlik||op.bitik?(cev[n]==null?'':cev[n]?'d':'y'):(cev[n]!=null?'s':'')}"></i>`).join('')}</div>`;
 function goster(){const q=sorular[i];
  const yn=i<onceki?' geri':'';onceki=i;
  el.innerHTML=cubuk()+`<div class="soru-kutu${yn}"><p class="alt" style="margin-bottom:.5rem">Soru ${i+1}/${sorular.length}${q.et?', '+q.et:''}${op.sure?' <strong class="sayac"></strong>':''}</p><p class="soru">${ic(q.q)}</p><div>${q.sik.map((x,n)=>`<button class="sik ${!op.anlik&&q.sec===n?'sec':''}" data-n="${n}"><b>${H[n]}</b><span>${ic(x.t)}</span></button>`).join('')}</div><div class="alt2"></div>${op.anlik?'':`<div class="dugmeler" style="margin-top:1rem"><button class="dgm ince" data-g="-1" ${i?'':'disabled'}>Önceki</button><button class="dgm ince" data-g="1" ${i<sorular.length-1?'':'disabled'}>${q.sec==null?'Boş bırak':'Sonraki'}</button><button class="dgm" data-bit>Sınavı bitir</button></div>`}</div>`;
  saat();
  $$('.sik',el).forEach(b=>b.onclick=()=>{const n=+b.dataset.n,dg=q.sik[n].d;
   if(op.anlik){cev[i]=dg;A.ses(dg?'d':'y');if(dg)b.classList.add('sen');$$('.sik',el).forEach((z,m)=>{z.disabled=true;if(q.sik[m].d)z.classList.add('d');else if(m===n)z.classList.add('y')});$('.iplik',el).children[i].className=dg?'d':'y';
    $('.alt2',el).innerHTML=`<div class="acikla" role="status"><strong>${dg?'Doğru.':'Doğru cevap: '+ic(q.o[0])+'.'}</strong> ${ic(q.a)}</div><button class="dgm">${i<sorular.length-1?'Sonraki soru':'Sonucu gör'}</button>`;const nx=$('.alt2 .dgm',el);nx.focus({preventScroll:true});nx.onclick=()=>{i++;i<sorular.length?goster():son()}}
   else{if(q.sec===n){delete q.sec;cev[i]=null}else{q.sec=n;cev[i]=dg;if(i<sorular.length-1)i++}goster()}});
  $$('[data-g]',el).forEach(b=>b.onclick=()=>{i+=+b.dataset.g;goster()});const bt=$('[data-bit]',el);if(bt)bt.onclick=()=>{const bos=sorular.filter(q=>q.sec==null).length;if(!bos||bt.dataset.e){son()}else{bt.dataset.e=1;bt.textContent=`${bos} boş var, yine de bitir`}};
 }
 const saat=()=>{const z=$('.sayac',el);if(z)z.textContent=` ${Math.floor(kalan/60)}:${String(kalan%60).padStart(2,'0')}`};
 function son(){clearInterval(say);op.bitik=1;const d=cev.filter(x=>x===true).length,y=cev.filter(x=>x===false).length,p=Math.round(d/sorular.length*100);op.bitti&&op.bitti(p,d,y);
  el.innerHTML=cubuk()+`<p class="puan" data-say="${p}" data-on="%">%${p}</p><p style="margin:1rem 0">${op.anlik?(p===100?'Tek ilmek bile kaçmadı.':p>=60?'Güzel dokudun, testin kilime işlendi.':'Kaçan ilmekleri bulmak için konuya bir göz at, sonra yeniden dene. Test %60’ta kilime işlenir.'):`${d} doğru, ${y} yanlış, ${sorular.length-d-y} boş. ${op.eksi?`Net: ${(d-y/4).toLocaleString('tr')}`:''}`}</p><div class="dugmeler"><button class="dgm" data-y>Yeniden çöz</button></div>${op.anlik?'':'<h2 style="margin:2rem 0 1rem">Cevaplar</h2>'+sorular.map((q,n)=>`<div class="acikla"><p><strong>${n+1}. ${ic(q.q)}</strong></p><p>${q.sec==null?'Boş':cev[n]?'Doğru':'Yanlış: '+ic(q.sik[q.sec].t)}. ${cev[n]?'':'Doğrusu: '+ic(q.o[0])+'. '}${ic(q.a)}</p>${q.yol?`<a href="${q.yol}">Konuya git</a>`:''}</div>`).join('')}`;
  sayac(el);$('[data-y]',el).onclick=()=>{op.bitik=0;op.yeni?op.yeni():test(el,sorular,op)}}
 if(op.sure)say=setInterval(()=>{if(!el.isConnected)return clearInterval(say);kalan--;saat();if(kalan<=0){bildir('Süre doldu.');son()}},1000);
 goster();
}
/* --- atölye --- */
function atolyeSayfa(){
 const l=Object.entries(ATOLYE).filter(([,w])=>!w.gizli),gr=[...new Set(l.map(([,w])=>w.g))];let sec=gr[0];
 return{baslik:'Atölye',h:`<div class="sar sayfa"><h1>Atölye</h1><p class="alt">Ünitelerin içindeki bütün deneyler ve araçlar bir arada. Kurcala, boz, yeniden kur.</p><div class="secim">${gr.map(g=>`<button class="cip" data-gr="${g}">${g}</button>`).join('')}</div><div class="atolyeler"></div></div>`,
 sonra(){const c=()=>{$$('[data-gr]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.gr===sec));$('.atolyeler').innerHTML=l.filter(([,w])=>w.g===sec).map(([k])=>`<div class="atolye" data-w="${k}"></div>`).join('');kur($('.atolyeler'))};$$('[data-gr]').forEach(b=>b.onclick=()=>{sec=b.dataset.gr;c()});c()}};
}
function kur(k){$$('.atolye[data-w]',k).forEach(el=>{if(el.dataset.ok)return;const w=ATOLYE[el.dataset.w];if(!w){el.remove();console.warn('atölye yok:',el.dataset.w);return}
 const io=new IntersectionObserver(e=>{if(!e.some(x=>x.isIntersecting)||el.dataset.ok)return;io.disconnect();el.dataset.ok=1;el.innerHTML=`<header><b>${w.ad}</b><span>${w.a||''}</span></header><div class="g"></div>`;try{w.f($('.g',el),el.dataset.p||'')}catch(er){console.error(el.dataset.w,er)}},{rootMargin:'400px'});io.observe(el)})}
/* --- tekrar --- */
const ARALIK=[0,1,3,7,16,35];
async function tekrarSayfa(){
 const gor=Object.keys(K.i);await Promise.allSettled([...new Set(gor.map(k=>k.split('/')[1]))].filter(d=>D[d]).map(yukle));
 let kay=gor.length?'benim':'';
 return{baslik:'Tekrar',h:`<div class="sar sayfa"><h1>Tekrar</h1><p class="alt">Bildiğin kart 1, 3, 7, 16 ve 35 gün sonra yeniden gelir; bilemediğin hemen. Kartlar açtığın ünitelerin kavramlarından oluşur, istersen bir ders de seçebilirsin.</p><div class="secim">${gor.length?`<button class="cip" data-k="benim">Açtığım üniteler</button>`:''}${DERSLER.map(d=>`<button class="cip" data-k="${d.id}" style="--renk:${d.renk}"><span class="m">${M.svg(d.motif)}</span>${d.ad}</button>`).join('')}</div><div id="tk"></div></div>`,
 sonra(){const al=$('#tk');
  async function bas(){$$('[data-k]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===kay));
   if(!kay){al.innerHTML='<p>Başlamak için yukarıdan bir ders seç.</p>';return}
   if(kay!=='benim')await yukle(kay);
   const u=uniteler().filter(x=>x.u&&(kay==='benim'?K.i[anah(x.s,x.d.id,x.no)]:x.d.id===kay));
   const hep=u.flatMap(x=>x.u.k.map(q=>({...q,x,id:x.d.id+':'+q.t})));const b=bugun();
   let l=karistir(hep.filter(q=>!K.kart[q.id]||K.kart[q.id].g<=b)).slice(0,+A.v.kart);const top=l.length;let bil=0;
   const goster=()=>{const q=l[0];if(!q){al.innerHTML=`<p class="puan" data-say="${bil}">${bil}</p><p style="margin:1rem 0">${top?'kart bugünlük tamam.':hep.length?'Bugün için bekleyen kart yok. Yarın yine gel ya da başka bir ders seç.':'Bu seçimde kart yok.'}</p>${top?'<button class="dgm">Yeni tur</button>':''}`;sayac(al);const z=$('.dgm',al);if(z)z.onclick=bas;return}
    al.innerHTML=`<button class="tekrar-kart" style="--renk:${q.x.d.renk}"><span class="fon">${M.svg(q.x.d.motif,'#fff')}</span><span class="t">${ic(q.t)}</span><small>${q.x.d.ad}, ${q.x.ad}. Çevirmek için dokun</small></button><div class="dugmeler" style="margin-top:1rem"></div><p style="margin-top:1rem">${l.length} kart kaldı</p>`;
    $('.tekrar-kart',al).onclick=e=>{const c=e.currentTarget;if(c.dataset.a)return;c.dataset.a=1;$('.t',c).outerHTML=`<span class="d">${ic(q.d)}</span>`;$('small',c).textContent=q.t.replace(/\$/g,'');
     $('.dugmeler',al).innerHTML='<button class="dgm ana" data-b="0">Bilemedim</button><button class="dgm" data-b="1">Bildim</button>';$$('[data-b]',al).forEach(z=>z.onclick=()=>{const s=K.kart[q.id]||{k:0};if(+z.dataset.b){s.k=Math.min(5,s.k+1);bil++;l.shift()}else{s.k=0;l.push(l.shift())}s.g=bugun(ARALIK[s.k]);K.kart[q.id]=s;gunIsle();yaz();goster()})}};
   goster()}
  $$('[data-k]').forEach(b=>b.onclick=()=>{kay=b.dataset.k;bas()});bas()}};
}
/* --- sınav --- */
function sinavSayfa(){
 let s=String(K.sinif||9),adet=20;const sec=new Set;
 return{baslik:'Sınav',h:`<div class="sar sayfa"><h1>Sınav hazırla</h1><p class="alt">Sınıfını ve derslerini seç; sorular ünite testlerinden karışık gelir. ${+A.v.sure?`Soru başına ${A.v.sure} saniye süre verilir`:'Süre sınırı yok'}${A.v.eksi==='1'?', dört yanlış bir doğruyu götürür':''}. Bunları Ayarlar’dan değiştirebilirsin.</p><div id="sv"></div></div>`,
 sonra(){const al=$('#sv');const form=()=>{const l=DERSLER.filter(d=>d.u[s]);
   al.innerHTML=`<h3>Sınıf</h3><div class="secim">${sirala.map(x=>`<button class="cip" data-s="${x}" aria-pressed="${x===s}">${sinifAd(x)}</button>`).join('')}</div><h3>Dersler</h3><div class="secim">${l.map(d=>`<button class="cip" data-d="${d.id}" aria-pressed="${sec.has(d.id)}"><span class="m">${M.svg(d.motif)}</span>${d.ad}</button>`).join('')}</div><h3>Soru sayısı</h3><div class="secim">${[10,20,40].map(n=>`<button class="cip" data-n="${n}" aria-pressed="${n===adet}">${n}</button>`).join('')}</div><button class="dgm ana" ${sec.size?'':'disabled'}>${sec.size?'Sınavı başlat':'Önce ders seç'}</button>`;
   $$('[data-s]',al).forEach(b=>b.onclick=()=>{s=b.dataset.s;sec.clear();form()});$$('[data-d]',al).forEach(b=>b.onclick=()=>{const d=b.dataset.d;sec.has(d)?sec.delete(d):sec.add(d);form()});$$('[data-n]',al).forEach(b=>b.onclick=()=>{adet=+b.dataset.n;form()});
   $('.ana',al).onclick=async()=>{await Promise.all([...sec].map(yukle));const h=karistir(uniteler().filter(x=>x.s===s&&sec.has(x.d.id)&&x.u).flatMap(x=>x.u.s.map(q=>({...q,et:`${x.d.ad}, ${x.ad}`,yol:`#/unite/${x.s}/${x.d.id}/${x.no}`})))).slice(0,adet);if(!h.length)return bildir('Bu seçimde soru bulunamadı.');al.innerHTML='<div class="test"></div>';test($('.test',al),h,{sure:h.length*A.v.sure,eksi:A.v.eksi==='1',bitti(){gunIsle();yaz()},yeni:form})}};form()}};
}
/* --- sözlük --- */
async function sozlukSayfa(){
 await hepsi();const hep=uniteler().filter(x=>x.u).flatMap(x=>x.u.k.map(q=>({...q,x}))).sort((a,b)=>a.t.localeCompare(b.t,'tr'));let d='';
 return{baslik:'Sözlük',h:`<div class="sar sayfa"><h1>Sözlük</h1><p class="alt">Bütün derslerden ${hep.length} kavram.</p><input class="gir" type="search" placeholder="Kavram ara" aria-label="Kavram ara"><div class="secim"><button class="cip" data-d="">Hepsi</button>${DERSLER.map(d=>`<button class="cip" data-d="${d.id}">${d.ad}</button>`).join('')}</div><dl class="sozluk"></dl></div>`,
 sonra(){const g=$('.gir'),c=()=>{const a=g.value.toLocaleLowerCase('tr');$$('[data-d]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===d));const l=hep.filter(q=>(!d||q.x.d.id===d)&&(!a||(q.t+' '+q.d).toLocaleLowerCase('tr').includes(a)));$('.sozluk').innerHTML=l.slice(0,300).map(q=>`<div style="--renk:${q.x.d.renk}"><dt>${ic(q.t)}</dt><dd>${ic(q.d)}</dd><a href="#/unite/${q.x.s}/${q.x.d.id}/${q.x.no}">${q.x.d.ad}${q.x.s==='s'?'':' '+q.x.s}</a></div>`).join('')||'<p>Sonuç yok. Daha kısa bir sözcük dene.</p>'};g.oninput=c;$$('[data-d]').forEach(b=>b.onclick=()=>{d=b.dataset.d;c()});c()}};
}
/* --- kilim --- */
function kilimSayfa(){
 const l=Object.entries(K.i).map(([k,v])=>{const [s,d,n]=k.split('/');return{k,s,d:D[d],n:+n,z:v.z,o:oran(k)}}).filter(x=>x.d&&x.o>0).sort((a,b)=>a.z-b.z);
 const tam=l.filter(x=>x.o>=.999).length;
 return{baslik:'Kilimim',h:`<div class="sar sayfa"><h1>Kilimim</h1>${l.length?`<div class="sayilar"><p><b data-say="${l.length}">${l.length}</b>başlanan bant</p><p><b data-say="${tam}">${tam}</b>tamamlanan bant</p><p><b data-say="${seri()}">${seri()}</b>günlük seri</p>${+A.v.hedef?`<p><b>${hedefN()}/${A.v.hedef}</b>bugünkü hedef</p>`:''}</div><div class="kilim-alan"><canvas id="kl" role="img" aria-label="Öğrendiğin ünitelerden oluşan kilim"></canvas></div><div class="dugmeler"><button class="dgm ana" id="indir">Resim olarak indir</button><button class="dgm ince" id="yedek">İlerlememi yedekle</button><label class="dgm ince">Yedekten yükle<input type="file" accept="application/json" id="geri" hidden></label><button class="dgm ince" id="sok">Kilimi sök</button></div>`:`<p class="alt">Tezgâh kurulu, ilk ilmek seni bekliyor. Bir ünitede konuyu okuyup “Bu konuyu dokudum” dediğinde ilk bandın burada belirecek.</p><div class="dugmeler"><a class="dgm ana" href="#/sinif/${K.sinif||9}">Bir ünite seç</a><label class="dgm ince">Yedekten yükle<input type="file" accept="application/json" id="geri" hidden></label></div>`}</div>`,
 sonra(){const cv=$('#kl');sayac(ana);
  if(cv){const n=69,s=Math.max(4,Math.min(11,Math.floor(cv.parentElement.clientWidth/(n+4)))),k=2,W=n*s,H=l.length*17*s+s*8;cv.width=W*k;cv.height=H*k;cv.style.width=W+'px';const c=cv.getContext('2d');c.scale(k,k);c.fillStyle='#141230';c.fillRect(0,0,W,H);
   c.strokeStyle='#F6F1E4';for(let x=0;x<n;x+=2){c.globalAlpha=.8;for(const [a,b] of [[0,s*4],[H-s*4,H]]){c.beginPath();c.moveTo(x*s+s/2,a);c.lineTo(x*s+s/2,b);c.stroke()}}c.globalAlpha=1;
   let i=0;const f=()=>{if(i>=l.length)return;M.bantCiz(c,0,s*4+(l.length-1-i)*17*s,s,n,l[i].d,l[i].o,i);i++;setTimeout(f,70)};f();
   const ver=(u,a)=>{const e=document.createElement('a');e.href=u;e.download=a;e.click()};
   $('#indir').onclick=()=>ver(cv.toDataURL('image/png'),'okudoku-kilimim.png');
   $('#yedek').onclick=()=>ver(URL.createObjectURL(new Blob([JSON.stringify({...K,ayar:A.v})],{type:'application/json'})),'okudoku-yedek.json');
   $('#sok').onclick=e=>{if(!e.target.dataset.e){e.target.dataset.e=1;e.target.textContent='Bütün ilerleme silinecek. Emin misin?';return}K={i:{},kart:{},gun:[]};yaz();ciz()}}
  $('#geri').onchange=async e=>{try{const d=e.target.files[0];if(!d||d.size>4e6)throw 0;const v=JSON.parse(await d.text());if(!v||typeof v.i!=='object')throw 0;K=temizle(v);yaz();if(v.ayar)A.al(v.ayar);bildir('Yedek yüklendi.');ciz()}catch(_){bildir('Bu dosya bir Okudoku yedeği değil.')}}}};
}
function hakkinda(){return{baslik:'Hakkında',h:`<div class="sar sayfa"><h1>Okudoku hakkında</h1><div class="duz"><p>Okudoku adı “oku” ve “doku”dan geliyor. Anadolu’da kilim dokuyanlar hikâyelerini motiflerle anlatırdı; burada da öğrendiğin her konu bir motife dönüşüyor.</p>
<h2>Müfredat</h2><p>Ünite ve tema adları ile konu sınırları, Millî Eğitim Bakanlığının Türkiye Yüzyılı Maarif Modeli öğretim programlarından alındı. Programların aslı <a href="https://tymm.meb.gov.tr/ogretim-programlari" target="_blank" rel="noopener">tymm.meb.gov.tr</a> adresinde.</p><ul>${[9,10,11,12].map(s=>`<li><strong>${sinifAd(s)}:</strong> ${SINIFLAR[s].not}</li>`).join('')}</ul>
<p>Sağlık Bilgisi ve Trafik Kültürü dersinin üniteleri resmî sitede yayımlanmadığı için bölümleri biz düzenledik. İngilizce, hazırlık sınıfı okumayanların (9-12) programına göre hazırlandı.</p>
<h2>Kapsam dışı</h2><p>Matematik Uygulamaları, Sosyal Bilim Çalışmaları, ikinci yabancı diller ile fen, imam hatip, meslek, spor ve güzel sanatlar liselerine özgü dersler şimdilik yok.</p>
<h2>Bir uyarı</h2><p>Okudoku bağımsız bir çalışmadır; MEB’in resmî sitesi değildir. Anlatımlar ders kitabının yerini tutmaz, onu anlamana yardım eder. Sınavlarda ders kitabını ve öğretmenini esas al.</p>
<h2>Gizlilik</h2><p>Üyelik ve çerez yok. İlerlemen ve ayarların yalnızca kendi tarayıcında saklanır; Kilimim sayfasından yedekleyebilir ya da silebilirsin. Seni izleyen hiçbir araç yok. Yazı tipleri Google Fonts’tan yüklenir; bu sırada tarayıcın IP adresini Google’a iletir. İstemezsen Ayarlar’dan “Cihazın yazısı”nı seç. Sesli okuma, tarayıcının sunduğu sesle çalışır.</p></div></div>`}}
function yok(t){return{baslik:'Bulunamadı',h:`<div class="sar sayfa"><h1>Bu ilmek kaçmış</h1><p class="alt">${t||'Aradığın sayfa burada yok.'}</p><a class="dgm" href="#/">Ana sayfaya dön</a></div>`}}

/* --- yönlendirme --- */
let sira=0,tik=null,simdiki='';const konum=new Map;
history.scrollRestoration='manual';
const imlec=()=>$$('.ust nav').forEach(n=>{const i=$('.imlec',n),h=$('a[aria-current]',n);if(!h||!h.offsetWidth){i.style.opacity=0;return}const ilk=i.style.opacity!=='1';if(ilk)i.style.transition='opacity .25s';i.style.width=h.offsetWidth+'px';i.style.translate=h.offsetLeft+'px 0';i.style.opacity=1;if(ilk)requestAnimationFrame(()=>requestAnimationFrame(()=>i.style.transition=''))});
async function ciz(){
 let y;try{y=decodeURIComponent(location.hash.slice(1)||'/')}catch(e){y='/yok'}if(y[0]!=='/')return;
 const kart=tik&&tik.isConnected?tik:null,don=tik?0:konum.get(y)||0;tik=null;sus();odak(0);
 const [,a,b,c,d]=y.split('/'),no=++sira;let s;
 const R={__proto__:null,'':evSayfa,sinif:()=>sinifSayfa(b),ders:()=>dersSayfa(b,c),unite:()=>uniteSayfa(b,c,d),atolye:atolyeSayfa,tekrar:tekrarSayfa,sinav:sinavSayfa,sozluk:sozlukSayfa,kilim:kilimSayfa,hakkinda};
 try{s=await(R[a||'']||yok)()}catch(e){console.error(e);s=yok('İçerik yüklenemedi. Sayfayı yenileyip tekrar dene.')}
 if(no!==sira)return;
 const koy=()=>{simdiki=y;ana.innerHTML=s.h;ana.style.setProperty('--renk',s.renk||'#C8233A');document.title=s.baslik+' – Okudoku';scrollTo({top:0,behavior:'instant'});okumaCiz();$('#okuma').hidden=!s.okuma;
  $$('.ust nav a,.alt-cubuk a').forEach(l=>{const h=l.getAttribute('href').slice(1);const v=h==='/'?y==='/':y===h||(h.startsWith('/sinif/')&&['ders','unite'].includes(a)&&h==='/sinif/'+b);v?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current')});
  s.sonra&&s.sonra();kur(ana);imlec();if(don)scrollTo({top:don,behavior:'instant'})};
 if(document.startViewTransition&&ana.childElementCount&&document.visibilityState==='visible'&&!A.az()){
  /* tıklanan karo, açılan sayfanın başlığına dönüşür */
  const morf=kart&&/<div class="sbas"/.test(s.h);if(morf)kart.style.viewTransitionName='kart';
  const t=document.startViewTransition(()=>{koy();if(morf)$('.sbas',ana).style.viewTransitionName='kart'});t.ready.catch(()=>{});t.finished.finally(()=>{const b=$('.sbas',ana);if(b)b.style.viewTransitionName=''})}
 else koy();
 if(no>1)ana.focus({preventScroll:true});
}
addEventListener('hashchange',ciz);addEventListener('resize',imlec);document.fonts&&document.fonts.ready.then(imlec);
document.addEventListener('click',e=>{const l=e.target.closest('a[href^="#/"]');if(l)tik=l;if(e.target.closest('[data-ayar]'))$('#ayar-dgm').click()},true);
/* karolarda imleci izleyen ışık ve hafif eğim; karede en çok bir kez yazılır */
let eg=null,egR=0;
if(matchMedia('(hover:hover)').matches){
 ana.addEventListener('pointermove',e=>{const k=e.target.closest('.karo,.sinif-sec a');if(eg&&eg.k!==k)duzelt(eg.k);eg=k?{k,x:e.clientX,y:e.clientY}:null;if(k&&!egR)egR=requestAnimationFrame(()=>{egR=0;if(!eg||A.az())return;const r=eg.k.getBoundingClientRect(),x=(eg.x-r.left)/r.width,y=(eg.y-r.top)/r.height,s=eg.k.style;s.setProperty('--ix',x*100+'%');s.setProperty('--iy',y*100+'%');s.setProperty('--ry',(x-.5)*9+'deg');s.setProperty('--rx',(.5-y)*9+'deg')})},{passive:true});
 ana.addEventListener('pointerleave',()=>{if(eg){duzelt(eg.k);eg=null}});
}
function duzelt(k){k.style.setProperty('--rx','0deg');k.style.setProperty('--ry','0deg')}
document.addEventListener('click',e=>{const g=e.target.closest('[data-git],[data-atla]');if(g){e.preventDefault();const h=g.dataset.git?document.getElementById(g.dataset.git):ana;h.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});if(!g.dataset.git)ana.focus();return}
 const ad=e.target.closest('[data-adim]');if(ad){const l=$$('li[hidden]',ad.parentElement);if(l[0])l[0].hidden=false;if(l.length<=1)ad.remove();else ad.textContent='Sonraki adım'}});
let okR=0;function okumaCiz(){okR=0;if(simdiki)konum.set(simdiki,scrollY);const o=$('#okuma');if(!o.hidden){const h=document.documentElement.scrollHeight-innerHeight;o.style.scale=`${h>0?scrollY/h:0} 1`}}
addEventListener('scroll',()=>{if(!okR)okR=requestAnimationFrame(okumaCiz)},{passive:true});
A.dinle(k=>{requestAnimationFrame(imlec);if(k==='yazi'||k==='hepsi')setTimeout(imlec,600);
 if(['kilim','hareket','hedef','hepsi'].includes(k)&&simdiki==='/'){const h=scrollY;const s=evSayfa();ana.innerHTML=s.h;s.sonra();kur(ana);scrollTo({top:h,behavior:'instant'})}});
/* arama */
const dlg=$('#arama'),gir=$('#ara-gir'),sonuc=$('#ara-son');let dizin=null;
const ac=()=>{dlg.showModal();gir.select();ara();hepsi().then(()=>{dizin=uniteler();ara()})};
function ara(){const q=gir.value.trim().toLocaleLowerCase('tr');if(q.length<2){sonuc.innerHTML='<p class="alt">En az iki harf yaz. Örneğin “türev”, “mitoz”, “Tanzimat”.</p>';return}
 const l=[];for(const x of dizin||uniteler()){let p=0,n='';const e=t=>t.toLocaleLowerCase('tr').includes(q);if(e(x.ad)||e(x.k||''))p=5;if(x.u){const b=x.u.b.find(b=>e(b.baslik));if(b){p+=4;n=b.baslik}const k=x.u.k.find(k=>e(k.t));if(k){p+=6;n=k.t+': '+k.d}if(!p&&x.u.b.some(b=>e(b.h.join(' ').replace(/<[^>]+>/g,''))))p=1}if(!p&&e(x.d.ad))p=1;if(p)l.push([p,x,n])}
 l.sort((a,b)=>b[0]-a[0]);sonuc.innerHTML=l.slice(0,24).map(([,x,n])=>`<a href="#/unite/${x.s}/${x.d.id}/${x.no}" style="--renk:${x.d.renk}"><span class="m">${M.svg(x.d.motif,'#fff')}</span><span><strong>${x.ad}</strong> ${x.k||''}<small>${sinifAd(x.s)} ${x.d.ad}${n?'. '+ic(n):''}</small></span></a>`).join('')||'<p class="alt">Sonuç yok. Başka bir sözcükle dene.</p>'}
gir.oninput=ara;$('#ara-dgm').onclick=ac;sonuc.onclick=e=>{if(e.target.closest('a'))dlg.close()};dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
gir.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const a=$('a',sonuc);if(a){window.self!==window.top?location.replace(a.getAttribute('href')):location.hash=a.getAttribute('href');dlg.close()}}};
addEventListener('keydown',e=>{if($('dialog[open]')===null&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)){if(e.key==='Escape')odak(0);else if(e.key.toLowerCase()==='f'&&$('[data-odak]'))odak(!('odak' in kok.dataset))}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();dlg.open?dlg.close():ac()}});
$('#logo-motif').innerHTML=M.svg('yildiz');
$('#son-bant').style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(M.svg('muska','#C8233A').replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34"'))}")`;
window.OkuTest={yukle,hepsi,uniteler,kur};
ciz();
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
