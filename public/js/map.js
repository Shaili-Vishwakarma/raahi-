document.addEventListener('DOMContentLoaded', () => {
  const mapEl = document.getElementById('map');
  if (!mapEl) return;

  // Read coordinates from data attributes
  const lat   = parseFloat(mapEl.dataset.lat)      || 20.5937;
  const lng   = parseFloat(mapEl.dataset.lng)      || 78.9629;
  const title    = mapEl.dataset.title    || '';
  const location = mapEl.dataset.location || '';
  const country  = mapEl.dataset.country  || '';
  const price    = parseInt(mapEl.dataset.price)   || 0;

  try {
    const map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(
        '<div style="text-align:center; font-family:Poppins,sans-serif;">' +
        '<b style="color:#FF6B35;">' + title + '</b><br>' +
        '<span style="font-size:13px;">' + location + ', ' + country + '</span><br>' +
        '<span style="font-size:12px; color:#666;">&#8377;' + price.toLocaleString('en-IN') + ' / night</span>' +
        '</div>'
      )
      .openPopup();

  } catch (err) {
    console.error('Map error:', err);
    mapEl.innerHTML = '<p class="text-center text-muted p-4">Map could not be loaded</p>';
  }
});
