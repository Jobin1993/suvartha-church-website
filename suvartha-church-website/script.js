const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
const switcher = document.getElementById('langSwitch');

const meta = {
  en: {
    title: 'The Full Gospel Church of Suvartha – Kadampanad',
    description: 'Welcome to The Full Gospel Church of Suvartha, Kadampanad, Kerala. Explore our church history, worship services, leadership, Sunday School and prayer information.'
  },
  ml: {
    title: 'സുവാർത്തയുടെ പൂർണ്ണ സുവിശേഷ സഭ | കടമ്പനാട്',
    description: 'സുവാർത്തയുടെ പൂർണ്ണ സുവിശേഷ സഭ, കടമ്പനാട്, കേരളം. ആരാധന, പ്രാർത്ഥന, കൂട്ടായ്മ, യേശുക്രിസ്തുവിന്റെ സുവിശേഷം.'
  }
};

function setMenu(open) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => {
  if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

function readSavedLang() {
  try { return localStorage.getItem('lang'); } catch { return null; }
}

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(el => { el.innerHTML = el.dataset[lang]; });
  document.title = meta[lang].title;
  document.querySelector('meta[name="description"]').setAttribute('content', meta[lang].description);
  switcher.textContent = lang === 'en' ? 'മലയാളം' : 'English';
  switcher.setAttribute('lang', lang === 'en' ? 'ml' : 'en');
  try { localStorage.setItem('lang', lang); } catch { /* storage unavailable (e.g. private mode) */ }
}

let lang = readSavedLang() === 'ml' ? 'ml' : 'en';
if (lang === 'ml') applyLang(lang);

switcher.addEventListener('click', () => {
  lang = lang === 'en' ? 'ml' : 'en';
  applyLang(lang);
});

document.getElementById('year').textContent = new Date().getFullYear();

const slides = [...document.querySelectorAll('.hero-slide')];
const dotsBox = document.getElementById('heroDots');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SLIDE_MS = 6000;
let current = 0;
let timer = null;

// Later slides keep their photo in data-bg so they don't compete with the first photo on page load.
function loadSlide(slide) {
  if (slide.dataset.bg) {
    slide.style.backgroundImage = `url('${slide.dataset.bg}')`;
    delete slide.dataset.bg;
  }
}
if (document.readyState === 'complete') slides.forEach(loadSlide);
else window.addEventListener('load', () => slides.forEach(loadSlide));

const dots = slides.map((_, i) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', `Show background photo ${i + 1}`);
  b.addEventListener('click', () => { showSlide(i); restartTimer(); });
  dotsBox.appendChild(b);
  return b;
});

function showSlide(i) {
  slides[current].classList.remove('is-active');
  dots[current].removeAttribute('aria-current');
  current = (i + slides.length) % slides.length;
  loadSlide(slides[current]);
  slides[current].classList.add('is-active');
  dots[current].setAttribute('aria-current', 'true');
}

function restartTimer() {
  clearInterval(timer);
  if (!reduceMotion && !document.hidden) timer = setInterval(() => showSlide(current + 1), SLIDE_MS);
}

dots[0].setAttribute('aria-current', 'true');
document.addEventListener('visibilitychange', restartTimer);
restartTimer();

const form = document.getElementById('contactForm');
const formError = document.getElementById('formError');

// No server is involved: the message is handed to the visitor's email app.
form.addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form).entries());
  for (const key in f) f[key] = f[key].trim();

  const valid = Boolean(f.firstName && f.lastName && f.email && f.message && form.elements.email.checkValidity());
  formError.hidden = valid;
  if (!valid) return;

  const name = `${f.firstName} ${f.lastName}`;
  const subject = f.subject || `Message from ${name}`;
  const body = [
    f.message,
    '',
    '---',
    `Name: ${name}`,
    `Email: ${f.email}`,
    f.phone ? `Phone: ${f.phone}` : null,
    f.address ? `Address: ${f.address}` : null
  ].filter(line => line !== null).join('\n');

  window.location.href = `mailto:suvarthakadampanad@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const galleryItems = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
let photoIndex = 0;

function showPhoto(i) {
  photoIndex = (i + galleryItems.length) % galleryItems.length;
  const img = galleryItems[photoIndex].querySelector('img');
  lightboxImg.src = img.getAttribute('src');
  lightboxImg.alt = img.alt;
  lightboxCaption.textContent = `${img.alt} (${photoIndex + 1} / ${galleryItems.length})`;
}

galleryItems.forEach((item, i) => {
  item.setAttribute('aria-label', `Open photo: ${item.querySelector('img').alt}`);
  item.addEventListener('click', () => {
    showPhoto(i);
    lightbox.showModal();
    document.documentElement.classList.add('lightbox-open');
  });
});

document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());
document.getElementById('lightboxPrev').addEventListener('click', () => showPhoto(photoIndex - 1));
document.getElementById('lightboxNext').addEventListener('click', () => showPhoto(photoIndex + 1));

// Clicking the dark area around the photo closes the viewer.
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') showPhoto(photoIndex - 1);
  if (e.key === 'ArrowRight') showPhoto(photoIndex + 1);
  // Some embedded browsers skip the dialog's built-in Escape handling, so close it explicitly.
  if (e.key === 'Escape') {
    e.preventDefault();
    lightbox.close();
  }
});
lightbox.addEventListener('close', () => {
  document.documentElement.classList.remove('lightbox-open');
  galleryItems[photoIndex].focus();
});

let touchStartX = null;
lightbox.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener('touchend', e => {
  if (touchStartX === null) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50) showPhoto(photoIndex + (dx < 0 ? 1 : -1));
  touchStartX = null;
});
