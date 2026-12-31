(function(){
var m=document.querySelector('main');if(!m||!window.HTMLDialogElement)return;
var id=document.documentElement.lang==='id';
function el(t,teks,k){var e=document.createElement(t);if(teks)e.textContent=teks;if(k)e.className=k;return e}
var buka=el('button',id?'</> Di balik layar':'</> Behind the scenes','intip'),d=el('dialog','','layar-d'),angka=el('dl'),alur=el('ol'),tutup=el('button',id?'Tutup':'Close','tutup');
buka.type=tutup.type='button';
var src=el('a',id?'Lihat kode di GitHub':'View the code on GitHub');src.href='https://github.com/calvfinka/dme-studio';
[id?'HTML statis di GitHub Pages, tanpa framework.':'Static HTML on GitHub Pages, no framework.',
 id?'Browser meminta event dan artikel langsung ke Supabase.':'Your browser asks Supabase directly for events and articles.',
 id?'Row Level Security hanya membuka tulisan yang sudah terbit.':'Row Level Security exposes only published events and articles.',
 id?'GitHub Actions menyusun changelog dari commit.':'GitHub Actions builds the changelog from commits.'].forEach(function(t){alur.appendChild(el('li',t))});
d.append(el('h2',id?'Di balik layar':'Behind the scenes'),angka,alur,src,tutup);d.setAttribute('aria-label',buka.textContent);
function ukur(){
  var nav=performance.getEntriesByType('navigation')[0],milik=performance.getEntriesByType('resource').filter(function(r){return r.name.indexOf(location.origin)===0});
  var byte=milik.reduce(function(n,r){return n+r.encodedBodySize},nav?nav.encodedBodySize:0);
  angka.textContent='';
  [[id?'Berkas dari situs ini':'Files from this site',String(milik.length+1)],
   [id?'Ukuran terkompresi':'Compressed size',Math.round(byte/1024)+' KB'],
   [id?'DOM siap':'DOM ready',nav?Math.round(nav.domContentLoadedEventEnd)+' ms':'-']].forEach(function(x){var w=el('div');w.append(el('dt',x[0]),el('dd',x[1]));angka.appendChild(w)})}
buka.onclick=function(){ukur();d.showModal()};tutup.onclick=function(){d.close()};
m.append(buka,d);
})();
