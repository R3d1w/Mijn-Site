// Kaart op de contactpagina met mijn eigen icoon.
// De speld staat ongeveer in het centrum van de gemeente, niet op een thuisadres.
const plek = [51.0833, 4.4333];

const kaart = L.map("kaart").setView(plek, 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers',
}).addTo(kaart);

// Het pad is vanaf de HTML-pagina (contact.html), niet vanaf dit script.
const eigenIcoon = L.icon({
  iconUrl: "images/logo-marker.svg",
  iconSize: [48, 48],
  iconAnchor: [24, 24], // rond logo: het midden staat op de plek
  popupAnchor: [0, -24], // de ballon opent boven het icoon
});

L.marker(plek, {
  icon: eigenIcoon,
  alt: "Mijn icoon op de kaart: hier ben ik ongeveer te vinden",
  title: "Redwan Zemouri",
})
  .addTo(kaart)
  .bindPopup("Hier ben ik ongeveer te vinden.");
