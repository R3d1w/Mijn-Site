const lijst = document.getElementById("lijst");
const melding = document.getElementById("melding");
const sjabloon = document.getElementById("sjabloon");

async function laadProjecten() {
  try {
    const antwoord = await fetch("data/projecten.json");
    if (!antwoord.ok) {
      throw new Error("Status " + antwoord.status);
    }
    const projecten = await antwoord.json();

    for (const [nummer, project] of projecten.entries()) {
      const kaart = sjabloon.content.cloneNode(true);

      // AOS-animatie: de kaarten verschijnen na elkaar
      const artikel = kaart.querySelector("article");
      artikel.dataset.aos = "fade-up";
      artikel.dataset.aosDelay = String((nummer % 3) * 150);

      const afbeelding = kaart.querySelector('[data-veld="afbeelding"]');
      afbeelding.src = project.afbeelding;
      afbeelding.alt = project.alt;
      afbeelding.loading = "lazy";

      const titel = kaart.querySelector('[data-veld="titel"]');
      titel.textContent = project.titel;
      titel.href = project.link;

      kaart.querySelector('[data-veld="samenvatting"]').textContent = project.samenvatting;
      kaart.querySelector('[data-veld="link"]').href = project.link;

      lijst.append(kaart);
    }

    melding.textContent = projecten.length + " projecten.";

    // Kaarten zijn pas na het laden toegevoegd: laat AOS ze opnieuw bekijken
    if (typeof AOS !== "undefined") {
      AOS.refreshHard();
    }
  } catch (fout) {
    melding.textContent = "De projecten konden niet geladen worden. Probeer het later opnieuw.";
    console.error(fout);
  }
}

laadProjecten();
