const root = document.documentElement;
const contactButton = document.querySelector(".contact-link");
const contactCard = document.querySelector(".contact-card");

function updateGears() {
  const maxScroll = Math.max(1, document.body.scrollHeight - window.innerHeight);
  const scrollRatio = window.scrollY / maxScroll;
  const turn = window.scrollY * 0.55 + scrollRatio * 180;

  root.style.setProperty("--gear-turn", `${turn}deg`);
}

if (contactButton && contactCard) {
  contactButton.addEventListener("click", () => {
    const isOpen = contactButton.getAttribute("aria-expanded") === "true";

    contactButton.setAttribute("aria-expanded", String(!isOpen));
    contactCard.hidden = isOpen;
  });
}

window.addEventListener("scroll", updateGears, { passive: true });
window.addEventListener("resize", updateGears);
updateGears();
