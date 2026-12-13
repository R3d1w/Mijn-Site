// Jaartal in de footer automatisch bijwerken
const jaar = new Date().getFullYear();
const plaatsen = document.querySelectorAll("[data-jaar]");

for (const plaats of plaatsen) {
  plaats.textContent = jaar;
}

// JS-bibliotheek AOS (Animate On Scroll): animaties bij het scrollen
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 700,
    easing: "ease-out",
    offset: 60,
    once: true,
    // Respecteer bezoekers die minder beweging willen
    disable: function () {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
  });
} else {
  // Als de bibliotheek niet laadt, blijft alle inhoud gewoon zichtbaar
  for (const element of document.querySelectorAll("[data-aos]")) {
    element.removeAttribute("data-aos");
  }
}
