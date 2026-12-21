/* ==========================================================
   Frizerski salon Leila — skripte
   ========================================================== */

/* ---------- POSTAVKE: sve se mijenja ovdje ---------- */
const POSTAVKE = {
  // Broj za WhatsApp, međunarodni format bez + i razmaka
  whatsapp: '387644330318',

  // Korisničko ime Instagram profila, bez @ (npr. 'salon.leila').
  // Dok profil ne postoji, ostavi prazno: linkovi vode na instagram.com.
  instagram: '',
};

/* ---------- Linkovi za Instagram i WhatsApp ---------- */
(function postaviLinkove() {
  const profil = POSTAVKE.instagram
    ? `https://www.instagram.com/${POSTAVKE.instagram}/`
    : 'https://www.instagram.com/';
  const poruka = POSTAVKE.instagram
    ? `https://ig.me/m/${POSTAVKE.instagram}`
    : profil;

  document.querySelectorAll('.js-instagram-profil').forEach((a) => { a.href = profil; });
  document.querySelectorAll('.js-instagram-poruka').forEach((a) => { a.href = poruka; });
  document.querySelectorAll('.js-whatsapp').forEach((a) => {
    a.href = `https://wa.me/${POSTAVKE.whatsapp}`;
  });
})();

/* ---------- Godina u podnožju ---------- */
document.getElementById('godina').textContent = new Date().getFullYear();

/* ---------- Zaglavlje i hero pri listanju ---------- */
const zaglavlje = document.getElementById('zaglavlje');
const hero = document.getElementById('pocetna');
const heroSlika = document.getElementById('heroSlika');
const heroTekst = document.getElementById('heroTekst');
const manjeAnimacija = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Izmjeri visinu velikog (nesmanjenog) zaglavlja, da hero počne odmah ispod njega
function izmjeriZaglavlje() {
  const bioSkrolan = zaglavlje.classList.contains('skrolano');
  zaglavlje.classList.add('bez-animacije');
  zaglavlje.classList.remove('skrolano');
  const visina = zaglavlje.offsetHeight;
  if (bioSkrolan) zaglavlje.classList.add('skrolano');
  void zaglavlje.offsetHeight; // primijeni stanje prije vraćanja animacija
  zaglavlje.classList.remove('bez-animacije');
  document.documentElement.style.setProperty('--zaglavlje', `${visina}px`);
}

let cekaOkvir = false;

function priListanju() {
  const y = window.scrollY;
  zaglavlje.classList.toggle('skrolano', y > 10);

  if (!manjeAnimacija) {
    // 0 na vrhu, 1 kad je hero potpuno prekriven
    const napredak = Math.min(y / hero.offsetHeight, 1);
    heroSlika.style.opacity = 1 - napredak * 0.55;
    heroTekst.style.opacity = Math.max(1 - napredak * 1.6, 0);
    heroTekst.style.transform = `translateY(${napredak * -40}px)`;
  }
  cekaOkvir = false;
}

window.addEventListener('scroll', () => {
  if (!cekaOkvir) {
    cekaOkvir = true;
    requestAnimationFrame(priListanju);
  }
}, { passive: true });

window.addEventListener('resize', izmjeriZaglavlje);
izmjeriZaglavlje();
priListanju();
// Fontovi mogu promijeniti visinu zaglavlja kad se učitaju
if (document.fonts) document.fonts.ready.then(izmjeriZaglavlje);

/* ---------- Meni na telefonu ---------- */
const meni = document.getElementById('meni');
const hamburger = document.getElementById('hamburger');
const meniZatvori = document.getElementById('meniZatvori');
const meniPozadina = document.getElementById('meniPozadina');
const telefonskiPrikaz = window.matchMedia('(max-width: 899px)');

function otvoriMeni() {
  meni.classList.add('otvoren');
  meniPozadina.classList.add('vidljiva');
  document.body.classList.add('meni-otvoren');
  hamburger.setAttribute('aria-expanded', 'true');
  meniZatvori.focus();
}

function zatvoriMeni() {
  if (!meni.classList.contains('otvoren')) return;
  meni.classList.remove('otvoren');
  meniPozadina.classList.remove('vidljiva');
  document.body.classList.remove('meni-otvoren');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger.addEventListener('click', otvoriMeni);
meniZatvori.addEventListener('click', zatvoriMeni);
meniPozadina.addEventListener('click', zatvoriMeni);

// Klik na stavku menija zatvara meni (glatki skrol radi CSS)
meni.querySelectorAll('a').forEach((a) => a.addEventListener('click', zatvoriMeni));

// "Početna" (u meniju i logo) glatko skrola skroz na vrh
document.querySelectorAll('a[href="#pocetna"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: manjeAnimacija ? 'auto' : 'smooth' });
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') zatvoriMeni();
});

// Ako se prozor proširi na veličinu računara, zatvori mobilni meni
telefonskiPrikaz.addEventListener('change', (e) => {
  if (!e.matches) zatvoriMeni();
});

/* ---------- Prozor za rezervaciju ---------- */
const prozor = document.getElementById('prozorRezervacija');

document.querySelectorAll('.js-rezervisi').forEach((dugme) => {
  dugme.addEventListener('click', () => {
    zatvoriMeni();
    prozor.showModal();
  });
});

document.getElementById('prozorZatvori').addEventListener('click', () => prozor.close());

// Klik izvan prozora (na zatamnjenu pozadinu) ga zatvara
prozor.addEventListener('click', (e) => {
  if (e.target === prozor) prozor.close();
});
