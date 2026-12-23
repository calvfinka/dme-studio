var h=document.querySelector('header'),t=h.querySelector('.burger');
function buka(v){h.classList.toggle('terbuka',v);t.setAttribute('aria-expanded',v)}
h.classList.add('js');t.onclick=function(){buka(!h.classList.contains('terbuka'))};
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('terbuka')){buka(false);t.focus()}});
document.addEventListener('click',function(e){if(!h.contains(e.target))buka(false)});
