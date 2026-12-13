
const htmlElement = document.documentElement;
const modusKnop = document.getElementById("modus-knop");

function bewaardeKeuze() {
  try {
    return localStorage.getItem("modus");
  } catch (fout) {
    return null;
  }
}

function zetModus(donker) {
  htmlElement.classList.toggle("dark", donker);
  if (modusKnop) {
  
    modusKnop.setAttribute("aria-label", donker ? "Schakel naar lichte modus" : "Schakel naar donkere modus");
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
      
    }
  });
}
