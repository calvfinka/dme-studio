(function(){
var el=document.getElementById('terbaru');if(!el||!window.fetch)return;
var API='https://jhqkylnqvhrljpaknjcg.supabase.co/rest/v1/',KEY='sb_publishable_WEpourxfk4IKga2XyxKucQ_hkmxuJnY';
var id=document.documentElement.lang==='id';
var hari=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Jakarta'});
function ambil(q){return fetch(API+q,{headers:{apikey:KEY,Prefer:'count=exact'}}).then(function(r){
  if(!r.ok)throw r.status;var n=(r.headers.get('content-range')||'').split('/')[1];
  return r.json().then(function(d){return{d:d,n:n}})})}
function buat(t,teks){var e=document.createElement(t);if(teks)e.textContent=teks;return e}
function blok(kelas,judul,isi,semua,label){
  if(!isi.length)return;var w=buat('div'),k=buat('div'),u=buat('ul'),l=buat('a',label);w.className=kelas;k.className='judul';
  l.href=semua;k.appendChild(buat('h2',judul));k.appendChild(l);w.appendChild(k);
  isi.forEach(function(x){var li=buat('li'),a=buat('a'),t=buat('div'),m=buat('div',x.tanda);a.href=x.url;m.className='tanda';
    t.appendChild(buat('b',x.judul));t.appendChild(buat('span',x.ket));a.appendChild(m);a.appendChild(t);li.appendChild(a);u.appendChild(li)});
  w.appendChild(u);el.appendChild(w);el.hidden=false;return w}
function bulan(d){var t=new Date(d+'T00:00:00');return t.getDate()+'\n'+t.toLocaleDateString(id?'id-ID':'en-GB',{month:'short'})}
function tgl(d){return new Date(d+'T00:00:00').toLocaleDateString(id?'id-ID':'en-GB',{day:'numeric',month:'short',year:'numeric'})}
var L=id?'id':'en',situs='https://gowithdme.com/'+L+'/';
var saring='status=eq.published&dibatalkan=not.is.true&event_date=gte.'+hari;
function acara(kota){return ambil('events?select=title,title_en,slug,event_date,cities(name)&'+saring+(kota?'&city_id=eq.'+encodeURIComponent(kota):'')+'&order=event_date.asc,id.asc&limit=3'+(kota?'':'&offset=1')).then(function(r){
  return{n:r.n,isi:r.d.map(function(e){return{judul:(!id&&e.title_en)||e.title,url:situs+'e/'+encodeURIComponent(e.slug),tanda:bulan(e.event_date),ket:e.cities?e.cities.name:''}})}})}
function semua(n){return(id?'Lihat semua':'See all')+(n&&n!=='*'?' ('+n+')':'')}
var simpan={baca:function(){try{return localStorage.getItem('kota')||''}catch(e){return''}},tulis:function(v){try{localStorage.setItem('kota',v)}catch(e){}}};
acara('').then(function(r){
  var w=blok('acara',id?'Acara di GoWithDME':'Happening on GoWithDME',r.isi,situs,semua(r.n));if(!w)return;
  return ambil('cities?select=id,name,events!inner(id)&events.status=eq.published&events.dibatalkan=not.is.true&events.event_date=gte.'+hari+'&order=name.asc').then(function(k){
    var p=buat('select'),urut=0;p.setAttribute('aria-label',id?'Pilih kota':'Choose a city');
    [{id:'',name:id?'Semua kota':'All cities'}].concat(k.d).forEach(function(c){var o=buat('option',c.name);o.value=c.id;p.appendChild(o)});
    w.insertBefore(p,w.querySelector('ul'));
    function pakai(){var no=++urut;acara(p.value).then(function(x){if(no!==urut)return;
      var u=w.querySelector('ul');u.textContent='';
      x.isi.forEach(function(i){var li=buat('li'),a=buat('a'),t=buat('div'),m=buat('div',i.tanda);a.href=i.url;m.className='tanda';
        t.appendChild(buat('b',i.judul));t.appendChild(buat('span',i.ket));a.appendChild(m);a.appendChild(t);li.appendChild(a);u.appendChild(li)});
      w.querySelector('.judul a').textContent=semua(x.n)}).catch(function(){})}
    p.onchange=function(){simpan.tulis(p.value);pakai()};
    var lama=simpan.baca();p.value=lama;if(lama&&p.value===lama)pakai();else p.value=''})
}).catch(function(){});
ambil('blog_posts?select=title,slug,category,published_at&status=eq.published&published_at=lte.'+new Date().toISOString()+'&order=published_at.desc&limit=3').then(function(r){
  blok('artikel',id?'Dari blog GoWithDME':'From the GoWithDME blog',r.d.map(function(p){var k=p.category.replace(/-/g,' ');
    return{judul:p.title,url:'https://blog.gowithdme.com/'+encodeURIComponent(p.category)+'/'+encodeURIComponent(p.slug),tanda:'',ket:k.charAt(0).toUpperCase()+k.slice(1)+' · '+tgl(p.published_at.slice(0,10))+(id?'':' · Indonesian')}}),
    'https://blog.gowithdme.com/',id?'Lihat semua':'See all')
}).catch(function(){});
})();
