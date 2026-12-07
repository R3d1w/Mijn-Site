// Licht en donker: bewaarde keuze, anders de keuze van het toestel.
// Let op: de namen verschillen van die in menu.js, want gewone scripts delen dezelfde globale namen.
const htmlElement = document.documentElement;
const modusKnop = document.getElementById("modus-knop");
const modusTekst = document.getElementById("modus-tekst");

function bewaardeKeuze() {
  try {
    return localStorage.getItem("modus"); // "donker", "licht" of null
  } catch (fout) {
    return null; // opslag geblokkeerd: dan volgen we het toestel
  }
}

function zetModus(donker) {
  htmlElement.classList.toggle("dark", donker);
  if (modusTekst) {
    modusTekst.textContent = donker ? "Lichte modus" : "Donkere modus";
  }
}

const keuze = bewaardeKeuze();
if (keuze === "donker") {
  zetModus(true);
} else if (keuze === "licht") {
  zetModus(false);
} else {
  zetModus(window.matchMedia("(prefers-color-scheme: dark)").matches);
}

if (modusKnop) {
  modusKnop.addEventListener("click", function () {
    const donker = !htmlElement.classList.contains("dark");
    zetModus(donker);
    try {
      localStorage.setItem("modus", donker ? "donker" : "licht");
    } catch (fout) {
      // niet bewaren lukt niet: de wissel zelf werkt wel
    }
  });
}
