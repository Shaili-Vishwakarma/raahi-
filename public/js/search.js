document.addEventListener('DOMContentLoaded', () => {
  const geoBtn  = document.getElementById('geoBtn');
  const geoLat  = document.getElementById('geoLat');
  const geoLng  = document.getElementById('geoLng');
  const form    = document.getElementById('searchForm');

  // Only run on pages that have the search form
  if (!geoBtn || !form) return;

  geoBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    // Show loading state
    geoBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    geoBtn.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        geoLat.value = pos.coords.latitude.toFixed(6);
        geoLng.value = pos.coords.longitude.toFixed(6);

        // Reset button
        geoBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs" style="color:#22c55e;"></i>';
        geoBtn.disabled = false;
        geoBtn.title = 'Location detected! Click search to find nearby places.';

        // Auto-submit
        form.submit();
      },
      (err) => {
        geoBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i>';
        geoBtn.disabled = false;
        let msg = 'Could not get your location.';
        if (err.code === 1) msg = 'Location access denied. Please allow location in browser settings.';
        alert(msg);
      },
      { timeout: 8000, maximumAge: 60000 }
    );
  });
});
