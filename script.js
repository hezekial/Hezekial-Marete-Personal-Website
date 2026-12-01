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
  {
    src: 'Gallery/Hezekial-Marete-@-Borana-Conservancy.jpeg',
    alt: 'Hezekial Marete and a colleague beside a vehicle at Borana Conservancy.',
    caption: 'At Borana Conservancy',
  },
  {
    src: 'Gallery/Hezekial-Marete-Awarded-certification-by-Hon.-John-Kinoti.jpg',
    alt: 'Hezekial Marete receiving a certificate from Hon. John Kinoti.',
    caption: 'Certification from Hon. John Kinoti',
  },
  {
    src: 'Gallery/Hezekial-Marete-Electrical_installation.JPG',
    alt: 'Hezekial Marete working on an electrical installation.',
    caption: 'Electrical installation work',
  },
  {
    src: 'Gallery/Hezekial-Marete-Provisioning-of-new-devices.JPG',
    alt: 'Hezekial Marete setting up a device beside an interactive display.',
    caption: 'Provisioning new devices',
  },
  {
    src: 'Gallery/Hezekial-Marete-Sharing-a-cup-of-tea-with-colleagues.jpg',
    alt: 'Hezekial Marete sharing tea with colleagues at Borana Conservancy.',
    caption: 'Sharing tea with colleagues',
  },
  {
    src: 'Gallery/Hezekial-Marete-Smart-Board-demonstration-by-Vault-Electronics.JPG',
    alt: 'Hezekial Marete demonstrating a smart board to a classroom audience.',
    caption: 'Smart board demonstration',
  },
  {
    src: 'Gallery/Hezekial-Marete-Technical_assistance.JPG',
    alt: 'Hezekial Marete helping colleagues with laptop computers.',
    caption: 'Technical assistance',
  },
  {
    src: 'Gallery/Hezekial-Marete-Tree-planting-Exercise-at-Lewa-Education-Office.jpeg',
    alt: 'Hezekial Marete digging a hole while planting a tree.',
    caption: 'Tree planting at Lewa',
  },
  {
    src: 'Gallery/Hezekial-Marete-Mentorship-programme-at-Lewa-Education-Centre.JPG',
    alt: 'Hezekial Marete speaking to learners during a mentorship session.',
    caption: 'Mentorship at Lewa Education Centre',
  },
  {
    src: 'Gallery/Hezekial-Marete-Certification.jpeg',
    alt: 'Hezekial Marete receiving a certificate alongside a colleague at the Lewa Education Program.',
    caption: 'Certification at Lewa Education Program',
  },
  {
    src: 'Gallery/Hezekial-Marete-Inspire.jpeg',
    alt: 'Hezekial Marete shaking hands with a colleague at an Inspired Kenya event.',
    caption: 'Inspired Kenya event',
  },
  {
    src: 'Gallery/Hezekial-Marete-Profile2.jpg',
    alt: 'Portrait of Hezekial Marete looking thoughtfully to the side outdoors.',
    caption: 'Outdoor portrait',
  },
  {
    src: 'Gallery/Hezekial-Marete-Sunset.jpg',
    alt: 'Silhouette of Hezekial Marete holding a drink as the sun sets.',
    caption: 'At sunset',
  },
  {
    src: 'Gallery/Hezekial-Marete-Technician.JPG',
    alt: 'Hezekial Marete setting up a tablet device at a work table.',
    caption: 'Setting up a tablet',
  },
  {
    src: 'Gallery/Hezekial-Marete-@-Gundua-Sch.jpg',
    alt: 'Portrait of Hezekial Marete at Gundua School.',
    caption: 'Gundua School',
  },
  {
    src: 'Gallery/Hezekial-Marete-DDC.jpg',
    alt: 'Hezekial Marete seated among delegates at a DDC event.',
    caption: 'DDC event',
  },
  {
    src: 'Gallery/Hezekial-Marete-Hon-Kanyanya.jpg',
    alt: 'Hezekial Marete and Hon. Kanyanya holding a certificate at an event.',
    caption: 'With Hon. Kanyanya',
  },
  {
    src: 'Gallery/Hezekial-Marete-Tablets-deployment.jpg',
    alt: 'Hezekial Marete demonstrating a tablet in a classroom.',
    caption: 'Tablet deployment in a classroom',
  },
  {
    src: 'Gallery/Hezekial-Marete-Ura Gate Sch.jpg',
    alt: 'Hezekial Marete helping a student use a tablet at Ura Gate School.',
    caption: 'Supporting learners at Ura Gate School',
  },
];

const gallerySlidesContainer = document.querySelector('#gallery-slides');
const galleryCarousel = document.querySelector('#gallery-carousel');

if (gallerySlidesContainer && galleryCarousel) {
  const slides = galleryImages.map(({ src, alt, caption: captionText }, index) => {
    const slide = document.createElement('div');
    slide.className = index === 0 ? 'gallery-slide is-active' : 'gallery-slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');

    const image = document.createElement('img');
    image.src = src;
    image.alt = alt;
    image.loading = index === 0 ? 'eager' : 'lazy';

    const caption = document.createElement('div');
    caption.className = 'gallery-caption';
    const captionLabel = document.createElement('span');
    captionLabel.textContent = captionText;
    caption.appendChild(captionLabel);
    slide.append(image, caption);
    return slide;
  });

  slides.forEach((slide) => gallerySlidesContainer.appendChild(slide));

  const previousButton = galleryCarousel.querySelector('#gallery-prev');
  const nextButton = galleryCarousel.querySelector('#gallery-next');
  const toggleButton = galleryCarousel.querySelector('#gallery-toggle');
  const pagination = galleryCarousel.querySelector('#gallery-pagination');
  const counter = galleryCarousel.querySelector('#gallery-counter');
  const controls = galleryCarousel.querySelector('.gallery-controls');
  let activeIndex = 0;
  let galleryTimer;
  let isPlaying = slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let touchStartX = null;

  const paginationButtons = slides.map((slide, index) => {
    const button = document.createElement('button');
    button.className = 'gallery-dot';
    button.type = 'button';
    button.setAttribute('aria-current', 'false');
    button.setAttribute('aria-label', `Show slide ${index + 1}: ${galleryImages[index].caption}`);
    button.addEventListener('click', () => {
      showSlide(index);
      startGalleryTimer();
    });
    pagination.appendChild(button);
    return button;
  });

  const showSlide = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
      slide.setAttribute('aria-label', `Slide ${index + 1} of ${slides.length}: ${galleryImages[index].caption}`);
      paginationButtons[index].setAttribute('aria-current', String(isActive));
    });
    counter.textContent = `${String(activeIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  };

  const startGalleryTimer = () => {
    clearInterval(galleryTimer);
    if (isPlaying) {
      galleryTimer = setInterval(() => showSlide(activeIndex + 1), 10000);
    }
  };

  if (slides.length > 1) {
    previousButton.addEventListener('click', () => {
      showSlide(activeIndex - 1);
      startGalleryTimer();
    });
    nextButton.addEventListener('click', () => {
      showSlide(activeIndex + 1);
      startGalleryTimer();
    });
    toggleButton.addEventListener('click', () => {
      isPlaying = !isPlaying;
      toggleButton.textContent = isPlaying ? 'Pause' : 'Play';
      toggleButton.setAttribute('aria-label', `${isPlaying ? 'Pause' : 'Play'} slideshow`);
      gallerySlidesContainer.setAttribute('aria-live', isPlaying ? 'off' : 'polite');
      startGalleryTimer();
    });
    galleryCarousel.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeIndex - 1);
        startGalleryTimer();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeIndex + 1);
        startGalleryTimer();
      }
    });
    gallerySlidesContainer.addEventListener('pointerdown', (event) => {
      touchStartX = event.pointerType === 'touch' ? event.clientX : null;
    });
    gallerySlidesContainer.addEventListener('pointerup', (event) => {
      if (touchStartX === null) return;
      const distance = event.clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(distance) < 50) return;
      showSlide(activeIndex + (distance < 0 ? 1 : -1));
      startGalleryTimer();
    });
    gallerySlidesContainer.addEventListener('pointercancel', () => {
      touchStartX = null;
    });

    showSlide(0);
    toggleButton.textContent = isPlaying ? 'Pause' : 'Play';
    toggleButton.setAttribute('aria-label', `${isPlaying ? 'Pause' : 'Play'} slideshow`);
    gallerySlidesContainer.setAttribute('aria-live', isPlaying ? 'off' : 'polite');
    startGalleryTimer();
  } else {
    previousButton.hidden = true;
    nextButton.hidden = true;
    controls.hidden = true;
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
