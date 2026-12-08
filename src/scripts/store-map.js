// Map of the sales stall locations on /store (was js/store.js).
// Leaflet now comes from npm instead of a CDN script tag.
import * as L from 'leaflet';
// `?url` makes each import a plain URL string. Without it, Astro turns image imports into
// objects, and Leaflet can't load the marker images.
import markerIcon from 'leaflet/dist/images/marker-icon.png?url';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png?url';
import markerShadow from 'leaflet/dist/images/marker-shadow.png?url';

// Point Leaflet's default marker at the bundled images (it can't find them by itself once bundled).
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconUrl: markerIcon, iconRetinaUrl: markerIcon2x, shadowUrl: markerShadow });

const element = document.getElementById('salesmap');

if (element) {
  const map = L.map(element).setView([-33.917, 151.23], 17);

  // Mapbox tiles need an access token. It's read from the PUBLIC_MAPBOX_TOKEN environment
  // variable (a .env file locally, a repository variable on GitHub) so it isn't stored in the code.
  // Without a token, the map falls back to free OpenStreetMap tiles.
  const mapboxToken = import.meta.env.PUBLIC_MAPBOX_TOKEN;

  if (mapboxToken) {
    L.tileLayer('https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}', {
      attribution:
        'Map data &copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors, <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC-BY-SA</a>, Imagery © <a href="https://www.mapbox.com/">Mapbox</a>',
      maxZoom: 18,
      id: 'mapbox/streets-v11',
      tileSize: 512,
      zoomOffset: -1,
      accessToken: mapboxToken,
    }).addTo(map);
  } else {
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
  }

  const globe = L.marker([-33.918017, 151.231467]).addTo(map);
  globe.bindTooltip('Globe Lawn').openTooltip();

  const mcic = L.marker([-33.916387, 151.228506]).addTo(map);
  mcic.bindTooltip('MCIC Makerspace').openTooltip();

  map.fitBounds(L.featureGroup([globe, mcic]).getBounds());
}
