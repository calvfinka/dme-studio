var k=document.querySelectorAll('.pentas article'),b=document.querySelectorAll('.pilih button'),p=document.querySelector('.pentas');
function pilih(i){k.forEach(function(e,j){e.classList.toggle('aktif',i===j);b[j].setAttribute('aria-pressed',i===j)});p.style.setProperty('--warna',k[i].dataset.warna)}
p.classList.add('js');b.forEach(function(e,i){e.onclick=function(){pilih(i)}});pilih(0);
