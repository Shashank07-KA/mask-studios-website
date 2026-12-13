
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close navigation after selecting a link
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Demonstration enquiry form
const travelForm = document.getElementById("travelForm");

travelForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert(
        "Thank you for your interest! This is a portfolio demonstration. No enquiry has been sent and no booking has been made."
    );

    travelForm.reset();
});
