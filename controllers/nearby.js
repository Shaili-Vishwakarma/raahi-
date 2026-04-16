// Nearby Places using OpenStreetMap Overpass API
// No API key needed — completely free

module.exports.renderNearby = (req, res) => {
    res.render('nearby', { fullWidth: true });
};

// GET /nearby/search?lat=&lng=&type=
module.exports.searchNearby = async (req, res) => {
    const { lat, lng, type = 'all', radius = 2000 } = req.query;

    if (!lat || !lng) {
        return res.json({ error: 'Location required' });
    }

    // Map our types to OSM amenity/shop tags
    const typeMap = {
        salon:          '["amenity"="beauty_salon"]',
        shopping:       '["shop"~"mall|department_store|clothes|shoes"]',
        'general-store':'["shop"~"general|convenience|supermarket"]',
        convenience:    '["shop"="convenience"]',
        all:            '["amenity"~"beauty_salon|pharmacy|atm|bank"]["shop"~"general|convenience|mall|clothes"]'
    };

    // Build Overpass queries for each type
    const queries = {
        salon:          `node["amenity"="beauty_salon"](around:${radius},${lat},${lng});`,
        shopping:       `node["shop"~"mall|department_store|clothes|shoes|boutique"](around:${radius},${lat},${lng});`,
        'general-store':`node["shop"~"general|supermarket|grocery"](around:${radius},${lat},${lng});`,
        convenience:    `node["shop"~"convenience|kirana"](around:${radius},${lat},${lng});`,
        all: `
            node["amenity"="beauty_salon"](around:${radius},${lat},${lng});
            node["shop"~"mall|department_store|clothes|shoes|boutique"](around:${radius},${lat},${lng});
            node["shop"~"general|supermarket|grocery|convenience"](around:${radius},${lat},${lng});
        `
    };

    const query = queries[type] || queries.all;

    const overpassQuery = `
        [out:json][timeout:10];
        (
          ${query}
        );
        out body 30;
    `;

    try {
        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: 'data=' + encodeURIComponent(overpassQuery)
        });

        if (!response.ok) {
            return res.json({ error: 'Overpass API error', places: [] });
        }

        const data = await response.json();

        // Format results
        const places = (data.elements || []).map(el => ({
            id: el.id,
            name: el.tags.name || el.tags['name:en'] || 'Unnamed Place',
            type: el.tags.amenity || el.tags.shop || 'place',
            lat: el.lat,
            lng: el.lon,
            phone: el.tags.phone || el.tags['contact:phone'] || null,
            opening_hours: el.tags.opening_hours || null,
            website: el.tags.website || null,
            address: [
                el.tags['addr:housenumber'],
                el.tags['addr:street'],
                el.tags['addr:city']
            ].filter(Boolean).join(', ') || null
        })).filter(p => p.name !== 'Unnamed Place' || p.address);

        res.json({ places });

    } catch (err) {
        console.error('Overpass error:', err.message);
        res.json({ error: 'Could not fetch nearby places', places: [] });
    }
};
