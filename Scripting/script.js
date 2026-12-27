const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Mobile navigation drawer
if (toggle && nav) {
  const closeNav = () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
  };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });

  // Close drawer on navigation link click
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeNav);
  });

  // Highlight active navigation link
  nav.querySelectorAll('a').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });
}

// Accessible Programmes dropdown toggle (click/touch + keyboard)
const dropdowns = document.querySelectorAll('.nav-dropdown');
dropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector('.dropdown-trigger');
  if (!trigger) return;

  trigger.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = dropdown.classList.toggle('is-open');
    trigger.setAttribute('aria-expanded', String(isOpen));

    dropdowns.forEach((other) => {
      if (other !== dropdown) {
        other.classList.remove('is-open');
        const otherTrigger = other.querySelector('.dropdown-trigger');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  });
});

document.addEventListener('click', () => {
  dropdowns.forEach((dropdown) => {
    dropdown.classList.remove('is-open');
    const trigger = dropdown.querySelector('.dropdown-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  dropdowns.forEach((dropdown) => {
    dropdown.classList.remove('is-open');
    const trigger = dropdown.querySelector('.dropdown-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (document.activeElement && dropdown.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  });
  if (nav && toggle && nav.classList.contains('open')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Menu';
    toggle.focus();
  }
});

// Hero background slideshow across all pages (Moripe College imagery)
const HERO_SLIDES = [
  { src: '../Assets/background.jpg', position: 'center center' },
  { src: '../Assets/skills dev.png', position: 'center center' },
  { src: '../Assets/learnerships.jpg', position: 'center 35%' },
  { src: '../Assets/Technical Man.png', position: 'center 20%' },
  { src: '../Assets/Technical Woman.png', position: 'center center' },
  { src: '../Assets/SDF.jpg', position: 'center center' },
];

const HERO_START_BY_PAGE = {
  'index.html': 0,
  'about.html': 1,
  'programmes.html': 3,
  'admissions.html': 2,
  'testimonials.html': 1,
  'contact.html': 4,
};

function initHeroSlideshow() {
  const hero = document.querySelector('.home-hero, .page-hero');
  if (!hero || HERO_SLIDES.length === 0) return;

  const container = document.createElement('div');
  container.className = 'hero-slideshow';
  container.setAttribute('aria-hidden', 'true');

  let activeIndex = HERO_START_BY_PAGE[currentPage] ?? 0;
  const slideElements = HERO_SLIDES.map((slide, index) => {
    const slideEl = document.createElement('div');
    slideEl.className = 'hero-slide';
    slideEl.style.backgroundImage = `url("${encodeURI(slide.src)}")`;
    slideEl.style.backgroundPosition = slide.position;
    if (index === activeIndex) {
      slideEl.classList.add('is-active');
    }
    container.appendChild(slideEl);
    return slideEl;
  });

  hero.prepend(container);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || slideElements.length < 2) return;

  setInterval(() => {
    if (document.hidden) return;
    slideElements[activeIndex].classList.remove('is-active');
    activeIndex = (activeIndex + 1) % slideElements.length;
    slideElements[activeIndex].classList.add('is-active');
  }, 5500);
}

initHeroSlideshow();

// Enquiry / Registration form handling (demo preview)
const form = document.querySelector('#enquiry-form');
if (form) {
  const programmeSelect = form.querySelector('select[name="programme"]');
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get('programme');
  if (programmeSelect && preselected) {
    const option = Array.from(programmeSelect.options).find(
      (opt) => opt.value.toLowerCase() === preselected.toLowerCase()
    );
    if (option) programmeSelect.value = option.value;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const status = form.querySelector('.form-status');
    const selectedProgramme = programmeSelect ? programmeSelect.value : 'your enquiry';
    if (status) {
      status.classList.add('is-success');
      status.textContent = '';

      const intro = document.createTextNode('Thank you for your interest in ');
      const strong = document.createElement('strong');
      strong.textContent = selectedProgramme;
      const mid = document.createTextNode(
        '. This preview form is not connected to a live server yet — please send your enquiry directly to '
      );
      const emailLink = document.createElement('a');
      emailLink.href = 'mailto:college@moripe.co.za';
      emailLink.textContent = 'college@moripe.co.za';
      const sep = document.createTextNode(' or call/WhatsApp ');
      const waLink = document.createElement('a');
      waLink.href = 'https://wa.me/27615358773?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20Moripe%20College.';
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.textContent = '061 535 8773';
      const end = document.createTextNode('.');

      status.append(intro, strong, mid, emailLink, sep, waLink, end);
    }
    form.reset();
  });
}

// Keep footer copyright year current
document.querySelectorAll('.js-year').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
