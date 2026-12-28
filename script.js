const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

document.querySelectorAll('a.brand').forEach((brand) => {
  brand.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const destination = new URL(brand.href);
    if (destination.pathname !== window.location.pathname || destination.search !== window.location.search) return;
    event.preventDefault();
    if (window.location.hash) window.history.replaceState(null, '', destination.pathname + destination.search);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Abrir menú');
    navigation?.classList.remove('open');
  });
});

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    navigation.classList.toggle('open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
      navigation.classList.remove('open');
    });
  });
}

const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
  const updateBackToTop = () => {
    const isVisible = window.scrollY > 320;
    backToTop.classList.toggle('is-visible', isVisible);
    backToTop.setAttribute('aria-hidden', String(!isVisible));
    backToTop.tabIndex = isVisible ? 0 : -1;
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();
}

const homeHeroSlides = [...document.querySelectorAll('#home-hero-slides .hero-slide')];
if (homeHeroSlides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const slideNumber = document.querySelector('#home-hero-current-number');
  const slideName = document.querySelector('#home-hero-current-name');
  const heroContent = document.querySelector('.home-hero .hero-content');
  let activeSlide = 0;
  window.setInterval(() => {
    homeHeroSlides[activeSlide].classList.remove('is-active');
    homeHeroSlides[activeSlide].setAttribute('aria-hidden', 'true');
    activeSlide = (activeSlide + 1) % homeHeroSlides.length;
    homeHeroSlides[activeSlide].classList.add('is-active');
    homeHeroSlides[activeSlide].removeAttribute('aria-hidden');
    if (slideNumber) slideNumber.textContent = String(activeSlide + 1).padStart(2, '0');
    if (slideName) slideName.textContent = homeHeroSlides[activeSlide].dataset.name;
    if (heroContent) {
      heroContent.classList.remove('is-refreshing');
      void heroContent.offsetWidth;
      heroContent.classList.add('is-refreshing');
    }
  }, 5600);
}

const differentiators = [...document.querySelectorAll('.steps .step')];
const activateDifferentiator = (selected) => {
  differentiators.forEach((step) => {
    const isActive = step === selected;
    step.classList.toggle('active', isActive);
    step.setAttribute('aria-expanded', String(isActive));
    step.querySelector('.step-detail')?.setAttribute('aria-hidden', String(!isActive));
  });
};
differentiators.forEach((item) => {
  item.addEventListener('pointerenter', () => activateDifferentiator(item));
  item.addEventListener('focus', () => activateDifferentiator(item));
  item.addEventListener('click', () => activateDifferentiator(item));
});

const filterButtons = document.querySelectorAll('.filter');
const clientCards = document.querySelectorAll('.client-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('active')) return;

    document.querySelector('.filter.active')?.classList.remove('active');
    filterButtons.forEach((filter) => filter.setAttribute('aria-pressed', String(filter === button)));
    button.classList.add('active');

    const selected = button.dataset.filter;
    clientCards.forEach((card) => {
      card.classList.remove('is-entering');
      card.style.removeProperty('--stagger');
      const shouldShow = selected === 'all' || card.dataset.category === selected;
      card.classList.toggle('hidden', !shouldShow);
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        clientCards.forEach((card, index) => {
          if (card.classList.contains('hidden')) return;
          card.style.setProperty('--stagger', `${index * 45}ms`);
          card.classList.add('is-entering');
        });
      });
    });
  });
});

clientCards.forEach((card) => {
  card.addEventListener('animationend', () => {
    card.classList.remove('is-entering');
    card.style.removeProperty('--stagger');
  });
});

const galleryContainer = document.querySelector('#service-galleries');

if (galleryContainer) {
  const serviceGalleries = [
    {
      id: 'mantenimiento',
      name: 'Mantenimiento',
      description: 'Asistencia técnica para industria, comercio, espacios residenciales y hogar, además de acciones preventivas y correctivas para conservar las instalaciones en operación.',
      images: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg', '09.jpg', '10.jpg'].map((file) => `assets/servicios/mantenimiento/${file}`),
    },
    {
      id: 'construccion',
      name: 'Construcción y adecuaciones',
      description: 'Trabajos de obra y mejora de espacios para responder a las necesidades de cada inmueble.',
      images: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg', '09.jpg', '10.jpg'].map((file) => `assets/servicios/construccion/${file}`),
    },
    {
      id: 'limpieza',
      name: 'Limpieza y conservación',
      description: 'Cuidado de áreas comunes e instalaciones con equipos y personal en sitio.',
      images: ['01.jpg', '02.jpg', '03.jpg', '04.jpg', '05.jpg', '06.jpg', '07.jpg', '08.jpg', '09.jpg', '10.jpg'].map((file) => `assets/servicios/limpieza/${file}`),
    },
  ];

  galleryContainer.innerHTML = serviceGalleries.map((gallery, galleryIndex) => {
    const firstImage = gallery.images[0];
    const photoAlt = `${gallery.name}: fotografía de trabajos realizados por Grupo ESPI`;
    const thumbnails = gallery.images.map((src, index) => `
      <button class="gallery-thumb${index === 0 ? ' active' : ''}" type="button" data-index="${index}" aria-label="Ver imagen ${index + 1} de ${gallery.images.length}: ${gallery.name}" aria-pressed="${index === 0}">
        <img src="${src}" alt="" loading="lazy" decoding="async">
        <span>${String(index + 1).padStart(2, '0')}</span>
      </button>`).join('');

    return `
      <article class="service-gallery${galleryIndex % 2 ? ' reverse' : ''}" id="galeria-${gallery.id}" data-gallery="${gallery.id}" aria-label="Galería de ${gallery.name}">
        <div class="gallery-info">
          <span class="gallery-kicker">GALERÍA 0${galleryIndex + 1} <i></i> ${String(gallery.images.length).padStart(2, '0')} FOTOGRAFÍAS</span>
          <h3>${gallery.name}</h3>
          <p>${gallery.description}</p>
          <div class="gallery-status"><span class="gallery-count"><strong>01</strong> / ${String(gallery.images.length).padStart(2, '0')}</span><span class="gallery-status-label">TRABAJOS EN SITIO</span></div>
          <div class="gallery-progress" aria-hidden="true"><span></span></div>
          <div class="gallery-controls">
            <button class="gallery-control" type="button" data-direction="-1" aria-label="Imagen anterior de ${gallery.name}">←</button>
            <button class="gallery-control" type="button" data-direction="1" aria-label="Imagen siguiente de ${gallery.name}">→</button>
          </div>
        </div>
        <div class="gallery-visual">
          <div class="gallery-main">
            <img class="gallery-photo is-visible" src="${firstImage}" alt="${photoAlt}" loading="lazy" decoding="async">
            <div class="gallery-image-shade"></div>
            <div class="gallery-image-caption"><span>${gallery.name}</span><strong>01 / ${String(gallery.images.length).padStart(2, '0')}</strong></div>
          </div>
          <div class="gallery-thumbnails" aria-label="Miniaturas de ${gallery.name}">${thumbnails}</div>
        </div>
      </article>`;
  }).join('');

  galleryContainer.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const images = [...gallery.querySelectorAll('.gallery-thumb')];
    const mainImage = gallery.querySelector('.gallery-photo');
    const count = gallery.querySelector('.gallery-count strong');
    const imageCaptionCount = gallery.querySelector('.gallery-image-caption strong');
    const progress = gallery.querySelector('.gallery-progress span');
    let currentIndex = 0;

    const showImage = (requestedIndex) => {
      currentIndex = (requestedIndex + images.length) % images.length;
      const selected = images[currentIndex];
      const nextImage = selected.querySelector('img');
      const number = String(currentIndex + 1).padStart(2, '0');

      images.forEach((thumb, index) => {
        const isActive = index === currentIndex;
        thumb.classList.toggle('active', isActive);
        thumb.setAttribute('aria-pressed', String(isActive));
      });

      mainImage.classList.remove('is-visible');
      mainImage.src = nextImage.src;
      mainImage.alt = `Imagen ${currentIndex + 1} de ${images.length}: ${gallery.getAttribute('aria-label').replace('Galería de ', '')}`;
      count.textContent = number;
      imageCaptionCount.textContent = `${number} / ${String(images.length).padStart(2, '0')}`;
      progress.style.width = `${((currentIndex + 1) / images.length) * 100}%`;
      requestAnimationFrame(() => mainImage.classList.add('is-visible'));
    };

    gallery.querySelectorAll('.gallery-control').forEach((button) => {
      button.addEventListener('click', () => showImage(currentIndex + Number(button.dataset.direction)));
    });

    images.forEach((button, index) => {
      button.addEventListener('click', () => showImage(index));
    });

    gallery.addEventListener('keydown', (event) => {
      if (event.target.closest('button')) return;
      if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
      if (event.key === 'ArrowRight') showImage(currentIndex + 1);
    });

    progress.style.width = `${100 / images.length}%`;
  });
}

const whatsappForm = document.querySelector('#whatsapp-contact-form');

if (whatsappForm) {
  const feedback = document.querySelector('#form-feedback');
  const serviceOptions = [...whatsappForm.querySelectorAll('input[name="servicios"]')];
  const updateServiceRequirement = () => {
    const missingService = !serviceOptions.some((option) => option.checked);
    serviceOptions.forEach((option) => {
      option.setCustomValidity(missingService ? 'Selecciona al menos un área de servicio.' : '');
    });
  };
  serviceOptions.forEach((option) => option.addEventListener('change', updateServiceRequirement));

  whatsappForm.elements.telefono.addEventListener('input', (event) => {
    event.currentTarget.setCustomValidity('');
  });

  whatsappForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const phoneField = whatsappForm.elements.telefono;
    const phoneDigits = phoneField.value.replace(/\D/g, '');
    phoneField.setCustomValidity(phoneDigits.length < 10 ? 'Escribe un número de WhatsApp con al menos 10 dígitos.' : '');
    updateServiceRequirement();
    if (!whatsappForm.reportValidity()) return;

    const data = new FormData(whatsappForm);
    const messageLines = [
      'Hola, Grupo ESPI. Quiero solicitar una cotización:',
      '',
      `*Nombre:* ${data.get('nombre')}`,
      `*Teléfono de WhatsApp:* ${data.get('telefono')}`,
    ];

    const addField = (label, key) => {
      const values = data.getAll(key).map((value) => String(value).trim()).filter(Boolean);
      if (values.length) messageLines.push(`*${label}:* ${values.join(', ')}`);
    };

    addField('Áreas de servicio', 'servicios');
    addField('Empresa', 'empresa');
    addField('Correo electrónico', 'correo');
    addField('Ubicación de la instalación', 'ubicacion');
    addField('Tipo de inmueble', 'tipo_instalacion');
    addField('Detalles de la solicitud', 'detalle');
    const whatsappUrl = `https://wa.me/525531453826?text=${encodeURIComponent(messageLines.join('\n'))}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    if (feedback) feedback.textContent = 'WhatsApp se abrió con tu cotización lista. Revísala y presiona enviar desde la aplicación.';
  });
}

const pageSections = document.querySelectorAll('section');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion || !('IntersectionObserver' in window)) {
  pageSections.forEach((section) => section.classList.add('reveal-section', 'is-visible'));
} else {
  const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  pageSections.forEach((section, index) => {
    section.classList.add('reveal-section');
    section.style.setProperty('--reveal-delay', `${(index % 3) * 70}ms`);
    sectionObserver.observe(section);
  });
}

const yearElement = document.querySelector('#year');
if (yearElement) yearElement.textContent = new Date().getFullYear();
