(function(){
var p=document.querySelector('.pentas');if(!p)return;
var art=p.querySelectorAll('article'),tbl=p.querySelectorAll('.pilih button');if(art.length<3)return;
var id=document.documentElement.lang==='id';
function T(a,b){return id?b:a}
function el(t,k,teks){var e=document.createElement(t);if(k)e.className=k;if(teks)e.textContent=teks;return e}
function dunia(i,kelas){var d=el('div','dunia '+kelas);art[i].appendChild(d);art[i].classList.add('hidup');return d}
/* 1: tiket event */
var g=dunia(0,'tiket'),ket=el('small','',T('Next on GoWithDME','Acara berikutnya')),jd=el('b','',T('Find your next outing','Cari acara berikutnya')),info=el('span'),a=el('a','',T('See the event','Lihat acara'));
a.href='https://gowithdme.com/'+(id?'id':'en')+'/';g.append(ket,jd,info,a);
var hari=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Jakarta'});
fetch('https://jhqkylnqvhrljpaknjcg.supabase.co/rest/v1/events?select=title,title_en,slug,event_date,cities(name)&status=eq.published&dibatalkan=not.is.true&event_date=gte.'+hari+'&order=event_date.asc,id.asc&limit=1',{headers:{apikey:'sb_publishable_WEpourxfk4IKga2XyxKucQ_hkmxuJnY'}})
.then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var e=d[0];if(!e)return;
  jd.textContent=(!id&&e.title_en)||e.title;a.href+='e/'+encodeURIComponent(e.slug);
  info.textContent=new Date(e.event_date+'T00:00:00').toLocaleDateString(id?'id-ID':'en-GB',{day:'numeric',month:'long',year:'numeric'})+(e.cities?', '+e.cities.name:'')}).catch(function(){});
/* 2: kertas 250 karakter */
var k=dunia(1,'kertas'),isi=el('textarea'),ring=el('div','cincin'),sisa=el('span','','250');
isi.maxLength=250;isi.placeholder=T('What stayed with you today?','Apa yang tertinggal hari ini?');isi.setAttribute('aria-label',isi.placeholder);
ring.appendChild(sisa);var bawah=el('div','bawah');bawah.append(el('small','',T('Just a try-out. Nothing is saved or sent.','Cuma coba-coba. Tidak disimpan atau dikirim.')),ring);k.append(isi,bawah);
isi.oninput=function(){var n=isi.value.length;sisa.textContent=250-n;ring.style.setProperty('--isi',n/2.5+'%')};
/* 3: rakit ponsel */
var r=dunia(2,'rakit'),hp=el('div','hp'),layar=el('i','layar'),kam=el('i','kamera'),chip=el('i','chip','A1'),pilihan=el('div','opsi');
hp.append(layar,kam,chip);r.append(hp,pilihan);
[[T('Chip','Chip'),['A1','A2','A3'],function(v){chip.textContent=v}],
 [T('Screen','Layar'),['LCD','OLED','AMOLED'],function(v){hp.dataset.layar=v}],
 [T('Camera','Kamera'),['1','2','3'],function(v){kam.textContent='';for(var j=0;j<v;j++)kam.appendChild(el('u'))}]].forEach(function(b){
  var baris=el('div');baris.appendChild(el('span','',b[0]));
  var semua=b[1].map(function(v,n){var t=el('button','',v);t.type='button';t.setAttribute('aria-pressed',n===0);
    t.onclick=function(){semua.forEach(function(x){x.setAttribute('aria-pressed',x===t)});b[2](v);hp.classList.remove('pasang');void hp.offsetWidth;hp.classList.add('pasang')};
    baris.appendChild(t);return t});
  b[2](b[1][0]);pilihan.appendChild(baris)});
/* latar ikut produk */
var nama=['gunung','kertas','kota'];
function latar(i){p.dataset.dunia=nama[i]}
tbl.forEach(function(b,i){b.addEventListener('click',function(){latar(i)})});latar(0);
})();
