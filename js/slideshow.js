const vak = document.getElementById("slideshow");
const richtingKnoppen = document.querySelectorAll("button[data-richting]");

for (const richtingKnop of richtingKnoppen) {
  richtingKnop.addEventListener("click", function () {
    const richting = Number(richtingKnop.dataset.richting);
    vak.scrollBy({ left: richting * vak.clientWidth });
  });
}
