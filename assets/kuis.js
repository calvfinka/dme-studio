(function(){
var el=document.getElementById('kuis');if(!el)return;
var id=document.documentElement.lang==='id';
var HP=[['Nokia 3310',2000],['Nokia 1100',2003],['Nokia N-Gage',2003],['Motorola Razr V3',2004],['iPhone (1st generation)',2007],['HTC Dream (T-Mobile G1)',2008],['Samsung Galaxy S',2010],['Samsung Galaxy Note',2011],['Xiaomi Mi 1',2011],['iPhone 5',2012],['iPhone X',2017],['Samsung Galaxy Fold',2019]];
var soal,no,skor;
function acak(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function buat(t,teks,kelas){var e=document.createElement(t);if(teks)e.textContent=teks;if(kelas)e.className=kelas;return e}
function tombol(teks,aksi){var b=buat('button',teks);b.type='button';b.onclick=aksi;return b}
function rekor(v){try{if(v!==undefined)localStorage.setItem('kuis',v);return+localStorage.getItem('kuis')||0}catch(e){return 0}}
function layar(judul,teks){el.textContent='';el.appendChild(buat('h2',judul));var p=buat('p',teks);p.setAttribute('aria-live','polite');el.appendChild(p);var d=buat('div','','pilihan');el.appendChild(d);return{p:p,d:d}}
function awal(){var r=rekor();var x=layar(id?'Tebak tahun rilis ponsel':'Guess the phone’s release year',(id?'5 pertanyaan singkat.':'5 quick questions.')+(r?(id?' Skor terbaikmu: ':' Your best: ')+r+'/5':''));
  x.d.appendChild(tombol(id?'Mulai':'Start',function(){soal=acak(HP.slice()).slice(0,5);no=0;skor=0;tanya()}))}
function tanya(){var s=soal[no],x=layar(s[0],(id?'Tahun berapa dirilis? Soal ':'Which year was it released? Question ')+(no+1)+'/5');
  var geser=acak([-2,-1,1,2]).slice(0,2),opsi=[s[1],s[1]+geser[0],s[1]+geser[1]].sort();
  var semua=opsi.map(function(t){var b=tombol(t,function(){
    var benar=t===s[1];if(benar)skor++;
    semua.forEach(function(c){c.disabled=true;if(+c.textContent===s[1])c.className='benar'});if(!benar)b.className='salah';
    x.p.textContent=benar?(id?'Benar!':'Correct!'):(id?'Belum tepat, jawabannya ':'Not quite, it was ')+s[1]+'.';
    var l=tombol(no<4?(id?'Lanjut':'Next'):(id?'Lihat skor':'See score'),function(){no++;no<5?tanya():akhir()});l.className='lanjut';x.d.appendChild(l);l.focus()});
    x.d.appendChild(b);return b})}
function akhir(){if(skor>rekor())rekor(skor);
  var x=layar((id?'Skor kamu: ':'Your score: ')+skor+'/5',id?'Sekarang coba bangun perusahaan ponselmu sendiri.':'Now try building your own phone company.');
  var a=buat('a',id?'Mainkan Smartphone Empire':'Play Smartphone Empire','tombol');a.href='https://smartphone-empire.my.id/game/';x.d.appendChild(a);
  x.d.appendChild(tombol(id?'Main lagi':'Try again',awal))}
el.hidden=false;awal();
})();
