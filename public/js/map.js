document.addEventListener('DOMContentLoaded', () => {
  try {
    const lat = MAP_LAT || 20.5937;
    const lng = MAP_LNG || 78.9629;

    console.log('Map init:', lat, lng);

    const map = L.map('map').setView([lat, lng], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(map);

    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(`
        <div style="text-align:center">
          <h6>${LISTING_TITLE}</h6>
          <p>${LISTING_LOCATION}, ${LISTING_COUNTRY}</p>
          <p>₹${LISTING_PRICE.toLocaleString("en-IN")} / night</p>
        </div>
      `)
      .openPopup();

  } catch (err) {
    console.error('Map error:', err);
    document.getElementById('map').innerHTML =
      `<p style="color:red">Map failed to load</p>`;
  }
});
