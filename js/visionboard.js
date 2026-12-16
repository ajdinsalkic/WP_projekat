// ===== Vizuelna ploča: bilješke, citati i slike koje se mogu povlačiti =====

const ploca = document.getElementById('ploca');
const boje = ['boja1', 'boja2', 'boja3', 'boja4'];

// Nasumična pozicija na ploči
function nasumicnoX() { return Math.floor(Math.random() * (ploca.clientWidth - 220)) + 10; }
function nasumicnoY() { return Math.floor(Math.random() * (ploca.clientHeight - 160)) + 10; }

// Pravi osnovni element sa X dugmetom i omogućenim povlačenjem
function napraviStavku(tip, x, y) {
  const stavka = document.createElement('div');
  stavka.className = 'stavka ' + tip;
  stavka.dataset.tip = tip;
  stavka.style.left = x + 'px';
  stavka.style.top = y + 'px';

  const dugmeObrisi = document.createElement('button');
  dugmeObrisi.className = 'obrisi';
  dugmeObrisi.textContent = '×';
  dugmeObrisi.addEventListener('click', function () {
    stavka.remove();
  });
  stavka.appendChild(dugmeObrisi);

  omoguciPovlacenje(stavka);
  ploca.appendChild(stavka);
  return stavka;
}

// Tekst koji se može uređivati (za bilješku i citat)
function napraviTekst(sadrzaj) {
  const tekst = document.createElement('div');
  tekst.className = 'tekst';
  tekst.contentEditable = true;
  tekst.textContent = sadrzaj;
  return tekst;
}

function dodajBiljesku(sadrzaj, x, y, boja) {
  const stavka = napraviStavku('biljeska', x ?? nasumicnoX(), y ?? nasumicnoY());
  const odabranaBoja = boja || boje[Math.floor(Math.random() * boje.length)];
  stavka.classList.add(odabranaBoja);
  stavka.dataset.boja = odabranaBoja;
  stavka.appendChild(napraviTekst(sadrzaj || 'Nova bilješka...'));
}

function dodajCitat(sadrzaj, x, y) {
  const stavka = napraviStavku('citat', x ?? nasumicnoX(), y ?? nasumicnoY());
  stavka.appendChild(napraviTekst(sadrzaj || '"Upiši svoj omiljeni citat."'));
}

function dodajSliku(izvor, x, y) {
  const stavka = napraviStavku('slika', x ?? nasumicnoX(), y ?? nasumicnoY());
  const img = document.createElement('img');
  img.src = izvor;
  stavka.appendChild(img);
}

// Odabir slike sa računara (FileReader pretvara sliku u tekst/data URL)
document.getElementById('odabirSlike').addEventListener('change', function () {
  const fajl = this.files[0];
  if (!fajl) return;
  const citac = new FileReader();
  citac.onload = function () {
    dodajSliku(citac.result);
  };
  citac.readAsDataURL(fajl);
  this.value = '';
});

// Snimi ploču u localStorage
function snimiPlocu() {
  const podaci = [];
  ploca.querySelectorAll('.stavka').forEach(function (stavka) {
    const tekst = stavka.querySelector('.tekst');
    const img = stavka.querySelector('img');
    podaci.push({
      tip: stavka.dataset.tip,
      x: stavka.offsetLeft,
      y: stavka.offsetTop,
      boja: stavka.dataset.boja,
      sadrzaj: tekst ? tekst.textContent : img.src
    });
  });

  try {
    localStorage.setItem('visualBoard', JSON.stringify(podaci));
    alert('Ploča je snimljena!');
  } catch (greska) {
    alert('Ploča je prevelika za snimanje (previše/prevelike slike).');
  }
}

// Učitaj ploču iz localStorage pri otvaranju stranice
function ucitajPlocu() {
  const podaci = JSON.parse(localStorage.getItem('visualBoard')) || [];
  podaci.forEach(function (p) {
    if (p.tip === 'biljeska') dodajBiljesku(p.sadrzaj, p.x, p.y, p.boja);
    if (p.tip === 'citat') dodajCitat(p.sadrzaj, p.x, p.y);
    if (p.tip === 'slika') dodajSliku(p.sadrzaj, p.x, p.y);
  });
}

function ocistiPlocu() {
  if (confirm('Obrisati sve sa ploče?')) {
    ploca.innerHTML = '';
    localStorage.removeItem('visualBoard');
  }
}

ucitajPlocu();
