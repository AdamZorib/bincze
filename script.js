'use strict';
const one=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>Array.from(r.querySelectorAll(s));
const modal=one('#modal'),inside=one('#inner'),menu=one('#menu'),toggle=one('#toggle');
function showMenu(open){toggle.setAttribute('aria-expanded',String(open));menu.classList.toggle('open',open)}
toggle.onclick=()=>showMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!toggle.contains(e.target))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false);if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}});
one('.print').onclick=()=>window.print();
function show(title,html,wide=false){
 one('#modalTitle').textContent=title;
 inside.innerHTML=html;modal.classList.toggle('wide',wide);
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
one('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}};
one('#credit').onclick=()=>show('O ilustracji','<p>Pejzaż powstał z pomocą AI na podstawie fotografii kościoła w Bińczu autorstwa Dawida Ożana z 2006 roku. Otoczenie i układ zabudowań są wyobrażone. Ilustracja nie odtwarza wsi z konkretnej epoki.</p><a href="#doc-kosciol">Zobacz fotografię kościoła</a>');
const filters=all('[data-filter]'),sources=all('#zrodla li');
const refsearch=one('#refsearch'),matches=one('#matches');
let category='ALL';
function filter(by,clear=false){
 category=by;
 if(clear) refsearch.value='';
 const term=norm(refsearch.value);
 let n=0;
 sources.forEach(li=>{
  const num=Number(one('label',li).textContent.split('/')[0]);
  const exact=/^#?\d{1,3}$/.test(term);
  li.hidden=(by!=='ALL'&&li.dataset.type!==by&&li.dataset.check!==by)||(exact?num!==Number(term.replace('#','')):!norm(li.textContent).includes(term));
  if(!li.hidden)n++;
 });
 matches.textContent=n?'Widoczne '+n+' z '+sources.length:'Brak wyników';
 filters.forEach(b=>b.setAttribute('aria-pressed',String(by===b.dataset.filter)));
}
refsearch.addEventListener('input',()=>filter(category));
filters.forEach(b=>b.onclick=()=>filter(b.dataset.filter));
const figures=all('figure');
let docIndex=0;
function documentView(i){
 docIndex=(i+figures.length)%figures.length;
 const f=figures[docIndex],key=one('[data-ref]',f).dataset.ref,link=one('#ref-'+key+' a');
 show(one('strong',f).innerText,'<div class="zoomed"><img alt="Materiał z czytelni" src="'+one('img',f).getAttribute('src')+'"></div><div class="dtools"><button id="enlarge">Powiększ</button><button id="prev">Poprzedni</button><button id="next">Następny</button></div><p>'+one('figcaption',f).innerHTML.replace(/<strong>.*?<\/strong>/,'')+'</p><a href="'+link.getAttribute('href')+'" target="_blank" rel="noopener noreferrer">Przejdź do źródła</a>',true);
 const z=one('.zoomed'),b=one('#enlarge'),img=one('img',z);
 img.alt=one('img',f).alt;
 const school=f.id==='doc-szkola-1927';
 z.classList.toggle('reg',school);
 function frame(){
  z.scrollLeft=school?z.scrollWidth*.064:(z.scrollWidth-z.clientWidth)/2;
  z.scrollTop=school?z.scrollHeight*.498-z.clientHeight/2:0;
 }
 let atNumbers=false;
 if(school){
  const box=document.createElement('div');box.className='pageframe';z.append(box);box.append(img);
  const number=document.createElement('button');number.type='button';number.textContent='Pokaż liczby';
  number.onclick=()=>{
   atNumbers=!atNumbers;
   z.classList.add('big');b.textContent='Pomniejsz';
   frame();
   if(atNumbers)z.scrollLeft=z.scrollWidth*.443-z.clientWidth/2;
   number.textContent=atNumbers?'Pokaż nazwę':'Pokaż liczby';
  };
  one('.dtools').append(number);
  z.classList.add('big');b.textContent='Pomniejsz';img.onload=frame;if(img.complete)frame();}
 one('img',z).onclick=b.onclick=()=>{if(school){const reset=one('.dtools button:last-child');reset.textContent='Pokaż liczby';atNumbers=false;}b.innerText=z.classList.toggle('big')?'Pomniejsz':'Powiększ';frame()};
 one('#prev').onclick=()=>{documentView(docIndex-1);one('#prev').focus()};
 one('#next').onclick=()=>{documentView(docIndex+1);one('#next').focus()};
}
modal.addEventListener('keydown',e=>{if(modal.classList.contains('wide')&&['ArrowRight','ArrowLeft'].includes(e.key))documentView(docIndex+(e.key==='ArrowRight'?1:-1))});
all('[data-doc]').forEach(b=>b.onclick=()=>documentView(figures.findIndex(f=>f.id==='doc-'+b.dataset.doc)));
function setPlace(i){all('.pin').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));all('.place').forEach((d,j)=>d.hidden=i!==j)}
setPlace(0);all('.pin').forEach((b,i)=>b.onclick=()=>{setPlace(i);history.replaceState(null,'','#place'+i)});
one('#lang').onclick=e=>{const b=e.currentTarget,de=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(de));b.innerText=de?'Nazwy polskie':'Nazwy niemieckie';all('.pin span').forEach(n=>n.textContent=n.dataset[de?'de':'pl'])};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 if(a.dataset.ref){e.preventDefault();const li=one('#ref-'+a.dataset.ref);show('Źródło '+one('label',li).textContent,one('div',li).innerHTML+'<br><a href="#'+li.id+'">Pokaż w bibliografii</a>');return}
 if(a.hash&&a.getAttribute('href').startsWith('#')){
  if(modal.open)modal.close();if(a.hash.startsWith('#ref-'))filter('ALL',true);
  if(a.hash.startsWith('#punkt-'))point(Number(a.hash.slice(7))-1);
  if(a.hash.startsWith('#place'))setPlace(Number(a.hash.slice(6)));
  if(a.hash==='#zrodla')filter('ALL',true);
 }
});
const norm=s=>s.toLowerCase().replace(/ł/g,'l').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const index=all('.prose>p,.prose>h2,.prose>h3,.prose>aside,figcaption,.prose>blockquote,.place,#zrodla li,.prose>.table,.prose>.stat,.cal>div,.people>a,.families li,.idx>p,.idx tr,.stop').map((el,i)=>{
 if(!el.id)el.id='tekst-'+i;
 const text=(el.matches('tr,.cal>div,.people>a')?Array.from(el.children,n=>n.textContent).join(' '):el.textContent).replace(/\[\d+\]/g,'').replace(/\s+/g,' ').trim();
 return {text,el,key:norm(text),title:el.closest('article')?.dataset.label||el.closest('section')?.querySelector('h2')?.textContent||(el.classList.contains('place')?'Mapa okolicy':'Źródła')};
});
// Odmiana słów i kilka słów naraz: „szkole 1927” znajdzie też „szkoła … 1927”.
function searchWords(q){
 const small=new Set('w we z ze i a o u na do od po za nad pod przy dla'.split(' ')),all=q.split(/[\s,;.?!„”"()]+/).filter(Boolean),main=all.filter(t=>!small.has(t));
 return (main.length?main:all).map(t=>{
  if(t.length<5||/[^a-z]/.test(t))return {t};
  const m=t.match(/^(.{3,}r)ze$|^(.{4,}?)(?:owie|ami|ach|ego|emu|ych|ich|om|ow|em|ie|iu|ej|ym|im|ia|y|i|a|e|u|o)$/);
  return {t,rule:new RegExp('(^|[^a-z])'+(/^kosci[eo]l/.test(t)?'kosci(?:o|e)l':m?(m[1]||m[2]):t))};
 });
}
function searchAt(key,q,words){
 let at=key.indexOf(q);if(at>=0)return at;
 for(const w of words){let j=key.indexOf(w.t);if(j<0&&w.rule){const m=w.rule.exec(key);j=m?m.index+m[1].length:-1}if(j<0)return -1;if(at<0||j<at)at=j}
 return at;
}
function search(){
 show('Szukaj w kronice','<input type="search" aria-label="Wpisz nazwę, datę lub nazwisko" placeholder="Np. Maske, kolej, Bärenwalde…" autocomplete="off"><div id="results" aria-live="polite"></div>');
 const input=one('input',inside),out=one('#results');input.focus();
 input.oninput=()=>{
  const q=norm(input.value);out.replaceChildren();
  if(!q){out.textContent='Wpisz miejscowość, nazwisko lub rok. Polskie znaki są opcjonalne.';return}
  const words=searchWords(q),hits=index.map(r=>({...r,at:searchAt(r.key,q,words)})).filter(r=>r.at>=0).sort((a,b)=>b.key.includes(q)-a.key.includes(q));
  out.textContent=hits.length?'Liczba wyników: '+hits.length:'Brak wyników. Spróbuj krótszej frazy albo innej pisowni.';
  hits.forEach(r=>{let pos=r.at,start=Math.max(0,pos-44),a=document.createElement('a'),s=document.createElement('span');a.href='#'+r.el.id;a.textContent=r.title;s.textContent=(start?'…':'')+r.text.slice(start,pos+90)+(r.text.length>pos+90?'…':'');a.append(s);out.append(a)});
 };input.oninput();
}
one('#search').onclick=search;
const stops=all('.stop'), spots=all('.spot');
function point(i,remember=false){
 if(!stops[i])return;
 stops.forEach((s,j)=>{s.open=i===j;spots[j].setAttribute('aria-pressed',String(i===j));});
 if(remember)history.replaceState(null,'','#punkt-'+(i+1));
}
function syncSpot(){
 const m=location.hash.match(/^#punkt-([1-4])$/);
 if(m)point(Number(m[1])-1);
}
spots.forEach((spot,i)=>{
 spot.onclick=()=>{point(i,true);if(innerWidth<=850)stops[i].scrollIntoView({block:'nearest'});};
 one('summary',stops[i]).onclick=e=>{
  e.preventDefault();
  if(stops[i].open){stops[i].open=false;spot.setAttribute('aria-pressed','false');history.replaceState(null,'','#trakt');}
  else point(i,true);
 };
});
one('.sheet').classList.add('enhanced');
point(0);syncSpot();filter('ALL');
window.addEventListener('hashchange',syncSpot);
window.addEventListener('beforeprint',()=>{stops.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{point(0);syncSpot()});
const items=all('nav a'),sections=['kronika','kalendarium','indeks','mapa','czytelnia','deutsch','zrodla'].map(id=>document.getElementById(id));
function active(){let j=sections.reduce((j,n,i)=>n.getBoundingClientRect().top<=120?i:j,-1);items.forEach((a,i)=>a.classList.toggle('active',i===j))}
window.addEventListener('scroll',active,{passive:true});active();
function hashChanged(){let h=location.hash;if(h.startsWith('#ref-'))filter('ALL',true);if(/^#place[0-6]$/.test(h))setPlace(Number(h.slice(6)))}
window.addEventListener('hashchange',hashChanged);hashChanged();
