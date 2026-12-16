// ===== Kviz iz web programiranja =====

const pitanja = [
  { tekst: 'Šta znači HTML?', odgovori: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language'], tacan: 0 },
  { tekst: 'Koji jezik služi za stil stranice?', odgovori: ['JavaScript', 'CSS', 'Python'], tacan: 1 },
  { tekst: 'Kojom metodom pravimo novi HTML element u JS-u?', odgovori: ['document.newElement()', 'document.createElement()', 'document.addTag()'], tacan: 1 },
  { tekst: 'Gdje localStorage čuva podatke?', odgovori: ['Na serveru', 'U bazi podataka', 'U browseru korisnika'], tacan: 2 },
  { tekst: 'Koji HTML element koristimo za crtanje?', odgovori: ['<canvas>', '<draw>', '<paint>'], tacan: 0 }
];

let trenutno = 0;
let bodovi = 0;

function prikaziPitanje() {
  const p = pitanja[trenutno];
  document.getElementById('brojPitanja').textContent = 'Pitanje ' + (trenutno + 1) + ' od ' + pitanja.length;
  document.getElementById('pitanje').textContent = p.tekst;
  document.getElementById('rezultat').textContent = '';
  document.getElementById('dalje').style.display = 'none';

  const odgovori = document.getElementById('odgovori');
  odgovori.innerHTML = '';

  p.odgovori.forEach(function (odgovor, i) {
    const dugme = document.createElement('button');
    dugme.textContent = odgovor;
    dugme.addEventListener('click', function () {
      provjeri(i, dugme);
    });
    odgovori.appendChild(dugme);
  });
}

function provjeri(izbor, dugme) {
  const sva = document.querySelectorAll('#odgovori button');
  sva.forEach(function (d) { d.disabled = true; });

  if (izbor === pitanja[trenutno].tacan) {
    bodovi++;
    dugme.classList.add('tacno');
    document.getElementById('rezultat').textContent = 'Tačno!';
  } else {
    dugme.classList.add('netacno');
    sva[pitanja[trenutno].tacan].classList.add('tacno');
    document.getElementById('rezultat').textContent = 'Netačno.';
  }
  document.getElementById('dalje').style.display = 'inline-block';
}

function sljedecePitanje() {
  trenutno++;
  if (trenutno < pitanja.length) {
    prikaziPitanje();
  } else {
    document.getElementById('brojPitanja').textContent = '';
    document.getElementById('pitanje').textContent = 'Kraj kviza! Osvojio si ' + bodovi + ' / ' + pitanja.length + ' bodova.';
    document.getElementById('odgovori').innerHTML = '';
    document.getElementById('rezultat').textContent = '';
    const dalje = document.getElementById('dalje');
    dalje.textContent = 'Igraj ponovo';
    dalje.onclick = function () {
      trenutno = 0;
      bodovi = 0;
      dalje.textContent = 'Dalje';
      dalje.onclick = sljedecePitanje;
      prikaziPitanje();
    };
  }
}

prikaziPitanje();
