(function(){
var en=document.documentElement.lang!=="id";
var d=document.createElement("dialog");d.className="coba";
d.innerHTML='<button type="button"></button><iframe></iframe>';
var x=d.firstChild,f=d.lastChild;x.textContent=en?"Close":"Tutup";
x.onclick=function(){d.close()};
d.addEventListener("close",function(){f.src="about:blank"});
document.body.appendChild(d);
if(!d.showModal)return;
[].forEach.call(document.querySelectorAll(".produk article"),function(a){
  var link=a.querySelector("a.tbl"),fig=a.querySelector("figure"),b=document.createElement("button");
  b.type="button";b.className="coba-tombol";b.textContent=en?"Try it here":"Coba langsung";
  b.onclick=function(){f.title=a.querySelector("h2").textContent;f.src=link.href;d.showModal()};
  fig.appendChild(b);
});
})();
