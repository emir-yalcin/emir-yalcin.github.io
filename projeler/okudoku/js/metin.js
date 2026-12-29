/* Okudoku – içerik dili.
   Satır başı işaretleri:
   @@ sınıf no   yeni ünite        %  özet            #  konu başlığı
   -  madde      |  tablo satırı   $$ formül satırı   >  günlük hayat/ipucu   ! sık yapılan hata
   ~  atölye     ?  çözümlü örnek (adımlar ;; ile)    =  kavram :: tanım
   *  soru | doğru | yanlış | yanlış | yanlış :: açıklama
   Satır içi: **kalın**, *eğik*, $matematik$ */
(function(){
const kac=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const SEM={cdot:'·',times:'×',div:'÷',le:'≤',ge:'≥',ne:'≠',approx:'≈',to:'→',infty:'∞',Rightarrow:'⇒',Leftrightarrow:'⇔',in:'∈',notin:'∉',cup:'∪',cap:'∩',subset:'⊂',emptyset:'∅',pm:'±',angle:'∠',triangle:'△',parallel:'∥',perp:'⊥',deg:'°',sum:'∑',int:'∫',land:'∧',lor:'∨',lnot:'¬',forall:'∀',exists:'∃',equiv:'≡',sim:'~',cong:'≅',propto:'∝',rightleftharpoons:'⇌',circ:'∘',Delta:'Δ',alpha:'α',beta:'β',gamma:'γ',theta:'θ',lambda:'λ',mu:'μ',pi:'π',rho:'ρ',sigma:'σ',Sigma:'Σ',tau:'τ',phi:'φ',Phi:'Φ',omega:'ω',Omega:'Ω',epsilon:'ε',varepsilon:'ε',eta:'η',nu:'ν',partial:'∂',ldots:'…',quad:' ',cdots:'⋯',setminus:'∖',Omega:'Ω',R:'ℝ',N:'ℕ',Z:'ℤ',Qq:'ℚ'};
const FN=new Set(['sin','cos','tan','cot','log','ln','max','min','lim','arcsin','arccos','arctan']);
function tex(src,blok){
 let i=0;const s=src;
 const grup=()=>{while(s[i]===' ')i++;if(s[i]==='{'){i++;const r=dizi('}');i++;return `<mrow>${r}</mrow>`}return atom()||'<mrow></mrow>'};
 function atom(){
  while(s[i]===' ')i++;
  if(i>=s.length)return'';
  let m;const k=s.slice(i);
  if(m=k.match(/^\d+(?:[.,]\d+)*/)){i+=m[0].length;return `<mn>${m[0]}</mn>`}
  if(s[i]==='{'){i++;const r=dizi('}');i++;return `<mrow>${r}</mrow>`}
  if(m=k.match(/^\\([a-zA-Z]+|.)/)){i+=m[0].length;const c=m[1];
   if(c==='left'||c==='right')return atom();if(/[;, !]/.test(c))return '<mspace width=".25em"></mspace>';
   if(c==='frac'){const a=grup(),b=grup();return `<mfrac>${a}${b}</mfrac>`}
   if(c==='sqrt'){if(s[i]==='['){const e=s.indexOf(']',i),n=s.slice(i+1,e);i=e+1;return `<mroot>${grup()}<mrow>${tex2(n)}</mrow></mroot>`}return `<msqrt>${grup()}</msqrt>`}
   if(c==='text'){const e=s.indexOf('}',i),t=s.slice(i+1,e);i=e+1;return `<mtext>${kac(t)}</mtext>`}
   if(c==='vec')return `<mover accent="true">${grup()}<mo stretchy="false">→</mo></mover>`;
   if(c==='bar'||c==='overline')return `<mover accent="true">${grup()}<mo>¯</mo></mover>`;
   if(FN.has(c))return `<mi mathvariant="normal" data-fn="${c}">${c}</mi>`+(c==='lim'||/^\s*[\^_(]/.test(s.slice(i))?'':'<mspace width=".17em"></mspace>');
   if(c==='sum'||c==='int')return `<mo data-b="1" largeop="true">${SEM[c]}</mo>`;
   if(SEM[c])return /[Α-ωℝℕℤℚ∞∅]/.test(SEM[c])?`<mi>${SEM[c]}</mi>`:c==='quad'?'<mspace width="1em"></mspace>':`<mo>${SEM[c]}</mo>`;
   return `<mo>${kac(c)}</mo>`}
  if(m=k.match(/^(?:[A-Z]'[a-zçğıöşü]+|[A-Za-zÇĞİÖŞÜçğıöşü]{3,})(?:['’][a-zçğıöşü]+)?(?: +[A-Za-zÇĞİÖŞÜçğıöşü'’]{2,})*/)){if(m[0]!=='abc'){i+=m[0].length;return `<mtext>${m[0]}</mtext>`}}
  const ch=s[i++];
  if(/[A-Za-zΑ-ωığüşöçİĞÜŞÖÇℝℕℤℚ∞]/.test(ch))return `<mi>${ch}</mi>`;
  if(ch==='-')return '<mo>−</mo>';if(ch==='*')return '<mo>·</mo>';if(ch==="'")return '<mo>′</mo>';
  if(ch==='|')return '<mo stretchy="false">|</mo>';if(ch==='°')return '<mi>°</mi>';
  return `<mo>${kac(ch)}</mo>`;
 }
 function dizi(son){let o='';while(i<s.length&&s[i]!==son){let a=atom();if(!a)break;let u='',al='';
   for(;;){while(s[i]===' '&&/[\^_]/.test(s[i+1]||''))i++;if(s[i]==='^'){i++;u=grup()}else if(s[i]==='_'){i++;al=grup()}else break}
   const alt=/data-fn="lim"|data-b/.test(a);
   if(u&&al)a=alt?`<munderover>${a}${al}${u}</munderover>`:`<msubsup>${a}${al}${u}</msubsup>`;
   else if(u)a=`<msup>${a}${u}</msup>`;else if(al)a=alt?`<munder>${a}${al}</munder>`:`<msub>${a}${al}</msub>`;
   o+=a;while(s[i]===' ')i++}return o}
 const tex2=n=>{const t=tex(n);return t.replace(/^<math[^>]*>|<\/math>$/g,'')};
 return `<math${blok?' display="block"':''}>${dizi()}</math>`;
}
function ic(s){
 const m=[];
 s=s.replace(/\$([^$]+)\$/g,(_,t)=>{m.push(tex(t));return '\u0001'+(m.length-1)+'\u0002'});
 s=kac(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*\s][^*]*)\*/g,'<em>$1</em>');
 return s.replace(/\u0001(\d+)\u0002/g,(_,n)=>m[n]);
}
const HAM={};window.ICERIK={};
window.Oku=(ders,metin)=>{HAM[ders]=(HAM[ders]||'')+'\n'+metin;const U=ICERIK[ders]={};
 let u,b,liste=null,tablo=null;
 const kapa=()=>{if(liste){b.h.push('<ul>'+liste.map(x=>`<li>${ic(x)}</li>`).join('')+'</ul>');liste=null}
  if(tablo){const [bas,...g]=tablo;b.h.push('<div class="tablo"><table><thead><tr>'+bas.map(x=>`<th scope="col">${ic(x)}</th>`).join('')+'</tr></thead><tbody>'+g.map(r=>'<tr>'+r.map(x=>`<td>${ic(x)}</td>`).join('')+'</tr>').join('')+'</tbody></table></div>');tablo=null}};
 for(const ham of HAM[ders].split('\n')){const l=ham.trim();if(!l)continue;
  const k=l.slice(0,2),r=l.slice(1).trim();
  if(k==='@@'){if(u)kapa();const [sn,no]=l.slice(2).trim().split(/\s+/);u={sinif:sn,no:+no,ozet:'',b:[],k:[],s:[]};U[sn+'/'+no]=u;b=null;continue}
  if(!u)continue;
  if(l[0]==='-'&&l[1]===' '){(liste=liste||[]).push(r);continue}
  if(k==='| '){if(liste)kapa();(tablo=tablo||[]).push(l.replace(/^\||\|$/g,'').split(/ \|(?= |$)/).map(x=>x.trim()));continue}
  if(b)kapa();
  if(l[0]==='%'){u.ozet=r}
  else if(l[0]==='#'){b={baslik:r,h:[]};u.b.push(b)}
  else if(k==='$$')b.h.push(`<div class="formul">${tex(l.replace(/^\$\$|\$\$$/g,"").trim(),1)}</div>`);
  else if(k==='> ')b.h.push(`<aside class="not ipucu"><b>Bağ kur</b><p>${ic(r)}</p></aside>`);
  else if(k==='! ')b.h.push(`<aside class="not hata"><b>Sık yapılan hata</b><p>${ic(r)}</p></aside>`);
  else if(k==='~ '){const [,w,p='']=r.match(/^(\S+)\s*(.*)$/);b.h.push(`<div class="atolye" data-w="${w}" data-p="${kac(p).replace(/"/g,'&quot;')}"></div>`)}
  else if(k==='? '){const [q,...ad]=r.split(';;').map(x=>x.trim());b.h.push(`<div class="ornek"><b class="etk">Çözümlü örnek</b><p class="oq">${ic(q)}</p><ol>${ad.map(x=>`<li hidden>${ic(x)}</li>`).join('')}</ol><button class="dgm ince" data-adim>İlk adımı göster</button></div>`)}
  else if(k==='= '){const [t,...d]=r.split('::');u.k.push({t:t.trim(),d:d.join('::').trim()})}
  else if(k==='* '){const at=r.lastIndexOf(' :: ');const [q,...o]=r.slice(0,at<0?undefined:at).split(' | ').map(x=>x.trim());u.s.push({q,o,a:at<0?'':r.slice(at+4)})}
  else b.h.push(`<p>${ic(l)}</p>`);
 }
 if(b)kapa();
};
window.Metin={tex,ic,kac};
})();
