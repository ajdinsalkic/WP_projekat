// ===== Studentski Bingo (4x4) =====

const pojmovi = [
  'Zaboravio commit', 'Kafa prije 8h', 'Kod radi iz prve', 'Zaboravio ;',
  'Stack Overflow', 'Kasnio na predavanje', 'Ctrl+Z 20 puta', 'Radio do ponoći',
  'Bug u CSS-u', 'Zaboravio lozinku', 'Učio u busu', 'Laptop se ugasio',
  'Pitao kolegu', 'Rok je danas', 'console.log svuda', 'Ponovo pokrenuo PC',
  'Wi-Fi ne radi', 'Zaboravio punjač'
];

const ploca = document.getElementById('bingo');
const poruka = document.getElementById('poruka');

function novaIgra() {
  ploca.innerHTML = '';
  poruka.textContent = '';

  // izmiješaj pojmove i uzmi prvih 16
  const izmijesani = pojmovi.slice().sort(function () { return Math.random() - 0.5; });

  for (let i = 0; i < 16; i++) {
    const polje = document.createElement('div');
    polje.className = 'polje';
    polje.textContent = izmijesani[i];
    polje.addEventListener('click', function () {
      polje.classList.toggle('oznaceno');
      provjeriBingo();
    });
    ploca.appendChild(polje);
  }
}

function provjeriBingo() {
  const polja = ploca.querySelectorAll('.polje');
  const o = [];
  polja.forEach(function (p) { o.push(p.classList.contains('oznaceno')); });

  let bingo = false;
  for (let i = 0; i < 4; i++) {
    // red i kolona
    if (o[i * 4] && o[i * 4 + 1] && o[i * 4 + 2] && o[i * 4 + 3]) bingo = true;
    if (o[i] && o[i + 4] && o[i + 8] && o[i + 12]) bingo = true;
  }
  // dijagonale
  if (o[0] && o[5] && o[10] && o[15]) bingo = true;
  if (o[3] && o[6] && o[9] && o[12]) bingo = true;

  poruka.textContent = bingo ? 'BINGO!' : '';
}

novaIgra();
