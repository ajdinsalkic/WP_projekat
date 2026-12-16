# IPI Akademija – Student Fun Zone

Projekat iz predmeta **Web programiranje** (Projekat 1).
Web stranica IPI Akademije sa menijem **Student Fun Zone**, u kojem se nalazi 6 interaktivnih stranica:
Bingo, Kviz, Ploča za crtanje, Vizuelna ploča, Kanban ploča i Akvarijum.

## Setup (pokretanje)

1. Preuzmi projekat: `git clone <link-repozitorija>` ili *Code → Download ZIP*.
2. Otvori `index.html` u browseru (Chrome, Edge ili Firefox).
3. Potreban je internet zbog fonta (Google Fonts) i biblioteka html2canvas i jsPDF (učitavaju se sa CDN-a).

Projekat ne treba nikakvu instalaciju niti server. Može se postaviti i na GitHub Pages
(Settings → Pages → Deploy from a branch → `main` / root).

## Struktura projekta

```
index.html          glavna stranica (meni + iframe u kojem se otvaraju igre)
bingo.html          Studentski Bingo
kviz.html           Web kviz
whiteboard.html     Ploča za crtanje (Whiteboard)
visionboard.html    Vizuelna ploča (Visual Board)
kanban.html         Kanban ploča
akvarijum.html      Akvarijum (nova stranica)
css/
  style.css         stil glavne stranice
  tema.css          zajednički stil svih podstranica (boje, font, dugmad, modal)
  whiteboard.css, visionboard.css, kanban.css, akvarijum.css, igre.css
js/
  main.js           meni i otvaranje stranica u iframe-u
  alati.js          zajedničke funkcije: Snimi PNG/PDF, Pošalji mailom, modal, povlačenje
  whiteboard.js, visionboard.js, kanban.js, akvarijum.js, bingo.js, kviz.js
```

## Arhitektura

- **Jedan index.html.** Sve ostale stranice su preimenovane (`kanban.html`, `akvarijum.html` ...).
- **"Framework".** Glavna stranica ima bočni meni (lijevo), gornju traku s naslovom i footer.
  Klik na *Student Fun Zone* otvara podmeni sa 6 stranica. Izabrana stranica se učitava u `<iframe>`
  unutar glavne stranice, pa korisnik nikad ne napušta IPI Akademiju.
- **Vlastiti dizajn.** Meni je premješten u bočnu traku (na telefonu se otvara dugmetom *Meni*),
  početna ima baner s današnjim datumom i pozdravom (zavisi od doba dana), listu stranica za zabavu,
  dio "Zašto IPI Akademija?" i "Misao dana" koja se mijenja klikom. Sve stranice koriste iste boje i font (Poppins).
- **Zajednički kod.** Funkcije koje trebaju sve stranice (PDF, PNG, mail pop-up, drag and drop) nalaze se
  u `js/alati.js`, a zajednički izgled u `css/tema.css`. Svaka stranica ima još svoj mali CSS i JS fajl.

## Funkcije

### Sve stranice (Ploča za crtanje, Vizuelna ploča, Kanban ploča, Akvarijum)
- **Snimi kao PDF**: element se uslika bibliotekom html2canvas i ubaci u PDF pomoću jsPDF.
- **Pošalji mailom**: otvara pop-up (modal preuzet sa Kanban stranice) s poljem za e-mail i dugmadima
  *Pošalji* i *Poništi*. *Pošalji* koristi `mailto:` i otvara program za e-mail sa popunjenom adresom,
  naslovom i tekstom. (mailto ne može sam priložiti fajl, pa se PNG/PDF dodaje ručno.)

### Akvarijum
- **8 stanovnika**: morski pas, plava riba, tropska riba, napuhača, kornjača, hobotnica, rak i škamp.
- **3 dekoracije**: **Kafić San Remo**, **Studio Mjehurić** i **Stambena zgrada**. Sve su napravljene samo od HTML elemenata i CSS-a (bez slika), plus **pijesak** na dnu.
- **Drag and drop**: elementi se povlače mišem, a **dupli klik** ih briše. Dugme *Očisti* briše sve.
- **Boja vode**: color picker ili 5 gotovih boja.
- **Snimi kao PNG** i **Snimi kao PDF**.
- **Bonus**:
  - *Zone staništa*: svaka riba pripada svojoj zoni (površina, sredina, dno). Ako je pustiš izvan zone,
    sama se vrati u nju. Dekoracije uvijek stoje na pijesku.
  - *Animacija plivanja*: svaka riba pliva svojim tempom (CSS `@keyframes`).
  - *Mjehurići*: stalno izlaze sa dna.
  - *Hranjenje*: dugme *Nahrani ribe* spušta hranu, a ribe poskoče.
  - *Glad i uginuće* (vlastiti prijedlog): svaka riba ima traku sitosti (zelena, žuta, crvena) koja pada svake sekunde.
    *Nahrani ribe* je ponovo napuni. Ako padne na nulu, riba se okrene naopako, ispliva na površinu i nestane.
  - *localStorage*: akvarijum se automatski čuva i ostaje isti nakon osvježavanja stranice.
  - *Imena riba* (vlastiti prijedlog): kad pređeš mišem preko ribe, iznad nje se pojavi njeno ime
    (Šefo, Plavuša, Šareni Mujo, Balon Bego, Polahko, Osmorukić, Hamo Štipavi, Sitni). Imena se mijenjaju u `js/akvarijum.js` (objekat `imenaRiba`).

### Ploča za crtanje (Whiteboard)
Crtanje mišem ili prstom (canvas), izbor boje i 5 brzih boja, debljina linije, gumica, brisanje cijele ploče, PNG, PDF i mail.

### Vizuelna ploča (Visual Board)
Bilješke u 4 boje, citati i slike sa računara. Sve se može povlačiti, tekst se uređuje klikom,
a ✖ briše element. Ploča se snima u localStorage. Ima i PDF i mail.

### Kanban ploča
Tri kolone (Za uraditi, U toku, Završeno). Zadaci se dodaju kroz modal i prevlače između kolona (HTML5 drag and drop).
Dupli klik briše zadatak, a brisanje cijele ploče ide uz potvrdu u modalu. Ploča se automatski čuva u localStorage. Ima PNG, PDF i mail.

### Bingo i Kviz
Bingo 4x4 sa studentskim situacijama (provjera reda, kolone i dijagonale). Kviz ima 5 pitanja iz web programiranja i bodovanje.

## Način korištenja

1. Otvori `index.html`.
2. U bočnom meniju klikni **Student Fun Zone** i izaberi stranicu (ili klikni karticu na početnoj).
3. U Akvarijumu klikni ribu ili dekoraciju da se doda, povuci je mišem, a duplim klikom je obriši.
4. Za slanje: klikni *Snimi kao PNG/PDF*, zatim *Pošalji mailom*, upiši adresu i klikni *Pošalji*, pa u mail dodaj snimljeni fajl.

## Tehnologije

Čisti HTML5, CSS3 i JavaScript (bez frameworka).

## Izvori resursa

- **html2canvas** 1.4.1 – https://html2canvas.hertzen.com (MIT licenca), CDN: cdnjs.cloudflare.com
- **jsPDF** 2.5.1 – https://github.com/parallax/jsPDF (MIT licenca), CDN: cdnjs.cloudflare.com
- **Font Poppins** – Google Fonts, https://fonts.google.com/specimen/Poppins (SIL Open Font License)
- **Ribe, biljke i dekoracije** – Unicode emoji (🐠🐟🐡🦈🐢🐙🦀🦐, a ☕🎵🏢 samo kao sličice na dugmadima), korišteni samo u akvarijumu. Prikazuju se fontom operativnog sistema, pa izgled zavisi od uređaja.
- Struktura Ploče za crtanje, Vizuelne ploče i Kanban ploče zasnovana je na Laboratorijskim vježbama 7 (mr. Selena Kurtić).
