/* Okudoku – kilim motifleri ve dokuma tezgâhı */
(function(){
// 4 yönlü simetrik çeyrekler (8×8, merkez sağ altta) ya da yarım motifler (8×15)
const Q={
yildiz:`.......#
......##
#....###
##..####
.######.
..####.#
.####.##
####.##.`,
yildiz2:`.......#
.......#
..#...##
...#..##
....####
.....##.
..####.#
######.#`,
goz:`.......#
......#.
.....#.#
....#.#.
...#.#.#
..#.#.##
.#.#.###
#.#.####`,
pitrak:`...#...#
...##..#
.#..#.##
.##..###
...#.##.
##..##.#
..###.##
.###.###`,
kocboynuzu:`.#####..
#.....#.
#.###.#.
#.#.#.#.
#.#...#.
#.#####.
.#.....#
..######`,
cengel:`########
#.......
#.######
#.#.....
#.#.####
#.#.#..#
#.#.#.##
#.#.####`,
petek:`....####
...#....
..#..###
.#..#...
#..#..##
#.#..#..
#.#.#..#
#.#.#.##`,
muska:`.......#
......##
.....#.#
....##.#
...#.###
..##.#.#
.#.#.#.#
########`,
tarak:`#.#.#.#.
#.#.#.#.
#######.
......#.
.####.#.
.#..#.##
.#.##.#.
.#....##`,
dama:`##..##..
##..##..
..##..##
..##..##
##..##..
##..##..
..##..##
..##..##`,
labirent:`########
#......#
#.####.#
#.#..#.#
#.#.##.#
#.#....#
#.######
#.......`,
elele:`.##.....
.##....#
#######.
.##..##.
.##.#..#
#..#..##
#...#.##
..#..###`,
suyolu:`#...#...
##.##..#
.###..##
..#..##.
#...##..
##.##..#
.###..##
..#..##.`,
dalga:`..###...
.#...#..
#.###.#.
.#...#.#
#.###.#.
.#...#.#
..###.#.
.....#.#`,
kartal:`#......#
##....##
###..##.
.######.
..####.#
#..##.##
##...###
.#######`
};
const H={
elibelinde:`......##
......##
.......#
..######
.#...###
#.##..##
#..#..##
.##...##
.....###
....####
...###.#
..###..#
.###...#
########
########`,
hayatagaci:`.......#
......##
...#...#
....#..#
..#..#.#
...#..##
.#..#..#
..#..#.#
#..#..##
.#..#..#
..#..#.#
...#..##
....#..#
.......#
....####`,
lale:`#......#
##....##
##...###
###..###
###.####
########
.#######
..######
....####
.......#
.##....#
..##...#
...##..#
....##.#
......##`,
kosan:`......##
......##
.......#
..######
.##..###
##...###
#....###
.....###
....###.
...###..
..###...
.###....
.##.....
.##.....
###.....`,
ay:`.......#
.......#
......##
......##
#######.
.#####..
..####..
...###..
...###..
..####..
..###..#
.###..##
.##..#..
##.#....
#.......`
};
const ONB={};
function grid(ad){
 if(ONB[ad])return ONB[ad];
 let r;
 if(Q[ad]){const q=Q[ad].split('\n').map(s=>s.padEnd(8,'.').slice(0,8));r=q.concat(q.slice(0,7).reverse())}
 else r=(H[ad]||H.elibelinde).split('\n').map(s=>s.padEnd(8,'.').slice(0,8));
 return ONB[ad]=r.map(s=>{const a=[...s].map(c=>c==='#'?1:0);return a.concat(a.slice(0,7).reverse())});
}
function svg(ad,renk='currentColor',cls='motif'){
 const g=grid(ad);let d='';
 g.forEach((row,y)=>{for(let x=0;x<15;x++)if(row[x]){let w=1;while(row[x+w])w++;d+=`M${x} ${y}h${w}v1h-${w}z`;x+=w}});
 return `<svg class="${cls}" viewBox="0 0 15 15" aria-hidden="true" shape-rendering="crispEdges"><path fill="${renk}" d="${d}"/></svg>`;
}
const BOYA={kok:'#C8233A',civit:'#2C3A9E',muhabbet:'#F3B72E',ceviz:'#1F7A5C',mor:'#7A2E6E',turuncu:'#E8662A',gok:'#1B9AAA',yun:'#F6F1E4',gece:'#1A1838'};
// 5×7 dokuma harfleri
const F={O:['.###.','#...#','#...#','#...#','#...#','#...#','.###.'],K:['#...#','#..#.','#.#..','##...','#.#..','#..#.','#...#'],U:['#...#','#...#','#...#','#...#','#...#','#...#','.###.'],D:['####.','#...#','#...#','#...#','#...#','#...#','####.']};

function ilmek(c,x,y,s,renk,parlak=0){
 c.fillStyle=renk;c.fillRect(x,y,s+.6,s+.6);
 c.fillStyle='rgba(255,255,255,'+(0.10+parlak)+')';c.fillRect(x+s*.28,y,s*.44,s*.9);
 c.fillStyle='rgba(10,5,30,.20)';c.fillRect(x,y+s-Math.max(1,s*.13),s+.6,Math.max(1,s*.13));
 c.fillStyle='rgba(10,5,30,.10)';c.fillRect(x,y+s*.42,s+.6,Math.max(.6,s*.07));c.fillRect(x,y,Math.max(.6,s*.09),s);
}
// Ana sayfa kilimi: desen hesabı
function desen(cols,rows,pal){
 const B=BOYA,g=Array.from({length:rows},()=>Array(cols).fill(pal.zemin)),mid=(cols-1)/2;
 const bant=(y0,h,fn)=>{for(let y=0;y<h;y++)for(let x=0;x<cols;x++){if(y0+y<rows&&y0+y>=0){const r=fn(x,y,Math.abs(x-mid));if(r)g[y0+y][x]=r}}};
 const zik=(y0,a,b,c)=>bant(y0,5,(x,y,d)=>{const t=Math.floor(d)%8,k=t<4?t:7-t;return y===4-k?b:y>4-k?c:a});
 const dis=(y0,a,b)=>bant(y0,2,(x,y,d)=>Math.floor(d/ (y?2:2))%2?a:b);
 const mot=(y0,adlar,z,on)=>bant(y0,17,(x,y,d)=>{const s=Math.floor(d+8),i=Math.floor(s/17),m=adlar[i%adlar.length],mx=s%17-1,my=y-1;const gg=grid(m);if(mx<0||mx>14||my<0||my>14)return z;const sag=x>=mid;return gg[my][sag?mx:14-mx]?on[i%on.length]:z});
 const satir=cols<82?['OKU','DOKU']:['OKUDOKU'];const S=2,th=satir.length*7*S+(satir.length-1)*3+6;
 const ust=Math.max(0,Math.floor((rows-th)/2));
 // orta alan: baklava zemin
 bant(ust,th,(x,y,d)=>{const e=(Math.floor(d)+Math.abs(y-(th-1)/2)|0)%12;return e===0?pal.iz:pal.zemin});
 satir.forEach((w,si)=>{const W=w.length*6*S-S,x0=Math.floor((cols-W)/2),y0=ust+3+si*(7*S+3);
  for(let y=-1;y<=7*S;y++)for(let x=-2;x<W+2;x++)if(g[y0+y])g[y0+y][x0+x]=pal.zemin;
  [...w].forEach((ch,i)=>F[ch].forEach((r,y)=>[...r].forEach((p,x)=>{if(p==='#')for(let a=0;a<S;a++)for(let b=0;b<S;b++){const Y=y0+y*S+a,X=x0+(i*6+x)*S+b;if(g[Y])g[Y][X]=pal.harf[i%pal.harf.length]}})))});
 // üst ve alt bordürler
 const A=[['yildiz','cengel','petek','pitrak'],['kocboynuzu','muska','elibelinde','hayatagaci']];
 const blok=(y,yon,k)=>{const Y=h=>yon>0?y:y-h;let p=y;const koy=(h,fn)=>{fn(yon>0?p:p-h);p+=yon*h};
  koy(2,q=>dis(q,pal.a,pal.b));koy(5,q=>zik(q,pal.a,pal.b,pal.c));koy(17,q=>mot(q,A[k],pal.c,[pal.b,pal.a,pal.d]));koy(5,q=>zik(q,pal.c,pal.b,pal.a));koy(2,q=>dis(q,pal.b,pal.d));koy(17,q=>mot(q,A[1-k],pal.a,[pal.d,pal.b,pal.c]))};
 blok(ust+th,1,0);blok(ust,-1,1);
 return g;
}
const PAL=[
 {zemin:BOYA.kok,iz:'#A81830',harf:[BOYA.yun],a:BOYA.gece,b:BOYA.muhabbet,c:BOYA.civit,d:BOYA.yun},
 {zemin:BOYA.ceviz,iz:'#17634A',harf:[BOYA.muhabbet],a:BOYA.mor,b:BOYA.yun,c:BOYA.kok,d:BOYA.muhabbet},
 {zemin:BOYA.muhabbet,iz:'#DDA01A',harf:[BOYA.gece],a:BOYA.kok,b:BOYA.yun,c:BOYA.gok,d:BOYA.gece},
 {zemin:BOYA.civit,iz:'#22307F',harf:[BOYA.yun],a:BOYA.turuncu,b:BOYA.muhabbet,c:BOYA.mor,d:BOYA.yun}];

/* Ana sayfa tezgâhı. Kilim bir kez arka tuvale çizilir; her karede yalnızca sütun şeritleri kopyalanır. */
function tezgah(cv,secili=-1){
 const c=cv.getContext('2d'),az=()=>window.Ayar&&Ayar.az();
 let W,H,S,cols,rows,ox,oy,yeni=null,eski=null,pi=Math.max(0,secili),t0=null,raf=0,son=0,isi=0,mx=-999,my=-999,hx=-999,hy=-999,r=1;
 const SURE=3400,tel=[];
 const yap=p=>{const o=document.createElement('canvas');o.width=cols*S;o.height=rows*S;const x=o.getContext('2d'),g=desen(cols,rows,PAL[p]);for(let a=0;a<rows;a++)for(let b=0;b<cols;b++)ilmek(x,b*S,a*S,S,g[a][b]);return o};
 function boyut(){r=Math.min(2,devicePixelRatio||1);const w=cv.clientWidth,h=cv.clientHeight;if(!w)return false;W=cv.width=Math.round(w*r);H=cv.height=Math.round(h*r);
  S=Math.max(3,Math.ceil((w<700?w/57:Math.max(9,w/127))*r));cols=Math.ceil(W/S);if(cols%2===0)cols++;rows=Math.ceil(H/S);if((rows^1)&1)rows++;ox=Math.round((W-cols*S)/2);oy=Math.round((H-rows*S)/2);yeni=yap(pi);eski=null;return true}
 const yum=x=>1-(1-x)**3;
 function ciz(t){
  const p=t0==null?1:Math.min(1,(t-t0)/SURE),mid=(cols-1)/2;
  c.fillStyle='#141230';c.fillRect(0,0,W,H);if(eski)c.drawImage(eski,ox,oy);
  if(p>=1){c.drawImage(yeni,ox,oy);eski=null}
  else{const ust=[];
   for(let x=0;x<cols;x++){const uz=Math.abs(x-mid)/mid,g=.42*uz+.05*Math.sin(x*.55),q=yum(Math.max(0,Math.min(1,p*1.47-g))),n=Math.round(q*rows),y=(rows-n)*S;ust[x]=oy+y;
    if(n)c.drawImage(yeni,x*S,y,S,n*S,ox+x*S,oy+y,S,n*S)}
   if(!eski)for(let k=0;k<2;k++){c.strokeStyle=k?'rgba(246,241,228,.36)':'rgba(246,241,228,.2)';c.lineWidth=r;c.beginPath();for(let x=k;x<cols;x+=2){if(ust[x]<=0)continue;const X=ox+x*S+S/2,d=Math.abs(X-hx)/(70*r);if(d<1&&hy<ust[x])tel[x]=Math.max(tel[x]||0,1-d);tel[x]=(tel[x]||0)*.96;const a=(Math.sin(t/620+x*.22)*1.6+Math.sin(t/40+x)*tel[x]*7)*r;c.moveTo(X,0);c.quadraticCurveTo(X+a,ust[x]/2,X,ust[x])}c.stroke()}
   c.fillStyle='rgba(255,255,255,.5)';for(let x=0;x<cols;x++)if(ust[x]>oy&&ust[x]<H)c.fillRect(ox+x*S,ust[x],S,Math.max(1,S*.22));
  }
  /* imleç altında kabaran ilmekler */
  if(isi>.01&&p>=1){const R=125*r,a0=Math.max(0,Math.floor((hx-R-ox)/S)),a1=Math.min(cols-1,Math.ceil((hx+R-ox)/S)),b0=Math.max(0,Math.floor((hy-R-oy)/S)),b1=Math.min(rows-1,Math.ceil((hy+R-oy)/S));
   for(let b=b0;b<=b1;b++)for(let a=a0;a<=a1;a++){const X=ox+a*S,Y=oy+b*S,d=Math.hypot(X+S/2-hx,Y+S/2-hy)/R;if(d>=1)continue;const k=(.5+.5*Math.cos(d*Math.PI))*isi;if(k<.05)continue;const g=S*k*.42,yk=-k*S*.75;c.drawImage(yeni,a*S,b*S,S,S,X-g/2,Y+yk-g/2,S+g,S+g)}
   const G=c.createRadialGradient(hx,hy,0,hx,hy,R);G.addColorStop(0,`rgba(255,255,255,${isi*.22})`);G.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=G;c.fillRect(hx-R,hy-R,R*2,R*2)}
 }
 function don(t){raf=0;if(!cv.isConnected){ro.disconnect();return}const dt=Math.min(50,t-son);son=t;const f=1-Math.exp(-dt/70);hx+=(mx-hx)*f;hy+=(my-hy)*f;isi*=Math.exp(-dt/(hareketli>t-140?900:320));if(isi<.01)isi=0;
  ciz(t);const biter=t0!=null&&t-t0>=SURE;if(biter)t0=null;if(t0!=null||isi>0)raf=requestAnimationFrame(don)}
 const uyan=()=>{if(!raf){son=performance.now();raf=requestAnimationFrame(don)}};
 let hareketli=0;
 cv.addEventListener('pointermove',e=>{const b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*r,y=(e.clientY-b.top)*r;if(isi===0){hx=x;hy=y}mx=x;my=y;hareketli=performance.now();if(!az()){isi=Math.min(1,isi+.09);uyan()}});
 cv.addEventListener('click',()=>{if(!W)return;pi=(pi+1)%PAL.length;eski=yeni;yeni=yap(pi);isi=0;t0=az()?null:performance.now();uyan()});
 const ro=new ResizeObserver(()=>{if(cv.clientWidth&&(Math.round(cv.clientWidth*r)!==W||Math.round(cv.clientHeight*r)!==H)){if(boyut())uyan()}});
 boyut();t0=az()?null:performance.now();ro.observe(cv);uyan();
}
// Kişisel kilim: her ünite bir bant
function bantCiz(c,x0,y0,s,cols,ders,oran,no){
 const g=grid(ders.motif),z=ders.renk,A=[BOYA.yun,BOYA.muhabbet,'#141230'][no%3],mid=(cols-1)/2,dol=Math.round(17*oran);
 for(let y=0;y<17;y++){const wov=y>=17-dol;for(let x=0;x<cols;x++){const X=x0+x*s,Y=y0+y*s;
  if(!wov){if(s>1.5){c.fillStyle='rgba(140,130,170,.35)';c.fillRect(X+s/2-.5,Y,1,s)}continue}
  const d=Math.floor(Math.abs(x-mid)+8),mx=d%17-1,my=y-1;let r=z;
  if(y===0||y===16)r=d%4<2?A:'#141230';else if(mx>=0&&mx<15&&my>=0&&my<15&&g[my][x>=mid?mx:14-mx])r=A;
  ilmek(c,X,Y,s,r)}}
}
window.Motif={grid,svg,tezgah,bantCiz,ilmek,BOYA};
})();
