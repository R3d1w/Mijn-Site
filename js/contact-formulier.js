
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
      status.textContent = "Bedankt! Je bericht is verstuurd. Ik antwoord je zo snel mogelijk.";
    } catch (fout) {
      status.textContent =
        "Het versturen is mislukt. Probeer het later nog eens of mail naar redwan.zemouri@student.ap.be.";
    } finally {
      knop.disabled = false;
    }
  });
}
