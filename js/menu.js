// Menu openen en sluiten op een telefoon.
const knop = document.getElementById("menu-knop");
const menu = document.getElementById("hoofdmenu");
const iconOpen = document.getElementById("icoon-open");
const iconSluit = document.getElementById("icoon-sluit");

function zetMenu(open) {
  knop.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
  iconOpen.classList.toggle("hidden", open);
  iconSluit.classList.toggle("hidden", !open);
}

knop.addEventListener("click", function () {
  zetMenu(knop.getAttribute("aria-expanded") !== "true");
});

// Escape sluit het menu en zet de focus terug op de knop
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && knop.getAttribute("aria-expanded") === "true") {
    zetMenu(false);
    knop.focus();
  }
});
