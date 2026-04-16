document.addEventListener('DOMContentLoaded', () => {

  // ── Parse listings from embedded JSON ──────────────────────────────────
  const raw = document.getElementById('listingsData');
  let allListings = [];
  try { allListings = JSON.parse(raw.textContent); } catch (e) { console.error(e); }

  // ── Category marker colours ─────────────────────────────────────────────
  const CAT_COLORS = {
    stay:           '#3b82f6',
    food:           '#f97316',
    experience:     '#eab308',
    shopping:       '#ec4899',
    salon:          '#a855f7',
    convenience:    '#22c55e',
    'general-store':'#0ea5e9',
    catering:       '#f59e0b',
    massage:        '#d946ef',
    default:        '#64748b'
  };

  function makeIcon(category) {
    const color = CAT_COLORS[category] || CAT_COLORS.default;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 28 36">
        <path d="M14 0C6.27 0 0 6.27 0 14c0 9.625 14 22 14 22S28 23.625 28 14C28 6.27 21.73 0 14 0z"
              fill="${color}" stroke="#fff" stroke-width="2"/>
        <circle cx="14" cy="14" r="5" fill="#fff"/>
      </svg>`;
    return L.divIcon({
      html: svg,
      className: '',
      iconSize: [28, 36],
      iconAnchor: [14, 36],
      popupAnchor: [0, -36]
    });
  }

  // ── Init map ────────────────────────────────────────────────────────────
  const map = L.map('fullMap', { zoomControl: false }).setView([20.5937, 78.9629], 5);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  // Move zoom control to bottom-right
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // ── Marker layer group ──────────────────────────────────────────────────
  let markerLayer = L.layerGroup().addTo(map);
  let activeCategory = 'all';

  // ── Render sidebar cards ────────────────────────────────────────────────
  function renderSidebar(listings) {
    const container = document.getElementById('mapListings');
    document.getElementById('listingCount').textContent = listings.length;

    if (listings.length === 0) {
      container.innerHTML = `
        <div class="raahi-map-empty">
          <i class="fa-solid fa-compass"></i>
          <p>No places in this category</p>
        </div>`;
      return;
    }

    container.innerHTML = listings.map(l => {
      const stars = l.averageRating > 0
        ? '<i class="fa-solid fa-star" style="color:#f59e0b; font-size:0.75rem;"></i> ' + l.averageRating
        : '';
      const priceSymbol = l.priceRange === 'budget' ? '₹'
        : l.priceRange === 'luxury' ? '₹₹₹'
        : l.priceRange === 'free'   ? 'Free' : '₹₹';

      return `
        <div class="raahi-map-card" data-id="${l._id}"
             onclick="flyToListing('${l._id}')">
          <img src="${l.image.url}" alt="${l.title}">
          <div class="raahi-map-card-body">
            <span class="raahi-badge badge-${l.category || 'stay'}"
                  style="font-size:0.65rem;">${l.category || 'stay'}</span>
            <p class="raahi-map-card-title">${l.title}</p>
            <p class="raahi-map-card-loc">
              <i class="fa-solid fa-location-dot" style="color:#FF6B35; font-size:0.7rem;"></i>
              ${l.location}, ${l.country}
            </p>
            <div class="raahi-map-card-meta">
              <span>&#8377;${Number(l.price).toLocaleString('en-IN')}/night</span>
              <span>${stars}</span>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  // ── Render markers ──────────────────────────────────────────────────────
  const markerMap = {};   // id → marker

  function renderMarkers(listings) {
    markerLayer.clearLayers();
    Object.keys(markerMap).forEach(k => delete markerMap[k]);

    listings.forEach(l => {
      if (!l.geometry || !l.geometry.coordinates) return;
      const [lng, lat] = l.geometry.coordinates;
      if (!lat || !lng) return;

      const priceSymbol = l.priceRange === 'budget' ? '₹'
        : l.priceRange === 'luxury' ? '₹₹₹'
        : l.priceRange === 'free'   ? 'Free' : '₹₹';

      const marker = L.marker([lat, lng], { icon: makeIcon(l.category) })
        .bindPopup(`
          <div style="min-width:180px; font-family:'Inter',sans-serif;">
            <img src="${l.image.url}" style="width:100%; height:90px; object-fit:cover; border-radius:8px; margin-bottom:8px;">
            <b style="font-family:'Poppins',sans-serif; font-size:0.9rem;">${l.title}</b><br>
            <span style="font-size:0.78rem; color:#64748b;">
              <i class="fa-solid fa-location-dot" style="color:#FF6B35;"></i>
              ${l.location}, ${l.country}
            </span><br>
            <div style="display:flex; justify-content:space-between; margin-top:6px; align-items:center;">
              <span style="font-weight:600; font-size:0.85rem;">&#8377;${Number(l.price).toLocaleString('en-IN')}/night</span>
              ${l.averageRating > 0 ? '<span style="font-size:0.8rem;">⭐ ' + l.averageRating + '</span>' : ''}
            </div>
            <a href="/listings/${l._id}"
               style="display:block; margin-top:8px; text-align:center; background:#FF6B35;
                      color:#fff; border-radius:8px; padding:5px 0; font-size:0.82rem;
                      text-decoration:none; font-weight:600;">
              View Details →
            </a>
          </div>
        `, { maxWidth: 220 });

      markerLayer.addLayer(marker);
      markerMap[l._id] = marker;
    });
  }

  // ── Fly to listing when sidebar card clicked ────────────────────────────
  window.flyToListing = function (id) {
    const marker = markerMap[id];
    if (!marker) return;
    map.flyTo(marker.getLatLng(), 15, { duration: 0.8 });
    marker.openPopup();

    // Highlight sidebar card
    document.querySelectorAll('.raahi-map-card').forEach(c => c.classList.remove('active'));
    const card = document.querySelector('.raahi-map-card[data-id="' + id + '"]');
    if (card) {
      card.classList.add('active');
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  // ── Update sidebar when map moves ───────────────────────────────────────
  function getVisibleListings() {
    const bounds = map.getBounds();
    return allListings.filter(l => {
      if (!l.geometry || !l.geometry.coordinates) return false;
      const [lng, lat] = l.geometry.coordinates;
      if (!lat || !lng) return false;
      if (activeCategory !== 'all' && l.category !== activeCategory) return false;
      return bounds.contains([lat, lng]);
    });
  }

  map.on('moveend zoomend', () => {
    renderSidebar(getVisibleListings());
  });

  // ── Category filter pills ───────────────────────────────────────────────
  document.querySelectorAll('.raahi-cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.raahi-cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;

      const filtered = activeCategory === 'all'
        ? allListings
        : allListings.filter(l => l.category === activeCategory);

      renderMarkers(filtered);
      renderSidebar(getVisibleListings());
    });
  });

  // ── Initial render ──────────────────────────────────────────────────────
  renderMarkers(allListings);
  renderSidebar(allListings);

});
