const venster = document.getElementById("venster");
const grootBeeld = document.getElementById("venster-afbeelding");
const sluitKnop = document.getElementById("sluit-knop");
const vergrootKnoppen = document.querySelectorAll("button[data-groot]");

for (const vergrootKnop of vergrootKnoppen) {
  vergrootKnop.addEventListener("click", function () {
    grootBeeld.src = vergrootKnop.dataset.groot;
    grootBeeld.alt = vergrootKnop.dataset.alt;
    venster.showModal();
  });
}

sluitKnop.addEventListener("click", function () {
  venster.close();
});

venster.addEventListener("click", function (event) {
  if (event.target === venster) {
    venster.close();
  }
});
