// jaartal in de footer
const jaar = new Date().getFullYear();
const plaatsen = document.querySelectorAll("[data-jaar]");

for (const plaats of plaatsen) {
  plaats.textContent = jaar;
}

// AOS (animate on scroll) starten
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 700,
    easing: "ease-out",
    offset: 60,
    once: true,
    // geen animaties voor mensen die dat in hun systeem uitgezet hebben
    disable: function () {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
  });
} else {
  // als AOS niet laadt, data-aos weghalen zodat alles gewoon zichtbaar blijft
  for (const element of document.querySelectorAll("[data-aos]")) {
    element.removeAttribute("data-aos");
  }
}
