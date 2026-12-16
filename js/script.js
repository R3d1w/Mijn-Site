const jaar = new Date().getFullYear();
const plaatsen = document.querySelectorAll("[data-jaar]");

for (const plaats of plaatsen) {
  plaats.textContent = jaar;
}

if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 700,
    easing: "ease-out",
    offset: 60,
    once: true,
    disable: function () {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    },
  });
} else {
  for (const element of document.querySelectorAll("[data-aos]")) {
    element.removeAttribute("data-aos");
  }
}
