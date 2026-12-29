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
  { src: './Assets/graduates-celebration.jpg', position: 'center 30%' },
  { src: './Assets/matric-classroom.jpg', position: 'center center' },
  { src: './Assets/it-hub-lab.jpg', position: 'center center' },
  { src: './Assets/aet-workshop.jpg', position: 'center center' },
  { src: './Assets/background.jpg', position: 'center center' },
  { src: './Assets/Technical Team.png', position: 'center 25%' },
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
      emailLink.href = 'mailto:moripecollegemp@moripe.co.za';
      emailLink.textContent = 'moripecollegemp@moripe.co.za';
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

// Programme Quick View data for Action Sheets
const PROGRAMME_DATA = {
  'matric-rewrite': {
    label: 'Academic Upgrading',
    title: 'Matric Rewrite & Upgrade',
    image: './Assets/matric-classroom.jpg',
    alt: 'Learners studying in a bright classroom for Matric Rewrite exams',
    summary: 'Boost Grade 12 results or complete Grade 11 with structured revision, past papers, and flexible classes.',
    tags: ['Grade 12 Rewrite', 'Grade 11 Completion', 'Evening & Weekend'],
    bullets: [
      'Targeted tutoring in Maths, Science & English',
      'Past exam papers & structured revision notes',
      'Registration fee: R150 (cash or EFT)',
    ],
    ctaHref: 'contact.html?programme=Matric%20Rewrite%20%26%20Upgrade#enquiry',
    ctaLabel: 'Apply for Matric Rewrite',
    moreHref: 'programmes.html#matric-rewrite',
  },
  tutoring: {
    label: 'Grade 10–12 Support',
    title: 'Tutoring Programme',
    image: './Assets/tutoring-session.jpg',
    alt: 'Tutor guiding high school learners through maths and science',
    summary: 'Small-group academic coaching that builds confidence and exam readiness across core gateway subjects.',
    tags: ['Mathematics', 'Physical Science', 'Life Science', 'English', 'Accounting'],
    bullets: [
      'Step-by-step concept mastery & test prep',
      'Supportive small-group sessions',
      'Ideal for Grade 10, 11, and 12 learners',
    ],
    ctaHref: 'contact.html?programme=Tutoring%20(Grade%2010%E2%80%9312)#enquiry',
    ctaLabel: 'Register for Tutoring',
    moreHref: 'programmes.html#tutoring',
  },
  aet: {
    label: 'Adult Education & Training',
    title: 'AET Programme',
    image: './Assets/aet-workshop.jpg',
    alt: 'Adult learners engaging in an interactive AET workshop',
    summary: 'Inclusive foundational learning paired with practical vocational skills and leadership growth for adults.',
    tags: ['Adult Schedules', 'Vocational Readiness', 'Leadership'],
    bullets: [
      'Literacy & numeracy foundations for adults',
      'Workplace communication & confidence',
      'Pathway to further skills training',
    ],
    ctaHref: 'contact.html?programme=AET%20Programme#enquiry',
    ctaLabel: 'Enquire about AET',
    moreHref: 'programmes.html#aet',
  },
  'short-courses': {
    label: 'Skills & Business Centre',
    title: 'Short Courses & Skills Centre',
    image: './Assets/it-hub-lab.jpg',
    alt: 'Learners collaborating in the modern IT Hub computer lab',
    summary: 'Leadership, governance, IT literacy, vocational trades, and business incubation in KwaMhlanga.',
    tags: ['Vocational Skills', 'IT Hub', 'Business Incubator'],
    bullets: [
      'Leadership, governance & ethical management',
      'Hands-on computer & 4IR digital skills',
      'Entrepreneurship mentorship for cooperatives',
    ],
    ctaHref: 'contact.html?programme=Short%20Courses%20%26%20Skills%20Centre#enquiry',
    ctaLabel: 'Enquire about Short Courses',
    moreHref: 'programmes.html#short-courses',
  },
};

// Reusable Action Sheet Controller
function initActionSheets() {
  const backdrop = document.createElement('div');
  backdrop.className = 'sheet-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');

  const sheet = document.createElement('aside');
  sheet.className = 'action-sheet';
  sheet.setAttribute('role', 'dialog');
  sheet.setAttribute('aria-modal', 'true');
  sheet.setAttribute('aria-hidden', 'true');
  sheet.setAttribute('aria-labelledby', 'sheet-title');
  sheet.innerHTML =
    '<div class="sheet-handle" aria-hidden="true"></div>' +
    '<div class="sheet-header">' +
      '<div><span class="eyebrow" id="sheet-eyebrow">Quick Actions</span><h3 id="sheet-title">Moripe College</h3></div>' +
      '<button type="button" class="sheet-close" aria-label="Close panel">&times;</button>' +
    '</div>' +
    '<div class="sheet-body" id="sheet-body"></div>' +
    '<div class="sheet-footer" id="sheet-footer"></div>';

  document.body.append(backdrop, sheet);

  const eyebrowEl = sheet.querySelector('#sheet-eyebrow');
  const titleEl = sheet.querySelector('#sheet-title');
  const bodyEl = sheet.querySelector('#sheet-body');
  const footerEl = sheet.querySelector('#sheet-footer');
  const closeBtn = sheet.querySelector('.sheet-close');
  let lastTrigger = null;

  const closeSheet = () => {
    sheet.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    sheet.setAttribute('aria-hidden', 'true');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-overlay');
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  };

  const openQuickContact = (trigger) => {
    lastTrigger = trigger;
    eyebrowEl.textContent = 'Quick Actions';
    titleEl.textContent = 'Connect & Apply';
    bodyEl.innerHTML =
      '<p style="font-size:14px;color:var(--muted);margin-bottom:8px;">Choose the fastest way to reach Moripe College Admissions.</p>' +
      '<div class="sheet-action-list">' +
        '<a class="sheet-action-tile is-primary" href="contact.html#enquiry">' +
          '<span class="sheet-action-icon" aria-hidden="true">→</span>' +
          '<span><strong>Send Online Enquiry</strong><small>Pre-register &amp; request the form</small></span>' +
        '</a>' +
        '<a class="sheet-action-tile is-whatsapp" href="https://wa.me/27615358773?text=Hi%2C%20I%20would%20like%20to%20enquire%20about%20Moripe%20College%20programmes." target="_blank" rel="noopener">' +
          '<span class="sheet-action-icon" aria-hidden="true">WA</span>' +
          '<span><strong>Chat on WhatsApp</strong><small>061 535 8773 · Fast response</small></span>' +
        '</a>' +
        '<a class="sheet-action-tile" href="tel:0615358773">' +
          '<span class="sheet-action-icon" aria-hidden="true">☎</span>' +
          '<span><strong>Call Admissions Mobile</strong><small>061 535 8773</small></span>' +
        '</a>' +
        '<a class="sheet-action-tile" href="tel:0114430114">' +
          '<span class="sheet-action-icon" aria-hidden="true">☏</span>' +
          '<span><strong>Call Office Landline</strong><small>011 443 0114</small></span>' +
        '</a>' +
        '<a class="sheet-action-tile" href="mailto:moripecollegemp@moripe.co.za">' +
          '<span class="sheet-action-icon" aria-hidden="true">@</span>' +
          '<span><strong>Email Documents</strong><small>moripecollegemp@moripe.co.za</small></span>' +
        '</a>' +
        '<a class="sheet-action-tile" href="admissions.html#steps">' +
          '<span class="sheet-action-icon" aria-hidden="true">✓</span>' +
          '<span><strong>5-Step Application Guide</strong><small>Required docs &amp; R150 fee info</small></span>' +
        '</a>' +
      '</div>';
    footerEl.innerHTML =
      '<a class="button button-outline-dark" href="programmes.html">Browse Programmes</a>' +
      '<a class="button button-red" href="admissions.html">How to Apply</a>';

    sheet.classList.add('is-open');
    backdrop.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-overlay');
    closeBtn.focus();
  };

  const openProgrammeSheet = (key, trigger) => {
    const data = PROGRAMME_DATA[key];
    if (!data) return;
    lastTrigger = trigger;
    eyebrowEl.textContent = data.label;
    titleEl.textContent = data.title;

    bodyEl.textContent = '';
    const imgWrap = document.createElement('div');
    imgWrap.className = 'sheet-hero-img';
    const img = document.createElement('img');
    img.src = data.image;
    img.alt = data.alt;
    imgWrap.appendChild(img);

    const p = document.createElement('p');
    p.style.fontSize = '14.5px';
    p.style.color = 'var(--ink-soft)';
    p.textContent = data.summary;

    const tags = document.createElement('div');
    tags.className = 'pill-tags';
    data.tags.forEach((t) => {
      const span = document.createElement('span');
      span.className = 'pill-tag';
      span.textContent = t;
      tags.appendChild(span);
    });

    const listTitle = document.createElement('strong');
    listTitle.style.fontSize = '12px';
    listTitle.style.textTransform = 'uppercase';
    listTitle.style.letterSpacing = '0.08em';
    listTitle.style.color = 'var(--navy)';
    listTitle.textContent = 'Key Highlights';

    const ul = document.createElement('ul');
    ul.className = 'clean-list';
    ul.style.marginTop = '8px';
    data.bullets.forEach((b) => {
      const li = document.createElement('li');
      li.textContent = b;
      ul.appendChild(li);
    });

    bodyEl.append(imgWrap, p, tags, listTitle, ul);

    footerEl.textContent = '';
    const more = document.createElement('a');
    more.className = 'button button-outline-dark';
    more.href = data.moreHref;
    more.textContent = 'Full Details';
    more.addEventListener('click', closeSheet);

    const cta = document.createElement('a');
    cta.className = 'button button-red';
    cta.href = data.ctaHref;
    cta.textContent = data.ctaLabel + ' →';
    footerEl.append(more, cta);

    sheet.classList.add('is-open');
    backdrop.classList.add('is-open');
    sheet.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-overlay');
    closeBtn.focus();
  };

  closeBtn.addEventListener('click', closeSheet);
  backdrop.addEventListener('click', closeSheet);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sheet.classList.contains('is-open')) {
      closeSheet();
    }
  });

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-sheet]');
    if (!trigger) return;
    event.preventDefault();
    const target = trigger.getAttribute('data-open-sheet');
    if (target === 'quick-actions') {
      openQuickContact(trigger);
    } else if (target && target.startsWith('programme:')) {
      openProgrammeSheet(target.slice('programme:'.length), trigger);
    }
  });
}

// Interactive Carousels
function initCarousels() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-carousel]').forEach((carousel) => {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(carousel.querySelectorAll('.carousel-slide'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const dotsWrap = carousel.querySelector('.carousel-dots');
    if (!track || slides.length < 2) return;

    let index = 0;
    let autoTimer = null;

    const dots = slides.map((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      if (dotsWrap) dotsWrap.appendChild(dot);
      return dot;
    });

    const goTo = (nextIndex) => {
      index = (nextIndex + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

    // Touch swipe support
    let startX = 0;
    carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });
    carousel.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 45) goTo(diff > 0 ? index + 1 : index - 1);
    }, { passive: true });

    const startAuto = () => {
      if (prefersReducedMotion) return;
      stopAuto();
      autoTimer = setInterval(() => {
        if (!document.hidden) goTo(index + 1);
      }, 6500);
    };
    const stopAuto = () => {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = null;
    };

    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
    carousel.addEventListener('focusin', stopAuto);
    carousel.addEventListener('focusout', startAuto);
    startAuto();
  });
}

// Gallery Filters + Lightbox Modal
function initGalleryAndLightbox() {
  const filterGroups = document.querySelectorAll('[data-gallery-filter]');
  filterGroups.forEach((group) => {
    const targetSel = group.getAttribute('data-gallery-filter');
    const grid = document.querySelector(targetSel);
    if (!grid) return;

    const buttons = group.querySelectorAll('.filter-pill');
    const items = grid.querySelectorAll('.gallery-item');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        items.forEach((item) => {
          const itemCat = item.getAttribute('data-category');
          item.hidden = !(category === 'all' || itemCat === category);
        });
      });
    });
  });

  const galleryTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (galleryTriggers.length === 0) return;

  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.setAttribute('role', 'dialog');
  lightbox.setAttribute('aria-modal', 'true');
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.innerHTML =
    '<div class="lightbox-dialog">' +
      '<div class="lightbox-stage"><img id="lb-img" alt="" /></div>' +
      '<div class="lightbox-bar">' +
        '<div class="lightbox-meta"><small id="lb-cat"></small><strong id="lb-title"></strong></div>' +
        '<div class="lightbox-controls">' +
          '<span class="lightbox-count" id="lb-count"></span>' +
          '<button type="button" class="lightbox-btn" id="lb-prev" aria-label="Previous image">‹</button>' +
          '<button type="button" class="lightbox-btn" id="lb-next" aria-label="Next image">›</button>' +
          '<button type="button" class="lightbox-btn" id="lb-close" aria-label="Close gallery">&times;</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(lightbox);

  const lbImg = lightbox.querySelector('#lb-img');
  const lbCat = lightbox.querySelector('#lb-cat');
  const lbTitle = lightbox.querySelector('#lb-title');
  const lbCount = lightbox.querySelector('#lb-count');
  let activeItems = [];
  let currentIndex = 0;
  let opener = null;

  const render = () => {
    const item = activeItems[currentIndex];
    if (!item) return;
    const img = item.querySelector('img');
    lbImg.src = img ? img.src : '';
    lbImg.alt = img ? img.alt : '';
    lbCat.textContent = item.getAttribute('data-label') || 'Gallery';
    lbTitle.textContent = item.getAttribute('data-title') || (img ? img.alt : '');
    lbCount.textContent = `${currentIndex + 1} / ${activeItems.length}`;
  };

  const closeLb = () => {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-overlay');
    if (opener) {
      opener.focus();
      opener = null;
    }
  };

  galleryTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      opener = btn;
      const groupName = btn.getAttribute('data-lightbox');
      activeItems = galleryTriggers.filter(
        (el) => el.getAttribute('data-lightbox') === groupName && !el.hidden
      );
      currentIndex = Math.max(0, activeItems.indexOf(btn));
      render();
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('has-overlay');
      lightbox.querySelector('#lb-close').focus();
    });
  });

  lightbox.querySelector('#lb-prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
    render();
  });
  lightbox.querySelector('#lb-next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % activeItems.length;
    render();
  });
  lightbox.querySelector('#lb-close').addEventListener('click', closeLb);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLb();
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') {
      currentIndex = (currentIndex - 1 + activeItems.length) % activeItems.length;
      render();
    }
    if (e.key === 'ArrowRight') {
      currentIndex = (currentIndex + 1) % activeItems.length;
      render();
    }
  });
}

initActionSheets();
initCarousels();
initGalleryAndLightbox();
