(function(){
var m=document.querySelector('main');if(!m||!window.HTMLDialogElement)return;
var id=document.documentElement.lang==='id';
function T(a,b){return id?b:a}
function el(t,teks,k){var e=document.createElement(t);if(teks)e.textContent=teks;if(k)e.className=k;return e}
function asal(u){try{return new URL(u).origin}catch(e){return''}}
var buka=el('button','</> '+T('Behind the scenes','Di balik layar'),'intip'),d=el('dialog','','layar-d balik'),
 atas=el('div','','atas'),tutup=el('button',T('Close','Tutup'),'tutup'),angka=el('dl'),salin=el('button',T('Copy report','Salin laporan'),'salin'),privasi=el('p'),baru=el('section'),baris=[];
buka.type=tutup.type=salin.type='button';
atas.append(el('h2',T('Behind the scenes','Di balik layar')),tutup);
d.setAttribute('aria-label',T('Behind the scenes','Di balik layar'));
function bagian(judul){var s=el('section');s.appendChild(el('h3',judul));d.appendChild(s);return s}
d.appendChild(atas);
bagian(T('Live from your device','Langsung dari perangkatmu')).append(angka,salin);

var alur=bagian(T('How data flows','Alur data'));
function kotak(a,b){var k=el('div','','kotak');k.append(el('b',a),el('span',b));alur.appendChild(k)}
function panah(){var p=el('div','↓','panah');p.setAttribute('aria-hidden','true');alur.appendChild(p)}
kotak('GitHub Pages',T('serves the page files','menyajikan file halaman'));panah();
kotak('Browser',T('asks for events and articles','meminta event dan artikel'));panah();
kotak('Supabase',T('Row Level Security, published rows only','Row Level Security, hanya baris published'));panah();
kotak(T('On the page','Tampil di halaman'),T('drawn by plain JavaScript','digambar dengan JavaScript biasa'));

bagian(T('Why it is built this way','Kenapa dibuat begini')).append(el('p',T('Plain HTML, no framework: it stays light, works well on budget phones and weak signal, and is easy to maintain.','HTML biasa tanpa framework: ringan, kencang di HP murah dan sinyal pas-pasan, dan gampang dirawat.')),privasi);

var produk=bagian(T('Per product','Per produk'));
[['GoWithDME',T('Events on this page come from Supabase when you open it.','Event di halaman ini diambil dari Supabase saat dibuka.')],
 ['Jurnal Koneksi',T('Its text here is written into the page. The try-out box is not saved or sent. The app itself lives at jurkon.my.id.','Teksnya di sini ditulis langsung di halaman. Kotak coba-coba tidak disimpan atau dikirim. Aplikasinya ada di jurkon.my.id.')],
 ['Smartphone Empire',T('The phone builder on this page runs entirely in your browser. The full game is a separate site.','Rakit ponsel di halaman ini jalan sepenuhnya di browser. Game lengkapnya ada di situs terpisah.')]
].forEach(function(x){produk.append(el('h4',x[0]),el('p',x[1]))});
d.appendChild(baru);
var src=el('a',T('View the code on GitHub','Lihat kode di GitHub'));src.href='https://github.com/calvfinka/dme-studio';d.appendChild(src);

function ukur(){
 var nav=performance.getEntriesByType('navigation')[0],semua=performance.getEntriesByType('resource');
 var milik=semua.filter(function(r){return asal(r.name)===location.origin});
 var byte=milik.reduce(function(n,r){return n+r.encodedBodySize},nav?nav.encodedBodySize:0);
 var supa=semua.filter(function(r){return /\.supabase\.co$/.test(asal(r.name))});
 var ev=supa.filter(function(r){return r.name.indexOf('/rest/v1/events')>0&&r.responseEnd})[0];
 var c=navigator.connection||{};
 baris=[[T('Files from this site','File dari situs ini'),milik.length+1],
  [T('Transfer (compressed)','Transfer (terkompresi)'),byte?Math.round(byte/1024)+' KB':''],
  [T('Event data arrived','Data event tiba'),ev&&document.querySelector('#terbaru .acara')?Math.round(ev.responseEnd)+' ms':''],
  [T('Requests to Supabase','Permintaan ke Supabase'),supa.length||''],
  [T('Connection type','Jenis koneksi'),c.type||''],
  [T('Estimated speed class','Perkiraan kelas kecepatan'),c.effectiveType||''],
  [T('Window size','Ukuran layar'),innerWidth+' × '+innerHeight+' px']
 ].filter(function(x){return x[1]!==''});
 angka.textContent='';
 baris.forEach(function(x){var w=el('div');w.append(el('dt',x[0]),el('dd',String(x[1])));angka.appendChild(w)});
 /* catatan privasi hanya tampil kalau terbukti */
 var boleh=/^https:\/\/([a-z0-9]+\.supabase\.co|blog\.gowithdme\.com)$/;
 var luar=semua.map(function(r){return r.name}).concat([].map.call(document.scripts,function(s){return s.src}))
  .some(function(u){var o=asal(u);return o&&o!==location.origin&&!boleh.test(o)});
 privasi.hidden=luar;
 privasi.textContent=T('Privacy: no third-party trackers or analytics scripts were found on this page.','Privasi: tidak ditemukan pelacak atau skrip analitik pihak ketiga di halaman ini.');
}
var sudah=false;
function perubahan(){
 if(sudah)return;sudah=true;
 fetch('/changelog/data.json').then(function(r){return r.json()}).then(function(j){
  var x=Object.keys(j).map(function(k){return j[k]}).sort(function(a,b){return b.tanggal.localeCompare(a.tanggal)})[0];
  if(x)baru.append(el('h3',T('Latest change','Perubahan terakhir')),el('p',x.tanggal+', '+x.produk+': '+x.teks))}).catch(function(){});
}
buka.onclick=function(){ukur();d.showModal();d.scrollTop=0;perubahan()};
tutup.onclick=function(){d.close()};
salin.onclick=function(){
 var teks=baris.map(function(x){return x[0]+': '+x[1]}).join('\n');
 function hasil(t){salin.textContent=t;setTimeout(function(){salin.textContent=T('Copy report','Salin laporan')},2000)}
 if(!navigator.clipboard)return hasil(T('Could not copy','Gagal menyalin'));
 navigator.clipboard.writeText(teks).then(function(){hasil(T('Copied','Tersalin'))},function(){hasil(T('Could not copy','Gagal menyalin'))});
};
m.append(buka,d);
})();
