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
  w.appendChild(u);el.appendChild(w);el.hidden=false}
function bulan(d){var t=new Date(d+'T00:00:00');return t.getDate()+'\n'+t.toLocaleDateString(id?'id-ID':'en-GB',{month:'short'})}
function tgl(d){return new Date(d+'T00:00:00').toLocaleDateString(id?'id-ID':'en-GB',{day:'numeric',month:'short',year:'numeric'})}
ambil('events?select=title,title_en,slug,event_date,cities(name)&status=eq.published&dibatalkan=not.is.true&event_date=gte.'+hari+'&order=event_date.asc&limit=3').then(function(r){
  blok('acara',(id?'Event terdekat':'Upcoming events'),r.d.map(function(e){
    return{judul:(!id&&e.title_en)||e.title,url:'https://gowithdme.com/'+(id?'id':'en')+'/e/'+encodeURIComponent(e.slug),tanda:bulan(e.event_date),ket:e.cities?e.cities.name:''}}),
    'https://gowithdme.com/'+(id?'id':'en')+'/',(id?'Lihat semua':'See all')+(r.n&&r.n!=='*'?' ('+r.n+')':''))
}).catch(function(){});
ambil('blog_posts?select=title,slug,category,published_at&status=eq.published&published_at=lte.'+new Date().toISOString()+'&order=published_at.desc&limit=3').then(function(r){
  blok('artikel',id?'Artikel terbaru':'Latest articles',r.d.map(function(p){var k=p.category.replace(/-/g,' ');
    return{judul:p.title,url:'https://blog.gowithdme.com/'+encodeURIComponent(p.category)+'/'+encodeURIComponent(p.slug),tanda:'',ket:k.charAt(0).toUpperCase()+k.slice(1)+' · '+tgl(p.published_at.slice(0,10))+(id?'':' · Indonesian')}}),
    'https://blog.gowithdme.com/',id?'Lihat semua':'See all')
}).catch(function(){});
})();
