// Zet het huidige jaar in elk element met het attribuut data-jaar.
const jaar = new Date().getFullYear();
const plaatsen = document.querySelectorAll("[data-jaar]");

for (const plaats of plaatsen) {
  plaats.textContent = jaar;
}
