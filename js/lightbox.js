// Een dia vergroten in een <dialog>, zonder innerHTML.
const venster = document.getElementById("venster");
const grootBeeld = document.getElementById("venster-afbeelding");
const sluitKnop = document.getElementById("sluit-knop");
const vergrootKnoppen = document.querySelectorAll("button[data-groot]");

for (const vergrootKnop of vergrootKnoppen) {
  vergrootKnop.addEventListener("click", function () {
    grootBeeld.src = vergrootKnop.dataset.groot;
    grootBeeld.alt = vergrootKnop.dataset.alt;
    venster.showModal(); // Esc sluit het venster; de focus komt terug op de knop
  });
}

sluitKnop.addEventListener("click", function () {
  venster.close();
});

// Een klik naast de afbeelding (op de achtergrond) heeft het venster zelf als doel.
venster.addEventListener("click", function (event) {
  if (event.target === venster) {
    venster.close();
  }
});
