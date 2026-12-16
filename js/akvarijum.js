// ===== Akvarijum =====

const akvarijum = document.getElementById('akvarijum');
const bojaVode = document.getElementById('bojaVode');
const VISINA_PIJESKA = 70;

// Imena riba (pojavljuju se kad pređeš mišem preko ribe)
const imenaRiba = {
  '🦈': 'Izet',
  '🐟': 'Marija',
  '🐠': 'Faruk',
  '🐡': 'Damir',
  '🐢': 'Dino',
  '🐙': 'Fufe',
  '🦀': 'Lada',
  '🦐': 'Kufe'
};

// ---------- Zone staništa ----------
// Vraća [najmanji top, najveći top] za svaku zonu (u pikselima)
// visina = visina elementa (treba za dekoracije, da stoje na pijesku)
function graniceZone(zona, visina) {
  const h = akvarijum.clientHeight;
  if (zona === 'povrsina') return [10, h * 0.22];
  if (zona === 'sredina') return [h * 0.3, h * 0.52];
  if (zona === 'dno') return [h * 0.6, h - VISINA_PIJESKA - 50];
  // dekoracije stoje na pijesku: dno elementa je malo zakopano u pijesak
  const dnoPijeska = h - VISINA_PIJESKA;
  return [dnoPijeska - visina + 10, dnoPijeska - visina + 40];
}

// Postavi oznake zona na prave visine
function postaviOznake() {
  const h = akvarijum.clientHeight;
  document.getElementById('oznakaPovrsina').style.top = '0px';
  document.getElementById('oznakaPovrsina').style.borderTop = 'none';
  document.getElementById('oznakaSredina').style.top = (h * 0.27) + 'px';
  document.getElementById('oznakaDno').style.top = (h * 0.57) + 'px';
}

// Nasumičan broj između min i max
function nasumicno(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Vrati element u njegovu zonu i unutar akvarijuma (bonus: sortiranje u zone)
function vratiUZonu(element) {
  const [minTop, maxTop] = graniceZone(element.dataset.zona, element.offsetHeight);
  const maxLeft = akvarijum.clientWidth - element.offsetWidth;

  let top = element.offsetTop;
  let left = element.offsetLeft;

  if (top < minTop) top = minTop;
  if (top > maxTop) top = maxTop;
  if (left < 0) left = 0;
  if (left > maxLeft) left = maxLeft;

  element.style.top = top + 'px';
  element.style.left = left + 'px';
}

// ---------- Dodavanje elemenata ----------
// podaci = { emoji, tip, zona, left, top }
function dodajElement(podaci) {
  const element = document.createElement('div');
  element.className = 'element ' + podaci.tip;
  element.dataset.emoji = podaci.emoji;
  element.dataset.tip = podaci.tip;
  element.dataset.zona = podaci.zona;

  // unutrašnji span se animira (pliva), a vanjski div pomjeramo mišem
  if (podaci.emoji === 'kafic') {
    element.appendChild(napraviKafic());
  } else if (podaci.emoji === 'studio') {
    element.appendChild(napraviStudio());
  } else if (podaci.emoji === 'stan') {
    element.appendChild(napraviZgradu());
  } else {
    const tijelo = document.createElement('span');
    tijelo.className = 'tijelo';
    tijelo.textContent = podaci.emoji;
    tijelo.style.animationDuration = nasumicno(25, 45) / 10 + 's'; // svaka riba svojim tempom
    element.appendChild(tijelo);
  }

  // ime ribe iznad nje (vidi se na hover)
  if (imenaRiba[podaci.emoji]) {
    const ime = document.createElement('span');
    ime.className = 'ime';
    ime.textContent = imenaRiba[podaci.emoji];
    element.appendChild(ime);
  }

  // ribe imaju traku sitosti (100 = sita, 0 = ugine)
  if (podaci.tip === 'riba') {
    element.dataset.sitost = podaci.sitost !== undefined ? podaci.sitost : 100;
    const traka = document.createElement('div');
    traka.className = 'sitost';
    traka.setAttribute('data-html2canvas-ignore', 'true'); // ne ulazi u PNG/PDF
    traka.innerHTML = '<div class="sitost-traka"></div>';
    element.appendChild(traka);
    osvjeziTraku(element);
  }

  akvarijum.appendChild(element);

  // pozicija: snimljena ili nasumična unutar zone
  if (podaci.left !== undefined) {
    element.style.left = podaci.left + 'px';
    element.style.top = podaci.top + 'px';
  } else {
    const [minTop, maxTop] = graniceZone(podaci.zona, element.offsetHeight);
    element.style.left = nasumicno(10, akvarijum.clientWidth - 70) + 'px';
    element.style.top = nasumicno(minTop, maxTop) + 'px';
  }

  // povlačenje - kad pustimo, element se vraća u svoju zonu i snima
  omoguciPovlacenje(element, function (el) {
    vratiUZonu(el);
    snimiAkvarijum();
  });

  // dupli klik briše
  element.addEventListener('dblclick', function () {
    element.remove();
    snimiAkvarijum();
  });
}

// Kafić "San Remo" - napravljen od običnih div-ova i CSS-a
function napraviKafic() {
  const kafic = document.createElement('div');
  kafic.className = 'kafic';
  kafic.innerHTML =
    '<div class="natpis">SAN REMO</div>' +
    '<div class="tenda"></div>' +
    '<div class="zgrada">' +
      '<span class="prozor">☕</span>' +
      '<span class="vrata"></span>' +
    '</div>';
  return kafic;
}

// Muzički studio "Akord"
function napraviStudio() {
  const studio = document.createElement('div');
  studio.className = 'studio';
  studio.innerHTML =
    '<div class="natpis">STUDIO AKORD</div>' +
    '<div class="zgrada">' +
      '<span class="prozor">♪ ♫</span>' +
      '<span class="zvucnik"><span></span></span>' +
    '</div>';
  return studio;
}

// Stan Fazlinovići
function napraviZgradu() {
  const zgrada = document.createElement('div');
  zgrada.className = 'stan';
  let html = '<div class="krov"></div><div class="fasada">';
  for (let i = 0; i < 9; i++) {
    html += '<span class="prozorcic"></span>';
  }
  html += '<span class="ulaz"></span></div>';
  zgrada.innerHTML = html;
  return zgrada;
}

// Dugmad iz palete
document.querySelectorAll('.izbor').forEach(function (dugme) {
  dugme.addEventListener('click', function () {
    dodajElement({
      emoji: dugme.dataset.emoji,
      tip: dugme.dataset.tip,
      zona: dugme.dataset.zona
    });
    snimiAkvarijum();
  });
});

// ---------- Boja vode ----------
function promijeniBoju(boja) {
  akvarijum.style.backgroundColor = boja;
  bojaVode.value = boja;
  snimiAkvarijum();
}

bojaVode.addEventListener('input', function () {
  promijeniBoju(bojaVode.value);
});

document.querySelectorAll('.boje-vode span').forEach(function (krug) {
  krug.addEventListener('click', function () {
    promijeniBoju(krug.dataset.boja);
  });
});

// ---------- Mjehurići (bonus) ----------
function napraviMjehuric() {
  const mjehuric = document.createElement('div');
  mjehuric.className = 'mjehuric';
  mjehuric.setAttribute('data-html2canvas-ignore', 'true'); // ne ulazi u PNG/PDF
  const velicina = nasumicno(6, 18);
  mjehuric.style.width = velicina + 'px';
  mjehuric.style.height = velicina + 'px';
  mjehuric.style.left = nasumicno(10, akvarijum.clientWidth - 20) + 'px';
  akvarijum.appendChild(mjehuric);

  // kad animacija završi, obriši mjehurić
  mjehuric.addEventListener('animationend', function () {
    mjehuric.remove();
  });
}

setInterval(napraviMjehuric, 800);

// ---------- Hranjenje (bonus) ----------
function nahraniRibe() {
  for (let i = 0; i < 12; i++) {
    const hrana = document.createElement('div');
    hrana.className = 'hrana';
    hrana.setAttribute('data-html2canvas-ignore', 'true');
    hrana.style.left = nasumicno(20, akvarijum.clientWidth - 20) + 'px';
    hrana.style.animationDelay = (i * 0.1) + 's';
    akvarijum.appendChild(hrana);
    hrana.addEventListener('animationend', function () {
      hrana.remove();
    });
  }

  // ribe poskoče od sreće
  akvarijum.querySelectorAll('.riba').forEach(function (riba) {
    riba.classList.add('jede');
    // hrana napuni traku sitosti (uginule ribe se ne vraćaju)
    if (!riba.classList.contains('mrtva')) {
      riba.dataset.sitost = 100;
      osvjeziTraku(riba);
      snimiAkvarijum();
    }
    setTimeout(function () {
      riba.classList.remove('jede');
    }, 2000);
  });
}

// ---------- Čuvanje u localStorage (bonus) ----------
function snimiAkvarijum() {
  const elementi = [];
  akvarijum.querySelectorAll('.element').forEach(function (el) {
    elementi.push({
      emoji: el.dataset.emoji,
      tip: el.dataset.tip,
      zona: el.dataset.zona,
      left: el.offsetLeft,
      top: el.offsetTop,
      sitost: el.dataset.sitost
    });
  });

  localStorage.setItem('akvarijum', JSON.stringify({
    boja: bojaVode.value,
    elementi: elementi
  }));
}

function ucitajAkvarijum() {
  const podaci = JSON.parse(localStorage.getItem('akvarijum'));

  if (!podaci) {
    // prvi put: napravi mali početni akvarijum
    ['kafic', 'studio', 'stan'].forEach(function (vrsta) {
      dodajElement({ emoji: vrsta, tip: 'dekor', zona: 'pijesak' });
    });
    dodajElement({ emoji: '🐠', tip: 'riba', zona: 'sredina' });
    dodajElement({ emoji: '🐟', tip: 'riba', zona: 'povrsina' });
    return;
  }

  akvarijum.style.backgroundColor = podaci.boja;
  bojaVode.value = podaci.boja;
  podaci.elementi.forEach(dodajElement);
}

function ocistiAkvarijum() {
  if (confirm('Izbaciti sve ribe i dekoracije iz akvarijuma?')) {
    akvarijum.querySelectorAll('.element').forEach(function (el) {
      el.remove();
    });
    snimiAkvarijum();
  }
}

// ---------- Glad i uginuće (riba može umrijeti) ----------
const GLAD_PO_SEKUNDI = 2; // svake sekunde sitost padne za 2, pa gladna riba ugine za oko 50 sekundi

// Oboji i skrati traku sitosti
function osvjeziTraku(riba) {
  const sitost = Number(riba.dataset.sitost);
  const traka = riba.querySelector('.sitost-traka');
  traka.style.width = sitost + '%';

  if (sitost > 50) traka.style.background = '#2e9e44';      // zelena
  else if (sitost > 25) traka.style.background = '#f4b400'; // žuta
  else traka.style.background = '#d62828';                  // crvena
}

// Riba ugine: okrene se naopako, ispliva na površinu i nestane
function umri(riba) {
  riba.classList.add('mrtva');
  const ime = imenaRiba[riba.dataset.emoji] || '';
  prikaziPoruku('Riba ' + ime + ' je uginula od gladi. Nahrani ribe na vrijeme!');

  riba.style.transition = 'top 3s ease-out, opacity 1s ease 3s';
  riba.style.top = '5px';
  riba.style.opacity = '0';

  setTimeout(function () {
    riba.remove();
    snimiAkvarijum();
  }, 4000);
}

// Kratka poruka na vrhu ekrana
function prikaziPoruku(tekst) {
  const poruka = document.createElement('div');
  poruka.className = 'poruka-akvarijum';
  poruka.textContent = tekst;
  document.body.appendChild(poruka);
  setTimeout(function () {
    poruka.remove();
  }, 3500);
}

// Svake sekunde ribe postanu malo gladnije
setInterval(function () {
  akvarijum.querySelectorAll('.riba').forEach(function (riba) {
    if (riba.classList.contains('mrtva')) return;

    let sitost = Number(riba.dataset.sitost) - GLAD_PO_SEKUNDI;
    if (sitost < 0) sitost = 0;
    riba.dataset.sitost = sitost;
    osvjeziTraku(riba);

    if (sitost === 0) umri(riba);
  });
  snimiAkvarijum();
}, 1000);

// ---------- Start ----------
postaviOznake();
ucitajAkvarijum();
