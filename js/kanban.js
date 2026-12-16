// ===== Kanban ploča: zadaci koji se prevlače između kolona =====

const liste = document.querySelectorAll('.lista');
let povuceniZadatak = null;

// Pravi jedan zadatak (kartica)
function napraviZadatak(tekst) {
  const zadatak = document.createElement('div');
  zadatak.className = 'zadatak';
  zadatak.textContent = tekst;
  zadatak.draggable = true; // HTML5 drag and drop

  zadatak.addEventListener('dragstart', function () {
    povuceniZadatak = zadatak;
    zadatak.classList.add('povlaci');
  });

  zadatak.addEventListener('dragend', function () {
    zadatak.classList.remove('povlaci');
    povuceniZadatak = null;
    snimiPlocu();
  });

  // dupli klik briše zadatak
  zadatak.addEventListener('dblclick', function () {
    zadatak.remove();
    snimiPlocu();
  });

  return zadatak;
}

// Svaka kolona prima zadatke
liste.forEach(function (lista) {
  lista.addEventListener('dragover', function (e) {
    e.preventDefault(); // bez ovoga drop ne radi
    lista.classList.add('iznad');
  });

  lista.addEventListener('dragleave', function () {
    lista.classList.remove('iznad');
  });

  lista.addEventListener('drop', function (e) {
    e.preventDefault();
    lista.classList.remove('iznad');
    if (povuceniZadatak) lista.appendChild(povuceniZadatak);
  });
});

// Modal za novi zadatak
function otvoriZadatak() {
  otvoriModal('zadatakModal');
  document.getElementById('tekstZadatka').focus();
}

function dodajZadatak() {
  const polje = document.getElementById('tekstZadatka');
  const tekst = polje.value.trim();
  if (tekst === '') {
    alert('Upišite tekst zadatka.');
    return;
  }
  document.getElementById('todo').appendChild(napraviZadatak(tekst));
  polje.value = '';
  zatvoriModal('zadatakModal');
  snimiPlocu();
}

// Enter u polju = Dodaj
document.getElementById('tekstZadatka').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') dodajZadatak();
});

function ocistiPlocu() {
  liste.forEach(function (lista) {
    lista.innerHTML = '';
  });
  zatvoriModal('ocistiModal');
  snimiPlocu();
}

// Automatsko čuvanje u localStorage
function snimiPlocu() {
  const podaci = {};
  liste.forEach(function (lista) {
    podaci[lista.id] = [];
    lista.querySelectorAll('.zadatak').forEach(function (z) {
      podaci[lista.id].push(z.textContent);
    });
  });
  localStorage.setItem('kanban', JSON.stringify(podaci));
}

function ucitajPlocu() {
  const podaci = JSON.parse(localStorage.getItem('kanban'));
  if (!podaci) return;
  liste.forEach(function (lista) {
    (podaci[lista.id] || []).forEach(function (tekst) {
      lista.appendChild(napraviZadatak(tekst));
    });
  });
}

ucitajPlocu();
