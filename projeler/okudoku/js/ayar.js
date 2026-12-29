/* Okudoku – ayarlar. <head> içinde, çizimden önce çalışır ki sayfa yanlış temayla açılıp zıplamasın. */
(function(){
const YER='okudoku-ayar',kok=document.documentElement,$=(s,k=document)=>k.querySelector(s);
const sis=matchMedia('(prefers-color-scheme:dark)'),sisAz=matchMedia('(prefers-reduced-motion:reduce)');
/* Yazı tipleri yalnızca seçilince yüklenir; "Cihazın yazısı"nda Google'a hiç istek gitmez */
const YAZI={
 modern:{ad:'Modern',b:"'Funnel Display'",g:"'Funnel Sans'",u:'Funnel+Display:wght@400..800&family=Funnel+Sans:ital,wght@0,400..800;1,400..700'},
 yuvarlak:{ad:'Yuvarlak',b:"'Nunito'",g:"'Nunito'",u:'Nunito:ital,wght@0,400..800;1,400..700'},
 kitap:{ad:'Kitap',b:"'Literata'",g:"'Literata'",u:'Literata:ital,opsz,wght@0,7..72,400..800;1,7..72,400..700'},
 akici:{ad:'Kolay okunan',b:"'Lexend'",g:"'Lexend'",u:'Lexend:wght@400..800'},
 secik:{ad:'Harfleri seçik',b:"'Atkinson Hyperlegible Next'",g:"'Atkinson Hyperlegible Next'",u:'Atkinson+Hyperlegible+Next:ital,wght@0,400..800;1,400..700'},
 cihaz:{ad:'Cihazın yazısı',b:'system-ui',g:'system-ui'}
};
const RENK={kok:['Kök kırmızısı','#C8233A','#fff'],civit:['Çivit','#3346C4','#fff'],ceviz:['Ceviz yeşili','#1F7A5C','#fff'],mor:['Mor','#84358F','#fff'],turuncu:['Turuncu','#C24A12','#fff'],gok:['Gök','#0F7482','#fff'],muhabbet:['Muhabbet sarısı','#F3B72E','#141230'],gul:['Gül','#C22C74','#fff']};
const ac=(...v)=>v,AK=ac(['1','Açık'],['0','Kapalı']);
/* g: grup, ad: başlık, v: varsayılan, s: seçenekler, n: açıklama */
const T={
 tema:{g:'Görünüm',ad:'Tema',v:'sistem',s:[['sistem','Sistem'],['acik','Açık'],['kagit','Kâğıt'],['koyu','Koyu'],['siyah','Tam siyah']],t:'tema'},
 renk:{g:'Görünüm',ad:'Vurgu rengi',v:'kok',s:Object.entries(RENK).map(([k,r])=>[k,r[0]]),t:'renk'},
 kose:{g:'Görünüm',ad:'Köşeler',v:'yumusak',s:[['keskin','Keskin'],['yumusak','Yumuşak'],['yuvarlak','Yuvarlak']]},
 sik:{g:'Görünüm',ad:'Yerleşim',v:'rahat',s:[['siki','Sıkı'],['rahat','Rahat'],['ferah','Ferah']]},
 kilim:{g:'Görünüm',ad:'Ana sayfa kilimi',v:'sira',s:[['sira','Sırayla'],['0','Kırmızı'],['1','Yeşil'],['2','Sarı'],['3','Lacivert']]},
 yazi:{g:'Okuma',ad:'Yazı tipi',v:'modern',s:Object.entries(YAZI).map(([k,y])=>[k,y.ad]),t:'yazi'},
 boy:{g:'Okuma',ad:'Yazı boyutu',v:'100',s:['85','90','95','100','105','110','115','120','125','130','140'].map(x=>[x,'%'+x]),t:'kay'},
 satir:{g:'Okuma',ad:'Satır aralığı',v:'normal',s:[['sik','Sık'],['normal','Normal'],['genis','Geniş']]},
 en:{g:'Okuma',ad:'Metin genişliği',v:'normal',s:[['dar','Dar'],['normal','Normal'],['genis','Geniş']]},
 karsit:{g:'Okuma',ad:'Yüksek karşıtlık',v:'0',s:AK,t:'ac',n:'Soluk yazıları ve çizgileri koyulaştırır.'},
 hareket:{g:'Hareket ve ses',ad:'Animasyonlar',v:'sistem',s:[['sistem','Sistem'],['tam','Açık'],['az','Kapalı']]},
 gecis:{g:'Hareket ve ses',ad:'Sayfa geçişi',v:'akis',s:[['akis','Akış'],['kay','Kaydır'],['iplik','İplik iplik'],['sol','Solma']]},
 kutla:{g:'Hareket ve ses',ad:'Ünite bitince kutla',v:'1',s:AK,t:'ac'},
 ses:{g:'Hareket ve ses',ad:'Ses efektleri',v:'0',s:AK,t:'ac',n:'Doğru, yanlış ve “Dokudum” için kısa sesler.'},
 dinle:{g:'Hareket ve ses',ad:'Sesli okuma düğmesi',v:'1',s:AK,t:'ac',n:'Konuları cihazındaki Türkçe sesle okur.'},
 hiz:{g:'Hareket ve ses',ad:'Okuma hızı',v:'1',s:[['0.8','Yavaş'],['1','Normal'],['1.25','Hızlı'],['1.5','Çok hızlı']]},
 hedef:{g:'Çalışma',ad:'Günlük hedef',v:'3',s:[['0','Yok'],['1','1 konu'],['3','3 konu'],['5','5 konu'],['10','10 konu']]},
 kart:{g:'Çalışma',ad:'Bir turdaki tekrar kartı',v:'20',s:[['10','10'],['20','20'],['30','30'],['50','50']]},
 sure:{g:'Çalışma',ad:'Sınavda soru başına süre',v:'75',s:[['0','Süresiz'],['60','60 sn'],['75','75 sn'],['90','90 sn'],['120','120 sn']]},
 eksi:{g:'Çalışma',ad:'Dört yanlış bir doğruyu götürsün',v:'1',s:AK,t:'ac'}
};
const HAZIR=[
 ['Okudoku',{}],
 ['Gece çalışması',{tema:'siyah',renk:'muhabbet',satir:'genis'}],
 ['Kitap gibi',{tema:'kagit',yazi:'kitap',renk:'turuncu',en:'dar',kose:'keskin'}],
 ['Rahat okuma',{yazi:'akici',boy:'115',satir:'genis',karsit:'1'}],
 ['Oyuncu',{tema:'koyu',yazi:'yuvarlak',kose:'yuvarlak',renk:'gul',ses:'1'}],
 ['Sade',{tema:'acik',renk:'civit',hareket:'az',kutla:'0',sik:'siki'}]
];
const gecerli=(k,d)=>Object.hasOwn(T,k)&&T[k].s.some(x=>x[0]===d);
const v={};const varsay=()=>{for(const k in T)v[k]=T[k].v};varsay();
const al=o=>{if(o&&typeof o==='object')for(const k of Object.keys(T))if(gecerli(k,o[k]))v[k]=o[k]};
try{const h=localStorage.getItem(YER);if(h)al(JSON.parse(h));else{const e=JSON.parse(localStorage.getItem('okudoku')||'{}').tema;if(gecerli('tema',e))v.tema=e}}catch(e){}
const sakla=()=>{try{localStorage.setItem(YER,JSON.stringify(v))}catch(e){}};
const tema=()=>v.tema==='sistem'?(sis.matches?'koyu':'acik'):v.tema;
const az=()=>v.hareket==='az'||(v.hareket==='sistem'&&sisAz.matches);
function uygula(){
 const d=kok.dataset,y=YAZI[v.yazi],r=RENK[v.renk];
 d.tema=tema();d.kose=v.kose;d.sik=v.sik;d.satir=v.satir;d.en=v.en;d.karsit=v.karsit;d.hareket=az()?'az':'tam';d.gecis=v.gecis;d.dinle=v.dinle;
 kok.style.fontSize=v.boy==='100'?'':v.boy+'%';
 kok.style.setProperty('--vurgu',r[1]);kok.style.setProperty('--vurguUst',r[2]);
 kok.style.setProperty('--baslik',y.b+',system-ui,sans-serif');kok.style.setProperty('--govde',y.g+",system-ui,'Segoe UI',sans-serif");
 yukle(v.yazi);d.renk=v.renk;
 const m=$('meta[name=theme-color]');if(m)m.content={acik:'#FFFFFF',kagit:'#F5EDDC',koyu:'#100E24',siyah:'#000000'}[tema()];
}
function yukle(ad){const y=YAZI[ad];
 if(y.u&&!document.getElementById('yazi-'+ad)){if(!$('link[rel=preconnect]')){const p=document.createElement('link');p.rel='preconnect';p.href='https://fonts.gstatic.com';p.crossOrigin='';document.head.append(p)}const l=document.createElement('link');l.id='yazi-'+ad;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+y.u+'&display=swap';document.head.append(l)}
}
const din=[];const haber=k=>din.forEach(f=>f(k));
/* Tema değişimi tıklanan noktadan yayılır */
function degis(fn,e){
 if(!document.startViewTransition||az()||document.visibilityState!=='visible'){fn();return}
 const b=e&&e.currentTarget&&e.currentTarget.getBoundingClientRect?e.currentTarget.getBoundingClientRect():{left:innerWidth,top:0,width:0,height:0};
 kok.style.setProperty('--tx',b.left+b.width/2+'px');kok.style.setProperty('--ty',b.top+b.height/2+'px');kok.dataset.tur='tema';
 const t=document.startViewTransition(fn);t.ready.catch(()=>{});t.finished.finally(()=>{delete kok.dataset.tur});
}
function koy(k,d,e){if(!gecerli(k,d)||v[k]===d)return;const f=()=>{v[k]=d;sakla();uygula();haber(k)};k==='tema'?degis(f,e):f()}
sis.addEventListener('change',uygula);sisAz.addEventListener('change',uygula);
/* sesler */
let au;function ses(ad){if(v.ses!=='1')return;try{au=au||new AudioContext();au.resume();const t=au.currentTime;({d:[[660,0],[880,.09]],y:[[220,0],[175,.12]],doku:[[392,0],[523,.07],[659,.14]],bitti:[[523,0],[659,.1],[784,.2],[1047,.3]]}[ad]||[]).forEach(([f,g])=>{const o=au.createOscillator(),k=au.createGain();o.type='triangle';o.frequency.value=f;k.gain.setValueAtTime(0,t+g);k.gain.linearRampToValueAtTime(.13,t+g+.012);k.gain.exponentialRampToValueAtTime(.0008,t+g+.24);o.connect(k).connect(au.destination);o.start(t+g);o.stop(t+g+.26)})}catch(e){}}

/* --- panel --- */
function panel(){
 const d=$('#ayarlar'),gv=$('.ayar-govde',d);
 const sec=(k,t)=>{const a=`role="radiogroup" aria-labelledby="ay-${k}"`,r=(x,ic,c='')=>`<button type="button" role="radio" class="${c}" data-a="${k}" data-v="${x[0]}">${ic}</button>`;
  if(t.t==='tema')return `<div class="ay-tema" ${a}>${t.s.map(x=>r(x,`<i class="on-${x[0]}"><b></b><b></b><b></b></i><span>${x[1]}</span>`)).join('')}</div>`;
  if(t.t==='renk')return `<div class="ay-renk" ${a}>${t.s.map(x=>`<button type="button" role="radio" data-a="${k}" data-v="${x[0]}" aria-label="${x[1]}" title="${x[1]}" style="--b:${RENK[x[0]][1]}"></button>`).join('')}</div>`;
  if(t.t==='yazi')return `<div class="ay-yazi" ${a}>${t.s.map(x=>r(x,`<b data-y="${x[0]}">Ağ</b><span>${x[1]}</span>`)).join('')}</div>`;
  if(t.t==='kay')return `<div class="ay-kay"><span aria-hidden="true">A</span><input type="range" id="ay-g-${k}" aria-labelledby="ay-${k}" min="0" max="${t.s.length-1}" data-k="${k}"><span aria-hidden="true">A</span></div>`;
  return `<div class="ay-sec" ${a}>${t.s.map(x=>r(x,x[1])).join('')}</div>`};
 const gr=[...new Set(Object.values(T).map(t=>t.g))];
 gv.innerHTML=`<section><h3>Hazır görünümler</h3><div class="ay-hazir">${HAZIR.map((h,i)=>`<button type="button" data-h="${i}">${h[0]}</button>`).join('')}</div></section>`+gr.map(g=>`<section><h3>${g}</h3>${Object.entries(T).filter(([,t])=>t.g===g).map(([k,t])=>t.t==='ac'?`<div class="ay-satir"><div><b id="ay-${k}">${t.ad}</b>${t.n?`<small>${t.n}</small>`:''}</div><button type="button" class="ay-dgm" role="switch" aria-labelledby="ay-${k}" data-s="${k}"><i></i></button></div>`:`<div class="ay-blok"><b id="ay-${k}">${t.ad}${t.t==='kay'?' <output></output>':''}</b>${sec(k,t)}</div>`).join('')}</section>`).join('')+'<button type="button" class="dgm ince" data-sifir>Ayarları sıfırla</button><p class="ay-son">Ayarlar yalnızca bu tarayıcıda saklanır. Derslerdeki ilerlemen sıfırlamadan etkilenmez.</p>';
 const yan=()=>{
  gv.querySelectorAll('[data-a]').forEach(b=>{const s=v[b.dataset.a]===b.dataset.v;b.setAttribute('aria-checked',s);b.tabIndex=s?0:-1});
  gv.querySelectorAll('[data-s]').forEach(b=>b.setAttribute('aria-checked',v[b.dataset.s]==='1'));
  gv.querySelectorAll('[data-k]').forEach(i=>{const l=T[i.dataset.k].s,n=l.findIndex(x=>x[0]===v[i.dataset.k]);i.value=n;$('#ay-'+i.dataset.k+' output',gv).textContent=l[n][1];i.setAttribute('aria-valuetext',l[n][1])});
 };
 gv.querySelectorAll('[data-a]').forEach(b=>{b.onclick=e=>koy(b.dataset.a,b.dataset.v,e);
  b.onkeydown=e=>{const y={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!y)return;e.preventDefault();const l=[...b.parentElement.children],h=l[(l.indexOf(b)+y+l.length)%l.length];h.focus();h.click()}});
 gv.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{koy(b.dataset.s,v[b.dataset.s]==='1'?'0':'1');if(b.dataset.s==='ses')ses('doku')});
 gv.querySelectorAll('[data-k]').forEach(i=>i.oninput=()=>koy(i.dataset.k,T[i.dataset.k].s[+i.value][0]));
 const toplu=(o,e)=>degis(()=>{varsay();al(o);sakla();uygula();haber('hepsi')},e);
 gv.querySelectorAll('[data-h]').forEach(b=>b.onclick=e=>toplu(HAZIR[+b.dataset.h][1],e));
 $('[data-sifir]',gv).onclick=e=>toplu({},e);
 din.push(yan);yan();
 const kapa=()=>{if(!d.open||d.dataset.k)return;if(az())return d.close();d.dataset.k=1;setTimeout(()=>{delete d.dataset.k;d.close()},240)};
 /* yazı örnekleri panel açıldıktan sonra yüklenir; "Cihazın yazısı" seçiliyse hiç istek yapılmaz */
 const ornek=()=>{if(v.yazi==='cihaz')return;gv.querySelectorAll('[data-y]').forEach(b=>{yukle(b.dataset.y);b.style.fontFamily=YAZI[b.dataset.y].b+',system-ui'})};
 $('#ayar-dgm').onclick=()=>{d.showModal();setTimeout(ornek,700)};
 $('[data-kapa]',d).onclick=kapa;d.addEventListener('cancel',e=>{e.preventDefault();kapa()});d.addEventListener('click',e=>{if(e.target===d)kapa()});
 $('#tema-dgm').onclick=e=>koy('tema',['koyu','siyah'].includes(tema())?'acik':'koyu',e);
}
uygula();
document.addEventListener('DOMContentLoaded',()=>{if($('#ayarlar'))panel()});
window.Ayar={v,koy,al:o=>{al(o);sakla();uygula();haber('hepsi')},az,ses,dinle:f=>din.push(f),yazi:()=>YAZI[v.yazi].g};
})();
