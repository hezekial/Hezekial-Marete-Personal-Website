const menuButton = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
const currentYear = document.querySelector('#current-year');
const revealItems = document.querySelectorAll('.action-section, .framework-copy, .framework-bottom > div, .about-copy, .book-copy, .work-row, .outcome-list > div, .contact-copy');

currentYear.textContent = new Date().getFullYear();

function closeMenu() {
  if (!menuButton || !mainNav) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  mainNav.classList.remove('is-open');
  document.body.classList.remove('menu-open');
}

if (menuButton && mainNav) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mainNav.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

const galleryImages = [
  'Gallery/Hezekial Marete - @ Borana Conservancy.jpeg',
  'Gallery/Hezekial Marete - Awarded certification by Hon. John Kinoti.jpg',
  'Gallery/Hezekial Marete - Electrical_installation.JPG',
  'Gallery/Hezekial Marete - Provisioning of new devices.JPG',
  'Gallery/Hezekial Marete - Sharing a cup of tea with colleagues.JPG',
  'Gallery/Hezekial Marete - Smart Board demonstration by Vault Electronics.jpg',
  'Gallery/Hezekial Marete - Technical_assistance.jpg',
  'Gallery/Hezekial Marete - Tree planting Exercise at Lewa Education Office.jpeg',
  'Gallery/Hezekial Marete -Mentorship programme at Lewa Education Centre.jpg',
];

const gallerySlidesContainer = document.querySelector('#gallery-slides');

if (gallerySlidesContainer) {
  const formatCaption = (src) => src
    .replace(/^.*\//, '')
    .replace(/(\.[a-z0-9]+)+$/i, '')
    .replace(/^Hezekial\s+Marete\s*[-–]\s*/i, '')
    .replace(/^Hezekial\s+Marete\s*/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
    .trim();

  const slides = galleryImages.map((src, index) => {
    const captionText = formatCaption(src) || `Gallery image ${index + 1}`;
    const slide = document.createElement('div');
    slide.className = index === 0 ? 'gallery-slide is-active' : 'gallery-slide';
    slide.innerHTML = `
      <img src="${src}" alt="${captionText}" loading="lazy">
      <div class="gallery-caption"><span>${captionText}</span></div>
    `;
    return slide;
  });

  slides.forEach((slide) => gallerySlidesContainer.appendChild(slide));

  let activeIndex = 0;
  let galleryTimer;

  const showSlide = (nextIndex) => {
    slides.forEach((slide, index) => {
      slide.classList.toggle('is-active', index === nextIndex);
    });
    activeIndex = nextIndex;
  };

  const startGalleryTimer = () => {
    clearInterval(galleryTimer);
    galleryTimer = setInterval(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      showSlide(nextIndex);
    }, 10000);
  };

  if (slides.length > 1) {
    startGalleryTimer();
  }
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealItems.forEach((item) => item.classList.add('reveal'));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}
