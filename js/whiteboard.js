// ===== Ploča za crtanje: crtanje po canvasu =====

const platno = document.getElementById('ploca');
const ctx = platno.getContext('2d');
const izborBoje = document.getElementById('boja');
const debljina = document.getElementById('debljina');
const gumicaBtn = document.getElementById('gumicaBtn');

let crtam = false;
let gumica = false;

// Bijela pozadina (da PNG/PDF ne bude providan)
function obojiPozadinu() {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, platno.width, platno.height);
}
obojiPozadinu();

// Pozicija miša na canvasu (canvas može biti smanjen CSS-om, pa preračunamo)
function pozicija(e) {
  const okvir = platno.getBoundingClientRect();
  return {
    x: (e.clientX - okvir.left) * (platno.width / okvir.width),
    y: (e.clientY - okvir.top) * (platno.height / okvir.height)
  };
}

function pocniCrtanje(e) {
  crtam = true;
  const p = pozicija(e);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
}

function crtaj(e) {
  if (!crtam) return;
  const p = pozicija(e);
  ctx.lineTo(p.x, p.y);
  ctx.strokeStyle = gumica ? '#ffffff' : izborBoje.value;
  ctx.lineWidth = gumica ? debljina.value * 3 : debljina.value;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function zavrsiCrtanje() {
  crtam = false;
}

// Miš
platno.addEventListener('mousedown', pocniCrtanje);
platno.addEventListener('mousemove', crtaj);
window.addEventListener('mouseup', zavrsiCrtanje);

// Dodir (telefon/tablet)
platno.addEventListener('touchstart', function (e) {
  e.preventDefault();
  pocniCrtanje(e.touches[0]);
});
platno.addEventListener('touchmove', function (e) {
  e.preventDefault();
  crtaj(e.touches[0]);
});
platno.addEventListener('touchend', zavrsiCrtanje);

// Gumica uključi/isključi
gumicaBtn.addEventListener('click', function () {
  gumica = !gumica;
  gumicaBtn.textContent = gumica ? 'Olovka' : 'Gumica';
  gumicaBtn.classList.toggle('ukljucena', gumica);
});

// Očisti cijelu ploču
document.getElementById('ocistiBtn').addEventListener('click', function () {
  if (confirm('Da li ste sigurni da želite očistiti ploču?')) {
    obojiPozadinu();
  }
});

// Brze boje
document.querySelectorAll('.brze-boje span').forEach(function (krug) {
  krug.addEventListener('click', function () {
    izborBoje.value = krug.dataset.boja;
    if (gumica) gumicaBtn.click(); // vrati na olovku
  });
});
