const points = [
  {
    id: 'cassimiro-facesp',
    name: 'Ecoponto Cassimiro Circular — FACESP',
    address: 'Rua Matias de Albuquerque, 123 — Gercino Coelho — CEP 56306-220',
    lat: -9.390237,
    lng: -40.511263,
    categories: ['electronics', 'mobile'],
    accepts: 'Cabos e carregadores, periféricos e pequenos equipamentos eletrônicos.',
    hours: 'Atendimento conforme organização da escola',
    status: 'Projeto escolar — confirme antes da entrega',
    verification: 'Projeto escolar em implantação no endereço atual da escola',
    confidence: 'project',
    precision: 'building',
    featured: true,
    source: 'FACESP — página oficial de contatos',
    sourceUrl: 'https://facespe.edu.br/contatos/',
    routeQuery: 'FACESP Faculdade de Educação Superior de Pernambuco, Rua Matias de Albuquerque 123, Gercino Coelho, Petrolina PE 56306-220',
    note: 'Este é o ecoponto do TCF. A entrega será liberada conforme a organização da escola.'
  },
  {
    id: 'josepha',
    name: 'Parque Municipal Josepha Coelho',
    address: 'Acesso pela Rua Adelina Santana — Maria Auxiliadora',
    lat: -9.3857722,
    lng: -40.4993842,
    categories: ['electronics', 'mobile', 'batteries', 'lamps'],
    accepts: 'Eletroeletrônicos, celulares, pilhas, baterias, lâmpadas e vidro.',
    hours: 'Todos os dias, 5h às 22h',
    status: 'Ponto público fixo — coletor dentro do parque',
    verification: 'Ponto fixo reafirmado pela Prefeitura em outubro de 2025',
    confidence: 'recent',
    precision: 'entrance',
    source: 'Prefeitura de Petrolina — ponto público fixo',
    sourceUrl: 'https://edenevaldoalves.com.br/petrolina-pe-confira-os-pontos-para-descarte-correto-de-aparelhos-celulares-e-lixo-eletronico/',
    routeQuery: 'Portão principal do Parque Municipal Josepha Coelho, Petrolina PE',
    note: 'O coletor fica logo na entrada do parque. A publicação de 2025 informa o lado esquerdo do portão principal.'
  },
  {
    id: 'correios-centro',
    name: 'Correios — AC Petrolina',
    address: 'Praça Dom Malan, 63 — Centro — CEP 56302-970',
    lat: -9.398941,
    lng: -40.5016829,
    categories: ['electronics', 'mobile'],
    accepts: 'Celulares, notebooks, tablets, fones, cabos e pequenos eletroeletrônicos em caixa aberta, até 30 kg.',
    hours: 'Segunda a sexta, 8h às 17h; confirme em feriados',
    status: 'Serviço nacional dos Correios — disponível desde outubro de 2026',
    verification: 'Serviço oficial dos Correios e endereço da agência conferido',
    confidence: 'verified',
    precision: 'building',
    source: 'Correios — Sala de Imprensa',
    sourceUrl: 'https://saladeimprensa.correios.com.br/arquivos/14573',
    routeQuery: 'Agência dos Correios AC Petrolina, Praça Dom Malan 63, Centro, Petrolina PE 56302-970',
    note: 'Não recebe pilhas, baterias ou lâmpadas.'
  },
  {
    id: 'assai',
    name: 'Assaí Atacadista — Petrolina',
    address: 'Av. Sete de Setembro, s/n — Antônio Cassimiro — CEP 56330-900',
    lat: -9.3798658,
    lng: -40.5139508,
    categories: ['batteries', 'lamps'],
    accepts: 'Pilhas, baterias portáteis e lâmpadas nos coletores específicos da unidade.',
    hours: 'Segunda a sábado, 7h às 22h; domingo, 7h às 20h',
    status: 'Coleta específica da loja',
    verification: 'Serviços sustentáveis informados na página oficial da unidade',
    confidence: 'verified',
    precision: 'building',
    source: 'Assaí Atacadista — unidade Petrolina',
    sourceUrl: 'https://www.assai.com.br/loja/assai-petrolina',
    routeQuery: 'Assaí Atacadista Petrolina, Avenida Sete de Setembro, Antônio Cassimiro, Petrolina PE 56330-900'
  },
  {
    id: 'atacadao',
    name: 'Atacadão — Petrolina',
    address: 'Av. Dr. Ulisses Guimarães, 423 — Jardim Amazonas — CEP 56328-075',
    lat: -9.3842064,
    lng: -40.5269931,
    categories: ['batteries', 'lamps'],
    accepts: 'Pilhas, baterias portáteis, baterias de eletrônicos e lâmpadas conforme identificação do coletor.',
    hours: 'Conforme funcionamento da unidade; confirme antes da visita',
    status: 'Ponto listado em sistema ativo de logística reversa',
    verification: 'Ponto atual no localizador ambiental; loja conferida no site do Atacadão',
    confidence: 'verified',
    precision: 'building',
    source: 'Green Eletron / Ambipar — localizador de PEVs',
    sourceUrl: 'https://sistema.gmclog.com.br/info/green?search_state=PE',
    routeQuery: 'Atacadão Petrolina, Avenida Doutor Ulisses Guimarães 423, Jardim Amazonas, Petrolina PE 56328-075',
    note: 'O localizador ambiental ainda apresenta o número como “s/n”; a página oficial da loja informa o nº 423.'
  },
  {
    id: 'river-shopping',
    name: 'River Shopping — Estação de Resíduos',
    address: 'Av. Monsenhor Ângelo Sampaio, 100 — Centro — CEP 56304-920',
    lat: -9.3944062,
    lng: -40.4926064,
    categories: ['electronics', 'mobile', 'batteries', 'lamps'],
    accepts: 'Eletrônicos, eletroeletrônicos, eletrodomésticos, monitores, computadores, pilhas, baterias e lâmpadas.',
    hours: 'Confirme o horário da Estação de Resíduos pelo telefone (87) 2101-3737',
    status: 'Ponto de coleta de resíduos especiais no estacionamento',
    verification: 'Serviço continua listado na página oficial atual do shopping',
    confidence: 'verified',
    precision: 'building',
    source: 'River Shopping — página oficial de serviços',
    sourceUrl: 'https://www.rivershopping.com.br/o-shopping/servi%C3%A7os/',
    routeQuery: 'River Shopping Petrolina, Avenida Monsenhor Ângelo Sampaio 100, Petrolina PE 56304-920',
    note: 'A lista detalhada de materiais foi divulgada na inauguração da Estação, em 2024. Confirme itens volumosos antes da visita.'
  },
  {
    id: 'facape',
    name: 'FACAPE — Faculdade de Petrolina',
    address: 'Campus Universitário, s/n — Vila Eduardo — CEP 56328-903',
    lat: -9.3960286,
    lng: -40.4795076,
    categories: ['electronics', 'mobile'],
    accepts: 'Celulares, computadores, HDs, placas eletrônicas, teclados, televisores e outros equipamentos informados pelo projeto.',
    hours: 'Confirme o recebimento pelo telefone (87) 3866-3200 antes de ir',
    status: 'Laboratório de recondicionamento dentro do campus',
    verification: 'Campus e marcador conferidos em 17/11/2026; coleta com registro institucional de 2023',
    confidence: 'confirm',
    precision: 'campus',
    source: 'MPPE — relação institucional de PEVs de Petrolina',
    sourceUrl: 'https://portal.mppe.mp.br/w/mppe-e-prefeitura-celebram-inauguracao-de-pontos-de-entrega-voluntaria-para-coleta-de-residuos-solidos',
    routeQuery: 'FACAPE Faculdade de Petrolina, Campus Universitário, Vila Eduardo, Petrolina PE 56328-903',
    note: 'A FACAPE não fica na FACESP nem no centro. O marcador foi conferido no cadastro oficial do endereço e no ponto exato do campus no Google Maps. A confirmação pública mais recente localizada para a coleta é de 2023.'
  }
];

function routeUrl(point) {
  if (point.routeQuery) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(point.routeQuery)}`;
  return `https://www.google.com/maps/dir/?api=1&destination=${point.lat},${point.lng}&travelmode=driving`;
}

function appleMapsUrl(point) {
  const destination = point.routeQuery || `${point.lat},${point.lng}`;
  return `https://maps.apple.com/?q=${encodeURIComponent(point.name)}&daddr=${encodeURIComponent(destination)}`;
}

const categoryLabels = {
  electronics: 'Eletrônicos',
  mobile: 'Celulares e acessórios',
  batteries: 'Pilhas e baterias',
  lamps: 'Lâmpadas'
};

let activeFilter = 'all';
let query = '';
let userPosition = null;
let mapSortMode = 'recommended';
let useDiscardPlan = false;
let nearestPointId = null;
let deferredInstallPrompt = null;

const resultsEl = document.querySelector('#results');
const searchInput = document.querySelector('#searchInput');
const locationMessage = document.querySelector('#locationMessage');
const installButton = document.querySelector('#installButton');
const hasLeaflet = typeof window.L !== 'undefined';
let map = null;
let mapBounds = null;
let userMarker = null;
const markers = new Map();

const planItemCategories = {
  celulares: ['electronics', 'mobile'],
  cabos: ['electronics', 'mobile'],
  perifericos: ['electronics'],
  notebooks: ['electronics', 'mobile'],
  pilhas: ['batteries'],
  baterias: ['batteries'],
  grandes: ['electronics'],
  lampadas: ['lamps']
};

function getMapPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem('cassimiro-meu-descarte-v1') || '{}');
    const selected = Object.entries(saved).filter(([key, quantity]) => planItemCategories[key] && Number(quantity) > 0);
    const categories = [...new Set(selected.flatMap(([key]) => planItemCategories[key]))];
    return {
      total: selected.reduce((sum, [, quantity]) => sum + Number(quantity), 0),
      itemTypes: selected.length,
      categories,
      hasDamagedBattery: Number(saved.baterias) > 0
    };
  } catch {
    return { total: 0, itemTypes: 0, categories: [], hasDamagedBattery: false };
  }
}

const visitorCounter = {
  key: 'cassimiro_circular_erefemac_tcf_2026_v1_9b',
  cachedKey: 'cassimiro-visitor-count-v1',
  baseUrl: 'https://countapi.mileshilliard.com/api/v1'
};

function readLocalValue(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function writeLocalValue(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Navegador sem armazenamento local. */ }
}

function renderVisitorCount(value) {
  const element = document.querySelector('#visitorCount');
  if (!element || !Number.isFinite(value)) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatter = new Intl.NumberFormat('pt-BR');
  const target = Math.max(0, Math.floor(value));
  element.setAttribute('aria-label', `${formatter.format(target)} visualizações do nosso aplicativo`);
  if (reducedMotion || target === 0) {
    element.textContent = formatter.format(target);
    return;
  }
  const duration = 850;
  const startAt = performance.now();
  const startValue = Math.max(0, target - Math.min(target, 48));
  const step = now => {
    const progress = Math.min(1, (now - startAt) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = formatter.format(Math.round(startValue + (target - startValue) * eased));
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

async function updateVisitorCounter() {
  const countElement = document.querySelector('#visitorCount');
  const statusElement = document.querySelector('#visitorStatus');
  if (!countElement || !statusElement) return;

  const isPreview = ['localhost', '127.0.0.1'].includes(location.hostname);
  const cachedCount = Number(readLocalValue(visitorCounter.cachedKey));

  if (isPreview) {
    renderVisitorCount(Number.isFinite(cachedCount) ? cachedCount : 0);
    statusElement.textContent = 'Prévia local • contagem pausada';
    return;
  }

  try {
    // Cada carregamento completo da página representa uma nova visualização.
    const response = await fetch(`${visitorCounter.baseUrl}/hit/${visitorCounter.key}`, { cache: 'no-store' });
    if (!response.ok) throw new Error('Contador indisponível');
    const data = await response.json();
    const value = Number(data.value);
    if (!Number.isFinite(value)) throw new Error('Resposta inválida');
    writeLocalValue(visitorCounter.cachedKey, String(value));
    renderVisitorCount(value);
    statusElement.textContent = 'Visualização registrada agora';
  } catch {
    if (Number.isFinite(cachedCount)) renderVisitorCount(cachedCount);
    else countElement.textContent = '—';
    statusElement.textContent = 'Contagem temporariamente indisponível';
  }
}

if (hasLeaflet) {
  map = L.map('map', { zoomControl: false }).setView([-9.3905, -40.5090], 13);
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  const pinSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 6.5 10 2l2 3.5M10 2l-5.3.2M16.5 7l5 .3-2.5 4.5m2.5-4.5-2.8-4.5M16 17.5 13.5 22l-2-3.5m2 3.5 5.3-.2M7 16H2l2.5-4.5M2 16l2.8 4.5"/></svg>';
  const markerIconFor = point => L.divIcon({
    className: `custom-pin marker-${point.confidence}${point.featured ? ' featured-pin' : ''}`,
    html: pinSvg,
    iconSize: point.featured ? [42, 42] : [36, 36]
  });
  points.forEach(point => {
    const marker = L.marker([point.lat, point.lng], { icon: markerIconFor(point) })
      .addTo(map)
      .bindPopup(`<strong>${point.name}</strong><br>${point.address}<br><small>${point.verification}</small><br><a href="${routeUrl(point)}" target="_blank" rel="noopener">Abrir localização correta</a>`);
    marker.on('click', () => focusCard(point.id));
    markers.set(point.id, marker);
  });
  mapBounds = L.latLngBounds(points.map(point => [point.lat, point.lng]));
  map.fitBounds(mapBounds.pad(0.16), { maxZoom: 14 });
} else {
  document.querySelector('#map').innerHTML = '<div class="map-fallback"><strong>O mapa não pôde ser carregado.</strong><span>A lista de locais continua disponível. Use “Como chegar” para abrir a rota.</span></div>';
}

function normalize(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function distanceKm(a, b) {
  const radius = 6371;
  const toRad = value => value * Math.PI / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * radius * Math.asin(Math.sqrt(h));
}

function filteredPoints() {
  const normalizedQuery = normalize(query);
  const plan = getMapPlan();
  return points
    .filter(point => activeFilter === 'all' || point.categories.includes(activeFilter))
    .filter(point => !useDiscardPlan || !plan.categories.length || plan.categories.some(category => point.categories.includes(category)))
    .filter(point => !normalizedQuery || normalize(`${point.name} ${point.address} ${point.accepts} ${point.status}`).includes(normalizedQuery))
    .map(point => ({
      ...point,
      distance: userPosition ? distanceKm(userPosition, point) : null,
      matchCount: plan.categories.filter(category => point.categories.includes(category)).length,
      requestedCount: plan.categories.length
    }))
    .sort((a, b) => {
      if (mapSortMode === 'name') return a.name.localeCompare(b.name, 'pt-BR');
      if (mapSortMode === 'distance' && userPosition) return a.distance - b.distance;
      if (useDiscardPlan && a.matchCount !== b.matchCount) return b.matchCount - a.matchCount;
      const confidenceRank = { verified: 0, recent: 1, project: 2, confirm: 3 };
      if (confidenceRank[a.confidence] !== confidenceRank[b.confidence]) return confidenceRank[a.confidence] - confidenceRank[b.confidence];
      if (!useDiscardPlan && a.featured !== b.featured) return a.featured ? -1 : 1;
      if (userPosition) return a.distance - b.distance;
      return a.name.localeCompare(b.name, 'pt-BR');
    });
}

function updateMapPlannerButton() {
  const plan = getMapPlan();
  const button = document.querySelector('#useDiscardList');
  const count = document.querySelector('#mapPlanCount');
  if (!button || !count) return;
  count.textContent = String(plan.total);
  button.classList.toggle('active', useDiscardPlan && plan.total > 0);
  button.querySelector('strong').textContent = plan.total ? (useDiscardPlan ? 'Meu descarte aplicado' : 'Usar meu descarte') : 'Monte sua lista primeiro';
}

function updateNearestCard(filtered) {
  const card = document.querySelector('#nearestCard');
  if (!card) return;
  if (!userPosition || !filtered.length) {
    card.hidden = true;
    nearestPointId = null;
    return;
  }
  const nearest = [...filtered].sort((a, b) => a.distance - b.distance)[0];
  nearestPointId = nearest.id;
  document.querySelector('#nearestName').textContent = nearest.name;
  document.querySelector('#nearestDetail').textContent = `${nearest.distance.toFixed(1)} km em linha reta · ${nearest.address}`;
  card.hidden = false;
}

function render() {
  const filtered = filteredPoints();
  const plan = getMapPlan();
  const nearestId = userPosition && filtered.length ? [...filtered].sort((a, b) => a.distance - b.distance)[0].id : null;
  const resultsTitle = document.querySelector('.results-head strong');
  if (resultsTitle) resultsTitle.textContent = `${filtered.length} ${filtered.length === 1 ? 'local encontrado' : 'locais encontrados'}`;
  resultsEl.innerHTML = filtered.length ? filtered.map(point => `
    <article class="result-card${point.featured ? ' school-point' : ''}${point.id === nearestId ? ' nearest-point' : ''}" id="card-${point.id}">
      <div class="result-top">
        <div><h3>${point.name}</h3><p>${point.address}</p></div>
        ${point.distance !== null ? `<span class="distance">${point.distance.toFixed(1)} km</span>` : ''}
      </div>
      ${point.featured ? '<span class="school-badge">Nosso ecoponto</span>' : ''}
      ${point.id === nearestId ? '<span class="nearest-badge"><svg class="icon"><use href="#i-target"></use></svg> Mais próximo</span>' : ''}
      ${useDiscardPlan && point.requestedCount ? `<span class="match-badge"><svg class="icon"><use href="#i-check"></use></svg> Compatível com ${point.matchCount} de ${point.requestedCount} categorias da sua lista</span>` : ''}
      <span class="verification-badge ${point.confidence}">${point.confidence === 'confirm' ? '!' : '✓'} ${point.verification}</span>
      <div class="tags">${point.categories.map(cat => `<span class="tag">${categoryLabels[cat]}</span>`).join('')}</div>
      <p><strong>Recebe:</strong> ${point.accepts}</p>
      <p><strong>Funcionamento:</strong> ${point.hours}</p>
      ${point.note ? `<p class="point-note"><strong>Atenção:</strong> ${point.note}</p>` : ''}
      <div class="card-actions">
        <a href="${routeUrl(point)}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-route"></use></svg>Google Maps</a>
        <a href="${appleMapsUrl(point)}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-route"></use></svg>Mapas no iPhone</a>
        ${hasLeaflet ? `<button type="button" data-point="${point.id}"><svg class="icon"><use href="#i-map"></use></svg>Ver no mapa</button>` : ''}
        <button type="button" data-share-point="${point.id}"><svg class="icon"><use href="#i-share"></use></svg>Compartilhar</button>
        <a href="${point.sourceUrl}" target="_blank" rel="noopener" title="${point.source}">Fonte ↗</a>
      </div>
    </article>
  `).join('') : '<p>Nenhum ponto encontrado para este filtro.</p>';

  if (hasLeaflet) {
    const visibleIds = new Set(filtered.map(point => point.id));
    points.forEach(point => {
      const marker = markers.get(point.id);
      if (visibleIds.has(point.id)) marker.addTo(map);
      else marker.removeFrom(map);
    });
  }

  document.querySelectorAll('[data-point]').forEach(button => button.addEventListener('click', () => showOnMap(button.dataset.point)));
  document.querySelectorAll('[data-share-point]').forEach(button => button.addEventListener('click', () => shareCollectionPoint(button.dataset.sharePoint)));
  const modeLabel = document.querySelector('#mapModeLabel');
  if (modeLabel) {
    if (useDiscardPlan && plan.total) modeLabel.textContent = `${plan.total} itens · pontos compatíveis primeiro`;
    else if (mapSortMode === 'distance' && userPosition) modeLabel.textContent = 'Pontos ordenados pela sua distância';
    else if (mapSortMode === 'name') modeLabel.textContent = 'Pontos em ordem alfabética';
    else modeLabel.textContent = 'Pontos verificados em destaque';
  }
  updateMapPlannerButton();
  updateNearestCard(filtered);
}

async function shareCollectionPoint(id) {
  const point = points.find(item => item.id === id);
  if (!point) return;
  const text = `${point.name}\n${point.address}\nRecebe: ${point.accepts}`;
  const data = { title: point.name, text, url: routeUrl(point) };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(`${text}\nRota: ${data.url}`);
      showToast('Ponto de coleta copiado para compartilhar.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Não foi possível compartilhar este ponto agora.');
  }
}

function showOnMap(id) {
  if (!hasLeaflet) return;
  setRoute('mapa');
  const point = points.find(item => item.id === id);
  if (!point) return;
  map.setView([point.lat, point.lng], 16, { animate: true });
  markers.get(id).openPopup();
}

function focusCard(id) {
  const card = document.querySelector(`#card-${id}`);
  card?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    render();
  });
});

searchInput.addEventListener('input', event => {
  query = event.target.value;
  render();
});

function requestUserLocation() {
  if (!navigator.geolocation) {
    locationMessage.hidden = false;
    locationMessage.textContent = 'Este navegador não oferece acesso à localização.';
    return;
  }
  locationMessage.hidden = false;
  locationMessage.textContent = 'Buscando sua localização…';
  navigator.geolocation.getCurrentPosition(position => {
    userPosition = { lat: position.coords.latitude, lng: position.coords.longitude };
    mapSortMode = 'distance';
    document.querySelector('#mapSort').value = 'distance';
    if (hasLeaflet) {
      if (userMarker) userMarker.remove();
      userMarker = L.circleMarker([userPosition.lat, userPosition.lng], { radius: 9, weight: 3, color: '#fff', fillColor: '#06a7b5', fillOpacity: 1 }).addTo(map).bindPopup('Você está aqui');
      map.setView([userPosition.lat, userPosition.lng], 14);
    }
    render();
    const nearest = filteredPoints()[0];
    locationMessage.textContent = nearest ? `Localização encontrada. O ponto mais próximo está a aproximadamente ${nearest.distance.toFixed(1)} km em linha reta.` : 'Localização encontrada.';
  }, () => {
    locationMessage.textContent = 'Não foi possível acessar sua localização. Verifique a permissão do navegador.';
  }, { enableHighAccuracy: true, timeout: 10000 });
}

document.querySelector('#nearMe').addEventListener('click', requestUserLocation);

document.querySelector('#mapSort')?.addEventListener('change', event => {
  mapSortMode = event.target.value;
  if (mapSortMode === 'distance' && !userPosition) {
    requestUserLocation();
    return;
  }
  render();
});

document.querySelector('#useDiscardList')?.addEventListener('click', () => {
  const plan = getMapPlan();
  if (!plan.total) {
    showToast('Monte sua lista para receber recomendações personalizadas.');
    setRoute('descarte');
    return;
  }
  useDiscardPlan = !useDiscardPlan;
  activeFilter = 'all';
  document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === 'all'));
  render();
  if (plan.hasDamagedBattery && useDiscardPlan) showToast('Atenção: baterias danificadas exigem confirmação especializada antes do transporte.');
});

document.querySelector('#nearestRoute')?.addEventListener('click', () => {
  const point = points.find(item => item.id === nearestPointId);
  if (point) window.open(routeUrl(point), '_blank', 'noopener');
});

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installButton.hidden = false;
  updateHomeInstallCard();
});

async function requestAppInstall() {
  if (!deferredInstallPrompt) {
    showToast('No iPhone, use Compartilhar → Adicionar à Tela de Início. No Android, abra o menu do navegador → Instalar app.');
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installButton.hidden = true;
  updateHomeInstallCard();
}

installButton.addEventListener('click', requestAppInstall);

window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
  updateHomeInstallCard(true);
});

const validRoutes = ['inicio', 'mapa', 'descarte', 'ecoponto', 'aprenda', 'sobre'];
const navLinks = document.querySelectorAll('[data-route]');
const views = document.querySelectorAll('[data-view]');
const toast = document.querySelector('#toast');
let toastTimer = null;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function setRoute(route, updateHash = true) {
  const nextRoute = validRoutes.includes(route) ? route : 'inicio';
  views.forEach(view => {
    const active = view.dataset.view === nextRoute;
    view.hidden = !active;
    view.classList.toggle('active', active);
  });
  navLinks.forEach(link => link.classList.toggle('active', link.dataset.route === nextRoute));
  if (updateHash && location.hash !== `#${nextRoute}`) history.pushState(null, '', `#${nextRoute}`);
  document.querySelector('.app-stage')?.scrollTo({ top: 0, behavior: 'auto' });
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (nextRoute === 'mapa') {
    render();
    if (hasLeaflet) requestAnimationFrame(() => {
      map.invalidateSize();
      if (mapBounds && !userPosition) map.fitBounds(mapBounds.pad(0.16), { maxZoom: 14 });
    });
  }
}

navLinks.forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  setRoute(link.dataset.route);
}));

window.addEventListener('hashchange', () => setRoute(location.hash.slice(1), false));

const themeToggle = document.querySelector('#themeToggle');
const savedTheme = localStorage.getItem('cassimiro-theme');
if (savedTheme === 'dark' || (!savedTheme && matchMedia('(prefers-color-scheme: dark)').matches)) document.body.classList.add('dark');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('cassimiro-theme', document.body.classList.contains('dark') ? 'dark' : 'light');
});

document.querySelector('#shareButton').addEventListener('click', async () => {
  const shareData = { title: 'Cassimiro Circular', text: 'Conheça o projeto de descarte responsável da EREFEM Antônio Cassimiro.', url: location.href.split('#')[0] };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await navigator.clipboard.writeText(shareData.url);
      showToast('Link copiado para a área de transferência.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Não foi possível compartilhar agora.');
  }
});

const cassiLessons = {
  preparar: {
    number: '01',
    eyebrow: 'ANTES DE DESCARTAR',
    title: 'Prepare o aparelho',
    intro: 'Alguns cuidados simples tornam a entrega mais segura e facilitam a triagem.',
    items: [
      'Desligue o aparelho e retire-o da tomada.',
      'Remova chips, cartões de memória e acessórios soltos.',
      'Separe cabos e carregadores para facilitar a triagem.',
      'Não abra, quebre ou retire peças por conta própria.'
    ],
    note: 'Entregue os itens limpos e secos sempre que possível.',
    tip: 'Se o equipamento ainda funciona, consertar ou doar pode ser melhor do que reciclar.'
  },
  dados: {
    number: '02',
    eyebrow: 'PRIVACIDADE',
    title: 'Proteja seus dados',
    intro: 'Antes de entregar celulares, tablets ou computadores, proteja suas informações pessoais.',
    items: [
      'Faça backup de fotos, documentos e contatos.',
      'Saia das contas e desative bloqueios vinculados ao aparelho.',
      'Restaure as configurações de fábrica sempre que for possível.',
      'Retire chips e cartões de memória antes da entrega.'
    ],
    note: 'Se o aparelho não ligar, informe essa condição ao responsável pelo recebimento.',
    tip: 'Apagar arquivos não é o mesmo que restaurar o aparelho. Use a opção de restauração de fábrica.'
  },
  baterias: {
    number: '03',
    eyebrow: 'SEGURANÇA',
    title: 'Pilhas e baterias',
    intro: 'Esses materiais precisam de cuidado porque podem vazar, aquecer ou provocar incêndios.',
    items: [
      'Não perfure, aperte, dobre ou tente desmontar.',
      'Mantenha longe de calor, água e objetos metálicos.',
      'Não coloque baterias estufadas no ecoponto escolar.',
      'Confirme no mapa um ponto que receba esse tipo de material.'
    ],
    note: 'Baterias danificadas exigem orientação especializada antes do transporte.',
    tip: 'O coletor correto protege pessoas, evita incêndios e permite a recuperação dos materiais.'
  },
  ecoponto: {
    number: '04',
    eyebrow: 'NOSSO PROJETO',
    title: 'O que recebemos',
    intro: 'O Cassimiro Circular foi pensado para itens pequenos, comuns na rotina da escola e da comunidade.',
    items: [
      'Cabos, carregadores e pequenos acessórios.',
      'Teclados, mouses e outros periféricos.',
      'Celulares e pequenos equipamentos eletrônicos.',
      'Itens limpos, secos e sem vazamento.'
    ],
    note: 'Pilhas, lâmpadas, baterias danificadas e aparelhos grandes devem seguir para pontos específicos do mapa.',
    tip: 'O ecoponto escolar está em implantação. Confirme a liberação antes de levar qualquer material.'
  },
  reutilizar: {
    number: '05',
    eyebrow: 'VIDA ÚTIL',
    title: 'Reparar ou doar',
    intro: 'Nem todo eletrônico sem uso virou resíduo. Primeiro, descubra se ele pode continuar circulando.',
    items: [
      'Verifique se um reparo seguro pode recuperar o equipamento.',
      'Apague seus dados antes de doar, vender ou repassar.',
      'Doe apenas aparelhos completos e em condições de uso.',
      'Procure a reciclagem quando o reuso não for mais possível.'
    ],
    note: 'Nunca doe um equipamento com bateria danificada, vazamento ou risco de choque.',
    tip: 'Prolongar a vida útil reduz a necessidade de fabricar outro aparelho e evita o descarte precoce.'
  },
  impacto: {
    number: '06',
    eyebrow: 'MEIO AMBIENTE',
    title: 'Por que isso importa',
    intro: 'Eletrônicos misturam materiais valiosos e componentes que exigem tratamento adequado.',
    items: [
      'Metais, plásticos e vidro podem voltar a cadeias produtivas.',
      'O descarte comum dificulta a recuperação desses materiais.',
      'Componentes danificados podem contaminar o ambiente ou causar acidentes.',
      'A coleta correta fortalece a responsabilidade compartilhada.'
    ],
    note: 'Separar corretamente é uma atitude pequena com impacto coletivo.',
    tip: 'Quando a comunidade sabe onde e como descartar, a tecnologia deixa de ser problema e volta a ser recurso.'
  }
};

const lessonTabs = [...document.querySelectorAll('.lesson-tab')];
const lessonKeys = Object.keys(cassiLessons);

function renderLesson(key) {
  const lesson = cassiLessons[key];
  if (!lesson) return;
  const lessonIndex = lessonKeys.indexOf(key);
  document.querySelector('#lessonNumber').textContent = lesson.number;
  document.querySelector('#lessonEyebrow').textContent = lesson.eyebrow;
  document.querySelector('#lessonTitle').textContent = lesson.title;
  document.querySelector('#lessonIntro').textContent = lesson.intro;
  document.querySelector('#lessonChecklist').innerHTML = lesson.items.map(item => `<li><span aria-hidden="true">✓</span><p>${item}</p></li>`).join('');
  document.querySelector('#lessonNote').textContent = lesson.note;
  document.querySelector('#cassiTip').textContent = lesson.tip;
  document.querySelector('#lessonProgress').textContent = `Guia ${lessonIndex + 1} de ${lessonKeys.length}`;
  document.querySelector('#lessonProgressBar').style.width = `${((lessonIndex + 1) / lessonKeys.length) * 100}%`;
  lessonTabs.forEach(tab => {
    const active = tab.dataset.lesson === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}

lessonTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => renderLesson(tab.dataset.lesson));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let targetIndex = index;
    if (event.key === 'ArrowRight') targetIndex = (index + 1) % lessonTabs.length;
    if (event.key === 'ArrowLeft') targetIndex = (index - 1 + lessonTabs.length) % lessonTabs.length;
    if (event.key === 'Home') targetIndex = 0;
    if (event.key === 'End') targetIndex = lessonTabs.length - 1;
    lessonTabs[targetIndex].focus();
    renderLesson(lessonTabs[targetIndex].dataset.lesson);
  });
});

document.querySelector('#startLearning')?.addEventListener('click', () => {
  document.querySelector('#learnTopics')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelectorAll('.cassi-faq-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.cassi-faq-list details').forEach(other => {
      if (other !== detail) other.open = false;
    });
  });
});

const discardGuide = {
  cabos: {
    icon: 'i-cable', status: 'PODE IR AO ECOPONTO ESCOLAR', title: 'Cabos e carregadores',
    text: 'Separe os itens, mantenha-os secos e entregue sem desmontar. Confirme se o ecoponto está recebendo materiais no dia.',
    tags: ['Separar', 'Manter seco', 'Não desmontar'], tone: 'safe'
  },
  celular: {
    icon: 'i-phone', status: 'PODE IR AO ECOPONTO ESCOLAR', title: 'Celular ou tablet',
    text: 'Faça backup, saia das contas, restaure o aparelho e retire chips e cartões. Se não ligar, avise no momento da entrega.',
    tags: ['Fazer backup', 'Apagar dados', 'Retirar chips'], tone: 'safe'
  },
  pilhas: {
    icon: 'i-battery', status: 'PROCURE COLETA ESPECÍFICA', title: 'Pilhas comuns',
    text: 'Mantenha as pilhas secas, sem amassar e longe de objetos metálicos. Use um ponto que confirme o recebimento desse material.',
    tags: ['Não abrir', 'Evitar calor', 'Confirmar o ponto'], tone: 'attention'
  },
  danificada: {
    icon: 'i-alert', status: 'NÃO COLOQUE NO ECOPONTO ESCOLAR', title: 'Bateria estufada ou danificada',
    text: 'Não perfure, aperte, carregue ou exponha ao calor. Afaste de materiais inflamáveis e procure orientação especializada antes de transportar.',
    tags: ['Não pressionar', 'Não carregar', 'Atendimento especializado'], tone: 'danger'
  },
  grandes: {
    icon: 'i-monitor', status: 'CONFIRME UM PONTO PARA VOLUMOSOS', title: 'TV, monitor ou equipamento grande',
    text: 'O coletor escolar foi planejado para itens pequenos. Consulte o mapa e confirme diretamente se o local recebe equipamentos volumosos.',
    tags: ['Item volumoso', 'Não desmontar', 'Confirmar antes'], tone: 'attention'
  },
  lampadas: {
    icon: 'i-bulb', status: 'COLETA ESPECÍFICA', title: 'Lâmpadas',
    text: 'Não coloque no ecoponto escolar. Transporte sem quebrar, de preferência na embalagem original, e procure logística reversa específica.',
    tags: ['Não quebrar', 'Embalar', 'Ponto específico'], tone: 'attention'
  }
};

const discardOptions = [...document.querySelectorAll('[data-discard]')];

function renderDiscardGuide(key) {
  const item = discardGuide[key];
  if (!item) return;
  const result = document.querySelector('#discardResult');
  result.className = `discard-result ${item.tone}`;
  document.querySelector('#discardIcon').innerHTML = `<svg><use href="#${item.icon}"></use></svg>`;
  document.querySelector('#discardStatus').textContent = item.status;
  document.querySelector('#discardTitle').textContent = item.title;
  document.querySelector('#discardText').textContent = item.text;
  document.querySelector('#discardTags').innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join('');
  discardOptions.forEach(option => {
    const active = option.dataset.discard === key;
    option.classList.toggle('active', active);
    option.setAttribute('aria-pressed', String(active));
  });
}

discardOptions.forEach(option => option.addEventListener('click', () => renderDiscardGuide(option.dataset.discard)));
renderDiscardGuide('cabos');

const discardPlanCatalog = {
  celulares: {
    label: 'Celulares e tablets', singular: 'celular ou tablet',
    care: ['Faça backup e restaure os aparelhos sempre que possível.', 'Retire chips e cartões de memória antes da entrega.']
  },
  cabos: {
    label: 'Cabos e carregadores', singular: 'cabo ou carregador',
    care: ['Separe cabos e carregadores dos demais equipamentos.', 'Mantenha os acessórios limpos, secos e sem desmontar.']
  },
  perifericos: {
    label: 'Teclados e mouses', singular: 'teclado ou mouse',
    care: ['Entregue os periféricos inteiros, limpos e secos.']
  },
  notebooks: {
    label: 'Notebooks', singular: 'notebook',
    care: ['Proteja seus dados e retire acessórios pessoais.', 'Confirme se o ponto escolhido recebe notebooks antes de sair.']
  },
  pilhas: {
    label: 'Pilhas comuns', singular: 'pilha',
    care: ['Mantenha as pilhas secas, sem amassar e longe de objetos metálicos.', 'Procure um ponto que confirme a coleta de pilhas.']
  },
  baterias: {
    label: 'Baterias danificadas', singular: 'bateria danificada',
    care: ['Não perfure, pressione, carregue ou exponha baterias danificadas ao calor.', 'Procure orientação especializada antes de transportar. Não coloque no ecoponto escolar.']
  },
  grandes: {
    label: 'TVs e monitores', singular: 'TV ou monitor',
    care: ['Não desmonte equipamentos volumosos.', 'Confirme previamente um ponto que receba TVs e monitores.']
  },
  lampadas: {
    label: 'Lâmpadas', singular: 'lâmpada',
    care: ['Transporte as lâmpadas sem quebrar, preferencialmente na embalagem original.', 'Use um ponto de logística reversa específico para lâmpadas.']
  }
};

const discardPlanKey = 'cassimiro-meu-descarte-v1';

function loadDiscardPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem(discardPlanKey) || '{}');
    return Object.fromEntries(Object.keys(discardPlanCatalog).map(key => [key, Math.max(0, Math.min(99, Number(saved[key]) || 0))]));
  } catch {
    return Object.fromEntries(Object.keys(discardPlanCatalog).map(key => [key, 0]));
  }
}

let discardPlan = loadDiscardPlan();
let plannerSavedTimer = null;
let homeRecommendedPointId = 'river-shopping';
let homeTipIndex = 0;

const homeCassiTips = [
  'Se o aparelho ainda funciona, consertar ou doar pode ser melhor do que reciclar.',
  'Retire chips e cartões de memória antes de entregar celulares e tablets.',
  'Nunca perfure, aperte ou coloque uma bateria estufada no ecoponto escolar.',
  'Mantenha cabos, carregadores e eletrônicos secos e sem desmontar.',
  'Lâmpadas precisam ser transportadas sem quebrar, de preferência na embalagem original.',
  'Confirme os materiais aceitos e o horário do ponto antes de sair de casa.'
];

function updateHomeInstallCard(installed = matchMedia('(display-mode: standalone)').matches) {
  const title = document.querySelector('#homeInstallTitle');
  const text = document.querySelector('#homeInstallText');
  const button = document.querySelector('#homeInstallButton');
  if (!title || !text || !button) return;
  if (installed) {
    title.textContent = 'Aplicativo instalado.';
    text.textContent = 'O Cassimiro Circular já está disponível na sua tela inicial.';
    button.textContent = 'Pronto para usar';
    button.disabled = true;
    return;
  }
  title.textContent = deferredInstallPrompt ? 'Instale o Cassimiro Circular.' : 'Leve o app com você.';
  text.textContent = deferredInstallPrompt ? 'Instale com um toque e acesse como qualquer outro aplicativo.' : 'Adicione o Cassimiro Circular à tela inicial do celular.';
  button.textContent = deferredInstallPrompt ? 'Instalar aplicativo' : 'Como instalar';
  button.disabled = false;
}

function renderHomeDashboard() {
  const selected = Object.entries(discardPlan).filter(([, quantity]) => quantity > 0);
  const total = selected.reduce((sum, [, quantity]) => sum + quantity, 0);
  const requestedCategories = [...new Set(selected.flatMap(([key]) => planItemCategories[key] || []))];
  const hasDamagedBattery = Number(discardPlan.baterias) > 0;

  const planBadge = document.querySelector('#homePlanBadge');
  const planTitle = document.querySelector('#homePlanTitle');
  const planText = document.querySelector('#homePlanText');
  const planTotal = document.querySelector('#homePlanTotal');
  const planCategories = document.querySelector('#homePlanCategories');
  const planAction = document.querySelector('#homePlanAction');
  if (planBadge && planTitle && planText && planTotal && planCategories && planAction) {
    planTotal.textContent = String(total);
    planCategories.textContent = String(selected.length);
    planBadge.textContent = total ? 'Salva no aparelho' : 'Ainda não iniciada';
    planTitle.textContent = total ? `${total} ${total === 1 ? 'item aguarda' : 'itens aguardam'} descarte.` : 'Comece seu descarte.';
    planText.textContent = hasDamagedBattery
      ? 'Sua lista inclui bateria danificada. Procure orientação especializada antes de transportar.'
      : total
        ? 'Sua lista está pronta. Revise os cuidados e veja os pontos compatíveis antes de sair.'
        : 'Adicione os eletrônicos que você tem em casa para receber orientações personalizadas.';
    planAction.textContent = total ? 'Abrir minha lista' : 'Montar minha lista';
  }

  const confidenceWeight = { verified: 4, recent: 3, project: 2, confirm: 1 };
  let recommended = points.find(point => point.id === 'river-shopping') || points[0];
  let matchCount = 0;
  if (requestedCategories.length) {
    const ranked = points.map(point => ({
      point,
      matchCount: requestedCategories.filter(category => point.categories.includes(category)).length,
      confidence: confidenceWeight[point.confidence] || 0
    })).sort((a, b) => b.matchCount - a.matchCount || b.confidence - a.confidence || Number(b.point.id === 'river-shopping') - Number(a.point.id === 'river-shopping'));
    recommended = ranked[0].point;
    matchCount = ranked[0].matchCount;
  }
  homeRecommendedPointId = recommended.id;
  const recommendName = document.querySelector('#homeRecommendName');
  const recommendAddress = document.querySelector('#homeRecommendAddress');
  const recommendBadge = document.querySelector('#homeRecommendBadge');
  const recommendReason = document.querySelector('#homeRecommendReason span');
  if (recommendName && recommendAddress && recommendBadge && recommendReason) {
    recommendName.textContent = recommended.name;
    recommendAddress.textContent = recommended.address;
    recommendBadge.textContent = requestedCategories.length ? `${matchCount} de ${requestedCategories.length} categorias` : 'Opção completa';
    recommendReason.textContent = requestedCategories.length
      ? `Este ponto é compatível com ${matchCount} ${matchCount === 1 ? 'categoria' : 'categorias'} da sua lista. Confirme o recebimento antes da visita.`
      : 'Recebe diferentes categorias de resíduos eletrônicos. Monte sua lista para personalizar a indicação.';
  }
  updateHomeInstallCard();
}

function persistDiscardPlan() {
  try { localStorage.setItem(discardPlanKey, JSON.stringify(discardPlan)); } catch { /* Armazenamento indisponível. */ }
  const saved = document.querySelector('#plannerSaved');
  if (!saved) return;
  saved.classList.add('just-saved');
  saved.innerHTML = '<svg><use href="#i-check"></use></svg> Lista atualizada';
  clearTimeout(plannerSavedTimer);
  plannerSavedTimer = setTimeout(() => {
    saved.classList.remove('just-saved');
    saved.innerHTML = '<svg><use href="#i-check"></use></svg> Salva no aparelho';
  }, 1500);
}

function renderDiscardPlan(save = false) {
  const selected = Object.entries(discardPlan).filter(([, quantity]) => quantity > 0);
  const total = selected.reduce((sum, [, quantity]) => sum + quantity, 0);
  const empty = document.querySelector('#plannerEmpty');
  const content = document.querySelector('#plannerContent');

  document.querySelectorAll('[data-plan-item]').forEach(card => {
    const quantity = discardPlan[card.dataset.planItem] || 0;
    card.querySelector('.item-count').textContent = String(quantity);
    card.querySelector('[data-plan-action="minus"]').disabled = quantity === 0;
    card.classList.toggle('selected', quantity > 0);
  });

  empty.hidden = selected.length > 0;
  content.hidden = selected.length === 0;

  if (selected.length > 0) {
    document.querySelector('#myDiscardList').innerHTML = selected.map(([key, quantity]) => {
      const item = discardPlanCatalog[key];
      return `<li><span><strong>${quantity}×</strong>${item.label}</span><button type="button" data-plan-remove="${key}" aria-label="Remover ${item.label} da lista">Remover</button></li>`;
    }).join('');
    document.querySelector('#plannerTotal').textContent = String(total);
    document.querySelector('#plannerCategories').textContent = String(selected.length);
    const care = [...new Set(selected.flatMap(([key]) => discardPlanCatalog[key].care))];
    document.querySelector('#personalChecklist').innerHTML = care.map(item => `<li><span aria-hidden="true">✓</span>${item}</li>`).join('');
  }

  if (save) persistDiscardPlan();
  renderHomeDashboard();
}

document.querySelector('.planner-catalog')?.addEventListener('click', event => {
  const button = event.target.closest('[data-plan-action]');
  if (!button) return;
  const card = button.closest('[data-plan-item]');
  const key = card.dataset.planItem;
  const change = button.dataset.planAction === 'plus' ? 1 : -1;
  discardPlan[key] = Math.max(0, Math.min(99, (discardPlan[key] || 0) + change));
  renderDiscardPlan(true);
});

document.querySelector('#myDiscardList')?.addEventListener('click', event => {
  const button = event.target.closest('[data-plan-remove]');
  if (!button) return;
  discardPlan[button.dataset.planRemove] = 0;
  renderDiscardPlan(true);
});

document.querySelector('#clearDiscard')?.addEventListener('click', () => {
  discardPlan = Object.fromEntries(Object.keys(discardPlanCatalog).map(key => [key, 0]));
  renderDiscardPlan(true);
  showToast('Lista de descarte limpa.');
});

document.querySelector('#shareDiscard')?.addEventListener('click', async () => {
  const selected = Object.entries(discardPlan).filter(([, quantity]) => quantity > 0);
  if (!selected.length) return;
  const items = selected.map(([key, quantity]) => `${quantity}× ${discardPlanCatalog[key].label}`).join(', ');
  const text = `Minha lista de descarte eletrônico: ${items}. Preparei a lista no Cassimiro Circular.`;
  const data = { title: 'Meu descarte — Cassimiro Circular', text, url: location.href.split('#')[0] + '#mapa' };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(`${text} Veja os pontos: ${data.url}`);
      showToast('Lista copiada para compartilhar.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Não foi possível compartilhar agora.');
  }
});

document.querySelector('#nextCassiTip')?.addEventListener('click', () => {
  homeTipIndex = (homeTipIndex + 1) % homeCassiTips.length;
  document.querySelector('#homeCassiTip').textContent = homeCassiTips[homeTipIndex];
});

document.querySelector('#homeRecommendedMap')?.addEventListener('click', () => showOnMap(homeRecommendedPointId));
document.querySelector('#homeInstallButton')?.addEventListener('click', requestAppInstall);

renderDiscardPlan();

const faqSearch = document.querySelector('#faqSearch');
const faqDetails = [...document.querySelectorAll('.cassi-faq-list details')];
const faqCount = document.querySelector('#faqCount');
const faqEmpty = document.querySelector('#faqEmpty');

faqSearch?.addEventListener('input', () => {
  const term = faqSearch.value.trim().toLocaleLowerCase('pt-BR');
  let visible = 0;
  faqDetails.forEach(detail => {
    const match = detail.textContent.toLocaleLowerCase('pt-BR').includes(term);
    detail.hidden = !match;
    if (match) visible += 1;
  });
  faqCount.textContent = `${visible} ${visible === 1 ? 'resposta' : 'respostas'}`;
  faqEmpty.hidden = visible !== 0;
});

const cassiQuiz = [
  {
    category: 'DESTINO CORRETO',
    question: 'Qual é o destino correto para um celular quebrado?',
    options: ['Lixo comum', 'Ponto de coleta de eletrônicos', 'Cesto de recicláveis secos'],
    answer: 1,
    explanation: 'Mesmo quebrado, o celular contém materiais recuperáveis e componentes que exigem destinação adequada.'
  },
  {
    category: 'PRIVACIDADE',
    question: 'O que deve ser feito antes de entregar um celular para descarte?',
    options: ['Apenas desligar a tela', 'Retirar chips e proteger os dados', 'Quebrar o aparelho'],
    answer: 1,
    explanation: 'Retire chips e cartões, faça backup e restaure as configurações de fábrica sempre que possível.'
  },
  {
    category: 'SEGURANÇA',
    question: 'Uma bateria de celular está estufada. O que fazer?',
    options: ['Furar para esvaziar', 'Colocar no coletor escolar', 'Isolar e buscar orientação especializada'],
    answer: 2,
    explanation: 'Baterias estufadas apresentam risco. Não perfure, pressione, carregue nem coloque no coletor escolar.'
  },
  {
    category: 'ECONOMIA CIRCULAR',
    question: 'Um aparelho ainda funciona, mas não é mais usado. Qual é a melhor primeira opção?',
    options: ['Doar ou reutilizar com segurança', 'Jogar fora imediatamente', 'Deixar exposto ao tempo'],
    answer: 0,
    explanation: 'Reparar, doar ou reutilizar prolonga a vida útil. A reciclagem vem quando o reuso já não é possível.'
  },
  {
    category: 'COLETA ESCOLAR',
    question: 'Qual item combina melhor com o ecoponto escolar Cassimiro Circular?',
    options: ['Televisor de grande porte', 'Cabo e carregador', 'Lâmpada quebrada'],
    answer: 1,
    explanation: 'O ecoponto escolar foi planejado para cabos, carregadores, periféricos e pequenos eletrônicos.'
  },
  {
    category: 'PREPARAÇÃO',
    question: 'Como entregar um eletrônico no ponto de coleta?',
    options: ['Inteiro, limpo e seco', 'Aberto e com peças soltas', 'Molhado para retirar a poeira'],
    answer: 0,
    explanation: 'Entregue o equipamento inteiro, limpo e seco. Não desmonte componentes por conta própria.'
  },
  {
    category: 'LOGÍSTICA REVERSA',
    question: 'O ponto mais próximo recebe todos os tipos de eletrônico automaticamente?',
    options: ['Sim, sem exceção', 'Não; é importante confirmar os materiais aceitos', 'Apenas se o item estiver funcionando'],
    answer: 1,
    explanation: 'Cada ponto possui regras próprias. Confirme os itens aceitos, principalmente para volumosos e materiais danificados.'
  },
  {
    category: 'IMPACTO AMBIENTAL',
    question: 'Por que o lixo eletrônico não deve ir para o lixo comum?',
    options: ['Porque não ocupa espaço', 'Porque mistura materiais valiosos e componentes que exigem cuidado', 'Porque todo eletrônico pode ser consertado'],
    answer: 1,
    explanation: 'A coleta correta permite recuperar materiais e reduz riscos causados por componentes inadequadamente descartados.'
  }
];

const quizQuestion = document.querySelector('#quizQuestion');
const quizCounter = document.querySelector('#quizCounter');
const quizBar = document.querySelector('#quizBar');
const quizScore = document.querySelector('#quizScore');
const quizFeedback = document.querySelector('#quizFeedback');
const quizNext = document.querySelector('#quizNext');
const quizOptions = document.querySelector('#quizOptions');
const quizCategory = document.querySelector('#quizCategory');
const quizStreak = document.querySelector('#quizStreak');
const quizBest = document.querySelector('#quizBest');
const quizShare = document.querySelector('#quizShare');
let quizIndex = 0;
let quizScoreValue = 0;
let quizStreakValue = 0;
let quizLocked = false;
let quizFinished = false;

function getQuizBest() {
  try { return Number(localStorage.getItem('cassimiro-quiz-best-v2')) || 0; } catch { return 0; }
}

function saveQuizBest(value) {
  try { localStorage.setItem('cassimiro-quiz-best-v2', String(value)); } catch { /* Armazenamento indisponível. */ }
}

function renderQuiz() {
  const item = cassiQuiz[quizIndex];
  quizFinished = false;
  quizLocked = false;
  quizOptions.hidden = false;
  quizCategory.textContent = item.category;
  quizQuestion.textContent = item.question;
  quizCounter.textContent = `Pergunta ${quizIndex + 1} de ${cassiQuiz.length}`;
  quizBar.style.width = `${((quizIndex + 1) / cassiQuiz.length) * 100}%`;
  quizScore.textContent = String(quizScoreValue);
  quizStreak.textContent = `${quizStreakValue} em sequência`;
  quizBest.textContent = String(getQuizBest());
  quizFeedback.hidden = true;
  quizFeedback.className = 'quiz-feedback';
  quizNext.hidden = true;
  quizShare.hidden = true;
  quizNext.textContent = quizIndex === cassiQuiz.length - 1 ? 'Ver resultado' : 'Próxima pergunta';
  quizOptions.innerHTML = item.options.map((option, index) => `<button type="button" data-quiz-answer="${index}"><span>${String.fromCharCode(65 + index)}</span>${option}</button>`).join('');
}

quizOptions?.addEventListener('click', event => {
  const button = event.target.closest('[data-quiz-answer]');
  if (!button) return;
    if (quizLocked || quizFinished) return;
    quizLocked = true;
    const selectedAnswer = Number(button.dataset.quizAnswer);
    const item = cassiQuiz[quizIndex];
    const correct = selectedAnswer === item.answer;
    if (correct) {
      quizScoreValue += 1;
      quizStreakValue += 1;
    } else {
      quizStreakValue = 0;
    }
    quizScore.textContent = String(quizScoreValue);
    quizStreak.textContent = `${quizStreakValue} em sequência`;
    [...quizOptions.querySelectorAll('[data-quiz-answer]')].forEach(option => {
      const optionAnswer = Number(option.dataset.quizAnswer);
      option.disabled = true;
      option.setAttribute('aria-pressed', String(option === button));
      if (optionAnswer === item.answer) option.classList.add('correct');
    });
    if (!correct) button.classList.add('wrong');
    quizFeedback.className = `quiz-feedback ${correct ? 'correct' : 'wrong'}`;
    quizFeedback.innerHTML = `<strong>${correct ? 'Acertou!' : 'Quase!'}</strong><span>${item.explanation}</span>`;
    quizFeedback.hidden = false;
    quizNext.hidden = false;
});

function finishQuiz() {
  quizFinished = true;
  quizOptions.hidden = true;
  quizCounter.textContent = 'Quiz concluído';
  quizBar.style.width = '100%';
  quizQuestion.textContent = `Você acertou ${quizScoreValue} de ${cassiQuiz.length}.`;
  const previousBest = getQuizBest();
  if (quizScoreValue > previousBest) saveQuizBest(quizScoreValue);
  quizBest.textContent = String(Math.max(previousBest, quizScoreValue));
  const message = quizScoreValue === cassiQuiz.length
    ? 'Medalha Circular! Você dominou o descarte eletrônico responsável.'
    : quizScoreValue >= 6
      ? 'Guardião do Ecoponto! Você está pronto para orientar outras pessoas.'
      : quizScoreValue >= 4
        ? 'Muito bem! Você já conhece os cuidados essenciais.'
      : 'Bom começo! Releia os guias rápidos e tente outra vez.';
  quizFeedback.className = 'quiz-feedback result';
  quizFeedback.innerHTML = `<img class="cassi-pose" src="./assets/cassi-comemora.webp" width="80" height="80" decoding="async" alt=""><strong>${message}</strong><span>${quizScoreValue > previousBest ? 'Novo recorde! ' : ''}Conhecimento também entra em circulação.</span>`;
  quizFeedback.hidden = false;
  quizNext.textContent = 'Refazer quiz';
  quizNext.hidden = false;
  quizShare.hidden = false;
}

quizNext?.addEventListener('click', () => {
  if (quizFinished) {
    quizIndex = 0;
    quizScoreValue = 0;
    quizStreakValue = 0;
    renderQuiz();
    return;
  }
  if (quizIndex === cassiQuiz.length - 1) {
    finishQuiz();
    return;
  }
  quizIndex += 1;
  renderQuiz();
});

quizShare?.addEventListener('click', async () => {
  const text = `Fiz ${quizScoreValue} de ${cassiQuiz.length} pontos no Desafio do Cassi sobre descarte eletrônico. Teste você também no Cassimiro Circular!`;
  const data = { title: 'Desafio do Cassi', text, url: location.href.split('#')[0] + '#aprenda' };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(`${text} ${data.url}`);
      showToast('Resultado copiado para compartilhar.');
    }
  } catch (error) {
    if (error.name !== 'AbortError') showToast('Não foi possível compartilhar agora.');
  }
});

renderLesson('preparar');
renderQuiz();

if (!matchMedia('(display-mode: standalone)').matches) {
  installButton.hidden = false;
}

if ('serviceWorker' in navigator) {
  let refreshingForUpdate = false;
  let controlledPage = Boolean(navigator.serviceWorker.controller);
  let serviceWorkerRegistration;

  const activateWaitingVersion = registration => {
    registration.waiting?.postMessage({ type: 'SKIP_WAITING' });
  };

  const checkForAppUpdate = async () => {
    if (!serviceWorkerRegistration || !navigator.onLine) return;
    try {
      await serviceWorkerRegistration.update();
      activateWaitingVersion(serviceWorkerRegistration);
    } catch (error) {
      console.info('A verificação de atualização será repetida depois.', error);
    }
  };

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!controlledPage) {
      controlledPage = true;
      return;
    }
    if (refreshingForUpdate) return;
    refreshingForUpdate = true;
    showToast('Nova versão instalada. Atualizando o aplicativo…');
    window.setTimeout(() => window.location.reload(), 600);
  });

  window.addEventListener('load', async () => {
    try {
      serviceWorkerRegistration = await navigator.serviceWorker.register('./sw.js', {
        updateViaCache: 'none'
      });

      activateWaitingVersion(serviceWorkerRegistration);

      serviceWorkerRegistration.addEventListener('updatefound', () => {
        const installingWorker = serviceWorkerRegistration.installing;
        installingWorker?.addEventListener('statechange', () => {
          if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
            activateWaitingVersion(serviceWorkerRegistration);
          }
        });
      });

      await checkForAppUpdate();
      window.setInterval(checkForAppUpdate, 15 * 60 * 1000);
    } catch (error) {
      console.info('O modo offline não pôde ser iniciado agora.', error);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForAppUpdate();
  });
  window.addEventListener('online', checkForAppUpdate);
}

render();
setRoute(location.hash.slice(1) || 'inicio', false);
updateVisitorCounter();
