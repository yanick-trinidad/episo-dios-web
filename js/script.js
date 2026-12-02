const castData = [
  {
    id: 'gran-d-yanick',
    character: 'Gran D',
    actor: 'Yanick Trinidad',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'YT',
    photo: 'assets/cast/yanick_trinidad.jpg',
    bio: 'El narrador supremo y Soberano Absoluto que guía la historia desde antes de los tiempos (junto a Beto Mora, Katia, Ernesto del Ángel, Valentina Neri y Rafael Balanzá).'
  },
  {
    id: 'gran-d-valentina',
    character: 'Gran D',
    actor: 'Valentina Neri',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'VN',
    photo: 'assets/cast/valentina_nery.jpg',
    bio: 'Parte del ensamble que da vida a Gran D, el Soberano Absoluto de la puesta en escena.'
  },
  {
    id: 'gran-d-rafael',
    character: 'Gran D',
    actor: 'Rafael Balanzá',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'RB',
    photo: 'assets/cast/rafael_balanza.jpg',
    bio: 'Parte del ensamble que da vida a Gran D, el Soberano Absoluto de la puesta en escena.'
  },
  {
    id: 'gran-d-beto',
    character: 'Gran D',
    actor: 'Beto Mora',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'BM',
    photo: 'assets/cast/beto_mora.jpg',
    bio: 'Parte del ensamble que da vida a Gran D, el Soberano Absoluto de la puesta en escena.'
  },
  {
    id: 'gran-d-ernesto',
    character: 'Gran D',
    actor: 'Ernesto Del Ángel',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'EA',
    photo: 'assets/cast/ernesto_del_angel.jpg',
    bio: 'Parte del ensamble que da vida a Gran D, el Soberano Absoluto de la puesta en escena.'
  },
  {
    id: 'gran-d-katia',
    character: 'Gran D',
    actor: 'Katia',
    category: 'cielo',
    label: 'El Soberano / Cielo',
    initials: 'KT',
    photo: 'assets/cast/katia.jpg',
    bio: 'Parte del ensamble que da vida a Gran D, el Soberano Absoluto de la puesta en escena.'
  },
  {
    id: 'lucifer',
    character: 'Lucifer (Lucy)',
    actor: 'Nory Licona',
    category: 'infierno',
    label: 'Infierno',
    initials: 'NL',
    photo: 'assets/cast/nory_licona.jpg',
    bio: 'Comandante de las fuerzas oscuras que gana las elecciones del inframundo tras robar el libro sagrado para intentar sabotear las profecías.'
  },
  {
    id: 'satanas',
    character: 'Satanás',
    actor: 'Juan Gómez',
    category: 'infierno',
    label: 'Infierno',
    initials: 'JG',
    photo: 'assets/cast/juan_gomez.jpg',
    bio: 'Antiguo líder del inframundo desplazado por Lucifer. Aunque debe trabajar bajo sus órdenes, mantiene una inesperada tregua con Migy.'
  },
  {
    id: 'miguel',
    character: 'Miguel A. (Migy)',
    actor: 'Mar Lahmar',
    category: 'cielo',
    label: 'Cielo',
    initials: 'ML',
    photo: 'assets/cast/mar_lahmar.jpg',
    bio: 'Guerrera celestial cuya fuerza es el Amor. Es secuestrada por Altivo y Olga al inicio de la historia para frenar las misiones en la Tierra.'
  },
  {
    id: 'gabriel',
    character: 'Gabriel A.',
    actor: 'Lucas Montiel',
    category: 'cielo',
    label: 'Cielo',
    initials: 'LM',
    photo: 'assets/cast/lucas_montiel.jpg',
    bio: 'Mensajero celestial encargado de anunciar las buenas nuevas a Zacarías y a María mientras esquiva los engaños de Lucifer.'
  },
  {
    id: 'lulu',
    character: 'Lulú (Lujuria)',
    actor: 'Tere Martínez',
    category: 'infierno',
    label: 'Infierno',
    initials: 'TM',
    photo: 'assets/cast/tere_martinez.jpg',
    bio: 'Demonio de la lujuria con acento francés. Intenta tentar a Zacarías y frustrar su reconciliación con Isabel.'
  },
  {
    id: 'amador',
    character: 'Amador',
    actor: 'Zack Emmanuel',
    category: 'cielo',
    label: 'Cielo',
    initials: 'ZE',
    photo: 'assets/cast/zack_emmanuel.jpg',
    bio: 'Ángel del amor y la generosidad que ayuda a restaurar la armonía entre Zacarías e Isabel frente a los obstáculos de Lulú.'
  },
  {
    id: 'olga',
    character: 'Olga (Holgazana)',
    actor: 'Vanessa Cortéz',
    category: 'infierno',
    label: 'Infierno',
    initials: 'VC',
    photo: 'assets/cast/vanessa_cortez.jpg',
    bio: 'Demonio de la pereza que participa en el rapto de Migy y más tarde intenta sembrar dudas en José sobre María.'
  },
  {
    id: 'veloz',
    character: 'Veloz',
    actor: 'Betito Martínez',
    category: 'cielo',
    label: 'Cielo',
    initials: 'BM',
    photo: 'assets/cast/betito_martinez.jpg',
    bio: 'Ángel rápido como la luz que coordina las misiones de rescate y detiene las calumnias de Olga.'
  },
  {
    id: 'alegria',
    character: 'Alegría',
    actor: 'Itzamara Del Ángel',
    category: 'cielo',
    label: 'Cielo',
    initials: 'IA',
    photo: 'assets/cast/itzamara_del_angel.jpg',
    bio: 'Ángel optimista que acompaña a María en Nazaret y pone en su lugar a Altivo cuando intenta sabotear el regreso a casa.'
  },
  {
    id: 'altivo',
    character: 'Altivo',
    actor: 'Daniel Sánchez',
    category: 'infierno',
    label: 'Infierno',
    initials: 'DS',
    photo: 'assets/cast/daniel_sanchez.jpg',
    bio: 'Demonio de la soberbia y el orgullo, encargado de vigilar a Migy y de intentar entrometerse en casa de Zacarías e Isabel.'
  },
  {
    id: 'maria',
    character: 'María',
    actor: 'Miriam Coronado',
    category: 'tierra',
    label: 'En la Tierra',
    initials: 'MC',
    photo: 'assets/cast/miriam_coronado.jpg',
    bio: 'Prometida de José. Recibe con fe incondicional el anuncio del Arcángel Gabriel y viaja a cuidar a su prima Isabel.'
  },
  {
    id: 'jose',
    character: 'José',
    actor: 'Moy Lemus',
    category: 'tierra',
    label: 'En la Tierra',
    initials: 'ML',
    photo: 'assets/cast/moy_lemus.jpg',
    bio: 'Carpintero y futuro arquitecto enamorado de María, quien deberá superar las dudas sembradas por el inframundo.'
  },
  {
    id: 'isabel',
    character: 'Isabel',
    actor: 'Dana Muñoz',
    category: 'tierra',
    label: 'En la Tierra',
    initials: 'DM',
    photo: 'assets/cast/dana_munoz.jpg',
    bio: 'Esposa de Zacarías y prima de María, bendecida con el milagro de ser madre de Juan.'
  },
  {
    id: 'zacarias',
    character: 'Zacarías',
    actor: 'Iván Brondo',
    category: 'tierra',
    label: 'En la Tierra',
    initials: 'IB',
    photo: 'assets/cast/ivan_brondo.jpg',
    bio: 'Sacerdote que queda mudo temporalmente al dudar del anuncio de Gabriel hasta el nacimiento de su hijo Juan.'
  },
  {
    id: 'produccion',
    character: 'Dirección, Música y Técnica',
    actor: 'Dana Muñoz · Joseph Licona · Materia Gris',
    category: 'equipo',
    label: 'Equipo',
    initials: 'SS',
    photo: '',
    bio: 'Dirección General y libreto original de Dana Carolina Muñoz, con Joseph Licona como pianista invitado y Materia Gris en iluminación y sonido.'
  }
];

const scheduleData = {
  '2026-12-04': {
    dayLabel: 'Viernes 4 de diciembre de 2026',
    status: 'Función de estreno',
    time: '7:00 PM',
    venue: 'Galería Áurea, Escuela de Artes "Dr. Obed Zamora" (Enríquez #1 Centro)',
    price: 'Cooperación $150 MXN · Inf. 783 104 3876'
  },
  '2026-12-05': {
    dayLabel: 'Sábado 5 de diciembre de 2026',
    status: 'Segunda función',
    time: '7:00 PM',
    venue: 'Galería Áurea, Escuela de Artes "Dr. Obed Zamora" (Enríquez #1 Centro)',
    price: 'Cooperación $150 MXN · Inf. 783 104 3876'
  },
  '2026-12-06': {
    dayLabel: 'Domingo 6 de diciembre de 2026',
    status: 'Función de cierre',
    time: '7:00 PM',
    venue: 'Galería Áurea, Escuela de Artes "Dr. Obed Zamora" (Enríquez #1 Centro)',
    price: 'Cooperación $150 MXN · Inf. 783 104 3876'
  }
};

const locationsData = [
  {
    id: 'escuela',
    badge: 'Sede de la obra y taquilla',
    name: 'Escuela de Artes "Dr. Obed Zamora"',
    address: 'Enríquez #1, Centro, 92800 Túxpam de Rodríguez Cano, Ver. (una cuadra antes del Puente Tenechaco)',
    geocodeQuery: 'Enriquez 1, Centro, Tuxpan, Veracruz, Mexico',
    fallbackLatLng: [20.9558, -97.4072],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Escuela+de+Artes+Dr.+Obed+Zamora+Tuxpan&query_place_id=ChIJM4zdG-OL2YURw0M-OyvdEkM'
  },
  {
    id: 'cafecin',
    badge: 'Punto de venta 1',
    name: 'Café "El Cafecín"',
    address: 'Juárez #99, Loc A, Centro, 92800 Túxpam de Rodríguez Cano, Ver.',
    geocodeQuery: 'Benito Juarez 99, Centro, Tuxpan, Veracruz, Mexico',
    fallbackLatLng: [20.9548, -97.4060],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=El+Cafesin+Juarez+99+Tuxpan&query_place_id=ChIJU635zBiL2YURtOJeWOu6yI0'
  },
  {
    id: 'rosapastel',
    badge: 'Punto de venta 2',
    name: 'Cafetería "Rosa Pastel"',
    address: 'Av. Benito Juárez #853, Centro (Parque Reforma), 92800 Túxpam de Rodríguez Cano, Ver.',
    geocodeQuery: 'Parque Reforma, Benito Juarez 853, Centro, Tuxpan, Veracruz, Mexico',
    fallbackLatLng: [20.9539, -97.4048],
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rosa+Pastel+Parque+Reforma+Tuxpan&query_place_id=ChIJtdbTRwCL2YURpbtGln_X8ys'
  }
];

const castGrid = document.getElementById('castGrid');
const scheduleCard = document.getElementById('scheduleCard');
const castModal = document.getElementById('castModal');
const reserveModal = document.getElementById('reserveModal');
const locationsList = document.getElementById('locationsList');

let mapInstance = null;
const markersById = {};

function renderCast(filter) {
  const items = filter === 'todos' ? castData : castData.filter((c) => c.category === filter);
  castGrid.innerHTML = items.map((person) => {
    const avatar = person.photo
      ? `<img src="${person.photo}" alt="${person.actor}" class="gold-ring h-20 w-20 rounded-full object-cover" />`
      : `<div class="gold-ring flex h-20 w-20 items-center justify-center rounded-full bg-[#173a25] font-display text-xl font-bold text-[#f6dc9b]">${person.initials}</div>`;
    return `
      <button type="button" data-cast-id="${person.id}" class="cast-card stage-card flex flex-col items-center rounded-2xl p-5 text-center">
        ${avatar}
        <span class="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#9e0b22]">${person.label}</span>
        <h3 class="font-display mt-1 text-xl font-bold text-[#261c15]">${person.character}</h3>
        <p class="mt-1 text-sm font-medium text-[#4a392e]">${person.actor}</p>
        <span class="mt-3 text-xs font-semibold text-[#173a25]">Ver detalle →</span>
      </button>
    `;
  }).join('');
}

function renderSchedule(dateKey) {
  const info = scheduleData[dateKey];
  if (!info) return;
  scheduleCard.innerHTML = `
    <div class="flex flex-col justify-between gap-6 md:flex-row md:items-center">
      <div>
        <span class="inline-block rounded-full bg-[#173a25] px-3 py-1 text-xs font-semibold text-[#f6dc9b]">${info.status}</span>
        <h3 class="font-display mt-3 text-2xl font-bold text-[#9e0b22]">${info.dayLabel}</h3>
        <p class="mt-2 text-sm text-[#4a392e]"><strong class="text-[#261c15]">Sede:</strong> ${info.venue}</p>
        <div class="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#4a392e]">
          <span><strong class="text-[#173a25]">Horario:</strong> ${info.time}</span>
          <span><strong class="text-[#9e0b22]">Entrada:</strong> ${info.price}</span>
        </div>
      </div>
      <div class="shrink-0">
        <button type="button" id="openReserveFromCard" class="w-full rounded-xl bg-[#9e0b22] px-6 py-3 text-sm font-semibold text-[#fbf3e4] transition hover:bg-[#740617] md:w-auto">
          Apartar para esta fecha
        </button>
      </div>
    </div>
  `;
  document.getElementById('openReserveFromCard').addEventListener('click', () => {
    openReserveModal(info.dayLabel);
  });
}

function renderLocations() {
  locationsList.innerHTML = locationsData.map((loc) => `
    <div class="rounded-xl border border-[#c99738]/60 bg-[#fffbf4] p-4 shadow-sm">
      <span class="inline-block rounded-full bg-[#173a25] px-2.5 py-0.5 text-[11px] font-semibold text-[#f6dc9b]">${loc.badge}</span>
      <h3 class="font-display mt-2 text-lg font-bold text-[#9e0b22]">${loc.name}</h3>
      <p class="mt-1 text-xs leading-relaxed text-[#4a392e]">${loc.address}</p>
      <div class="mt-3 flex flex-wrap gap-2">
        <button type="button" data-focus-loc="${loc.id}" class="rounded-lg bg-[#173a25] px-3 py-1.5 text-xs font-semibold text-[#fbf3e4] transition hover:bg-[#1f4e32]">
          Ubicar en mapa
        </button>
        <a href="${loc.mapsUrl}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-[#9e0b22] px-3 py-1.5 text-xs font-semibold text-[#9e0b22] transition hover:bg-[#9e0b22] hover:text-[#fbf3e4]">
          Abrir en Google Maps ↗
        </a>
      </div>
    </div>
  `).join('');

  locationsList.querySelectorAll('[data-focus-loc]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const marker = markersById[btn.dataset.focusLoc];
      if (marker && mapInstance) {
        mapInstance.setView(marker.getLatLng(), 17, { animate: true });
        marker.openPopup();
      }
    });
  });
}

async function geocodeAddress(query, fallback) {
  try {
    const url = `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?SingleLine=${encodeURIComponent(query)}&maxLocations=1&f=json`;
    const resp = await fetch(url);
    if (!resp.ok) return fallback;
    const data = await resp.json();
    if (data.candidates && data.candidates.length > 0) {
      const loc = data.candidates[0].location;
      return [loc.y, loc.x];
    }
  } catch (e) {
    // Fallback silencioso a coordenadas de Tuxpan Centro
  }
  return fallback;
}

async function initMap() {
  if (typeof L === 'undefined') return;
  mapInstance = L.map('locationsMap').setView([20.955, -97.4067], 15);
  L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri'
  }).addTo(mapInstance);

  const bounds = [];
  for (const loc of locationsData) {
    const coords = await geocodeAddress(loc.geocodeQuery, loc.fallbackLatLng);
    bounds.push(coords);
    const marker = L.marker(coords).addTo(mapInstance);
    marker.bindPopup(`
      <div style="font-family: Inter, sans-serif; min-width: 180px;">
        <strong style="color:#9e0b22;">${loc.name}</strong><br/>
        <span style="font-size:12px;color:#333;">${loc.address}</span><br/>
        <a href="${loc.mapsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:600;color:#173a25;">Abrir en Google Maps ↗</a>
      </div>
    `);
    markersById[loc.id] = marker;
  }
  if (bounds.length > 0) {
    mapInstance.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
  }
  if (markersById.escuela) {
    markersById.escuela.openPopup();
  }
}

function openCastModal(id) {
  const person = castData.find((c) => c.id === id);
  if (!person) return;
  const modalImg = document.getElementById('castModalImg');
  if (person.photo) {
    modalImg.src = person.photo;
    modalImg.alt = person.actor;
    modalImg.classList.remove('hidden');
  } else {
    modalImg.classList.add('hidden');
  }
  document.getElementById('castModalRoleBadge').textContent = person.label;
  document.getElementById('castModalTitle').textContent = person.character;
  document.getElementById('castModalActor').textContent = person.actor;
  document.getElementById('castModalBio').textContent = person.bio;
  castModal.classList.remove('hidden');
  castModal.classList.add('flex');
}

function closeCastModalFn() {
  castModal.classList.add('hidden');
  castModal.classList.remove('flex');
}

function openReserveModal(preselectDate) {
  const select = document.getElementById('resDate');
  if (preselectDate) {
    const match = Array.from(select.options).find((o) => preselectDate.includes(o.value.split(' ')[1]));
    if (match) select.value = match.value;
  }
  document.getElementById('reserveResult').classList.add('hidden');
  reserveModal.classList.remove('hidden');
  reserveModal.classList.add('flex');
}

function closeReserveModalFn() {
  reserveModal.classList.add('hidden');
  reserveModal.classList.remove('flex');
}

// Eventos de filtros y pestañas
document.querySelectorAll('.cast-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cast-filter-btn').forEach((b) => {
      b.className = 'cast-filter-btn rounded-full border border-[#c99738] bg-[#fffbf4] px-4 py-1.5 text-xs font-semibold text-[#4a392e] transition hover:border-[#9e0b22]';
    });
    btn.className = 'cast-filter-btn rounded-full bg-[#9e0b22] px-4 py-1.5 text-xs font-semibold text-[#fbf3e4] transition';
    renderCast(btn.dataset.filter);
  });
});

castGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-cast-id]');
  if (card) openCastModal(card.dataset.castId);
});

document.querySelectorAll('.date-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.date-tab-btn').forEach((b) => {
      b.className = 'date-tab-btn rounded-xl border border-[#c99738] bg-[#fffbf4] px-5 py-2.5 text-sm font-semibold text-[#4a392e] transition hover:border-[#173a25]';
    });
    btn.className = 'date-tab-btn rounded-xl bg-[#173a25] px-5 py-2.5 text-sm font-semibold text-[#f6dc9b] transition';
    renderSchedule(btn.dataset.date);
  });
});

document.getElementById('fitAllPinsBtn').addEventListener('click', () => {
  if (!mapInstance) return;
  const pts = Object.values(markersById).map((m) => m.getLatLng());
  if (pts.length > 0) mapInstance.fitBounds(pts, { padding: [36, 36], maxZoom: 16 });
});

document.getElementById('toggleDirectorNote').addEventListener('click', () => {
  const box = document.getElementById('directorNoteBox');
  const chev = document.getElementById('noteChevron');
  box.classList.toggle('hidden');
  chev.classList.toggle('rotate-180');
});

document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('hidden');
});

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('hidden');
  });
});

document.getElementById('navReserveBtn').addEventListener('click', () => openReserveModal());
document.getElementById('mobileReserveBtn').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.add('hidden');
  openReserveModal();
});

document.getElementById('closeCastModal').addEventListener('click', closeCastModalFn);
castModal.addEventListener('click', (e) => {
  if (e.target === castModal) closeCastModalFn();
});

document.getElementById('closeReserveModal').addEventListener('click', closeReserveModalFn);
reserveModal.addEventListener('click', (e) => {
  if (e.target === reserveModal) closeReserveModalFn();
});

document.getElementById('reserveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('resName').value.trim();
  const date = document.getElementById('resDate').value;
  const seats = Number(document.getElementById('resSeats').value || 1);
  const total = seats * 150;
  const resBox = document.getElementById('reserveResult');
  resBox.innerHTML = `<strong>¡Listo, ${name}!</strong> Pase de prueba para <strong>${seats}</strong> boleto(s) el <strong>${date}</strong> (Total: <strong>$${total} MXN</strong>).`;
  resBox.classList.remove('hidden');
});

// Inicialización
renderCast('todos');
renderSchedule('2026-12-04');
renderLocations();
initMap();
