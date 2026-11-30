const revealItems = document.querySelectorAll(".reveal");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll(".photo-frame img").forEach((image) => {
  image.addEventListener("load", () => image.closest(".photo-frame").classList.add("has-image"));
  image.addEventListener("error", () => image.remove());
  if (image.complete && image.naturalWidth > 0) {
    image.closest(".photo-frame").classList.add("has-image");
  }
});

const heartButton = document.querySelector(".heart-button");
const heartBurst = document.querySelector(".heart-burst");
const hearts = ["♥", "♡", "❤", "✦"];

heartButton.addEventListener("click", () => {
  for (let index = 0; index < 14; index += 1) {
    const particle = document.createElement("span");
    particle.className = "heart-particle";
    particle.textContent = hearts[index % hearts.length];
    particle.style.left = `${44 + Math.random() * 12}%`;
    particle.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
    particle.style.setProperty("--turn", `${Math.random() * 100 - 50}deg`);
    particle.style.animationDelay = `${Math.random() * 0.35}s`;
    particle.style.fontSize = `${14 + Math.random() * 17}px`;
    heartBurst.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  }
});
