
// VITALCARE - Navigation and Demo Form

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// Mobile navigation
if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // Close menu after selecting a navigation link
    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// Demonstration enquiry form
const appointmentForm = document.getElementById("appointmentForm");
const formMessage = document.getElementById("formMessage");

if (appointmentForm && formMessage) {
    appointmentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formMessage.textContent =
            "This is a portfolio demonstration. No appointment has been booked. A secure backend must be connected before accepting real enquiries.";
    });
}
