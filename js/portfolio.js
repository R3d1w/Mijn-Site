// Laadt de projecten uit data/projecten.json en zet ze met het <template> op de pagina.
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

    for (const project of projecten) {
      const kaart = sjabloon.content.cloneNode(true);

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
  } catch (fout) {
    melding.textContent = "De projecten konden niet geladen worden. Probeer het later opnieuw.";
    console.error(fout);
  }
}

laadProjecten();
