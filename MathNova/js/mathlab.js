document.querySelectorAll(".matlab-card").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});