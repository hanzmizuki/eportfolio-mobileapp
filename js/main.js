// Lightbox: tekan screenshot untuk besarkan
(function () {
  const box = document.getElementById('lightbox');
  const big = box.querySelector('img');
  const cap = box.querySelector('p');
  const closeBtn = box.querySelector('button');
  let opener = null;
  function close() { box.classList.remove('open'); if (opener) opener.focus(); }
  document.querySelectorAll('.shots img').forEach(function (img) {
    img.tabIndex = 0;
    function open() {
      opener = img;
      big.src = img.src; big.alt = img.alt;
      cap.textContent = img.closest('figure').querySelector('figcaption').textContent;
      box.classList.add('open'); closeBtn.focus();
    }
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
  closeBtn.addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
})();
