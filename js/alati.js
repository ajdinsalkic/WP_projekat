// ===== Zajedničke funkcije za sve stranice (PNG, PDF, mail, modal, povlačenje) =====

// Pravi sliku (canvas) od elementa.
// Ako je element već <canvas> (ploča za crtanje), koristimo ga direktno,
// a inače ga "uslikamo" bibliotekom html2canvas.
function napraviSliku(element) {
  if (element.tagName === 'CANVAS') {
    return Promise.resolve(element);
  }
  // html2canvas pogrešno crta sjene (box-shadow), pa ih isključimo
  // samo u kopiji stranice koju slika (prava stranica ostaje ista)
  return html2canvas(element, {
    onclone: function (kopija) {
      kopija.querySelectorAll('*').forEach(function (el) {
        el.style.boxShadow = 'none';
      });
    }
  });
}

// Snimi element kao PNG sliku
function snimiPNG(idElementa, imeFajla) {
  const element = document.getElementById(idElementa);
  napraviSliku(element).then(function (canvas) {
    const link = document.createElement('a');
    link.download = imeFajla + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });
}

// Snimi element kao PDF (prvo slika, pa je ubacimo u PDF pomoću jsPDF)
function snimiPDF(idElementa, imeFajla) {
  const element = document.getElementById(idElementa);
  napraviSliku(element).then(function (canvas) {
    const slika = canvas.toDataURL('image/png');
    const sirina = canvas.width;
    const visina = canvas.height;

    const pdf = new window.jspdf.jsPDF({
      orientation: sirina > visina ? 'landscape' : 'portrait',
      unit: 'pt',
      format: [sirina, visina]
    });

    pdf.addImage(slika, 'PNG', 0, 0, sirina, visina);
    pdf.save(imeFajla + '.pdf');
  });
}

// ===== Modal (pop-up) =====
function otvoriModal(id) {
  document.getElementById(id).style.display = 'block';
}

function zatvoriModal(id) {
  document.getElementById(id).style.display = 'none';
}

// ===== Pošalji mailom (mailto) =====
function otvoriMail() {
  otvoriModal('mailModal');
  document.getElementById('mailAdresa').focus();
}

function zatvoriMail() {
  document.getElementById('mailAdresa').value = '';
  zatvoriModal('mailModal');
}

function posaljiMail() {
  const adresa = document.getElementById('mailAdresa').value.trim();

  if (adresa === '' || !adresa.includes('@')) {
    alert('Unesite ispravnu e-mail adresu.');
    return;
  }

  const naslov = 'IPI Akademija - ' + document.title;
  const tekst = 'Pozdrav,\n\n' +
    'šaljem ti svoj rad sa stranice "' + document.title + '" (IPI Akademija, Student Fun Zone).\n' +
    'Sliku/PDF sam snimio pomoću dugmadi na stranici i dodao u prilog.\n\n' +
    'Lijep pozdrav!';

  // mailto otvara program za e-mail sa popunjenom adresom, naslovom i tekstom
  window.location.href = 'mailto:' + adresa +
    '?subject=' + encodeURIComponent(naslov) +
    '&body=' + encodeURIComponent(tekst);

  zatvoriMail();
}

// Zatvori bilo koji modal klikom na tamnu pozadinu
window.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal')) {
    e.target.style.display = 'none';
  }
});

// ===== Povlačenje elemenata mišem (drag and drop) =====
// Koristi se na Vizuelnoj ploči i u Akvarijumu.
// "nakonPustanja" je funkcija koja se pozove kad pustimo element (nije obavezna).
let najveciZIndex = 10;

function omoguciPovlacenje(element, nakonPustanja) {
  element.addEventListener('mousedown', function (e) {
    // ne povlači ako je kliknuto dugme za brisanje
    if (e.target.classList.contains('obrisi')) return;

    // koliko je miš udaljen od lijevog/gornjeg ruba elementa
    const pomakX = e.clientX - element.offsetLeft;
    const pomakY = e.clientY - element.offsetTop;

    // element koji povlačimo ide na vrh
    najveciZIndex++;
    element.style.zIndex = najveciZIndex;

    function pomjeri(e2) {
      element.style.left = (e2.clientX - pomakX) + 'px';
      element.style.top = (e2.clientY - pomakY) + 'px';
    }

    function pusti() {
      document.removeEventListener('mousemove', pomjeri);
      document.removeEventListener('mouseup', pusti);
      if (nakonPustanja) nakonPustanja(element);
    }

    document.addEventListener('mousemove', pomjeri);
    document.addEventListener('mouseup', pusti);
  });
}
