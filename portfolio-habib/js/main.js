/* ============================================================
   PORTOFOLIO HABIB AL WASIL — main.js
   Jangan diubah kecuali kamu tahu yang dilakukan
   ============================================================ */

// Toggle mobile menu
function toggleMenu() {
  var m = document.getElementById('mobile-menu');
  m.style.display = m.style.display === 'none' ? 'block' : 'none';
}
function closeMenu() {
  document.getElementById('mobile-menu').style.display = 'none';
}

// Tombol back to top
window.addEventListener('scroll', function () {
  var btt = document.getElementById('btt');
  if (window.scrollY > 400) { btt.classList.add('show'); }
  else { btt.classList.remove('show'); }
});

// Smooth scroll semua link anchor
document.querySelectorAll('a[href^="#"]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
