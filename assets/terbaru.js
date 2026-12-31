(function(){
var el=document.getElementById('terbaru');if(!el||!window.fetch)return;
var API='https://jhqkylnqvhrljpaknjcg.supabase.co/rest/v1/',KEY='sb_publishable_WEpourxfk4IKga2XyxKucQ_hkmxuJnY';
var id=document.documentElement.lang==='id';
var hari=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Jakarta'});
function ambil(q){return fetch(API+q,{headers:{apikey:KEY,Prefer:'count=exact'}}).then(function(r){
  if(!r.ok)throw r.status;var n=(r.headers.get('content-range')||'').split('/')[1];
  return r.json().then(function(d){return{d:d,n:n}})})}
function buat(t,teks){var e=document.createElement(t);if(teks)e.textContent=teks;return e}
function blok(judul,isi){
  if(!isi.length)return;var s=buat('div'),u=buat('ul');s.appendChild(buat('h2',judul));
  isi.forEach(function(x){var li=buat('li'),a=buat('a',x[0]);a.href=x[1];li.appendChild(a);li.appendChild(buat('span',x[2]));u.appendChild(li)});
  s.appendChild(u);el.appendChild(s);el.hidden=false}
function tgl(d){return new Date(d+'T00:00:00').toLocaleDateString(id?'id-ID':'en-GB',{day:'numeric',month:'short',year:'numeric'})}
ambil('events?select=title,title_en,slug,event_date,cities(name)&status=eq.published&dibatalkan=not.is.true&event_date=gte.'+hari+'&order=event_date.asc&limit=3').then(function(r){
  blok((id?'Event terdekat':'Upcoming events')+(r.n&&r.n!=='*'?' ('+r.n+')':''),r.d.map(function(e){
    return[(!id&&e.title_en)||e.title,'https://gowithdme.com/'+(id?'id':'en')+'/e/'+encodeURIComponent(e.slug),tgl(e.event_date)+(e.cities?', '+e.cities.name:'')]}))
}).catch(function(){});
ambil('blog_posts?select=title,slug,category,published_at&status=eq.published&published_at=lte.'+new Date().toISOString()+'&order=published_at.desc&limit=3').then(function(r){
  blok(id?'Artikel terbaru':'Latest articles (in Indonesian)',r.d.map(function(p){
    return[p.title,'https://gowithdme.com/blog/'+encodeURIComponent(p.category)+'/'+encodeURIComponent(p.slug),tgl(p.published_at.slice(0,10))]}))
}).catch(function(){});
})();
