// ===== Glavna stranica: meni, sekcije i otvaranje stranica u iframe-u =====

const sekcije = document.querySelectorAll('.sekcija');
const linkoviMenija = document.querySelectorAll('.meni a');
const okvir = document.getElementById('okvir');
const naslovStranice = document.getElementById('naslovStranice');
const funZone = document.getElementById('funZone');
const bocniMeni = document.getElementById('bocniMeni');

// Prikazuje jednu sekciju, a ostale sakrije
function prikaziSekciju(id) {
  sekcije.forEach(function (sekcija) {
    sekcija.classList.remove('aktivna');
  });
  document.getElementById(id).classList.add('aktivna');
  window.scrollTo(0, 0);
  bocniMeni.classList.remove('prikazan'); // na telefonu zatvori meni
}

// Oboji aktivni link u meniju
function oznaciLink(link) {
  linkoviMenija.forEach(function (l) {
    l.classList.remove('aktivan');
  });
  if (link) link.classList.add('aktivan');
}

// Početna, O nama, Kontakt (i dugme "Kontaktiraj nas")
document.querySelectorAll('[data-sekcija]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const id = link.dataset.sekcija;
    prikaziSekciju(id);
    const linkUMeniju = document.querySelector('.meni a[data-sekcija="' + id + '"]');
    oznaciLink(linkUMeniju);
    naslovStranice.textContent = linkUMeniju.textContent;
  });
});

// Stranice iz Student Fun Zone (meni i kartice na početnoj)
// Učitavaju se u iframe, pa ostaju unutar naše stranice
document.querySelectorAll('[data-stranica]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const stranica = link.dataset.stranica;
    okvir.src = stranica;
    prikaziSekciju('funzone');

    const linkUMeniju = document.querySelector('.podmeni a[data-stranica="' + stranica + '"]');
    oznaciLink(linkUMeniju);
    document.getElementById('funZoneLink').classList.add('aktivan');
    funZone.classList.add('otvoren');
    naslovStranice.textContent = 'Student Fun Zone · ' + linkUMeniju.textContent;
  });
});

// Klik na "Student Fun Zone" otvara/zatvara podmeni
document.getElementById('funZoneLink').addEventListener('click', function (e) {
  e.preventDefault();
  funZone.classList.toggle('otvoren');
});

// Dugme "Meni" na telefonu
document.getElementById('dugmeMeni').addEventListener('click', function () {
  bocniMeni.classList.toggle('prikazan');
});

// ===== Datum i pozdrav na početnoj =====
const dani = ['nedjelja', 'ponedjeljak', 'utorak', 'srijeda', 'četvrtak', 'petak', 'subota'];
const mjeseci = ['januar', 'februar', 'mart', 'april', 'maj', 'juni', 'juli', 'august', 'septembar', 'oktobar', 'novembar', 'decembar'];

const sada = new Date();
document.getElementById('danasDan').textContent = dani[sada.getDay()];
document.getElementById('danasDatum').textContent = sada.getDate() + '. ' + mjeseci[sada.getMonth()] + ' ' + sada.getFullYear() + '.';

const sat = sada.getHours();
let pozdrav = 'Dobro veče';
if (sat < 12) pozdrav = 'Dobro jutro';
else if (sat < 18) pozdrav = 'Dobar dan';
document.getElementById('pozdrav').textContent = pozdrav + ', studente!';

// ===== Misao dana =====
const misli = [
  'Kod koji radi iz prve treba provjeriti dva puta.',
  'Commit je kao kafa: bolje češće pomalo nego sve odjednom.',
  'Svaka greška u konzoli je samo lekcija koja se još nije završila.',
  'Prvo neka radi, onda neka bude lijepo.',
  'Najbolji programer je onaj koji zna kad treba napraviti pauzu.',
  'Rok je sutra? Onda je danas pravo vrijeme za početak.'
];

function prikaziMisao() {
  const nasumicno = Math.floor(Math.random() * misli.length);
  document.getElementById('misaoDana').textContent = '"' + misli[nasumicno] + '"';
}

document.getElementById('novaMisao').addEventListener('click', prikaziMisao);
prikaziMisao();

// Kontakt forma
document.getElementById('kontaktForma').addEventListener('submit', function (e) {
  e.preventDefault();
  const ime = document.getElementById('ime').value;
  document.getElementById('porukaPoslana').textContent = 'Hvala, ' + ime + '! Vaša poruka je zaprimljena.';
  this.reset();
});
