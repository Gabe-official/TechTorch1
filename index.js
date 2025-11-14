// Example: Animate cards on scroll or add more dynamic features
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "rotateY(15deg) rotateX(5deg) scale(1.1)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });
});