const vak = document.getElementById("slideshow");
const richtingKnoppen = document.querySelectorAll("button[data-richting]");

for (const richtingKnop of richtingKnoppen) {
  richtingKnop.addEventListener("click", function () {
    const richting = Number(richtingKnop.dataset.richting); // -1 of 1
    vak.scrollBy({ left: richting * vak.clientWidth });
  });
}
