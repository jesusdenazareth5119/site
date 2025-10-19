const translations = {
  es: {
    'nav.events': 'Eventos',
    'nav.gallery': 'Galería',
    'nav.info': 'Información',
    'hero.title': 'Iglesia Jesús de Nazareth',
    'hero.subtitle': 'Una iglesia pentecostal en Omaha, Nebraska. ¡Todos son bienvenidos!',
    'hero.ctaEvents': 'Ver eventos',
    'hero.ctaDirections': 'Cómo llegar',
    'calendar.title': 'Calendario de Servicios',
    'calendar.prevMonth': 'Mes anterior',
    'calendar.nextMonth': 'Mes siguiente',
    'calendar.services': 'Servicios regulares',
    'calendar.special': 'Eventos especiales',
    'events.title': 'Próximos eventos',
    'events.empty': 'No hay eventos próximamente. Vuelve pronto.',
    'gallery.title': 'Galería',
    'hero.next': 'Próximo evento',
    'hero.learnMore': 'Más detalles',
    'info.title': 'Información y ubicación',
    'info.addressLabel': 'Dirección:',
    'info.ctaDirections': 'Obtener direcciones',
    'info.about': 'Somos una iglesia pentecostal centrada en Jesús. Te invitamos a adorar con nosotros y a ser parte de nuestra comunidad.',
    'footer.rights': '© {year} Iglesia Jesús de Nazareth. Todos los derechos reservados.'
  },
  en: {
    'nav.events': 'Events',
    'nav.gallery': 'Gallery',
    'nav.info': 'Info',
    'hero.title': 'Iglesia Jesús de Nazareth',
    'hero.subtitle': 'A Pentecostal church in Omaha, Nebraska. Everyone is welcome!',
    'hero.ctaEvents': 'See events',
    'hero.ctaDirections': 'Get directions',
    'calendar.title': 'Service Calendar',
    'calendar.prevMonth': 'Previous month',
    'calendar.nextMonth': 'Next month',
    'calendar.services': 'Regular services',
    'calendar.special': 'Special events',
    'events.title': 'Upcoming Events',
    'events.empty': 'No upcoming events. Check back soon.',
    'gallery.title': 'Gallery',
    'hero.next': 'Next event',
    'hero.learnMore': 'Learn more',
    'info.title': 'Info & Location',
    'info.addressLabel': 'Address:',
    'info.ctaDirections': 'Get directions',
    'info.about': 'We are a Pentecostal church centered on Jesus. We invite you to worship with us and be part of our community.',
    'footer.rights': '© {year} Iglesia Jesús de Nazareth. All rights reserved.'
  }
};

// Hero slides (background image + content); uses i18n dynamically
const heroSlides = [
  // Anniversary celebration slide
  {
    kind: 'anniversary',
    image: null
  },
  // Welcome slide second
  {
    kind: 'welcome',
    image: './assets/beach.jpg',
    title: {
      es: 'Bienvenido a Iglesia Jesús de Nazareth',
      en: 'Welcome to Iglesia Jesús de Nazareth'
    },
    subtitle: {
      es: 'Adoración vibrante, predicación centrada en Jesús y comunidad que ora y sirve. ¡Nos encantaría conocerte este fin de semana!',
      en: 'Vibrant worship, Christ-centered preaching, and a praying, serving community. We would love to meet you this weekend!'
    },
    ctas: [
      { href: '#eventos', style: 'primary', label: { es: 'Ver eventos', en: 'See events' } },
      { href: '#info', style: 'secondary', label: { es: 'Planifica tu visita', en: 'Plan your visit' } }
    ]
  }
];

const events = [
  {
    // Opening Anniversary (feature) - Nov 8-9, 2025
    title: { es: '1<sup>er</sup> Aniversario', en: '1<sup>st</sup> Anniversary' },
    startDate: '2025-11-08',
    endDate: '2025-11-09',
    time: { es: 'Sábado 7:00 PM · Domingo 12:00 PM', en: 'Saturday 7:00 PM · Sunday 12:00 PM' },
    location: '5119 S 25th St, Omaha, NE',
    description: {
      es: 'Celebra con nosotros esta victoria y demos gracias a nuestro señor Jesucristo por ser tan bueno con nosotros. Predicador invitado: Tobias Hernandez. Sábado 8 de Noviembre 7:00 PM · Domingo 9 de Noviembre 12:00 PM',
      en: 'Celebrate this victory with us and give thanks to our Lord Jesus Christ for being so good to us. Guest preacher: Tobias Hernandez. Saturday November 8th 7:00 PM · Sunday November 9th 12:00 PM'
    }
  },
  {
    title: { es: 'Servicio de Domingo', en: 'Sunday Service' },
    date: '2025-10-12',
    time: { es: '11:00 AM', en: '11:00 AM' },
    location: 'Auditorio Principal',
    description: { es: 'Únete a nosotros para adorar y escuchar la Palabra.', en: 'Join us for worship and the Word.' }
  },
  {
    title: { es: 'Oración del Miércoles', en: 'Wednesday Prayer' },
    date: '2025-10-15',
    time: { es: '7:00 PM', en: '7:00 PM' },
    location: 'Salón de Reuniones',
    description: { es: 'Tiempo de oración e intercesión por nuestra comunidad.', en: 'A time of prayer and intercession for our community.' }
  }
];

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Biblia abierta', en: 'Open Bible' }
  },
  {
    src: 'https://images.unsplash.com/photo-1521335629791-ce4aec67dd53?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Manos levantadas en adoración', en: 'Hands raised in worship' }
  },
  {
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Gente adorando con música', en: 'People worshipping with music' }
  },
  {
    src: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Congregación reunida', en: 'Gathered congregation' }
  },
  {
    src: 'https://images.unsplash.com/photo-1533787761082-492a5b63e0a0?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Cielo al amanecer', en: 'Dawn sky' }
  },
  {
    src: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1600&auto=format&fit=crop',
    alt: { es: 'Jóvenes sonriendo en la iglesia', en: 'Young people smiling at church' }
  }
];

function getEventStartDate(event) {
  return event.startDate || event.date;
}

function formatDateRangeOrSingle(event, locale) {
  if (event.startDate && event.endDate) {
    // Parse dates as local time to avoid timezone issues
    const startParts = event.startDate.split('-');
    const endParts = event.endDate.split('-');
    const start = new Date(parseInt(startParts[0]), parseInt(startParts[1]) - 1, parseInt(startParts[2]));
    const end = new Date(parseInt(endParts[0]), parseInt(endParts[1]) - 1, parseInt(endParts[2]));
    if (!isNaN(start) && !isNaN(end)) {
      const sameMonth = start.getMonth() === end.getMonth();
      const sameYear = start.getFullYear() === end.getFullYear();
      const optionsStart = { month: 'long', day: 'numeric' };
      const optionsEnd = sameMonth ? { month: 'long', day: 'numeric', year: 'numeric' } : { month: 'long', day: 'numeric', year: 'numeric' };
      const startStr = start.toLocaleDateString(locale, optionsStart);
      const endStr = end.toLocaleDateString(locale, optionsEnd);
      return `${startStr} – ${endStr}`;
    }
  }
  const singleDate = event.date || event.startDate;
  if (singleDate) {
    const parts = singleDate.split('-');
    const single = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
    return isNaN(single) ? singleDate : single.toLocaleDateString(locale, { weekday: 'long', month: 'long', day: 'numeric' });
  }
  return '';
}

function setLanguage(lang) {
  const dict = translations[lang] || translations.es;
  document.documentElement.lang = lang;
  // Update static text
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    let value = dict[key];
    if (!value) return;
    if (key === 'footer.rights') {
      value = value.replace('{year}', new Date().getFullYear());
    }
    el.textContent = value;
  });
  // Update dynamic components
  renderCalendar(lang);
  renderEvents(lang);
  renderGallery(lang);
  renderHeroCarousel(lang);
  // Toggle label
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = lang.toUpperCase();
  // Persist
  localStorage.setItem('lang', lang);
}

function renderEvents(lang) {
  const container = document.getElementById('eventsList');
  if (!container) return;
  container.innerHTML = '';
  if (!events.length) {
    const empty = document.createElement('p');
    const key = container.getAttribute('data-empty-i18n');
    empty.textContent = (translations[lang] && translations[lang][key]) || '';
    container.appendChild(empty);
    return;
  }
  const locale = lang === 'en' ? 'en-US' : 'es-ES';
  // Only show the first event (index 0)
  const firstEvent = events[0];
  if (firstEvent) {
    const card = document.createElement('article');
    card.className = 'card';
    const dateStr = formatDateRangeOrSingle(firstEvent, locale);
    const title = (firstEvent.title && firstEvent.title[lang]) || '';
    const time = (firstEvent.time && firstEvent.time[lang]) || '';
    const desc = (firstEvent.description && firstEvent.description[lang]) || '';
    card.innerHTML = `
      <h3>${title}</h3>
      <div class="meta">${dateStr} · ${time} · ${firstEvent.location || ''}</div>
      <p>${desc}</p>
    `;
    container.appendChild(card);
  }
}

function renderHeroCarousel(lang) {
  const slidesRoot = document.getElementById('heroSlides');
  const indicatorsRoot = document.getElementById('heroIndicators');
  const progressRoot = document.getElementById('heroProgress');
  if (!slidesRoot || !indicatorsRoot) return;

  const locale = lang === 'en' ? 'en-US' : 'es-ES';

  // Build slides
  slidesRoot.innerHTML = '';
  indicatorsRoot.innerHTML = '';

  heroSlides.forEach((slide, idx) => {
    const el = document.createElement('div');
    el.className = 'slide';
    if (slide.image) {
      el.style.backgroundImage = `url(${slide.image})`;
    }
    
    if (slide.kind === 'anniversary') {
      // Anniversary celebration slide with special layout
      el.classList.add('anniversary-slide-container');
      el.innerHTML = `
        <div class="anniversary-slide">
          <div class="confetti-container" id="confetti-${idx}"></div>
          
          <div class="anniversary-content">
            <div class="content-row">
              <div class="text-content">
                <div class="anniversary-badge">CELEBRACIÓN ESPECIAL</div>
                <h1 class="main-title">1<sup>er</sup><br>Aniversario</h1>
                <h2 class="subtitle">Iglesia Jesús de Nazareth</h2>
                
                <div class="date-info">
                  <strong>Sábado 8 de Noviembre</strong> - 7:00 PM
                </div>
                <div class="date-info">
                  <strong>Domingo 9 de Noviembre</strong> - 12:00 PM
                </div>
                
                <div class="location-info">
                  📍 5119 S 25th St, Omaha, NE
                </div>
                
                <p class="description">
                  Se complace en invitarle a celebrar su primer aniversario. 
                  Celebra con nosotros esta victoria y demos gracias a nuestro 
                  señor Jesucristo por ser tan bueno con nosotros.
                </p>
              </div>
              
              <div class="visual-content">
                <div class="preacher-frame">
                  <img src="./assets/tobias.jpg" alt="Predicador" class="preacher-image" />
                </div>
                
                <div class="preacher-label">
                  <div class="preacher-title">Predicador Invitado</div>
                  <div class="preacher-name">Tobias Hernandez</div>
                </div>
                
                <div class="verse-box">
                  <div class="verse-ref">Isaías 41:13</div>
                  <div class="verse-text">
                    "Porque yo Jehova soy tu Dios, quien te sostiene de tu mano 
                    derecha y te dice: No temas yo te ayudo."
                  </div>
                </div>
                
                <a href="#eventos" class="mobile-details-button">Ver detalles</a>
              </div>
            </div>
          </div>
        </div>
      `;
      
      // Initialize particles and confetti for this slide
      setTimeout(() => {
        initializeAnniversaryEffects(idx);
      }, 100);
    } else {
      // Regular slide content
      let title = '';
      let subtitle = '';
      let ctas = [];
      
      if (slide.kind === 'event') {
        // Use the first event (Aniversario de Apertura) for the hero
        const featuredEvent = events[0];
        if (featuredEvent) {
          title = featuredEvent.title?.[lang] || '';
          const dateStr = formatDateRangeOrSingle(featuredEvent, locale);
          const time = featuredEvent.time?.[lang] || '';
          subtitle = `${dateStr}${time ? ' · ' + time : ''}${featuredEvent.location ? ' · ' + featuredEvent.location : ''}`;
          ctas = [
            { href: '#eventos', style: 'primary', label: { es: 'Más detalles', en: 'Learn more' } }
          ];
        }
      } else {
        title = slide.title?.[lang] || '';
        subtitle = slide.subtitle?.[lang] || '';
        ctas = slide.ctas || [];
      }

      el.innerHTML = `
        <div class="slide-content">
          <h2 class="slide-title">${title}</h2>
          <p class="slide-subtitle">${subtitle}</p>
          <div class="slide-ctas">
            ${ctas.map(c => `<a href="${c.href}" class="btn ${c.style === 'secondary' ? 'btn-secondary' : 'btn-primary'}">${c.label?.[lang] || ''}</a>`).join('')}
          </div>
        </div>
      `;
    }
    
    slidesRoot.appendChild(el);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Slide ${idx+1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    indicatorsRoot.appendChild(dot);
  });

  // Carousel behavior
  let index = 0;
  const DURATION_MS = 10000; // 10s per your request
  function goToSlide(i) {
    index = (i + heroSlides.length) % heroSlides.length;
    slidesRoot.style.transform = `translateX(-${index * 100}%)`;
    [...indicatorsRoot.children].forEach((d, di) => d.setAttribute('aria-current', di === index ? 'true' : 'false'));
    // restart progress bar
    if (progressRoot) {
      const bar = progressRoot.querySelector('.bar');
      if (bar) {
        bar.style.transitionDuration = '0ms';
        bar.style.width = '0%';
        // next frame
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            bar.style.transitionDuration = `${DURATION_MS}ms`;
            bar.style.width = '100%';
          });
        });
      }
    }
  }
  const prev = document.getElementById('carouselPrev');
  const next = document.getElementById('carouselNext');
  if (prev) prev.onclick = () => goToSlide(index - 1);
  if (next) next.onclick = () => goToSlide(index + 1);

  // autoplay
  let timer;
  function startAutoplay() {
    timer = setInterval(() => goToSlide(index + 1), DURATION_MS);
  }
  function stopAutoplay() {
    clearInterval(timer);
  }
  
  slidesRoot.addEventListener('mouseenter', stopAutoplay);
  slidesRoot.addEventListener('mouseleave', startAutoplay);
  
  // Initialize and start autoplay
  goToSlide(0);
  startAutoplay();
}

// Initialize anniversary effects (confetti only)
function initializeAnniversaryEffects(slideIndex) {
  // Confetti animation
  const confettiContainer = document.getElementById(`confetti-${slideIndex}`);
  if (confettiContainer) {
    const colors = ['#7b2cbf', '#9d4edd', '#b86eff', '#FFD700', '#FF6B00', '#FFA500'];
    const confettiCount = 50;
    
    function createPiece() {
      const confetti = document.createElement('div');
      confetti.className = 'confetti-piece';
      
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100;
      const animationDuration = 3 + Math.random() * 3;
      const animationDelay = Math.random() * 2;
      const size = 6 + Math.random() * 8;
      
      confetti.style.left = `${left}%`;
      confetti.style.backgroundColor = color;
      confetti.style.width = `${size}px`;
      confetti.style.height = `${size}px`;
      confetti.style.animationDuration = `${animationDuration}s`;
      confetti.style.animationDelay = `${animationDelay}s`;
      
      confettiContainer.appendChild(confetti);
      
      setTimeout(() => {
        confetti.remove();
        createPiece();
      }, (animationDuration + animationDelay) * 1000);
    }
    
    for (let i = 0; i < confettiCount; i++) {
      setTimeout(() => createPiece(), i * 40);
    }
  }
}

// Calendar functionality
let currentCalendarDate = new Date();

function getLastFridayOfMonth(year, month) {
  const lastDay = new Date(year, month + 1, 0);
  const lastFriday = new Date(lastDay);
  lastFriday.setDate(lastDay.getDate() - ((lastDay.getDay() + 2) % 7));
  return lastFriday;
}

function renderCalendar(lang) {
  const container = document.getElementById('calendarContainer');
  if (!container) return;

  const year = currentCalendarDate.getFullYear();
  const month = currentCalendarDate.getMonth();
  const locale = lang === 'en' ? 'en-US' : 'es-ES';
  const isMobile = window.innerWidth <= 768;
  
  // Get month name
  const monthName = currentCalendarDate.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
  
  // Get first day of month and number of days
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay(); // 0 = Sunday
  
  // Get last Friday of month for Vigilia de Poder
  const lastFriday = getLastFridayOfMonth(year, month);
  
  // Special events
  const specialEvents = [];
  if (year === 2025 && month === 10) { // November 2025
    specialEvents.push({ day: 8, type: 'anniversary', text: { es: 'Aniversario', en: 'Anniversary' } });
    specialEvents.push({ day: 9, type: 'anniversary', text: { es: 'Aniversario', en: 'Anniversary' } });
  }
  
  // Add last Friday event
  if (lastFriday.getMonth() === month) {
    specialEvents.push({ day: lastFriday.getDate(), type: 'vigilia', text: { es: 'Vigilia de Poder', en: 'Power Vigil' } });
  }
  
  // Regular services
  const regularServices = [
    { day: 1, service: { es: 'Oración 6PM', en: 'Prayer 6PM' } }, // Monday
    { day: 2, service: { es: 'Servicio 7PM', en: 'Service 7PM' } }, // Tuesday
    { day: 6, service: { es: 'Oración 5AM', en: 'Prayer 5AM' } }, // Saturday
    { day: 0, service: { es: 'Servicio 12PM', en: 'Service 12PM' } } // Sunday
  ];
  
  container.innerHTML = `
    <div class="calendar-header">
      <button class="calendar-nav" id="calendarPrev" aria-label="${translations[lang]['calendar.prevMonth']}">‹</button>
      <h3 class="calendar-month">${monthName}</h3>
      <button class="calendar-nav" id="calendarNext" aria-label="${translations[lang]['calendar.nextMonth']}">›</button>
    </div>
    <div class="calendar-grid">
      <div class="calendar-day-header">${lang === 'en' ? 'Sun' : 'Dom'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Mon' : 'Lun'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Tue' : 'Mar'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Wed' : 'Mié'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Thu' : 'Jue'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Fri' : 'Vie'}</div>
      <div class="calendar-day-header">${lang === 'en' ? 'Sat' : 'Sáb'}</div>
      ${Array.from({ length: startDay }, (_, i) => `<div class="calendar-day empty"></div>`).join('')}
      ${Array.from({ length: daysInMonth }, (_, i) => {
        const day = i + 1;
        const date = new Date(year, month, day);
        const dayOfWeek = date.getDay();
        
        // Check for regular services
        const regularService = regularServices.find(s => s.day === dayOfWeek);
        const specialEvent = specialEvents.find(e => e.day === day);
        
        let classes = 'calendar-day';
        let content = `<div class="day-number">${day}</div>`;
        
        if (regularService) {
          classes += ' has-service';
          let serviceText = regularService.service[lang];
          if (isMobile) {
            // Shorten text for mobile
            serviceText = serviceText
              .replace('Oración', 'Or.')
              .replace('Servicio', 'Serv.')
              .replace('PM', 'P')
              .replace('AM', 'A')
              .replace('Prayer', 'Pr.')
              .replace('Service', 'Sv.');
          }
          content += `<div class="service-text">${serviceText}</div>`;
        }
        
        if (specialEvent) {
          classes += ` has-${specialEvent.type}`;
          let eventText = specialEvent.text[lang];
          if (isMobile) {
            // Shorten text for mobile
            eventText = eventText
              .replace('Aniversario', 'Aniv.')
              .replace('Vigilia de Poder', 'Vigilia')
              .replace('Anniversary', 'Anniv.')
              .replace('Power Vigil', 'Vigil');
          }
          content += `<div class="event-text">${eventText}</div>`;
        }
        
        return `<div class="${classes}">${content}</div>`;
      }).join('')}
    </div>
    <div class="calendar-legend">
      <div class="legend-item">
        <span class="legend-dot service"></span>
        <span>${translations[lang]['calendar.services']}</span>
      </div>
      <div class="legend-item">
        <span class="legend-dot special"></span>
        <span>${translations[lang]['calendar.special']}</span>
      </div>
    </div>
  `;
  
  // Add navigation event listeners
  document.getElementById('calendarPrev')?.addEventListener('click', () => {
    currentCalendarDate.setMonth(month - 1);
    renderCalendar(lang);
  });
  
  document.getElementById('calendarNext')?.addEventListener('click', () => {
    currentCalendarDate.setMonth(month + 1);
    renderCalendar(lang);
  });
}

function renderHeroEvent(lang) {
  const mount = document.getElementById('heroEvent');
  if (!mount) return;
  const locale = lang === 'en' ? 'en-US' : 'es-ES';
  const now = new Date();
  const upcoming = [...events]
    .map(e => ({ e, d: new Date(getEventStartDate(e)) }))
    .filter(({ d }) => !isNaN(d) && d.getTime() >= now.getTime() - 24*60*60*1000)
    .sort((a,b) => a.d - b.d)[0]?.e || events[0];
  if (!upcoming) { mount.innerHTML = ''; return; }
  const label = translations[lang]['hero.next'];
  const title = upcoming.title?.[lang] || '';
  const dateStr = formatDateRangeOrSingle(upcoming, locale);
  const time = upcoming.time?.[lang] || '';
  const desc = upcoming.description?.[lang] || '';
  mount.innerHTML = `
    <div class="label">${label}</div>
    <div class="title">${title}</div>
    <div class="meta">${dateStr}${time ? ' · ' + time : ''}${upcoming.location ? ' · ' + upcoming.location : ''}</div>
    <p class="desc">${desc}</p>
    <div class="hero-ctas" style="margin-top:10px">
      <a href="#eventos" class="btn btn-secondary">${translations[lang]['hero.learnMore']}</a>
    </div>
  `;
}

function renderGallery(lang) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  grid.innerHTML = '';
  gallery.forEach(img => {
    const el = document.createElement('img');
    el.src = img.src;
    el.alt = (img.alt && img.alt[lang]) || '';
    grid.appendChild(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('lang');
  const initial = saved === 'en' ? 'en' : 'es';
  setLanguage(initial);
  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = document.documentElement.lang === 'es' ? 'en' : 'es';
      setLanguage(next);
    });
  }
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
});


