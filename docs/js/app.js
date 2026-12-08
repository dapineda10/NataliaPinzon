/**
 * APP.JS - SEO Optimized Frontend
 */

console.log('🚀 app.js cargado');

// PASO 1: Setup mobile menu INMEDIATAMENTE
setupMobileMenu();

// PASO 2: Cargar config y actualizar WhatsApp
fetch('config.json')
  .then(r => r.json())
  .then(config => {
    console.log('✅ config.json cargado');
    updateWhatsAppLinks(config);
    updateFooter(config);
    updateArrivalMap(config);
    initSwiper();
  })
  .catch(err => console.error('❌ Error:', err));

/**
 * Actualiza los links de WhatsApp
 */
function updateWhatsAppLinks(config) {
  const whatsapp = config.whatsapp;
  if (!whatsapp || !whatsapp.number) {
    console.error('❌ No hay whatsapp.number');
    return;
  }

  const digits = whatsapp.number.replace(/\D+/g, '');
  const message = encodeURIComponent(whatsapp.message || 'Hola');
  const waUrl = `https://wa.me/${digits}?text=${message}`;
  
  console.log('📞 WhatsApp URL:', waUrl);

  ['cta-hero', 'cta-header', 'whatsapp-fab'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.href = waUrl;
      btn.target = '_blank';
      btn.rel = 'noopener';
      console.log(`✅ ${id} actualizado`);
    }
  });
}

/**
 * Actualiza el footer
 */
function updateFooter(config) {
  const { contact, footer } = config;

  if (contact?.phone) {
    const el = document.getElementById('footer-phone');
    if (el) el.textContent = contact.phone;
  }

  if (contact?.instagram) {
    const el = document.getElementById('footer-instagram');
    if (el) {
      el.href = contact.instagram;
      el.target = '_blank';
      el.rel = 'noopener';
    }
  }

  if (footer) {
    const el = document.getElementById('footer-copyright');
    if (el) el.textContent = footer;
  }
}

/**
 * Actualiza el mapa con las coordenadas configuradas
 */
function updateArrivalMap(config) {
  const map = document.getElementById('arrival-map');
  const mapLink = document.getElementById('arrival-map-link');
  const location = config.location;

  if (!map || !mapLink || !location) {
    console.error('❌ No se encontró el mapa o su configuración');
    return;
  }

  const { latitude, longitude, zoom } = location;
  if (
    typeof latitude !== 'number' ||
    typeof longitude !== 'number' ||
    !Number.isInteger(zoom) ||
    latitude < -85 ||
    latitude > 85 ||
    longitude < -180 ||
    longitude > 180 ||
    zoom < 1 ||
    zoom > 19
  ) {
    console.error('❌ Coordenadas o zoom inválidos en config.json');
    return;
  }

  const scale = 2 ** (16 - zoom);
  const latitudeRadius = 0.005 * scale;
  const longitudeRadius = 0.008 * scale;
  const bounds = [
    longitude - longitudeRadius,
    latitude - latitudeRadius,
    longitude + longitudeRadius,
    latitude + latitudeRadius
  ];

  const embedUrl = new URL('https://www.openstreetmap.org/export/embed.html');
  embedUrl.searchParams.set('bbox', bounds.join(','));
  embedUrl.searchParams.set('layer', 'mapnik');
  embedUrl.searchParams.set('marker', `${latitude},${longitude}`);
  map.src = embedUrl.toString();

  const openMapUrl = new URL('https://www.openstreetmap.org/');
  openMapUrl.searchParams.set('mlat', latitude);
  openMapUrl.searchParams.set('mlon', longitude);
  openMapUrl.hash = `map=${zoom}/${latitude}/${longitude}`;
  mapLink.href = openMapUrl.toString();
}

/**
 * Inicializa Swiper
 */
function initSwiper() {
  if (typeof Swiper === 'undefined') return;
  
  new Swiper('.mySwiper', {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1280: { slidesPerView: 4 }
    }
  });
}

/**
 * Setup mobile menu
 */
function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-button');
  const menu = document.getElementById('mobile-menu');
  const icon = document.getElementById('icon-menu');

  if (!btn || !menu || !icon) return;

  btn.addEventListener('click', (e) => {
    e.preventDefault();
    menu.classList.toggle('hidden');
    const isHidden = menu.classList.contains('hidden');
    btn.setAttribute('aria-expanded', !isHidden);
    icon.innerHTML = isHidden
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />';
    });
  });

  console.log('✅ Mobile menu listo');
}

