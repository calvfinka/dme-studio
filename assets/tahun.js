document.querySelectorAll('.tahun-ini').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
