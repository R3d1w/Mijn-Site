// Contactformulier: verstuurt het bericht op de achtergrond naar Netlify Forms
// en toont een melding op de pagina. Lukt JavaScript niet, dan verstuurt het
// formulier gewoon en komt de bezoeker op bedankt.html uit.
const formulier = document.querySelector('form[name="contact"]');
const status = document.getElementById("formulier-status");

if (formulier && status) {
  formulier.addEventListener("submit", async function (event) {
    event.preventDefault();
    const knop = formulier.querySelector('button[type="submit"]');
    knop.disabled = true;
    status.textContent = "Bezig met versturen…";

    try {
      const antwoord = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(formulier)).toString(),
      });
      if (!antwoord.ok) {
        throw new Error("Status " + antwoord.status);
      }
      formulier.reset();
      status.textContent = "Bedankt! Je bericht is verzonden. Ik neem zo snel mogelijk contact met je op.";
    } catch (fout) {
      status.textContent =
        "Verzenden is niet gelukt. Probeer het later opnieuw of mail naar redwan.zemouri@student.ap.be.";
    } finally {
      knop.disabled = false;
    }
  });
}
